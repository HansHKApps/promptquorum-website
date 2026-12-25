// IV Studio Review: free open-source AI film studio for your own PC (Infinite Variance)
// Slug: iv-studio-review
// Sources read 2026-12-25 (no hands-on testing): infinitevariance.ai/studio (robots.txt allows /studio; the /about page), github.com/hollisorg/iv-studio
// (README, TERMS.md, docs/SAFEGUARDS.md, releases: v1.3.2 published 2026-12-23, issue list), and MiniMax's H3 licence on Hugging Face (Excluded Territories: EU, UK, Republic of Korea, USA).
// No privacy-policy, terms or imprint page on infinitevariance.ai (privacy, terms, imprint, contact, legal all 404) -> no HQ flag. No pictures (owner rule 2026-12-25).
// No prices stated in the review (cloud and model accounts are billed by their providers), so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "originalSource": "https://infinitevariance.ai/studio",
    "nugget": {
      "angle": "the H3 video model licence excludes the EU, UK, South Korea and the US",
      "fact": "The README says MiniMax H3 is licensed for use worldwide except the EU, the UK, South Korea and the USA, and that use in those places needs a licence from MiniMax; MiniMax's own licence text lists the same four excluded territories.",
      "sourceUrl": "https://github.com/hollisorg/iv-studio#use-it-well",
      "readDate": "2026-12-25"
    },
    "title": "IV Studio: H3 Video Licence Excludes EU, UK, US and Korea",
    "seoTitle": "IV Studio: H3 Video Licence Excludes EU, UK, US and Korea",
    "intro": "IV Studio is a free, MIT-licensed desktop app from Infinite Variance for making short AI films with recurring characters, voices, music and an editor, driven through your own ComfyUI. The [studio page](https://infinitevariance.ai/studio) leads with free and open source. What it leads with less is the licence of its main video model: per the [README](https://github.com/hollisorg/iv-studio#use-it-well) and MiniMax's own [licence](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE), MiniMax H3 is licensed for use worldwide except the EU, the UK, South Korea and the USA. This review is based on the studio page, the README, the terms of use and release 1.3.2, read on 25 December 2026; PromptQuorum has not installed or tested IV Studio.",
    "metaDescription": "IV Studio review: free MIT-licensed AI film studio. Its MiniMax H3 video model excludes the EU, UK, US and South Korea; Macs render only in the cloud.",
    "twitterDescription": "IV Studio review: a free AI film studio whose main video model is licensed outside the EU, UK, US and South Korea. Hardware needs, cloud options and open points.",
    "audience": "Filmmakers and AI video users who want to know what IV Studio needs, where its main video model may be used, what is free and which of its claims the sources leave unconfirmed.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "IV Studio review",
    "targetKeywords": [
      "iv studio review",
      "iv studio infinite variance",
      "minimax h3 licence",
      "ai film studio comfyui",
      "iv studio mac",
      "free ai video studio open source"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio (version 1.3.2, published 23 December 2026) is a free, open-source AI film studio that renders on your own PC with an NVIDIA graphics card or on a GPU in your own cloud account.** **Its main video model, MiniMax H3, has a licence that excludes the EU, the UK, South Korea and the USA, so read it before you install.**",
    "quickAnswerTop": {
      "en": {
        "question": "Where can I use the video model in IV Studio?",
        "answer": "The README says MiniMax H3 is licensed worldwide except the EU, the UK, South Korea and the USA, and that use there needs a licence from MiniMax. MiniMax's licence text lists the same four territories. IV Studio asks you to accept its terms of use before the first H3 render.",
        "bullets": [
          "The app is MIT-licensed and free; cloud GPUs and paid model accounts are billed by their own providers.",
          "Shots need an NVIDIA graphics card (24 GB of VRAM recommended) or a cloud account, per the studio page.",
          "About 60 GB of disk space for the H3 models, and ComfyUI 0.33 or newer on the same PC."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is IV Studio?",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "IV Studio is a free desktop app that makes short films from recurring AI characters, with video, voices, music and an editor in one place."
          },
          {
            "type": "plain-terms",
            "text": "It does not ship the models: it drives your own ComfyUI on your PC or a GPU in your own cloud account, and most video work runs on MiniMax H3."
          }
        ],
        "items": [
          "Version: 1.3.2, published on 23 December 2026; the repository dates from October 2026, per GitHub.",
          "Licences: the app is MIT; MiniMax H3 sits under a community licence with four excluded territories; the README says some picture models are non-commercial.",
          "Hardware: an NVIDIA card with 24 GB of VRAM is recommended (16 GB works), or render on a GPU in your own RunPod, Modal or Comfy Cloud account.",
          "Mac: per the README, renders in the cloud, and the build is not signed with an Apple Developer ID.",
          "Maker: Infinite Variance, a studio run by Matthew Hollis; the terms name The Hollis Organization Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the studio page, README, terms of use, MiniMax's H3 licence and release 1.3.2. PromptQuorum has not installed, run or benchmarked IV Studio, so output quality and render times are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install IV Studio",
        "content": "**Read the MiniMax H3 licence before you install, then check your hardware.**",
        "items": [
          "Not led with on the studio page: per the [README](https://github.com/hollisorg/iv-studio#use-it-well) and MiniMax's [licence](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE), H3 is licensed worldwide except the EU, the UK, South Korea and the USA; use there needs a licence from MiniMax.",
          "Known limit: the [README](https://github.com/hollisorg/iv-studio#what-you-need) says the Mac app renders only in the cloud and has not been tried on a person's Mac, and that renders on a Linux GPU have not been tried yet.",
          "Be careful: the [terms of use](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md) you accept before the first H3 render bar using H3 outputs to train other AI models and ask you to label public posts as made with AI.",
          "Alternatives: [LTX Desktop](/power-local-llm/ltx-desktop-review) for a free LTX video app on Windows, Mac and Linux, [Phosphene](/power-local-llm/phosphene-review) for a Mac, [ArcReel](/power-local-llm/arcreel-review) for an agent-driven video workspace.",
          "What this page adds: the territory limit, hardware needs and platform caveats from the README, terms and licence in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested IV Studio."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "What Is IV Studio?",
        "content": [
          "**IV Studio is a desktop app for making short films with AI: you give a character a face and a voice, write their shots and cut the result in a built-in editor.** Per the [README](https://github.com/hollisorg/iv-studio#readme), it uses MiniMax H3 through your own ComfyUI and lists 22 models, seven for video and 15 for pictures; some run free on your PC and the rest use your own Comfy, Higgsfield, fal.ai or ChatGPT account, with the price shown first.",
          "It is published under the MIT licence at [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) by Infinite Variance, a studio run by Matthew Hollis. The repository was created in October 2026, so it is a young project that has shipped many versions quickly."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**IV Studio is a free download for Windows, Mac and Linux from the [studio page](https://infinitevariance.ai/studio) or the [GitHub release](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "IV-Studio-Setup.exe (about 180 MB), signed by Hollis Organization Inc, or a portable zip"
          },
          {
            "Option": "Mac",
            "How to get it": ".dmg for Apple silicon or Intel; renders in the cloud; not signed with an Apple Developer ID"
          },
          {
            "Option": "Linux",
            "How to get it": "IV-Studio.AppImage (about 240 MB); needs FUSE"
          },
          {
            "Option": "Requirements",
            "How to get it": "NVIDIA GPU (24 GB of VRAM recommended), ComfyUI 0.33 or newer, about 60 GB for H3 models; or a cloud GPU"
          },
          {
            "Option": "Website",
            "How to get it": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "Option": "Terms of use",
            "How to get it": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "Version reviewed: 1.3.2, published on 23 December 2026 per the GitHub release, which is the latest upstream update at the time of checking. On Mac the app must sit in the Applications folder to update itself. The installer for Windows is signed by the maker, and the Mac build needs Open Anyway in System Settings."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Every item below comes from the [README](https://github.com/hollisorg/iv-studio#readme) or the [studio page](https://infinitevariance.ai/studio); none has been tested.**"
        ],
        "items": [
          "**Recurring actors.** Characters keep the same face and voice from shot to shot across a film.",
          "**Many models.** Seven video and 15 picture models in one picker; some run free on your PC, others use your own accounts and show the price first.",
          "**Fix one part.** Paint over part of a picture to change it, or find and redraw broken frames in a video.",
          "**Agent control.** 254 MCP tools for Claude Code, Codex or Hermes, and an in-app chat that can use Claude, ChatGPT, OpenRouter models or Ollama.",
          "**Editor, voices, music.** A timeline editor, voice design and songs; music engines need about 14 GB or 10 GB more disk space.",
          "**Cloud rendering.** RunPod, Modal or Comfy Cloud, billed by the provider by the second."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The README says nothing leaves your machine unless you choose the cloud.** The app sends nothing about use unless you turn on Help improve IV Studio, which counts only opens and renders; feedback goes only when you press Send, and it checks for updates at start and every six hours. Cloud rendering and paid model accounts send your prompts and files to those providers, and API keys are stored encrypted on your PC and go only to their own service."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected network traffic. No privacy-policy or imprint page was found on infinitevariance.ai, so the README is the only privacy statement read."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows users with an NVIDIA card** who want a free all-in-one tool for short AI films.",
          "**People who will rent a cloud GPU** and manage a RunPod, Modal or Comfy Cloud account.",
          "**Users who checked the H3 licence** against where they live, or who hold a licence from MiniMax."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Output quality and speed.** The sample clips and cost figures on the studio page are the maker's; none was reproduced.",
          "**Mac and Linux.** The README says the Mac app has not been tried on a person's Mac and Linux GPU renders have not been tried.",
          "**Network behaviour.** The privacy statements were not tested.",
          "**Licence scope.** How the H3 territory exclusion applies to a given user or to outputs is set by MiniMax's licence text and is not interpreted here.",
          "**Other model licences.** The README says Qwen Image 2.1 and InsightFace models are non-commercial; each model's licence should be read before commercial work."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[LTX Desktop](/power-local-llm/ltx-desktop-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / licence": "Free / Apache-2.0 (app); model weights under separate terms",
            "Key difference": "Lightricks desktop app that generates video with LTX models"
          },
          {
            "App": "[Phosphene](/power-local-llm/phosphene-review)",
            "Platforms": "Mac",
            "Price / licence": "Free / MIT, optional paid Pro",
            "Key difference": "Mac app for AI video with sound, images, songs and speech on Apple silicon"
          },
          {
            "App": "[ArcReel](/power-local-llm/arcreel-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / AGPL-3.0",
            "Key difference": "AI video workspace with an agent; models are remote APIs by default"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against IV Studio."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is IV Studio free?",
            "a": "The app is MIT-licensed and free. Cloud GPUs and paid model accounts such as RunPod, Modal, Comfy, Higgsfield or fal.ai are billed by those providers, and the README says the app shows the price before a paid render."
          },
          {
            "q": "Can I use IV Studio on a Mac?",
            "a": "The README says Mac copies render in the cloud, because MiniMax H3 needs an NVIDIA graphics card, and that the Mac app is not signed with an Apple Developer ID."
          },
          {
            "q": "What do I agree to before the first render?",
            "a": "IV Studio asks you to accept its terms of use once. They cover consent for real people, nothing involving minors, labelling public posts as made with AI and not training other AI models on H3 outputs, among other rules."
          },
          {
            "q": "Can my own coding agent drive it?",
            "a": "Yes per the README: a local MCP server with 254 tools, with the command and a skill for Claude Code under Settings, Agents."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "IV Studio is a young, free and open-source film studio that bundles characters, video, voices, music and an editor, and it states its hardware needs plainly. The decisive points are the licence of its main video model, which excludes the EU, the UK, South Korea and the USA, the NVIDIA card or cloud account every render needs, and Mac and Linux builds the README says have not been tried on real machines. Nothing about output quality was tested here. Read the H3 licence first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[IV Studio page](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[Terms of use](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[MiniMax H3 licence](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[Release 1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LTX Desktop](/power-local-llm/ltx-desktop-review) — a free LTX video app for desktops.",
          "[Phosphene](/power-local-llm/phosphene-review) — free AI video with sound on Apple silicon.",
          "[ArcReel](/power-local-llm/arcreel-review) — an agent-driven video workspace.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "IV Studio: H3 Video Licence Excludes EU, UK, US and Korea",
      "description": "IV Studio review: free MIT-licensed AI film studio. Its MiniMax H3 video model excludes the EU, UK, US and South Korea; Macs render only in the cloud.",
      "url": "https://www.promptquorum.com/power-local-llm/iv-studio-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "IV Studio"
        },
        {
          "@type": "Thing",
          "name": "AI film studio"
        },
        {
          "@type": "Thing",
          "name": "MiniMax H3"
        },
        {
          "@type": "Thing",
          "name": "ComfyUI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/iv-studio-review"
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
          "name": "IV Studio Review",
          "item": "https://www.promptquorum.com/power-local-llm/iv-studio-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "IV Studio: H3-Lizenz schließt EU, UK, USA, Korea aus",
    "seoTitle": "IV Studio: H3-Lizenz schließt EU, UK, USA, Korea aus",
    "intro": "IV Studio ist eine kostenlose Desktop-App unter MIT-Lizenz von Infinite Variance, mit der Sie kurze KI-Filme mit wiederkehrenden Figuren, Stimmen, Musik und Schnitt-Editor erstellen; sie arbeitet über Ihr eigenes ComfyUI. Die [Studio-Seite](https://infinitevariance.ai/studio) stellt „kostenlos und Open Source“ voran. Weniger prominent ist die Lizenz des wichtigsten Videomodells: Laut [README](https://github.com/hollisorg/iv-studio#use-it-well) und der [Lizenz](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) von MiniMax ist MiniMax H3 weltweit lizenziert, ausgenommen die EU, das Vereinigte Königreich, Südkorea und die USA. Grundlage sind Studio-Seite, README, Nutzungsbedingungen und Release 1.3.2, gelesen am 25. Dezember 2026; PromptQuorum hat IV Studio weder installiert noch getestet.",
    "metaDescription": "IV Studio im Überblick: kostenloses KI-Filmstudio unter MIT. Das Videomodell MiniMax H3 schließt EU, UK, USA und Südkorea aus; Mac rendert in der Cloud.",
    "twitterDescription": "IV Studio im Überblick: kostenloses KI-Filmstudio, dessen Videomodell außerhalb von EU, UK, USA und Südkorea lizenziert ist. Hardware, Cloud-Optionen, offene Punkte.",
    "audience": "Filmemacher und Nutzer von KI-Video, die wissen wollen, was IV Studio braucht, wo das Videomodell genutzt werden darf, was kostenlos ist und welche Angaben die Quellen offenlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "IV Studio Überblick",
    "targetKeywords": [
      "iv studio review",
      "iv studio infinite variance",
      "minimax h3 lizenz",
      "ki filmstudio comfyui",
      "iv studio mac",
      "kostenloses ki videostudio open source"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio (Version 1.3.2, veröffentlicht am 23. Dezember 2026) ist ein kostenloses Open-Source-KI-Filmstudio, das auf Ihrem PC mit NVIDIA-Grafikkarte oder auf einer GPU in Ihrem eigenen Cloud-Konto rendert.** **Das wichtigste Videomodell MiniMax H3 hat eine Lizenz, die die EU, das Vereinigte Königreich, Südkorea und die USA ausschließt; lesen Sie sie vor der Installation.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wo darf ich das Videomodell in IV Studio nutzen?",
        "answer": "Laut README ist MiniMax H3 weltweit lizenziert, ausgenommen die EU, das Vereinigte Königreich, Südkorea und die USA; dort braucht man eine Lizenz von MiniMax. Der Lizenztext von MiniMax nennt dieselben vier Gebiete. IV Studio verlangt vor dem ersten H3-Render die Zustimmung zu seinen Nutzungsbedingungen.",
        "bullets": [
          "Die App steht unter MIT und ist kostenlos; Cloud-GPUs und bezahlte Modellkonten rechnen deren Anbieter ab.",
          "Für Shots braucht es laut Studio-Seite eine NVIDIA-Grafikkarte (24 GB VRAM empfohlen) oder ein Cloud-Konto.",
          "Rund 60 GB Speicherplatz für die H3-Modelle und ComfyUI 0.33 oder neuer auf demselben PC."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist IV Studio?",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "IV Studio ist eine kostenlose Desktop-App, die aus wiederkehrenden KI-Figuren kurze Filme macht, mit Video, Stimmen, Musik und Editor an einem Ort."
          },
          {
            "type": "plain-terms",
            "text": "Die Modelle liefert sie nicht mit: Sie steuert Ihr eigenes ComfyUI auf dem PC oder eine GPU in Ihrem Cloud-Konto, und die meiste Videoarbeit läuft über MiniMax H3."
          }
        ],
        "items": [
          "Version: 1.3.2, veröffentlicht am 23. Dezember 2026; das Repository stammt laut GitHub vom Oktober 2026.",
          "Lizenzen: Die App steht unter MIT; MiniMax H3 unter einer Community-Lizenz mit vier ausgeschlossenen Gebieten; einige Bildmodelle sind laut README nichtkommerziell.",
          "Hardware: empfohlen wird eine NVIDIA-Karte mit 24 GB VRAM (16 GB gehen), oder Rendern auf einer GPU in Ihrem RunPod-, Modal- oder Comfy-Cloud-Konto.",
          "Mac: laut README rendert es in der Cloud, und der Build ist nicht mit einer Apple-Developer-ID signiert.",
          "Hersteller: Infinite Variance, ein Studio von Matthew Hollis; die Bedingungen nennen The Hollis Organization Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Studio-Seite, README, Nutzungsbedingungen, die H3-Lizenz von MiniMax und Release 1.3.2. PromptQuorum hat IV Studio weder installiert noch ausgeführt oder gemessen; Ergebnisqualität und Renderzeiten sind nicht beurteilt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie IV Studio installieren",
        "content": "**Lesen Sie die MiniMax-H3-Lizenz vor der Installation und prüfen Sie dann Ihre Hardware.**",
        "items": [
          "Auf der Studio-Seite nicht vorangestellt: Laut [README](https://github.com/hollisorg/iv-studio#use-it-well) und [Lizenz](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) von MiniMax gilt H3 weltweit, ausgenommen die EU, das Vereinigte Königreich, Südkorea und die USA; dort braucht man eine Lizenz von MiniMax.",
          "Bekannte Grenze: Laut [README](https://github.com/hollisorg/iv-studio#what-you-need) rendert die Mac-App nur in der Cloud und wurde noch nicht auf dem Mac einer Person ausprobiert; Renderings auf einer Linux-GPU wurden ebenfalls noch nicht ausprobiert.",
          "Vorsicht: Die [Nutzungsbedingungen](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md), denen Sie vor dem ersten H3-Render zustimmen, verbieten, H3-Ergebnisse zum Training anderer KI-Modelle zu nutzen, und verlangen die Kennzeichnung öffentlicher Beiträge als KI-erzeugt.",
          "Alternativen: [LTX Desktop](/de/power-local-llm/ltx-desktop-review) als kostenlose LTX-Video-App für Windows, Mac und Linux, [Phosphene](/de/power-local-llm/phosphene-review) für den Mac, [ArcReel](/de/power-local-llm/arcreel-review) als agentengesteuerter Video-Arbeitsplatz.",
          "Was diese Seite ergänzt: Gebietsbeschränkung, Hardwarebedarf und Plattformhinweise aus README, Bedingungen und Lizenz an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat IV Studio nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "Was ist IV Studio?",
        "content": [
          "**IV Studio ist eine Desktop-App für kurze KI-Filme: Sie geben einer Figur Gesicht und Stimme, schreiben ihre Shots und schneiden das Ergebnis im eingebauten Editor.** Laut [README](https://github.com/hollisorg/iv-studio#readme) nutzt sie MiniMax H3 über Ihr eigenes ComfyUI und nennt 22 Modelle, sieben für Video und 15 für Bilder; einige laufen kostenlos auf Ihrem PC, die übrigen über Ihr eigenes Comfy-, Higgsfield-, fal.ai- oder ChatGPT-Konto, mit vorab angezeigtem Preis.",
          "Sie steht unter MIT-Lizenz auf [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) und stammt von Infinite Variance, einem Studio von Matthew Hollis. Das Repository entstand im Oktober 2026; es ist ein junges Projekt, das viele Versionen rasch veröffentlicht hat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**IV Studio ist ein kostenloser Download für Windows, Mac und Linux auf der [Studio-Seite](https://infinitevariance.ai/studio) oder im [GitHub-Release](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So bekommen Sie es": "IV-Studio-Setup.exe (rund 180 MB), signiert von Hollis Organization Inc, oder ein portables Zip"
          },
          {
            "Option": "Mac",
            "So bekommen Sie es": ".dmg für Apple Silicon oder Intel; rendert in der Cloud; nicht mit einer Apple-Developer-ID signiert"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "IV-Studio.AppImage (rund 240 MB); braucht FUSE"
          },
          {
            "Option": "Voraussetzungen",
            "So bekommen Sie es": "NVIDIA-GPU (24 GB VRAM empfohlen), ComfyUI 0.33 oder neuer, rund 60 GB für H3-Modelle; oder eine Cloud-GPU"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "Option": "Nutzungsbedingungen",
            "So bekommen Sie es": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "Geprüfte Version: 1.3.2, laut GitHub-Release am 23. Dezember 2026 veröffentlicht; das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Auf dem Mac muss die App im Ordner Programme liegen, um sich selbst zu aktualisieren. Der Windows-Installer ist vom Hersteller signiert, der Mac-Build braucht Trotzdem öffnen in den Systemeinstellungen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Alle Punkte stammen aus dem [README](https://github.com/hollisorg/iv-studio#readme) oder der [Studio-Seite](https://infinitevariance.ai/studio); keiner wurde getestet.**"
        ],
        "items": [
          "**Wiederkehrende Figuren.** Figuren behalten Gesicht und Stimme von Shot zu Shot über einen ganzen Film.",
          "**Viele Modelle.** Sieben Video- und 15 Bildmodelle in einer Auswahl; einige laufen kostenlos auf dem PC, andere über eigene Konten mit vorab angezeigtem Preis.",
          "**Einen Teil korrigieren.** Einen Bildteil übermalen und ändern lassen oder defekte Einzelbilder eines Videos finden und neu zeichnen.",
          "**Agentensteuerung.** 254 MCP-Werkzeuge für Claude Code, Codex oder Hermes und ein App-Chat, der Claude, ChatGPT, OpenRouter-Modelle oder Ollama nutzen kann.",
          "**Editor, Stimmen, Musik.** Ein Timeline-Editor, Stimmendesign und Songs; die Musik-Engines brauchen etwa 14 GB bzw. 10 GB mehr Speicher.",
          "**Cloud-Rendering.** RunPod, Modal oder Comfy Cloud, sekundengenau vom Anbieter abgerechnet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README verlässt nichts Ihren Rechner, solange Sie nicht die Cloud wählen.** Die App sendet nichts zur Nutzung, es sei denn, Sie aktivieren Help improve IV Studio, das nur Starts und Renders zählt; Feedback geht nur nach Klick auf Senden, und auf Updates prüft sie beim Start und alle sechs Stunden. Cloud-Rendering und bezahlte Modellkonten senden Ihre Prompts und Dateien an diese Anbieter; API-Schlüssel liegen verschlüsselt auf Ihrem PC und gehen nur an den eigenen Dienst."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Auf infinitevariance.ai fand sich weder eine Datenschutzerklärung noch ein Impressum; das README ist die einzige gelesene Aussage zum Datenschutz."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Windows-Nutzer mit NVIDIA-Karte**, die ein kostenloses Komplettwerkzeug für kurze KI-Filme suchen.",
          "**Wer eine Cloud-GPU mietet** und ein RunPod-, Modal- oder Comfy-Cloud-Konto verwaltet.",
          "**Nutzer, die die H3-Lizenz geprüft haben**, passend zu ihrem Wohnort, oder eine Lizenz von MiniMax besitzen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Ergebnisqualität und Tempo.** Die Beispielclips und Kostenangaben der Studio-Seite stammen vom Hersteller; keine wurde nachgestellt.",
          "**Mac und Linux.** Laut README wurde die Mac-App noch nicht auf dem Mac einer Person und Linux-GPU-Renderings noch nicht ausprobiert.",
          "**Netzwerkverhalten.** Die Aussagen zum Datenschutz wurden nicht getestet.",
          "**Geltungsbereich der Lizenz.** Wie der Gebietsausschluss für eine bestimmte Person oder für Ergebnisse gilt, regelt der Lizenztext von MiniMax; er wird hier nicht ausgelegt.",
          "**Weitere Modelllizenzen.** Laut README sind Qwen Image 2.1 und die InsightFace-Modelle nichtkommerziell; vor kommerzieller Arbeit sollte man jede Modelllizenz lesen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LTX Desktop](/de/power-local-llm/ltx-desktop-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0 (App); Modellgewichte unter eigenen Bedingungen",
            "Wichtigster Unterschied": "Desktop-App von Lightricks, die Video mit LTX-Modellen erzeugt"
          },
          {
            "App": "[Phosphene](/de/power-local-llm/phosphene-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / MIT, optional kostenpflichtiges Pro",
            "Wichtigster Unterschied": "Mac-App für KI-Video mit Ton, Bildern, Songs und Sprache auf Apple Silicon"
          },
          {
            "App": "[ArcReel](/de/power-local-llm/arcreel-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Video-Arbeitsplatz mit Agent; Modelle sind standardmäßig Remote-APIs"
          }
        ],
        "note": "Aktuelle Plattformen, Preis und Lizenz prüfen Sie auf der Seite des jeweiligen Projekts. Keines wurde gegen IV Studio getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist IV Studio kostenlos?",
            "a": "Die App steht unter MIT und ist kostenlos. Cloud-GPUs und bezahlte Modellkonten wie RunPod, Modal, Comfy, Higgsfield oder fal.ai rechnen deren Anbieter ab; laut README zeigt die App den Preis vor einem bezahlten Render."
          },
          {
            "q": "Läuft IV Studio auf dem Mac?",
            "a": "Laut README rendern Mac-Kopien in der Cloud, weil MiniMax H3 eine NVIDIA-Grafikkarte braucht, und die Mac-App ist nicht mit einer Apple-Developer-ID signiert."
          },
          {
            "q": "Wozu stimme ich vor dem ersten Render zu?",
            "a": "IV Studio verlangt einmal die Zustimmung zu den Nutzungsbedingungen. Sie regeln unter anderem die Einwilligung realer Personen, nichts mit Minderjährigen, die Kennzeichnung öffentlicher Beiträge als KI-erzeugt und kein Training anderer KI-Modelle mit H3-Ergebnissen."
          },
          {
            "q": "Kann mein eigener Coding-Agent die App steuern?",
            "a": "Laut README ja: ein lokaler MCP-Server mit 254 Werkzeugen, mit Befehl und Skill für Claude Code unter Einstellungen, Agents."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "IV Studio ist ein junges, kostenloses Open-Source-Filmstudio, das Figuren, Video, Stimmen, Musik und Editor bündelt und seinen Hardwarebedarf offen nennt. Entscheidend sind die Lizenz des wichtigsten Videomodells, die die EU, das Vereinigte Königreich, Südkorea und die USA ausschließt, die NVIDIA-Karte oder das Cloud-Konto für jedes Rendering und Mac- und Linux-Builds, die laut README noch nicht auf echten Geräten erprobt wurden. Zur Ergebnisqualität wurde hier nichts getestet. Lesen Sie zuerst die H3-Lizenz."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[IV-Studio-Seite](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[Nutzungsbedingungen](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[MiniMax-H3-Lizenz](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[Release 1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LTX Desktop](/de/power-local-llm/ltx-desktop-review) — eine kostenlose LTX-Video-App für Desktops.",
          "[Phosphene](/de/power-local-llm/phosphene-review) — kostenloses KI-Video mit Ton auf Apple Silicon.",
          "[ArcReel](/de/power-local-llm/arcreel-review) — ein agentengesteuerter Video-Arbeitsplatz.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "theme": "Image & Video Generation",
    "title": "IV Studio : licence vidéo H3 exclut UE, UK, É.-U., Corée",
    "seoTitle": "IV Studio : licence vidéo H3 exclut UE, UK, É.-U., Corée",
    "intro": "IV Studio est une application de bureau gratuite sous licence MIT, éditée par Infinite Variance, pour réaliser de courts films par IA avec des personnages récurrents, des voix, de la musique et un éditeur, via votre propre ComfyUI. La [page du studio](https://infinitevariance.ai/studio) met en avant la gratuité et l’open source. Elle met moins en avant la licence de son principal modèle vidéo : selon le [README](https://github.com/hollisorg/iv-studio#use-it-well) et la [licence](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) de MiniMax, MiniMax H3 est sous licence dans le monde entier, sauf dans l’UE, au Royaume-Uni, en Corée du Sud et aux États-Unis. Cet avis s’appuie sur la page du studio, le README, les conditions d’utilisation et la version 1.3.2, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé IV Studio.",
    "metaDescription": "Avis IV Studio : studio de films IA gratuit (MIT). Son modèle vidéo MiniMax H3 exclut l’UE, le Royaume-Uni, les É.-U. et la Corée ; Mac en cloud.",
    "twitterDescription": "Avis IV Studio : studio de films IA gratuit dont le modèle vidéo est sous licence hors UE, Royaume-Uni, É.-U. et Corée du Sud. Matériel, cloud, points ouverts.",
    "audience": "Cinéastes et utilisateurs de vidéo IA qui veulent savoir ce qu’exige IV Studio, où son modèle vidéo peut être utilisé, ce qui est gratuit et quelles affirmations les sources laissent ouvertes.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis IV Studio",
    "targetKeywords": [
      "avis iv studio",
      "iv studio infinite variance",
      "licence minimax h3",
      "studio de films ia comfyui",
      "iv studio mac",
      "studio vidéo ia gratuit open source"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio (version 1.3.2, publiée le 23 décembre 2026) est un studio de films IA gratuit et open source qui rend sur votre PC avec une carte NVIDIA ou sur un GPU de votre propre compte cloud.** **Son principal modèle vidéo, MiniMax H3, a une licence qui exclut l’UE, le Royaume-Uni, la Corée du Sud et les États-Unis : lisez-la avant d’installer.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Où puis-je utiliser le modèle vidéo d’IV Studio ?",
        "answer": "Selon le README, MiniMax H3 est sous licence dans le monde entier, sauf dans l’UE, au Royaume-Uni, en Corée du Sud et aux États-Unis, où il faut une licence de MiniMax. Le texte de la licence de MiniMax cite les mêmes quatre territoires. IV Studio demande d’accepter ses conditions d’utilisation avant le premier rendu H3.",
        "bullets": [
          "L’application est sous licence MIT et gratuite ; les GPU cloud et comptes de modèles payants sont facturés par leurs fournisseurs.",
          "Les plans exigent une carte NVIDIA (24 Go de VRAM recommandés) ou un compte cloud, selon la page du studio.",
          "Environ 60 Go d’espace disque pour les modèles H3, et ComfyUI 0.33 ou plus récent sur le même PC."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que IV Studio ?",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "IV Studio est une application de bureau gratuite qui réalise de courts films avec des personnages IA récurrents, avec vidéo, voix, musique et éditeur au même endroit."
          },
          {
            "type": "plain-terms",
            "text": "Elle ne fournit pas les modèles : elle pilote votre propre ComfyUI sur votre PC ou un GPU de votre compte cloud, et l’essentiel du travail vidéo passe par MiniMax H3."
          }
        ],
        "items": [
          "Version : 1.3.2, publiée le 23 décembre 2026 ; le dépôt date d’octobre 2026, selon GitHub.",
          "Licences : l’application est sous MIT ; MiniMax H3 relève d’une licence communautaire avec quatre territoires exclus ; certains modèles d’image sont non commerciaux selon le README.",
          "Matériel : une carte NVIDIA avec 24 Go de VRAM est recommandée (16 Go suffisent), ou rendu sur un GPU de votre compte RunPod, Modal ou Comfy Cloud.",
          "Mac : selon le README, le rendu se fait dans le cloud, et la version n’est pas signée avec un Apple Developer ID.",
          "Éditeur : Infinite Variance, studio dirigé par Matthew Hollis ; les conditions citent The Hollis Organization Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur la page du studio, le README, les conditions d’utilisation, la licence H3 de MiniMax et la version 1.3.2. PromptQuorum n’a ni installé, ni exécuté, ni mesuré IV Studio ; qualité des résultats et temps de rendu ne sont pas évalués."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer IV Studio",
        "content": "**Lisez la licence MiniMax H3 avant d’installer, puis vérifiez votre matériel.**",
        "items": [
          "Ce que la page du studio ne met pas en avant : selon le [README](https://github.com/hollisorg/iv-studio#use-it-well) et la [licence](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) de MiniMax, H3 est sous licence dans le monde entier, sauf dans l’UE, au Royaume-Uni, en Corée du Sud et aux États-Unis, où il faut une licence de MiniMax.",
          "Limite connue : le [README](https://github.com/hollisorg/iv-studio#what-you-need) indique que l’application Mac ne rend que dans le cloud et n’a pas été essayée sur le Mac d’une personne, et que les rendus sur GPU Linux ne l’ont pas encore été.",
          "Prudence : les [conditions d’utilisation](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md) acceptées avant le premier rendu H3 interdisent d’utiliser les sorties de H3 pour entraîner d’autres modèles IA et demandent d’indiquer que les publications publiques sont faites avec l’IA.",
          "Alternatives : [LTX Desktop](/fr/power-local-llm/ltx-desktop-review) pour une application LTX gratuite sur Windows, Mac et Linux, [Phosphene](/fr/power-local-llm/phosphene-review) pour un Mac, [ArcReel](/fr/power-local-llm/arcreel-review) pour un espace vidéo piloté par agent.",
          "Ce que cette page apporte : la limite territoriale, les besoins matériels et les réserves de plateforme du README, des conditions et de la licence au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé IV Studio."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "Qu’est-ce que IV Studio ?",
        "content": [
          "**IV Studio est une application de bureau pour réaliser de courts films par IA : vous donnez un visage et une voix à un personnage, écrivez ses plans et montez le résultat dans l’éditeur intégré.** Selon le [README](https://github.com/hollisorg/iv-studio#readme), elle utilise MiniMax H3 via votre propre ComfyUI et liste 22 modèles, sept pour la vidéo et 15 pour les images ; certains tournent gratuitement sur votre PC, les autres passent par votre propre compte Comfy, Higgsfield, fal.ai ou ChatGPT, prix affiché d’abord.",
          "Elle est publiée sous licence MIT sur [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) par Infinite Variance, un studio dirigé par Matthew Hollis. Le dépôt a été créé en octobre 2026 : c’est un projet jeune qui a publié rapidement de nombreuses versions."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**IV Studio se télécharge gratuitement pour Windows, Mac et Linux sur la [page du studio](https://infinitevariance.ai/studio) ou dans la [version GitHub](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "IV-Studio-Setup.exe (environ 180 Mo), signé par Hollis Organization Inc, ou un zip portable"
          },
          {
            "Option": "Mac",
            "Comment l’obtenir": ".dmg pour Apple silicon ou Intel ; rendu dans le cloud ; non signé avec un Apple Developer ID"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "IV-Studio.AppImage (environ 240 Mo) ; exige FUSE"
          },
          {
            "Option": "Prérequis",
            "Comment l’obtenir": "GPU NVIDIA (24 Go de VRAM recommandés), ComfyUI 0.33 ou plus récent, environ 60 Go pour les modèles H3 ; ou un GPU cloud"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "Option": "Conditions d’utilisation",
            "Comment l’obtenir": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "Version examinée : 1.3.2, publiée le 23 décembre 2026 selon la version GitHub, soit la dernière mise à jour amont au moment de la vérification. Sur Mac, l’application doit se trouver dans le dossier Applications pour se mettre à jour seule. Le programme d’installation Windows est signé par l’éditeur ; la version Mac demande Ouvrir quand même dans les Réglages Système."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Chaque point vient du [README](https://github.com/hollisorg/iv-studio#readme) ou de la [page du studio](https://infinitevariance.ai/studio) ; aucun n’a été testé.**"
        ],
        "items": [
          "**Acteurs récurrents.** Les personnages gardent le même visage et la même voix d’un plan à l’autre sur tout un film.",
          "**Nombreux modèles.** Sept modèles vidéo et 15 d’image dans un seul sélecteur ; certains tournent gratuitement sur le PC, d’autres via vos comptes avec le prix affiché d’abord.",
          "**Corriger une partie.** Peindre sur une partie d’une image pour la changer, ou repérer et redessiner des images abîmées d’une vidéo.",
          "**Pilotage par agent.** 254 outils MCP pour Claude Code, Codex ou Hermes, et un chat intégré qui peut utiliser Claude, ChatGPT, des modèles OpenRouter ou Ollama.",
          "**Éditeur, voix, musique.** Un éditeur de montage, la conception de voix et des chansons ; les moteurs musicaux demandent environ 14 Go ou 10 Go de plus.",
          "**Rendu cloud.** RunPod, Modal ou Comfy Cloud, facturés à la seconde par le fournisseur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le README, rien ne quitte votre machine sauf si vous choisissez le cloud.** L’application n’envoie rien sur l’usage sauf si vous activez Help improve IV Studio, qui ne compte que les ouvertures et les rendus ; les retours ne partent qu’au clic sur Envoyer, et elle cherche des mises à jour au démarrage puis toutes les six heures. Le rendu cloud et les comptes de modèles payants envoient vos prompts et fichiers à ces fournisseurs ; les clés API sont stockées chiffrées sur votre PC et ne vont qu’à leur propre service."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. Aucune politique de confidentialité ni mentions légales n’ont été trouvées sur infinitevariance.ai ; le README est la seule déclaration lue sur la confidentialité."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Utilisateurs Windows avec une carte NVIDIA** qui veulent un outil tout-en-un gratuit pour de courts films IA.",
          "**Ceux qui louent un GPU cloud** et gèrent un compte RunPod, Modal ou Comfy Cloud.",
          "**Utilisateurs qui ont vérifié la licence H3** par rapport à leur lieu de résidence, ou qui détiennent une licence de MiniMax."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité et vitesse.** Les extraits d’exemple et les chiffres de coût de la page du studio viennent de l’éditeur ; aucun n’a été reproduit.",
          "**Mac et Linux.** Selon le README, l’application Mac n’a pas été essayée sur le Mac d’une personne et les rendus sur GPU Linux ne l’ont pas été.",
          "**Comportement réseau.** Les déclarations de confidentialité n’ont pas été testées.",
          "**Portée de la licence.** La façon dont l’exclusion territoriale s’applique à un utilisateur ou aux sorties dépend du texte de MiniMax et n’est pas interprétée ici.",
          "**Autres licences de modèles.** Selon le README, Qwen Image 2.1 et les modèles InsightFace sont non commerciaux ; il faut lire chaque licence avant un travail commercial."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[LTX Desktop](/fr/power-local-llm/ltx-desktop-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / Apache-2.0 (application) ; poids des modèles sous conditions séparées",
            "Différence principale": "Application de bureau de Lightricks qui génère de la vidéo avec les modèles LTX"
          },
          {
            "Application": "[Phosphene](/fr/power-local-llm/phosphene-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / MIT, Pro payant en option",
            "Différence principale": "Application Mac de vidéo IA avec son, images, chansons et voix sur Apple silicon"
          },
          {
            "Application": "[ArcReel](/fr/power-local-llm/arcreel-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Espace vidéo avec agent ; les modèles sont des API distantes par défaut"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence actuels sur la page de chaque projet. Aucun n’a été testé face à IV Studio."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "IV Studio est-il gratuit ?",
            "a": "L’application est sous licence MIT et gratuite. Les GPU cloud et comptes de modèles payants (RunPod, Modal, Comfy, Higgsfield, fal.ai) sont facturés par ces fournisseurs ; selon le README, l’application affiche le prix avant un rendu payant."
          },
          {
            "q": "Puis-je utiliser IV Studio sur Mac ?",
            "a": "Selon le README, les copies Mac rendent dans le cloud, car MiniMax H3 exige une carte NVIDIA, et l’application Mac n’est pas signée avec un Apple Developer ID."
          },
          {
            "q": "À quoi dois-je consentir avant le premier rendu ?",
            "a": "IV Studio demande d’accepter une fois ses conditions d’utilisation. Elles portent notamment sur le consentement des personnes réelles, l’interdiction de tout contenu impliquant des mineurs, l’indication que les publications sont faites avec l’IA et l’interdiction d’entraîner d’autres modèles avec les sorties de H3."
          },
          {
            "q": "Mon propre agent de code peut-il la piloter ?",
            "a": "Oui selon le README : un serveur MCP local de 254 outils, avec la commande et un skill pour Claude Code dans Réglages, Agents."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "IV Studio est un studio de films jeune, gratuit et open source qui réunit personnages, vidéo, voix, musique et éditeur, et annonce clairement ses besoins matériels. Les points décisifs sont la licence de son principal modèle vidéo, qui exclut l’UE, le Royaume-Uni, la Corée du Sud et les États-Unis, la carte NVIDIA ou le compte cloud exigé pour chaque rendu, et des versions Mac et Linux que le README dit ne pas avoir essayées sur de vraies machines. Rien n’a été testé ici sur la qualité des résultats. Lisez d’abord la licence H3."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page IV Studio](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[Conditions d’utilisation](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[Licence MiniMax H3](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[Version 1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LTX Desktop](/fr/power-local-llm/ltx-desktop-review) — une application LTX gratuite pour ordinateur.",
          "[Phosphene](/fr/power-local-llm/phosphene-review) — vidéo IA gratuite avec son sur Apple silicon.",
          "[ArcReel](/fr/power-local-llm/arcreel-review) — un espace vidéo piloté par agent.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Image & Video Generation",
    "title": "IV Studio: licencia de vídeo H3 excluye UE, UK y EE. UU.",
    "seoTitle": "IV Studio: licencia de vídeo H3 excluye UE, UK y EE. UU.",
    "intro": "IV Studio es una app de escritorio gratuita con licencia MIT de Infinite Variance para hacer cortometrajes con IA con personajes recurrentes, voces, música y un editor, a través de tu propio ComfyUI. La [página del estudio](https://infinitevariance.ai/studio) destaca lo gratuito y el código abierto. Destaca menos la licencia de su principal modelo de vídeo: según el [README](https://github.com/hollisorg/iv-studio#use-it-well) y la [licencia](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) de MiniMax, MiniMax H3 está licenciado en todo el mundo salvo la UE, el Reino Unido, Corea del Sur y Estados Unidos. Esta reseña se basa en la página del estudio, el README, las condiciones de uso y la versión 1.3.2, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado IV Studio.",
    "metaDescription": "Reseña de IV Studio: estudio de cine con IA gratis (MIT). Su modelo MiniMax H3 excluye UE, Reino Unido, EE. UU. y Corea; Mac solo en la nube.",
    "twitterDescription": "Reseña de IV Studio: estudio de cine con IA gratuito cuyo modelo de vídeo se licencia fuera de la UE, Reino Unido, EE. UU. y Corea del Sur. Hardware, nube y puntos abiertos.",
    "audience": "Cineastas y usuarios de vídeo con IA que quieren saber qué necesita IV Studio, dónde puede usarse su modelo de vídeo, qué es gratis y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de IV Studio",
    "targetKeywords": [
      "reseña iv studio",
      "iv studio infinite variance",
      "licencia minimax h3",
      "estudio de cine con ia comfyui",
      "iv studio mac",
      "estudio de vídeo con ia gratis código abierto"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio (versión 1.3.2, publicada el 23 de diciembre de 2026) es un estudio de cine con IA gratuito y de código abierto que renderiza en tu PC con una tarjeta NVIDIA o en una GPU de tu propia cuenta en la nube.** **Su principal modelo de vídeo, MiniMax H3, tiene una licencia que excluye la UE, el Reino Unido, Corea del Sur y Estados Unidos; léela antes de instalar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Dónde puedo usar el modelo de vídeo de IV Studio?",
        "answer": "Según el README, MiniMax H3 está licenciado en todo el mundo salvo la UE, el Reino Unido, Corea del Sur y Estados Unidos, donde hace falta una licencia de MiniMax. El texto de la licencia de MiniMax cita los mismos cuatro territorios. IV Studio pide aceptar sus condiciones de uso antes del primer render con H3.",
        "bullets": [
          "La app es gratuita con licencia MIT; las GPU en la nube y las cuentas de modelos de pago las factura cada proveedor.",
          "Los planos requieren una tarjeta NVIDIA (se recomiendan 24 GB de VRAM) o una cuenta en la nube, según la página del estudio.",
          "Unos 60 GB de disco para los modelos H3, y ComfyUI 0.33 o posterior en el mismo PC."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es IV Studio?",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "IV Studio es una app de escritorio gratuita que hace cortometrajes con personajes de IA recurrentes, con vídeo, voces, música y editor en un solo lugar."
          },
          {
            "type": "plain-terms",
            "text": "No incluye los modelos: maneja tu propio ComfyUI en tu PC o una GPU de tu cuenta en la nube, y casi todo el trabajo de vídeo usa MiniMax H3."
          }
        ],
        "items": [
          "Versión: 1.3.2, publicada el 23 de diciembre de 2026; el repositorio es de octubre de 2026, según GitHub.",
          "Licencias: la app es MIT; MiniMax H3 tiene una licencia comunitaria con cuatro territorios excluidos; algunos modelos de imagen son no comerciales según el README.",
          "Hardware: se recomienda una NVIDIA con 24 GB de VRAM (16 GB sirven), o renderizar en una GPU de tu cuenta de RunPod, Modal o Comfy Cloud.",
          "Mac: según el README, renderiza en la nube, y la compilación no está firmada con un Apple Developer ID.",
          "Autor: Infinite Variance, un estudio dirigido por Matthew Hollis; las condiciones citan The Hollis Organization Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la página del estudio, el README, las condiciones de uso, la licencia H3 de MiniMax y la versión 1.3.2. PromptQuorum no ha instalado, ejecutado ni medido IV Studio, por lo que no se evalúan la calidad de los resultados ni los tiempos de render."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar IV Studio",
        "content": "**Lee la licencia de MiniMax H3 antes de instalar y luego revisa tu hardware.**",
        "items": [
          "Lo que la página del estudio no destaca: según el [README](https://github.com/hollisorg/iv-studio#use-it-well) y la [licencia](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) de MiniMax, H3 está licenciado en todo el mundo salvo la UE, el Reino Unido, Corea del Sur y Estados Unidos, donde hace falta una licencia de MiniMax.",
          "Límite conocido: el [README](https://github.com/hollisorg/iv-studio#what-you-need) dice que la app de Mac solo renderiza en la nube y no se ha probado en el Mac de una persona, y que los renders en una GPU de Linux tampoco se han probado.",
          "Cuidado: las [condiciones de uso](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md) que aceptas antes del primer render con H3 prohíben usar los resultados de H3 para entrenar otros modelos de IA y piden indicar que las publicaciones públicas se hicieron con IA.",
          "Alternativas: [LTX Desktop](/es/power-local-llm/ltx-desktop-review) como app LTX gratuita para Windows, Mac y Linux, [Phosphene](/es/power-local-llm/phosphene-review) para Mac, [ArcReel](/es/power-local-llm/arcreel-review) como espacio de vídeo con agente.",
          "Lo que añade esta página: el límite territorial, los requisitos de hardware y las reservas de plataforma del README, las condiciones y la licencia en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado IV Studio."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "¿Qué es IV Studio?",
        "content": [
          "**IV Studio es una app de escritorio para hacer cortometrajes con IA: das a un personaje cara y voz, escribes sus planos y montas el resultado en el editor integrado.** Según el [README](https://github.com/hollisorg/iv-studio#readme), usa MiniMax H3 a través de tu propio ComfyUI y lista 22 modelos, siete de vídeo y 15 de imagen; algunos funcionan gratis en tu PC y el resto usa tu propia cuenta de Comfy, Higgsfield, fal.ai o ChatGPT, con el precio a la vista antes.",
          "Se publica con licencia MIT en [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) por Infinite Variance, un estudio dirigido por Matthew Hollis. El repositorio se creó en octubre de 2026, así que es un proyecto joven que ha publicado muchas versiones con rapidez."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**IV Studio se descarga gratis para Windows, Mac y Linux desde la [página del estudio](https://infinitevariance.ai/studio) o la [versión de GitHub](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "IV-Studio-Setup.exe (unos 180 MB), firmado por Hollis Organization Inc, o un zip portátil"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": ".dmg para Apple silicon o Intel; renderiza en la nube; sin firma de Apple Developer ID"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "IV-Studio.AppImage (unos 240 MB); requiere FUSE"
          },
          {
            "Opción": "Requisitos",
            "Cómo conseguirlo": "GPU NVIDIA (24 GB de VRAM recomendados), ComfyUI 0.33 o posterior, unos 60 GB para los modelos H3; o una GPU en la nube"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "Opción": "Condiciones de uso",
            "Cómo conseguirlo": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "Versión revisada: 1.3.2, publicada el 23 de diciembre de 2026 según la versión de GitHub, que es la última actualización del proyecto en el momento de la comprobación. En Mac la app debe estar en la carpeta Aplicaciones para actualizarse sola. El instalador de Windows está firmado por el autor; la compilación de Mac requiere Abrir de todos modos en Ajustes del Sistema."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Todo lo que sigue procede del [README](https://github.com/hollisorg/iv-studio#readme) o de la [página del estudio](https://infinitevariance.ai/studio); nada se ha probado.**"
        ],
        "items": [
          "**Actores recurrentes.** Los personajes mantienen la misma cara y voz de un plano a otro a lo largo de una película.",
          "**Muchos modelos.** Siete modelos de vídeo y 15 de imagen en un solo selector; algunos funcionan gratis en el PC, otros con tus cuentas y el precio a la vista antes.",
          "**Corregir una parte.** Pintar sobre una parte de una imagen para cambiarla, o encontrar y redibujar fotogramas dañados de un vídeo.",
          "**Control por agente.** 254 herramientas MCP para Claude Code, Codex o Hermes, y un chat integrado que puede usar Claude, ChatGPT, modelos de OpenRouter u Ollama.",
          "**Editor, voces, música.** Un editor de línea de tiempo, diseño de voces y canciones; los motores de música necesitan unos 14 GB o 10 GB más de disco.",
          "**Render en la nube.** RunPod, Modal o Comfy Cloud, facturados por segundo por el proveedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, nada sale de tu equipo salvo que elijas la nube.** La app no envía nada sobre el uso salvo que actives Help improve IV Studio, que solo cuenta aperturas y renders; los comentarios solo se envían al pulsar Enviar, y busca actualizaciones al arrancar y cada seis horas. El render en la nube y las cuentas de modelos de pago envían tus prompts y archivos a esos proveedores; las claves de API se guardan cifradas en tu PC y solo van a su propio servicio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. No se encontró política de privacidad ni aviso legal en infinitevariance.ai, por lo que el README es la única declaración de privacidad leída."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Windows con tarjeta NVIDIA** que quieren una herramienta todo en uno gratuita para cortos con IA.",
          "**Quien alquila una GPU en la nube** y gestiona una cuenta de RunPod, Modal o Comfy Cloud.",
          "**Usuarios que comprobaron la licencia de H3** frente a dónde viven, o que tienen una licencia de MiniMax."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad y velocidad.** Los clips de muestra y las cifras de coste de la página del estudio son del autor; ninguno se reprodujo.",
          "**Mac y Linux.** Según el README, la app de Mac no se ha probado en el Mac de una persona ni los renders en GPU de Linux.",
          "**Comportamiento de red.** No se probaron las declaraciones de privacidad.",
          "**Alcance de la licencia.** Cómo se aplica la exclusión territorial a un usuario o a los resultados lo fija el texto de MiniMax y aquí no se interpreta.",
          "**Otras licencias de modelos.** Según el README, Qwen Image 2.1 y los modelos de InsightFace son no comerciales; conviene leer cada licencia antes de trabajar con fines comerciales."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[LTX Desktop](/es/power-local-llm/ltx-desktop-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / Apache-2.0 (app); pesos de modelos con condiciones aparte",
            "Diferencia principal": "App de escritorio de Lightricks que genera vídeo con modelos LTX"
          },
          {
            "App": "[Phosphene](/es/power-local-llm/phosphene-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / MIT, Pro de pago opcional",
            "Diferencia principal": "App de Mac para vídeo con IA con sonido, imágenes, canciones y voz en Apple silicon"
          },
          {
            "App": "[ArcReel](/es/power-local-llm/arcreel-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Espacio de vídeo con agente; los modelos son API remotas por defecto"
          }
        ],
        "note": "Consulta plataformas, precio y licencia actuales en la página de cada proyecto. Ninguno se probó frente a IV Studio."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿IV Studio es gratis?",
            "a": "La app es gratuita con licencia MIT. Las GPU en la nube y las cuentas de modelos de pago como RunPod, Modal, Comfy, Higgsfield o fal.ai las factura cada proveedor; según el README, la app muestra el precio antes de un render de pago."
          },
          {
            "q": "¿Puedo usar IV Studio en un Mac?",
            "a": "Según el README, las copias de Mac renderizan en la nube, porque MiniMax H3 necesita una tarjeta NVIDIA, y la app de Mac no está firmada con un Apple Developer ID."
          },
          {
            "q": "¿Qué acepto antes del primer render?",
            "a": "IV Studio pide aceptar una vez sus condiciones de uso. Incluyen el consentimiento de personas reales, nada que implique a menores, indicar que las publicaciones públicas se hicieron con IA y no entrenar otros modelos de IA con los resultados de H3, entre otras reglas."
          },
          {
            "q": "¿Puede mi propio agente de código manejarla?",
            "a": "Sí según el README: un servidor MCP local con 254 herramientas, con el comando y un skill para Claude Code en Ajustes, Agentes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "IV Studio es un estudio de cine joven, gratuito y de código abierto que reúne personajes, vídeo, voces, música y editor, y es claro con sus necesidades de hardware. Lo decisivo es la licencia de su principal modelo de vídeo, que excluye la UE, el Reino Unido, Corea del Sur y Estados Unidos, la tarjeta NVIDIA o la cuenta en la nube que exige cada render, y unas compilaciones de Mac y Linux que el README dice no haber probado en equipos reales. Aquí no se probó nada sobre la calidad de los resultados. Lee primero la licencia de H3."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de IV Studio](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[Condiciones de uso](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[Licencia de MiniMax H3](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[Versión 1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LTX Desktop](/es/power-local-llm/ltx-desktop-review) — una app LTX gratuita para escritorio.",
          "[Phosphene](/es/power-local-llm/phosphene-review) — vídeo con IA gratis con sonido en Apple silicon.",
          "[ArcReel](/es/power-local-llm/arcreel-review) — un espacio de vídeo con agente.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "IV Studio: licença de vídeo H3 exclui UE, UK e EUA",
    "seoTitle": "IV Studio: licença de vídeo H3 exclui UE, UK e EUA",
    "intro": "O IV Studio é um app de desktop gratuito, com licença MIT, da Infinite Variance para fazer curtas com IA com personagens recorrentes, vozes, música e um editor, usando o seu próprio ComfyUI. A [página do estúdio](https://infinitevariance.ai/studio) destaca o gratuito e o código aberto. Destaca menos a licença do principal modelo de vídeo: segundo o [README](https://github.com/hollisorg/iv-studio#use-it-well) e a [licença](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) da MiniMax, o MiniMax H3 é licenciado no mundo todo, exceto na UE, no Reino Unido, na Coreia do Sul e nos Estados Unidos. Esta análise se baseia na página do estúdio, no README, nos termos de uso e na versão 1.3.2, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o IV Studio.",
    "metaDescription": "Análise do IV Studio: estúdio de cinema com IA grátis (MIT). O modelo de vídeo MiniMax H3 exclui UE, Reino Unido, EUA e Coreia do Sul; Mac só na nuvem.",
    "twitterDescription": "Análise do IV Studio: estúdio de cinema com IA gratuito cujo modelo de vídeo é licenciado fora da UE, Reino Unido, EUA e Coreia do Sul. Hardware, nuvem e pontos em aberto.",
    "audience": "Cineastas e usuários de vídeo com IA que querem saber o que o IV Studio exige, onde o modelo de vídeo pode ser usado, o que é gratuito e quais afirmações as fontes deixam em aberto.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do IV Studio",
    "targetKeywords": [
      "análise iv studio",
      "iv studio infinite variance",
      "licença minimax h3",
      "estúdio de cinema com ia comfyui",
      "iv studio mac",
      "estúdio de vídeo com ia grátis código aberto"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O IV Studio (versão 1.3.2, publicada em 23 de dezembro de 2026) é um estúdio de cinema com IA gratuito e de código aberto que renderiza no seu PC com placa NVIDIA ou em uma GPU da sua própria conta na nuvem.** **O principal modelo de vídeo, MiniMax H3, tem uma licença que exclui a UE, o Reino Unido, a Coreia do Sul e os Estados Unidos; leia-a antes de instalar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Onde posso usar o modelo de vídeo do IV Studio?",
        "answer": "Segundo o README, o MiniMax H3 é licenciado no mundo todo, exceto na UE, no Reino Unido, na Coreia do Sul e nos Estados Unidos, onde é preciso uma licença da MiniMax. O texto da licença da MiniMax cita os mesmos quatro territórios. O IV Studio pede que você aceite seus termos de uso antes da primeira renderização com H3.",
        "bullets": [
          "O app é gratuito, com licença MIT; GPUs na nuvem e contas de modelos pagos são cobradas pelos próprios provedores.",
          "Os planos exigem uma placa NVIDIA (24 GB de VRAM recomendados) ou uma conta na nuvem, segundo a página do estúdio.",
          "Cerca de 60 GB de disco para os modelos H3 e ComfyUI 0.33 ou mais recente no mesmo PC."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o IV Studio?",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O IV Studio é um app de desktop gratuito que faz curtas com personagens de IA recorrentes, com vídeo, vozes, música e editor em um só lugar."
          },
          {
            "type": "plain-terms",
            "text": "Ele não traz os modelos: controla o seu próprio ComfyUI no PC ou uma GPU da sua conta na nuvem, e a maior parte do trabalho de vídeo usa o MiniMax H3."
          }
        ],
        "items": [
          "Versão: 1.3.2, publicada em 23 de dezembro de 2026; o repositório é de outubro de 2026, segundo o GitHub.",
          "Licenças: o app é MIT; o MiniMax H3 tem uma licença comunitária com quatro territórios excluídos; alguns modelos de imagem são não comerciais, segundo o README.",
          "Hardware: recomenda-se uma NVIDIA com 24 GB de VRAM (16 GB funcionam), ou renderizar em uma GPU da sua conta RunPod, Modal ou Comfy Cloud.",
          "Mac: segundo o README, renderiza na nuvem, e a compilação não é assinada com um Apple Developer ID.",
          "Autor: Infinite Variance, um estúdio dirigido por Matthew Hollis; os termos citam The Hollis Organization Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base na página do estúdio, no README, nos termos de uso, na licença H3 da MiniMax e na versão 1.3.2. A PromptQuorum não instalou, executou nem mediu o IV Studio, então a qualidade dos resultados e os tempos de renderização não são avaliados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o IV Studio",
        "content": "**Leia a licença do MiniMax H3 antes de instalar e depois confira o seu hardware.**",
        "items": [
          "O que a página do estúdio não coloca em primeiro plano: segundo o [README](https://github.com/hollisorg/iv-studio#use-it-well) e a [licença](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) da MiniMax, o H3 é licenciado no mundo todo, exceto na UE, no Reino Unido, na Coreia do Sul e nos Estados Unidos, onde é preciso uma licença da MiniMax.",
          "Limite conhecido: o [README](https://github.com/hollisorg/iv-studio#what-you-need) diz que o app para Mac só renderiza na nuvem e não foi testado no Mac de uma pessoa, e que renderizações em GPU Linux também ainda não foram testadas.",
          "Cuidado: os [termos de uso](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md) que você aceita antes da primeira renderização com H3 proíbem usar as saídas do H3 para treinar outros modelos de IA e pedem que publicações públicas sejam identificadas como feitas com IA.",
          "Alternativas: [LTX Desktop](/pt/power-local-llm/ltx-desktop-review) como app LTX gratuito para Windows, Mac e Linux, [Phosphene](/pt/power-local-llm/phosphene-review) para Mac, [ArcReel](/pt/power-local-llm/arcreel-review) como espaço de vídeo com agente.",
          "O que esta página acrescenta: o limite territorial, as exigências de hardware e as ressalvas de plataforma do README, dos termos e da licença em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o IV Studio."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "O que é o IV Studio?",
        "content": [
          "**O IV Studio é um app de desktop para fazer curtas com IA: você dá rosto e voz a um personagem, escreve os planos e monta o resultado no editor integrado.** Segundo o [README](https://github.com/hollisorg/iv-studio#readme), ele usa o MiniMax H3 pelo seu próprio ComfyUI e lista 22 modelos, sete de vídeo e 15 de imagem; alguns rodam de graça no seu PC e os demais usam sua própria conta Comfy, Higgsfield, fal.ai ou ChatGPT, com o preço mostrado antes.",
          "Ele é publicado sob licença MIT em [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) pela Infinite Variance, um estúdio dirigido por Matthew Hollis. O repositório foi criado em outubro de 2026, então é um projeto jovem que lançou muitas versões rapidamente."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O IV Studio é um download gratuito para Windows, Mac e Linux na [página do estúdio](https://infinitevariance.ai/studio) ou na [versão do GitHub](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "IV-Studio-Setup.exe (cerca de 180 MB), assinado pela Hollis Organization Inc, ou um zip portátil"
          },
          {
            "Opção": "Mac",
            "Como obter": ".dmg para Apple silicon ou Intel; renderiza na nuvem; sem assinatura Apple Developer ID"
          },
          {
            "Opção": "Linux",
            "Como obter": "IV-Studio.AppImage (cerca de 240 MB); exige FUSE"
          },
          {
            "Opção": "Requisitos",
            "Como obter": "GPU NVIDIA (24 GB de VRAM recomendados), ComfyUI 0.33 ou mais recente, cerca de 60 GB para os modelos H3; ou uma GPU na nuvem"
          },
          {
            "Opção": "Site",
            "Como obter": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "Opção": "Termos de uso",
            "Como obter": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "Versão analisada: 1.3.2, publicada em 23 de dezembro de 2026 segundo a versão do GitHub, que é a atualização mais recente do projeto na data da verificação. No Mac o app precisa estar na pasta Aplicativos para se atualizar sozinho. O instalador do Windows é assinado pelo autor; a compilação do Mac exige Abrir Mesmo Assim em Ajustes do Sistema."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Tudo abaixo vem do [README](https://github.com/hollisorg/iv-studio#readme) ou da [página do estúdio](https://infinitevariance.ai/studio); nada foi testado.**"
        ],
        "items": [
          "**Atores recorrentes.** Os personagens mantêm o mesmo rosto e a mesma voz de um plano a outro ao longo de um filme.",
          "**Muitos modelos.** Sete modelos de vídeo e 15 de imagem em um só seletor; alguns rodam de graça no PC, outros usam suas contas com o preço mostrado antes.",
          "**Corrigir uma parte.** Pintar sobre uma parte de uma imagem para mudá-la, ou achar e redesenhar quadros quebrados de um vídeo.",
          "**Controle por agente.** 254 ferramentas MCP para Claude Code, Codex ou Hermes, e um chat no app que pode usar Claude, ChatGPT, modelos do OpenRouter ou Ollama.",
          "**Editor, vozes, música.** Um editor de linha do tempo, criação de vozes e músicas; os motores de música exigem cerca de 14 GB ou 10 GB a mais de disco.",
          "**Renderização na nuvem.** RunPod, Modal ou Comfy Cloud, cobrados por segundo pelo provedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, nada sai da sua máquina a menos que você escolha a nuvem.** O app não envia nada sobre o uso, a menos que você ative Help improve IV Studio, que conta apenas aberturas e renderizações; o feedback só é enviado ao clicar em Enviar, e ele verifica atualizações na inicialização e a cada seis horas. A renderização na nuvem e as contas de modelos pagos enviam seus prompts e arquivos a esses provedores; as chaves de API ficam criptografadas no seu PC e vão apenas ao próprio serviço."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. Nenhuma política de privacidade nem aviso legal foi encontrado em infinitevariance.ai, então o README é a única declaração de privacidade lida."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Windows com placa NVIDIA** que querem uma ferramenta completa e gratuita para curtas com IA.",
          "**Quem aluga uma GPU na nuvem** e gerencia uma conta RunPod, Modal ou Comfy Cloud.",
          "**Usuários que conferiram a licença do H3** em relação ao lugar onde vivem, ou que têm uma licença da MiniMax."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade e velocidade.** Os clipes de exemplo e os números de custo da página do estúdio são do autor; nenhum foi reproduzido.",
          "**Mac e Linux.** Segundo o README, o app para Mac não foi testado no Mac de uma pessoa nem as renderizações em GPU Linux.",
          "**Comportamento de rede.** As declarações de privacidade não foram testadas.",
          "**Alcance da licença.** Como a exclusão territorial se aplica a um usuário ou às saídas é definido pelo texto da MiniMax e não é interpretado aqui.",
          "**Outras licenças de modelos.** Segundo o README, Qwen Image 2.1 e os modelos InsightFace são não comerciais; convém ler cada licença antes de trabalho comercial."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[LTX Desktop](/pt/power-local-llm/ltx-desktop-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Gratuito / Apache-2.0 (app); pesos dos modelos sob termos próprios",
            "Principal diferença": "App de desktop da Lightricks que gera vídeo com modelos LTX"
          },
          {
            "App": "[Phosphene](/pt/power-local-llm/phosphene-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Gratuito / MIT, Pro pago opcional",
            "Principal diferença": "App para Mac de vídeo com IA com som, imagens, músicas e fala em Apple silicon"
          },
          {
            "App": "[ArcReel](/pt/power-local-llm/arcreel-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Espaço de vídeo com agente; os modelos são APIs remotas por padrão"
          }
        ],
        "note": "Confira plataformas, preço e licença atuais na página de cada projeto. Nenhum foi testado contra o IV Studio."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O IV Studio é gratuito?",
            "a": "O app é gratuito, com licença MIT. GPUs na nuvem e contas de modelos pagos como RunPod, Modal, Comfy, Higgsfield ou fal.ai são cobradas por esses provedores; segundo o README, o app mostra o preço antes de uma renderização paga."
          },
          {
            "q": "Posso usar o IV Studio em um Mac?",
            "a": "Segundo o README, as cópias para Mac renderizam na nuvem, porque o MiniMax H3 precisa de uma placa NVIDIA, e o app para Mac não é assinado com um Apple Developer ID."
          },
          {
            "q": "Com o que concordo antes da primeira renderização?",
            "a": "O IV Studio pede que você aceite uma vez seus termos de uso. Eles tratam, entre outras regras, do consentimento de pessoas reais, de nada que envolva menores, de identificar publicações públicas como feitas com IA e de não treinar outros modelos de IA com as saídas do H3."
          },
          {
            "q": "Meu próprio agente de código pode controlá-lo?",
            "a": "Sim, segundo o README: um servidor MCP local com 254 ferramentas, com o comando e um skill para Claude Code em Configurações, Agentes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O IV Studio é um estúdio de cinema jovem, gratuito e de código aberto que reúne personagens, vídeo, vozes, música e editor, e é claro sobre as exigências de hardware. O decisivo é a licença do principal modelo de vídeo, que exclui a UE, o Reino Unido, a Coreia do Sul e os Estados Unidos, a placa NVIDIA ou a conta na nuvem exigida em cada renderização e as compilações para Mac e Linux que o README diz não terem sido testadas em máquinas reais. Nada sobre a qualidade dos resultados foi testado aqui. Leia primeiro a licença do H3."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do IV Studio](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[Termos de uso](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[Licença do MiniMax H3](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[Versão 1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[LTX Desktop](/pt/power-local-llm/ltx-desktop-review) — um app LTX gratuito para desktop.",
          "[Phosphene](/pt/power-local-llm/phosphene-review) — vídeo com IA grátis com som em Apple silicon.",
          "[ArcReel](/pt/power-local-llm/arcreel-review) — um espaço de vídeo com agente.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "IV Studio：H3動画ライセンスはEU・英・米・韓国が対象外",
    "seoTitle": "IV Studio：H3動画ライセンスはEU・英・米・韓国が対象外",
    "intro": "IV Studioは、Infinite Varianceが公開するMITライセンスの無料デスクトップアプリで、同じキャラクターが登場するAI短編映画を、声や音楽、編集機能と一緒に、自分のComfyUI経由で作れます。[スタジオのページ](https://infinitevariance.ai/studio)は「無料でオープンソース」を前面に出していますが、主力の動画モデルのライセンスは目立ちません。[README](https://github.com/hollisorg/iv-studio#use-it-well)とMiniMax自身の[ライセンス](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)によると、MiniMax H3はEU、英国、韓国、米国を除く世界で許諾されています。このレビューは、スタジオのページ、README、利用規約、リリース1.3.2を2026年12月25日に確認した内容に基づきます。PromptQuorumはIV Studioをインストールしても試用してもいません。",
    "metaDescription": "IV Studioレビュー：無料のMITライセンスAI映画スタジオ。動画モデルMiniMax H3はEU・英国・米国・韓国が対象外で、Macのレンダリングはクラウド。",
    "twitterDescription": "IV Studioレビュー：動画モデルがEU・英国・米国・韓国の外でのみ許諾される無料のAI映画スタジオ。必要な環境、クラウド、未確認点。",
    "audience": "IV Studioに必要な環境、主力の動画モデルを使える地域、無料の範囲、情報源では確認できない主張を知りたい映像制作者やAI動画の利用者。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "IV Studio レビュー",
    "targetKeywords": [
      "iv studio レビュー",
      "iv studio infinite variance",
      "minimax h3 ライセンス",
      "ai 映画 スタジオ comfyui",
      "iv studio mac",
      "無料 ai 動画 オープンソース"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio（バージョン1.3.2、2026年12月23日公開）は、NVIDIA搭載のPC、または自分のクラウドアカウントのGPUでレンダリングする、無料のオープンソースのAI映画スタジオです。** **主力の動画モデルMiniMax H3のライセンスはEU、英国、韓国、米国を除外しているため、インストール前に確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "IV Studioの動画モデルはどこで使えますか？",
        "answer": "READMEによると、MiniMax H3はEU、英国、韓国、米国を除く世界で許諾されており、これらの地域で使うにはMiniMaxのライセンスが必要です。MiniMaxのライセンス本文も同じ4地域を挙げています。IV Studioは最初のH3レンダリングの前に利用規約への同意を求めます。",
        "bullets": [
          "アプリはMITライセンスで無料です。クラウドGPUや有料モデルのアカウントは各提供元が課金します。",
          "スタジオのページによると、ショットにはNVIDIAのグラフィックスカード（VRAM 24 GB推奨）かクラウドアカウントが必要です。",
          "H3モデルに約60 GBのディスク容量が必要で、同じPCでComfyUI 0.33以降が動いている必要があります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "IV Studioとは",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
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
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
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
            "text": "IV Studioは、同じAIキャラクターが登場する短編映画を、動画・声・音楽・編集機能をまとめて作れる無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "モデルは同梱せず、PC上の自分のComfyUIまたは自分のクラウドアカウントのGPUを操作し、動画の大半はMiniMax H3で動きます。"
          }
        ],
        "items": [
          "バージョン：1.3.2（2026年12月23日公開）。GitHubによるとリポジトリは2026年10月に作成されました。",
          "ライセンス：アプリはMIT、MiniMax H3は4地域を除外するコミュニティライセンス、READMEによると一部の画像モデルは非商用です。",
          "ハードウェア：VRAM 24 GBのNVIDIAカードを推奨（16 GBでも動作）。または自分のRunPod、Modal、Comfy CloudアカウントのGPUでレンダリングします。",
          "Mac：READMEによると、レンダリングはクラウドで行い、ビルドにはApple Developer IDの署名がありません。",
          "提供元：Matthew Hollis氏が運営するスタジオInfinite Variance。規約にはThe Hollis Organization Inc.と記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "スタジオのページ、README、利用規約、MiniMaxのH3ライセンス、リリース1.3.2に基づきます。PromptQuorumはIV Studioをインストール・実行・計測していないため、出力品質とレンダリング時間は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "IV Studioをインストールする前に",
        "content": "**インストール前にMiniMax H3のライセンスを読み、そのあとでハードウェアを確認してください。**",
        "items": [
          "スタジオのページが前面に出していない点：[README](https://github.com/hollisorg/iv-studio#use-it-well)とMiniMaxの[ライセンス](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)によると、H3はEU、英国、韓国、米国を除く世界で許諾され、これらの地域ではMiniMaxのライセンスが必要です。",
          "既知の制限：[README](https://github.com/hollisorg/iv-studio#what-you-need)によると、Mac版はクラウドでのみレンダリングし、実際のMacではまだ試されていません。LinuxのGPUでのレンダリングもまだ試されていません。",
          "注意点：最初のH3レンダリング前に同意する[利用規約](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)は、H3の出力で他のAIモデルを学習することを禁じ、公開する投稿にAI製作と明記するよう求めています。",
          "代替候補：Windows・Mac・Linuxで使える無料のLTX動画アプリ[LTX Desktop](/ja/power-local-llm/ltx-desktop-review)、Mac向けの[Phosphene](/ja/power-local-llm/phosphene-review)、エージェント駆動の動画ワークスペース[ArcReel](/ja/power-local-llm/arcreel-review)。",
          "このページで分かること：README、利用規約、ライセンスにある地域制限、必要な環境、プラットフォームの注意点を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはIV Studioをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "IV Studioとは",
        "content": [
          "**IV Studioは、AIで短編映画を作るデスクトップアプリです。キャラクターに顔と声を与え、ショットを書き、内蔵のエディターで編集します。** [README](https://github.com/hollisorg/iv-studio#readme)によると、自分のComfyUI経由でMiniMax H3を使い、動画7種・画像15種の計22モデルを一覧にしています。一部はPC上で無料で動き、残りは自分のComfy、Higgsfield、fal.ai、ChatGPTのアカウントを使い、価格が先に表示されます。",
          "MITライセンスで[hollisorg/iv-studio](https://github.com/hollisorg/iv-studio)に公開されており、提供元はMatthew Hollis氏が運営するInfinite Varianceです。リポジトリは2026年10月に作成された新しいプロジェクトで、短期間に多くのバージョンを出しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**IV StudioはWindows、Mac、Linux向けに[スタジオのページ](https://infinitevariance.ai/studio)または[GitHubのリリース](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)から無料でダウンロードできます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "IV-Studio-Setup.exe（約180 MB、Hollis Organization Incの署名付き）またはポータブルzip"
          },
          {
            "項目": "Mac",
            "入手方法": "Apple silicon／Intel向け.dmg。レンダリングはクラウド。Apple Developer IDの署名なし"
          },
          {
            "項目": "Linux",
            "入手方法": "IV-Studio.AppImage（約240 MB）。FUSEが必要"
          },
          {
            "項目": "必要環境",
            "入手方法": "NVIDIA GPU（VRAM 24 GB推奨）、ComfyUI 0.33以降、H3モデル用に約60 GB。またはクラウドGPU"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/hollisorg/iv-studio)（MIT）"
          },
          {
            "項目": "利用規約",
            "入手方法": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "確認したバージョン：1.3.2。GitHubのリリースによると2026年12月23日公開で、確認時点で最新のアップストリーム更新です。Macでは自動更新のためにアプリを「アプリケーション」フォルダーに置く必要があります。Windows版インストーラーは提供元の署名付きで、Mac版はシステム設定で「このまま開く」が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下はすべて[README](https://github.com/hollisorg/iv-studio#readme)または[スタジオのページ](https://infinitevariance.ai/studio)の記載で、いずれも試していません。**"
        ],
        "items": [
          "**繰り返し登場するキャラクター。** 映画全体を通して、ショットが変わっても同じ顔と声を保ちます。",
          "**多数のモデル。** 動画7種と画像15種を1つの選択画面に集約。PC上で無料のものと、自分のアカウントを使い価格が先に出るものがあります。",
          "**一部だけ直す。** 画像の一部をなぞって変更したり、動画の壊れたフレームを見つけて描き直したりできます。",
          "**エージェント操作。** Claude Code、Codex、Hermes向けのMCPツール254個と、Claude、ChatGPT、OpenRouterのモデル、Ollamaを使えるアプリ内チャット。",
          "**エディター、声、音楽。** タイムライン編集、声の作成、楽曲。音楽エンジンには追加で約14 GBまたは10 GBのディスクが必要です。",
          "**クラウドレンダリング。** RunPod、Modal、Comfy Cloudを提供元が秒単位で課金します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEによると、クラウドを選ばない限りデータはお使いのマシンの外に出ません。** 「Help improve IV Studio」をオンにしない限り利用状況は送られず、オンにしても起動とレンダリングの回数だけです。フィードバックは送信ボタンを押したときだけ送られ、アップデートは起動時と6時間ごとに確認します。クラウドレンダリングや有料モデルのアカウントでは、プロンプトやファイルがそれらの提供元に送られます。APIキーはPC上で暗号化して保存され、対応するサービスにのみ送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べていません。infinitevariance.aiではプライバシーポリシーも運営者情報のページも見つからず、READMEが読めた唯一のプライバシーに関する記述です。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**NVIDIAカード搭載のWindowsユーザー**で、AI短編映画を作れる無料のオールインワンツールを探している方。",
          "**クラウドGPUを借りる人**で、RunPod、Modal、Comfy Cloudのアカウントを管理できる方。",
          "**H3のライセンスを自分の居住地に照らして確認した人**、またはMiniMaxのライセンスを持つ方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**出力品質と速度。** スタジオのページのサンプル動画やコストの数値は提供元のもので、再現していません。",
          "**MacとLinux。** READMEによると、Mac版は実際のMacで、LinuxのGPUレンダリングもまだ試されていません。",
          "**ネットワークの挙動。** プライバシーに関する説明は検証していません。",
          "**ライセンスの適用範囲。** 地域の除外が特定の利用者や出力にどう適用されるかはMiniMaxのライセンス本文で決まり、ここでは解釈しません。",
          "**他のモデルのライセンス。** READMEによると、Qwen Image 2.1とInsightFaceのモデルは非商用です。商用利用の前に各ライセンスを読む必要があります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LTX Desktop](/ja/power-local-llm/ltx-desktop-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格／ライセンス": "無料／Apache-2.0（アプリ）。モデルの重みは別条件",
            "主な違い": "LightricksのデスクトップアプリでLTXモデルによる動画生成"
          },
          {
            "アプリ": "[Phosphene](/ja/power-local-llm/phosphene-review)",
            "対応OS": "Mac",
            "価格／ライセンス": "無料／MIT、有料Proは任意",
            "主な違い": "Apple siliconで音・画像・楽曲・音声付きAI動画を作るMacアプリ"
          },
          {
            "アプリ": "[ArcReel](/ja/power-local-llm/arcreel-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "エージェント付きの動画ワークスペース。モデルは既定でリモートAPI"
          }
        ],
        "note": "最新の対応OS、価格、ライセンスは各プロジェクトの公式ページで確認してください。いずれもIV Studioとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "IV Studioは無料ですか？",
            "a": "アプリはMITライセンスで無料です。RunPod、Modal、Comfy、Higgsfield、fal.aiなどのクラウドGPUや有料モデルのアカウントは各提供元が課金し、READMEによるとアプリは有料レンダリングの前に価格を表示します。"
          },
          {
            "q": "MacでIV Studioを使えますか？",
            "a": "READMEによると、MiniMax H3にはNVIDIAカードが必要なため、Mac版はクラウドでレンダリングします。またMac版にはApple Developer IDの署名がありません。"
          },
          {
            "q": "最初のレンダリング前に何に同意しますか？",
            "a": "IV Studioは利用規約への同意を一度求めます。実在の人物の同意、未成年者を巻き込まないこと、公開時のAI製作の明記、H3の出力で他のAIモデルを学習しないことなどが含まれます。"
          },
          {
            "q": "自分のコーディングエージェントから操作できますか？",
            "a": "READMEによると可能です。254個のツールを持つローカルMCPサーバーがあり、設定のエージェントにClaude Code用のコマンドとスキルがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "IV Studioは、キャラクター、動画、声、音楽、編集機能をまとめた、無料でオープンソースの新しい映画スタジオで、必要な環境を率直に示しています。判断の要点は、EU・英国・韓国・米国を除外する主力動画モデルのライセンス、どのレンダリングにも必要なNVIDIAカードかクラウドアカウント、READMEが実機で試していないと述べるMac版とLinux版です。出力品質はここでは検証していません。まずH3のライセンスを読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[IV Studioのページ](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[利用規約](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[MiniMax H3ライセンス](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[リリース1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LTX Desktop](/ja/power-local-llm/ltx-desktop-review) — デスクトップ向けの無料LTX動画アプリ。",
          "[Phosphene](/ja/power-local-llm/phosphene-review) — Apple siliconで使える無料のAI動画。",
          "[ArcReel](/ja/power-local-llm/arcreel-review) — エージェント駆動の動画ワークスペース。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "theme": "Image & Video Generation",
    "title": "IV Studio：H3 视频许可排除欧盟、英美和韩国",
    "seoTitle": "IV Studio：H3 视频许可排除欧盟、英美和韩国",
    "intro": "IV Studio 是 Infinite Variance 推出的免费 MIT 许可桌面应用，可通过你自己的 ComfyUI 制作带有固定角色、声音、音乐和剪辑器的 AI 短片。[工作室页面](https://infinitevariance.ai/studio)主打免费和开源，对其主力视频模型的许可着墨较少：据 [README](https://github.com/hollisorg/iv-studio#use-it-well)和 MiniMax 自己的[许可](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)，MiniMax H3 的授权范围是全球，但不含欧盟、英国、韩国和美国。本评测依据工作室页面、README、使用条款和 1.3.2 版本，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试过 IV Studio。",
    "metaDescription": "IV Studio 评测：免费 MIT 许可 AI 电影工作室，视频模型 MiniMax H3 不含欧盟、英美和韩国；Mac 只能云端渲染。",
    "twitterDescription": "IV Studio 评测：免费 AI 电影工作室，视频模型的授权不含欧盟、英国、美国和韩国。硬件要求、云端选项和未证实之处。",
    "audience": "想了解 IV Studio 需要什么、主力视频模型可在哪里使用、哪些免费，以及哪些说法尚无法证实的影视创作者和 AI 视频用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "IV Studio 评测",
    "targetKeywords": [
      "iv studio 评测",
      "iv studio infinite variance",
      "minimax h3 许可",
      "ai 电影工作室 comfyui",
      "iv studio mac",
      "免费 ai 视频 开源"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio（1.3.2 版，2026年12月23日发布）是一款免费开源的 AI 电影工作室，在装有 NVIDIA 显卡的电脑上渲染，或使用你自己云账户里的 GPU。** **其主力视频模型 MiniMax H3 的许可不含欧盟、英国、韩国和美国，安装前请先阅读。**",
    "quickAnswerTop": {
      "zh": {
        "question": "IV Studio 的视频模型可以在哪里使用？",
        "answer": "据 README，MiniMax H3 的授权范围是全球，但不含欧盟、英国、韩国和美国，在这些地区使用需要 MiniMax 的许可。MiniMax 的许可文本列出了相同的四个地区。IV Studio 要求在首次 H3 渲染前接受其使用条款。",
        "bullets": [
          "应用为 MIT 许可且免费；云端 GPU 和付费模型账户由各自的提供方收费。",
          "据工作室页面，镜头渲染需要 NVIDIA 显卡（建议 24 GB 显存）或云账户。",
          "H3 模型约需 60 GB 磁盘空间，同一台电脑上还要运行 ComfyUI 0.33 或更高版本。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 IV Studio？",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "IV Studio 是一款免费桌面应用，用固定的 AI 角色制作短片，把视频、声音、音乐和剪辑器放在一处。"
          },
          {
            "type": "plain-terms",
            "text": "它不附带模型，而是控制你电脑上的 ComfyUI 或你自己云账户里的 GPU，大部分视频工作基于 MiniMax H3。"
          }
        ],
        "items": [
          "版本：1.3.2，2026年12月23日发布；据 GitHub，仓库创建于 2026年10月。",
          "许可：应用为 MIT；MiniMax H3 采用排除四个地区的社区许可；据 README，部分图像模型为非商业许可。",
          "硬件：建议 24 GB 显存的 NVIDIA 显卡（16 GB 也可），或在你自己的 RunPod、Modal 或 Comfy Cloud 账户里的 GPU 上渲染。",
          "Mac：据 README，云端渲染，且安装包没有 Apple Developer ID 签名。",
          "开发方：Infinite Variance，由 Matthew Hollis 运营；条款中出现的主体是 The Hollis Organization Inc.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据工作室页面、README、使用条款、MiniMax 的 H3 许可和 1.3.2 版本。PromptQuorum 未安装、运行或测量过 IV Studio，因此未评估输出质量和渲染时间。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 IV Studio 之前",
        "content": "**安装前先阅读 MiniMax H3 许可，再核对你的硬件。**",
        "items": [
          "工作室页面没有突出的一点：据 [README](https://github.com/hollisorg/iv-studio#use-it-well)和 MiniMax 的[许可](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)，H3 的授权范围是全球，但不含欧盟、英国、韩国和美国，在这些地区使用需要 MiniMax 的许可。",
          "已知限制：据 [README](https://github.com/hollisorg/iv-studio#what-you-need)，Mac 版只能云端渲染，尚未在真实用户的 Mac 上试过；Linux GPU 上的渲染也尚未试过。",
          "注意：首次 H3 渲染前要接受的[使用条款](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)禁止用 H3 的输出训练其他 AI 模型，并要求公开发布的内容标明由 AI 制作。",
          "替代方案：Windows、Mac、Linux 通用的免费 LTX 视频应用 [LTX Desktop](/zh/power-local-llm/ltx-desktop-review)，Mac 专用的 [Phosphene](/zh/power-local-llm/phosphene-review)，由代理驱动的视频工作区 [ArcReel](/zh/power-local-llm/arcreel-review)。",
          "本页补充：把 README、条款和许可中的地区限制、硬件要求和平台注意事项汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 IV Studio。"
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "什么是 IV Studio？",
        "content": [
          "**IV Studio 是一款用 AI 制作短片的桌面应用：为角色设定脸和声音，写好镜头，再在内置剪辑器里剪辑成片。** 据 [README](https://github.com/hollisorg/iv-studio#readme)，它通过你自己的 ComfyUI 使用 MiniMax H3，列出 22 个模型，其中 7 个用于视频、15 个用于图片；一部分可在你的电脑上免费运行，其余使用你自己的 Comfy、Higgsfield、fal.ai 或 ChatGPT 账户，并先显示价格。",
          "它以 MIT 许可发布在 [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio)，开发方是由 Matthew Hollis 运营的工作室 Infinite Variance。仓库创建于 2026年10月，是个年轻的项目，短时间内发布了很多版本。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**IV Studio 可从[工作室页面](https://infinitevariance.ai/studio)或 [GitHub 发布页](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)免费下载 Windows、Mac 和 Linux 版。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "IV-Studio-Setup.exe（约 180 MB），由 Hollis Organization Inc 签名，或便携 zip"
          },
          {
            "项目": "Mac",
            "获取方式": "Apple 芯片或 Intel 的 .dmg；云端渲染；没有 Apple Developer ID 签名"
          },
          {
            "项目": "Linux",
            "获取方式": "IV-Studio.AppImage（约 240 MB）；需要 FUSE"
          },
          {
            "项目": "要求",
            "获取方式": "NVIDIA GPU（建议 24 GB 显存）、ComfyUI 0.33 或更高、H3 模型约 60 GB；或使用云端 GPU"
          },
          {
            "项目": "网站",
            "获取方式": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/hollisorg/iv-studio)（MIT）"
          },
          {
            "项目": "使用条款",
            "获取方式": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "评测版本：1.3.2，据 GitHub 发布页于 2026年12月23日发布，是检查时的最新上游更新。在 Mac 上应用需要放在“应用程序”文件夹才能自动更新。Windows 安装包由开发方签名，Mac 版需要在系统设置里选择“仍要打开”。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下内容均来自 [README](https://github.com/hollisorg/iv-studio#readme) 或[工作室页面](https://infinitevariance.ai/studio)，均未经测试。**"
        ],
        "items": [
          "**固定角色。** 角色在整部影片的各个镜头中保持同一张脸和同一个声音。",
          "**多种模型。** 7 个视频模型和 15 个图片模型集中在一个选择器里；有的在电脑上免费运行，有的使用你自己的账户并先显示价格。",
          "**只改一部分。** 涂抹图片的某一部分来修改，或找出视频里损坏的帧并重绘。",
          "**代理控制。** 为 Claude Code、Codex 或 Hermes 提供 254 个 MCP 工具，应用内聊天可使用 Claude、ChatGPT、OpenRouter 模型或 Ollama。",
          "**剪辑器、声音、音乐。** 时间线剪辑器、声音设计和歌曲；音乐引擎另需约 14 GB 或 10 GB 磁盘空间。",
          "**云端渲染。** RunPod、Modal 或 Comfy Cloud，由提供方按秒计费。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 README，除非你选择云端，否则数据不会离开你的电脑。** 除非你打开“Help improve IV Studio”，应用不会发送任何使用情况，打开后也只统计启动和渲染次数；反馈只在你点击发送时才会发出；应用在启动时和每六小时检查一次更新。云端渲染和付费模型账户会把你的提示词和文件发给这些提供方；API 密钥加密保存在你的电脑上，只发送给对应的服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发方的说明，不是审计结果。PromptQuorum 未检查网络流量。在 infinitevariance.ai 上没有找到隐私政策或运营者信息页面，README 是读到的唯一隐私说明。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用 NVIDIA 显卡的 Windows 用户**，想要免费的一体化 AI 短片工具。",
          "**愿意租用云端 GPU 的人**，能管理 RunPod、Modal 或 Comfy Cloud 账户。",
          "**已根据所在地核对过 H3 许可的用户**，或持有 MiniMax 许可的用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**输出质量和速度。** 工作室页面上的示例视频和成本数字均为开发方提供，未经复现。",
          "**Mac 和 Linux。** 据 README，Mac 版尚未在真实 Mac 上试过，Linux GPU 渲染也尚未试过。",
          "**网络行为。** 隐私方面的说明未经测试。",
          "**许可适用范围。** 地区排除如何适用于具体用户或输出，由 MiniMax 的许可文本决定，本文不作解释。",
          "**其他模型的许可。** 据 README，Qwen Image 2.1 和 InsightFace 模型为非商业；用于商业工作前应阅读各自的许可。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LTX Desktop](/zh/power-local-llm/ltx-desktop-review)",
            "平台": "Windows、Mac、Linux",
            "价格／许可证": "免费／Apache-2.0（应用）；模型权重另有条款",
            "主要区别": "Lightricks 的桌面应用，使用 LTX 模型生成视频"
          },
          {
            "应用": "[Phosphene](/zh/power-local-llm/phosphene-review)",
            "平台": "Mac",
            "价格／许可证": "免费／MIT，可选付费 Pro",
            "主要区别": "在 Apple 芯片上制作带声音、图片、歌曲和语音的 AI 视频的 Mac 应用"
          },
          {
            "应用": "[ArcReel](/zh/power-local-llm/arcreel-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "带代理的视频工作区；模型默认为远程 API"
          }
        ],
        "note": "请在各项目官网核对最新的平台、价格和许可证。以上均未与 IV Studio 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "IV Studio 免费吗？",
            "a": "应用为 MIT 许可且免费。RunPod、Modal、Comfy、Higgsfield、fal.ai 等云端 GPU 和付费模型账户由各提供方收费；据 README，应用会在付费渲染前显示价格。"
          },
          {
            "q": "IV Studio 能在 Mac 上用吗？",
            "a": "据 README，由于 MiniMax H3 需要 NVIDIA 显卡，Mac 版在云端渲染，并且 Mac 版没有 Apple Developer ID 签名。"
          },
          {
            "q": "首次渲染前我要同意什么？",
            "a": "IV Studio 会要求你同意一次使用条款，内容包括真实人物的同意、不得涉及未成年人、公开发布时标明由 AI 制作、不得用 H3 的输出训练其他 AI 模型等。"
          },
          {
            "q": "我自己的编码代理能操作它吗？",
            "a": "据 README 可以：本地 MCP 服务器提供 254 个工具，设置的“代理”页有 Claude Code 的命令和技能。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "IV Studio 是一款年轻、免费、开源的电影工作室，把角色、视频、声音、音乐和剪辑器放在一起，并且明确说明了硬件要求。关键点在于：其主力视频模型的许可不含欧盟、英国、韩国和美国；每次渲染都需要 NVIDIA 显卡或云账户；以及 README 称尚未在真实设备上试过的 Mac 和 Linux 版本。本文未测试输出质量。请先阅读 H3 许可。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[IV Studio 页面](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[使用条款](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[MiniMax H3 许可](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[1.3.2 发布页](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LTX Desktop](/zh/power-local-llm/ltx-desktop-review) — 面向桌面的免费 LTX 视频应用。",
          "[Phosphene](/zh/power-local-llm/phosphene-review) — Apple 芯片上带声音的免费 AI 视频。",
          "[ArcReel](/zh/power-local-llm/arcreel-review) — 由代理驱动的视频工作区。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "theme": "Image & Video Generation",
    "title": "IV Studio: ترخيص H3 يستثني أوروبا وبريطانيا وأمريكا وكوريا",
    "seoTitle": "IV Studio: ترخيص H3 يستثني أوروبا وبريطانيا وأمريكا وكوريا",
    "intro": "IV Studio تطبيق سطح مكتب مجاني بترخيص MIT من Infinite Variance لصناعة أفلام قصيرة بالذكاء الاصطناعي بشخصيات متكررة وأصوات وموسيقى ومحرّر، عبر ComfyUI الخاص بك. تبرز [صفحة الاستوديو](https://infinitevariance.ai/studio) أنه مجاني ومفتوح المصدر، وتبرز أقل ترخيص نموذج الفيديو الرئيسي: بحسب [README](https://github.com/hollisorg/iv-studio#use-it-well) و[ترخيص](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) MiniMax نفسها، ترخيص MiniMax H3 ساري عالميًا باستثناء الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية والولايات المتحدة. تستند هذه المراجعة إلى صفحة الاستوديو وREADME وشروط الاستخدام والإصدار 1.3.2 كما اطُّلع عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت IV Studio أو اختباره.",
    "metaDescription": "مراجعة IV Studio: استوديو أفلام مجاني بترخيص MIT. نموذج الفيديو MiniMax H3 يستثني أوروبا وبريطانيا وأمريكا وكوريا الجنوبية، وماك يعرض في السحابة فقط.",
    "twitterDescription": "مراجعة IV Studio: استوديو أفلام مجاني نموذج الفيديو فيه مرخّص خارج الاتحاد الأوروبي وبريطانيا وأمريكا وكوريا الجنوبية. المتطلبات والسحابة والنقاط المفتوحة.",
    "audience": "صنّاع الأفلام ومستخدمو فيديو الذكاء الاصطناعي الذين يريدون معرفة ما يحتاجه IV Studio، وأين يمكن استخدام نموذج الفيديو، وما المجاني، وأي ادعاءات تتركها المصادر دون تأكيد.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة IV Studio",
    "targetKeywords": [
      "مراجعة iv studio",
      "iv studio infinite variance",
      "ترخيص minimax h3",
      "استوديو أفلام بالذكاء الاصطناعي comfyui",
      "iv studio mac",
      "استوديو فيديو ذكاء اصطناعي مجاني مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio (الإصدار 1.3.2، نُشر في 23 ديسمبر 2026) استوديو أفلام مجاني ومفتوح المصدر بالذكاء الاصطناعي يعرض على جهازك ببطاقة NVIDIA أو على معالج رسوميات في حسابك السحابي الخاص.** **نموذج الفيديو الرئيسي MiniMax H3 له ترخيص يستثني الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية والولايات المتحدة، فاقرأه قبل التثبيت.**",
    "quickAnswerTop": {
      "ar": {
        "question": "أين يمكنني استخدام نموذج الفيديو في IV Studio؟",
        "answer": "يقول README إن ترخيص MiniMax H3 ساري عالميًا باستثناء الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية والولايات المتحدة، وإن الاستخدام هناك يحتاج إلى ترخيص من MiniMax. ويذكر نص ترخيص MiniMax المناطق الأربع نفسها. ويطلب IV Studio قبول شروط استخدامه قبل أول عرض بنموذج H3.",
        "bullets": [
          "التطبيق مجاني بترخيص MIT؛ وتحاسب الجهات المزوّدة على معالجات الرسوميات السحابية وحسابات النماذج المدفوعة.",
          "بحسب صفحة الاستوديو تحتاج اللقطات إلى بطاقة رسوميات NVIDIA (يُنصح بذاكرة 24 غيغابايت) أو إلى حساب سحابي.",
          "نحو 60 غيغابايت من المساحة لنماذج H3، وComfyUI بالإصدار 0.33 أو أحدث على الجهاز نفسه."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو IV Studio؟",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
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
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "قراءة ذات صلة",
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
            "text": "IV Studio تطبيق سطح مكتب مجاني يصنع أفلامًا قصيرة بشخصيات ذكاء اصطناعي متكررة، مع الفيديو والأصوات والموسيقى والمحرّر في مكان واحد."
          },
          {
            "type": "plain-terms",
            "text": "لا يأتي بالنماذج، بل يشغّل ComfyUI الخاص بك على جهازك أو معالج رسوميات في حسابك السحابي، ومعظم عمل الفيديو يعتمد على MiniMax H3."
          }
        ],
        "items": [
          "الإصدار: 1.3.2، نُشر في 23 ديسمبر 2026؛ ومستودع الشيفرة أُنشئ في أكتوبر 2026 بحسب GitHub.",
          "التراخيص: التطبيق بترخيص MIT؛ وMiniMax H3 بترخيص مجتمعي يستثني أربع مناطق؛ وبعض نماذج الصور غير تجارية بحسب README.",
          "العتاد: يُنصح ببطاقة NVIDIA بذاكرة 24 غيغابايت (و16 غيغابايت تعمل)، أو العرض على معالج رسوميات في حساب RunPod أو Modal أو Comfy Cloud الخاص بك.",
          "ماك: بحسب README يعرض سحابيًا، والإصدار غير موقّع بمعرّف Apple Developer.",
          "المطوّر: Infinite Variance، استوديو يديره Matthew Hollis؛ وتذكر الشروط The Hollis Organization Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحة الاستوديو وREADME وشروط الاستخدام وترخيص H3 من MiniMax والإصدار 1.3.2. لم تثبّت PromptQuorum تطبيق IV Studio ولم تشغّله ولم تقِسه، لذا لم تُقيَّم جودة المخرجات ولا أزمنة العرض."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت IV Studio",
        "content": "**اقرأ ترخيص MiniMax H3 قبل التثبيت، ثم افحص عتادك.**",
        "items": [
          "ما لا تبرزه صفحة الاستوديو: بحسب [README](https://github.com/hollisorg/iv-studio#use-it-well) و[ترخيص](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) MiniMax، ترخيص H3 ساري عالميًا باستثناء الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية والولايات المتحدة، والاستخدام هناك يحتاج إلى ترخيص من MiniMax.",
          "قيد معروف: يقول [README](https://github.com/hollisorg/iv-studio#what-you-need) إن تطبيق ماك يعرض سحابيًا فقط ولم يُجرَّب على جهاز ماك لشخص حقيقي، وإن العرض على معالج رسوميات لينكس لم يُجرَّب بعد.",
          "احذر: تمنع [شروط الاستخدام](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md) التي تقبلها قبل أول عرض بنموذج H3 استخدام مخرجات H3 لتدريب نماذج ذكاء اصطناعي أخرى، وتطلب الإشارة إلى أن المنشورات العلنية صُنعت بالذكاء الاصطناعي.",
          "البدائل: [LTX Desktop](/ar/power-local-llm/ltx-desktop-review) تطبيق LTX مجاني لويندوز وماك ولينكس، و[Phosphene](/ar/power-local-llm/phosphene-review) لماك، و[ArcReel](/ar/power-local-llm/arcreel-review) كمساحة فيديو يقودها وكيل.",
          "ما تضيفه هذه الصفحة: القيد الإقليمي ومتطلبات العتاد وتحفظات المنصات من README والشروط والترخيص في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت IV Studio أو اختباره."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "ما هو IV Studio؟",
        "content": [
          "**IV Studio تطبيق سطح مكتب لصناعة أفلام قصيرة بالذكاء الاصطناعي: تمنح الشخصية وجهًا وصوتًا، وتكتب لقطاتها، ثم تقصّ النتيجة في المحرّر المدمج.** بحسب [README](https://github.com/hollisorg/iv-studio#readme) يستخدم MiniMax H3 عبر ComfyUI الخاص بك ويسرد 22 نموذجًا، سبعة للفيديو و15 للصور؛ بعضها يعمل مجانًا على جهازك والباقي يستخدم حسابك الخاص في Comfy أو Higgsfield أو fal.ai أو ChatGPT مع عرض السعر أولًا.",
          "يُنشر بترخيص MIT في [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) من Infinite Variance، وهو استوديو يديره Matthew Hollis. أُنشئ المستودع في أكتوبر 2026، فهو مشروع حديث أصدر نسخًا كثيرة بسرعة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل IV Studio مجانًا لويندوز وماك ولينكس من [صفحة الاستوديو](https://infinitevariance.ai/studio) أو من [إصدار GitHub](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "ويندوز",
            "طريقة الحصول عليه": "IV-Studio-Setup.exe (نحو 180 ميغابايت)، موقّع من Hollis Organization Inc، أو ملف zip محمول"
          },
          {
            "الخيار": "ماك",
            "طريقة الحصول عليه": "ملف dmg لـ Apple silicon أو Intel؛ يعرض سحابيًا؛ غير موقّع بمعرّف Apple Developer"
          },
          {
            "الخيار": "لينكس",
            "طريقة الحصول عليه": "IV-Studio.AppImage (نحو 240 ميغابايت)؛ يحتاج FUSE"
          },
          {
            "الخيار": "المتطلبات",
            "طريقة الحصول عليه": "بطاقة NVIDIA (يُنصح بذاكرة 24 غيغابايت) وComfyUI 0.33 أو أحدث ونحو 60 غيغابايت لنماذج H3؛ أو معالج رسوميات سحابي"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "الخيار": "شروط الاستخدام",
            "طريقة الحصول عليه": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "الإصدار المراجَع: 1.3.2، نُشر في 23 ديسمبر 2026 بحسب إصدار GitHub، وهو آخر تحديث للمشروع وقت الفحص. على ماك يجب أن يكون التطبيق في مجلد التطبيقات ليحدّث نفسه. مثبّت ويندوز موقّع من المطوّر، أما إصدار ماك فيتطلب «فتح على أي حال» في إعدادات النظام."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**كل ما يلي مأخوذ من [README](https://github.com/hollisorg/iv-studio#readme) أو [صفحة الاستوديو](https://infinitevariance.ai/studio) ولم يُختبر منه شيء.**"
        ],
        "items": [
          "**ممثلون متكررون.** تحتفظ الشخصيات بالوجه والصوت نفسيهما من لقطة إلى أخرى عبر الفيلم كله.",
          "**نماذج كثيرة.** سبعة نماذج للفيديو و15 للصور في محدّد واحد؛ بعضها يعمل مجانًا على الجهاز وبعضها عبر حساباتك مع عرض السعر أولًا.",
          "**إصلاح جزء واحد.** الرسم فوق جزء من صورة لتغييره، أو إيجاد إطارات تالفة في فيديو وإعادة رسمها.",
          "**تحكم عبر وكيل.** 254 أداة MCP لـ Claude Code وCodex وHermes، ومحادثة داخل التطبيق يمكنها استخدام Claude وChatGPT ونماذج OpenRouter أو Ollama.",
          "**المحرّر والأصوات والموسيقى.** محرّر خط زمني وتصميم أصوات وأغانٍ؛ ومحركات الموسيقى تحتاج نحو 14 أو 10 غيغابايت إضافية.",
          "**العرض السحابي.** RunPod أو Modal أو Comfy Cloud، بمحاسبة المزوّد بالثانية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول README إن شيئًا لا يغادر جهازك ما لم تختر السحابة.** لا يرسل التطبيق شيئًا عن الاستخدام ما لم تفعّل Help improve IV Studio الذي يعدّ مرات الفتح والعرض فقط؛ وتُرسل الملاحظات فقط عند الضغط على إرسال، ويتحقق من التحديثات عند التشغيل وكل ست ساعات. العرض السحابي وحسابات النماذج المدفوعة يرسلان مطالباتك وملفاتك إلى تلك الجهات، وتُخزَّن مفاتيح API مشفّرة على جهازك ولا تذهب إلا إلى خدمتها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. لم نجد على infinitevariance.ai صفحة سياسة خصوصية ولا بيانات قانونية للجهة المشغّلة، فـ README هو التصريح الوحيد عن الخصوصية الذي قرأناه."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو ويندوز ببطاقة NVIDIA** الذين يريدون أداة متكاملة ومجانية لأفلام الذكاء الاصطناعي القصيرة.",
          "**من يستأجرون معالج رسوميات سحابيًا** ويديرون حساب RunPod أو Modal أو Comfy Cloud.",
          "**مستخدمون راجعوا ترخيص H3** بالنسبة إلى مكان إقامتهم، أو يملكون ترخيصًا من MiniMax."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة المخرجات والسرعة.** المقاطع النموذجية وأرقام التكلفة في صفحة الاستوديو من المطوّر ولم تُعاد.",
          "**ماك ولينكس.** بحسب README لم يُجرَّب تطبيق ماك على جهاز ماك لشخص حقيقي، ولم يُجرَّب العرض على معالج رسوميات لينكس.",
          "**سلوك الشبكة.** لم تُختبر تصريحات الخصوصية.",
          "**نطاق الترخيص.** كيفية تطبيق الاستثناء الإقليمي على مستخدم بعينه أو على المخرجات يحددها نص ترخيص MiniMax ولا يُفسَّر هنا.",
          "**تراخيص النماذج الأخرى.** بحسب README فإن Qwen Image 2.1 ونماذج InsightFace غير تجارية؛ وينبغي قراءة ترخيص كل نموذج قبل العمل التجاري."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[LTX Desktop](/ar/power-local-llm/ltx-desktop-review)",
            "المنصات": "ويندوز، ماك، لينكس",
            "السعر / الترخيص": "مجاني / Apache-2.0 (التطبيق)؛ أوزان النماذج بشروط منفصلة",
            "أبرز فرق": "تطبيق سطح مكتب من Lightricks يولّد الفيديو بنماذج LTX"
          },
          {
            "التطبيق": "[Phosphene](/ar/power-local-llm/phosphene-review)",
            "المنصات": "ماك",
            "السعر / الترخيص": "مجاني / MIT، مع Pro مدفوع اختياري",
            "أبرز فرق": "تطبيق ماك لفيديو الذكاء الاصطناعي بالصوت والصور والأغاني والكلام على Apple silicon"
          },
          {
            "التطبيق": "[ArcReel](/ar/power-local-llm/arcreel-review)",
            "المنصات": "ماك، ويندوز، لينكس",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "أبرز فرق": "مساحة فيديو مع وكيل؛ والنماذج واجهات API بعيدة افتراضيًا"
          }
        ],
        "note": "راجع المنصات والسعر والترخيص الحالية في صفحة كل مشروع. لم يُختبر أي منها مقابل IV Studio."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل IV Studio مجاني؟",
            "a": "التطبيق مجاني بترخيص MIT. أما معالجات الرسوميات السحابية وحسابات النماذج المدفوعة مثل RunPod وModal وComfy وHiggsfield وfal.ai فتحاسب عليها جهاتها، ويقول README إن التطبيق يعرض السعر قبل أي عرض مدفوع."
          },
          {
            "q": "هل يعمل IV Studio على ماك؟",
            "a": "يقول README إن نسخ ماك تعرض سحابيًا لأن MiniMax H3 يحتاج إلى بطاقة NVIDIA، وإن تطبيق ماك غير موقّع بمعرّف Apple Developer."
          },
          {
            "q": "على ماذا أوافق قبل أول عرض؟",
            "a": "يطلب IV Studio قبول شروط استخدامه مرة واحدة. وتشمل بين قواعد أخرى موافقة الأشخاص الحقيقيين وعدم تضمين قاصرين والإشارة إلى أن المنشورات العلنية صُنعت بالذكاء الاصطناعي وعدم تدريب نماذج أخرى على مخرجات H3."
          },
          {
            "q": "هل يستطيع وكيل البرمجة الخاص بي تشغيله؟",
            "a": "نعم بحسب README: خادم MCP محلي بـ 254 أداة، مع الأمر وskill لـ Claude Code ضمن الإعدادات، الوكلاء."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "IV Studio استوديو أفلام حديث ومجاني ومفتوح المصدر يجمع الشخصيات والفيديو والأصوات والموسيقى والمحرّر، ويذكر متطلبات عتاده بوضوح. والنقاط الحاسمة هي ترخيص نموذج الفيديو الرئيسي الذي يستثني الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية والولايات المتحدة، وبطاقة NVIDIA أو الحساب السحابي اللازم لكل عرض، وإصدارا ماك ولينكس اللذان يقول README إنهما لم يُجرَّبا على أجهزة حقيقية. لم يُختبر هنا شيء عن جودة المخرجات. اقرأ ترخيص H3 أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة IV Studio](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[شروط الاستخدام](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[ترخيص MiniMax H3](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[الإصدار 1.3.2](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[LTX Desktop](/ar/power-local-llm/ltx-desktop-review) — تطبيق LTX مجاني لأجهزة سطح المكتب.",
          "[Phosphene](/ar/power-local-llm/phosphene-review) — فيديو ذكاء اصطناعي مجاني بالصوت على Apple silicon.",
          "[ArcReel](/ar/power-local-llm/arcreel-review) — مساحة فيديو يقودها وكيل.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "title": "IV Studio: H3 영상 라이선스는 EU·영국·미국·한국 제외",
    "seoTitle": "IV Studio: H3 영상 라이선스는 EU·영국·미국·한국 제외",
    "intro": "IV Studio는 Infinite Variance가 공개한 MIT 라이선스의 무료 데스크톱 앱으로, 내 ComfyUI를 통해 고정 캐릭터, 목소리, 음악, 편집기가 있는 AI 단편 영화를 만듭니다. [스튜디오 페이지](https://infinitevariance.ai/studio)는 무료와 오픈소스를 앞세우지만 주력 영상 모델의 라이선스는 덜 두드러집니다. [README](https://github.com/hollisorg/iv-studio#use-it-well)와 MiniMax 자체 [라이선스](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)에 따르면 MiniMax H3는 EU, 영국, 대한민국, 미국을 제외한 전 세계에서 허용됩니다. 이 리뷰는 스튜디오 페이지, README, 이용 약관, 1.3.2 릴리스를 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 IV Studio를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "IV Studio 리뷰: 무료 MIT 라이선스 AI 영화 스튜디오. 영상 모델 MiniMax H3는 EU·영국·미국·한국이 제외되며 Mac은 클라우드 렌더링.",
    "twitterDescription": "IV Studio 리뷰: 영상 모델이 EU·영국·미국·한국 밖에서만 허용되는 무료 AI 영화 스튜디오. 필요 사양, 클라우드, 미확인 사항.",
    "audience": "IV Studio에 무엇이 필요한지, 주력 영상 모델을 어디서 쓸 수 있는지, 무엇이 무료인지, 자료로 확인되지 않은 주장이 무엇인지 알고 싶은 영상 제작자와 AI 영상 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "IV Studio 리뷰",
    "targetKeywords": [
      "iv studio 리뷰",
      "iv studio infinite variance",
      "minimax h3 라이선스",
      "ai 영화 스튜디오 comfyui",
      "iv studio mac",
      "무료 ai 영상 스튜디오 오픈소스"
    ],
    "current_models_mentioned": [
      "MiniMax H3",
      "LTX 2.5",
      "Seedance 2.5",
      "Flux"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "RTX 4090",
      "Windows PC"
    ],
    "leadAnswerBlock": "**IV Studio(1.3.2 버전, 2026년 12월 23일 공개)는 NVIDIA 그래픽카드를 갖춘 PC 또는 내 클라우드 계정의 GPU에서 렌더링하는 무료 오픈소스 AI 영화 스튜디오입니다.** **주력 영상 모델 MiniMax H3의 라이선스는 EU, 영국, 대한민국, 미국을 제외하므로 설치 전에 읽어 보십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "IV Studio의 영상 모델은 어디서 쓸 수 있나요?",
        "answer": "README에 따르면 MiniMax H3는 EU, 영국, 대한민국, 미국을 제외한 전 세계에서 허용되며, 이 지역에서 쓰려면 MiniMax의 라이선스가 필요합니다. MiniMax 라이선스 본문도 같은 네 지역을 명시합니다. IV Studio는 첫 H3 렌더링 전에 이용 약관 동의를 요구합니다.",
        "bullets": [
          "앱은 MIT 라이선스로 무료이며 클라우드 GPU와 유료 모델 계정은 각 제공업체가 청구합니다.",
          "스튜디오 페이지에 따르면 샷 렌더링에는 NVIDIA 그래픽카드(VRAM 24 GB 권장) 또는 클라우드 계정이 필요합니다.",
          "H3 모델에 약 60 GB의 디스크 공간이 필요하고 같은 PC에서 ComfyUI 0.33 이상이 실행되어야 합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "IV Studio란?",
        "anchor": "what-is-iv-studio"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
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
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "IV Studio는 고정 AI 캐릭터로 단편 영화를 만들고 영상, 목소리, 음악, 편집기를 한곳에 모은 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델을 포함하지 않고 PC의 내 ComfyUI 또는 내 클라우드 계정의 GPU를 제어하며, 영상 작업 대부분은 MiniMax H3로 이루어집니다."
          }
        ],
        "items": [
          "버전: 1.3.2(2026년 12월 23일 공개). GitHub에 따르면 저장소는 2026년 10월에 만들어졌습니다.",
          "라이선스: 앱은 MIT이고 MiniMax H3는 네 지역을 제외하는 커뮤니티 라이선스이며, README에 따르면 일부 이미지 모델은 비상업용입니다.",
          "하드웨어: VRAM 24 GB의 NVIDIA 카드를 권장(16 GB도 동작)하며, 내 RunPod, Modal, Comfy Cloud 계정의 GPU에서 렌더링할 수도 있습니다.",
          "Mac: README에 따르면 클라우드에서 렌더링하며 빌드에 Apple Developer ID 서명이 없습니다.",
          "제작사: Matthew Hollis가 운영하는 스튜디오 Infinite Variance이며 약관에는 The Hollis Organization Inc.가 나옵니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "스튜디오 페이지, README, 이용 약관, MiniMax의 H3 라이선스, 1.3.2 릴리스에 근거합니다. PromptQuorum은 IV Studio를 설치·실행·측정하지 않았으므로 출력 품질과 렌더링 시간은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "IV Studio 설치 전에 확인할 것",
        "content": "**설치 전에 MiniMax H3 라이선스를 읽고 하드웨어를 확인하십시오.**",
        "items": [
          "스튜디오 페이지가 앞세우지 않는 점: [README](https://github.com/hollisorg/iv-studio#use-it-well)와 MiniMax [라이선스](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)에 따르면 H3는 EU, 영국, 대한민국, 미국을 제외한 전 세계에서 허용되며 이 지역에서는 MiniMax의 라이선스가 필요합니다.",
          "알려진 제한: [README](https://github.com/hollisorg/iv-studio#what-you-need)에 따르면 Mac 앱은 클라우드에서만 렌더링하며 실제 사용자의 Mac에서는 아직 시험하지 않았고, Linux GPU 렌더링도 아직 시험하지 않았습니다.",
          "주의: 첫 H3 렌더링 전에 동의하는 [이용 약관](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)은 H3 출력으로 다른 AI 모델을 학습하는 것을 금지하고 공개 게시물에 AI로 만들었음을 표시하도록 요구합니다.",
          "대안: Windows·Mac·Linux용 무료 LTX 영상 앱 [LTX Desktop](/ko/power-local-llm/ltx-desktop-review), Mac용 [Phosphene](/ko/power-local-llm/phosphene-review), 에이전트로 구동하는 영상 워크스페이스 [ArcReel](/ko/power-local-llm/arcreel-review).",
          "이 페이지가 더하는 것: README, 약관, 라이선스에 흩어진 지역 제한, 필요 사양, 플랫폼별 유의점을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 IV Studio를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-iv-studio",
        "title": "IV Studio란?",
        "content": [
          "**IV Studio는 AI로 단편 영화를 만드는 데스크톱 앱입니다. 캐릭터에 얼굴과 목소리를 주고 샷을 쓴 뒤 내장 편집기에서 편집합니다.** [README](https://github.com/hollisorg/iv-studio#readme)에 따르면 내 ComfyUI를 통해 MiniMax H3를 쓰며 영상 7개, 이미지 15개 등 22개 모델을 나열합니다. 일부는 내 PC에서 무료로 돌아가고 나머지는 내 Comfy, Higgsfield, fal.ai, ChatGPT 계정을 쓰며 가격이 먼저 표시됩니다.",
          "MIT 라이선스로 [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio)에 공개되며 제작사는 Matthew Hollis가 운영하는 Infinite Variance입니다. 저장소는 2026년 10월에 만들어진 신생 프로젝트로 짧은 기간에 많은 버전을 냈습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**IV Studio는 [스튜디오 페이지](https://infinitevariance.ai/studio) 또는 [GitHub 릴리스](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)에서 Windows, Mac, Linux용을 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "IV-Studio-Setup.exe(약 180 MB), Hollis Organization Inc 서명, 또는 포터블 zip"
          },
          {
            "항목": "Mac",
            "받는 방법": "Apple 실리콘·Intel용 .dmg, 클라우드 렌더링, Apple Developer ID 서명 없음"
          },
          {
            "항목": "Linux",
            "받는 방법": "IV-Studio.AppImage(약 240 MB), FUSE 필요"
          },
          {
            "항목": "요구 사항",
            "받는 방법": "NVIDIA GPU(VRAM 24 GB 권장), ComfyUI 0.33 이상, H3 모델용 약 60 GB, 또는 클라우드 GPU"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[infinitevariance.ai/studio](https://infinitevariance.ai/studio)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/hollisorg/iv-studio) (MIT)"
          },
          {
            "항목": "이용 약관",
            "받는 방법": "[TERMS.md](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)"
          }
        ],
        "note": "확인한 버전: 1.3.2. GitHub 릴리스에 따르면 2026년 12월 23일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. Mac에서는 자동 업데이트를 위해 앱을 응용 프로그램 폴더에 두어야 합니다. Windows 설치 파일은 제작사가 서명했고 Mac 빌드는 시스템 설정에서 그래도 열기가 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 내용은 모두 [README](https://github.com/hollisorg/iv-studio#readme)나 [스튜디오 페이지](https://infinitevariance.ai/studio)에서 가져왔으며 직접 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**고정 캐릭터.** 영화 전체에서 샷이 바뀌어도 같은 얼굴과 목소리를 유지합니다.",
          "**다양한 모델.** 영상 7개와 이미지 15개 모델을 하나의 선택기에 모았습니다. 일부는 PC에서 무료이고 일부는 내 계정을 쓰며 가격이 먼저 표시됩니다.",
          "**한 부분만 고치기.** 이미지의 일부를 칠해 바꾸거나 영상에서 깨진 프레임을 찾아 다시 그립니다.",
          "**에이전트 제어.** Claude Code, Codex, Hermes용 MCP 도구 254개와 Claude, ChatGPT, OpenRouter 모델, Ollama를 쓸 수 있는 앱 내 채팅.",
          "**편집기, 목소리, 음악.** 타임라인 편집기, 목소리 디자인, 노래. 음악 엔진은 약 14 GB 또는 10 GB의 디스크가 추가로 필요합니다.",
          "**클라우드 렌더링.** RunPod, Modal, Comfy Cloud를 제공업체가 초 단위로 청구합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 클라우드를 선택하지 않는 한 데이터는 내 기기 밖으로 나가지 않습니다.** Help improve IV Studio를 켜지 않으면 사용 정보를 보내지 않으며, 켜도 실행과 렌더링 횟수만 셉니다. 피드백은 보내기를 눌렀을 때만 전송되고 업데이트는 시작할 때와 여섯 시간마다 확인합니다. 클라우드 렌더링과 유료 모델 계정은 프롬프트와 파일을 해당 제공업체에 보내며, API 키는 내 PC에 암호화되어 저장되고 해당 서비스로만 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 설명이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. infinitevariance.ai에서 개인정보 처리방침이나 운영자 정보 페이지를 찾지 못했으므로 README가 읽은 유일한 개인정보 관련 설명입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**NVIDIA 카드를 쓰는 Windows 사용자**로 무료 올인원 AI 단편 영화 도구를 찾는 분.",
          "**클라우드 GPU를 빌리는 분**으로 RunPod, Modal, Comfy Cloud 계정을 관리할 수 있는 분.",
          "**H3 라이선스를 거주 지역에 비추어 확인한 사용자**, 또는 MiniMax 라이선스를 가진 사용자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**출력 품질과 속도.** 스튜디오 페이지의 샘플 클립과 비용 수치는 제작사의 것이며 재현하지 않았습니다.",
          "**Mac과 Linux.** README에 따르면 Mac 앱은 실제 Mac에서, Linux GPU 렌더링도 아직 시험하지 않았습니다.",
          "**네트워크 동작.** 개인정보 관련 설명은 테스트하지 않았습니다.",
          "**라이선스 적용 범위.** 지역 제외가 특정 사용자나 출력에 어떻게 적용되는지는 MiniMax 라이선스 본문이 정하며 여기서는 해석하지 않습니다.",
          "**다른 모델 라이선스.** README에 따르면 Qwen Image 2.1과 InsightFace 모델은 비상업용이며 상업 작업 전에 각 라이선스를 읽어야 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LTX Desktop](/ko/power-local-llm/ltx-desktop-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0(앱), 모델 가중치는 별도 조건",
            "주요 차이": "Lightricks의 데스크톱 앱으로 LTX 모델로 영상 생성"
          },
          {
            "앱": "[Phosphene](/ko/power-local-llm/phosphene-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / MIT, 선택형 유료 Pro",
            "주요 차이": "Apple 실리콘에서 소리, 이미지, 노래, 음성이 있는 AI 영상을 만드는 Mac 앱"
          },
          {
            "앱": "[ArcReel](/ko/power-local-llm/arcreel-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "에이전트가 있는 영상 워크스페이스, 모델은 기본적으로 원격 API"
          }
        ],
        "note": "최신 플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. 어느 것도 IV Studio와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "IV Studio는 무료인가요?",
            "a": "앱은 MIT 라이선스로 무료입니다. RunPod, Modal, Comfy, Higgsfield, fal.ai 같은 클라우드 GPU와 유료 모델 계정은 각 제공업체가 청구하며, README에 따르면 앱은 유료 렌더링 전에 가격을 보여 줍니다."
          },
          {
            "q": "Mac에서 IV Studio를 쓸 수 있나요?",
            "a": "README에 따르면 MiniMax H3에 NVIDIA 그래픽카드가 필요하므로 Mac은 클라우드에서 렌더링하며, Mac 앱에는 Apple Developer ID 서명이 없습니다."
          },
          {
            "q": "첫 렌더링 전에 무엇에 동의하나요?",
            "a": "IV Studio는 이용 약관 동의를 한 번 요구합니다. 실존 인물의 동의, 미성년자 관련 콘텐츠 금지, 공개 게시물의 AI 제작 표시, H3 출력으로 다른 AI 모델을 학습하지 않을 것 등이 포함됩니다."
          },
          {
            "q": "내 코딩 에이전트로 제어할 수 있나요?",
            "a": "README에 따르면 가능합니다. 254개 도구의 로컬 MCP 서버가 있고 설정의 에이전트에 Claude Code용 명령과 스킬이 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "IV Studio는 캐릭터, 영상, 목소리, 음악, 편집기를 묶은 신생 무료 오픈소스 영화 스튜디오이며 필요한 하드웨어를 분명히 밝힙니다. 판단 요점은 EU, 영국, 대한민국, 미국을 제외하는 주력 영상 모델의 라이선스, 모든 렌더링에 필요한 NVIDIA 카드나 클라우드 계정, 그리고 README가 실제 기기에서 시험하지 않았다고 밝힌 Mac·Linux 빌드입니다. 출력 품질은 여기서 테스트하지 않았습니다. 먼저 H3 라이선스를 읽으십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[IV Studio 페이지](https://infinitevariance.ai/studio)",
          "[README](https://github.com/hollisorg/iv-studio#readme)",
          "[이용 약관](https://github.com/hollisorg/iv-studio/blob/main/TERMS.md)",
          "[MiniMax H3 라이선스](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)",
          "[1.3.2 릴리스](https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LTX Desktop](/ko/power-local-llm/ltx-desktop-review) — 데스크톱용 무료 LTX 영상 앱.",
          "[Phosphene](/ko/power-local-llm/phosphene-review) — Apple 실리콘에서 쓰는 소리 포함 무료 AI 영상.",
          "[ArcReel](/ko/power-local-llm/arcreel-review) — 에이전트로 구동하는 영상 워크스페이스.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
