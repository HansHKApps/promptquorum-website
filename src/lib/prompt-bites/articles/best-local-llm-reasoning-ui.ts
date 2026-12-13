import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-en.webp',
    title: 'Best Local LLM UI for Viewing Reasoning Tokens in 2026',
    seoTitle: "Best Local LLM UI for Viewing Reasoning Tokens (2026)",
    metaDescription: 'Compare Open WebUI, LM Studio, SillyTavern, Jan, and LibreChat for viewing local LLM reasoning tokens, plus what to check before choosing one.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: 'Developers picking a local chat UI that displays reasoning-model chain-of-thought output',
    affiliateDisclosure: true,
    affiliatePage: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Open WebUI is our pick for viewing reasoning tokens from local models: it shows a model's thinking in a collapsible \"Thought\" block above the final answer and works with Ollama and OpenAI-compatible backends.</strong> LM Studio is the simpler choice if you want a desktop app with model downloads built in instead of a self-hosted browser app. What you see still depends on the model and its output format, so test the model you plan to use.",
    quickAnswerTop: {
      en: {
        question: 'Which local LLM UI shows reasoning tokens best?',
        answer: "Open WebUI shows reasoning in a collapsible Thought block and integrates natively with Ollama. LM Studio is the simpler desktop app, with thinking controls for supported models. SillyTavern suits prompt and character work, Jan is an open-source desktop alternative to LM Studio, and LibreChat fits developers who run several model providers.",
        bullets: [
          "Open WebUI shows model thinking in a collapsible \"Thought\" block and connects natively to Ollama; it is source-available under its own license",
          "LM Studio offers thinking controls for supported models and is free to use at home and at work",
          'Reasoning-token format is not standardized — a UI needs specific parsing support for the tags your chosen model actually emits',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Overall pick: Open WebUI, with a collapsible reasoning display, native Ollama support and self-hosting",
          'Beginner pick: LM Studio — free desktop app with automatic thinking-mode detection for catalog models',
          'Advanced prompting pick: SillyTavern — deep prompt and character control across many backends, not reasoning-display-focused',
          "Lightweight pick: Jan, an open-source (Apache 2.0) desktop app",
          "Developer pick: LibreChat, a self-hosted chat platform for several model providers",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "Open WebUI is our pick for viewing reasoning tokens from local models, with LM Studio as the simpler beginner alternative." },
          { type: 'plain-terms', text: 'In plain terms: pick a chat app that clearly shows the model\'s "thinking" separately from its final answer, instead of mixing them into one block of text.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Local LLM UIs for Viewing Reasoning Tokens',
        content: [
          '<strong>Open WebUI, LM Studio, SillyTavern, Jan, and LibreChat are the strongest local LLM interfaces for working with reasoning-model output.</strong> Each parses chain-of-thought differently, and no two handle every model\'s tag format identically — the right pick depends on whether you want a self-hosted browser app, the simplest desktop setup, deep prompt control, a lightweight alternative, or developer-grade flexibility across providers.',
          "<strong>Open WebUI</strong> is a self-hosted, browser-based interface built around Ollama that also connects to OpenAI-compatible APIs. It reads reasoning from a separate field or from tags such as &lt;think&gt; and shows it in a collapsible \"Thought\" block ([documentation](https://docs.openwebui.com/features/models/reasoning-models)). Its [license](https://github.com/open-webui/open-webui/blob/main/LICENSE) is source-available, not MIT: it restricts removing the Open WebUI branding, with exceptions such as small deployments. Latest release: [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0), December 7, 2026. Limitation: setup takes more work than a desktop app, typically Docker or Python plus a backend. Best for: self-hosting, access from several devices and Ollama setups.",
          "<strong>LM Studio</strong> is a desktop app for Windows, macOS and Linux that combines model search, download and chat. For supported models it shows a thinking control: some offer a simple on/off switch, others several reasoning-effort levels. LM Studio is closed source and [free to use at home and at work](https://lmstudio.ai/blog/free-for-work). Latest release: [0.4.31](https://lmstudio.ai/changelog/lmstudio), December 9, 2026. Limitation: the controls depend on the model, and files imported from elsewhere may not offer them. Best for: the shortest path from download to chat, with no server or Docker.",
          "<strong>SillyTavern</strong> (AGPL-3.0) is a highly configurable frontend built around prompt presets, character cards and lorebooks that connects to KoboldAI, Ollama, OpenAI-compatible APIs and many other backends. You can inspect reasoning output with it, but its strength is control over prompts and context. Latest release: [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1), November 19, 2026. Limitation: a steeper learning curve than a general chat app. Best for: prompt engineering and character-based workflows.",
          "<strong>Jan</strong> is a free, open-source (Apache 2.0) desktop app from Menlo Research. Its [changelog](https://www.jan.ai/changelog) for version 0.8.3 describes a combined timeline for reasoning and tool use. Whether reasoning displays cleanly still depends on the model's chat template. Latest release: [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8), October 28, 2026. Best for: people who want an open-source alternative to LM Studio with a similar desktop workflow.",
          "<strong>LibreChat</strong> (MIT license) is a self-hosted chat platform for several model providers, including local OpenAI-compatible backends. It has reasoning settings per provider; its \"thinkingDisplay\" option applies to Anthropic's Claude models, not to local ones. Latest release: [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9), November 17, 2026. Limitation: you configure a YAML file and run the service yourself. Best for: developers who use local and cloud providers side by side.",
          'Avoid relying on a UI\'s general marketing claims about reasoning support. Test the exact model, backend, and chat template you plan to use — a tool can parse one model\'s reasoning format perfectly and fail to recognize another\'s.',
          '<strong>Skip specialized reasoning-display tooling entirely</strong> if you only care about a model\'s final answer — any general-purpose local chat frontend works fine for that, and none of the tools above are necessary just to get an answer out of a reasoning model.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Try Open WebUI (free, self-hosted)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'Download LM Studio (free)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'Explore SillyTavern (free, open-source)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Download Jan (free, open-source)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'Explore LibreChat (free, self-hosted)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI vs. LM Studio',
        content: [
          '<strong>Both are free, but they target different setups.</strong> Open WebUI trades easy installation for self-hosted flexibility; LM Studio trades some of that flexibility for a single-installer desktop experience.',
        ],
        columns: ['Feature', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            'Feature': 'Reasoning display',
            'Open WebUI': 'Collapsible "Thought" block',
            'LM Studio': 'Auto toggle (catalog models)',
          },
          {
            'Feature': 'License / cost',
            'Open WebUI': "Open WebUI License, self-hosted",
            'LM Studio': "Closed source, free incl. work",
          },
          {
            'Feature': 'Setup',
            'Open WebUI': 'Docker/Python + a backend',
            'LM Studio': 'Single installer',
          },
          {
            'Feature': 'Ollama integration',
            'Open WebUI': 'Native',
            'LM Studio': 'Via local server / API',
          },
          {
            'Feature': 'Access',
            'Open WebUI': 'Browser, multi-device',
            'LM Studio': 'Desktop-first',
          },
          {
            'Feature': 'Best for',
            'Open WebUI': 'Self-hosting, power users',
            'LM Studio': 'Beginners, fastest setup',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'What to Check Before Buying Hardware for Reasoning Models',
        content: [
          'Reasoning models generate extra "thinking" tokens before their final answer, which means more total tokens per response than a non-reasoning model — that increases both response time and memory pressure. The UI is only one part of a usable reasoning setup; the hardware underneath it matters just as much.',
          'For a dedicated always-on setup, see our full guide: [Best Mini PC for an Always-On Ollama Server](/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**RAM or unified memory**: more memory lets you run larger quantized models without swapping to disk.',
          '**GPU VRAM or Apple Silicon memory bandwidth**: this determines how fast the extra reasoning tokens actually generate, not just whether a model loads at all.',
          '**Storage**: reasoning-capable models are not smaller than their non-reasoning counterparts — budget the same multi-gigabyte-per-model storage.',
          '**Sustained cooling**: a long reasoning pass keeps a laptop or mini PC under load longer than a typical short response, which matters more for thermal throttling than burst performance does.',
          '**Context length**: long conversations plus verbose reasoning output both consume the same context window — budget more headroom than you would for a non-reasoning model.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Check Mac Mini M6 price on Amazon',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'How to Test Reasoning Display Before Committing to a UI',
        content: [
          'Test the same model and prompt across each candidate UI. This isolates UI behavior from model behavior, since a model that reasons well can still be poorly parsed by one particular frontend.',
        ],
        items: [
          '1. Install or launch the frontend and connect it to the same local backend — Ollama, or an OpenAI-compatible local server — you plan to use elsewhere.',
          '2. Load the same reasoning-capable model in every UI you are testing, rather than comparing different models across tools.',
          '3. Ask a multi-step question, such as comparing two technical configurations, that forces the model to reason before answering.',
          '4. Check whether the reasoning output is visually separated from the final answer, not just present somewhere in the response.',
          '5. Confirm the reasoning section can actually be expanded and collapsed, not just visually distinct by color or indentation.',
          '6. Test whether reasoning mode can be turned off for that same model, if you also want a fast-path option for simple questions.',
          '7. Repeat the test in a fresh conversation — some UIs behave differently on the first message of a session than on later ones.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Our Verdict',
        content: [
          'Open WebUI is the strongest overall pick for viewing local LLM reasoning tokens — its collapsible reasoning display, native Ollama integration, and browser access cover the widest range of setups. LM Studio is the better choice if you want the fastest path from download to chat without running a server. SillyTavern is worth it only if prompt and character control matter more to you than a clean reasoning-display experience out of the box, and LibreChat is the developer-oriented option once you are running multiple model providers side by side.',
          'Whichever you pick, the deciding factor stays the same: test the specific model, backend, and chat template you actually plan to use, since reasoning-token format is not standardized across models.',
        ],
      },
      faq: {
        id: 'faq',
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: 'Do all local reasoning models output chain-of-thought in the same format?',
            a: 'No — the delimiter tokens or tags used to mark reasoning content vary by model family. A UI needs specific parsing logic for each format it supports, which is why not every frontend handles every reasoning model\'s output equally well.',
          },
          {
            q: 'Does viewing reasoning tokens slow down inference?',
            a: 'No — the reasoning tokens are generated as part of normal inference regardless of whether the UI displays them. A reasoning-aware UI only changes how that already-generated content is presented, not how fast it\'s produced.',
          },
          {
            q: 'Can I use a general-purpose chat UI with a reasoning model even without reasoning-token support?',
            a: 'Yes — it will still work and produce answers, but the reasoning content will either appear as part of the plain response text or be handled inconsistently, rather than being clearly separated for easy inspection.',
          },
          {
            q: 'Is reasoning-token display useful for anything beyond curiosity?',
            a: 'Yes — it\'s genuinely useful for debugging unexpected answers, verifying a model considered the correct constraints before responding, and building trust in a model\'s output for tasks where the reasoning process matters as much as the final answer.',
          },
          {
            q: 'Is Open WebUI better than LM Studio?',
            a: 'Neither is universally better. Open WebUI is more flexible for self-hosting, browser access, and Ollama-based deployments; LM Studio is easier to install and better suited to a single-user desktop workflow with no server to manage.',
          },
          {
            q: 'Should reasoning mode always stay enabled?',
            a: 'No — reasoning is most useful for harder coding, math, planning, and analytical tasks. For simple questions, disabling it, where the model supports a toggle, reduces latency and unnecessary token usage.',
          },
        {"q":"Which local reasoning models can I use with these UIs?","a":"Common examples are Qwen3, DeepSeek-R1 and GPT-OSS, which [Ollama's thinking documentation](https://docs.ollama.com/capabilities/thinking) uses to show how reasoning is returned separately from the answer. Which one fits depends mainly on your RAM or VRAM."},
        {"q":"How do I change the reasoning effort or turn thinking off?","a":"In Open WebUI, open Advanced Params and set \"think (Ollama)\" to true, false or a level such as low, medium or high ([documentation](https://docs.openwebui.com/features/models/reasoning-models)). In LM Studio, use the thinking control shown for the model. Not every model supports every level."},
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Best Frontend for Ollama](/prompt-bites/best-frontend-for-ollama) — a broader frontend comparison beyond reasoning display',
          '[Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio) — command-line vs. desktop-app tradeoffs',
          '[Best Mini PC for an Always-On Ollama Server](/prompt-bites/best-mini-pc-for-ollama-server-always-on) — hardware for running reasoning models locally',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-de.webp',
    title: 'Beste lokale LLM-Oberfläche für Reasoning-Token 2026',
    seoTitle: "Beste lokale LLM-Oberfläche für Reasoning-Token (2026)",
    metaDescription: 'Vergleich von Open WebUI, LM Studio, SillyTavern, Jan und LibreChat zur Anzeige lokaler LLM-Reasoning-Token — plus worauf Sie vor der Wahl achten sollten.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die eine lokale Chat-Oberfläche auswählen, die die Chain-of-Thought-Ausgabe eines Reasoning-Modells anzeigt',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Open WebUI ist unsere Wahl, um Reasoning-Token lokaler Modelle zu sehen: Es zeigt das Nachdenken in einem einklappbaren „Thought“-Block über der Antwort und arbeitet mit Ollama und OpenAI-kompatiblen Backends.</strong> LM Studio ist die einfachere Wahl, wenn Sie statt einer selbst gehosteten Browser-App eine Desktop-App mit integriertem Modell-Download möchten. Was Sie sehen, hängt weiterhin vom Modell und seinem Ausgabeformat ab, testen Sie also das Modell, das Sie nutzen wollen.",
    quickAnswerTop: {
      de: {
        question: 'Welche lokale LLM-Oberfläche zeigt Reasoning-Token am besten an?',
        answer: "Open WebUI zeigt das Reasoning in einem einklappbaren Thought-Block und bindet Ollama nativ ein. LM Studio ist die einfachere Desktop-App mit Thinking-Steuerung für unterstützte Modelle. SillyTavern eignet sich für Prompt- und Charakterarbeit, Jan ist eine Open-Source-Alternative zu LM Studio, und LibreChat passt zu Entwicklern mit mehreren Modellanbietern.",
        bullets: [
          "Open WebUI zeigt das Nachdenken des Modells in einem einklappbaren „Thought“-Block und bindet Ollama nativ ein; der Quellcode steht unter eigener Lizenz",
          "LM Studio bietet Thinking-Steuerung für unterstützte Modelle und ist privat wie beruflich kostenlos",
          'Das Reasoning-Token-Format ist nicht standardisiert — eine Oberfläche braucht gezielte Parsing-Unterstützung für die Tags, die Ihr gewähltes Modell tatsächlich ausgibt',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Gesamtsieger: Open WebUI mit einklappbarer Reasoning-Anzeige, nativer Ollama-Anbindung und Self-Hosting",
          'Einsteiger-Pick: LM Studio — kostenlose Desktop-App mit automatischer Thinking-Modus-Erkennung für Katalog-Modelle',
          'Fortgeschrittene-Prompt-Pick: SillyTavern — tiefe Prompt- und Charaktersteuerung über viele Backends, nicht auf Reasoning-Anzeige fokussiert',
          "Schlanke Alternative: Jan, eine Open-Source-Desktop-App (Apache 2.0)",
          "Für Entwickler: LibreChat, eine selbst gehostete Chat-Plattform für mehrere Modellanbieter",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "Open WebUI ist unsere Wahl für die Anzeige von Reasoning-Token lokaler Modelle, LM Studio die einfachere Alternative für Einsteiger." },
          { type: 'plain-terms', text: 'Einfach gesagt: Wählen Sie eine Chat-App, die das „Denken" des Modells klar getrennt von seiner endgültigen Antwort zeigt, statt beides in einem Textblock zu vermischen.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste lokale LLM-Oberflächen für Reasoning-Token',
        content: [
          '<strong>Open WebUI, LM Studio, SillyTavern, Jan und LibreChat sind die stärksten lokalen LLM-Oberflächen im Umgang mit Reasoning-Modell-Ausgaben.</strong> Jede wertet Chain-of-Thought unterschiedlich aus, und keine zwei behandeln das Tag-Format jedes Modells identisch — die richtige Wahl hängt davon ab, ob Sie eine self-hostbare Browser-App, die einfachste Desktop-Einrichtung, tiefe Prompt-Kontrolle, eine schlanke Alternative oder entwicklergerechte Flexibilität über mehrere Anbieter hinweg möchten.',
          "<strong>Open WebUI</strong> ist eine selbst gehostete Browser-Oberfläche rund um Ollama, die sich auch mit OpenAI-kompatiblen APIs verbindet. Sie liest das Reasoning aus einem eigenen Feld oder aus Tags wie &lt;think&gt; und zeigt es in einem einklappbaren „Thought“-Block ([Dokumentation](https://docs.openwebui.com/features/models/reasoning-models)). Die [Lizenz](https://github.com/open-webui/open-webui/blob/main/LICENSE) ist quelloffen einsehbar, aber nicht MIT: Sie beschränkt das Entfernen des Open-WebUI-Brandings, mit Ausnahmen etwa für kleine Installationen. Neueste Version: [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0) vom 7. Dezember 2026. Einschränkung: Die Einrichtung ist aufwendiger als bei einer Desktop-App, meist Docker oder Python plus Backend. Geeignet für: Self-Hosting, Zugriff von mehreren Geräten und Ollama-Setups.",
          "<strong>LM Studio</strong> ist eine Desktop-App für Windows, macOS und Linux, die Modellsuche, Download und Chat bündelt. Für unterstützte Modelle zeigt sie eine Thinking-Steuerung: manche mit Ein/Aus-Schalter, andere mit mehreren Reasoning-Effort-Stufen. LM Studio ist nicht quelloffen und [privat wie beruflich kostenlos](https://lmstudio.ai/blog/free-for-work). Neueste Version: [0.4.31](https://lmstudio.ai/changelog/lmstudio) vom 9. Dezember 2026. Einschränkung: Die Steuerung hängt vom Modell ab, extern importierte Dateien bieten sie womöglich nicht. Geeignet für: den kürzesten Weg vom Download zum Chat ohne Server oder Docker.",
          "<strong>SillyTavern</strong> (AGPL-3.0) ist eine sehr konfigurierbare Oberfläche rund um Prompt-Presets, Charakterkarten und Lorebooks, die sich mit KoboldAI, Ollama, OpenAI-kompatiblen APIs und vielen weiteren Backends verbindet. Reasoning-Ausgaben lassen sich damit prüfen, die Stärke liegt aber in der Kontrolle über Prompts und Kontext. Neueste Version: [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1) vom 19. November 2026. Einschränkung: steilere Lernkurve als eine allgemeine Chat-App. Geeignet für: Prompt Engineering und charakterbasierte Workflows.",
          "<strong>Jan</strong> ist eine kostenlose Open-Source-Desktop-App (Apache 2.0) von Menlo Research. Das [Changelog](https://www.jan.ai/changelog) zu Version 0.8.3 beschreibt eine gemeinsame Zeitleiste für Reasoning und Tool-Nutzung. Ob das Reasoning sauber angezeigt wird, hängt weiterhin vom Chat-Template des Modells ab. Neueste Version: [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8) vom 28. Oktober 2026. Geeignet für: alle, die eine Open-Source-Alternative zu LM Studio mit ähnlichem Desktop-Workflow suchen.",
          "<strong>LibreChat</strong> (MIT-Lizenz) ist eine selbst gehostete Chat-Plattform für mehrere Modellanbieter, auch für lokale OpenAI-kompatible Backends. Sie bietet Reasoning-Einstellungen je Anbieter; die Option „thinkingDisplay“ gilt für Claude-Modelle von Anthropic, nicht für lokale. Neueste Version: [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9) vom 17. November 2026. Einschränkung: Sie pflegen eine YAML-Datei und betreiben den Dienst selbst. Geeignet für: Entwickler, die lokale und Cloud-Anbieter parallel nutzen.",
          'Verlassen Sie sich nicht auf allgemeine Marketingaussagen einer Oberfläche zur Reasoning-Unterstützung. Testen Sie das konkrete Modell, Backend und Chat-Template, das Sie einsetzen möchten — ein Tool kann das Reasoning-Format eines Modells perfekt auswerten und das eines anderen gar nicht erkennen.',
          '<strong>Verzichten Sie ganz auf spezialisierte Reasoning-Anzeige-Tools</strong>, wenn Sie sich nur für die endgültige Antwort eines Modells interessieren — dafür reicht jede allgemeine lokale Chat-Oberfläche, und keines der oben genannten Tools ist notwendig, um überhaupt eine Antwort aus einem Reasoning-Modell zu bekommen.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Open WebUI testen (kostenlos, self-hosted)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'LM Studio herunterladen (kostenlos)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'SillyTavern entdecken (kostenlos, Open Source)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Jan herunterladen (kostenlos, Open Source)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'LibreChat entdecken (kostenlos, self-hosted)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI vs. LM Studio',
        content: [
          '<strong>Beide sind kostenlos, richten sich aber an unterschiedliche Setups.</strong> Open WebUI tauscht einfache Installation gegen self-hostbare Flexibilität; LM Studio tauscht einen Teil dieser Flexibilität gegen ein Desktop-Erlebnis mit einem einzigen Installer.',
        ],
        columns: ['Merkmal', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            'Merkmal': 'Reasoning-Anzeige',
            'Open WebUI': 'Einklappbarer „Thought"-Block',
            'LM Studio': 'Auto-Umschalter (Katalog-Modelle)',
          },
          {
            'Merkmal': 'Lizenz / Kosten',
            'Open WebUI': "Open WebUI License, Self-Hosting",
            'LM Studio': "Proprietär, auch beruflich gratis",
          },
          {
            'Merkmal': 'Einrichtung',
            'Open WebUI': 'Docker/Python + Backend',
            'LM Studio': 'Ein einziger Installer',
          },
          {
            'Merkmal': 'Ollama-Integration',
            'Open WebUI': 'Nativ',
            'LM Studio': 'Über lokalen Server / API',
          },
          {
            'Merkmal': 'Zugriff',
            'Open WebUI': 'Browser, mehrere Geräte',
            'LM Studio': 'Desktop-first',
          },
          {
            'Merkmal': 'Geeignet für',
            'Open WebUI': 'Self-Hosting, Power-User',
            'LM Studio': 'Einsteiger, schnellste Einrichtung',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Worauf Sie vor dem Hardware-Kauf für Reasoning-Modelle achten sollten',
        content: [
          'Reasoning-Modelle erzeugen vor ihrer endgültigen Antwort zusätzliche „Denk"-Token, was insgesamt mehr Token pro Antwort bedeutet als bei einem Nicht-Reasoning-Modell — das erhöht sowohl die Antwortzeit als auch den Speicherbedarf. Die Oberfläche ist nur ein Teil eines nutzbaren Reasoning-Setups; die darunterliegende Hardware zählt ebenso.',
          'Für ein dediziertes Dauerbetrieb-Setup siehe unseren vollständigen Leitfaden: [Bester Mini-PC für einen dauerhaft laufenden Ollama-Server](/de/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**RAM oder Unified Memory**: Mehr Arbeitsspeicher erlaubt größere quantisierte Modelle, ohne auf die Festplatte auszulagern.',
          '**GPU-VRAM oder Speicherbandbreite bei Apple Silicon**: Das bestimmt, wie schnell die zusätzlichen Reasoning-Token tatsächlich erzeugt werden, nicht nur, ob ein Modell überhaupt lädt.',
          '**Speicherplatz**: Reasoning-fähige Modelle sind nicht kleiner als ihre Nicht-Reasoning-Pendants — kalkulieren Sie denselben mehrere Gigabyte großen Speicherbedarf pro Modell ein.',
          '**Dauerhafte Kühlung**: Ein langer Reasoning-Durchlauf hält einen Laptop oder Mini-PC länger unter Last als eine typische kurze Antwort — das ist relevanter für thermisches Throttling als für kurzzeitige Spitzenleistung.',
          '**Kontextlänge**: Lange Konversationen plus ausführliche Reasoning-Ausgaben verbrauchen beide dasselbe Kontextfenster — kalkulieren Sie mehr Puffer ein als bei einem Nicht-Reasoning-Modell.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Mac Mini M6 Preis auf Amazon.de prüfen',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'So testen Sie die Reasoning-Anzeige vor der Entscheidung für eine Oberfläche',
        content: [
          'Testen Sie dasselbe Modell und denselben Prompt in jeder infrage kommenden Oberfläche. So trennen Sie das Verhalten der Oberfläche vom Verhalten des Modells, denn ein Modell mit gutem Reasoning kann trotzdem von einem bestimmten Frontend schlecht ausgewertet werden.',
        ],
        items: [
          '1. Installieren oder starten Sie die Oberfläche und verbinden Sie sie mit demselben lokalen Backend — Ollama oder einem OpenAI-kompatiblen lokalen Server —, das Sie auch sonst verwenden möchten.',
          '2. Laden Sie in jeder getesteten Oberfläche dasselbe reasoning-fähige Modell, statt unterschiedliche Modelle über die Tools hinweg zu vergleichen.',
          '3. Stellen Sie eine mehrstufige Frage, etwa den Vergleich zweier technischer Konfigurationen, die das Modell zum Nachdenken vor der Antwort zwingt.',
          '4. Prüfen Sie, ob die Reasoning-Ausgabe visuell von der endgültigen Antwort getrennt ist, nicht nur irgendwo in der Antwort vorhanden ist.',
          '5. Bestätigen Sie, dass sich der Reasoning-Bereich tatsächlich auf- und zuklappen lässt, und nicht nur farblich oder durch Einrückung abgesetzt ist.',
          '6. Testen Sie, ob sich der Reasoning-Modus für dasselbe Modell abschalten lässt, falls Sie für einfache Fragen auch eine schnellere Option möchten.',
          '7. Wiederholen Sie den Test in einer neuen Konversation — manche Oberflächen verhalten sich bei der ersten Nachricht einer Sitzung anders als bei späteren.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Unser Fazit',
        content: [
          'Open WebUI ist die stärkste Gesamtwahl zur Anzeige lokaler LLM-Reasoning-Token — die einklappbare Reasoning-Anzeige, native Ollama-Integration und der Browserzugriff decken die breiteste Palette an Setups ab. LM Studio ist die bessere Wahl, wenn Sie den schnellsten Weg vom Download zum Chat ohne Server-Betrieb suchen. SillyTavern lohnt sich nur, wenn Ihnen Prompt- und Charaktersteuerung wichtiger sind als eine von Haus aus saubere Reasoning-Anzeige, und LibreChat ist die entwicklerorientierte Option, sobald Sie mehrere Modellanbieter parallel betreiben.',
          'Für welches Tool Sie sich auch entscheiden — das entscheidende Kriterium bleibt gleich: Testen Sie das konkrete Modell, Backend und Chat-Template, das Sie tatsächlich einsetzen möchten, denn das Reasoning-Token-Format ist zwischen Modellen nicht standardisiert.',
        ],
      },
      faq: {
        id: 'faq',
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: 'Geben alle lokalen Reasoning-Modelle Chain-of-Thought im selben Format aus?',
            a: 'Nein — die Trenn-Token oder Tags, mit denen Reasoning-Inhalte markiert werden, unterscheiden sich je nach Modellfamilie. Eine Oberfläche braucht für jedes unterstützte Format eine eigene Parsing-Logik, weshalb nicht jedes Frontend die Ausgabe jedes Reasoning-Modells gleich gut handhabt.',
          },
          {
            q: 'Verlangsamt die Anzeige von Reasoning-Token die Inferenz?',
            a: 'Nein — die Reasoning-Token entstehen als Teil der normalen Inferenz, unabhängig davon, ob die Oberfläche sie anzeigt. Eine reasoning-fähige Oberfläche ändert nur die Darstellung des bereits erzeugten Inhalts, nicht die Geschwindigkeit der Erzeugung.',
          },
          {
            q: 'Kann ich eine allgemeine Chat-Oberfläche mit einem Reasoning-Modell nutzen, auch ohne Reasoning-Token-Unterstützung?',
            a: 'Ja — sie funktioniert weiterhin und liefert Antworten, aber der Reasoning-Inhalt erscheint entweder als Teil des normalen Antworttexts oder wird uneinheitlich behandelt, statt klar getrennt und leicht überprüfbar zu sein.',
          },
          {
            q: 'Ist die Anzeige von Reasoning-Token über reine Neugier hinaus nützlich?',
            a: 'Ja — sie ist wirklich nützlich zum Debuggen unerwarteter Antworten, zum Überprüfen, ob ein Modell vor der Antwort die richtigen Randbedingungen berücksichtigt hat, und zum Aufbau von Vertrauen in die Ausgabe eines Modells bei Aufgaben, bei denen der Denkprozess ebenso zählt wie die endgültige Antwort.',
          },
          {
            q: 'Ist Open WebUI besser als LM Studio?',
            a: 'Keines der beiden ist universell besser. Open WebUI ist flexibler für Self-Hosting, Browserzugriff und Ollama-basierte Deployments; LM Studio ist einfacher zu installieren und besser für einen Einzelplatz-Desktop-Workflow ohne Serverbetrieb geeignet.',
          },
          {
            q: 'Sollte der Reasoning-Modus immer aktiv bleiben?',
            a: 'Nein — Reasoning ist am nützlichsten bei anspruchsvollem Coding, Mathematik, Planung und analytischen Aufgaben. Bei einfachen Fragen reduziert das Deaktivieren, sofern das Modell einen Umschalter unterstützt, Latenz und unnötigen Token-Verbrauch.',
          },
        {"q":"Welche lokalen Reasoning-Modelle kann ich mit diesen Oberflächen nutzen?","a":"Gängige Beispiele sind Qwen3, DeepSeek-R1 und GPT-OSS; an ihnen zeigt [Ollamas Thinking-Dokumentation](https://docs.ollama.com/capabilities/thinking), wie das Reasoning getrennt von der Antwort zurückkommt. Welches passt, hängt vor allem von Ihrem RAM oder VRAM ab."},
        {"q":"Wie ändere ich den Reasoning-Aufwand oder schalte das Denken ab?","a":"In Open WebUI öffnen Sie die Advanced Params und setzen „think (Ollama)“ auf true, false oder eine Stufe wie low, medium oder high ([Dokumentation](https://docs.openwebui.com/features/models/reasoning-models)). In LM Studio nutzen Sie die beim Modell angezeigte Thinking-Steuerung. Nicht jedes Modell unterstützt jede Stufe."},
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Bestes Frontend für Ollama](/de/prompt-bites/best-frontend-for-ollama) — ein breiterer Frontend-Vergleich über die Reasoning-Anzeige hinaus',
          '[Ollama vs. LM Studio](/de/prompt-bites/ollama-vs-lm-studio) — Kommandozeile vs. Desktop-App im Vergleich',
          '[Bester Mini-PC für einen dauerhaft laufenden Ollama-Server](/de/prompt-bites/best-mini-pc-for-ollama-server-always-on) — Hardware für den lokalen Betrieb von Reasoning-Modellen',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-fr.webp',
    title: 'Meilleure interface LLM locale pour les tokens de raisonnement en 2026',
    seoTitle: 'Meilleure UI LLM locale pour raisonnement (2026)',
    metaDescription: "Comparatif Open WebUI, LM Studio, SillyTavern, Jan et LibreChat pour voir les tokens de raisonnement d'un LLM local, et quoi vérifier avant de choisir.",
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs choisissant une interface de chat locale affichant la sortie de raisonnement (chain-of-thought) d\'un modèle de raisonnement',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Open WebUI est notre choix pour voir les tokens de raisonnement des modèles locaux : la réflexion s’affiche dans un bloc « Thought » repliable au-dessus de la réponse, avec Ollama et les backends compatibles OpenAI.</strong> LM Studio est plus simple si vous préférez une application de bureau avec téléchargement de modèles intégré à une application web auto-hébergée. L’affichage dépend toujours du modèle : testez celui que vous comptez utiliser.",
    quickAnswerTop: {
      fr: {
        question: 'Quelle interface LLM locale affiche le mieux les tokens de raisonnement ?',
        answer: "Open WebUI affiche le raisonnement dans un bloc Thought repliable et s’intègre nativement à Ollama. LM Studio est l’application de bureau plus simple, avec un réglage de réflexion pour les modèles compatibles. SillyTavern convient au travail sur les prompts et personnages, Jan est une alternative open source à LM Studio, et LibreChat vise les développeurs utilisant plusieurs fournisseurs.",
        bullets: [
          "Open WebUI affiche la réflexion dans un bloc « Thought » repliable et se connecte nativement à Ollama ; son code est disponible sous sa propre licence",
          "LM Studio propose un réglage de réflexion pour les modèles compatibles et est gratuit à la maison comme au travail",
          'Le format des tokens de raisonnement n\'est pas standardisé — une interface a besoin d\'une prise en charge spécifique pour les balises que votre modèle choisi émet réellement',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Choix global : Open WebUI, avec raisonnement repliable, intégration Ollama native et auto-hébergement",
          'Choix débutant : LM Studio — application de bureau gratuite avec détection automatique du mode réflexion pour les modèles du catalogue',
          'Choix prompt avancé : SillyTavern — contrôle poussé des prompts et personnages sur de nombreux backends, pas axé sur l\'affichage du raisonnement',
          "Alternative légère : Jan, application de bureau open source (Apache 2.0)",
          "Pour les développeurs : LibreChat, plateforme de chat auto-hébergée multi-fournisseurs",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "Open WebUI est notre choix pour voir le raisonnement des modèles locaux, LM Studio l’alternative plus simple pour débuter." },
          { type: 'plain-terms', text: 'En clair : choisissez une appli de chat qui montre clairement le « raisonnement » du modèle séparément de sa réponse finale, plutôt que de mélanger les deux dans un seul bloc de texte.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleures interfaces LLM locales pour les tokens de raisonnement',
        content: [
          '<strong>Open WebUI, LM Studio, SillyTavern, Jan et LibreChat sont les interfaces LLM locales les plus solides pour travailler avec la sortie des modèles de raisonnement.</strong> Chacune analyse la chaîne de raisonnement différemment, et deux d\'entre elles ne traitent jamais le format de balises de chaque modèle de façon identique — le bon choix dépend de si vous voulez une appli navigateur auto-hébergée, l\'installation de bureau la plus simple, un contrôle poussé des prompts, une alternative légère, ou une flexibilité de niveau développeur sur plusieurs fournisseurs.',
          "<strong>Open WebUI</strong> est une interface web auto-hébergée, pensée pour Ollama et compatible avec les API de type OpenAI. Elle lit le raisonnement dans un champ séparé ou dans des balises comme &lt;think&gt; et l’affiche dans un bloc « Thought » repliable ([documentation](https://docs.openwebui.com/features/models/reasoning-models)). Sa [licence](https://github.com/open-webui/open-webui/blob/main/LICENSE) laisse voir le code mais n’est pas MIT : elle limite le retrait de la marque Open WebUI, avec des exceptions pour les petits déploiements notamment. Dernière version : [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0), 7 décembre 2026. Limite : l’installation demande plus de travail qu’une application de bureau (Docker ou Python et un backend). Idéal pour : l’auto-hébergement et l’accès depuis plusieurs appareils.",
          "<strong>LM Studio</strong> est une application de bureau pour Windows, macOS et Linux qui réunit recherche, téléchargement et chat. Pour les modèles compatibles, elle affiche un réglage de réflexion : simple interrupteur pour certains, plusieurs niveaux d’effort pour d’autres. LM Studio est propriétaire et [gratuit à la maison comme au travail](https://lmstudio.ai/blog/free-for-work). Dernière version : [0.4.31](https://lmstudio.ai/changelog/lmstudio), 9 décembre 2026. Limite : le réglage dépend du modèle et peut manquer pour des fichiers importés. Idéal pour : passer vite du téléchargement au chat, sans serveur ni Docker.",
          "<strong>SillyTavern</strong> (AGPL-3.0) est une interface très configurable autour de préréglages de prompts, fiches de personnages et lorebooks, reliée à KoboldAI, Ollama, aux API compatibles OpenAI et à de nombreux autres backends. On peut y inspecter le raisonnement, mais sa force est le contrôle des prompts et du contexte. Dernière version : [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1), 19 novembre 2026. Limite : prise en main plus longue. Idéal pour : le prompt engineering et les usages à base de personnages.",
          "<strong>Jan</strong> est une application de bureau gratuite et open source (Apache 2.0) de Menlo Research. Le [journal des versions](https://www.jan.ai/changelog) de la 0.8.3 décrit une chronologie unique pour le raisonnement et les outils. La qualité d’affichage dépend toujours du gabarit de chat du modèle. Dernière version : [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8), 28 octobre 2026. Idéal pour : ceux qui veulent une alternative open source à LM Studio.",
          "<strong>LibreChat</strong> (licence MIT) est une plateforme de chat auto-hébergée pour plusieurs fournisseurs, y compris des backends locaux compatibles OpenAI. Elle propose des réglages de raisonnement par fournisseur ; l’option « thinkingDisplay » concerne les modèles Claude d’Anthropic, pas les modèles locaux. Dernière version : [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9), 17 novembre 2026. Limite : il faut configurer un fichier YAML et héberger le service. Idéal pour : les développeurs qui combinent local et cloud.",
          'Ne vous fiez pas aux affirmations marketing générales d\'une interface sur la prise en charge du raisonnement. Testez le modèle, le backend et le chat template exacts que vous comptez utiliser — un outil peut parfaitement analyser le format de raisonnement d\'un modèle et ne pas reconnaître celui d\'un autre.',
          '<strong>Passez complètement des outils spécialisés d\'affichage du raisonnement</strong> si seule la réponse finale d\'un modèle vous intéresse — n\'importe quel frontend de chat local généraliste convient très bien dans ce cas, et aucun des outils ci-dessus n\'est nécessaire pour simplement obtenir une réponse d\'un modèle de raisonnement.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Essayer Open WebUI (gratuit, auto-hébergé)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'Télécharger LM Studio (gratuit)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'Découvrir SillyTavern (gratuit, open source)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Télécharger Jan (gratuit, open source)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'Découvrir LibreChat (gratuit, auto-hébergé)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI vs. LM Studio',
        content: [
          '<strong>Les deux sont gratuits, mais ciblent des configurations différentes.</strong> Open WebUI échange une installation facile contre de la flexibilité auto-hébergée ; LM Studio échange une partie de cette flexibilité contre une expérience de bureau à installeur unique.',
        ],
        columns: ['Fonctionnalité', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            'Fonctionnalité': 'Affichage du raisonnement',
            'Open WebUI': 'Bloc « Thought » repliable',
            'LM Studio': 'Bascule auto (modèles catalogue)',
          },
          {
            'Fonctionnalité': 'Licence / coût',
            'Open WebUI': "Open WebUI License, auto-hébergé",
            'LM Studio': "Propriétaire, gratuit au travail",
          },
          {
            'Fonctionnalité': 'Installation',
            'Open WebUI': 'Docker/Python + un backend',
            'LM Studio': 'Un seul installeur',
          },
          {
            'Fonctionnalité': 'Intégration Ollama',
            'Open WebUI': 'Native',
            'LM Studio': 'Via serveur local / API',
          },
          {
            'Fonctionnalité': 'Accès',
            'Open WebUI': 'Navigateur, multi-appareils',
            'LM Studio': 'Bureau en priorité',
          },
          {
            'Fonctionnalité': 'Idéal pour',
            'Open WebUI': 'Auto-hébergement, power users',
            'LM Studio': 'Débutants, installation rapide',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Que vérifier avant d\'acheter du matériel pour des modèles de raisonnement',
        content: [
          'Les modèles de raisonnement génèrent des tokens de « réflexion » supplémentaires avant leur réponse finale, ce qui signifie plus de tokens au total par réponse qu\'un modèle sans raisonnement — cela augmente à la fois le temps de réponse et la pression sur la mémoire. L\'interface n\'est qu\'une partie d\'une configuration de raisonnement utilisable ; le matériel sous-jacent compte tout autant.',
          'Pour une configuration dédiée toujours allumée, consultez notre guide complet : [Meilleur mini PC pour un serveur Ollama en fonctionnement permanent](/fr/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**RAM ou mémoire unifiée** : plus de mémoire permet de faire tourner des modèles quantifiés plus grands sans basculer sur le disque.',
          '**VRAM GPU ou bande passante mémoire Apple Silicon** : c\'est ce qui détermine la vitesse réelle de génération des tokens de raisonnement supplémentaires, pas seulement si un modèle se charge.',
          '**Stockage** : les modèles capables de raisonnement ne sont pas plus petits que leurs équivalents sans raisonnement — prévoyez le même espace de plusieurs gigaoctets par modèle.',
          '**Refroidissement soutenu** : une longue session de raisonnement maintient un ordinateur portable ou un mini PC sous charge plus longtemps qu\'une réponse courte typique, ce qui compte davantage pour la limitation thermique que pour la performance en pointe.',
          '**Longueur de contexte** : les longues conversations et les sorties de raisonnement verbeuses consomment toutes deux la même fenêtre de contexte — prévoyez plus de marge que pour un modèle sans raisonnement.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Vérifier le prix du Mac Mini M6 sur Amazon.fr',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'Comment tester l\'affichage du raisonnement avant de choisir une interface',
        content: [
          'Testez le même modèle et le même prompt dans chaque interface candidate. Cela isole le comportement de l\'interface de celui du modèle, car un modèle qui raisonne bien peut quand même être mal analysé par un frontend en particulier.',
        ],
        items: [
          '1. Installez ou lancez l\'interface et connectez-la au même backend local — Ollama, ou un serveur local compatible OpenAI — que vous comptez utiliser ailleurs.',
          '2. Chargez le même modèle capable de raisonnement dans chaque interface testée, plutôt que de comparer des modèles différents entre les outils.',
          '3. Posez une question à plusieurs étapes, comme comparer deux configurations techniques, qui force le modèle à raisonner avant de répondre.',
          '4. Vérifiez si la sortie de raisonnement est visuellement séparée de la réponse finale, pas seulement présente quelque part dans la réponse.',
          '5. Confirmez que la section de raisonnement peut réellement être dépliée et repliée, pas seulement distincte par la couleur ou l\'indentation.',
          '6. Testez si le mode raisonnement peut être désactivé pour ce même modèle, si vous voulez aussi une option rapide pour les questions simples.',
          '7. Répétez le test dans une nouvelle conversation — certaines interfaces se comportent différemment au premier message d\'une session par rapport aux suivants.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Notre verdict',
        content: [
          'Open WebUI est le meilleur choix global pour visualiser les tokens de raisonnement d\'un LLM local — son affichage de raisonnement repliable, son intégration native à Ollama et son accès navigateur couvrent le plus large éventail de configurations. LM Studio est le meilleur choix si vous voulez le chemin le plus rapide du téléchargement au chat sans exploiter de serveur. SillyTavern ne vaut le détour que si le contrôle des prompts et des personnages compte plus pour vous qu\'un affichage de raisonnement épuré par défaut, et LibreChat est l\'option orientée développeur une fois que vous faites tourner plusieurs fournisseurs de modèles en parallèle.',
          'Quel que soit votre choix, le critère décisif reste le même : testez le modèle, le backend et le chat template exacts que vous comptez réellement utiliser, car le format des tokens de raisonnement n\'est pas standardisé d\'un modèle à l\'autre.',
        ],
      },
      faq: {
        id: 'faq',
        title: "Questions fréquentes",
        faqs: [
          {
            q: 'Tous les modèles de raisonnement locaux produisent-ils leur chaîne de raisonnement dans le même format ?',
            a: 'Non — les tokens ou balises de délimitation utilisés pour marquer le contenu de raisonnement varient selon la famille de modèles. Une interface a besoin d\'une logique d\'analyse spécifique pour chaque format qu\'elle prend en charge, ce qui explique pourquoi tous les frontends ne gèrent pas aussi bien la sortie de tous les modèles de raisonnement.',
          },
          {
            q: 'Le fait d\'afficher les tokens de raisonnement ralentit-il l\'inférence ?',
            a: 'Non — les tokens de raisonnement sont générés dans le cadre de l\'inférence normale, que l\'interface les affiche ou non. Une interface adaptée au raisonnement ne change que la façon dont ce contenu déjà généré est présenté, pas la vitesse à laquelle il est produit.',
          },
          {
            q: 'Puis-je utiliser une interface de chat généraliste avec un modèle de raisonnement même sans prise en charge des tokens de raisonnement ?',
            a: 'Oui — elle fonctionnera quand même et produira des réponses, mais le contenu de raisonnement apparaîtra soit comme faisant partie du texte de réponse ordinaire, soit sera géré de façon incohérente, plutôt que d\'être clairement séparé pour une inspection facile.',
          },
          {
            q: 'L\'affichage des tokens de raisonnement est-il utile au-delà de la simple curiosité ?',
            a: 'Oui — il est réellement utile pour déboguer des réponses inattendues, vérifier qu\'un modèle a pris en compte les bonnes contraintes avant de répondre, et instaurer la confiance dans la sortie d\'un modèle pour les tâches où le processus de raisonnement compte autant que la réponse finale.',
          },
          {
            q: 'Open WebUI est-il meilleur que LM Studio ?',
            a: 'Aucun des deux n\'est universellement meilleur. Open WebUI est plus flexible pour l\'auto-hébergement, l\'accès navigateur et les déploiements basés sur Ollama ; LM Studio est plus simple à installer et mieux adapté à un usage de bureau mono-utilisateur sans serveur à gérer.',
          },
          {
            q: 'Le mode raisonnement doit-il toujours rester activé ?',
            a: 'Non — le raisonnement est surtout utile pour le code complexe, les mathématiques, la planification et les tâches analytiques. Pour les questions simples, le désactiver, quand le modèle propose un bascule, réduit la latence et l\'usage inutile de tokens.',
          },
        {"q":"Quels modèles de raisonnement locaux utiliser avec ces interfaces ?","a":"Qwen3, DeepSeek-R1 et GPT-OSS sont des exemples courants ; la [documentation « thinking » d’Ollama](https://docs.ollama.com/capabilities/thinking) s’en sert pour montrer comment le raisonnement est renvoyé à part. Le choix dépend surtout de votre RAM ou VRAM."},
        {"q":"Comment régler l’effort de raisonnement ou désactiver la réflexion ?","a":"Dans Open WebUI, ouvrez les Advanced Params et réglez « think (Ollama) » sur true, false ou un niveau comme low, medium ou high ([documentation](https://docs.openwebui.com/features/models/reasoning-models)). Dans LM Studio, utilisez le réglage affiché pour le modèle. Tous les modèles n’acceptent pas tous les niveaux."},
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleur frontend pour Ollama](/fr/prompt-bites/best-frontend-for-ollama) — un comparatif de frontends plus large au-delà de l\'affichage du raisonnement',
          '[Ollama vs LM Studio](/fr/prompt-bites/ollama-vs-lm-studio) — ligne de commande contre application de bureau',
          '[Meilleur mini PC pour un serveur Ollama en fonctionnement permanent](/fr/prompt-bites/best-mini-pc-for-ollama-server-always-on) — le matériel pour faire tourner des modèles de raisonnement en local',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-ja.webp',
    title: '2026年版 ローカルLLM reasoningトークン表示に最適なUI',
    seoTitle: 'ローカルLLM reasoningトークン最適UI（2026年）',
    metaDescription: 'Open WebUI、LM Studio、SillyTavern、Jan、LibreChatを比較し、ローカルLLMのreasoningトークン表示に最適なUIと選定前の確認点を解説します。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: '推論モデルのchain-of-thought出力を表示するローカルチャットUIを選ぶ開発者',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>ローカルモデルの推論トークンを見るなら、私たちのおすすめはOpen WebUIです。思考内容を回答の上の折りたためる「Thought」ブロックに表示し、OllamaやOpenAI互換バックエンドで使えます。</strong>自分でホストするブラウザアプリより、モデルのダウンロード機能付きのデスクトップアプリがよい場合はLM Studioが手軽です。表示はモデルの出力形式にも左右されるため、使う予定のモデルで試してください。",
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMのreasoningトークンを最もうまく表示するUIはどれですか？',
        answer: "Open WebUIは推論を折りたためるThoughtブロックに表示し、Ollamaとネイティブに連携します。LM Studioは対応モデル向けの思考設定がある手軽なデスクトップアプリです。SillyTavernはプロンプトやキャラクター作業向き、JanはLM Studioに代わるオープンソース、LibreChatは複数プロバイダーを使う開発者向きです。",
        bullets: [
          "Open WebUIはモデルの思考を折りたためる「Thought」ブロックに表示し、Ollamaと直接連携します。独自ライセンスでソースを公開しています",
          "LM Studioは対応モデルに思考の設定があり、個人でも仕事でも無料で使えます",
          'reasoningトークンの形式は標準化されておらず、選んだモデルが実際に出力するタグに特化した解析サポートがUIに必要です',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "総合おすすめ：Open WebUI。推論の折りたたみ表示、Ollama連携、セルフホスト対応",
          '初心者向け：LM Studio — カタログモデルの思考モードを自動検出する無料デスクトップアプリ',
          '高度なプロンプト向け：SillyTavern — 多数のバックエンドにわたる深いプロンプト・キャラクター制御、reasoning表示に特化していない',
          "軽量な選択肢：Jan。オープンソース(Apache 2.0)のデスクトップアプリ",
          "開発者向け：LibreChat。複数のプロバイダーに対応するセルフホスト型チャット",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "ローカルモデルの推論表示ならOpen WebUIがおすすめで、初心者にはLM Studioが手軽です。" },
          { type: 'plain-terms', text: '簡単に言うと、モデルの「思考」を最終回答とはっきり分けて見せてくれるチャットアプリを選ぶということです。両方を1つのテキストブロックに混ぜて表示するアプリは避けましょう。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'reasoningトークン表示に最適なローカルLLM UI',
        content: [
          '<strong>Open WebUI、LM Studio、SillyTavern、Jan、LibreChatはreasoningモデルの出力を扱う上で最も優れたローカルLLMインターフェースです。</strong>それぞれchain-of-thoughtの解析方法が異なり、すべてのモデルのタグ形式を同じように扱えるツールは2つとありません。セルフホストのブラウザアプリ、最もシンプルなデスクトップ構成、深いプロンプト制御、軽量な代替、あるいは複数プロバイダーにわたる開発者向けの柔軟性のどれを求めるかによって最適解が変わります。',
          "<strong>Open WebUI</strong>はOllamaを中心とするセルフホスト型のブラウザUIで、OpenAI互換APIにも接続できます。推論を専用フィールドや&lt;think&gt;などのタグから読み取り、折りたためる「Thought」ブロックに表示します([ドキュメント](https://docs.openwebui.com/features/models/reasoning-models))。[ライセンス](https://github.com/open-webui/open-webui/blob/main/LICENSE)はソース公開型でMITではありません。小規模な利用などの例外を除き、Open WebUIのブランド表示の削除を制限しています。最新版は[v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)(2026年12月7日)です。弱点はDockerやPythonとバックエンドが必要で導入に手間がかかること。複数端末からの利用やOllama環境に向いています。",
          "<strong>LM Studio</strong>はWindows、macOS、Linux向けのデスクトップアプリで、モデルの検索、ダウンロード、チャットをまとめて行えます。対応モデルでは思考の設定が表示され、オン/オフのみのものと複数の推論レベルを選べるものがあります。非オープンソースで、[個人でも仕事でも無料](https://lmstudio.ai/blog/free-for-work)です。最新版は[0.4.31](https://lmstudio.ai/changelog/lmstudio)(2026年12月9日)です。弱点は設定がモデル次第で、外部から取り込んだファイルでは出ない場合があること。サーバーやDockerなしですぐ使いたい人向けです。",
          "<strong>SillyTavern</strong>(AGPL-3.0)は、プロンプトプリセット、キャラクターカード、ロアブックを中心とした設定の自由度が高いUIで、KoboldAI、Ollama、OpenAI互換APIなど多くのバックエンドに接続できます。推論の確認もできますが、強みはプロンプトと文脈の制御です。最新版は[1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1)(2026年11月19日)です。弱点は習得に時間がかかること。プロンプト設計やキャラクター利用に向いています。",
          "<strong>Jan</strong>はMenlo Researchによる無料のオープンソース(Apache 2.0)デスクトップアプリです。バージョン0.8.3の[変更履歴](https://www.jan.ai/changelog)には、推論とツール利用をまとめて表示するタイムラインが記載されています。きれいに表示できるかはモデルのチャットテンプレートにも左右されます。最新版は[v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8)(2026年10月28日)です。LM Studioに代わるオープンソースを求める人向けです。",
          "<strong>LibreChat</strong>(MITライセンス)は複数プロバイダー対応のセルフホスト型チャットで、ローカルのOpenAI互換バックエンドも使えます。推論の設定はプロバイダーごとにあり、「thinkingDisplay」はAnthropicのClaude向けで、ローカルモデル向けではありません。最新版は[v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9)(2026年11月17日)です。弱点はYAMLの設定と自前の運用が必要なこと。ローカルとクラウドを併用する開発者向けです。",
          'UIの一般的なマーケティング上の主張だけを信用しないでください。実際に使用する予定のモデル、バックエンド、チャットテンプレートでテストしましょう — あるツールが1つのモデルのreasoning形式を完璧に解析できても、別のモデルの形式は認識できないことがあります。',
          '<strong>モデルの最終回答にしか関心がない場合は、専用のreasoning表示ツールは完全に不要です。</strong>その用途には汎用のローカルチャットフロントエンドで十分であり、reasoningモデルから単に回答を得るだけなら、上記のいずれのツールも必須ではありません。',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Open WebUIを試す（無料・セルフホスト）',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'LM Studioをダウンロード（無料）',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'SillyTavernを見る（無料・オープンソース）',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Janをダウンロード（無料・オープンソース）',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'LibreChatを見る（無料・セルフホスト）',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI vs. LM Studio',
        content: [
          '<strong>どちらも無料ですが、想定する構成は異なります。</strong>Open WebUIは簡単なインストールをセルフホストの柔軟性と引き換えにし、LM Studioはその柔軟性の一部を単一インストーラーによるデスクトップ体験と引き換えにしています。',
        ],
        columns: ['機能', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            '機能': 'reasoning表示',
            'Open WebUI': '折りたたみ可能な「Thought」ブロック',
            'LM Studio': '自動トグル（カタログモデル）',
          },
          {
            '機能': 'ライセンス／費用',
            'Open WebUI': "Open WebUI License、セルフホスト",
            'LM Studio': "非オープンソース、業務利用も無料",
          },
          {
            '機能': 'セットアップ',
            'Open WebUI': 'Docker/Python + バックエンド',
            'LM Studio': '単一インストーラー',
          },
          {
            '機能': 'Ollama統合',
            'Open WebUI': 'ネイティブ',
            'LM Studio': 'ローカルサーバー／API経由',
          },
          {
            '機能': 'アクセス方法',
            'Open WebUI': 'ブラウザ、複数デバイス',
            'LM Studio': 'デスクトップ中心',
          },
          {
            '機能': '最適用途',
            'Open WebUI': 'セルフホスト、パワーユーザー',
            'LM Studio': '初心者、最速セットアップ',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'reasoningモデル用ハードウェア購入前に確認すべきこと',
        content: [
          'reasoningモデルは最終回答の前に追加の「思考」トークンを生成するため、非reasoningモデルより1回答あたりの合計トークン数が増え、応答時間とメモリ負荷の両方が高まります。UIはreasoning環境全体の一部にすぎず、その下にあるハードウェアも同じくらい重要です。',
          '常時稼働の専用構成については、こちらの完全ガイドをご覧ください：[常時稼働Ollamaサーバー向けベストミニPC](/ja/prompt-bites/best-mini-pc-for-ollama-server-always-on)。',
        ],
        items: [
          '**RAMまたはユニファイドメモリ：** メモリが多いほど、ディスクへのスワップなしでより大きな量子化モデルを実行できます。',
          '**GPUのVRAMまたはApple Siliconのメモリ帯域幅：** モデルが読み込めるかどうかだけでなく、追加のreasoningトークンが実際にどれだけ速く生成されるかを左右します。',
          '**ストレージ：** reasoning対応モデルは非reasoningモデルより小さいわけではありません。モデルあたり同程度の数ギガバイトのストレージを見込んでください。',
          '**持続的な冷却：** 長いreasoning処理は、典型的な短い応答よりも長くノートPCやミニPCを高負荷状態に保つため、瞬間的な性能よりもサーマルスロットリングへの影響が大きくなります。',
          '**コンテキスト長：** 長い会話と冗長なreasoning出力はどちらも同じコンテキストウィンドウを消費します。非reasoningモデルより多めの余裕を見込んでください。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Amazon.co.jpでMac Mini M6の価格を確認する',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'UIを選ぶ前にreasoning表示をテストする方法',
        content: [
          '各候補のUIで同じモデルと同じプロンプトをテストしてください。これによりUIの挙動をモデルの挙動から切り分けられます。reasoning能力の高いモデルでも、特定のフロントエンドでは正しく解析されないことがあるためです。',
        ],
        items: [
          '1. 各UIを起動し、他の環境でも使用する予定の同じローカルバックエンド（OllamaまたはOpenAI互換のローカルサーバー）に接続します。',
          '2. テストするすべてのUIで同じreasoning対応モデルを読み込みます。ツールごとに異なるモデルを比較しないようにします。',
          '3. 2つの技術的な構成を比較させるなど、モデルに回答前の推論を強いる複数ステップの質問をします。',
          '4. reasoning出力が最終回答から視覚的に分離されているか、単に回答のどこかに含まれているだけでないかを確認します。',
          '5. reasoningセクションが色やインデントで区別されているだけでなく、実際に展開・折りたたみできるかを確認します。',
          '6. 簡単な質問向けに高速なオプションも欲しい場合は、同じモデルでreasoningモードをオフにできるかテストします。',
          '7. 新しい会話で同じテストを繰り返します。UIによってはセッションの最初のメッセージとその後で挙動が異なることがあります。',
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'ローカルLLMのreasoningトークンを表示する上で総合的に最も優れているのはOpen WebUIです。折りたたみ可能なreasoning表示、ネイティブなOllama統合、ブラウザアクセスにより、最も幅広い構成をカバーします。サーバーを運用せずダウンロードからチャットまで最速で到達したいならLM Studioがより良い選択です。SillyTavernは、標準でのクリーンなreasoning表示よりもプロンプトやキャラクターの制御を重視する場合にのみ価値があり、LibreChatは複数のモデルプロバイダーを並行運用するようになった段階での開発者向けの選択肢です。',
          'どれを選ぶにしても、決め手は変わりません。reasoningトークンの形式はモデル間で標準化されていないため、実際に使用する予定のモデル、バックエンド、チャットテンプレートでテストしてください。',
        ],
      },
      faq: {
        id: 'faq',
        title: "よくある質問",
        faqs: [
          {
            q: 'すべてのローカルreasoningモデルは同じ形式でchain-of-thoughtを出力しますか？',
            a: 'いいえ — reasoning内容を示す区切りトークンやタグはモデルファミリーによって異なります。UIは対応する各形式ごとに専用の解析ロジックが必要なため、すべてのフロントエンドがあらゆるreasoningモデルの出力を同じように扱えるわけではありません。',
          },
          {
            q: 'reasoningトークンを表示すると推論が遅くなりますか？',
            a: 'いいえ — reasoningトークンは、UIが表示するかどうかに関係なく、通常の推論の一部として生成されます。reasoning対応UIが変えるのは、すでに生成された内容の表示方法だけで、生成速度には影響しません。',
          },
          {
            q: 'reasoningトークン対応がなくても、汎用チャットUIをreasoningモデルで使えますか？',
            a: 'はい — それでも動作し回答は生成されますが、reasoning内容は明確に分離されて確認しやすい形にはならず、通常の応答テキストの一部として表示されるか、扱いが一貫しないことがあります。',
          },
          {
            q: 'reasoningトークンの表示は、興味本位以外にも役立ちますか？',
            a: 'はい — 予期しない回答のデバッグ、モデルが回答前に正しい制約を考慮したかの検証、そしてreasoningの過程が最終回答と同じくらい重要なタスクにおけるモデル出力への信頼構築に、実際に役立ちます。',
          },
          {
            q: 'Open WebUIはLM Studioより優れていますか？',
            a: 'どちらが常に優れているというわけではありません。Open WebUIはセルフホスト、ブラウザアクセス、Ollamaベースのデプロイに関してより柔軟で、LM Studioはインストールが簡単で、サーバー管理を必要としないシングルユーザーのデスクトップワークフローに適しています。',
          },
          {
            q: 'reasoningモードは常に有効にしておくべきですか？',
            a: 'いいえ — reasoningは難しいコーディング、数学、計画、分析タスクで最も役立ちます。単純な質問では、モデルがトグルに対応している場合、reasoningを無効にすることでレイテンシと不要なトークン消費を減らせます。',
          },
        {"q":"これらのUIで使えるローカル推論モデルは？","a":"代表例はQwen3、DeepSeek-R1、GPT-OSSです。[Ollamaの思考機能のドキュメント](https://docs.ollama.com/capabilities/thinking)では、これらを例に推論が回答と別に返る仕組みを説明しています。どれが合うかは主にRAMやVRAMで決まります。"},
        {"q":"推論の強さを変えたり、思考をオフにするには？","a":"Open WebUIではAdvanced Paramsを開き、「think (Ollama)」をtrue、false、またはlow・medium・highなどのレベルに設定します([ドキュメント](https://docs.openwebui.com/features/models/reasoning-models))。LM Studioではモデルに表示される思考の設定を使います。すべてのレベルに対応するとは限りません。"},
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[Ollama向けベストフロントエンド](/ja/prompt-bites/best-frontend-for-ollama) — reasoning表示にとどまらない、より広いフロントエンド比較',
          '[Ollama vs LM Studio](/ja/prompt-bites/ollama-vs-lm-studio) — コマンドラインとデスクトップアプリのトレードオフ',
          '[常時稼働Ollamaサーバー向けベストミニPC](/ja/prompt-bites/best-mini-pc-for-ollama-server-always-on) — reasoningモデルをローカルで動かすためのハードウェア',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-zh.webp',
    title: '2026年最佳本地LLM推理token查看界面',
    seoTitle: "本地LLM推理token最佳界面对比（2026年）",
    metaDescription: '对比Open WebUI、LM Studio、SillyTavern、Jan和LibreChat，选出查看本地LLM推理token的最佳界面，以及选择前需要检查的要点。',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: '正在选择能够显示推理模型思维链输出的本地聊天界面的开发者',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>想看本地模型的推理过程，我们推荐 Open WebUI：它把思考内容放在回答上方可折叠的“Thought”区块里，支持 Ollama 和兼容 OpenAI 的后端。</strong>如果你更想要自带模型下载的桌面应用，而不是自行部署的网页应用，LM Studio 更省事。实际显示效果仍取决于模型的输出格式，请用你打算使用的模型实测。",
    quickAnswerTop: {
      zh: {
        question: '哪款本地LLM界面最擅长显示推理token？',
        answer: "Open WebUI 用可折叠的 Thought 区块显示推理，并原生支持 Ollama。LM Studio 是更简单的桌面应用，对支持的模型提供思考开关。SillyTavern 适合提示词和角色玩法，Jan 是 LM Studio 的开源替代品，LibreChat 适合同时使用多家模型服务的开发者。",
        bullets: [
          "Open WebUI 用可折叠的“Thought”区块显示模型思考，原生连接 Ollama；它以自有许可证公开源码",
          "LM Studio 对支持的模型提供思考设置，个人和工作使用都免费",
          '推理token格式尚未标准化——界面需要针对你所选模型实际输出的标签提供专门的解析支持',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "综合首选：Open WebUI，推理可折叠、原生支持 Ollama、可自行部署",
          '新手首选：LM Studio — 免费桌面应用，对目录模型自动检测思考模式',
          '高级提示词首选：SillyTavern — 在众多后端上提供深度提示词与角色控制，并非以推理展示为重点',
          "轻量之选：Jan，开源（Apache 2.0）桌面应用",
          "开发者之选：LibreChat，支持多家模型服务的自部署聊天平台",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "查看本地模型推理过程，我们推荐 Open WebUI；新手可以选更简单的 LM Studio。" },
          { type: 'plain-terms', text: '简单来说：选择一个能清楚地把模型的"思考过程"和最终答案分开展示的聊天应用，而不是把两者混在一整块文字里。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '查看推理token的最佳本地LLM界面',
        content: [
          '<strong>Open WebUI、LM Studio、SillyTavern、Jan和LibreChat是处理推理模型输出最强的本地LLM界面。</strong>它们对思维链的解析方式各不相同，也没有任何两款能以完全相同的方式处理每个模型的标签格式——最佳选择取决于你是想要自托管的浏览器应用、最简单的桌面配置、深度提示词控制、轻量级替代方案，还是跨多个提供商的开发者级灵活性。',
          "<strong>Open WebUI</strong> 是以 Ollama 为核心的自部署网页界面，也能连接兼容 OpenAI 的 API。它从独立字段或 &lt;think&gt; 等标签中读取推理内容，并显示在可折叠的“Thought”区块里（[文档](https://docs.openwebui.com/features/models/reasoning-models)）。它的[许可证](https://github.com/open-webui/open-webui/blob/main/LICENSE)公开源码但并非 MIT：限制移除 Open WebUI 品牌标识，小规模部署等情形除外。最新版本：[v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)（2026 年 12 月 7 日）。不足：部署比桌面应用麻烦，通常需要 Docker 或 Python 加一个后端。适合：自部署、多设备访问和 Ollama 环境。",
          "<strong>LM Studio</strong> 是支持 Windows、macOS 和 Linux 的桌面应用，集模型搜索、下载和聊天于一体。对支持的模型会显示思考设置：有的是开关，有的可选多档推理强度。它不开源，[个人和工作使用都免费](https://lmstudio.ai/blog/free-for-work)。最新版本：[0.4.31](https://lmstudio.ai/changelog/lmstudio)（2026 年 12 月 9 日）。不足：设置取决于模型，从别处导入的文件可能没有。适合：不想搭服务器或 Docker、下载即用的人。",
          "<strong>SillyTavern</strong>（AGPL-3.0）是高度可配置的前端，围绕提示词预设、角色卡和世界书构建，可连接 KoboldAI、Ollama、兼容 OpenAI 的 API 等许多后端。它能查看推理内容，但强项在于控制提示词和上下文。最新版本：[1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1)（2026 年 11 月 19 日）。不足：上手门槛较高。适合：提示词工程和角色类玩法。",
          "<strong>Jan</strong> 是 Menlo Research 推出的免费开源（Apache 2.0）桌面应用。其 0.8.3 版的[更新日志](https://www.jan.ai/changelog)介绍了把推理与工具调用合并显示的时间线。能否清晰显示仍取决于模型的对话模板。最新版本：[v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8)（2026 年 10 月 28 日）。适合：想要开源版 LM Studio 体验的用户。",
          "<strong>LibreChat</strong>（MIT 许可证）是支持多家模型服务的自部署聊天平台，也能接本地的 OpenAI 兼容后端。它按服务商提供推理设置；其中的“thinkingDisplay”选项针对 Anthropic 的 Claude 模型，而非本地模型。最新版本：[v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9)（2026 年 11 月 17 日）。不足：需要配置 YAML 文件并自己运行服务。适合：本地与云端模型并用的开发者。",
          '不要仅凭界面的一般性营销说法来判断其推理支持能力。请用你实际打算使用的模型、后端和聊天模板进行测试——某个工具可能完美解析一个模型的推理格式，却完全无法识别另一个模型的格式。',
          '<strong>如果你只关心模型的最终答案，完全可以跳过专门的推理展示工具</strong>——任何通用本地聊天前端都能胜任这类需求，仅仅为了从推理模型那里得到答案，上述任何一款工具都并非必需。',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: '试用Open WebUI（免费、自托管）',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: '下载LM Studio（免费）',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: '了解SillyTavern（免费、开源）',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: '下载Jan（免费、开源）',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: '了解LibreChat（免费、自托管）',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI 对比 LM Studio',
        content: [
          '<strong>两者都是免费的，但针对的配置场景不同。</strong>Open WebUI用简单的安装换取自托管的灵活性；LM Studio则用部分灵活性换取单一安装包的桌面体验。',
        ],
        columns: ['功能', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            '功能': '推理展示',
            'Open WebUI': '可折叠的"Thought"区块',
            'LM Studio': '自动开关（目录模型）',
          },
          {
            '功能': '许可证／费用',
            'Open WebUI': "Open WebUI 许可证，自部署",
            'LM Studio': "闭源，工作使用也免费",
          },
          {
            '功能': '搭建',
            'Open WebUI': 'Docker/Python + 后端',
            'LM Studio': '单一安装包',
          },
          {
            '功能': 'Ollama集成',
            'Open WebUI': '原生',
            'LM Studio': '通过本地服务器／API',
          },
          {
            '功能': '访问方式',
            'Open WebUI': '浏览器，多设备',
            'LM Studio': '以桌面为主',
          },
          {
            '功能': '适合人群',
            'Open WebUI': '自托管、高级用户',
            'LM Studio': '新手、最快上手',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: '购买推理模型硬件前需要检查的事项',
        content: [
          '推理模型在给出最终答案前会生成额外的"思考"token，这意味着每次回答的总token数比非推理模型更多——这会同时增加响应时间和内存压力。界面只是可用推理环境的一部分，其背后的硬件同样重要。',
          '如需搭建专用的常驻方案，请参阅我们的完整指南：[常驻Ollama服务器的最佳迷你主机](/zh/prompt-bites/best-mini-pc-for-ollama-server-always-on)。',
        ],
        items: [
          '**RAM或统一内存：** 内存越大，越能在不将数据交换到磁盘的情况下运行更大的量化模型。',
          '**GPU显存或Apple Silicon内存带宽：** 这决定了额外的推理token实际生成的速度，而不仅仅是模型能否加载。',
          '**存储空间：** 具备推理能力的模型并不比非推理模型更小——请为每个模型预留同样以GB计的存储空间。',
          '**持续散热能力：** 一次较长的推理过程会让笔记本电脑或迷你主机长时间处于高负载状态，这比短时爆发性能更容易触发热降频。',
          '**上下文长度：** 长对话与冗长的推理输出会占用同一个上下文窗口——请比非推理模型预留更多余量。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: '在Amazon查看Mac Mini M6价格',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: '在选定界面前如何测试推理展示',
        content: [
          '在每个候选界面中测试同一个模型和同一个提示词。这样可以把界面本身的行为与模型的行为区分开，因为一个推理能力很好的模型，仍可能被某个特定前端解析得很糟糕。',
        ],
        items: [
          '1. 安装或启动该界面，并将其连接到你计划在其他地方也使用的同一个本地后端——Ollama，或一个OpenAI兼容的本地服务器。',
          '2. 在你测试的每个界面中加载同一个具备推理能力的模型，而不是在不同工具之间比较不同的模型。',
          '3. 提出一个需要多步骤思考的问题，例如比较两种技术配置，迫使模型在回答前进行推理。',
          '4. 检查推理输出是否与最终答案在视觉上分离，而不仅仅是出现在回答的某个位置。',
          '5. 确认推理区域是否真的可以展开和折叠，而不只是通过颜色或缩进在视觉上加以区分。',
          '6. 如果你还想为简单问题保留一个快速通道，可测试该模型的推理模式是否可以关闭。',
          '7. 在一个全新的对话中重复测试——有些界面在会话的第一条消息与后续消息上的表现会有所不同。',
        ],
      },
      verdict: {
        id: 'verdict',
        title: '我们的结论',
        content: [
          'Open WebUI是查看本地LLM推理token的综合最佳选择——其可折叠的推理展示、原生Ollama集成和浏览器访问覆盖了最广泛的使用场景。如果你想在不运行服务器的情况下以最快速度从下载到聊天，LM Studio是更好的选择。只有当提示词和角色控制比开箱即用的简洁推理展示对你更重要时，SillyTavern才值得选用；而一旦你需要并行运行多个模型提供商，LibreChat就是面向开发者的选项。',
          '无论你选择哪一款，决定性因素始终不变：用你实际打算使用的模型、后端和聊天模板进行测试，因为推理token的格式在不同模型之间并未统一。',
        ],
      },
      faq: {
        id: 'faq',
        title: "常见问题",
        faqs: [
          {
            q: '所有本地推理模型输出思维链的格式都一样吗？',
            a: '不一样——用于标记推理内容的分隔token或标签因模型系列而异。界面需要针对每种支持的格式设置专门的解析逻辑，这也是为什么不是每个前端都能同样出色地处理各种推理模型的输出。',
          },
          {
            q: '查看推理token会拖慢推理速度吗？',
            a: '不会——推理token是正常推理过程的一部分，无论界面是否显示它们都会生成。支持推理展示的界面只是改变了这些已生成内容的呈现方式，而不会影响生成速度。',
          },
          {
            q: '即使没有推理token支持，我也能用通用聊天界面搭配推理模型吗？',
            a: '可以——它依然能正常工作并生成答案，只是推理内容要么作为普通回复文本的一部分出现，要么被不一致地处理，而不是被清晰分离出来方便查看。',
          },
          {
            q: '推理token的显示除了满足好奇心之外还有其他用处吗？',
            a: '有——它在调试意外答案、验证模型在回答前是否考虑了正确的约束条件，以及在推理过程和最终答案同样重要的任务中建立对模型输出的信任方面，都非常有用。',
          },
          {
            q: 'Open WebUI比LM Studio更好吗？',
            a: '两者并非哪个绝对更好。Open WebUI在自托管、浏览器访问和基于Ollama的部署方面更灵活；LM Studio安装更简单，更适合无需管理服务器的单用户桌面工作流。',
          },
          {
            q: '推理模式应该一直保持开启吗？',
            a: '不需要——推理对较难的编码、数学、规划和分析类任务最有用。对于简单问题，如果模型支持开关，关闭推理可以降低延迟并减少不必要的token消耗。',
          },
        {"q":"这些界面可以搭配哪些本地推理模型？","a":"常见的有 Qwen3、DeepSeek-R1 和 GPT-OSS，[Ollama 的思考功能文档](https://docs.ollama.com/capabilities/thinking)就用它们说明推理内容如何与回答分开返回。选哪个主要看你的内存或显存。"},
        {"q":"如何调整推理强度或关闭思考？","a":"在 Open WebUI 中打开 Advanced Params，把“think (Ollama)”设为 true、false 或 low、medium、high 等级别（[文档](https://docs.openwebui.com/features/models/reasoning-models)）。在 LM Studio 中使用模型对应的思考设置。并非每个模型都支持所有级别。"},
        ],
      },
      related: {
        id: 'related',
        title: '延伸阅读',
        items: [
          '[Ollama最佳前端](/zh/prompt-bites/best-frontend-for-ollama) — 超越推理展示的更广泛前端对比',
          '[Ollama对比LM Studio](/zh/prompt-bites/ollama-vs-lm-studio) — 命令行与桌面应用的取舍',
          '[常驻Ollama服务器的最佳迷你主机](/zh/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 在本地运行推理模型所需的硬件',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-es.webp',
    title: 'Mejor interfaz de LLM local para tokens de razonamiento en 2026',
    seoTitle: "Mejor UI de LLM local para ver el razonamiento (2026)",
    metaDescription: "Comparativa de Open WebUI, LM Studio, SillyTavern, Jan y LibreChat para ver los tokens de razonamiento de un LLM local, y qué comprobar antes de elegir.",
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que eligen una interfaz de chat local que muestra la salida de razonamiento (chain-of-thought) de un modelo de razonamiento',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>Open WebUI es nuestra elección para ver los tokens de razonamiento de modelos locales: muestra el razonamiento en un bloque «Thought» plegable sobre la respuesta y funciona con Ollama y backends compatibles con OpenAI.</strong> LM Studio es más sencillo si prefieres una app de escritorio con descarga de modelos integrada en lugar de una web autoalojada. Lo que ves depende también del modelo, así que prueba el que vayas a usar.",
    quickAnswerTop: {
      es: {
        question: '¿Qué interfaz de LLM local muestra mejor los tokens de razonamiento?',
        answer: "Open WebUI muestra el razonamiento en un bloque Thought plegable y se integra de forma nativa con Ollama. LM Studio es la app de escritorio más sencilla, con control de razonamiento en los modelos compatibles. SillyTavern sirve para prompts y personajes, Jan es una alternativa de código abierto a LM Studio y LibreChat encaja con desarrolladores que usan varios proveedores.",
        bullets: [
          "Open WebUI muestra el razonamiento en un bloque «Thought» plegable y se conecta de forma nativa a Ollama; su código está disponible bajo licencia propia",
          "LM Studio ofrece control de razonamiento en modelos compatibles y es gratis en casa y en el trabajo",
          'El formato de los tokens de razonamiento no está estandarizado — una interfaz necesita soporte de análisis específico para las etiquetas que realmente emite el modelo elegido',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Elección general: Open WebUI, con razonamiento plegable, soporte nativo de Ollama y autoalojamiento",
          'Elección para principiantes: LM Studio — aplicación de escritorio gratuita con detección automática del modo pensamiento para modelos del catálogo',
          'Elección para prompts avanzados: SillyTavern — control profundo de prompts y personajes en muchos backends, sin foco en la visualización de razonamiento',
          "Opción ligera: Jan, app de escritorio de código abierto (Apache 2.0)",
          "Para desarrolladores: LibreChat, plataforma de chat autoalojada para varios proveedores",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "Open WebUI es nuestra elección para ver el razonamiento de modelos locales, y LM Studio la alternativa más sencilla para empezar." },
          { type: 'plain-terms', text: 'En términos simples: elige una app de chat que muestre claramente el "pensamiento" del modelo por separado de su respuesta final, en lugar de mezclar ambos en un solo bloque de texto.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejores interfaces de LLM local para tokens de razonamiento',
        content: [
          '<strong>Open WebUI, LM Studio, SillyTavern, Jan y LibreChat son las interfaces de LLM local más sólidas para trabajar con la salida de modelos de razonamiento.</strong> Cada una analiza la cadena de razonamiento de forma distinta, y no hay dos que manejen el formato de etiquetas de cada modelo de forma idéntica — la elección correcta depende de si quieres una app de navegador autoalojada, la configuración de escritorio más sencilla, control profundo de prompts, una alternativa ligera o flexibilidad de nivel desarrollador entre varios proveedores.',
          "<strong>Open WebUI</strong> es una interfaz web autoalojada pensada para Ollama que también se conecta a APIs compatibles con OpenAI. Lee el razonamiento de un campo aparte o de etiquetas como &lt;think&gt; y lo muestra en un bloque «Thought» plegable ([documentación](https://docs.openwebui.com/features/models/reasoning-models)). Su [licencia](https://github.com/open-webui/open-webui/blob/main/LICENSE) deja ver el código pero no es MIT: limita quitar la marca Open WebUI, con excepciones como los despliegues pequeños. Última versión: [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0), 7 de diciembre de 2026. Limitación: instalarlo cuesta más que una app de escritorio (Docker o Python y un backend). Ideal para: autoalojar y acceder desde varios dispositivos.",
          "<strong>LM Studio</strong> es una app de escritorio para Windows, macOS y Linux que reúne búsqueda, descarga y chat. En modelos compatibles muestra un control de razonamiento: unos con interruptor, otros con varios niveles de esfuerzo. Es de código cerrado y [gratis en casa y en el trabajo](https://lmstudio.ai/blog/free-for-work). Última versión: [0.4.31](https://lmstudio.ai/changelog/lmstudio), 9 de diciembre de 2026. Limitación: el control depende del modelo y puede faltar en archivos importados. Ideal para: pasar rápido de la descarga al chat, sin servidor ni Docker.",
          "<strong>SillyTavern</strong> (AGPL-3.0) es una interfaz muy configurable basada en preajustes de prompts, fichas de personaje y lorebooks, que se conecta a KoboldAI, Ollama, APIs compatibles con OpenAI y muchos otros backends. Permite revisar el razonamiento, pero su fuerte es el control de prompts y contexto. Última versión: [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1), 19 de noviembre de 2026. Limitación: curva de aprendizaje más alta. Ideal para: prompt engineering y flujos con personajes.",
          "<strong>Jan</strong> es una app de escritorio gratuita y de código abierto (Apache 2.0) de Menlo Research. El [registro de cambios](https://www.jan.ai/changelog) de la 0.8.3 describe una línea de tiempo conjunta para razonamiento y herramientas. Que se vea bien depende también de la plantilla de chat del modelo. Última versión: [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8), 28 de octubre de 2026. Ideal para: quien busca una alternativa abierta a LM Studio.",
          "<strong>LibreChat</strong> (licencia MIT) es una plataforma de chat autoalojada para varios proveedores, incluidos backends locales compatibles con OpenAI. Tiene ajustes de razonamiento por proveedor; su opción «thinkingDisplay» se aplica a los modelos Claude de Anthropic, no a los locales. Última versión: [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9), 17 de noviembre de 2026. Limitación: hay que configurar un archivo YAML y ejecutar el servicio. Ideal para: desarrolladores que combinan local y nube.",
          'No te fíes de las afirmaciones generales de marketing de una interfaz sobre soporte de razonamiento. Prueba el modelo, el backend y la plantilla de chat exactos que planeas usar — una herramienta puede analizar perfectamente el formato de razonamiento de un modelo y no reconocer el de otro.',
          '<strong>Prescinde por completo de herramientas especializadas de visualización de razonamiento</strong> si solo te importa la respuesta final de un modelo — cualquier frontend de chat local de propósito general sirve para eso, y ninguna de las herramientas anteriores es necesaria solo para obtener una respuesta de un modelo de razonamiento.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Probar Open WebUI (gratis, autoalojada)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'Descargar LM Studio (gratis)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'Explorar SillyTavern (gratis, código abierto)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Descargar Jan (gratis, código abierto)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'Explorar LibreChat (gratis, autoalojada)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI frente a LM Studio',
        content: [
          '<strong>Ambas son gratuitas, pero apuntan a configuraciones distintas.</strong> Open WebUI cambia una instalación sencilla por flexibilidad autoalojada; LM Studio cambia parte de esa flexibilidad por una experiencia de escritorio con un único instalador.',
        ],
        columns: ['Función', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            'Función': 'Visualización de razonamiento',
            'Open WebUI': 'Bloque "Thought" plegable',
            'LM Studio': 'Interruptor auto (modelos del catálogo)',
          },
          {
            'Función': 'Licencia / coste',
            'Open WebUI': "Open WebUI License, autoalojado",
            'LM Studio': "Código cerrado, gratis en el trabajo",
          },
          {
            'Función': 'Configuración',
            'Open WebUI': 'Docker/Python + un backend',
            'LM Studio': 'Un único instalador',
          },
          {
            'Función': 'Integración con Ollama',
            'Open WebUI': 'Nativa',
            'LM Studio': 'Vía servidor local / API',
          },
          {
            'Función': 'Acceso',
            'Open WebUI': 'Navegador, multidispositivo',
            'LM Studio': 'Principalmente escritorio',
          },
          {
            'Función': 'Ideal para',
            'Open WebUI': 'Autoalojamiento, usuarios avanzados',
            'LM Studio': 'Principiantes, configuración rápida',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'Qué comprobar antes de comprar hardware para modelos de razonamiento',
        content: [
          'Los modelos de razonamiento generan tokens de "pensamiento" adicionales antes de su respuesta final, lo que significa más tokens totales por respuesta que un modelo sin razonamiento — eso aumenta tanto el tiempo de respuesta como la presión sobre la memoria. La interfaz es solo una parte de una configuración de razonamiento utilizable; el hardware que hay debajo importa igual.',
          'Para una configuración dedicada siempre encendida, consulta nuestra guía completa: [Mejor mini PC para un servidor Ollama siempre encendido](/es/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**RAM o memoria unificada**: más memoria permite ejecutar modelos cuantizados más grandes sin recurrir al disco.',
          '**VRAM de la GPU o ancho de banda de memoria de Apple Silicon**: esto determina la velocidad real a la que se generan los tokens de razonamiento adicionales, no solo si un modelo llega a cargarse.',
          '**Almacenamiento**: los modelos capaces de razonar no son más pequeños que sus equivalentes sin razonamiento — prevé el mismo almacenamiento de varios gigabytes por modelo.',
          '**Refrigeración sostenida**: una sesión de razonamiento larga mantiene un portátil o mini PC bajo carga más tiempo que una respuesta corta típica, lo que importa más para el throttling térmico que para el rendimiento puntual.',
          '**Longitud de contexto**: las conversaciones largas y la salida de razonamiento verbosa consumen la misma ventana de contexto — prevé más margen del que usarías con un modelo sin razonamiento.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Consultar el precio del Mac Mini M6 en Amazon.es',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'Cómo probar la visualización de razonamiento antes de elegir una interfaz',
        content: [
          'Prueba el mismo modelo y el mismo prompt en cada interfaz candidata. Esto aísla el comportamiento de la interfaz del comportamiento del modelo, ya que un modelo que razona bien puede seguir siendo analizado mal por un frontend concreto.',
        ],
        items: [
          '1. Instala o abre la interfaz y conéctala al mismo backend local — Ollama, o un servidor local compatible con OpenAI — que planeas usar en otros sitios.',
          '2. Carga el mismo modelo con capacidad de razonamiento en cada interfaz que estés probando, en lugar de comparar modelos distintos entre herramientas.',
          '3. Haz una pregunta de varios pasos, como comparar dos configuraciones técnicas, que obligue al modelo a razonar antes de responder.',
          '4. Comprueba si la salida de razonamiento está separada visualmente de la respuesta final, no solo presente en algún punto de la respuesta.',
          '5. Confirma que la sección de razonamiento realmente se puede expandir y plegar, no solo distinguirse por color o sangría.',
          '6. Comprueba si el modo de razonamiento se puede desactivar para ese mismo modelo, por si también quieres una opción rápida para preguntas sencillas.',
          '7. Repite la prueba en una conversación nueva — algunas interfaces se comportan de forma distinta en el primer mensaje de una sesión que en los siguientes.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Nuestro veredicto',
        content: [
          'Open WebUI es la mejor opción general para ver tokens de razonamiento de un LLM local — su visualización de razonamiento plegable, su integración nativa con Ollama y su acceso desde el navegador cubren la gama más amplia de configuraciones. LM Studio es la mejor opción si quieres el camino más rápido desde la descarga hasta el chat sin operar un servidor. SillyTavern solo merece la pena si el control de prompts y personajes te importa más que una visualización de razonamiento limpia por defecto, y LibreChat es la opción orientada a desarrolladores cuando ya ejecutas varios proveedores de modelos en paralelo.',
          'Elijas la que elijas, el factor decisivo sigue siendo el mismo: prueba el modelo, el backend y la plantilla de chat que realmente vas a usar, porque el formato de los tokens de razonamiento no está estandarizado entre modelos.',
        ],
      },
      faq: {
        id: 'faq',
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: '¿Todos los modelos de razonamiento locales generan la cadena de razonamiento en el mismo formato?',
            a: 'No — los tokens o etiquetas delimitadoras usados para marcar el contenido de razonamiento varían según la familia de modelos. Una interfaz necesita lógica de análisis específica para cada formato que admite, por lo que no todos los frontends manejan igual de bien la salida de todos los modelos de razonamiento.',
          },
          {
            q: '¿Ver los tokens de razonamiento ralentiza la inferencia?',
            a: 'No — los tokens de razonamiento se generan como parte de la inferencia normal, independientemente de si la interfaz los muestra. Una interfaz consciente del razonamiento solo cambia cómo se presenta ese contenido ya generado, no la velocidad a la que se produce.',
          },
          {
            q: '¿Puedo usar una interfaz de chat de propósito general con un modelo de razonamiento incluso sin soporte de tokens de razonamiento?',
            a: 'Sí — seguirá funcionando y producirá respuestas, pero el contenido de razonamiento aparecerá como parte del texto de respuesta normal o se gestionará de forma inconsistente, en lugar de estar claramente separado para facilitar su inspección.',
          },
          {
            q: '¿Es útil la visualización de tokens de razonamiento más allá de la curiosidad?',
            a: 'Sí — es genuinamente útil para depurar respuestas inesperadas, verificar que un modelo consideró las restricciones correctas antes de responder, y generar confianza en la salida de un modelo en tareas donde el proceso de razonamiento importa tanto como la respuesta final.',
          },
          {
            q: '¿Es Open WebUI mejor que LM Studio?',
            a: 'Ninguna de las dos es universalmente mejor. Open WebUI es más flexible para autoalojamiento, acceso por navegador y despliegues basados en Ollama; LM Studio es más fácil de instalar y se adapta mejor a un flujo de trabajo de escritorio para un solo usuario sin servidor que gestionar.',
          },
          {
            q: '¿El modo de razonamiento debe estar siempre activado?',
            a: 'No — el razonamiento es más útil para código, matemáticas, planificación y tareas analíticas difíciles. Para preguntas sencillas, desactivarlo, cuando el modelo lo permite mediante un interruptor, reduce la latencia y el consumo innecesario de tokens.',
          },
        {"q":"¿Qué modelos locales de razonamiento puedo usar con estas interfaces?","a":"Ejemplos habituales son Qwen3, DeepSeek-R1 y GPT-OSS; la [documentación de razonamiento de Ollama](https://docs.ollama.com/capabilities/thinking) los usa para mostrar cómo se devuelve separado de la respuesta. Cuál te conviene depende sobre todo de tu RAM o VRAM."},
        {"q":"¿Cómo cambio el esfuerzo de razonamiento o lo desactivo?","a":"En Open WebUI, abre Advanced Params y pon «think (Ollama)» en true, false o un nivel como low, medium o high ([documentación](https://docs.openwebui.com/features/models/reasoning-models)). En LM Studio usa el control que aparece para el modelo. No todos los modelos admiten todos los niveles."},
        ],
      },
      related: {
        id: 'related',
        title: 'Lectura relacionada',
        items: [
          '[Mejor frontend para Ollama](/es/prompt-bites/best-frontend-for-ollama) — una comparativa de frontends más amplia, más allá de la visualización de razonamiento',
          '[Ollama vs LM Studio](/es/prompt-bites/ollama-vs-lm-studio) — línea de comandos frente a aplicación de escritorio',
          '[Mejor mini PC para un servidor Ollama siempre encendido](/es/prompt-bites/best-mini-pc-for-ollama-server-always-on) — hardware para ejecutar modelos de razonamiento en local',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-pt.webp',
    title: 'Melhor interface de LLM local para tokens de raciocínio em 2026',
    seoTitle: "Melhor UI de LLM local para ver o raciocínio (2026)",
    metaDescription: "Comparativo entre Open WebUI, LM Studio, SillyTavern, Jan e LibreChat para ver os tokens de raciocínio de um LLM local, e o que checar antes de escolher.",
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores escolhendo uma interface de chat local que exibe a saída de raciocínio (chain-of-thought) de um modelo de raciocínio',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>O Open WebUI é a nossa escolha para ver os tokens de raciocínio de modelos locais: ele mostra o raciocínio em um bloco “Thought” recolhível acima da resposta e funciona com Ollama e backends compatíveis com OpenAI.</strong> O LM Studio é mais simples se você prefere um app de desktop com download de modelos embutido em vez de um app web auto-hospedado. O resultado também depende do modelo, então teste o que você pretende usar.",
    quickAnswerTop: {
      pt: {
        question: 'Qual interface de LLM local exibe melhor os tokens de raciocínio?',
        answer: "O Open WebUI mostra o raciocínio em um bloco Thought recolhível e integra o Ollama de forma nativa. O LM Studio é o app de desktop mais simples, com controle de raciocínio nos modelos compatíveis. O SillyTavern serve para prompts e personagens, o Jan é uma alternativa de código aberto ao LM Studio e o LibreChat atende desenvolvedores com vários provedores.",
        bullets: [
          "O Open WebUI mostra o raciocínio em um bloco “Thought” recolhível e se conecta nativamente ao Ollama; o código é disponibilizado sob licença própria",
          "O LM Studio tem controle de raciocínio nos modelos compatíveis e é gratuito em casa e no trabalho",
          'O formato dos tokens de raciocínio não é padronizado — uma interface precisa de suporte de análise específico para as tags que o modelo escolhido realmente emite',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Escolha geral: Open WebUI, com raciocínio recolhível, suporte nativo ao Ollama e auto-hospedagem",
          'Escolha para iniciantes: LM Studio — aplicativo de desktop gratuito com detecção automática do modo de raciocínio para modelos do catálogo',
          'Escolha para prompts avançados: SillyTavern — controle profundo de prompts e personagens em muitos backends, sem foco na exibição de raciocínio',
          "Opção leve: Jan, app de desktop de código aberto (Apache 2.0)",
          "Para desenvolvedores: LibreChat, plataforma de chat auto-hospedada para vários provedores",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "O Open WebUI é a nossa escolha para ver o raciocínio de modelos locais, e o LM Studio a alternativa mais simples para começar." },
          { type: 'plain-terms', text: 'Em termos simples: escolha um app de chat que mostre claramente o "raciocínio" do modelo separado da resposta final, em vez de misturar os dois em um único bloco de texto.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhores interfaces de LLM local para tokens de raciocínio',
        content: [
          '<strong>Open WebUI, LM Studio, SillyTavern, Jan e LibreChat são as interfaces de LLM local mais sólidas para trabalhar com a saída de modelos de raciocínio.</strong> Cada uma interpreta a cadeia de raciocínio de forma diferente, e nenhuma trata o formato de tags de cada modelo de forma idêntica — a escolha certa depende de você querer um app de navegador auto-hospedado, a configuração de desktop mais simples, controle profundo de prompts, uma alternativa leve ou flexibilidade de nível de desenvolvedor entre vários provedores.',
          "<strong>Open WebUI</strong> é uma interface web auto-hospedada feita para o Ollama que também se conecta a APIs compatíveis com OpenAI. Ele lê o raciocínio em um campo separado ou em tags como &lt;think&gt; e o mostra em um bloco “Thought” recolhível ([documentação](https://docs.openwebui.com/features/models/reasoning-models)). A [licença](https://github.com/open-webui/open-webui/blob/main/LICENSE) expõe o código, mas não é MIT: restringe a remoção da marca Open WebUI, com exceções como instalações pequenas. Versão mais recente: [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0), 7 de dezembro de 2026. Limitação: a instalação dá mais trabalho que a de um app de desktop (Docker ou Python e um backend). Indicado para: auto-hospedagem e acesso de vários aparelhos.",
          "<strong>LM Studio</strong> é um app de desktop para Windows, macOS e Linux que reúne busca, download e chat. Em modelos compatíveis mostra um controle de raciocínio: alguns com liga/desliga, outros com vários níveis de esforço. É de código fechado e [gratuito em casa e no trabalho](https://lmstudio.ai/blog/free-for-work). Versão mais recente: [0.4.31](https://lmstudio.ai/changelog/lmstudio), 9 de dezembro de 2026. Limitação: o controle depende do modelo e pode faltar em arquivos importados. Indicado para: ir rápido do download ao chat, sem servidor nem Docker.",
          "<strong>SillyTavern</strong> (AGPL-3.0) é uma interface muito configurável baseada em presets de prompt, fichas de personagem e lorebooks, que se conecta a KoboldAI, Ollama, APIs compatíveis com OpenAI e muitos outros backends. Dá para inspecionar o raciocínio, mas o forte é o controle de prompts e contexto. Versão mais recente: [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1), 19 de novembro de 2026. Limitação: curva de aprendizado maior. Indicado para: prompt engineering e fluxos com personagens.",
          "<strong>Jan</strong> é um app de desktop gratuito e de código aberto (Apache 2.0) da Menlo Research. O [changelog](https://www.jan.ai/changelog) da versão 0.8.3 descreve uma linha do tempo única para raciocínio e uso de ferramentas. A exibição ainda depende do template de chat do modelo. Versão mais recente: [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8), 28 de outubro de 2026. Indicado para: quem quer uma alternativa aberta ao LM Studio.",
          "<strong>LibreChat</strong> (licença MIT) é uma plataforma de chat auto-hospedada para vários provedores, inclusive backends locais compatíveis com OpenAI. Há ajustes de raciocínio por provedor; a opção “thinkingDisplay” vale para os modelos Claude da Anthropic, não para os locais. Versão mais recente: [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9), 17 de novembro de 2026. Limitação: é preciso configurar um arquivo YAML e rodar o serviço. Indicado para: desenvolvedores que combinam local e nuvem.",
          'Não confie apenas nas alegações gerais de marketing de uma interface sobre suporte a raciocínio. Teste o modelo, o backend e o chat template exatos que você pretende usar — uma ferramenta pode interpretar perfeitamente o formato de raciocínio de um modelo e não reconhecer o de outro.',
          '<strong>Dispense completamente ferramentas especializadas de exibição de raciocínio</strong> se você só se importa com a resposta final de um modelo — qualquer frontend de chat local de uso geral serve bem para isso, e nenhuma das ferramentas acima é necessária apenas para obter uma resposta de um modelo de raciocínio.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Experimentar o Open WebUI (grátis, auto-hospedado)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'Baixar o LM Studio (grátis)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'Conhecer o SillyTavern (grátis, código aberto)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Baixar o Jan (grátis, código aberto)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'Conhecer o LibreChat (grátis, auto-hospedado)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI vs. LM Studio',
        content: [
          '<strong>Ambos são gratuitos, mas voltados para configurações diferentes.</strong> O Open WebUI troca instalação fácil por flexibilidade auto-hospedada; o LM Studio troca parte dessa flexibilidade por uma experiência de desktop com um único instalador.',
        ],
        columns: ['Recurso', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            'Recurso': 'Exibição de raciocínio',
            'Open WebUI': 'Bloco "Thought" recolhível',
            'LM Studio': 'Alternador automático (modelos do catálogo)',
          },
          {
            'Recurso': 'Licença / custo',
            'Open WebUI': "Open WebUI License, auto-hospedado",
            'LM Studio': "Código fechado, grátis no trabalho",
          },
          {
            'Recurso': 'Configuração',
            'Open WebUI': 'Docker/Python + um backend',
            'LM Studio': 'Um único instalador',
          },
          {
            'Recurso': 'Integração com Ollama',
            'Open WebUI': 'Nativa',
            'LM Studio': 'Via servidor local / API',
          },
          {
            'Recurso': 'Acesso',
            'Open WebUI': 'Navegador, múltiplos dispositivos',
            'LM Studio': 'Focado em desktop',
          },
          {
            'Recurso': 'Ideal para',
            'Open WebUI': 'Auto-hospedagem, usuários avançados',
            'LM Studio': 'Iniciantes, configuração mais rápida',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'O que verificar antes de comprar hardware para modelos de raciocínio',
        content: [
          'Modelos de raciocínio geram tokens de "pensamento" extras antes da resposta final, o que significa mais tokens no total por resposta do que um modelo sem raciocínio — isso aumenta tanto o tempo de resposta quanto a pressão sobre a memória. A interface é apenas uma parte de uma configuração de raciocínio utilizável; o hardware por trás dela importa igualmente.',
          'Para uma configuração dedicada sempre ligada, veja nosso guia completo: [Melhor mini PC para um servidor Ollama sempre ligado](/pt/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**RAM ou memória unificada**: mais memória permite rodar modelos quantizados maiores sem recorrer ao disco.',
          '**VRAM da GPU ou largura de banda de memória do Apple Silicon**: isso determina a velocidade real de geração dos tokens de raciocínio extras, não apenas se um modelo consegue carregar.',
          '**Armazenamento**: modelos com capacidade de raciocínio não são menores que seus equivalentes sem raciocínio — reserve o mesmo espaço de vários gigabytes por modelo.',
          '**Resfriamento sustentado**: uma sessão de raciocínio longa mantém um notebook ou mini PC sob carga por mais tempo do que uma resposta curta típica, o que importa mais para o throttling térmico do que para o desempenho em picos curtos.',
          '**Comprimento de contexto**: conversas longas e saídas de raciocínio verbosas consomem a mesma janela de contexto — reserve mais margem do que reservaria para um modelo sem raciocínio.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Verificar o preço do Mac Mini M6 na Amazon.com.br',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'Como testar a exibição de raciocínio antes de escolher uma interface',
        content: [
          'Teste o mesmo modelo e o mesmo prompt em cada interface candidata. Isso isola o comportamento da interface do comportamento do modelo, já que um modelo que raciocina bem ainda pode ser mal interpretado por um frontend específico.',
        ],
        items: [
          '1. Instale ou abra a interface e conecte-a ao mesmo backend local — Ollama, ou um servidor local compatível com a OpenAI — que você pretende usar em outros lugares.',
          '2. Carregue o mesmo modelo com capacidade de raciocínio em cada interface testada, em vez de comparar modelos diferentes entre as ferramentas.',
          '3. Faça uma pergunta de múltiplas etapas, como comparar duas configurações técnicas, que obrigue o modelo a raciocinar antes de responder.',
          '4. Verifique se a saída de raciocínio está visualmente separada da resposta final, não apenas presente em algum lugar da resposta.',
          '5. Confirme se a seção de raciocínio realmente pode ser expandida e recolhida, não apenas distinta por cor ou recuo.',
          '6. Teste se o modo de raciocínio pode ser desativado para esse mesmo modelo, caso você também queira uma opção mais rápida para perguntas simples.',
          '7. Repita o teste em uma conversa nova — algumas interfaces se comportam de forma diferente na primeira mensagem de uma sessão em comparação com as seguintes.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Nosso veredito',
        content: [
          'O Open WebUI é a melhor escolha geral para visualizar tokens de raciocínio de um LLM local — sua exibição de raciocínio recolhível, integração nativa com o Ollama e acesso via navegador cobrem a mais ampla gama de configurações. O LM Studio é a melhor opção se você quer o caminho mais rápido do download ao chat sem operar um servidor. O SillyTavern só vale a pena se controle de prompts e personagens for mais importante para você do que uma exibição de raciocínio limpa por padrão, e o LibreChat é a opção voltada para desenvolvedores quando você já executa vários provedores de modelos em paralelo.',
          'Seja qual for sua escolha, o fator decisivo continua o mesmo: teste o modelo, o backend e o chat template exatos que você realmente pretende usar, já que o formato dos tokens de raciocínio não é padronizado entre modelos.',
        ],
      },
      faq: {
        id: 'faq',
        title: "Perguntas frequentes",
        faqs: [
          {
            q: 'Todos os modelos de raciocínio locais geram a cadeia de raciocínio no mesmo formato?',
            a: 'Não — os tokens ou tags delimitadoras usados para marcar o conteúdo de raciocínio variam por família de modelo. Uma interface precisa de lógica de análise específica para cada formato que suporta, o que explica por que nem todo frontend lida igualmente bem com a saída de todo modelo de raciocínio.',
          },
          {
            q: 'Visualizar os tokens de raciocínio deixa a inferência mais lenta?',
            a: 'Não — os tokens de raciocínio são gerados como parte da inferência normal, independentemente de a interface exibi-los ou não. Uma interface preparada para raciocínio só muda a forma como esse conteúdo já gerado é apresentado, não a velocidade em que é produzido.',
          },
          {
            q: 'Posso usar uma interface de chat de uso geral com um modelo de raciocínio mesmo sem suporte a tokens de raciocínio?',
            a: 'Sim — ela ainda vai funcionar e produzir respostas, mas o conteúdo de raciocínio vai aparecer como parte do texto de resposta comum ou ser tratado de forma inconsistente, em vez de ficar claramente separado para facilitar a inspeção.',
          },
          {
            q: 'A exibição de tokens de raciocínio é útil além da curiosidade?',
            a: 'Sim — é genuinamente útil para depurar respostas inesperadas, verificar se um modelo considerou as restrições corretas antes de responder, e construir confiança na saída de um modelo em tarefas em que o processo de raciocínio importa tanto quanto a resposta final.',
          },
          {
            q: 'O Open WebUI é melhor que o LM Studio?',
            a: 'Nenhum dos dois é universalmente melhor. O Open WebUI é mais flexível para auto-hospedagem, acesso via navegador e implantações baseadas em Ollama; o LM Studio é mais fácil de instalar e mais adequado a um fluxo de trabalho de desktop para um único usuário, sem servidor para gerenciar.',
          },
          {
            q: 'O modo de raciocínio deve ficar sempre ativado?',
            a: 'Não — o raciocínio é mais útil para tarefas difíceis de código, matemática, planejamento e análise. Para perguntas simples, desativá-lo, quando o modelo suporta um alternador, reduz a latência e o consumo desnecessário de tokens.',
          },
        {"q":"Quais modelos locais de raciocínio posso usar com essas interfaces?","a":"Exemplos comuns são Qwen3, DeepSeek-R1 e GPT-OSS; a [documentação de thinking do Ollama](https://docs.ollama.com/capabilities/thinking) usa esses modelos para mostrar como o raciocínio volta separado da resposta. A escolha depende principalmente da sua RAM ou VRAM."},
        {"q":"Como mudar o esforço de raciocínio ou desligar o pensamento?","a":"No Open WebUI, abra Advanced Params e defina “think (Ollama)” como true, false ou um nível como low, medium ou high ([documentação](https://docs.openwebui.com/features/models/reasoning-models)). No LM Studio, use o controle mostrado para o modelo. Nem todo modelo aceita todos os níveis."},
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura relacionada',
        items: [
          '[Melhor frontend para Ollama](/pt/prompt-bites/best-frontend-for-ollama) — um comparativo de frontends mais amplo, além da exibição de raciocínio',
          '[Ollama vs LM Studio](/pt/prompt-bites/ollama-vs-lm-studio) — linha de comando vs. aplicativo de desktop',
          '[Melhor mini PC para um servidor Ollama sempre ligado](/pt/prompt-bites/best-mini-pc-for-ollama-server-always-on) — hardware para rodar modelos de raciocínio localmente',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-ar.webp',
    title: 'أفضل واجهة LLM محلية لرموز التفكير في 2026',
    seoTitle: "أفضل واجهة LLM محلية لعرض رموز التفكير (2026)",
    metaDescription: 'مقارنة بين Open WebUI وLM Studio وSillyTavern وJan وLibreChat لعرض رموز التفكير في نموذج لغوي محلي، وما يجب التحقق منه قبل الاختيار.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: 'مطورون يختارون واجهة محادثة محلية تعرض مخرجات التفكير (chain-of-thought) لنموذج استدلال',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>اختيارنا لعرض رموز التفكير في النماذج المحلية هو Open WebUI: يعرض تفكير النموذج في قسم «Thought» قابل للطي فوق الإجابة، ويعمل مع Ollama والخوادم المتوافقة مع OpenAI.</strong> ويعد LM Studio أبسط إن كنت تفضّل تطبيقاً مكتبياً يتضمن تنزيل النماذج على تطبيق ويب تستضيفه بنفسك. ويظل العرض مرتبطاً بالنموذج وصيغة مخرجاته، فجرّب النموذج الذي تنوي استخدامه.",
    quickAnswerTop: {
      ar: {
        question: 'أي واجهة LLM محلية تعرض رموز التفكير بأفضل شكل؟',
        answer: "يعرض Open WebUI التفكير في قسم Thought قابل للطي ويتكامل مباشرة مع Ollama. وLM Studio تطبيق مكتبي أبسط يوفر التحكم بالتفكير للنماذج المدعومة. ويناسب SillyTavern العمل على الموجهات والشخصيات، وJan بديل مفتوح المصدر لـ LM Studio، أما LibreChat فيلائم المطورين الذين يستخدمون عدة مزودين.",
        bullets: [
          "يعرض Open WebUI تفكير النموذج في قسم «Thought» قابل للطي ويتصل مباشرة بـ Ollama، ومصدره متاح بترخيص خاص به",
          "يوفر LM Studio التحكم بالتفكير للنماذج المدعومة، وهو مجاني في المنزل والعمل",
          'تنسيق رموز التفكير غير موحّد — تحتاج الواجهة إلى دعم تحليل محدد للوسوم التي يُصدرها فعليًا النموذج الذي اخترته',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "الاختيار العام: Open WebUI بعرض قابل للطي للتفكير ودعم مباشر لـ Ollama واستضافة ذاتية",
          'اختيار المبتدئين: LM Studio — تطبيق سطح مكتب مجاني مع اكتشاف تلقائي لوضع التفكير للنماذج من الكتالوج',
          'اختيار الأوامر النصية المتقدمة: SillyTavern — تحكم عميق في الأوامر النصية والشخصيات عبر خلفيات عديدة، دون التركيز على عرض التفكير',
          "خيار خفيف: Jan، تطبيق مكتبي مفتوح المصدر (Apache 2.0)",
          "للمطورين: LibreChat، منصة محادثة ذاتية الاستضافة لعدة مزودين",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "اختيارنا لعرض تفكير النماذج المحلية هو Open WebUI، ويأتي LM Studio بديلاً أبسط للمبتدئين." },
          { type: 'plain-terms', text: 'بعبارة بسيطة: اختر تطبيق محادثة يُظهر لك بوضوح "تفكير" النموذج منفصلًا عن إجابته النهائية، بدلًا من مزجهما في كتلة نصية واحدة.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'أفضل واجهات LLM محلية لعرض رموز التفكير',
        content: [
          '<strong>تُعد Open WebUI وLM Studio وSillyTavern وJan وLibreChat أقوى واجهات LLM محلية للتعامل مع مخرجات نماذج الاستدلال.</strong> تحلل كل واجهة سلسلة التفكير بطريقة مختلفة، ولا تتعامل أي واجهتين مع تنسيق وسوم كل نموذج بشكل متطابق — يعتمد الاختيار الصحيح على ما إذا كنت تريد تطبيق متصفح ذاتي الاستضافة، أو أبسط إعداد لسطح المكتب، أو تحكمًا عميقًا في الأوامر النصية، أو بديلًا خفيفًا، أو مرونة بمستوى المطورين عبر عدة مزودين.',
          "<strong>Open WebUI</strong> واجهة ويب تستضيفها بنفسك، مبنية حول Ollama وتتصل أيضاً بواجهات متوافقة مع OpenAI. تقرأ التفكير من حقل منفصل أو من وسوم مثل &lt;think&gt; وتعرضه في قسم «Thought» قابل للطي ([التوثيق](https://docs.openwebui.com/features/models/reasoning-models)). [ترخيصها](https://github.com/open-webui/open-webui/blob/main/LICENSE) يتيح المصدر لكنه ليس MIT: فهو يقيّد إزالة علامة Open WebUI، مع استثناءات منها عمليات النشر الصغيرة. أحدث إصدار: [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0) بتاريخ 7 ديسمبر 2026. القيد: إعدادها أصعب من تطبيق مكتبي (Docker أو Python مع خادم نماذج). مناسبة للاستضافة الذاتية والوصول من عدة أجهزة.",
          "<strong>LM Studio</strong> تطبيق مكتبي لأنظمة Windows وmacOS وLinux يجمع البحث عن النماذج وتنزيلها والمحادثة. يعرض للنماذج المدعومة أداة تحكم بالتفكير: بعضها بمفتاح تشغيل وإيقاف وبعضها بعدة مستويات. وهو مغلق المصدر و[مجاني في المنزل والعمل](https://lmstudio.ai/blog/free-for-work). أحدث إصدار: [0.4.31](https://lmstudio.ai/changelog/lmstudio) بتاريخ 9 ديسمبر 2026. القيد: الأداة تعتمد على النموذج وقد لا تظهر للملفات المستوردة. مناسب للانتقال السريع من التنزيل إلى المحادثة دون خادم أو Docker.",
          "<strong>SillyTavern</strong> (AGPL-3.0) واجهة واسعة الإعداد مبنية حول قوالب الموجهات وبطاقات الشخصيات وكتب العالم، وتتصل بـ KoboldAI وOllama والواجهات المتوافقة مع OpenAI وغيرها. يمكنك فحص التفكير بها، لكن قوتها في التحكم بالموجهات والسياق. أحدث إصدار: [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1) بتاريخ 19 نوفمبر 2026. القيد: تعلمها أصعب. مناسبة لهندسة الموجهات والعمل بالشخصيات.",
          "<strong>Jan</strong> تطبيق مكتبي مجاني مفتوح المصدر (Apache 2.0) من Menlo Research. يصف [سجل التغييرات](https://www.jan.ai/changelog) للإصدار 0.8.3 خطاً زمنياً موحداً للتفكير واستخدام الأدوات. ويظل وضوح العرض مرتبطاً بقالب المحادثة للنموذج. أحدث إصدار: [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8) بتاريخ 28 أكتوبر 2026. مناسب لمن يريد بديلاً مفتوحاً لـ LM Studio.",
          "<strong>LibreChat</strong> (ترخيص MIT) منصة محادثة ذاتية الاستضافة لعدة مزودين، منها الخوادم المحلية المتوافقة مع OpenAI. فيها إعدادات للتفكير حسب المزود، وخيار «thinkingDisplay» يخص نماذج Claude من Anthropic لا النماذج المحلية. أحدث إصدار: [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9) بتاريخ 17 نوفمبر 2026. القيد: عليك إعداد ملف YAML وتشغيل الخدمة بنفسك. مناسبة للمطورين الذين يجمعون بين المحلي والسحابي.",
          'لا تعتمد على الادعاءات التسويقية العامة لواجهة ما بشأن دعم التفكير. اختبر النموذج والخلفية وقالب المحادثة الدقيق الذي تخطط لاستخدامه — قد تحلل أداة ما تنسيق تفكير نموذج بشكل مثالي وتفشل في التعرف على تنسيق نموذج آخر.',
          '<strong>استغنِ تمامًا عن أدوات عرض التفكير المتخصصة</strong> إذا كنت تهتم فقط بالإجابة النهائية لنموذج ما — فأي واجهة محادثة محلية عامة الغرض تفي بالغرض في هذه الحالة، ولا حاجة لأي من الأدوات أعلاه فقط للحصول على إجابة من نموذج استدلال.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'جرّب Open WebUI (مجانية، ذاتية الاستضافة)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'تنزيل LM Studio (مجاني)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'اكتشف SillyTavern (مجانية، مفتوحة المصدر)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'تنزيل Jan (مجاني، مفتوح المصدر)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'اكتشف LibreChat (مجانية، ذاتية الاستضافة)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI مقابل LM Studio',
        content: [
          '<strong>كلاهما مجاني، لكنهما يستهدفان إعدادات مختلفة.</strong> تستبدل Open WebUI سهولة التثبيت بمرونة الاستضافة الذاتية؛ ويستبدل LM Studio جزءًا من هذه المرونة بتجربة سطح مكتب بمثبّت واحد.',
        ],
        columns: ['الميزة', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            'الميزة': 'عرض التفكير',
            'Open WebUI': 'بلوك "Thought" قابل للطي',
            'LM Studio': 'مفتاح تلقائي (نماذج الكتالوج)',
          },
          {
            'الميزة': 'الترخيص / التكلفة',
            'Open WebUI': "Open WebUI License، ذاتي الاستضافة",
            'LM Studio': "مغلق المصدر، مجاني للعمل",
          },
          {
            'الميزة': 'الإعداد',
            'Open WebUI': 'Docker/Python + خلفية',
            'LM Studio': 'مثبّت واحد',
          },
          {
            'الميزة': 'التكامل مع Ollama',
            'Open WebUI': 'أصلي',
            'LM Studio': 'عبر خادم محلي / API',
          },
          {
            'الميزة': 'الوصول',
            'Open WebUI': 'متصفح، أجهزة متعددة',
            'LM Studio': 'يركّز على سطح المكتب',
          },
          {
            'الميزة': 'الأفضل لـ',
            'Open WebUI': 'الاستضافة الذاتية، المستخدمون المتقدمون',
            'LM Studio': 'المبتدئون، أسرع إعداد',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: 'ما يجب التحقق منه قبل شراء أجهزة لنماذج الاستدلال',
        content: [
          'تولّد نماذج الاستدلال رموز "تفكير" إضافية قبل إجابتها النهائية، ما يعني رموزًا إجمالية أكثر لكل إجابة مقارنة بنموذج غير استدلالي — وهذا يزيد من وقت الاستجابة والضغط على الذاكرة معًا. الواجهة ليست سوى جزء واحد من إعداد استدلال قابل للاستخدام؛ والأجهزة الكامنة خلفها مهمة بالقدر نفسه.',
          'للحصول على إعداد مخصص يعمل باستمرار، راجع دليلنا الكامل: [أفضل جهاز mini PC لخادم Ollama يعمل باستمرار](/ar/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**الذاكرة العشوائية (RAM) أو الذاكرة الموحّدة:** المزيد من الذاكرة يسمح بتشغيل نماذج مكمَّمة أكبر دون التبديل إلى القرص.',
          '**ذاكرة VRAM في وحدة معالجة الرسومات أو عرض النطاق الترددي لذاكرة Apple Silicon:** يحدد هذا سرعة توليد رموز التفكير الإضافية فعليًا، وليس فقط ما إذا كان النموذج سيُحمَّل أصلًا.',
          '**التخزين:** النماذج القادرة على الاستدلال ليست أصغر من نظيراتها غير الاستدلالية — خصص نفس مساحة التخزين التي تُقاس بعدة جيجابايتات لكل نموذج.',
          '**التبريد المستمر:** تُبقي جلسة استدلال طويلة الحاسوب المحمول أو جهاز mini PC تحت حمل لفترة أطول من إجابة قصيرة نموذجية، وهو ما يهم لتقييد الأداء الحراري أكثر من أدائه في الذروة القصيرة.',
          '**طول السياق:** تستهلك المحادثات الطويلة ومخرجات التفكير المطوّلة نفس نافذة السياق — خصص هامشًا أكبر مما تخصصه لنموذج غير استدلالي.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'تحقق من سعر Mac Mini M6 على Amazon',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'كيفية اختبار عرض التفكير قبل الالتزام بواجهة',
        content: [
          'اختبر النموذج ونفس الأمر النصي في كل واجهة مرشحة. هذا يعزل سلوك الواجهة عن سلوك النموذج، لأن نموذجًا يستدل بشكل جيد قد يُحلَّل بشكل سيئ من قِبل واجهة أمامية معينة رغم ذلك.',
        ],
        items: [
          '1. ثبّت الواجهة أو شغّلها واربطها بنفس الخلفية المحلية — Ollama، أو خادم محلي متوافق مع OpenAI — التي تخطط لاستخدامها في أماكن أخرى.',
          '2. حمّل نفس النموذج القادر على الاستدلال في كل واجهة تختبرها، بدلًا من مقارنة نماذج مختلفة بين الأدوات.',
          '3. اطرح سؤالًا متعدد الخطوات، مثل مقارنة تكوينين تقنيين، يجبر النموذج على التفكير قبل الإجابة.',
          '4. تحقق مما إذا كانت مخرجات التفكير منفصلة بصريًا عن الإجابة النهائية، وليست مجرد موجودة في مكان ما ضمن الإجابة.',
          '5. تأكد من أن قسم التفكير يمكن فعلًا توسيعه وطيه، وليس مجرد متمايز بلون أو مسافة بادئة.',
          '6. اختبر ما إذا كان يمكن إيقاف وضع التفكير لنفس النموذج، إذا كنت تريد أيضًا خيارًا أسرع للأسئلة البسيطة.',
          '7. كرّر الاختبار في محادثة جديدة — تتصرف بعض الواجهات بشكل مختلف في أول رسالة من الجلسة مقارنة بالرسائل اللاحقة.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'خلاصتنا',
        content: [
          'Open WebUI هي الخيار العام الأقوى لعرض رموز التفكير في نموذج لغوي محلي — إذ يغطي عرضها القابل للطي، وتكاملها الأصلي مع Ollama، ووصولها عبر المتصفح أوسع نطاق من الإعدادات. يُعد LM Studio الخيار الأفضل إذا كنت تريد أسرع طريق من التنزيل إلى المحادثة دون تشغيل خادم. لا يستحق SillyTavern العناء إلا إذا كان التحكم بالأوامر النصية والشخصيات أهم بالنسبة لك من عرض تفكير نظيف افتراضيًا، ويُعد LibreChat الخيار الموجّه للمطورين بمجرد أن تُشغّل عدة مزودي نماذج بالتوازي.',
          'أيًا كان اختيارك، يبقى العامل الحاسم واحدًا: اختبر النموذج والخلفية وقالب المحادثة الدقيق الذي تخطط لاستخدامه فعليًا، لأن تنسيق رموز التفكير غير موحّد بين النماذج.',
        ],
      },
      faq: {
        id: 'faq',
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: 'هل تُصدر جميع نماذج الاستدلال المحلية سلسلة التفكير بنفس التنسيق؟',
            a: 'لا — تختلف رموز أو وسوم الفصل المستخدمة لتمييز محتوى التفكير حسب عائلة النموذج. تحتاج الواجهة إلى منطق تحليل محدد لكل تنسيق تدعمه، ولهذا لا تتعامل كل واجهة أمامية بنفس الجودة مع مخرجات كل نموذج استدلال.',
          },
          {
            q: 'هل يؤدي عرض رموز التفكير إلى إبطاء الاستدلال؟',
            a: 'لا — تُولَّد رموز التفكير كجزء من الاستدلال العادي بغض النظر عما إذا كانت الواجهة تعرضها أم لا. الواجهة المدركة للتفكير تغيّر فقط طريقة عرض هذا المحتوى المُولَّد مسبقًا، وليس سرعة إنتاجه.',
          },
          {
            q: 'هل يمكنني استخدام واجهة محادثة عامة الغرض مع نموذج استدلال حتى دون دعم رموز التفكير؟',
            a: 'نعم — ستستمر في العمل وإنتاج الإجابات، لكن محتوى التفكير سيظهر إما كجزء من نص الإجابة العادي أو يُعالَج بشكل غير متسق، بدلًا من أن يكون منفصلًا بوضوح لتسهيل فحصه.',
          },
          {
            q: 'هل عرض رموز التفكير مفيد لأي غرض غير الفضول؟',
            a: 'نعم — إنه مفيد فعليًا في تصحيح الإجابات غير المتوقعة، والتحقق من أن النموذج راعى القيود الصحيحة قبل الإجابة، وبناء الثقة في مخرجات النموذج في المهام التي تكون فيها عملية التفكير مهمة بقدر أهمية الإجابة النهائية.',
          },
          {
            q: 'هل Open WebUI أفضل من LM Studio؟',
            a: 'لا يوجد أفضل بشكل مطلق بينهما. Open WebUI أكثر مرونة للاستضافة الذاتية والوصول عبر المتصفح والنشر القائم على Ollama؛ بينما LM Studio أسهل في التثبيت وأنسب لسير عمل سطح مكتب لمستخدم واحد دون الحاجة لإدارة خادم.',
          },
          {
            q: 'هل يجب أن يبقى وضع التفكير مفعّلًا دائمًا؟',
            a: 'لا — يكون التفكير أكثر فائدة في مهام البرمجة الصعبة والرياضيات والتخطيط والتحليل. أما بالنسبة للأسئلة البسيطة، فإن تعطيله، عند دعم النموذج لمفتاح تبديل، يقلل من زمن الاستجابة واستهلاك الرموز غير الضروري.',
          },
        {"q":"ما نماذج التفكير المحلية التي يمكنني استخدامها مع هذه الواجهات؟","a":"من الأمثلة الشائعة Qwen3 وDeepSeek-R1 وGPT-OSS، ويستخدمها [توثيق التفكير في Ollama](https://docs.ollama.com/capabilities/thinking) لشرح إرجاع التفكير منفصلاً عن الإجابة. ويتوقف الأنسب أساساً على حجم RAM أو VRAM لديك."},
        {"q":"كيف أغير جهد التفكير أو أوقفه؟","a":"في Open WebUI افتح Advanced Params واضبط «think (Ollama)» على true أو false أو مستوى مثل low أو medium أو high ([التوثيق](https://docs.openwebui.com/features/models/reasoning-models)). وفي LM Studio استخدم أداة التحكم الظاهرة للنموذج. لا تدعم كل النماذج كل المستويات."},
        ],
      },
      related: {
        id: 'related',
        title: 'قراءة ذات صلة',
        items: [
          '[أفضل واجهة أمامية لـ Ollama](/ar/prompt-bites/best-frontend-for-ollama) — مقارنة أوسع للواجهات الأمامية تتجاوز عرض التفكير',
          '[Ollama مقابل LM Studio](/ar/prompt-bites/ollama-vs-lm-studio) — سطر الأوامر مقابل تطبيق سطح المكتب',
          '[أفضل جهاز mini PC لخادم Ollama يعمل باستمرار](/ar/prompt-bites/best-mini-pc-for-ollama-server-always-on) — الأجهزة اللازمة لتشغيل نماذج الاستدلال محليًا',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/best-local-llm-reasoning-ui-overview-hero-ko.webp',
    title: '2026년 로컬 LLM 추론 토큰 표시 최적 UI',
    seoTitle: "로컬 LLM 추론 토큰 보기에 좋은 UI (2026년)",
    metaDescription: 'Open WebUI, LM Studio, SillyTavern, Jan, LibreChat을 비교해 로컬 LLM 추론 토큰을 표시하는 최적 UI와 선택 전 확인할 사항을 소개합니다.',
    publishDate: '2026-07-15',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: "2027-06-11",
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Mac Mini M6'],
    educationalLevel: 'Intermediate',
    audience: '추론 모델의 chain-of-thought 출력을 표시하는 로컬 채팅 UI를 선택하는 개발자',
    affiliateDisclosure: true,
    siblingBites: ['best-frontend-for-ollama', 'ollama-vs-lm-studio', 'best-mini-pc-for-ollama-server-always-on'],
    is_living_page: false,
    leadAnswerBlock: "<strong>로컬 모델의 추론 토큰을 보려면 Open WebUI를 추천합니다. 모델의 생각을 답변 위의 접을 수 있는 \"Thought\" 블록에 보여 주며, Ollama와 OpenAI 호환 백엔드에서 작동합니다.</strong> 직접 호스팅하는 웹 앱보다 모델 다운로드가 내장된 데스크톱 앱을 원한다면 LM Studio가 더 간단합니다. 표시 결과는 모델의 출력 형식에도 좌우되므로 사용할 모델로 직접 시험해 보십시오.",
    quickAnswerTop: {
      ko: {
        question: '어떤 로컬 LLM UI가 추론 토큰을 가장 잘 표시합니까?',
        answer: "Open WebUI는 추론을 접을 수 있는 Thought 블록에 보여 주고 Ollama와 기본 연동됩니다. LM Studio는 지원 모델에 추론 설정을 제공하는 더 간단한 데스크톱 앱입니다. SillyTavern은 프롬프트와 캐릭터 작업에, Jan은 LM Studio의 오픈 소스 대안으로, LibreChat은 여러 공급자를 쓰는 개발자에게 맞습니다.",
        bullets: [
          "Open WebUI는 모델의 생각을 접을 수 있는 \"Thought\" 블록에 표시하고 Ollama에 기본 연결됩니다. 자체 라이선스로 소스를 공개합니다",
          "LM Studio는 지원 모델에 추론 설정을 제공하며 개인과 업무 용도 모두 무료입니다",
          '추론 토큰 형식은 표준화되어 있지 않으므로, 선택한 모델이 실제로 출력하는 태그에 특화된 파싱 지원이 UI에 필요합니다',
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "종합 추천: Open WebUI. 접을 수 있는 추론 표시, Ollama 기본 지원, 자체 호스팅",
          '초보자 추천: LM Studio — 카탈로그 모델에 대한 자동 사고 모드 감지 기능을 갖춘 무료 데스크톱 앱',
          '고급 프롬프트 추천: SillyTavern — 다양한 백엔드에 걸친 깊은 프롬프트 및 캐릭터 제어, 추론 표시에 특화되지 않음',
          "가벼운 선택: Jan. 오픈 소스(Apache 2.0) 데스크톱 앱",
          "개발자용: LibreChat. 여러 모델 공급자를 지원하는 자체 호스팅 채팅 플랫폼",
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: "로컬 모델의 추론을 보려면 Open WebUI를 추천하며, 초보자에게는 LM Studio가 더 간단합니다." },
          { type: 'plain-terms', text: '쉽게 말해, 모델의 "생각"을 최종 답변과 명확히 구분해서 보여주는 채팅 앱을 선택하라는 것입니다. 둘을 하나의 텍스트 블록에 섞어서 보여주는 앱은 피하십시오.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '추론 토큰 표시에 최적인 로컬 LLM UI',
        content: [
          '<strong>Open WebUI, LM Studio, SillyTavern, Jan, LibreChat은 추론 모델 출력을 다루는 데 가장 강력한 로컬 LLM 인터페이스입니다.</strong> 각 도구는 chain-of-thought를 서로 다르게 파싱하며, 모든 모델의 태그 형식을 동일하게 처리하는 도구는 없습니다 — 최적의 선택은 셀프 호스팅 브라우저 앱, 가장 간단한 데스크톱 구성, 깊은 프롬프트 제어, 가벼운 대안, 또는 여러 제공업체에 걸친 개발자급 유연성 중 무엇을 원하는지에 달려 있습니다.',
          "<strong>Open WebUI</strong>는 Ollama를 중심으로 한 자체 호스팅 웹 UI로 OpenAI 호환 API에도 연결됩니다. 별도 필드나 &lt;think&gt; 같은 태그에서 추론을 읽어 접을 수 있는 \"Thought\" 블록에 표시합니다([문서](https://docs.openwebui.com/features/models/reasoning-models)). [라이선스](https://github.com/open-webui/open-webui/blob/main/LICENSE)는 소스를 공개하지만 MIT가 아니며, 소규모 배포 등의 예외를 빼면 Open WebUI 브랜드 제거를 제한합니다. 최신 버전: [v0.14.0](https://github.com/open-webui/open-webui/releases/tag/v0.14.0), 2026년 12월 7일. 단점: Docker나 Python과 백엔드가 필요해 설치가 더 번거롭습니다. 자체 호스팅과 여러 기기 접속에 적합합니다.",
          "<strong>LM Studio</strong>는 모델 검색, 다운로드, 채팅을 한데 묶은 Windows, macOS, Linux용 데스크톱 앱입니다. 지원 모델에는 추론 설정이 나타나며, 켜기/끄기만 되는 모델도 있고 여러 단계를 고를 수 있는 모델도 있습니다. 소스 비공개이며 [개인과 업무 용도 모두 무료](https://lmstudio.ai/blog/free-for-work)입니다. 최신 버전: [0.4.31](https://lmstudio.ai/changelog/lmstudio), 2026년 12월 9일. 단점: 설정은 모델에 따라 다르며 외부에서 가져온 파일에는 없을 수 있습니다. 서버나 Docker 없이 바로 쓰려는 사용자에게 적합합니다.",
          "<strong>SillyTavern</strong>(AGPL-3.0)은 프롬프트 프리셋, 캐릭터 카드, 로어북 중심의 설정 폭이 넓은 프런트엔드로 KoboldAI, Ollama, OpenAI 호환 API 등 많은 백엔드에 연결됩니다. 추론 확인도 가능하지만 강점은 프롬프트와 문맥 제어입니다. 최신 버전: [1.19.1](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1), 2026년 11월 19일. 단점: 익히기가 더 어렵습니다. 프롬프트 엔지니어링과 캐릭터 작업에 적합합니다.",
          "<strong>Jan</strong>은 Menlo Research의 무료 오픈 소스(Apache 2.0) 데스크톱 앱입니다. 0.8.3 버전 [변경 기록](https://www.jan.ai/changelog)에는 추론과 도구 사용을 함께 보여 주는 타임라인이 나옵니다. 깔끔한 표시 여부는 모델의 채팅 템플릿에도 달려 있습니다. 최신 버전: [v0.8.8](https://github.com/janhq/jan/releases/tag/v0.8.8), 2026년 10월 28일. LM Studio의 오픈 소스 대안을 원하는 사용자에게 적합합니다.",
          "<strong>LibreChat</strong>(MIT 라이선스)은 로컬 OpenAI 호환 백엔드를 포함해 여러 공급자를 지원하는 자체 호스팅 채팅 플랫폼입니다. 공급자별 추론 설정이 있으며, \"thinkingDisplay\" 옵션은 Anthropic의 Claude 모델용이고 로컬 모델용이 아닙니다. 최신 버전: [v0.8.9](https://github.com/LibreChat-AI/LibreChat/releases/tag/v0.8.9), 2026년 11월 17일. 단점: YAML 파일을 설정하고 서비스를 직접 운영해야 합니다. 로컬과 클라우드를 함께 쓰는 개발자에게 적합합니다.",
          'UI의 일반적인 마케팅 문구만 믿지 마십시오. 실제로 사용할 모델, 백엔드, 채팅 템플릿으로 테스트하십시오 — 어떤 도구가 한 모델의 추론 형식은 완벽하게 파싱하면서 다른 모델의 형식은 전혀 인식하지 못할 수 있습니다.',
          '<strong>모델의 최종 답변에만 관심이 있다면 전문 추론 표시 도구는 완전히 건너뛰어도 됩니다.</strong> 그런 용도에는 범용 로컬 채팅 프런트엔드로도 충분하며, 단순히 추론 모델에서 답변을 얻는 데는 위에 나온 어떤 도구도 필수가 아닙니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://openwebui.com',
            productName: 'Open WebUI',
            productCategory: 'dev-tool',
            label: 'Open WebUI 사용해 보기 (무료, 셀프 호스팅)',
          },
          {
            url: 'https://lmstudio.ai',
            productName: 'LM Studio',
            productCategory: 'dev-tool',
            label: 'LM Studio 다운로드 (무료)',
          },
          {
            url: 'https://sillytavern.app',
            productName: 'SillyTavern',
            productCategory: 'dev-tool',
            label: 'SillyTavern 알아보기 (무료, 오픈소스)',
          },
          {
            url: 'https://jan.ai',
            productName: 'Jan',
            productCategory: 'dev-tool',
            label: 'Jan 다운로드 (무료, 오픈소스)',
          },
          {
            url: 'https://www.librechat.ai',
            productName: 'LibreChat',
            productCategory: 'dev-tool',
            label: 'LibreChat 알아보기 (무료, 셀프 호스팅)',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Open WebUI 대 LM Studio',
        content: [
          '<strong>둘 다 무료지만, 대상으로 하는 구성이 다릅니다.</strong> Open WebUI는 손쉬운 설치를 셀프 호스팅의 유연성과 맞바꾸고, LM Studio는 그 유연성의 일부를 단일 설치 프로그램 기반의 데스크톱 경험과 맞바꿉니다.',
        ],
        columns: ['기능', 'Open WebUI', 'LM Studio'],
        rows: [
          {
            '기능': '추론 표시',
            'Open WebUI': '접이식 "Thought" 블록',
            'LM Studio': '자동 전환(카탈로그 모델)',
          },
          {
            '기능': '라이선스/비용',
            'Open WebUI': "Open WebUI License, 자체 호스팅",
            'LM Studio': "소스 비공개, 업무용도 무료",
          },
          {
            '기능': '설치',
            'Open WebUI': 'Docker/Python + 백엔드',
            'LM Studio': '단일 설치 프로그램',
          },
          {
            '기능': 'Ollama 통합',
            'Open WebUI': '네이티브',
            'LM Studio': '로컬 서버/API 경유',
          },
          {
            '기능': '접근 방식',
            'Open WebUI': '브라우저, 다중 기기',
            'LM Studio': '데스크톱 중심',
          },
          {
            '기능': '최적 대상',
            'Open WebUI': '셀프 호스팅, 파워 유저',
            'LM Studio': '초보자, 가장 빠른 설치',
          },
        ],
      },
      hardwareCheck: {
        id: 'hardware-check',
        title: '추론 모델용 하드웨어 구매 전 확인할 사항',
        content: [
          '추론 모델은 최종 답변을 내놓기 전에 추가로 "생각" 토큰을 생성하므로, 비추론 모델보다 답변당 총 토큰 수가 많아지고, 이는 응답 시간과 메모리 부담을 모두 늘립니다. UI는 사용 가능한 추론 환경의 한 부분일 뿐이며, 그 뒤에 있는 하드웨어도 그만큼 중요합니다.',
          '상시 가동 전용 구성이 필요하다면 전체 가이드를 참고하십시오: [상시 가동 Ollama 서버를 위한 최고의 미니 PC](/ko/prompt-bites/best-mini-pc-for-ollama-server-always-on).',
        ],
        items: [
          '**RAM 또는 통합 메모리:** 메모리가 많을수록 디스크로 스와핑하지 않고도 더 큰 양자화 모델을 실행할 수 있습니다.',
          '**GPU VRAM 또는 Apple Silicon 메모리 대역폭:** 모델이 로드되는지 여부뿐 아니라, 추가 추론 토큰이 실제로 얼마나 빠르게 생성되는지를 결정합니다.',
          '**저장공간:** 추론 기능이 있는 모델이 비추론 모델보다 작지 않으므로, 모델당 동일하게 수 기가바이트 단위의 저장공간을 확보해야 합니다.',
          '**지속적인 냉각:** 긴 추론 과정은 일반적인 짧은 응답보다 노트북이나 미니 PC를 더 오래 고부하 상태로 유지시키며, 이는 순간 성능보다 열 스로틀링에 더 큰 영향을 줍니다.',
          '**컨텍스트 길이:** 긴 대화와 장황한 추론 출력은 같은 컨텍스트 윈도우를 소모하므로, 비추론 모델보다 더 넉넉한 여유를 확보해야 합니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+Mini+M6',
            productName: 'Apple Mac Mini M6',
            productCategory: 'mac',
            label: 'Amazon에서 Mac Mini M6 가격 확인하기',
          },
        ],
      },
      howToTest: {
        id: 'how-to-test',
        title: 'UI를 선택하기 전에 추론 표시를 테스트하는 방법',
        content: [
          '각 후보 UI에서 동일한 모델과 동일한 프롬프트를 테스트하십시오. 이렇게 하면 UI 자체의 동작을 모델의 동작과 분리해서 볼 수 있습니다. 추론을 잘하는 모델이라도 특정 프런트엔드에서는 제대로 파싱되지 않을 수 있기 때문입니다.',
        ],
        items: [
          '1. 해당 프런트엔드를 설치하거나 실행하고, 다른 곳에서도 사용할 예정인 동일한 로컬 백엔드(Ollama 또는 OpenAI 호환 로컬 서버)에 연결하십시오.',
          '2. 도구마다 서로 다른 모델을 비교하지 말고, 테스트하는 모든 UI에서 동일한 추론 가능 모델을 로드하십시오.',
          '3. 두 가지 기술 구성을 비교하는 등, 모델이 답변 전에 추론하도록 강제하는 다단계 질문을 하십시오.',
          '4. 추론 출력이 답변 어딘가에 단순히 존재하는지가 아니라, 최종 답변과 시각적으로 분리되어 있는지 확인하십시오.',
          '5. 추론 섹션이 단순히 색상이나 들여쓰기로만 구분되는 것이 아니라 실제로 펼치고 접을 수 있는지 확인하십시오.',
          '6. 간단한 질문을 위한 빠른 경로도 원한다면, 동일한 모델에서 추론 모드를 끌 수 있는지 테스트하십시오.',
          '7. 새 대화에서 테스트를 반복하십시오 — 일부 UI는 세션의 첫 메시지와 이후 메시지에서 다르게 동작합니다.',
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '로컬 LLM 추론 토큰을 표시하는 데 종합적으로 가장 강력한 선택은 Open WebUI입니다. 접이식 추론 표시, 네이티브 Ollama 통합, 브라우저 접근이 가장 폭넓은 구성을 지원합니다. 서버를 운영하지 않고 다운로드에서 채팅까지 가장 빠르게 도달하고 싶다면 LM Studio가 더 나은 선택입니다. SillyTavern은 기본적으로 깔끔한 추론 표시보다 프롬프트와 캐릭터 제어가 더 중요할 때만 가치가 있으며, LibreChat은 여러 모델 제공업체를 병행 운용하게 되었을 때 개발자 지향적인 선택지입니다.',
          '어떤 도구를 선택하든 결정적인 기준은 동일합니다. 추론 토큰 형식은 모델마다 표준화되어 있지 않으므로, 실제로 사용할 모델, 백엔드, 채팅 템플릿으로 테스트하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: "자주 묻는 질문",
        faqs: [
          {
            q: '모든 로컬 추론 모델이 동일한 형식으로 chain-of-thought를 출력합니까?',
            a: '아닙니다 — 추론 내용을 표시하는 데 사용되는 구분 토큰이나 태그는 모델 계열에 따라 다릅니다. UI는 지원하는 각 형식마다 구체적인 파싱 로직이 필요하며, 이 때문에 모든 프런트엔드가 모든 추론 모델의 출력을 동일하게 잘 처리하는 것은 아닙니다.',
          },
          {
            q: '추론 토큰을 보는 것이 추론 속도를 느리게 만듭니까?',
            a: '아닙니다 — 추론 토큰은 UI가 이를 표시하는지 여부와 관계없이 일반적인 추론 과정의 일부로 생성됩니다. 추론에 특화된 UI는 이미 생성된 콘텐츠를 표시하는 방식만 바꿀 뿐, 생성 속도에는 영향을 주지 않습니다.',
          },
          {
            q: '추론 토큰 지원이 없어도 범용 채팅 UI를 추론 모델과 함께 사용할 수 있습니까?',
            a: '가능합니다 — 여전히 작동하고 답변을 생성하지만, 추론 내용은 명확히 분리되어 쉽게 확인할 수 있는 형태가 아니라 일반 응답 텍스트의 일부로 표시되거나 일관되지 않게 처리될 수 있습니다.',
          },
          {
            q: '추론 토큰 표시는 단순한 호기심 이상의 용도로도 유용합니까?',
            a: '예 — 예상치 못한 답변을 디버깅하거나, 모델이 응답 전에 올바른 제약 조건을 고려했는지 검증하거나, 추론 과정이 최종 답변만큼 중요한 작업에서 모델 출력에 대한 신뢰를 구축하는 데 실질적으로 유용합니다.',
          },
          {
            q: 'Open WebUI가 LM Studio보다 낫습니까?',
            a: '어느 한쪽이 항상 낫다고 할 수는 없습니다. Open WebUI는 셀프 호스팅, 브라우저 접근, Ollama 기반 배포에서 더 유연하며, LM Studio는 설치가 더 쉽고 서버 관리가 필요 없는 단일 사용자 데스크톱 워크플로에 더 적합합니다.',
          },
          {
            q: '추론 모드를 항상 켜 두어야 합니까?',
            a: '아닙니다 — 추론은 어려운 코딩, 수학, 계획, 분석 작업에서 가장 유용합니다. 간단한 질문에는 모델이 전환 기능을 지원하는 경우 추론을 끄면 지연 시간과 불필요한 토큰 소비를 줄일 수 있습니다.',
          },
        {"q":"이 UI들에서 어떤 로컬 추론 모델을 쓸 수 있습니까?","a":"흔한 예는 Qwen3, DeepSeek-R1, GPT-OSS이며, [Ollama의 thinking 문서](https://docs.ollama.com/capabilities/thinking)는 이 모델들로 추론이 답변과 분리되어 반환되는 방식을 설명합니다. 어떤 모델이 맞는지는 주로 RAM이나 VRAM에 달려 있습니다."},
        {"q":"추론 강도를 바꾸거나 생각 기능을 끄려면 어떻게 합니까?","a":"Open WebUI에서는 Advanced Params를 열어 \"think (Ollama)\"를 true, false 또는 low, medium, high 같은 단계로 설정합니다([문서](https://docs.openwebui.com/features/models/reasoning-models)). LM Studio에서는 해당 모델에 표시되는 추론 설정을 사용합니다. 모든 모델이 모든 단계를 지원하지는 않습니다."},
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[Ollama용 최고의 프런트엔드](/ko/prompt-bites/best-frontend-for-ollama) — 추론 표시를 넘어선 더 폭넓은 프런트엔드 비교',
          '[Ollama 대 LM Studio](/ko/prompt-bites/ollama-vs-lm-studio) — 명령줄과 데스크톱 앱의 장단점',
          '[상시 가동 Ollama 서버를 위한 최고의 미니 PC](/ko/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 추론 모델을 로컬에서 실행하기 위한 하드웨어',
        ],
      },
    },
  },
}
