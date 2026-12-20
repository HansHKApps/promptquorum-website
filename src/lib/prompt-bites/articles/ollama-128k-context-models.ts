import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-en.webp',
    title: 'Which Ollama Models Support 128K Context?',
    dateModified: '2026-12-20',
    seoTitle: "Ollama 128K Context Models 2026: Tags, num_ctx, VRAM",
    metaDescription: "Which Ollama models list 128K context or more, how much memory the KV cache needs, and how to set num_ctx so the full window is really used. 2026.",
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    current_models_mentioned: ['Llama 3.1 8B', 'Gemma 3 12B', 'gpt-oss 20B', 'Gemma 4 12B', 'Qwen 3.5 9B', 'Qwen3-30B-A3B', 'Qwen3-Coder 30B', 'GLM-4.7-Flash', 'Muse Glimmer 1.5', 'Qwen4-35B-A3B'],
    current_hardware_mentioned: [],
    educationalLevel: 'Advanced',
    audience: 'Developers needing long context windows for local LLMs',
    parentArticle: '/local-llms/long-context-local-llms',
    siblingBites: ['which-ollama-models-support-vision', 'can-you-run-qwen3-on-ollama'],
    is_living_page: false,
    leadAnswerBlock: "Llama 3.1 8B, Gemma 3 12B and gpt-oss 20B list 128K context in Ollama's library, and Qwen3 30B lists 256K. A listed window is not an allocated one: below 24 GiB VRAM, Ollama starts at 4K until you raise num_ctx.",
    quickAnswerTop: {
      en: {
        question: "Which Ollama models support 128K context?",
        answer: "Llama 3.1 8B (128K) and many newer models list 128K or more on Ollama. To use it you must raise num_ctx. For Llama 3.1 8B, the KV cache alone needs about 16 GiB at 128K with default f16 precision, on top of the 4.9 GB of weights.",
        bullets: [
          "Llama 3.1 8B: 128K, about 20.6 GiB minimum at full context (calculated)",
          "Qwen3 30B: 256K listed, far more than 24 GB of memory at full length",
          "Run ollama ps to see the context that was really allocated",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Many Ollama models list 128K or more; the listed number is a maximum, not what is allocated",
          "Below 24 GiB VRAM Ollama defaults to 4K, from 24 to 48 GiB to 32K",
          "Llama 3.1 8B at 128K needs about 20.6 GiB with f16 cache (calculated, not measured)",
          "Set <code>num_ctx</code> to what the task needs and check it with <code>ollama ps</code>",
        ],
      },
      body1: {
        title: "Which Models List 128K or More",
        content: [
          "<strong>Many Ollama models list 128K context or more; a listed window does not guarantee useful answers across all of it.</strong> Research on the \"lost in the middle\" effect found that models can miss information placed in the middle of a long input.",
          "Ollama lists <strong>Llama 3.1 8B</strong> at 128K and <strong>Qwen3 30B</strong> (a mixture-of-experts model that activates about 3B of its 30B parameters per token) at 256K. Most other dense Qwen3 sizes are listed at 40K; the 4B tag is listed at 256K.",
          "The download size below is the weight file only. Memory for the context comes on top. Muse Glimmer 1.5 and Qwen4 are very recent entries, so check their library pages for version requirements before you rely on them.",
        ],
        columns: [
          "Ollama tag",
          "Download",
          "Listed context",
        ],
        rows: [
          {
            "Ollama tag": "llama3.1:8b",
            Download: "4.9 GB",
            "Listed context": "128K",
          },
          {
            "Ollama tag": "gemma3:12b",
            Download: "8.2 GB",
            "Listed context": "128K",
          },
          {
            "Ollama tag": "gpt-oss:20b",
            Download: "14 GB",
            "Listed context": "128K",
          },
          {
            "Ollama tag": "gemma4:12b",
            Download: "7.7–8.0 GB",
            "Listed context": "256K",
          },
          {
            "Ollama tag": "qwen3.5:9b",
            Download: "6.6–7.6 GB",
            "Listed context": "256K",
          },
          {
            "Ollama tag": "qwen3:30b",
            Download: "19 GB",
            "Listed context": "256K",
          },
          {
            "Ollama tag": "qwen3-coder:30b",
            Download: "19 GB",
            "Listed context": "256K",
          },
          {
            "Ollama tag": "glm-4.7-flash",
            Download: "19 GB",
            "Listed context": "198K",
          },
          {
            "Ollama tag": "muse-glimmer-1.5",
            Download: "19 GB",
            "Listed context": "1M",
          },
          {
            "Ollama tag": "qwen4:35b-a3b",
            Download: "37 GB",
            "Listed context": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B (128K) and Qwen3 30B (256K) are two well-established choices in the Ollama library for long context, alongside several newer models that list 128K to 1M.",
          },
          {
            type: "plain-terms",
            text: "The number in the library is the longest input the model can accept. Ollama only reserves memory for the length set in num_ctx, so a long document is cut off if num_ctx is smaller than the document.",
          },
        ],
      },
      body2: {
        title: "The VRAM Cost of Long Context",
        content: [
          "<strong>At 128K, the KV cache of Llama 3.1 8B is about 16 GiB, more than three times the 4.9 GB of weights.</strong> The KV cache stores attention state for every token and is reserved at model load, sized by num_ctx.",
          "The table is calculated from the model configuration (2 × 32 layers × 8 key/value heads × 128 head size × 2 bytes per token), not measured (this model uses grouped query attention). Totals add only the weights (about 4.6 GiB), so treat them as a minimum.",
          "Qwen3 30B uses 4 key/value heads and 48 layers: its f16 cache alone is about 12 GiB at 128K and 24 GiB at 256K, before 19 GB of weights. Models with sliding-window or linear attention need less than this formula gives.",
          "To shrink the cache, set <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> (about half of f16) or <code>q4_0</code> (about a quarter) on the server. Ollama applies it when Flash Attention is active; q4_0 loses more precision, especially at long context.",
        ],
        columns: [
          "Context",
          "KV cache f16",
          "KV cache q8_0",
          "Total, f16 (min.)",
        ],
        rows: [
          {
            Context: "4K",
            "KV cache f16": "0.5 GiB",
            "KV cache q8_0": "0.25 GiB",
            "Total, f16 (min.)": "5.1 GiB",
          },
          {
            Context: "16K",
            "KV cache f16": "2 GiB",
            "KV cache q8_0": "1 GiB",
            "Total, f16 (min.)": "6.6 GiB",
          },
          {
            Context: "32K",
            "KV cache f16": "4 GiB",
            "KV cache q8_0": "2 GiB",
            "Total, f16 (min.)": "8.6 GiB",
          },
          {
            Context: "64K",
            "KV cache f16": "8 GiB",
            "KV cache q8_0": "4 GiB",
            "Total, f16 (min.)": "12.6 GiB",
          },
          {
            Context: "128K",
            "KV cache f16": "16 GiB",
            "KV cache q8_0": "8 GiB",
            "Total, f16 (min.)": "20.6 GiB",
          },
        ],
      },
      body3: {
        title: "Set and Check the Context Length",
        content: [
          "<strong>Raise num_ctx in one of these ways, then confirm the result with <code>ollama ps</code>.</strong> The CONTEXT column shows the allocated length and PROCESSOR shows whether part of the model moved to the CPU.",
          "For everyday tasks a small window saves memory: type <code>/set parameter num_ctx 4096</code> or start the server with <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>. For model choice and RAM splitting, see the <a href=\"/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">long-context local LLMs guide</a>.",
        ],
        items: [
          "App: move the context length slider in the Ollama settings",
          "Server: <code>OLLAMA_CONTEXT_LENGTH</code> sets the default for every model",
          "Model: <code>PARAMETER num_ctx</code> in a Modelfile",
          "Session: <code>/set parameter num_ctx</code> inside <code>ollama run</code>",
          "API: <code>options.num_ctx</code> on <code>/api/generate</code> or <code>/api/chat</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "Quick Answers About Long Context Models",
        faqs: [
          {
            q: "How do I enable 128K context in Ollama?",
            a: "Inside an interactive session (<code>ollama run llama3.1:8b</code>), type <code>/set parameter num_ctx 131072</code>. To make it permanent, put <code>PARAMETER num_ctx 131072</code> in a Modelfile, pass <code>options.num_ctx</code> in the API, or start the server with <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>.",
          },
          {
            q: "Which context length does Ollama use by default?",
            a: "It depends on VRAM, says Ollama's context length page: under 24 GiB you get 4K, 24 to 48 GiB gives 32K, and 48 GiB or more gives 256K. Older documentation pages still name 4096 or 2048 tokens, so check your own installation with <code>ollama ps</code>.",
          },
          {
            q: "Why does long context use so much VRAM?",
            a: "The KV cache stores attention state for every token in the context. For Llama 3.1 8B that is 128 KiB per token at f16, so 128K tokens need about 16 GiB, on top of about 4.6 GiB of weights.",
          },
          {
            q: "Why does Ollama miss the beginning of my long document?",
            a: "The input is probably longer than the allocated context, so part of it is dropped before the model reads it. Raise num_ctx and check the CONTEXT column in <code>ollama ps</code>.",
          },
          {
            q: "Can I set num_ctx through the OpenAI-compatible API?",
            a: "No. Ollama says the OpenAI API has no way to set the context size. Create a model with <code>PARAMETER num_ctx</code> in a Modelfile and call that model name, or set <code>OLLAMA_CONTEXT_LENGTH</code> on the server.",
          },
          {
            q: "Is 128K context useful for coding?",
            a: "It can be, when several files have to be read together. Ollama's documentation advises at least 64000 tokens for coding tools and agents. A smaller window that stays fully on the GPU is usually faster than a 128K window split with the CPU.",
          },
          {
            q: "Which model should I try for long-document analysis?",
            a: "Start with what fits your memory: Llama 3.1 8B or Gemma 3 12B for 128K-class windows, Qwen3 30B if you have more memory. Test with your own documents, including questions about details in the middle. See <a href=\"/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">Ollama vision models</a> if you also need image input.",
          },
        ],
      },
      relatedReading: {
        title: "Related Guides",
        items: [
          "[Long-Context Local LLMs Guide](/local-llms/long-context-local-llms) -- model selection and RAM splitting",
          "[Can You Run Qwen 3 on Ollama?](/prompt-bites/can-you-run-qwen3-on-ollama) -- setup and VRAM requirements",
          "[Which Ollama Models Support Vision?](/prompt-bites/which-ollama-models-support-vision) -- multimodal models on Ollama",
        ],
      },
      sources: {
        title: "Sources",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- default context by VRAM",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx, KV cache types, parallel requests",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- context size over /v1",
          "[Ollama library](https://ollama.com/library) -- tags, download sizes, listed context",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- layers and key/value heads",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- quality on long inputs",
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-de.webp',
    title: 'Welche Ollama-Modelle unterstützen 128K Kontext?',
    seoTitle: "Ollama 128K Kontext 2026: Modelle, num_ctx und VRAM",
    metaDescription: "Welche Ollama-Modelle 128K Kontext oder mehr angeben, wie viel Speicher der KV-Cache braucht und wie Sie num_ctx richtig einstellen. Stand 2026.",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "Llama 3.1 8B, Gemma 3 12B und gpt-oss 20B sind in der Ollama-Bibliothek mit 128K Kontext gelistet, Qwen3 30B mit 256K. Gelistet heißt nicht reserviert: Unter 24 GiB VRAM startet Ollama mit 4K, bis Sie num_ctx erhöhen.",
    quickAnswerTop: {
      de: {
        question: "Welche Ollama-Modelle unterstützen 128K Kontext?",
        answer: "Llama 3.1 8B (128K) und viele neuere Modelle geben in Ollama 128K oder mehr an. Nutzen können Sie das erst, wenn Sie num_ctx erhöhen. Bei Llama 3.1 8B braucht allein der KV-Cache bei 128K mit der Standardgenauigkeit f16 rund 16 GiB, zusätzlich zu 4,9 GB Gewichten.",
        bullets: [
          "Llama 3.1 8B: 128K, mindestens rund 20,6 GiB bei vollem Kontext (berechnet)",
          "Qwen3 30B: 256K gelistet, bei voller Länge weit mehr als 24 GB Speicher",
          "Mit ollama ps sehen Sie, welcher Kontext wirklich reserviert wurde",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Viele Ollama-Modelle geben 128K oder mehr an; das ist das Maximum, nicht der reservierte Wert",
          "Unter 24 GiB VRAM nutzt Ollama standardmäßig 4K, von 24 bis 48 GiB 32K",
          "Llama 3.1 8B braucht bei 128K rund 20,6 GiB mit f16-Cache (berechnet, nicht gemessen)",
          "Stellen Sie <code>num_ctx</code> passend zur Aufgabe ein und prüfen Sie mit <code>ollama ps</code>",
        ],
      },
      body1: {
        title: "Welche Modelle 128K oder mehr angeben",
        content: [
          "<strong>Viele Ollama-Modelle geben 128K Kontext oder mehr an; das garantiert keine brauchbaren Antworten über die ganze Länge.</strong> Die Forschung zum „Lost in the Middle“-Effekt zeigt, dass Modelle Informationen in der Mitte einer langen Eingabe übersehen können.",
          "Ollama führt <strong>Llama 3.1 8B</strong> mit 128K und <strong>Qwen3 30B</strong> (ein Mixture-of-Experts-Modell, das pro Token rund 3 Mrd. seiner 30 Mrd. Parameter aktiviert) mit 256K. Die meisten anderen dichten Qwen3-Größen stehen bei 40K, der 4B-Tag bei 256K.",
          "Die Downloadgröße unten umfasst nur die Gewichte, der Speicher für den Kontext kommt dazu. Muse Glimmer 1.5 und Qwen4 sind sehr neue Einträge; prüfen Sie auf den Bibliotheksseiten die Versionsanforderungen, bevor Sie sich darauf verlassen.",
        ],
        columns: [
          "Ollama-Tag",
          "Download",
          "Gelisteter Kontext",
        ],
        rows: [
          {
            "Ollama-Tag": "llama3.1:8b",
            Download: "4,9 GB",
            "Gelisteter Kontext": "128K",
          },
          {
            "Ollama-Tag": "gemma3:12b",
            Download: "8,2 GB",
            "Gelisteter Kontext": "128K",
          },
          {
            "Ollama-Tag": "gpt-oss:20b",
            Download: "14 GB",
            "Gelisteter Kontext": "128K",
          },
          {
            "Ollama-Tag": "gemma4:12b",
            Download: "7,7–8,0 GB",
            "Gelisteter Kontext": "256K",
          },
          {
            "Ollama-Tag": "qwen3.5:9b",
            Download: "6,6–7,6 GB",
            "Gelisteter Kontext": "256K",
          },
          {
            "Ollama-Tag": "qwen3:30b",
            Download: "19 GB",
            "Gelisteter Kontext": "256K",
          },
          {
            "Ollama-Tag": "qwen3-coder:30b",
            Download: "19 GB",
            "Gelisteter Kontext": "256K",
          },
          {
            "Ollama-Tag": "glm-4.7-flash",
            Download: "19 GB",
            "Gelisteter Kontext": "198K",
          },
          {
            "Ollama-Tag": "muse-glimmer-1.5",
            Download: "19 GB",
            "Gelisteter Kontext": "1M",
          },
          {
            "Ollama-Tag": "qwen4:35b-a3b",
            Download: "37 GB",
            "Gelisteter Kontext": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B (128K) und Qwen3 30B (256K) sind zwei etablierte Optionen für langen Kontext in der Ollama-Bibliothek, daneben geben mehrere neuere Modelle 128K bis 1M an.",
          },
          {
            type: "plain-terms",
            text: "Die Zahl in der Bibliothek ist die längste Eingabe, die das Modell annehmen kann. Ollama reserviert aber nur Speicher für die in num_ctx eingestellte Länge. Ist sie kleiner als Ihr Dokument, wird es abgeschnitten.",
          },
        ],
      },
      body2: {
        title: "Die VRAM-Kosten langer Kontextfenster",
        content: [
          "<strong>Bei 128K belegt der KV-Cache von Llama 3.1 8B rund 16 GiB, gut dreimal so viel wie die 4,9 GB Gewichte.</strong> Der KV-Cache speichert den Attention-Zustand jedes Tokens und wird beim Laden für die gesamte Länge num_ctx reserviert.",
          "Die Tabelle ist aus der Modellkonfiguration berechnet (2 × 32 Schichten × 8 Key/Value-Heads × Head-Größe 128 × 2 Byte pro Token), nicht gemessen; das Modell nutzt Grouped Query Attention. Die Summen enthalten nur noch die Gewichte (rund 4,6 GiB) und sind daher Mindestwerte.",
          "Qwen3 30B hat 4 Key/Value-Heads und 48 Schichten: Allein der f16-Cache braucht rund 12 GiB bei 128K und 24 GiB bei 256K, zusätzlich zu 19 GB Gewichten. Modelle mit Sliding-Window- oder linearer Attention brauchen weniger, als diese Formel ergibt.",
          "Kleiner wird der Cache mit <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> (etwa die Hälfte von f16) oder <code>q4_0</code> (etwa ein Viertel) auf dem Server. Ollama wendet das bei aktiver Flash Attention an; q4_0 verliert mehr Genauigkeit, besonders bei langem Kontext.",
        ],
        columns: [
          "Kontext",
          "KV-Cache f16",
          "KV-Cache q8_0",
          "Summe, f16 (min.)",
        ],
        rows: [
          {
            Kontext: "4K",
            "KV-Cache f16": "0,5 GiB",
            "KV-Cache q8_0": "0,25 GiB",
            "Summe, f16 (min.)": "5,1 GiB",
          },
          {
            Kontext: "16K",
            "KV-Cache f16": "2 GiB",
            "KV-Cache q8_0": "1 GiB",
            "Summe, f16 (min.)": "6,6 GiB",
          },
          {
            Kontext: "32K",
            "KV-Cache f16": "4 GiB",
            "KV-Cache q8_0": "2 GiB",
            "Summe, f16 (min.)": "8,6 GiB",
          },
          {
            Kontext: "64K",
            "KV-Cache f16": "8 GiB",
            "KV-Cache q8_0": "4 GiB",
            "Summe, f16 (min.)": "12,6 GiB",
          },
          {
            Kontext: "128K",
            "KV-Cache f16": "16 GiB",
            "KV-Cache q8_0": "8 GiB",
            "Summe, f16 (min.)": "20,6 GiB",
          },
        ],
      },
      body3: {
        title: "Kontextlänge einstellen und prüfen",
        content: [
          "<strong>Erhöhen Sie num_ctx auf einem dieser Wege und prüfen Sie das Ergebnis mit <code>ollama ps</code>.</strong> Die Spalte CONTEXT zeigt die reservierte Länge, PROCESSOR zeigt, ob ein Teil des Modells auf der CPU läuft.",
          "Für alltägliche Aufgaben spart ein kleines Fenster Speicher: Geben Sie <code>/set parameter num_ctx 4096</code> ein oder starten Sie den Server mit <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>. Zu Modellauswahl und RAM-Splitting siehe den <a href=\"/de/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">Leitfaden für Long-Context-LLMs</a>.",
        ],
        items: [
          "App: Regler für die Kontextlänge in den Ollama-Einstellungen",
          "Server: <code>OLLAMA_CONTEXT_LENGTH</code> setzt den Standard für alle Modelle",
          "Modell: <code>PARAMETER num_ctx</code> in einem Modelfile",
          "Sitzung: <code>/set parameter num_ctx</code> in <code>ollama run</code>",
          "API: <code>options.num_ctx</code> bei <code>/api/generate</code> oder <code>/api/chat</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "Schnelle Antworten zu Long-Context-Modellen",
        faqs: [
          {
            q: "Wie aktiviere ich 128K Kontext in Ollama?",
            a: "Geben Sie in einer interaktiven Sitzung (<code>ollama run llama3.1:8b</code>) <code>/set parameter num_ctx 131072</code> ein. Dauerhaft geht das mit <code>PARAMETER num_ctx 131072</code> in einem Modelfile, mit <code>options.num_ctx</code> in der API oder mit <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>.",
          },
          {
            q: "Wie lang ist der Standardkontext in Ollama?",
            a: "Laut der Ollama-Seite zur Kontextlänge hängt er vom VRAM ab: 4K unter 24 GiB, 32K von 24 bis 48 GiB und 256K ab 48 GiB. Andere Dokumentationsseiten nennen noch 4096 oder 2048 Tokens; prüfen Sie Ihre Installation mit <code>ollama ps</code>.",
          },
          {
            q: "Warum verbraucht langer Kontext so viel VRAM?",
            a: "Der KV-Cache speichert den Attention-Zustand für jedes Token im Kontext. Bei Llama 3.1 8B sind das mit f16 128 KiB pro Token, 128K Tokens brauchen also rund 16 GiB, zusätzlich zu rund 4,6 GiB Gewichten.",
          },
          {
            q: "Warum ignoriert Ollama den Anfang meines langen Dokuments?",
            a: "Wahrscheinlich ist die Eingabe länger als der reservierte Kontext, sodass ein Teil wegfällt, bevor das Modell ihn liest. Erhöhen Sie num_ctx und prüfen Sie die Spalte CONTEXT in <code>ollama ps</code>.",
          },
          {
            q: "Kann ich num_ctx über die OpenAI-kompatible API setzen?",
            a: "Nein. Laut Ollama gibt es in der OpenAI-API keine Möglichkeit, die Kontextgröße festzulegen. Legen Sie mit <code>PARAMETER num_ctx</code> in einem Modelfile ein Modell an und rufen Sie diesen Namen auf, oder setzen Sie <code>OLLAMA_CONTEXT_LENGTH</code> auf dem Server.",
          },
          {
            q: "Ist 128K Kontext beim Programmieren nützlich?",
            a: "Das kann sein, wenn mehrere Dateien zusammen gelesen werden müssen. Die Ollama-Dokumentation empfiehlt für Coding-Tools und Agenten mindestens 64000 Tokens. Ein kleineres Fenster, das ganz auf der GPU bleibt, ist meist schneller als 128K mit CPU-Anteil.",
          },
          {
            q: "Welches Modell sollte ich für lange Dokumente testen?",
            a: "Beginnen Sie mit dem, was in Ihren Speicher passt: Llama 3.1 8B oder Gemma 3 12B für Fenster der 128K-Klasse, Qwen3 30B bei mehr Speicher. Testen Sie mit eigenen Dokumenten, auch mit Fragen zu Details aus der Mitte. Für Bildeingaben siehe <a href=\"/de/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">Ollama Vision-Modelle</a>.",
          },
        ],
      },
      relatedReading: {
        title: "Verwandte Leitfäden",
        items: [
          "[Leitfaden für Long-Context-LLMs](/de/local-llms/long-context-local-llms) -- Modellauswahl und RAM-Splitting",
          "[Kann man Qwen 3 mit Ollama ausführen?](/de/prompt-bites/can-you-run-qwen3-on-ollama) -- Einrichtung und VRAM-Anforderungen",
          "[Welche Ollama-Modelle unterstützen Vision?](/de/prompt-bites/which-ollama-models-support-vision) -- multimodale Modelle auf Ollama",
        ],
      },
      sources: {
        title: "Quellen",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- Standardkontext je nach VRAM",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx, KV-Cache-Typen, parallele Anfragen",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- Kontextgröße über /v1",
          "[Ollama library](https://ollama.com/library) -- Tags, Downloadgrößen, gelisteter Kontext",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- Schichten und Key/Value-Heads",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- Qualität bei langen Eingaben",
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-fr.webp',
    title: 'Quels modèles Ollama supportent le contexte 128K ?',
    seoTitle: "Ollama contexte 128K 2026 : modèles, num_ctx et VRAM",
    metaDescription: "Quels modèles Ollama annoncent un contexte de 128K ou plus, quelle mémoire exige le KV-cache et comment régler num_ctx correctement. Édition 2026.",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "Llama 3.1 8B, Gemma 3 12B et gpt-oss 20B sont listés à 128K dans la bibliothèque Ollama, Qwen3 30B à 256K. Listé ne veut pas dire alloué : sous 24 Gio de VRAM, Ollama démarre à 4K tant que num_ctx n'est pas relevé.",
    quickAnswerTop: {
      fr: {
        question: "Quels modèles Ollama supportent le contexte 128K ?",
        answer: "Llama 3.1 8B (128K) et de nombreux modèles récents annoncent 128K ou plus sur Ollama. Pour l'utiliser, il faut relever num_ctx. Avec Llama 3.1 8B, le KV-cache seul demande environ 16 Gio à 128K en précision f16 par défaut, en plus des 4,9 GB de poids.",
        bullets: [
          "Llama 3.1 8B : 128K, au moins environ 20,6 Gio en contexte complet (calculé)",
          "Qwen3 30B : 256K listés, bien plus de 24 GB de mémoire à pleine longueur",
          "ollama ps montre le contexte réellement alloué",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "De nombreux modèles Ollama annoncent 128K ou plus : c'est un maximum, pas la valeur allouée",
          "Sous 24 Gio de VRAM, Ollama utilise 4K par défaut ; de 24 à 48 Gio, 32K",
          "Llama 3.1 8B à 128K demande environ 20,6 Gio avec un cache f16 (calculé, non mesuré)",
          "Réglez <code>num_ctx</code> selon la tâche et vérifiez avec <code>ollama ps</code>",
        ],
      },
      body1: {
        title: "Les modèles qui annoncent 128K ou plus",
        content: [
          "<strong>De nombreux modèles Ollama annoncent 128K de contexte ou plus, sans garantie de réponses utiles sur toute cette longueur.</strong> La recherche sur l'effet « perdu au milieu » montre que des modèles peuvent manquer une information placée au milieu d'une longue entrée.",
          "Ollama liste <strong>Llama 3.1 8B</strong> à 128K et <strong>Qwen3 30B</strong> (un modèle mixture-of-experts qui active environ 3 milliards de ses 30 milliards de paramètres par token) à 256K. La plupart des autres tailles denses de Qwen3 sont à 40K, le tag 4B à 256K.",
          "La taille de téléchargement ci-dessous ne couvre que les poids ; la mémoire du contexte s'ajoute. Muse Glimmer 1.5 et Qwen4 sont des entrées très récentes : vérifiez la version d'Ollama requise sur leurs pages avant de vous y fier.",
        ],
        columns: [
          "Tag Ollama",
          "Téléchargement",
          "Contexte listé",
        ],
        rows: [
          {
            "Tag Ollama": "llama3.1:8b",
            Téléchargement: "4,9 GB",
            "Contexte listé": "128K",
          },
          {
            "Tag Ollama": "gemma3:12b",
            Téléchargement: "8,2 GB",
            "Contexte listé": "128K",
          },
          {
            "Tag Ollama": "gpt-oss:20b",
            Téléchargement: "14 GB",
            "Contexte listé": "128K",
          },
          {
            "Tag Ollama": "gemma4:12b",
            Téléchargement: "7,7–8,0 GB",
            "Contexte listé": "256K",
          },
          {
            "Tag Ollama": "qwen3.5:9b",
            Téléchargement: "6,6–7,6 GB",
            "Contexte listé": "256K",
          },
          {
            "Tag Ollama": "qwen3:30b",
            Téléchargement: "19 GB",
            "Contexte listé": "256K",
          },
          {
            "Tag Ollama": "qwen3-coder:30b",
            Téléchargement: "19 GB",
            "Contexte listé": "256K",
          },
          {
            "Tag Ollama": "glm-4.7-flash",
            Téléchargement: "19 GB",
            "Contexte listé": "198K",
          },
          {
            "Tag Ollama": "muse-glimmer-1.5",
            Téléchargement: "19 GB",
            "Contexte listé": "1M",
          },
          {
            "Tag Ollama": "qwen4:35b-a3b",
            Téléchargement: "37 GB",
            "Contexte listé": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B (128K) et Qwen3 30B (256K) sont deux choix établis pour le contexte long dans la bibliothèque Ollama, à côté de modèles plus récents listés de 128K à 1M.",
          },
          {
            type: "plain-terms",
            text: "Le chiffre de la bibliothèque est la plus longue entrée que le modèle accepte. Ollama ne réserve de la mémoire que pour la longueur fixée par num_ctx : si elle est plus courte que votre document, celui-ci est tronqué.",
          },
        ],
      },
      body2: {
        title: "Le coût VRAM du contexte long",
        content: [
          "<strong>À 128K, le KV-cache de Llama 3.1 8B occupe environ 16 Gio, plus du triple des 4,9 GB de poids.</strong> Le KV-cache stocke l'état d'attention de chaque token et il est réservé pour toute la longueur num_ctx au chargement.",
          "Le tableau est calculé à partir de la configuration du modèle (2 × 32 couches × 8 têtes clé/valeur × taille de tête 128 × 2 octets par token), il n'est pas mesuré ; ce modèle utilise le grouped query attention. Les totaux n'ajoutent que les poids (environ 4,6 Gio) : ce sont des minimums.",
          "Qwen3 30B utilise 4 têtes clé/valeur et 48 couches : son seul cache f16 atteint environ 12 Gio à 128K et 24 Gio à 256K, avant 19 GB de poids. Les modèles à attention linéaire ou à fenêtre glissante demandent moins que ne le donne cette formule.",
          "Pour réduire le cache, définissez <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> (environ la moitié de f16) ou <code>q4_0</code> (environ un quart) sur le serveur. Ollama l'applique quand Flash Attention est active ; q4_0 perd plus de précision, surtout en contexte long.",
        ],
        columns: [
          "Contexte",
          "KV-cache f16",
          "KV-cache q8_0",
          "Total, f16 (min.)",
        ],
        rows: [
          {
            Contexte: "4K",
            "KV-cache f16": "0,5 GiB",
            "KV-cache q8_0": "0,25 GiB",
            "Total, f16 (min.)": "5,1 GiB",
          },
          {
            Contexte: "16K",
            "KV-cache f16": "2 GiB",
            "KV-cache q8_0": "1 GiB",
            "Total, f16 (min.)": "6,6 GiB",
          },
          {
            Contexte: "32K",
            "KV-cache f16": "4 GiB",
            "KV-cache q8_0": "2 GiB",
            "Total, f16 (min.)": "8,6 GiB",
          },
          {
            Contexte: "64K",
            "KV-cache f16": "8 GiB",
            "KV-cache q8_0": "4 GiB",
            "Total, f16 (min.)": "12,6 GiB",
          },
          {
            Contexte: "128K",
            "KV-cache f16": "16 GiB",
            "KV-cache q8_0": "8 GiB",
            "Total, f16 (min.)": "20,6 GiB",
          },
        ],
      },
      body3: {
        title: "Régler et vérifier la longueur de contexte",
        content: [
          "<strong>Relevez num_ctx par l'une de ces méthodes, puis vérifiez avec <code>ollama ps</code>.</strong> La colonne CONTEXT indique la longueur allouée et PROCESSOR montre si une partie du modèle est passée sur le CPU.",
          "Pour les tâches courantes, une petite fenêtre économise la mémoire : saisissez <code>/set parameter num_ctx 4096</code> ou lancez le serveur avec <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>. Pour le choix du modèle et la répartition de la RAM, consultez le <a href=\"/fr/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">guide des LLMs locaux à contexte long</a>.",
        ],
        items: [
          "Application : curseur de longueur de contexte dans les réglages d'Ollama",
          "Serveur : <code>OLLAMA_CONTEXT_LENGTH</code> fixe la valeur par défaut de tous les modèles",
          "Modèle : <code>PARAMETER num_ctx</code> dans un Modelfile",
          "Session : <code>/set parameter num_ctx</code> dans <code>ollama run</code>",
          "API : <code>options.num_ctx</code> sur <code>/api/generate</code> ou <code>/api/chat</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "Réponses rapides sur les modèles à contexte long",
        faqs: [
          {
            q: "Comment activer le contexte 128K dans Ollama ?",
            a: "Dans une session interactive (<code>ollama run llama3.1:8b</code>), saisissez <code>/set parameter num_ctx 131072</code>. Pour le rendre permanent, utilisez <code>PARAMETER num_ctx 131072</code> dans un Modelfile, <code>options.num_ctx</code> dans l'API, ou lancez le serveur avec <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>.",
          },
          {
            q: "Quelle est la longueur de contexte par défaut d'Ollama ?",
            a: "La page d'Ollama sur la longueur de contexte indique qu'elle dépend de la VRAM : 4K sous 24 Gio, 32K de 24 à 48 Gio et 256K à partir de 48 Gio. D'autres pages de documentation citent encore 4096 ou 2048 tokens ; vérifiez avec <code>ollama ps</code>.",
          },
          {
            q: "Pourquoi le contexte long utilise-t-il autant de VRAM ?",
            a: "Le KV-cache stocke l'état d'attention de chaque token du contexte. Pour Llama 3.1 8B en f16, cela fait 128 Kio par token : 128K tokens demandent environ 16 Gio, en plus d'environ 4,6 Gio de poids.",
          },
          {
            q: "Pourquoi Ollama ignore-t-il le début de mon long document ?",
            a: "L'entrée dépasse probablement le contexte alloué : une partie est écartée avant que le modèle ne la lise. Relevez num_ctx et contrôlez la colonne CONTEXT dans <code>ollama ps</code>.",
          },
          {
            q: "Puis-je régler num_ctx via l'API compatible OpenAI ?",
            a: "Non. Selon Ollama, l'API OpenAI ne permet pas de définir la taille du contexte. Créez un modèle avec <code>PARAMETER num_ctx</code> dans un Modelfile et appelez ce nom, ou définissez <code>OLLAMA_CONTEXT_LENGTH</code> sur le serveur.",
          },
          {
            q: "Le contexte 128K est-il utile pour le développement ?",
            a: "Il peut l'être lorsque plusieurs fichiers doivent être lus ensemble. La documentation d'Ollama conseille au moins 64000 tokens pour les outils de code et les agents. Une fenêtre plus petite entièrement sur GPU est généralement plus rapide qu'un 128K réparti avec le CPU.",
          },
          {
            q: "Quel modèle essayer pour les longs documents ?",
            a: "Partez de ce qui tient dans votre mémoire : Llama 3.1 8B ou Gemma 3 12B pour la classe 128K, Qwen3 30B avec davantage de mémoire. Testez avec vos documents, y compris sur des détails placés au milieu. Pour les images, voir les <a href=\"/fr/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">modèles vision Ollama</a>.",
          },
        ],
      },
      relatedReading: {
        title: "Guides associés",
        items: [
          "[Guide des LLMs locaux à contexte long](/fr/local-llms/long-context-local-llms) -- choix du modèle et répartition de la RAM",
          "[Peut-on exécuter Qwen 3 avec Ollama ?](/fr/prompt-bites/can-you-run-qwen3-on-ollama) -- installation et besoins en VRAM",
          "[Quels modèles Ollama supportent la vision ?](/fr/prompt-bites/which-ollama-models-support-vision) -- modèles multimodaux sur Ollama",
        ],
      },
      sources: {
        title: "Sources",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- contexte par défaut selon la VRAM",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx, types de KV-cache, requêtes parallèles",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- taille du contexte via /v1",
          "[Ollama library](https://ollama.com/library) -- tags, tailles, contexte listé",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- couches et têtes clé/valeur",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- qualité sur les longues entrées",
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-ja.webp',
    title: 'Ollamaで128Kコンテキストに対応するモデルは？',
    seoTitle: "Ollama 128K対応モデル2026｜num_ctx設定",
    metaDescription: "Ollamaで128K以上のコンテキストを掲載するモデル、KVキャッシュに必要なメモリ、num_ctxの設定と確認方法をまとめます。2026年版。",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "OllamaライブラリではLlama 3.1 8B、Gemma 3 12B、gpt-oss 20Bが128K、Qwen3 30Bが256Kと掲載されています。ただし24 GiB未満のVRAMでは、num_ctxを上げるまで4Kで動きます。",
    quickAnswerTop: {
      ja: {
        question: "Ollamaで128Kコンテキストに対応するモデルは？",
        answer: "Llama 3.1 8B（128K）をはじめ、多くのモデルがOllamaで128K以上を掲載しています。使うにはnum_ctxを引き上げる必要があります。Llama 3.1 8Bでは、既定のf16精度で128Kの場合、重み4.9 GBに加えてKVキャッシュだけで約16 GiB必要です。",
        bullets: [
          "Llama 3.1 8B：128K、フル使用で最低約20.6 GiB（計算値）",
          "Qwen3 30B：掲載は256K、フル長では24 GBを大きく超える",
          "実際に確保された長さはollama psで確認できます",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "多くのOllamaモデルが128K以上を掲載。これは上限で、確保される値ではありません",
          "VRAM 24 GiB未満の既定は4K、24〜48 GiBは32Kです",
          "Llama 3.1 8Bの128Kはf16キャッシュで約20.6 GiB（実測ではなく計算値）",
          "<code>num_ctx</code>は用途に合わせ、<code>ollama ps</code>で確認します",
        ],
      },
      body1: {
        title: "128K以上を掲載しているモデル",
        content: [
          "<strong>多くのOllamaモデルが128K以上のコンテキストを掲載していますが、全長にわたって有用な回答が保証されるわけではありません。</strong>「ロスト・イン・ザ・ミドル」の研究では、長い入力の中ほどにある情報を見落とすことがあると示されています。",
          "Ollamaは<strong>Llama 3.1 8B</strong>を128K、<strong>Qwen3 30B</strong>（トークンごとに300億パラメータのうち約30億を使うMixture of Expertsモデル）を256Kと掲載しています。その他の密なQwen3の多くは40Kで、4Bタグは256Kです。",
          "下の表のダウンロードサイズは重みのみで、コンテキスト用のメモリは別に必要です。Muse Glimmer 1.5とQwen4はごく新しい掲載のため、利用前にライブラリページで必要なOllamaのバージョンを確認してください。",
        ],
        columns: [
          "Ollamaタグ",
          "ダウンロード",
          "掲載コンテキスト",
        ],
        rows: [
          {
            Ollamaタグ: "llama3.1:8b",
            "ダウンロード": "4.9 GB",
            "掲載コンテキスト": "128K",
          },
          {
            Ollamaタグ: "gemma3:12b",
            "ダウンロード": "8.2 GB",
            "掲載コンテキスト": "128K",
          },
          {
            Ollamaタグ: "gpt-oss:20b",
            "ダウンロード": "14 GB",
            "掲載コンテキスト": "128K",
          },
          {
            Ollamaタグ: "gemma4:12b",
            "ダウンロード": "7.7–8.0 GB",
            "掲載コンテキスト": "256K",
          },
          {
            Ollamaタグ: "qwen3.5:9b",
            "ダウンロード": "6.6–7.6 GB",
            "掲載コンテキスト": "256K",
          },
          {
            Ollamaタグ: "qwen3:30b",
            "ダウンロード": "19 GB",
            "掲載コンテキスト": "256K",
          },
          {
            Ollamaタグ: "qwen3-coder:30b",
            "ダウンロード": "19 GB",
            "掲載コンテキスト": "256K",
          },
          {
            Ollamaタグ: "glm-4.7-flash",
            "ダウンロード": "19 GB",
            "掲載コンテキスト": "198K",
          },
          {
            Ollamaタグ: "muse-glimmer-1.5",
            "ダウンロード": "19 GB",
            "掲載コンテキスト": "1M",
          },
          {
            Ollamaタグ: "qwen4:35b-a3b",
            "ダウンロード": "37 GB",
            "掲載コンテキスト": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B（128K）とQwen3 30B（256K）はOllamaライブラリで定番の長文向けモデルで、ほかにも128Kから1Mを掲載する新しいモデルがあります。",
          },
          {
            type: "plain-terms",
            text: "ライブラリの数字はモデルが受け付けられる最長の入力です。Ollamaはnum_ctxで指定した長さ分しかメモリを確保しないため、文書より短いと途中で切られます。",
          },
        ],
      },
      body2: {
        title: "長いコンテキストのVRAMコスト",
        content: [
          "<strong>128KではLlama 3.1 8BのKVキャッシュが約16 GiBになり、重み4.9 GBの3倍を超えます。</strong>KVキャッシュは各トークンのアテンション状態を保持し、モデル読み込み時にnum_ctx全体分が確保されます。",
          "表はモデル構成（1トークンあたり2×32層×KVヘッド8×ヘッド次元128×2バイト）から算出した値で、実測ではありません。このモデルはGrouped Query Attentionを使います。合計は重み（約4.6 GiB）を足しただけなので、最低限の目安です。",
          "Qwen3 30BはKVヘッド4・48層で、f16キャッシュだけで128Kなら約12 GiB、256Kなら約24 GiBとなり、重み19 GBが加わります。線形アテンションやスライディングウィンドウ型のモデルは、この式より少なくて済みます。",
          "キャッシュを小さくするには、サーバーで<code>OLLAMA_KV_CACHE_TYPE=q8_0</code>（f16の約半分）か<code>q4_0</code>（約4分の1）を指定します。Flash Attentionが有効な場合に適用され、q4_0は長いコンテキストほど精度低下が目立ちます。",
        ],
        columns: [
          "コンテキスト",
          "KVキャッシュ f16",
          "KVキャッシュ q8_0",
          "合計 f16（最低）",
        ],
        rows: [
          {
            "コンテキスト": "4K",
            "KVキャッシュ f16": "0.5 GiB",
            "KVキャッシュ q8_0": "0.25 GiB",
            "合計 f16（最低）": "5.1 GiB",
          },
          {
            "コンテキスト": "16K",
            "KVキャッシュ f16": "2 GiB",
            "KVキャッシュ q8_0": "1 GiB",
            "合計 f16（最低）": "6.6 GiB",
          },
          {
            "コンテキスト": "32K",
            "KVキャッシュ f16": "4 GiB",
            "KVキャッシュ q8_0": "2 GiB",
            "合計 f16（最低）": "8.6 GiB",
          },
          {
            "コンテキスト": "64K",
            "KVキャッシュ f16": "8 GiB",
            "KVキャッシュ q8_0": "4 GiB",
            "合計 f16（最低）": "12.6 GiB",
          },
          {
            "コンテキスト": "128K",
            "KVキャッシュ f16": "16 GiB",
            "KVキャッシュ q8_0": "8 GiB",
            "合計 f16（最低）": "20.6 GiB",
          },
        ],
      },
      body3: {
        title: "コンテキスト長の設定と確認",
        content: [
          "<strong>次のいずれかでnum_ctxを引き上げ、<code>ollama ps</code>で結果を確認します。</strong>CONTEXT列は確保された長さ、PROCESSOR列はモデルの一部がCPUに回っていないかを示します。",
          "日常的な作業では小さめの窓でメモリを節約できます。<code>/set parameter num_ctx 4096</code>と入力するか、<code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>でサーバーを起動します。 モデル選択とRAM分割については <a href=\"/ja/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">長文コンテキストローカルLLMガイド</a>をご覧ください。",
        ],
        items: [
          "アプリ：Ollamaの設定にあるコンテキスト長スライダー",
          "サーバー：<code>OLLAMA_CONTEXT_LENGTH</code>で全モデルの既定値を指定",
          "モデル：Modelfileの<code>PARAMETER num_ctx</code>",
          "セッション：<code>ollama run</code>内の<code>/set parameter num_ctx</code>",
          "API：<code>/api/generate</code>や<code>/api/chat</code>の<code>options.num_ctx</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "長文コンテキストモデルに関するよくある質問",
        faqs: [
          {
            q: "Ollamaで128Kコンテキストを有効にするには？",
            a: "対話セッション（<code>ollama run llama3.1:8b</code>）の中で<code>/set parameter num_ctx 131072</code>と入力します。恒久的に設定するには、Modelfileに<code>PARAMETER num_ctx 131072</code>を書く、APIで<code>options.num_ctx</code>を指定する、または<code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>でサーバーを起動します。",
          },
          {
            q: "Ollamaの既定のコンテキスト長は？",
            a: "Ollamaのコンテキスト長ページによると、VRAMで決まります。24 GiB未満は4K、24〜48 GiBは32K、48 GiB以上は256Kです。他のドキュメントには4096や2048という記載も残るため、<code>ollama ps</code>で実際の値を確認してください。",
          },
          {
            q: "長いコンテキストはなぜVRAMを大量に消費するのですか？",
            a: "KVキャッシュがコンテキスト内の全トークンのアテンション状態を保持するためです。Llama 3.1 8Bはf16で1トークンあたり128 KiBなので、128Kトークンで約16 GiBとなり、重み約4.6 GiBに上乗せされます。",
          },
          {
            q: "長い文書の冒頭が無視されるのはなぜですか？",
            a: "入力が確保されたコンテキストより長く、モデルが読む前に一部が捨てられている可能性があります。num_ctxを引き上げ、<code>ollama ps</code>のCONTEXT列を確認してください。",
          },
          {
            q: "OpenAI互換APIでnum_ctxを指定できますか？",
            a: "できません。OllamaはOpenAI APIにコンテキストサイズを指定する方法がないと説明しています。Modelfileで<code>PARAMETER num_ctx</code>を指定したモデルを作ってその名前を呼ぶか、サーバーで<code>OLLAMA_CONTEXT_LENGTH</code>を設定します。",
          },
          {
            q: "128Kコンテキストはコーディングに役立ちますか？",
            a: "複数のファイルをまとめて読む場合には役立ちます。Ollamaのドキュメントはコーディングツールやエージェントに64000トークン以上を勧めています。CPUに分割した128Kより、GPUに収まる小さめの窓のほうが一般に高速です。",
          },
          {
            q: "長文分析にはどのモデルを試すべきですか？",
            a: "メモリに収まるものから始めます。128Kクラスなら Llama 3.1 8B か Gemma 3 12B、余裕があれば Qwen3 30B です。自分の文書で、中ほどの細部を問う質問も含めて試してください。画像入力が必要なら<a href=\"/ja/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">Ollamaビジョンモデル</a>を参照してください。",
          },
        ],
      },
      relatedReading: {
        title: "関連ガイド",
        items: [
          "[長文コンテキストローカルLLMガイド](/ja/local-llms/long-context-local-llms) -- モデル選択とRAM分割",
          "[Qwen 3 は Ollama で動かせますか？](/ja/prompt-bites/can-you-run-qwen3-on-ollama) -- セットアップとVRAM要件",
          "[OllamaでVisionに対応しているモデルは？](/ja/prompt-bites/which-ollama-models-support-vision) -- Ollamaのマルチモーダルモデル",
        ],
      },
      sources: {
        title: "出典",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- VRAM別の既定コンテキスト",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx、KVキャッシュ、並列リクエスト",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- /v1でのコンテキストサイズ",
          "[Ollama library](https://ollama.com/library) -- タグ、サイズ、掲載コンテキスト",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- 層数とKVヘッド",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- 長い入力での品質",
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-zh.webp',
    title: 'Ollama上哪些模型支持128K上下文？',
    seoTitle: "Ollama 128K上下文模型2026：num_ctx与显存",
    metaDescription: "哪些Ollama模型标注128K及以上上下文，KV缓存需要多少内存，以及如何设置并核对num_ctx，让大上下文窗口真正生效。2026年版。",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "Ollama模型库中，Llama 3.1 8B、Gemma 3 12B和gpt-oss 20B标注128K上下文，Qwen3 30B标注256K。但显存低于24 GiB时，不调高num_ctx就只按4K运行。",
    quickAnswerTop: {
      zh: {
        question: "Ollama上哪些模型支持128K上下文？",
        answer: "Llama 3.1 8B（128K）以及许多新模型在Ollama上标注128K或更高。要用到它必须调高num_ctx。以Llama 3.1 8B为例，默认f16精度下128K时仅KV缓存就需约16 GiB，另加4.9 GB权重。",
        bullets: [
          "Llama 3.1 8B：128K，完整上下文至少约20.6 GiB（计算值）",
          "Qwen3 30B：标注256K，满长度远超24 GB内存",
          "用ollama ps查看实际分配的上下文",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "许多Ollama模型标注128K以上；这是上限，不是实际分配值",
          "显存低于24 GiB默认4K，24–48 GiB默认32K",
          "Llama 3.1 8B在128K下用f16缓存约需20.6 GiB（计算值，非实测）",
          "按任务设置<code>num_ctx</code>，并用<code>ollama ps</code>核对",
        ],
      },
      body1: {
        title: "哪些模型标注128K及以上",
        content: [
          "<strong>许多Ollama模型标注128K或更大的上下文，但这并不保证在整个长度上都能给出有用的回答。</strong>关于“中间遗失”效应的研究表明，模型可能漏掉长输入中段的信息。",
          "Ollama将<strong>Llama 3.1 8B</strong>标为128K，将<strong>Qwen3 30B</strong>（混合专家模型，每个token只激活300亿参数中的约30亿）标为256K。其他多数稠密版Qwen3标为40K，4B标签为256K。",
          "下表的下载大小只含权重，上下文所需内存另计。Muse Glimmer 1.5和Qwen4是刚上架的新条目，使用前请在模型页面确认所需的Ollama版本。",
        ],
        columns: [
          "Ollama标签",
          "下载大小",
          "标注上下文",
        ],
        rows: [
          {
            Ollama标签: "llama3.1:8b",
            "下载大小": "4.9 GB",
            "标注上下文": "128K",
          },
          {
            Ollama标签: "gemma3:12b",
            "下载大小": "8.2 GB",
            "标注上下文": "128K",
          },
          {
            Ollama标签: "gpt-oss:20b",
            "下载大小": "14 GB",
            "标注上下文": "128K",
          },
          {
            Ollama标签: "gemma4:12b",
            "下载大小": "7.7–8.0 GB",
            "标注上下文": "256K",
          },
          {
            Ollama标签: "qwen3.5:9b",
            "下载大小": "6.6–7.6 GB",
            "标注上下文": "256K",
          },
          {
            Ollama标签: "qwen3:30b",
            "下载大小": "19 GB",
            "标注上下文": "256K",
          },
          {
            Ollama标签: "qwen3-coder:30b",
            "下载大小": "19 GB",
            "标注上下文": "256K",
          },
          {
            Ollama标签: "glm-4.7-flash",
            "下载大小": "19 GB",
            "标注上下文": "198K",
          },
          {
            Ollama标签: "muse-glimmer-1.5",
            "下载大小": "19 GB",
            "标注上下文": "1M",
          },
          {
            Ollama标签: "qwen4:35b-a3b",
            "下载大小": "37 GB",
            "标注上下文": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B（128K）和Qwen3 30B（256K）是Ollama模型库中成熟的长上下文选择，另有多款新模型标注128K到1M。",
          },
          {
            type: "plain-terms",
            text: "模型库里的数字是模型能接收的最长输入。Ollama只按num_ctx设定的长度分配内存，如果它比你的文档短，内容就会被截掉。",
          },
        ],
      },
      body2: {
        title: "长上下文的显存成本",
        content: [
          "<strong>128K时，Llama 3.1 8B的KV缓存约16 GiB，是4.9 GB权重的三倍多。</strong>KV缓存保存每个token的注意力状态，加载模型时就按整个num_ctx分配。",
          "下表根据模型配置计算（每个token为2×32层×8个KV头×头维度128×2字节），并非实测；该模型使用分组查询注意力（GQA）。总量只加上权重（约4.6 GiB），应视为最低值。",
          "Qwen3 30B有4个KV头、48层：仅f16缓存在128K时约12 GiB，256K时约24 GiB，还要加19 GB权重。采用线性注意力或滑动窗口的模型，实际需求低于此公式。",
          "想缩小缓存，可在服务器上设置<code>OLLAMA_KV_CACHE_TYPE=q8_0</code>（约为f16的一半）或<code>q4_0</code>（约四分之一）。Ollama在Flash Attention启用时应用该设置；q4_0精度损失更大，长上下文时尤其明显。",
        ],
        columns: [
          "上下文",
          "KV缓存 f16",
          "KV缓存 q8_0",
          "合计 f16（最低）",
        ],
        rows: [
          {
            "上下文": "4K",
            "KV缓存 f16": "0.5 GiB",
            "KV缓存 q8_0": "0.25 GiB",
            "合计 f16（最低）": "5.1 GiB",
          },
          {
            "上下文": "16K",
            "KV缓存 f16": "2 GiB",
            "KV缓存 q8_0": "1 GiB",
            "合计 f16（最低）": "6.6 GiB",
          },
          {
            "上下文": "32K",
            "KV缓存 f16": "4 GiB",
            "KV缓存 q8_0": "2 GiB",
            "合计 f16（最低）": "8.6 GiB",
          },
          {
            "上下文": "64K",
            "KV缓存 f16": "8 GiB",
            "KV缓存 q8_0": "4 GiB",
            "合计 f16（最低）": "12.6 GiB",
          },
          {
            "上下文": "128K",
            "KV缓存 f16": "16 GiB",
            "KV缓存 q8_0": "8 GiB",
            "合计 f16（最低）": "20.6 GiB",
          },
        ],
      },
      body3: {
        title: "设置并核对上下文长度",
        content: [
          "<strong>用以下任一方式调高num_ctx，再用<code>ollama ps</code>确认结果。</strong>CONTEXT列显示分配到的长度，PROCESSOR列显示模型是否有一部分落到了CPU上。",
          "日常任务用较小的窗口可节省内存：输入<code>/set parameter num_ctx 4096</code>，或用<code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>启动服务。 模型选择与内存分配请参阅 <a href=\"/zh/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">长上下文本地LLM指南</a>。",
        ],
        items: [
          "应用：Ollama设置中的上下文长度滑块",
          "服务器：用<code>OLLAMA_CONTEXT_LENGTH</code>设置所有模型的默认值",
          "模型：在Modelfile中写<code>PARAMETER num_ctx</code>",
          "会话：在<code>ollama run</code>内输入<code>/set parameter num_ctx</code>",
          "API：在<code>/api/generate</code>或<code>/api/chat</code>中传<code>options.num_ctx</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "长上下文模型常见问题",
        faqs: [
          {
            q: "如何在Ollama中启用128K上下文？",
            a: "在交互会话（<code>ollama run llama3.1:8b</code>）中输入<code>/set parameter num_ctx 131072</code>。如需永久生效，可在Modelfile中写入<code>PARAMETER num_ctx 131072</code>，在API中传入<code>options.num_ctx</code>，或使用<code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>启动服务。",
          },
          {
            q: "Ollama的默认上下文长度是多少？",
            a: "Ollama的上下文长度页面说明它取决于显存：低于24 GiB为4K，24–48 GiB为32K，48 GiB及以上为256K。其他文档页面仍写着4096或2048，请用<code>ollama ps</code>核对你自己的环境。",
          },
          {
            q: "为什么长上下文需要这么多显存？",
            a: "KV缓存保存上下文中每个token的注意力状态。Llama 3.1 8B在f16下每个token占128 KiB，因此128K token约需16 GiB，再加约4.6 GiB权重。",
          },
          {
            q: "为什么Ollama忽略了长文档的开头？",
            a: "很可能是输入超过了已分配的上下文，一部分内容在模型读取前就被丢弃。请调高num_ctx，并查看<code>ollama ps</code>的CONTEXT列。",
          },
          {
            q: "能通过OpenAI兼容接口设置num_ctx吗？",
            a: "不能。Ollama说明OpenAI API没有设置上下文大小的方法。请在Modelfile中用<code>PARAMETER num_ctx</code>创建模型并调用该名称，或在服务器上设置<code>OLLAMA_CONTEXT_LENGTH</code>。",
          },
          {
            q: "128K上下文对写代码有用吗？",
            a: "需要同时阅读多个文件时可能有用。Ollama文档建议编程工具和智能体至少使用64000 token。完全放在GPU上的较小窗口，通常比分到CPU的128K更快。",
          },
          {
            q: "分析长文档该先试哪个模型？",
            a: "从能装进内存的开始：128K级别可选Llama 3.1 8B或Gemma 3 12B，内存更多可选Qwen3 30B。用自己的文档测试，也要问中段的细节。需要图像输入请看<a href=\"/zh/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">Ollama视觉模型</a>。",
          },
        ],
      },
      relatedReading: {
        title: "相关指南",
        items: [
          "[长上下文本地LLM指南](/zh/local-llms/long-context-local-llms) -- 模型选择与内存分配",
          "[可以在Ollama上运行Qwen 3吗？](/zh/prompt-bites/can-you-run-qwen3-on-ollama) -- 安装与VRAM需求",
          "[哪些Ollama模型支持视觉功能？](/zh/prompt-bites/which-ollama-models-support-vision) -- Ollama上的多模态模型",
        ],
      },
      sources: {
        title: "来源",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- 按显存划分的默认上下文",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx、KV缓存类型、并行请求",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- /v1下的上下文大小",
          "[Ollama library](https://ollama.com/library) -- 标签、下载大小、标注上下文",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- 层数与KV头数",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- 长输入下的回答质量",
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-pt.webp',
    title: 'Quais modelos do Ollama suportam contexto de 128K?',
    seoTitle: "Ollama contexto 128K 2026: modelos, num_ctx e VRAM",
    metaDescription: "Quais modelos do Ollama informam 128K de contexto ou mais, quanta memória o KV-cache exige e como ajustar o num_ctx para usar a janela toda. 2026.",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "Llama 3.1 8B, Gemma 3 12B e gpt-oss 20B aparecem com 128K na biblioteca do Ollama, e o Qwen3 30B com 256K. Aparecer não é alocar: abaixo de 24 GiB de VRAM, o Ollama começa em 4K até você aumentar o num_ctx.",
    quickAnswerTop: {
      pt: {
        question: "Quais modelos do Ollama suportam contexto de 128K?",
        answer: "O Llama 3.1 8B (128K) e muitos modelos recentes informam 128K ou mais no Ollama. Para usar, é preciso aumentar o num_ctx. No Llama 3.1 8B, só o KV-cache precisa de cerca de 16 GiB com 128K na precisão f16 padrão, além de 4,9 GB de pesos.",
        bullets: [
          "Llama 3.1 8B: 128K, no mínimo cerca de 20,6 GiB com contexto completo (calculado)",
          "Qwen3 30B: 256K informados, muito mais que 24 GB de memória no comprimento total",
          "O ollama ps mostra o contexto que foi realmente alocado",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Muitos modelos do Ollama informam 128K ou mais: é um máximo, não o valor alocado",
          "Abaixo de 24 GiB de VRAM o Ollama usa 4K por padrão; de 24 a 48 GiB, 32K",
          "O Llama 3.1 8B com 128K precisa de cerca de 20,6 GiB com cache f16 (calculado, não medido)",
          "Ajuste o <code>num_ctx</code> à tarefa e confira com <code>ollama ps</code>",
        ],
      },
      body1: {
        title: "Quais modelos informam 128K ou mais",
        content: [
          "<strong>Muitos modelos do Ollama informam 128K de contexto ou mais, mas isso não garante respostas úteis em todo esse comprimento.</strong> Pesquisas sobre o efeito \"perdido no meio\" mostram que modelos podem ignorar informações no meio de uma entrada longa.",
          "O Ollama lista o <strong>Llama 3.1 8B</strong> com 128K e o <strong>Qwen3 30B</strong> (um modelo mixture-of-experts que ativa cerca de 3 bilhões dos seus 30 bilhões de parâmetros por token) com 256K. A maioria dos outros tamanhos densos do Qwen3 aparece com 40K; a tag 4B, com 256K.",
          "O tamanho de download abaixo inclui apenas os pesos; a memória do contexto vem por cima. Muse Glimmer 1.5 e Qwen4 são entradas muito recentes: confira nas páginas deles a versão do Ollama exigida antes de depender deles.",
        ],
        columns: [
          "Tag do Ollama",
          "Download",
          "Contexto informado",
        ],
        rows: [
          {
            "Tag do Ollama": "llama3.1:8b",
            Download: "4,9 GB",
            "Contexto informado": "128K",
          },
          {
            "Tag do Ollama": "gemma3:12b",
            Download: "8,2 GB",
            "Contexto informado": "128K",
          },
          {
            "Tag do Ollama": "gpt-oss:20b",
            Download: "14 GB",
            "Contexto informado": "128K",
          },
          {
            "Tag do Ollama": "gemma4:12b",
            Download: "7,7–8,0 GB",
            "Contexto informado": "256K",
          },
          {
            "Tag do Ollama": "qwen3.5:9b",
            Download: "6,6–7,6 GB",
            "Contexto informado": "256K",
          },
          {
            "Tag do Ollama": "qwen3:30b",
            Download: "19 GB",
            "Contexto informado": "256K",
          },
          {
            "Tag do Ollama": "qwen3-coder:30b",
            Download: "19 GB",
            "Contexto informado": "256K",
          },
          {
            "Tag do Ollama": "glm-4.7-flash",
            Download: "19 GB",
            "Contexto informado": "198K",
          },
          {
            "Tag do Ollama": "muse-glimmer-1.5",
            Download: "19 GB",
            "Contexto informado": "1M",
          },
          {
            "Tag do Ollama": "qwen4:35b-a3b",
            Download: "37 GB",
            "Contexto informado": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B (128K) e Qwen3 30B (256K) são duas opções consolidadas para contexto longo na biblioteca do Ollama, ao lado de modelos mais novos que informam de 128K a 1M.",
          },
          {
            type: "plain-terms",
            text: "O número da biblioteca é a maior entrada que o modelo aceita. O Ollama só reserva memória para o comprimento definido em num_ctx; se ele for menor que o seu documento, o texto é cortado.",
          },
        ],
      },
      body2: {
        title: "O custo de VRAM do contexto longo",
        content: [
          "<strong>Com 128K, o KV-cache do Llama 3.1 8B ocupa cerca de 16 GiB, mais que o triplo dos 4,9 GB de pesos.</strong> O KV-cache guarda o estado de atenção de cada token e é reservado para todo o num_ctx quando o modelo carrega.",
          "A tabela é calculada a partir da configuração do modelo (2 × 32 camadas × 8 cabeças chave/valor × tamanho de cabeça 128 × 2 bytes por token), não é medida; este modelo usa grouped query attention. Os totais somam apenas os pesos (cerca de 4,6 GiB), portanto são mínimos.",
          "O Qwen3 30B usa 4 cabeças chave/valor e 48 camadas: só o cache f16 fica em torno de 12 GiB com 128K e 24 GiB com 256K, antes dos 19 GB de pesos. Modelos com atenção linear ou de janela deslizante precisam de menos do que esta fórmula indica.",
          "Para reduzir o cache, defina no servidor <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> (cerca de metade do f16) ou <code>q4_0</code> (cerca de um quarto). O Ollama aplica isso com o Flash Attention ativo; q4_0 perde mais precisão, especialmente em contexto longo.",
        ],
        columns: [
          "Contexto",
          "KV-cache f16",
          "KV-cache q8_0",
          "Total, f16 (mín.)",
        ],
        rows: [
          {
            Contexto: "4K",
            "KV-cache f16": "0,5 GiB",
            "KV-cache q8_0": "0,25 GiB",
            "Total, f16 (mín.)": "5,1 GiB",
          },
          {
            Contexto: "16K",
            "KV-cache f16": "2 GiB",
            "KV-cache q8_0": "1 GiB",
            "Total, f16 (mín.)": "6,6 GiB",
          },
          {
            Contexto: "32K",
            "KV-cache f16": "4 GiB",
            "KV-cache q8_0": "2 GiB",
            "Total, f16 (mín.)": "8,6 GiB",
          },
          {
            Contexto: "64K",
            "KV-cache f16": "8 GiB",
            "KV-cache q8_0": "4 GiB",
            "Total, f16 (mín.)": "12,6 GiB",
          },
          {
            Contexto: "128K",
            "KV-cache f16": "16 GiB",
            "KV-cache q8_0": "8 GiB",
            "Total, f16 (mín.)": "20,6 GiB",
          },
        ],
      },
      body3: {
        title: "Definir e conferir o comprimento de contexto",
        content: [
          "<strong>Aumente o num_ctx de uma destas formas e confirme o resultado com <code>ollama ps</code>.</strong> A coluna CONTEXT mostra o comprimento alocado e PROCESSOR indica se parte do modelo foi para a CPU.",
          "Para tarefas do dia a dia, uma janela pequena economiza memória: digite <code>/set parameter num_ctx 4096</code> ou inicie o servidor com <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>. Para escolha de modelo e divisão de RAM, consulte o <a href=\"/pt/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">guia de LLMs locais de contexto longo</a>.",
        ],
        items: [
          "App: controle de comprimento de contexto nas configurações do Ollama",
          "Servidor: <code>OLLAMA_CONTEXT_LENGTH</code> define o padrão de todos os modelos",
          "Modelo: <code>PARAMETER num_ctx</code> em um Modelfile",
          "Sessão: <code>/set parameter num_ctx</code> dentro do <code>ollama run</code>",
          "API: <code>options.num_ctx</code> em <code>/api/generate</code> ou <code>/api/chat</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "Respostas rápidas sobre os modelos de contexto longo",
        faqs: [
          {
            q: "Como ativar o contexto de 128K no Ollama?",
            a: "Em uma sessão interativa (<code>ollama run llama3.1:8b</code>), digite <code>/set parameter num_ctx 131072</code>. Para tornar permanente, use <code>PARAMETER num_ctx 131072</code> em um Modelfile, <code>options.num_ctx</code> na API ou inicie o servidor com <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>.",
          },
          {
            q: "Qual é o comprimento de contexto padrão do Ollama?",
            a: "A página do Ollama sobre comprimento de contexto diz que depende da VRAM: 4K abaixo de 24 GiB, 32K de 24 a 48 GiB e 256K a partir de 48 GiB. Outras páginas da documentação ainda citam 4096 ou 2048 tokens; confira com <code>ollama ps</code>.",
          },
          {
            q: "Por que o contexto longo usa tanta VRAM?",
            a: "O KV-cache guarda o estado de atenção de cada token do contexto. No Llama 3.1 8B com f16 são 128 KiB por token, então 128K tokens precisam de cerca de 16 GiB, além de cerca de 4,6 GiB de pesos.",
          },
          {
            q: "Por que o Ollama ignora o começo do meu documento longo?",
            a: "Provavelmente a entrada é maior que o contexto alocado, e parte dela é descartada antes de o modelo ler. Aumente o num_ctx e verifique a coluna CONTEXT no <code>ollama ps</code>.",
          },
          {
            q: "Posso definir o num_ctx pela API compatível com OpenAI?",
            a: "Não. Segundo o Ollama, a API da OpenAI não permite definir o tamanho do contexto. Crie um modelo com <code>PARAMETER num_ctx</code> em um Modelfile e chame esse nome, ou defina <code>OLLAMA_CONTEXT_LENGTH</code> no servidor.",
          },
          {
            q: "O contexto de 128K é útil para programação?",
            a: "Pode ser, quando vários arquivos precisam ser lidos juntos. A documentação do Ollama recomenda pelo menos 64000 tokens para ferramentas de código e agentes. Uma janela menor que caiba toda na GPU costuma ser mais rápida que 128K divididos com a CPU.",
          },
          {
            q: "Que modelo testar para documentos longos?",
            a: "Comece pelo que cabe na sua memória: Llama 3.1 8B ou Gemma 3 12B para janelas da classe 128K, Qwen3 30B se tiver mais memória. Teste com seus documentos, inclusive com perguntas sobre detalhes do meio. Para imagens, consulte <a href=\"/pt/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">os modelos de visão do Ollama</a>.",
          },
        ],
      },
      relatedReading: {
        title: "Guias relacionados",
        items: [
          "[Guia de LLMs locais de contexto longo](/pt/local-llms/long-context-local-llms) -- seleção de modelo e divisão de RAM",
          "[Você pode executar Qwen 3 no Ollama?](/pt/prompt-bites/can-you-run-qwen3-on-ollama) -- configuração e requisitos de VRAM",
          "[Quais modelos do Ollama suportam visão?](/pt/prompt-bites/which-ollama-models-support-vision) -- modelos multimodais no Ollama",
        ],
      },
      sources: {
        title: "Fontes",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- contexto padrão por VRAM",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx, tipos de KV-cache, requisições paralelas",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- tamanho de contexto no /v1",
          "[Ollama library](https://ollama.com/library) -- tags, downloads, contexto informado",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- camadas e cabeças chave/valor",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- qualidade com entradas longas",
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-es.webp',
    title: '¿Qué modelos de Ollama admiten contexto de 128K?',
    seoTitle: "Ollama contexto 128K 2026: modelos, num_ctx y VRAM",
    metaDescription: "Qué modelos de Ollama indican 128K de contexto o más, cuánta memoria necesita la KV-cache y cómo ajustar num_ctx para usar toda la ventana. 2026.",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "Llama 3.1 8B, Gemma 3 12B y gpt-oss 20B figuran con 128K en la biblioteca de Ollama, y Qwen3 30B con 256K. Figurar no es reservar: por debajo de 24 GiB de VRAM, Ollama empieza en 4K hasta que subes num_ctx.",
    quickAnswerTop: {
      es: {
        question: "¿Qué modelos de Ollama admiten contexto de 128K?",
        answer: "Llama 3.1 8B (128K) y muchos modelos recientes indican 128K o más en Ollama. Para usarlo hay que subir num_ctx. En Llama 3.1 8B, solo la KV-cache necesita unos 16 GiB con 128K y precisión f16 predeterminada, además de 4,9 GB de pesos.",
        bullets: [
          "Llama 3.1 8B: 128K, al menos unos 20,6 GiB con contexto completo (calculado)",
          "Qwen3 30B: 256K indicados, mucho más de 24 GB de memoria a longitud completa",
          "ollama ps muestra el contexto que realmente se ha reservado",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Muchos modelos de Ollama indican 128K o más: es un máximo, no lo que se reserva",
          "Con menos de 24 GiB de VRAM Ollama usa 4K por defecto; de 24 a 48 GiB, 32K",
          "Llama 3.1 8B con 128K necesita unos 20,6 GiB con caché f16 (calculado, no medido)",
          "Ajusta <code>num_ctx</code> a la tarea y compruébalo con <code>ollama ps</code>",
        ],
      },
      body1: {
        title: "Qué modelos indican 128K o más",
        content: [
          "<strong>Muchos modelos de Ollama indican 128K de contexto o más, pero eso no garantiza respuestas útiles en toda esa longitud.</strong> La investigación sobre el efecto \"perdido en el medio\" muestra que los modelos pueden pasar por alto información situada en mitad de una entrada larga.",
          "Ollama lista <strong>Llama 3.1 8B</strong> con 128K y <strong>Qwen3 30B</strong> (un modelo mixture-of-experts que activa unos 3.000 millones de sus 30.000 millones de parámetros por token) con 256K. La mayoría de los demás tamaños densos de Qwen3 figuran con 40K; la etiqueta 4B, con 256K.",
          "El tamaño de descarga de abajo incluye solo los pesos; la memoria del contexto se suma. Muse Glimmer 1.5 y Qwen4 son incorporaciones muy recientes: revisa en sus páginas qué versión de Ollama requieren antes de depender de ellos.",
        ],
        columns: [
          "Etiqueta Ollama",
          "Descarga",
          "Contexto indicado",
        ],
        rows: [
          {
            "Etiqueta Ollama": "llama3.1:8b",
            Descarga: "4,9 GB",
            "Contexto indicado": "128K",
          },
          {
            "Etiqueta Ollama": "gemma3:12b",
            Descarga: "8,2 GB",
            "Contexto indicado": "128K",
          },
          {
            "Etiqueta Ollama": "gpt-oss:20b",
            Descarga: "14 GB",
            "Contexto indicado": "128K",
          },
          {
            "Etiqueta Ollama": "gemma4:12b",
            Descarga: "7,7–8,0 GB",
            "Contexto indicado": "256K",
          },
          {
            "Etiqueta Ollama": "qwen3.5:9b",
            Descarga: "6,6–7,6 GB",
            "Contexto indicado": "256K",
          },
          {
            "Etiqueta Ollama": "qwen3:30b",
            Descarga: "19 GB",
            "Contexto indicado": "256K",
          },
          {
            "Etiqueta Ollama": "qwen3-coder:30b",
            Descarga: "19 GB",
            "Contexto indicado": "256K",
          },
          {
            "Etiqueta Ollama": "glm-4.7-flash",
            Descarga: "19 GB",
            "Contexto indicado": "198K",
          },
          {
            "Etiqueta Ollama": "muse-glimmer-1.5",
            Descarga: "19 GB",
            "Contexto indicado": "1M",
          },
          {
            "Etiqueta Ollama": "qwen4:35b-a3b",
            Descarga: "37 GB",
            "Contexto indicado": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B (128K) y Qwen3 30B (256K) son dos opciones asentadas para contexto largo en la biblioteca de Ollama, junto a modelos más recientes que indican de 128K a 1M.",
          },
          {
            type: "plain-terms",
            text: "La cifra de la biblioteca es la entrada más larga que admite el modelo. Ollama solo reserva memoria para la longitud fijada en num_ctx; si es menor que tu documento, se recorta.",
          },
        ],
      },
      body2: {
        title: "El coste de VRAM del contexto largo",
        content: [
          "<strong>Con 128K, la KV-cache de Llama 3.1 8B ocupa unos 16 GiB, más del triple de los 4,9 GB de pesos.</strong> La KV-cache guarda el estado de atención de cada token y se reserva para todo num_ctx al cargar el modelo.",
          "La tabla se calcula a partir de la configuración del modelo (2 × 32 capas × 8 cabezas clave/valor × tamaño de cabeza 128 × 2 bytes por token); no está medida. Este modelo usa grouped query attention. Los totales solo suman los pesos (unos 4,6 GiB), así que son mínimos.",
          "Qwen3 30B usa 4 cabezas clave/valor y 48 capas: solo su caché f16 ronda 12 GiB con 128K y 24 GiB con 256K, antes de los 19 GB de pesos. Los modelos con atención lineal o de ventana deslizante necesitan menos de lo que da esta fórmula.",
          "Para reducir la caché, define en el servidor <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> (aproximadamente la mitad de f16) o <code>q4_0</code> (aproximadamente un cuarto). Ollama lo aplica con Flash Attention activa; q4_0 pierde más precisión, sobre todo con contexto largo.",
        ],
        columns: [
          "Contexto",
          "KV-cache f16",
          "KV-cache q8_0",
          "Total, f16 (mín.)",
        ],
        rows: [
          {
            Contexto: "4K",
            "KV-cache f16": "0,5 GiB",
            "KV-cache q8_0": "0,25 GiB",
            "Total, f16 (mín.)": "5,1 GiB",
          },
          {
            Contexto: "16K",
            "KV-cache f16": "2 GiB",
            "KV-cache q8_0": "1 GiB",
            "Total, f16 (mín.)": "6,6 GiB",
          },
          {
            Contexto: "32K",
            "KV-cache f16": "4 GiB",
            "KV-cache q8_0": "2 GiB",
            "Total, f16 (mín.)": "8,6 GiB",
          },
          {
            Contexto: "64K",
            "KV-cache f16": "8 GiB",
            "KV-cache q8_0": "4 GiB",
            "Total, f16 (mín.)": "12,6 GiB",
          },
          {
            Contexto: "128K",
            "KV-cache f16": "16 GiB",
            "KV-cache q8_0": "8 GiB",
            "Total, f16 (mín.)": "20,6 GiB",
          },
        ],
      },
      body3: {
        title: "Ajustar y comprobar la longitud de contexto",
        content: [
          "<strong>Sube num_ctx con uno de estos métodos y confirma el resultado con <code>ollama ps</code>.</strong> La columna CONTEXT muestra la longitud reservada y PROCESSOR indica si parte del modelo ha pasado a la CPU.",
          "Para las tareas cotidianas, una ventana pequeña ahorra memoria: escribe <code>/set parameter num_ctx 4096</code> o inicia el servidor con <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>. Para elegir modelo y repartir la RAM, consulta la <a href=\"/es/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">guía de LLM locales de contexto largo</a>.",
        ],
        items: [
          "Aplicación: control de longitud de contexto en los ajustes de Ollama",
          "Servidor: <code>OLLAMA_CONTEXT_LENGTH</code> fija el valor por defecto de todos los modelos",
          "Modelo: <code>PARAMETER num_ctx</code> en un Modelfile",
          "Sesión: <code>/set parameter num_ctx</code> dentro de <code>ollama run</code>",
          "API: <code>options.num_ctx</code> en <code>/api/generate</code> o <code>/api/chat</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "Respuestas rápidas sobre los modelos de contexto largo",
        faqs: [
          {
            q: "¿Cómo activo el contexto de 128K en Ollama?",
            a: "En una sesión interactiva (<code>ollama run llama3.1:8b</code>), escribe <code>/set parameter num_ctx 131072</code>. Para hacerlo permanente, usa <code>PARAMETER num_ctx 131072</code> en un Modelfile, <code>options.num_ctx</code> en la API o inicia el servidor con <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>.",
          },
          {
            q: "¿Cuál es la longitud de contexto por defecto en Ollama?",
            a: "La página de Ollama sobre longitud de contexto indica que depende de la VRAM: 4K por debajo de 24 GiB, 32K de 24 a 48 GiB y 256K a partir de 48 GiB. Otras páginas de la documentación aún citan 4096 o 2048 tokens; compruébalo con <code>ollama ps</code>.",
          },
          {
            q: "¿Por qué el contexto largo usa tanta VRAM?",
            a: "La KV-cache guarda el estado de atención de cada token del contexto. En Llama 3.1 8B con f16 son 128 KiB por token, así que 128K tokens necesitan unos 16 GiB, además de unos 4,6 GiB de pesos.",
          },
          {
            q: "¿Por qué Ollama ignora el principio de mi documento largo?",
            a: "Probablemente la entrada supera el contexto reservado y una parte se descarta antes de que el modelo la lea. Sube num_ctx y revisa la columna CONTEXT de <code>ollama ps</code>.",
          },
          {
            q: "¿Puedo ajustar num_ctx mediante la API compatible con OpenAI?",
            a: "No. Según Ollama, la API de OpenAI no permite fijar el tamaño del contexto. Crea un modelo con <code>PARAMETER num_ctx</code> en un Modelfile y llama a ese nombre, o define <code>OLLAMA_CONTEXT_LENGTH</code> en el servidor.",
          },
          {
            q: "¿El contexto de 128K es útil para programar?",
            a: "Puede serlo cuando hay que leer varios archivos a la vez. La documentación de Ollama aconseja al menos 64000 tokens para herramientas de código y agentes. Una ventana menor que quepa entera en la GPU suele ser más rápida que 128K repartidos con la CPU.",
          },
          {
            q: "¿Qué modelo pruebo para documentos largos?",
            a: "Empieza por lo que quepa en tu memoria: Llama 3.1 8B o Gemma 3 12B para ventanas de clase 128K, Qwen3 30B si tienes más memoria. Prueba con tus documentos, incluidas preguntas sobre detalles del centro. Para imágenes, consulta <a href=\"/es/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">los modelos de visión de Ollama</a>.",
          },
        ],
      },
      relatedReading: {
        title: "Guías relacionadas",
        items: [
          "[Guía de LLM locales de contexto largo](/es/local-llms/long-context-local-llms) -- selección de modelo y división de RAM",
          "[¿Se puede ejecutar Qwen 3 en Ollama?](/es/prompt-bites/can-you-run-qwen3-on-ollama) -- configuración y requisitos de VRAM",
          "[¿Qué modelos de Ollama son compatibles con visión?](/es/prompt-bites/which-ollama-models-support-vision) -- modelos multimodales en Ollama",
        ],
      },
      sources: {
        title: "Fuentes",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- contexto por defecto según la VRAM",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx, tipos de KV-cache, peticiones paralelas",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- tamaño de contexto en /v1",
          "[Ollama library](https://ollama.com/library) -- etiquetas, descargas, contexto indicado",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- capas y cabezas clave/valor",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- calidad con entradas largas",
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-ar.webp',
    title: 'ما نماذج ⁨Ollama⁩ التي تدعم سياق ⁨128K⁩؟',
    seoTitle: "نماذج Ollama بسياق 128K في 2026 وضبط num_ctx",
    metaDescription: "تعرّف على نماذج Ollama المدرجة بسياق 128K أو أكثر، وكم تحتاج ذاكرة KV-cache من VRAM، وكيف تضبط num_ctx وتتحقق منه حتى تُستخدم النافذة كاملة.",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "تُدرج مكتبة Ollama نماذج Llama 3.1 8B وGemma 3 12B وgpt-oss 20B بسياق 128K، وQwen3 30B بسياق 256K. لكن مع أقل من 24 GiB من VRAM يبدأ Ollama بسياق 4K حتى ترفع num_ctx.",
    quickAnswerTop: {
      ar: {
        question: "ما نماذج Ollama التي تدعم سياق 128K؟",
        answer: "يُدرج Llama 3.1 8B (128K) وكثير من النماذج الأحدث في Ollama بسياق 128K أو أكثر. ولاستخدامه يجب رفع num_ctx. في Llama 3.1 8B تحتاج KV-cache وحدها إلى نحو 16 GiB عند 128K بالدقة الافتراضية f16، إضافة إلى 4.9 GB للأوزان.",
        bullets: [
          "Llama 3.1 8B: سياق 128K، ونحو 20.6 GiB على الأقل عند السياق الكامل (محسوب)",
          "Qwen3 30B: مدرج بسياق 256K، ويتجاوز 24 GB من الذاكرة بكثير عند الطول الكامل",
          "يعرض ollama ps السياق المحجوز فعليًا",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "تُدرج نماذج كثيرة في Ollama بسياق 128K أو أكثر، وهو حد أقصى لا القيمة المحجوزة",
          "أقل من 24 GiB من VRAM الافتراضي 4K، ومن 24 إلى 48 GiB الافتراضي 32K",
          "يحتاج Llama 3.1 8B عند 128K إلى نحو 20.6 GiB مع ذاكرة f16 (محسوب لا مقاس)",
          "اضبط <code>num_ctx</code> حسب المهمة وتحقق عبر <code>ollama ps</code>",
        ],
      },
      body1: {
        title: "النماذج المدرجة بسياق 128K أو أكثر",
        content: [
          "<strong>تُدرج نماذج كثيرة في Ollama بسياق 128K أو أكثر، وهذا لا يضمن إجابات مفيدة على كامل هذا الطول.</strong> تُظهر أبحاث تأثير \"الضياع في المنتصف\" أن النماذج قد تغفل معلومات تقع في وسط مدخل طويل.",
          "يُدرج Ollama <strong>Llama 3.1 8B</strong> بسياق 128K و<strong>Qwen3 30B</strong> (نموذج mixture-of-experts يُفعّل نحو 3 مليارات من أصل 30 مليار معامل لكل رمز) بسياق 256K. ومعظم أحجام Qwen3 الكثيفة الأخرى مدرجة بسياق 40K، أما وسم 4B فبسياق 256K.",
          "حجم التنزيل أدناه للأوزان فقط، وتُضاف إليه ذاكرة السياق. Muse Glimmer 1.5 وQwen4 إدخالان حديثان جدًا، فتحقق من إصدار Ollama المطلوب في صفحتيهما قبل الاعتماد عليهما.",
        ],
        columns: [
          "وسم Ollama",
          "حجم التنزيل",
          "السياق المدرج",
        ],
        rows: [
          {
            "وسم Ollama": "llama3.1:8b",
            "حجم التنزيل": "4.9 GB",
            "السياق المدرج": "128K",
          },
          {
            "وسم Ollama": "gemma3:12b",
            "حجم التنزيل": "8.2 GB",
            "السياق المدرج": "128K",
          },
          {
            "وسم Ollama": "gpt-oss:20b",
            "حجم التنزيل": "14 GB",
            "السياق المدرج": "128K",
          },
          {
            "وسم Ollama": "gemma4:12b",
            "حجم التنزيل": "7.7–8.0 GB",
            "السياق المدرج": "256K",
          },
          {
            "وسم Ollama": "qwen3.5:9b",
            "حجم التنزيل": "6.6–7.6 GB",
            "السياق المدرج": "256K",
          },
          {
            "وسم Ollama": "qwen3:30b",
            "حجم التنزيل": "19 GB",
            "السياق المدرج": "256K",
          },
          {
            "وسم Ollama": "qwen3-coder:30b",
            "حجم التنزيل": "19 GB",
            "السياق المدرج": "256K",
          },
          {
            "وسم Ollama": "glm-4.7-flash",
            "حجم التنزيل": "19 GB",
            "السياق المدرج": "198K",
          },
          {
            "وسم Ollama": "muse-glimmer-1.5",
            "حجم التنزيل": "19 GB",
            "السياق المدرج": "1M",
          },
          {
            "وسم Ollama": "qwen4:35b-a3b",
            "حجم التنزيل": "37 GB",
            "السياق المدرج": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B (128K) وQwen3 30B (256K) خياران راسخان للسياق الطويل في مكتبة Ollama، إلى جانب نماذج أحدث مدرجة بين 128K و1M.",
          },
          {
            type: "plain-terms",
            text: "الرقم في المكتبة هو أطول مدخل يقبله النموذج. لكن Ollama لا يحجز الذاكرة إلا للطول المحدد في num_ctx، فإن كان أقصر من مستندك اقتُطع جزء منه.",
          },
        ],
      },
      body2: {
        title: "تكلفة VRAM للسياق الطويل",
        content: [
          "<strong>عند 128K تشغل KV-cache في Llama 3.1 8B نحو 16 GiB، أي أكثر من ثلاثة أضعاف الأوزان البالغة 4.9 GB.</strong> تخزن KV-cache حالة الانتباه لكل رمز، وتُحجز لكامل num_ctx عند تحميل النموذج.",
          "الجدول محسوب من إعدادات النموذج (2 × 32 طبقة × 8 رؤوس مفتاح/قيمة × حجم رأس 128 × 2 بايت لكل رمز) وليس مقاسًا، ويستخدم هذا النموذج grouped query attention. لا يضيف الإجمالي سوى الأوزان (نحو 4.6 GiB)، فاعتبره حدًا أدنى.",
          "يستخدم Qwen3 30B أربعة رؤوس مفتاح/قيمة و48 طبقة: ذاكرة f16 وحدها نحو 12 GiB عند 128K و24 GiB عند 256K، قبل 19 GB من الأوزان. أما النماذج ذات الانتباه الخطي أو النافذة المنزلقة فتحتاج أقل مما تعطيه هذه المعادلة.",
          "لتقليص الذاكرة اضبط على الخادم <code>OLLAMA_KV_CACHE_TYPE=q8_0</code> (نحو نصف f16) أو <code>q4_0</code> (نحو الربع). يطبقه Ollama عند تفعيل Flash Attention، ويفقد q4_0 دقة أكبر، خصوصًا مع السياق الطويل.",
        ],
        columns: [
          "السياق",
          "KV-cache f16",
          "KV-cache q8_0",
          "الإجمالي f16 (أدنى)",
        ],
        rows: [
          {
            "السياق": "4K",
            "KV-cache f16": "0.5 GiB",
            "KV-cache q8_0": "0.25 GiB",
            "الإجمالي f16 (أدنى)": "5.1 GiB",
          },
          {
            "السياق": "16K",
            "KV-cache f16": "2 GiB",
            "KV-cache q8_0": "1 GiB",
            "الإجمالي f16 (أدنى)": "6.6 GiB",
          },
          {
            "السياق": "32K",
            "KV-cache f16": "4 GiB",
            "KV-cache q8_0": "2 GiB",
            "الإجمالي f16 (أدنى)": "8.6 GiB",
          },
          {
            "السياق": "64K",
            "KV-cache f16": "8 GiB",
            "KV-cache q8_0": "4 GiB",
            "الإجمالي f16 (أدنى)": "12.6 GiB",
          },
          {
            "السياق": "128K",
            "KV-cache f16": "16 GiB",
            "KV-cache q8_0": "8 GiB",
            "الإجمالي f16 (أدنى)": "20.6 GiB",
          },
        ],
      },
      body3: {
        title: "ضبط طول السياق والتحقق منه",
        content: [
          "<strong>ارفع num_ctx بإحدى الطرق التالية ثم تحقق من النتيجة عبر <code>ollama ps</code>.</strong> يعرض عمود CONTEXT الطول المحجوز، ويبين عمود PROCESSOR ما إذا انتقل جزء من النموذج إلى المعالج.",
          "للمهام اليومية توفر النافذة الصغيرة الذاكرة: اكتب <code>/set parameter num_ctx 4096</code> أو شغّل الخادم بالأمر <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>. لاختيار النموذج وتقسيم RAM راجع <a href=\"/ar/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">دليل LLM المحلية بسياق طويل</a>.",
        ],
        items: [
          "التطبيق: شريط طول السياق في إعدادات Ollama",
          "الخادم: يحدد <code>OLLAMA_CONTEXT_LENGTH</code> القيمة الافتراضية لكل النماذج",
          "النموذج: <code>PARAMETER num_ctx</code> في Modelfile",
          "الجلسة: <code>/set parameter num_ctx</code> داخل <code>ollama run</code>",
          "الـ API: <code>options.num_ctx</code> في <code>/api/generate</code> أو <code>/api/chat</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "إجابات سريعة حول نماذج السياق الطويل",
        faqs: [
          {
            q: "كيف أفعّل سياق 128K في Ollama؟",
            a: "داخل جلسة تفاعلية (<code>ollama run llama3.1:8b</code>) اكتب <code>/set parameter num_ctx 131072</code>. وللتثبيت الدائم استخدم <code>PARAMETER num_ctx 131072</code> في Modelfile، أو <code>options.num_ctx</code> في الـ API، أو شغّل الخادم بالأمر <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>.",
          },
          {
            q: "ما طول السياق الافتراضي في Ollama؟",
            a: "تذكر صفحة طول السياق في Ollama أنه يعتمد على VRAM: ‏4K لأقل من 24 GiB، و32K من 24 إلى 48 GiB، و256K من 48 GiB فما فوق. ولا تزال صفحات توثيق أخرى تذكر 4096 أو 2048 رمزًا، فتحقق عبر <code>ollama ps</code>.",
          },
          {
            q: "لماذا يستهلك السياق الطويل كثيراً من VRAM؟",
            a: "تخزن KV-cache حالة الانتباه لكل رمز في السياق. في Llama 3.1 8B بدقة f16 يبلغ ذلك 128 KiB لكل رمز، فتحتاج 128K رمز إلى نحو 16 GiB إضافة إلى نحو 4.6 GiB للأوزان.",
          },
          {
            q: "لماذا يتجاهل Ollama بداية مستندي الطويل؟",
            a: "غالبًا لأن المدخل أطول من السياق المحجوز، فيُسقط جزء منه قبل أن يقرأه النموذج. ارفع num_ctx وراجع عمود CONTEXT في <code>ollama ps</code>.",
          },
          {
            q: "هل يمكن ضبط num_ctx عبر الـ API المتوافقة مع OpenAI؟",
            a: "لا. يوضح Ollama أن OpenAI API لا توفر طريقة لتحديد حجم السياق. أنشئ نموذجًا يتضمن <code>PARAMETER num_ctx</code> في Modelfile واستدعه باسمه، أو اضبط <code>OLLAMA_CONTEXT_LENGTH</code> على الخادم.",
          },
          {
            q: "هل سياق 128K مفيد للبرمجة؟",
            a: "قد يفيد عندما يلزم قراءة عدة ملفات معًا. ينصح توثيق Ollama بما لا يقل عن 64000 رمز لأدوات البرمجة والوكلاء. والنافذة الأصغر التي تبقى كاملة على GPU تكون عادة أسرع من 128K موزعة مع المعالج.",
          },
          {
            q: "أي نموذج أجرّب لتحليل المستندات الطويلة؟",
            a: "ابدأ بما تتسع له ذاكرتك: Llama 3.1 8B أو Gemma 3 12B لفئة 128K، وQwen3 30B إن توفرت ذاكرة أكبر. اختبر بمستنداتك، واسأل عن تفاصيل من وسطها. وللصور راجع <a href=\"/ar/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">نماذج الرؤية في Ollama</a>.",
          },
        ],
      },
      relatedReading: {
        title: "أدلة ذات صلة",
        items: [
          "[دليل LLM المحلية بسياق طويل](/ar/local-llms/long-context-local-llms) -- اختيار النموذج وتقسيم RAM",
          "[هل يمكن تشغيل Qwen 3 على Ollama؟](/ar/prompt-bites/can-you-run-qwen3-on-ollama) -- الإعداد ومتطلبات VRAM",
          "[ما نماذج Ollama التي تدعم الرؤية؟](/ar/prompt-bites/which-ollama-models-support-vision) -- النماذج متعددة الوسائط في Ollama",
        ],
      },
      sources: {
        title: "المصادر",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- السياق الافتراضي حسب VRAM",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx وأنواع KV-cache والطلبات المتوازية",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- حجم السياق عبر /v1",
          "[Ollama library](https://ollama.com/library) -- الوسوم وأحجام التنزيل والسياق المدرج",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- الطبقات ورؤوس المفتاح/القيمة",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- الجودة مع المدخلات الطويلة",
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-128k-context-models-overview-hero-ko.webp',
    title: 'Ollama에서 128K 컨텍스트를 지원하는 모델은 무엇입니까?',
    seoTitle: "Ollama 128K 컨텍스트 2026: 지원 모델과 num_ctx",
    metaDescription: "128K 이상 컨텍스트를 표시하는 Ollama 모델, KV 캐시에 필요한 메모리, num_ctx를 설정하고 실제 적용값을 확인하는 방법을 정리합니다. 2026년판.",
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    leadAnswerBlock: "Ollama 라이브러리는 Llama 3.1 8B, Gemma 3 12B, gpt-oss 20B를 128K, Qwen3 30B를 256K로 표시합니다. 다만 VRAM 24 GiB 미만에서는 num_ctx를 올리기 전까지 4K로 시작합니다.",
    quickAnswerTop: {
      ko: {
        question: "Ollama에서 128K 컨텍스트를 지원하는 모델은 무엇입니까?",
        answer: "Llama 3.1 8B(128K)를 비롯한 여러 모델이 Ollama에서 128K 이상을 표시합니다. 사용하려면 num_ctx를 올려야 합니다. Llama 3.1 8B는 기본 f16 정밀도의 128K에서 KV 캐시만 약 16 GiB가 필요하며, 가중치 4.9 GB가 추가됩니다.",
        bullets: [
          "Llama 3.1 8B: 128K, 전체 컨텍스트에서 최소 약 20.6 GiB(계산값)",
          "Qwen3 30B: 256K 표시, 전체 길이에서는 24 GB를 크게 초과",
          "ollama ps로 실제 할당된 컨텍스트를 확인합니다",
        ],
        updatedDate: "2026-12",
      },
    },
    sections: {
      tldr: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "많은 Ollama 모델이 128K 이상을 표시하지만 이는 최대치이며 할당값이 아닙니다",
          "VRAM 24 GiB 미만의 기본값은 4K, 24~48 GiB는 32K입니다",
          "Llama 3.1 8B의 128K는 f16 캐시로 약 20.6 GiB(실측이 아닌 계산값)",
          "작업에 맞게 <code>num_ctx</code>를 설정하고 <code>ollama ps</code>로 확인하십시오",
        ],
      },
      body1: {
        title: "128K 이상을 표시하는 모델",
        content: [
          "<strong>많은 Ollama 모델이 128K 이상의 컨텍스트를 표시하지만, 그 전체 길이에서 유용한 답변이 보장되는 것은 아닙니다.</strong> \"lost in the middle\" 연구는 긴 입력의 중간에 있는 정보를 모델이 놓칠 수 있음을 보여 줍니다.",
          "Ollama는 <strong>Llama 3.1 8B</strong>를 128K로, <strong>Qwen3 30B</strong>(토큰마다 300억 개 파라미터 중 약 30억 개를 활성화하는 전문가 혼합 모델)를 256K로 표시합니다. 그 밖의 밀집형 Qwen3는 대부분 40K이며, 4B 태그는 256K입니다.",
          "아래 다운로드 크기는 가중치만 포함하며 컨텍스트 메모리는 별도입니다. Muse Glimmer 1.5와 Qwen4는 아주 최근에 등록된 항목이므로, 사용 전에 라이브러리 페이지에서 필요한 Ollama 버전을 확인하십시오.",
        ],
        columns: [
          "Ollama 태그",
          "다운로드",
          "표시 컨텍스트",
        ],
        rows: [
          {
            "Ollama 태그": "llama3.1:8b",
            "다운로드": "4.9 GB",
            "표시 컨텍스트": "128K",
          },
          {
            "Ollama 태그": "gemma3:12b",
            "다운로드": "8.2 GB",
            "표시 컨텍스트": "128K",
          },
          {
            "Ollama 태그": "gpt-oss:20b",
            "다운로드": "14 GB",
            "표시 컨텍스트": "128K",
          },
          {
            "Ollama 태그": "gemma4:12b",
            "다운로드": "7.7–8.0 GB",
            "표시 컨텍스트": "256K",
          },
          {
            "Ollama 태그": "qwen3.5:9b",
            "다운로드": "6.6–7.6 GB",
            "표시 컨텍스트": "256K",
          },
          {
            "Ollama 태그": "qwen3:30b",
            "다운로드": "19 GB",
            "표시 컨텍스트": "256K",
          },
          {
            "Ollama 태그": "qwen3-coder:30b",
            "다운로드": "19 GB",
            "표시 컨텍스트": "256K",
          },
          {
            "Ollama 태그": "glm-4.7-flash",
            "다운로드": "19 GB",
            "표시 컨텍스트": "198K",
          },
          {
            "Ollama 태그": "muse-glimmer-1.5",
            "다운로드": "19 GB",
            "표시 컨텍스트": "1M",
          },
          {
            "Ollama 태그": "qwen4:35b-a3b",
            "다운로드": "37 GB",
            "표시 컨텍스트": "1M",
          },
        ],
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Llama 3.1 8B(128K)와 Qwen3 30B(256K)는 Ollama 라이브러리의 검증된 긴 컨텍스트 선택지이며, 그 밖에 128K~1M을 표시하는 새 모델도 있습니다.",
          },
          {
            type: "plain-terms",
            text: "라이브러리의 숫자는 모델이 받을 수 있는 가장 긴 입력입니다. Ollama는 num_ctx로 정한 길이만큼만 메모리를 확보하므로, 문서보다 짧으면 내용이 잘립니다.",
          },
        ],
      },
      body2: {
        title: "긴 컨텍스트의 VRAM 비용",
        content: [
          "<strong>128K에서 Llama 3.1 8B의 KV 캐시는 약 16 GiB로, 가중치 4.9 GB의 세 배가 넘습니다.</strong> KV 캐시는 모든 토큰의 어텐션 상태를 저장하며, 모델을 불러올 때 num_ctx 전체 분량이 확보됩니다.",
          "아래 표는 모델 구성(토큰당 2 × 32개 레이어 × KV 헤드 8 × 헤드 크기 128 × 2바이트)으로 계산한 값이며 실측이 아닙니다. 이 모델은 grouped query attention을 사용합니다. 합계는 가중치(약 4.6 GiB)만 더했으므로 최소치로 보십시오.",
          "Qwen3 30B는 KV 헤드 4개, 48개 레이어를 사용합니다. f16 캐시만 128K에서 약 12 GiB, 256K에서 약 24 GiB이며 가중치 19 GB가 더해집니다. 선형 어텐션이나 슬라이딩 윈도우 모델은 이 공식보다 적게 필요합니다.",
          "캐시를 줄이려면 서버에서 <code>OLLAMA_KV_CACHE_TYPE=q8_0</code>(f16의 약 절반) 또는 <code>q4_0</code>(약 4분의 1)을 설정하십시오. Flash Attention이 활성화된 경우 적용되며, q4_0은 긴 컨텍스트에서 정밀도 손실이 더 큽니다.",
        ],
        columns: [
          "컨텍스트",
          "KV 캐시 f16",
          "KV 캐시 q8_0",
          "합계 f16(최소)",
        ],
        rows: [
          {
            "컨텍스트": "4K",
            "KV 캐시 f16": "0.5 GiB",
            "KV 캐시 q8_0": "0.25 GiB",
            "합계 f16(최소)": "5.1 GiB",
          },
          {
            "컨텍스트": "16K",
            "KV 캐시 f16": "2 GiB",
            "KV 캐시 q8_0": "1 GiB",
            "합계 f16(최소)": "6.6 GiB",
          },
          {
            "컨텍스트": "32K",
            "KV 캐시 f16": "4 GiB",
            "KV 캐시 q8_0": "2 GiB",
            "합계 f16(최소)": "8.6 GiB",
          },
          {
            "컨텍스트": "64K",
            "KV 캐시 f16": "8 GiB",
            "KV 캐시 q8_0": "4 GiB",
            "합계 f16(최소)": "12.6 GiB",
          },
          {
            "컨텍스트": "128K",
            "KV 캐시 f16": "16 GiB",
            "KV 캐시 q8_0": "8 GiB",
            "합계 f16(최소)": "20.6 GiB",
          },
        ],
      },
      body3: {
        title: "컨텍스트 길이 설정과 확인",
        content: [
          "<strong>다음 방법 중 하나로 num_ctx를 올린 뒤 <code>ollama ps</code>로 결과를 확인하십시오.</strong> CONTEXT 열은 할당된 길이를, PROCESSOR 열은 모델 일부가 CPU로 넘어갔는지를 보여 줍니다.",
          "일상적인 작업에는 작은 창이 메모리를 아낍니다. <code>/set parameter num_ctx 4096</code>을 입력하거나 <code>OLLAMA_CONTEXT_LENGTH=4096 ollama serve</code>로 서버를 시작하십시오. 모델 선택과 RAM 분할은 다음을 참조하십시오: <a href=\"/ko/local-llms/long-context-local-llms\" class=\"text-primary hover:underline\">긴 컨텍스트 로컬 LLM 가이드</a>.",
        ],
        items: [
          "앱: Ollama 설정의 컨텍스트 길이 슬라이더",
          "서버: <code>OLLAMA_CONTEXT_LENGTH</code>로 모든 모델의 기본값 지정",
          "모델: Modelfile의 <code>PARAMETER num_ctx</code>",
          "세션: <code>ollama run</code> 안에서 <code>/set parameter num_ctx</code>",
          "API: <code>/api/generate</code> 또는 <code>/api/chat</code>의 <code>options.num_ctx</code>",
        ],
        codeBlock: "# 1. Server default for all models (macOS / Linux shell)\nOLLAMA_CONTEXT_LENGTH=131072 ollama serve\n\n# 2. One interactive session\nollama run llama3.1:8b\n>>> /set parameter num_ctx 131072\n\n# 3. Modelfile (the file is named \"Modelfile\")\nFROM llama3.1:8b\nPARAMETER num_ctx 131072\n# then: ollama create llama3.1-128k -f Modelfile\n\n# 4. One API request\ncurl http://localhost:11434/api/generate -d '{\"model\":\"llama3.1:8b\",\"prompt\":\"Hello\",\"options\":{\"num_ctx\":131072}}'\n\n# Check what was really allocated\nollama ps",
      },
      faq: {
        id: "faq",
        title: "긴 컨텍스트 모델에 관한 빠른 답변",
        faqs: [
          {
            q: "Ollama에서 128K 컨텍스트를 활성화하는 방법은 무엇입니까?",
            a: "대화형 세션(<code>ollama run llama3.1:8b</code>)에서 <code>/set parameter num_ctx 131072</code>를 입력하십시오. 영구적으로 적용하려면 Modelfile에 <code>PARAMETER num_ctx 131072</code>를 넣거나, API에서 <code>options.num_ctx</code>를 전달하거나, <code>OLLAMA_CONTEXT_LENGTH=131072 ollama serve</code>로 서버를 시작하십시오.",
          },
          {
            q: "Ollama의 기본 컨텍스트 길이는 얼마입니까?",
            a: "Ollama의 컨텍스트 길이 문서에 따르면 VRAM에 따라 다릅니다. 24 GiB 미만은 4K, 24~48 GiB는 32K, 48 GiB 이상은 256K입니다. 다른 문서 페이지에는 4096 또는 2048이 남아 있으므로 <code>ollama ps</code>로 확인하십시오.",
          },
          {
            q: "긴 컨텍스트는 왜 그렇게 많은 VRAM을 사용합니까?",
            a: "KV 캐시가 컨텍스트의 모든 토큰에 대한 어텐션 상태를 저장하기 때문입니다. Llama 3.1 8B는 f16에서 토큰당 128 KiB이므로 128K 토큰에는 약 16 GiB가 필요하고, 가중치 약 4.6 GiB가 더해집니다.",
          },
          {
            q: "Ollama가 긴 문서의 앞부분을 무시하는 이유는 무엇입니까?",
            a: "입력이 할당된 컨텍스트보다 길어 모델이 읽기 전에 일부가 버려졌을 가능성이 큽니다. num_ctx를 올리고 <code>ollama ps</code>의 CONTEXT 열을 확인하십시오.",
          },
          {
            q: "OpenAI 호환 API로 num_ctx를 설정할 수 있습니까?",
            a: "할 수 없습니다. Ollama는 OpenAI API에 컨텍스트 크기를 지정하는 방법이 없다고 설명합니다. Modelfile에 <code>PARAMETER num_ctx</code>를 넣은 모델을 만들어 그 이름을 호출하거나, 서버에서 <code>OLLAMA_CONTEXT_LENGTH</code>를 설정하십시오.",
          },
          {
            q: "128K 컨텍스트는 코딩에 유용합니까?",
            a: "여러 파일을 함께 읽어야 할 때는 유용할 수 있습니다. Ollama 문서는 코딩 도구와 에이전트에 최소 64000 토큰을 권장합니다. GPU에 모두 올라가는 작은 창이 CPU와 나뉜 128K보다 대체로 빠릅니다.",
          },
          {
            q: "긴 문서 분석에는 어떤 모델을 시험해 보아야 합니까?",
            a: "메모리에 들어가는 모델부터 시작하십시오. 128K급은 Llama 3.1 8B 또는 Gemma 3 12B, 메모리가 더 있으면 Qwen3 30B입니다. 직접 가진 문서로, 중간의 세부 내용을 묻는 질문까지 시험하십시오. 이미지 입력이 필요하면 <a href=\"/ko/prompt-bites/which-ollama-models-support-vision\" class=\"text-primary hover:underline\">Ollama 비전 모델</a>을 참조하십시오.",
          },
        ],
      },
      relatedReading: {
        title: "관련 자료",
        items: [
          "[긴 컨텍스트 로컬 LLM 가이드](/ko/local-llms/long-context-local-llms) -- 모델 선택과 RAM 분할",
          "[Qwen 3를 Ollama에서 실행할 수 있습니까?](/ko/prompt-bites/can-you-run-qwen3-on-ollama) -- 설치와 VRAM 요구 사항",
          "[비전을 지원하는 Ollama 모델](/ko/prompt-bites/which-ollama-models-support-vision) -- Ollama의 멀티모달 모델",
        ],
      },
      sources: {
        title: "출처",
        items: [
          "[Ollama: Context length](https://docs.ollama.com/context-length) -- VRAM별 기본 컨텍스트",
          "[Ollama: FAQ](https://docs.ollama.com/faq) -- num_ctx, KV 캐시 유형, 병렬 요청",
          "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) -- /v1의 컨텍스트 크기",
          "[Ollama library](https://ollama.com/library) -- 태그, 다운로드 크기, 표시 컨텍스트",
          "[Qwen3-30B-A3B config.json](https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507/blob/main/config.json) -- 레이어와 KV 헤드",
          "[Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172) -- 긴 입력에서의 품질",
        ],
      },
    },
  },
}
