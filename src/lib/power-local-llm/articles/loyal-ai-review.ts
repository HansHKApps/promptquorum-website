// Loyal (formerly Underdog) Review: free, invite-only personal AI for Mac (Windows beta) that runs its own small models on the computer
// Slug: loyal-ai-review
// Facts read 2026-12-22 from the maker's own pages (loyal.ai home, privacy policy effective 2026-12-04, terms effective 2026-12-16, security, ship/release notes, Windows page, download page) via Internet Archive copies dated 2026-12-12 to 2026-12-19
// (the live site blocks automated readers), and from the maker's Hugging Face org LoyalAI (model cards, licences). No secondary articles used for facts. Not hands-on tested, no network capture; vendor claims are attributed.
// Stale-project warning is OFF (newest release note 1.4.21 dated 2026-10-29, 54 days before the run). HQ flag UNSET: no country named in privacy policy, terms or security page.
// ja/ko local example: the language FAQ names the Japanese Woof TTS variant on Hugging Face (ja) and states that Korean is not mentioned (ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-en.webp",
    "title": "Loyal Review (Formerly Underdog): Invite-Only Personal AI for Mac, Local by the Maker's Account",
    "seoTitle": "Loyal (Underdog) Review: Invite-Only Personal AI for Mac",
    "intro": "Loyal, formerly called Underdog, is a free personal AI app from Loyal AI for Macs with Apple silicon, with a Windows beta. According to the maker, its own small language and speech models run on your computer and handle email, calendar, meeting notes, dictation and errands. Access is by invite only. This review covers what runs where, how to get access, the licences, the privacy statements and alternatives.",
    "metaDescription": "Loyal Review: a free, invite-only personal AI for Mac with openly published models that the maker says run on your computer. Access, setup, privacy.",
    "twitterDescription": "Loyal (formerly Underdog) review: free, invite-only personal AI for Mac and a Windows beta; the maker says its models run on your computer.",
    "audience": "Mac users who want an assistant for email, calendar, meeting notes and dictation and need to know how to get access, where data goes, which licences apply and which claims are unverified.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "loyal ai review",
      "underdog ai review",
      "loyal ai mac app",
      "private personal ai local",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal, formerly Underdog, is a free personal AI for Mac whose maker publishes its own models on Hugging Face and says they run on your computer.** It handles email, calendar, meeting notes and dictation; access is by invite only, a Windows beta exists and the app itself is closed source.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Loyal run its AI locally?",
        "answer": "Yes, according to the maker. The home page says summaries, drafts and answers come from a model running on your computer, and the privacy policy says Loyal sends your data to no third-party AI service and runs no server-side AI. Mail syncs directly between your computer and your email provider. The maker also publishes its models openly, including [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb), a 27B-class model packed into one 6.16 GB file under Apache-2.0.",
        "bullets": [
          "Free, but invite-only: the download page asks for an invite email or link and saves your place in line if you have none.",
          "Mac with Apple silicon today; a Windows beta for 64-bit PCs; iPhone and iPad are listed as coming soon.",
          "Newest release note read: 1.4.21 for Mac, dated 29 October 2026; the product has been renamed since, so newer builds may exist."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Loyal",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-loyal"
      },
      {
        "label": "How to Get Started with Loyal",
        "anchor": "setup"
      },
      {
        "label": "Models and Hardware",
        "anchor": "ai-modes"
      },
      {
        "label": "Local Models",
        "anchor": "local-models"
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
            "text": "Loyal, formerly Underdog, is a free, invite-only personal AI app for Mac that, according to its maker, runs its own models on your computer to handle email, calendar, meeting notes and dictation."
          },
          {
            "type": "plain-terms",
            "text": "You get an invite, install the app and connect your Google or Microsoft accounts. According to the maker, small models then sort and draft email, take meeting notes and dictation on your Mac, and the browser agent asks before it buys, pays, sends or deletes."
          }
        ],
        "items": [
          "Made by Loyal AI (Automaton Research Inc. dba Loyal AI); free, invite-only beta for Macs with Apple silicon, a Windows beta for 64-bit PCs, iPhone and iPad listed as coming soon.",
          "According to the maker, the models run on your computer and no content goes to a cloud AI service; mail syncs directly between your computer and your provider.",
          "The app is closed source. The maker's Underdog Poodle, Woof, Saluki and Bark model weights on Hugging Face are CC BY-NC 4.0 (non-commercial); its newer Loyal 6GB and Pack of Pups models are Apache-2.0.",
          "Newest release note read: 1.4.21 from 29 October 2026; the product was renamed to Loyal after that."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Loyal or checked its network traffic; statements about models and privacy are the maker’s."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Loyal",
        "content": [
          "**Loyal is available only through an invite from the maker.** The download page asks for the email your invite went to or an invite link; without one, it saves your spot in line. The Mac app needs a Mac with Apple silicon; the Windows beta is for 64-bit PCs and is also for members only."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[loyal.ai](https://loyal.ai)"
          },
          {
            "Item": "Invite and download",
            "Link": "[Adopt Loyal (invite sign-in)](https://loyal.ai/download)"
          },
          {
            "Item": "Windows beta",
            "Link": "[Loyal for Windows (Beta)](https://loyal.ai/windows)"
          },
          {
            "Item": "Release notes",
            "Link": "[Loyal Ships page](https://loyal.ai/ship)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Loyal privacy policy](https://loyal.ai/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Loyal terms of service](https://loyal.ai/terms)"
          },
          {
            "Item": "Security page",
            "Link": "[Loyal security page](https://loyal.ai/security)"
          },
          {
            "Item": "Models",
            "Link": "[Loyal AI on Hugging Face](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "The terms and the pricing page say Loyal is free; the page's paid-plan card is marked by the page itself as a joke. The home page FAQ says the maker earns a small share when Loyal buys something for you through Link."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Loyal"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Loyal": "1.4.21 (Mac, build 185)"
          },
          {
            "Attribute": "Released",
            "Loyal": "29 October 2026"
          },
          {
            "Attribute": "Last updated",
            "Loyal": "Release 1.4.21, 29 October 2026"
          },
          {
            "Attribute": "Licence",
            "Loyal": "Proprietary app; weights CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Loyal": "Mac (Apple silicon); Windows beta"
          },
          {
            "Attribute": "Price",
            "Loyal": "Free"
          },
          {
            "Attribute": "Access",
            "Loyal": "Invite-only beta"
          },
          {
            "Attribute": "Maker",
            "Loyal": "Loyal AI (Automaton Research Inc. dba Loyal AI)"
          },
          {
            "Attribute": "Headquarters",
            "Loyal": "Not stated on the pages read"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "What Loyal Does",
        "content": [
          "**According to the maker, Loyal is a private personal AI that handles email, calendar, meeting notes, dictation and errands on your own computer.** The home page lists an inbox and calendar connected to your Google or Microsoft accounts, meeting notes and dictation, and a browser agent that does errands in your own browser. The Windows page adds drafted replies, mail sorted into Important, Calendar, News and Other, a to-do list that fills from mail and meetings, and an experimental mode that uses Chrome for you.",
          "The release notes name features such as Buy with Link, where Loyal pays with a one-time Link card that you approve (1.4.1), songs written in chat (1.4.21) and a Health beta app. The product was called Underdog until recently: the download and Windows pages read from copies dated 12 and 14 December 2026 say that Underdog is now Loyal, and the models keep the Underdog prefix."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Get Started with Loyal",
        "content": [
          "**Start with an invite.**"
        ],
        "numberedItems": [
          "Open the [download page](https://loyal.ai/download) and enter the email your invite went to, or an invite link; without one you join the queue.",
          "Install the app on a Mac with Apple silicon, or the members-only Windows beta on a 64-bit PC.",
          "Connect your Google or Microsoft accounts for mail and calendar.",
          "Let the app download its model; the 1.4.7 notes give 3.1 GB for the default Poodle 4B.",
          "Decide whether to leave usage sharing on."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Models and Hardware",
        "content": [
          "**The maker says the app runs its own models: Poodle 4B as the default since version 1.4.7, the larger Saluki 27B, Woof, and Bark 3.0 for speech.** The 1.4.7 notes give a 3.1 GB download for Poodle 4B. The Saluki page says its 7.89 GB file runs on a 16 GB laptop, and the Bark 3.0 model card describes a 163 MB English speech model.",
          "The models are downloaded from Hugging Face and, per the Hugging Face notes, run through llama.cpp and Apple MLX. On Windows you pick the model that fits your PC."
        ],
        "columns": [
          "Item",
          "What the maker says"
        ],
        "rows": [
          {
            "Item": "Default model",
            "What the maker says": "Poodle 4B, 3.1 GB download (notes 1.4.7)"
          },
          {
            "Item": "Larger model",
            "What the maker says": "Saluki 27B, 7.89 GB, \"16 GB laptop\""
          },
          {
            "Item": "Speech model",
            "What the maker says": "Bark 3.0, 163 MB, English (model card)"
          },
          {
            "Item": "Mac requirement",
            "What the maker says": "Mac with Apple silicon"
          },
          {
            "Item": "Windows",
            "What the maker says": "Beta, 64-bit PCs, members only"
          },
          {
            "Item": "Model licences",
            "What the maker says": "Poodle, Woof, Saluki, Bark: CC BY-NC 4.0"
          },
          {
            "Item": "Newer models",
            "What the maker says": "Loyal 6GB, Pack of Pups: Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models",
        "content": [
          "**You can also get the maker’s models on their own.** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) (Apache-2.0) is one 6.16 GB GGUF file with a 262K context window; its model card says it needs a llama.cpp build with the included patch. Between 22 and 24 December 2026 the maker also published [Loyal Puli 30B](https://huggingface.co/LoyalAI) files under its own custom licence."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Inbox:** mail sorted into Important, Calendar, News and Other with drafted replies (Windows page).",
          "**Meetings and dictation:** meeting notes and dictation handled by the app on your computer, according to the maker.",
          "**Errands:** the browser agent works in your own browser and asks before it buys, pays, sends or deletes, according to the maker."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Switching off usage sharing and expecting silence.** The daily check-in (app version and whether you opened the app) still runs.",
          "**Using the Underdog weights commercially.** Poodle, Woof, Saluki and Bark are CC BY-NC 4.0, non-commercial.",
          "**Loading Loyal 6GB in stock llama.cpp.** The model card requires its patch.",
          "**Recording others without consent.** The terms make that your responsibility."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker, Loyal processes your content on your own device and sends it to no third-party AI service.** The privacy policy (effective 4 December 2026) also lists what the maker does receive."
        ],
        "items": [
          "The policy says mail syncs directly between your computer and your email provider, there is no Loyal email server and no server-side AI, and its apps contain no client or key for OpenAI, Anthropic or Google AI services.",
          "The Mac app and the website have an account: the maker receives your email address, membership status and a daily check-in (app version and whether you opened the app), plus daily usage counts without message content if you leave sharing on; you can switch usage sharing off, but the check-in still runs.",
          "Crash reports and feedback are sent only if you choose to send them. A feedback chat attached to a rating is first passed through a model that removes personal details, which the policy says can miss some. Posts you make for other members are visible to them.",
          "The policy says the website uses advertising pixels and PostHog analytics, while the apps have no advertising or third-party analytics SDK.",
          "The security page lists penetration tests by Hacktron AI and Zellic as completed, audits by OtterSec and an independent researcher as under way, a CASA assessment by Leviathan Security Group and Google's approval to read Gmail and Calendar, and says a \"Naval mode\" switch makes Loyal talk only to the servers it needs.",
          "The terms call Loyal early software that may change, break or lose data, say AI output can be wrong, make you responsible for mail sent as you and for getting consent before recording others, and say it is free with a personal licence to run it on your Macs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal vs. Alternatives",
        "content": [
          "These assistant, meeting and dictation tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Loyal",
            "Pick it when": "You want a free assistant for mail, calendar, notes and dictation and can get an invite",
            "Price": "Free; closed source"
          },
          {
            "Tool": "[Rowboat](/power-local-llm/rowboat-review)",
            "Pick it when": "You want an open-source assistant that keeps notes as Markdown",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Anarlog](/power-local-llm/anarlog-review)",
            "Pick it when": "You want open-source, bot-free meeting notes",
            "Price": "Freemium; MIT"
          },
          {
            "Tool": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want local-first meeting notes with an open licence",
            "Price": "Freemium; MIT"
          },
          {
            "Tool": "[Weesper Transcribe](/power-local-llm/weesper-transcribe-review)",
            "Pick it when": "You want a Mac app that transcribes audio and video files",
            "Price": "Freemium; closed source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Loyal free?",
            "a": "Yes, according to the terms, which say Loyal costs nothing and that the maker will tell you clearly before charging anyone. Access is by invite only. The home page FAQ says the maker earns a small share when Loyal buys something for you through Link, and the pricing page marks its paid-plan card as a joke."
          },
          {
            "q": "Does Loyal work offline?",
            "a": "The maker says the models run on your computer, and the 1.4.7 notes say Loyal tells you plainly when you have no internet. Mail sync, web errands and model downloads from Hugging Face need a connection."
          },
          {
            "q": "Which languages does Loyal support?",
            "a": "The pages read give no language list for the app. The Bark 3.0 speech model card lists English. The maker also publishes a Japanese variant of its Woof text-to-speech model on Hugging Face, but the pages read do not say that the app uses it. Korean is not mentioned."
          },
          {
            "q": "Can I use Loyal at work?",
            "a": "The home page FAQ says yes and points security teams to its security page. The terms grant a personal licence to run Loyal on your Macs, and the model cards limit the Poodle, Woof, Saluki and Bark weights to non-commercial use. Whether a company deployment is covered is a question for the maker; this is not legal advice."
          },
          {
            "q": "Why is Loyal also called Underdog?",
            "a": "The maker renamed the product. Copies of its download and Windows pages from 12 and 14 December 2026 say that Underdog is now Loyal, the terms still point to an underdog address for contact, and the model names keep the Underdog prefix. Both names refer to the same maker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Loyal suits Mac users who can get an invite and want a free assistant for email, calendar, meeting notes and dictation whose models, according to the maker, run on the computer, with open model cards that show what the maker runs.",
          "Keep in mind: access is invite-only, the Windows build is a beta, the app is closed source, the release notes read stop at 29 October 2026, and the Poodle, Woof, Saluki and Bark weights are non-commercial."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Loyal home page](https://loyal.ai) — features, models, FAQ and device support.",
          "[Loyal privacy policy](https://loyal.ai/privacy) — effective 4 December 2026.",
          "[Loyal terms of service](https://loyal.ai/terms) — effective 16 December 2026.",
          "[Loyal security page](https://loyal.ai/security) — audits, data handling and Naval mode.",
          "[Loyal Ships page](https://loyal.ai/ship) — release notes up to 1.4.21.",
          "[Loyal for Windows (Beta)](https://loyal.ai/windows) — Windows features and access.",
          "[Loyal AI on Hugging Face](https://huggingface.co/LoyalAI) — model cards, licences and file sizes.",
          "The maker's pages block automated readers, so PromptQuorum read copies of them from the Internet Archive dated 12 to 19 December 2026; the Hugging Face pages were read directly."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Rowboat review](/power-local-llm/rowboat-review) — an open-source assistant for mail and meetings.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://loyal.ai",
    "nugget": {
      "angle": "openly published local models behind a free Mac assistant",
      "fact": "Loyal AI publishes its models on Hugging Face; Loyal 6GB is a 27B-class ternary model in one 6.16 GB GGUF under Apache-2.0.",
      "sourceUrl": "https://huggingface.co/LoyalAI/loyal-6gb",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-de.webp",
    "title": "Loyal Review (früher Underdog): Persönliche KI für den Mac nur auf Einladung, laut Hersteller lokal",
    "seoTitle": "Loyal (Underdog) Review: KI für den Mac nur per Einladung",
    "intro": "Loyal, früher Underdog genannt, ist eine kostenlose persönliche KI-App von Loyal AI für Macs mit Apple Silicon, dazu gibt es eine Windows-Beta. Laut Hersteller laufen eigene kleine Sprach- und Spracherkennungsmodelle auf Ihrem Rechner und übernehmen E-Mail, Kalender, Meeting-Notizen, Diktat und Besorgungen. Der Zugang ist nur auf Einladung möglich. Hier geht es darum, was wo läuft, wie Sie Zugang bekommen, um Lizenzen, Datenschutzangaben und Alternativen.",
    "metaDescription": "Loyal Review: kostenlose persönliche KI für den Mac per Einladung, mit offen veröffentlichten Modellen. Zugang, Einrichtung, Lizenzen, Datenschutz.",
    "twitterDescription": "Loyal (früher Underdog) Review: kostenlose persönliche KI für den Mac nur auf Einladung, Windows-Beta; laut Hersteller laufen die Modelle auf dem Rechner.",
    "audience": "Mac-Nutzer, die einen Assistenten für E-Mail, Kalender, Meeting-Notizen und Diktat suchen und wissen müssen, wie man Zugang bekommt, wohin die Daten gehen, welche Lizenzen gelten und welche Angaben ungeprüft sind.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "loyal ai test",
      "underdog ai test",
      "loyal ai mac app",
      "private persönliche ki lokal",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal (früher Underdog) ist eine kostenlose persönliche KI für den Mac, deren Hersteller eigene Modelle auf Hugging Face veröffentlicht und sagt, dass sie auf Ihrem Rechner laufen.** Die App erledigt E-Mail, Kalender, Meeting-Notizen und Diktat; Zugang gibt es nur per Einladung, eine Windows-Beta existiert, und die App selbst ist Closed Source.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von Loyal lokal?",
        "answer": "Ja, laut Hersteller. Die Startseite sagt, Zusammenfassungen, Entwürfe und Antworten kämen von einem Modell auf Ihrem Rechner, und laut Datenschutzerklärung schickt Loyal Ihre Daten an keinen KI-Dienst Dritter und betreibt keine serverseitige KI. E-Mails werden direkt zwischen Ihrem Rechner und Ihrem E-Mail-Anbieter synchronisiert. Der Hersteller veröffentlicht seine Modelle zudem offen, darunter [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb), ein Modell der 27B-Klasse in einer einzigen 6,16-GB-Datei unter Apache-2.0.",
        "bullets": [
          "Kostenlos, aber nur auf Einladung: Die Download-Seite verlangt eine Einladungs-E-Mail oder einen Einladungslink und reiht Sie sonst in die Warteschlange ein.",
          "Heute ein Mac mit Apple Silicon; eine Windows-Beta für 64-Bit-PCs; iPhone und iPad sind als „bald verfügbar“ aufgeführt.",
          "Zuletzt gelesene Release-Notiz: 1.4.21 für den Mac vom 29. Oktober 2026; das Produkt wurde seither umbenannt, daher kann es neuere Builds geben."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Loyal erhalten",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Loyal kann",
        "anchor": "what-is-loyal"
      },
      {
        "label": "So starten Sie mit Loyal",
        "anchor": "setup"
      },
      {
        "label": "Modelle und Hardware",
        "anchor": "ai-modes"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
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
            "text": "Loyal, früher Underdog, ist eine kostenlose persönliche KI-App für den Mac, die man nur auf Einladung bekommt und die laut Hersteller eigene Modelle auf Ihrem Rechner ausführt, um E-Mail, Kalender, Meeting-Notizen und Diktat zu erledigen."
          },
          {
            "type": "plain-terms",
            "text": "Sie erhalten eine Einladung, installieren die App und verbinden Ihre Google- oder Microsoft-Konten. Laut Hersteller sortieren und entwerfen kleine Modelle dann E-Mails, erstellen Meeting-Notizen und Diktate auf Ihrem Mac, und der Browser-Agent fragt nach, bevor er kauft, bezahlt, sendet oder löscht."
          }
        ],
        "items": [
          "Von Loyal AI (Automaton Research Inc. dba Loyal AI); kostenlose Beta nur auf Einladung für Macs mit Apple Silicon, Windows-Beta für 64-Bit-PCs, iPhone und iPad als „bald verfügbar“ aufgeführt.",
          "Laut Hersteller laufen die Modelle auf Ihrem Rechner, und kein Inhalt geht an einen Cloud-KI-Dienst; E-Mails werden direkt zwischen Ihrem Rechner und Ihrem Anbieter synchronisiert.",
          "Die App ist Closed Source. Die Gewichte der Underdog-Modelle Poodle, Woof, Saluki und Bark auf Hugging Face stehen unter CC BY-NC 4.0 (nicht kommerziell); die neueren Modelle Loyal 6GB und Pack of Pups stehen unter Apache-2.0.",
          "Zuletzt gelesene Release-Notiz: 1.4.21 vom 29. Oktober 2026; danach wurde das Produkt in Loyal umbenannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Loyal nicht selbst getestet und den Netzwerkverkehr nicht geprüft; Angaben zu Modellen und Datenschutz stammen vom Hersteller."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Loyal erhalten",
        "content": [
          "**Loyal gibt es nur über eine Einladung des Herstellers.** Die Download-Seite fragt nach der E-Mail-Adresse, an die die Einladung ging, oder nach einem Einladungslink; ohne beides reiht sie Sie in die Warteschlange ein. Die Mac-App braucht einen Mac mit Apple Silicon; die Windows-Beta ist für 64-Bit-PCs und ebenfalls nur für Mitglieder."
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Link": "[loyal.ai](https://loyal.ai)"
          },
          {
            "Punkt": "Einladung und Download",
            "Link": "[Loyal adoptieren (Anmeldung mit Einladung)](https://loyal.ai/download)"
          },
          {
            "Punkt": "Windows-Beta",
            "Link": "[Loyal für Windows (Beta)](https://loyal.ai/windows)"
          },
          {
            "Punkt": "Release-Notizen",
            "Link": "[Loyal-Seite „Ships“](https://loyal.ai/ship)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Loyal](https://loyal.ai/privacy)"
          },
          {
            "Punkt": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen von Loyal](https://loyal.ai/terms)"
          },
          {
            "Punkt": "Sicherheitsseite",
            "Link": "[Sicherheitsseite von Loyal](https://loyal.ai/security)"
          },
          {
            "Punkt": "Modelle",
            "Link": "[Loyal AI auf Hugging Face](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "Laut Nutzungsbedingungen und Preisseite ist Loyal kostenlos; die Karte mit dem Bezahltarif ist von der Seite selbst als Scherz gekennzeichnet. Die FAQ der Startseite sagt, der Hersteller verdiene einen kleinen Anteil, wenn Loyal etwas über Link für Sie kauft."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Loyal"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Loyal": "1.4.21 (Mac, Build 185)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Loyal": "29. Oktober 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Loyal": "Release 1.4.21, 29. Oktober 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Loyal": "App proprietär; Gewichte CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Loyal": "Mac (Apple Silicon); Windows-Beta"
          },
          {
            "Merkmal": "Preis",
            "Loyal": "Kostenlos"
          },
          {
            "Merkmal": "Zugang",
            "Loyal": "Beta nur auf Einladung"
          },
          {
            "Merkmal": "Hersteller",
            "Loyal": "Loyal AI (Automaton Research Inc. dba Loyal AI)"
          },
          {
            "Merkmal": "Firmensitz",
            "Loyal": "Auf den gelesenen Seiten nicht genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "Was Loyal kann",
        "content": [
          "**Laut Hersteller ist Loyal eine private persönliche KI, die E-Mail, Kalender, Meeting-Notizen, Diktat und Besorgungen auf Ihrem eigenen Rechner erledigt.** Die Startseite nennt ein Postfach und einen Kalender, verbunden mit Ihren Google- oder Microsoft-Konten, Meeting-Notizen und Diktat sowie einen Browser-Agenten, der Besorgungen in Ihrem eigenen Browser erledigt. Die Windows-Seite ergänzt entworfene Antworten, nach Wichtig, Kalender, News und Sonstiges sortierte Mails, eine To-do-Liste, die sich aus Mails und Meetings füllt, und einen experimentellen Modus, der Chrome für Sie bedient.",
          "Die Release-Notizen nennen Funktionen wie „Buy with Link“, bei dem Loyal mit einer von Ihnen bestätigten Einmal-Karte von Link bezahlt (1.4.1), im Chat geschriebene Songs (1.4.21) und eine Health-Beta-App. Das Produkt hieß bis vor Kurzem Underdog: Die Download- und die Windows-Seite, gelesen aus Kopien vom 12. und 14. Dezember 2026, sagen sinngemäß, Underdog heiße jetzt Loyal, und die Modelle tragen weiter das Präfix Underdog."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "So starten Sie mit Loyal",
        "content": [
          "**Am Anfang steht eine Einladung.**"
        ],
        "numberedItems": [
          "Öffnen Sie die [Download-Seite](https://loyal.ai/download) und geben Sie die eingeladene E-Mail-Adresse oder den Einladungslink ein; ohne beides kommen Sie in die Warteschlange.",
          "Installieren Sie die App auf einem Mac mit Apple Silicon oder die Windows-Beta für Mitglieder auf einem 64-Bit-PC.",
          "Verbinden Sie Google- oder Microsoft-Konten für Mail und Kalender.",
          "Lassen Sie das Modell laden; die Notizen zu 1.4.7 nennen 3,1 GB für das Standardmodell Poodle 4B.",
          "Entscheiden Sie, ob die Nutzungsfreigabe an bleibt."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modelle und Hardware",
        "content": [
          "**Laut Hersteller nutzt die App eigene Modelle: Poodle 4B als Standard seit Version 1.4.7, das größere Saluki 27B, Woof und Bark 3.0 für Sprache.** Die Notizen zu 1.4.7 nennen für Poodle 4B einen Download von 3,1 GB. Die Saluki-Seite sagt, die 7,89-GB-Datei laufe auf einem Laptop mit 16 GB, und die Modellkarte von Bark 3.0 beschreibt ein 163 MB großes englisches Spracherkennungsmodell.",
          "Die Modelle werden von Hugging Face geladen und laufen laut den Hugging-Face-Angaben über llama.cpp und Apple MLX. Unter Windows wählen Sie das Modell, das zu Ihrem PC passt."
        ],
        "columns": [
          "Punkt",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Punkt": "Standardmodell",
            "Laut Hersteller": "Poodle 4B, 3,1 GB Download (Notizen 1.4.7)"
          },
          {
            "Punkt": "Größeres Modell",
            "Laut Hersteller": "Saluki 27B, 7,89 GB, „16-GB-Laptop“"
          },
          {
            "Punkt": "Sprachmodell",
            "Laut Hersteller": "Bark 3.0, 163 MB, Englisch (Modellkarte)"
          },
          {
            "Punkt": "Mac-Voraussetzung",
            "Laut Hersteller": "Mac mit Apple Silicon"
          },
          {
            "Punkt": "Windows",
            "Laut Hersteller": "Beta, 64-Bit-PCs, nur für Mitglieder"
          },
          {
            "Punkt": "Modelllizenzen",
            "Laut Hersteller": "Poodle, Woof, Saluki, Bark: CC BY-NC 4.0"
          },
          {
            "Punkt": "Neuere Modelle",
            "Laut Hersteller": "Loyal 6GB, Pack of Pups: Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Die Modelle des Herstellers gibt es auch einzeln.** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) (Apache-2.0) ist eine 6,16-GB-GGUF-Datei mit 262K Kontext; laut Modellkarte braucht sie ein llama.cpp mit dem beigelegten Patch. Zwischen dem 22. und 24. Dezember 2026 erschienen außerdem [Loyal-Puli-30B-Dateien](https://huggingface.co/LoyalAI) unter einer eigenen Lizenz."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Postfach:** Mails nach Wichtig, Kalender, News und Sonstiges sortiert, mit Antwortentwürfen (Windows-Seite).",
          "**Meetings und Diktat:** Notizen und Diktat laut Hersteller auf Ihrem Rechner.",
          "**Besorgungen:** Der Browser-Agent arbeitet in Ihrem Browser und fragt laut Hersteller vor Kaufen, Zahlen, Senden oder Löschen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nutzungsfreigabe abschalten und Funkstille erwarten.** Der tägliche Check-in (App-Version, App geöffnet) läuft weiter.",
          "**Underdog-Gewichte kommerziell nutzen.** Poodle, Woof, Saluki und Bark stehen unter CC BY-NC 4.0 (nicht kommerziell).",
          "**Loyal 6GB in unverändertem llama.cpp laden.** Die Modellkarte verlangt ihren Patch.",
          "**Andere ohne Zustimmung aufnehmen.** Laut Bedingungen liegt das in Ihrer Verantwortung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller verarbeitet Loyal Ihre Inhalte auf Ihrem eigenen Gerät und schickt sie an keinen KI-Dienst Dritter.** Die Datenschutzerklärung (gültig ab 4. Dezember 2026) listet außerdem auf, was der Hersteller tatsächlich erhält."
        ],
        "items": [
          "Laut Erklärung werden E-Mails direkt zwischen Ihrem Rechner und Ihrem E-Mail-Anbieter synchronisiert, es gibt keinen Loyal-E-Mail-Server und keine serverseitige KI, und die Apps enthalten keinen Client und keinen Schlüssel für KI-Dienste von OpenAI, Anthropic oder Google.",
          "Die Mac-App und die Website haben ein Konto: Der Hersteller erhält Ihre E-Mail-Adresse, den Mitgliedsstatus und einen täglichen Check-in (App-Version und ob Sie die App geöffnet haben), dazu tägliche Nutzungszahlen ohne Nachrichteninhalte, solange Sie die Freigabe nicht abschalten; die Nutzungsfreigabe lässt sich ausschalten, der Check-in läuft aber weiter.",
          "Absturzberichte und Feedback werden nur gesendet, wenn Sie das wählen. Ein an eine Bewertung angehängter Feedback-Chat wird zuerst durch ein Modell geleitet, das persönliche Angaben entfernt und laut Erklärung manche übersehen kann. Beiträge, die Sie für andere Mitglieder posten, sind für diese sichtbar.",
          "Laut Erklärung nutzt die Website Werbe-Pixel und PostHog-Analysen, während die Apps kein Werbe-SDK und kein Analyse-SDK von Dritten enthalten.",
          "Die Sicherheitsseite nennt abgeschlossene Penetrationstests von Hacktron AI und Zellic, laufende Audits von OtterSec und einer unabhängigen Forscherin bzw. einem Forscher, eine CASA-Prüfung durch Leviathan Security Group sowie die Freigabe von Google für den Zugriff auf Gmail und Kalender; außerdem soll ein Schalter „Naval mode“ dafür sorgen, dass Loyal nur mit den nötigen Servern spricht.",
          "Die Nutzungsbedingungen nennen Loyal eine frühe Software, die sich ändern, ausfallen oder Daten verlieren kann, weisen darauf hin, dass KI-Ausgaben falsch sein können, machen Sie für in Ihrem Namen gesendete Mails und für die Einwilligung beim Aufnehmen anderer verantwortlich und nennen Loyal kostenlos, mit einer persönlichen Lizenz zum Betrieb auf Ihren Macs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal im Vergleich zu Alternativen",
        "content": [
          "Diese Assistenz-, Meeting- und Diktatwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Loyal",
            "Wählen, wenn": "Sie einen kostenlosen Assistenten für Mail, Kalender, Notizen und Diktat wollen und eine Einladung bekommen",
            "Preis": "Kostenlos; Closed Source"
          },
          {
            "Tool": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Wählen, wenn": "Sie einen Open-Source-Assistenten wollen, der Notizen als Markdown ablegt",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Wählen, wenn": "Sie quelloffene Meeting-Notizen ohne Bot wollen",
            "Preis": "Freemium; MIT"
          },
          {
            "Tool": "[Meetily](/de/power-local-llm/meetily-review)",
            "Wählen, wenn": "Sie lokal ausgerichtete Meeting-Notizen mit offener Lizenz wollen",
            "Preis": "Freemium; MIT"
          },
          {
            "Tool": "[Weesper Transcribe](/de/power-local-llm/weesper-transcribe-review)",
            "Wählen, wenn": "Sie eine Mac-App wollen, die Audio- und Videodateien transkribiert",
            "Preis": "Freemium; Closed Source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Loyal kostenlos?",
            "a": "Ja, laut Nutzungsbedingungen, die sagen, Loyal koste nichts und der Hersteller werde es klar mitteilen, bevor er jemandem etwas berechnet. Der Zugang ist nur auf Einladung möglich. Die FAQ der Startseite sagt, der Hersteller verdiene einen kleinen Anteil, wenn Loyal etwas über Link für Sie kauft, und die Preisseite kennzeichnet ihre Bezahltarif-Karte als Scherz."
          },
          {
            "q": "Funktioniert Loyal offline?",
            "a": "Der Hersteller sagt, die Modelle liefen auf Ihrem Rechner, und die Notizen zu 1.4.7 besagen, Loyal teile Ihnen klar mit, wenn Sie kein Internet haben. E-Mail-Synchronisierung, Web-Besorgungen und Modell-Downloads von Hugging Face brauchen eine Verbindung."
          },
          {
            "q": "Welche Sprachen unterstützt Loyal?",
            "a": "Die gelesenen Seiten nennen keine Sprachliste für die App. Die Modellkarte von Bark 3.0 nennt Englisch. Der Hersteller veröffentlicht auf Hugging Face außerdem eine japanische Variante seines Text-zu-Sprache-Modells Woof, doch die gelesenen Seiten sagen nicht, dass die App sie nutzt. Deutsch wird nicht erwähnt."
          },
          {
            "q": "Kann ich Loyal bei der Arbeit nutzen?",
            "a": "Die FAQ der Startseite sagt Ja und verweist Sicherheitsteams auf die Sicherheitsseite. Die Nutzungsbedingungen gewähren eine persönliche Lizenz zum Betrieb auf Ihren Macs, und die Modellkarten beschränken die Gewichte von Poodle, Woof, Saluki und Bark auf nicht kommerzielle Nutzung. Ob ein Einsatz im Unternehmen abgedeckt ist, muss der Hersteller beantworten; das ist keine Rechtsberatung."
          },
          {
            "q": "Warum heißt Loyal auch Underdog?",
            "a": "Der Hersteller hat das Produkt umbenannt. Kopien der Download- und der Windows-Seite vom 12. und 14. Dezember 2026 sagen sinngemäß, Underdog heiße jetzt Loyal, die Nutzungsbedingungen verweisen für Kontakt noch auf eine Underdog-Adresse, und die Modellnamen tragen weiter das Präfix Underdog. Beide Namen meinen denselben Hersteller."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Loyal passt zu Mac-Nutzern, die eine Einladung bekommen und einen kostenlosen Assistenten für E-Mail, Kalender, Meeting-Notizen und Diktat suchen, dessen Modelle laut Hersteller auf dem Rechner laufen, mit offenen Modellkarten, die zeigen, was der Hersteller einsetzt.",
          "Beachten: Zugang nur auf Einladung, Windows-Build als Beta, App Closed Source, gelesene Release-Notizen bis 29. Oktober 2026, und die Gewichte von Poodle, Woof, Saluki und Bark sind nicht kommerziell nutzbar."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Startseite von Loyal](https://loyal.ai) — Funktionen, Modelle, FAQ und Geräteunterstützung.",
          "[Datenschutzerklärung von Loyal](https://loyal.ai/privacy) — gültig ab 4. Dezember 2026.",
          "[Nutzungsbedingungen von Loyal](https://loyal.ai/terms) — gültig ab 16. Dezember 2026.",
          "[Sicherheitsseite von Loyal](https://loyal.ai/security) — Audits, Datenverarbeitung und Naval mode.",
          "[Loyal-Seite „Ships“](https://loyal.ai/ship) — Release-Notizen bis 1.4.21.",
          "[Loyal für Windows (Beta)](https://loyal.ai/windows) — Windows-Funktionen und Zugang.",
          "[Loyal AI auf Hugging Face](https://huggingface.co/LoyalAI) — Modellkarten, Lizenzen und Dateigrößen.",
          "Die Seiten des Herstellers sperren automatisierte Abrufe, daher las PromptQuorum Kopien aus dem Internet Archive vom 12. bis 19. Dezember 2026; die Hugging-Face-Seiten wurden direkt gelesen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Rowboat Review](/de/power-local-llm/rowboat-review) — ein Open-Source-Assistent für Mail und Meetings.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-es.webp",
    "title": "Loyal (antes Underdog) Review: IA personal para Mac solo con invitación, local según el desarrollador",
    "seoTitle": "Loyal (Underdog) Review: IA para Mac con invitación",
    "intro": "Loyal, antes llamada Underdog, es una app gratuita de IA personal de Loyal AI para Mac con Apple silicon, con una beta para Windows. Según el desarrollador, sus propios modelos pequeños de lenguaje y de voz se ejecutan en tu ordenador y se encargan del correo, el calendario, las notas de reuniones, el dictado y los recados. El acceso es solo con invitación. Esta reseña explica qué se ejecuta dónde, cómo acceder, las licencias, la privacidad y las alternativas.",
    "metaDescription": "Loyal Review: IA personal gratuita para Mac con invitación y modelos publicados abiertamente. Acceso, instalación, licencias, privacidad y alternativas.",
    "twitterDescription": "Loyal (antes Underdog) Review: IA personal gratuita para Mac solo con invitación y beta para Windows; según el desarrollador, los modelos corren en tu equipo.",
    "audience": "Usuarios de Mac que quieren un asistente para correo, calendario, notas de reuniones y dictado y necesitan saber cómo obtener acceso, adónde van los datos, qué licencias se aplican y qué afirmaciones no están verificadas.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "reseña loyal ai",
      "underdog ai reseña",
      "loyal ai app mac",
      "ia personal privada local",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal (antes Underdog) es una IA personal gratuita para Mac cuyo desarrollador publica sus propios modelos en Hugging Face y afirma que funcionan en tu ordenador.** Gestiona correo, calendario, notas de reuniones y dictado; el acceso es solo con invitación, existe una beta para Windows y la app es de código cerrado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Loyal ejecuta su IA en local?",
        "answer": "Sí, según el desarrollador. La página de inicio dice que los resúmenes, borradores y respuestas vienen de un modelo que se ejecuta en tu ordenador, y la política de privacidad afirma que Loyal no envía tus datos a ningún servicio de IA de terceros y no usa IA en servidor. El correo se sincroniza directamente entre tu ordenador y tu proveedor de correo. El desarrollador también publica sus modelos abiertamente, entre ellos [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb), un modelo de clase 27B en un solo archivo de 6,16 GB bajo Apache-2.0.",
        "bullets": [
          "Gratis, pero solo con invitación: la página de descarga pide el correo de la invitación o un enlace de invitación y, si no tienes, te guarda un puesto en la cola.",
          "Hoy, un Mac con Apple silicon; una beta para PC de 64 bits con Windows; iPhone y iPad figuran como «próximamente».",
          "Última nota de versión leída: 1.4.21 para Mac, del 29 de octubre de 2026; el producto cambió de nombre después, así que pueden existir versiones más nuevas."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Loyal",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-loyal"
      },
      {
        "label": "Cómo empezar con Loyal",
        "anchor": "setup"
      },
      {
        "label": "Modelos y hardware",
        "anchor": "ai-modes"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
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
            "text": "Loyal, antes Underdog, es una app gratuita de IA personal para Mac, solo con invitación, que según su desarrollador ejecuta modelos propios en tu ordenador para gestionar correo, calendario, notas de reuniones y dictado."
          },
          {
            "type": "plain-terms",
            "text": "Recibes una invitación, instalas la app y conectas tus cuentas de Google o Microsoft. Según el desarrollador, modelos pequeños clasifican y redactan correo y hacen notas de reuniones y dictado en tu Mac, y el agente de navegador pregunta antes de comprar, pagar, enviar o borrar."
          }
        ],
        "items": [
          "De Loyal AI (Automaton Research Inc. dba Loyal AI); beta gratuita solo con invitación para Mac con Apple silicon, beta para PC de 64 bits con Windows, iPhone y iPad figuran como «próximamente».",
          "Según el desarrollador, los modelos se ejecutan en tu ordenador y ningún contenido va a un servicio de IA en la nube; el correo se sincroniza directamente entre tu ordenador y tu proveedor.",
          "La app es de código cerrado. Los pesos de los modelos Underdog Poodle, Woof, Saluki y Bark en Hugging Face usan CC BY-NC 4.0 (no comercial); sus modelos más nuevos Loyal 6GB y Pack of Pups usan Apache-2.0.",
          "Última nota de versión leída: 1.4.21 del 29 de octubre de 2026; después el producto pasó a llamarse Loyal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Loyal de forma práctica ni ha revisado su tráfico de red; las afirmaciones sobre modelos y privacidad son del desarrollador."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Loyal",
        "content": [
          "**Loyal solo está disponible con una invitación del desarrollador.** La página de descarga pide el correo al que llegó la invitación o un enlace de invitación; sin ellos, te guarda un puesto en la cola. La app para Mac necesita un Mac con Apple silicon; la beta para Windows es para PC de 64 bits y también es solo para miembros."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[loyal.ai](https://loyal.ai)"
          },
          {
            "Elemento": "Invitación y descarga",
            "Enlace": "[Adopta a Loyal (acceso con invitación)](https://loyal.ai/download)"
          },
          {
            "Elemento": "Beta para Windows",
            "Enlace": "[Loyal para Windows (beta)](https://loyal.ai/windows)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Página «Ships» de Loyal](https://loyal.ai/ship)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Loyal](https://loyal.ai/privacy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos del servicio de Loyal](https://loyal.ai/terms)"
          },
          {
            "Elemento": "Página de seguridad",
            "Enlace": "[Página de seguridad de Loyal](https://loyal.ai/security)"
          },
          {
            "Elemento": "Modelos",
            "Enlace": "[Loyal AI en Hugging Face](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "Los términos y la página de precios dicen que Loyal es gratis; la tarjeta del plan de pago está marcada por la propia página como una broma. La FAQ de la página de inicio dice que el desarrollador gana una pequeña parte cuando Loyal compra algo por ti a través de Link."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Loyal"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Loyal": "1.4.21 (Mac, build 185)"
          },
          {
            "Atributo": "Publicada",
            "Loyal": "29 de octubre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Loyal": "Versión 1.4.21, 29 de octubre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Loyal": "App propietaria; pesos CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Loyal": "Mac (Apple silicon); beta para Windows"
          },
          {
            "Atributo": "Precio",
            "Loyal": "Gratis"
          },
          {
            "Atributo": "Acceso",
            "Loyal": "Beta solo con invitación"
          },
          {
            "Atributo": "Desarrollador",
            "Loyal": "Loyal AI (Automaton Research Inc. dba Loyal AI)"
          },
          {
            "Atributo": "Sede",
            "Loyal": "No figura en las páginas leídas"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "Qué hace Loyal",
        "content": [
          "**Según el desarrollador, Loyal es una IA personal privada que gestiona correo, calendario, notas de reuniones, dictado y recados en tu propio ordenador.** La página de inicio habla de una bandeja de entrada y un calendario conectados a tus cuentas de Google o Microsoft, notas de reuniones y dictado, y un agente de navegador que hace recados en tu propio navegador. La página de Windows añade respuestas redactadas, correo clasificado en Importante, Calendario, Noticias y Otros, una lista de tareas que se rellena con correos y reuniones, y un modo experimental que usa Chrome por ti.",
          "Las notas de versión mencionan funciones como Buy with Link, en la que Loyal paga con una tarjeta de un solo uso de Link que tú apruebas (1.4.1), canciones escritas en el chat (1.4.21) y una app Health en beta. El producto se llamaba Underdog hasta hace poco: las páginas de descarga y de Windows, leídas en copias del 12 y el 14 de diciembre de 2026, dicen que Underdog ahora es Loyal, y los modelos conservan el prefijo Underdog."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo empezar con Loyal",
        "content": [
          "**Todo empieza con una invitación.**"
        ],
        "numberedItems": [
          "Abre la [página de descarga](https://loyal.ai/download) e introduce el correo invitado o el enlace de invitación; sin ellos entras en la lista de espera.",
          "Instala la app en un Mac con Apple silicon, o la beta de Windows para miembros en un PC de 64 bits.",
          "Conecta tus cuentas de Google o Microsoft para correo y calendario.",
          "Deja que descargue el modelo; las notas 1.4.7 indican 3,1 GB para Poodle 4B, el predeterminado.",
          "Decide si dejas activado el envío de datos de uso."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modelos y hardware",
        "content": [
          "**El desarrollador dice que la app usa modelos propios: Poodle 4B como modelo predeterminado desde la versión 1.4.7, el más grande Saluki 27B, Woof y Bark 3.0 para voz.** Las notas de 1.4.7 indican una descarga de 3.1 GB para Poodle 4B. La página de Saluki dice que su archivo de 7.89 GB funciona en un portátil de 16 GB, y la ficha de Bark 3.0 describe un modelo de reconocimiento de voz en inglés de 163 MB.",
          "Los modelos se descargan de Hugging Face y, según las notas de Hugging Face, se ejecutan con llama.cpp y Apple MLX. En Windows eliges el modelo que encaja con tu PC."
        ],
        "columns": [
          "Elemento",
          "Lo que dice el desarrollador"
        ],
        "rows": [
          {
            "Elemento": "Modelo predeterminado",
            "Lo que dice el desarrollador": "Poodle 4B, descarga de 3.1 GB (notas 1.4.7)"
          },
          {
            "Elemento": "Modelo mayor",
            "Lo que dice el desarrollador": "Saluki 27B, 7.89 GB, «portátil de 16 GB»"
          },
          {
            "Elemento": "Modelo de voz",
            "Lo que dice el desarrollador": "Bark 3.0, 163 MB, inglés (ficha del modelo)"
          },
          {
            "Elemento": "Requisito en Mac",
            "Lo que dice el desarrollador": "Mac con Apple silicon"
          },
          {
            "Elemento": "Windows",
            "Lo que dice el desarrollador": "Beta, PC de 64 bits, solo miembros"
          },
          {
            "Elemento": "Licencias de modelos",
            "Lo que dice el desarrollador": "Poodle, Woof, Saluki, Bark: CC BY-NC 4.0"
          },
          {
            "Elemento": "Modelos más nuevos",
            "Lo que dice el desarrollador": "Loyal 6GB, Pack of Pups: Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Los modelos del desarrollador también se pueden obtener por separado.** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) (Apache-2.0) es un archivo GGUF de 6,16 GB con 262K de contexto; su ficha exige llama.cpp con el parche incluido. Entre el 22 y el 24 de diciembre de 2026 también publicó archivos [Loyal Puli 30B](https://huggingface.co/LoyalAI) con licencia propia."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Bandeja de entrada:** correo ordenado en Important, Calendar, News y Other con respuestas redactadas (página de Windows).",
          "**Reuniones y dictado:** notas y dictado en tu equipo, según el desarrollador.",
          "**Recados:** el agente usa tu navegador y pregunta antes de comprar, pagar, enviar o borrar, según el desarrollador."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Desactivar el uso compartido y esperar silencio.** El registro diario (versión y si abriste la app) sigue activo.",
          "**Usar los pesos Underdog con fines comerciales.** Poodle, Woof, Saluki y Bark son CC BY-NC 4.0, no comercial.",
          "**Cargar Loyal 6GB en llama.cpp sin cambios.** La ficha exige su parche.",
          "**Grabar a otros sin consentimiento.** Los términos lo dejan bajo tu responsabilidad."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el desarrollador, Loyal procesa tu contenido en tu propio dispositivo y no lo envía a ningún servicio de IA de terceros.** La política de privacidad (en vigor desde el 4 de diciembre de 2026) también enumera lo que el desarrollador sí recibe."
        ],
        "items": [
          "La política dice que el correo se sincroniza directamente entre tu ordenador y tu proveedor de correo, que no hay servidor de correo de Loyal ni IA en servidor, y que sus apps no contienen cliente ni clave de servicios de IA de OpenAI, Anthropic o Google.",
          "La app para Mac y el sitio web tienen cuenta: el desarrollador recibe tu correo electrónico, el estado de tu membresía y un registro diario (versión de la app y si abriste la app), además de recuentos diarios de uso sin contenido de mensajes si dejas activado el uso compartido; puedes desactivarlo, pero el registro diario sigue ejecutándose.",
          "Los informes de fallos y los comentarios solo se envían si tú decides enviarlos. Un chat adjunto a una valoración pasa primero por un modelo que elimina datos personales, que según la política puede pasar por alto algunos. Lo que publicas para otros miembros les resulta visible.",
          "La política dice que el sitio web usa píxeles publicitarios y analítica de PostHog, mientras que las apps no incluyen SDK publicitario ni de analítica de terceros.",
          "La página de seguridad enumera pruebas de penetración de Hacktron AI y Zellic como terminadas, auditorías de OtterSec y de una investigadora o investigador independiente como en curso, una evaluación CASA de Leviathan Security Group y la aprobación de Google para leer Gmail y Calendar, y dice que un interruptor «Naval mode» hace que Loyal hable solo con los servidores que necesita.",
          "Los términos describen Loyal como software temprano que puede cambiar, fallar o perder datos, advierten de que la salida de la IA puede ser errónea, te hacen responsable del correo enviado en tu nombre y de obtener consentimiento antes de grabar a otras personas, y dicen que es gratis con una licencia personal para ejecutarlo en tus Mac."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal frente a las alternativas",
        "content": [
          "Estas herramientas de asistente, reuniones y dictado también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Loyal",
            "Elígela si": "Quieres un asistente gratuito para correo, calendario, notas y dictado y puedes conseguir invitación",
            "Precio": "Gratis; código cerrado"
          },
          {
            "Herramienta": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Elígela si": "Quieres un asistente de código abierto que guarda notas en Markdown",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Elígela si": "Quieres notas de reuniones de código abierto y sin bot",
            "Precio": "Freemium; MIT"
          },
          {
            "Herramienta": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela si": "Quieres notas de reuniones con enfoque local y licencia abierta",
            "Precio": "Freemium; MIT"
          },
          {
            "Herramienta": "[Weesper Transcribe](/es/power-local-llm/weesper-transcribe-review)",
            "Elígela si": "Quieres una app de Mac que transcriba archivos de audio y vídeo",
            "Precio": "Freemium; código cerrado"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Loyal?",
            "a": "Sí, según los términos, que dicen que Loyal no cuesta nada y que el desarrollador avisará con claridad antes de cobrar a nadie. El acceso es solo con invitación. La FAQ de la página de inicio dice que el desarrollador gana una pequeña parte cuando Loyal compra algo por ti a través de Link, y la página de precios marca su tarjeta de plan de pago como una broma."
          },
          {
            "q": "¿Funciona Loyal sin conexión?",
            "a": "El desarrollador dice que los modelos se ejecutan en tu ordenador, y las notas de 1.4.7 dicen que Loyal te avisa con claridad cuando no tienes internet. La sincronización del correo, los recados web y las descargas de modelos desde Hugging Face necesitan conexión."
          },
          {
            "q": "¿Qué idiomas admite Loyal?",
            "a": "Las páginas leídas no dan una lista de idiomas de la app. La ficha del modelo Bark 3.0 indica inglés. El desarrollador también publica en Hugging Face una variante japonesa de su modelo de texto a voz Woof, pero las páginas leídas no dicen que la app la use. El español no se menciona."
          },
          {
            "q": "¿Puedo usar Loyal en el trabajo?",
            "a": "La FAQ de la página de inicio dice que sí y remite a los equipos de seguridad a su página de seguridad. Los términos conceden una licencia personal para ejecutar Loyal en tus Mac, y las fichas de modelos limitan los pesos de Poodle, Woof, Saluki y Bark al uso no comercial. Si un despliegue en una empresa queda cubierto es una pregunta para el desarrollador; esto no es asesoramiento legal."
          },
          {
            "q": "¿Por qué Loyal también se llama Underdog?",
            "a": "El desarrollador cambió el nombre del producto. Copias de sus páginas de descarga y de Windows del 12 y el 14 de diciembre de 2026 dicen que Underdog ahora es Loyal, los términos aún remiten a una dirección de Underdog para contacto y los nombres de los modelos conservan el prefijo Underdog. Ambos nombres se refieren al mismo desarrollador."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Loyal encaja con usuarios de Mac que pueden conseguir una invitación y quieren un asistente gratuito para correo, calendario, notas de reuniones y dictado cuyos modelos, según el desarrollador, se ejecutan en el ordenador, con fichas de modelos abiertas que muestran lo que usa el desarrollador.",
          "Ten en cuenta: acceso solo con invitación, versión de Windows en beta, app de código cerrado, notas de versión leídas hasta el 29 de octubre de 2026 y pesos Poodle, Woof, Saluki y Bark no comerciales."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio de Loyal](https://loyal.ai) — funciones, modelos, FAQ y dispositivos admitidos.",
          "[Política de privacidad de Loyal](https://loyal.ai/privacy) — en vigor desde el 4 de diciembre de 2026.",
          "[Términos del servicio de Loyal](https://loyal.ai/terms) — en vigor desde el 16 de diciembre de 2026.",
          "[Página de seguridad de Loyal](https://loyal.ai/security) — auditorías, tratamiento de datos y Naval mode.",
          "[Página «Ships» de Loyal](https://loyal.ai/ship) — notas de versión hasta la 1.4.21.",
          "[Loyal para Windows (beta)](https://loyal.ai/windows) — funciones y acceso en Windows.",
          "[Loyal AI en Hugging Face](https://huggingface.co/LoyalAI) — fichas de modelos, licencias y tamaños de archivo.",
          "Las páginas del desarrollador bloquean la lectura automática, así que PromptQuorum leyó copias del Internet Archive del 12 al 19 de diciembre de 2026; las páginas de Hugging Face se leyeron directamente."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Reseña de Rowboat](/es/power-local-llm/rowboat-review) — un asistente de código abierto para correo y reuniones.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-fr.webp",
    "title": "Loyal (ex-Underdog) Review : IA personnelle pour Mac sur invitation, locale selon l’éditeur",
    "seoTitle": "Loyal (Underdog) Review : IA pour Mac sur invitation",
    "intro": "Loyal, anciennement appelée Underdog, est une application gratuite d’IA personnelle de Loyal AI pour les Mac à puce Apple, avec une bêta pour Windows. Selon l’éditeur, ses propres petits modèles de langage et de reconnaissance vocale s’exécutent sur votre ordinateur et gèrent e-mails, agenda, notes de réunion, dictée et courses. L’accès se fait uniquement sur invitation. Cet avis explique ce qui tourne où, comment obtenir un accès, les licences, la confidentialité et les alternatives.",
    "metaDescription": "Loyal Review : IA personnelle gratuite pour Mac sur invitation, avec des modèles publiés ouvertement. Accès, installation, licences, confidentialité.",
    "twitterDescription": "Loyal (ex-Underdog) Review : IA personnelle gratuite pour Mac sur invitation, bêta Windows ; selon l’éditeur, les modèles tournent sur votre ordinateur.",
    "audience": "Utilisateurs de Mac qui veulent un assistant pour e-mails, agenda, notes de réunion et dictée et doivent savoir comment obtenir l’accès, où vont les données, quelles licences s’appliquent et quelles déclarations ne sont pas vérifiées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "test loyal ai",
      "test underdog ai",
      "loyal ai app mac",
      "ia personnelle privée locale",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal (ex-Underdog) est une IA personnelle gratuite pour Mac dont l’éditeur publie ses propres modèles sur Hugging Face et dit qu’ils tournent sur votre ordinateur.** Elle gère e-mails, agenda, notes de réunion et dictée ; l’accès se fait sur invitation, une bêta Windows existe et l’application est propriétaire.",
    "quickAnswerTop": {
      "fr": {
        "question": "Loyal exécute-t-elle son IA en local ?",
        "answer": "Oui, selon l’éditeur. La page d’accueil dit que les résumés, brouillons et réponses viennent d’un modèle qui tourne sur votre ordinateur, et la politique de confidentialité affirme que Loyal n’envoie vos données à aucun service d’IA tiers et n’utilise pas d’IA côté serveur. Le courrier se synchronise directement entre votre ordinateur et votre fournisseur de messagerie. L’éditeur publie aussi ses modèles ouvertement, dont [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb), un modèle de classe 27B dans un seul fichier de 6,16 Go sous Apache-2.0.",
        "bullets": [
          "Gratuite, mais sur invitation : la page de téléchargement demande l’e-mail de l’invitation ou un lien d’invitation et, sinon, vous met en file d’attente.",
          "Aujourd’hui, un Mac à puce Apple ; une bêta pour PC Windows 64 bits ; l’iPhone et l’iPad sont annoncés comme « bientôt disponibles ».",
          "Dernière note de version lue : 1.4.21 pour Mac, datée du 29 octobre 2026 ; le produit a été renommé depuis, de plus récentes versions peuvent donc exister."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Loyal",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-loyal"
      },
      {
        "label": "Bien démarrer avec Loyal",
        "anchor": "setup"
      },
      {
        "label": "Modèles et matériel",
        "anchor": "ai-modes"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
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
        "label": "Pour aller plus loin",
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
            "text": "Loyal, anciennement Underdog, est une application gratuite d’IA personnelle pour Mac, sur invitation, qui selon son éditeur exécute ses propres modèles sur votre ordinateur pour gérer e-mails, agenda, notes de réunion et dictée."
          },
          {
            "type": "plain-terms",
            "text": "Vous recevez une invitation, installez l’application et connectez vos comptes Google ou Microsoft. Selon l’éditeur, de petits modèles trient et rédigent alors les e-mails, prennent des notes de réunion et la dictée sur votre Mac, et l’agent de navigation demande confirmation avant d’acheter, de payer, d’envoyer ou de supprimer."
          }
        ],
        "items": [
          "Éditée par Loyal AI (Automaton Research Inc. dba Loyal AI) ; bêta gratuite sur invitation pour Mac à puce Apple, bêta Windows pour PC 64 bits, iPhone et iPad annoncés comme « bientôt disponibles ».",
          "Selon l’éditeur, les modèles tournent sur votre ordinateur et aucun contenu ne part vers un service d’IA dans le cloud ; le courrier se synchronise directement entre votre ordinateur et votre fournisseur.",
          "L’application est à code fermé. Les poids des modèles Underdog Poodle, Woof, Saluki et Bark sur Hugging Face sont sous CC BY-NC 4.0 (non commercial) ; ses modèles plus récents Loyal 6GB et Pack of Pups sont sous Apache-2.0.",
          "Dernière note de version lue : 1.4.21 du 29 octobre 2026 ; le produit a ensuite été renommé Loyal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Loyal en conditions réelles ni vérifié son trafic réseau ; les déclarations sur les modèles et la confidentialité sont celles de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Loyal",
        "content": [
          "**Loyal n’est disponible que sur invitation de l’éditeur.** La page de téléchargement demande l’e-mail auquel l’invitation a été envoyée ou un lien d’invitation ; à défaut, elle vous met en file d’attente. L’application Mac exige un Mac à puce Apple ; la bêta Windows est destinée aux PC 64 bits et réservée aux membres."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[loyal.ai](https://loyal.ai)"
          },
          {
            "Élément": "Invitation et téléchargement",
            "Lien": "[Adopter Loyal (connexion sur invitation)](https://loyal.ai/download)"
          },
          {
            "Élément": "Bêta Windows",
            "Lien": "[Loyal pour Windows (bêta)](https://loyal.ai/windows)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Page « Ships » de Loyal](https://loyal.ai/ship)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Loyal](https://loyal.ai/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation de Loyal](https://loyal.ai/terms)"
          },
          {
            "Élément": "Page de sécurité",
            "Lien": "[Page de sécurité de Loyal](https://loyal.ai/security)"
          },
          {
            "Élément": "Modèles",
            "Lien": "[Loyal AI sur Hugging Face](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "Les conditions et la page des tarifs disent que Loyal est gratuite ; la carte du forfait payant est signalée par la page elle-même comme une plaisanterie. La FAQ de la page d’accueil indique que l’éditeur touche une petite part quand Loyal achète quelque chose pour vous via Link."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Loyal"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Loyal": "1.4.21 (Mac, build 185)"
          },
          {
            "Attribut": "Publiée le",
            "Loyal": "29 octobre 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Loyal": "Version 1.4.21, 29 octobre 2026"
          },
          {
            "Attribut": "Licence",
            "Loyal": "App propriétaire ; poids CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "Attribut": "Plateforme",
            "Loyal": "Mac (puce Apple) ; bêta Windows"
          },
          {
            "Attribut": "Prix",
            "Loyal": "Gratuit"
          },
          {
            "Attribut": "Accès",
            "Loyal": "Bêta sur invitation"
          },
          {
            "Attribut": "Éditeur",
            "Loyal": "Loyal AI (Automaton Research Inc. dba Loyal AI)"
          },
          {
            "Attribut": "Siège",
            "Loyal": "Non indiqué sur les pages lues"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "Ce que fait Loyal",
        "content": [
          "**Selon l’éditeur, Loyal est une IA personnelle privée qui gère e-mails, agenda, notes de réunion, dictée et courses sur votre propre ordinateur.** La page d’accueil cite une boîte de réception et un agenda reliés à vos comptes Google ou Microsoft, des notes de réunion et la dictée, ainsi qu’un agent de navigation qui fait des courses dans votre propre navigateur. La page Windows ajoute des réponses rédigées, un courrier classé en Important, Agenda, Actualités et Autres, une liste de tâches alimentée par les e-mails et les réunions, et un mode expérimental qui utilise Chrome à votre place.",
          "Les notes de version citent des fonctions comme Buy with Link, où Loyal paie avec une carte à usage unique de Link que vous approuvez (1.4.1), des chansons écrites dans le chat (1.4.21) et une application Health en bêta. Le produit s’appelait Underdog jusqu’à récemment : les pages de téléchargement et Windows, lues dans des copies des 12 et 14 décembre 2026, disent qu’Underdog s’appelle désormais Loyal, et les modèles gardent le préfixe Underdog."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Bien démarrer avec Loyal",
        "content": [
          "**Tout commence par une invitation.**"
        ],
        "numberedItems": [
          "Ouvrez la [page de téléchargement](https://loyal.ai/download) et saisissez l’e-mail invité ou le lien d’invitation ; sinon vous rejoignez la file d’attente.",
          "Installez l’app sur un Mac Apple silicon, ou la bêta Windows réservée aux membres sur un PC 64 bits.",
          "Connectez vos comptes Google ou Microsoft pour le courrier et l’agenda.",
          "Laissez le modèle se télécharger ; les notes 1.4.7 indiquent 3,1 Go pour Poodle 4B, le modèle par défaut.",
          "Décidez si le partage d’usage reste activé."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modèles et matériel",
        "content": [
          "**L’éditeur indique que l’application utilise ses propres modèles : Poodle 4B par défaut depuis la version 1.4.7, le plus grand Saluki 27B, Woof et Bark 3.0 pour la voix.** Les notes de 1.4.7 donnent un téléchargement de 3.1 Go pour Poodle 4B. La page de Saluki dit que son fichier de 7.89 Go tourne sur un portable de 16 Go, et la fiche de Bark 3.0 décrit un modèle anglais de reconnaissance vocale de 163 Mo.",
          "Les modèles sont téléchargés depuis Hugging Face et, d’après les notes de Hugging Face, s’exécutent via llama.cpp et Apple MLX. Sous Windows, vous choisissez le modèle adapté à votre PC."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Modèle par défaut",
            "Selon l’éditeur": "Poodle 4B, téléchargement de 3.1 Go (notes 1.4.7)"
          },
          {
            "Élément": "Modèle plus grand",
            "Selon l’éditeur": "Saluki 27B, 7.89 Go, « portable de 16 Go »"
          },
          {
            "Élément": "Modèle vocal",
            "Selon l’éditeur": "Bark 3.0, 163 Mo, anglais (fiche du modèle)"
          },
          {
            "Élément": "Exigence Mac",
            "Selon l’éditeur": "Mac à puce Apple"
          },
          {
            "Élément": "Windows",
            "Selon l’éditeur": "Bêta, PC 64 bits, réservé aux membres"
          },
          {
            "Élément": "Licences des modèles",
            "Selon l’éditeur": "Poodle, Woof, Saluki, Bark : CC BY-NC 4.0"
          },
          {
            "Élément": "Modèles plus récents",
            "Selon l’éditeur": "Loyal 6GB, Pack of Pups : Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Les modèles de l’éditeur s’obtiennent aussi séparément.** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) (Apache-2.0) est un fichier GGUF de 6,16 Go avec 262K de contexte ; sa fiche demande une version de llama.cpp avec le correctif fourni. Entre le 22 et le 24 décembre 2026, des fichiers [Loyal Puli 30B](https://huggingface.co/LoyalAI) sont aussi parus sous une licence propre."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Boîte de réception :** courrier trié en Important, Calendar, News et Other, avec réponses rédigées (page Windows).",
          "**Réunions et dictée :** notes et dictée sur votre ordinateur, selon l’éditeur.",
          "**Courses en ligne :** l’agent navigue dans votre navigateur et demande avant d’acheter, payer, envoyer ou supprimer, selon l’éditeur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Couper le partage d’usage en attendant le silence.** Le check-in quotidien (version, ouverture de l’app) continue.",
          "**Utiliser les poids Underdog à des fins commerciales.** Poodle, Woof, Saluki et Bark sont sous CC BY-NC 4.0, non commerciale.",
          "**Charger Loyal 6GB dans llama.cpp standard.** La fiche du modèle exige son correctif.",
          "**Enregistrer autrui sans consentement.** Les conditions vous en rendent responsable."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, Loyal traite votre contenu sur votre appareil et ne l’envoie à aucun service d’IA tiers.** La politique de confidentialité (en vigueur depuis le 4 décembre 2026) énumère aussi ce que l’éditeur reçoit réellement."
        ],
        "items": [
          "La politique dit que le courrier se synchronise directement entre votre ordinateur et votre fournisseur de messagerie, qu’il n’existe ni serveur de messagerie Loyal ni IA côté serveur, et que ses applications ne contiennent ni client ni clé pour des services d’IA d’OpenAI, d’Anthropic ou de Google.",
          "L’application Mac et le site web ont un compte : l’éditeur reçoit votre adresse e-mail, votre statut de membre et un enregistrement quotidien (version de l’application et ouverture ou non de l’application), ainsi que des compteurs d’usage quotidiens sans contenu de message si vous laissez le partage activé ; vous pouvez le désactiver, mais l’enregistrement quotidien continue.",
          "Les rapports de plantage et les retours ne sont envoyés que si vous choisissez de les envoyer. Une conversation jointe à une évaluation passe d’abord par un modèle qui retire les informations personnelles, ce qui, selon la politique, peut en laisser passer. Ce que vous publiez pour d’autres membres leur est visible.",
          "La politique dit que le site web utilise des pixels publicitaires et l’analyse PostHog, alors que les applications n’incluent ni SDK publicitaire ni SDK d’analyse tiers.",
          "La page de sécurité présente comme terminés des tests d’intrusion de Hacktron AI et de Zellic, comme en cours des audits d’OtterSec et d’un chercheur indépendant, une évaluation CASA de Leviathan Security Group et l’approbation de Google pour lire Gmail et Agenda, et indique qu’un interrupteur « Naval mode » limite Loyal aux seuls serveurs nécessaires.",
          "Les conditions décrivent Loyal comme un logiciel précoce qui peut changer, tomber en panne ou perdre des données, avertissent que les sorties de l’IA peuvent être fausses, vous rendent responsable des e-mails envoyés en votre nom et du consentement avant d’enregistrer d’autres personnes, et indiquent que l’application est gratuite, avec une licence personnelle pour l’exécuter sur vos Mac."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal face aux alternatives",
        "content": [
          "Ces outils d’assistant, de réunion et de dictée figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Loyal",
            "À choisir si": "Vous voulez un assistant gratuit pour e-mails, agenda, notes et dictée et pouvez obtenir une invitation",
            "Prix": "Gratuit ; code fermé"
          },
          {
            "Outil": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "À choisir si": "Vous voulez un assistant open source qui garde les notes en Markdown",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "À choisir si": "Vous voulez des notes de réunion open source, sans robot",
            "Prix": "Freemium ; MIT"
          },
          {
            "Outil": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez des notes de réunion axées sur le local, sous licence ouverte",
            "Prix": "Freemium ; MIT"
          },
          {
            "Outil": "[Weesper Transcribe](/fr/power-local-llm/weesper-transcribe-review)",
            "À choisir si": "Vous voulez une app Mac qui transcrit des fichiers audio et vidéo",
            "Prix": "Freemium ; code fermé"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Loyal est-elle gratuite ?",
            "a": "Oui, selon les conditions, qui disent que Loyal ne coûte rien et que l’éditeur préviendra clairement avant de facturer qui que ce soit. L’accès se fait uniquement sur invitation. La FAQ de la page d’accueil indique que l’éditeur touche une petite part quand Loyal achète quelque chose pour vous via Link, et la page des tarifs marque sa carte de forfait payant comme une plaisanterie."
          },
          {
            "q": "Loyal fonctionne-t-elle hors ligne ?",
            "a": "L’éditeur dit que les modèles tournent sur votre ordinateur, et les notes de 1.4.7 indiquent que Loyal vous le signale clairement quand vous n’avez pas d’internet. La synchronisation du courrier, les courses sur le web et les téléchargements de modèles depuis Hugging Face exigent une connexion."
          },
          {
            "q": "Quelles langues Loyal prend-elle en charge ?",
            "a": "Les pages lues ne donnent pas de liste de langues pour l’application. La fiche du modèle Bark 3.0 indique l’anglais. L’éditeur publie aussi sur Hugging Face une variante japonaise de son modèle de synthèse vocale Woof, mais les pages lues ne disent pas que l’application l’utilise. Le français n’est pas mentionné."
          },
          {
            "q": "Puis-je utiliser Loyal au travail ?",
            "a": "La FAQ de la page d’accueil répond oui et renvoie les équipes de sécurité à sa page de sécurité. Les conditions accordent une licence personnelle pour exécuter Loyal sur vos Mac, et les fiches de modèles limitent les poids de Poodle, Woof, Saluki et Bark à un usage non commercial. Savoir si un déploiement en entreprise est couvert est une question à poser à l’éditeur ; ceci n’est pas un avis juridique."
          },
          {
            "q": "Pourquoi Loyal s’appelle-t-elle aussi Underdog ?",
            "a": "L’éditeur a renommé le produit. Des copies de ses pages de téléchargement et Windows des 12 et 14 décembre 2026 disent qu’Underdog s’appelle désormais Loyal, les conditions renvoient encore à une adresse Underdog pour le contact et les noms des modèles gardent le préfixe Underdog. Les deux noms désignent le même éditeur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Loyal convient aux utilisateurs de Mac qui peuvent obtenir une invitation et veulent un assistant gratuit pour e-mails, agenda, notes de réunion et dictée dont les modèles, selon l’éditeur, tournent sur l’ordinateur, avec des fiches de modèles ouvertes qui montrent ce que l’éditeur exécute.",
          "À garder en tête : accès sur invitation, version Windows en bêta, application propriétaire, notes de version lues arrêtées au 29 octobre 2026, et poids Poodle, Woof, Saluki et Bark non commerciaux."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil de Loyal](https://loyal.ai) — fonctions, modèles, FAQ et appareils pris en charge.",
          "[Politique de confidentialité de Loyal](https://loyal.ai/privacy) — en vigueur depuis le 4 décembre 2026.",
          "[Conditions d’utilisation de Loyal](https://loyal.ai/terms) — en vigueur depuis le 16 décembre 2026.",
          "[Page de sécurité de Loyal](https://loyal.ai/security) — audits, traitement des données et Naval mode.",
          "[Page « Ships » de Loyal](https://loyal.ai/ship) — notes de version jusqu’à la 1.4.21.",
          "[Loyal pour Windows (bêta)](https://loyal.ai/windows) — fonctions et accès sous Windows.",
          "[Loyal AI sur Hugging Face](https://huggingface.co/LoyalAI) — fiches de modèles, licences et tailles de fichiers.",
          "Les pages de l’éditeur bloquent la lecture automatique ; PromptQuorum a donc lu des copies de l’Internet Archive datées du 12 au 19 décembre 2026 ; les pages Hugging Face ont été lues directement."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Outils locaux de voix et d’audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Rowboat Review](/fr/power-local-llm/rowboat-review) — un assistant open source pour e-mails et réunions.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-ja.webp",
    "title": "Loyal（旧Underdog）レビュー：招待制のMac向けパーソナルAI、メーカーによればローカル動作",
    "seoTitle": "Loyal（旧Underdog）レビュー：招待制のMac向けAI",
    "intro": "Loyal（旧称Underdog）は、Loyal AIが提供するApple silicon搭載Mac向けの無料パーソナルAIアプリで、Windows版はベータです。メーカーによると、独自の小型言語モデルと音声モデルがパソコン上で動き、メール、カレンダー、会議メモ、音声入力、用事の代行を担います。利用は招待制です。このレビューでは、何がどこで動くか、利用方法、ライセンス、プライバシー、代替ツールを解説します。",
    "metaDescription": "Loyal（旧Underdog）は招待制の無料パーソナルAI（Mac向け）。メーカーによるとモデルはパソコン上で動作。入手方法、ライセンス、プライバシー、制約を確認しました。",
    "twitterDescription": "Loyal（旧Underdog）レビュー：招待制の無料パーソナルAI。Mac版とWindowsベータ版があり、開発元はモデルがPC上で動くと説明しています。",
    "audience": "メール、カレンダー、会議メモ、音声入力のアシスタントを探すMacユーザーで、入手方法、データの行き先、適用されるライセンス、未検証の主張を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "loyal ai レビュー",
      "underdog ai レビュー",
      "loyal ai mac アプリ",
      "プライベート パーソナルAI ローカル",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal（旧Underdog）は、開発元が自社モデルをHugging Faceで公開し、そのモデルがあなたのPCで動くと説明している、Mac向けの無料パーソナルAIです。** メール、カレンダー、会議メモ、音声入力に対応します。利用は招待制で、Windows版はベータ、アプリ本体はソース非公開です。",
    "quickAnswerTop": {
      "ja": {
        "question": "LoyalのAIはローカルで動きますか？",
        "answer": "メーカーによると、はい。ホームページでは要約、下書き、回答はパソコン上で動くモデルが生成するとされ、プライバシーポリシーでは、データをサードパーティのAIサービスに送らず、サーバー側のAIも使わないと説明されています。メールはパソコンとメールプロバイダーの間で直接同期されます。開発元はモデルも公開しています。[Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb)は27Bクラスを6.16GBの1ファイルに収めたApache-2.0のモデルです。",
        "bullets": [
          "無料ですが招待制です。ダウンロードページでは招待メールまたは招待リンクを入力し、持っていなければ順番待ちに登録されます。",
          "現在はApple silicon搭載Macが対象で、Windowsは64ビットPC向けのベータです。iPhoneとiPadは「近日対応」とされています。",
          "確認できた最新のリリースノートはMac版1.4.21（2026年10月29日付）です。その後に製品名が変わったため、新しいビルドがある可能性があります。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Loyalの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-loyal"
      },
      {
        "label": "Loyalの始め方",
        "anchor": "setup"
      },
      {
        "label": "モデルとハードウェア",
        "anchor": "ai-modes"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Loyal（旧Underdog）は、招待制の無料パーソナルAIアプリ（Mac向け）で、メーカーによると独自モデルをパソコン上で動かし、メール、カレンダー、会議メモ、音声入力を処理します。"
          },
          {
            "type": "plain-terms",
            "text": "招待を受けてアプリをインストールし、GoogleまたはMicrosoftのアカウントを接続します。メーカーによると、小型モデルがMac上でメールの仕分けと下書き、会議メモ、音声入力を行い、ブラウザエージェントは購入、支払い、送信、削除の前に確認を求めます。"
          }
        ],
        "items": [
          "提供元はLoyal AI（Automaton Research Inc. dba Loyal AI）。Apple silicon搭載Mac向けの招待制無料ベータで、Windowsは64ビットPC向けベータ、iPhoneとiPadは「近日対応」とされています。",
          "メーカーによると、モデルはパソコン上で動き、コンテンツはクラウドAIサービスに送られません。メールはパソコンとプロバイダーの間で直接同期されます。",
          "アプリはクローズドソースです。Hugging Face上のUnderdogのPoodle、Woof、Saluki、Barkのモデルの重みはCC BY-NC 4.0（非商用）、新しいLoyal 6GBとPack of PupsはApache-2.0です。",
          "確認した最新のリリースノートは2026年10月29日の1.4.21で、その後に製品名がLoyalへ変わりました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLoyalを実機で検証しておらず、通信内容も確認していません。モデルとプライバシーの説明は開発元によるものです。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Loyalの入手方法",
        "content": [
          "**Loyalはメーカーからの招待がある場合のみ利用できます。** ダウンロードページでは、招待が届いたメールアドレスまたは招待リンクを入力します。どちらもない場合は順番待ちに登録されます。Mac版はApple silicon搭載Mac、Windows版ベータは64ビットPC向けで、こちらも会員のみです。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[loyal.ai](https://loyal.ai)"
          },
          {
            "項目": "招待とダウンロード",
            "リンク": "[Loyalを迎える（招待でサインイン）](https://loyal.ai/download)"
          },
          {
            "項目": "Windowsベータ",
            "リンク": "[Loyal for Windows（ベータ）](https://loyal.ai/windows)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[LoyalのShipsページ](https://loyal.ai/ship)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Loyalのプライバシーポリシー](https://loyal.ai/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Loyalの利用規約](https://loyal.ai/terms)"
          },
          {
            "項目": "セキュリティページ",
            "リンク": "[Loyalのセキュリティページ](https://loyal.ai/security)"
          },
          {
            "項目": "モデル",
            "リンク": "[Hugging FaceのLoyal AI](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "利用規約と料金ページでは無料とされており、有料プランのカードはページ自身が冗談だと示しています。ホームページのFAQによると、LoyalがLink経由で購入を代行した場合、メーカーはわずかな取り分を得ます。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Loyal"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Loyal": "1.4.21（Mac、ビルド185）"
          },
          {
            "項目": "公開日",
            "Loyal": "2026年10月29日"
          },
          {
            "項目": "最終更新",
            "Loyal": "リリース1.4.21、2026年10月29日"
          },
          {
            "項目": "ライセンス",
            "Loyal": "アプリは独自、重みはCC BY-NC 4.0 / Apache-2.0"
          },
          {
            "項目": "対応",
            "Loyal": "Mac（Apple silicon）、Windowsベータ"
          },
          {
            "項目": "価格",
            "Loyal": "無料"
          },
          {
            "項目": "入手方法",
            "Loyal": "招待制ベータ"
          },
          {
            "項目": "提供元",
            "Loyal": "Loyal AI（Automaton Research Inc. dba Loyal AI）"
          },
          {
            "項目": "本社所在地",
            "Loyal": "確認したページに記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "Loyalでできること",
        "content": [
          "**メーカーによると、Loyalはメール、カレンダー、会議メモ、音声入力、用事の代行をお使いのパソコン上で処理するプライベートなパーソナルAIです。** ホームページには、GoogleまたはMicrosoftのアカウントに接続した受信トレイとカレンダー、会議メモと音声入力、自分のブラウザで用事を進めるブラウザエージェントが挙げられています。Windowsのページでは、返信の下書き、メールの「重要」「カレンダー」「ニュース」「その他」への仕分け、メールと会議から自動で作られるToDo、Chromeを代わりに操作する実験的モードが加わります。",
          "リリースノートには、承認した使い捨てのLinkカードで支払うBuy with Link（1.4.1）、チャットで作る曲（1.4.21）、ベータのHealthアプリなどが載っています。製品は最近までUnderdogという名前でした。2026年12月12日と14日付のコピーから読んだダウンロードページとWindowsページには、UnderdogはLoyalに名前が変わったとあり、モデル名にはUnderdogの接頭辞が残っています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Loyalの始め方",
        "content": [
          "**まず招待が必要です。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://loyal.ai/download)で招待を受けたメールか招待リンクを入力します。ない場合は順番待ちになります。",
          "Apple silicon搭載Macに導入します。64ビットPCではメンバー向けのWindowsベータ版を使います。",
          "メールとカレンダー用にGoogleまたはMicrosoftのアカウントを接続します。",
          "モデルがダウンロードされます。1.4.7のノートでは、標準のPoodle 4Bは3.1GBです。",
          "利用状況の共有を残すかどうかを決めます。"
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "モデルとハードウェア",
        "content": [
          "**メーカーによると、アプリは独自モデルを使います。バージョン1.4.7以降の標準はPoodle 4B、大型のSaluki 27B、Woof、音声用のBark 3.0です。** 1.4.7のノートではPoodle 4Bのダウンロードは3.1 GBとされています。Salukiのページでは、7.89 GBのファイルは16 GBのノートPCで動くとされ、Bark 3.0のモデルカードは163 MBの英語音声認識モデルと説明しています。",
          "モデルはHugging Faceからダウンロードされ、Hugging Faceの記載ではllama.cppとApple MLXで実行されます。Windowsでは、PCに合ったモデルを選びます。"
        ],
        "columns": [
          "項目",
          "メーカーの説明"
        ],
        "rows": [
          {
            "項目": "標準モデル",
            "メーカーの説明": "Poodle 4B、3.1 GB（1.4.7のノート）"
          },
          {
            "項目": "大型モデル",
            "メーカーの説明": "Saluki 27B、7.89 GB、「16 GBノートPC」"
          },
          {
            "項目": "音声モデル",
            "メーカーの説明": "Bark 3.0、163 MB、英語（モデルカード）"
          },
          {
            "項目": "Macの要件",
            "メーカーの説明": "Apple silicon搭載Mac"
          },
          {
            "項目": "Windows",
            "メーカーの説明": "ベータ、64ビットPC、会員のみ"
          },
          {
            "項目": "モデルのライセンス",
            "メーカーの説明": "Poodle・Woof・Saluki・Bark：CC BY-NC 4.0"
          },
          {
            "項目": "新しいモデル",
            "メーカーの説明": "Loyal 6GB、Pack of Pups：Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル",
        "content": [
          "**開発元のモデルは単体でも入手できます。** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb)（Apache-2.0）は6.16GBのGGUFファイルで、コンテキストは262Kです。モデルカードによると、同梱パッチを当てたllama.cppが必要です。2026年12月22日から24日にかけて、独自ライセンスの[Loyal Puli 30B](https://huggingface.co/LoyalAI)も公開されました。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**受信トレイ：**重要、カレンダー、ニュース、その他に振り分け、返信案も作成（Windowsページ）。",
          "**会議と音声入力：**開発元によると、PC上で処理します。",
          "**用事の代行：**ブラウザエージェントがあなたのブラウザで作業し、開発元によると購入、支払い、送信、削除の前に確認します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**共有をオフにすれば通信がなくなると思う。** 日次チェックイン（アプリの版と起動の有無）は続きます。",
          "**Underdogの重みを商用利用する。** Poodle、Woof、Saluki、BarkはCC BY-NC 4.0で非商用です。",
          "**Loyal 6GBを素のllama.cppで読み込む。** モデルカードはパッチを必要としています。",
          "**同意なく他者を録音する。** 規約上、同意の取得は利用者の責任です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**メーカーによると、Loyalはコンテンツをお使いの端末上で処理し、サードパーティのAIサービスには送りません。** プライバシーポリシー（2026年12月4日施行）には、メーカーが実際に受け取る情報も記載されています。"
        ],
        "items": [
          "ポリシーによると、メールはパソコンとメールプロバイダーの間で直接同期され、Loyal専用のメールサーバーもサーバー側AIもなく、アプリにはOpenAI、Anthropic、GoogleのAIサービス向けのクライアントやキーは含まれません。",
          "MacアプリとウェブサイトにはLoyalアカウントがあり、メーカーはメールアドレス、会員ステータス、毎日のチェックイン（アプリのバージョンとアプリを開いたかどうか）を受け取ります。共有をオンのままにしている場合は、メッセージ内容を含まない日次の利用回数も受け取ります。利用状況の共有はオフにできますが、チェックインは続きます。",
          "クラッシュレポートとフィードバックは、送信を選んだ場合にのみ送られます。評価に添付するチャットは、先に個人情報を除去するモデルを通しますが、ポリシーによると見落とすことがあります。他のメンバー向けに投稿した内容は、そのメンバーに見えます。",
          "ポリシーによると、ウェブサイトは広告ピクセルとPostHogの分析を使い、アプリには広告SDKやサードパーティの分析SDKは含まれません。",
          "セキュリティページには、Hacktron AIとZellicによるペネトレーションテストが完了、OtterSecと独立した研究者による監査が進行中、Leviathan Security GroupによるCASA評価とGoogleによるGmailとカレンダー読み取りの承認が記載されています。また、「Naval mode」のスイッチを入れると必要なサーバーとだけ通信するとされています。",
          "利用規約はLoyalを、変更、故障、データ消失の可能性がある初期段階のソフトウェアと位置づけ、AIの出力は誤ることがあると述べ、自分の名義で送ったメールと他人を録音する際の同意取得は利用者の責任とし、無料で、自分のMacで動かす個人ライセンスだとしています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyalと代替ツールの比較",
        "content": [
          "アシスタント、会議、音声入力の分野の次のツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Loyal",
            "選ぶ場面": "メール・カレンダー・メモ・音声入力の無料アシスタントが欲しく、招待を得られる",
            "価格": "無料、クローズドソース"
          },
          {
            "ツール": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "選ぶ場面": "メモをMarkdownで保存するオープンソースのアシスタントが欲しい",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "選ぶ場面": "ボットなしのオープンソース会議メモが欲しい",
            "価格": "フリーミアム、MIT"
          },
          {
            "ツール": "[Meetily](/ja/power-local-llm/meetily-review)",
            "選ぶ場面": "ローカル優先でオープンライセンスの会議メモが欲しい",
            "価格": "フリーミアム、MIT"
          },
          {
            "ツール": "[Weesper Transcribe](/ja/power-local-llm/weesper-transcribe-review)",
            "選ぶ場面": "音声・動画ファイルを文字起こしするMacアプリが欲しい",
            "価格": "フリーミアム、クローズドソース"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Loyalは無料ですか？",
            "a": "利用規約によると無料で、課金する場合は事前に明確に知らせるとあります。ただし利用は招待制です。ホームページのFAQによると、LoyalがLink経由で購入を代行した場合にメーカーはわずかな取り分を得ます。料金ページは有料プランのカードを冗談として示しています。"
          },
          {
            "q": "Loyalはオフラインで使えますか？",
            "a": "メーカーはモデルがパソコン上で動くとしており、1.4.7のノートには、インターネットがないときはその旨をはっきり伝えるとあります。メール同期、ウェブでの用事、Hugging Faceからのモデルのダウンロードには接続が必要です。"
          },
          {
            "q": "Loyalは日本語に対応していますか？",
            "a": "確認したページにアプリの対応言語の一覧はありません。Bark 3.0のモデルカードは英語と記載しています。一方、メーカーはHugging Faceで音声合成モデルWoofの日本語版も公開していますが、確認したページにはアプリがそれを使うとの記載はありません。"
          },
          {
            "q": "仕事でLoyalを使えますか？",
            "a": "ホームページのFAQは可能とし、セキュリティ担当者にはセキュリティページを案内しています。利用規約は自分のMacで動かす個人ライセンスを与えるもので、モデルカードはPoodle、Woof、Saluki、Barkの重みを非商用に限っています。企業での導入が対象に含まれるかはメーカーに確認すべき事項で、法的助言ではありません。"
          },
          {
            "q": "LoyalはなぜUnderdogとも呼ばれるのですか？",
            "a": "メーカーが製品名を変更したためです。2026年12月12日と14日付のダウンロードページとWindowsページのコピーにはUnderdogはLoyalに名前が変わったとあり、利用規約の問い合わせ先にはまだUnderdogのアドレスが残り、モデル名もUnderdogの接頭辞のままです。どちらの名前も同じメーカーを指します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Loyalは、招待を得られて、メール、カレンダー、会議メモ、音声入力の無料アシスタントを求めるMacユーザー向けです。メーカーによるとモデルはパソコン上で動き、公開されたモデルカードでメーカーが何を動かしているかを確認できます。",
          "留意点：利用は招待制、Windows版はベータ、アプリはソース非公開で、確認できたリリースノートは2026年10月29日まで、Poodle、Woof、Saluki、Barkの重みは非商用です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Loyalのホームページ](https://loyal.ai) — 機能、モデル、FAQ、対応デバイス。",
          "[Loyalのプライバシーポリシー](https://loyal.ai/privacy) — 2026年12月4日施行。",
          "[Loyalの利用規約](https://loyal.ai/terms) — 2026年12月16日施行。",
          "[Loyalのセキュリティページ](https://loyal.ai/security) — 監査、データの扱い、Naval mode。",
          "[LoyalのShipsページ](https://loyal.ai/ship) — 1.4.21までのリリースノート。",
          "[Loyal for Windows（ベータ）](https://loyal.ai/windows) — Windows版の機能と入手方法。",
          "[Hugging FaceのLoyal AI](https://huggingface.co/LoyalAI) — モデルカード、ライセンス、ファイルサイズ。",
          "メーカーのページは自動取得をブロックしているため、PromptQuorumは2026年12月12日から19日付のInternet Archiveのコピーを読みました。Hugging Faceのページは直接読みました。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[Rowboatレビュー](/ja/power-local-llm/rowboat-review) — メールと会議向けのオープンソースアシスタント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-zh.webp",
    "title": "Loyal（原名 Underdog）评测：仅限受邀的 Mac 个人 AI，据开发方称在本地运行",
    "seoTitle": "Loyal（原 Underdog）评测：受邀 Mac 个人 AI",
    "intro": "Loyal（原名 Underdog）是 Loyal AI 推出的免费个人 AI 应用，面向搭载 Apple 芯片的 Mac，另有 Windows 测试版。据开发方介绍，其自有的小型语言模型和语音模型在你的电脑上运行，负责处理邮件、日历、会议纪要、语音输入和各类琐事。目前仅限受邀使用。本评测说明哪些部分在哪里运行、如何获得访问权限、许可证、隐私说明和替代工具。",
    "metaDescription": "Loyal（原 Underdog）是免费的个人 AI，Mac 版仅限受邀使用。开发方称模型在你的电脑上运行。已核查获取方式、许可证、隐私与局限。",
    "twitterDescription": "Loyal（原名 Underdog）评测：仅限邀请的免费个人 AI，支持 Mac，另有 Windows 测试版；开发商称模型在你的电脑上运行。",
    "audience": "想要邮件、日历、会议纪要和语音输入助手的 Mac 用户，需要了解如何获得使用资格、数据流向、适用的许可证以及哪些说法尚未核实。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "loyal ai 评测",
      "underdog ai 评测",
      "loyal ai mac 应用",
      "私人个人 ai 本地",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal（原名 Underdog）是一款免费的 Mac 个人 AI，开发商在 Hugging Face 公开自家模型，并称这些模型在你的电脑上运行。** 它处理邮件、日历、会议记录和听写；仅限邀请使用，另有 Windows 测试版，应用本身为闭源。",
    "quickAnswerTop": {
      "zh": {
        "question": "Loyal 的 AI 是在本地运行的吗？",
        "answer": "据开发方介绍，是的。首页称摘要、草稿和回答都来自在你电脑上运行的模型；隐私政策称 Loyal 不会把你的数据发送给任何第三方 AI 服务，也不使用服务器端 AI。邮件直接在你的电脑和邮件服务商之间同步。开发商还公开发布模型，其中 [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) 把 27B 级模型装进一个 6.16 GB 的文件，采用 Apache-2.0 许可。",
        "bullets": [
          "免费，但仅限受邀：下载页要求输入邀请邮箱或邀请链接，没有的话会为你排队占位。",
          "目前支持搭载 Apple 芯片的 Mac；Windows 为面向 64 位电脑的测试版；iPhone 和 iPad 标注为“即将推出”。",
          "已读到的最新发布说明是 Mac 版 1.4.21（2026 年 10 月 29 日）；此后产品已更名，因此可能存在更新的版本。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Loyal",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-loyal"
      },
      {
        "label": "Loyal 上手步骤",
        "anchor": "setup"
      },
      {
        "label": "模型与硬件",
        "anchor": "ai-modes"
      },
      {
        "label": "本地模型",
        "anchor": "local-models"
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
        "label": "隐私与局限",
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
            "text": "Loyal（原名 Underdog）是一款仅限受邀使用的免费个人 AI 应用，适用于 Mac；据开发方介绍，它在你的电脑上运行自有模型，处理邮件、日历、会议纪要和语音输入。"
          },
          {
            "type": "plain-terms",
            "text": "你收到邀请后安装应用，并连接 Google 或 Microsoft 账户。据开发方介绍，小型模型随后在你的 Mac 上整理和起草邮件、记录会议纪要和语音输入，浏览器代理在购买、付款、发送或删除之前会先征求你的确认。"
          }
        ],
        "items": [
          "开发方为 Loyal AI（Automaton Research Inc. dba Loyal AI）；面向 Apple 芯片 Mac 的免费受邀测试版，Windows 为 64 位电脑测试版，iPhone 和 iPad 标注为“即将推出”。",
          "据开发方介绍，模型在你的电脑上运行，内容不会发送到云端 AI 服务；邮件直接在你的电脑和服务商之间同步。",
          "应用为闭源。开发方在 Hugging Face 上发布的 Underdog Poodle、Woof、Saluki 和 Bark 模型权重采用 CC BY-NC 4.0（非商业）；较新的 Loyal 6GB 和 Pack of Pups 采用 Apache-2.0。",
          "读到的最新版本说明是2026年10月29日的 1.4.21；之后产品改名为 Loyal。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Loyal 做实机测试，也未检查其网络流量；有关模型和隐私的说法来自开发商。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Loyal",
        "content": [
          "**Loyal 只能通过开发方的邀请获得。** 下载页要求输入收到邀请的邮箱或邀请链接；没有的话会为你排队占位。Mac 版需要搭载 Apple 芯片的 Mac；Windows 测试版面向 64 位电脑，同样仅限会员。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[loyal.ai](https://loyal.ai)"
          },
          {
            "项目": "邀请与下载",
            "链接": "[领养 Loyal（凭邀请登录）](https://loyal.ai/download)"
          },
          {
            "项目": "Windows 测试版",
            "链接": "[Loyal for Windows（测试版）](https://loyal.ai/windows)"
          },
          {
            "项目": "发布说明",
            "链接": "[Loyal Ships 页面](https://loyal.ai/ship)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Loyal 隐私政策](https://loyal.ai/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[Loyal 服务条款](https://loyal.ai/terms)"
          },
          {
            "项目": "安全页面",
            "链接": "[Loyal 安全页面](https://loyal.ai/security)"
          },
          {
            "项目": "模型",
            "链接": "[Hugging Face 上的 Loyal AI](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "服务条款和定价页称 Loyal 免费；定价页上的付费套餐卡片被页面自己标明是玩笑。首页常见问题称，Loyal 通过 Link 替你购物时，开发方会获得一小部分分成。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Loyal"
        ],
        "rows": [
          {
            "属性": "版本",
            "Loyal": "1.4.21（Mac，build 185）"
          },
          {
            "属性": "发布日期",
            "Loyal": "2026 年 10 月 29 日"
          },
          {
            "属性": "最近更新",
            "Loyal": "1.4.21 版，2026 年 10 月 29 日"
          },
          {
            "属性": "许可证",
            "Loyal": "应用为专有；权重 CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "属性": "平台",
            "Loyal": "Mac（Apple 芯片）；Windows 测试版"
          },
          {
            "属性": "价格",
            "Loyal": "免费"
          },
          {
            "属性": "获取方式",
            "Loyal": "仅限受邀的测试版"
          },
          {
            "属性": "开发方",
            "Loyal": "Loyal AI（Automaton Research Inc. dba Loyal AI）"
          },
          {
            "属性": "总部",
            "Loyal": "所读页面未注明"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "Loyal 的功能",
        "content": [
          "**据开发方介绍，Loyal 是一款私人个人 AI，在你自己的电脑上处理邮件、日历、会议纪要、语音输入和各类琐事。** 首页列出了连接 Google 或 Microsoft 账户的收件箱和日历、会议纪要和语音输入，以及在你自己的浏览器里办事的浏览器代理。Windows 页面还提到起草回复、把邮件分到“重要”“日历”“新闻”和“其他”、根据邮件和会议自动生成的待办清单，以及替你操作 Chrome 的实验性模式。",
          "发布说明提到的功能包括 Buy with Link（Loyal 用你批准的一次性 Link 卡付款，1.4.1）、在聊天中创作歌曲（1.4.21）和测试版 Health 应用。产品不久前还叫 Underdog：根据 2026 年 12 月 12 日和 14 日的页面副本，下载页和 Windows 页写明 Underdog 已更名为 Loyal，而模型名称仍带有 Underdog 前缀。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Loyal 上手步骤",
        "content": [
          "**先要拿到邀请。**"
        ],
        "numberedItems": [
          "打开[下载页](https://loyal.ai/download)，输入收到邀请的邮箱或邀请链接；没有的话会进入排队。",
          "在 Apple 芯片 Mac 上安装应用，或在 64 位 PC 上使用仅限成员的 Windows 测试版。",
          "连接 Google 或 Microsoft 账号以使用邮件和日历。",
          "让应用下载模型；1.4.7 的说明给出默认模型 Poodle 4B 为 3.1 GB。",
          "决定是否保留使用数据共享。"
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "模型与硬件",
        "content": [
          "**开发方称应用使用自有模型：自 1.4.7 版起默认为 Poodle 4B，另有更大的 Saluki 27B、Woof，以及负责语音的 Bark 3.0。** 1.4.7 的说明给出 Poodle 4B 的下载大小为 3.1 GB。Saluki 页面称其 7.89 GB 的文件可在 16 GB 笔记本上运行，Bark 3.0 的模型卡介绍了一个 163 MB 的英语语音识别模型。",
          "模型从 Hugging Face 下载，据 Hugging Face 上的说明，通过 llama.cpp 和 Apple MLX 运行。在 Windows 上，你选择适合自己电脑的模型。"
        ],
        "columns": [
          "项目",
          "开发方的说法"
        ],
        "rows": [
          {
            "项目": "默认模型",
            "开发方的说法": "Poodle 4B，下载 3.1 GB（1.4.7 说明）"
          },
          {
            "项目": "较大模型",
            "开发方的说法": "Saluki 27B，7.89 GB，“16 GB 笔记本”"
          },
          {
            "项目": "语音模型",
            "开发方的说法": "Bark 3.0，163 MB，英语（模型卡）"
          },
          {
            "项目": "Mac 要求",
            "开发方的说法": "搭载 Apple 芯片的 Mac"
          },
          {
            "项目": "Windows",
            "开发方的说法": "测试版，64 位电脑，仅限会员"
          },
          {
            "项目": "模型许可证",
            "开发方的说法": "Poodle、Woof、Saluki、Bark：CC BY-NC 4.0"
          },
          {
            "项目": "较新的模型",
            "开发方的说法": "Loyal 6GB、Pack of Pups：Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型",
        "content": [
          "**开发商的模型也可以单独获取。**[Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb)（Apache-2.0）是一个 6.16 GB 的 GGUF 文件，上下文 262K；模型卡要求使用打了随附补丁的 llama.cpp。2026年12月22日至24日，开发商还以自定义许可证发布了 [Loyal Puli 30B](https://huggingface.co/LoyalAI) 文件。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**收件箱：**邮件分为重要、日历、新闻和其他，并起草回复（Windows 页面）。",
          "**会议与听写：**开发商称在你的电脑上处理。",
          "**代办事务：**浏览器代理在你自己的浏览器中操作，开发商称购买、支付、发送或删除前会先询问。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**关掉共享就以为不再联网。**每日签到（应用版本、是否打开）仍会进行。",
          "**将 Underdog 权重用于商业用途。**Poodle、Woof、Saluki、Bark 为 CC BY-NC 4.0，仅限非商业。",
          "**用原版 llama.cpp 加载 Loyal 6GB。**模型卡要求打补丁。",
          "**未经同意录下他人。**条款规定取得同意是你的责任。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**据开发方介绍，Loyal 在你自己的设备上处理内容，不会发送给任何第三方 AI 服务。** 隐私政策（2026 年 12 月 4 日生效）同时列出了开发方实际会收到的信息。"
        ],
        "items": [
          "政策称邮件直接在你的电脑和邮件服务商之间同步，没有 Loyal 的邮件服务器，也没有服务器端 AI，其应用中不包含 OpenAI、Anthropic 或 Google AI 服务的客户端或密钥。",
          "Mac 应用和网站设有账户：开发方会收到你的邮箱地址、会员状态和每日签到（应用版本以及你当天是否打开过应用）；如果你保持共享开启，还会收到不含消息内容的每日使用计数。你可以关闭使用情况共享，但每日签到仍会继续。",
          "崩溃报告和反馈只有在你选择发送时才会发出。附在评分上的聊天会先经过一个去除个人信息的模型，政策称它可能漏掉一部分。你为其他会员发布的内容，对他们是可见的。",
          "政策称网站使用广告像素和 PostHog 分析，而应用不含广告 SDK 或第三方分析 SDK。",
          "安全页面列出了 Hacktron AI 和 Zellic 已完成的渗透测试、OtterSec 和一位独立研究者正在进行的审计、Leviathan Security Group 的 CASA 评估，以及 Google 批准读取 Gmail 和日历，并称打开“Naval mode”开关后，Loyal 只会连接必要的服务器。",
          "服务条款称 Loyal 是早期软件，可能变更、出错或丢失数据，提醒 AI 输出可能有误，让你为以你名义发出的邮件以及录制他人前取得同意负责，并称其免费，附带在你的 Mac 上运行的个人许可。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal 与替代方案对比",
        "content": [
          "以下助手、会议和语音输入工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合的场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Loyal",
            "适合的场景": "想要免费的邮件、日历、笔记和语音输入助手，并且能拿到邀请",
            "价格": "免费；闭源"
          },
          {
            "工具": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "适合的场景": "想要把笔记保存为 Markdown 的开源助手",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "适合的场景": "想要无需机器人的开源会议纪要",
            "价格": "免费增值；MIT"
          },
          {
            "工具": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合的场景": "想要本地优先、开放许可的会议纪要",
            "价格": "免费增值；MIT"
          },
          {
            "工具": "[Weesper Transcribe](/zh/power-local-llm/weesper-transcribe-review)",
            "适合的场景": "想要转写音频和视频文件的 Mac 应用",
            "价格": "免费增值；闭源"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Loyal 免费吗？",
            "a": "是的，据服务条款，Loyal 不收费，若将来收费，开发方会事先明确告知。但目前仅限受邀使用。首页常见问题称，Loyal 通过 Link 替你购物时，开发方会获得一小部分分成；定价页把付费套餐卡片标为玩笑。"
          },
          {
            "q": "Loyal 能离线使用吗？",
            "a": "开发方称模型在你的电脑上运行，1.4.7 的说明称没有网络时 Loyal 会明确告诉你。邮件同步、网页上的琐事处理以及从 Hugging Face 下载模型都需要联网。"
          },
          {
            "q": "Loyal 支持哪些语言？",
            "a": "所读页面没有给出应用的语言列表。Bark 3.0 的模型卡标注为英语。开发方还在 Hugging Face 上发布了其语音合成模型 Woof 的日语版，但所读页面没有说明应用是否使用它。中文未被提及。"
          },
          {
            "q": "可以在工作中使用 Loyal 吗？",
            "a": "首页常见问题回答可以，并把安全团队引导到安全页面。服务条款授予的是在你的 Mac 上运行的个人许可，模型卡则把 Poodle、Woof、Saluki 和 Bark 的权重限定为非商业用途。企业部署是否在许可范围内，应向开发方确认；这不构成法律建议。"
          },
          {
            "q": "为什么 Loyal 也叫 Underdog？",
            "a": "开发方给产品改了名。2026 年 12 月 12 日和 14 日的下载页和 Windows 页副本写明 Underdog 已更名为 Loyal，服务条款的联系方式仍指向一个 Underdog 地址，模型名称也保留 Underdog 前缀。两个名字指的是同一个开发方。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Loyal 适合能拿到邀请、想要免费的邮件、日历、会议纪要和语音输入助手的 Mac 用户；据开发方介绍，模型在电脑上运行，公开的模型卡也能看到开发方实际使用的东西。",
          "请注意：仅限邀请使用，Windows 版为测试版，应用闭源，读到的版本说明止于2026年10月29日，Poodle、Woof、Saluki、Bark 权重仅限非商业使用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Loyal 首页](https://loyal.ai) — 功能、模型、常见问题和设备支持。",
          "[Loyal 隐私政策](https://loyal.ai/privacy) — 2026 年 12 月 4 日生效。",
          "[Loyal 服务条款](https://loyal.ai/terms) — 2026 年 12 月 16 日生效。",
          "[Loyal 安全页面](https://loyal.ai/security) — 审计、数据处理和 Naval mode。",
          "[Loyal Ships 页面](https://loyal.ai/ship) — 截至 1.4.21 的发布说明。",
          "[Loyal for Windows（测试版）](https://loyal.ai/windows) — Windows 版功能和获取方式。",
          "[Hugging Face 上的 Loyal AI](https://huggingface.co/LoyalAI) — 模型卡、许可证和文件大小。",
          "开发方的页面会拦截自动读取，因此 PromptQuorum 读取的是 Internet Archive 在 2026 年 12 月 12 日至 19 日保存的副本；Hugging Face 页面为直接读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具横向对比。",
          "[Rowboat 评测](/zh/power-local-llm/rowboat-review) — 面向邮件和会议的开源助手。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-pt.webp",
    "title": "Loyal (antigo Underdog) Review: IA pessoal para Mac só por convite, local segundo o desenvolvedor",
    "seoTitle": "Loyal (Underdog) Review: IA para Mac por convite",
    "intro": "O Loyal, antes chamado Underdog, é um app gratuito de IA pessoal da Loyal AI para Macs com Apple silicon, com uma versão beta para Windows. Segundo o desenvolvedor, seus próprios modelos pequenos de linguagem e de voz rodam no seu computador e cuidam de e-mail, agenda, notas de reunião, ditado e tarefas do dia a dia. O acesso é só por convite. Esta análise mostra o que roda onde, como conseguir acesso, as licenças, a privacidade e as alternativas.",
    "metaDescription": "Loyal Review: IA pessoal grátis para Mac por convite, com modelos publicados abertamente. Acesso, instalação, licenças, privacidade e alternativas.",
    "twitterDescription": "Loyal (antes Underdog) Review: IA pessoal grátis para Mac só por convite e beta para Windows; segundo o fabricante, os modelos rodam no seu computador.",
    "audience": "Usuários de Mac que querem um assistente para e-mail, agenda, notas de reunião e ditado e precisam saber como conseguir acesso, para onde vão os dados, quais licenças valem e quais afirmações não foram verificadas.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "análise loyal ai",
      "análise underdog ai",
      "loyal ai app mac",
      "ia pessoal privada local",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal (antes Underdog) é uma IA pessoal grátis para Mac cujo fabricante publica os próprios modelos no Hugging Face e diz que eles rodam no seu computador.** Ela cuida de e-mail, agenda, notas de reunião e ditado; o acesso é só por convite, há uma versão beta para Windows e o app é de código fechado.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Loyal executa a IA localmente?",
        "answer": "Sim, segundo o desenvolvedor. A página inicial diz que resumos, rascunhos e respostas vêm de um modelo que roda no seu computador, e a política de privacidade afirma que o Loyal não envia seus dados a nenhum serviço de IA de terceiros e não usa IA em servidor. O e-mail é sincronizado diretamente entre o seu computador e o seu provedor de e-mail. O fabricante também publica seus modelos abertamente, incluindo o [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb), um modelo da classe 27B em um único arquivo de 6,16 GB sob Apache-2.0.",
        "bullets": [
          "Gratuito, mas só por convite: a página de download pede o e-mail do convite ou um link de convite e, sem eles, reserva seu lugar na fila.",
          "Hoje, um Mac com Apple silicon; uma versão beta para PCs Windows de 64 bits; iPhone e iPad aparecem como «em breve».",
          "Última nota de versão lida: 1.4.21 para Mac, de 29 de outubro de 2026; o produto foi renomeado depois, então podem existir versões mais novas."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o Loyal",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-loyal"
      },
      {
        "label": "Como começar no Loyal",
        "anchor": "setup"
      },
      {
        "label": "Modelos e hardware",
        "anchor": "ai-modes"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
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
        "label": "Veredicto",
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
            "text": "O Loyal, antes Underdog, é um app gratuito de IA pessoal para Mac, só por convite, que segundo o desenvolvedor executa modelos próprios no seu computador para cuidar de e-mail, agenda, notas de reunião e ditado."
          },
          {
            "type": "plain-terms",
            "text": "Você recebe um convite, instala o app e conecta suas contas do Google ou da Microsoft. Segundo o desenvolvedor, modelos pequenos passam a classificar e redigir e-mails e a fazer notas de reunião e ditado no seu Mac, e o agente de navegador pergunta antes de comprar, pagar, enviar ou apagar."
          }
        ],
        "items": [
          "Da Loyal AI (Automaton Research Inc. dba Loyal AI); beta gratuita só por convite para Mac com Apple silicon, beta para PCs Windows de 64 bits, iPhone e iPad aparecem como «em breve».",
          "Segundo o desenvolvedor, os modelos rodam no seu computador e nenhum conteúdo vai para um serviço de IA na nuvem; o e-mail é sincronizado diretamente entre o seu computador e o seu provedor.",
          "O app é de código fechado. Os pesos dos modelos Underdog Poodle, Woof, Saluki e Bark no Hugging Face usam CC BY-NC 4.0 (não comercial); seus modelos mais novos Loyal 6GB e Pack of Pups usam Apache-2.0.",
          "Última nota de versão lida: 1.4.21 de 29 de outubro de 2026; depois disso o produto passou a se chamar Loyal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Loyal na prática nem verificou o tráfego de rede; as afirmações sobre modelos e privacidade são do fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Loyal",
        "content": [
          "**O Loyal só está disponível com um convite do desenvolvedor.** A página de download pede o e-mail para o qual o convite foi enviado ou um link de convite; sem eles, reserva seu lugar na fila. O app para Mac exige um Mac com Apple silicon; a versão beta para Windows é para PCs de 64 bits e também é só para membros."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[loyal.ai](https://loyal.ai)"
          },
          {
            "Item": "Convite e download",
            "Link": "[Adote o Loyal (login com convite)](https://loyal.ai/download)"
          },
          {
            "Item": "Beta para Windows",
            "Link": "[Loyal para Windows (beta)](https://loyal.ai/windows)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Página «Ships» do Loyal](https://loyal.ai/ship)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Loyal](https://loyal.ai/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de serviço do Loyal](https://loyal.ai/terms)"
          },
          {
            "Item": "Página de segurança",
            "Link": "[Página de segurança do Loyal](https://loyal.ai/security)"
          },
          {
            "Item": "Modelos",
            "Link": "[Loyal AI no Hugging Face](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "Os termos e a página de preços dizem que o Loyal é gratuito; o cartão do plano pago é marcado pela própria página como piada. A FAQ da página inicial diz que o desenvolvedor ganha uma pequena parte quando o Loyal compra algo para você pelo Link."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Loyal"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Loyal": "1.4.21 (Mac, build 185)"
          },
          {
            "Atributo": "Lançada em",
            "Loyal": "29 de outubro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Loyal": "Versão 1.4.21, 29 de outubro de 2026"
          },
          {
            "Atributo": "Licença",
            "Loyal": "App proprietário; pesos CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Loyal": "Mac (Apple silicon); Windows beta"
          },
          {
            "Atributo": "Preço",
            "Loyal": "Gratuito"
          },
          {
            "Atributo": "Acesso",
            "Loyal": "Beta só por convite"
          },
          {
            "Atributo": "Desenvolvedor",
            "Loyal": "Loyal AI (Automaton Research Inc. dba Loyal AI)"
          },
          {
            "Atributo": "Sede",
            "Loyal": "Não informada nas páginas lidas"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "O que o Loyal faz",
        "content": [
          "**Segundo o desenvolvedor, o Loyal é uma IA pessoal privada que cuida de e-mail, agenda, notas de reunião, ditado e tarefas no seu próprio computador.** A página inicial cita uma caixa de entrada e uma agenda ligadas às suas contas do Google ou da Microsoft, notas de reunião e ditado, e um agente de navegador que resolve tarefas no seu próprio navegador. A página do Windows acrescenta respostas redigidas, e-mails separados em Importante, Agenda, Notícias e Outros, uma lista de tarefas preenchida a partir de e-mails e reuniões e um modo experimental que usa o Chrome por você.",
          "As notas de versão citam recursos como o Buy with Link, em que o Loyal paga com um cartão Link de uso único que você aprova (1.4.1), músicas escritas no chat (1.4.21) e um app Health em beta. O produto se chamava Underdog até há pouco: as páginas de download e do Windows, lidas em cópias de 12 e 14 de dezembro de 2026, dizem que o Underdog agora é o Loyal, e os modelos mantêm o prefixo Underdog."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como começar no Loyal",
        "content": [
          "**Tudo começa com um convite.**"
        ],
        "numberedItems": [
          "Abra a [página de download](https://loyal.ai/download) e informe o e-mail convidado ou o link do convite; sem isso você entra na fila.",
          "Instale o app em um Mac com Apple silicon, ou o beta de Windows para membros em um PC de 64 bits.",
          "Conecte suas contas Google ou Microsoft para e-mail e agenda.",
          "Deixe o modelo baixar; as notas 1.4.7 indicam 3,1 GB para o Poodle 4B, o padrão.",
          "Decida se o compartilhamento de uso fica ligado."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modelos e hardware",
        "content": [
          "**O desenvolvedor diz que o app usa modelos próprios: o Poodle 4B como padrão desde a versão 1.4.7, o maior Saluki 27B, o Woof e o Bark 3.0 para voz.** As notas da 1.4.7 indicam um download de 3.1 GB para o Poodle 4B. A página do Saluki diz que o arquivo de 7.89 GB roda em um notebook de 16 GB, e a ficha do Bark 3.0 descreve um modelo de reconhecimento de voz em inglês de 163 MB.",
          "Os modelos são baixados do Hugging Face e, segundo as notas do Hugging Face, rodam via llama.cpp e Apple MLX. No Windows, você escolhe o modelo que cabe no seu PC."
        ],
        "columns": [
          "Item",
          "O que o desenvolvedor diz"
        ],
        "rows": [
          {
            "Item": "Modelo padrão",
            "O que o desenvolvedor diz": "Poodle 4B, download de 3.1 GB (notas 1.4.7)"
          },
          {
            "Item": "Modelo maior",
            "O que o desenvolvedor diz": "Saluki 27B, 7.89 GB, «notebook de 16 GB»"
          },
          {
            "Item": "Modelo de voz",
            "O que o desenvolvedor diz": "Bark 3.0, 163 MB, inglês (ficha do modelo)"
          },
          {
            "Item": "Requisito no Mac",
            "O que o desenvolvedor diz": "Mac com Apple silicon"
          },
          {
            "Item": "Windows",
            "O que o desenvolvedor diz": "Beta, PCs de 64 bits, só para membros"
          },
          {
            "Item": "Licenças dos modelos",
            "O que o desenvolvedor diz": "Poodle, Woof, Saluki, Bark: CC BY-NC 4.0"
          },
          {
            "Item": "Modelos mais novos",
            "O que o desenvolvedor diz": "Loyal 6GB, Pack of Pups: Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Os modelos do fabricante também podem ser obtidos à parte.** O [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) (Apache-2.0) é um arquivo GGUF de 6,16 GB com 262K de contexto; a ficha exige o llama.cpp com o patch incluído. Entre 22 e 24 de dezembro de 2026 também saíram arquivos [Loyal Puli 30B](https://huggingface.co/LoyalAI) com licença própria."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Caixa de entrada:** e-mails separados em Important, Calendar, News e Other com respostas rascunhadas (página do Windows).",
          "**Reuniões e ditado:** notas e ditado no seu computador, segundo o fabricante.",
          "**Tarefas na web:** o agente usa seu navegador e pergunta antes de comprar, pagar, enviar ou excluir, segundo o fabricante."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Desligar o compartilhamento e esperar silêncio.** O check-in diário (versão e se você abriu o app) continua.",
          "**Usar os pesos Underdog comercialmente.** Poodle, Woof, Saluki e Bark são CC BY-NC 4.0, não comercial.",
          "**Carregar o Loyal 6GB no llama.cpp padrão.** A ficha exige o patch.",
          "**Gravar outras pessoas sem consentimento.** Os termos deixam isso sob sua responsabilidade."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o desenvolvedor, o Loyal processa seu conteúdo no seu próprio dispositivo e não o envia a nenhum serviço de IA de terceiros.** A política de privacidade (em vigor desde 4 de dezembro de 2026) também lista o que o desenvolvedor de fato recebe."
        ],
        "items": [
          "A política diz que o e-mail é sincronizado diretamente entre o seu computador e o seu provedor de e-mail, que não há servidor de e-mail do Loyal nem IA em servidor, e que seus apps não contêm cliente nem chave de serviços de IA da OpenAI, da Anthropic ou do Google.",
          "O app para Mac e o site têm conta: o desenvolvedor recebe seu e-mail, o status de membro e um registro diário (versão do app e se você abriu o app), além de contagens diárias de uso sem conteúdo de mensagens se você mantiver o compartilhamento ligado; você pode desligar o compartilhamento de uso, mas o registro diário continua.",
          "Relatórios de falha e feedback só são enviados se você escolher enviar. Um chat anexado a uma avaliação passa antes por um modelo que remove dados pessoais, e a política diz que ele pode deixar passar alguns. O que você publica para outros membros fica visível para eles.",
          "A política diz que o site usa pixels de publicidade e a análise do PostHog, enquanto os apps não têm SDK de publicidade nem SDK de análise de terceiros.",
          "A página de segurança lista testes de intrusão da Hacktron AI e da Zellic como concluídos, auditorias da OtterSec e de um pesquisador independente como em andamento, uma avaliação CASA da Leviathan Security Group e a aprovação do Google para ler Gmail e Agenda, e diz que uma chave «Naval mode» faz o Loyal falar só com os servidores de que precisa.",
          "Os termos descrevem o Loyal como software em fase inicial que pode mudar, falhar ou perder dados, avisam que a saída da IA pode estar errada, tornam você responsável pelos e-mails enviados em seu nome e por obter consentimento antes de gravar outras pessoas, e dizem que é gratuito, com uma licença pessoal para rodar nos seus Macs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal frente às alternativas",
        "content": [
          "Estas ferramentas de assistente, reuniões e ditado também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Loyal",
            "Escolha quando": "Você quer um assistente gratuito de e-mail, agenda, notas e ditado e consegue um convite",
            "Preço": "Grátis; código fechado"
          },
          {
            "Ferramenta": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Escolha quando": "Você quer um assistente de código aberto que guarda notas em Markdown",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Escolha quando": "Você quer notas de reunião de código aberto e sem bot",
            "Preço": "Freemium; MIT"
          },
          {
            "Ferramenta": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha quando": "Você quer notas de reunião com foco local e licença aberta",
            "Preço": "Freemium; MIT"
          },
          {
            "Ferramenta": "[Weesper Transcribe](/pt/power-local-llm/weesper-transcribe-review)",
            "Escolha quando": "Você quer um app de Mac que transcreve arquivos de áudio e vídeo",
            "Preço": "Freemium; código fechado"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Loyal é gratuito?",
            "a": "Sim, segundo os termos, que dizem que o Loyal não custa nada e que o desenvolvedor avisará com clareza antes de cobrar de alguém. O acesso é só por convite. A FAQ da página inicial diz que o desenvolvedor ganha uma pequena parte quando o Loyal compra algo para você pelo Link, e a página de preços marca seu cartão de plano pago como piada."
          },
          {
            "q": "O Loyal funciona offline?",
            "a": "O desenvolvedor diz que os modelos rodam no seu computador, e as notas da 1.4.7 dizem que o Loyal avisa com clareza quando você está sem internet. A sincronização de e-mail, as tarefas na web e o download de modelos do Hugging Face precisam de conexão."
          },
          {
            "q": "Quais idiomas o Loyal suporta?",
            "a": "As páginas lidas não trazem uma lista de idiomas do app. A ficha do modelo Bark 3.0 indica inglês. O desenvolvedor também publica no Hugging Face uma variante em japonês do seu modelo de texto para voz Woof, mas as páginas lidas não dizem que o app a use. O português não é mencionado."
          },
          {
            "q": "Posso usar o Loyal no trabalho?",
            "a": "A FAQ da página inicial diz que sim e remete equipes de segurança à página de segurança. Os termos concedem uma licença pessoal para rodar o Loyal nos seus Macs, e as fichas dos modelos limitam os pesos do Poodle, Woof, Saluki e Bark ao uso não comercial. Se uma implantação em empresa está coberta é uma pergunta para o desenvolvedor; isto não é aconselhamento jurídico."
          },
          {
            "q": "Por que o Loyal também se chama Underdog?",
            "a": "O desenvolvedor renomeou o produto. Cópias das páginas de download e do Windows de 12 e 14 de dezembro de 2026 dizem que o Underdog agora é o Loyal, os termos ainda apontam para um endereço Underdog para contato e os nomes dos modelos mantêm o prefixo Underdog. Os dois nomes se referem ao mesmo desenvolvedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "O Loyal combina com usuários de Mac que conseguem um convite e querem um assistente gratuito de e-mail, agenda, notas de reunião e ditado cujos modelos, segundo o desenvolvedor, rodam no computador, com fichas de modelo abertas que mostram o que o desenvolvedor executa.",
          "Tenha em mente: acesso só por convite, versão para Windows em beta, app de código fechado, notas de versão lidas até 29 de outubro de 2026 e pesos Poodle, Woof, Saluki e Bark não comerciais."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do Loyal](https://loyal.ai) — recursos, modelos, FAQ e dispositivos suportados.",
          "[Política de privacidade do Loyal](https://loyal.ai/privacy) — em vigor desde 4 de dezembro de 2026.",
          "[Termos de serviço do Loyal](https://loyal.ai/terms) — em vigor desde 16 de dezembro de 2026.",
          "[Página de segurança do Loyal](https://loyal.ai/security) — auditorias, tratamento de dados e Naval mode.",
          "[Página «Ships» do Loyal](https://loyal.ai/ship) — notas de versão até a 1.4.21.",
          "[Loyal para Windows (beta)](https://loyal.ai/windows) — recursos e acesso no Windows.",
          "[Loyal AI no Hugging Face](https://huggingface.co/LoyalAI) — fichas de modelo, licenças e tamanhos de arquivo.",
          "As páginas do desenvolvedor bloqueiam leitores automáticos, então o PromptQuorum leu cópias do Internet Archive de 12 a 19 de dezembro de 2026; as páginas do Hugging Face foram lidas diretamente."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Análise do Rowboat](/pt/power-local-llm/rowboat-review) — um assistente de código aberto para e-mail e reuniões.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-ar.webp",
    "title": "مراجعة Loyal (Underdog سابقًا): مساعد ذكاء اصطناعي شخصي لنظام Mac بالدعوة فقط، محلي بحسب المطوّر",
    "seoTitle": "مراجعة Loyal (Underdog): ذكاء شخصي لنظام Mac بالدعوة",
    "intro": "Loyal، الذي كان يُسمّى Underdog، تطبيق ذكاء اصطناعي شخصي مجاني من Loyal AI لأجهزة Mac بمعالجات Apple silicon، مع نسخة تجريبية لنظام Windows. بحسب المطوّر، تعمل نماذجه الصغيرة الخاصة للغة والكلام على حاسوبك وتتولى البريد والتقويم ومحاضر الاجتماعات والإملاء والمهام اليومية. الوصول بالدعوة فقط. تشرح هذه المراجعة ما يعمل وأين، وكيفية الحصول على دعوة، والتراخيص، والخصوصية، والبدائل.",
    "metaDescription": "مراجعة Loyal: مساعد شخصي مجاني بدعوة لأجهزة ماك بنماذج منشورة علنًا. الدعوة والإعداد والتراخيص والخصوصية والبدائل.",
    "twitterDescription": "مراجعة Loyal (سابقًا Underdog): مساعد شخصي مجاني بدعوة لأجهزة ماك مع نسخة تجريبية لويندوز؛ ويقول المطوّر إن نماذجه تعمل على حاسوبك.",
    "audience": "مستخدمو Mac الذين يريدون مساعدًا للبريد والتقويم ومحاضر الاجتماعات والإملاء ويحتاجون إلى معرفة كيفية الحصول على الوصول، وإلى أين تذهب البيانات، وأي التراخيص تنطبق، وأي الادعاءات غير موثّقة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "مراجعة loyal ai",
      "مراجعة underdog ai",
      "تطبيق loyal ai لنظام mac",
      "ذكاء اصطناعي شخصي خاص محلي",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal (المعروف سابقًا باسم Underdog) مساعد ذكاء اصطناعي شخصي مجاني لأجهزة ماك، ينشر مطوّره نماذجه على Hugging Face ويقول إنها تعمل على حاسوبك.** يدير البريد والتقويم وملاحظات الاجتماعات والإملاء؛ الدخول بدعوة فقط، وتوجد نسخة تجريبية لويندوز، والتطبيق مغلق المصدر.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Loyal الذكاء الاصطناعي محليًا؟",
        "answer": "نعم، بحسب المطوّر. تقول الصفحة الرئيسية إن الملخصات والمسودات والإجابات تأتي من نموذج يعمل على حاسوبك، وتقول سياسة الخصوصية إن Loyal لا يرسل بياناتك إلى أي خدمة ذكاء اصطناعي تابعة لجهة خارجية ولا يستخدم ذكاءً اصطناعيًا على الخادم. يُزامَن البريد مباشرة بين حاسوبك ومزوّد بريدك. وينشر المطوّر نماذجه علنًا أيضًا، ومنها [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb)، وهو نموذج من فئة 27B في ملف واحد حجمه 6.16 غيغابايت برخصة Apache-2.0.",
        "bullets": [
          "مجاني لكنه بالدعوة فقط: تطلب صفحة التنزيل بريد الدعوة أو رابط دعوة، وإن لم يكن لديك فتحجز لك مكانًا في قائمة الانتظار.",
          "حاليًا جهاز Mac بمعالج Apple silicon؛ ونسخة تجريبية لحواسيب Windows بنظام 64 بت؛ وiPhone وiPad مدرجان بوصفهما «قريبًا».",
          "آخر ملاحظة إصدار قرأناها: الإصدار 1.4.21 لنظام Mac بتاريخ 29 أكتوبر 2026؛ وقد أُعيدت تسمية المنتج بعد ذلك، فقد توجد إصدارات أحدث."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Loyal",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-loyal"
      },
      {
        "label": "كيف تبدأ مع Loyal",
        "anchor": "setup"
      },
      {
        "label": "النماذج والعتاد",
        "anchor": "ai-modes"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-models"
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
            "text": "Loyal، الذي كان يُسمّى Underdog، تطبيق ذكاء اصطناعي شخصي مجاني لنظام Mac بالدعوة فقط، ويشغّل بحسب مطوّره نماذج خاصة به على حاسوبك للتعامل مع البريد والتقويم ومحاضر الاجتماعات والإملاء."
          },
          {
            "type": "plain-terms",
            "text": "تحصل على دعوة، وتثبّت التطبيق، وتربط حساباتك في Google أو Microsoft. بحسب المطوّر، تقوم نماذج صغيرة بعد ذلك بفرز البريد وصياغته وإعداد محاضر الاجتماعات والإملاء على جهاز Mac، ويطلب وكيل المتصفح موافقتك قبل الشراء أو الدفع أو الإرسال أو الحذف."
          }
        ],
        "items": [
          "من Loyal AI (Automaton Research Inc. dba Loyal AI)؛ نسخة تجريبية مجانية بالدعوة فقط لأجهزة Mac بمعالج Apple silicon، ونسخة Windows تجريبية لحواسيب 64 بت، وiPhone وiPad مدرجان بوصفهما «قريبًا».",
          "بحسب المطوّر، تعمل النماذج على حاسوبك ولا يُرسل أي محتوى إلى خدمة ذكاء اصطناعي سحابية؛ ويُزامَن البريد مباشرة بين حاسوبك ومزوّدك.",
          "التطبيق مغلق المصدر. أوزان نماذج Underdog Poodle وWoof وSaluki وBark على Hugging Face مرخّصة بموجب CC BY-NC 4.0 (غير تجاري)، أما نموذجاه الأحدث Loyal 6GB وPack of Pups فبموجب Apache-2.0.",
          "أحدث ملاحظة إصدار قُرئت هي 1.4.21 بتاريخ 29 أكتوبر 2026؛ وبعدها صار اسم المنتج Loyal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق Loyal عمليًا ولم يفحص حركة شبكته؛ ما يُقال عن النماذج والخصوصية هو كلام المطوّر."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Loyal",
        "content": [
          "**لا يتوفر Loyal إلا بدعوة من المطوّر.** تطلب صفحة التنزيل البريد الذي وصلت إليه الدعوة أو رابط دعوة، وإن لم يكن لديك أيٌّ منهما فتحجز لك مكانًا في قائمة الانتظار. يحتاج تطبيق Mac إلى جهاز Mac بمعالج Apple silicon؛ ونسخة Windows التجريبية لحواسيب 64 بت وهي أيضًا للأعضاء فقط."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[loyal.ai](https://loyal.ai)"
          },
          {
            "البند": "الدعوة والتنزيل",
            "الرابط": "[تبنَّ Loyal (تسجيل الدخول بالدعوة)](https://loyal.ai/download)"
          },
          {
            "البند": "نسخة Windows التجريبية",
            "الرابط": "[Loyal لنظام Windows (تجريبي)](https://loyal.ai/windows)"
          },
          {
            "البند": "ملاحظات الإصدارات",
            "الرابط": "[صفحة Ships في Loyal](https://loyal.ai/ship)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Loyal](https://loyal.ai/privacy)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط خدمة Loyal](https://loyal.ai/terms)"
          },
          {
            "البند": "صفحة الأمان",
            "الرابط": "[صفحة الأمان في Loyal](https://loyal.ai/security)"
          },
          {
            "البند": "النماذج",
            "الرابط": "[Loyal AI على Hugging Face](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "تقول الشروط وصفحة الأسعار إن Loyal مجاني؛ وبطاقة الخطة المدفوعة تصفها الصفحة نفسها بأنها مزحة. وتقول الأسئلة الشائعة في الصفحة الرئيسية إن المطوّر يحصل على حصة صغيرة حين يشتري Loyal شيئًا لك عبر Link."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Loyal"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Loyal": "1.4.21 (Mac، البناء 185)"
          },
          {
            "السمة": "تاريخ الإصدار",
            "Loyal": "29 أكتوبر 2026"
          },
          {
            "السمة": "آخر تحديث",
            "Loyal": "الإصدار 1.4.21، 29 أكتوبر 2026"
          },
          {
            "السمة": "الترخيص",
            "Loyal": "التطبيق مملوك؛ الأوزان CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "السمة": "المنصة",
            "Loyal": "Mac (Apple silicon)؛ Windows تجريبي"
          },
          {
            "السمة": "السعر",
            "Loyal": "مجاني"
          },
          {
            "السمة": "الوصول",
            "Loyal": "نسخة تجريبية بالدعوة فقط"
          },
          {
            "السمة": "المطوّر",
            "Loyal": "Loyal AI (Automaton Research Inc. dba Loyal AI)"
          },
          {
            "السمة": "المقر",
            "Loyal": "غير مذكور في الصفحات المقروءة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "ما الذي يفعله Loyal",
        "content": [
          "**بحسب المطوّر، Loyal ذكاء اصطناعي شخصي خاص يتولى البريد والتقويم ومحاضر الاجتماعات والإملاء والمهام اليومية على حاسوبك.** تذكر الصفحة الرئيسية صندوق بريد وتقويمًا مرتبطين بحساباتك في Google أو Microsoft، ومحاضر اجتماعات وإملاءً، ووكيل متصفح ينجز المهام في متصفحك أنت. وتضيف صفحة Windows ردودًا مصوغة، وفرز البريد إلى مهم وتقويم وأخبار وأخرى، وقائمة مهام تمتلئ من البريد والاجتماعات، ووضعًا تجريبيًا يستخدم Chrome نيابةً عنك.",
          "تذكر ملاحظات الإصدارات ميزات مثل Buy with Link، حيث يدفع Loyal ببطاقة Link لمرة واحدة توافق عليها (الإصدار 1.4.1)، وأغانٍ تُكتب في المحادثة (1.4.21)، وتطبيق Health تجريبي. كان المنتج يُسمّى Underdog حتى وقت قريب: تقول صفحتا التنزيل وWindows، المقروءتان من نسختين مؤرشفتين بتاريخ 12 و14 ديسمبر 2026، إن Underdog صار الآن Loyal، وتحتفظ النماذج بالبادئة Underdog."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيف تبدأ مع Loyal",
        "content": [
          "**البداية بدعوة.**"
        ],
        "numberedItems": [
          "افتح [صفحة التنزيل](https://loyal.ai/download) وأدخل البريد المدعو أو رابط الدعوة؛ ومن دونهما تنضم إلى قائمة الانتظار.",
          "ثبّت التطبيق على ماك بمعالج Apple، أو نسخة ويندوز التجريبية للأعضاء على حاسوب 64 بت.",
          "اربط حسابات Google أو Microsoft للبريد والتقويم.",
          "دع التطبيق ينزّل النموذج؛ تذكر ملاحظات 1.4.7 حجم 3.1 غيغابايت لنموذج Poodle 4B الافتراضي.",
          "قرّر هل تبقي مشاركة بيانات الاستخدام مفعّلة."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "النماذج والعتاد",
        "content": [
          "**يقول المطوّر إن التطبيق يشغّل نماذجه الخاصة: Poodle 4B نموذجًا افتراضيًا منذ الإصدار 1.4.7، وSaluki 27B الأكبر، وWoof، وBark 3.0 للكلام.** تذكر ملاحظات 1.4.7 حجم تنزيل 3.1 GB لـ Poodle 4B. وتقول صفحة Saluki إن ملفه البالغ 7.89 GB يعمل على حاسوب محمول بذاكرة 16 GB، وتصف بطاقة Bark 3.0 نموذجًا للتعرف على الكلام الإنجليزي بحجم 163 MB.",
          "تُنزَّل النماذج من Hugging Face، وبحسب ما كُتب هناك تعمل عبر llama.cpp وApple MLX. وفي Windows تختار النموذج الذي يناسب حاسوبك."
        ],
        "columns": [
          "البند",
          "ما يقوله المطوّر"
        ],
        "rows": [
          {
            "البند": "النموذج الافتراضي",
            "ما يقوله المطوّر": "Poodle 4B، تنزيل 3.1 GB (ملاحظات 1.4.7)"
          },
          {
            "البند": "نموذج أكبر",
            "ما يقوله المطوّر": "Saluki 27B، 7.89 GB، «حاسوب محمول 16 GB»"
          },
          {
            "البند": "نموذج الكلام",
            "ما يقوله المطوّر": "Bark 3.0، 163 MB، الإنجليزية (بطاقة النموذج)"
          },
          {
            "البند": "متطلب Mac",
            "ما يقوله المطوّر": "جهاز Mac بمعالج Apple silicon"
          },
          {
            "البند": "Windows",
            "ما يقوله المطوّر": "تجريبي، حواسيب 64 بت، للأعضاء فقط"
          },
          {
            "البند": "تراخيص النماذج",
            "ما يقوله المطوّر": "Poodle وWoof وSaluki وBark: CC BY-NC 4.0"
          },
          {
            "البند": "نماذج أحدث",
            "ما يقوله المطوّر": "Loyal 6GB وPack of Pups: Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية",
        "content": [
          "**يمكن الحصول على نماذج المطوّر منفصلة أيضًا.** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb) (Apache-2.0) ملف GGUF بحجم 6.16 غيغابايت وسياق 262K، وتشترط بطاقة النموذج llama.cpp مع الرقعة المرفقة. وبين 22 و24 ديسمبر 2026 نشر أيضًا ملفات [Loyal Puli 30B](https://huggingface.co/LoyalAI) برخصة خاصة به."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**صندوق الوارد:** فرز البريد إلى مهم وتقويم وأخبار وأخرى مع مسودات ردود (صفحة ويندوز).",
          "**الاجتماعات والإملاء:** تُعالج على حاسوبك بحسب المطوّر.",
          "**المهام:** يعمل وكيل المتصفح في متصفحك ويسأل قبل الشراء أو الدفع أو الإرسال أو الحذف، بحسب المطوّر."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**إيقاف المشاركة وتوقع انقطاع الاتصال.** يستمر التسجيل اليومي (إصدار التطبيق وهل فُتح).",
          "**استخدام أوزان Underdog تجاريًا.** Poodle وWoof وSaluki وBark برخصة CC BY-NC 4.0 غير التجارية.",
          "**تحميل Loyal 6GB في llama.cpp الأصلي.** بطاقة النموذج تشترط الرقعة.",
          "**تسجيل الآخرين دون موافقتهم.** تجعل الشروط ذلك مسؤوليتك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب المطوّر، يعالج Loyal محتواك على جهازك ولا يرسله إلى أي خدمة ذكاء اصطناعي تابعة لجهة خارجية.** وتسرد سياسة الخصوصية (سارية منذ 4 ديسمبر 2026) أيضًا ما يتلقاه المطوّر فعليًا."
        ],
        "items": [
          "تقول السياسة إن البريد يُزامَن مباشرة بين حاسوبك ومزوّد بريدك، وإنه لا يوجد خادم بريد لـ Loyal ولا ذكاء اصطناعي على الخادم، وإن تطبيقاته لا تحتوي على عميل أو مفتاح لخدمات الذكاء الاصطناعي من OpenAI أو Anthropic أو Google.",
          "لتطبيق Mac والموقع حساب: يتلقى المطوّر بريدك الإلكتروني وحالة العضوية وتسجيلًا يوميًا (إصدار التطبيق وهل فتحت التطبيق)، إضافة إلى عدادات استخدام يومية بلا محتوى رسائل إذا تركت المشاركة مفعّلة؛ ويمكنك إيقاف مشاركة الاستخدام، لكن التسجيل اليومي يستمر.",
          "لا تُرسل تقارير الأعطال والملاحظات إلا إذا اخترت إرسالها. والمحادثة المرفقة بتقييم تمرّ أولًا عبر نموذج يزيل البيانات الشخصية، وتقول السياسة إنه قد يفوّت بعضها. وما تنشره لأعضاء آخرين يكون ظاهرًا لهم.",
          "تقول السياسة إن الموقع يستخدم بكسلات إعلانية وتحليلات PostHog، بينما لا تحتوي التطبيقات على حزمة SDK إعلانية أو حزمة تحليلات من جهة خارجية.",
          "تذكر صفحة الأمان اختبارات اختراق من Hacktron AI وZellic بوصفها مكتملة، وتدقيقات من OtterSec وباحث مستقل بوصفها جارية، وتقييم CASA من Leviathan Security Group، وموافقة Google على قراءة Gmail والتقويم، وتقول إن مفتاح «Naval mode» يجعل Loyal يتصل بالخوادم اللازمة فقط.",
          "تصف الشروط Loyal بأنه برنامج في مرحلة مبكرة قد يتغير أو يتعطل أو يفقد البيانات، وتنبّه إلى أن مخرجات الذكاء الاصطناعي قد تكون خاطئة، وتحمّلك مسؤولية البريد المرسل باسمك والحصول على الموافقة قبل تسجيل الآخرين، وتقول إنه مجاني برخصة شخصية لتشغيله على أجهزة Mac الخاصة بك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal مقابل البدائل",
        "content": [
          "أدوات المساعد والاجتماعات والإملاء التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Loyal",
            "اخترها عندما": "تريد مساعدًا مجانيًا للبريد والتقويم والملاحظات والإملاء ويمكنك الحصول على دعوة",
            "السعر": "مجاني؛ مغلق المصدر"
          },
          {
            "الأداة": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "اخترها عندما": "تريد مساعدًا مفتوح المصدر يحفظ الملاحظات بصيغة Markdown",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "اخترها عندما": "تريد محاضر اجتماعات مفتوحة المصدر بلا بوت",
            "السعر": "Freemium؛ MIT"
          },
          {
            "الأداة": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اخترها عندما": "تريد محاضر اجتماعات تركّز على المعالجة المحلية برخصة مفتوحة",
            "السعر": "Freemium؛ MIT"
          },
          {
            "الأداة": "[Weesper Transcribe](/ar/power-local-llm/weesper-transcribe-review)",
            "اخترها عندما": "تريد تطبيق Mac يفرّغ ملفات الصوت والفيديو",
            "السعر": "Freemium؛ مغلق المصدر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Loyal مجاني؟",
            "a": "نعم، بحسب الشروط التي تقول إن Loyal لا يكلّف شيئًا وإن المطوّر سيبلغك بوضوح قبل أن يحاسب أحدًا. الوصول بالدعوة فقط. وتقول الأسئلة الشائعة في الصفحة الرئيسية إن المطوّر يحصل على حصة صغيرة حين يشتري Loyal شيئًا لك عبر Link، وتصف صفحة الأسعار بطاقة الخطة المدفوعة بأنها مزحة."
          },
          {
            "q": "هل يعمل Loyal دون اتصال؟",
            "a": "يقول المطوّر إن النماذج تعمل على حاسوبك، وتقول ملاحظات 1.4.7 إن Loyal يخبرك بوضوح عند غياب الإنترنت. أما مزامنة البريد والمهام على الويب وتنزيل النماذج من Hugging Face فتحتاج إلى اتصال."
          },
          {
            "q": "ما اللغات التي يدعمها Loyal؟",
            "a": "لا تقدّم الصفحات المقروءة قائمة بلغات التطبيق. وتذكر بطاقة نموذج Bark 3.0 الإنجليزية. كما ينشر المطوّر على Hugging Face نسخة يابانية من نموذجه Woof لتحويل النص إلى كلام، لكن الصفحات المقروءة لا تقول إن التطبيق يستخدمها. ولا تُذكر العربية."
          },
          {
            "q": "هل يمكنني استخدام Loyal في العمل؟",
            "a": "تجيب الأسئلة الشائعة في الصفحة الرئيسية بنعم وتحيل فرق الأمان إلى صفحة الأمان. وتمنح الشروط رخصة شخصية لتشغيل Loyal على أجهزة Mac الخاصة بك، وتقصر بطاقات النماذج أوزان Poodle وWoof وSaluki وBark على الاستخدام غير التجاري. وهل يشمل ذلك نشرًا داخل شركة؟ سؤال يوجَّه إلى المطوّر؛ وهذا ليس استشارة قانونية."
          },
          {
            "q": "لماذا يُسمّى Loyal أيضًا Underdog؟",
            "a": "أعاد المطوّر تسمية المنتج. تقول نسختان مؤرشفتان من صفحتي التنزيل وWindows بتاريخ 12 و14 ديسمبر 2026 إن Underdog صار الآن Loyal، وما زالت الشروط تحيل إلى عنوان Underdog للتواصل، وتحتفظ أسماء النماذج بالبادئة Underdog. الاسمان يشيران إلى المطوّر نفسه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Loyal مستخدمي Mac الذين يستطيعون الحصول على دعوة ويريدون مساعدًا مجانيًا للبريد والتقويم ومحاضر الاجتماعات والإملاء تعمل نماذجه بحسب المطوّر على الحاسوب، مع بطاقات نماذج مفتوحة تبيّن ما يشغّله المطوّر.",
          "ضع في اعتبارك: الدخول بدعوة فقط، ونسخة ويندوز تجريبية، والتطبيق مغلق المصدر، وملاحظات الإصدار المقروءة تتوقف عند 29 أكتوبر 2026، وأوزان Poodle وWoof وSaluki وBark غير تجارية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ Loyal](https://loyal.ai) — الميزات والنماذج والأسئلة الشائعة والأجهزة المدعومة.",
          "[سياسة خصوصية Loyal](https://loyal.ai/privacy) — سارية منذ 4 ديسمبر 2026.",
          "[شروط خدمة Loyal](https://loyal.ai/terms) — سارية منذ 16 ديسمبر 2026.",
          "[صفحة الأمان في Loyal](https://loyal.ai/security) — التدقيقات ومعالجة البيانات وNaval mode.",
          "[صفحة Ships في Loyal](https://loyal.ai/ship) — ملاحظات الإصدارات حتى 1.4.21.",
          "[Loyal لنظام Windows (تجريبي)](https://loyal.ai/windows) — ميزات Windows والوصول.",
          "[Loyal AI على Hugging Face](https://huggingface.co/LoyalAI) — بطاقات النماذج والتراخيص وأحجام الملفات.",
          "تمنع صفحات المطوّر القراءة الآلية، لذلك قرأ PromptQuorum نسخًا منها من Internet Archive بتاريخ 12 إلى 19 ديسمبر 2026؛ أما صفحات Hugging Face فقُرئت مباشرة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصوت والكلام المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الكلام جنبًا إلى جنب.",
          "[مراجعة Rowboat](/ar/power-local-llm/rowboat-review) — مساعد مفتوح المصدر للبريد والاجتماعات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/loyal-ai-review-hero-ko.webp",
    "title": "Loyal(구 Underdog) 리뷰: 초대제 Mac용 개인 AI, 개발사에 따르면 로컬 실행",
    "seoTitle": "Loyal(Underdog) 리뷰: 초대제 Mac용 개인 AI",
    "intro": "Loyal(예전 이름 Underdog)은 Loyal AI가 만든 무료 개인 AI 앱으로, Apple silicon 탑재 Mac용이며 Windows 베타도 있습니다. 개발사에 따르면 자체 소형 언어 모델과 음성 모델이 사용자의 컴퓨터에서 실행되어 이메일, 캘린더, 회의 노트, 받아쓰기, 심부름을 처리합니다. 이용은 초대제입니다. 이 리뷰는 무엇이 어디서 실행되는지, 이용 방법, 라이선스, 개인정보, 대안을 다룹니다.",
    "metaDescription": "Loyal(구 Underdog)은 초대제 무료 개인 AI(Mac용)입니다. 개발사에 따르면 모델은 내 컴퓨터에서 실행됩니다. 이용 방법, 라이선스, 개인정보, 제약을 확인했습니다.",
    "twitterDescription": "Loyal(옛 Underdog) 리뷰: 초대제 무료 개인 AI로 Mac을 지원하고 Windows 베타가 있으며, 개발사는 모델이 내 컴퓨터에서 실행된다고 밝힙니다.",
    "audience": "이메일, 캘린더, 회의 노트, 받아쓰기 어시스턴트를 찾는 Mac 사용자로, 이용 방법, 데이터가 가는 곳, 적용되는 라이선스, 검증되지 않은 주장을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "loyal ai review",
    "targetKeywords": [
      "loyal ai 리뷰",
      "underdog ai 리뷰",
      "loyal ai mac 앱",
      "프라이빗 개인 ai 로컬",
      "underdog woof saluki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Loyal(옛 이름 Underdog)은 개발사가 자체 모델을 Hugging Face에 공개하고 그 모델이 내 컴퓨터에서 실행된다고 밝히는 Mac용 무료 개인 AI입니다.** 이메일, 캘린더, 회의록, 받아쓰기를 처리하며, 초대를 받아야 쓸 수 있고 Windows 베타가 있으며 앱 자체는 비공개 소스입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Loyal의 AI는 로컬에서 실행됩니까?",
        "answer": "개발사에 따르면 그렇습니다. 홈페이지는 요약, 초안, 답변이 사용자의 컴퓨터에서 실행되는 모델에서 나온다고 설명하고, 개인정보 처리방침은 Loyal이 데이터를 제3자 AI 서비스로 보내지 않고 서버 측 AI도 쓰지 않는다고 밝힙니다. 메일은 컴퓨터와 메일 제공업체 사이에서 직접 동기화됩니다. 개발사는 모델도 공개합니다. [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb)는 27B급 모델을 6.16GB 파일 하나에 담은 Apache-2.0 모델입니다.",
        "bullets": [
          "무료이지만 초대제입니다. 다운로드 페이지에서 초대 이메일이나 초대 링크를 입력해야 하며, 없으면 대기 명단에 올라갑니다.",
          "현재는 Apple silicon 탑재 Mac이 대상이고, Windows는 64비트 PC용 베타입니다. iPhone과 iPad는 \"곧 지원\"으로 표기되어 있습니다.",
          "확인한 최신 릴리스 노트는 Mac용 1.4.21(2026년 10월 29일)입니다. 이후 제품 이름이 바뀌었으므로 더 새로운 빌드가 있을 수 있습니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Loyal 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-loyal"
      },
      {
        "label": "Loyal 시작하기",
        "anchor": "setup"
      },
      {
        "label": "모델과 하드웨어",
        "anchor": "ai-modes"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-models"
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
        "label": "개인정보와 제약",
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
            "text": "Loyal(구 Underdog)은 초대제 무료 개인 AI 앱(Mac용)으로, 개발사에 따르면 자체 모델을 컴퓨터에서 실행해 이메일, 캘린더, 회의 노트, 받아쓰기를 처리합니다."
          },
          {
            "type": "plain-terms",
            "text": "초대를 받아 앱을 설치하고 Google 또는 Microsoft 계정을 연결합니다. 개발사에 따르면 이후 소형 모델이 Mac에서 메일을 분류하고 초안을 작성하며 회의 노트와 받아쓰기를 처리하고, 브라우저 에이전트는 구매, 결제, 전송, 삭제 전에 확인을 요청합니다."
          }
        ],
        "items": [
          "제작사는 Loyal AI(Automaton Research Inc. dba Loyal AI)입니다. Apple silicon 탑재 Mac용 초대제 무료 베타이며, Windows는 64비트 PC용 베타이고, iPhone과 iPad는 \"곧 지원\"으로 표기되어 있습니다.",
          "개발사에 따르면 모델은 컴퓨터에서 실행되고 콘텐츠는 클라우드 AI 서비스로 전송되지 않습니다. 메일은 컴퓨터와 제공업체 사이에서 직접 동기화됩니다.",
          "앱은 비공개 소스입니다. Hugging Face에 공개된 Underdog Poodle, Woof, Saluki, Bark 모델 가중치는 CC BY-NC 4.0(비상업용)이며, 더 새로운 Loyal 6GB와 Pack of Pups는 Apache-2.0입니다.",
          "확인한 최신 릴리스 노트는 2026년 10월 29일의 1.4.21이며, 이후 제품 이름이 Loyal로 바뀌었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Loyal을 직접 테스트하거나 네트워크 트래픽을 확인하지 않았습니다. 모델과 개인정보에 관한 설명은 개발사의 것입니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Loyal 받기",
        "content": [
          "**Loyal은 개발사의 초대가 있어야만 이용할 수 있습니다.** 다운로드 페이지는 초대가 도착한 이메일 주소나 초대 링크를 요구하며, 둘 다 없으면 대기 명단에 올려 줍니다. Mac 앱은 Apple silicon 탑재 Mac이 필요하고, Windows 베타는 64비트 PC용이며 마찬가지로 회원 전용입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[loyal.ai](https://loyal.ai)"
          },
          {
            "항목": "초대 및 다운로드",
            "링크": "[Loyal 입양하기(초대로 로그인)](https://loyal.ai/download)"
          },
          {
            "항목": "Windows 베타",
            "링크": "[Loyal for Windows(베타)](https://loyal.ai/windows)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[Loyal Ships 페이지](https://loyal.ai/ship)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Loyal 개인정보 처리방침](https://loyal.ai/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[Loyal 이용약관](https://loyal.ai/terms)"
          },
          {
            "항목": "보안 페이지",
            "링크": "[Loyal 보안 페이지](https://loyal.ai/security)"
          },
          {
            "항목": "모델",
            "링크": "[Hugging Face의 Loyal AI](https://huggingface.co/LoyalAI)"
          }
        ],
        "note": "이용약관과 요금 페이지는 Loyal이 무료라고 밝히며, 유료 요금제 카드는 페이지 스스로 농담이라고 표시합니다. 홈페이지 FAQ에 따르면 Loyal이 Link로 대신 구매할 때 개발사는 소액의 몫을 받습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Loyal"
        ],
        "rows": [
          {
            "항목": "버전",
            "Loyal": "1.4.21(Mac, 빌드 185)"
          },
          {
            "항목": "출시일",
            "Loyal": "2026년 10월 29일"
          },
          {
            "항목": "최종 업데이트",
            "Loyal": "릴리스 1.4.21, 2026년 10월 29일"
          },
          {
            "항목": "라이선스",
            "Loyal": "앱은 독점, 가중치는 CC BY-NC 4.0 / Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Loyal": "Mac(Apple silicon), Windows 베타"
          },
          {
            "항목": "가격",
            "Loyal": "무료"
          },
          {
            "항목": "이용 방법",
            "Loyal": "초대제 베타"
          },
          {
            "항목": "개발사",
            "Loyal": "Loyal AI(Automaton Research Inc. dba Loyal AI)"
          },
          {
            "항목": "본사 소재지",
            "Loyal": "확인한 페이지에 명시 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-loyal",
        "title": "Loyal의 주요 기능",
        "content": [
          "**개발사에 따르면 Loyal은 이메일, 캘린더, 회의 노트, 받아쓰기, 심부름을 사용자의 컴퓨터에서 처리하는 프라이빗 개인 AI입니다.** 홈페이지에는 Google 또는 Microsoft 계정과 연결된 받은편지함과 캘린더, 회의 노트와 받아쓰기, 사용자의 브라우저에서 심부름을 수행하는 브라우저 에이전트가 소개되어 있습니다. Windows 페이지에는 답장 초안, 메일을 중요·캘린더·뉴스·기타로 분류하는 기능, 메일과 회의에서 자동으로 채워지는 할 일 목록, 사용자를 대신해 Chrome을 쓰는 실험적 모드가 추가로 나옵니다.",
          "릴리스 노트에는 사용자가 승인한 일회용 Link 카드로 결제하는 Buy with Link(1.4.1), 채팅에서 만드는 노래(1.4.21), 베타 Health 앱 같은 기능이 적혀 있습니다. 이 제품은 최근까지 Underdog라는 이름이었습니다. 2026년 12월 12일과 14일자 사본에서 읽은 다운로드 페이지와 Windows 페이지는 Underdog가 이제 Loyal이 되었다고 밝히며, 모델 이름에는 여전히 Underdog 접두어가 붙어 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Loyal 시작하기",
        "content": [
          "**먼저 초대가 필요합니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://loyal.ai/download)에서 초대받은 이메일이나 초대 링크를 입력합니다. 없으면 대기 명단에 오릅니다.",
          "Apple 실리콘 Mac에 설치하거나, 64비트 PC에서는 회원 전용 Windows 베타를 씁니다.",
          "메일과 캘린더를 위해 Google 또는 Microsoft 계정을 연결합니다.",
          "모델을 내려받습니다. 1.4.7 노트에 따르면 기본 모델 Poodle 4B는 3.1GB입니다.",
          "사용 데이터 공유를 켜 둘지 정합니다."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "모델과 하드웨어",
        "content": [
          "**개발사에 따르면 앱은 자체 모델을 사용합니다. 버전 1.4.7부터 기본 모델은 Poodle 4B이고, 더 큰 Saluki 27B, Woof, 음성용 Bark 3.0이 있습니다.** 1.4.7 노트는 Poodle 4B의 다운로드 크기를 3.1 GB로 밝힙니다. Saluki 페이지는 7.89 GB 파일이 16 GB 노트북에서 실행된다고 하고, Bark 3.0 모델 카드는 163 MB 영어 음성 인식 모델을 설명합니다.",
          "모델은 Hugging Face에서 내려받으며, Hugging Face의 설명에 따르면 llama.cpp와 Apple MLX로 실행됩니다. Windows에서는 PC에 맞는 모델을 직접 고릅니다."
        ],
        "columns": [
          "항목",
          "개발사 설명"
        ],
        "rows": [
          {
            "항목": "기본 모델",
            "개발사 설명": "Poodle 4B, 다운로드 3.1 GB(1.4.7 노트)"
          },
          {
            "항목": "대형 모델",
            "개발사 설명": "Saluki 27B, 7.89 GB, \"16 GB 노트북\""
          },
          {
            "항목": "음성 모델",
            "개발사 설명": "Bark 3.0, 163 MB, 영어(모델 카드)"
          },
          {
            "항목": "Mac 요구 사항",
            "개발사 설명": "Apple silicon 탑재 Mac"
          },
          {
            "항목": "Windows",
            "개발사 설명": "베타, 64비트 PC, 회원 전용"
          },
          {
            "항목": "모델 라이선스",
            "개발사 설명": "Poodle·Woof·Saluki·Bark: CC BY-NC 4.0"
          },
          {
            "항목": "최신 모델",
            "개발사 설명": "Loyal 6GB, Pack of Pups: Apache-2.0"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델",
        "content": [
          "**개발사의 모델은 따로 받을 수도 있습니다.** [Loyal 6GB](https://huggingface.co/LoyalAI/loyal-6gb)(Apache-2.0)는 262K 컨텍스트의 6.16GB GGUF 파일이며, 모델 카드에 따르면 동봉된 패치를 적용한 llama.cpp가 필요합니다. 2026년 12월 22일부터 24일 사이에는 자체 라이선스의 [Loyal Puli 30B](https://huggingface.co/LoyalAI) 파일도 공개됐습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**받은편지함:** 중요, 캘린더, 뉴스, 기타로 분류하고 답장 초안을 만듭니다(Windows 페이지).",
          "**회의와 받아쓰기:** 개발사에 따르면 내 컴퓨터에서 처리합니다.",
          "**심부름:** 브라우저 에이전트가 내 브라우저에서 작업하며, 개발사에 따르면 구매, 결제, 전송, 삭제 전에 묻습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**공유를 끄면 통신이 없을 것으로 기대하기.** 매일의 체크인(앱 버전, 실행 여부)은 계속됩니다.",
          "**Underdog 가중치를 상업적으로 사용하기.** Poodle, Woof, Saluki, Bark는 비상업용 CC BY-NC 4.0입니다.",
          "**Loyal 6GB를 기본 llama.cpp로 불러오기.** 모델 카드는 패치를 요구합니다.",
          "**동의 없이 다른 사람 녹음하기.** 약관상 동의를 받는 책임은 사용자에게 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**개발사에 따르면 Loyal은 콘텐츠를 사용자의 기기에서 처리하며 제3자 AI 서비스로 보내지 않습니다.** 개인정보 처리방침(2026년 12월 4일 시행)에는 개발사가 실제로 받는 정보도 나열되어 있습니다."
        ],
        "items": [
          "처리방침에 따르면 메일은 컴퓨터와 메일 제공업체 사이에서 직접 동기화되고, Loyal 전용 메일 서버와 서버 측 AI는 없으며, 앱에는 OpenAI, Anthropic, Google AI 서비스용 클라이언트나 키가 들어 있지 않습니다.",
          "Mac 앱과 웹사이트에는 계정이 있으며, 개발사는 이메일 주소, 회원 상태, 매일의 체크인(앱 버전과 그날 앱을 열었는지 여부)을 받습니다. 공유를 켜 둔 경우에는 메시지 내용이 없는 일별 사용 횟수도 받습니다. 사용 현황 공유는 끌 수 있지만 체크인은 계속됩니다.",
          "충돌 보고서와 피드백은 사용자가 보내기로 선택한 경우에만 전송됩니다. 평가에 첨부하는 채팅은 먼저 개인 정보를 제거하는 모델을 거치는데, 처리방침은 일부를 놓칠 수 있다고 밝힙니다. 다른 회원을 위해 게시한 내용은 그 회원들에게 보입니다.",
          "처리방침에 따르면 웹사이트는 광고 픽셀과 PostHog 분석을 사용하고, 앱에는 광고 SDK나 제3자 분석 SDK가 없습니다.",
          "보안 페이지에는 Hacktron AI와 Zellic의 침투 테스트가 완료, OtterSec과 독립 연구자의 감사가 진행 중, Leviathan Security Group의 CASA 평가, Gmail과 캘린더 읽기에 대한 Google의 승인이 나와 있으며, \"Naval mode\" 스위치를 켜면 Loyal이 필요한 서버하고만 통신한다고 합니다.",
          "이용약관은 Loyal을 변경되거나 고장 나거나 데이터를 잃을 수 있는 초기 단계 소프트웨어로 설명하고, AI 출력이 틀릴 수 있다고 경고하며, 사용자 명의로 보낸 메일과 다른 사람을 녹음하기 전의 동의 확보를 사용자 책임으로 두고, 무료이며 사용자의 Mac에서 실행하는 개인 라이선스라고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Loyal과 대안 비교",
        "content": [
          "아래 어시스턴트, 회의, 받아쓰기 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Loyal",
            "이럴 때 선택": "메일, 캘린더, 노트, 받아쓰기용 무료 어시스턴트가 필요하고 초대를 받을 수 있을 때",
            "가격": "무료, 비공개 소스"
          },
          {
            "도구": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "이럴 때 선택": "노트를 Markdown으로 저장하는 오픈소스 어시스턴트가 필요할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "이럴 때 선택": "봇 없는 오픈소스 회의 노트가 필요할 때",
            "가격": "프리미엄, MIT"
          },
          {
            "도구": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "로컬 우선이고 오픈 라이선스인 회의 노트가 필요할 때",
            "가격": "프리미엄, MIT"
          },
          {
            "도구": "[Weesper Transcribe](/ko/power-local-llm/weesper-transcribe-review)",
            "이럴 때 선택": "오디오·동영상 파일을 받아쓰는 Mac 앱이 필요할 때",
            "가격": "프리미엄, 비공개 소스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Loyal은 무료입니까?",
            "a": "이용약관에 따르면 그렇습니다. 약관은 Loyal이 비용이 들지 않으며 유료로 바뀔 경우 사전에 분명히 알리겠다고 밝힙니다. 다만 이용은 초대제입니다. 홈페이지 FAQ에 따르면 Loyal이 Link로 대신 구매할 때 개발사는 소액의 몫을 받고, 요금 페이지는 유료 요금제 카드를 농담으로 표시합니다."
          },
          {
            "q": "Loyal은 오프라인에서 작동합니까?",
            "a": "개발사는 모델이 컴퓨터에서 실행된다고 밝히며, 1.4.7 노트에는 인터넷이 없을 때 Loyal이 그 사실을 분명히 알려 준다고 적혀 있습니다. 메일 동기화, 웹 심부름, Hugging Face에서 모델을 내려받는 작업에는 연결이 필요합니다."
          },
          {
            "q": "Loyal은 한국어를 지원합니까?",
            "a": "확인한 페이지에는 앱의 지원 언어 목록이 없습니다. Bark 3.0 모델 카드는 영어로 표기되어 있습니다. 개발사는 Hugging Face에 음성 합성 모델 Woof의 일본어 버전도 공개하고 있지만, 앱이 이를 쓴다는 설명은 확인한 페이지에 없습니다. 한국어는 언급되지 않았습니다."
          },
          {
            "q": "업무에서 Loyal을 써도 됩니까?",
            "a": "홈페이지 FAQ는 가능하다고 답하며 보안 담당자에게 보안 페이지를 안내합니다. 이용약관은 사용자의 Mac에서 실행하는 개인 라이선스를 부여하고, 모델 카드는 Poodle, Woof, Saluki, Bark 가중치를 비상업용으로 제한합니다. 기업 도입이 허용 범위에 해당하는지는 개발사에 문의해야 하며, 법률 자문이 아닙니다."
          },
          {
            "q": "Loyal이 Underdog라고도 불리는 이유는 무엇입니까?",
            "a": "개발사가 제품 이름을 바꿨기 때문입니다. 2026년 12월 12일과 14일자 다운로드 페이지와 Windows 페이지 사본에는 Underdog가 Loyal이 되었다고 적혀 있고, 이용약관의 문의처에는 아직 Underdog 주소가 남아 있으며, 모델 이름도 Underdog 접두어를 유지합니다. 두 이름은 같은 개발사를 가리킵니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Loyal은 초대를 받을 수 있고, 개발사에 따르면 컴퓨터에서 모델이 실행되는 무료 이메일·캘린더·회의 노트·받아쓰기 어시스턴트를 원하는 Mac 사용자에게 어울립니다. 공개된 모델 카드로 개발사가 무엇을 실행하는지도 확인할 수 있습니다.",
          "유의할 점: 초대제이고 Windows 빌드는 베타이며 앱은 비공개 소스입니다. 확인한 릴리스 노트는 2026년 10월 29일까지이고 Poodle, Woof, Saluki, Bark 가중치는 비상업용입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Loyal 홈페이지](https://loyal.ai) — 기능, 모델, FAQ, 지원 기기.",
          "[Loyal 개인정보 처리방침](https://loyal.ai/privacy) — 2026년 12월 4일 시행.",
          "[Loyal 이용약관](https://loyal.ai/terms) — 2026년 12월 16일 시행.",
          "[Loyal 보안 페이지](https://loyal.ai/security) — 감사, 데이터 처리, Naval mode.",
          "[Loyal Ships 페이지](https://loyal.ai/ship) — 1.4.21까지의 릴리스 노트.",
          "[Loyal for Windows(베타)](https://loyal.ai/windows) — Windows 기능과 이용 방법.",
          "[Hugging Face의 Loyal AI](https://huggingface.co/LoyalAI) — 모델 카드, 라이선스, 파일 크기.",
          "개발사의 페이지는 자동 읽기를 차단하므로 PromptQuorum은 2026년 12월 12일부터 19일 사이의 Internet Archive 사본을 읽었으며, Hugging Face 페이지는 직접 읽었습니다."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[Rowboat 리뷰](/ko/power-local-llm/rowboat-review) — 메일과 회의를 위한 오픈소스 어시스턴트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
