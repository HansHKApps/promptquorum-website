// Backyard AI Review: Local Roleplay and AI Character Chat (2026)
// Slug: backyard-ai-review-local-roleplay-2026
// Companion to: sillytavern-vs-agnai-vs-risuai-roleplay, uncensored-local-llm-creative-writing-ethics,
// local-llm-prompts-for-fiction-writers, best-local-llm-creative-writing

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI Shut Down: What Happened + Alternatives",
    seoTitle: "Backyard AI Shut Down: What Happened + Alternatives",
    intro:
      "⚠️ **Backyard AI has shut down. Do not choose it for a new setup.** The company [deprecated its desktop apps on 25 June 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog), and [its docs](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) told users to download their data before 6 November 2026; [backyard.ai](https://backyard.ai/) says that window has closed. The rest of this review describes the product as it was.",
    metaDescription:
      "Backyard AI has shut down: desktop apps deprecated in June 2025, data download window closed in November 2026. See alternatives for local roleplay.",
    twitterDescription:
      "Backyard AI has shut down: desktop apps deprecated in June 2025, data download window closed in November 2026. See alternatives for local roleplay.",
    audience:
      "Former Backyard AI users and readers looking for local roleplay and character chat tools: what the app was, when it was discontinued and what to use instead.",
    readTime: "4 min read",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['16 GB VRAM gaming GPU', 'RTX 4090 24 GB', 'Apple Silicon 36 GB+ unified memory'],
    leadAnswerBlock:
      "⚠️ **Backyard AI has shut down. Do not choose it for a new setup.** The company [deprecated its desktop apps on 25 June 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog), and [its docs](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) told users to download their data before 6 November 2026; [backyard.ai](https://backyard.ai/) says that window has closed. The rest of this review describes the product as it was.",
    quickAnswerTop: {
      en: {
        question: "Is Backyard AI still available?",
        answer: "⚠️ **Backyard AI has shut down. Do not choose it for a new setup.** The company [deprecated its desktop apps on 25 June 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog), and [its docs](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) told users to download their data before 6 November 2026; [backyard.ai](https://backyard.ai/) says that window has closed. The rest of this review describes the product as it was.",
        bullets: [
          "Backyard AI has shut down and is not an option for a new setup.",
          "The desktop apps were deprecated on 25 June 2025.",
          "For local roleplay, look at SillyTavern or RisuAI instead.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "Quick Answer", anchor: 'quick-answer' },
      { label: "What Backyard AI Was", anchor: 'what-is-backyard-ai' },
      { label: "How Local Mode Worked", anchor: 'how-local-mode-works' },
      { label: "Former Cloud Pricing", anchor: 'backyard-cloud-pricing' },
      { label: "Former Platforms", anchor: 'platforms' },
      { label: "Alternatives Compared", anchor: 'vs-alternatives' },
      { label: "What to Use Instead", anchor: 'alternatives' },
      { label: "FAQ", anchor: 'faq' },
      { label: "Verdict", anchor: 'verdict' },
      { label: "Sources", anchor: 'sources' },
      { label: "Related Reading", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "TL;DR",
        isTldr: true,
        items: [
          "Backyard AI, formerly Faraday.dev, was a free, closed-source desktop app for Windows and Mac for AI character chat and roleplay. It has shut down.",
          "Local mode needed no account and ran offline once a model was downloaded, including roleplay fine-tunes such as Fimbulvetr 10.7B.",
          "Its Character Hub offered thousands of user-created characters.",
          "Paid Backyard Cloud tiers added hosted inference on larger models.",
          "For new setups, use SillyTavern or RisuAI instead.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "What Backyard AI Was",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AI was a closed-source desktop app for Windows and Mac that ran open-source LLMs locally for character chat and roleplay; it has been shut down." },
          { type: 'plain-terms', text: "It bundled a model runner and a chat interface with ready-made characters, so users did not have to connect a separate backend and frontend." },
        ],
        content: [
          "Backyard AI, formerly named Faraday.dev, aimed to make local AI character chat approachable for people who did not want to assemble a backend and a separate frontend themselves.",
          "The app was free and closed-source. In local mode it needed no account and no internet connection once a model was downloaded.",
          "Its Character Hub was a built-in library of thousands of user-created characters and personas.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "How Local Mode Worked",
        content: [
          "Local mode was the free, offline path: install the app, download a model and chat without sending anything to a server.",
        ],
        items: [
          "**Models.** A curated set of open-source models, including Llama, Mistral and Gemma variants and roleplay fine-tunes such as Fimbulvetr 10.7B.",
          "**Characters.** Users picked a card from the Character Hub or wrote their own.",
          "**Advanced controls.** Lorebooks, author's notes, context size, sampler settings and grammars were available locally.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "Former Backyard Cloud Pricing",
        content: [
          "Before the shutdown, optional paid tiers added hosted inference. The prices below were recorded from backyard.ai on 2 September 2026 and are no longer offered.",
        ],
        columns: ["Plan", "Former price", "What it included"],
        rows: [
          { "Plan": "Free", "Former price": "$0/month", "What it included": "Limited daily messages" },
          { "Plan": "Standard", "Former price": "$7/month", "What it included": "Unlimited messages on 8B–13B models" },
          { "Plan": "Advanced", "Former price": "$18/month", "What it included": "Added larger context and more models" },
          { "Plan": "Pro", "Former price": "$35/month", "What it included": "Added 70B-class models" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "Former Platforms",
        columns: ["Platform", "What was offered"],
        rows: [
          { "Platform": "Windows", "What was offered": "Desktop installer, local inference on GPU or CPU" },
          { "Platform": "Mac", "What was offered": "Native app for Apple Silicon" },
          { "Platform": "Mobile and web", "What was offered": "Cloud-only access with a Backyard Cloud plan" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "Alternatives Compared",
        columns: ["App", "Best for", "Setup level", "Source model"],
        rows: [
          { "App": "[backyard.ai](https://backyard.ai) (shut down)", "Best for": "Simple character chat, before shutdown", "Setup level": "Minimal", "Source model": "Closed source" },
          { "App": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "Best for": "Customization and group chats", "Setup level": "High", "Source model": "Open source" },
          { "App": "[RisuAI](https://risuai.net)", "Best for": "Lighter roleplay UI", "Setup level": "Medium", "Source model": "Open source" },
          { "App": "[Loci AI](https://lociai.app)", "Best for": "General on-device chat", "Setup level": "Minimal", "Source model": "Closed source" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "What to Use Instead",
        items: [
          "**[SillyTavern](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)** if you want group chats and deep prompt control; it needs a separate backend such as koboldcpp or Ollama.",
          "**RisuAI** if you want a lighter roleplay interface; it also needs a connected backend.",
          "**Loci AI** if you want a simple general-purpose on-device chat app rather than roleplay features.",
        ],
      },
      faq: {
        id: 'faq',
        title: "Frequently Asked Questions",
        faqs: [
          { q: "Is Backyard AI still available?", a: "⚠️ **Backyard AI has shut down. Do not choose it for a new setup.** The company [deprecated its desktop apps on 25 June 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog), and [its docs](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) told users to download their data before 6 November 2026; [backyard.ai](https://backyard.ai/) says that window has closed. The rest of this review describes the product as it was." },
          { q: "What was Backyard AI called before?", a: "Backyard AI was previously named Faraday.dev." },
          { q: "Was Backyard AI open source?", a: "No. The app was closed-source, unlike SillyTavern, RisuAI and Agnai, which publish their frontend code." },
          { q: "What was the Character Hub?", a: "A built-in library of thousands of user-created AI characters and personas that could be used with a locally downloaded model." },
          { q: "What can I use instead?", a: "For local roleplay, SillyTavern or RisuAI. See the [comparison of roleplay frontends](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "Verdict",
        content: "⚠️ **Backyard AI has shut down. Do not choose it for a new setup.** The company [deprecated its desktop apps on 25 June 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog), and [its docs](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) told users to download their data before 6 November 2026; [backyard.ai](https://backyard.ai/) says that window has closed. The rest of this review describes the product as it was.",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Backyard AI official site](https://backyard.ai) — shutdown notice on the official site.',
          '[Backyard AI documentation — Start Guide](https://backyard.ai/docs/start-guide/overview) — setup, model selection, and feature overview.',
          '[Backyard AI models on Hugging Face](https://huggingface.co/backyardai) — GGUF model files distributed for use with the app.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Rin Chat Review](/power-local-llm/rin-chat-review) — a free, closed-source Windows and Linux desktop app that opens SillyTavern character cards and adds game-master dice.',
          '[SillyTavern vs. Agnai vs. RisuAI: Best Roleplay Frontend](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — the open-source, more configurable alternative; full backend/frontend comparison.',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/power-local-llm/uncensored-local-llm-creative-writing-ethics) — model-level guidance that applies to any local roleplay frontend.',
          '[Local LLM Prompts for Fiction Writers](/power-local-llm/local-llm-prompts-for-fiction-writers) — prompt structures for character voice and narrative consistency.',
          '[Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing) — model-side comparison for picking what to run inside a roleplay frontend.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/power-local-llm/loci-ai-review-offline-local-ai) — a general-purpose (non-roleplay-focused) on-device chat app for comparison.',
          '[Local LLM Software Directory 2026](/directory) — comprehensive app and tool directory for all platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI eingestellt: Was geschah und Alternativen",
    seoTitle: "Backyard AI eingestellt: Was geschah und Alternativen",
    intro:
      "⚠️ **Backyard AI wurde eingestellt. Wählen Sie es nicht für ein neues Setup.** Der Anbieter hat [seine Desktop-Apps am 25. Juni 2025 abgekündigt](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); laut [Dokumentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) mussten Nutzer ihre Daten vor dem 6. November 2026 herunterladen, und [backyard.ai](https://backyard.ai/) meldet, dass diese Frist abgelaufen ist. Der Rest dieses Tests beschreibt das Produkt, wie es war.",
    metaDescription:
      "Backyard AI wurde eingestellt: Desktop-Apps seit Juni 2025 abgekündigt, Frist zum Datendownload im November 2026 abgelaufen. Alternativen für lokales Rollenspiel.",
    twitterDescription:
      "Backyard AI wurde eingestellt: Desktop-Apps seit Juni 2025 abgekündigt, Frist zum Datendownload im November 2026 abgelaufen. Alternativen für lokales Rollenspiel.",
    audience:
      "Frühere Backyard-AI-Nutzer und Leser, die lokale Rollenspiel- und Charakter-Chat-Tools suchen: was die App war, wann sie eingestellt wurde und was stattdessen passt.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['16 GB VRAM Gaming-GPU', 'RTX 4090 24 GB', 'Apple Silicon 36 GB+ Unified Memory'],
    leadAnswerBlock:
      "⚠️ **Backyard AI wurde eingestellt. Wählen Sie es nicht für ein neues Setup.** Der Anbieter hat [seine Desktop-Apps am 25. Juni 2025 abgekündigt](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); laut [Dokumentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) mussten Nutzer ihre Daten vor dem 6. November 2026 herunterladen, und [backyard.ai](https://backyard.ai/) meldet, dass diese Frist abgelaufen ist. Der Rest dieses Tests beschreibt das Produkt, wie es war.",
    quickAnswerTop: {
      en: {
        question: "Ist Backyard AI noch verfügbar?",
        answer: "⚠️ **Backyard AI wurde eingestellt. Wählen Sie es nicht für ein neues Setup.** Der Anbieter hat [seine Desktop-Apps am 25. Juni 2025 abgekündigt](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); laut [Dokumentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) mussten Nutzer ihre Daten vor dem 6. November 2026 herunterladen, und [backyard.ai](https://backyard.ai/) meldet, dass diese Frist abgelaufen ist. Der Rest dieses Tests beschreibt das Produkt, wie es war.",
        bullets: [
          "Backyard AI wurde eingestellt und kommt für ein neues Setup nicht infrage.",
          "Die Desktop-Apps wurden am 25. Juni 2025 abgekündigt.",
          "Für lokales Rollenspiel bieten sich SillyTavern oder RisuAI an.",
        ],
        updatedDate: '2026-12-26',
      },
      de: {
        question: "Ist Backyard AI noch verfügbar?",
        answer: "⚠️ **Backyard AI wurde eingestellt. Wählen Sie es nicht für ein neues Setup.** Der Anbieter hat [seine Desktop-Apps am 25. Juni 2025 abgekündigt](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); laut [Dokumentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) mussten Nutzer ihre Daten vor dem 6. November 2026 herunterladen, und [backyard.ai](https://backyard.ai/) meldet, dass diese Frist abgelaufen ist. Der Rest dieses Tests beschreibt das Produkt, wie es war.",
        bullets: [
          "Backyard AI wurde eingestellt und kommt für ein neues Setup nicht infrage.",
          "Die Desktop-Apps wurden am 25. Juni 2025 abgekündigt.",
          "Für lokales Rollenspiel bieten sich SillyTavern oder RisuAI an.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "Kurzantwort", anchor: 'quick-answer' },
      { label: "Was Backyard AI war", anchor: 'what-is-backyard-ai' },
      { label: "So funktionierte der lokale Modus", anchor: 'how-local-mode-works' },
      { label: "Frühere Cloud-Preise", anchor: 'backyard-cloud-pricing' },
      { label: "Frühere Plattformen", anchor: 'platforms' },
      { label: "Alternativen im Vergleich", anchor: 'vs-alternatives' },
      { label: "Was stattdessen nutzen", anchor: 'alternatives' },
      { label: "FAQ", anchor: 'faq' },
      { label: "Fazit", anchor: 'verdict' },
      { label: "Quellen", anchor: 'sources' },
      { label: "Weiterführende Lektüre", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "Zusammenfassung",
        isTldr: true,
        items: [
          "Backyard AI, früher Faraday.dev, war eine kostenlose Closed-Source-Desktop-App für Windows und Mac für KI-Charakter-Chat und Rollenspiel. Sie wurde eingestellt.",
          "Der lokale Modus brauchte kein Konto und lief nach dem Modell-Download offline, auch mit Rollenspiel-Fine-Tunes wie Fimbulvetr 10.7B.",
          "Der Character Hub bot Tausende von Nutzern erstellte Charaktere.",
          "Kostenpflichtige Backyard-Cloud-Stufen boten gehostete Inferenz für größere Modelle.",
          "Für neue Setups eignen sich SillyTavern oder RisuAI.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "Was Backyard AI war",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AI war eine Closed-Source-Desktop-App für Windows und Mac, die offene LLMs lokal für Charakter-Chat und Rollenspiel ausführte; sie wurde eingestellt." },
          { type: 'plain-terms', text: "Sie bündelte Modellausführung und Chat-Oberfläche mit fertigen Charakteren, sodass kein separates Backend und Frontend verbunden werden musste." },
        ],
        content: [
          "Backyard AI, früher Faraday.dev, sollte lokalen KI-Charakter-Chat auch für Menschen zugänglich machen, die Backend und Frontend nicht selbst zusammenbauen wollten.",
          "Die App war kostenlos und Closed Source. Im lokalen Modus brauchte sie nach dem Modell-Download weder Konto noch Internetverbindung.",
          "Der Character Hub war eine eingebaute Bibliothek mit Tausenden von Nutzern erstellten Charakteren und Personas.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "So funktionierte der lokale Modus",
        content: [
          "Der lokale Modus war der kostenlose Offline-Weg: App installieren, Modell laden und chatten, ohne etwas an einen Server zu senden.",
        ],
        items: [
          "**Modelle.** Eine kuratierte Auswahl offener Modelle, darunter Llama-, Mistral- und Gemma-Varianten sowie Rollenspiel-Fine-Tunes wie Fimbulvetr 10.7B.",
          "**Charaktere.** Nutzer wählten eine Karte aus dem Character Hub oder schrieben eigene.",
          "**Erweiterte Einstellungen.** Lorebooks, Autorennotizen, Kontextgröße, Sampler-Einstellungen und Grammatiken standen lokal zur Verfügung.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "Frühere Preise von Backyard Cloud",
        content: [
          "Vor der Einstellung boten optionale Bezahlstufen gehostete Inferenz. Die Preise unten wurden am 2. September 2026 von backyard.ai erfasst und gelten nicht mehr.",
        ],
        columns: ["Tarif", "Früherer Preis", "Enthalten war"],
        rows: [
          { "Tarif": "Free", "Früherer Preis": "0 $/Monat", "Enthalten war": "Begrenzte tägliche Nachrichten" },
          { "Tarif": "Standard", "Früherer Preis": "7 $/Monat", "Enthalten war": "Unbegrenzte Nachrichten mit 8B–13B-Modellen" },
          { "Tarif": "Advanced", "Früherer Preis": "18 $/Monat", "Enthalten war": "Größerer Kontext und weitere Modelle" },
          { "Tarif": "Pro", "Früherer Preis": "35 $/Monat", "Enthalten war": "Zusätzlich Modelle der 70B-Klasse" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "Frühere Plattformen",
        columns: ["Plattform", "Angebot"],
        rows: [
          { "Plattform": "Windows", "Angebot": "Desktop-Installer, Inferenz auf GPU oder CPU" },
          { "Plattform": "Mac", "Angebot": "Native App für Apple Silicon" },
          { "Plattform": "Mobil und Web", "Angebot": "Nur über die Cloud mit Backyard-Cloud-Tarif" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "Alternativen im Vergleich",
        columns: ["App", "Geeignet für", "Einrichtung", "Quellmodell"],
        rows: [
          { "App": "[backyard.ai](https://backyard.ai) (eingestellt)", "Geeignet für": "Einfacher Charakter-Chat, vor dem Ende", "Einrichtung": "Minimal", "Quellmodell": "Closed Source" },
          { "App": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "Geeignet für": "Anpassung und Gruppenchats", "Einrichtung": "Hoch", "Quellmodell": "Open Source" },
          { "App": "[RisuAI](https://risuai.net)", "Geeignet für": "Schlankere Rollenspiel-Oberfläche", "Einrichtung": "Mittel", "Quellmodell": "Open Source" },
          { "App": "[Loci AI](https://lociai.app)", "Geeignet für": "Allgemeiner Chat auf dem Gerät", "Einrichtung": "Minimal", "Quellmodell": "Closed Source" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "Was stattdessen nutzen",
        items: [
          "**[SillyTavern](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)**, wenn Sie Gruppenchats und viel Prompt-Kontrolle wollen; nötig ist ein separates Backend wie koboldcpp oder Ollama.",
          "**RisuAI**, wenn Sie eine schlankere Rollenspiel-Oberfläche wollen; auch hier ist ein verbundenes Backend nötig.",
          "**Loci AI**, wenn Sie statt Rollenspiel-Funktionen eine einfache allgemeine Chat-App auf dem Gerät suchen.",
        ],
      },
      faq: {
        id: 'faq',
        title: "Häufig gestellte Fragen",
        faqs: [
          { q: "Ist Backyard AI noch verfügbar?", a: "⚠️ **Backyard AI wurde eingestellt. Wählen Sie es nicht für ein neues Setup.** Der Anbieter hat [seine Desktop-Apps am 25. Juni 2025 abgekündigt](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); laut [Dokumentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) mussten Nutzer ihre Daten vor dem 6. November 2026 herunterladen, und [backyard.ai](https://backyard.ai/) meldet, dass diese Frist abgelaufen ist. Der Rest dieses Tests beschreibt das Produkt, wie es war." },
          { q: "Wie hieß Backyard AI früher?", a: "Backyard AI hieß früher Faraday.dev." },
          { q: "War Backyard AI Open Source?", a: "Nein. Die App war Closed Source, anders als SillyTavern, RisuAI und Agnai, die ihren Frontend-Code veröffentlichen." },
          { q: "Was war der Character Hub?", a: "Eine eingebaute Bibliothek mit Tausenden von Nutzern erstellten KI-Charakteren, nutzbar mit einem lokal geladenen Modell." },
          { q: "Was kann ich stattdessen nutzen?", a: "Für lokales Rollenspiel SillyTavern oder RisuAI. Siehe den [Vergleich der Rollenspiel-Frontends](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "Fazit",
        content: "⚠️ **Backyard AI wurde eingestellt. Wählen Sie es nicht für ein neues Setup.** Der Anbieter hat [seine Desktop-Apps am 25. Juni 2025 abgekündigt](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); laut [Dokumentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) mussten Nutzer ihre Daten vor dem 6. November 2026 herunterladen, und [backyard.ai](https://backyard.ai/) meldet, dass diese Frist abgelaufen ist. Der Rest dieses Tests beschreibt das Produkt, wie es war.",
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Backyard-AI-Website](https://backyard.ai) — Einstellungshinweis auf der offiziellen Website.',
          '[Backyard-AI-Dokumentation — Start Guide](https://backyard.ai/docs/start-guide/overview) — Einrichtung, Modellauswahl und Funktionsübersicht.',
          '[Backyard-AI-Modelle auf Hugging Face](https://huggingface.co/backyardai) — GGUF-Modelldateien zur Verwendung mit der App.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Rin Chat Rezension](/de/power-local-llm/rin-chat-review) — kostenlose Desktop-App (Closed Source) für Windows und Linux, die SillyTavern-Charakterkarten öffnet und Würfel für Spielleiter ergänzt.',
          '[SillyTavern vs. Agnai vs. RisuAI: Bestes Rollenspiel-Frontend](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — die quelloffene, konfigurierbarere Alternative; vollständiger Backend/Frontend-Vergleich.',
          '[Unzensierte lokale LLMs für kreatives Schreiben: Ethik, Legalität & Best Practices](/de/power-local-llm/uncensored-local-llm-creative-writing-ethics) — modellseitige Hinweise, die für jedes lokale Rollenspiel-Frontend gelten.',
          '[Lokale-LLM-Prompts für Belletristik-Autoren](/de/power-local-llm/local-llm-prompts-for-fiction-writers) — Prompt-Strukturen für Charakterstimme und narrative Konsistenz.',
          '[Beste lokale LLMs für kreatives Schreiben 2026](/de/power-local-llm/best-local-llm-creative-writing) — modellseitiger Vergleich zur Auswahl, was in einem Rollenspiel-Frontend laufen soll.',
          '[Loci-AI-Rezension: Offline-KI für iPhone, Android, iPad, Mac und Windows](/de/power-local-llm/loci-ai-review-offline-local-ai) — eine allgemeine (nicht rollenspielfokussierte) On-Device-Chat-App zum Vergleich.',
          '[Lokale-LLM-Software-Verzeichnis 2026](/de/directory) — umfassendes App- und Tool-Verzeichnis für alle Plattformen.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI cerrado: qué pasó y alternativas",
    seoTitle: "Backyard AI cerrado: qué pasó y alternativas",
    intro:
      "⚠️ **Backyard AI ha cerrado. No lo elijas para una instalación nueva.** La empresa [dejó de dar soporte a sus apps de escritorio el 25 de junio de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [su documentación](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedía descargar los datos antes del 6 de noviembre de 2026, y [backyard.ai](https://backyard.ai/) indica que ese plazo ya terminó. El resto de este análisis describe el producto tal como era.",
    metaDescription:
      "Backyard AI ha cerrado: apps de escritorio sin soporte desde junio de 2025 y plazo de descarga de datos terminado en noviembre de 2026. Alternativas para roleplay local.",
    twitterDescription:
      "Backyard AI ha cerrado: apps de escritorio sin soporte desde junio de 2025 y plazo de descarga de datos terminado en noviembre de 2026. Alternativas para roleplay local.",
    audience:
      "Antiguos usuarios de Backyard AI y lectores que buscan herramientas locales de rol y chat con personajes: qué era la app, cuándo dejó de ofrecerse y qué usar en su lugar.",
    readTime: "4 min de lectura",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['GPU gaming 16 GB VRAM', 'RTX 4090 24 GB', 'Apple Silicon 36 GB+ memoria unificada'],
    leadAnswerBlock:
      "⚠️ **Backyard AI ha cerrado. No lo elijas para una instalación nueva.** La empresa [dejó de dar soporte a sus apps de escritorio el 25 de junio de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [su documentación](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedía descargar los datos antes del 6 de noviembre de 2026, y [backyard.ai](https://backyard.ai/) indica que ese plazo ya terminó. El resto de este análisis describe el producto tal como era.",
    quickAnswerTop: {
      en: {
        question: "¿Backyard AI sigue disponible?",
        answer: "⚠️ **Backyard AI ha cerrado. No lo elijas para una instalación nueva.** La empresa [dejó de dar soporte a sus apps de escritorio el 25 de junio de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [su documentación](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedía descargar los datos antes del 6 de noviembre de 2026, y [backyard.ai](https://backyard.ai/) indica que ese plazo ya terminó. El resto de este análisis describe el producto tal como era.",
        bullets: [
          "Backyard AI ha cerrado y no es una opción para una instalación nueva.",
          "Las aplicaciones de escritorio se descontinuaron el 25 de junio de 2025.",
          "Para rol local, mira SillyTavern o RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
      es: {
        question: "¿Backyard AI sigue disponible?",
        answer: "⚠️ **Backyard AI ha cerrado. No lo elijas para una instalación nueva.** La empresa [dejó de dar soporte a sus apps de escritorio el 25 de junio de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [su documentación](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedía descargar los datos antes del 6 de noviembre de 2026, y [backyard.ai](https://backyard.ai/) indica que ese plazo ya terminó. El resto de este análisis describe el producto tal como era.",
        bullets: [
          "Backyard AI ha cerrado y no es una opción para una instalación nueva.",
          "Las aplicaciones de escritorio se descontinuaron el 25 de junio de 2025.",
          "Para rol local, mira SillyTavern o RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "Respuesta rápida", anchor: 'quick-answer' },
      { label: "Qué era Backyard AI", anchor: 'what-is-backyard-ai' },
      { label: "Cómo funcionaba el modo local", anchor: 'how-local-mode-works' },
      { label: "Antiguos precios de la nube", anchor: 'backyard-cloud-pricing' },
      { label: "Antiguas plataformas", anchor: 'platforms' },
      { label: "Alternativas comparadas", anchor: 'vs-alternatives' },
      { label: "Qué usar en su lugar", anchor: 'alternatives' },
      { label: "Preguntas frecuentes", anchor: 'faq' },
      { label: "Veredicto", anchor: 'verdict' },
      { label: "Fuentes", anchor: 'sources' },
      { label: "Lecturas relacionadas", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "Puntos clave",
        isTldr: true,
        items: [
          "Backyard AI, antes Faraday.dev, era una app de escritorio gratuita y de código cerrado para Windows y Mac de chat con personajes y rol. Ha cerrado.",
          "El modo local no pedía cuenta y funcionaba sin conexión tras descargar un modelo, incluidos ajustes finos de rol como Fimbulvetr 10.7B.",
          "Su Character Hub ofrecía miles de personajes creados por usuarios.",
          "Los planes de pago de Backyard Cloud añadían inferencia alojada con modelos más grandes.",
          "Para instalaciones nuevas, usa SillyTavern o RisuAI.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "Qué era Backyard AI",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AI era una app de escritorio de código cerrado para Windows y Mac que ejecutaba LLM abiertos en local para chat con personajes y rol; ha cerrado." },
          { type: 'plain-terms', text: "Unía el motor de modelos y la interfaz de chat con personajes ya hechos, sin tener que conectar un backend y un frontend por separado." },
        ],
        content: [
          "Backyard AI, antes llamada Faraday.dev, buscaba acercar el chat local con personajes a quienes no querían montar por su cuenta un backend y un frontend.",
          "La app era gratuita y de código cerrado. En modo local no necesitaba cuenta ni internet una vez descargado el modelo.",
          "El Character Hub era una biblioteca integrada con miles de personajes y personalidades creados por usuarios.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "Cómo funcionaba el modo local",
        content: [
          "El modo local era la vía gratuita y sin conexión: instalar la app, descargar un modelo y chatear sin enviar nada a un servidor.",
        ],
        items: [
          "**Modelos.** Un conjunto seleccionado de modelos abiertos, con variantes de Llama, Mistral y Gemma y ajustes de rol como Fimbulvetr 10.7B.",
          "**Personajes.** Se elegía una ficha del Character Hub o se escribía una propia.",
          "**Controles avanzados.** Lorebooks, notas de autor, tamaño de contexto, muestreo y gramáticas estaban disponibles en local.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "Antiguos precios de Backyard Cloud",
        content: [
          "Antes del cierre, unos planes de pago opcionales añadían inferencia alojada. Los precios siguientes se recogieron de backyard.ai el 2 de septiembre de 2026 y ya no se ofrecen.",
        ],
        columns: ["Plan", "Precio anterior", "Incluía"],
        rows: [
          { "Plan": "Free", "Precio anterior": "0 $/mes", "Incluía": "Mensajes diarios limitados" },
          { "Plan": "Standard", "Precio anterior": "7 $/mes", "Incluía": "Mensajes ilimitados con modelos 8B–13B" },
          { "Plan": "Advanced", "Precio anterior": "18 $/mes", "Incluía": "Más contexto y más modelos" },
          { "Plan": "Pro", "Precio anterior": "35 $/mes", "Incluía": "Además, modelos de clase 70B" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "Antiguas plataformas",
        columns: ["Plataforma", "Qué ofrecía"],
        rows: [
          { "Plataforma": "Windows", "Qué ofrecía": "Instalador de escritorio, inferencia en GPU o CPU" },
          { "Plataforma": "Mac", "Qué ofrecía": "App nativa para Apple Silicon" },
          { "Plataforma": "Móvil y web", "Qué ofrecía": "Solo en la nube con un plan de Backyard Cloud" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "Alternativas comparadas",
        columns: ["App", "Ideal para", "Instalación", "Código"],
        rows: [
          { "App": "[backyard.ai](https://backyard.ai) (cerrado)", "Ideal para": "Chat sencillo con personajes, antes del cierre", "Instalación": "Mínima", "Código": "Cerrado" },
          { "App": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "Ideal para": "Personalización y chats de grupo", "Instalación": "Alta", "Código": "Abierto" },
          { "App": "[RisuAI](https://risuai.net)", "Ideal para": "Interfaz de rol más ligera", "Instalación": "Media", "Código": "Abierto" },
          { "App": "[Loci AI](https://lociai.app)", "Ideal para": "Chat general en el dispositivo", "Instalación": "Mínima", "Código": "Cerrado" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "Qué usar en su lugar",
        items: [
          "**[SillyTavern](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)** si quieres chats de grupo y control de prompts; necesita un backend aparte como koboldcpp u Ollama.",
          "**RisuAI** si prefieres una interfaz de rol más ligera; también necesita un backend conectado.",
          "**Loci AI** si buscas una app de chat general en el dispositivo y no funciones de rol.",
        ],
      },
      faq: {
        id: 'faq',
        title: "Preguntas frecuentes",
        faqs: [
          { q: "¿Backyard AI sigue disponible?", a: "⚠️ **Backyard AI ha cerrado. No lo elijas para una instalación nueva.** La empresa [dejó de dar soporte a sus apps de escritorio el 25 de junio de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [su documentación](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedía descargar los datos antes del 6 de noviembre de 2026, y [backyard.ai](https://backyard.ai/) indica que ese plazo ya terminó. El resto de este análisis describe el producto tal como era." },
          { q: "¿Cómo se llamaba antes Backyard AI?", a: "Antes se llamaba Faraday.dev." },
          { q: "¿Backyard AI era de código abierto?", a: "No. La app era de código cerrado, a diferencia de SillyTavern, RisuAI y Agnai, que publican su frontend." },
          { q: "¿Qué era el Character Hub?", a: "Una biblioteca integrada con miles de personajes creados por usuarios, usables con un modelo descargado en local." },
          { q: "¿Qué puedo usar en su lugar?", a: "Para rol local, SillyTavern o RisuAI. Consulta la [comparativa de frontends de rol](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "Veredicto",
        content: "⚠️ **Backyard AI ha cerrado. No lo elijas para una instalación nueva.** La empresa [dejó de dar soporte a sus apps de escritorio el 25 de junio de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [su documentación](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedía descargar los datos antes del 6 de noviembre de 2026, y [backyard.ai](https://backyard.ai/) indica que ese plazo ya terminó. El resto de este análisis describe el producto tal como era.",
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio oficial de Backyard AI](https://backyard.ai) — aviso de cierre en el sitio oficial.',
          '[Documentación de Backyard AI — Guía de inicio](https://backyard.ai/docs/start-guide/overview) — configuración, selección de modelos y resumen de funciones.',
          '[Modelos de Backyard AI en Hugging Face](https://huggingface.co/backyardai) — archivos de modelo GGUF distribuidos para usar con la app.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Rin Chat](/es/power-local-llm/rin-chat-review) — app de escritorio gratuita y de código cerrado para Windows y Linux que abre las tarjetas de personaje de SillyTavern y añade dados de director de juego.',
          '[SillyTavern vs. Agnai vs. RisuAI: el mejor frontend de roleplay](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — la alternativa de código abierto y más configurable; comparación completa de backend/frontend.',
          '[LLMs locales sin censura para escritura creativa: ética, legalidad y buenas prácticas](/es/power-local-llm/uncensored-local-llm-creative-writing-ethics) — orientación a nivel de modelo aplicable a cualquier frontend de roleplay local.',
          '[Prompts de LLM local para escritores de ficción](/es/power-local-llm/local-llm-prompts-for-fiction-writers) — estructuras de prompt para la voz del personaje y la consistencia narrativa.',
          '[Mejores LLMs locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing) — comparación a nivel de modelo para elegir qué ejecutar dentro de un frontend de rol.',
          '[Análisis de Loci AI: IA offline para iPhone, Android, iPad, Mac y Windows](/es/power-local-llm/loci-ai-review-offline-local-ai) — una app de chat en el dispositivo de propósito general (no enfocada en roleplay) para comparar.',
          '[Directorio de software de LLM local 2026](/es/directory) — directorio completo de apps y herramientas para todas las plataformas.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI arrêté : ce qui s’est passé et alternatives",
    seoTitle: "Backyard AI arrêté : ce qui s’est passé et alternatives",
    intro:
      "⚠️ **Backyard AI a fermé. Ne le choisissez pas pour une nouvelle installation.** L'éditeur a [abandonné ses applications de bureau le 25 juin 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog) ; [sa documentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) demandait de télécharger ses données avant le 6 novembre 2026, et [backyard.ai](https://backyard.ai/) indique que ce délai est passé. La suite de ce test décrit le produit tel qu'il était.",
    metaDescription:
      "Backyard AI a fermé : applications de bureau abandonnées en juin 2025, délai de téléchargement des données clos en novembre 2026. Les alternatives pour le roleplay local.",
    twitterDescription:
      "Backyard AI a fermé : applications de bureau abandonnées en juin 2025, délai de téléchargement des données clos en novembre 2026. Les alternatives pour le roleplay local.",
    audience:
      "Anciens utilisateurs de Backyard AI et lecteurs cherchant des outils locaux de jeu de rôle et de chat avec personnages : ce qu’était l’application, quand elle a été abandonnée et quoi utiliser.",
    readTime: "4 min de lecture",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['GPU gaming 16 Go VRAM', 'RTX 4090 24 Go', 'Apple Silicon 36 Go+ mémoire unifiée'],
    leadAnswerBlock:
      "⚠️ **Backyard AI a fermé. Ne le choisissez pas pour une nouvelle installation.** L'éditeur a [abandonné ses applications de bureau le 25 juin 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog) ; [sa documentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) demandait de télécharger ses données avant le 6 novembre 2026, et [backyard.ai](https://backyard.ai/) indique que ce délai est passé. La suite de ce test décrit le produit tel qu'il était.",
    quickAnswerTop: {
      en: {
        question: "Backyard AI est-il encore disponible ?",
        answer: "⚠️ **Backyard AI a fermé. Ne le choisissez pas pour une nouvelle installation.** L'éditeur a [abandonné ses applications de bureau le 25 juin 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog) ; [sa documentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) demandait de télécharger ses données avant le 6 novembre 2026, et [backyard.ai](https://backyard.ai/) indique que ce délai est passé. La suite de ce test décrit le produit tel qu'il était.",
        bullets: [
          "Backyard AI a fermé et n’est pas une option pour une nouvelle installation.",
          "Les applications de bureau ont été abandonnées le 25 juin 2025.",
          "Pour le jeu de rôle local, voyez SillyTavern ou RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
      fr: {
        question: "Backyard AI est-il encore disponible ?",
        answer: "⚠️ **Backyard AI a fermé. Ne le choisissez pas pour une nouvelle installation.** L'éditeur a [abandonné ses applications de bureau le 25 juin 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog) ; [sa documentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) demandait de télécharger ses données avant le 6 novembre 2026, et [backyard.ai](https://backyard.ai/) indique que ce délai est passé. La suite de ce test décrit le produit tel qu'il était.",
        bullets: [
          "Backyard AI a fermé et n’est pas une option pour une nouvelle installation.",
          "Les applications de bureau ont été abandonnées le 25 juin 2025.",
          "Pour le jeu de rôle local, voyez SillyTavern ou RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "Réponse rapide", anchor: 'quick-answer' },
      { label: "Ce qu’était Backyard AI", anchor: 'what-is-backyard-ai' },
      { label: "Fonctionnement du mode local", anchor: 'how-local-mode-works' },
      { label: "Anciens tarifs cloud", anchor: 'backyard-cloud-pricing' },
      { label: "Anciennes plateformes", anchor: 'platforms' },
      { label: "Alternatives comparées", anchor: 'vs-alternatives' },
      { label: "Quoi utiliser à la place", anchor: 'alternatives' },
      { label: "FAQ", anchor: 'faq' },
      { label: "Verdict", anchor: 'verdict' },
      { label: "Sources", anchor: 'sources' },
      { label: "À lire aussi", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "Points clés",
        isTldr: true,
        items: [
          "Backyard AI, ex-Faraday.dev, était une application de bureau gratuite et propriétaire pour Windows et Mac, dédiée au chat avec personnages et au jeu de rôle. Elle a fermé.",
          "Le mode local ne demandait aucun compte et fonctionnait hors ligne après téléchargement d’un modèle, y compris des modèles affinés comme Fimbulvetr 10.7B.",
          "Son Character Hub proposait des milliers de personnages créés par les utilisateurs.",
          "Les offres payantes Backyard Cloud ajoutaient de l’inférence hébergée avec de plus grands modèles.",
          "Pour une nouvelle installation, utilisez SillyTavern ou RisuAI.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "Ce qu’était Backyard AI",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AI était une application de bureau propriétaire pour Windows et Mac exécutant localement des LLM ouverts pour le jeu de rôle ; elle a été arrêtée." },
          { type: 'plain-terms', text: "Elle réunissait moteur de modèles, interface de chat et personnages prêts à l’emploi, sans avoir à relier un backend et un frontend." },
        ],
        content: [
          "Backyard AI, auparavant Faraday.dev, voulait rendre le chat local avec personnages accessible à ceux qui ne souhaitaient pas assembler eux-mêmes un backend et un frontend.",
          "L’application était gratuite et propriétaire. En mode local, aucun compte ni connexion internet n’étaient nécessaires une fois le modèle téléchargé.",
          "Le Character Hub était une bibliothèque intégrée de milliers de personnages créés par les utilisateurs.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "Fonctionnement du mode local",
        content: [
          "Le mode local était la voie gratuite et hors ligne : installer l’application, télécharger un modèle et discuter sans rien envoyer à un serveur.",
        ],
        items: [
          "**Modèles.** Une sélection de modèles ouverts, dont des variantes de Llama, Mistral et Gemma et des modèles de jeu de rôle comme Fimbulvetr 10.7B.",
          "**Personnages.** L’utilisateur choisissait une fiche dans le Character Hub ou écrivait la sienne.",
          "**Réglages avancés.** Lorebooks, notes d’auteur, taille de contexte, échantillonnage et grammaires étaient disponibles en local.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "Anciens tarifs Backyard Cloud",
        content: [
          "Avant la fermeture, des offres payantes facultatives ajoutaient de l’inférence hébergée. Les prix ci-dessous ont été relevés sur backyard.ai le 2 septembre 2026 et ne sont plus proposés.",
        ],
        columns: ["Offre", "Ancien prix", "Contenu"],
        rows: [
          { "Offre": "Free", "Ancien prix": "0 $/mois", "Contenu": "Messages quotidiens limités" },
          { "Offre": "Standard", "Ancien prix": "7 $/mois", "Contenu": "Messages illimités sur modèles 8B–13B" },
          { "Offre": "Advanced", "Ancien prix": "18 $/mois", "Contenu": "Contexte plus large et plus de modèles" },
          { "Offre": "Pro", "Ancien prix": "35 $/mois", "Contenu": "En plus, des modèles de classe 70B" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "Anciennes plateformes",
        columns: ["Plateforme", "Ce qui était proposé"],
        rows: [
          { "Plateforme": "Windows", "Ce qui était proposé": "Installateur, inférence sur GPU ou CPU" },
          { "Plateforme": "Mac", "Ce qui était proposé": "Application native pour Apple Silicon" },
          { "Plateforme": "Mobile et web", "Ce qui était proposé": "Cloud uniquement avec une offre Backyard Cloud" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "Alternatives comparées",
        columns: ["Application", "Idéal pour", "Installation", "Code"],
        rows: [
          { "Application": "[backyard.ai](https://backyard.ai) (arrêté)", "Idéal pour": "Chat simple avec personnages, avant l’arrêt", "Installation": "Minimale", "Code": "Propriétaire" },
          { "Application": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "Idéal pour": "Personnalisation et discussions de groupe", "Installation": "Élevée", "Code": "Open source" },
          { "Application": "[RisuAI](https://risuai.net)", "Idéal pour": "Interface de jeu de rôle plus légère", "Installation": "Moyenne", "Code": "Open source" },
          { "Application": "[Loci AI](https://lociai.app)", "Idéal pour": "Chat généraliste sur l’appareil", "Installation": "Minimale", "Code": "Propriétaire" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "Quoi utiliser à la place",
        items: [
          "**[SillyTavern](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)** pour les discussions de groupe et le contrôle des prompts ; il faut un backend séparé comme koboldcpp ou Ollama.",
          "**RisuAI** pour une interface de jeu de rôle plus légère ; un backend connecté reste nécessaire.",
          "**Loci AI** pour une application de chat généraliste sur l’appareil plutôt que des fonctions de jeu de rôle.",
        ],
      },
      faq: {
        id: 'faq',
        title: "Questions fréquentes",
        faqs: [
          { q: "Backyard AI est-il encore disponible ?", a: "⚠️ **Backyard AI a fermé. Ne le choisissez pas pour une nouvelle installation.** L'éditeur a [abandonné ses applications de bureau le 25 juin 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog) ; [sa documentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) demandait de télécharger ses données avant le 6 novembre 2026, et [backyard.ai](https://backyard.ai/) indique que ce délai est passé. La suite de ce test décrit le produit tel qu'il était." },
          { q: "Comment s’appelait Backyard AI auparavant ?", a: "Backyard AI s’appelait auparavant Faraday.dev." },
          { q: "Backyard AI était-il open source ?", a: "Non. L’application était propriétaire, contrairement à SillyTavern, RisuAI et Agnai, qui publient leur frontend." },
          { q: "Qu’était le Character Hub ?", a: "Une bibliothèque intégrée de milliers de personnages créés par les utilisateurs, utilisables avec un modèle téléchargé localement." },
          { q: "Que puis-je utiliser à la place ?", a: "Pour le jeu de rôle local, SillyTavern ou RisuAI. Voir la [comparaison des frontends de jeu de rôle](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "Verdict",
        content: "⚠️ **Backyard AI a fermé. Ne le choisissez pas pour une nouvelle installation.** L'éditeur a [abandonné ses applications de bureau le 25 juin 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog) ; [sa documentation](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) demandait de télécharger ses données avant le 6 novembre 2026, et [backyard.ai](https://backyard.ai/) indique que ce délai est passé. La suite de ce test décrit le produit tel qu'il était.",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel de Backyard AI](https://backyard.ai) — annonce d’arrêt sur le site officiel.',
          '[Documentation Backyard AI — Guide de démarrage](https://backyard.ai/docs/start-guide/overview) — configuration, sélection de modèles et présentation des fonctionnalités.',
          '[Modèles Backyard AI sur Hugging Face](https://huggingface.co/backyardai) — fichiers de modèles GGUF distribués pour usage avec l\'application.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test de Rin Chat](/fr/power-local-llm/rin-chat-review) — application de bureau gratuite et propriétaire pour Windows et Linux, qui ouvre les cartes de personnage SillyTavern et ajoute des dés de maître du jeu.',
          '[SillyTavern vs. Agnai vs. RisuAI : le meilleur frontend de roleplay](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — l\'alternative open source, plus configurable ; comparaison complète backend/frontend.',
          '[LLM locaux non censurés pour l\'écriture créative : éthique, légalité et bonnes pratiques](/fr/power-local-llm/uncensored-local-llm-creative-writing-ethics) — recommandations au niveau du modèle, applicables à tout frontend de roleplay local.',
          '[Prompts LLM local pour auteurs de fiction](/fr/power-local-llm/local-llm-prompts-for-fiction-writers) — structures de prompt pour la voix des personnages et la cohérence narrative.',
          '[Meilleurs LLM locaux pour l\'écriture créative 2026](/fr/power-local-llm/best-local-llm-creative-writing) — comparaison au niveau du modèle pour choisir quoi exécuter dans un frontend de jeu de rôle.',
          '[Avis Loci AI : IA hors ligne pour iPhone, Android, iPad, Mac et Windows](/fr/power-local-llm/loci-ai-review-offline-local-ai) — une application de chat sur l\'appareil généraliste (non orientée roleplay) à comparer.',
          '[Répertoire de logiciels LLM local 2026](/fr/directory) — répertoire complet d\'applications et d\'outils pour toutes les plateformes.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AIはサービス終了：経緯と代替ツール",
    seoTitle: "Backyard AIはサービス終了：経緯と代替ツール",
    intro:
      "⚠️ **Backyard AIはサービスを終了しました。新しく使い始める対象にはできません。** 運営会社は[2025年6月25日にデスクトップアプリを非推奨化](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)しました。[公式ドキュメント](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)は2026年11月6日より前のデータダウンロードを求めており、[backyard.ai](https://backyard.ai/)はその受付が終了したと案内しています。以下のレビューは当時の製品を説明したものです。",
    metaDescription:
      "Backyard AIはサービス終了。デスクトップアプリは2025年6月に非推奨化され、データのダウンロード受付も2026年11月に終了しました。ローカルロールプレイの代替を紹介します。",
    twitterDescription:
      "Backyard AIはサービス終了。デスクトップアプリは2025年6月に非推奨化され、データのダウンロード受付も2026年11月に終了しました。ローカルロールプレイの代替を紹介します。",
    audience:
      "Backyard AIの元ユーザーと、ローカルのロールプレイ・キャラクターチャットツールを探す読者向けに、どんなアプリで、いつ終了し、代わりに何を使うかをまとめます。",
    readTime: "4分で読める",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['16GB VRAMのゲーミングGPU', 'RTX 4090 24GB', 'Apple Silicon 36GB以上のユニファイドメモリ'],
    leadAnswerBlock:
      "⚠️ **Backyard AIはサービスを終了しました。新しく使い始める対象にはできません。** 運営会社は[2025年6月25日にデスクトップアプリを非推奨化](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)しました。[公式ドキュメント](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)は2026年11月6日より前のデータダウンロードを求めており、[backyard.ai](https://backyard.ai/)はその受付が終了したと案内しています。以下のレビューは当時の製品を説明したものです。",
    quickAnswerTop: {
      en: {
        question: "Backyard AIはまだ利用できますか？",
        answer: "⚠️ **Backyard AIはサービスを終了しました。新しく使い始める対象にはできません。** 運営会社は[2025年6月25日にデスクトップアプリを非推奨化](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)しました。[公式ドキュメント](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)は2026年11月6日より前のデータダウンロードを求めており、[backyard.ai](https://backyard.ai/)はその受付が終了したと案内しています。以下のレビューは当時の製品を説明したものです。",
        bullets: [
          "Backyard AIはサービスを終了しており、新規導入の選択肢ではありません。",
          "デスクトップアプリは2025年6月25日に廃止されました。",
          "ローカルのロールプレイにはSillyTavernかRisuAIを検討してください。",
        ],
        updatedDate: '2026-12-26',
      },
      ja: {
        question: "Backyard AIはまだ利用できますか？",
        answer: "⚠️ **Backyard AIはサービスを終了しました。新しく使い始める対象にはできません。** 運営会社は[2025年6月25日にデスクトップアプリを非推奨化](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)しました。[公式ドキュメント](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)は2026年11月6日より前のデータダウンロードを求めており、[backyard.ai](https://backyard.ai/)はその受付が終了したと案内しています。以下のレビューは当時の製品を説明したものです。",
        bullets: [
          "Backyard AIはサービスを終了しており、新規導入の選択肢ではありません。",
          "デスクトップアプリは2025年6月25日に廃止されました。",
          "ローカルのロールプレイにはSillyTavernかRisuAIを検討してください。",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "クイックアンサー", anchor: 'quick-answer' },
      { label: "Backyard AIとは何だったか", anchor: 'what-is-backyard-ai' },
      { label: "ローカルモードの仕組み", anchor: 'how-local-mode-works' },
      { label: "かつてのクラウド料金", anchor: 'backyard-cloud-pricing' },
      { label: "かつての対応プラットフォーム", anchor: 'platforms' },
      { label: "代替ツールの比較", anchor: 'vs-alternatives' },
      { label: "代わりに使うもの", anchor: 'alternatives' },
      { label: "FAQ", anchor: 'faq' },
      { label: "結論", anchor: 'verdict' },
      { label: "出典", anchor: 'sources' },
      { label: "関連記事", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "重要ポイント",
        isTldr: true,
        items: [
          "Backyard AI（旧Faraday.dev）は、WindowsとMac向けの無料のクローズドソース版デスクトップアプリで、AIキャラクターチャットとロールプレイ用でした。サービスは終了しました。",
          "ローカルモードはアカウント不要で、モデルのダウンロード後はオフラインで動きました。Fimbulvetr 10.7Bなどのロールプレイ向けモデルにも対応していました。",
          "Character Hubでは、ユーザーが作成した数千のキャラクターが使えました。",
          "有料のBackyard Cloudプランは、より大きなモデルのホスト型推論を提供していました。",
          "新しく始めるならSillyTavernかRisuAIを使ってください。",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "Backyard AIとは何だったか",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AIは、オープンソースLLMをローカルで動かしてキャラクターチャットやロールプレイを行う、Windows・Mac向けのクローズドソースアプリでした。現在は終了しています。" },
          { type: 'plain-terms', text: "モデル実行とチャット画面、用意されたキャラクターを一体化し、バックエンドとフロントエンドを別々に接続する必要がありませんでした。" },
        ],
        content: [
          "Backyard AI（旧Faraday.dev）は、バックエンドとフロントエンドを自分で組みたくない人にも、ローカルのAIキャラクターチャットを使いやすくすることを目指していました。",
          "アプリは無料でクローズドソースでした。ローカルモードでは、モデルをダウンロードすればアカウントもインターネット接続も不要でした。",
          "Character Hubは、ユーザーが作成した数千のキャラクターやペルソナを収めた内蔵ライブラリでした。",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "ローカルモードの仕組み",
        content: [
          "ローカルモードは無料のオフライン利用の方法でした。アプリを入れ、モデルをダウンロードすれば、サーバーに何も送らずに会話できました。",
        ],
        items: [
          "**モデル。** Llama、Mistral、Gemmaの派生版や、Fimbulvetr 10.7Bなどのロールプレイ向けモデルを含む厳選セットでした。",
          "**キャラクター。** Character Hubのカードを選ぶか、自分で作成しました。",
          "**詳細設定。** ロアブック、作者メモ、コンテキストサイズ、サンプラー設定、文法がローカルで使えました。",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "かつてのBackyard Cloud料金",
        content: [
          "終了前は、任意の有料プランでホスト型推論が使えました。以下の価格は2026年9月2日にbackyard.aiで確認したもので、現在は提供されていません。",
        ],
        columns: ["プラン", "当時の価格", "内容"],
        rows: [
          { "プラン": "Free", "当時の価格": "0ドル/月", "内容": "1日のメッセージ数に上限" },
          { "プラン": "Standard", "当時の価格": "7ドル/月", "内容": "8B〜13Bモデルで無制限" },
          { "プラン": "Advanced", "当時の価格": "18ドル/月", "内容": "長いコンテキストとモデル追加" },
          { "プラン": "Pro", "当時の価格": "35ドル/月", "内容": "70Bクラスのモデルを追加" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "かつての対応プラットフォーム",
        columns: ["プラットフォーム", "提供内容"],
        rows: [
          { "プラットフォーム": "Windows", "提供内容": "インストーラー、GPUかCPUで推論" },
          { "プラットフォーム": "Mac", "提供内容": "Apple Silicon向けネイティブアプリ" },
          { "プラットフォーム": "モバイルとWeb", "提供内容": "Backyard Cloudプランでのクラウド利用のみ" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "代替ツールの比較",
        columns: ["アプリ", "向いている用途", "導入の手間", "ソース"],
        rows: [
          { "アプリ": "[backyard.ai](https://backyard.ai)（終了）", "向いている用途": "手軽なキャラクターチャット（終了前）", "導入の手間": "最小", "ソース": "クローズド" },
          { "アプリ": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "向いている用途": "カスタマイズとグループチャット", "導入の手間": "多い", "ソース": "オープン" },
          { "アプリ": "[RisuAI](https://risuai.net)", "向いている用途": "軽めのロールプレイUI", "導入の手間": "中程度", "ソース": "オープン" },
          { "アプリ": "[Loci AI](https://lociai.app)", "向いている用途": "端末上の汎用チャット", "導入の手間": "最小", "ソース": "クローズド" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "代わりに使うもの",
        items: [
          "グループチャットや細かなプロンプト制御が必要なら**[SillyTavern](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)**。koboldcppやOllamaなどのバックエンドが別途必要です。",
          "軽めのロールプレイUIがよければ**RisuAI**。こちらもバックエンドの接続が必要です。",
          "ロールプレイ機能より端末上の汎用チャットがよければ**Loci AI**。",
        ],
      },
      faq: {
        id: 'faq',
        title: "よくある質問",
        faqs: [
          { q: "Backyard AIはまだ利用できますか？", a: "⚠️ **Backyard AIはサービスを終了しました。新しく使い始める対象にはできません。** 運営会社は[2025年6月25日にデスクトップアプリを非推奨化](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)しました。[公式ドキュメント](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)は2026年11月6日より前のデータダウンロードを求めており、[backyard.ai](https://backyard.ai/)はその受付が終了したと案内しています。以下のレビューは当時の製品を説明したものです。" },
          { q: "Backyard AIの旧名称は？", a: "以前はFaraday.devという名称でした。" },
          { q: "Backyard AIはオープンソースでしたか？", a: "いいえ。クローズドソースでした。SillyTavern、RisuAI、Agnaiはフロントエンドのコードを公開しています。" },
          { q: "Character Hubとは何でしたか？", a: "ユーザーが作成した数千のAIキャラクターを収めた内蔵ライブラリで、ローカルにダウンロードしたモデルで使えました。" },
          { q: "代わりに何を使えますか？", a: "ローカルのロールプレイにはSillyTavernかRisuAIです。[ロールプレイ用フロントエンドの比較](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)をご覧ください。" },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "結論",
        content: "⚠️ **Backyard AIはサービスを終了しました。新しく使い始める対象にはできません。** 運営会社は[2025年6月25日にデスクトップアプリを非推奨化](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)しました。[公式ドキュメント](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)は2026年11月6日より前のデータダウンロードを求めており、[backyard.ai](https://backyard.ai/)はその受付が終了したと案内しています。以下のレビューは当時の製品を説明したものです。",
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Backyard AI公式サイト](https://backyard.ai) — 公式サイトのサービス終了の案内。',
          '[Backyard AIドキュメント — スタートガイド](https://backyard.ai/docs/start-guide/overview) — セットアップ、モデル選択、機能概要。',
          '[Hugging Face上のBackyard AIモデル](https://huggingface.co/backyardai) — アプリで使用するために配布されているGGUFモデルファイル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Rin Chat レビュー](/ja/power-local-llm/rin-chat-review) — SillyTavernのキャラクターカードを開け、ゲームマスター用ダイスを備えた、Windows・Linux向けの無料のクローズドソースのデスクトップアプリ。',
          '[SillyTavern vs. Agnai vs. RisuAI:最適なロールプレイフロントエンド](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — オープンソースでより設定自由度の高い代替アプリ。バックエンド/フロントエンドの完全比較。',
          '[検閲なしのローカルLLMによる創作:倫理・合法性・ベストプラクティス](/ja/power-local-llm/uncensored-local-llm-creative-writing-ethics) — あらゆるローカルロールプレイフロントエンドに適用されるモデルレベルのガイダンス。',
          '[小説家のためのローカルLLMプロンプト](/ja/power-local-llm/local-llm-prompts-for-fiction-writers) — キャラクターの声と物語の一貫性のためのプロンプト構造。',
          '[2026年版 創作向けベストローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing) — ロールプレイ用フロントエンドで何を実行するか選ぶためのモデル側の比較。',
          '[Loci AIレビュー:iPhone、Android、iPad、Mac、Windows向けオフラインAI](/ja/power-local-llm/loci-ai-review-offline-local-ai) — 比較対象となる汎用(ロールプレイ特化でない)オンデバイスチャットアプリ。',
          '[2026年版 ローカルLLMソフトウェアディレクトリ](/ja/directory) — 全プラットフォーム対応の包括的なアプリ・ツールディレクトリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI 已停运：经过与替代工具",
    seoTitle: "Backyard AI 已停运：经过与替代工具",
    intro:
      "⚠️ **Backyard AI 已停止服务，请不要再将它用于新的部署。** 该公司[于 2025年6月25日弃用桌面应用](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)；[官方文档](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)要求用户在 2026年11月6日之前下载数据，[backyard.ai](https://backyard.ai/) 表示该期限已过。以下评测描述的是该产品停服前的情况。",
    metaDescription:
      "Backyard AI 已停止服务：桌面应用于 2025年6月弃用，数据下载期限已于 2026年11月结束。附本地角色扮演替代方案。",
    twitterDescription:
      "Backyard AI 已停止服务：桌面应用于 2025年6月弃用，数据下载期限已于 2026年11月结束。附本地角色扮演替代方案。",
    audience:
      "面向 Backyard AI 的老用户和寻找本地角色扮演、角色聊天工具的读者：这款应用是什么、何时停运、可以改用什么。",
    readTime: "4 分钟阅读",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['16GB显存游戏GPU', 'RTX 4090 24GB', 'Apple Silicon 36GB以上统一内存'],
    leadAnswerBlock:
      "⚠️ **Backyard AI 已停止服务，请不要再将它用于新的部署。** 该公司[于 2025年6月25日弃用桌面应用](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)；[官方文档](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)要求用户在 2026年11月6日之前下载数据，[backyard.ai](https://backyard.ai/) 表示该期限已过。以下评测描述的是该产品停服前的情况。",
    quickAnswerTop: {
      en: {
        question: "Backyard AI 现在还能用吗？",
        answer: "⚠️ **Backyard AI 已停止服务，请不要再将它用于新的部署。** 该公司[于 2025年6月25日弃用桌面应用](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)；[官方文档](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)要求用户在 2026年11月6日之前下载数据，[backyard.ai](https://backyard.ai/) 表示该期限已过。以下评测描述的是该产品停服前的情况。",
        bullets: [
          "Backyard AI 已停运，不适合新部署。",
          "桌面应用已于 2025 年 6 月 25 日停止支持。",
          "本地角色扮演可考虑 SillyTavern 或 RisuAI。",
        ],
        updatedDate: '2026-12-26',
      },
      zh: {
        question: "Backyard AI 现在还能用吗？",
        answer: "⚠️ **Backyard AI 已停止服务，请不要再将它用于新的部署。** 该公司[于 2025年6月25日弃用桌面应用](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)；[官方文档](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)要求用户在 2026年11月6日之前下载数据，[backyard.ai](https://backyard.ai/) 表示该期限已过。以下评测描述的是该产品停服前的情况。",
        bullets: [
          "Backyard AI 已停运，不适合新部署。",
          "桌面应用已于 2025 年 6 月 25 日停止支持。",
          "本地角色扮演可考虑 SillyTavern 或 RisuAI。",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "快速回答", anchor: 'quick-answer' },
      { label: "Backyard AI 曾是什么", anchor: 'what-is-backyard-ai' },
      { label: "本地模式如何运作", anchor: 'how-local-mode-works' },
      { label: "过去的云端价格", anchor: 'backyard-cloud-pricing' },
      { label: "过去支持的平台", anchor: 'platforms' },
      { label: "替代工具对比", anchor: 'vs-alternatives' },
      { label: "改用什么", anchor: 'alternatives' },
      { label: "常见问题", anchor: 'faq' },
      { label: "结论", anchor: 'verdict' },
      { label: "来源", anchor: 'sources' },
      { label: "相关阅读", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "核心要点",
        isTldr: true,
        items: [
          "Backyard AI（原名 Faraday.dev）曾是面向 Windows 和 Mac 的免费闭源桌面应用，用于 AI 角色聊天和角色扮演，现已停运。",
          "本地模式无需账号，下载模型后即可离线运行，支持 Fimbulvetr 10.7B 等角色扮演微调模型。",
          "Character Hub 曾提供数千个用户创建的角色。",
          "付费的 Backyard Cloud 套餐提供更大模型的托管推理。",
          "新部署请改用 SillyTavern 或 RisuAI。",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "Backyard AI 曾是什么",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AI 曾是在 Windows 和 Mac 上本地运行开源大模型、用于角色聊天和角色扮演的闭源应用，现已停运。" },
          { type: 'plain-terms', text: "它把模型运行、聊天界面和现成角色打包在一起，用户无需分别连接后端和前端。" },
        ],
        content: [
          "Backyard AI（原名 Faraday.dev）的目标，是让不想自己搭建后端和前端的人也能轻松使用本地 AI 角色聊天。",
          "该应用免费但闭源。本地模式下，模型下载完成后无需账号和网络。",
          "Character Hub 是内置的角色库，收录数千个用户创建的角色和人设。",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "本地模式如何运作",
        content: [
          "本地模式是免费的离线用法：安装应用、下载模型即可聊天，不向服务器发送任何内容。",
        ],
        items: [
          "**模型。** 精选的开源模型，包括 Llama、Mistral、Gemma 变体以及 Fimbulvetr 10.7B 等角色扮演微调模型。",
          "**角色。** 用户从 Character Hub 选择角色卡，或自行编写。",
          "**高级设置。** 设定集（Lorebook）、作者注释、上下文长度、采样参数和语法约束均可在本地使用。",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "过去的 Backyard Cloud 价格",
        content: [
          "停运前，可选付费套餐提供托管推理。以下价格记录于 2026 年 9 月 2 日的 backyard.ai，现已不再提供。",
        ],
        columns: ["套餐", "原价格", "包含内容"],
        rows: [
          { "套餐": "Free", "原价格": "0 美元/月", "包含内容": "每日消息数量有限" },
          { "套餐": "Standard", "原价格": "7 美元/月", "包含内容": "8B–13B 模型不限消息" },
          { "套餐": "Advanced", "原价格": "18 美元/月", "包含内容": "更长上下文和更多模型" },
          { "套餐": "Pro", "原价格": "35 美元/月", "包含内容": "增加 70B 级模型" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "过去支持的平台",
        columns: ["平台", "提供内容"],
        rows: [
          { "平台": "Windows", "提供内容": "桌面安装包，GPU 或 CPU 推理" },
          { "平台": "Mac", "提供内容": "Apple Silicon 原生应用" },
          { "平台": "移动端和网页", "提供内容": "仅限云端，需 Backyard Cloud 套餐" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "替代工具对比",
        columns: ["应用", "适合场景", "部署难度", "开源情况"],
        rows: [
          { "应用": "[backyard.ai](https://backyard.ai)（已停运）", "适合场景": "简单的角色聊天（停运前）", "部署难度": "极低", "开源情况": "闭源" },
          { "应用": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "适合场景": "深度定制与群聊", "部署难度": "高", "开源情况": "开源" },
          { "应用": "[RisuAI](https://risuai.net)", "适合场景": "更轻量的角色扮演界面", "部署难度": "中等", "开源情况": "开源" },
          { "应用": "[Loci AI](https://lociai.app)", "适合场景": "设备端通用聊天", "部署难度": "极低", "开源情况": "闭源" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "改用什么",
        items: [
          "需要群聊和精细提示词控制：**[SillyTavern](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)**，需另配 koboldcpp 或 Ollama 等后端。",
          "想要更轻量的角色扮演界面：**RisuAI**，同样需要连接后端。",
          "只想要设备端通用聊天而非角色扮演功能：**Loci AI**。",
        ],
      },
      faq: {
        id: 'faq',
        title: "常见问题",
        faqs: [
          { q: "Backyard AI 现在还能用吗？", a: "⚠️ **Backyard AI 已停止服务，请不要再将它用于新的部署。** 该公司[于 2025年6月25日弃用桌面应用](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)；[官方文档](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)要求用户在 2026年11月6日之前下载数据，[backyard.ai](https://backyard.ai/) 表示该期限已过。以下评测描述的是该产品停服前的情况。" },
          { q: "Backyard AI 以前叫什么？", a: "以前叫 Faraday.dev。" },
          { q: "Backyard AI 是开源的吗？", a: "不是。该应用闭源，而 SillyTavern、RisuAI 和 Agnai 公开了前端代码。" },
          { q: "Character Hub 是什么？", a: "内置的角色库，收录数千个用户创建的 AI 角色，可配合本地下载的模型使用。" },
          { q: "可以改用什么？", a: "本地角色扮演可用 SillyTavern 或 RisuAI。参见[角色扮演前端对比](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)。" },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "结论",
        content: "⚠️ **Backyard AI 已停止服务，请不要再将它用于新的部署。** 该公司[于 2025年6月25日弃用桌面应用](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)；[官方文档](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)要求用户在 2026年11月6日之前下载数据，[backyard.ai](https://backyard.ai/) 表示该期限已过。以下评测描述的是该产品停服前的情况。",
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Backyard AI官网](https://backyard.ai) — 官方网站的停运公告。',
          '[Backyard AI文档 — 入门指南](https://backyard.ai/docs/start-guide/overview) — 设置、模型选择和功能概览。',
          '[Hugging Face上的Backyard AI模型](https://huggingface.co/backyardai) — 供应用使用的GGUF模型文件分发。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Rin Chat评测](/zh/power-local-llm/rin-chat-review) — 适用于 Windows 和 Linux 的免费闭源桌面应用，可直接打开 SillyTavern 角色卡，并提供游戏主持人骰子。',
          '[SillyTavern vs. Agnai vs. RisuAI:最佳角色扮演前端](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 更开放、更可配置的替代方案;完整的后端/前端对比。',
          '[无审查本地LLM创意写作:伦理、合法性与最佳实践](/zh/power-local-llm/uncensored-local-llm-creative-writing-ethics) — 适用于任何本地角色扮演前端的模型层面指导。',
          '[面向小说作者的本地LLM提示词](/zh/power-local-llm/local-llm-prompts-for-fiction-writers) — 用于角色声线和叙事一致性的提示词结构。',
          '[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing) — 模型层面的对比,帮助你选择在角色扮演前端中运行的模型。',
          '[Loci AI评测:iPhone、Android、iPad、Mac和Windows离线AI](/zh/power-local-llm/loci-ai-review-offline-local-ai) — 一款通用(非角色扮演专注)的设备端聊天应用,供对比参考。',
          '[2026年本地LLM软件目录](/zh/directory) — 覆盖所有平台的全面应用和工具目录。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI encerrado: o que houve e alternativas",
    seoTitle: "Backyard AI encerrado: o que houve e alternativas",
    intro:
      "⚠️ **O Backyard AI foi encerrado. Não o escolha para uma instalação nova.** A empresa [descontinuou os apps de desktop em 25 de junho de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [a documentação](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedia que os dados fossem baixados antes de 6 de novembro de 2026, e o [backyard.ai](https://backyard.ai/) informa que esse prazo acabou. O restante desta análise descreve o produto como ele era.",
    metaDescription:
      "O Backyard AI foi encerrado: apps de desktop descontinuados em junho de 2025 e prazo para baixar dados encerrado em novembro de 2026. Alternativas para roleplay local.",
    twitterDescription:
      "O Backyard AI foi encerrado: apps de desktop descontinuados em junho de 2025 e prazo para baixar dados encerrado em novembro de 2026. Alternativas para roleplay local.",
    audience:
      "Antigos usuários do Backyard AI e leitores que procuram ferramentas locais de roleplay e chat com personagens: o que era o app, quando foi descontinuado e o que usar no lugar.",
    readTime: "4 min de leitura",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['GPU gamer com 16 GB de VRAM', 'RTX 4090 24 GB', 'Apple Silicon com 36 GB+ de memória unificada'],
    leadAnswerBlock:
      "⚠️ **O Backyard AI foi encerrado. Não o escolha para uma instalação nova.** A empresa [descontinuou os apps de desktop em 25 de junho de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [a documentação](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedia que os dados fossem baixados antes de 6 de novembro de 2026, e o [backyard.ai](https://backyard.ai/) informa que esse prazo acabou. O restante desta análise descreve o produto como ele era.",
    quickAnswerTop: {
      en: {
        question: "O Backyard AI ainda está disponível?",
        answer: "⚠️ **O Backyard AI foi encerrado. Não o escolha para uma instalação nova.** A empresa [descontinuou os apps de desktop em 25 de junho de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [a documentação](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedia que os dados fossem baixados antes de 6 de novembro de 2026, e o [backyard.ai](https://backyard.ai/) informa que esse prazo acabou. O restante desta análise descreve o produto como ele era.",
        bullets: [
          "O Backyard AI foi encerrado e não é uma opção para uma instalação nova.",
          "Os aplicativos de desktop foram descontinuados em 25 de junho de 2025.",
          "Para roleplay local, veja o SillyTavern ou o RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
      pt: {
        question: "O Backyard AI ainda está disponível?",
        answer: "⚠️ **O Backyard AI foi encerrado. Não o escolha para uma instalação nova.** A empresa [descontinuou os apps de desktop em 25 de junho de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [a documentação](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedia que os dados fossem baixados antes de 6 de novembro de 2026, e o [backyard.ai](https://backyard.ai/) informa que esse prazo acabou. O restante desta análise descreve o produto como ele era.",
        bullets: [
          "O Backyard AI foi encerrado e não é uma opção para uma instalação nova.",
          "Os aplicativos de desktop foram descontinuados em 25 de junho de 2025.",
          "Para roleplay local, veja o SillyTavern ou o RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "Resposta rápida", anchor: 'quick-answer' },
      { label: "O que era o Backyard AI", anchor: 'what-is-backyard-ai' },
      { label: "Como funcionava o modo local", anchor: 'how-local-mode-works' },
      { label: "Antigos preços da nuvem", anchor: 'backyard-cloud-pricing' },
      { label: "Antigas plataformas", anchor: 'platforms' },
      { label: "Alternativas comparadas", anchor: 'vs-alternatives' },
      { label: "O que usar no lugar", anchor: 'alternatives' },
      { label: "Perguntas frequentes", anchor: 'faq' },
      { label: "Veredito", anchor: 'verdict' },
      { label: "Fontes", anchor: 'sources' },
      { label: "Leitura relacionada", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "Principais pontos",
        isTldr: true,
        items: [
          "O Backyard AI, antes Faraday.dev, era um aplicativo de desktop gratuito e de código fechado para Windows e Mac de chat com personagens e roleplay. Foi encerrado.",
          "O modo local não exigia conta e funcionava offline após baixar um modelo, inclusive ajustes finos de roleplay como o Fimbulvetr 10.7B.",
          "O Character Hub oferecia milhares de personagens criados por usuários.",
          "Os planos pagos do Backyard Cloud acrescentavam inferência hospedada com modelos maiores.",
          "Para instalações novas, use o SillyTavern ou o RisuAI.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "O que era o Backyard AI",
        snippetBlocks: [
          { type: 'one-sentence', text: "O Backyard AI era um aplicativo de desktop de código fechado para Windows e Mac que executava LLMs abertos localmente para roleplay; foi encerrado." },
          { type: 'plain-terms', text: "Ele unia o motor de modelos, a interface de chat e personagens prontos, sem precisar conectar um backend e um frontend separados." },
        ],
        content: [
          "O Backyard AI, antes chamado Faraday.dev, queria tornar o chat local com personagens acessível a quem não queria montar sozinho um backend e um frontend.",
          "O aplicativo era gratuito e de código fechado. No modo local, não exigia conta nem internet depois de baixado o modelo.",
          "O Character Hub era uma biblioteca integrada com milhares de personagens criados por usuários.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "Como funcionava o modo local",
        content: [
          "O modo local era o caminho gratuito e offline: instalar o app, baixar um modelo e conversar sem enviar nada a um servidor.",
        ],
        items: [
          "**Modelos.** Um conjunto selecionado de modelos abertos, com variantes de Llama, Mistral e Gemma e ajustes de roleplay como o Fimbulvetr 10.7B.",
          "**Personagens.** O usuário escolhia uma ficha do Character Hub ou escrevia a própria.",
          "**Controles avançados.** Lorebooks, notas do autor, tamanho de contexto, amostragem e gramáticas estavam disponíveis localmente.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "Antigos preços do Backyard Cloud",
        content: [
          "Antes do encerramento, planos pagos opcionais acrescentavam inferência hospedada. Os preços abaixo foram registrados em backyard.ai em 2 de setembro de 2026 e não são mais oferecidos.",
        ],
        columns: ["Plano", "Preço anterior", "O que incluía"],
        rows: [
          { "Plano": "Free", "Preço anterior": "US$ 0/mês", "O que incluía": "Mensagens diárias limitadas" },
          { "Plano": "Standard", "Preço anterior": "US$ 7/mês", "O que incluía": "Mensagens ilimitadas com modelos 8B–13B" },
          { "Plano": "Advanced", "Preço anterior": "US$ 18/mês", "O que incluía": "Mais contexto e mais modelos" },
          { "Plano": "Pro", "Preço anterior": "US$ 35/mês", "O que incluía": "Mais modelos da classe 70B" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "Antigas plataformas",
        columns: ["Plataforma", "O que era oferecido"],
        rows: [
          { "Plataforma": "Windows", "O que era oferecido": "Instalador de desktop, inferência em GPU ou CPU" },
          { "Plataforma": "Mac", "O que era oferecido": "App nativo para Apple Silicon" },
          { "Plataforma": "Celular e web", "O que era oferecido": "Somente na nuvem com plano Backyard Cloud" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "Alternativas comparadas",
        columns: ["App", "Melhor para", "Instalação", "Código"],
        rows: [
          { "App": "[backyard.ai](https://backyard.ai) (encerrado)", "Melhor para": "Chat simples com personagens, antes do fim", "Instalação": "Mínima", "Código": "Fechado" },
          { "App": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "Melhor para": "Personalização e chats em grupo", "Instalação": "Alta", "Código": "Aberto" },
          { "App": "[RisuAI](https://risuai.net)", "Melhor para": "Interface de roleplay mais leve", "Instalação": "Média", "Código": "Aberto" },
          { "App": "[Loci AI](https://lociai.app)", "Melhor para": "Chat geral no dispositivo", "Instalação": "Mínima", "Código": "Fechado" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "O que usar no lugar",
        items: [
          "**[SillyTavern](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)** se você quer chats em grupo e controle de prompts; precisa de um backend separado como koboldcpp ou Ollama.",
          "**RisuAI** se prefere uma interface de roleplay mais leve; também precisa de um backend conectado.",
          "**Loci AI** se busca um app de chat geral no dispositivo em vez de recursos de roleplay.",
        ],
      },
      faq: {
        id: 'faq',
        title: "Perguntas frequentes",
        faqs: [
          { q: "O Backyard AI ainda está disponível?", a: "⚠️ **O Backyard AI foi encerrado. Não o escolha para uma instalação nova.** A empresa [descontinuou os apps de desktop em 25 de junho de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [a documentação](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedia que os dados fossem baixados antes de 6 de novembro de 2026, e o [backyard.ai](https://backyard.ai/) informa que esse prazo acabou. O restante desta análise descreve o produto como ele era." },
          { q: "Como o Backyard AI se chamava antes?", a: "Antes se chamava Faraday.dev." },
          { q: "O Backyard AI era de código aberto?", a: "Não. O app era de código fechado, diferentemente do SillyTavern, RisuAI e Agnai, que publicam o frontend." },
          { q: "O que era o Character Hub?", a: "Uma biblioteca integrada com milhares de personagens criados por usuários, usados com um modelo baixado localmente." },
          { q: "O que posso usar no lugar?", a: "Para roleplay local, SillyTavern ou RisuAI. Veja a [comparação de frontends de roleplay](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "Veredito",
        content: "⚠️ **O Backyard AI foi encerrado. Não o escolha para uma instalação nova.** A empresa [descontinuou os apps de desktop em 25 de junho de 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog); [a documentação](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) pedia que os dados fossem baixados antes de 6 de novembro de 2026, e o [backyard.ai](https://backyard.ai/) informa que esse prazo acabou. O restante desta análise descreve o produto como ele era.",
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial do Backyard AI](https://backyard.ai) — aviso de encerramento no site oficial.',
          '[Documentação do Backyard AI — Guia de início](https://backyard.ai/docs/start-guide/overview) — configuração, seleção de modelos e visão geral de recursos.',
          '[Modelos do Backyard AI no Hugging Face](https://huggingface.co/backyardai) — arquivos de modelo GGUF distribuídos para uso com o app.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Rin Chat](/pt/power-local-llm/rin-chat-review) — app de desktop gratuito e de código fechado para Windows e Linux que abre os cartões de personagem do SillyTavern e adiciona dados de mestre de jogo.',
          '[SillyTavern vs. Agnai vs. RisuAI: o melhor frontend de roleplay](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — a alternativa open source e mais configurável; comparação completa de backend/frontend.',
          '[LLMs locais sem censura para escrita criativa: ética, legalidade e boas práticas](/pt/power-local-llm/uncensored-local-llm-creative-writing-ethics) — orientações no nível do modelo aplicáveis a qualquer frontend de roleplay local.',
          '[Prompts de LLM local para escritores de ficção](/pt/power-local-llm/local-llm-prompts-for-fiction-writers) — estruturas de prompt para voz de personagem e consistência narrativa.',
          '[Melhores LLMs locais para escrita criativa 2026](/pt/power-local-llm/best-local-llm-creative-writing) — comparação no nível do modelo para escolher o que rodar dentro de um frontend de roleplay.',
          '[Análise do Loci AI: IA offline para iPhone, Android, iPad, Mac e Windows](/pt/power-local-llm/loci-ai-review-offline-local-ai) — um app de chat no dispositivo de propósito geral (não focado em roleplay) para comparação.',
          '[Diretório de software de LLM local 2026](/pt/directory) — diretório completo de apps e ferramentas para todas as plataformas.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "إغلاق Backyard AI: ما حدث والبدائل",
    seoTitle: "إغلاق Backyard AI: ما حدث والبدائل",
    intro:
      "⚠️ **توقفت خدمة Backyard AI، فلا تختره لإعداد جديد.** [أوقفت الشركة دعم تطبيقات سطح المكتب في 25 يونيو 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)، وطلبت [وثائقها](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) تنزيل البيانات قبل 6 نوفمبر 2026، ويذكر [backyard.ai](https://backyard.ai/) أن هذه المهلة انتهت. تصف بقية المراجعة المنتج كما كان.",
    metaDescription:
      "توقفت خدمة Backyard AI: أُوقف دعم تطبيقات سطح المكتب في يونيو 2025 وانتهت مهلة تنزيل البيانات في نوفمبر 2026. إليك بدائل لعب الأدوار محليًا.",
    twitterDescription:
      "توقفت خدمة Backyard AI: أُوقف دعم تطبيقات سطح المكتب في يونيو 2025 وانتهت مهلة تنزيل البيانات في نوفمبر 2026. إليك بدائل لعب الأدوار محليًا.",
    audience:
      "للمستخدمين السابقين لـBackyard AI والقرّاء الباحثين عن أدوات محلية لتقمص الأدوار والدردشة مع الشخصيات: ما كان التطبيق ومتى توقف وما البديل.",
    readTime: "قراءة في 4 دقائق",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['بطاقة رسومات ألعاب بذاكرة VRAM سعة 16 GB', 'RTX 4090 24 GB', 'Apple Silicon بذاكرة موحدة 36 GB فأكثر'],
    leadAnswerBlock:
      "⚠️ **توقفت خدمة Backyard AI، فلا تختره لإعداد جديد.** [أوقفت الشركة دعم تطبيقات سطح المكتب في 25 يونيو 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)، وطلبت [وثائقها](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) تنزيل البيانات قبل 6 نوفمبر 2026، ويذكر [backyard.ai](https://backyard.ai/) أن هذه المهلة انتهت. تصف بقية المراجعة المنتج كما كان.",
    quickAnswerTop: {
      en: {
        question: "هل لا يزال Backyard AI متاحًا؟",
        answer: "⚠️ **توقفت خدمة Backyard AI، فلا تختره لإعداد جديد.** [أوقفت الشركة دعم تطبيقات سطح المكتب في 25 يونيو 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)، وطلبت [وثائقها](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) تنزيل البيانات قبل 6 نوفمبر 2026، ويذكر [backyard.ai](https://backyard.ai/) أن هذه المهلة انتهت. تصف بقية المراجعة المنتج كما كان.",
        bullets: [
          "أُغلق Backyard AI ولم يعد خيارًا لإعداد جديد.",
          "أُهملت تطبيقات سطح المكتب في 25 يونيو 2025.",
          "لتقمص الأدوار المحلي، انظر SillyTavern أو RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
      ar: {
        question: "هل لا يزال Backyard AI متاحًا؟",
        answer: "⚠️ **توقفت خدمة Backyard AI، فلا تختره لإعداد جديد.** [أوقفت الشركة دعم تطبيقات سطح المكتب في 25 يونيو 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)، وطلبت [وثائقها](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) تنزيل البيانات قبل 6 نوفمبر 2026، ويذكر [backyard.ai](https://backyard.ai/) أن هذه المهلة انتهت. تصف بقية المراجعة المنتج كما كان.",
        bullets: [
          "أُغلق Backyard AI ولم يعد خيارًا لإعداد جديد.",
          "أُهملت تطبيقات سطح المكتب في 25 يونيو 2025.",
          "لتقمص الأدوار المحلي، انظر SillyTavern أو RisuAI.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "الإجابة السريعة", anchor: 'quick-answer' },
      { label: "ما كان Backyard AI", anchor: 'what-is-backyard-ai' },
      { label: "كيف كان الوضع المحلي يعمل", anchor: 'how-local-mode-works' },
      { label: "أسعار السحابة السابقة", anchor: 'backyard-cloud-pricing' },
      { label: "المنصات السابقة", anchor: 'platforms' },
      { label: "مقارنة البدائل", anchor: 'vs-alternatives' },
      { label: "ماذا تستخدم بدلاً منه", anchor: 'alternatives' },
      { label: "الأسئلة الشائعة", anchor: 'faq' },
      { label: "الحكم", anchor: 'verdict' },
      { label: "المصادر", anchor: 'sources' },
      { label: "قراءات ذات صلة", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "أبرز النقاط",
        isTldr: true,
        items: [
          "كان Backyard AI، المعروف سابقًا باسم Faraday.dev، تطبيق سطح مكتب مجانيًا مغلق المصدر لأنظمة Windows وMac للدردشة مع الشخصيات وتقمص الأدوار، وقد أُغلق.",
          "لم يتطلب الوضع المحلي حسابًا، وكان يعمل دون اتصال بعد تنزيل نموذج، ومنها نماذج مضبوطة لتقمص الأدوار مثل Fimbulvetr 10.7B.",
          "وفّر Character Hub آلاف الشخصيات التي أنشأها المستخدمون.",
          "أضافت خطط Backyard Cloud المدفوعة استدلالًا مستضافًا بنماذج أكبر.",
          "للإعدادات الجديدة استخدم SillyTavern أو RisuAI.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "ما كان Backyard AI",
        snippetBlocks: [
          { type: 'one-sentence', text: "كان Backyard AI تطبيق سطح مكتب مغلق المصدر لأنظمة Windows وMac يشغّل نماذج مفتوحة محليًا للدردشة وتقمص الأدوار، وقد أُغلق." },
          { type: 'plain-terms', text: "جمع بين تشغيل النماذج وواجهة الدردشة وشخصيات جاهزة دون الحاجة إلى ربط خلفية وواجهة أمامية منفصلتين." },
        ],
        content: [
          "سعى Backyard AI، المعروف سابقًا باسم Faraday.dev، إلى تسهيل الدردشة المحلية مع الشخصيات لمن لا يريد تجميع خلفية وواجهة أمامية بنفسه.",
          "كان التطبيق مجانيًا ومغلق المصدر. ولم يتطلب الوضع المحلي حسابًا ولا إنترنت بعد تنزيل النموذج.",
          "كان Character Hub مكتبة مدمجة تضم آلاف الشخصيات التي أنشأها المستخدمون.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "كيف كان الوضع المحلي يعمل",
        content: [
          "كان الوضع المحلي المسار المجاني دون اتصال: تثبيت التطبيق وتنزيل نموذج ثم الدردشة دون إرسال أي شيء إلى خادم.",
        ],
        items: [
          "**النماذج.** مجموعة منتقاة من النماذج المفتوحة، منها نسخ Llama وMistral وGemma ونماذج تقمص الأدوار مثل Fimbulvetr 10.7B.",
          "**الشخصيات.** كان المستخدم يختار بطاقة من Character Hub أو يكتب بطاقته.",
          "**الإعدادات المتقدمة.** كانت كتب المعرفة وملاحظات المؤلف وحجم السياق وإعدادات العينة والقواعد متاحة محليًا.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "أسعار Backyard Cloud السابقة",
        content: [
          "قبل الإغلاق، أضافت خطط مدفوعة اختيارية استدلالًا مستضافًا. سُجّلت الأسعار أدناه من backyard.ai في 2 سبتمبر 2026 ولم تعد معروضة.",
        ],
        columns: ["الخطة", "السعر السابق", "ما كانت تشمله"],
        rows: [
          { "الخطة": "Free", "السعر السابق": "0 دولار/شهر", "ما كانت تشمله": "رسائل يومية محدودة" },
          { "الخطة": "Standard", "السعر السابق": "7 دولارات/شهر", "ما كانت تشمله": "رسائل غير محدودة مع نماذج 8B–13B" },
          { "الخطة": "Advanced", "السعر السابق": "18 دولارًا/شهر", "ما كانت تشمله": "سياق أكبر ونماذج إضافية" },
          { "الخطة": "Pro", "السعر السابق": "35 دولارًا/شهر", "ما كانت تشمله": "إضافة نماذج فئة 70B" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "المنصات السابقة",
        columns: ["المنصة", "ما كان متاحًا"],
        rows: [
          { "المنصة": "Windows", "ما كان متاحًا": "مثبّت سطح مكتب، استدلال على GPU أو CPU" },
          { "المنصة": "Mac", "ما كان متاحًا": "تطبيق أصلي لمعالجات Apple Silicon" },
          { "المنصة": "الجوال والويب", "ما كان متاحًا": "سحابي فقط مع خطة Backyard Cloud" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "مقارنة البدائل",
        columns: ["التطبيق", "الأنسب لـ", "مستوى الإعداد", "المصدر"],
        rows: [
          { "التطبيق": "[backyard.ai](https://backyard.ai) (متوقف)", "الأنسب لـ": "دردشة بسيطة مع الشخصيات قبل الإغلاق", "مستوى الإعداد": "بسيط", "المصدر": "مغلق" },
          { "التطبيق": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "الأنسب لـ": "التخصيص والدردشات الجماعية", "مستوى الإعداد": "مرتفع", "المصدر": "مفتوح" },
          { "التطبيق": "[RisuAI](https://risuai.net)", "الأنسب لـ": "واجهة أخف لتقمص الأدوار", "مستوى الإعداد": "متوسط", "المصدر": "مفتوح" },
          { "التطبيق": "[Loci AI](https://lociai.app)", "الأنسب لـ": "دردشة عامة على الجهاز", "مستوى الإعداد": "بسيط", "المصدر": "مغلق" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "ماذا تستخدم بدلاً منه",
        items: [
          "**[SillyTavern](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)** إن أردت دردشات جماعية وتحكمًا بالأوامر؛ ويحتاج إلى خلفية منفصلة مثل koboldcpp أو Ollama.",
          "**RisuAI** إن أردت واجهة أخف لتقمص الأدوار؛ ويحتاج أيضًا إلى خلفية متصلة.",
          "**Loci AI** إن كنت تريد تطبيق دردشة عامًا على الجهاز لا ميزات تقمص الأدوار.",
        ],
      },
      faq: {
        id: 'faq',
        title: "الأسئلة الشائعة",
        faqs: [
          { q: "هل لا يزال Backyard AI متاحًا؟", a: "⚠️ **توقفت خدمة Backyard AI، فلا تختره لإعداد جديد.** [أوقفت الشركة دعم تطبيقات سطح المكتب في 25 يونيو 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)، وطلبت [وثائقها](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) تنزيل البيانات قبل 6 نوفمبر 2026، ويذكر [backyard.ai](https://backyard.ai/) أن هذه المهلة انتهت. تصف بقية المراجعة المنتج كما كان." },
          { q: "ما الاسم السابق لـBackyard AI؟", a: "كان يُعرف سابقًا باسم Faraday.dev." },
          { q: "هل كان Backyard AI مفتوح المصدر؟", a: "لا. كان التطبيق مغلق المصدر، بخلاف SillyTavern وRisuAI وAgnai التي تنشر شيفرة واجهاتها." },
          { q: "ما كان Character Hub؟", a: "مكتبة مدمجة تضم آلاف الشخصيات التي أنشأها المستخدمون، تُستخدم مع نموذج منزَّل محليًا." },
          { q: "ماذا يمكنني أن أستخدم بدلاً منه؟", a: "لتقمص الأدوار المحلي: SillyTavern أو RisuAI. انظر [مقارنة واجهات تقمص الأدوار](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "الحكم",
        content: "⚠️ **توقفت خدمة Backyard AI، فلا تختره لإعداد جديد.** [أوقفت الشركة دعم تطبيقات سطح المكتب في 25 يونيو 2025](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)، وطلبت [وثائقها](https://web.archive.org/web/20250108232037/https://backyard.ai/docs) تنزيل البيانات قبل 6 نوفمبر 2026، ويذكر [backyard.ai](https://backyard.ai/) أن هذه المهلة انتهت. تصف بقية المراجعة المنتج كما كان.",
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Backyard AI الرسمي](https://backyard.ai) — إشعار الإغلاق في الموقع الرسمي.',
          '[وثائق Backyard AI — دليل البدء](https://backyard.ai/docs/start-guide/overview) — الإعداد واختيار النماذج ونظرة عامة على الميزات.',
          '[نماذج Backyard AI على Hugging Face](https://huggingface.co/backyardai) — ملفات نماذج GGUF الموزعة للاستخدام مع التطبيق.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Rin Chat](/ar/power-local-llm/rin-chat-review) — تطبيق مكتبي مجاني مغلق المصدر لويندوز ولينكس يفتح بطاقات شخصيات SillyTavern ويضيف زهر مدير اللعبة.',
          '[SillyTavern مقابل Agnai مقابل RisuAI: أفضل واجهة أمامية للعب الأدوار](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — البديل مفتوح المصدر الأكثر قابلية للتخصيص؛ مقارنة كاملة بين الخلفية والواجهة الأمامية.',
          '[نماذج LLM المحلية غير الخاضعة للرقابة للكتابة الإبداعية: الأخلاقيات والقانونية وأفضل الممارسات](/ar/power-local-llm/uncensored-local-llm-creative-writing-ethics) — إرشادات على مستوى النموذج تنطبق على أي واجهة أمامية للعب الأدوار المحلي.',
          '[أوامر LLM المحلية لكتّاب القصص](/ar/power-local-llm/local-llm-prompts-for-fiction-writers) — هياكل أوامر لصوت الشخصية واتساق السرد.',
          '[أفضل نماذج LLM المحلية للكتابة الإبداعية 2026](/ar/power-local-llm/best-local-llm-creative-writing) — مقارنة على مستوى النموذج لاختيار ما يُشغَّل داخل واجهة أمامية لتقمص الأدوار.',
          '[مراجعة Loci AI: ذكاء اصطناعي دون اتصال لأجهزة iPhone وAndroid وiPad وMac وWindows](/ar/power-local-llm/loci-ai-review-offline-local-ai) — تطبيق محادثة عام على الجهاز (غير مركّز على لعب الأدوار) للمقارنة.',
          '[دليل برمجيات LLM المحلية 2026](/ar/directory) — دليل شامل للتطبيقات والأدوات لجميع المنصات.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-02',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-03-02',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: "Backyard AI 서비스 종료: 경과와 대안",
    seoTitle: "Backyard AI 서비스 종료: 경과와 대안",
    intro:
      "⚠️ **Backyard AI는 서비스를 종료했습니다. 새로 설치할 대상으로 선택하지 마세요.** 회사는 [2025년 6월 25일 데스크톱 앱 지원을 중단](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)했고, [공식 문서](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)는 2026년 11월 6일 전에 데이터를 내려받으라고 안내했으며, [backyard.ai](https://backyard.ai/)는 그 기간이 끝났다고 밝힙니다. 아래 리뷰는 종료 전의 제품을 설명합니다.",
    metaDescription:
      "Backyard AI 서비스 종료: 데스크톱 앱은 2025년 6월 지원이 중단되었고 데이터 다운로드 기간도 2026년 11월에 끝났습니다. 로컬 롤플레이 대안을 확인하세요.",
    twitterDescription:
      "Backyard AI 서비스 종료: 데스크톱 앱은 2025년 6월 지원이 중단되었고 데이터 다운로드 기간도 2026년 11월에 끝났습니다. 로컬 롤플레이 대안을 확인하세요.",
    audience:
      "Backyard AI를 쓰던 사용자와 로컬 롤플레이·캐릭터 채팅 도구를 찾는 독자를 위해, 어떤 앱이었고 언제 종료되었으며 무엇을 대신 쓸지 정리합니다.",
    readTime: "4분 분량",
    educationalLevel: 'Beginner',
    primaryTerm: 'Backyard AI review',
    targetKeywords: [
      'backyard ai review',
      'backyard ai local roleplay',
      'faraday.dev backyard ai',
      'backyard ai character hub',
      'backyard ai vs sillytavern',
      'backyard ai vs loci ai',
      'backyard cloud pricing',
      'fimbulvetr 10.7b backyard ai',
    ],
    current_models_mentioned: ['Fimbulvetr 10.7B', 'Llama 3.1 Instruct 8B', 'Mythomax-Kimiko 13B', 'Llama 3 Stheno V3.3', 'Chunky Lemon Cookie 11B', 'Llama 3 Jamet MK.V Blackroot 8B', 'Midnight Rose 70B', 'Magnum 72B', 'Psyonic-Cetacean Ultra 20B'],
    current_hardware_mentioned: ['16GB VRAM 게이밍 GPU', 'RTX 4090 24GB', 'Apple Silicon 36GB 이상 통합 메모리'],
    leadAnswerBlock:
      "⚠️ **Backyard AI는 서비스를 종료했습니다. 새로 설치할 대상으로 선택하지 마세요.** 회사는 [2025년 6월 25일 데스크톱 앱 지원을 중단](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)했고, [공식 문서](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)는 2026년 11월 6일 전에 데이터를 내려받으라고 안내했으며, [backyard.ai](https://backyard.ai/)는 그 기간이 끝났다고 밝힙니다. 아래 리뷰는 종료 전의 제품을 설명합니다.",
    quickAnswerTop: {
      en: {
        question: "Backyard AI를 아직 사용할 수 있나요?",
        answer: "⚠️ **Backyard AI는 서비스를 종료했습니다. 새로 설치할 대상으로 선택하지 마세요.** 회사는 [2025년 6월 25일 데스크톱 앱 지원을 중단](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)했고, [공식 문서](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)는 2026년 11월 6일 전에 데이터를 내려받으라고 안내했으며, [backyard.ai](https://backyard.ai/)는 그 기간이 끝났다고 밝힙니다. 아래 리뷰는 종료 전의 제품을 설명합니다.",
        bullets: [
          "Backyard AI는 서비스가 종료되어 새로 도입할 수 없습니다.",
          "데스크톱 앱은 2025년 6월 25일에 지원이 중단되었습니다.",
          "로컬 롤플레이에는 SillyTavern이나 RisuAI를 살펴보세요.",
        ],
        updatedDate: '2026-12-26',
      },
      ko: {
        question: "Backyard AI를 아직 사용할 수 있나요?",
        answer: "⚠️ **Backyard AI는 서비스를 종료했습니다. 새로 설치할 대상으로 선택하지 마세요.** 회사는 [2025년 6월 25일 데스크톱 앱 지원을 중단](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)했고, [공식 문서](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)는 2026년 11월 6일 전에 데이터를 내려받으라고 안내했으며, [backyard.ai](https://backyard.ai/)는 그 기간이 끝났다고 밝힙니다. 아래 리뷰는 종료 전의 제품을 설명합니다.",
        bullets: [
          "Backyard AI는 서비스가 종료되어 새로 도입할 수 없습니다.",
          "데스크톱 앱은 2025년 6월 25일에 지원이 중단되었습니다.",
          "로컬 롤플레이에는 SillyTavern이나 RisuAI를 살펴보세요.",
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      { label: "빠른 답변", anchor: 'quick-answer' },
      { label: "Backyard AI는 어떤 앱이었나", anchor: 'what-is-backyard-ai' },
      { label: "로컬 모드 작동 방식", anchor: 'how-local-mode-works' },
      { label: "과거 클라우드 요금", anchor: 'backyard-cloud-pricing' },
      { label: "과거 지원 플랫폼", anchor: 'platforms' },
      { label: "대안 비교", anchor: 'vs-alternatives' },
      { label: "대신 쓸 도구", anchor: 'alternatives' },
      { label: "FAQ", anchor: 'faq' },
      { label: "결론", anchor: 'verdict' },
      { label: "출처", anchor: 'sources' },
      { label: "관련 글", anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: "핵심 요약",
        isTldr: true,
        items: [
          "Backyard AI(구 Faraday.dev)는 Windows와 Mac용 무료 비공개 소스 데스크톱 앱으로 AI 캐릭터 채팅과 롤플레이에 쓰였으며, 서비스가 종료되었습니다.",
          "로컬 모드는 계정 없이 모델을 내려받은 뒤 오프라인으로 작동했고, Fimbulvetr 10.7B 같은 롤플레이 파인튜닝 모델도 지원했습니다.",
          "Character Hub에는 사용자가 만든 수천 개의 캐릭터가 있었습니다.",
          "유료 Backyard Cloud 요금제는 더 큰 모델의 호스팅 추론을 제공했습니다.",
          "새로 시작한다면 SillyTavern이나 RisuAI를 사용하세요.",
        ],
      },
      whatIsBackyardAI: {
        id: 'what-is-backyard-ai',
        title: "Backyard AI는 어떤 앱이었나",
        snippetBlocks: [
          { type: 'one-sentence', text: "Backyard AI는 오픈소스 LLM을 로컬에서 실행해 캐릭터 채팅과 롤플레이를 하던 Windows·Mac용 비공개 소스 앱이었으며, 현재는 종료되었습니다." },
          { type: 'plain-terms', text: "모델 실행기, 채팅 화면, 준비된 캐릭터를 묶어 백엔드와 프런트엔드를 따로 연결할 필요가 없었습니다." },
        ],
        content: [
          "Backyard AI(구 Faraday.dev)는 백엔드와 프런트엔드를 직접 조립하고 싶지 않은 사람도 로컬 AI 캐릭터 채팅을 쉽게 쓰게 하는 것이 목표였습니다.",
          "앱은 무료였지만 비공개 소스였습니다. 로컬 모드에서는 모델을 내려받은 뒤 계정과 인터넷이 필요 없었습니다.",
          "Character Hub는 사용자가 만든 수천 개의 캐릭터와 페르소나를 담은 내장 라이브러리였습니다.",
        ],
      },
      howLocalModeWorks: {
        id: 'how-local-mode-works',
        title: "로컬 모드 작동 방식",
        content: [
          "로컬 모드는 무료 오프라인 사용 방식이었습니다. 앱을 설치하고 모델을 내려받으면 서버에 아무것도 보내지 않고 대화할 수 있었습니다.",
        ],
        items: [
          "**모델.** Llama, Mistral, Gemma 변형과 Fimbulvetr 10.7B 같은 롤플레이 모델을 포함한 엄선된 목록이었습니다.",
          "**캐릭터.** Character Hub의 카드를 고르거나 직접 작성했습니다.",
          "**고급 설정.** 로어북, 작가 노트, 컨텍스트 크기, 샘플러 설정, 문법을 로컬에서 사용할 수 있었습니다.",
        ],
      },
      backyardCloudPricing: {
        id: 'backyard-cloud-pricing',
        title: "과거 Backyard Cloud 요금",
        content: [
          "종료 전에는 선택형 유료 요금제로 호스팅 추론을 제공했습니다. 아래 가격은 2026년 9월 2일 backyard.ai에서 기록한 것으로 지금은 제공되지 않습니다.",
        ],
        columns: ["요금제", "과거 가격", "포함 내용"],
        rows: [
          { "요금제": "Free", "과거 가격": "월 0달러", "포함 내용": "하루 메시지 수 제한" },
          { "요금제": "Standard", "과거 가격": "월 7달러", "포함 내용": "8B–13B 모델 메시지 무제한" },
          { "요금제": "Advanced", "과거 가격": "월 18달러", "포함 내용": "더 긴 컨텍스트와 모델 추가" },
          { "요금제": "Pro", "과거 가격": "월 35달러", "포함 내용": "70B급 모델 추가" },
        ],
      },
      platforms: {
        id: 'platforms',
        title: "과거 지원 플랫폼",
        columns: ["플랫폼", "제공 내용"],
        rows: [
          { "플랫폼": "Windows", "제공 내용": "데스크톱 설치 파일, GPU 또는 CPU 추론" },
          { "플랫폼": "Mac", "제공 내용": "Apple Silicon용 네이티브 앱" },
          { "플랫폼": "모바일·웹", "제공 내용": "Backyard Cloud 요금제로 클라우드 이용만" },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: "대안 비교",
        columns: ["앱", "적합한 용도", "설치 난이도", "소스"],
        rows: [
          { "앱": "[backyard.ai](https://backyard.ai) (서비스 종료)", "적합한 용도": "간단한 캐릭터 채팅(종료 전)", "설치 난이도": "최소", "소스": "비공개" },
          { "앱": "[SillyTavern](https://github.com/SillyTavern/SillyTavern)", "적합한 용도": "커스터마이징과 그룹 채팅", "설치 난이도": "높음", "소스": "오픈소스" },
          { "앱": "[RisuAI](https://risuai.net)", "적합한 용도": "가벼운 롤플레이 UI", "설치 난이도": "보통", "소스": "오픈소스" },
          { "앱": "[Loci AI](https://lociai.app)", "적합한 용도": "기기 내 범용 채팅", "설치 난이도": "최소", "소스": "비공개" },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: "대신 쓸 도구",
        items: [
          "그룹 채팅과 세밀한 프롬프트 제어가 필요하면 **[SillyTavern](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)**. koboldcpp나 Ollama 같은 별도 백엔드가 필요합니다.",
          "더 가벼운 롤플레이 UI를 원하면 **RisuAI**. 역시 연결된 백엔드가 필요합니다.",
          "롤플레이 기능보다 기기 내 범용 채팅이 필요하면 **Loci AI**.",
        ],
      },
      faq: {
        id: 'faq',
        title: "자주 묻는 질문",
        faqs: [
          { q: "Backyard AI를 아직 사용할 수 있나요?", a: "⚠️ **Backyard AI는 서비스를 종료했습니다. 새로 설치할 대상으로 선택하지 마세요.** 회사는 [2025년 6월 25일 데스크톱 앱 지원을 중단](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)했고, [공식 문서](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)는 2026년 11월 6일 전에 데이터를 내려받으라고 안내했으며, [backyard.ai](https://backyard.ai/)는 그 기간이 끝났다고 밝힙니다. 아래 리뷰는 종료 전의 제품을 설명합니다." },
          { q: "Backyard AI의 이전 이름은 무엇이었나요?", a: "이전에는 Faraday.dev였습니다." },
          { q: "Backyard AI는 오픈소스였나요?", a: "아니요. 비공개 소스였습니다. SillyTavern, RisuAI, Agnai는 프런트엔드 코드를 공개합니다." },
          { q: "Character Hub는 무엇이었나요?", a: "사용자가 만든 수천 개의 AI 캐릭터를 담은 내장 라이브러리로, 로컬에 내려받은 모델과 함께 썼습니다." },
          { q: "대신 무엇을 쓸 수 있나요?", a: "로컬 롤플레이에는 SillyTavern이나 RisuAI입니다. [롤플레이 프런트엔드 비교](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)를 참고하세요." },
        ],
      },
      verdict: {
        id: 'verdict',
        title: "결론",
        content: "⚠️ **Backyard AI는 서비스를 종료했습니다. 새로 설치할 대상으로 선택하지 마세요.** 회사는 [2025년 6월 25일 데스크톱 앱 지원을 중단](https://web.archive.org/web/20251107235432/https://backyard.ai/changelog)했고, [공식 문서](https://web.archive.org/web/20250108232037/https://backyard.ai/docs)는 2026년 11월 6일 전에 데이터를 내려받으라고 안내했으며, [backyard.ai](https://backyard.ai/)는 그 기간이 끝났다고 밝힙니다. 아래 리뷰는 종료 전의 제품을 설명합니다.",
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Backyard AI 공식 사이트](https://backyard.ai) — 공식 사이트의 서비스 종료 안내.',
          '[Backyard AI 문서 — 시작 가이드](https://backyard.ai/docs/start-guide/overview) — 설정, 모델 선택, 기능 개요.',
          '[Hugging Face의 Backyard AI 모델](https://huggingface.co/backyardai) — 앱과 함께 사용하도록 배포된 GGUF 모델 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[Rin Chat 리뷰](/ko/power-local-llm/rin-chat-review) — SillyTavern 캐릭터 카드를 열고 게임 마스터용 주사위를 더한 Windows·Linux용 무료 비공개 소스 데스크톱 앱입니다.',
          '[SillyTavern 대 Agnai 대 RisuAI: 최고의 롤플레이 프런트엔드](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 오픈소스이며 설정 자유도가 더 높은 대안. 백엔드/프런트엔드 전체 비교.',
          '[검열 없는 로컬 LLM 창작 글쓰기: 윤리, 합법성, 모범 사례](/ko/power-local-llm/uncensored-local-llm-creative-writing-ethics) — 모든 로컬 롤플레이 프런트엔드에 적용되는 모델 수준 가이드.',
          '[소설가를 위한 로컬 LLM 프롬프트](/ko/power-local-llm/local-llm-prompts-for-fiction-writers) — 캐릭터 목소리와 서사적 일관성을 위한 프롬프트 구조.',
          '[2026년 창작 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing) — 롤플레이 프런트엔드에서 무엇을 실행할지 고르기 위한 모델 수준 비교.',
          '[Loci AI 리뷰: iPhone, Android, iPad, Mac, Windows용 오프라인 AI](/ko/power-local-llm/loci-ai-review-offline-local-ai) — 비교를 위한 범용(롤플레이 특화가 아닌) 온디바이스 채팅 앱.',
          '[2026년 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 모든 플랫폼을 아우르는 포괄적인 앱 및 도구 디렉터리.',
        ],
      },
    },
  },
}
