// AudioSmith Review: free open-source Mac voice studio (ActNow, hehehai) for text to speech, voice cloning, dubbing, transcription and music; models run on Apple silicon through MLX; stale-project warning OFF
// Slug: audiosmith-review
// Companion to: voicebox-review, voicestudio-review, mlx-audio-review, univocal-review
// 2026-12-24: maker reply (York, ActNow) applied: stable status, word-level timestamps + subtitle export, Spanish UI; fromTheMaker added; founder-reviewed (owner instruction).
// 2026-12-28: second founder round (York, ActNow) via the owner: the maker thanked for the review and sent no corrections for this page; fromTheMaker notes the round; founderReviewDates [2026-12-24, 2026-12-28]. Re-checked upstream: last push 2026-12-25 (README commit), newest release v0.5.4 of 2026-12-23 (GitHub API) => last-update date 2026-12-25, no stale warning.
// 2026-12-29: full claim re-check (docs/seo-tracking/claim-checks/power-local-llm--audiosmith-review.md): privacy policy now dated 2026-12-26 (was 2026-12-18); README says the MCP server has more than 60 tools (review said 58); Calls needs a Twilio account and a public tunnel.
// Facts read 2026-12-22 from actnow.dev/audiosmith (home, changelog, download page, legal/privacy updated 2026-12-18, legal/terms, legal/refunds), the GitHub repository hehehai/AudioSmith (README, GitHub API: licence AGPL-3.0, last push 2026-12-20, Releases list at that date = prereleases; v0.5.4 stable entry dated 2026-12-23 read 2026-12-24) .
// Not hands-on tested, no network capture. Last upstream update 2026-12-23 (GitHub release entry and last push) => under 90 days: no stale warning.
// HQ flag NOT set: terms and refund policy name ActionNow, LLC but no page gives an address, country or governing law.
// Price: free, so no local-currency prices apply (currency n/a in all locales). No star counts typed in the text. Voice cloning consent note and attributed safety-control statements in all 9 locales.
// 2027-01-01 claim re-check: privacy policy now dated 2027-01-01 and covers all ActNow apps (paid ones send a computer identifier; AudioSmith none), wording narrowed to AudioSmith; NeuTTS Mini 1 runs on CPU/Neural Engine (not MLX) and is not in the README models table (changelog 0.5.5).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://actnow.dev/audiosmith",
    nugget: {
      angle: "whole voice jobs on your own Mac (book to M4B, dubbing in cloned voices), per maker",
      fact: "According to the maker, AudioSmith turns a book into an M4B with chapters and dubs video in cloned voices with models running on an Apple silicon Mac.",
      sourceUrl: "https://github.com/hehehai/AudioSmith",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "AudioSmith Review: A Free Mac Voice Studio for Speech, Voice Cloning and Dubbing",
    seoTitle: "AudioSmith Review: Free Local Voice Studio for Mac",
    intro: "AudioSmith is a free, open-source voice studio for Apple silicon Macs from the maker ActNow. According to the maker, its speech, voice-cloning, dubbing, transcription and music models run on your Mac. This review covers what it does, what it needs, which model licences apply, how its privacy statements read and what to know about voice cloning.",
    metaDescription: "AudioSmith is a free, open-source Mac voice studio: text to speech, voice cloning, video dubbing and music, with models the maker says run on your Mac.",
    twitterDescription: "AudioSmith review: a free, open-source Mac voice studio that, according to its maker, runs speech, cloning, dubbing and music models on your Mac.",
    audience: "Podcasters, audiobook authors, video makers and developers with an Apple silicon Mac who want text to speech, voice cloning and dubbing that, according to the maker, runs on their own computer.",
    readTime: "12 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "audiosmith review",
      "audiosmith mac",
      "local text to speech mac",
      "voice cloning mac offline",
      "ai dubbing mac local",
      "open source voice studio"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith is a free, open-source Mac voice studio that, according to its maker ActNow, makes speech, clones and designs voices, dubs video, transcribes audio and generates music with models that run on your own Apple silicon Mac.** This review covers version 0.5.5, last updated by the maker on 31 December 2026. Cloning a person’s voice needs that person’s consent.",
    quickAnswerTop: {
      en: {
        question: "Is AudioSmith a local AI app?",
        answer: "According to its maker, yes: the README says speech is made and recognised on your Mac and the app works offline once its models are downloaded, though model downloads, the update check and optional cloud providers do use the network.",
        bullets: [
          "It needs macOS 15 or later on an Apple silicon Mac (M1 or later); the maker names 8 GB of RAM for the lightest model pack and 24 GB for the Quality pack.",
          "It is free and open source under AGPL-3.0; some model weights carry their own licences, one of them non-commercial.",
          "Version 0.5.5 (stable) is dated 31 December 2026."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get AudioSmith",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What AudioSmith Is",
        anchor: "what-is-audiosmith"
      },
      {
        label: "Setup",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Models and Your Data",
        anchor: "privacy"
      },
      {
        label: "Voice Cloning and Consent",
        anchor: "voice-cloning-consent"
      },
      {
        label: "Models and Their Licences",
        anchor: "models-licences"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Limits and Open Points",
        anchor: "limits"
      },
      {
        label: "Price and License",
        anchor: "pricing"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "From the Maker",
        anchor: "from-the-maker"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith is a free, open-source Mac app that makes speech, clones and designs voices, dubs video, transcribes audio and generates music with models the maker says run on your own Apple silicon Mac."
          },
          {
            type: "plain-terms",
            text: "You download the app and a model pack once; then, according to the maker, you can type text, drop in a video or record a voice and get audio back without an account or a cloud service."
          }
        ],
        items: [
          "Local route: the maker says the models run on your Mac (speech models through MLX on Apple silicon; NeuTTS Mini 1 on the CPU and Neural Engine) and work offline once downloaded.",
          "Privacy: the maker’s privacy policy says AudioSmith collects no usage statistics, does not send crash reports by itself and sends no computer identifier. Optional cloud translation or writing providers and a phone-calls feature are opt-in, according to the README.",
          "Voice cloning needs the consent of the person whose voice is cloned (this is not legal advice).",
          "Models: most listed weights are Apache-2.0 or MIT, but OmniVoice is CC BY-NC 4.0 (non-commercial) and a few others add conditions of use.",
          "Code and price: AGPL-3.0 and free, according to the maker’s site; Apple silicon Macs with macOS 15 or later only.",
          "Maintenance: version 0.5.5 of 31 December 2026 is stable; the first stable release, 0.5.0, dates from 16 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested AudioSmith. This review rests on the maker’s website, README, changelog and licence files."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get AudioSmith",
        content: [
          "**You download AudioSmith as a Mac app from the maker’s website or from GitHub; the AI models are downloaded separately inside the app.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            Item: "Download",
            Link: "[ActNow download page](https://actnow.dev/download/audiosmith)"
          },
          {
            Item: "Source code",
            Link: "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            Item: "Changelog",
            Link: "[AudioSmith changelog](https://actnow.dev/audiosmith/changelog)"
          },
          {
            Item: "Privacy policy",
            Link: "[ActNow privacy policy](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "The ActNow download page asks for a free ActNow account. The README says the installer (a DMG) can also be taken from [GitHub Releases](https://github.com/hehehai/AudioSmith/releases) without an account; the newest release there is 0.5.5, not marked as a prerelease, with an Apple silicon DMG attached. The README says releases are signed with a Developer ID and notarized by Apple. Requirements named by the maker: macOS 15 or later on Apple silicon (M1 or later), 8 GB of RAM for the Fast pack, 16 GB recommended, 24 GB for the Quality pack, and 1.3 to 17 GB of disk space for models."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "AudioSmith"
        ],
        rows: [
          {
            Attribute: "Version",
            AudioSmith: "0.5.5, 31 December 2026 (maker’s site)"
          },
          {
            Attribute: "Last upstream update",
            AudioSmith: "31 December 2026"
          },
          {
            Attribute: "Type",
            AudioSmith: "Native Mac app"
          },
          {
            Attribute: "Runs",
            AudioSmith: "Local on Apple silicon"
          },
          {
            Attribute: "Voice cloning",
            AudioSmith: "Yes, per README"
          },
          {
            Attribute: "Local API and MCP",
            AudioSmith: "Yes, on the Mac, per README"
          },
          {
            Attribute: "Platform",
            AudioSmith: "macOS 15+, Apple silicon"
          },
          {
            Attribute: "License",
            AudioSmith: "AGPL-3.0"
          },
          {
            Attribute: "Price",
            AudioSmith: "Free"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "What AudioSmith Is",
        content: [
          "**AudioSmith is a desktop voice studio that puts several speech tasks in one app, with a local API for scripts and AI agents.** The maker is ActNow, whose terms name ActionNow, LLC as the company behind it. According to the README and the maker’s site, it offers:"
        ],
        items: [
          "Text to speech with markup for pauses, pace and pronunciation, exported as WAV or M4A (MP3, FLAC and Opus need ffmpeg).",
          "Voice cloning from a short recording, and voice design from a text description in English or Chinese.",
          "Stories with several characters, and audiobooks from EPUB, TXT, Markdown or DOCX files, exported as M4B.",
          "Dubbing of a video into another language with cloned voices, a timeline editor and MP4 export.",
          "Transcription with speaker labels, dictation into any app with ⌘⇧Space, and a voice isolator that separates voices from music. Word-level timestamps and subtitle export (SRT, VTT, ASS) are included.",
          "Music generation of vocal songs and instrumentals with ACE-Step 1.5, plus an optional ACE Music V1 Flash model.",
          "A local MCP server with more than 60 tools, according to the README, and an OpenAI-compatible API on 127.0.0.1 port 3901 for scripts and AI agents."
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up AudioSmith",
        content: [
          "**Setup is a drag-and-drop install followed by a model download inside the app.** These steps summarise the README."
        ],
        numberedItems: [
          "Check that your Mac has Apple silicon (M1 or later) and macOS 15 or later.",
          "Download the DMG from the [ActNow download page](https://actnow.dev/download/audiosmith) or from [GitHub Releases](https://github.com/hehehai/AudioSmith/releases).",
          "Drag AudioSmith to Applications and open it; the README says releases are signed and notarized, so macOS asks only once to confirm.",
          "Follow the setup wizard, which checks your Mac and suggests a model pack; you can skip it and download models later under Settings → Models & network.",
          "Allow Microphone access for recording and dictation and Accessibility access for typing dictated text into other apps; the README says permissions are asked only when a feature needs them."
        ],
        note: "The README lists four packs: Fast (1.3 GB in English, 2.8 GB in Chinese; any Mac), Balanced (16 GB of RAM), Quality (24 GB) and Max (48 GB). Its speed figures were measured on a MacBook Air M4 with 24 GB; they are the maker’s own measurements."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**AudioSmith needs an Apple silicon Mac with macOS 15 or later; memory decides which model pack fits.**"
        ],
        items: [
          "**Memory:** 8 GB runs the Fast pack, 16 GB is recommended and 24 GB runs the Quality pack.",
          "**Disk:** 1.3–17 GB for models, depending on the pack; dialogue models add 2.4 GB and 10.9 GB.",
          "**Dialogue models:** *Dialogue · Light* needs 16 GB of memory, *Dialogue · One take* 24 GB.",
          "**Not supported:** Intel Macs, Windows and Linux are not listed."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Local Models and Your Data",
        content: [
          "**The maker says speech is made and recognised on your Mac and that the engine never connects to the network.** Its [README](https://github.com/hehehai/AudioSmith) adds that the app needs no account and works offline once models are downloaded, and the [ActNow privacy policy](https://actnow.dev/legal/privacy) (last updated 1 January 2027) says AudioSmith keeps your voices, recordings and results on your computer unless you use a feature that sends them to a service you choose, collects no usage statistics and does not send crash reports by itself.",
          "**The app still uses the network for a few things, according to the README.** These are model downloads from Hugging Face or a mirror, ffmpeg and yt-dlp when you download them, videos from links you paste, a daily update check against actnow.dev, feedback you choose to send, and a cloud writing or translation provider only if you set one up. A setting limits writing help and translation to local models. The Calls feature, an AI phone agent, needs your own Twilio account and a public tunnel.",
          "The README says the local API listens on 127.0.0.1 unless you share it on your network with a PIN. The privacy policy says update checks are counted without being linked to you, using a keyed hash of the IP address. Downloading from the ActNow website involves an account and the website’s own data handling, described in the same policy."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "Voice Cloning and Consent",
        content: [
          "**Cloning a person’s voice needs that person’s consent.** This is a plain note, not legal advice; rules differ by country, so check what applies to you before you clone or publish a voice.",
          "According to the README, quick clone asks for a recording and a recorded consent statement marks a voice as your own, every reference clip is rated and cleaned, and generated audio carries an AudioSeal watermark that is on by default and can be switched off under Settings → Privacy. The README also says the watermark does not survive time-stretching beyond about 5 percent, and that the Calls feature always says it is an AI and uses only designed or consented voices. Some model authors add their own conditions, such as no impersonation or deepfakes (see the model table)."
        ]
      },
      models: {
        id: "models-licences",
        title: "Models and Their Licences",
        content: [
          "**Model weights keep their own licences, separate from the AGPL-3.0 licence of the app.** The README lists the following, except NeuTTS Mini 1, which is taken from the 0.5.5 changelog; check each model’s own page before commercial use."
        ],
        columns: [
          "Model",
          "Used for",
          "Licence"
        ],
        rows: [
          {
            Model: "Qwen3-TTS 0.6B and 1.7B",
            "Used for": "Speech, cloning, voice design",
            Licence: "Apache-2.0"
          },
          {
            Model: "Kokoro 82M",
            "Used for": "Fast English voices",
            Licence: "Apache-2.0"
          },
          {
            Model: "Chatterbox Turbo",
            "Used for": "English cloning",
            Licence: "MIT"
          },
          {
            Model: "OmniVoice",
            "Used for": "600+ languages, cloning",
            Licence: "CC BY-NC 4.0 (non-commercial)"
          },
          {
            Model: "Irodori-TTS v4.1 Small",
            "Used for": "Natural Japanese speech",
            Licence: "MIT (author: no impersonation or deepfakes)"
          },
          {
            Model: "VibeVoice 1.5B",
            "Used for": "Long dialogue",
            Licence: "MIT (Microsoft: research use, no impersonation)"
          },
          {
            Model: "Qwen3-ASR 0.6B",
            "Used for": "Transcription, dictation",
            Licence: "Apache-2.0"
          },
          {
            Model: "Whisper large-v3 turbo",
            "Used for": "Other languages, speech to English",
            Licence: "MIT"
          },
          {
            Model: "Sortformer",
            "Used for": "Speaker turns (fallback)",
            Licence: "NVIDIA Open Model License"
          },
          {
            Model: "ACE Music V1 Flash",
            "Used for": "Optional music model",
            Licence: "Community License plus acceptable use policy"
          },
          {
            Model: "VOICEVOX / AivisSpeech",
            "Used for": "Japanese character voices",
            Licence: "Each character’s own terms"
          },
          {
            Model: "NeuTTS Mini 1",
            "Used for": "Light 9-language speech, cloning",
            Licence: "NeuTTS Open License 1.1 (revenue limit)"
          }
        ],
        note: "Sources: the Models table in the [README](https://github.com/hehehai/AudioSmith) and, for NeuTTS Mini 1, the [changelog](https://actnow.dev/audiosmith/changelog). The README says the app asks you to accept the OmniVoice licence before downloading it and asks you to review the ACE Music licence and acceptable use policy first. NeuTTS Mini 1 arrived in 0.5.5; its [licence](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) allows commercial use only below an annual revenue of one million US dollars."
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Audiobook.** Import an EPUB or DOCX, pick a narrator and export an M4B with chapters.",
          "**Dubbing.** Transcribe a video, translate it, assign voices and export an MP4 with one audio track per language.",
          "**Dictation.** Press ⌘⇧Space and speak into any app.",
          "**Scripts and agents.** Point an OpenAI SDK at `http://127.0.0.1:3901/v1` for speech and transcription."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting MP3 without ffmpeg.** MP3, Opus and FLAC export, WebM and MKV import and burned-in subtitles need ffmpeg.",
          "**Pasting links that need a sign-in.** X or Douyin links need a cookies.txt export from your browser.",
          "**Using any model commercially.** OmniVoice is non-commercial and NeuTTS Mini 1 has a revenue limit.",
          "**Stalled downloads in mainland China.** Choose Mirrors only under Settings → Models & network."
        ]
      },
      control: {
        id: "limits",
        title: "Limits and Open Points",
        content: [
          "**The stable line is very new.** 0.5.0, the first stable release, is dated 16 December 2026, and 0.5.5 followed on 31 December 2026; everything before it was beta. Keep your own backups.",
          "These are the points we would check before relying on it:"
        ],
        items: [
          "Apple silicon and macOS 15 or later only; no Windows, Linux or Intel Mac build is listed.",
          "The interface comes in English, Simplified Chinese, Japanese and Spanish, according to the README; no other interface language is listed.",
          "The dialogue models are evaluated for Chinese and English only, and voices cover different languages, so test your own language first.",
          "According to the README, the AGPL-3.0 licence requires offering the source of a modified version to users who reach it over a network, such as through its local API; some model weights are non-commercial.",
          "The privacy policy, terms and refund policy name ActionNow, LLC but give no company address or country."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Price and License",
        content: [
          "**AudioSmith is free, according to the maker’s site, which says “Free and open source (AGPL-3.0)”.** No price in any currency applies. The privacy policy says AudioSmith needs no licence code.",
          "The code is under AGPL-3.0; versions up to 0.4.0-beta.1 were Apache-2.0. If you run a modified AudioSmith for others to use over a network, the README says the AGPL requires you to offer them the source of your version. Model weights keep their own licences, listed in the table above."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith vs. Alternatives",
        content: [
          "These four directory entries also cover local voice and speech work, in different forms."
        ],
        columns: [
          "App",
          "Form",
          "Price and license",
          "Key difference"
        ],
        rows: [
          {
            App: "AudioSmith",
            Form: "Mac app",
            "Price and license": "Free, AGPL-3.0",
            "Key difference": "Dubbing, stories and music; Apple silicon only"
          },
          {
            App: "[Voicebox](/power-local-llm/voicebox-review)",
            Form: "Desktop app",
            "Price and license": "Free, MIT",
            "Key difference": "Mac, Windows and Linux"
          },
          {
            App: "[VoiceStudio](/power-local-llm/voicestudio-review)",
            Form: "Desktop app, CLI",
            "Price and license": "Free + paid Pro, AGPL-3.0",
            "Key difference": "Mac, Windows and Linux"
          },
          {
            App: "[MLX-Audio](/power-local-llm/mlx-audio-review)",
            Form: "Library and CLI",
            "Price and license": "Free, MIT",
            "Key difference": "Developer toolkit, no app"
          },
          {
            App: "[Univocal](/power-local-llm/univocal-review)",
            Form: "Mac app",
            "Price and license": "Paid, proprietary",
            "Key difference": "Read-aloud and dictation only"
          }
        ],
        note: "Details on the other tools come from our directory entries and can change; check each project."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "From the Maker",
        content: [
          "York of ActNow replied to this review with corrections on the release status, features and interface languages; they are applied. On 28 December 2026 York wrote again and sent no further corrections for this page. The note below is the maker’s own words, not PromptQuorum’s independent assessment.",
          "“I built AudioSmith because I wanted voice work to run on my own Mac, without uploading recordings or paying per character. It is for podcasters, audiobook authors and video makers, and for developers who need speech on localhost. What it does best is take a whole job from start to finish: a book becomes an M4B with chapters, or a video is dubbed in each speaker's own cloned voice. It is free and open source, and I keep working on speed and on more natural voices.”",
          "“AudioSmith puts text to speech, voice cloning, transcription and dubbing in one Mac app, using open models that run locally. It is free and open source under AGPL-3.0, so anyone can read how it works.”"
        ],
        note: "— York (ActNow), maker of AudioSmith"
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does AudioSmith work offline?",
            a: "The README says that once its models are downloaded the app works offline and the engine never connects to the network. Downloading models, links you paste, the daily update check and optional cloud writing or translation providers do use the network."
          },
          {
            q: "Do I need permission to clone a voice?",
            a: "Yes: cloning a person’s voice needs that person’s consent. This is not legal advice, and rules differ by country. The README says quick clone uses a recorded consent statement to mark a voice as your own, and that generated audio carries a watermark that is on by default."
          },
          {
            q: "Which Mac does AudioSmith need?",
            a: "macOS 15 or later on Apple silicon (M1 or later). The README says 8 GB of RAM runs the Fast pack, 16 GB is recommended and 24 GB runs the Quality pack. Intel Macs, Windows and Linux are not listed."
          },
          {
            q: "Can I use the generated voices commercially?",
            a: "That depends on the model. The app is AGPL-3.0, but model weights keep their own licences: OmniVoice is CC BY-NC 4.0, which is non-commercial, and some model authors ask for no impersonation. Read each model’s licence before commercial use; this is not legal advice. NeuTTS Mini 1 allows commercial use only if you or your organisation earn less than one million US dollars a year."
          },
          {
            q: "Which languages does AudioSmith support?",
            a: "That depends on the model. According to the README, Qwen3-ASR transcribes 30 languages, OmniVoice covers 600+ languages and the dialogue models are evaluated for Chinese and English only. The app’s own interface is in English, Simplified Chinese, Japanese and Spanish."
          },
          {
            q: "Is AudioSmith still maintained?",
            a: "The maker released version 0.5.5, a stable release, on 31 December 2026. It added the NeuTTS Mini 1 speech model."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "AudioSmith is worth testing if you have an Apple silicon Mac and want one local app for speech, voice cloning, dubbing and transcription, and you accept that it is young: the first stable release dates from 16 December 2026. The maker says everything runs on your Mac. Check the model licences, because one of them is non-commercial.",
          "Clone only voices you have consent for. If you need Windows or Linux, compare [Voicebox](/power-local-llm/voicebox-review) or [VoiceStudio](/power-local-llm/voicestudio-review); for a developer toolkit on a Mac, see [MLX-Audio](/power-local-llm/mlx-audio-review)."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[AudioSmith on actnow.dev](https://actnow.dev/audiosmith) — product page, version, price, licence.",
          "[AudioSmith changelog](https://actnow.dev/audiosmith/changelog) — version 0.5.5 and its date.",
          "[AudioSmith on GitHub](https://github.com/hehehai/AudioSmith) — README, models table, privacy section, licence.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — installer files and release history.",
          "[ActNow download page](https://actnow.dev/download/audiosmith) — download and account requirement.",
          "[ActNow privacy policy](https://actnow.dev/legal/privacy) — data handling, update checks, last updated 1 January 2027.",
          "[ActNow terms of service](https://actnow.dev/legal/terms) — company name, open-source apps.",
          "[ActNow refund policy](https://actnow.dev/legal/refunds) — company name on payments.",
          "[Release v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5) and the NeuTTS [licence text](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — newest release and licence condition."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Voicebox Review](/power-local-llm/voicebox-review) — a local voice studio for cloning, dictation and agents.",
          "[VoiceStudio Review](/power-local-llm/voicestudio-review) — a local studio for cloning, dubbing and transcription.",
          "[MLX-Audio Review](/power-local-llm/mlx-audio-review) — speech models for Apple silicon through MLX.",
          "[Univocal Review](/power-local-llm/univocal-review) — a Mac app for read-aloud and dictation.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "AudioSmith Review: Kostenloses Mac-Sprachstudio für Sprachausgabe, Stimmklonen und Synchronisation",
    seoTitle: "AudioSmith Review: Lokales Sprachstudio für den Mac",
    intro: "AudioSmith ist ein kostenloses, quelloffenes Sprachstudio für Macs mit Apple Silicon vom Entwickler ActNow. Laut Entwickler laufen die Modelle für Sprachausgabe, Stimmklonen, Synchronisation, Transkription und Musik auf Ihrem Mac. Diese Review zeigt, was es kann, was es braucht, welche Modelllizenzen gelten, wie die Datenschutzaussagen lauten und was beim Klonen von Stimmen zu beachten ist.",
    metaDescription: "AudioSmith ist ein kostenloses, quelloffenes Mac-Sprachstudio: Sprachausgabe, Stimmklonen, Video-Synchronisation und Musik, laut Entwickler lokal.",
    twitterDescription: "AudioSmith Review: ein kostenloses, quelloffenes Mac-Sprachstudio, das laut Entwickler Modelle für Sprache, Klonen, Synchronisation und Musik auf Ihrem Mac ausführt.",
    audience: "Podcaster, Hörbuchautoren, Videoproduzenten und Entwickler mit einem Mac mit Apple Silicon, die Sprachausgabe, Stimmklonen und Synchronisation wollen, die laut Entwickler auf dem eigenen Rechner läuft.",
    readTime: "12 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "audiosmith test",
      "audiosmith mac",
      "lokale sprachausgabe mac",
      "stimme klonen mac offline",
      "ki synchronisation mac lokal",
      "open source sprachstudio"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith ist ein kostenloses, quelloffenes Mac-Sprachstudio, das laut seinem Entwickler ActNow Sprache erzeugt, Stimmen klont und entwirft, Videos synchronisiert, Audio transkribiert und Musik generiert – mit Modellen, die auf Ihrem eigenen Mac mit Apple Silicon laufen.** Diese Review bezieht sich auf Version 0.5.5, vom Entwickler zuletzt am 31. Dezember 2026 aktualisiert. Das Klonen der Stimme einer Person erfordert deren Einwilligung.",
    quickAnswerTop: {
      de: {
        question: "Ist AudioSmith eine App für lokale KI?",
        answer: "Laut Entwickler ja: Die README besagt, dass Sprache auf Ihrem Mac erzeugt und erkannt wird, die App nach dem Herunterladen der Modelle offline funktioniert, wobei Modell-Downloads, die Update-Prüfung und optionale Cloud-Anbieter das Netzwerk nutzen.",
        bullets: [
          "Es braucht macOS 15 oder neuer auf einem Mac mit Apple Silicon (M1 oder neuer); der Entwickler nennt 8 GB RAM für das kleinste Modellpaket und 24 GB für das Quality-Paket.",
          "Es ist kostenlos und quelloffen unter AGPL-3.0; einige Modellgewichte haben eigene Lizenzen, eine davon nichtkommerziell.",
          "Version 0.5.5 (stabil) ist vom 31. Dezember 2026."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "AudioSmith beziehen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was AudioSmith ist",
        anchor: "what-is-audiosmith"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokale Modelle und Ihre Daten",
        anchor: "privacy"
      },
      {
        label: "Stimmklonen und Einwilligung",
        anchor: "voice-cloning-consent"
      },
      {
        label: "Modelle und ihre Lizenzen",
        anchor: "models-licences"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Grenzen und offene Punkte",
        anchor: "limits"
      },
      {
        label: "Preis und Lizenz",
        anchor: "pricing"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Vom Entwickler",
        anchor: "from-the-maker"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith ist eine kostenlose, quelloffene Mac-App, die Sprache erzeugt, Stimmen klont und entwirft, Videos synchronisiert, Audio transkribiert und Musik generiert – mit Modellen, die laut Entwickler auf Ihrem eigenen Mac mit Apple Silicon laufen."
          },
          {
            type: "plain-terms",
            text: "Sie laden die App und einmal ein Modellpaket herunter; danach können Sie laut Entwickler Text eingeben, ein Video hineinziehen oder eine Stimme aufnehmen und erhalten Audio zurück – ohne Konto und ohne Cloud-Dienst."
          }
        ],
        items: [
          "Lokaler Weg: Laut Entwickler laufen die Modelle auf Ihrem Mac (die Sprachmodelle über MLX auf Apple Silicon, NeuTTS Mini 1 auf CPU und Neural Engine) und funktionieren nach dem Herunterladen offline.",
          "Datenschutz: Laut der Datenschutzerklärung des Entwicklers erhebt AudioSmith keine Nutzungsstatistiken, sendet nicht von sich aus Absturzberichte und übermittelt keine Computerkennung. Optionale Cloud-Anbieter für Übersetzung oder Schreibhilfe und eine Telefonfunktion sind laut README freiwillig zuzuschalten.",
          "Das Klonen einer Stimme erfordert die Einwilligung der Person, deren Stimme geklont wird (keine Rechtsberatung).",
          "Modelle: Die meisten genannten Gewichte stehen unter Apache-2.0 oder MIT, doch OmniVoice steht unter CC BY-NC 4.0 (nichtkommerziell), und einige weitere haben Nutzungsbedingungen.",
          "Code und Preis: laut Website des Entwicklers AGPL-3.0 und kostenlos; nur Macs mit Apple Silicon und macOS 15 oder neuer.",
          "Pflege: Version 0.5.5 vom 31. Dezember 2026 ist stabil; die erste stabile Version, 0.5.0, ist vom 16. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat AudioSmith nicht selbst getestet. Diese Rezension stützt sich auf Website, README, Changelog und Lizenzdateien des Entwicklers."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "AudioSmith beziehen",
        content: [
          "**Sie laden AudioSmith als Mac-App von der Website des Entwicklers oder von GitHub herunter; die KI-Modelle werden separat in der App geladen.**"
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website",
            Link: "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            Eintrag: "Download",
            Link: "[ActNow-Downloadseite](https://actnow.dev/download/audiosmith)"
          },
          {
            Eintrag: "Quellcode",
            Link: "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            Eintrag: "Changelog",
            Link: "[AudioSmith-Changelog](https://actnow.dev/audiosmith/changelog)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[ActNow-Datenschutzerklärung](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "Die ActNow-Downloadseite verlangt ein kostenloses ActNow-Konto. Laut README lässt sich das Installationsabbild (DMG) auch ohne Konto von [GitHub Releases](https://github.com/hehehai/AudioSmith/releases) laden; die neueste dort ist 0.5.5, nicht als Vorabversion gekennzeichnet, mit einem DMG für Apple Silicon. Laut README sind Releases mit einer Developer ID signiert und von Apple notarisiert. Anforderungen laut Entwickler: macOS 15 oder neuer auf Apple Silicon (M1 oder neuer), 8 GB RAM für das Fast-Paket, 16 GB empfohlen, 24 GB für das Quality-Paket und 1,3 bis 17 GB Speicherplatz für Modelle."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "AudioSmith"
        ],
        rows: [
          {
            Merkmal: "Version",
            AudioSmith: "0.5.5, 31. Dezember 2026 (Website des Entwicklers)"
          },
          {
            Merkmal: "Letztes Upstream-Update",
            AudioSmith: "31. Dezember 2026"
          },
          {
            Merkmal: "Typ",
            AudioSmith: "Native Mac-App"
          },
          {
            Merkmal: "Läuft",
            AudioSmith: "Lokal auf Apple Silicon"
          },
          {
            Merkmal: "Stimmklonen",
            AudioSmith: "Ja, laut README"
          },
          {
            Merkmal: "Lokale API und MCP",
            AudioSmith: "Ja, auf dem Mac, laut README"
          },
          {
            Merkmal: "Plattform",
            AudioSmith: "macOS 15+, Apple Silicon"
          },
          {
            Merkmal: "Lizenz",
            AudioSmith: "AGPL-3.0"
          },
          {
            Merkmal: "Preis",
            AudioSmith: "Kostenlos"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "Was AudioSmith ist",
        content: [
          "**AudioSmith ist ein Desktop-Sprachstudio, das mehrere Sprachaufgaben in einer App bündelt, mit einer lokalen API für Skripte und KI-Agenten.** Entwickler ist ActNow; in dessen Nutzungsbedingungen steht ActionNow, LLC als dahinterstehendes Unternehmen. Laut README und Website des Entwicklers bietet es:"
        ],
        items: [
          "Sprachausgabe mit Markup für Pausen, Tempo und Aussprache, Export als WAV oder M4A (MP3, FLAC und Opus brauchen ffmpeg).",
          "Stimmklonen aus einer kurzen Aufnahme sowie Stimmdesign aus einer Textbeschreibung auf Englisch oder Chinesisch.",
          "Geschichten mit mehreren Figuren und Hörbücher aus EPUB-, TXT-, Markdown- oder DOCX-Dateien, Export als M4B.",
          "Synchronisation eines Videos in eine andere Sprache mit geklonten Stimmen, Timeline-Editor und MP4-Export.",
          "Transkription mit Sprecherzuordnung, Diktat in jede App mit ⌘⇧Leertaste und ein Stimmisolator, der Stimmen von Musik trennt. Zeitstempel auf Wortebene und Untertitelexport (SRT, VTT, ASS) sind enthalten.",
          "Musikgenerierung von Gesangsstücken und Instrumentals mit ACE-Step 1.5 sowie ein optionales Modell ACE Music V1 Flash.",
          "Ein lokaler MCP-Server mit mehr als 60 Werkzeugen laut README und eine OpenAI-kompatible API auf 127.0.0.1 Port 3901 für Skripte und KI-Agenten."
        ]
      },
      setup: {
        id: "setup",
        title: "AudioSmith einrichten",
        content: [
          "**Die Einrichtung ist eine Installation per Drag-and-drop, gefolgt von einem Modell-Download in der App.** Die Schritte fassen die README zusammen."
        ],
        numberedItems: [
          "Prüfen Sie, dass Ihr Mac Apple Silicon (M1 oder neuer) und macOS 15 oder neuer hat.",
          "Laden Sie das DMG von der [ActNow-Downloadseite](https://actnow.dev/download/audiosmith) oder von [GitHub Releases](https://github.com/hehehai/AudioSmith/releases).",
          "Ziehen Sie AudioSmith in „Programme“ und öffnen Sie es; laut README sind Releases signiert und notarisiert, daher fragt macOS nur einmal nach einer Bestätigung.",
          "Folgen Sie dem Einrichtungsassistenten, der Ihren Mac prüft und ein Modellpaket vorschlägt; Sie können ihn überspringen und Modelle später unter Einstellungen → Modelle & Netzwerk laden.",
          "Erlauben Sie den Mikrofonzugriff für Aufnahmen und Diktat sowie den Bedienungshilfen-Zugriff, damit diktierter Text in andere Apps getippt wird; laut README werden Berechtigungen nur abgefragt, wenn eine Funktion sie braucht."
        ],
        note: "Die README nennt vier Pakete: Fast (1,3 GB auf Englisch, 2,8 GB auf Chinesisch; jeder Mac), Balanced (16 GB RAM), Quality (24 GB) und Max (48 GB). Die Geschwindigkeitsangaben wurden auf einem MacBook Air M4 mit 24 GB gemessen; es sind Messungen des Entwicklers."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**AudioSmith braucht einen Mac mit Apple Silicon und macOS 15 oder neuer; der Arbeitsspeicher bestimmt das passende Modellpaket.**"
        ],
        items: [
          "**Arbeitsspeicher:** 8 GB reichen für das Fast-Paket, 16 GB sind empfohlen, 24 GB für das Quality-Paket.",
          "**Speicherplatz:** 1,3–17 GB für Modelle je nach Paket; die Dialogmodelle kommen mit 2,4 GB und 10,9 GB hinzu.",
          "**Dialogmodelle:** *Dialogue · Light* braucht 16 GB, *Dialogue · One take* 24 GB.",
          "**Nicht unterstützt:** Intel-Macs, Windows und Linux sind nicht aufgeführt."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Lokale Modelle und Ihre Daten",
        content: [
          "**Laut Entwickler wird Sprache auf Ihrem Mac erzeugt und erkannt, und die Engine baut nie eine Verbindung zum Netzwerk auf.** Die [README](https://github.com/hehehai/AudioSmith) ergänzt, dass die App kein Konto braucht und nach dem Herunterladen der Modelle offline funktioniert; die [ActNow-Datenschutzerklärung](https://actnow.dev/legal/privacy) (zuletzt aktualisiert am 1. Januar 2027) besagt, dass AudioSmith Ihre Stimmen, Aufnahmen und Ergebnisse auf Ihrem Computer behält, sofern Sie keine Funktion nutzen, die sie an einen von Ihnen gewählten Dienst sendet, keine Nutzungsstatistiken erhebt und Absturzberichte nicht von sich aus sendet.",
          "**Laut README nutzt die App das Netzwerk dennoch für einige Dinge.** Dazu gehören Modell-Downloads von Hugging Face oder einem Spiegelserver, ffmpeg und yt-dlp, wenn Sie sie herunterladen, Videos von eingefügten Links, eine tägliche Update-Prüfung bei actnow.dev, Feedback, das Sie selbst senden, sowie ein Cloud-Anbieter für Schreibhilfe oder Übersetzung nur, wenn Sie einen einrichten. Eine Einstellung beschränkt Schreibhilfe und Übersetzung auf lokale Modelle. Die Funktion „Calls“, ein KI-Telefonagent, braucht ein eigenes Twilio-Konto und einen öffentlichen Tunnel.",
          "Laut README lauscht die lokale API auf 127.0.0.1, sofern Sie sie nicht mit einer PIN in Ihrem Netzwerk freigeben. Die Datenschutzerklärung besagt, dass Update-Prüfungen gezählt werden, ohne sie mit Ihnen zu verknüpfen, über einen Hash der IP-Adresse mit Schlüssel. Der Download über die ActNow-Website bringt ein Konto und die eigene Datenverarbeitung der Website mit sich, die in derselben Erklärung beschrieben ist."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "Stimmklonen und Einwilligung",
        content: [
          "**Das Klonen der Stimme einer Person erfordert deren Einwilligung.** Das ist ein schlichter Hinweis, keine Rechtsberatung; die Regeln unterscheiden sich je nach Land, prüfen Sie daher, was für Sie gilt, bevor Sie eine Stimme klonen oder veröffentlichen.",
          "Laut README verlangt der Schnellklon eine Aufnahme, und eine aufgenommene Einwilligungserklärung kennzeichnet eine Stimme als Ihre eigene; jeder Referenzclip wird bewertet und bereinigt, und erzeugtes Audio trägt ein AudioSeal-Wasserzeichen, das standardmäßig aktiv ist und sich unter Einstellungen → Datenschutz abschalten lässt. Die README sagt außerdem, dass das Wasserzeichen Zeitdehnung über etwa 5 Prozent hinaus nicht übersteht und dass die Funktion „Calls“ stets angibt, eine KI zu sein, und nur entworfene oder mit Einwilligung geklonte Stimmen nutzt. Manche Modellautoren knüpfen eigene Bedingungen daran, etwa keine Imitation oder Deepfakes (siehe Modelltabelle)."
        ]
      },
      models: {
        id: "models-licences",
        title: "Modelle und ihre Lizenzen",
        content: [
          "**Modellgewichte behalten ihre eigenen Lizenzen, unabhängig von der AGPL-3.0-Lizenz der App.** Die README listet die folgenden, außer NeuTTS Mini 1, das aus dem Changelog zu 0.5.5 stammt; prüfen Sie vor kommerzieller Nutzung die Seite des jeweiligen Modells."
        ],
        columns: [
          "Modell",
          "Verwendung",
          "Lizenz"
        ],
        rows: [
          {
            Modell: "Qwen3-TTS 0.6B und 1.7B",
            Verwendung: "Sprache, Klonen, Stimmdesign",
            Lizenz: "Apache-2.0"
          },
          {
            Modell: "Kokoro 82M",
            Verwendung: "Schnelle englische Stimmen",
            Lizenz: "Apache-2.0"
          },
          {
            Modell: "Chatterbox Turbo",
            Verwendung: "Englisches Klonen",
            Lizenz: "MIT"
          },
          {
            Modell: "OmniVoice",
            Verwendung: "Über 600 Sprachen, Klonen",
            Lizenz: "CC BY-NC 4.0 (nichtkommerziell)"
          },
          {
            Modell: "Irodori-TTS v4.1 Small",
            Verwendung: "Natürliches Japanisch",
            Lizenz: "MIT (Autor: keine Imitation oder Deepfakes)"
          },
          {
            Modell: "VibeVoice 1.5B",
            Verwendung: "Lange Dialoge",
            Lizenz: "MIT (Microsoft: Forschung, keine Imitation)"
          },
          {
            Modell: "Qwen3-ASR 0.6B",
            Verwendung: "Transkription, Diktat",
            Lizenz: "Apache-2.0"
          },
          {
            Modell: "Whisper large-v3 turbo",
            Verwendung: "Weitere Sprachen, Sprache zu Englisch",
            Lizenz: "MIT"
          },
          {
            Modell: "Sortformer",
            Verwendung: "Sprecherwechsel (Ersatz)",
            Lizenz: "NVIDIA Open Model License"
          },
          {
            Modell: "ACE Music V1 Flash",
            Verwendung: "Optionales Musikmodell",
            Lizenz: "Community License plus Nutzungsrichtlinie"
          },
          {
            Modell: "VOICEVOX / AivisSpeech",
            Verwendung: "Japanische Figurenstimmen",
            Lizenz: "Eigene Bedingungen je Figur"
          },
          {
            Modell: "NeuTTS Mini 1",
            Verwendung: "Leichte Sprache und Klonen, 9 Sprachen",
            Lizenz: "NeuTTS Open License 1.1 (Umsatzgrenze)"
          }
        ],
        note: "Quellen: die Modelltabelle in der [README](https://github.com/hehehai/AudioSmith) und für NeuTTS Mini 1 das [Changelog](https://actnow.dev/audiosmith/changelog). Laut README bittet die App Sie, die OmniVoice-Lizenz vor dem Herunterladen zu akzeptieren, und bittet Sie, die ACE-Music-Lizenz und die Nutzungsrichtlinie vorher zu prüfen. NeuTTS Mini 1 kam mit 0.5.5; seine [Lizenz](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) erlaubt kommerzielle Nutzung nur unter 1 Million US-Dollar Jahresumsatz."
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Hörbuch.** EPUB oder DOCX importieren, Erzählstimme wählen und als M4B mit Kapiteln exportieren.",
          "**Synchronisation.** Video transkribieren, übersetzen, Stimmen zuweisen und als MP4 mit einer Tonspur je Sprache exportieren.",
          "**Diktat.** Mit ⌘⇧Space in jede App sprechen.",
          "**Skripte und Agenten.** Ein OpenAI-SDK auf `http://127.0.0.1:3901/v1` richten, für Sprachausgabe und Transkription."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**MP3 ohne ffmpeg erwarten.** Export als MP3, Opus und FLAC, WebM/MKV-Import und eingebrannte Untertitel brauchen ffmpeg.",
          "**Links mit Anmeldepflicht einfügen.** Links von X oder Douyin brauchen einen cookies.txt-Export aus dem Browser.",
          "**Jedes Modell kommerziell nutzen.** OmniVoice ist nichtkommerziell, NeuTTS Mini 1 hat eine Umsatzgrenze.",
          "**Hängende Downloads in Festlandchina.** Unter Einstellungen → Models & network „Mirrors only“ wählen."
        ]
      },
      control: {
        id: "limits",
        title: "Grenzen und offene Punkte",
        content: [
          "**Die stabile Reihe ist sehr neu.** 0.5.0, die erste stabile Version, ist vom 16. Dezember 2026, und 0.5.5 folgte am 31. Dezember 2026; alles davor war Beta. Führen Sie eigene Backups.",
          "Diese Punkte würden wir prüfen, bevor Sie sich darauf verlassen:"
        ],
        items: [
          "Nur Apple Silicon und macOS 15 oder neuer; ein Build für Windows, Linux oder Intel-Macs ist nicht aufgeführt.",
          "Die Oberfläche gibt es laut README auf Englisch, in vereinfachtem Chinesisch, auf Japanisch und auf Spanisch; weitere Oberflächensprachen sind nicht aufgeführt.",
          "Die Dialogmodelle sind nur für Chinesisch und Englisch evaluiert, und die Stimmen decken unterschiedliche Sprachen ab; testen Sie daher zuerst Ihre eigene Sprache.",
          "Laut README verlangt die AGPL-3.0, den Quellcode einer geänderten Version Nutzern anzubieten, die sie über ein Netzwerk erreichen, etwa über die lokale API; einige Modellgewichte sind nichtkommerziell.",
          "Datenschutzerklärung, Nutzungsbedingungen und Rückerstattungsrichtlinie nennen ActionNow, LLC, geben aber weder Firmenadresse noch Land an."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preis und Lizenz",
        content: [
          "**AudioSmith ist laut Website des Entwicklers kostenlos; dort steht „Free and open source (AGPL-3.0)“.** Ein Preis in einer Währung fällt nicht an. Laut Datenschutzerklärung braucht AudioSmith keinen Lizenzcode.",
          "Der Code steht unter AGPL-3.0; Versionen bis 0.4.0-beta.1 standen unter Apache-2.0. Wenn Sie ein geändertes AudioSmith für andere über ein Netzwerk bereitstellen, verlangt die AGPL laut README, dass Sie ihnen den Quellcode Ihrer Version anbieten. Modellgewichte behalten ihre eigenen Lizenzen, aufgeführt in der Tabelle oben."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith im Vergleich zu Alternativen",
        content: [
          "Diese vier Verzeichniseinträge decken ebenfalls lokale Sprach- und Audioarbeit ab, in unterschiedlicher Form."
        ],
        columns: [
          "App",
          "Form",
          "Preis und Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "AudioSmith",
            Form: "Mac-App",
            "Preis und Lizenz": "Gratis, AGPL-3.0",
            Hauptunterschied: "Synchronisation, Geschichten und Musik; nur Apple Silicon"
          },
          {
            App: "[Voicebox](/de/power-local-llm/voicebox-review)",
            Form: "Desktop-App",
            "Preis und Lizenz": "Gratis, MIT",
            Hauptunterschied: "Mac, Windows und Linux"
          },
          {
            App: "[VoiceStudio](/de/power-local-llm/voicestudio-review)",
            Form: "Desktop-App, CLI",
            "Preis und Lizenz": "Gratis + bezahlte Pro-Version, AGPL-3.0",
            Hauptunterschied: "Mac, Windows und Linux"
          },
          {
            App: "[MLX-Audio](/de/power-local-llm/mlx-audio-review)",
            Form: "Bibliothek und CLI",
            "Preis und Lizenz": "Gratis, MIT",
            Hauptunterschied: "Entwickler-Toolkit, keine App"
          },
          {
            App: "[Univocal](/de/power-local-llm/univocal-review)",
            Form: "Mac-App",
            "Preis und Lizenz": "Bezahlt, proprietär",
            Hauptunterschied: "Nur Vorlesen und Diktat"
          }
        ],
        note: "Angaben zu den anderen Tools stammen aus unseren Verzeichniseinträgen und können sich ändern; prüfen Sie jedes Projekt selbst."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Vom Entwickler",
        content: [
          "York von ActNow hat auf diese Übersicht mit Korrekturen zum Release-Stand, zu Funktionen und zu den Oberflächensprachen geantwortet; sie sind eingearbeitet. Am 28. Dezember 2026 hat York sich erneut gemeldet und für diese Seite keine weiteren Korrekturen geschickt. Die folgende Notiz gibt die Worte des Entwicklers wieder, keine unabhängige Bewertung von PromptQuorum.",
          "„Ich habe AudioSmith gebaut, weil ich wollte, dass Sprachproduktion auf meinem eigenen Mac läuft, ohne Aufnahmen hochzuladen oder pro Zeichen zu bezahlen. Es ist für Podcaster, Hörbuchautoren und Videomacher gedacht und für Entwickler, die Sprachfunktionen auf localhost brauchen. Am besten ist es darin, eine ganze Aufgabe von Anfang bis Ende zu erledigen: Aus einem Buch wird ein M4B mit Kapiteln, oder ein Video wird mit der geklonten Stimme jeder sprechenden Person synchronisiert. Es ist kostenlos und quelloffen, und ich arbeite weiter an der Geschwindigkeit und an natürlicheren Stimmen.“",
          "„AudioSmith vereint Text-to-Speech, Stimmklonen, Transkription und Synchronisation in einer Mac-App und nutzt dafür offene Modelle, die lokal laufen. Es ist kostenlos und Open Source unter AGPL-3.0, sodass jeder nachlesen kann, wie es funktioniert.“"
        ],
        note: "— York (ActNow), Entwickler von AudioSmith"
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert AudioSmith offline?",
            a: "Laut README funktioniert die App nach dem Herunterladen der Modelle offline, und die Engine baut nie eine Verbindung zum Netzwerk auf. Modell-Downloads, eingefügte Links, die tägliche Update-Prüfung und optionale Cloud-Anbieter für Schreibhilfe oder Übersetzung nutzen das Netzwerk."
          },
          {
            q: "Brauche ich eine Erlaubnis, um eine Stimme zu klonen?",
            a: "Ja: Das Klonen der Stimme einer Person erfordert deren Einwilligung. Das ist keine Rechtsberatung, und die Regeln unterscheiden sich je nach Land. Laut README nutzt der Schnellklon eine aufgenommene Einwilligungserklärung, um eine Stimme als Ihre eigene zu kennzeichnen, und erzeugtes Audio trägt ein Wasserzeichen, das standardmäßig aktiv ist."
          },
          {
            q: "Welchen Mac braucht AudioSmith?",
            a: "macOS 15 oder neuer auf Apple Silicon (M1 oder neuer). Laut README läuft das Fast-Paket mit 8 GB RAM, 16 GB sind empfohlen und 24 GB betreiben das Quality-Paket. Intel-Macs, Windows und Linux sind nicht aufgeführt."
          },
          {
            q: "Darf ich die erzeugten Stimmen kommerziell nutzen?",
            a: "Das hängt vom Modell ab. Die App steht unter AGPL-3.0, doch Modellgewichte behalten ihre eigenen Lizenzen: OmniVoice steht unter CC BY-NC 4.0 und ist damit nichtkommerziell, und einige Modellautoren bitten darum, niemanden zu imitieren. Lesen Sie vor kommerzieller Nutzung die Lizenz jedes Modells; das ist keine Rechtsberatung. NeuTTS Mini 1 erlaubt kommerzielle Nutzung nur, wenn Sie oder Ihre Organisation weniger als 1 Million US-Dollar im Jahr umsetzen."
          },
          {
            q: "Welche Sprachen unterstützt AudioSmith?",
            a: "Das hängt vom Modell ab. Laut README transkribiert Qwen3-ASR 30 Sprachen, OmniVoice deckt über 600 Sprachen ab, und die Dialogmodelle sind nur für Chinesisch und Englisch evaluiert. Die Oberfläche der App gibt es auf Englisch, in vereinfachtem Chinesisch, auf Japanisch und auf Spanisch, nicht auf Deutsch."
          },
          {
            q: "Wird AudioSmith noch gepflegt?",
            a: "Der Entwickler hat die stabile Version 0.5.5 am 31. Dezember 2026 veröffentlicht. Sie ergänzt das Sprachmodell NeuTTS Mini 1."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "AudioSmith lohnt einen Test, wenn Sie einen Mac mit Apple Silicon haben und eine lokale App für Sprachausgabe, Stimmklonen, Synchronisation und Transkription wollen und akzeptieren, dass es jung ist: Die erste stabile Version ist vom 16. Dezember 2026. Der Entwickler sagt, dass alles auf Ihrem Mac läuft; prüfen Sie die Modelllizenzen, denn eine davon ist nichtkommerziell.",
          "Klonen Sie nur Stimmen, für die Sie eine Einwilligung haben. Brauchen Sie Windows oder Linux, vergleichen Sie [Voicebox](/de/power-local-llm/voicebox-review) oder [VoiceStudio](/de/power-local-llm/voicestudio-review); für ein Entwickler-Toolkit auf dem Mac siehe [MLX-Audio](/de/power-local-llm/mlx-audio-review)."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[AudioSmith auf actnow.dev](https://actnow.dev/audiosmith) — Produktseite, Version, Preis, Lizenz.",
          "[AudioSmith-Changelog](https://actnow.dev/audiosmith/changelog) — Version 0.5.5 und ihr Datum.",
          "[AudioSmith auf GitHub](https://github.com/hehehai/AudioSmith) — README, Modelltabelle, Datenschutzabschnitt, Lizenz.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — Installationsdateien und Versionsverlauf.",
          "[ActNow-Downloadseite](https://actnow.dev/download/audiosmith) — Download und Kontopflicht.",
          "[ActNow-Datenschutzerklärung](https://actnow.dev/legal/privacy) — Datenverarbeitung, Update-Prüfungen, zuletzt aktualisiert am 1. Januar 2027.",
          "[ActNow-Nutzungsbedingungen](https://actnow.dev/legal/terms) — Firmenname, Open-Source-Apps.",
          "[ActNow-Rückerstattungsrichtlinie](https://actnow.dev/legal/refunds) — Firmenname bei Zahlungen.",
          "[Release v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5) und der NeuTTS-[Lizenztext](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — neueste Version und Lizenzbedingung."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Voicebox im Test](/de/power-local-llm/voicebox-review) — ein lokales Sprachstudio für Klonen, Diktat und Agenten.",
          "[VoiceStudio im Test](/de/power-local-llm/voicestudio-review) — ein lokales Studio für Klonen, Synchronisation und Transkription.",
          "[MLX-Audio im Test](/de/power-local-llm/mlx-audio-review) — Sprachmodelle für Apple Silicon über MLX.",
          "[Univocal im Test](/de/power-local-llm/univocal-review) — eine Mac-App zum Vorlesen und Diktieren.",
          "[Das komplette Verzeichnis für lokale LLM-Software](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "Reseña de AudioSmith: estudio de voz gratuito para Mac con síntesis de voz, clonación y doblaje",
    seoTitle: "Reseña de AudioSmith: estudio de voz local para Mac",
    intro: "AudioSmith es un estudio de voz gratuito y de código abierto para Mac con Apple silicon, del desarrollador ActNow. Según el desarrollador, sus modelos de síntesis de voz, clonación de voz, doblaje, transcripción y música se ejecutan en tu Mac. Esta reseña explica qué hace, qué necesita, qué licencias tienen sus modelos, qué dicen sus declaraciones de privacidad y qué debes saber sobre la clonación de voz.",
    metaDescription: "AudioSmith, estudio de voz gratuito y de código abierto para Mac: texto a voz, clonación, doblaje de vídeo y música, en local según su desarrollador.",
    twitterDescription: "Reseña de AudioSmith: un estudio de voz gratuito y de código abierto para Mac que, según su desarrollador, ejecuta en tu Mac modelos de voz, clonación, doblaje y música.",
    audience: "Podcasters, autores de audiolibros, creadores de vídeo y desarrolladores con un Mac con Apple silicon que quieren texto a voz, clonación de voz y doblaje que, según el desarrollador, se ejecutan en su propio equipo.",
    readTime: "12 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "reseña audiosmith",
      "audiosmith mac",
      "texto a voz local mac",
      "clonar voz mac sin conexión",
      "doblaje ia mac local",
      "estudio de voz código abierto"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith es un estudio de voz gratuito y de código abierto para Mac que, según su desarrollador ActNow, genera voz, clona y diseña voces, dobla vídeos, transcribe audio y genera música con modelos que se ejecutan en tu propio Mac con Apple silicon.** Esta reseña cubre la versión 0.5.5, actualizada por última vez por el desarrollador el 31 de diciembre de 2026. Clonar la voz de una persona requiere su consentimiento.",
    quickAnswerTop: {
      es: {
        question: "¿AudioSmith es una app de IA local?",
        answer: "Según su desarrollador, sí: el README dice que la voz se genera y se reconoce en tu Mac, y que la app funciona sin conexión una vez descargados los modelos, aunque las descargas de modelos, la comprobación de actualizaciones y los proveedores en la nube opcionales sí usan la red.",
        bullets: [
          "Necesita macOS 15 o posterior en un Mac con Apple silicon (M1 o posterior); el desarrollador indica 8 GB de RAM para el paquete de modelos más ligero y 24 GB para el paquete Quality.",
          "Es gratuito y de código abierto con licencia AGPL-3.0; algunos pesos de modelo tienen licencias propias, una de ellas no comercial.",
          "La versión 0.5.5 (estable) es del 31 de diciembre de 2026."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener AudioSmith",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué es AudioSmith",
        anchor: "what-is-audiosmith"
      },
      {
        label: "Configuración",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locales y tus datos",
        anchor: "privacy"
      },
      {
        label: "Clonación de voz y consentimiento",
        anchor: "voice-cloning-consent"
      },
      {
        label: "Modelos y sus licencias",
        anchor: "models-licences"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Límites y puntos abiertos",
        anchor: "limits"
      },
      {
        label: "Precio y licencia",
        anchor: "pricing"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Del desarrollador",
        anchor: "from-the-maker"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith es una app gratuita y de código abierto para Mac que genera voz, clona y diseña voces, dobla vídeos, transcribe audio y genera música con modelos que, según el desarrollador, se ejecutan en tu propio Mac con Apple silicon."
          },
          {
            type: "plain-terms",
            text: "Descargas la app y un paquete de modelos una sola vez; después, según el desarrollador, puedes escribir texto, arrastrar un vídeo o grabar una voz y obtener audio sin cuenta y sin servicio en la nube."
          }
        ],
        items: [
          "Vía local: el desarrollador dice que los modelos se ejecutan en tu Mac (los de voz mediante MLX en Apple silicon; NeuTTS Mini 1 en la CPU y el Neural Engine) y funcionan sin conexión una vez descargados.",
          "Privacidad: la política de privacidad del desarrollador dice que AudioSmith no recopila estadísticas de uso, no envía por sí solo informes de fallos ni envía ningún identificador del equipo. Los proveedores en la nube opcionales para traducción o redacción y una función de llamadas telefónicas son opcionales, según el README.",
          "Clonar una voz requiere el consentimiento de la persona cuya voz se clona (esto no es asesoramiento legal).",
          "Modelos: la mayoría de los pesos listados son Apache-2.0 o MIT, pero OmniVoice es CC BY-NC 4.0 (no comercial) y algunos más añaden condiciones de uso.",
          "Código y precio: AGPL-3.0 y gratuito, según el sitio del desarrollador; solo Mac con Apple silicon y macOS 15 o posterior.",
          "Mantenimiento: la versión 0.5.5 del 31 de diciembre de 2026 es estable; la primera versión estable, la 0.5.0, es del 16 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado AudioSmith en la práctica. Esta reseña se basa en la web, el README, el registro de cambios y los archivos de licencia del desarrollador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener AudioSmith",
        content: [
          "**Descargas AudioSmith como app de Mac desde el sitio del desarrollador o desde GitHub; los modelos de IA se descargan aparte dentro de la app.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            Elemento: "Descarga",
            Enlace: "[Página de descarga de ActNow](https://actnow.dev/download/audiosmith)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            Elemento: "Registro de cambios",
            Enlace: "[Registro de cambios de AudioSmith](https://actnow.dev/audiosmith/changelog)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad de ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "La página de descarga de ActNow pide una cuenta gratuita de ActNow. Según el README, el instalador (un DMG) también se puede descargar sin cuenta desde [GitHub Releases](https://github.com/hehehai/AudioSmith/releases); la más reciente allí es la 0.5.5, no marcada como preliminar, con un DMG para Apple silicon. El README dice que las versiones están firmadas con un Developer ID y notarizadas por Apple. Requisitos indicados por el desarrollador: macOS 15 o posterior en Apple silicon (M1 o posterior), 8 GB de RAM para el paquete Fast, 16 GB recomendados, 24 GB para el paquete Quality y de 1.3 a 17 GB de disco para los modelos."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "AudioSmith"
        ],
        rows: [
          {
            Atributo: "Versión",
            AudioSmith: "0.5.5, 31 de diciembre de 2026 (sitio del desarrollador)"
          },
          {
            Atributo: "Última actualización upstream",
            AudioSmith: "31 de diciembre de 2026"
          },
          {
            Atributo: "Tipo",
            AudioSmith: "App nativa de Mac"
          },
          {
            Atributo: "Se ejecuta",
            AudioSmith: "En local en Apple silicon"
          },
          {
            Atributo: "Clonación de voz",
            AudioSmith: "Sí, según el README"
          },
          {
            Atributo: "API local y MCP",
            AudioSmith: "Sí, en el Mac, según el README"
          },
          {
            Atributo: "Plataforma",
            AudioSmith: "macOS 15+, Apple silicon"
          },
          {
            Atributo: "Licencia",
            AudioSmith: "AGPL-3.0"
          },
          {
            Atributo: "Precio",
            AudioSmith: "Gratis"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "Qué es AudioSmith",
        content: [
          "**AudioSmith es un estudio de voz de escritorio que reúne varias tareas de voz en una sola app, con una API local para scripts y agentes de IA.** El desarrollador es ActNow, cuyos términos nombran a ActionNow, LLC como la empresa detrás. Según el README y el sitio del desarrollador, ofrece:"
        ],
        items: [
          "Texto a voz con marcado para pausas, ritmo y pronunciación, exportado como WAV o M4A (MP3, FLAC y Opus requieren ffmpeg).",
          "Clonación de voz a partir de una grabación corta y diseño de voz a partir de una descripción en inglés o chino.",
          "Historias con varios personajes y audiolibros a partir de archivos EPUB, TXT, Markdown o DOCX, exportados como M4B.",
          "Doblaje de un vídeo a otro idioma con voces clonadas, editor de línea de tiempo y exportación a MP4.",
          "Transcripción con etiquetas de hablante, dictado en cualquier app con ⌘⇧Espacio y un aislador de voz que separa las voces de la música. Incluye marcas de tiempo por palabra y exportación de subtítulos (SRT, VTT, ASS).",
          "Generación de música con canciones con voz e instrumentales mediante ACE-Step 1.5, más un modelo opcional ACE Music V1 Flash.",
          "Un servidor MCP local con más de 60 herramientas, según el README, y una API compatible con OpenAI en 127.0.0.1, puerto 3901, para scripts y agentes de IA."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar AudioSmith",
        content: [
          "**La configuración es una instalación de arrastrar y soltar seguida de la descarga de modelos dentro de la app.** Estos pasos resumen el README."
        ],
        numberedItems: [
          "Comprueba que tu Mac tiene Apple silicon (M1 o posterior) y macOS 15 o posterior.",
          "Descarga el DMG desde la [página de descarga de ActNow](https://actnow.dev/download/audiosmith) o desde [GitHub Releases](https://github.com/hehehai/AudioSmith/releases).",
          "Arrastra AudioSmith a Aplicaciones y ábrela; el README dice que las versiones están firmadas y notarizadas, por lo que macOS pide confirmación una sola vez.",
          "Sigue el asistente de configuración, que revisa tu Mac y sugiere un paquete de modelos; puedes omitirlo y descargar modelos más tarde en Ajustes → Modelos y red.",
          "Permite el acceso al micrófono para grabar y dictar y el acceso de accesibilidad para escribir el texto dictado en otras apps; el README dice que los permisos se piden solo cuando una función los necesita."
        ],
        note: "El README enumera cuatro paquetes: Fast (1.3 GB en inglés, 2.8 GB en chino; cualquier Mac), Balanced (16 GB de RAM), Quality (24 GB) y Max (48 GB). Sus cifras de velocidad se midieron en un MacBook Air M4 con 24 GB; son mediciones del propio desarrollador."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**AudioSmith necesita un Mac con Apple silicon y macOS 15 o posterior; la memoria decide qué paquete de modelos encaja.**"
        ],
        items: [
          "**Memoria:** 8 GB para el paquete Fast, 16 GB recomendados y 24 GB para el paquete Quality.",
          "**Disco:** de 1,3 a 17 GB de modelos según el paquete; los de diálogo añaden 2,4 GB y 10,9 GB.",
          "**Modelos de diálogo:** *Dialogue · Light* necesita 16 GB y *Dialogue · One take* 24 GB.",
          "**No compatible:** no figuran Mac Intel, Windows ni Linux."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Modelos locales y tus datos",
        content: [
          "**El desarrollador dice que la voz se genera y se reconoce en tu Mac y que el motor nunca se conecta a la red.** Su [README](https://github.com/hehehai/AudioSmith) añade que la app no necesita cuenta y funciona sin conexión una vez descargados los modelos, y la [política de privacidad de ActNow](https://actnow.dev/legal/privacy) (última actualización: 1 de enero de 2027) dice que AudioSmith conserva tus voces, grabaciones y resultados en tu equipo salvo que uses una función que los envíe a un servicio elegido por ti, no recopila estadísticas de uso y no envía informes de fallos por sí solo.",
          "**Según el README, la app sí usa la red para algunas cosas.** Son las descargas de modelos desde Hugging Face o un espejo, ffmpeg y yt-dlp cuando los descargas, vídeos de enlaces que pegas, una comprobación diaria de actualizaciones en actnow.dev, comentarios que decides enviar y un proveedor en la nube de redacción o traducción solo si lo configuras. Un ajuste limita la ayuda de redacción y la traducción a modelos locales. La función Calls, un agente telefónico de IA, necesita tu propia cuenta de Twilio y un túnel público.",
          "El README dice que la API local escucha en 127.0.0.1, salvo que la compartas en tu red con un PIN. La política de privacidad dice que las comprobaciones de actualización se cuentan sin vincularlas contigo, mediante un hash con clave de la dirección IP. Descargar desde el sitio de ActNow implica una cuenta y el tratamiento de datos propio del sitio, descrito en la misma política."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "Clonación de voz y consentimiento",
        content: [
          "**Clonar la voz de una persona requiere el consentimiento de esa persona.** Es una nota sencilla, no asesoramiento legal; las normas varían según el país, así que comprueba qué te aplica antes de clonar o publicar una voz.",
          "Según el README, el clonado rápido pide una grabación y una declaración de consentimiento grabada marca una voz como tuya; cada clip de referencia se puntúa y se limpia, y el audio generado lleva una marca de agua AudioSeal activada por defecto que se puede desactivar en Ajustes → Privacidad. El README también dice que la marca de agua no sobrevive a un estiramiento temporal de más de un 5 % aproximadamente y que la función Calls siempre indica que es una IA y solo usa voces diseñadas o clonadas con consentimiento. Algunos autores de modelos añaden sus propias condiciones, como no suplantar identidades ni crear deepfakes (consulta la tabla de modelos)."
        ]
      },
      models: {
        id: "models-licences",
        title: "Modelos y sus licencias",
        content: [
          "**Los pesos de los modelos conservan sus propias licencias, distintas de la licencia AGPL-3.0 de la app.** El README enumera los siguientes, salvo NeuTTS Mini 1, que procede del registro de cambios de la 0.5.5; consulta la página de cada modelo antes de un uso comercial."
        ],
        columns: [
          "Modelo",
          "Uso",
          "Licencia"
        ],
        rows: [
          {
            Modelo: "Qwen3-TTS 0.6B y 1.7B",
            Uso: "Voz, clonación, diseño de voz",
            Licencia: "Apache-2.0"
          },
          {
            Modelo: "Kokoro 82M",
            Uso: "Voces rápidas en inglés",
            Licencia: "Apache-2.0"
          },
          {
            Modelo: "Chatterbox Turbo",
            Uso: "Clonación en inglés",
            Licencia: "MIT"
          },
          {
            Modelo: "OmniVoice",
            Uso: "Más de 600 idiomas, clonación",
            Licencia: "CC BY-NC 4.0 (no comercial)"
          },
          {
            Modelo: "Irodori-TTS v4.1 Small",
            Uso: "Voz natural en japonés",
            Licencia: "MIT (autor: sin suplantación ni deepfakes)"
          },
          {
            Modelo: "VibeVoice 1.5B",
            Uso: "Diálogos largos",
            Licencia: "MIT (Microsoft: investigación, sin suplantación)"
          },
          {
            Modelo: "Qwen3-ASR 0.6B",
            Uso: "Transcripción, dictado",
            Licencia: "Apache-2.0"
          },
          {
            Modelo: "Whisper large-v3 turbo",
            Uso: "Otros idiomas, voz a inglés",
            Licencia: "MIT"
          },
          {
            Modelo: "Sortformer",
            Uso: "Turnos de hablante (alternativa)",
            Licencia: "NVIDIA Open Model License"
          },
          {
            Modelo: "ACE Music V1 Flash",
            Uso: "Modelo de música opcional",
            Licencia: "Community License y política de uso aceptable"
          },
          {
            Modelo: "VOICEVOX / AivisSpeech",
            Uso: "Voces de personajes japoneses",
            Licencia: "Condiciones de cada personaje"
          },
          {
            Modelo: "NeuTTS Mini 1",
            Uso: "Voz y clonación ligeras, 9 idiomas",
            Licencia: "NeuTTS Open License 1.1 (límite de ingresos)"
          }
        ],
        note: "Fuentes: la tabla de modelos del [README](https://github.com/hehehai/AudioSmith) y, para NeuTTS Mini 1, el [registro de cambios](https://actnow.dev/audiosmith/changelog). El README dice que la app te pide aceptar la licencia de OmniVoice antes de descargarlo y te pide revisar antes la licencia y la política de uso aceptable de ACE Music. NeuTTS Mini 1 llegó con la 0.5.5; su [licencia](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) permite el uso comercial solo por debajo de 1 millón de dólares estadounidenses de ingresos anuales."
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Audiolibro.** Importa un EPUB o DOCX, elige narrador y exporta un M4B con capítulos.",
          "**Doblaje.** Transcribe un vídeo, tradúcelo, asigna voces y exporta un MP4 con una pista de audio por idioma.",
          "**Dictado.** Pulsa ⌘⇧Space y habla en cualquier app.",
          "**Scripts y agentes.** Apunta un SDK de OpenAI a `http://127.0.0.1:3901/v1` para voz y transcripción."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar MP3 sin ffmpeg.** Exportar MP3, Opus y FLAC, importar WebM/MKV e incrustar subtítulos requiere ffmpeg.",
          "**Pegar enlaces que piden inicio de sesión.** Los de X o Douyin necesitan exportar cookies.txt desde el navegador.",
          "**Usar cualquier modelo comercialmente.** OmniVoice no es comercial y NeuTTS Mini 1 tiene límite de ingresos.",
          "**Descargas atascadas en China continental.** Elige «Mirrors only» en Ajustes → Models & network."
        ]
      },
      control: {
        id: "limits",
        title: "Límites y puntos abiertos",
        content: [
          "**La línea estable es muy reciente.** La 0.5.0, primera versión estable, es del 16 de diciembre de 2026, y la 0.5.5 llegó el 31 de diciembre de 2026; todo lo anterior era beta. Haz tus propias copias de seguridad.",
          "Estos son los puntos que revisaríamos antes de depender de él:"
        ],
        items: [
          "Solo Apple silicon y macOS 15 o posterior; no se lista ninguna versión para Windows, Linux ni Mac Intel.",
          "La interfaz está en inglés, chino simplificado, japonés y español, según el README; no se lista ningún otro idioma de interfaz.",
          "Los modelos de diálogo se evalúan solo para chino e inglés y las voces cubren idiomas distintos, así que prueba primero tu propio idioma.",
          "Según el README, la licencia AGPL-3.0 exige ofrecer el código fuente de una versión modificada a los usuarios que accedan a ella por red, por ejemplo a través de su API local; algunos pesos de modelo no son comerciales.",
          "La política de privacidad, los términos y la política de reembolso nombran a ActionNow, LLC, pero no indican dirección ni país de la empresa."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Precio y licencia",
        content: [
          "**AudioSmith es gratuito, según el sitio del desarrollador, que dice «Free and open source (AGPL-3.0)».** No se aplica ningún precio en ninguna moneda. La política de privacidad dice que AudioSmith no necesita código de licencia.",
          "El código tiene licencia AGPL-3.0; las versiones hasta la 0.4.0-beta.1 eran Apache-2.0. Si ejecutas una versión modificada de AudioSmith para que otros la usen por red, el README dice que la AGPL te obliga a ofrecerles el código fuente de tu versión. Los pesos de los modelos conservan sus propias licencias, indicadas en la tabla anterior."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith frente a alternativas",
        content: [
          "Estas cuatro entradas del directorio también cubren trabajo local con voz y habla, en formatos distintos."
        ],
        columns: [
          "App",
          "Formato",
          "Precio y licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "AudioSmith",
            Formato: "App de Mac",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "Doblaje, historias y música; solo Apple silicon"
          },
          {
            App: "[Voicebox](/es/power-local-llm/voicebox-review)",
            Formato: "App de escritorio",
            "Precio y licencia": "Gratis, MIT",
            "Diferencia clave": "Mac, Windows y Linux"
          },
          {
            App: "[VoiceStudio](/es/power-local-llm/voicestudio-review)",
            Formato: "App de escritorio, CLI",
            "Precio y licencia": "Gratis + Pro de pago, AGPL-3.0",
            "Diferencia clave": "Mac, Windows y Linux"
          },
          {
            App: "[MLX-Audio](/es/power-local-llm/mlx-audio-review)",
            Formato: "Biblioteca y CLI",
            "Precio y licencia": "Gratis, MIT",
            "Diferencia clave": "Kit para desarrolladores, sin app"
          },
          {
            App: "[Univocal](/es/power-local-llm/univocal-review)",
            Formato: "App de Mac",
            "Precio y licencia": "De pago, propietaria",
            "Diferencia clave": "Solo lectura en voz alta y dictado"
          }
        ],
        note: "Los datos de las otras herramientas proceden de nuestras entradas del directorio y pueden cambiar; consulta cada proyecto."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Del desarrollador",
        content: [
          "York, de ActNow, respondió a esta reseña con correcciones sobre el estado de las versiones, las funciones y los idiomas de la interfaz; ya están aplicadas. El 28 de diciembre de 2026, York volvió a escribir y no envió más correcciones para esta página. La nota siguiente son las palabras del desarrollador, no una valoración independiente de PromptQuorum.",
          "“Creé AudioSmith porque quería que el trabajo de voz se ejecutara en mi propio Mac, sin subir grabaciones ni pagar por carácter. Es para podcasters, autores de audiolibros y creadores de vídeo, y para desarrolladores que necesitan voz en localhost. Lo que mejor hace es completar un trabajo de principio a fin: un libro se convierte en un M4B con capítulos, o un vídeo se dobla con la voz clonada de cada hablante. Es gratuito y de código abierto, y sigo trabajando en la velocidad y en voces más naturales.”",
          "“AudioSmith reúne texto a voz, clonación de voz, transcripción y doblaje en una sola app para Mac, con modelos abiertos que se ejecutan en local. Es gratuito y de código abierto bajo AGPL-3.0, así que cualquiera puede ver cómo funciona.”"
        ],
        note: "— York (ActNow), desarrollador de AudioSmith"
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿AudioSmith funciona sin conexión?",
            a: "El README dice que, una vez descargados los modelos, la app funciona sin conexión y el motor nunca se conecta a la red. Las descargas de modelos, los enlaces que pegas, la comprobación diaria de actualizaciones y los proveedores en la nube opcionales de redacción o traducción sí usan la red."
          },
          {
            q: "¿Necesito permiso para clonar una voz?",
            a: "Sí: clonar la voz de una persona requiere su consentimiento. Esto no es asesoramiento legal y las normas varían según el país. Según el README, el clonado rápido usa una declaración de consentimiento grabada para marcar una voz como tuya, y el audio generado lleva una marca de agua activada por defecto."
          },
          {
            q: "¿Qué Mac necesita AudioSmith?",
            a: "macOS 15 o posterior en Apple silicon (M1 o posterior). Según el README, 8 GB de RAM ejecutan el paquete Fast, se recomiendan 16 GB y 24 GB ejecutan el paquete Quality. No se listan Mac Intel, Windows ni Linux."
          },
          {
            q: "¿Puedo usar las voces generadas con fines comerciales?",
            a: "Depende del modelo. La app es AGPL-3.0, pero los pesos de los modelos conservan sus propias licencias: OmniVoice es CC BY-NC 4.0, que no es comercial, y algunos autores de modelos piden no suplantar identidades. Lee la licencia de cada modelo antes de un uso comercial; esto no es asesoramiento legal. NeuTTS Mini 1 permite el uso comercial solo si tú o tu organización ingresáis menos de 1 millón de dólares estadounidenses al año."
          },
          {
            q: "¿Qué idiomas admite AudioSmith?",
            a: "Depende del modelo. Según el README, Qwen3-ASR transcribe 30 idiomas, OmniVoice abarca más de 600 idiomas y los modelos de diálogo se evalúan solo para chino e inglés. La interfaz de la app está en inglés, chino simplificado, japonés y español."
          },
          {
            q: "¿AudioSmith sigue recibiendo mantenimiento?",
            a: "El desarrollador publicó la versión estable 0.5.5 el 31 de diciembre de 2026. Añade el modelo de voz NeuTTS Mini 1."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "AudioSmith merece una prueba si tienes un Mac con Apple silicon y quieres una sola app local para síntesis de voz, clonación, doblaje y transcripción, y aceptas que es joven: la primera versión estable es del 16 de diciembre de 2026. El desarrollador dice que todo se ejecuta en tu Mac; revisa las licencias de los modelos, porque una de ellas no es comercial.",
          "Clona solo voces para las que tengas consentimiento. Si necesitas Windows o Linux, compara [Voicebox](/es/power-local-llm/voicebox-review) o [VoiceStudio](/es/power-local-llm/voicestudio-review); para un kit de desarrollo en Mac, consulta [MLX-Audio](/es/power-local-llm/mlx-audio-review)."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[AudioSmith en actnow.dev](https://actnow.dev/audiosmith) — página del producto, versión, precio, licencia.",
          "[Registro de cambios de AudioSmith](https://actnow.dev/audiosmith/changelog) — versión 0.5.5 y su fecha.",
          "[AudioSmith en GitHub](https://github.com/hehehai/AudioSmith) — README, tabla de modelos, sección de privacidad, licencia.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — archivos de instalación e historial de versiones.",
          "[Página de descarga de ActNow](https://actnow.dev/download/audiosmith) — descarga y requisito de cuenta.",
          "[Política de privacidad de ActNow](https://actnow.dev/legal/privacy) — tratamiento de datos, comprobaciones de actualización, última actualización el 1 de enero de 2027.",
          "[Términos de servicio de ActNow](https://actnow.dev/legal/terms) — nombre de la empresa, apps de código abierto.",
          "[Política de reembolso de ActNow](https://actnow.dev/legal/refunds) — nombre de la empresa en los pagos.",
          "[Versión v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5) y el [texto de la licencia NeuTTS](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — última versión y condición de licencia."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Voicebox](/es/power-local-llm/voicebox-review) — un estudio de voz local para clonación, dictado y agentes.",
          "[Reseña de VoiceStudio](/es/power-local-llm/voicestudio-review) — un estudio local para clonación, doblaje y transcripción.",
          "[Reseña de MLX-Audio](/es/power-local-llm/mlx-audio-review) — modelos de voz para Apple silicon mediante MLX.",
          "[Reseña de Univocal](/es/power-local-llm/univocal-review) — una app de Mac para lectura en voz alta y dictado.",
          "[El directorio completo de software de LLM local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "Avis AudioSmith : studio vocal gratuit pour Mac, synthèse vocale, clonage de voix et doublage",
    seoTitle: "Avis AudioSmith : studio vocal gratuit et local pour Mac",
    intro: "AudioSmith est un studio vocal gratuit et open source pour les Mac Apple silicon, édité par ActNow. Selon l’éditeur, ses modèles de synthèse vocale, de clonage de voix, de doublage, de transcription et de musique s’exécutent sur votre Mac. Cet avis présente ses fonctions, ses prérequis, les licences des modèles, ce que disent ses déclarations de confidentialité et ce qu’il faut savoir sur le clonage de voix.",
    metaDescription: "AudioSmith, studio vocal gratuit et open source pour Mac : synthèse vocale, clonage de voix, doublage et musique, en local selon l’éditeur.",
    twitterDescription: "Avis AudioSmith : un studio vocal gratuit et open source pour Mac qui, selon son éditeur, exécute sur votre Mac des modèles de voix, de clonage, de doublage et de musique.",
    audience: "Podcasteurs, auteurs de livres audio, créateurs de vidéos et développeurs disposant d’un Mac Apple silicon qui veulent de la synthèse vocale, du clonage de voix et du doublage qui, selon l’éditeur, s’exécutent sur leur propre ordinateur.",
    readTime: "12 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "avis audiosmith",
      "audiosmith mac",
      "synthèse vocale locale mac",
      "cloner une voix mac hors ligne",
      "doublage ia mac local",
      "studio vocal open source"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith est un studio vocal gratuit et open source pour Mac qui, selon son éditeur ActNow, produit de la parole, clone et conçoit des voix, double des vidéos, transcrit de l’audio et génère de la musique avec des modèles exécutés sur votre propre Mac Apple silicon.** Cet avis porte sur la version 0.5.5, mise à jour par l’éditeur pour la dernière fois le 31 décembre 2026. Cloner la voix d’une personne exige son consentement.",
    quickAnswerTop: {
      fr: {
        question: "AudioSmith est-il une appli d’IA locale ?",
        answer: "Selon son éditeur, oui : le README indique que la parole est produite et reconnue sur votre Mac, et que l’appli fonctionne hors ligne une fois les modèles téléchargés, même si les téléchargements de modèles, la vérification des mises à jour et les fournisseurs cloud facultatifs utilisent bien le réseau.",
        bullets: [
          "Il faut macOS 15 ou plus récent sur un Mac Apple silicon (M1 ou plus récent) ; l’éditeur indique 8 Go de RAM pour le pack de modèles le plus léger et 24 Go pour le pack Quality.",
          "Il est gratuit et open source sous licence AGPL-3.0 ; certains poids de modèles ont leur propre licence, dont une non commerciale.",
          "La version 0.5.5 (stable) date du 31 décembre 2026."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir AudioSmith",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’est AudioSmith",
        anchor: "what-is-audiosmith"
      },
      {
        label: "Installation",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèles locaux et vos données",
        anchor: "privacy"
      },
      {
        label: "Clonage de voix et consentement",
        anchor: "voice-cloning-consent"
      },
      {
        label: "Modèles et leurs licences",
        anchor: "models-licences"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Limites et points ouverts",
        anchor: "limits"
      },
      {
        label: "Prix et licence",
        anchor: "pricing"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Le mot du développeur",
        anchor: "from-the-maker"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith est une appli Mac gratuite et open source qui produit de la parole, clone et conçoit des voix, double des vidéos, transcrit de l’audio et génère de la musique avec des modèles qui, selon l’éditeur, s’exécutent sur votre propre Mac Apple silicon."
          },
          {
            type: "plain-terms",
            text: "Vous téléchargez l’appli et un pack de modèles une seule fois ; ensuite, selon l’éditeur, vous pouvez saisir du texte, déposer une vidéo ou enregistrer une voix et obtenir de l’audio sans compte ni service cloud."
          }
        ],
        items: [
          "Voie locale : l’éditeur indique que les modèles s’exécutent sur votre Mac (les modèles vocaux via MLX sur Apple silicon ; NeuTTS Mini 1 sur le CPU et le Neural Engine) et fonctionnent hors ligne une fois téléchargés.",
          "Confidentialité : la politique de l’éditeur indique qu’AudioSmith ne collecte aucune statistique d’usage, n’envoie pas de lui-même de rapports de plantage et ne transmet aucun identifiant de l’ordinateur. Les fournisseurs cloud facultatifs de traduction ou de rédaction et une fonction d’appels téléphoniques sont optionnels, d’après le README.",
          "Cloner une voix exige le consentement de la personne dont la voix est clonée (ceci n’est pas un conseil juridique).",
          "Modèles : la plupart des poids listés sont sous Apache-2.0 ou MIT, mais OmniVoice est sous CC BY-NC 4.0 (non commercial) et quelques autres ajoutent des conditions d’usage.",
          "Code et prix : AGPL-3.0 et gratuit, selon le site de l’éditeur ; uniquement les Mac Apple silicon sous macOS 15 ou plus récent.",
          "Maintenance : la version 0.5.5 du 31 décembre 2026 est stable ; la première version stable, la 0.5.0, date du 16 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé AudioSmith en conditions réelles. Cet avis s’appuie sur le site, le README, le journal des versions et les fichiers de licence de l’éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir AudioSmith",
        content: [
          "**Vous téléchargez AudioSmith comme appli Mac depuis le site de l’éditeur ou depuis GitHub ; les modèles d’IA se téléchargent séparément dans l’appli.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            "Élément": "Téléchargement",
            Lien: "[Page de téléchargement d’ActNow](https://actnow.dev/download/audiosmith)"
          },
          {
            "Élément": "Code source",
            Lien: "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            "Élément": "Journal des modifications",
            Lien: "[Journal des modifications d’AudioSmith](https://actnow.dev/audiosmith/changelog)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité d’ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "La page de téléchargement d’ActNow demande un compte ActNow gratuit. Selon le README, l’installeur (un DMG) peut aussi être récupéré sans compte sur [GitHub Releases](https://github.com/hehehai/AudioSmith/releases) ; la plus récente y est la 0.5.5, non marquée comme préversion, avec un DMG pour Apple silicon. Le README précise que les versions sont signées avec un Developer ID et notarisées par Apple. Prérequis indiqués par l’éditeur : macOS 15 ou plus récent sur Apple silicon (M1 ou plus récent), 8 Go de RAM pour le pack Fast, 16 Go recommandés, 24 Go pour le pack Quality, et de 1.3 à 17 Go d’espace disque pour les modèles."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "AudioSmith"
        ],
        rows: [
          {
            Attribut: "Version",
            AudioSmith: "0.5.5, 31 décembre 2026 (site de l’éditeur)"
          },
          {
            Attribut: "Dernière mise à jour amont",
            AudioSmith: "31 décembre 2026"
          },
          {
            Attribut: "Type",
            AudioSmith: "Appli Mac native"
          },
          {
            Attribut: "Exécution",
            AudioSmith: "En local sur Apple silicon"
          },
          {
            Attribut: "Clonage de voix",
            AudioSmith: "Oui, selon le README"
          },
          {
            Attribut: "API locale et MCP",
            AudioSmith: "Oui, sur le Mac, selon le README"
          },
          {
            Attribut: "Plateforme",
            AudioSmith: "macOS 15+, Apple silicon"
          },
          {
            Attribut: "Licence",
            AudioSmith: "AGPL-3.0"
          },
          {
            Attribut: "Prix",
            AudioSmith: "Gratuit"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "Ce qu’est AudioSmith",
        content: [
          "**AudioSmith est un studio vocal de bureau qui réunit plusieurs tâches vocales dans une seule appli, avec une API locale pour les scripts et les agents d’IA.** L’éditeur est ActNow, dont les conditions nomment ActionNow, LLC comme société derrière la marque. Selon le README et le site de l’éditeur, il propose :"
        ],
        items: [
          "La synthèse vocale avec balisage des pauses, du rythme et de la prononciation, exportée en WAV ou M4A (MP3, FLAC et Opus exigent ffmpeg).",
          "Le clonage de voix à partir d’un court enregistrement, et la conception de voix à partir d’une description en anglais ou en chinois.",
          "Des histoires à plusieurs personnages et des livres audio à partir de fichiers EPUB, TXT, Markdown ou DOCX, exportés en M4B.",
          "Le doublage d’une vidéo dans une autre langue avec des voix clonées, un éditeur de timeline et un export MP4.",
          "La transcription avec identification des locuteurs, la dictée dans n’importe quelle appli avec ⌘⇧Espace et un isolateur de voix qui sépare les voix de la musique. Les horodatages mot par mot et l’export de sous-titres (SRT, VTT, ASS) sont inclus.",
          "La génération de musique, chansons avec voix et instrumentaux, avec ACE-Step 1.5, plus un modèle facultatif ACE Music V1 Flash.",
          "Un serveur MCP local de plus de 60 outils, selon le README, et une API compatible OpenAI sur 127.0.0.1, port 3901, pour les scripts et les agents d’IA."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer AudioSmith",
        content: [
          "**L’installation se fait par glisser-déposer, suivie du téléchargement des modèles dans l’appli.** Ces étapes résument le README."
        ],
        numberedItems: [
          "Vérifiez que votre Mac est un Apple silicon (M1 ou plus récent) sous macOS 15 ou plus récent.",
          "Téléchargez le DMG depuis la [page de téléchargement d’ActNow](https://actnow.dev/download/audiosmith) ou depuis [GitHub Releases](https://github.com/hehehai/AudioSmith/releases).",
          "Faites glisser AudioSmith dans Applications et ouvrez-le ; selon le README, les versions sont signées et notarisées, si bien que macOS ne demande confirmation qu’une fois.",
          "Suivez l’assistant de configuration, qui vérifie votre Mac et propose un pack de modèles ; vous pouvez l’ignorer et télécharger les modèles plus tard dans Réglages → Modèles et réseau.",
          "Autorisez l’accès au microphone pour l’enregistrement et la dictée, et l’accès à l’accessibilité pour saisir le texte dicté dans d’autres applis ; selon le README, les autorisations ne sont demandées que lorsqu’une fonction en a besoin."
        ],
        note: "Le README liste quatre packs : Fast (1.3 Go en anglais, 2.8 Go en chinois ; tout Mac), Balanced (16 Go de RAM), Quality (24 Go) et Max (48 Go). Ses chiffres de vitesse ont été mesurés sur un MacBook Air M4 avec 24 Go ; ce sont les mesures de l’éditeur."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**AudioSmith demande un Mac Apple silicon sous macOS 15 ou plus récent ; la mémoire détermine le pack de modèles adapté.**"
        ],
        items: [
          "**Mémoire :** 8 Go pour le pack Fast, 16 Go recommandés, 24 Go pour le pack Quality.",
          "**Disque :** 1,3 à 17 Go de modèles selon le pack ; les modèles de dialogue ajoutent 2,4 Go et 10,9 Go.",
          "**Modèles de dialogue :** *Dialogue · Light* demande 16 Go, *Dialogue · One take* 24 Go.",
          "**Non pris en charge :** Mac Intel, Windows et Linux ne sont pas mentionnés."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Modèles locaux et vos données",
        content: [
          "**L’éditeur affirme que la parole est produite et reconnue sur votre Mac et que le moteur ne se connecte jamais au réseau.** Son [README](https://github.com/hehehai/AudioSmith) ajoute que l’appli n’exige aucun compte et fonctionne hors ligne une fois les modèles téléchargés, et la [politique de confidentialité d’ActNow](https://actnow.dev/legal/privacy) (dernière mise à jour le 1er janvier 2027) indique qu’AudioSmith garde vos voix, enregistrements et résultats sur votre ordinateur, sauf si vous utilisez une fonction qui les envoie à un service de votre choix, ne collecte aucune statistique d’usage et n’envoie pas de lui-même de rapports de plantage.",
          "**Selon le README, l’appli utilise tout de même le réseau pour quelques opérations.** Il s’agit des téléchargements de modèles depuis Hugging Face ou un miroir, de ffmpeg et yt-dlp lorsque vous les téléchargez, des vidéos issues de liens que vous collez, d’une vérification quotidienne des mises à jour auprès d’actnow.dev, des retours que vous choisissez d’envoyer, et d’un fournisseur cloud de rédaction ou de traduction uniquement si vous en configurez un. Un réglage limite l’aide à la rédaction et la traduction aux modèles locaux. La fonction Calls, un agent téléphonique d’IA, exige votre propre compte Twilio et un tunnel public.",
          "Selon le README, l’API locale écoute sur 127.0.0.1, sauf si vous la partagez sur votre réseau avec un code PIN. La politique de confidentialité indique que les vérifications de mise à jour sont comptées sans être reliées à vous, au moyen d’un hachage à clé de l’adresse IP. Le téléchargement depuis le site d’ActNow implique un compte et le traitement de données propre au site, décrits dans la même politique."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "Clonage de voix et consentement",
        content: [
          "**Cloner la voix d’une personne exige son consentement.** Il s’agit d’un simple rappel, pas d’un conseil juridique ; les règles varient selon les pays, vérifiez donc ce qui s’applique à vous avant de cloner ou de publier une voix.",
          "Selon le README, le clonage rapide demande un enregistrement et une déclaration de consentement enregistrée marque une voix comme la vôtre ; chaque extrait de référence est évalué et nettoyé, et l’audio généré porte un filigrane AudioSeal activé par défaut, désactivable dans Réglages → Confidentialité. Le README précise aussi que le filigrane ne survit pas à un étirement temporel de plus de 5 % environ et que la fonction Calls indique toujours qu’elle est une IA et n’emploie que des voix conçues ou clonées avec consentement. Certains auteurs de modèles ajoutent leurs propres conditions, comme l’interdiction d’usurper une identité ou de créer des deepfakes (voir le tableau des modèles)."
        ]
      },
      models: {
        id: "models-licences",
        title: "Modèles et leurs licences",
        content: [
          "**Les poids des modèles conservent leur propre licence, distincte de la licence AGPL-3.0 de l’appli.** Le README liste les suivants, sauf NeuTTS Mini 1, tiré des notes de la version 0.5.5 ; consultez la page de chaque modèle avant tout usage commercial."
        ],
        columns: [
          "Modèle",
          "Usage",
          "Licence"
        ],
        rows: [
          {
            "Modèle": "Qwen3-TTS 0.6B et 1.7B",
            Usage: "Voix, clonage, conception de voix",
            Licence: "Apache-2.0"
          },
          {
            "Modèle": "Kokoro 82M",
            Usage: "Voix anglaises rapides",
            Licence: "Apache-2.0"
          },
          {
            "Modèle": "Chatterbox Turbo",
            Usage: "Clonage en anglais",
            Licence: "MIT"
          },
          {
            "Modèle": "OmniVoice",
            Usage: "Plus de 600 langues, clonage",
            Licence: "CC BY-NC 4.0 (non commercial)"
          },
          {
            "Modèle": "Irodori-TTS v4.1 Small",
            Usage: "Voix japonaise naturelle",
            Licence: "MIT (auteur : ni usurpation ni deepfakes)"
          },
          {
            "Modèle": "VibeVoice 1.5B",
            Usage: "Dialogues longs",
            Licence: "MIT (Microsoft : recherche, pas d’usurpation)"
          },
          {
            "Modèle": "Qwen3-ASR 0.6B",
            Usage: "Transcription, dictée",
            Licence: "Apache-2.0"
          },
          {
            "Modèle": "Whisper large-v3 turbo",
            Usage: "Autres langues, parole vers anglais",
            Licence: "MIT"
          },
          {
            "Modèle": "Sortformer",
            Usage: "Tours de parole (solution de repli)",
            Licence: "NVIDIA Open Model License"
          },
          {
            "Modèle": "ACE Music V1 Flash",
            Usage: "Modèle musical facultatif",
            Licence: "Community License et politique d’usage acceptable"
          },
          {
            "Modèle": "VOICEVOX / AivisSpeech",
            Usage: "Voix de personnages japonais",
            Licence: "Conditions propres à chaque personnage"
          },
          {
            "Modèle": "NeuTTS Mini 1",
            Usage: "Voix et clonage légers, 9 langues",
            Licence: "NeuTTS Open License 1.1 (seuil de revenus)"
          }
        ],
        note: "Sources : le tableau des modèles du [README](https://github.com/hehehai/AudioSmith) et, pour NeuTTS Mini 1, les [notes de version](https://actnow.dev/audiosmith/changelog). Selon le README, l’appli vous demande d’accepter la licence d’OmniVoice avant de le télécharger et vous invite à consulter au préalable la licence et la politique d’usage acceptable d’ACE Music. NeuTTS Mini 1 est arrivé avec la 0.5.5 ; sa [licence](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) n’autorise l’usage commercial qu’en dessous de 1 million de dollars US de revenus annuels."
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Livre audio.** Importez un EPUB ou DOCX, choisissez un narrateur et exportez un M4B chapitré.",
          "**Doublage.** Transcrivez une vidéo, traduisez, attribuez les voix et exportez un MP4 avec une piste audio par langue.",
          "**Dictée.** Appuyez sur ⌘⇧Space et parlez dans n’importe quelle appli.",
          "**Scripts et agents.** Pointez un SDK OpenAI vers `http://127.0.0.1:3901/v1` pour la voix et la transcription."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Attendre du MP3 sans ffmpeg.** L’export MP3, Opus et FLAC, l’import WebM/MKV et les sous-titres incrustés exigent ffmpeg.",
          "**Coller des liens avec connexion.** Les liens X ou Douyin exigent un export cookies.txt du navigateur.",
          "**Utiliser tout modèle à des fins commerciales.** OmniVoice est non commercial et NeuTTS Mini 1 a un seuil de revenus.",
          "**Téléchargements bloqués en Chine continentale.** Choisissez « Mirrors only » dans Réglages → Models & network."
        ]
      },
      control: {
        id: "limits",
        title: "Limites et points ouverts",
        content: [
          "**La branche stable est toute récente.** La 0.5.0, première version stable, date du 16 décembre 2026, et la 0.5.5 a suivi le 31 décembre 2026 ; tout ce qui précède était en bêta. Faites vos propres sauvegardes.",
          "Voici les points que nous vérifierions avant de vous y fier :"
        ],
        items: [
          "Uniquement Apple silicon et macOS 15 ou plus récent ; aucune version pour Windows, Linux ou Mac Intel n’est listée.",
          "L’interface existe en anglais, en chinois simplifié, en japonais et en espagnol, selon le README ; aucune autre langue d’interface n’est listée.",
          "Les modèles de dialogue ne sont évalués que pour le chinois et l’anglais, et les voix couvrent des langues différentes ; testez donc d’abord votre propre langue.",
          "Selon le README, la licence AGPL-3.0 impose d’offrir le code source d’une version modifiée aux utilisateurs qui y accèdent par le réseau, par exemple via son API locale ; certains poids de modèles sont non commerciaux.",
          "La politique de confidentialité, les conditions et la politique de remboursement nomment ActionNow, LLC, mais n’indiquent ni adresse ni pays de la société."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Prix et licence",
        content: [
          "**AudioSmith est gratuit, selon le site de l’éditeur, qui indique « Free and open source (AGPL-3.0) ».** Aucun prix dans aucune devise ne s’applique. La politique de confidentialité indique qu’AudioSmith n’exige aucun code de licence.",
          "Le code est sous AGPL-3.0 ; les versions jusqu’à la 0.4.0-beta.1 étaient sous Apache-2.0. Si vous exploitez une version modifiée d’AudioSmith pour des tiers via un réseau, le README indique que l’AGPL vous oblige à leur offrir le code source de votre version. Les poids des modèles conservent leur propre licence, listée dans le tableau ci-dessus."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith face aux alternatives",
        content: [
          "Ces quatre entrées du répertoire couvrent aussi le travail local sur la voix et la parole, sous des formes différentes."
        ],
        columns: [
          "Application",
          "Forme",
          "Prix et licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "AudioSmith",
            Forme: "Appli Mac",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Différence clé": "Doublage, histoires et musique ; Apple silicon seulement"
          },
          {
            Application: "[Voicebox](/fr/power-local-llm/voicebox-review)",
            Forme: "Appli de bureau",
            "Prix et licence": "Gratuit, MIT",
            "Différence clé": "Mac, Windows et Linux"
          },
          {
            Application: "[VoiceStudio](/fr/power-local-llm/voicestudio-review)",
            Forme: "Appli de bureau, CLI",
            "Prix et licence": "Gratuit + Pro payant, AGPL-3.0",
            "Différence clé": "Mac, Windows et Linux"
          },
          {
            Application: "[MLX-Audio](/fr/power-local-llm/mlx-audio-review)",
            Forme: "Bibliothèque et CLI",
            "Prix et licence": "Gratuit, MIT",
            "Différence clé": "Boîte à outils pour développeurs, pas d’appli"
          },
          {
            Application: "[Univocal](/fr/power-local-llm/univocal-review)",
            Forme: "Appli Mac",
            "Prix et licence": "Payant, propriétaire",
            "Différence clé": "Lecture à voix haute et dictée seulement"
          }
        ],
        note: "Les informations sur les autres outils proviennent de nos fiches du répertoire et peuvent changer ; vérifiez chaque projet."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Le mot du développeur",
        content: [
          "York, d’ActNow, a répondu à cet avis avec des corrections sur l’état des versions, les fonctions et les langues de l’interface ; elles sont intégrées. Le 28 décembre 2026, York a écrit de nouveau et n’a envoyé aucune autre correction pour cette page. La note ci-dessous reprend les mots du développeur, et non une évaluation indépendante de PromptQuorum.",
          "“J’ai créé AudioSmith parce que je voulais que le travail vocal s’exécute sur mon propre Mac, sans envoyer d’enregistrements ni payer au caractère. Il s’adresse aux podcasteurs, aux auteurs de livres audio et aux vidéastes, ainsi qu’aux développeurs qui ont besoin de la voix sur localhost. Ce qu’il fait le mieux, c’est mener un travail complet du début à la fin : un livre devient un M4B avec chapitres, ou une vidéo est doublée avec la voix clonée de chaque intervenant. Il est gratuit et open source, et je continue à travailler sur la vitesse et sur des voix plus naturelles.”",
          "“AudioSmith réunit synthèse vocale, clonage de voix, transcription et doublage dans une seule appli Mac, avec des modèles ouverts qui s’exécutent en local. Il est gratuit et open source sous licence AGPL-3.0 : chacun peut donc lire son fonctionnement.”"
        ],
        note: "— York (ActNow), développeur d’AudioSmith"
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "AudioSmith fonctionne-t-il hors ligne ?",
            a: "Le README indique qu’une fois les modèles téléchargés, l’appli fonctionne hors ligne et le moteur ne se connecte jamais au réseau. Les téléchargements de modèles, les liens que vous collez, la vérification quotidienne des mises à jour et les fournisseurs cloud facultatifs de rédaction ou de traduction utilisent bien le réseau."
          },
          {
            q: "Ai-je besoin d’une autorisation pour cloner une voix ?",
            a: "Oui : cloner la voix d’une personne exige son consentement. Ce n’est pas un conseil juridique, et les règles varient selon les pays. Selon le README, le clonage rapide utilise une déclaration de consentement enregistrée pour marquer une voix comme la vôtre, et l’audio généré porte un filigrane activé par défaut."
          },
          {
            q: "De quel Mac AudioSmith a-t-il besoin ?",
            a: "macOS 15 ou plus récent sur Apple silicon (M1 ou plus récent). Selon le README, 8 Go de RAM font tourner le pack Fast, 16 Go sont recommandés et 24 Go font tourner le pack Quality. Les Mac Intel, Windows et Linux ne sont pas listés."
          },
          {
            q: "Puis-je utiliser commercialement les voix générées ?",
            a: "Cela dépend du modèle. L’appli est sous AGPL-3.0, mais les poids des modèles conservent leur propre licence : OmniVoice est sous CC BY-NC 4.0, donc non commerciale, et certains auteurs de modèles demandent de ne pas usurper d’identité. Lisez la licence de chaque modèle avant tout usage commercial ; ceci n’est pas un conseil juridique. NeuTTS Mini 1 n’autorise l’usage commercial que si vous ou votre organisation gagnez moins de 1 million de dollars US par an."
          },
          {
            q: "Quelles langues AudioSmith prend-il en charge ?",
            a: "Cela dépend du modèle. Selon le README, Qwen3-ASR transcrit 30 langues, OmniVoice couvre plus de 600 langues et les modèles de dialogue ne sont évalués que pour le chinois et l’anglais. L’interface de l’appli existe en anglais, en chinois simplifié, en japonais et en espagnol, pas en français."
          },
          {
            q: "AudioSmith est-il toujours maintenu ?",
            a: "L’éditeur a publié la version stable 0.5.5 le 31 décembre 2026. Elle ajoute le modèle vocal NeuTTS Mini 1."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "AudioSmith mérite un essai si vous avez un Mac Apple silicon et voulez une appli locale unique pour la synthèse vocale, le clonage de voix, le doublage et la transcription, et si vous acceptez qu’elle soit jeune : la première version stable date du 16 décembre 2026. L’éditeur affirme que tout s’exécute sur votre Mac ; vérifiez les licences des modèles, car l’une d’elles est non commerciale.",
          "Ne clonez que des voix pour lesquelles vous avez un consentement. Si vous avez besoin de Windows ou de Linux, comparez [Voicebox](/fr/power-local-llm/voicebox-review) ou [VoiceStudio](/fr/power-local-llm/voicestudio-review) ; pour une boîte à outils de développeur sur Mac, voyez [MLX-Audio](/fr/power-local-llm/mlx-audio-review)."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[AudioSmith sur actnow.dev](https://actnow.dev/audiosmith) — page produit, version, prix, licence.",
          "[Journal des modifications d’AudioSmith](https://actnow.dev/audiosmith/changelog) — version 0.5.5 et sa date.",
          "[AudioSmith sur GitHub](https://github.com/hehehai/AudioSmith) — README, tableau des modèles, section confidentialité, licence.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — fichiers d’installation et historique des versions.",
          "[Page de téléchargement d’ActNow](https://actnow.dev/download/audiosmith) — téléchargement et exigence de compte.",
          "[Politique de confidentialité d’ActNow](https://actnow.dev/legal/privacy) — traitement des données, vérifications de mise à jour, dernière mise à jour le 1er janvier 2027.",
          "[Conditions d’utilisation d’ActNow](https://actnow.dev/legal/terms) — nom de la société, applis open source.",
          "[Politique de remboursement d’ActNow](https://actnow.dev/legal/refunds) — nom de la société sur les paiements.",
          "[Version v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5) et le [texte de licence NeuTTS](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — dernière version et condition de licence."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Voicebox](/fr/power-local-llm/voicebox-review) — un studio vocal local pour le clonage, la dictée et les agents.",
          "[Avis VoiceStudio](/fr/power-local-llm/voicestudio-review) — un studio local pour le clonage, le doublage et la transcription.",
          "[Avis MLX-Audio](/fr/power-local-llm/mlx-audio-review) — des modèles vocaux pour Apple silicon via MLX.",
          "[Avis Univocal](/fr/power-local-llm/univocal-review) — une appli Mac de lecture à voix haute et de dictée.",
          "[Le répertoire complet des logiciels de LLM locaux](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "AudioSmithレビュー：音声合成・声のクローン・吹き替えができる無料のMac用音声スタジオ",
    seoTitle: "AudioSmithレビュー：Mac用ローカル音声スタジオ",
    intro: "AudioSmithは、開発元ActNowが提供する、Apple silicon搭載Mac向けの無料のオープンソース音声スタジオです。開発元によると、音声合成、声のクローン、吹き替え、文字起こし、音楽生成のモデルはお使いのMac上で動作します。このレビューでは、できること、必要な環境、モデルのライセンス、プライバシーに関する記載、声のクローンで知っておくべき点を整理します。",
    metaDescription: "AudioSmithは無料のオープンソースMac用音声スタジオ。音声合成、声のクローン、動画の吹き替え、音楽生成に対応し、開発元によるとMac上で動作します。",
    twitterDescription: "AudioSmithレビュー：開発元によると音声合成・クローン・吹き替え・音楽のモデルをMac上で動かす、無料のオープンソース音声スタジオ。",
    audience: "Apple silicon搭載Macを使い、開発元によれば自分のコンピュータ上で動く音声合成、声のクローン、吹き替えを求めるポッドキャスター、オーディオブック制作者、動画制作者、開発者。",
    readTime: "12分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "audiosmith レビュー",
      "audiosmith mac",
      "mac ローカル 音声合成",
      "mac 声のクローン オフライン",
      "ai 吹き替え mac ローカル",
      "オープンソース 音声スタジオ"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmithは、開発元ActNowによると、お使いのApple silicon搭載Mac上で動くモデルを使い、音声の生成、声のクローンとデザイン、動画の吹き替え、音声の文字起こし、音楽生成ができる、無料のオープンソースMac用音声スタジオです。** 本レビューは、開発元が2026年12月31日に最後に更新したバージョン0.5.5を対象とし、開発元のウェブサイト、README、変更履歴に基づいています。他人の声をクローンするには、その人の同意が必要です。",
    quickAnswerTop: {
      ja: {
        question: "AudioSmithはローカルAIアプリですか？",
        answer: "開発元によると、そうです。READMEには、音声はMac上で生成・認識され、モデルをダウンロードした後はオフラインで動作すると書かれていますが、モデルのダウンロード、更新確認、任意のクラウド事業者はネットワークを使います。",
        bullets: [
          "Apple silicon（M1以降）搭載のmacOS 15以降が必要です。開発元は、最も軽いモデルパックで8 GB、Qualityパックで24 GBのRAMを挙げています。",
          "無料のオープンソース（AGPL-3.0）です。一部のモデルの重みには独自のライセンスがあり、そのうち1つは非商用です。",
          "バージョン0.5.5（安定版）は2026年12月31日付です。"
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "AudioSmithの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "AudioSmithとは",
        anchor: "what-is-audiosmith"
      },
      {
        label: "セットアップ",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルとデータ",
        anchor: "privacy"
      },
      {
        label: "声のクローンと同意",
        anchor: "voice-cloning-consent"
      },
      {
        label: "モデルとそのライセンス",
        anchor: "models-licences"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "制限と未確認の点",
        anchor: "limits"
      },
      {
        label: "価格とライセンス",
        anchor: "pricing"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "開発者から",
        anchor: "from-the-maker"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmithは、開発元によれば自分のApple silicon搭載Mac上で動くモデルを使い、音声生成、声のクローンとデザイン、動画の吹き替え、文字起こし、音楽生成ができる、無料のオープンソースMacアプリです。"
          },
          {
            type: "plain-terms",
            text: "アプリとモデルパックを一度ダウンロードすれば、開発元によると、テキストを入力したり、動画をドロップしたり、声を録音したりして、アカウントやクラウドサービスなしで音声を得られます。"
          }
        ],
        items: [
          "ローカル実行：開発元によると、モデルはMac上で動作し（音声モデルはApple silicon上のMLX経由、NeuTTS Mini 1はCPUとNeural Engine）、ダウンロード後はオフラインで使えます。",
          "プライバシー：開発元のプライバシーポリシーによると、AudioSmithは利用統計を収集せず、クラッシュレポートを自動送信せず、コンピューターの識別子も送りません。READMEによると、翻訳や文章作成用のクラウド事業者と電話通話機能は任意で有効にするものです。",
          "声のクローンには、その声の持ち主の同意が必要です（法的助言ではありません）。",
          "モデル：記載されている重みの大半はApache-2.0またはMITですが、OmniVoiceはCC BY-NC 4.0（非商用）で、他にも利用条件が付くものがあります。",
          "コードと価格：開発元のサイトによると、AGPL-3.0で無料です。対象はApple silicon搭載でmacOS 15以降のMacのみです。",
          "メンテナンス：2026年12月31日付のバージョン0.5.5は安定版です。最初の安定版0.5.0は2026年12月16日付です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはAudioSmithを実機で試していません。本レビューは開発元のサイト、README、変更履歴、ライセンスファイルに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "AudioSmithの入手",
        content: [
          "**AudioSmithは、開発元のウェブサイトまたはGitHubからMacアプリとしてダウンロードします。AIモデルはアプリ内で別途ダウンロードします。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ウェブサイト",
            "リンク": "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ActNowのダウンロードページ](https://actnow.dev/download/audiosmith)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[AudioSmithの変更履歴](https://actnow.dev/audiosmith/changelog)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[ActNowのプライバシーポリシー](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "ActNowのダウンロードページでは無料のActNowアカウントが求められます。READMEによると、インストーラー（DMG）は[GitHub Releases](https://github.com/hehehai/AudioSmith/releases)からアカウントなしでも入手できます。そこでの最新は0.5.5で、プレリリース扱いではなく、Apple silicon向けのDMGが添付されています。READMEによると、リリースはDeveloper IDで署名され、Appleの公証を受けています。開発元が示す要件は、Apple silicon（M1以降）搭載のmacOS 15以降、RAMはFastパックで8 GB、16 GB推奨、Qualityパックで24 GB、モデル用のディスク容量は1.3〜17 GBです。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "AudioSmith"
        ],
        rows: [
          {
            "項目": "バージョン",
            AudioSmith: "0.5.5、2026年12月31日（開発元のサイト）"
          },
          {
            "項目": "最終アップストリーム更新",
            AudioSmith: "2026年12月31日"
          },
          {
            "項目": "種類",
            AudioSmith: "ネイティブMacアプリ"
          },
          {
            "項目": "動作方式",
            AudioSmith: "Apple silicon上でローカル実行"
          },
          {
            "項目": "声のクローン",
            AudioSmith: "あり（READMEによる）"
          },
          {
            "項目": "ローカルAPIとMCP",
            AudioSmith: "あり、Mac上（READMEによる）"
          },
          {
            "項目": "対応環境",
            AudioSmith: "macOS 15以降、Apple silicon"
          },
          {
            "項目": "ライセンス",
            AudioSmith: "AGPL-3.0"
          },
          {
            "項目": "価格",
            AudioSmith: "無料"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "AudioSmithとは",
        content: [
          "**AudioSmithは、複数の音声作業を1つのアプリにまとめたデスクトップ用音声スタジオで、スクリプトやAIエージェント向けのローカルAPIも備えています。** 開発元はActNowで、その利用規約には背後の会社としてActionNow, LLCの名前があります。READMEと開発元のサイトによると、次の機能があります。"
        ],
        items: [
          "一時停止、速さ、発音を指定できるマークアップ付きの音声合成。WAVまたはM4Aで書き出せます（MP3、FLAC、Opusにはffmpegが必要です）。",
          "短い録音からの声のクローンと、英語または中国語の説明文からの声のデザイン。",
          "複数の登場人物によるストーリーと、EPUB、TXT、Markdown、DOCXからのオーディオブック（M4Bで書き出し）。",
          "クローンした声で動画を別の言語に吹き替える機能（タイムラインエディタとMP4書き出し付き）。",
          "話者を区別する文字起こし、⌘⇧スペースで任意のアプリに入力する音声入力、音楽から声を分離するボイスアイソレーター。単語単位のタイムスタンプと字幕の書き出し（SRT、VTT、ASS）にも対応します。",
          "ACE-Step 1.5による歌入りの曲やインストゥルメンタルの音楽生成。任意でACE Music V1 Flashモデルも使えます。",
          "スクリプトやAIエージェント向けの、READMEによると60個を超えるツールを持つローカルMCPサーバーと、127.0.0.1のポート3901で動くOpenAI互換API。"
        ]
      },
      setup: {
        id: "setup",
        title: "AudioSmithのセットアップ",
        content: [
          "**セットアップは、ドラッグ＆ドロップでのインストールと、アプリ内でのモデルのダウンロードです。** 以下の手順はREADMEの要約です。"
        ],
        numberedItems: [
          "MacがApple silicon（M1以降）でmacOS 15以降であることを確認します。",
          "[ActNowのダウンロードページ](https://actnow.dev/download/audiosmith)または[GitHub Releases](https://github.com/hehehai/AudioSmith/releases)からDMGをダウンロードします。",
          "AudioSmithをアプリケーションフォルダにドラッグして開きます。READMEによるとリリースは署名・公証済みなので、macOSの確認は一度だけです。",
          "Macを確認してモデルパックを提案するセットアップウィザードに従います。スキップして、後から設定→モデルとネットワークでダウンロードすることもできます。",
          "録音と音声入力のためにマイクへのアクセスを、入力したテキストを他のアプリに打ち込むためにアクセシビリティへのアクセスを許可します。READMEによると、権限は機能が必要としたときにだけ求められます。"
        ],
        note: "READMEは4つのパックを挙げています。Fast（英語1.3 GB、中国語2.8 GB、どのMacでも可）、Balanced（RAM 16 GB）、Quality（24 GB）、Max（48 GB）です。速度の数値はRAM 24 GBのMacBook Air M4で測定されたもので、開発元による測定値です。"
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**AudioSmithにはmacOS 15以降のApple silicon搭載Macが必要で、使えるモデルパックはメモリ容量で決まります。**"
        ],
        items: [
          "**メモリ：** Fastパックは8 GB、推奨は16 GB、Qualityパックは24 GBです。",
          "**ディスク：** モデルはパックにより1.3〜17 GB。対話モデルはさらに2.4 GBと10.9 GBです。",
          "**対話モデル：** *Dialogue · Light*は16 GB、*Dialogue · One take*は24 GBが必要です。",
          "**非対応：** Intel Mac、Windows、Linuxは記載がありません。"
        ]
      },
      localCloud: {
        id: "privacy",
        title: "ローカルモデルとデータ",
        content: [
          "**開発元は、音声はMac上で生成・認識され、エンジンはネットワークに接続しないとしています。** [README](https://github.com/hehehai/AudioSmith)には、アプリにアカウントは不要で、モデルをダウンロードした後はオフラインで動作するとあります。また、[ActNowのプライバシーポリシー](https://actnow.dev/legal/privacy)（2027年1月1日更新）には、AudioSmithは、選んだサービスに送る機能を使わない限り声、録音、結果をコンピューター上に保持し、利用統計を収集せず、クラッシュレポートを自動送信しないと書かれています。",
          "**READMEによると、それでもアプリはいくつかの場面でネットワークを使います。** Hugging Faceまたはそのミラーからのモデルのダウンロード、ダウンロードを選んだ場合のffmpegとyt-dlp、貼り付けたリンクの動画、actnow.devへの1日1回の更新確認、ユーザーが送ると選んだフィードバック、そして設定した場合に限る文章作成や翻訳のクラウド事業者です。設定により、文章作成支援と翻訳をローカルモデルだけに限定できます。AI電話エージェントであるCalls機能には自分のTwilioアカウントと公開トンネルが必要です。",
          "READMEによると、ローカルAPIは、PIN付きでネットワークに共有しない限り127.0.0.1で待ち受けます。プライバシーポリシーによると、更新確認は、IPアドレスの鍵付きハッシュを使って、利用者と結び付けずに集計されます。ActNowのサイトからのダウンロードにはアカウントとサイト自体のデータ処理が伴い、同じポリシーに記載されています。"
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "声のクローンと同意",
        content: [
          "**他人の声をクローンするには、その人の同意が必要です。** これは簡単な注意書きで、法的助言ではありません。ルールは国によって異なるため、声をクローンしたり公開したりする前に、ご自身に適用されるルールを確認してください。",
          "READMEによると、クイッククローンは録音を求め、録音された同意の声明によって、その声が自分のものであると記録されます。参照クリップはそれぞれ評価・クリーンアップされ、生成された音声にはデフォルトでオンのAudioSealの透かしが入り、設定→プライバシーでオフにできます。READMEはまた、透かしは約5%を超えるタイムストレッチでは残らないこと、Calls機能は常にAIであると名乗り、デザインした声か同意を得てクローンした声だけを使うことも述べています。モデルの作者の中には、なりすましやディープフェイクの禁止など独自の条件を付けている人もいます（モデル表を参照）。"
        ]
      },
      models: {
        id: "models-licences",
        title: "モデルとそのライセンス",
        content: [
          "**モデルの重みは、アプリのAGPL-3.0とは別に、それぞれ独自のライセンスを持ちます。** READMEは次のモデルを挙げています（NeuTTS Mini 1のみ0.5.5の変更履歴に基づきます）。商用利用の前に、各モデルのページを確認してください。"
        ],
        columns: [
          "モデル",
          "用途",
          "ライセンス"
        ],
        rows: [
          {
            "モデル": "Qwen3-TTS 0.6B／1.7B",
            "用途": "音声合成、クローン、声のデザイン",
            "ライセンス": "Apache-2.0"
          },
          {
            "モデル": "Kokoro 82M",
            "用途": "高速な英語音声",
            "ライセンス": "Apache-2.0"
          },
          {
            "モデル": "Chatterbox Turbo",
            "用途": "英語のクローン",
            "ライセンス": "MIT"
          },
          {
            "モデル": "OmniVoice",
            "用途": "600以上の言語、クローン",
            "ライセンス": "CC BY-NC 4.0（非商用）"
          },
          {
            "モデル": "Irodori-TTS v4.1 Small",
            "用途": "自然な日本語音声",
            "ライセンス": "MIT（作者：なりすまし・ディープフェイク不可）"
          },
          {
            "モデル": "VibeVoice 1.5B",
            "用途": "長い対話",
            "ライセンス": "MIT（Microsoft：研究用、なりすまし不可）"
          },
          {
            "モデル": "Qwen3-ASR 0.6B",
            "用途": "文字起こし、音声入力",
            "ライセンス": "Apache-2.0"
          },
          {
            "モデル": "Whisper large-v3 turbo",
            "用途": "その他の言語、音声の英訳",
            "ライセンス": "MIT"
          },
          {
            "モデル": "Sortformer",
            "用途": "話者の切り替え（代替）",
            "ライセンス": "NVIDIA Open Model License"
          },
          {
            "モデル": "ACE Music V1 Flash",
            "用途": "任意の音楽モデル",
            "ライセンス": "Community License＋利用規定"
          },
          {
            "モデル": "VOICEVOX／AivisSpeech",
            "用途": "日本語のキャラクター音声",
            "ライセンス": "各キャラクターの規約"
          },
          {
            "モデル": "NeuTTS Mini 1",
            "用途": "軽量な9言語の音声合成とクローン",
            "ライセンス": "NeuTTS Open License 1.1（売上制限あり）"
          }
        ],
        note: "出典：[README](https://github.com/hehehai/AudioSmith)のモデル表。NeuTTS Mini 1は[変更履歴](https://actnow.dev/audiosmith/changelog)です。READMEによると、アプリはOmniVoiceのダウンロード前にそのライセンスへの同意を求め、ACE Musicについては事前にライセンスと利用規定を確認するよう案内します。NeuTTS Mini 1は0.5.5で追加されました。その[ライセンス](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt)では、年間売上100万米ドル未満の場合にのみ商用利用できます。"
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**オーディオブック。** EPUBやDOCXを読み込み、ナレーターを選んで章付きM4Bを書き出します。",
          "**吹き替え。** 動画を文字起こしして翻訳し、声を割り当てて言語ごとの音声トラック付きMP4を書き出します。",
          "**音声入力。** ⌘⇧Spaceを押して、どのアプリにも話して入力します。",
          "**スクリプトとエージェント。** OpenAI SDKの接続先を`http://127.0.0.1:3901/v1`にして音声合成と文字起こしを使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ffmpegなしでMP3を期待する。** MP3・Opus・FLACの書き出し、WebM/MKVの読み込み、字幕の焼き込みにはffmpegが必要です。",
          "**ログインが必要なリンクを貼る。** XやDouyinのリンクはブラウザから書き出したcookies.txtが必要です。",
          "**どのモデルも商用利用できると思う。** OmniVoiceは非商用、NeuTTS Mini 1には売上制限があります。",
          "**中国本土でダウンロードが止まる。** 設定のModels & networkで「Mirrors only」を選びます。"
        ]
      },
      control: {
        id: "limits",
        title: "制限と未確認の点",
        content: [
          "**安定版はまだ出たばかりです。** 最初の安定版0.5.0は2026年12月16日付で、2026年12月31日に0.5.5が続きました。それ以前はすべてベータ版でした。ご自身でバックアップを取ってください。",
          "頼る前に、次の点を確認することをおすすめします。"
        ],
        items: [
          "Apple siliconとmacOS 15以降のみ。Windows、Linux、Intel Mac向けのビルドは記載されていません。",
          "READMEによると、インターフェースは英語、簡体字中国語、日本語、スペイン語で、それ以外のインターフェース言語は記載されていません。",
          "対話モデルは中国語と英語でのみ評価されており、声の対応言語もまちまちです。まず自分の言語で試してください。",
          "READMEによると、AGPL-3.0では、改変版をネットワーク経由（ローカルAPIなど）で利用するユーザーにソースコードを提供する必要があります。一部のモデルの重みは非商用です。",
          "プライバシーポリシー、利用規約、返金ポリシーにはActionNow, LLCの名前がありますが、会社の住所や国は記載されていません。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "価格とライセンス",
        content: [
          "**開発元のサイトは「Free and open source (AGPL-3.0)」と記しており、AudioSmithは無料です。** どの通貨でも価格は発生しません。プライバシーポリシーによると、AudioSmithにライセンスコードは不要です。",
          "コードはAGPL-3.0です。0.4.0-beta.1までのバージョンはApache-2.0でした。改変したAudioSmithをネットワーク経由で他の人に使わせる場合、READMEによると、AGPLにより自分のバージョンのソースコードを提供する必要があります。モデルの重みはそれぞれ独自のライセンスを持ち、上の表に挙げています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmithと代替ツールの比較",
        content: [
          "ディレクトリにある次の4つのエントリーも、ローカルでの音声作業を扱いますが、形態が異なります。"
        ],
        columns: [
          "アプリ",
          "形態",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "AudioSmith",
            "形態": "Macアプリ",
            "価格・ライセンス": "無料、AGPL-3.0",
            "主な違い": "吹き替え、ストーリー、音楽。Apple siliconのみ"
          },
          {
            "アプリ": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "形態": "デスクトップアプリ",
            "価格・ライセンス": "無料、MIT",
            "主な違い": "Mac、Windows、Linux"
          },
          {
            "アプリ": "[VoiceStudio](/ja/power-local-llm/voicestudio-review)",
            "形態": "デスクトップアプリ、CLI",
            "価格・ライセンス": "無料＋有料Pro版、AGPL-3.0",
            "主な違い": "Mac、Windows、Linux"
          },
          {
            "アプリ": "[MLX-Audio](/ja/power-local-llm/mlx-audio-review)",
            "形態": "ライブラリとCLI",
            "価格・ライセンス": "無料、MIT",
            "主な違い": "開発者向けツールキット、アプリなし"
          },
          {
            "アプリ": "[Univocal](/ja/power-local-llm/univocal-review)",
            "形態": "Macアプリ",
            "価格・ライセンス": "有料、プロプライエタリ",
            "主な違い": "読み上げと音声入力のみ"
          }
        ],
        note: "他のツールの情報は当サイトのディレクトリのエントリーに基づいており、変わる可能性があります。各プロジェクトでご確認ください。"
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "開発者から",
        content: [
          "ActNowのYork氏から、このレビューに対してリリース状況、機能、インターフェース言語の修正が寄せられ、反映しました。York氏から2026年12月28日に再度連絡があり、このページへの追加の修正はありませんでした。以下は開発者本人の言葉であり、PromptQuorumによる独立した評価ではありません。",
          "“AudioSmithを作ったのは、録音をアップロードしたり文字数ごとに料金を払ったりせずに、音声の作業を自分のMacで実行したかったからです。ポッドキャスター、オーディオブックの著者、動画制作者、そしてlocalhostで音声機能を必要とする開発者に向けたアプリです。いちばん得意なのは、ひとつの仕事を最初から最後まで仕上げることです。本は章付きのM4Bになり、動画は話者それぞれのクローン音声で吹き替えられます。無料のオープンソースで、速度の向上とより自然な声のための開発を続けています。”",
          "“AudioSmithは、音声合成、音声クローン、文字起こし、吹き替えを1つのMacアプリにまとめ、ローカルで動作するオープンモデルを使います。AGPL-3.0の無料オープンソースなので、誰でも仕組みを確認できます。”"
        ],
        note: "— York氏（ActNow）、AudioSmith開発者"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "AudioSmithはオフラインで使えますか？",
            a: "READMEによると、モデルをダウンロードした後はオフラインで動作し、エンジンはネットワークに接続しません。モデルのダウンロード、貼り付けたリンク、1日1回の更新確認、任意のクラウドの文章作成・翻訳事業者はネットワークを使います。"
          },
          {
            q: "声をクローンするのに許可は必要ですか？",
            a: "はい。他人の声をクローンするには、その人の同意が必要です。法的助言ではなく、ルールは国によって異なります。READMEによると、クイッククローンは録音された同意の声明でその声を自分のものと記録し、生成された音声にはデフォルトでオンの透かしが入ります。"
          },
          {
            q: "AudioSmithにはどのMacが必要ですか？",
            a: "Apple silicon（M1以降）搭載のmacOS 15以降です。READMEによると、RAM 8 GBでFastパック、16 GBが推奨、24 GBでQualityパックが動きます。Intel Mac、Windows、Linuxは記載されていません。"
          },
          {
            q: "生成した声を商用利用できますか？",
            a: "モデルによります。アプリはAGPL-3.0ですが、モデルの重みは独自のライセンスを持ちます。OmniVoiceはCC BY-NC 4.0で非商用であり、なりすましをしないよう求めるモデルの作者もいます。商用利用の前に各モデルのライセンスを読んでください。これは法的助言ではありません。NeuTTS Mini 1は、本人または組織の年間売上が100万米ドル未満の場合にのみ商用利用できます。"
          },
          {
            q: "AudioSmithは日本語に対応していますか？",
            a: "モデルによります。READMEによると、Qwen3-ASRは30言語を文字起こしし、OmniVoiceは600以上の言語に対応し、対話モデルは中国語と英語でのみ評価されています。日本語向けには、漢字、数字、名前をよく読むとされるIrodori-TTS v4.1 Small（MIT）があり、日本語のキャラクター音声用にVOICEVOXやAivisSpeechを別途インストールして使えます。アプリのインターフェースは英語、簡体字中国語、日本語、スペイン語です。"
          },
          {
            q: "AudioSmithは今もメンテナンスされていますか？",
            a: "開発元は安定版の0.5.5を2026年12月31日に公開しました。音声合成モデルNeuTTS Mini 1が追加されています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "Apple silicon搭載Macをお持ちで、音声合成、声のクローン、吹き替え、文字起こしを1つのローカルアプリで済ませたい方は、試す価値があります。ただし、最初の安定版が2026年12月16日という新しいプロジェクトである点は理解してください。開発元はすべてMac上で動くと述べています。モデルのライセンスのうち1つは非商用なので、確認してください。",
          "同意を得ている声だけをクローンしてください。WindowsやLinuxが必要なら、[Voicebox](/ja/power-local-llm/voicebox-review)や[VoiceStudio](/ja/power-local-llm/voicestudio-review)を比較してください。Mac上の開発者向けツールキットなら[MLX-Audio](/ja/power-local-llm/mlx-audio-review)をご覧ください。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[actnow.devのAudioSmith](https://actnow.dev/audiosmith) — 製品ページ、バージョン、価格、ライセンス。",
          "[AudioSmithの変更履歴](https://actnow.dev/audiosmith/changelog) — バージョン0.5.5とその日付。",
          "[GitHubのAudioSmith](https://github.com/hehehai/AudioSmith) — README、モデル表、プライバシーの項、ライセンス。",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — インストーラーとリリース履歴。",
          "[ActNowのダウンロードページ](https://actnow.dev/download/audiosmith) — ダウンロードとアカウントの要件。",
          "[ActNowのプライバシーポリシー](https://actnow.dev/legal/privacy) — データの扱い、更新確認、2027年1月1日更新。",
          "[ActNowの利用規約](https://actnow.dev/legal/terms) — 会社名、オープンソースアプリ。",
          "[ActNowの返金ポリシー](https://actnow.dev/legal/refunds) — 支払いに表示される会社名。",
          "[リリースv0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5)とNeuTTSの[ライセンス本文](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — 最新版とライセンス条件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Voiceboxレビュー](/ja/power-local-llm/voicebox-review) — クローン、音声入力、エージェント向けのローカル音声スタジオ。",
          "[VoiceStudioレビュー](/ja/power-local-llm/voicestudio-review) — クローン、吹き替え、文字起こし向けのローカルスタジオ。",
          "[MLX-Audioレビュー](/ja/power-local-llm/mlx-audio-review) — MLXで動くApple silicon向け音声モデル。",
          "[Univocalレビュー](/ja/power-local-llm/univocal-review) — 読み上げと音声入力のMacアプリ。",
          "[ローカルLLMソフトウェア総合ディレクトリ](/ja/directory) — さらに多くのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "AudioSmith 评测：免费的 Mac 语音工作室，支持语音合成、声音克隆和配音",
    seoTitle: "AudioSmith 评测：Mac 本地语音工作室",
    intro: "AudioSmith 是开发者 ActNow 推出的免费开源语音工作室，面向 Apple silicon Mac。据开发者介绍，它的语音合成、声音克隆、配音、转写和音乐生成模型都在你的 Mac 上运行。本评测说明它能做什么、需要什么、模型各用什么许可证、隐私声明怎么写，以及克隆声音时要注意什么。",
    metaDescription: "AudioSmith 是免费开源的 Mac 语音工作室：文字转语音、声音克隆、视频配音和音乐生成；据开发者介绍，模型在你的 Mac 上运行。",
    twitterDescription: "AudioSmith 评测：免费开源的 Mac 语音工作室，据开发者介绍，语音、克隆、配音和音乐模型都在你的 Mac 上运行。",
    audience: "使用 Apple silicon Mac、希望获得据开发者介绍可在自己电脑上运行的语音合成、声音克隆和配音的播客作者、有声书作者、视频创作者和开发者。",
    readTime: "阅读约12分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "audiosmith 评测",
      "audiosmith mac",
      "mac 本地语音合成",
      "mac 离线声音克隆",
      "mac 本地 ai 配音",
      "开源语音工作室"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith 是免费开源的 Mac 语音工作室；据其开发者 ActNow 介绍，它用在你自己的 Apple silicon Mac 上运行的模型来生成语音、克隆和设计声音、给视频配音、转写音频并生成音乐。** 本评测针对开发者于 2026 年 12 月 31 日最后更新的 0.5.5 版。克隆他人的声音需要本人同意。",
    quickAnswerTop: {
      zh: {
        question: "AudioSmith 是本地 AI 应用吗？",
        answer: "据开发者介绍，是的：README 称语音在你的 Mac 上生成和识别，模型下载后应用可离线使用，但模型下载、更新检查和可选的云端服务会使用网络。",
        bullets: [
          "需要 Apple silicon（M1 或更新）Mac 和 macOS 15 或更高版本；开发者给出的内存要求是最轻量的模型包 8 GB、Quality 包 24 GB。",
          "免费开源，采用 AGPL-3.0；部分模型权重有各自的许可证，其中一个为非商业许可。",
          "0.5.5 版（稳定版）发布于 2026 年 12 月 31 日。"
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 AudioSmith",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "AudioSmith 是什么",
        anchor: "what-is-audiosmith"
      },
      {
        label: "设置",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型与你的数据",
        anchor: "privacy"
      },
      {
        label: "声音克隆与同意",
        anchor: "voice-cloning-consent"
      },
      {
        label: "模型及其许可证",
        anchor: "models-licences"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "限制与待确认事项",
        anchor: "limits"
      },
      {
        label: "价格与许可证",
        anchor: "pricing"
      },
      {
        label: "替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "开发者的话",
        anchor: "from-the-maker"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith 是免费开源的 Mac 应用，用据开发者介绍在你自己的 Apple silicon Mac 上运行的模型生成语音、克隆和设计声音、给视频配音、转写音频并生成音乐。"
          },
          {
            type: "plain-terms",
            text: "你只需下载一次应用和模型包；之后据开发者介绍，输入文字、拖入视频或录一段声音，就能得到音频，无需账号或云服务。"
          }
        ],
        items: [
          "本地运行：开发者称模型在你的 Mac 上运行（语音模型通过 Apple 芯片上的 MLX，NeuTTS Mini 1 使用 CPU 和神经网络引擎），下载后可离线使用。",
          "隐私：开发者的隐私政策称 AudioSmith 不收集使用统计数据，不会自行发送崩溃报告，也不发送电脑标识符。根据 README，可选的云端翻译或写作服务以及电话通话功能都需要自行开启。",
          "克隆声音需要声音所有者本人的同意（这不是法律意见）。",
          "模型：所列权重大多为 Apache-2.0 或 MIT，但 OmniVoice 为 CC BY-NC 4.0（非商业），另有几个模型附带使用条件。",
          "代码与价格：据开发者网站，AGPL-3.0 且免费；仅支持 Apple silicon 且 macOS 15 或更高版本的 Mac。",
          "维护：2026 年 12 月 31 日的 0.5.5 版为稳定版；首个稳定版 0.5.0 发布于 2026 年 12 月 16 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 AudioSmith 进行实测。本评测依据开发者的网站、README、更新日志和许可证文件。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 AudioSmith",
        content: [
          "**你可以从开发者网站或 GitHub 下载 AudioSmith 的 Mac 应用；AI 模型在应用内另行下载。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            "项目": "下载",
            "链接": "[ActNow 下载页](https://actnow.dev/download/audiosmith)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            "项目": "更新日志",
            "链接": "[AudioSmith 更新日志](https://actnow.dev/audiosmith/changelog)"
          },
          {
            "项目": "隐私政策",
            "链接": "[ActNow 隐私政策](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "ActNow 下载页要求注册免费的 ActNow 账号。根据 README，安装包（DMG）也可无需账号从 [GitHub Releases](https://github.com/hehehai/AudioSmith/releases) 获取；那里的最新版本是 0.5.5，未标为预发布版，并附有适用于 Apple silicon 的 DMG。README 称发布版经 Developer ID 签名并通过 Apple 公证。开发者列出的要求：Apple silicon（M1 或更新）上的 macOS 15 或更高版本；Fast 包需 8 GB 内存，推荐 16 GB，Quality 包需 24 GB；模型占用 1.3 至 17 GB 磁盘空间。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "AudioSmith"
        ],
        rows: [
          {
            "属性": "版本",
            AudioSmith: "0.5.5，2026 年 12 月 31 日（开发者网站）"
          },
          {
            "属性": "上游最近更新",
            AudioSmith: "2026 年 12 月 31 日"
          },
          {
            "属性": "类型",
            AudioSmith: "原生 Mac 应用"
          },
          {
            "属性": "运行方式",
            AudioSmith: "在 Apple silicon 本地运行"
          },
          {
            "属性": "声音克隆",
            AudioSmith: "支持（据 README）"
          },
          {
            "属性": "本地 API 与 MCP",
            AudioSmith: "支持，在本机（据 README）"
          },
          {
            "属性": "平台",
            AudioSmith: "macOS 15+，Apple silicon"
          },
          {
            "属性": "许可证",
            AudioSmith: "AGPL-3.0"
          },
          {
            "属性": "价格",
            AudioSmith: "免费"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "AudioSmith 是什么",
        content: [
          "**AudioSmith 是一款桌面语音工作室，把多项语音任务集中在一个应用里，并提供供脚本和 AI 代理使用的本地 API。** 开发者是 ActNow，其条款把 ActionNow, LLC 列为背后的公司。据 README 和开发者网站，它提供："
        ],
        items: [
          "文字转语音，可用标记控制停顿、语速和发音，导出为 WAV 或 M4A（MP3、FLAC 和 Opus 需要 ffmpeg）。",
          "用一段短录音克隆声音，以及用英文或中文描述设计声音。",
          "多角色故事，以及由 EPUB、TXT、Markdown 或 DOCX 文件生成的有声书，导出为 M4B。",
          "用克隆的声音把视频配音成另一种语言，带时间线编辑器并可导出 MP4。",
          "区分说话人的转写、用 ⌘⇧空格向任意应用听写，以及把人声与音乐分离的人声隔离器。支持逐词时间戳和字幕导出（SRT、VTT、ASS）。",
          "用 ACE-Step 1.5 生成带人声的歌曲和纯音乐，另有可选的 ACE Music V1 Flash 模型。",
          "一个据 README 含 60 多个工具的本地 MCP 服务器，以及监听 127.0.0.1 端口 3901 的 OpenAI 兼容 API，供脚本和 AI 代理使用。"
        ]
      },
      setup: {
        id: "setup",
        title: "设置 AudioSmith",
        content: [
          "**设置就是拖放安装，然后在应用内下载模型。** 以下步骤概述自 README。"
        ],
        numberedItems: [
          "确认你的 Mac 使用 Apple silicon（M1 或更新）并运行 macOS 15 或更高版本。",
          "从 [ActNow 下载页](https://actnow.dev/download/audiosmith)或 [GitHub Releases](https://github.com/hehehai/AudioSmith/releases) 下载 DMG。",
          "把 AudioSmith 拖到“应用程序”并打开；README 称发布版已签名并公证，因此 macOS 只会让你确认一次。",
          "按设置向导操作，它会检查你的 Mac 并推荐模型包；你也可以跳过，稍后在“设置 → 模型与网络”中下载模型。",
          "允许麦克风权限用于录音和听写，允许辅助功能权限用于把听写的文字输入到其他应用；README 称权限只在某项功能需要时才会请求。"
        ],
        note: "README 列出四个包：Fast（英文 1.3 GB、中文 2.8 GB；任何 Mac 均可）、Balanced（16 GB 内存）、Quality（24 GB）和 Max（48 GB）。其速度数据是在 24 GB 的 MacBook Air M4 上测得的，属于开发者的测量结果。"
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**AudioSmith 需要运行 macOS 15 或更高版本的 Apple silicon Mac；内存决定适用的模型包。**"
        ],
        items: [
          "**内存：** Fast 包需 8 GB，建议 16 GB，Quality 包需 24 GB。",
          "**磁盘：** 按模型包不同需 1.3–17 GB；对话模型另需 2.4 GB 和 10.9 GB。",
          "**对话模型：** *Dialogue · Light* 需 16 GB 内存，*Dialogue · One take* 需 24 GB。",
          "**不支持：** 未列出 Intel Mac、Windows 和 Linux。"
        ]
      },
      localCloud: {
        id: "privacy",
        title: "本地模型与你的数据",
        content: [
          "**开发者称语音在你的 Mac 上生成和识别，引擎从不连接网络。** [README](https://github.com/hehehai/AudioSmith) 补充说，应用无需账号，模型下载后可离线使用；[ActNow 隐私政策](https://actnow.dev/legal/privacy)（最后更新于 2027 年 1 月 1 日）称 AudioSmith 把你的声音、录音和结果保留在你的电脑上（除非你使用会把它们发送到你所选服务的功能），不收集使用统计数据，也不会自行发送崩溃报告。",
          "**据 README，应用仍会在少数情况下使用网络。** 包括从 Hugging Face 或其镜像下载模型、在你下载时获取 ffmpeg 和 yt-dlp、处理你粘贴的链接中的视频、每天向 actnow.dev 检查一次更新、你主动发送的反馈，以及仅在你自行设置后才使用的云端写作或翻译服务。有一项设置可把写作辅助和翻译限制为本地模型。通话（Calls）功能是 AI 电话代理，需要你自己的 Twilio 账号和一个公共隧道。",
          "README 称本地 API 监听 127.0.0.1，除非你用 PIN 码把它共享到你的网络。隐私政策称更新检查会被计数，但不会与你关联，使用的是 IP 地址的带密钥哈希。通过 ActNow 网站下载涉及账号和网站自身的数据处理，同一份政策中有说明。"
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "声音克隆与同意",
        content: [
          "**克隆某人的声音需要本人同意。** 这只是一个简单提示，不是法律意见；各国规则不同，克隆或发布声音之前请先确认适用于你的规定。",
          "据 README，快速克隆需要一段录音，录制的同意声明会把声音标记为你自己的；每个参考片段都会被评分和清理，生成的音频带有 AudioSeal 水印，默认开启，可在“设置 → 隐私”中关闭。README 还称，时间拉伸超过约 5% 后水印会失效，并称通话功能始终会声明自己是 AI，且只使用设计的或经同意克隆的声音。一些模型作者另有条件，例如禁止冒充或制作深度伪造（见模型表）。"
        ]
      },
      models: {
        id: "models-licences",
        title: "模型及其许可证",
        content: [
          "**模型权重保留各自的许可证，与应用的 AGPL-3.0 许可证相互独立。** README 列出以下模型（NeuTTS Mini 1 除外，其信息来自 0.5.5 更新日志）；商用前请查看各模型自己的页面。"
        ],
        columns: [
          "模型",
          "用途",
          "许可证"
        ],
        rows: [
          {
            "模型": "Qwen3-TTS 0.6B 和 1.7B",
            "用途": "语音、克隆、声音设计",
            "许可证": "Apache-2.0"
          },
          {
            "模型": "Kokoro 82M",
            "用途": "快速英文语音",
            "许可证": "Apache-2.0"
          },
          {
            "模型": "Chatterbox Turbo",
            "用途": "英文克隆",
            "许可证": "MIT"
          },
          {
            "模型": "OmniVoice",
            "用途": "600 多种语言、克隆",
            "许可证": "CC BY-NC 4.0（非商业）"
          },
          {
            "模型": "Irodori-TTS v4.1 Small",
            "用途": "自然的日语语音",
            "许可证": "MIT（作者：禁止冒充或深度伪造）"
          },
          {
            "模型": "VibeVoice 1.5B",
            "用途": "长对话",
            "许可证": "MIT（Microsoft：限研究、禁止冒充）"
          },
          {
            "模型": "Qwen3-ASR 0.6B",
            "用途": "转写、听写",
            "许可证": "Apache-2.0"
          },
          {
            "模型": "Whisper large-v3 turbo",
            "用途": "其他语言、语音译成英文",
            "许可证": "MIT"
          },
          {
            "模型": "Sortformer",
            "用途": "说话人切换（备用）",
            "许可证": "NVIDIA Open Model License"
          },
          {
            "模型": "ACE Music V1 Flash",
            "用途": "可选音乐模型",
            "许可证": "Community License 加使用政策"
          },
          {
            "模型": "VOICEVOX / AivisSpeech",
            "用途": "日语角色声音",
            "许可证": "各角色自己的条款"
          },
          {
            "模型": "NeuTTS Mini 1",
            "用途": "轻量 9 语言语音与克隆",
            "许可证": "NeuTTS Open License 1.1（有营收上限）"
          }
        ],
        note: "来源：[README](https://github.com/hehehai/AudioSmith) 中的模型表；NeuTTS Mini 1 来自[更新日志](https://actnow.dev/audiosmith/changelog)。README 称，应用会在下载 OmniVoice 前请你接受其许可证，并请你先查看 ACE Music 的许可证和使用政策。NeuTTS Mini 1 随 0.5.5 加入；其[许可证](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt)仅允许年营收低于 100 万美元者商用。"
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**有声书。** 导入 EPUB 或 DOCX，选择朗读声音，导出带章节的 M4B。",
          "**配音。** 转写视频、翻译、分配声音，导出每种语言一条音轨的 MP4。",
          "**听写。** 按 ⌘⇧Space，在任意应用中语音输入。",
          "**脚本与智能体。** 把 OpenAI SDK 指向 `http://127.0.0.1:3901/v1`，调用语音与转写。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没装 ffmpeg 就想要 MP3。** 导出 MP3、Opus、FLAC，导入 WebM/MKV 和烧录字幕都需要 ffmpeg。",
          "**粘贴需要登录的链接。** X 或抖音链接需要从浏览器导出 cookies.txt。",
          "**以为任何模型都能商用。** OmniVoice 禁止商用，NeuTTS Mini 1 有营收上限。",
          "**中国大陆下载停滞。** 在设置的 Models & network 中选择“Mirrors only”。"
        ]
      },
      control: {
        id: "limits",
        title: "限制与待确认事项",
        content: [
          "**稳定版本线还很新。** 首个稳定版 0.5.0 发布于 2026 年 12 月 16 日，0.5.5 于 2026 年 12 月 31 日发布；此前的版本都是测试版。请自行做好备份。",
          "依赖它之前，我们建议先确认以下几点："
        ],
        items: [
          "仅支持 Apple silicon 和 macOS 15 或更高版本；未列出 Windows、Linux 或 Intel Mac 版本。",
          "据 README，界面提供英文、简体中文、日文和西班牙文；未列出其他界面语言。",
          "对话模型只针对中文和英文评估，各声音覆盖的语言也不同，请先用你自己的语言测试。",
          "据 README，AGPL-3.0 要求向通过网络使用修改版的用户（例如通过其本地 API）提供该版本的源代码；部分模型权重为非商业许可。",
          "隐私政策、条款和退款政策都提到 ActionNow, LLC，但没有给出公司地址或所在国家。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "价格与许可证",
        content: [
          "**据开发者网站，AudioSmith 免费，网站写明“Free and open source (AGPL-3.0)”。** 不涉及任何货币的价格。隐私政策称 AudioSmith 不需要许可证码。",
          "代码采用 AGPL-3.0；0.4.0-beta.1 及之前的版本采用 Apache-2.0。如果你运行修改过的 AudioSmith 供他人通过网络使用，README 称 AGPL 要求你向他们提供你那个版本的源代码。模型权重保留各自的许可证，见上表。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith 与替代方案",
        content: [
          "目录中的这四个条目同样涵盖本地语音工作，只是形式不同。"
        ],
        columns: [
          "应用",
          "形式",
          "价格与许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "AudioSmith",
            "形式": "Mac 应用",
            "价格与许可证": "免费，AGPL-3.0",
            "主要区别": "配音、故事和音乐；仅限 Apple silicon"
          },
          {
            "应用": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "形式": "桌面应用",
            "价格与许可证": "免费，MIT",
            "主要区别": "支持 Mac、Windows 和 Linux"
          },
          {
            "应用": "[VoiceStudio](/zh/power-local-llm/voicestudio-review)",
            "形式": "桌面应用、CLI",
            "价格与许可证": "免费 + 付费 Pro 版，AGPL-3.0",
            "主要区别": "支持 Mac、Windows 和 Linux"
          },
          {
            "应用": "[MLX-Audio](/zh/power-local-llm/mlx-audio-review)",
            "形式": "库与 CLI",
            "价格与许可证": "免费，MIT",
            "主要区别": "开发者工具包，没有应用"
          },
          {
            "应用": "[Univocal](/zh/power-local-llm/univocal-review)",
            "形式": "Mac 应用",
            "价格与许可证": "付费，专有",
            "主要区别": "仅支持朗读和听写"
          }
        ],
        note: "其他工具的信息来自我们的目录条目，可能变化；请自行核实各项目。"
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "开发者的话",
        content: [
          "ActNow 的 York 就本评测发来了关于版本状态、功能和界面语言的更正，均已采纳。York 于 2026 年 12 月 28 日再次来信，未对本页提出新的更正。以下是开发者本人的话，并非 PromptQuorum 的独立评价。",
          "“我开发 AudioSmith，是因为我希望语音工作能在自己的 Mac 上完成，不用上传录音，也不用按字符付费。它面向播客创作者、有声书作者和视频制作者，也面向需要在 localhost 上使用语音功能的开发者。它最擅长的是把一整项工作从头做到尾：一本书变成带章节的 M4B，或者一段视频用每位说话人自己的克隆声音完成配音。它免费且开源，我也在持续改进速度，让声音更自然。”",
          "“AudioSmith 把文字转语音、声音克隆、转写和配音集成在一个 Mac 应用里，使用在本地运行的开放模型。它在 AGPL-3.0 下免费开源，任何人都可以查看其工作原理。”"
        ],
        note: "— York（ActNow），AudioSmith 开发者"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "AudioSmith 可以离线使用吗？",
            a: "README 称模型下载后应用可离线使用，引擎从不连接网络。下载模型、你粘贴的链接、每天一次的更新检查以及可选的云端写作或翻译服务会使用网络。"
          },
          {
            q: "克隆声音需要许可吗？",
            a: "需要：克隆某人的声音需要本人同意。这不是法律意见，各国规则不同。据 README，快速克隆用录制的同意声明把声音标记为你自己的，生成的音频带有默认开启的水印。"
          },
          {
            q: "AudioSmith 需要什么样的 Mac？",
            a: "Apple silicon（M1 或更新）上的 macOS 15 或更高版本。据 README，8 GB 内存可运行 Fast 包，推荐 16 GB，24 GB 可运行 Quality 包。未列出 Intel Mac、Windows 和 Linux。"
          },
          {
            q: "生成的声音可以商用吗？",
            a: "取决于模型。应用本身是 AGPL-3.0，但模型权重保留各自的许可证：OmniVoice 为 CC BY-NC 4.0，属非商业许可，部分模型作者还要求不得冒充他人。商用前请阅读各模型的许可证；这不是法律意见。NeuTTS Mini 1 仅允许年营收低于 100 万美元的个人或组织商用。"
          },
          {
            q: "AudioSmith 支持哪些语言？",
            a: "取决于模型。据 README，Qwen3-ASR 可转写 30 种语言，OmniVoice 覆盖 600 多种语言，对话模型只针对中文和英文评估。应用界面提供英文、简体中文、日文和西班牙文。"
          },
          {
            q: "AudioSmith 还在维护吗？",
            a: "开发者于 2026 年 12 月 31 日发布稳定版 0.5.5，新增语音模型 NeuTTS Mini 1。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果你有 Apple silicon Mac，想用一个本地应用完成语音合成、声音克隆、配音和转写，并接受它还很年轻（首个稳定版发布于 2026 年 12 月 16 日），那么 AudioSmith 值得试用。开发者称一切都在你的 Mac 上运行；请留意模型许可证，因为其中一个是非商业的。",
          "只克隆你已获得同意的声音。如果你需要 Windows 或 Linux，可对比 [Voicebox](/zh/power-local-llm/voicebox-review) 或 [VoiceStudio](/zh/power-local-llm/voicestudio-review)；若要 Mac 上的开发者工具包，请看 [MLX-Audio](/zh/power-local-llm/mlx-audio-review)。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[actnow.dev 上的 AudioSmith](https://actnow.dev/audiosmith) — 产品页、版本、价格、许可证。",
          "[AudioSmith 更新日志](https://actnow.dev/audiosmith/changelog) — 0.5.5 版及其日期。",
          "[GitHub 上的 AudioSmith](https://github.com/hehehai/AudioSmith) — README、模型表、隐私部分、许可证。",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — 安装文件和版本历史。",
          "[ActNow 下载页](https://actnow.dev/download/audiosmith) — 下载和账号要求。",
          "[ActNow 隐私政策](https://actnow.dev/legal/privacy) — 数据处理、更新检查，最后更新于 2027 年 1 月 1 日。",
          "[ActNow 服务条款](https://actnow.dev/legal/terms) — 公司名称、开源应用。",
          "[ActNow 退款政策](https://actnow.dev/legal/refunds) — 付款上的公司名称。",
          "[v0.5.5 版本](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5)与 NeuTTS [许可证全文](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — 最新版本与许可条件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Voicebox 评测](/zh/power-local-llm/voicebox-review) — 用于克隆、听写和代理的本地语音工作室。",
          "[VoiceStudio 评测](/zh/power-local-llm/voicestudio-review) — 用于克隆、配音和转写的本地工作室。",
          "[MLX-Audio 评测](/zh/power-local-llm/mlx-audio-review) — 通过 MLX 在 Apple silicon 上运行的语音模型。",
          "[Univocal 评测](/zh/power-local-llm/univocal-review) — 用于朗读和听写的 Mac 应用。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "Análise do AudioSmith: estúdio de voz gratuito para Mac com texto para voz, clonagem de voz e dublagem",
    seoTitle: "Análise do AudioSmith: estúdio de voz local para Mac",
    intro: "O AudioSmith é um estúdio de voz gratuito e de código aberto para Macs com Apple silicon, do desenvolvedor ActNow. Segundo o desenvolvedor, seus modelos de fala, clonagem de voz, dublagem, transcrição e música rodam no seu Mac. Esta análise mostra o que ele faz, o que exige, quais licenças de modelos se aplicam, o que dizem suas declarações de privacidade e o que você precisa saber sobre clonagem de voz.",
    metaDescription: "AudioSmith, estúdio de voz gratuito e de código aberto para Mac: texto para voz, clonagem, dublagem de vídeo e música, local segundo o desenvolvedor.",
    twitterDescription: "Análise do AudioSmith: um estúdio de voz gratuito e de código aberto para Mac que, segundo o desenvolvedor, roda no seu Mac modelos de fala, clonagem, dublagem e música.",
    audience: "Podcasters, autores de audiolivros, criadores de vídeo e desenvolvedores com um Mac com Apple silicon que querem texto para voz, clonagem de voz e dublagem que, segundo o desenvolvedor, rodam no próprio computador.",
    readTime: "12 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "análise audiosmith",
      "audiosmith mac",
      "texto para voz local mac",
      "clonar voz mac offline",
      "dublagem com ia mac local",
      "estúdio de voz código aberto"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**O AudioSmith é um estúdio de voz gratuito e de código aberto para Mac que, segundo o desenvolvedor ActNow, gera fala, clona e cria vozes, dubla vídeos, transcreve áudio e gera música com modelos que rodam no seu próprio Mac com Apple silicon.** Esta análise cobre a versão 0.5.5, atualizada pelo desenvolvedor pela última vez em 31 de dezembro de 2026. Clonar a voz de uma pessoa exige o consentimento dela.",
    quickAnswerTop: {
      pt: {
        question: "O AudioSmith é um app de IA local?",
        answer: "Segundo o desenvolvedor, sim: o README diz que a fala é gerada e reconhecida no seu Mac, e que o app funciona offline depois que os modelos são baixados, embora downloads de modelos, a verificação de atualizações e provedores em nuvem opcionais usem a rede.",
        bullets: [
          "Ele exige macOS 15 ou posterior em um Mac com Apple silicon (M1 ou posterior); o desenvolvedor indica 8 GB de RAM para o pacote de modelos mais leve e 24 GB para o pacote Quality.",
          "É gratuito e de código aberto sob a licença AGPL-3.0; alguns pesos de modelos têm licenças próprias, uma delas não comercial.",
          "A versão 0.5.5 (estável) é de 31 de dezembro de 2026."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o AudioSmith",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que é o AudioSmith",
        anchor: "what-is-audiosmith"
      },
      {
        label: "Configuração",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locais e seus dados",
        anchor: "privacy"
      },
      {
        label: "Clonagem de voz e consentimento",
        anchor: "voice-cloning-consent"
      },
      {
        label: "Modelos e suas licenças",
        anchor: "models-licences"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Limites e pontos em aberto",
        anchor: "limits"
      },
      {
        label: "Preço e licença",
        anchor: "pricing"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Do desenvolvedor",
        anchor: "from-the-maker"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O AudioSmith é um app gratuito e de código aberto para Mac que gera fala, clona e cria vozes, dubla vídeos, transcreve áudio e gera música com modelos que, segundo o desenvolvedor, rodam no seu próprio Mac com Apple silicon."
          },
          {
            type: "plain-terms",
            text: "Você baixa o app e um pacote de modelos uma vez; depois, segundo o desenvolvedor, pode digitar um texto, soltar um vídeo ou gravar uma voz e receber áudio sem conta e sem serviço em nuvem."
          }
        ],
        items: [
          "Caminho local: o desenvolvedor diz que os modelos rodam no seu Mac (os de fala via MLX no Apple silicon; o NeuTTS Mini 1 na CPU e no Neural Engine) e funcionam offline depois de baixados.",
          "Privacidade: a política de privacidade do desenvolvedor diz que o AudioSmith não coleta estatísticas de uso, não envia relatórios de falha por conta própria e não envia nenhum identificador do computador. Provedores em nuvem opcionais para tradução ou redação e um recurso de chamadas telefônicas são opcionais, segundo o README.",
          "Clonar uma voz exige o consentimento da pessoa cuja voz é clonada (isto não é aconselhamento jurídico).",
          "Modelos: a maioria dos pesos listados é Apache-2.0 ou MIT, mas o OmniVoice é CC BY-NC 4.0 (não comercial) e alguns outros acrescentam condições de uso.",
          "Código e preço: AGPL-3.0 e gratuito, segundo o site do desenvolvedor; apenas Macs com Apple silicon e macOS 15 ou posterior.",
          "Manutenção: a versão 0.5.5 de 31 de dezembro de 2026 é estável; a primeira versão estável, a 0.5.0, é de 16 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o AudioSmith na prática. Esta análise se baseia no site, no README, no registro de alterações e nos arquivos de licença do desenvolvedor."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o AudioSmith",
        content: [
          "**Você baixa o AudioSmith como app de Mac no site do desenvolvedor ou no GitHub; os modelos de IA são baixados separadamente dentro do app.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            Item: "Download",
            Link: "[Página de download da ActNow](https://actnow.dev/download/audiosmith)"
          },
          {
            Item: "Código-fonte",
            Link: "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            Item: "Registro de alterações",
            Link: "[Registro de alterações do AudioSmith](https://actnow.dev/audiosmith/changelog)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade da ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "A página de download da ActNow pede uma conta ActNow gratuita. Segundo o README, o instalador (um DMG) também pode ser baixado sem conta em [GitHub Releases](https://github.com/hehehai/AudioSmith/releases); a mais recente ali é a 0.5.5, sem marcação de pré-lançamento, com um DMG para Apple silicon. O README diz que as versões são assinadas com um Developer ID e notarizadas pela Apple. Requisitos indicados pelo desenvolvedor: macOS 15 ou posterior em Apple silicon (M1 ou posterior), 8 GB de RAM para o pacote Fast, 16 GB recomendados, 24 GB para o pacote Quality e de 1.3 a 17 GB de disco para os modelos."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "AudioSmith"
        ],
        rows: [
          {
            Atributo: "Versão",
            AudioSmith: "0.5.5, 31 de dezembro de 2026 (site do desenvolvedor)"
          },
          {
            Atributo: "Última atualização upstream",
            AudioSmith: "31 de dezembro de 2026"
          },
          {
            Atributo: "Tipo",
            AudioSmith: "App nativo para Mac"
          },
          {
            Atributo: "Executa",
            AudioSmith: "Localmente em Apple silicon"
          },
          {
            Atributo: "Clonagem de voz",
            AudioSmith: "Sim, segundo o README"
          },
          {
            Atributo: "API local e MCP",
            AudioSmith: "Sim, no Mac, segundo o README"
          },
          {
            Atributo: "Plataforma",
            AudioSmith: "macOS 15+, Apple silicon"
          },
          {
            Atributo: "Licença",
            AudioSmith: "AGPL-3.0"
          },
          {
            Atributo: "Preço",
            AudioSmith: "Grátis"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "O que é o AudioSmith",
        content: [
          "**O AudioSmith é um estúdio de voz para desktop que reúne várias tarefas de voz em um só app, com uma API local para scripts e agentes de IA.** O desenvolvedor é a ActNow, cujos termos citam a ActionNow, LLC como a empresa por trás dela. Segundo o README e o site do desenvolvedor, ele oferece:"
        ],
        items: [
          "Texto para voz com marcação de pausas, ritmo e pronúncia, exportado como WAV ou M4A (MP3, FLAC e Opus exigem ffmpeg).",
          "Clonagem de voz a partir de uma gravação curta e criação de voz a partir de uma descrição em inglês ou chinês.",
          "Histórias com vários personagens e audiolivros a partir de arquivos EPUB, TXT, Markdown ou DOCX, exportados como M4B.",
          "Dublagem de um vídeo em outro idioma com vozes clonadas, editor de linha do tempo e exportação para MP4.",
          "Transcrição com identificação de falantes, ditado em qualquer app com ⌘⇧Espaço e um isolador de voz que separa as vozes da música. Inclui marcações de tempo por palavra e exportação de legendas (SRT, VTT, ASS).",
          "Geração de música com canções com voz e instrumentais usando o ACE-Step 1.5, além de um modelo opcional ACE Music V1 Flash.",
          "Um servidor MCP local com mais de 60 ferramentas, segundo o README, e uma API compatível com a OpenAI em 127.0.0.1, porta 3901, para scripts e agentes de IA."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar o AudioSmith",
        content: [
          "**A configuração é uma instalação de arrastar e soltar seguida do download de modelos dentro do app.** Estes passos resumem o README."
        ],
        numberedItems: [
          "Confirme que o seu Mac tem Apple silicon (M1 ou posterior) e macOS 15 ou posterior.",
          "Baixe o DMG na [página de download da ActNow](https://actnow.dev/download/audiosmith) ou em [GitHub Releases](https://github.com/hehehai/AudioSmith/releases).",
          "Arraste o AudioSmith para Aplicativos e abra-o; o README diz que as versões são assinadas e notarizadas, então o macOS pede confirmação apenas uma vez.",
          "Siga o assistente de configuração, que verifica o seu Mac e sugere um pacote de modelos; você pode pulá-lo e baixar os modelos depois em Ajustes → Modelos e rede.",
          "Permita o acesso ao microfone para gravar e ditar e o acesso de acessibilidade para digitar o texto ditado em outros apps; o README diz que as permissões só são pedidas quando um recurso precisa delas."
        ],
        note: "O README lista quatro pacotes: Fast (1.3 GB em inglês, 2.8 GB em chinês; qualquer Mac), Balanced (16 GB de RAM), Quality (24 GB) e Max (48 GB). Os números de velocidade foram medidos em um MacBook Air M4 com 24 GB; são medições do próprio desenvolvedor."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O AudioSmith exige um Mac com Apple silicon e macOS 15 ou mais recente; a memória define qual pacote de modelos serve.**"
        ],
        items: [
          "**Memória:** 8 GB para o pacote Fast, 16 GB recomendados e 24 GB para o pacote Quality.",
          "**Disco:** de 1,3 a 17 GB de modelos conforme o pacote; os de diálogo somam 2,4 GB e 10,9 GB.",
          "**Modelos de diálogo:** *Dialogue · Light* precisa de 16 GB e *Dialogue · One take* de 24 GB.",
          "**Sem suporte:** Macs Intel, Windows e Linux não aparecem na lista."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Modelos locais e seus dados",
        content: [
          "**O desenvolvedor diz que a fala é gerada e reconhecida no seu Mac e que o motor nunca se conecta à rede.** O [README](https://github.com/hehehai/AudioSmith) acrescenta que o app não exige conta e funciona offline depois que os modelos são baixados, e a [política de privacidade da ActNow](https://actnow.dev/legal/privacy) (última atualização em 1º de janeiro de 2027) diz que o AudioSmith mantém suas vozes, gravações e resultados no seu computador, a menos que você use um recurso que os envie a um serviço escolhido por você, não coleta estatísticas de uso e não envia relatórios de falha por conta própria.",
          "**Segundo o README, o app ainda usa a rede para algumas coisas.** São elas: downloads de modelos do Hugging Face ou de um espelho, ffmpeg e yt-dlp quando você os baixa, vídeos de links que você cola, uma verificação diária de atualizações em actnow.dev, feedback que você escolhe enviar e um provedor em nuvem de redação ou tradução somente se você configurar um. Uma configuração limita a ajuda de redação e a tradução a modelos locais. O recurso Calls, um agente telefônico de IA, exige sua própria conta Twilio e um túnel público.",
          "O README diz que a API local escuta em 127.0.0.1, a menos que você a compartilhe na sua rede com um PIN. A política de privacidade diz que as verificações de atualização são contadas sem serem vinculadas a você, por meio de um hash com chave do endereço IP. Baixar pelo site da ActNow envolve uma conta e o tratamento de dados do próprio site, descrito na mesma política."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "Clonagem de voz e consentimento",
        content: [
          "**Clonar a voz de uma pessoa exige o consentimento dela.** É uma observação simples, não aconselhamento jurídico; as regras variam conforme o país, então verifique o que vale para você antes de clonar ou publicar uma voz.",
          "Segundo o README, a clonagem rápida pede uma gravação e uma declaração de consentimento gravada marca uma voz como sua; cada trecho de referência é avaliado e limpo, e o áudio gerado leva uma marca-d’água AudioSeal ativada por padrão, que pode ser desativada em Ajustes → Privacidade. O README também diz que a marca-d’água não sobrevive a um alongamento de tempo acima de cerca de 5% e que o recurso Calls sempre informa que é uma IA e usa apenas vozes criadas ou clonadas com consentimento. Alguns autores de modelos acrescentam condições próprias, como não se passar por outra pessoa nem criar deepfakes (veja a tabela de modelos)."
        ]
      },
      models: {
        id: "models-licences",
        title: "Modelos e suas licenças",
        content: [
          "**Os pesos dos modelos mantêm suas próprias licenças, separadas da licença AGPL-3.0 do app.** O README lista os seguintes, exceto o NeuTTS Mini 1, que vem do changelog da 0.5.5; consulte a página de cada modelo antes de qualquer uso comercial."
        ],
        columns: [
          "Modelo",
          "Uso",
          "Licença"
        ],
        rows: [
          {
            Modelo: "Qwen3-TTS 0.6B e 1.7B",
            Uso: "Fala, clonagem, criação de voz",
            "Licença": "Apache-2.0"
          },
          {
            Modelo: "Kokoro 82M",
            Uso: "Vozes rápidas em inglês",
            "Licença": "Apache-2.0"
          },
          {
            Modelo: "Chatterbox Turbo",
            Uso: "Clonagem em inglês",
            "Licença": "MIT"
          },
          {
            Modelo: "OmniVoice",
            Uso: "Mais de 600 idiomas, clonagem",
            "Licença": "CC BY-NC 4.0 (não comercial)"
          },
          {
            Modelo: "Irodori-TTS v4.1 Small",
            Uso: "Fala natural em japonês",
            "Licença": "MIT (autor: sem imitação nem deepfakes)"
          },
          {
            Modelo: "VibeVoice 1.5B",
            Uso: "Diálogos longos",
            "Licença": "MIT (Microsoft: pesquisa, sem imitação)"
          },
          {
            Modelo: "Qwen3-ASR 0.6B",
            Uso: "Transcrição, ditado",
            "Licença": "Apache-2.0"
          },
          {
            Modelo: "Whisper large-v3 turbo",
            Uso: "Outros idiomas, fala para inglês",
            "Licença": "MIT"
          },
          {
            Modelo: "Sortformer",
            Uso: "Turnos de fala (alternativa)",
            "Licença": "NVIDIA Open Model License"
          },
          {
            Modelo: "ACE Music V1 Flash",
            Uso: "Modelo de música opcional",
            "Licença": "Community License e política de uso aceitável"
          },
          {
            Modelo: "VOICEVOX / AivisSpeech",
            Uso: "Vozes de personagens japoneses",
            "Licença": "Termos de cada personagem"
          },
          {
            Modelo: "NeuTTS Mini 1",
            Uso: "Fala e clonagem leves, 9 idiomas",
            "Licença": "NeuTTS Open License 1.1 (limite de receita)"
          }
        ],
        note: "Fontes: a tabela de modelos do [README](https://github.com/hehehai/AudioSmith) e, para o NeuTTS Mini 1, o [changelog](https://actnow.dev/audiosmith/changelog). O README diz que o app pede que você aceite a licença do OmniVoice antes de baixá-lo e pede que você revise antes a licença e a política de uso aceitável do ACE Music. O NeuTTS Mini 1 chegou na 0.5.5; sua [licença](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) permite uso comercial só abaixo de 1 milhão de dólares de receita anual."
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Audiolivro.** Importe um EPUB ou DOCX, escolha o narrador e exporte um M4B com capítulos.",
          "**Dublagem.** Transcreva um vídeo, traduza, atribua vozes e exporte um MP4 com uma faixa de áudio por idioma.",
          "**Ditado.** Pressione ⌘⇧Space e fale em qualquer app.",
          "**Scripts e agentes.** Aponte um SDK da OpenAI para `http://127.0.0.1:3901/v1` para fala e transcrição."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar MP3 sem ffmpeg.** Exportar MP3, Opus e FLAC, importar WebM/MKV e gravar legendas no vídeo exigem ffmpeg.",
          "**Colar links que pedem login.** Links do X ou Douyin precisam de um cookies.txt exportado do navegador.",
          "**Usar qualquer modelo comercialmente.** O OmniVoice é não comercial e o NeuTTS Mini 1 tem limite de receita.",
          "**Downloads travados na China continental.** Escolha \"Mirrors only\" em Ajustes → Models & network."
        ]
      },
      control: {
        id: "limits",
        title: "Limites e pontos em aberto",
        content: [
          "**A linha estável é muito recente.** A 0.5.0, primeira versão estável, é de 16 de dezembro de 2026, e a 0.5.5 veio em 31 de dezembro de 2026; tudo antes dela era beta. Faça seus próprios backups.",
          "Estes são os pontos que verificaríamos antes de depender dele:"
        ],
        items: [
          "Apenas Apple silicon e macOS 15 ou posterior; nenhuma versão para Windows, Linux ou Mac Intel está listada.",
          "A interface vem em inglês, chinês simplificado, japonês e espanhol, segundo o README; nenhum outro idioma de interface é listado.",
          "Os modelos de diálogo são avaliados apenas para chinês e inglês, e as vozes cobrem idiomas diferentes; teste primeiro o seu próprio idioma.",
          "Segundo o README, a licença AGPL-3.0 exige oferecer o código-fonte de uma versão modificada aos usuários que a acessam por uma rede, por exemplo pela API local; alguns pesos de modelos são não comerciais.",
          "A política de privacidade, os termos e a política de reembolso citam a ActionNow, LLC, mas não informam endereço nem país da empresa."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preço e licença",
        content: [
          "**O AudioSmith é gratuito, segundo o site do desenvolvedor, que diz “Free and open source (AGPL-3.0)”.** Nenhum preço em nenhuma moeda se aplica. A política de privacidade diz que o AudioSmith não exige código de licença.",
          "O código é AGPL-3.0; as versões até a 0.4.0-beta.1 eram Apache-2.0. Se você executa uma versão modificada do AudioSmith para outras pessoas usarem por uma rede, o README diz que a AGPL exige que você ofereça a elas o código-fonte da sua versão. Os pesos dos modelos mantêm suas próprias licenças, listadas na tabela acima."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith e alternativas",
        content: [
          "Estas quatro entradas do diretório também cobrem trabalho local com voz e fala, em formatos diferentes."
        ],
        columns: [
          "App",
          "Formato",
          "Preço e licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "AudioSmith",
            Formato: "App para Mac",
            "Preço e licença": "Grátis, AGPL-3.0",
            "Diferença principal": "Dublagem, histórias e música; só Apple silicon"
          },
          {
            App: "[Voicebox](/pt/power-local-llm/voicebox-review)",
            Formato: "App de desktop",
            "Preço e licença": "Grátis, MIT",
            "Diferença principal": "Mac, Windows e Linux"
          },
          {
            App: "[VoiceStudio](/pt/power-local-llm/voicestudio-review)",
            Formato: "App de desktop, CLI",
            "Preço e licença": "Grátis + Pro pago, AGPL-3.0",
            "Diferença principal": "Mac, Windows e Linux"
          },
          {
            App: "[MLX-Audio](/pt/power-local-llm/mlx-audio-review)",
            Formato: "Biblioteca e CLI",
            "Preço e licença": "Grátis, MIT",
            "Diferença principal": "Kit para desenvolvedores, sem app"
          },
          {
            App: "[Univocal](/pt/power-local-llm/univocal-review)",
            Formato: "App para Mac",
            "Preço e licença": "Pago, proprietário",
            "Diferença principal": "Apenas leitura em voz alta e ditado"
          }
        ],
        note: "Os detalhes das outras ferramentas vêm das nossas entradas do diretório e podem mudar; confira cada projeto."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "Do desenvolvedor",
        content: [
          "York, da ActNow, respondeu a esta análise com correções sobre o status das versões, as funções e os idiomas da interface; elas foram aplicadas. Em 28 de dezembro de 2026, York escreveu de novo e não enviou mais correções para esta página. A nota abaixo são as palavras do desenvolvedor, não uma avaliação independente do PromptQuorum.",
          "“Criei o AudioSmith porque queria que o trabalho de voz rodasse no meu próprio Mac, sem enviar gravações nem pagar por caractere. Ele é para podcasters, autores de audiolivros e criadores de vídeo, e para desenvolvedores que precisam de voz em localhost. O que ele faz melhor é levar um trabalho inteiro do começo ao fim: um livro vira um M4B com capítulos, ou um vídeo é dublado com a voz clonada de cada falante. É gratuito e de código aberto, e continuo trabalhando na velocidade e em vozes mais naturais.”",
          "“O AudioSmith reúne texto para fala, clonagem de voz, transcrição e dublagem em um único app para Mac, usando modelos abertos que rodam localmente. É gratuito e de código aberto sob a AGPL-3.0, então qualquer pessoa pode ver como funciona.”"
        ],
        note: "— York (ActNow), desenvolvedor do AudioSmith"
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O AudioSmith funciona offline?",
            a: "O README diz que, depois que os modelos são baixados, o app funciona offline e o motor nunca se conecta à rede. Downloads de modelos, links que você cola, a verificação diária de atualizações e provedores em nuvem opcionais de redação ou tradução usam a rede."
          },
          {
            q: "Preciso de permissão para clonar uma voz?",
            a: "Sim: clonar a voz de uma pessoa exige o consentimento dela. Isto não é aconselhamento jurídico, e as regras variam conforme o país. Segundo o README, a clonagem rápida usa uma declaração de consentimento gravada para marcar uma voz como sua, e o áudio gerado leva uma marca-d’água ativada por padrão."
          },
          {
            q: "De que Mac o AudioSmith precisa?",
            a: "macOS 15 ou posterior em Apple silicon (M1 ou posterior). Segundo o README, 8 GB de RAM executam o pacote Fast, 16 GB são recomendados e 24 GB executam o pacote Quality. Macs Intel, Windows e Linux não estão listados."
          },
          {
            q: "Posso usar as vozes geradas comercialmente?",
            a: "Depende do modelo. O app é AGPL-3.0, mas os pesos dos modelos mantêm suas próprias licenças: o OmniVoice é CC BY-NC 4.0, que é não comercial, e alguns autores de modelos pedem que ninguém seja imitado. Leia a licença de cada modelo antes de qualquer uso comercial; isto não é aconselhamento jurídico. O NeuTTS Mini 1 permite uso comercial só se você ou sua organização faturarem menos de 1 milhão de dólares por ano."
          },
          {
            q: "Quais idiomas o AudioSmith suporta?",
            a: "Depende do modelo. Segundo o README, o Qwen3-ASR transcreve 30 idiomas, o OmniVoice cobre mais de 600 idiomas e os modelos de diálogo são avaliados apenas para chinês e inglês. A interface do app vem em inglês, chinês simplificado, japonês e espanhol, não em português."
          },
          {
            q: "O AudioSmith ainda recebe manutenção?",
            a: "O desenvolvedor lançou a versão estável 0.5.5 em 31 de dezembro de 2026. Ela adiciona o modelo de voz NeuTTS Mini 1."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O AudioSmith vale um teste se você tem um Mac com Apple silicon e quer um único app local para texto para voz, clonagem de voz, dublagem e transcrição, e aceita que ele é jovem: a primeira versão estável é de 16 de dezembro de 2026. O desenvolvedor diz que tudo roda no seu Mac; confira as licenças dos modelos, porque uma delas é não comercial.",
          "Clone apenas vozes para as quais você tem consentimento. Se precisa de Windows ou Linux, compare o [Voicebox](/pt/power-local-llm/voicebox-review) ou o [VoiceStudio](/pt/power-local-llm/voicestudio-review); para um kit de desenvolvedor no Mac, veja o [MLX-Audio](/pt/power-local-llm/mlx-audio-review)."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[AudioSmith em actnow.dev](https://actnow.dev/audiosmith) — página do produto, versão, preço, licença.",
          "[Registro de alterações do AudioSmith](https://actnow.dev/audiosmith/changelog) — versão 0.5.5 e sua data.",
          "[AudioSmith no GitHub](https://github.com/hehehai/AudioSmith) — README, tabela de modelos, seção de privacidade, licença.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — arquivos de instalação e histórico de versões.",
          "[Página de download da ActNow](https://actnow.dev/download/audiosmith) — download e exigência de conta.",
          "[Política de privacidade da ActNow](https://actnow.dev/legal/privacy) — tratamento de dados, verificações de atualização, última atualização em 1º de janeiro de 2027.",
          "[Termos de serviço da ActNow](https://actnow.dev/legal/terms) — nome da empresa, apps de código aberto.",
          "[Política de reembolso da ActNow](https://actnow.dev/legal/refunds) — nome da empresa nos pagamentos.",
          "[Versão v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5) e o [texto da licença NeuTTS](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — versão mais recente e condição de licença."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Voicebox](/pt/power-local-llm/voicebox-review) — um estúdio de voz local para clonagem, ditado e agentes.",
          "[Análise do VoiceStudio](/pt/power-local-llm/voicestudio-review) — um estúdio local para clonagem, dublagem e transcrição.",
          "[Análise do MLX-Audio](/pt/power-local-llm/mlx-audio-review) — modelos de voz para Apple silicon via MLX.",
          "[Análise do Univocal](/pt/power-local-llm/univocal-review) — um app para Mac de leitura em voz alta e ditado.",
          "[O diretório completo de software de LLM local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "مراجعة AudioSmith: استوديو صوتي مجاني لنظام Mac لتحويل النص إلى كلام واستنساخ الصوت والدبلجة",
    seoTitle: "مراجعة AudioSmith: استوديو صوتي محلي لنظام Mac",
    intro: "AudioSmith استوديو صوتي مجاني ومفتوح المصدر لأجهزة Mac بمعالج Apple silicon، من المطوّر ActNow. بحسب المطوّر، تعمل نماذجه لتحويل النص إلى كلام واستنساخ الصوت والدبلجة والتفريغ النصي والموسيقى على جهاز Mac الخاص بك. تعرض هذه المراجعة ما يفعله وما يحتاجه وتراخيص نماذجه وما تقوله بيانات الخصوصية فيه وما يجب معرفته عن استنساخ الصوت.",
    metaDescription: "AudioSmith استوديو صوتي مجاني ومفتوح المصدر لـ Mac: تحويل النص إلى كلام واستنساخ الصوت ودبلجة الفيديو والموسيقى، محليًا بحسب مطوّره.",
    twitterDescription: "مراجعة AudioSmith: استوديو صوتي مجاني ومفتوح المصدر لنظام Mac يشغّل، بحسب مطوّره، نماذج الكلام والاستنساخ والدبلجة والموسيقى على جهازك.",
    audience: "صانعو البودكاست ومؤلفو الكتب الصوتية ومنتجو الفيديو والمطورون الذين يملكون جهاز Mac بمعالج Apple silicon ويريدون تحويل النص إلى كلام واستنساخ الصوت والدبلجة بما يعمل، بحسب المطوّر، على حاسوبهم الخاص.",
    readTime: "12 دقيقة للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "مراجعة audiosmith",
      "audiosmith mac",
      "تحويل النص إلى كلام محليا mac",
      "استنساخ الصوت mac دون إنترنت",
      "دبلجة بالذكاء الاصطناعي mac محلية",
      "استوديو صوتي مفتوح المصدر"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith استوديو صوتي مجاني ومفتوح المصدر لنظام Mac، يولّد الكلام ويستنسخ الأصوات ويصمّمها ويدبلج الفيديو ويفرّغ الصوت نصًا ويولّد الموسيقى، بحسب مطوّره ActNow، بنماذج تعمل على جهاز Mac الخاص بك بمعالج Apple silicon.** تغطي هذه المراجعة الإصدار 0.5.5 الذي حدّثه المطوّر آخر مرة في 31 ديسمبر 2026. استنساخ صوت شخص ما يتطلب موافقته.",
    quickAnswerTop: {
      ar: {
        question: "هل AudioSmith تطبيق ذكاء اصطناعي محلي؟",
        answer: "بحسب المطوّر، نعم: يقول ملف README إن الكلام يُولَّد ويُعرَّف على جهاز Mac الخاص بك، وإن التطبيق يعمل دون إنترنت بعد تنزيل النماذج، مع أن تنزيل النماذج وفحص التحديثات ومزوّدي الخدمات السحابية الاختياريين تستخدم الشبكة.",
        bullets: [
          "يحتاج إلى macOS 15 أو أحدث على جهاز Mac بمعالج Apple silicon (M1 أو أحدث)؛ ويذكر المطوّر ذاكرة 8 GB لأخف حزمة نماذج و24 GB لحزمة Quality.",
          "التطبيق مجاني ومفتوح المصدر بترخيص AGPL-3.0؛ وبعض أوزان النماذج لها تراخيص خاصة بها، أحدها غير تجاري.",
          "الإصدار 0.5.5 (المستقر) بتاريخ 31 ديسمبر 2026."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على AudioSmith",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما هو AudioSmith",
        anchor: "what-is-audiosmith"
      },
      {
        label: "الإعداد",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "النماذج المحلية وبياناتك",
        anchor: "privacy"
      },
      {
        label: "استنساخ الصوت والموافقة",
        anchor: "voice-cloning-consent"
      },
      {
        label: "النماذج وتراخيصها",
        anchor: "models-licences"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الحدود والنقاط المفتوحة",
        anchor: "limits"
      },
      {
        label: "السعر والترخيص",
        anchor: "pricing"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "من المطوّر",
        anchor: "from-the-maker"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith تطبيق Mac مجاني ومفتوح المصدر يولّد الكلام ويستنسخ الأصوات ويصمّمها ويدبلج الفيديو ويفرّغ الصوت نصًا ويولّد الموسيقى بنماذج يقول المطوّر إنها تعمل على جهاز Mac الخاص بك بمعالج Apple silicon."
          },
          {
            type: "plain-terms",
            text: "تنزّل التطبيق وحزمة نماذج مرة واحدة؛ ثم، بحسب المطوّر، يمكنك كتابة نص أو إسقاط فيديو أو تسجيل صوت والحصول على الصوت دون حساب ودون خدمة سحابية."
          }
        ],
        items: [
          "المسار المحلي: يقول المطوّر إن النماذج تعمل على جهاز Mac الخاص بك (نماذج الكلام عبر MLX على Apple silicon، وNeuTTS Mini 1 على المعالج المركزي وNeural Engine) وتعمل دون إنترنت بعد تنزيلها.",
          "الخصوصية: تقول سياسة الخصوصية لدى المطوّر إن AudioSmith لا يجمع إحصاءات استخدام، ولا يرسل تقارير الأعطال من تلقاء نفسه، ولا يرسل أي معرّف للحاسوب. وبحسب README فإن مزوّدي الترجمة أو الكتابة السحابيين الاختياريين وميزة المكالمات الهاتفية اختيارية ولا تُفعَّل إلا بإعدادك.",
          "استنساخ الصوت يتطلب موافقة صاحب الصوت (هذه ليست استشارة قانونية).",
          "النماذج: معظم الأوزان المذكورة بترخيص Apache-2.0 أو MIT، لكن OmniVoice بترخيص CC BY-NC 4.0 (غير تجاري) وتضيف نماذج أخرى شروط استخدام.",
          "الشيفرة والسعر: AGPL-3.0 ومجاني بحسب موقع المطوّر؛ لأجهزة Mac بمعالج Apple silicon وmacOS 15 أو أحدث فقط.",
          "الصيانة: الإصدار 0.5.5 بتاريخ 31 ديسمبر 2026 مستقر؛ وأول إصدار مستقر، 0.5.0، بتاريخ 16 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة AudioSmith عمليًا. تستند هذه المراجعة إلى موقع المطوّر وملف README وسجل التغييرات وملفات الترخيص."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على AudioSmith",
        content: [
          "**تنزّل AudioSmith كتطبيق Mac من موقع المطوّر أو من GitHub، وتُنزَّل نماذج الذكاء الاصطناعي بشكل منفصل داخل التطبيق.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[صفحة تنزيل ActNow](https://actnow.dev/download/audiosmith)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            "العنصر": "سجل التغييرات",
            "الرابط": "[سجل تغييرات AudioSmith](https://actnow.dev/audiosmith/changelog)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "تطلب صفحة تنزيل ActNow حساب ActNow مجانيًا. يقول README إن ملف التثبيت (DMG) متاح أيضًا بلا حساب من [GitHub Releases](https://github.com/hehehai/AudioSmith/releases)؛ وأحدثها هناك 0.5.5، غير موسوم كإصدار تمهيدي، ومرفق به ملف DMG لمعالجات Apple silicon. ويقول README إن الإصدارات موقّعة بمعرّف مطوّر (Developer ID) ومصدّق عليها من Apple. المتطلبات التي يذكرها المطوّر: macOS 15 أو أحدث على Apple silicon (M1 أو أحدث)، وذاكرة 8 GB لحزمة Fast و16 GB موصى بها و24 GB لحزمة Quality، ومساحة قرص من 1.3 إلى 17 GB للنماذج."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "AudioSmith"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            AudioSmith: "0.5.5، 31 ديسمبر 2026 (موقع المطوّر)"
          },
          {
            "السمة": "آخر تحديث من المصدر",
            AudioSmith: "31 ديسمبر 2026"
          },
          {
            "السمة": "النوع",
            AudioSmith: "تطبيق Mac أصلي"
          },
          {
            "السمة": "التشغيل",
            AudioSmith: "محليًا على Apple silicon"
          },
          {
            "السمة": "استنساخ الصوت",
            AudioSmith: "نعم، بحسب README"
          },
          {
            "السمة": "واجهة API محلية وMCP",
            AudioSmith: "نعم، على الجهاز، بحسب README"
          },
          {
            "السمة": "المنصة",
            AudioSmith: "macOS 15+ وApple silicon"
          },
          {
            "السمة": "الترخيص",
            AudioSmith: "AGPL-3.0"
          },
          {
            "السمة": "السعر",
            AudioSmith: "مجاني"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "ما هو AudioSmith",
        content: [
          "**AudioSmith استوديو صوتي لسطح المكتب يجمع عدة مهام صوتية في تطبيق واحد، مع واجهة API محلية للنصوص البرمجية ووكلاء الذكاء الاصطناعي.** المطوّر هو ActNow، وتذكر شروطه الشركة ActionNow, LLC بوصفها الشركة التي تقف وراءه. بحسب README وموقع المطوّر، يوفّر:"
        ],
        items: [
          "تحويل النص إلى كلام مع وسوم للتوقفات والسرعة والنطق، وتصدير بصيغة WAV أو M4A (تتطلب MP3 وFLAC وOpus برنامج ffmpeg).",
          "استنساخ الصوت من تسجيل قصير، وتصميم صوت من وصف نصي بالإنجليزية أو الصينية.",
          "قصص بعدة شخصيات وكتب صوتية من ملفات EPUB أو TXT أو Markdown أو DOCX بتصدير M4B.",
          "دبلجة فيديو إلى لغة أخرى بأصوات مستنسخة مع محرر خط زمني وتصدير MP4.",
          "تفريغ نصي مع تمييز المتحدثين، وإملاء في أي تطبيق بالاختصار ⌘⇧Space، ومعزِل للأصوات يفصل الأصوات عن الموسيقى. ويشمل ذلك طوابع زمنية على مستوى الكلمة وتصدير الترجمة (SRT وVTT وASS).",
          "توليد موسيقى من أغانٍ بأصوات ومقطوعات آلية عبر ACE-Step 1.5، مع نموذج اختياري هو ACE Music V1 Flash.",
          "خادم MCP محلي بأكثر من 60 أداة بحسب README وواجهة API متوافقة مع OpenAI على العنوان 127.0.0.1 والمنفذ 3901 للنصوص البرمجية ووكلاء الذكاء الاصطناعي."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد AudioSmith",
        content: [
          "**الإعداد تثبيت بالسحب والإفلات يليه تنزيل النماذج داخل التطبيق.** تلخّص هذه الخطوات ملف README."
        ],
        numberedItems: [
          "تأكد من أن جهاز Mac يعمل بمعالج Apple silicon (M1 أو أحدث) وmacOS 15 أو أحدث.",
          "نزّل ملف DMG من [صفحة تنزيل ActNow](https://actnow.dev/download/audiosmith) أو من [GitHub Releases](https://github.com/hehehai/AudioSmith/releases).",
          "اسحب AudioSmith إلى مجلد التطبيقات وافتحه؛ يقول README إن الإصدارات موقّعة ومصدّق عليها، لذا يطلب macOS التأكيد مرة واحدة فقط.",
          "اتبع معالج الإعداد الذي يفحص جهازك ويقترح حزمة نماذج؛ ويمكنك تخطيه وتنزيل النماذج لاحقًا من الإعدادات ← النماذج والشبكة.",
          "اسمح بالوصول إلى الميكروفون للتسجيل والإملاء، وبالوصول عبر إمكانية الوصول لكتابة النص المُملى في تطبيقات أخرى؛ يقول README إن الأذونات لا تُطلب إلا عندما تحتاجها ميزة ما."
        ],
        note: "يسرد README أربع حزم: Fast (1.3 GB بالإنجليزية و2.8 GB بالصينية؛ أي جهاز Mac) وBalanced (ذاكرة 16 GB) وQuality (24 GB) وMax (48 GB). قيست أرقام السرعة فيه على MacBook Air M4 بذاكرة 24 GB؛ وهي قياسات المطوّر نفسه."
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يحتاج AudioSmith إلى جهاز Mac بمعالج Apple silicon ونظام macOS 15 أو أحدث، وتحدد الذاكرة حزمة النماذج المناسبة.**"
        ],
        items: [
          "**الذاكرة:** 8 GB لحزمة Fast، ويوصى بـ 16 GB، و24 GB لحزمة Quality.",
          "**القرص:** من 1.3 إلى 17 GB للنماذج حسب الحزمة، وتضيف نماذج الحوار 2.4 GB و10.9 GB.",
          "**نماذج الحوار:** يحتاج *Dialogue · Light* إلى 16 GB و*Dialogue · One take* إلى 24 GB.",
          "**غير مدعوم:** لا تُذكر أجهزة Mac بمعالج Intel ولا Windows ولا Linux."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "النماذج المحلية وبياناتك",
        content: [
          "**يقول المطوّر إن الكلام يُولَّد ويُعرَّف على جهاز Mac الخاص بك وإن المحرك لا يتصل بالشبكة أبدًا.** ويضيف [README](https://github.com/hehehai/AudioSmith) أن التطبيق لا يحتاج إلى حساب ويعمل دون إنترنت بعد تنزيل النماذج، وتقول [سياسة خصوصية ActNow](https://actnow.dev/legal/privacy) (آخر تحديث في 1 يناير 2027) إن AudioSmith يُبقي أصواتك وتسجيلاتك ونتائجك على حاسوبك ما لم تستخدم ميزة ترسلها إلى خدمة تختارها، ولا يجمع إحصاءات استخدام، ولا يرسل تقارير الأعطال من تلقاء نفسه.",
          "**بحسب README، يستخدم التطبيق الشبكة مع ذلك في أمور قليلة.** وهي تنزيل النماذج من Hugging Face أو من مرآة له، وتنزيل ffmpeg وyt-dlp عندما تنزّلهما، ومقاطع الفيديو من الروابط التي تلصقها، وفحص يومي للتحديثات لدى actnow.dev، والملاحظات التي تختار إرسالها، ومزوّد كتابة أو ترجمة سحابي فقط إذا أعددته. ويقيّد إعداد واحد المساعدة في الكتابة والترجمة بالنماذج المحلية. أما ميزة Calls، وهي وكيل هاتفي بالذكاء الاصطناعي، فتحتاج إلى حساب Twilio خاص بك ونفق عام.",
          "يقول README إن واجهة API المحلية تستمع على 127.0.0.1 ما لم تشاركها على شبكتك برمز PIN. وتقول سياسة الخصوصية إن فحوص التحديث تُحسب دون ربطها بك، باستخدام تجزئة بمفتاح لعنوان IP. والتنزيل من موقع ActNow يتضمن حسابًا ومعالجة بيانات خاصة بالموقع، موصوفة في السياسة نفسها."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "استنساخ الصوت والموافقة",
        content: [
          "**استنساخ صوت شخص ما يتطلب موافقته.** هذه ملاحظة بسيطة وليست استشارة قانونية؛ والقواعد تختلف من بلد إلى آخر، فتحقق مما ينطبق عليك قبل أن تستنسخ صوتًا أو تنشره.",
          "بحسب README، يطلب الاستنساخ السريع تسجيلًا، وبيان موافقة مسجَّل يعلّم الصوت بأنه صوتك؛ ويُقيَّم كل مقطع مرجعي ويُنظَّف، ويحمل الصوت المولَّد علامة مائية AudioSeal مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات ← الخصوصية. ويقول README أيضًا إن العلامة المائية لا تصمد أمام تمديد زمني يتجاوز نحو 5٪، وإن ميزة Calls تعلن دائمًا أنها ذكاء اصطناعي ولا تستخدم إلا أصواتًا مصمَّمة أو مستنسخة بموافقة. ويضيف بعض مؤلفي النماذج شروطًا خاصة بهم، مثل منع انتحال الهوية أو صنع المحتوى المزيَّف (انظر جدول النماذج)."
        ]
      },
      models: {
        id: "models-licences",
        title: "النماذج وتراخيصها",
        content: [
          "**تحتفظ أوزان النماذج بتراخيصها الخاصة، المنفصلة عن ترخيص AGPL-3.0 للتطبيق.** يسرد README النماذج التالية، باستثناء NeuTTS Mini 1 المأخوذ من سجل تغييرات الإصدار 0.5.5؛ راجع صفحة كل نموذج قبل أي استخدام تجاري."
        ],
        columns: [
          "النموذج",
          "الاستخدام",
          "الترخيص"
        ],
        rows: [
          {
            "النموذج": "Qwen3-TTS 0.6B و1.7B",
            "الاستخدام": "الكلام والاستنساخ وتصميم الصوت",
            "الترخيص": "Apache-2.0"
          },
          {
            "النموذج": "Kokoro 82M",
            "الاستخدام": "أصوات إنجليزية سريعة",
            "الترخيص": "Apache-2.0"
          },
          {
            "النموذج": "Chatterbox Turbo",
            "الاستخدام": "استنساخ بالإنجليزية",
            "الترخيص": "MIT"
          },
          {
            "النموذج": "OmniVoice",
            "الاستخدام": "أكثر من 600 لغة، استنساخ",
            "الترخيص": "CC BY-NC 4.0 (غير تجاري)"
          },
          {
            "النموذج": "Irodori-TTS v4.1 Small",
            "الاستخدام": "كلام ياباني طبيعي",
            "الترخيص": "MIT (المؤلف: لا انتحال ولا تزييف)"
          },
          {
            "النموذج": "VibeVoice 1.5B",
            "الاستخدام": "حوارات طويلة",
            "الترخيص": "MIT (Microsoft: للبحث، لا انتحال)"
          },
          {
            "النموذج": "Qwen3-ASR 0.6B",
            "الاستخدام": "تفريغ نصي وإملاء",
            "الترخيص": "Apache-2.0"
          },
          {
            "النموذج": "Whisper large-v3 turbo",
            "الاستخدام": "لغات أخرى وترجمة الكلام للإنجليزية",
            "الترخيص": "MIT"
          },
          {
            "النموذج": "Sortformer",
            "الاستخدام": "تبدّل المتحدثين (بديل)",
            "الترخيص": "NVIDIA Open Model License"
          },
          {
            "النموذج": "ACE Music V1 Flash",
            "الاستخدام": "نموذج موسيقى اختياري",
            "الترخيص": "Community License مع سياسة استخدام مقبول"
          },
          {
            "النموذج": "VOICEVOX / AivisSpeech",
            "الاستخدام": "أصوات شخصيات يابانية",
            "الترخيص": "شروط كل شخصية"
          },
          {
            "النموذج": "NeuTTS Mini 1",
            "الاستخدام": "كلام واستنساخ خفيف بتسع لغات",
            "الترخيص": "NeuTTS Open License 1.1 (حد للإيرادات)"
          }
        ],
        note: "المصادر: جدول النماذج في [README](https://github.com/hehehai/AudioSmith)، ولنموذج NeuTTS Mini 1 [سجل التغييرات](https://actnow.dev/audiosmith/changelog). يقول README إن التطبيق يطلب منك قبول ترخيص OmniVoice قبل تنزيله، ويطلب منك مراجعة ترخيص ACE Music وسياسة الاستخدام المقبول أولًا. أُضيف NeuTTS Mini 1 في الإصدار 0.5.5، ويسمح [ترخيصه](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) بالاستخدام التجاري فقط لمن تقل إيراداته السنوية عن مليون دولار أمريكي."
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**كتاب مسموع.** استورد EPUB أو DOCX واختر الراوي وصدّر ملف M4B بالفصول.",
          "**دبلجة.** فرّغ الفيديو وترجمه وعيّن الأصوات وصدّر MP4 بمسار صوتي لكل لغة.",
          "**إملاء.** اضغط ⌘⇧Space وتحدث داخل أي تطبيق.",
          "**سكربتات ووكلاء.** وجّه حزمة OpenAI SDK إلى `http://127.0.0.1:3901/v1` للكلام والتفريغ."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع MP3 دون ffmpeg.** تصدير MP3 وOpus وFLAC واستيراد WebM/MKV وحرق الترجمة تحتاج ffmpeg.",
          "**لصق روابط تتطلب تسجيل الدخول.** روابط X أو Douyin تحتاج ملف cookies.txt من المتصفح.",
          "**استخدام أي نموذج تجاريًا.** OmniVoice غير تجاري، ولـ NeuTTS Mini 1 حد للإيرادات.",
          "**توقف التنزيل في البر الصيني.** اختر «Mirrors only» من الإعدادات ثم Models & network."
        ]
      },
      control: {
        id: "limits",
        title: "الحدود والنقاط المفتوحة",
        content: [
          "**خط الإصدارات المستقرة حديث جدًا.** أول إصدار مستقر، 0.5.0، بتاريخ 16 ديسمبر 2026، وتبعه 0.5.5 في 31 ديسمبر 2026؛ وكل ما قبله كان تجريبيًا. احتفظ بنسخك الاحتياطية.",
          "هذه النقاط ننصح بالتحقق منها قبل الاعتماد عليه:"
        ],
        items: [
          "Apple silicon وmacOS 15 أو أحدث فقط؛ ولا يُذكر إصدار لـ Windows أو Linux أو أجهزة Mac بمعالج Intel.",
          "تتوفر الواجهة بالإنجليزية والصينية المبسّطة واليابانية والإسبانية بحسب README، ولا تُذكر لغات واجهة أخرى.",
          "نماذج الحوار مقيَّمة للصينية والإنجليزية فقط، وتغطي الأصوات لغات مختلفة، فاختبر لغتك أولًا.",
          "وفق README، يشترط ترخيص AGPL-3.0 عرض الشيفرة المصدرية لنسخة معدَّلة على المستخدمين الذين يصلون إليها عبر شبكة، كما عبر واجهة API المحلية؛ وبعض أوزان النماذج غير تجارية.",
          "تذكر سياسة الخصوصية والشروط وسياسة الاسترداد الشركة ActionNow, LLC لكنها لا تعطي عنوان الشركة ولا بلدها."
        ]
      },
      pricing: {
        id: "pricing",
        title: "السعر والترخيص",
        content: [
          "**AudioSmith مجاني بحسب موقع المطوّر الذي يذكر «Free and open source (AGPL-3.0)».** ولا ينطبق أي سعر بأي عملة. وتقول سياسة الخصوصية إن AudioSmith لا يحتاج إلى رمز ترخيص.",
          "الشيفرة بترخيص AGPL-3.0؛ وكانت الإصدارات حتى 0.4.0-beta.1 بترخيص Apache-2.0. وإذا شغّلت نسخة معدَّلة من AudioSmith ليستخدمها آخرون عبر شبكة، يقول README إن AGPL تلزمك بعرض الشيفرة المصدرية لنسختك عليهم. وتحتفظ أوزان النماذج بتراخيصها الخاصة، المذكورة في الجدول أعلاه."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith مقابل البدائل",
        content: [
          "تغطي هذه الإدخالات الأربعة في الدليل أيضًا العمل الصوتي المحلي، بأشكال مختلفة."
        ],
        columns: [
          "التطبيق",
          "الشكل",
          "السعر والترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "AudioSmith",
            "الشكل": "تطبيق Mac",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الرئيسي": "دبلجة وقصص وموسيقى؛ Apple silicon فقط"
          },
          {
            "التطبيق": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "الشكل": "تطبيق سطح مكتب",
            "السعر والترخيص": "مجاني، MIT",
            "الفرق الرئيسي": "Mac وWindows وLinux"
          },
          {
            "التطبيق": "[VoiceStudio](/ar/power-local-llm/voicestudio-review)",
            "الشكل": "تطبيق سطح مكتب وCLI",
            "السعر والترخيص": "مجاني + نسخة Pro مدفوعة، AGPL-3.0",
            "الفرق الرئيسي": "Mac وWindows وLinux"
          },
          {
            "التطبيق": "[MLX-Audio](/ar/power-local-llm/mlx-audio-review)",
            "الشكل": "مكتبة وCLI",
            "السعر والترخيص": "مجاني، MIT",
            "الفرق الرئيسي": "أدوات للمطورين، بلا تطبيق"
          },
          {
            "التطبيق": "[Univocal](/ar/power-local-llm/univocal-review)",
            "الشكل": "تطبيق Mac",
            "السعر والترخيص": "مدفوع، مغلق المصدر",
            "الفرق الرئيسي": "القراءة بصوت عالٍ والإملاء فقط"
          }
        ],
        note: "تفاصيل الأدوات الأخرى مأخوذة من إدخالات دليلنا وقد تتغير؛ تحقق من كل مشروع."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "من المطوّر",
        content: [
          "ردّ York من ActNow على هذه المراجعة بتصحيحات حول حالة الإصدارات والميزات ولغات الواجهة، وقد طُبّقت. وفي 28 ديسمبر 2026 كتب York مرة أخرى ولم يرسل تصحيحات إضافية لهذه الصفحة. الملاحظة التالية هي كلمات المطوّر نفسه، لا تقييم مستقل من PromptQuorum.",
          "“بنيتُ AudioSmith لأنني أردت أن يعمل الإنتاج الصوتي على جهاز Mac الخاص بي، دون رفع التسجيلات أو الدفع مقابل كل حرف. وهو موجّه لصانعي البودكاست ومؤلفي الكتب الصوتية ومنتجي الفيديو، وللمطورين الذين يحتاجون إلى خدمات الكلام على localhost. وأفضل ما يفعله هو إنجاز المهمة كاملة من البداية إلى النهاية: يتحول الكتاب إلى ملف M4B بفصول، أو يُدبلَج الفيديو بالصوت المستنسخ لكل متحدث. وهو مجاني ومفتوح المصدر، وأواصل العمل على السرعة وعلى أصوات أكثر طبيعية.”",
          "“يجمع AudioSmith تحويل النص إلى كلام واستنساخ الصوت والتفريغ النصي والدبلجة في تطبيق واحد لجهاز Mac، باستخدام نماذج مفتوحة تعمل محليًا. وهو مجاني ومفتوح المصدر بموجب رخصة AGPL-3.0، ليتمكن أي شخص من الاطلاع على طريقة عمله.”"
        ],
        note: "— York (ActNow)، مطوّر AudioSmith"
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل AudioSmith دون إنترنت؟",
            a: "يقول README إن التطبيق يعمل دون إنترنت بعد تنزيل النماذج وإن المحرك لا يتصل بالشبكة أبدًا. أما تنزيل النماذج والروابط التي تلصقها وفحص التحديثات اليومي ومزوّدو الكتابة أو الترجمة السحابيون الاختياريون فتستخدم الشبكة."
          },
          {
            q: "هل أحتاج إلى إذن لاستنساخ صوت؟",
            a: "نعم: استنساخ صوت شخص ما يتطلب موافقته. وهذه ليست استشارة قانونية، والقواعد تختلف من بلد إلى آخر. بحسب README، يستخدم الاستنساخ السريع بيان موافقة مسجَّلًا لتعليم الصوت بأنه صوتك، ويحمل الصوت المولَّد علامة مائية مفعّلة افتراضيًا."
          },
          {
            q: "أي جهاز Mac يحتاجه AudioSmith؟",
            a: "macOS 15 أو أحدث على Apple silicon (M1 أو أحدث). بحسب README، تشغّل ذاكرة 8 GB حزمة Fast، ويوصى بـ 16 GB، وتشغّل 24 GB حزمة Quality. ولا تُذكر أجهزة Mac بمعالج Intel ولا Windows ولا Linux."
          },
          {
            q: "هل يمكنني استخدام الأصوات المولَّدة تجاريًا؟",
            a: "يعتمد ذلك على النموذج. التطبيق بترخيص AGPL-3.0، لكن أوزان النماذج تحتفظ بتراخيصها: OmniVoice بترخيص CC BY-NC 4.0 وهو غير تجاري، ويطلب بعض مؤلفي النماذج عدم انتحال شخصية أحد. اقرأ ترخيص كل نموذج قبل الاستخدام التجاري؛ وهذه ليست استشارة قانونية. ويسمح NeuTTS Mini 1 بالاستخدام التجاري فقط إذا كانت إيراداتك أو إيرادات مؤسستك أقل من مليون دولار أمريكي سنويًا."
          },
          {
            q: "ما اللغات التي يدعمها AudioSmith؟",
            a: "يعتمد ذلك على النموذج. بحسب README، يفرّغ Qwen3-ASR نصوصًا بـ 30 لغة، ويغطي OmniVoice أكثر من 600 لغة، وتُقيَّم نماذج الحوار للصينية والإنجليزية فقط. وواجهة التطبيق بالإنجليزية والصينية المبسّطة واليابانية والإسبانية، وليست بالعربية."
          },
          {
            q: "هل ما زال AudioSmith يُصان؟",
            a: "أصدر المطوّر الإصدار المستقر 0.5.5 في 31 ديسمبر 2026، وأضاف فيه نموذج الصوت NeuTTS Mini 1."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يستحق AudioSmith التجربة إذا كان لديك جهاز Mac بمعالج Apple silicon وتريد تطبيقًا محليًا واحدًا لتحويل النص إلى كلام واستنساخ الصوت والدبلجة والتفريغ النصي، وتقبل أنه مشروع حديث: أول إصدار مستقر بتاريخ 16 ديسمبر 2026. ويقول المطوّر إن كل شيء يعمل على جهازك؛ وراجع تراخيص النماذج لأن أحدها غير تجاري.",
          "استنسخ فقط الأصوات التي لديك موافقة عليها. وإذا كنت تحتاج إلى Windows أو Linux فقارن بين [Voicebox](/ar/power-local-llm/voicebox-review) و[VoiceStudio](/ar/power-local-llm/voicestudio-review)؛ وللحصول على أدوات للمطورين على Mac راجع [MLX-Audio](/ar/power-local-llm/mlx-audio-review)."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[AudioSmith على actnow.dev](https://actnow.dev/audiosmith) — صفحة المنتج والإصدار والسعر والترخيص.",
          "[سجل تغييرات AudioSmith](https://actnow.dev/audiosmith/changelog) — الإصدار 0.5.5 وتاريخه.",
          "[AudioSmith على GitHub](https://github.com/hehehai/AudioSmith) — README وجدول النماذج وقسم الخصوصية والترخيص.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — ملفات التثبيت وسجل الإصدارات.",
          "[صفحة تنزيل ActNow](https://actnow.dev/download/audiosmith) — التنزيل وشرط الحساب.",
          "[سياسة خصوصية ActNow](https://actnow.dev/legal/privacy) — معالجة البيانات وفحوص التحديث، آخر تحديث في 1 يناير 2027.",
          "[شروط خدمة ActNow](https://actnow.dev/legal/terms) — اسم الشركة والتطبيقات مفتوحة المصدر.",
          "[سياسة الاسترداد لدى ActNow](https://actnow.dev/legal/refunds) — اسم الشركة في المدفوعات.",
          "[الإصدار v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5) و[نص ترخيص NeuTTS](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — أحدث إصدار وشرط الترخيص."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Voicebox](/ar/power-local-llm/voicebox-review) — استوديو صوتي محلي للاستنساخ والإملاء والوكلاء.",
          "[مراجعة VoiceStudio](/ar/power-local-llm/voicestudio-review) — استوديو محلي للاستنساخ والدبلجة والتفريغ النصي.",
          "[مراجعة MLX-Audio](/ar/power-local-llm/mlx-audio-review) — نماذج صوتية لـ Apple silicon عبر MLX.",
          "[مراجعة Univocal](/ar/power-local-llm/univocal-review) — تطبيق Mac للقراءة بصوت عالٍ والإملاء.",
          "[الدليل الكامل لبرامج النماذج اللغوية المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    title: "AudioSmith 리뷰: 음성 합성, 음성 복제, 더빙을 지원하는 무료 Mac 음성 스튜디오",
    seoTitle: "AudioSmith 리뷰: Mac용 로컬 음성 스튜디오",
    intro: "AudioSmith는 개발사 ActNow가 만든, Apple silicon Mac용 무료 오픈소스 음성 스튜디오입니다. 개발자에 따르면 음성 합성, 음성 복제, 더빙, 받아쓰기, 음악 생성 모델이 사용자의 Mac에서 실행됩니다. 이 리뷰는 기능, 요구 사양, 모델 라이선스, 개인정보 관련 설명, 음성 복제 시 알아둘 점을 정리합니다.",
    metaDescription: "AudioSmith는 무료 오픈소스 Mac 음성 스튜디오입니다. 음성 합성, 음성 복제, 영상 더빙, 음악 생성을 지원하며 개발자에 따르면 Mac에서 실행됩니다.",
    twitterDescription: "AudioSmith 리뷰: 개발자에 따르면 음성·복제·더빙·음악 모델을 Mac에서 실행하는 무료 오픈소스 음성 스튜디오.",
    audience: "Apple silicon Mac을 쓰면서, 개발자에 따르면 자신의 컴퓨터에서 실행되는 음성 합성, 음성 복제, 더빙을 원하는 팟캐스터, 오디오북 저자, 영상 제작자, 개발자.",
    readTime: "12분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "AudioSmith review",
    targetKeywords: [
      "audiosmith 리뷰",
      "audiosmith mac",
      "mac 로컬 음성 합성",
      "mac 오프라인 음성 복제",
      "ai 더빙 mac 로컬",
      "오픈소스 음성 스튜디오"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**AudioSmith는 개발사 ActNow에 따르면, 사용자의 Apple silicon Mac에서 실행되는 모델로 음성을 만들고, 목소리를 복제·설계하고, 영상을 더빙하고, 음성을 받아쓰고, 음악을 생성하는 무료 오픈소스 Mac 음성 스튜디오입니다.** 이 리뷰는 개발자가 2026년 12월 31일에 마지막으로 업데이트한 버전 0.5.5를 다룹니다. 다른 사람의 목소리를 복제하려면 그 사람의 동의가 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "AudioSmith는 로컬 AI 앱입니까?",
        answer: "개발자에 따르면 그렇습니다. README는 음성이 Mac에서 생성·인식되고, 모델을 내려받은 뒤에는 오프라인으로 작동한다고 설명하지만, 모델 내려받기와 업데이트 확인, 선택 사항인 클라우드 제공업체는 네트워크를 사용합니다.",
        bullets: [
          "Apple silicon(M1 이상) Mac과 macOS 15 이상이 필요합니다. 개발자는 가장 가벼운 모델 팩에 RAM 8 GB, Quality 팩에 24 GB를 제시합니다.",
          "무료 오픈소스(AGPL-3.0)입니다. 일부 모델 가중치에는 자체 라이선스가 있고, 그중 하나는 비상업용입니다.",
          "버전 0.5.5(안정 버전)는 2026년 12월 31일자입니다."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "AudioSmith 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "AudioSmith란",
        anchor: "what-is-audiosmith"
      },
      {
        label: "설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델과 내 데이터",
        anchor: "privacy"
      },
      {
        label: "음성 복제와 동의",
        anchor: "voice-cloning-consent"
      },
      {
        label: "모델과 라이선스",
        anchor: "models-licences"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "한계와 확인할 점",
        anchor: "limits"
      },
      {
        label: "가격과 라이선스",
        anchor: "pricing"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "개발자의 말",
        anchor: "from-the-maker"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "AudioSmith는 개발자에 따르면 사용자의 Apple silicon Mac에서 실행되는 모델로 음성을 만들고, 목소리를 복제·설계하고, 영상을 더빙하고, 음성을 받아쓰고, 음악을 생성하는 무료 오픈소스 Mac 앱입니다."
          },
          {
            type: "plain-terms",
            text: "앱과 모델 팩을 한 번 내려받으면, 개발자에 따르면 텍스트를 입력하거나 영상을 끌어다 놓거나 목소리를 녹음해 계정이나 클라우드 서비스 없이 오디오를 얻을 수 있습니다."
          }
        ],
        items: [
          "로컬 실행: 개발자는 모델이 Mac에서 실행되며(음성 모델은 Apple silicon의 MLX를 통해, NeuTTS Mini 1은 CPU와 Neural Engine에서) 내려받은 뒤에는 오프라인으로 작동한다고 설명합니다.",
          "개인정보: 개발자의 개인정보 처리방침은 AudioSmith가 사용 통계를 수집하지 않고, 충돌 보고서를 스스로 보내지 않으며, 컴퓨터 식별자를 전송하지 않는다고 밝힙니다. README에 따르면 번역·글쓰기용 클라우드 제공업체와 전화 통화 기능은 사용자가 직접 켜야 하는 선택 사항입니다.",
          "음성 복제에는 목소리 주인의 동의가 필요합니다(법률 자문이 아닙니다).",
          "모델: 나열된 가중치는 대부분 Apache-2.0 또는 MIT이지만 OmniVoice는 CC BY-NC 4.0(비상업용)이며, 일부 모델에는 사용 조건이 더 붙습니다.",
          "코드와 가격: 개발자 사이트에 따르면 AGPL-3.0이며 무료입니다. Apple silicon에 macOS 15 이상인 Mac만 지원합니다.",
          "유지 관리: 2026년 12월 31일자 버전 0.5.5는 안정 버전이며, 첫 안정 버전 0.5.0은 2026년 12월 16일자입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 AudioSmith를 직접 테스트하지 않았습니다. 이 리뷰는 개발자의 웹사이트, README, 변경 내역, 라이선스 파일을 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "AudioSmith 받기",
        content: [
          "**AudioSmith는 개발자 웹사이트나 GitHub에서 Mac 앱으로 내려받으며, AI 모델은 앱 안에서 따로 내려받습니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[actnow.dev/audiosmith](https://actnow.dev/audiosmith)"
          },
          {
            "항목": "다운로드",
            "링크": "[ActNow 다운로드 페이지](https://actnow.dev/download/audiosmith)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub](https://github.com/hehehai/AudioSmith)"
          },
          {
            "항목": "변경 내역",
            "링크": "[AudioSmith 변경 내역](https://actnow.dev/audiosmith/changelog)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[ActNow 개인정보 처리방침](https://actnow.dev/legal/privacy)"
          }
        ],
        note: "ActNow 다운로드 페이지는 무료 ActNow 계정을 요구합니다. README에 따르면 설치 파일(DMG)은 [GitHub Releases](https://github.com/hehehai/AudioSmith/releases)에서 계정 없이도 받을 수 있습니다. 그곳의 최신 릴리스는 0.5.5이며, 사전 릴리스 표시가 없고 Apple silicon용 DMG가 첨부되어 있습니다. README는 릴리스가 Developer ID로 서명되고 Apple의 공증을 받았다고 밝힙니다. 개발자가 제시한 요구 사항은 Apple silicon(M1 이상)에서 macOS 15 이상, RAM은 Fast 팩 8 GB, 16 GB 권장, Quality 팩 24 GB, 모델용 디스크 공간 1.3~17 GB입니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "AudioSmith"
        ],
        rows: [
          {
            "항목": "버전",
            AudioSmith: "0.5.5, 2026년 12월 31일(개발자 사이트)"
          },
          {
            "항목": "마지막 업스트림 업데이트",
            AudioSmith: "2026년 12월 31일"
          },
          {
            "항목": "유형",
            AudioSmith: "네이티브 Mac 앱"
          },
          {
            "항목": "실행 방식",
            AudioSmith: "Apple silicon에서 로컬 실행"
          },
          {
            "항목": "음성 복제",
            AudioSmith: "예(README 기준)"
          },
          {
            "항목": "로컬 API 및 MCP",
            AudioSmith: "예, Mac에서(README 기준)"
          },
          {
            "항목": "플랫폼",
            AudioSmith: "macOS 15 이상, Apple silicon"
          },
          {
            "항목": "라이선스",
            AudioSmith: "AGPL-3.0"
          },
          {
            "항목": "가격",
            AudioSmith: "무료"
          }
        ]
      },
      whatIs: {
        id: "what-is-audiosmith",
        title: "AudioSmith란",
        content: [
          "**AudioSmith는 여러 음성 작업을 앱 하나에 모은 데스크톱 음성 스튜디오이며, 스크립트와 AI 에이전트용 로컬 API를 갖추고 있습니다.** 개발사는 ActNow이며, 약관에는 그 뒤의 회사로 ActionNow, LLC가 명시되어 있습니다. README와 개발자 사이트에 따르면 다음 기능을 제공합니다."
        ],
        items: [
          "멈춤, 속도, 발음을 지정하는 마크업을 지원하는 음성 합성. WAV 또는 M4A로 내보냅니다(MP3, FLAC, Opus에는 ffmpeg가 필요합니다).",
          "짧은 녹음으로 하는 음성 복제와, 영어 또는 중국어 설명으로 하는 음성 설계.",
          "여러 등장인물이 나오는 스토리와, EPUB, TXT, Markdown, DOCX 파일로 만드는 오디오북(M4B로 내보내기).",
          "복제한 목소리로 영상을 다른 언어로 더빙하는 기능(타임라인 편집기와 MP4 내보내기 포함).",
          "화자를 구분하는 받아쓰기, ⌘⇧Space로 모든 앱에 입력하는 음성 받아쓰기, 음악에서 목소리를 분리하는 보이스 아이솔레이터. 단어 단위 타임스탬프와 자막 내보내기(SRT, VTT, ASS)를 지원합니다.",
          "ACE-Step 1.5로 보컬이 있는 곡과 연주곡을 생성하는 음악 생성, 그리고 선택 모델인 ACE Music V1 Flash.",
          "스크립트와 AI 에이전트를 위한 README 기준 도구 60개 이상의 로컬 MCP 서버와 127.0.0.1 포트 3901의 OpenAI 호환 API."
        ]
      },
      setup: {
        id: "setup",
        title: "AudioSmith 설정",
        content: [
          "**설정은 끌어다 놓는 설치 뒤에 앱 안에서 모델을 내려받는 과정입니다.** 아래 단계는 README를 요약한 것입니다."
        ],
        numberedItems: [
          "Mac이 Apple silicon(M1 이상)이고 macOS 15 이상인지 확인합니다.",
          "[ActNow 다운로드 페이지](https://actnow.dev/download/audiosmith) 또는 [GitHub Releases](https://github.com/hehehai/AudioSmith/releases)에서 DMG를 내려받습니다.",
          "AudioSmith를 응용 프로그램 폴더로 끌어다 놓고 엽니다. README에 따르면 릴리스는 서명·공증되어 있어 macOS가 확인을 한 번만 요청합니다.",
          "Mac을 점검하고 모델 팩을 추천하는 설정 마법사를 따릅니다. 건너뛰고 나중에 설정 → 모델 및 네트워크에서 내려받아도 됩니다.",
          "녹음과 음성 받아쓰기를 위한 마이크 접근, 받아쓴 텍스트를 다른 앱에 입력하기 위한 손쉬운 사용 접근을 허용합니다. README에 따르면 권한은 기능이 필요로 할 때만 요청됩니다."
        ],
        note: "README는 네 가지 팩을 나열합니다. Fast(영어 1.3 GB, 중국어 2.8 GB, 모든 Mac), Balanced(RAM 16 GB), Quality(24 GB), Max(48 GB)입니다. 속도 수치는 24 GB MacBook Air M4에서 측정한 것으로, 개발자가 직접 측정한 값입니다."
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**AudioSmith에는 macOS 15 이상의 Apple silicon Mac이 필요하며, 메모리에 따라 맞는 모델 팩이 정해집니다.**"
        ],
        items: [
          "**메모리:** Fast 팩은 8 GB, 권장 16 GB, Quality 팩은 24 GB입니다.",
          "**디스크:** 팩에 따라 모델이 1.3–17 GB이며, 대화 모델은 2.4 GB와 10.9 GB가 더 필요합니다.",
          "**대화 모델:** *Dialogue · Light*는 16 GB, *Dialogue · One take*는 24 GB가 필요합니다.",
          "**미지원:** Intel Mac, Windows, Linux는 목록에 없습니다."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "로컬 모델과 내 데이터",
        content: [
          "**개발자는 음성이 Mac에서 생성·인식되며 엔진이 네트워크에 연결하지 않는다고 밝힙니다.** [README](https://github.com/hehehai/AudioSmith)는 앱에 계정이 필요 없고 모델을 내려받은 뒤에는 오프라인으로 작동한다고 덧붙이며, [ActNow 개인정보 처리방침](https://actnow.dev/legal/privacy)(2027년 1월 1일 최종 업데이트)은 AudioSmith가 사용자가 선택한 서비스로 보내는 기능을 쓰지 않는 한 목소리, 녹음, 결과를 컴퓨터에 보관하고, 사용 통계를 수집하지 않으며, 충돌 보고서를 스스로 보내지 않는다고 밝힙니다.",
          "**README에 따르면 앱은 그래도 몇 가지 경우에 네트워크를 사용합니다.** Hugging Face 또는 미러에서 모델 내려받기, 사용자가 내려받을 때의 ffmpeg와 yt-dlp, 붙여 넣은 링크의 영상, actnow.dev에 대한 하루 한 번의 업데이트 확인, 사용자가 직접 보내기로 한 피드백, 그리고 사용자가 설정한 경우에 한한 글쓰기·번역용 클라우드 제공업체입니다. 설정 하나로 글쓰기 지원과 번역을 로컬 모델로만 제한할 수 있습니다. AI 전화 에이전트인 Calls 기능은 본인의 Twilio 계정과 공개 터널이 필요합니다.",
          "README에 따르면 로컬 API는 PIN을 걸어 네트워크에 공유하지 않는 한 127.0.0.1에서만 수신합니다. 개인정보 처리방침에 따르면 업데이트 확인은 IP 주소의 키 해시를 사용해 사용자와 연결하지 않고 집계됩니다. ActNow 웹사이트에서 내려받으면 계정과 사이트 자체의 데이터 처리가 따르며, 같은 처리방침에 설명되어 있습니다."
        ]
      },
      cloning: {
        id: "voice-cloning-consent",
        title: "음성 복제와 동의",
        content: [
          "**다른 사람의 목소리를 복제하려면 그 사람의 동의가 필요합니다.** 이는 간단한 안내이며 법률 자문이 아닙니다. 규칙은 나라마다 다르므로 목소리를 복제하거나 공개하기 전에 본인에게 적용되는 규정을 확인하십시오.",
          "README에 따르면 빠른 복제는 녹음을 요구하고, 녹음된 동의 진술이 그 목소리를 본인의 것으로 표시합니다. 참조 클립은 각각 평가·정리되며, 생성된 오디오에는 기본으로 켜져 있는 AudioSeal 워터마크가 들어가고 설정 → 개인정보에서 끌 수 있습니다. README는 또한 약 5%를 넘는 시간 늘이기에서는 워터마크가 유지되지 않으며, Calls 기능은 항상 AI임을 밝히고 설계했거나 동의를 받아 복제한 목소리만 쓴다고 설명합니다. 일부 모델 작성자는 사칭이나 딥페이크 금지 같은 자체 조건을 붙입니다(모델 표 참조)."
        ]
      },
      models: {
        id: "models-licences",
        title: "모델과 라이선스",
        content: [
          "**모델 가중치는 앱의 AGPL-3.0과 별개로 각자의 라이선스를 유지합니다.** README는 다음 모델을 나열합니다(NeuTTS Mini 1은 0.5.5 변경 기록에 따른 것입니다). 상업적으로 쓰기 전에 각 모델의 페이지를 확인하십시오."
        ],
        columns: [
          "모델",
          "용도",
          "라이선스"
        ],
        rows: [
          {
            "모델": "Qwen3-TTS 0.6B·1.7B",
            "용도": "음성, 복제, 음성 설계",
            "라이선스": "Apache-2.0"
          },
          {
            "모델": "Kokoro 82M",
            "용도": "빠른 영어 음성",
            "라이선스": "Apache-2.0"
          },
          {
            "모델": "Chatterbox Turbo",
            "용도": "영어 복제",
            "라이선스": "MIT"
          },
          {
            "모델": "OmniVoice",
            "용도": "600개 이상 언어, 복제",
            "라이선스": "CC BY-NC 4.0(비상업용)"
          },
          {
            "모델": "Irodori-TTS v4.1 Small",
            "용도": "자연스러운 일본어 음성",
            "라이선스": "MIT(작성자: 사칭·딥페이크 금지)"
          },
          {
            "모델": "VibeVoice 1.5B",
            "용도": "긴 대화",
            "라이선스": "MIT(Microsoft: 연구용, 사칭 금지)"
          },
          {
            "모델": "Qwen3-ASR 0.6B",
            "용도": "받아쓰기, 음성 입력",
            "라이선스": "Apache-2.0"
          },
          {
            "모델": "Whisper large-v3 turbo",
            "용도": "기타 언어, 음성의 영어 번역",
            "라이선스": "MIT"
          },
          {
            "모델": "Sortformer",
            "용도": "화자 전환(대체용)",
            "라이선스": "NVIDIA Open Model License"
          },
          {
            "모델": "ACE Music V1 Flash",
            "용도": "선택 음악 모델",
            "라이선스": "Community License + 허용 사용 정책"
          },
          {
            "모델": "VOICEVOX / AivisSpeech",
            "용도": "일본어 캐릭터 음성",
            "라이선스": "캐릭터별 약관"
          },
          {
            "모델": "NeuTTS Mini 1",
            "용도": "가벼운 9개 언어 음성·복제",
            "라이선스": "NeuTTS Open License 1.1(매출 한도)"
          }
        ],
        note: "출처: [README](https://github.com/hehehai/AudioSmith)의 모델 표, NeuTTS Mini 1은 [변경 기록](https://actnow.dev/audiosmith/changelog). README에 따르면 앱은 OmniVoice를 내려받기 전에 그 라이선스에 동의하도록 요청하고, ACE Music은 먼저 라이선스와 허용 사용 정책을 검토하라고 안내합니다. NeuTTS Mini 1은 0.5.5에 추가되었으며, [라이선스](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt)상 연 매출 100만 미국 달러 미만일 때만 상업적 사용이 가능합니다."
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**오디오북.** EPUB이나 DOCX를 가져와 낭독 목소리를 고르고 챕터가 있는 M4B로 내보냅니다.",
          "**더빙.** 영상을 받아쓰고 번역한 뒤 목소리를 지정해 언어별 오디오 트랙이 있는 MP4로 내보냅니다.",
          "**받아쓰기.** ⌘⇧Space를 누르고 아무 앱에나 말해서 입력합니다.",
          "**스크립트와 에이전트.** OpenAI SDK를 `http://127.0.0.1:3901/v1`로 지정해 음성과 받아쓰기를 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**ffmpeg 없이 MP3를 기대하기.** MP3·Opus·FLAC 내보내기, WebM/MKV 가져오기, 자막 입히기에는 ffmpeg가 필요합니다.",
          "**로그인이 필요한 링크 붙여 넣기.** X나 Douyin 링크는 브라우저에서 내보낸 cookies.txt가 필요합니다.",
          "**모든 모델을 상업적으로 쓰기.** OmniVoice는 비상업용이고 NeuTTS Mini 1에는 매출 한도가 있습니다.",
          "**중국 본토에서 다운로드가 멈춤.** 설정의 Models & network에서 “Mirrors only”를 선택합니다."
        ]
      },
      control: {
        id: "limits",
        title: "한계와 확인할 점",
        content: [
          "**안정 버전 라인은 아주 최근에 시작되었습니다.** 첫 안정 버전 0.5.0은 2026년 12월 16일자이고 2026년 12월 31일에 0.5.5가 뒤따랐으며, 그 이전은 모두 베타였습니다. 직접 백업을 해 두십시오.",
          "의존하기 전에 다음 점을 확인하시길 권합니다."
        ],
        items: [
          "Apple silicon과 macOS 15 이상만 지원하며, Windows, Linux, Intel Mac용 빌드는 나열되어 있지 않습니다.",
          "README에 따르면 인터페이스는 영어, 중국어 간체, 일본어, 스페인어로 제공되며 다른 인터페이스 언어는 나열되어 있지 않습니다.",
          "대화 모델은 중국어와 영어에 대해서만 평가되었고 음성마다 지원 언어가 다르므로, 먼저 본인의 언어로 시험해 보십시오.",
          "README에 따르면 AGPL-3.0은 수정한 버전에 네트워크(예: 로컬 API)로 접근하는 사용자에게 그 소스 코드를 제공하도록 요구합니다. 일부 모델 가중치는 비상업용입니다.",
          "개인정보 처리방침, 이용 약관, 환불 정책은 ActionNow, LLC를 명시하지만 회사 주소나 국가는 밝히지 않습니다."
        ]
      },
      pricing: {
        id: "pricing",
        title: "가격과 라이선스",
        content: [
          "**개발자 사이트가 “Free and open source (AGPL-3.0)”라고 밝히듯 AudioSmith는 무료입니다.** 어떤 통화로도 가격이 적용되지 않습니다. 개인정보 처리방침에 따르면 AudioSmith에는 라이선스 코드가 필요 없습니다.",
          "코드는 AGPL-3.0이며, 0.4.0-beta.1까지의 버전은 Apache-2.0이었습니다. 수정한 AudioSmith를 다른 사람이 네트워크로 쓰도록 운영하는 경우, README에 따르면 AGPL은 그들에게 해당 버전의 소스 코드를 제공하도록 요구합니다. 모델 가중치는 각자의 라이선스를 유지하며 위 표에 정리되어 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "AudioSmith와 대안 비교",
        content: [
          "디렉터리의 다음 네 항목도 로컬 음성 작업을 다루지만 형태가 서로 다릅니다."
        ],
        columns: [
          "앱",
          "형태",
          "가격·라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "AudioSmith",
            "형태": "Mac 앱",
            "가격·라이선스": "무료, AGPL-3.0",
            "주요 차이": "더빙, 스토리, 음악. Apple silicon만"
          },
          {
            "앱": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "형태": "데스크톱 앱",
            "가격·라이선스": "무료, MIT",
            "주요 차이": "Mac, Windows, Linux"
          },
          {
            "앱": "[VoiceStudio](/ko/power-local-llm/voicestudio-review)",
            "형태": "데스크톱 앱, CLI",
            "가격·라이선스": "무료 + 유료 Pro 버전, AGPL-3.0",
            "주요 차이": "Mac, Windows, Linux"
          },
          {
            "앱": "[MLX-Audio](/ko/power-local-llm/mlx-audio-review)",
            "형태": "라이브러리와 CLI",
            "가격·라이선스": "무료, MIT",
            "주요 차이": "개발자 툴킷, 앱 아님"
          },
          {
            "앱": "[Univocal](/ko/power-local-llm/univocal-review)",
            "형태": "Mac 앱",
            "가격·라이선스": "유료, 독점",
            "주요 차이": "소리 내어 읽기와 받아쓰기만"
          }
        ],
        note: "다른 도구에 관한 내용은 저희 디렉터리 항목에서 가져온 것이며 바뀔 수 있으니 각 프로젝트를 직접 확인하십시오."
      },
      fromTheMaker: {
        id: "from-the-maker",
        title: "개발자의 말",
        content: [
          "ActNow의 York가 이 리뷰에 대해 출시 상태, 기능, 인터페이스 언어에 관한 정정을 보내 와 반영했습니다. 2026년 12월 28일에 York가 다시 연락했으며 이 페이지에 대한 추가 정정은 없었습니다. 아래 글은 개발자 본인의 말이며 PromptQuorum의 독립적인 평가가 아닙니다.",
          "“AudioSmith를 만든 이유는 녹음을 업로드하거나 글자 수만큼 비용을 내지 않고 제 Mac에서 음성 작업을 하고 싶었기 때문입니다. 팟캐스터, 오디오북 저자, 영상 제작자, 그리고 localhost에서 음성 기능이 필요한 개발자를 위한 앱입니다. 가장 잘하는 일은 작업 하나를 처음부터 끝까지 마치는 것입니다. 책은 챕터가 있는 M4B가 되고, 영상은 화자마다 복제한 본인의 목소리로 더빙됩니다. 무료 오픈소스이며, 속도와 더 자연스러운 목소리를 위해 계속 작업하고 있습니다.”",
          "“AudioSmith는 음성 합성, 음성 복제, 받아쓰기, 더빙을 하나의 Mac 앱에 담았으며 로컬에서 실행되는 오픈 모델을 사용합니다. AGPL-3.0 라이선스의 무료 오픈소스이므로 누구나 작동 방식을 직접 확인할 수 있습니다.”"
        ],
        note: "— York(ActNow), AudioSmith 개발자"
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "AudioSmith는 오프라인에서 작동합니까?",
            a: "README는 모델을 내려받은 뒤에는 앱이 오프라인으로 작동하고 엔진은 네트워크에 연결하지 않는다고 설명합니다. 모델 내려받기, 붙여 넣은 링크, 하루 한 번의 업데이트 확인, 선택 사항인 클라우드 글쓰기·번역 제공업체는 네트워크를 사용합니다."
          },
          {
            q: "목소리를 복제하려면 허락이 필요합니까?",
            a: "예. 다른 사람의 목소리를 복제하려면 그 사람의 동의가 필요합니다. 법률 자문이 아니며 규칙은 나라마다 다릅니다. README에 따르면 빠른 복제는 녹음된 동의 진술로 그 목소리를 본인의 것으로 표시하고, 생성된 오디오에는 기본으로 켜져 있는 워터마크가 들어갑니다."
          },
          {
            q: "AudioSmith에는 어떤 Mac이 필요합니까?",
            a: "Apple silicon(M1 이상)에서 macOS 15 이상입니다. README에 따르면 RAM 8 GB로 Fast 팩이 돌아가고, 16 GB가 권장되며, 24 GB로 Quality 팩이 돌아갑니다. Intel Mac, Windows, Linux는 나열되어 있지 않습니다."
          },
          {
            q: "생성한 목소리를 상업적으로 써도 됩니까?",
            a: "모델에 따라 다릅니다. 앱은 AGPL-3.0이지만 모델 가중치는 각자의 라이선스를 유지합니다. OmniVoice는 비상업용인 CC BY-NC 4.0이고, 일부 모델 작성자는 사칭하지 말 것을 요청합니다. 상업적으로 쓰기 전에 각 모델의 라이선스를 읽으십시오. 법률 자문이 아닙니다. NeuTTS Mini 1은 본인 또는 조직의 연 매출이 100만 미국 달러 미만일 때만 상업적으로 쓸 수 있습니다."
          },
          {
            q: "AudioSmith는 한국어를 지원합니까?",
            a: "모델에 따라 다릅니다. README에 따르면 Qwen3-ASR은 30개 언어를 받아쓰고, OmniVoice는 600개 이상의 언어를 다루며, 대화 모델은 중국어와 영어에 대해서만 평가되었습니다. README는 한국어를 따로 언급하지 않으므로 먼저 직접 시험해 보십시오. 앱 인터페이스는 영어, 중국어 간체, 일본어, 스페인어로 제공되며 한국어는 없습니다."
          },
          {
            q: "AudioSmith는 지금도 유지 관리되고 있습니까?",
            a: "개발자는 2026년 12월 31일에 안정 버전 0.5.5를 공개했으며, 음성 모델 NeuTTS Mini 1이 추가되었습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Apple silicon Mac이 있고 음성 합성, 음성 복제, 더빙, 받아쓰기를 로컬 앱 하나로 해결하고 싶으며 첫 안정 버전이 2026년 12월 16일에 나온 젊은 프로젝트라는 점을 받아들일 수 있다면 AudioSmith는 시험해 볼 만합니다. 개발자는 모든 것이 Mac에서 실행된다고 밝히지만, 모델 라이선스 중 하나가 비상업용이므로 반드시 확인하십시오.",
          "동의를 받은 목소리만 복제하십시오. Windows나 Linux가 필요하다면 [Voicebox](/ko/power-local-llm/voicebox-review)나 [VoiceStudio](/ko/power-local-llm/voicestudio-review)를 비교해 보십시오. Mac에서 쓸 개발자용 툴킷은 [MLX-Audio](/ko/power-local-llm/mlx-audio-review)를 참고하십시오."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[actnow.dev의 AudioSmith](https://actnow.dev/audiosmith) — 제품 페이지, 버전, 가격, 라이선스.",
          "[AudioSmith 변경 내역](https://actnow.dev/audiosmith/changelog) — 버전 0.5.5와 그 날짜.",
          "[GitHub의 AudioSmith](https://github.com/hehehai/AudioSmith) — README, 모델 표, 개인정보 항목, 라이선스.",
          "[GitHub Releases](https://github.com/hehehai/AudioSmith/releases) — 설치 파일과 릴리스 기록.",
          "[ActNow 다운로드 페이지](https://actnow.dev/download/audiosmith) — 다운로드와 계정 요구 사항.",
          "[ActNow 개인정보 처리방침](https://actnow.dev/legal/privacy) — 데이터 처리, 업데이트 확인, 2027년 1월 1일 최종 업데이트.",
          "[ActNow 이용 약관](https://actnow.dev/legal/terms) — 회사명, 오픈소스 앱.",
          "[ActNow 환불 정책](https://actnow.dev/legal/refunds) — 결제에 표시되는 회사명.",
          "[릴리스 v0.5.5](https://github.com/hehehai/AudioSmith/releases/tag/v0.5.5)와 NeuTTS [라이선스 원문](https://github.com/hehehai/AudioSmith/blob/main/third_party/licenses/texts/NeuTTS-Open-License-1.1.txt) — 최신 버전과 라이선스 조건."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Voicebox 리뷰](/ko/power-local-llm/voicebox-review) — 복제, 받아쓰기, 에이전트용 로컬 음성 스튜디오.",
          "[VoiceStudio 리뷰](/ko/power-local-llm/voicestudio-review) — 복제, 더빙, 받아쓰기용 로컬 스튜디오.",
          "[MLX-Audio 리뷰](/ko/power-local-llm/mlx-audio-review) — MLX로 Apple silicon에서 돌아가는 음성 모델.",
          "[Univocal 리뷰](/ko/power-local-llm/univocal-review) — 소리 내어 읽기와 받아쓰기를 위한 Mac 앱.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
