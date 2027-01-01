// sonible smart:chain Review: AI-assisted channel strip plug-in (sonible GmbH)
// Slug: sonible-smartchain-review
// Sources (all read 2026-12-25, no hands-on testing): sonible.com/products/smartchain (features, FAQ, specs, changelog 1.0.0 to 1.1.0, prices in EUR),
// sonible.com/blog/plugins-with-ai (maker on machine learning; written about smart:EQ 3), sonible.com/impressum and /privacy-policy.
// help.sonible.com (manual) answered 403 and was not read. No sonible page read states in words that the analysis works offline.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://www.sonible.com/products/smartchain/",
    nugget: {
      angle: "project-wide Auto Leveling across the mix",
      fact: "Per sonible, Auto Leveling analyzes the relationships between learned tracks and sets a genre-aware starting balance across the session.",
      sourceUrl: "https://www.sonible.com/products/smartchain/",
      readDate: "2027-01-01"
    },
    title: "sonible smart:chain Review: Mix-Wide Auto Leveling",
    seoTitle: "sonible smart:chain Review: Mix-Wide Auto Leveling",
    intro: "smart:chain is a paid, closed-source channel strip plug-in from [sonible](https://www.sonible.com/products/smartchain/), a company in Graz, Austria. It runs inside your audio software on Mac or Windows and, according to sonible, analyses a track to suggest settings for its processors. The latest version is 1.1.0, dated 28 September 2026. This review is based on sonible’s own pages, read on 25 December 2026.",
    metaDescription: "sonible smart:chain review: eight linked processors, Auto Leveling across tracks, setup steps, formats, price, trial and the low-latency trade-off.",
    twitterDescription: "sonible smart:chain review: eight linked processors, Auto Leveling across tracks, setup steps, formats, price, trial and the low-latency trade-off.",
    audience: "Home and project studio users who want to know what smart:chain needs, what it costs and where it limits them before starting the trial.",
    readTime: "4 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain review",
    targetKeywords: [
      "smart:chain review",
      "sonible smart:chain",
      "smart chain plugin",
      "sonible channel strip",
      "ai channel strip plugin",
      "smart:chain low latency",
      "local ai mixing plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain is an AI-assisted channel strip for Mac and Windows that, per sonible, balances the levels of your learned tracks with project-wide Auto Leveling.** **If you record or monitor through it, note that the zero-latency mode switches off the Gate and the De-Esser/De-Harsh.**",
    quickAnswerTop: {
      en: {
        question: "Can you record through smart:chain without latency?",
        answer: "Yes, with a trade-off: sonible’s FAQ says Low Latency mode processes with zero latency, but Gate, De-Esser/De-Harsh and oversampling are unavailable while it is on. What sets it apart, per sonible, is Auto Leveling across all learned instances.",
        bullets: [
          "Formats: VST3, AU and AAX on Mac; VST3 and AAX on Windows.",
          "Price shown on 25 December 2026: 99 € on sale, 179 € list.",
          "A 30-day trial is offered; the form asks for an e-mail address.",
          "No Linux or VST2 version is listed."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install smart:chain",
        anchor: "before-you-install"
      },
      {
        label: "What Is smart:chain?",
        anchor: "what-is-smart-chain"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Get Started With smart:chain",
        anchor: "setup"
      },
      {
        label: "smart:chain System Requirements",
        anchor: "hardware"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "smart:chain Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common smart:chain Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data and Privacy",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain is a commercial plug-in that analyses audio in your DAW and proposes starting settings for a fixed chain of mixing processors."
          },
          {
            type: "plain-terms",
            text: "You put it on a track, let it listen, and it gives you a first sound that you can then change knob by knob."
          }
        ],
        items: [
          "Maintenance: version 1.1.0 is dated 28 September 2026; the first release, 1.0.0, is dated 26 August 2026.",
          "Processors: eight connected modules, including EQ, compressor, de-harsh/de-esser, gate, saturation and level rider.",
          "Mix view: instances talk to each other for Groups, depth layers and project-wide Auto Leveling.",
          "Cost: paid and closed source, with a sale price on the day it was read.",
          "Maker: sonible GmbH, Graz, Austria."
        ],
        callouts: [
          {
            type: "warning",
            text: "sonible’s changelog lists no smart:chain update since 28 September 2026, more than three months ago. Check that the plug-in is still maintained before you buy."
          },
          {
            type: "note",
            text: "PromptQuorum has not installed, run or listened to smart:chain. Sound quality and the usefulness of its suggestions are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install smart:chain",
        content: "**Check the latency mode, your plug-in format and the trial terms before you install.**",
        items: [
          "Latency: Low Latency mode disables Gate, De-Esser/De-Harsh and oversampling, per sonible’s [FAQ](https://www.sonible.com/products/smartchain/).",
          "Known limits: the module order is fixed, third-party plug-ins cannot be loaded into it, and a Group holds up to ten instances.",
          "Check before you buy: sonible’s product page does not state the activation method, whether the analysis works without internet, or what data the plug-in sends.",
          "Alternatives: [sonible smart:EQ 4](/power-local-llm/sonible-smarteq-review) if you only need the equalizer."
        ],
        note: "Read on 25 December 2026."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "What Is smart:chain?",
        content: [
          "**smart:chain is an intelligent channel strip: one plug-in with several mixing processors that share a single analysis of the audio.** sonible calls it AI-assistive and says every parameter stays editable.",
          "sonible has described the machine learning behind its smart plug-ins, including neural networks trained on audio, in a [blog interview](https://www.sonible.com/blog/plugins-with-ai/). That text refers to the earlier smart:EQ 3, not to smart:chain."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        itemHeadings: true,
        content: [
          "**smart:chain is sold on sonible’s website as a paid plug-in with a 30-day trial.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Website",
            Details: "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            Item: "Price",
            Details: "99 € during a sale, 179 € list price; also part of the Studio Bundle"
          },
          {
            Item: "Trial",
            Details: "30 days without limitations, per sonible; e-mail and consent required"
          },
          {
            Item: "Mac",
            Details: "VST3, AU, AAX; macOS 11 or newer"
          },
          {
            Item: "Windows",
            Details: "VST3, AAX"
          },
          {
            Item: "Privacy policy",
            Details: "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "Prices are sonible’s euro prices as shown on 25 December 2026 and can change when the sale ends."
      },
      setup: {
        id: "setup",
        title: "How to Get Started With smart:chain",
        content: "**Start with the trial, then let the plug-in learn each track.**",
        numberedItems: [
          "Request the 30-day trial on the product page; it asks for your e-mail address and acceptance of the terms.",
          "Install the plug-in and insert it on a single track or on a bus in your DAW.",
          "Choose the profile that matches the instrument or voice.",
          "Play a passage where that source is clear and let smart:chain learn.",
          "Adjust the suggested settings module by module.",
          "Put related instances into a Group, set Front, Middle or Back, and trim the Auto Leveling result."
        ],
        note: "Source: [sonible product page and FAQ](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "smart:chain System Requirements",
        content: "**Mac users need macOS 11 or newer; both Mac and Windows need a compatible DAW.**",
        items: [
          "Mac formats: VST3, AU and AAX",
          "Windows formats: VST3 and AAX",
          "sonible links a list of tested DAWs on the product page; check yours"
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These functions are described by sonible.**"
        ],
        items: [
          "**Starting points.** One analysis of the audio sets up the modules, with sound-shaping controls to try other directions.",
          "**Depth staging.** Instances can be placed in Front, Middle or Back layers inside a Group, which changes EQ, compressor behaviour and level.",
          "**Auto Leveling.** Levels of all learned instances are balanced by genre profile, with Mix, Group and Track trim.",
          "**Learning advice.** sonible says to pick the right profile and learn on a passage where the instrument plays clearly.",
          "**One place per track.** The FAQ warns against using it on a bus and its single tracks at once.",
          "**Version 1.1.0.** Adds profile selection, mute, solo and trim in the instance overview, plus crash and stability fixes."
        ]
      },
      usage: {
        id: "usage",
        title: "smart:chain Usage Examples",
        content: "**Use it per track or per bus, then balance the session.**",
        items: [
          "A starting sound for a vocal, then fine-tune EQ, compressor and de-esser",
          "Drum kit: one instance per piece or one on the drum bus",
          "Layer a lead vocal to the Front and backing parts to the Back of a Group",
          "Build a rough balance with Auto Leveling and a genre profile",
          "Record or monitor in Low Latency mode, then switch to Normal mode for mixing"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common smart:chain Mistakes",
        content: "**sonible’s FAQ points to these.**",
        items: [
          "Running it on a bus and on that bus’s single tracks, which doubles the processing",
          "Learning on silence, noise or spill from other sources",
          "Leaving the wrong profile selected, which makes the level balance less reliable",
          "Expecting depth layers on ungrouped instances, or more than ten instances in one Group",
          "Looking for a way to reorder modules or load other plug-ins: the order is fixed and it is not a host"
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data and Privacy",
        content: [
          "**smart:chain is installed software that processes audio inside your DAW, but sonible’s pages do not say in words that the analysis stays on your computer.**"
        ],
        callouts: [
          {
            type: "note",
            text: "sonible’s product page does not document what the plug-in itself transmits."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[sonible smart:EQ 4](/power-local-llm/sonible-smarteq-review)",
            Platforms: "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Equalizer only, with more detailed EQ control"
          },
          {
            App: "[AudioSmith](/power-local-llm/audiosmith-review)",
            Platforms: "Mac",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Voice and music generation studio, not a mixing plug-in"
          },
          {
            App: "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Separates stems; does not mix them"
          }
        ],
        note: "These tools do different jobs."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is smart:chain the same as running sonible’s single plug-ins?",
            a: "No. sonible says the modules share one analysis in a fixed signal flow and need less CPU than the separate plug-ins, which in turn offer more detailed controls."
          },
          {
            q: "Can I load my other sonible plug-ins into it?",
            a: "No. sonible states that it is not a plug-in host, so neither its own nor third-party plug-ins can be loaded."
          },
          {
            q: "Is there a Linux version?",
            a: "The specifications list only Mac and Windows formats."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "smart:chain puts several assisted mixing processors and a session-wide level balance into one plug-in. It fits mixing work better than tracking if you rely on the gate or de-esser, because both are off in the zero-latency mode. Test it in your own DAW during the trial and ask sonible about activation and offline use if those matter to you. Weigh the update gap: no release is listed after 28 September 2026."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[smart:chain product page](https://www.sonible.com/products/smartchain/): features, FAQ, specifications, changelog and prices, read 25 December 2026.",
          "[sonible blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): the maker on machine learning, read 25 December 2026.",
          "[sonible legal information](https://www.sonible.com/impressum/): company address, read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[sonible smart:EQ 4 Review](/power-local-llm/sonible-smarteq-review): the intelligent equalizer from the same maker.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review): a local voice and music studio for Mac.",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "sonible smart:chain Review: Mix-Wide Auto Leveling",
      description: "sonible smart:chain review: eight linked processors, Auto Leveling across tracks, setup steps, formats, price, trial and the low-latency trade-off.",
      url: "https://www.promptquorum.com/power-local-llm/sonible-smartchain-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Home and project studio users choosing a mixing plug-in"
      },
      about: [
        {
          "@type": "Thing",
          name: "smart:chain"
        },
        {
          "@type": "Thing",
          name: "sonible"
        },
        {
          "@type": "Thing",
          name: "Audio plug-in"
        },
        {
          "@type": "Thing",
          name: "AI-assisted mixing"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sonible-smartchain-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "smart:chain Review",
          item: "https://www.promptquorum.com/power-local-llm/sonible-smartchain-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chain Review: Pegel für den ganzen Mix",
    seoTitle: "sonible smart:chain Review: Pegel für den ganzen Mix",
    intro: "smart:chain ist ein kostenpflichtiges Channel-Strip-Plug-in mit geschlossenem Quellcode von [sonible](https://www.sonible.com/products/smartchain/) aus Graz. Es läuft in Ihrer Audiosoftware unter macOS oder Windows und analysiert laut sonible eine Spur, um Einstellungen für seine Prozessoren vorzuschlagen. Die neueste Version ist 1.1.0 vom 28. September 2026. Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 25. Dezember 2026.",
    metaDescription: "sonible smart:chain Review: acht verbundene Prozessoren, Auto Leveling über alle Spuren, Einrichtung, Formate, Preis, Testphase und Latenz-Abwägung.",
    twitterDescription: "sonible smart:chain Review: acht verbundene Prozessoren, Auto Leveling über alle Spuren, Einrichtung, Formate, Preis, Testphase und Latenz-Abwägung.",
    audience: "Nutzer von Heim- und Projektstudios, die vor der Testversion wissen wollen, was smart:chain braucht, kostet und wo es Grenzen setzt.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain Test",
    targetKeywords: [
      "smart:chain Test",
      "sonible smart:chain",
      "smart chain Plugin",
      "sonible Channel Strip",
      "KI Channel Strip Plugin",
      "smart:chain Latenz",
      "lokale KI Mixing Plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain ist ein KI-gestütztes Channel-Strip-Plug-in für macOS und Windows, das laut sonible die Pegel aller eingelernten Spuren per projektweitem Auto Leveling ausbalanciert.** **Wer darüber aufnimmt oder abhört, sollte wissen: Im latenzfreien Modus sind Gate und De-Esser/De-Harsh abgeschaltet.**",
    quickAnswerTop: {
      de: {
        question: "Kann man mit smart:chain latenzfrei aufnehmen?",
        answer: "Ja, mit Einschränkung: Laut den FAQ von sonible arbeitet der Low-Latency-Modus ohne Latenz, Gate, De-Esser/De-Harsh und Oversampling stehen dann aber nicht zur Verfügung. Das Besondere laut sonible: Auto Leveling über alle eingelernten Instanzen.",
        bullets: [
          "Formate: VST3, AU und AAX auf dem Mac; VST3 und AAX unter Windows.",
          "Preis am 25. Dezember 2026: 99 € im Angebot, 179 € Listenpreis.",
          "Es gibt eine 30-tägige Testversion; das Formular verlangt eine E-Mail-Adresse.",
          "Eine Linux- oder VST2-Version ist nicht aufgeführt."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie smart:chain installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist smart:chain?",
        anchor: "what-is-smart-chain"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "So starten Sie mit smart:chain",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen von smart:chain",
        anchor: "hardware"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele für smart:chain",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler mit smart:chain",
        anchor: "common-mistakes"
      },
      {
        label: "Daten und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain ist ein kommerzielles Plug-in, das Audio in Ihrer DAW analysiert und Ausgangseinstellungen für eine feste Kette von Mixing-Prozessoren vorschlägt."
          },
          {
            type: "plain-terms",
            text: "Sie legen es auf eine Spur, lassen es zuhören und erhalten einen ersten Klang, den Sie dann Regler für Regler ändern."
          }
        ],
        items: [
          "Pflege: Version 1.1.0 ist auf den 28. September 2026 datiert, die erste Version 1.0.0 auf den 26. August 2026.",
          "Prozessoren: acht verbundene Module, darunter EQ, Kompressor, De-Harsh/De-Esser, Gate, Sättigung und Level Rider.",
          "Mix-Ansicht: Instanzen tauschen sich für Gruppen, Tiefenebenen und projektweites Auto Leveling aus.",
          "Kosten: kostenpflichtig und nicht quelloffen, beim Abruf mit Aktionspreis.",
          "Hersteller: sonible GmbH, Graz, Österreich."
        ],
        callouts: [
          {
            type: "warning",
            text: "Das Changelog von sonible nennt seit dem 28. September 2026, also seit mehr als drei Monaten, kein Update für smart:chain. Prüfen Sie vor dem Kauf, ob das Plug-in noch gepflegt wird."
          },
          {
            type: "note",
            text: "PromptQuorum hat smart:chain nicht installiert, ausgeführt oder angehört. Klangqualität und Nutzen der Vorschläge werden nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie smart:chain installieren",
        content: "**Prüfen Sie vor der Installation den Latenzmodus, Ihr Plug-in-Format und die Testbedingungen.**",
        items: [
          "Latenz: Der Low-Latency-Modus deaktiviert laut den [FAQ](https://www.sonible.com/products/smartchain/) Gate, De-Esser/De-Harsh und Oversampling.",
          "Bekannte Grenzen: Die Modulreihenfolge ist fest, fremde Plug-ins lassen sich nicht laden, und eine Gruppe fasst bis zu zehn Instanzen.",
          "Vor dem Kauf klären: Die Produktseite von sonible nennt weder das Aktivierungsverfahren noch, ob die Analyse ohne Internet arbeitet oder welche Daten das Plug-in sendet.",
          "Alternativen: [sonible smart:EQ 4](/de/power-local-llm/sonible-smarteq-review), wenn Sie nur den Equalizer brauchen."
        ],
        note: "Gelesen am 25. Dezember 2026."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "Was ist smart:chain?",
        content: [
          "**smart:chain ist ein intelligenter Channel Strip: ein Plug-in mit mehreren Mixing-Prozessoren, die sich eine gemeinsame Analyse des Audiosignals teilen.** sonible nennt es KI-unterstützt und gibt an, dass jeder Parameter editierbar bleibt.",
          "Das maschinelle Lernen hinter seinen smart-Plug-ins, darunter auf Audio trainierte neuronale Netze, beschreibt sonible in einem [Blog-Interview](https://www.sonible.com/blog/plugins-with-ai/). Der Text bezieht sich auf das frühere smart:EQ 3, nicht auf smart:chain."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        itemHeadings: true,
        content: [
          "**smart:chain wird auf der Website von sonible als kostenpflichtiges Plug-in mit 30-tägiger Testversion verkauft.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "Website",
            Angaben: "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            Punkt: "Preis",
            Angaben: "99 € im Angebot, 179 € Listenpreis; auch im Studio Bundle"
          },
          {
            Punkt: "Testversion",
            Angaben: "30 Tage ohne Einschränkungen laut sonible; E-Mail und Zustimmung nötig"
          },
          {
            Punkt: "Mac",
            Angaben: "VST3, AU, AAX; ab macOS 11"
          },
          {
            Punkt: "Windows",
            Angaben: "VST3, AAX"
          },
          {
            Punkt: "Datenschutz",
            Angaben: "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "Es handelt sich um die Euro-Preise von sonible vom 25. Dezember 2026; sie können sich nach Ende der Aktion ändern."
      },
      setup: {
        id: "setup",
        title: "So starten Sie mit smart:chain",
        content: "**Beginnen Sie mit der Testphase und lassen Sie das Plug-in jede Spur einlernen.**",
        numberedItems: [
          "Fordern Sie die 30-tägige Testversion auf der Produktseite an; dafür sind E-Mail-Adresse und Zustimmung zu den Bedingungen nötig.",
          "Installieren Sie das Plug-in und legen Sie es in Ihrer DAW auf eine Einzelspur oder einen Bus.",
          "Wählen Sie das Profil passend zu Instrument oder Stimme.",
          "Spielen Sie eine Passage ab, in der die Quelle klar zu hören ist, und lassen Sie smart:chain lernen.",
          "Passen Sie die Vorschläge Modul für Modul an.",
          "Fassen Sie zusammengehörige Instanzen zu einer Gruppe zusammen, wählen Sie Front, Middle oder Back und korrigieren Sie das Auto-Leveling-Ergebnis per Trim."
        ],
        note: "Quelle: [Produktseite und FAQ von sonible](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen von smart:chain",
        content: "**Auf dem Mac ist macOS 11 oder neuer nötig; auf Mac und Windows brauchen Sie eine kompatible DAW.**",
        items: [
          "Formate am Mac: VST3, AU und AAX",
          "Formate unter Windows: VST3 und AAX",
          "sonible verlinkt auf der Produktseite eine Liste getesteter DAWs; prüfen Sie Ihre"
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen beschreibt sonible.**"
        ],
        items: [
          "**Ausgangspunkte.** Eine Analyse des Signals richtet die Module ein, Klangregler erlauben andere Richtungen.",
          "**Tiefenstaffelung.** Instanzen lassen sich in einer Gruppe auf vordere, mittlere oder hintere Ebene legen, was EQ, Kompressorverhalten und Pegel verändert.",
          "**Auto Leveling.** Die Pegel aller gelernten Instanzen werden nach Genre-Profil ausbalanciert, mit Mix-, Gruppen- und Spur-Trim.",
          "**Hinweis zum Lernen.** sonible rät, das richtige Profil zu wählen und an einer Stelle zu lernen, an der das Instrument klar spielt.",
          "**Nur einmal pro Signal.** Die FAQ raten davon ab, es gleichzeitig auf einem Bus und dessen Einzelspuren zu nutzen.",
          "**Version 1.1.0.** Ergänzt Profilwahl, Mute, Solo und Trim in der Instanzübersicht sowie Absturz- und Stabilitätskorrekturen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele für smart:chain",
        content: "**Nutzen Sie es je Spur oder Bus und balancieren Sie dann das Projekt.**",
        items: [
          "Einen Grundklang für eine Stimme erzeugen und dann EQ, Kompressor und De-Esser feinjustieren",
          "Schlagzeug: eine Instanz je Element oder eine auf dem Drum-Bus",
          "Lead-Stimme in Front, Begleitstimmen in Back einer Gruppe legen",
          "Mit Auto Leveling und Genre-Profil eine erste Balance bauen",
          "Im Low-Latency-Modus aufnehmen oder abhören und zum Mischen in den Normal-Modus wechseln"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler mit smart:chain",
        content: "**Darauf weist die FAQ von sonible hin.**",
        items: [
          "Das Plug-in auf einem Bus und zugleich auf dessen Einzelspuren nutzen, was die Bearbeitung verdoppelt",
          "Auf Stille, Rauschen oder Übersprechen einlernen",
          "Ein falsches Profil eingestellt lassen, wodurch die Pegelbalance unzuverlässiger wird",
          "Tiefenebenen bei Instanzen ohne Gruppe erwarten oder mehr als zehn Instanzen in einer Gruppe",
          "Die Module umsortieren oder andere Plug-ins laden wollen: Die Reihenfolge ist fest, und es ist kein Host"
        ]
      },
      privacy: {
        id: "privacy",
        title: "Daten und Datenschutz",
        content: [
          "**smart:chain ist installierte Software, die Audio in Ihrer DAW verarbeitet, doch die Seiten von sonible sagen nicht ausdrücklich, dass die Analyse auf Ihrem Rechner bleibt.**"
        ],
        callouts: [
          {
            type: "note",
            text: "Was das Plug-in selbst überträgt, ist auf der Produktseite von sonible nicht dokumentiert."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[sonible smart:EQ 4](/de/power-local-llm/sonible-smarteq-review)",
            Plattformen: "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / proprietär",
            "Wichtigster Unterschied": "Nur Equalizer, mit detaillierterer EQ-Kontrolle"
          },
          {
            App: "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Studio für Stimme und Musik, kein Mixing-Plug-in"
          },
          {
            App: "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Trennt Stems, mischt sie nicht"
          }
        ],
        note: "Die Werkzeuge erfüllen verschiedene Aufgaben."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist smart:chain dasselbe wie die einzelnen Plug-ins von sonible?",
            a: "Nein. Laut sonible teilen sich die Module eine Analyse in fester Signalkette und brauchen weniger CPU als die Einzel-Plug-ins, die wiederum feinere Regler bieten."
          },
          {
            q: "Kann ich andere sonible-Plug-ins darin laden?",
            a: "Nein. sonible erklärt, dass es kein Plug-in-Host ist; weder eigene noch fremde Plug-ins lassen sich laden."
          },
          {
            q: "Gibt es eine Linux-Version?",
            a: "Die technischen Daten nennen nur Formate für Mac und Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "smart:chain vereint mehrere unterstützte Mixing-Prozessoren und eine projektweite Pegelbalance in einem Plug-in. Wer auf Gate oder De-Esser angewiesen ist, nutzt es eher beim Mischen als beim Aufnehmen, denn im latenzfreien Modus sind beide aus. Testen Sie es in Ihrer DAW und fragen Sie sonible nach Aktivierung und Offline-Betrieb, falls das für Sie zählt. Berücksichtigen Sie die Update-Pause: Nach dem 28. September 2026 ist keine Version gelistet."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Produktseite smart:chain](https://www.sonible.com/products/smartchain/): Funktionen, FAQ, Daten, Änderungsprotokoll und Preise, gelesen am 25. Dezember 2026.",
          "[sonible-Blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): der Hersteller über maschinelles Lernen, gelesen am 25. Dezember 2026.",
          "[Impressum von sonible](https://www.sonible.com/impressum/): Firmenanschrift, gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[sonible smart:EQ 4 im Test](/de/power-local-llm/sonible-smarteq-review): der intelligente Equalizer desselben Herstellers.",
          "[AudioSmith im Test](/de/power-local-llm/audiosmith-review): ein lokales Stimm- und Musikstudio für den Mac.",
          "[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chain Review : niveaux de tout le mix",
    seoTitle: "sonible smart:chain Review : niveaux de tout le mix",
    intro: "smart:chain est un plug-in de tranche de console payant et propriétaire de [sonible](https://www.sonible.com/products/smartchain/), entreprise de Graz, en Autriche. Il fonctionne dans votre logiciel audio sur Mac ou Windows et, selon sonible, analyse une piste pour proposer des réglages à ses processeurs. La version la plus récente est la 1.1.0, datée du 28 septembre 2026. Cet avis repose sur les pages de l’éditeur, lues le 25 décembre 2026.",
    metaDescription: "sonible smart:chain Review : huit processeurs liés, Auto Leveling entre pistes, installation, formats, prix, essai et compromis sur la latence.",
    twitterDescription: "sonible smart:chain Review : huit processeurs liés, Auto Leveling entre pistes, installation, formats, prix, essai et compromis sur la latence.",
    audience: "Utilisateurs de home studio qui veulent connaître les exigences, le prix et les limites de smart:chain avant de lancer l’essai.",
    readTime: "4 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain avis",
    targetKeywords: [
      "smart:chain avis",
      "sonible smart:chain",
      "plugin smart chain",
      "tranche de console sonible",
      "plugin mixage IA",
      "smart:chain latence",
      "IA locale mixage"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain est une tranche de console assistée par IA pour Mac et Windows qui, selon sonible, équilibre les niveaux des pistes apprises grâce à l’Auto Leveling sur tout le projet.** **Si vous enregistrez à travers ce plug-in, sachez que le mode sans latence désactive le gate et le de-esser/de-harsh.**",
    quickAnswerTop: {
      fr: {
        question: "Peut-on enregistrer sans latence avec smart:chain ?",
        answer: "Oui, avec une contrepartie : la FAQ de sonible indique que le mode Low Latency traite sans latence, mais que le gate, le de-esser/de-harsh et le suréchantillonnage sont alors indisponibles. Son atout, selon sonible : l’Auto Leveling sur toutes les instances apprises.",
        bullets: [
          "Formats : VST3, AU et AAX sur Mac ; VST3 et AAX sous Windows.",
          "Prix affiché le 25 décembre 2026 : 99 € en promotion, 179 € au tarif normal.",
          "Un essai de 30 jours est proposé ; le formulaire demande une adresse e-mail.",
          "Aucune version Linux ou VST2 n’est indiquée."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer smart:chain",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que smart:chain ?",
        anchor: "what-is-smart-chain"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Bien démarrer avec smart:chain",
        anchor: "setup"
      },
      {
        label: "Configuration requise pour smart:chain",
        anchor: "hardware"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation de smart:chain",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes avec smart:chain",
        anchor: "common-mistakes"
      },
      {
        label: "Données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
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
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain est un plug-in commercial qui analyse l’audio dans votre DAW et propose des réglages de départ pour une chaîne fixe de processeurs de mixage."
          },
          {
            type: "plain-terms",
            text: "Vous l’insérez sur une piste, vous le laissez écouter et il vous donne un premier son que vous ajustez ensuite bouton par bouton."
          }
        ],
        items: [
          "Suivi : la version 1.1.0 est datée du 28 septembre 2026 ; la première, 1.0.0, du 26 août 2026.",
          "Processeurs : huit modules reliés, dont EQ, compresseur, de-harsh/de-esser, gate, saturation et level rider.",
          "Vue du mix : les instances communiquent pour les groupes, les plans de profondeur et le nivellement automatique du projet.",
          "Coût : payant et propriétaire, en promotion le jour de la lecture.",
          "Éditeur : sonible GmbH, Graz, Autriche."
        ],
        callouts: [
          {
            type: "warning",
            text: "Le journal des versions de sonible ne liste aucune mise à jour de smart:chain depuis le 28 septembre 2026, soit plus de trois mois. Vérifiez avant l’achat que le plug-in est toujours maintenu."
          },
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni lancé, ni écouté smart:chain. La qualité sonore et la pertinence des suggestions ne sont pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer smart:chain",
        content: "**Vérifiez le mode de latence, votre format de plug-in et les conditions d’essai avant d’installer.**",
        items: [
          "Latence : le mode Low Latency désactive le gate, le de-esser/de-harsh et le suréchantillonnage, selon la [FAQ](https://www.sonible.com/products/smartchain/).",
          "Limites connues : l’ordre des modules est fixe, aucun plug-in tiers ne peut y être chargé et un groupe compte au maximum dix instances.",
          "À vérifier avant l’achat : la page produit de sonible n’indique ni le mode d’activation, ni si l’analyse fonctionne sans internet, ni les données envoyées par le plug-in.",
          "Alternative : [sonible smart:EQ 4](/fr/power-local-llm/sonible-smarteq-review) si seul l’égaliseur vous intéresse."
        ],
        note: "Lu le 25 décembre 2026."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "Qu’est-ce que smart:chain ?",
        content: [
          "**smart:chain est une tranche intelligente : un seul plug-in avec plusieurs processeurs qui partagent une même analyse du signal.** sonible la dit assistée par IA et précise que chaque paramètre reste modifiable.",
          "sonible décrit l’apprentissage automatique de ses plug-ins smart, dont des réseaux de neurones entraînés sur de l’audio, dans un [entretien sur son blog](https://www.sonible.com/blog/plugins-with-ai/). Ce texte porte sur l’ancien smart:EQ 3, pas sur smart:chain."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        itemHeadings: true,
        content: [
          "**smart:chain est vendu sur le site de sonible comme plug-in payant avec un essai de 30 jours.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "Site web",
            "Détails": "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            "Élément": "Prix",
            "Détails": "99 € en promotion, 179 € au tarif normal ; inclus aussi dans le Studio Bundle"
          },
          {
            "Élément": "Essai",
            "Détails": "30 jours sans limitation selon sonible ; e-mail et consentement requis"
          },
          {
            "Élément": "Mac",
            "Détails": "VST3, AU, AAX ; macOS 11 ou plus récent"
          },
          {
            "Élément": "Windows",
            "Détails": "VST3, AAX"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "Il s’agit des prix en euros de sonible au 25 décembre 2026 ; ils peuvent changer après la promotion."
      },
      setup: {
        id: "setup",
        title: "Bien démarrer avec smart:chain",
        content: "**Commencez par l’essai, puis laissez le plug-in apprendre chaque piste.**",
        numberedItems: [
          "Demandez l’essai de 30 jours sur la page produit ; il exige une adresse e-mail et l’acceptation des conditions.",
          "Installez le plug-in et insérez-le sur une piste ou un bus de votre DAW.",
          "Choisissez le profil correspondant à l’instrument ou à la voix.",
          "Lisez un passage où la source est claire et laissez smart:chain apprendre.",
          "Ajustez les réglages proposés module par module.",
          "Regroupez les instances liées, choisissez Front, Middle ou Back et corrigez le résultat de l’Auto Leveling avec les trims."
        ],
        note: "Source : [page produit et FAQ de sonible](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise pour smart:chain",
        content: "**Sur Mac, il faut macOS 11 ou plus ; Mac comme Windows demandent une DAW compatible.**",
        items: [
          "Formats Mac : VST3, AU et AAX",
          "Formats Windows : VST3 et AAX",
          "sonible renvoie depuis la page produit à une liste des DAW testées ; vérifiez la vôtre"
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces fonctions sont décrites par sonible.**"
        ],
        items: [
          "**Points de départ.** Une analyse du signal règle les modules, et des commandes de couleur permettent d’explorer d’autres directions.",
          "**Profondeur.** Dans un groupe, chaque instance peut être placée au premier, au second ou à l’arrière-plan, ce qui modifie EQ, compression et niveau.",
          "**Auto Leveling.** Les niveaux de toutes les instances apprises sont équilibrés selon un profil de genre, avec réglage du mix, du groupe et de la piste.",
          "**Apprentissage.** sonible conseille de choisir le bon profil et d’apprendre sur un passage où l’instrument joue clairement.",
          "**Une fois par signal.** La FAQ déconseille de l’utiliser à la fois sur un bus et sur ses pistes.",
          "**Version 1.1.0.** Ajoute le choix du profil, mute, solo et trim dans la vue des instances, avec des correctifs de stabilité."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation de smart:chain",
        content: "**Utilisez-le par piste ou par bus, puis équilibrez la session.**",
        items: [
          "Obtenir un premier son de voix, puis affiner égaliseur, compresseur et de-esser",
          "Batterie : une instance par élément ou une sur le bus batterie",
          "Placer la voix principale en Front et les chœurs en Back dans un groupe",
          "Construire une première balance avec l’Auto Leveling et un profil de genre",
          "Enregistrer en mode Low Latency, puis passer en mode Normal pour le mixage"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes avec smart:chain",
        content: "**La FAQ de sonible les signale.**",
        items: [
          "L’utiliser sur un bus et sur les pistes de ce bus, ce qui double le traitement",
          "Faire apprendre sur du silence, du bruit ou de la repisse",
          "Garder un mauvais profil, ce qui rend l’équilibrage moins fiable",
          "Attendre des plans de profondeur hors groupe, ou plus de dix instances par groupe",
          "Vouloir réordonner les modules ou charger d’autres plug-ins : l’ordre est fixe et ce n’est pas un hôte"
        ]
      },
      privacy: {
        id: "privacy",
        title: "Données et confidentialité",
        content: [
          "**smart:chain est un logiciel installé qui traite l’audio dans votre DAW, mais les pages de sonible ne disent pas expressément que l’analyse reste sur votre ordinateur.**"
        ],
        callouts: [
          {
            type: "note",
            text: "La page produit de sonible ne documente pas ce que le plug-in transmet."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[sonible smart:EQ 4](/fr/power-local-llm/sonible-smarteq-review)",
            Plateformes: "Mac, Windows",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Égaliseur seul, avec des réglages EQ plus détaillés"
          },
          {
            Application: "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            Plateformes: "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Studio voix et musique, pas un plug-in de mixage"
          },
          {
            Application: "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Sépare les pistes, ne les mixe pas"
          }
        ],
        note: "Ces outils n’ont pas la même fonction."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "smart:chain équivaut-il aux plug-ins sonible séparés ?",
            a: "Non. Selon sonible, les modules partagent une analyse dans une chaîne fixe et consomment moins de processeur que les plug-ins séparés, qui offrent des réglages plus fins."
          },
          {
            q: "Puis-je y charger d’autres plug-ins sonible ?",
            a: "Non. sonible précise que ce n’est pas un hôte : aucun plug-in, maison ou tiers, ne peut y être chargé."
          },
          {
            q: "Existe-t-il une version Linux ?",
            a: "Les spécifications n’indiquent que des formats Mac et Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "smart:chain réunit plusieurs processeurs assistés et un équilibrage des niveaux de la session. Si vous comptez sur le gate ou le de-esser, il convient mieux au mixage qu’à la prise, car les deux sont coupés en mode sans latence. Essayez-le dans votre DAW et interrogez sonible sur l’activation et l’usage hors ligne si cela compte. Tenez compte de la pause des mises à jour : aucune version n’est listée après le 28 septembre 2026."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page produit smart:chain](https://www.sonible.com/products/smartchain/) : fonctions, FAQ, fiche technique, historique et prix, lu le 25 décembre 2026.",
          "[Blog sonible : Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) : l’éditeur sur l’apprentissage automatique, lu le 25 décembre 2026.",
          "[Mentions légales de sonible](https://www.sonible.com/impressum/) : adresse de l’entreprise, lu le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sonible smart:EQ 4](/fr/power-local-llm/sonible-smarteq-review) : l’égaliseur intelligent du même éditeur.",
          "[Avis AudioSmith](/fr/power-local-llm/audiosmith-review) : un studio voix et musique local pour Mac.",
          "[Annuaire des applis d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chain Review: niveles de toda la mezcla",
    seoTitle: "sonible smart:chain Review: niveles de toda la mezcla",
    intro: "smart:chain es un plug-in de tira de canal, de pago y código cerrado, de [sonible](https://www.sonible.com/products/smartchain/), empresa de Graz (Austria). Funciona dentro de tu programa de audio en Mac o Windows y, según sonible, analiza una pista para proponer ajustes a sus procesadores. La versión más reciente es la 1.1.0, con fecha del 28 de septiembre de 2026. Esta reseña se basa en las páginas del fabricante, leídas el 25 de diciembre de 2026.",
    metaDescription: "sonible smart:chain Review: ocho procesadores enlazados, Auto Leveling entre pistas, instalación, formatos, precio, prueba y el coste de la latencia baja.",
    twitterDescription: "sonible smart:chain Review: ocho procesadores enlazados, Auto Leveling entre pistas, instalación, formatos, precio, prueba y el coste de la latencia baja.",
    audience: "Usuarios de estudios caseros que quieren saber qué exige smart:chain, cuánto cuesta y dónde limita antes de empezar la prueba.",
    readTime: "4 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain análisis",
    targetKeywords: [
      "smart:chain análisis",
      "sonible smart:chain",
      "plugin smart chain",
      "tira de canal sonible",
      "plugin de mezcla con IA",
      "smart:chain latencia",
      "IA local mezcla"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain es una tira de canal asistida por IA para Mac y Windows que, según sonible, equilibra los niveles de las pistas aprendidas con Auto Leveling en todo el proyecto.** **Si grabas a través de ella, ten en cuenta que el modo sin latencia desactiva la puerta de ruido y el de-esser/de-harsh.**",
    quickAnswerTop: {
      es: {
        question: "¿Se puede grabar sin latencia con smart:chain?",
        answer: "Sí, con una renuncia: las preguntas frecuentes de sonible dicen que el modo Low Latency procesa sin latencia, pero la puerta, el de-esser/de-harsh y el sobremuestreo no están disponibles mientras está activo. Lo que la distingue, según sonible: Auto Leveling entre todas las instancias aprendidas.",
        bullets: [
          "Formatos: VST3, AU y AAX en Mac; VST3 y AAX en Windows.",
          "Precio visto el 25 de diciembre de 2026: 99 € en oferta, 179 € de tarifa.",
          "Hay una prueba de 30 días; el formulario pide un correo electrónico.",
          "No se indica versión para Linux ni VST2."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar smart:chain",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es smart:chain?",
        anchor: "what-is-smart-chain"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo empezar con smart:chain",
        anchor: "setup"
      },
      {
        label: "Requisitos de smart:chain",
        anchor: "hardware"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso de smart:chain",
        anchor: "usage"
      },
      {
        label: "Errores habituales con smart:chain",
        anchor: "common-mistakes"
      },
      {
        label: "Datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain es un plug-in comercial que analiza el audio en tu DAW y propone ajustes iniciales para una cadena fija de procesadores de mezcla."
          },
          {
            type: "plain-terms",
            text: "Lo pones en una pista, dejas que escuche y te da un primer sonido que luego cambias control por control."
          }
        ],
        items: [
          "Mantenimiento: la versión 1.1.0 es del 28 de septiembre de 2026; la primera, 1.0.0, del 26 de agosto de 2026.",
          "Procesadores: ocho módulos conectados, entre ellos EQ, compresor, de-harsh/de-esser, puerta, saturación y level rider.",
          "Vista de mezcla: las instancias se comunican para grupos, capas de profundidad y nivelado automático de todo el proyecto.",
          "Coste: de pago y código cerrado, con precio de oferta el día de la lectura.",
          "Fabricante: sonible GmbH, Graz, Austria."
        ],
        callouts: [
          {
            type: "warning",
            text: "El registro de cambios de sonible no muestra ninguna actualización de smart:chain desde el 28 de septiembre de 2026, hace más de tres meses. Comprueba antes de comprar que el plug-in sigue en mantenimiento."
          },
          {
            type: "note",
            text: "PromptQuorum no ha instalado, ejecutado ni escuchado smart:chain. No se valoran el sonido ni la utilidad de sus propuestas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar smart:chain",
        content: "**Revisa el modo de latencia, tu formato de plug-in y las condiciones de prueba antes de instalar.**",
        items: [
          "Latencia: el modo Low Latency desactiva la puerta, el de-esser/de-harsh y el sobremuestreo, según las [preguntas frecuentes](https://www.sonible.com/products/smartchain/).",
          "Límites conocidos: el orden de los módulos es fijo, no admite plug-ins de terceros y un grupo tiene como máximo diez instancias.",
          "Comprueba antes de comprar: la página de producto de sonible no indica el método de activación, si el análisis funciona sin internet ni qué datos envía el plug-in.",
          "Alternativa: [sonible smart:EQ 4](/es/power-local-llm/sonible-smarteq-review) si solo necesitas el ecualizador."
        ],
        note: "Leído el 25 de diciembre de 2026."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "¿Qué es smart:chain?",
        content: [
          "**smart:chain es una tira de canal inteligente: un plug-in con varios procesadores que comparten un único análisis del audio.** sonible la describe como asistida por IA y afirma que todos los parámetros siguen siendo editables.",
          "sonible explica el aprendizaje automático de sus plug-ins smart, incluidas redes neuronales entrenadas con audio, en una [entrevista en su blog](https://www.sonible.com/blog/plugins-with-ai/). Ese texto trata del anterior smart:EQ 3, no de smart:chain."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        itemHeadings: true,
        content: [
          "**smart:chain se vende en la web de sonible como plug-in de pago con prueba de 30 días.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Web",
            Detalles: "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            Elemento: "Precio",
            Detalles: "99 € en oferta, 179 € de tarifa; también dentro del Studio Bundle"
          },
          {
            Elemento: "Prueba",
            Detalles: "30 días sin limitaciones según sonible; exige correo y consentimiento"
          },
          {
            Elemento: "Mac",
            Detalles: "VST3, AU, AAX; macOS 11 o posterior"
          },
          {
            Elemento: "Windows",
            Detalles: "VST3, AAX"
          },
          {
            Elemento: "Privacidad",
            Detalles: "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "Son los precios en euros de sonible a 25 de diciembre de 2026 y pueden cambiar al terminar la oferta."
      },
      setup: {
        id: "setup",
        title: "Cómo empezar con smart:chain",
        content: "**Empieza con la prueba y deja que el plug-in aprenda cada pista.**",
        numberedItems: [
          "Solicita la prueba de 30 días en la página del producto; pide tu correo y aceptar las condiciones.",
          "Instala el plug-in e insértalo en una pista o en un bus de tu DAW.",
          "Elige el perfil que corresponda al instrumento o la voz.",
          "Reproduce un pasaje donde la fuente se oiga con claridad y deja que aprenda.",
          "Ajusta las propuestas módulo a módulo.",
          "Agrupa las instancias relacionadas, elige Front, Middle o Back y corrige el Auto Leveling con los trims."
        ],
        note: "Fuente: [página de producto y preguntas frecuentes de sonible](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de smart:chain",
        content: "**En Mac hace falta macOS 11 o posterior; en Mac y Windows necesitas una DAW compatible.**",
        items: [
          "Formatos en Mac: VST3, AU y AAX",
          "Formatos en Windows: VST3 y AAX",
          "sonible enlaza en la página del producto una lista de DAW probadas; comprueba la tuya"
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas funciones las describe sonible.**"
        ],
        items: [
          "**Puntos de partida.** Un análisis del audio configura los módulos y unos controles de carácter permiten probar otras direcciones.",
          "**Profundidad.** Dentro de un grupo se puede situar cada instancia en primer plano, plano medio o fondo, lo que cambia EQ, compresión y nivel.",
          "**Auto Leveling.** Equilibra los niveles de todas las instancias aprendidas según un perfil de género, con ajuste de mezcla, grupo y pista.",
          "**Aprendizaje.** sonible aconseja elegir el perfil correcto y aprender en un pasaje donde el instrumento suene con claridad.",
          "**Una vez por señal.** Las preguntas frecuentes desaconsejan usarlo a la vez en un bus y en sus pistas.",
          "**Versión 1.1.0.** Añade selección de perfil, mute, solo y trim en la vista de instancias, además de correcciones de estabilidad."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso de smart:chain",
        content: "**Úsalo por pista o por bus y después equilibra la sesión.**",
        items: [
          "Conseguir un primer sonido de voz y afinar ecualizador, compresor y de-esser",
          "Batería: una instancia por pieza o una en el bus de batería",
          "Colocar la voz principal en Front y los coros en Back dentro de un grupo",
          "Crear un primer balance con Auto Leveling y un perfil de género",
          "Grabar en modo Low Latency y pasar al modo Normal para mezclar"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales con smart:chain",
        content: "**Las preguntas frecuentes de sonible los señalan.**",
        items: [
          "Usarlo en un bus y a la vez en sus pistas, lo que duplica el procesado",
          "Aprender sobre silencio, ruido o sangrado de otras fuentes",
          "Dejar un perfil equivocado, con lo que el equilibrio de niveles es menos fiable",
          "Esperar capas de profundidad sin grupo, o más de diez instancias en un grupo",
          "Querer reordenar módulos o cargar otros plug-ins: el orden es fijo y no es un host"
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datos y privacidad",
        content: [
          "**smart:chain es software instalado que procesa el audio dentro de tu DAW, pero las páginas de sonible no dicen expresamente que el análisis se quede en tu equipo.**"
        ],
        callouts: [
          {
            type: "note",
            text: "La página de producto de sonible no documenta qué transmite el plug-in."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[sonible smart:EQ 4](/es/power-local-llm/sonible-smarteq-review)",
            Plataformas: "Mac, Windows",
            "Precio / licencia": "De pago / propietario",
            "Diferencia principal": "Solo ecualizador, con control de EQ más detallado"
          },
          {
            App: "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            Plataformas: "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Estudio de voz y música, no un plug-in de mezcla"
          },
          {
            App: "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Separa pistas; no las mezcla"
          }
        ],
        note: "Estas herramientas hacen trabajos distintos."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es smart:chain lo mismo que los plug-ins sueltos de sonible?",
            a: "No. Según sonible, los módulos comparten un análisis en una cadena fija y gastan menos CPU que los plug-ins separados, que ofrecen controles más detallados."
          },
          {
            q: "¿Puedo cargar dentro otros plug-ins de sonible?",
            a: "No. sonible indica que no es un anfitrión de plug-ins, así que no se pueden cargar ni propios ni de terceros."
          },
          {
            q: "¿Hay versión para Linux?",
            a: "Las especificaciones solo recogen formatos de Mac y Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "smart:chain reúne varios procesadores asistidos y un equilibrio de niveles de toda la sesión en un plug-in. Si dependes de la puerta o del de-esser, sirve mejor para mezclar que para grabar, porque ambos se apagan en el modo sin latencia. Pruébalo en tu DAW y pregunta a sonible por la activación y el uso sin conexión si te importan. Ten en cuenta la pausa de actualizaciones: no figura ninguna versión posterior al 28 de septiembre de 2026."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de smart:chain](https://www.sonible.com/products/smartchain/): funciones, preguntas frecuentes, ficha técnica, historial y precios, leído el 25 de diciembre de 2026.",
          "[Blog de sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): el fabricante sobre aprendizaje automático, leído el 25 de diciembre de 2026.",
          "[Información legal de sonible](https://www.sonible.com/impressum/): dirección de la empresa, leído el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de sonible smart:EQ 4](/es/power-local-llm/sonible-smarteq-review): el ecualizador inteligente del mismo fabricante.",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review): un estudio local de voz y música para Mac.",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chain Review: volume de toda a mixagem",
    seoTitle: "sonible smart:chain Review: volume de toda a mixagem",
    intro: "O smart:chain é um plug-in de channel strip pago e de código fechado da [sonible](https://www.sonible.com/products/smartchain/), empresa de Graz, na Áustria. Ele roda dentro do seu programa de áudio no Mac ou no Windows e, segundo a sonible, analisa uma faixa para sugerir ajustes aos processadores. A versão mais recente é a 1.1.0, datada de 28 de setembro de 2026. Esta análise se baseia nas páginas da fabricante, lidas em 25 de dezembro de 2026.",
    metaDescription: "sonible smart:chain Review: oito processadores ligados, Auto Leveling entre faixas, instalação, formatos, preço, teste e a troca da baixa latência.",
    twitterDescription: "sonible smart:chain Review: oito processadores ligados, Auto Leveling entre faixas, instalação, formatos, preço, teste e a troca da baixa latência.",
    audience: "Usuários de estúdio caseiro que querem saber o que o smart:chain exige, quanto custa e onde limita antes de iniciar o teste.",
    readTime: "4 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain análise",
    targetKeywords: [
      "smart:chain análise",
      "sonible smart:chain",
      "plugin smart chain",
      "channel strip sonible",
      "plugin de mixagem com IA",
      "smart:chain latência",
      "IA local mixagem"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain é um channel strip assistido por IA para Mac e Windows que, segundo a sonible, equilibra o volume das faixas aprendidas com o Auto Leveling em todo o projeto.** **Se você grava passando por ele, saiba que o modo sem latência desativa o gate e o de-esser/de-harsh.**",
    quickAnswerTop: {
      pt: {
        question: "Dá para gravar sem latência com o smart:chain?",
        answer: "Sim, com uma perda: as perguntas frequentes da sonible dizem que o modo Low Latency processa sem latência, mas gate, de-esser/de-harsh e oversampling ficam indisponíveis enquanto ele está ligado. O diferencial, segundo a sonible: Auto Leveling entre todas as instâncias aprendidas.",
        bullets: [
          "Formatos: VST3, AU e AAX no Mac; VST3 e AAX no Windows.",
          "Preço visto em 25 de dezembro de 2026: 99 € em promoção, 179 € de tabela.",
          "Há um teste de 30 dias; o formulário pede um endereço de e-mail.",
          "Não há versão para Linux nem VST2 listada."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o smart:chain",
        anchor: "before-you-install"
      },
      {
        label: "O que é o smart:chain?",
        anchor: "what-is-smart-chain"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como começar com o smart:chain",
        anchor: "setup"
      },
      {
        label: "Requisitos do smart:chain",
        anchor: "hardware"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso do smart:chain",
        anchor: "usage"
      },
      {
        label: "Erros comuns com o smart:chain",
        anchor: "common-mistakes"
      },
      {
        label: "Dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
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
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O smart:chain é um plug-in comercial que analisa o áudio na sua DAW e propõe ajustes iniciais para uma cadeia fixa de processadores de mixagem."
          },
          {
            type: "plain-terms",
            text: "Você o coloca em uma faixa, deixa ele ouvir e recebe um primeiro som que depois ajusta controle por controle."
          }
        ],
        items: [
          "Manutenção: a versão 1.1.0 é de 28 de setembro de 2026; a primeira, 1.0.0, de 26 de agosto de 2026.",
          "Processadores: oito módulos conectados, entre eles EQ, compressor, de-harsh/de-esser, gate, saturação e level rider.",
          "Visão da mix: as instâncias se comunicam para grupos, camadas de profundidade e nivelamento automático do projeto.",
          "Custo: pago e de código fechado, com preço promocional no dia da leitura.",
          "Fabricante: sonible GmbH, Graz, Áustria."
        ],
        callouts: [
          {
            type: "warning",
            text: "O histórico de versões da sonible não lista nenhuma atualização do smart:chain desde 28 de setembro de 2026, há mais de três meses. Confirme antes de comprar se o plug-in continua sendo mantido."
          },
          {
            type: "note",
            text: "A PromptQuorum não instalou, executou nem ouviu o smart:chain. A qualidade do som e a utilidade das sugestões não são avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o smart:chain",
        content: "**Confira o modo de latência, o seu formato de plug-in e as condições do teste antes de instalar.**",
        items: [
          "Latência: o modo Low Latency desativa gate, de-esser/de-harsh e oversampling, segundo as [perguntas frequentes](https://www.sonible.com/products/smartchain/).",
          "Limites conhecidos: a ordem dos módulos é fixa, não é possível carregar plug-ins de terceiros e um grupo tem no máximo dez instâncias.",
          "Confira antes de comprar: a página do produto da sonible não informa o método de ativação, se a análise funciona sem internet nem que dados o plug-in envia.",
          "Alternativa: [sonible smart:EQ 4](/pt/power-local-llm/sonible-smarteq-review), se você só precisa do equalizador."
        ],
        note: "Lido em 25 de dezembro de 2026."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "O que é o smart:chain?",
        content: [
          "**O smart:chain é um channel strip inteligente: um plug-in com vários processadores que compartilham uma única análise do áudio.** A sonible o chama de assistido por IA e diz que todos os parâmetros continuam editáveis.",
          "A sonible descreve o aprendizado de máquina dos plug-ins smart, inclusive redes neurais treinadas com áudio, em uma [entrevista no blog](https://www.sonible.com/blog/plugins-with-ai/). O texto trata do antigo smart:EQ 3, não do smart:chain."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        itemHeadings: true,
        content: [
          "**O smart:chain é vendido no site da sonible como plug-in pago com teste de 30 dias.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Site",
            Detalhes: "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            Item: "Preço",
            Detalhes: "99 € em promoção, 179 € de tabela; também no Studio Bundle"
          },
          {
            Item: "Teste",
            Detalhes: "30 dias sem limitações segundo a sonible; exige e-mail e consentimento"
          },
          {
            Item: "Mac",
            Detalhes: "VST3, AU, AAX; macOS 11 ou mais recente"
          },
          {
            Item: "Windows",
            Detalhes: "VST3, AAX"
          },
          {
            Item: "Privacidade",
            Detalhes: "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "São os preços em euros da sonible em 25 de dezembro de 2026 e podem mudar quando a promoção acabar."
      },
      setup: {
        id: "setup",
        title: "Como começar com o smart:chain",
        content: "**Comece pelo teste gratuito e deixe o plug-in aprender cada faixa.**",
        numberedItems: [
          "Peça o teste de 30 dias na página do produto; ele pede seu e-mail e a aceitação dos termos.",
          "Instale o plug-in e insira-o em uma faixa ou em um bus na sua DAW.",
          "Escolha o perfil que corresponde ao instrumento ou à voz.",
          "Toque um trecho em que a fonte apareça com clareza e deixe o plug-in aprender.",
          "Ajuste as sugestões módulo a módulo.",
          "Agrupe as instâncias relacionadas, escolha Front, Middle ou Back e corrija o Auto Leveling com os trims."
        ],
        note: "Fonte: [página do produto e perguntas frequentes da sonible](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do smart:chain",
        content: "**No Mac é preciso macOS 11 ou superior; em Mac e Windows, uma DAW compatível.**",
        items: [
          "Formatos no Mac: VST3, AU e AAX",
          "Formatos no Windows: VST3 e AAX",
          "A sonible indica na página do produto uma lista de DAWs testadas; confira a sua"
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estes recursos são descritos pela sonible.**"
        ],
        items: [
          "**Pontos de partida.** Uma análise do áudio configura os módulos, e controles de timbre permitem explorar outras direções.",
          "**Profundidade.** Em um grupo, cada instância pode ir para a frente, o meio ou o fundo, o que muda EQ, compressão e volume.",
          "**Auto Leveling.** Equilibra os níveis de todas as instâncias aprendidas conforme um perfil de gênero, com ajuste de mix, grupo e faixa.",
          "**Aprendizado.** A sonible recomenda escolher o perfil certo e aprender em um trecho em que o instrumento toca com clareza.",
          "**Uma vez por sinal.** As perguntas frequentes desaconselham usá-lo ao mesmo tempo no bus e nas faixas dele.",
          "**Versão 1.1.0.** Acrescenta escolha de perfil, mute, solo e trim na visão das instâncias, além de correções de estabilidade."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso do smart:chain",
        content: "**Use por faixa ou por bus e depois equilibre a sessão.**",
        items: [
          "Criar um primeiro som de voz e refinar equalizador, compressor e de-esser",
          "Bateria: uma instância por peça ou uma no bus de bateria",
          "Colocar a voz principal em Front e os vocais de apoio em Back num grupo",
          "Montar um primeiro balanço com o Auto Leveling e um perfil de gênero",
          "Gravar no modo Low Latency e mudar para o modo Normal na mixagem"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns com o smart:chain",
        content: "**As perguntas frequentes da sonible apontam estes.**",
        items: [
          "Usar em um bus e nas faixas desse bus ao mesmo tempo, o que dobra o processamento",
          "Aprender em silêncio, ruído ou vazamento de outras fontes",
          "Deixar o perfil errado, o que torna o balanço de volume menos confiável",
          "Esperar camadas de profundidade fora de um grupo, ou mais de dez instâncias por grupo",
          "Tentar reordenar módulos ou carregar outros plug-ins: a ordem é fixa e ele não é um host"
        ]
      },
      privacy: {
        id: "privacy",
        title: "Dados e privacidade",
        content: [
          "**O smart:chain é um software instalado que processa o áudio dentro da sua DAW, mas as páginas da sonible não dizem expressamente que a análise fica no seu computador.**"
        ],
        callouts: [
          {
            type: "note",
            text: "A página do produto da sonible não documenta o que o plug-in transmite."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[sonible smart:EQ 4](/pt/power-local-llm/sonible-smarteq-review)",
            Plataformas: "Mac, Windows",
            "Preço / licença": "Pago / proprietário",
            "Principal diferença": "Só equalizador, com controle de EQ mais detalhado"
          },
          {
            App: "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            Plataformas: "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Estúdio de voz e música, não um plug-in de mixagem"
          },
          {
            App: "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Separa stems; não os mixa"
          }
        ],
        note: "São ferramentas com funções diferentes."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O smart:chain é igual aos plug-ins avulsos da sonible?",
            a: "Não. Segundo a sonible, os módulos compartilham uma análise em cadeia fixa e usam menos CPU que os plug-ins separados, que oferecem controles mais detalhados."
          },
          {
            q: "Posso carregar outros plug-ins da sonible nele?",
            a: "Não. A sonible diz que ele não é um host, então não dá para carregar plug-ins próprios nem de terceiros."
          },
          {
            q: "Existe versão para Linux?",
            a: "As especificações listam apenas formatos de Mac e Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O smart:chain reúne vários processadores assistidos e um equilíbrio de volume de toda a sessão em um só plug-in. Quem depende de gate ou de-esser vai usá-lo mais na mixagem do que na gravação, porque os dois saem no modo sem latência. Teste na sua DAW e pergunte à sonible sobre ativação e uso offline, se isso for importante. Considere a pausa nas atualizações: nenhuma versão está listada depois de 28 de setembro de 2026."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do smart:chain](https://www.sonible.com/products/smartchain/): recursos, perguntas frequentes, ficha técnica, histórico e preços, lido em 25 de dezembro de 2026.",
          "[Blog da sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): a fabricante sobre aprendizado de máquina, lido em 25 de dezembro de 2026.",
          "[Informações legais da sonible](https://www.sonible.com/impressum/): endereço da empresa, lido em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do sonible smart:EQ 4](/pt/power-local-llm/sonible-smarteq-review): o equalizador inteligente da mesma fabricante.",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review): um estúdio local de voz e música para Mac.",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chainレビュー：全体を自動調整",
    seoTitle: "sonible smart:chainレビュー：全体を自動調整",
    intro: "smart:chainは、オーストリア・グラーツの[sonible](https://www.sonible.com/products/smartchain/)が販売する有料・クローズドソースのチャンネルストリップ型プラグインです。MacまたはWindowsの音楽制作ソフト内で動作し、sonibleによるとトラックを解析して各プロセッサーの設定を提案します。最新版は2026年9月28日付の1.1.0です。このレビューは2026年12月25日に確認したメーカーのページに基づいています。",
    metaDescription: "sonible smart:chainレビュー：連携する8つの処理とトラック横断のAuto Leveling。導入手順、対応形式、価格、試用版、低遅延モードの制約を紹介します。",
    twitterDescription: "sonible smart:chainレビュー：連携する8つの処理とトラック横断のAuto Leveling。導入手順、対応形式、価格、試用版、低遅延モードの制約を紹介します。",
    audience: "試用を始める前に、smart:chainの要件・価格・制限を知りたい自宅スタジオの利用者。",
    readTime: "4分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain レビュー",
    targetKeywords: [
      "smart:chain レビュー",
      "sonible smart:chain",
      "smart chain プラグイン",
      "sonible チャンネルストリップ",
      "AI ミックス プラグイン",
      "smart:chain レイテンシー",
      "ローカルAI ミックス"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chainはMacとWindows対応のAI支援チャンネルストリップで、sonibleによると学習済みトラックの音量をプロジェクト全体のAuto Levelingで整えます。** **録音時のモニターに使う場合、遅延ゼロのモードではゲートとディエッサー／ディハーシュが停止する点に注意してください。**",
    quickAnswerTop: {
      ja: {
        question: "smart:chainは遅延なしで録音できますか？",
        answer: "できますが制約があります。sonibleのFAQによると、Low Latencyモードは遅延ゼロで処理しますが、その間はゲート、ディエッサー／ディハーシュ、オーバーサンプリングが使えません。sonibleによると、学習済みの全インスタンスを対象にしたAuto Levelingが特徴です。",
        bullets: [
          "形式：MacはVST3・AU・AAX、WindowsはVST3・AAX。",
          "2026年12月25日の表示価格：セール99 €、定価179 €。",
          "30日間の試用があり、申込みにはメールアドレスが必要です。",
          "LinuxやVST2版の記載はありません。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "smart:chainをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "smart:chainとは？",
        anchor: "what-is-smart-chain"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "smart:chainの始め方",
        anchor: "setup"
      },
      {
        label: "smart:chainの動作環境",
        anchor: "hardware"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "smart:chainの使用例",
        anchor: "usage"
      },
      {
        label: "smart:chainでよくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chainは、DAW内の音声を解析し、固定されたミックス処理チェーンの初期設定を提案する商用プラグインです。"
          },
          {
            type: "plain-terms",
            text: "トラックに挿して聴かせると最初の音が作られ、そのあと各つまみを自分で調整できます。"
          }
        ],
        items: [
          "更新状況：1.1.0は2026年9月28日付、初版1.0.0は2026年8月26日付です。",
          "処理：EQ、コンプレッサー、ディハーシュ／ディエッサー、ゲート、サチュレーション、レベルライダーを含む8つの連携モジュール。",
          "全体表示：インスタンス同士が連携し、グループ、奥行きレイヤー、プロジェクト全体の自動レベル調整を行います。",
          "費用：有料のクローズドソースで、確認日はセール価格でした。",
          "開発元：sonible GmbH（オーストリア、グラーツ）。"
        ],
        callouts: [
          {
            type: "warning",
            text: "sonibleの更新履歴には、2026年9月28日以降（3か月以上）smart:chainの更新がありません。購入前に保守が続いているか確認してください。"
          },
          {
            type: "note",
            text: "PromptQuorumはsmart:chainをインストール、実行、試聴していません。音質や提案の有用性は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "smart:chainをインストールする前に",
        content: "**インストール前に、遅延モード、使うプラグイン形式、試用条件を確認してください。**",
        items: [
          "遅延：[FAQ](https://www.sonible.com/products/smartchain/)によると、Low Latencyモードではゲート、ディエッサー／ディハーシュ、オーバーサンプリングが無効になります。",
          "既知の制限：モジュールの順序は固定で、他社プラグインは読み込めず、1グループは最大10インスタンスです。",
          "購入前の確認点：sonibleの製品ページには、認証方法、インターネットなしで解析できるか、プラグインが送信するデータの記載がありません。",
          "代替：EQだけが必要なら[sonible smart:EQ 4](/ja/power-local-llm/sonible-smarteq-review)。"
        ],
        note: "2026年12月25日確認。"
      },
      overview: {
        id: "what-is-smart-chain",
        title: "smart:chainとは？",
        content: [
          "**smart:chainは、複数のミックス処理が1つの解析結果を共有するインテリジェントなチャンネルストリップです。** sonibleはAI支援型と説明し、全パラメーターを編集できるとしています。",
          "sonibleは、音声で学習させたニューラルネットワークなど、smartシリーズの機械学習を[ブログのインタビュー](https://www.sonible.com/blog/plugins-with-ai/)で説明しています。ただしこの記事は旧製品smart:EQ 3が対象で、smart:chainではありません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        itemHeadings: true,
        content: [
          "**smart:chainは、30日間の試用が付く有料プラグインとしてsonibleのサイトで販売されています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "内容": "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            "項目": "価格",
            "内容": "セール99 €、定価179 €。Studio Bundleにも収録"
          },
          {
            "項目": "試用",
            "内容": "sonibleによると制限なしで30日。メールと同意が必要"
          },
          {
            "項目": "Mac",
            "内容": "VST3、AU、AAX。macOS 11以降"
          },
          {
            "項目": "Windows",
            "内容": "VST3、AAX"
          },
          {
            "項目": "プライバシー",
            "内容": "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "2026年12月25日時点のsonibleのユーロ価格です。セール終了後は変わる可能性があります。"
      },
      setup: {
        id: "setup",
        title: "smart:chainの始め方",
        content: "**まず試用版で、各トラックを学習させます。**",
        numberedItems: [
          "製品ページで30日間の試用版を申し込みます。メールアドレスの入力と規約への同意が必要です。",
          "プラグインをインストールし、DAWのトラックまたはバスに挿します。",
          "楽器や声に合うプロファイルを選びます。",
          "音源がはっきり鳴る箇所を再生して学習させます。",
          "提案された設定をモジュールごとに調整します。",
          "関連するインスタンスをグループにまとめ、Front、Middle、Backを指定し、Auto Levelingの結果をトリムで整えます。"
        ],
        note: "出典：[sonibleの製品ページとFAQ](https://www.sonible.com/products/smartchain/)。"
      },
      hardware: {
        id: "hardware",
        title: "smart:chainの動作環境",
        content: "**MacはmacOS 11以降が必要で、Mac・Windowsとも対応するDAWが必要です。**",
        items: [
          "Macの形式：VST3、AU、AAX",
          "Windowsの形式：VST3、AAX",
          "製品ページから確認済みDAWの一覧にリンクがあるので、お使いのDAWを確認してください"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下はsonibleが説明する機能です。**"
        ],
        items: [
          "**初期設定。** 音声の解析1回で各モジュールを設定し、音色調整で別の方向も試せます。",
          "**奥行き配置。** グループ内で前・中・後のレイヤーに置くと、EQ、コンプの挙動、音量が変わります。",
          "**Auto Leveling。** 学習済みの全インスタンスの音量をジャンルプロファイルに沿って整え、ミックス・グループ・トラックで微調整できます。",
          "**学習のコツ。** sonibleは正しいプロファイルを選び、楽器がはっきり鳴る箇所で学習するよう勧めています。",
          "**二重がけを避ける。** FAQは、バスとその個別トラックに同時に使わないよう注意しています。",
          "**バージョン1.1.0。** インスタンス一覧でのプロファイル選択、ミュート、ソロ、トリムと、安定性の修正が加わりました。"
        ]
      },
      usage: {
        id: "usage",
        title: "smart:chainの使用例",
        content: "**トラックまたはバスごとに使い、その後全体の音量を整えます。**",
        items: [
          "ボーカルの土台となる音を作り、EQ、コンプ、ディエッサーを微調整する",
          "ドラム：各パーツに1つずつ、またはドラムバスに1つ",
          "グループ内でリードボーカルをFront、コーラスをBackに置く",
          "Auto Levelingとジャンルプロファイルで仮のバランスを作る",
          "録音やモニターはLow Latency、ミックスはNormalモードに切り替える"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "smart:chainでよくある失敗",
        content: "**sonibleのFAQが指摘する点です。**",
        items: [
          "バスとそのバス内の個別トラックの両方に挿し、処理が二重になる",
          "無音、ノイズ、他の音の漏れを学習させる",
          "合わないプロファイルのままにし、音量バランスの精度が下がる",
          "グループ外で奥行きレイヤーを期待する、または1グループに10を超えるインスタンスを入れる",
          "モジュールの並べ替えや他プラグインの読み込みを試みる：順序は固定で、ホストではありません"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データとプライバシー",
        content: [
          "**smart:chainはDAW内で音声を処理するインストール型ソフトですが、解析が自分のコンピューター内で完結するとはsonibleのページに明記されていません。**"
        ],
        callouts: [
          {
            type: "note",
            text: "プラグイン自体が送信する内容は、sonibleの製品ページに記載がありません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[sonible smart:EQ 4](/ja/power-local-llm/sonible-smarteq-review)",
            "対応環境": "Mac、Windows",
            "価格／ライセンス": "有料／プロプライエタリ",
            "主な違い": "EQ専用で、より細かいEQ操作"
          },
          {
            "アプリ": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "音声・音楽生成スタジオで、ミックス用ではない"
          },
          {
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ステム分離用で、ミックスはしない"
          }
        ],
        note: "用途が異なるツールです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "sonibleの単体プラグインを使うのと同じですか？",
            a: "同じではありません。sonibleによると、各モジュールは固定の信号経路で解析を共有し、単体を並べるよりCPU負荷が低い一方、単体版のほうが細かく調整できます。"
          },
          {
            q: "他のsonibleプラグインを読み込めますか？",
            a: "読み込めません。sonibleはプラグインホストではないと説明しており、自社・他社いずれも不可です。"
          },
          {
            q: "Linux版はありますか？",
            a: "仕様に記載されているのはMacとWindowsの形式だけです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "smart:chainは、複数の支援型ミックス処理とセッション全体の音量調整を1つにまとめたプラグインです。ゲートやディエッサーに頼る場合、遅延ゼロモードでは両方停止するため、録音よりミックス向きです。試用で自分のDAWに入れて確かめ、認証やオフライン利用が重要ならsonibleに問い合わせてください。更新の間隔にも注意してください。2026年9月28日より後のバージョンは掲載されていません。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[smart:chain製品ページ](https://www.sonible.com/products/smartchain/) — 機能、FAQ、仕様、更新履歴、価格。2026年12月25日確認。",
          "[sonibleブログ：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) — 機械学習についてのメーカー解説。2026年12月25日確認。",
          "[sonibleの法的表示](https://www.sonible.com/impressum/) — 会社所在地。2026年12月25日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[sonible smart:EQ 4レビュー](/ja/power-local-llm/sonible-smarteq-review) — 同じメーカーのインテリジェントEQ。",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review) — Mac向けのローカル音声・音楽スタジオ。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chain 评测：全工程自动电平平衡",
    seoTitle: "sonible smart:chain 评测：全工程自动电平平衡",
    intro: "smart:chain 是奥地利格拉茨公司 [sonible](https://www.sonible.com/products/smartchain/) 推出的付费闭源通道条插件。它在 Mac 或 Windows 的音频软件内运行，据 sonible 介绍，会分析音轨并为各处理器建议参数。最新版本为 1.1.0，日期 2026 年 9 月 28 日。本文依据 2026 年 12 月 25 日读取的厂商页面。",
    metaDescription: "sonible smart:chain 评测：八个联动处理器与跨音轨 Auto Leveling。介绍安装步骤、插件格式、价格、试用条款以及低延迟模式的取舍。",
    twitterDescription: "sonible smart:chain 评测：八个联动处理器与跨音轨 Auto Leveling。介绍安装步骤、插件格式、价格、试用条款以及低延迟模式的取舍。",
    audience: "想在试用前了解 smart:chain 的要求、价格和限制的家庭录音室用户。",
    readTime: "阅读约4分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain 评测",
    targetKeywords: [
      "smart:chain 评测",
      "sonible smart:chain",
      "smart chain 插件",
      "sonible 通道条",
      "AI 混音插件",
      "smart:chain 延迟",
      "本地 AI 混音"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain 是面向 Mac 和 Windows 的 AI 辅助通道条插件，据 sonible 介绍，它通过全工程 Auto Leveling 平衡所有已学习音轨的电平。** **如果你要带着它录音监听，请注意零延迟模式会关闭噪声门和齿音消除/去刺耳模块。**",
    quickAnswerTop: {
      zh: {
        question: "用 smart:chain 可以无延迟录音吗？",
        answer: "可以，但有取舍：sonible 的常见问题说明，Low Latency 模式以零延迟处理，开启时噪声门、齿音消除/去刺耳和过采样均不可用。据 sonible 介绍，其特色是对所有已学习实例进行 Auto Leveling。",
        bullets: [
          "格式：Mac 支持 VST3、AU、AAX；Windows 支持 VST3、AAX。",
          "2026 年 12 月 25 日显示价格：促销 99 €，原价 179 €。",
          "提供 30 天试用，表单要求填写电子邮箱。",
          "未列出 Linux 或 VST2 版本。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装 smart:chain 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 smart:chain？",
        anchor: "what-is-smart-chain"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "smart:chain 上手步骤",
        anchor: "setup"
      },
      {
        label: "smart:chain 系统要求",
        anchor: "hardware"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "smart:chain 使用示例",
        anchor: "usage"
      },
      {
        label: "使用 smart:chain 的常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据与隐私",
        anchor: "privacy"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain 是一款商业插件，在 DAW 中分析音频，为一条固定的混音处理链给出初始设置。"
          },
          {
            type: "plain-terms",
            text: "把它挂到音轨上让它“听”一段，就能得到一个初步音色，之后每个旋钮都可以自己改。"
          }
        ],
        items: [
          "维护情况：1.1.0 版本日期为 2026 年 9 月 28 日，首个版本 1.0.0 为 2026 年 8 月 26 日。",
          "处理器：八个联动模块，包括均衡、压缩、去刺耳/齿音消除、噪声门、饱和和电平控制。",
          "整体视图：多个实例互相通信，支持编组、纵深层次和全工程自动电平平衡。",
          "费用：付费闭源，读取当天为促销价。",
          "厂商：sonible GmbH，奥地利格拉茨。"
        ],
        callouts: [
          {
            type: "warning",
            text: "sonible 的更新日志自 2026 年 9 月 28 日以来（超过三个月）未列出 smart:chain 的任何更新。购买前请确认该插件仍在维护。"
          },
          {
            type: "note",
            text: "PromptQuorum 没有安装、运行或试听 smart:chain，未评价音质和建议的实用性。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 smart:chain 之前",
        content: "**安装前请确认延迟模式、插件格式和试用条件。**",
        items: [
          "延迟：据[常见问题](https://www.sonible.com/products/smartchain/)，Low Latency 模式会停用噪声门、齿音消除/去刺耳和过采样。",
          "已知限制：模块顺序固定，无法加载第三方插件，每个编组最多十个实例。",
          "购买前请确认：sonible 产品页面未说明激活方式、分析是否可离线进行，以及插件发送哪些数据。",
          "替代方案：如果只需要均衡器，可看 [sonible smart:EQ 4](/zh/power-local-llm/sonible-smarteq-review)。"
        ],
        note: "读取日期：2026 年 12 月 25 日。"
      },
      overview: {
        id: "what-is-smart-chain",
        title: "什么是 smart:chain？",
        content: [
          "**smart:chain 是智能通道条：一个插件内的多个混音处理器共享同一次音频分析。** sonible 称其为 AI 辅助，并表示所有参数仍可编辑。",
          "sonible 在[博客访谈](https://www.sonible.com/blog/plugins-with-ai/)中介绍了其 smart 系列插件使用的机器学习，包括用音频训练的神经网络。该文针对早期的 smart:EQ 3，而非 smart:chain。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        itemHeadings: true,
        content: [
          "**smart:chain 在 sonible 官网作为付费插件销售，提供 30 天试用。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "官网",
            "说明": "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            "项目": "价格",
            "说明": "促销 99 €，原价 179 €；也包含在 Studio Bundle 中"
          },
          {
            "项目": "试用",
            "说明": "sonible 称 30 天无功能限制；需邮箱并同意条款"
          },
          {
            "项目": "Mac",
            "说明": "VST3、AU、AAX；macOS 11 及以上"
          },
          {
            "项目": "Windows",
            "说明": "VST3、AAX"
          },
          {
            "项目": "隐私政策",
            "说明": "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "以上为 sonible 在 2026 年 12 月 25 日显示的欧元价格，促销结束后可能变化。"
      },
      setup: {
        id: "setup",
        title: "smart:chain 上手步骤",
        content: "**先用试用版，再让插件逐轨学习。**",
        numberedItems: [
          "在产品页面申请 30 天试用，需填写邮箱并同意条款。",
          "安装插件，插入到 DAW 的单个音轨或总线上。",
          "选择与乐器或人声对应的配置文件。",
          "播放该声源清晰的段落，让 smart:chain 学习。",
          "逐个模块调整建议的设置。",
          "把相关实例编组，指定 Front、Middle 或 Back，再用微调修正 Auto Leveling 的结果。"
        ],
        note: "来源：[sonible 产品页面与常见问题](https://www.sonible.com/products/smartchain/)。"
      },
      hardware: {
        id: "hardware",
        title: "smart:chain 系统要求",
        content: "**Mac 需要 macOS 11 或更高版本；Mac 和 Windows 都需要兼容的 DAW。**",
        items: [
          "Mac 格式：VST3、AU、AAX",
          "Windows 格式：VST3、AAX",
          "产品页面链接了已测试的 DAW 列表，请核对你使用的软件"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自 sonible 的说明。**"
        ],
        items: [
          "**初始设置。** 一次音频分析即可配置各模块，还有音色控件用于尝试其他方向。",
          "**纵深编排。** 在编组内可把实例放在前、中、后层，从而改变均衡、压缩特性和电平。",
          "**Auto Leveling。** 按流派配置平衡所有已学习实例的电平，并提供混音、编组和音轨微调。",
          "**学习建议。** sonible 建议选对配置文件，并在乐器清晰演奏的段落上学习。",
          "**不要重复处理。** 常见问题提醒不要同时用在总线和其中的单轨上。",
          "**1.1.0 版本。** 在实例总览中加入配置选择、静音、独奏和微调，并修复崩溃与稳定性问题。"
        ]
      },
      usage: {
        id: "usage",
        title: "smart:chain 使用示例",
        content: "**按音轨或总线使用，再平衡整个工程。**",
        items: [
          "先得到人声的基础音色，再微调均衡、压缩和齿音消除",
          "鼓组：每件乐器一个实例，或在鼓总线上放一个",
          "在编组中把主唱放 Front，和声放 Back",
          "用 Auto Leveling 和风格配置文件建立初步平衡",
          "录音监听时用 Low Latency，混音时切到 Normal 模式"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "使用 smart:chain 的常见错误",
        content: "**sonible 常见问题指出了这些情况。**",
        items: [
          "同时插在总线和该总线的各音轨上，导致处理叠加",
          "在静音、噪声或串音上学习",
          "配置文件选错，使电平平衡不够可靠",
          "期望未编组实例有纵深层次，或一个编组超过十个实例",
          "想调整模块顺序或加载其他插件：顺序固定，它也不是插件宿主"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据与隐私",
        content: [
          "**smart:chain 是安装在本机、在 DAW 内处理音频的软件，但 sonible 页面并未明确写出分析只在你的电脑上进行。**"
        ],
        callouts: [
          {
            type: "note",
            text: "sonible 产品页面没有记录插件本身传输什么。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[sonible smart:EQ 4](/zh/power-local-llm/sonible-smarteq-review)",
            "平台": "Mac、Windows",
            "价格 / 许可": "付费 / 专有",
            "主要区别": "仅均衡器，均衡控制更细"
          },
          {
            "应用": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "语音与音乐生成工具，不是混音插件"
          },
          {
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "分离音轨，不做混音"
          }
        ],
        note: "这些工具用途不同。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "它和单独使用 sonible 各插件一样吗？",
            a: "不一样。sonible 称各模块在固定信号链中共享分析，比分别加载插件更省 CPU，而单独插件的控制更细致。"
          },
          {
            q: "能在里面加载其他 sonible 插件吗？",
            a: "不能。sonible 明确说明它不是插件宿主，自家和第三方插件都无法加载。"
          },
          {
            q: "有 Linux 版本吗？",
            a: "规格中只列出 Mac 和 Windows 格式。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "smart:chain 把多个辅助混音处理器和全工程电平平衡放进一个插件。若依赖噪声门或齿音消除，它更适合混音而非录音，因为零延迟模式下两者都会关闭。建议用试用版在自己的 DAW 中验证；如在意激活方式和离线使用，请向 sonible 询问。请考虑更新间隔：2026 年 9 月 28 日之后未列出任何版本。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[smart:chain 产品页](https://www.sonible.com/products/smartchain/)：功能、常见问题、规格、更新记录和价格，2026 年 12 月 25 日读取。",
          "[sonible 博客：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/)：厂商谈机器学习，2026 年 12 月 25 日读取。",
          "[sonible 法律信息](https://www.sonible.com/impressum/)：公司地址，2026 年 12 月 25 日读取。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[sonible smart:EQ 4 评测](/zh/power-local-llm/sonible-smarteq-review)：同一厂商的智能均衡器。",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review)：Mac 上的本地语音与音乐工作室。",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具总目录。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة sonible smart:chain: موازنة مستويات المزج",
    seoTitle: "مراجعة sonible smart:chain: موازنة مستويات المزج",
    intro: "smart:chain إضافة مدفوعة ومغلقة المصدر لمعالجة قناة صوتية من شركة [sonible](https://www.sonible.com/products/smartchain/) في غراتس بالنمسا. تعمل داخل برنامج الصوت على Mac أو Windows، وتقول sonible إنها تحلّل المسار وتقترح إعدادات لمعالجاتها. أحدث إصدار هو 1.1.0 بتاريخ 28 سبتمبر 2026. تستند هذه المراجعة إلى صفحات الشركة التي قُرئت في 25 ديسمبر 2026.",
    metaDescription: "مراجعة sonible smart:chain: ثمانية معالجات مترابطة وموازنة تلقائية بين المسارات، مع خطوات التثبيت والصيغ والسعر والتجربة ومقايضة التأخير المنخفض.",
    twitterDescription: "مراجعة sonible smart:chain: ثمانية معالجات مترابطة وموازنة تلقائية بين المسارات، مع خطوات التثبيت والصيغ والسعر والتجربة ومقايضة التأخير المنخفض.",
    audience: "مستخدمو الاستوديو المنزلي الراغبون في معرفة متطلبات smart:chain وسعرها وحدودها قبل بدء التجربة.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة smart:chain",
    targetKeywords: [
      "مراجعة smart:chain",
      "sonible smart:chain",
      "إضافة smart chain",
      "معالج قناة sonible",
      "إضافة مزج بالذكاء الاصطناعي",
      "تأخير smart:chain",
      "ذكاء اصطناعي محلي للمزج"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain إضافة معالجة قناة بمساعدة الذكاء الاصطناعي لنظامي Mac وWindows، وتقول sonible إنها توازن مستويات المسارات المتعلَّمة بميزة Auto Leveling على مستوى المشروع.** **إذا كنت تسجّل وتراقب الصوت عبرها، فانتبه إلى أن وضع التأخير الصفري يعطّل البوابة ومزيل الصفير.**",
    quickAnswerTop: {
      ar: {
        question: "هل يمكن التسجيل عبر smart:chain دون تأخير؟",
        answer: "نعم مع مقايضة: تذكر الأسئلة الشائعة لدى sonible أن وضع Low Latency يعالج دون تأخير، لكن البوابة ومزيل الصفير والحدّة والمعالجة بمعدل عيّنات مضاعف لا تتوفر أثناء تفعيله. ما يميّزها بحسب sonible هو Auto Leveling عبر جميع النسخ المتعلِّمة.",
        bullets: [
          "الصيغ: VST3 وAU وAAX على Mac، وVST3 وAAX على Windows.",
          "السعر المعروض في 25 ديسمبر 2026: ‏99 € أثناء التخفيض و179 € السعر الأصلي.",
          "تتوفر تجربة 30 يومًا، ويطلب النموذج عنوان بريد إلكتروني.",
          "لا يُذكر إصدار لنظام Linux أو بصيغة VST2."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت smart:chain",
        anchor: "before-you-install"
      },
      {
        label: "ما هو smart:chain؟",
        anchor: "what-is-smart-chain"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيف تبدأ مع smart:chain",
        anchor: "setup"
      },
      {
        label: "متطلبات تشغيل smart:chain",
        anchor: "hardware"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة استخدام smart:chain",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة مع smart:chain",
        anchor: "common-mistakes"
      },
      {
        label: "البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain إضافة تجارية تحلّل الصوت داخل برنامج الإنتاج وتقترح إعدادات أولية لسلسلة ثابتة من معالجات المزج."
          },
          {
            type: "plain-terms",
            text: "تضعها على المسار وتتركها تستمع، فتمنحك صوتًا أوليًا تعدّله بعد ذلك مقبضًا بمقبض."
          }
        ],
        items: [
          "الصيانة: الإصدار 1.1.0 مؤرخ في 28 سبتمبر 2026، والأول 1.0.0 في 26 أغسطس 2026.",
          "المعالجات: ثماني وحدات مترابطة منها المعادل والضاغط ومزيل الحدّة والصفير والبوابة والتشبّع وضابط المستوى.",
          "نظرة على المزج: تتواصل النسخ فيما بينها لإنشاء مجموعات وطبقات عمق وموازنة تلقائية للمستويات في المشروع.",
          "التكلفة: مدفوعة ومغلقة المصدر، وكانت بسعر مخفّض يوم القراءة.",
          "المطوّر: sonible GmbH في غراتس بالنمسا."
        ],
        callouts: [
          {
            type: "warning",
            text: "لا يذكر سجل تغييرات sonible أي تحديث لـ smart:chain منذ 28 سبتمبر 2026، أي منذ أكثر من ثلاثة أشهر. تأكد قبل الشراء من أن الإضافة ما زالت تُصان."
          },
          {
            type: "note",
            text: "لم تثبّت PromptQuorum إضافة smart:chain ولم تشغّلها ولم تستمع إليها، ولا تقيّم جودة الصوت أو فائدة الاقتراحات."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت smart:chain",
        content: "**تحقّق قبل التثبيت من وضع التأخير وصيغة الإضافة وشروط التجربة.**",
        items: [
          "التأخير: وضع Low Latency يعطّل البوابة ومزيل الصفير والمعالجة المضاعفة، وفق [الأسئلة الشائعة](https://www.sonible.com/products/smartchain/).",
          "حدود معروفة: ترتيب الوحدات ثابت، ولا يمكن تحميل إضافات خارجية داخلها، وتضم المجموعة عشر نسخ على الأكثر.",
          "تحقق قبل الشراء: لا تذكر صفحة المنتج لدى sonible طريقة التفعيل، ولا إن كان التحليل يعمل دون إنترنت، ولا البيانات التي ترسلها الإضافة.",
          "بديل: [sonible smart:EQ 4](/ar/power-local-llm/sonible-smarteq-review) إن كنت تحتاج المعادل فقط."
        ],
        note: "قُرئت في 25 ديسمبر 2026."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "ما هو smart:chain؟",
        content: [
          "**smart:chain معالج قناة ذكي: إضافة واحدة تضم عدة معالجات تتشارك تحليلًا واحدًا للصوت.** تصفها sonible بأنها تعمل بمساعدة الذكاء الاصطناعي، وتقول إن كل المعاملات تبقى قابلة للتعديل.",
          "تشرح sonible التعلّم الآلي في إضافاتها smart، ومنه شبكات عصبية دُرّبت على الصوت، في [مقابلة على مدونتها](https://www.sonible.com/blog/plugins-with-ai/). ويتعلق النص بالإصدار السابق smart:EQ 3 لا بإضافة smart:chain."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        itemHeadings: true,
        content: [
          "**تُباع smart:chain على موقع sonible إضافةً مدفوعة مع تجربة 30 يومًا.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "الموقع",
            "التفاصيل": "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            "البند": "السعر",
            "التفاصيل": "99 € في التخفيض و179 € أصلًا، وضمن حزمة Studio Bundle"
          },
          {
            "البند": "التجربة",
            "التفاصيل": "30 يومًا دون قيود وفق sonible مع بريد وموافقة"
          },
          {
            "البند": "Mac",
            "التفاصيل": "VST3 وAU وAAX على macOS 11 فأحدث"
          },
          {
            "البند": "Windows",
            "التفاصيل": "VST3 وAAX"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "هذه أسعار sonible باليورو كما ظهرت في 25 ديسمبر 2026، وقد تتغيّر بانتهاء التخفيض."
      },
      setup: {
        id: "setup",
        title: "كيف تبدأ مع smart:chain",
        content: "**ابدأ بالنسخة التجريبية ثم دع الإضافة تتعلّم كل مسار.**",
        numberedItems: [
          "اطلب التجربة لمدة 30 يوماً من صفحة المنتج، ويُطلب بريدك الإلكتروني وقبول الشروط.",
          "ثبّت الإضافة وأدرجها على مسار واحد أو على ناقل في برنامج الصوت.",
          "اختر ملف التعريف المطابق للآلة أو الصوت.",
          "شغّل مقطعاً يظهر فيه المصدر بوضوح ودع smart:chain يتعلّم.",
          "عدّل الإعدادات المقترحة وحدة وحدة.",
          "اجمع النسخ المترابطة في مجموعة، وحدّد Front أو Middle أو Back، وصحّح نتيجة Auto Leveling بأدوات الضبط."
        ],
        note: "المصدر: [صفحة المنتج والأسئلة الشائعة لدى sonible](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "متطلبات تشغيل smart:chain",
        content: "**يحتاج Mac إلى macOS 11 أو أحدث، ويحتاج كلا النظامين إلى برنامج صوت متوافق.**",
        items: [
          "صيغ Mac: ‏VST3 وAU وAAX",
          "صيغ Windows: ‏VST3 وAAX",
          "تربط صفحة المنتج بقائمة برامج الصوت المختبرة لدى sonible، فتحقق من برنامجك"
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه الوظائف وفق وصف sonible.**"
        ],
        items: [
          "**نقطة انطلاق.** تحليل واحد للصوت يضبط الوحدات، وأدوات لتشكيل الطابع تتيح تجربة اتجاهات أخرى.",
          "**ترتيب العمق.** يمكن وضع كل نسخة داخل المجموعة في الأمام أو الوسط أو الخلف، فيتغيّر المعادل وسلوك الضغط والمستوى.",
          "**Auto Leveling.** يوازن مستويات كل النسخ المتعلّمة حسب نمط موسيقي مع ضبط للمزج والمجموعة والمسار.",
          "**نصيحة للتعلّم.** تنصح sonible باختيار الملف الصحيح والتعلّم من مقطع تُعزف فيه الآلة بوضوح.",
          "**مرة واحدة لكل إشارة.** تحذّر الأسئلة الشائعة من استخدامها على المسار الجامع ومساراته معًا.",
          "**الإصدار 1.1.0.** يضيف اختيار الملف والكتم والعزل والضبط في عرض النسخ مع إصلاحات للاستقرار."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة استخدام smart:chain",
        content: "**استخدمها لكل مسار أو ناقل ثم وازن المشروع.**",
        items: [
          "الحصول على صوت أولي للغناء ثم ضبط المعادل والضاغط ومزيل الصفير",
          "الطبول: نسخة لكل قطعة أو نسخة واحدة على ناقل الطبول",
          "وضع الغناء الرئيسي في Front والأصوات المساندة في Back ضمن مجموعة",
          "بناء توازن أولي باستخدام Auto Leveling وملف تعريف للنوع الموسيقي",
          "التسجيل في وضع Low Latency ثم الانتقال إلى وضع Normal للمزج"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة مع smart:chain",
        content: "**تشير إليها الأسئلة الشائعة لدى sonible.**",
        items: [
          "تشغيلها على الناقل وعلى مساراته معاً فتتضاعف المعالجة",
          "التعلّم على صمت أو ضجيج أو تسرّب من مصادر أخرى",
          "ترك ملف تعريف خاطئ فتقل موثوقية موازنة المستويات",
          "توقع طبقات العمق خارج المجموعات، أو أكثر من عشر نسخ في مجموعة",
          "محاولة إعادة ترتيب الوحدات أو تحميل إضافات أخرى: الترتيب ثابت وهي ليست مضيفاً للإضافات"
        ]
      },
      privacy: {
        id: "privacy",
        title: "البيانات والخصوصية",
        content: [
          "**smart:chain برنامج مثبّت يعالج الصوت داخل برنامج الإنتاج، لكن صفحات sonible لا تنصّ صراحة على أن التحليل يبقى على جهازك.**"
        ],
        callouts: [
          {
            type: "note",
            text: "لا توثّق صفحة المنتج لدى sonible ما ترسله الإضافة نفسها."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[sonible smart:EQ 4](/ar/power-local-llm/sonible-smarteq-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "مدفوعة / مملوكة",
            "الفرق الرئيسي": "معادل فقط بتحكم أدق"
          },
          {
            "التطبيق": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "استوديو صوت وموسيقى وليس إضافة مزج"
          },
          {
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "يفصل المسارات ولا يمزجها"
          }
        ],
        note: "هذه أدوات بوظائف مختلفة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل هي مثل استخدام إضافات sonible منفردة؟",
            a: "لا. تقول sonible إن الوحدات تتشارك تحليلًا واحدًا ضمن مسار ثابت وتستهلك المعالج أقل من الإضافات المنفصلة، التي تتيح تحكمًا أدق."
          },
          {
            q: "هل يمكن تحميل إضافات sonible أخرى داخلها؟",
            a: "لا. توضح sonible أنها ليست مضيفًا للإضافات، فلا تُحمّل إضافاتها ولا إضافات غيرها."
          },
          {
            q: "هل يوجد إصدار لنظام Linux؟",
            a: "تذكر المواصفات صيغ Mac وWindows فقط."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تجمع smart:chain عدة معالجات مساعدة وموازنة مستويات للمشروع كله في إضافة واحدة. وإن كنت تعتمد على البوابة أو مزيل الصفير فهي أنسب للمزج منها للتسجيل، لأن كليهما يتوقف في وضع التأخير الصفري. جرّبها في برنامجك، واسأل sonible عن التفعيل والعمل دون اتصال إن كان ذلك يهمك. ضع في الحسبان توقف التحديثات: لا يوجد إصدار مدرج بعد 28 سبتمبر 2026."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة smart:chain](https://www.sonible.com/products/smartchain/): الوظائف والأسئلة الشائعة والمواصفات وسجل التغييرات والأسعار، قُرئت في 25 ديسمبر 2026.",
          "[مدونة sonible: ‏Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): المطوّر عن التعلّم الآلي، قُرئت في 25 ديسمبر 2026.",
          "[البيانات القانونية لشركة sonible](https://www.sonible.com/impressum/): عنوان الشركة، قُرئت في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة sonible smart:EQ 4](/ar/power-local-llm/sonible-smarteq-review): المعادل الذكي من الشركة نفسها.",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو محلي للصوت والموسيقى على Mac.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل للأدوات المحلية."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible smart:chain 리뷰: 믹스 전체 자동 레벨 조정",
    seoTitle: "sonible smart:chain 리뷰: 믹스 전체 자동 레벨 조정",
    intro: "smart:chain은 오스트리아 그라츠의 [sonible](https://www.sonible.com/products/smartchain/)이 판매하는 유료 비공개 소스 채널 스트립 플러그인입니다. Mac 또는 Windows의 오디오 프로그램 안에서 작동하며, sonible에 따르면 트랙을 분석해 각 프로세서의 설정을 제안합니다. 최신 버전은 2026년 9월 28일자 1.1.0입니다. 이 리뷰는 2026년 12월 25일에 확인한 제조사 페이지를 바탕으로 합니다.",
    metaDescription: "sonible smart:chain 리뷰: 서로 연결된 8개 프로세서와 트랙 전체 Auto Leveling. 설치 순서, 지원 형식, 가격, 체험판, 저지연 모드의 제약을 정리했습니다.",
    twitterDescription: "sonible smart:chain 리뷰: 서로 연결된 8개 프로세서와 트랙 전체 Auto Leveling. 설치 순서, 지원 형식, 가격, 체험판, 저지연 모드의 제약을 정리했습니다.",
    audience: "체험판을 시작하기 전에 smart:chain의 요구 사항, 가격, 한계를 알고 싶은 홈 스튜디오 사용자.",
    readTime: "4분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "smart:chain 리뷰",
    targetKeywords: [
      "smart:chain 리뷰",
      "sonible smart:chain",
      "smart chain 플러그인",
      "sonible 채널 스트립",
      "AI 믹싱 플러그인",
      "smart:chain 지연",
      "로컬 AI 믹싱"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows"
    ],
    leadAnswerBlock: "**sonible smart:chain은 Mac과 Windows용 AI 보조 채널 스트립으로, sonible에 따르면 프로젝트 전체 Auto Leveling으로 학습한 트랙의 레벨을 맞춰 줍니다.** **이 플러그인을 거쳐 녹음·모니터링한다면, 지연 없는 모드에서는 게이트와 디에서/디하시가 꺼진다는 점을 알아야 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "smart:chain으로 지연 없이 녹음할 수 있나요?",
        answer: "가능하지만 대가가 있습니다. sonible FAQ에 따르면 Low Latency 모드는 지연 없이 처리하지만, 켜져 있는 동안 게이트, 디에서/디하시, 오버샘플링을 사용할 수 없습니다. sonible에 따르면 학습한 모든 인스턴스를 대상으로 한 Auto Leveling이 특징입니다.",
        bullets: [
          "형식: Mac은 VST3·AU·AAX, Windows는 VST3·AAX.",
          "2026년 12월 25일 표시 가격: 할인 99 €, 정가 179 €.",
          "30일 체험판이 있으며 신청서에 이메일 주소가 필요합니다.",
          "Linux나 VST2 버전은 안내되어 있지 않습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "smart:chain 설치 전 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "smart:chain란 무엇인가요?",
        anchor: "what-is-smart-chain"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "smart:chain 시작하기",
        anchor: "setup"
      },
      {
        label: "smart:chain 시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "smart:chain 사용 예",
        anchor: "usage"
      },
      {
        label: "smart:chain에서 자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터와 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "smart:chain은 DAW에서 오디오를 분석해 고정된 믹싱 프로세서 체인의 시작 설정을 제안하는 상용 플러그인입니다."
          },
          {
            type: "plain-terms",
            text: "트랙에 걸고 소리를 들려주면 첫 사운드가 만들어지고, 이후 노브를 하나씩 직접 조절합니다."
          }
        ],
        items: [
          "유지 관리: 1.1.0은 2026년 9월 28일자이며, 첫 버전 1.0.0은 2026년 8월 26일자입니다.",
          "프로세서: EQ, 컴프레서, 디하시/디에서, 게이트, 새추레이션, 레벨 라이더 등 연동 모듈 8개.",
          "믹스 보기: 인스턴스끼리 통신해 그룹, 깊이 레이어, 프로젝트 전체 자동 레벨 조정을 합니다.",
          "비용: 유료 비공개 소스이며 확인일에는 할인 가격이었습니다.",
          "제조사: sonible GmbH, 오스트리아 그라츠."
        ],
        callouts: [
          {
            type: "warning",
            text: "sonible의 변경 기록에는 2026년 9월 28일 이후 3개월이 넘도록 smart:chain 업데이트가 없습니다. 구매 전에 유지 관리가 계속되는지 확인하십시오."
          },
          {
            type: "note",
            text: "PromptQuorum은 smart:chain을 설치, 실행, 청취하지 않았으며 음질과 제안의 유용성은 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "smart:chain 설치 전 확인할 점",
        content: "**설치 전에 지연 모드, 사용할 플러그인 형식, 체험 조건을 확인하세요.**",
        items: [
          "지연 시간: [FAQ](https://www.sonible.com/products/smartchain/)에 따르면 Low Latency 모드는 게이트, 디에서/디하시, 오버샘플링을 비활성화합니다.",
          "알려진 제한: 모듈 순서는 고정이고 타사 플러그인을 불러올 수 없으며, 그룹은 최대 10개 인스턴스입니다.",
          "구매 전 확인 사항: sonible 제품 페이지에는 인증 방식, 인터넷 없이 분석이 되는지, 플러그인이 보내는 데이터가 나와 있지 않습니다.",
          "대안: EQ만 필요하다면 [sonible smart:EQ 4](/ko/power-local-llm/sonible-smarteq-review)."
        ],
        note: "2026년 12월 25일 확인."
      },
      overview: {
        id: "what-is-smart-chain",
        title: "smart:chain란 무엇인가요?",
        content: [
          "**smart:chain은 여러 믹싱 프로세서가 하나의 오디오 분석을 공유하는 지능형 채널 스트립입니다.** sonible은 AI 보조형이라고 설명하며 모든 파라미터를 편집할 수 있다고 밝힙니다.",
          "sonible은 오디오로 학습한 신경망 등 smart 플러그인의 머신러닝을 [블로그 인터뷰](https://www.sonible.com/blog/plugins-with-ai/)에서 설명합니다. 해당 글은 이전 제품 smart:EQ 3에 관한 것이며 smart:chain에 관한 것은 아닙니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        itemHeadings: true,
        content: [
          "**smart:chain은 30일 체험판이 있는 유료 플러그인으로 sonible 웹사이트에서 판매됩니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "내용": "[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)"
          },
          {
            "항목": "가격",
            "내용": "할인 99 €, 정가 179 €. Studio Bundle에도 포함"
          },
          {
            "항목": "체험",
            "내용": "sonible에 따르면 제한 없이 30일. 이메일과 동의 필요"
          },
          {
            "항목": "Mac",
            "내용": "VST3, AU, AAX. macOS 11 이상"
          },
          {
            "항목": "Windows",
            "내용": "VST3, AAX"
          },
          {
            "항목": "개인정보",
            "내용": "[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "2026년 12월 25일에 표시된 sonible의 유로 가격이며, 할인 종료 후 달라질 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "smart:chain 시작하기",
        content: "**체험판으로 시작해 트랙마다 학습시키십시오.**",
        numberedItems: [
          "제품 페이지에서 30일 체험판을 신청합니다. 이메일 주소와 약관 동의가 필요합니다.",
          "플러그인을 설치하고 DAW의 트랙이나 버스에 삽입합니다.",
          "악기나 목소리에 맞는 프로필을 선택합니다.",
          "해당 음원이 또렷한 구간을 재생해 학습시킵니다.",
          "제안된 설정을 모듈별로 조정합니다.",
          "관련 인스턴스를 그룹으로 묶고 Front, Middle, Back을 정한 뒤 트림으로 Auto Leveling 결과를 다듬습니다."
        ],
        note: "출처: [sonible 제품 페이지와 FAQ](https://www.sonible.com/products/smartchain/)."
      },
      hardware: {
        id: "hardware",
        title: "smart:chain 시스템 요구 사항",
        content: "**Mac은 macOS 11 이상이 필요하며, Mac과 Windows 모두 호환 DAW가 있어야 합니다.**",
        items: [
          "Mac 형식: VST3, AU, AAX",
          "Windows 형식: VST3, AAX",
          "제품 페이지에 테스트된 DAW 목록 링크가 있으니 사용하는 DAW를 확인하십시오"
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**다음은 sonible이 설명하는 기능입니다.**"
        ],
        items: [
          "**시작점.** 한 번의 오디오 분석으로 모듈을 설정하고, 음색 컨트롤로 다른 방향도 시도할 수 있습니다.",
          "**깊이 배치.** 그룹 안에서 앞·중간·뒤 레이어에 두면 EQ, 컴프레서 동작, 레벨이 달라집니다.",
          "**Auto Leveling.** 학습한 모든 인스턴스의 레벨을 장르 프로필에 맞추고 믹스·그룹·트랙 단위로 미세 조정합니다.",
          "**학습 요령.** sonible은 알맞은 프로필을 고르고 악기가 또렷이 연주되는 구간에서 학습하라고 권합니다.",
          "**중복 처리 피하기.** FAQ는 버스와 그 개별 트랙에 동시에 쓰지 말라고 안내합니다.",
          "**버전 1.1.0.** 인스턴스 화면에 프로필 선택, 뮤트, 솔로, 트림이 추가되고 안정성 오류가 수정되었습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "smart:chain 사용 예",
        content: "**트랙이나 버스별로 쓴 뒤 전체 균형을 맞춥니다.**",
        items: [
          "보컬의 기본 음색을 만든 뒤 EQ, 컴프레서, 디에서를 미세 조정",
          "드럼: 악기마다 하나씩 또는 드럼 버스에 하나",
          "그룹에서 리드 보컬은 Front, 코러스는 Back에 배치",
          "Auto Leveling과 장르 프로필로 초기 밸런스 만들기",
          "녹음·모니터링은 Low Latency, 믹싱은 Normal 모드로 전환"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "smart:chain에서 자주 하는 실수",
        content: "**sonible FAQ가 짚는 내용입니다.**",
        items: [
          "버스와 그 버스의 개별 트랙에 동시에 걸어 처리가 중복됨",
          "무음, 잡음, 다른 음원의 누설음으로 학습",
          "맞지 않는 프로필을 그대로 두어 레벨 균형의 신뢰도가 떨어짐",
          "그룹 밖에서 깊이 레이어를 기대하거나 한 그룹에 10개 넘는 인스턴스 사용",
          "모듈 순서를 바꾸거나 다른 플러그인을 불러오려 함: 순서는 고정이며 호스트가 아닙니다"
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터와 개인정보",
        content: [
          "**smart:chain은 DAW 안에서 오디오를 처리하는 설치형 소프트웨어이지만, 분석이 사용자 컴퓨터에만 머문다고 sonible 페이지에 명시되어 있지는 않습니다.**"
        ],
        callouts: [
          {
            type: "note",
            text: "플러그인 자체가 무엇을 전송하는지는 sonible 제품 페이지에 문서화되어 있지 않습니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[sonible smart:EQ 4](/ko/power-local-llm/sonible-smarteq-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 / 독점",
            "주요 차이": "EQ 전용으로 더 세밀한 EQ 제어"
          },
          {
            "앱": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "음성·음악 생성 도구로 믹싱 플러그인이 아님"
          },
          {
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스템을 분리하며 믹싱은 하지 않음"
          }
        ],
        note: "용도가 다른 도구들입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "sonible의 개별 플러그인을 쓰는 것과 같나요?",
            a: "다릅니다. sonible에 따르면 모듈이 고정 신호 흐름에서 분석을 공유해 개별 플러그인보다 CPU를 덜 쓰며, 개별 제품은 더 세밀한 조절을 제공합니다."
          },
          {
            q: "다른 sonible 플러그인을 안에 불러올 수 있나요?",
            a: "불가능합니다. sonible은 플러그인 호스트가 아니라고 밝혀, 자사·타사 플러그인 모두 불러올 수 없습니다."
          },
          {
            q: "Linux 버전이 있나요?",
            a: "사양에는 Mac과 Windows 형식만 나와 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "smart:chain은 여러 보조형 믹싱 프로세서와 세션 전체 레벨 조정을 하나에 담은 플러그인입니다. 게이트나 디에서에 의존한다면 지연 없는 모드에서 둘 다 꺼지므로 녹음보다 믹싱에 적합합니다. 체험판으로 자신의 DAW에서 확인하고, 인증과 오프라인 사용이 중요하면 sonible에 문의하세요. 업데이트 공백도 고려하십시오. 2026년 9월 28일 이후의 버전은 올라와 있지 않습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[smart:chain 제품 페이지](https://www.sonible.com/products/smartchain/): 기능, FAQ, 사양, 변경 기록, 가격. 2026년 12월 25일 확인.",
          "[sonible 블로그: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): 제조사의 머신러닝 설명. 2026년 12월 25일 확인.",
          "[sonible 법적 고지](https://www.sonible.com/impressum/): 회사 주소. 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[sonible smart:EQ 4 리뷰](/ko/power-local-llm/sonible-smarteq-review): 같은 제조사의 지능형 EQ.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac용 로컬 음성·음악 스튜디오.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
