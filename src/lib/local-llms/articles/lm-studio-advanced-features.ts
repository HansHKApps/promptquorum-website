// Auto-generated from src/lib/local-llms/content.ts
// Slug: lm-studio-advanced-features
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-11',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-en.webp",
      title: "LM Studio Advanced Settings: GPU Offload, API Server and LoRA",
      seoTitle: "LM Studio Advanced Settings: GPU, API Server and LoRA",
      intro: "LM Studio is a desktop app for running local language models, and it has more controls than the chat window suggests. This guide covers GPU offload, context length, the local API server, parallel requests, speculative decoding and what to do with a LoRA adapter.",
      metaDescription: "LM Studio advanced settings: GPU offload, context length, the local API server on port 1234, parallel requests, speculative decoding and LoRA adapters.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**The settings that matter most in LM Studio are GPU offload and context length, which decide whether a model fits in memory. The local API server is started from the Developer tab and can process several requests in parallel.**",
      audience: 'Engineers deploying local LLMs in production or enterprise environments',
      readTime: '5 min read',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio advanced',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "LM Studio Advanced Settings: GPU, API Server and LoRA",
        "description": "LM Studio advanced settings: GPU offload, context length, the local API server on port 1234, parallel requests, speculative decoding and LoRA adapters.",
        "url": "https://www.promptquorum.com/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "en"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "The local API server connects other apps to your model",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Open the Developer tab",
            "text": "Download a model first, then switch to the Developer tab in LM Studio."
          },
          {
            "@type": "HowToStep",
            "name": "Start the server",
            "text": "Turn on the Start server switch, or run `lms server start` in a terminal."
          },
          {
            "@type": "HowToStep",
            "name": "Point your app to it",
            "text": "Use http://localhost:1234/v1 as the base URL in your OpenAI client."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Does LM Studio support LoRA adapters?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We found no option in the LM Studio documentation to load a separate LoRA adapter or to train one. You can merge the adapter into its base model with llama.cpp and import the resulting GGUF file."
            }
          },
          {
            "@type": "Question",
            "name": "Where are the GPU settings in LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In the load settings that appear when you load a model. You can save them as defaults per model under My Models."
            }
          },
          {
            "@type": "Question",
            "name": "How do I start the LM Studio API server?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Open the Developer tab and turn on Start server, or run lms server start in a terminal."
            }
          },
          {
            "@type": "Question",
            "name": "Which port does the LM Studio API use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The documentation examples use port 1234. You can choose another one with lms server start --port."
            }
          },
          {
            "@type": "Question",
            "name": "Can LM Studio handle several requests at once?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Since version 0.4.0 the llama.cpp engine processes parallel requests; Max Concurrent Predictions is 4 by default. The MLX engine added parallel requests in 0.4.2 (text models only)."
            }
          },
          {
            "@type": "Question",
            "name": "How is the LM Studio API different from the Ollama API?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Both offer OpenAI-compatible endpoints. LM Studio uses port 1234 in its examples, Ollama uses port 11434 by default."
            }
          },
          {
            "@type": "Question",
            "name": "Where do I put a GGUF file I downloaded myself?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Run lms import with the file path, or place it under ~/.lmstudio/models/publisher/model/."
            }
          }
        ]
      },
      toc: [
        { label: "Key Takeaways", anchor: "#key-takeaways" },
        { label: "GPU offload decides how much of the model runs on your graphics card", anchor: "#gpu-memory" },
        { label: "Context length trades memory for longer conversations", anchor: "#context-window" },
        { label: "The local API server connects other apps to your model", anchor: "#local-api" },
        { label: "Parallel requests replace waiting in a queue", anchor: "#parallel-requests" },
        { label: "Watch: Claude Code with LM Studio on local hardware", anchor: "#video-walkthrough" },
        { label: "LoRA adapters need to be merged before LM Studio can use them", anchor: "#lora-finetuning" },
        { label: "Speculative decoding can make answers arrive faster", anchor: "#speed" },
        { label: "Common mistakes slow a model down or stop it from loading", anchor: "#common-mistakes" },
        { label: "Frequently asked questions", anchor: "#faq" },
        { label: "Related reading", anchor: "#related-reading" },
        { label: "Sources", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "Key Takeaways",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "LM Studio lets you set GPU offload and context length per model, serve models through an OpenAI-compatible API, and process requests in parallel; its documentation describes no LoRA training or adapter loading." },
            { type: "plain-terms", text: "Beyond chatting, you can decide how much of a model runs on your graphics card, how much text it can keep in view, and let other programs on your computer use it." },
          ],
          items: [
            "GPU offload controls how much of the model runs on the graphics card; the rest runs on the CPU and is slower.",
            "A longer context length needs more memory.",
            "The API server starts from the Developer tab or with `lms server start`; the examples in the docs use port 1234.",
            "Since version 0.4.0 the llama.cpp engine can process requests in parallel (default: 4). The MLX engine added parallel requests in 0.4.2 (text models only).",
            "We found no LoRA training or adapter loading in the LM Studio docs; merge the adapter into the model first.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "GPU offload decides how much of the model runs on your graphics card",
          content: "You set it when loading a model, in the load settings or on the command line.",
          items: [
            "**Full offload** is usually fastest if the whole model and its context fit in video memory.",
            "**Partial offload** lets a larger model run, with some layers on the CPU. Expect lower speed.",
            "**Per-model defaults:** open My Models, click the gear icon next to a model and save your load settings.",
            "**CPU thread pool size** in the advanced load settings sets how many CPU threads work on the part that is not on the GPU.",
            "**Estimate first:** `--estimate-only` prints the expected memory use without loading the model.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "Context length trades memory for longer conversations",
          content: "The context length is the number of tokens the model can take into account at once.",
          items: [
            "Set it in the load settings or with `--context-length`.",
            "A larger value needs more memory, so a model that fitted before may spill over to the CPU.",
            "Each model has a maximum; check its model card.",
            "Start with 8,192 tokens and raise it only when your documents or code need it.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "The local API server connects other apps to your model",
          content: "LM Studio serves OpenAI-compatible endpoints (models, chat completions, completions, embeddings, responses) and also Anthropic-compatible ones.",
          numberedItems: [
            "Open the Developer tab: Download a model first, then switch to the Developer tab in LM Studio.",
            "Start the server: Turn on the Start server switch, or run `lms server start` in a terminal.",
            "Point your app to it: Use http://localhost:1234/v1 as the base URL in your OpenAI client.",
          ],
          items: [
            "By default the server listens only on your own computer (127.0.0.1).",
            "If you open it to your network, turn on authentication, as the LM Studio docs recommend.",
            "For machines without a screen, LM Studio offers the headless daemon llmster.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "Parallel requests replace waiting in a queue",
          content: "Since LM Studio 0.4.0, several requests to the same model can be processed together (continuous batching).",
          items: [
            "Set **Max Concurrent Predictions** in the advanced load settings; the default is 4.",
            "llama.cpp supports this since 0.4.0; the MLX engine added it in 0.4.2, for now for text models only.",
            "This helps batch jobs and agents. Each single answer may arrive more slowly when many run at once.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "Watch: Claude Code with LM Studio on local hardware",
          content: "In this community video, a developer runs Claude Code with a Qwen model on their own GPU machine and reaches it from a MacBook through LM Link. It is a third-party video, not our test.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "LoRA adapters need to be merged before LM Studio can use them",
          content: "We found no LoRA training and no option to load a separate adapter in the LM Studio documentation.",
          items: [
            "Train the adapter with a training tool such as Unsloth.",
            "Convert the adapter to GGUF with the conversion script from llama.cpp.",
            "Merge it into the matching base model with `llama-export-lora`.",
            "Import the merged file with `lms import` and load it like any other model.",
            "Use exactly the base model the adapter was trained on.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "Speculative decoding can make answers arrive faster",
          content: "A small draft model proposes tokens and the large model checks them.",
          items: [
            "The draft model must use the same vocabulary as the main model.",
            "With Developer Mode on (Settings > Developer), pick it under Speculative Decoding in the chat sidebar.",
            "The gain depends on the model pair and the task, so compare tokens per second with and without it.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "Common mistakes slow a model down or stop it from loading",
          items: [
            "**Setting a very long context by default.** It uses memory you may need for the model itself.",
            "**Offloading more than fits in video memory.** Run the estimate or lower the offload value.",
            "**Opening the server to the network without authentication.** Others on the network could use it.",
            "**Trying to load a LoRA file on its own.** Merge it into the base model first.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Frequently asked questions",
          faqs: [
            { q: "Does LM Studio support LoRA adapters?", a: "We found no option in the LM Studio documentation to load a separate LoRA adapter or to train one. You can merge the adapter into its base model with llama.cpp and import the resulting GGUF file." },
            { q: "Where are the GPU settings in LM Studio?", a: "In the load settings that appear when you load a model. You can save them as defaults per model under My Models." },
            { q: "How do I start the LM Studio API server?", a: "Open the Developer tab and turn on Start server, or run lms server start in a terminal." },
            { q: "Which port does the LM Studio API use?", a: "The documentation examples use port 1234. You can choose another one with lms server start --port." },
            { q: "Can LM Studio handle several requests at once?", a: "Yes. Since version 0.4.0 the llama.cpp engine processes parallel requests; Max Concurrent Predictions is 4 by default. The MLX engine added parallel requests in 0.4.2 (text models only)." },
            { q: "How is the LM Studio API different from the Ollama API?", a: "Both offer OpenAI-compatible endpoints. LM Studio uses port 1234 in its examples, Ollama uses port 11434 by default." },
            { q: "Where do I put a GGUF file I downloaded myself?", a: "Run lms import with the file path, or place it under ~/.lmstudio/models/publisher/model/." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "Related reading",
          items: [
            "[How to install LM Studio](/local-llms/how-to-install-lm-studio)",
            "[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio)",
            "[OpenAI-compatible local APIs](/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "Sources",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    de: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-de.webp",
      title: "LM Studio für Fortgeschrittene: GPU-Offload, API-Server und LoRA",
      seoTitle: "LM Studio Einstellungen: GPU, API-Server und LoRA",
      intro: "LM Studio ist eine Desktop-App für lokale Sprachmodelle und bietet mehr Einstellungen, als das Chatfenster vermuten lässt. Dieser Leitfaden erklärt GPU-Offload, Kontextlänge, den lokalen API-Server, parallele Anfragen, Speculative Decoding und den Umgang mit LoRA-Adaptern.",
      metaDescription: "LM Studio für Fortgeschrittene: GPU-Offload, Kontextlänge, lokaler API-Server auf Port 1234, parallele Anfragen, Speculative Decoding und LoRA-Adapter.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Die wichtigsten Einstellungen in LM Studio sind GPU-Offload und Kontextlänge, denn sie entscheiden, ob ein Modell in den Speicher passt. Der lokale API-Server wird im Developer-Tab gestartet und kann mehrere Anfragen parallel bearbeiten.**",
      readTime: '5 Min. Lesezeit',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio erweiterte Funktionen',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "LM Studio Einstellungen: GPU, API-Server und LoRA",
        "description": "LM Studio für Fortgeschrittene: GPU-Offload, Kontextlänge, lokaler API-Server auf Port 1234, parallele Anfragen, Speculative Decoding und LoRA-Adapter.",
        "url": "https://www.promptquorum.com/de/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "de"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "Der lokale API-Server verbindet andere Apps mit Ihrem Modell",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Developer-Tab öffnen",
            "text": "Laden Sie zuerst ein Modell herunter und wechseln Sie in LM Studio zum Developer-Tab."
          },
          {
            "@type": "HowToStep",
            "name": "Server starten",
            "text": "Aktivieren Sie den Schalter Start server oder führen Sie `lms server start` im Terminal aus."
          },
          {
            "@type": "HowToStep",
            "name": "App verbinden",
            "text": "Tragen Sie http://localhost:1234/v1 als Base-URL in Ihrem OpenAI-Client ein."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Unterstützt LM Studio LoRA-Adapter?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In der Dokumentation haben wir keine Option gefunden, einen separaten LoRA-Adapter zu laden oder zu trainieren. Sie können den Adapter mit llama.cpp in das Basismodell einrechnen und die GGUF-Datei importieren."
            }
          },
          {
            "@type": "Question",
            "name": "Wo sind die GPU-Einstellungen in LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In den Ladeeinstellungen, die beim Laden eines Modells erscheinen. Unter My Models lassen sie sich pro Modell als Standard speichern."
            }
          },
          {
            "@type": "Question",
            "name": "Wie starte ich den API-Server von LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Öffnen Sie den Developer-Tab und aktivieren Sie Start server, oder führen Sie lms server start im Terminal aus."
            }
          },
          {
            "@type": "Question",
            "name": "Welchen Port nutzt die API von LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Die Beispiele der Dokumentation nutzen Port 1234. Mit lms server start --port wählen Sie einen anderen."
            }
          },
          {
            "@type": "Question",
            "name": "Kann LM Studio mehrere Anfragen gleichzeitig bearbeiten?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ja. Seit Version 0.4.0 verarbeitet die llama.cpp-Engine parallele Anfragen; Max Concurrent Predictions steht standardmäßig auf 4. Die MLX-Engine unterstützt parallele Anfragen seit 0.4.2 (nur Textmodelle)."
            }
          },
          {
            "@type": "Question",
            "name": "Worin unterscheidet sich die API von LM Studio von der Ollama-API?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Beide bieten OpenAI-kompatible Endpunkte. LM Studio nutzt in den Beispielen Port 1234, Ollama standardmäßig Port 11434."
            }
          },
          {
            "@type": "Question",
            "name": "Wohin gehört eine selbst heruntergeladene GGUF-Datei?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Führen Sie lms import mit dem Dateipfad aus oder legen Sie sie unter ~/.lmstudio/models/publisher/model/ ab."
            }
          }
        ]
      },
      toc: [
        { label: "Das Wichtigste in Kürze", anchor: "#key-takeaways" },
        { label: "Der GPU-Offload bestimmt, wie viel vom Modell auf der Grafikkarte läuft", anchor: "#gpu-memory" },
        { label: "Die Kontextlänge tauscht Speicher gegen längere Gespräche", anchor: "#context-window" },
        { label: "Der lokale API-Server verbindet andere Apps mit Ihrem Modell", anchor: "#local-api" },
        { label: "Parallele Anfragen ersetzen die Warteschlange", anchor: "#parallel-requests" },
        { label: "Video: Claude Code mit LM Studio auf eigener Hardware", anchor: "#video-walkthrough" },
        { label: "LoRA-Adapter müssen vor der Nutzung in LM Studio zusammengeführt werden", anchor: "#lora-finetuning" },
        { label: "Speculative Decoding kann Antworten beschleunigen", anchor: "#speed" },
        { label: "Typische Fehler bremsen das Modell oder verhindern das Laden", anchor: "#common-mistakes" },
        { label: "Häufig gestellte Fragen", anchor: "#faq" },
        { label: "Weiterführende Artikel", anchor: "#related-reading" },
        { label: "Quellen", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "Das Wichtigste in Kürze",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "In LM Studio stellen Sie GPU-Offload und Kontextlänge pro Modell ein, stellen Modelle über eine OpenAI-kompatible API bereit und verarbeiten Anfragen parallel; die Dokumentation beschreibt weder LoRA-Training noch das Laden von Adaptern." },
            { type: "plain-terms", text: "Neben dem Chatten bestimmen Sie, wie viel vom Modell auf der Grafikkarte läuft, wie viel Text es im Blick behält, und lassen andere Programme auf Ihrem Rechner darauf zugreifen." },
          ],
          items: [
            "GPU-Offload legt fest, wie viel vom Modell auf der Grafikkarte läuft; der Rest läuft langsamer auf der CPU.",
            "Eine größere Kontextlänge braucht mehr Speicher.",
            "Den API-Server starten Sie im Developer-Tab oder mit `lms server start`; die Beispiele der Dokumentation nutzen Port 1234.",
            "Seit Version 0.4.0 kann die llama.cpp-Engine Anfragen parallel verarbeiten (Standard: 4). Die MLX-Engine unterstützt parallele Anfragen seit 0.4.2 (nur Textmodelle).",
            "LoRA-Training oder das Laden von Adaptern haben wir in der Dokumentation nicht gefunden; führen Sie den Adapter vorher mit dem Modell zusammen.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "Der GPU-Offload bestimmt, wie viel vom Modell auf der Grafikkarte läuft",
          content: "Sie stellen ihn beim Laden eines Modells ein, in den Ladeeinstellungen oder auf der Kommandozeile.",
          items: [
            "**Vollständiger Offload** ist meist am schnellsten, wenn Modell und Kontext komplett in den Grafikspeicher passen.",
            "**Teilweiser Offload** ermöglicht größere Modelle, mit einigen Schichten auf der CPU. Dann sinkt die Geschwindigkeit.",
            "**Standardwerte pro Modell:** Öffnen Sie My Models, klicken Sie auf das Zahnrad neben dem Modell und speichern Sie die Ladeeinstellungen.",
            "**CPU Thread Pool Size** in den erweiterten Ladeeinstellungen legt fest, wie viele CPU-Threads den Teil berechnen, der nicht auf der GPU liegt.",
            "**Vorher schätzen:** `--estimate-only` zeigt den erwarteten Speicherbedarf, ohne das Modell zu laden.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "Die Kontextlänge tauscht Speicher gegen längere Gespräche",
          content: "Die Kontextlänge ist die Zahl der Tokens, die das Modell gleichzeitig berücksichtigen kann.",
          items: [
            "Stellen Sie sie in den Ladeeinstellungen oder mit `--context-length` ein.",
            "Ein größerer Wert braucht mehr Speicher; ein Modell, das vorher passte, kann dann teilweise auf die CPU ausweichen.",
            "Jedes Modell hat ein Maximum; es steht in der Modellkarte.",
            "Beginnen Sie mit 8.192 Tokens und erhöhen Sie nur, wenn Dokumente oder Code es erfordern.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "Der lokale API-Server verbindet andere Apps mit Ihrem Modell",
          content: "LM Studio bietet OpenAI-kompatible Endpunkte (Modelle, Chat Completions, Completions, Embeddings, Responses) und auch Anthropic-kompatible.",
          numberedItems: [
            "Developer-Tab öffnen: Laden Sie zuerst ein Modell herunter und wechseln Sie in LM Studio zum Developer-Tab.",
            "Server starten: Aktivieren Sie den Schalter Start server oder führen Sie `lms server start` im Terminal aus.",
            "App verbinden: Tragen Sie http://localhost:1234/v1 als Base-URL in Ihrem OpenAI-Client ein.",
          ],
          items: [
            "Standardmäßig ist der Server nur auf Ihrem eigenen Rechner erreichbar (127.0.0.1).",
            "Wenn Sie ihn im Netzwerk freigeben, aktivieren Sie die Authentifizierung, wie es die Dokumentation empfiehlt.",
            "Für Rechner ohne Bildschirm gibt es den Headless-Daemon llmster.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "Parallele Anfragen ersetzen die Warteschlange",
          content: "Seit LM Studio 0.4.0 können mehrere Anfragen an dasselbe Modell gemeinsam verarbeitet werden (Continuous Batching).",
          items: [
            "Stellen Sie **Max Concurrent Predictions** in den erweiterten Ladeeinstellungen ein; Standard ist 4.",
            "llama.cpp unterstützt das seit 0.4.0, die MLX-Engine seit 0.4.2, vorerst nur für Textmodelle.",
            "Das hilft bei Stapelaufgaben und Agenten. Die einzelne Antwort kann langsamer kommen, wenn viele gleichzeitig laufen.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "Video: Claude Code mit LM Studio auf eigener Hardware",
          content: "In diesem Community-Video betreibt ein Entwickler Claude Code mit einem Qwen-Modell auf dem eigenen GPU-Rechner und greift über LM Link vom MacBook darauf zu. Es ist ein Video von Dritten, kein Test von uns.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "LoRA-Adapter müssen vor der Nutzung in LM Studio zusammengeführt werden",
          content: "In der Dokumentation von LM Studio haben wir weder LoRA-Training noch eine Option zum Laden eines separaten Adapters gefunden.",
          items: [
            "Trainieren Sie den Adapter mit einem Trainingswerkzeug wie Unsloth.",
            "Wandeln Sie den Adapter mit dem Konvertierungsskript von llama.cpp in GGUF um.",
            "Führen Sie ihn mit `llama-export-lora` mit dem passenden Basismodell zusammen.",
            "Importieren Sie die Datei mit `lms import` und laden Sie sie wie jedes andere Modell.",
            "Verwenden Sie genau das Basismodell, mit dem der Adapter trainiert wurde.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "Speculative Decoding kann Antworten beschleunigen",
          content: "Ein kleines Entwurfsmodell schlägt Tokens vor, das große Modell prüft sie.",
          items: [
            "Das Entwurfsmodell muss dasselbe Vokabular wie das Hauptmodell verwenden.",
            "Bei aktiviertem Developer Mode (Settings > Developer) wählen Sie es in der Chat-Seitenleiste unter Speculative Decoding.",
            "Der Gewinn hängt von Modellpaar und Aufgabe ab; vergleichen Sie Tokens pro Sekunde mit und ohne.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "Typische Fehler bremsen das Modell oder verhindern das Laden",
          items: [
            "**Standardmäßig einen sehr langen Kontext einstellen.** Das belegt Speicher, den vielleicht das Modell selbst braucht.",
            "**Mehr auslagern, als in den Grafikspeicher passt.** Nutzen Sie die Schätzung oder senken Sie den Offload.",
            "**Den Server ohne Authentifizierung im Netzwerk freigeben.** Andere im Netz könnten ihn nutzen.",
            "**Eine LoRA-Datei einzeln laden wollen.** Führen Sie sie zuerst mit dem Basismodell zusammen.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Häufig gestellte Fragen",
          faqs: [
            { q: "Unterstützt LM Studio LoRA-Adapter?", a: "In der Dokumentation haben wir keine Option gefunden, einen separaten LoRA-Adapter zu laden oder zu trainieren. Sie können den Adapter mit llama.cpp in das Basismodell einrechnen und die GGUF-Datei importieren." },
            { q: "Wo sind die GPU-Einstellungen in LM Studio?", a: "In den Ladeeinstellungen, die beim Laden eines Modells erscheinen. Unter My Models lassen sie sich pro Modell als Standard speichern." },
            { q: "Wie starte ich den API-Server von LM Studio?", a: "Öffnen Sie den Developer-Tab und aktivieren Sie Start server, oder führen Sie lms server start im Terminal aus." },
            { q: "Welchen Port nutzt die API von LM Studio?", a: "Die Beispiele der Dokumentation nutzen Port 1234. Mit lms server start --port wählen Sie einen anderen." },
            { q: "Kann LM Studio mehrere Anfragen gleichzeitig bearbeiten?", a: "Ja. Seit Version 0.4.0 verarbeitet die llama.cpp-Engine parallele Anfragen; Max Concurrent Predictions steht standardmäßig auf 4. Die MLX-Engine unterstützt parallele Anfragen seit 0.4.2 (nur Textmodelle)." },
            { q: "Worin unterscheidet sich die API von LM Studio von der Ollama-API?", a: "Beide bieten OpenAI-kompatible Endpunkte. LM Studio nutzt in den Beispielen Port 1234, Ollama standardmäßig Port 11434." },
            { q: "Wohin gehört eine selbst heruntergeladene GGUF-Datei?", a: "Führen Sie lms import mit dem Dateipfad aus oder legen Sie sie unter ~/.lmstudio/models/publisher/model/ ab." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "Weiterführende Artikel",
          items: [
            "[LM Studio installieren](/de/local-llms/how-to-install-lm-studio)",
            "[Ollama vs LM Studio](/de/local-llms/ollama-vs-lm-studio)",
            "[OpenAI-kompatible lokale APIs](/de/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui vs vLLM vs llama.cpp](/de/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "Quellen",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-fr.webp",
      title: "Réglages avancés de LM Studio : GPU, serveur API et LoRA",
      seoTitle: "Réglages avancés LM Studio : GPU, serveur API et LoRA",
      intro: "LM Studio est une application de bureau pour exécuter des modèles de langage en local, avec plus de réglages que la fenêtre de discussion ne le laisse penser. Ce guide couvre le déchargement GPU, la longueur de contexte, le serveur API local, les requêtes parallèles, le décodage spéculatif et les adaptateurs LoRA.",
      metaDescription: "Réglages avancés de LM Studio : déchargement GPU, longueur de contexte, serveur API local sur le port 1234, requêtes parallèles et adaptateurs LoRA.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Les réglages les plus importants de LM Studio sont le déchargement GPU et la longueur de contexte, qui déterminent si un modèle tient en mémoire. Le serveur API local se lance depuis l’onglet Developer et peut traiter plusieurs requêtes en parallèle.**",
      readTime: '5 min de lecture',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio fonctionnalités avancées',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Réglages avancés LM Studio : GPU, serveur API et LoRA",
        "description": "Réglages avancés de LM Studio : déchargement GPU, longueur de contexte, serveur API local sur le port 1234, requêtes parallèles et adaptateurs LoRA.",
        "url": "https://www.promptquorum.com/fr/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "fr"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "Le serveur API local relie d’autres applications à votre modèle",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Ouvrir l’onglet Developer",
            "text": "Téléchargez d’abord un modèle, puis passez à l’onglet Developer dans LM Studio."
          },
          {
            "@type": "HowToStep",
            "name": "Démarrer le serveur",
            "text": "Activez l’interrupteur Start server, ou lancez `lms server start` dans un terminal."
          },
          {
            "@type": "HowToStep",
            "name": "Connecter votre application",
            "text": "Indiquez http://localhost:1234/v1 comme URL de base dans votre client OpenAI."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "LM Studio prend-il en charge les adaptateurs LoRA ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nous n’avons trouvé dans la documentation aucune option pour charger ou entraîner un adaptateur LoRA séparé. Vous pouvez le fusionner avec son modèle de base avec llama.cpp puis importer le fichier GGUF."
            }
          },
          {
            "@type": "Question",
            "name": "Où sont les réglages GPU dans LM Studio ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Dans les paramètres affichés au chargement d’un modèle. Vous pouvez les enregistrer par modèle dans My Models."
            }
          },
          {
            "@type": "Question",
            "name": "Comment démarrer le serveur API de LM Studio ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ouvrez l’onglet Developer et activez Start server, ou lancez lms server start dans un terminal."
            }
          },
          {
            "@type": "Question",
            "name": "Quel port utilise l’API de LM Studio ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Les exemples de la documentation utilisent le port 1234. Vous pouvez en choisir un autre avec lms server start --port."
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio peut-il traiter plusieurs requêtes à la fois ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Oui. Depuis la version 0.4.0, le moteur llama.cpp traite des requêtes parallèles ; Max Concurrent Predictions vaut 4 par défaut. Le moteur MLX les prend en charge depuis la version 0.4.2 (modèles texte uniquement)."
            }
          },
          {
            "@type": "Question",
            "name": "Quelle différence entre l’API de LM Studio et celle d’Ollama ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Les deux offrent des points d’accès compatibles OpenAI. LM Studio utilise le port 1234 dans ses exemples, Ollama le port 11434 par défaut."
            }
          },
          {
            "@type": "Question",
            "name": "Où placer un fichier GGUF téléchargé soi-même ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Lancez lms import avec le chemin du fichier, ou placez-le sous ~/.lmstudio/models/publisher/model/."
            }
          }
        ]
      },
      toc: [
        { label: "L’essentiel", anchor: "#key-takeaways" },
        { label: "Le déchargement GPU fixe la part du modèle exécutée sur la carte graphique", anchor: "#gpu-memory" },
        { label: "La longueur de contexte échange de la mémoire contre des échanges plus longs", anchor: "#context-window" },
        { label: "Le serveur API local relie d’autres applications à votre modèle", anchor: "#local-api" },
        { label: "Les requêtes parallèles remplacent la file d’attente", anchor: "#parallel-requests" },
        { label: "Vidéo : Claude Code avec LM Studio sur son propre matériel", anchor: "#video-walkthrough" },
        { label: "Les adaptateurs LoRA doivent être fusionnés avant d’être utilisés dans LM Studio", anchor: "#lora-finetuning" },
        { label: "Le décodage spéculatif peut accélérer les réponses", anchor: "#speed" },
        { label: "Les erreurs courantes ralentissent le modèle ou empêchent son chargement", anchor: "#common-mistakes" },
        { label: "Questions fréquentes", anchor: "#faq" },
        { label: "À lire aussi", anchor: "#related-reading" },
        { label: "Sources", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "L’essentiel",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "LM Studio permet de régler le déchargement GPU et le contexte pour chaque modèle, de servir des modèles via une API compatible OpenAI et de traiter des requêtes en parallèle ; sa documentation ne décrit ni entraînement ni chargement d’adaptateurs LoRA." },
            { type: "plain-terms", text: "Au-delà de la discussion, vous décidez quelle part du modèle tourne sur la carte graphique, combien de texte il garde en vue, et vous laissez d’autres programmes de votre ordinateur l’utiliser." },
          ],
          items: [
            "Le déchargement GPU fixe la part du modèle exécutée sur la carte graphique ; le reste tourne plus lentement sur le processeur.",
            "Un contexte plus long demande plus de mémoire.",
            "Le serveur API se lance depuis l’onglet Developer ou avec `lms server start` ; les exemples de la documentation utilisent le port 1234.",
            "Depuis la version 0.4.0, le moteur llama.cpp traite des requêtes en parallèle (4 par défaut). Le moteur MLX les prend en charge depuis la version 0.4.2 (modèles texte uniquement).",
            "Nous n’avons trouvé ni entraînement ni chargement d’adaptateur LoRA dans la documentation ; fusionnez d’abord l’adaptateur avec le modèle.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "Le déchargement GPU fixe la part du modèle exécutée sur la carte graphique",
          content: "Il se règle au chargement du modèle, dans les paramètres de chargement ou en ligne de commande.",
          items: [
            "**Le déchargement complet** est généralement le plus rapide si le modèle et son contexte tiennent dans la mémoire vidéo.",
            "**Le déchargement partiel** permet un modèle plus grand, avec certaines couches sur le processeur. La vitesse baisse.",
            "**Valeurs par défaut par modèle :** ouvrez My Models, cliquez sur l’engrenage à côté du modèle et enregistrez vos réglages.",
            "**CPU Thread Pool Size**, dans les réglages avancés, fixe le nombre de threads du processeur pour la partie qui n’est pas sur le GPU.",
            "**Estimez d’abord :** `--estimate-only` affiche la mémoire attendue sans charger le modèle.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "La longueur de contexte échange de la mémoire contre des échanges plus longs",
          content: "La longueur de contexte est le nombre de tokens que le modèle peut prendre en compte à la fois.",
          items: [
            "Réglez-la dans les paramètres de chargement ou avec `--context-length`.",
            "Une valeur plus élevée demande plus de mémoire ; un modèle qui tenait auparavant peut déborder sur le processeur.",
            "Chaque modèle a un maximum, indiqué sur sa fiche.",
            "Commencez à 8 192 tokens et augmentez seulement si vos documents ou votre code l’exigent.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "Le serveur API local relie d’autres applications à votre modèle",
          content: "LM Studio expose des points d’accès compatibles OpenAI (modèles, chat completions, completions, embeddings, responses) et aussi compatibles Anthropic.",
          numberedItems: [
            "Ouvrir l’onglet Developer: Téléchargez d’abord un modèle, puis passez à l’onglet Developer dans LM Studio.",
            "Démarrer le serveur: Activez l’interrupteur Start server, ou lancez `lms server start` dans un terminal.",
            "Connecter votre application: Indiquez http://localhost:1234/v1 comme URL de base dans votre client OpenAI.",
          ],
          items: [
            "Par défaut, le serveur n’écoute que sur votre ordinateur (127.0.0.1).",
            "Si vous l’ouvrez au réseau, activez l’authentification, comme le recommande la documentation.",
            "Pour les machines sans écran, LM Studio propose le démon llmster.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "Les requêtes parallèles remplacent la file d’attente",
          content: "Depuis LM Studio 0.4.0, plusieurs requêtes adressées au même modèle peuvent être traitées ensemble (continuous batching).",
          items: [
            "Réglez **Max Concurrent Predictions** dans les paramètres avancés ; la valeur par défaut est 4.",
            "llama.cpp le prend en charge depuis la 0.4.0 ; le moteur MLX depuis la 0.4.2, pour l’instant pour les modèles texte uniquement.",
            "Utile pour les traitements par lots et les agents. Chaque réponse peut arriver plus lentement quand elles sont nombreuses.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "Vidéo : Claude Code avec LM Studio sur son propre matériel",
          content: "Dans cette vidéo de la communauté, un développeur fait tourner Claude Code avec un modèle Qwen sur sa machine GPU et y accède depuis un MacBook via LM Link. C’est une vidéo tierce, pas un test de notre part.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "Les adaptateurs LoRA doivent être fusionnés avant d’être utilisés dans LM Studio",
          content: "Nous n’avons trouvé dans la documentation de LM Studio ni entraînement LoRA ni option pour charger un adaptateur séparé.",
          items: [
            "Entraînez l’adaptateur avec un outil comme Unsloth.",
            "Convertissez-le en GGUF avec le script de conversion de llama.cpp.",
            "Fusionnez-le avec le modèle de base correspondant avec `llama-export-lora`.",
            "Importez le fichier avec `lms import` et chargez-le comme un autre modèle.",
            "Utilisez exactement le modèle de base sur lequel l’adaptateur a été entraîné.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "Le décodage spéculatif peut accélérer les réponses",
          content: "Un petit modèle brouillon propose des tokens et le grand modèle les vérifie.",
          items: [
            "Le modèle brouillon doit utiliser le même vocabulaire que le modèle principal.",
            "Avec le Developer Mode activé (Settings > Developer), choisissez-le sous Speculative Decoding dans la barre latérale.",
            "Le gain dépend du couple de modèles et de la tâche ; comparez les tokens par seconde avec et sans.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "Les erreurs courantes ralentissent le modèle ou empêchent son chargement",
          items: [
            "**Fixer un contexte très long par défaut.** Il occupe une mémoire dont le modèle peut avoir besoin.",
            "**Décharger plus que la mémoire vidéo ne contient.** Utilisez l’estimation ou réduisez la valeur.",
            "**Ouvrir le serveur au réseau sans authentification.** D’autres personnes du réseau pourraient l’utiliser.",
            "**Charger un fichier LoRA seul.** Fusionnez-le d’abord avec le modèle de base.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Questions fréquentes",
          faqs: [
            { q: "LM Studio prend-il en charge les adaptateurs LoRA ?", a: "Nous n’avons trouvé dans la documentation aucune option pour charger ou entraîner un adaptateur LoRA séparé. Vous pouvez le fusionner avec son modèle de base avec llama.cpp puis importer le fichier GGUF." },
            { q: "Où sont les réglages GPU dans LM Studio ?", a: "Dans les paramètres affichés au chargement d’un modèle. Vous pouvez les enregistrer par modèle dans My Models." },
            { q: "Comment démarrer le serveur API de LM Studio ?", a: "Ouvrez l’onglet Developer et activez Start server, ou lancez lms server start dans un terminal." },
            { q: "Quel port utilise l’API de LM Studio ?", a: "Les exemples de la documentation utilisent le port 1234. Vous pouvez en choisir un autre avec lms server start --port." },
            { q: "LM Studio peut-il traiter plusieurs requêtes à la fois ?", a: "Oui. Depuis la version 0.4.0, le moteur llama.cpp traite des requêtes parallèles ; Max Concurrent Predictions vaut 4 par défaut. Le moteur MLX les prend en charge depuis la version 0.4.2 (modèles texte uniquement)." },
            { q: "Quelle différence entre l’API de LM Studio et celle d’Ollama ?", a: "Les deux offrent des points d’accès compatibles OpenAI. LM Studio utilise le port 1234 dans ses exemples, Ollama le port 11434 par défaut." },
            { q: "Où placer un fichier GGUF téléchargé soi-même ?", a: "Lancez lms import avec le chemin du fichier, ou placez-le sous ~/.lmstudio/models/publisher/model/." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "À lire aussi",
          items: [
            "[Installer LM Studio](/fr/local-llms/how-to-install-lm-studio)",
            "[Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio)",
            "[API locales compatibles OpenAI](/fr/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "Sources",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-ja.webp",
      title: "LM Studio詳細設定：GPUオフロード、APIサーバー、LoRA",
      seoTitle: "LM Studio詳細設定：GPU・APIサーバー・LoRA",
      intro: "LM Studioはローカルで言語モデルを動かすデスクトップアプリで、チャット画面の印象より多くの設定があります。このガイドではGPUオフロード、コンテキスト長、ローカルAPIサーバー、並列リクエスト、投機的デコード、LoRAアダプターの扱い方を説明します。",
      metaDescription: "LM Studioの詳細設定を解説。GPUオフロード、コンテキスト長、ポート1234のローカルAPIサーバー、並列リクエスト、投機的デコード、LoRAアダプターの扱い方まで。",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**LM Studioで特に重要な設定はGPUオフロードとコンテキスト長で、モデルがメモリに収まるかを左右します。ローカルAPIサーバーはDeveloperタブから起動し、複数のリクエストを並列に処理できます。**",
      readTime: '5 min read',
      educationalLevel: 'Advanced',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "LM Studio詳細設定：GPU・APIサーバー・LoRA",
        "description": "LM Studioの詳細設定を解説。GPUオフロード、コンテキスト長、ポート1234のローカルAPIサーバー、並列リクエスト、投機的デコード、LoRAアダプターの扱い方まで。",
        "url": "https://www.promptquorum.com/ja/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "ja"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "ローカルAPIサーバーで他のアプリからモデルを使える",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Developerタブを開く",
            "text": "先にモデルをダウンロードし、LM StudioのDeveloperタブに切り替えます。"
          },
          {
            "@type": "HowToStep",
            "name": "サーバーを起動する",
            "text": "Start serverのスイッチをオンにするか、ターミナルで `lms server start` を実行します。"
          },
          {
            "@type": "HowToStep",
            "name": "アプリを接続する",
            "text": "OpenAIクライアントのベースURLに http://localhost:1234/v1 を指定します。"
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "LM StudioはLoRAアダプターに対応していますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "ドキュメントには個別のLoRAアダプターを読み込む・学習する機能は見当たりませんでした。llama.cppでベースモデルに統合し、できたGGUFファイルを取り込めます。"
            }
          },
          {
            "@type": "Question",
            "name": "LM StudioのGPU設定はどこにありますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "モデルを読み込むときに表示される読み込み設定にあります。My Modelsでモデルごとに保存できます。"
            }
          },
          {
            "@type": "Question",
            "name": "LM StudioのAPIサーバーはどう起動しますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "DeveloperタブでStart serverをオンにするか、ターミナルで lms server start を実行します。"
            }
          },
          {
            "@type": "Question",
            "name": "LM StudioのAPIはどのポートを使いますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "ドキュメントの例はポート1234です。lms server start --port で変更できます。"
            }
          },
          {
            "@type": "Question",
            "name": "LM Studioは複数のリクエストを同時に処理できますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "はい。バージョン0.4.0以降、llama.cppエンジンは並列処理に対応し、Max Concurrent Predictionsの初期値は4です。MLXエンジンも0.4.2から並列リクエストに対応しています（テキストモデルのみ）。"
            }
          },
          {
            "@type": "Question",
            "name": "LM StudioのAPIとOllamaのAPIの違いは？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "どちらもOpenAI互換です。LM Studioの例はポート1234、Ollamaの初期ポートは11434です。"
            }
          },
          {
            "@type": "Question",
            "name": "自分でダウンロードしたGGUFファイルはどこに置きますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "lms import にファイルパスを指定するか、~/.lmstudio/models/publisher/model/ に配置します。"
            }
          }
        ]
      },
      toc: [
        { label: "要点まとめ", anchor: "#key-takeaways" },
        { label: "GPUオフロードでモデルのどれだけをGPUで動かすかが決まる", anchor: "#gpu-memory" },
        { label: "コンテキスト長はメモリと引き換えに長い会話を可能にする", anchor: "#context-window" },
        { label: "ローカルAPIサーバーで他のアプリからモデルを使える", anchor: "#local-api" },
        { label: "並列リクエストで順番待ちが不要になる", anchor: "#parallel-requests" },
        { label: "動画：自分のハードウェアでLM StudioとClaude Codeを使う", anchor: "#video-walkthrough" },
        { label: "LoRAアダプターはLM Studioで使う前に統合が必要", anchor: "#lora-finetuning" },
        { label: "投機的デコードで応答が速くなることがある", anchor: "#speed" },
        { label: "よくある設定ミスは速度低下や読み込み失敗を招く", anchor: "#common-mistakes" },
        { label: "よくある質問", anchor: "#faq" },
        { label: "関連記事", anchor: "#related-reading" },
        { label: "出典", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "要点まとめ",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "LM Studioではモデルごとにオフロードとコンテキスト長を設定し、OpenAI互換APIで提供して並列処理できますが、公式ドキュメントにLoRAの学習やアダプター読み込みの説明はありません。" },
            { type: "plain-terms", text: "チャットのほかに、モデルのどれだけをグラフィックボードで動かすか、どれだけの文章を参照させるかを決め、他のアプリから使えるようにできます。" },
          ],
          items: [
            "GPUオフロードはモデルのどれだけをGPUで動かすかを決めます。残りはCPUで動き、遅くなります。",
            "コンテキスト長を長くするほどメモリが必要です。",
            "APIサーバーはDeveloperタブか `lms server start` で起動します。ドキュメントの例はポート1234です。",
            "バージョン0.4.0以降、llama.cppエンジンはリクエストを並列処理できます（初期値4）。MLXエンジンも0.4.2から並列リクエストに対応しています（テキストモデルのみ）。",
            "ドキュメントにLoRAの学習やアダプター読み込みは見当たりません。先にモデルへ統合してください。",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "GPUオフロードでモデルのどれだけをGPUで動かすかが決まる",
          content: "モデルを読み込むときに、読み込み設定かコマンドラインで指定します。",
          items: [
            "**全オフロード**は、モデルとコンテキストがVRAMに収まる場合、通常もっとも高速です。",
            "**部分オフロード**なら一部の層をCPUに回して大きなモデルを動かせますが、速度は下がります。",
            "**モデルごとの初期値：** My Modelsを開き、モデル横の歯車アイコンから読み込み設定を保存します。",
            "詳細設定の**CPU Thread Pool Size**は、GPUに載らない部分を処理するCPUスレッド数です。",
            "**事前に見積もる：** `--estimate-only` はモデルを読み込まずに必要メモリを表示します。",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "コンテキスト長はメモリと引き換えに長い会話を可能にする",
          content: "コンテキスト長は、モデルが一度に参照できるトークン数です。",
          items: [
            "読み込み設定か `--context-length` で指定します。",
            "値を大きくするとメモリが増え、以前は収まったモデルの一部がCPUに回ることがあります。",
            "モデルごとに上限があり、モデルカードで確認できます。",
            "まず8,192トークンから始め、文書やコードで必要な場合だけ増やします。",
          ],
        },
        localApi: {
          id: "local-api",
          title: "ローカルAPIサーバーで他のアプリからモデルを使える",
          content: "LM StudioはOpenAI互換のエンドポイント（models、chat completions、completions、embeddings、responses）とAnthropic互換のエンドポイントを提供します。",
          numberedItems: [
            "Developerタブを開く: 先にモデルをダウンロードし、LM StudioのDeveloperタブに切り替えます。",
            "サーバーを起動する: Start serverのスイッチをオンにするか、ターミナルで `lms server start` を実行します。",
            "アプリを接続する: OpenAIクライアントのベースURLに http://localhost:1234/v1 を指定します。",
          ],
          items: [
            "初期状態ではサーバーは自分のパソコン（127.0.0.1）からのみ接続できます。",
            "ネットワークに公開する場合は、ドキュメントの推奨どおり認証を有効にしてください。",
            "画面のないマシン向けには、ヘッドレス版のllmsterがあります。",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "並列リクエストで順番待ちが不要になる",
          content: "LM Studio 0.4.0以降、同じモデルへの複数リクエストをまとめて処理できます（continuous batching）。",
          items: [
            "読み込みの詳細設定にある**Max Concurrent Predictions**で指定します。初期値は4です。",
            "llama.cppは0.4.0から、MLXエンジンは0.4.2から対応しています（現時点ではテキストモデルのみ）。",
            "バッチ処理やエージェントに便利です。同時実行が多いと、個々の応答は遅くなることがあります。",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "動画：自分のハードウェアでLM StudioとClaude Codeを使う",
          content: "このコミュニティ動画では、開発者がGPUマシン上のQwenモデルでClaude Codeを動かし、LM Link経由でMacBookから接続しています。第三者の動画であり、当サイトの検証ではありません。",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "LoRAアダプターはLM Studioで使う前に統合が必要",
          content: "LM Studioのドキュメントには、LoRAの学習や個別アダプターを読み込む機能は見当たりませんでした。",
          items: [
            "Unslothなどの学習ツールでアダプターを作成します。",
            "llama.cppの変換スクリプトでアダプターをGGUFに変換します。",
            "`llama-export-lora` で対応するベースモデルに統合します。",
            "`lms import` で取り込み、通常のモデルと同じように読み込みます。",
            "アダプターの学習に使ったものと同じベースモデルを使ってください。",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "投機的デコードで応答が速くなることがある",
          content: "小さなドラフトモデルがトークンを提案し、大きなモデルが確認します。",
          items: [
            "ドラフトモデルはメインモデルと同じ語彙を持つ必要があります。",
            "Developer Modeを有効にして（Settings > Developer）、チャットのサイドバーのSpeculative Decodingから選びます。",
            "効果はモデルの組み合わせと作業内容によるため、有効・無効でトークン毎秒を比べてください。",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "よくある設定ミスは速度低下や読み込み失敗を招く",
          items: [
            "**常に非常に長いコンテキストにする。** モデル本体に必要なメモリを圧迫します。",
            "**VRAMに収まらない量をオフロードする。** 見積もりを確認するか、値を下げてください。",
            "**認証なしでサーバーをネットワークに公開する。** 同じネットワークの他人が使える可能性があります。",
            "**LoRAファイルを単体で読み込もうとする。** 先にベースモデルへ統合してください。",
          ],
        },
        faqSection: {
          id: "faq",
          title: "よくある質問",
          faqs: [
            { q: "LM StudioはLoRAアダプターに対応していますか？", a: "ドキュメントには個別のLoRAアダプターを読み込む・学習する機能は見当たりませんでした。llama.cppでベースモデルに統合し、できたGGUFファイルを取り込めます。" },
            { q: "LM StudioのGPU設定はどこにありますか？", a: "モデルを読み込むときに表示される読み込み設定にあります。My Modelsでモデルごとに保存できます。" },
            { q: "LM StudioのAPIサーバーはどう起動しますか？", a: "DeveloperタブでStart serverをオンにするか、ターミナルで lms server start を実行します。" },
            { q: "LM StudioのAPIはどのポートを使いますか？", a: "ドキュメントの例はポート1234です。lms server start --port で変更できます。" },
            { q: "LM Studioは複数のリクエストを同時に処理できますか？", a: "はい。バージョン0.4.0以降、llama.cppエンジンは並列処理に対応し、Max Concurrent Predictionsの初期値は4です。MLXエンジンも0.4.2から並列リクエストに対応しています（テキストモデルのみ）。" },
            { q: "LM StudioのAPIとOllamaのAPIの違いは？", a: "どちらもOpenAI互換です。LM Studioの例はポート1234、Ollamaの初期ポートは11434です。" },
            { q: "自分でダウンロードしたGGUFファイルはどこに置きますか？", a: "lms import にファイルパスを指定するか、~/.lmstudio/models/publisher/model/ に配置します。" },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "関連記事",
          items: [
            "[LM Studioのインストール方法](/ja/local-llms/how-to-install-lm-studio)",
            "[OllamaとLM Studioの比較](/ja/local-llms/ollama-vs-lm-studio)",
            "[OpenAI互換のローカルAPI](/ja/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui・vLLM・llama.cppの比較](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "出典",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-zh.webp",
      title: "LM Studio 高级设置：GPU 卸载、API 服务器与 LoRA",
      seoTitle: "LM Studio 高级设置：GPU、API 服务器与 LoRA",
      intro: "LM Studio 是在本地运行语言模型的桌面应用，可调的选项比聊天窗口看上去更多。本指南介绍 GPU 卸载、上下文长度、本地 API 服务器、并行请求、推测解码，以及如何处理 LoRA 适配器。",
      metaDescription: "详解 LM Studio 高级设置：GPU 卸载、上下文长度、使用 1234 端口的本地 API 服务器、并行请求、推测解码，以及 LoRA 适配器的处理方法和常见错误。",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**LM Studio 中最重要的设置是 GPU 卸载和上下文长度，它们决定模型能否装进内存。本地 API 服务器在 Developer 标签页启动，并且可以并行处理多个请求。**",
      readTime: '5 min read',
      educationalLevel: 'Advanced',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "LM Studio 高级设置：GPU、API 服务器与 LoRA",
        "description": "详解 LM Studio 高级设置：GPU 卸载、上下文长度、使用 1234 端口的本地 API 服务器、并行请求、推测解码，以及 LoRA 适配器的处理方法和常见错误。",
        "url": "https://www.promptquorum.com/zh/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "zh"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "本地 API 服务器让其他应用使用你的模型",
        "step": [
          {
            "@type": "HowToStep",
            "name": "打开 Developer 标签页",
            "text": "先下载一个模型，然后在 LM Studio 中切换到 Developer 标签页。"
          },
          {
            "@type": "HowToStep",
            "name": "启动服务器",
            "text": "打开 Start server 开关，或在终端运行 `lms server start`。"
          },
          {
            "@type": "HowToStep",
            "name": "连接你的应用",
            "text": "在 OpenAI 客户端中把基础地址设为 http://localhost:1234/v1。"
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "LM Studio 支持 LoRA 适配器吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "我们在文档中没有找到单独加载或训练 LoRA 适配器的选项。可以用 llama.cpp 把它合并进基础模型，再导入生成的 GGUF 文件。"
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio 的 GPU 设置在哪里？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "在加载模型时出现的加载设置中，也可以在 My Models 里按模型保存。"
            }
          },
          {
            "@type": "Question",
            "name": "如何启动 LM Studio 的 API 服务器？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "打开 Developer 标签页并开启 Start server，或在终端运行 lms server start。"
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio 的 API 使用哪个端口？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "文档示例使用 1234 端口，可以用 lms server start --port 指定其他端口。"
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio 能同时处理多个请求吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "可以。自 0.4.0 版起 llama.cpp 引擎支持并行请求，Max Concurrent Predictions 默认是 4。MLX 引擎自 0.4.2 版起也支持并行请求（仅限文本模型）。"
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio 的 API 和 Ollama 的 API 有什么区别？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "两者都提供兼容 OpenAI 的接口。LM Studio 示例使用 1234 端口，Ollama 默认使用 11434 端口。"
            }
          },
          {
            "@type": "Question",
            "name": "自己下载的 GGUF 文件应放在哪里？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "运行 lms import 并指定文件路径，或放到 ~/.lmstudio/models/publisher/model/ 下。"
            }
          }
        ]
      },
      toc: [
        { label: "要点速览", anchor: "#key-takeaways" },
        { label: "GPU 卸载决定模型有多少在显卡上运行", anchor: "#gpu-memory" },
        { label: "上下文长度用内存换取更长的对话", anchor: "#context-window" },
        { label: "本地 API 服务器让其他应用使用你的模型", anchor: "#local-api" },
        { label: "并行请求让任务不必排队", anchor: "#parallel-requests" },
        { label: "视频：在本地硬件上用 LM Studio 运行 Claude Code", anchor: "#video-walkthrough" },
        { label: "LoRA 适配器需要先合并才能在 LM Studio 中使用", anchor: "#lora-finetuning" },
        { label: "推测解码可能让回答更快", anchor: "#speed" },
        { label: "常见错误会拖慢模型或导致无法加载", anchor: "#common-mistakes" },
        { label: "常见问题", anchor: "#faq" },
        { label: "相关阅读", anchor: "#related-reading" },
        { label: "来源", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "要点速览",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "LM Studio 可以按模型设置 GPU 卸载和上下文长度，通过兼容 OpenAI 的 API 提供模型并并行处理请求；其文档未介绍 LoRA 训练或适配器加载。" },
            { type: "plain-terms", text: "除了聊天，你还可以决定模型有多少部分在显卡上运行、能同时参考多少文字，并让电脑上的其他程序使用它。" },
          ],
          items: [
            "GPU 卸载决定模型有多少在显卡上运行，其余部分在 CPU 上运行，速度更慢。",
            "上下文越长，需要的内存越多。",
            "API 服务器可在 Developer 标签页或用 `lms server start` 启动；文档示例使用 1234 端口。",
            "自 0.4.0 版起，llama.cpp 引擎可以并行处理请求（默认 4 个）。MLX 引擎自 0.4.2 版起也支持并行请求（仅限文本模型）。",
            "我们在文档中没有找到 LoRA 训练或适配器加载功能，请先把适配器合并进模型。",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "GPU 卸载决定模型有多少在显卡上运行",
          content: "在加载模型时，通过加载设置或命令行指定。",
          items: [
            "**完全卸载**：如果模型和上下文都能放进显存，通常速度最快。",
            "**部分卸载**：把部分层留在 CPU 上，可以运行更大的模型，但速度会下降。",
            "**按模型保存默认值：** 打开 My Models，点击模型旁的齿轮图标并保存加载设置。",
            "高级加载设置中的 **CPU Thread Pool Size** 决定用多少 CPU 线程处理不在 GPU 上的部分。",
            "**先估算：** `--estimate-only` 只显示预计内存占用，不加载模型。",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "上下文长度用内存换取更长的对话",
          content: "上下文长度是模型一次能够参考的 token 数量。",
          items: [
            "在加载设置中或用 `--context-length` 指定。",
            "数值越大占用内存越多，原本放得下的模型可能有一部分转到 CPU。",
            "每个模型都有上限，请查看模型说明页。",
            "建议从 8192 开始，只有文档或代码确实需要时再调高。",
          ],
        },
        localApi: {
          id: "local-api",
          title: "本地 API 服务器让其他应用使用你的模型",
          content: "LM Studio 提供兼容 OpenAI 的接口（models、chat completions、completions、embeddings、responses），也提供兼容 Anthropic 的接口。",
          numberedItems: [
            "打开 Developer 标签页: 先下载一个模型，然后在 LM Studio 中切换到 Developer 标签页。",
            "启动服务器: 打开 Start server 开关，或在终端运行 `lms server start`。",
            "连接你的应用: 在 OpenAI 客户端中把基础地址设为 http://localhost:1234/v1。",
          ],
          items: [
            "默认情况下服务器只接受本机连接（127.0.0.1）。",
            "如果开放到局域网，请按照文档建议启用身份验证。",
            "对于没有显示器的机器，可以使用无界面守护进程 llmster。",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "并行请求让任务不必排队",
          content: "自 LM Studio 0.4.0 起，发给同一模型的多个请求可以一起处理（continuous batching）。",
          items: [
            "在高级加载设置中调整 **Max Concurrent Predictions**，默认值为 4。",
            "llama.cpp 自 0.4.0 版起支持，MLX 引擎自 0.4.2 版起支持（目前仅限文本模型）。",
            "适合批量任务和智能体。同时请求很多时，单个回答可能变慢。",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "视频：在本地硬件上用 LM Studio 运行 Claude Code",
          content: "在这段社区视频中，一位开发者在自己的 GPU 主机上用 Qwen 模型运行 Claude Code，并通过 LM Link 从 MacBook 访问。这是第三方视频，并非本站测试。",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "LoRA 适配器需要先合并才能在 LM Studio 中使用",
          content: "我们在 LM Studio 文档中没有找到 LoRA 训练功能，也没有单独加载适配器的选项。",
          items: [
            "用 Unsloth 等训练工具训练适配器。",
            "用 llama.cpp 的转换脚本把适配器转为 GGUF。",
            "用 `llama-export-lora` 把它合并到对应的基础模型。",
            "用 `lms import` 导入合并后的文件，像普通模型一样加载。",
            "必须使用训练该适配器时所用的同一个基础模型。",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "推测解码可能让回答更快",
          content: "一个小的草稿模型先提出 token，大模型再进行校验。",
          items: [
            "草稿模型必须与主模型使用相同的词表。",
            "开启 Developer Mode（Settings > Developer）后，于聊天侧栏的 Speculative Decoding 中选择。",
            "提速效果取决于模型组合和任务，请对比开启与关闭时的每秒 token 数。",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "常见错误会拖慢模型或导致无法加载",
          items: [
            "**默认设置超长上下文。** 会占用模型本身可能需要的内存。",
            "**卸载量超过显存容量。** 请先估算或调低数值。",
            "**未启用身份验证就向网络开放服务器。** 网络中的其他人可能会使用它。",
            "**试图单独加载 LoRA 文件。** 请先合并到基础模型。",
          ],
        },
        faqSection: {
          id: "faq",
          title: "常见问题",
          faqs: [
            { q: "LM Studio 支持 LoRA 适配器吗？", a: "我们在文档中没有找到单独加载或训练 LoRA 适配器的选项。可以用 llama.cpp 把它合并进基础模型，再导入生成的 GGUF 文件。" },
            { q: "LM Studio 的 GPU 设置在哪里？", a: "在加载模型时出现的加载设置中，也可以在 My Models 里按模型保存。" },
            { q: "如何启动 LM Studio 的 API 服务器？", a: "打开 Developer 标签页并开启 Start server，或在终端运行 lms server start。" },
            { q: "LM Studio 的 API 使用哪个端口？", a: "文档示例使用 1234 端口，可以用 lms server start --port 指定其他端口。" },
            { q: "LM Studio 能同时处理多个请求吗？", a: "可以。自 0.4.0 版起 llama.cpp 引擎支持并行请求，Max Concurrent Predictions 默认是 4。MLX 引擎自 0.4.2 版起也支持并行请求（仅限文本模型）。" },
            { q: "LM Studio 的 API 和 Ollama 的 API 有什么区别？", a: "两者都提供兼容 OpenAI 的接口。LM Studio 示例使用 1234 端口，Ollama 默认使用 11434 端口。" },
            { q: "自己下载的 GGUF 文件应放在哪里？", a: "运行 lms import 并指定文件路径，或放到 ~/.lmstudio/models/publisher/model/ 下。" },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "相关阅读",
          items: [
            "[如何安装 LM Studio](/zh/local-llms/how-to-install-lm-studio)",
            "[Ollama 与 LM Studio 对比](/zh/local-llms/ollama-vs-lm-studio)",
            "[兼容 OpenAI 的本地 API](/zh/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui、vLLM 与 llama.cpp 对比](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "来源",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-es.webp",
      title: "Ajustes avanzados de LM Studio: GPU, servidor API y LoRA",
      seoTitle: "Ajustes avanzados de LM Studio: GPU, API local y LoRA",
      intro: "LM Studio es una aplicación de escritorio para ejecutar modelos de lenguaje en local y tiene más controles de lo que sugiere la ventana de chat. Esta guía explica la descarga en GPU, la longitud de contexto, el servidor API local, las peticiones en paralelo, la decodificación especulativa y qué hacer con un adaptador LoRA.",
      metaDescription: "Ajustes avanzados de LM Studio: descarga en GPU, longitud de contexto, servidor API local en el puerto 1234, peticiones en paralelo y adaptadores LoRA.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Los ajustes más importantes de LM Studio son la descarga en GPU y la longitud de contexto, que deciden si un modelo cabe en memoria. El servidor API local se inicia desde la pestaña Developer y puede atender varias peticiones en paralelo.**",
      audience: 'Ingenieros que despliegan LLMs locales en entornos de producción o empresariales',
      readTime: '5 min de lectura',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio avanzado',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Ajustes avanzados de LM Studio: GPU, API local y LoRA",
        "description": "Ajustes avanzados de LM Studio: descarga en GPU, longitud de contexto, servidor API local en el puerto 1234, peticiones en paralelo y adaptadores LoRA.",
        "url": "https://www.promptquorum.com/es/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "es"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "El servidor API local conecta otras aplicaciones con tu modelo",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Abre la pestaña Developer",
            "text": "Descarga primero un modelo y cambia a la pestaña Developer de LM Studio."
          },
          {
            "@type": "HowToStep",
            "name": "Inicia el servidor",
            "text": "Activa el interruptor Start server o ejecuta `lms server start` en un terminal."
          },
          {
            "@type": "HowToStep",
            "name": "Conecta tu aplicación",
            "text": "Usa http://localhost:1234/v1 como URL base en tu cliente de OpenAI."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿LM Studio admite adaptadores LoRA?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No encontramos en la documentación ninguna opción para cargar o entrenar un adaptador LoRA por separado. Puedes fusionarlo con su modelo base con llama.cpp e importar el archivo GGUF."
            }
          },
          {
            "@type": "Question",
            "name": "¿Dónde están los ajustes de GPU en LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "En los ajustes de carga que aparecen al cargar un modelo. En My Models puedes guardarlos por modelo."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cómo inicio el servidor API de LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Abre la pestaña Developer y activa Start server, o ejecuta lms server start en un terminal."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué puerto usa la API de LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Los ejemplos de la documentación usan el puerto 1234. Puedes elegir otro con lms server start --port."
            }
          },
          {
            "@type": "Question",
            "name": "¿LM Studio puede atender varias peticiones a la vez?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí. Desde la versión 0.4.0 el motor llama.cpp procesa peticiones en paralelo; Max Concurrent Predictions es 4 por defecto. El motor MLX las admite desde la versión 0.4.2 (solo modelos de texto)."
            }
          },
          {
            "@type": "Question",
            "name": "¿En qué se diferencia la API de LM Studio de la de Ollama?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ambas ofrecen endpoints compatibles con OpenAI. LM Studio usa el puerto 1234 en sus ejemplos y Ollama el 11434 por defecto."
            }
          },
          {
            "@type": "Question",
            "name": "¿Dónde pongo un archivo GGUF que descargué yo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ejecuta lms import con la ruta del archivo o colócalo en ~/.lmstudio/models/publisher/model/."
            }
          }
        ]
      },
      toc: [
        { label: "Puntos clave", anchor: "#key-takeaways" },
        { label: "La descarga en GPU decide qué parte del modelo usa la tarjeta gráfica", anchor: "#gpu-memory" },
        { label: "La longitud de contexto cambia memoria por conversaciones más largas", anchor: "#context-window" },
        { label: "El servidor API local conecta otras aplicaciones con tu modelo", anchor: "#local-api" },
        { label: "Las peticiones en paralelo sustituyen a la cola de espera", anchor: "#parallel-requests" },
        { label: "Vídeo: Claude Code con LM Studio en hardware propio", anchor: "#video-walkthrough" },
        { label: "Los adaptadores LoRA deben fusionarse antes de usarlos en LM Studio", anchor: "#lora-finetuning" },
        { label: "La decodificación especulativa puede acelerar las respuestas", anchor: "#speed" },
        { label: "Los errores habituales frenan el modelo o impiden cargarlo", anchor: "#common-mistakes" },
        { label: "Preguntas frecuentes", anchor: "#faq" },
        { label: "Lecturas relacionadas", anchor: "#related-reading" },
        { label: "Fuentes", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "Puntos clave",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "LM Studio permite ajustar la descarga en GPU y el contexto de cada modelo, servir modelos con una API compatible con OpenAI y procesar peticiones en paralelo; su documentación no describe entrenamiento ni carga de adaptadores LoRA." },
            { type: "plain-terms", text: "Además de chatear, puedes decidir qué parte del modelo se ejecuta en la tarjeta gráfica, cuánto texto tiene presente y dejar que otros programas de tu equipo lo usen." },
          ],
          items: [
            "La descarga en GPU decide qué parte del modelo se ejecuta en la tarjeta gráfica; el resto va más lento en el procesador.",
            "Un contexto más largo necesita más memoria.",
            "El servidor API se inicia desde la pestaña Developer o con `lms server start`; los ejemplos de la documentación usan el puerto 1234.",
            "Desde la versión 0.4.0, el motor llama.cpp procesa peticiones en paralelo (4 por defecto). El motor MLX las admite desde la versión 0.4.2 (solo modelos de texto).",
            "No encontramos entrenamiento ni carga de adaptadores LoRA en la documentación; primero fusiona el adaptador con el modelo.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "La descarga en GPU decide qué parte del modelo usa la tarjeta gráfica",
          content: "Se ajusta al cargar el modelo, en los ajustes de carga o en la línea de comandos.",
          items: [
            "**La descarga completa** suele ser la más rápida si el modelo y su contexto caben en la memoria de vídeo.",
            "**La descarga parcial** permite un modelo mayor, con algunas capas en el procesador. La velocidad baja.",
            "**Valores por modelo:** abre My Models, pulsa el engranaje junto al modelo y guarda tus ajustes de carga.",
            "**CPU Thread Pool Size**, en los ajustes avanzados, fija cuántos hilos del procesador trabajan en la parte que no está en la GPU.",
            "**Calcula antes:** `--estimate-only` muestra la memoria prevista sin cargar el modelo.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "La longitud de contexto cambia memoria por conversaciones más largas",
          content: "La longitud de contexto es el número de tokens que el modelo puede tener en cuenta a la vez.",
          items: [
            "Ajústala en la carga del modelo o con `--context-length`.",
            "Un valor mayor necesita más memoria; un modelo que antes cabía puede pasar en parte al procesador.",
            "Cada modelo tiene un máximo, indicado en su ficha.",
            "Empieza con 8.192 tokens y súbelo solo si tus documentos o tu código lo necesitan.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "El servidor API local conecta otras aplicaciones con tu modelo",
          content: "LM Studio ofrece endpoints compatibles con OpenAI (modelos, chat completions, completions, embeddings, responses) y también compatibles con Anthropic.",
          numberedItems: [
            "Abre la pestaña Developer: Descarga primero un modelo y cambia a la pestaña Developer de LM Studio.",
            "Inicia el servidor: Activa el interruptor Start server o ejecuta `lms server start` en un terminal.",
            "Conecta tu aplicación: Usa http://localhost:1234/v1 como URL base en tu cliente de OpenAI.",
          ],
          items: [
            "Por defecto, el servidor solo escucha en tu propio equipo (127.0.0.1).",
            "Si lo abres a la red, activa la autenticación, como recomienda la documentación.",
            "Para equipos sin pantalla, LM Studio ofrece el servicio llmster.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "Las peticiones en paralelo sustituyen a la cola de espera",
          content: "Desde LM Studio 0.4.0, varias peticiones al mismo modelo pueden procesarse juntas (continuous batching).",
          items: [
            "Ajusta **Max Concurrent Predictions** en los ajustes avanzados de carga; por defecto es 4.",
            "llama.cpp lo admite desde la 0.4.0; el motor MLX desde la 0.4.2, por ahora solo con modelos de texto.",
            "Ayuda en trabajos por lotes y con agentes. Cada respuesta puede tardar más cuando hay muchas a la vez.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "Vídeo: Claude Code con LM Studio en hardware propio",
          content: "En este vídeo de la comunidad, un desarrollador ejecuta Claude Code con un modelo Qwen en su equipo con GPU y accede desde un MacBook mediante LM Link. Es un vídeo de terceros, no una prueba nuestra.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "Los adaptadores LoRA deben fusionarse antes de usarlos en LM Studio",
          content: "No encontramos en la documentación de LM Studio entrenamiento LoRA ni una opción para cargar un adaptador por separado.",
          items: [
            "Entrena el adaptador con una herramienta como Unsloth.",
            "Conviértelo a GGUF con el script de conversión de llama.cpp.",
            "Fusiónalo con su modelo base con `llama-export-lora`.",
            "Importa el archivo con `lms import` y cárgalo como cualquier otro modelo.",
            "Usa exactamente el modelo base con el que se entrenó el adaptador.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "La decodificación especulativa puede acelerar las respuestas",
          content: "Un modelo borrador pequeño propone tokens y el modelo grande los comprueba.",
          items: [
            "El modelo borrador debe usar el mismo vocabulario que el principal.",
            "Con el Developer Mode activado (Settings > Developer), elígelo en Speculative Decoding, en la barra lateral del chat.",
            "La mejora depende de la pareja de modelos y la tarea; compara los tokens por segundo con y sin él.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "Los errores habituales frenan el modelo o impiden cargarlo",
          items: [
            "**Fijar un contexto muy largo por defecto.** Ocupa memoria que el propio modelo puede necesitar.",
            "**Descargar en la GPU más de lo que cabe.** Usa la estimación o reduce el valor.",
            "**Abrir el servidor a la red sin autenticación.** Otras personas de la red podrían usarlo.",
            "**Intentar cargar un archivo LoRA solo.** Fusiónalo antes con el modelo base.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Preguntas frecuentes",
          faqs: [
            { q: "¿LM Studio admite adaptadores LoRA?", a: "No encontramos en la documentación ninguna opción para cargar o entrenar un adaptador LoRA por separado. Puedes fusionarlo con su modelo base con llama.cpp e importar el archivo GGUF." },
            { q: "¿Dónde están los ajustes de GPU en LM Studio?", a: "En los ajustes de carga que aparecen al cargar un modelo. En My Models puedes guardarlos por modelo." },
            { q: "¿Cómo inicio el servidor API de LM Studio?", a: "Abre la pestaña Developer y activa Start server, o ejecuta lms server start en un terminal." },
            { q: "¿Qué puerto usa la API de LM Studio?", a: "Los ejemplos de la documentación usan el puerto 1234. Puedes elegir otro con lms server start --port." },
            { q: "¿LM Studio puede atender varias peticiones a la vez?", a: "Sí. Desde la versión 0.4.0 el motor llama.cpp procesa peticiones en paralelo; Max Concurrent Predictions es 4 por defecto. El motor MLX las admite desde la versión 0.4.2 (solo modelos de texto)." },
            { q: "¿En qué se diferencia la API de LM Studio de la de Ollama?", a: "Ambas ofrecen endpoints compatibles con OpenAI. LM Studio usa el puerto 1234 en sus ejemplos y Ollama el 11434 por defecto." },
            { q: "¿Dónde pongo un archivo GGUF que descargué yo?", a: "Ejecuta lms import con la ruta del archivo o colócalo en ~/.lmstudio/models/publisher/model/." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "Lecturas relacionadas",
          items: [
            "[Cómo instalar LM Studio](/es/local-llms/how-to-install-lm-studio)",
            "[Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio)",
            "[APIs locales compatibles con OpenAI](/es/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "Fuentes",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-ar.webp",
      title: "إعدادات LM Studio المتقدمة: بطاقة الرسومات وخادم API وLoRA",
      seoTitle: "إعدادات LM Studio المتقدمة: GPU وخادم API وLoRA",
      intro: "LM Studio تطبيق مكتبي لتشغيل النماذج اللغوية محلياً، وفيه من الإعدادات أكثر مما توحي به نافذة المحادثة. يشرح هذا الدليل تحميل النموذج على بطاقة الرسومات وطول السياق وخادم API المحلي والطلبات المتوازية وفك الترميز التخميني والتعامل مع محولات LoRA.",
      metaDescription: "إعدادات LM Studio المتقدمة: تحميل النموذج على بطاقة الرسومات، وطول السياق، وخادم API المحلي على المنفذ 1234، والطلبات المتوازية ومحولات LoRA.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**أهم إعدادين في LM Studio هما مقدار التحميل على بطاقة الرسومات وطول السياق، فهما يحددان ما إذا كان النموذج يتسع في الذاكرة. يُشغَّل خادم API المحلي من تبويب Developer ويمكنه معالجة عدة طلبات بالتوازي.**",
      audience: 'المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات',
      readTime: '5 دقائق للقراءة',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio المتقدم',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "إعدادات LM Studio المتقدمة: GPU وخادم API وLoRA",
        "description": "إعدادات LM Studio المتقدمة: تحميل النموذج على بطاقة الرسومات، وطول السياق، وخادم API المحلي على المنفذ 1234، والطلبات المتوازية ومحولات LoRA.",
        "url": "https://www.promptquorum.com/ar/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "ar"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "خادم API المحلي يربط تطبيقات أخرى بنموذجك",
        "step": [
          {
            "@type": "HowToStep",
            "name": "افتح تبويب Developer",
            "text": "نزّل نموذجاً أولاً ثم انتقل إلى تبويب Developer في LM Studio."
          },
          {
            "@type": "HowToStep",
            "name": "شغّل الخادم",
            "text": "فعّل مفتاح Start server أو نفّذ `lms server start` في الطرفية."
          },
          {
            "@type": "HowToStep",
            "name": "اربط تطبيقك",
            "text": "استخدم http://localhost:1234/v1 عنواناً أساسياً في عميل OpenAI."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "هل يدعم LM Studio محولات LoRA؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "لم نجد في الوثائق خياراً لتحميل محول LoRA منفصل أو تدريبه. يمكنك دمجه مع نموذجه الأساسي باستخدام llama.cpp ثم استيراد ملف GGUF الناتج."
            }
          },
          {
            "@type": "Question",
            "name": "أين توجد إعدادات بطاقة الرسومات في LM Studio؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "في إعدادات التحميل التي تظهر عند تحميل نموذج، ويمكن حفظها لكل نموذج من My Models."
            }
          },
          {
            "@type": "Question",
            "name": "كيف أشغّل خادم API في LM Studio؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "افتح تبويب Developer وفعّل Start server، أو نفّذ lms server start في الطرفية."
            }
          },
          {
            "@type": "Question",
            "name": "ما المنفذ الذي تستخدمه واجهة LM Studio؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "تستخدم أمثلة الوثائق المنفذ 1234، ويمكنك اختيار غيره بالأمر lms server start --port."
            }
          },
          {
            "@type": "Question",
            "name": "هل يستطيع LM Studio معالجة عدة طلبات معاً؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم. منذ الإصدار 0.4.0 يعالج محرك llama.cpp الطلبات بالتوازي، والقيمة الافتراضية لـ Max Concurrent Predictions هي 4. وأضاف محرك MLX الطلبات المتوازية في الإصدار 0.4.2 (للنماذج النصية فقط)."
            }
          },
          {
            "@type": "Question",
            "name": "ما الفرق بين واجهة LM Studio وواجهة Ollama؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "كلتاهما تقدم نقاط نهاية متوافقة مع OpenAI. يستخدم LM Studio المنفذ 1234 في أمثلته، ويستخدم Ollama المنفذ 11434 افتراضياً."
            }
          },
          {
            "@type": "Question",
            "name": "أين أضع ملف GGUF نزّلته بنفسي؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نفّذ lms import مع مسار الملف، أو ضعه داخل ~/.lmstudio/models/publisher/model/."
            }
          }
        ]
      },
      toc: [
        { label: "النقاط الرئيسية", anchor: "#key-takeaways" },
        { label: "التحميل على بطاقة الرسومات يحدد مقدار ما يعمل من النموذج عليها", anchor: "#gpu-memory" },
        { label: "طول السياق يستهلك ذاكرة مقابل محادثات أطول", anchor: "#context-window" },
        { label: "خادم API المحلي يربط تطبيقات أخرى بنموذجك", anchor: "#local-api" },
        { label: "الطلبات المتوازية تغني عن الانتظار في الطابور", anchor: "#parallel-requests" },
        { label: "فيديو: Claude Code مع LM Studio على عتاد محلي", anchor: "#video-walkthrough" },
        { label: "محولات LoRA يجب دمجها قبل استخدامها في LM Studio", anchor: "#lora-finetuning" },
        { label: "فك الترميز التخميني قد يسرّع الإجابات", anchor: "#speed" },
        { label: "أخطاء شائعة تبطئ النموذج أو تمنع تحميله", anchor: "#common-mistakes" },
        { label: "الأسئلة الشائعة", anchor: "#faq" },
        { label: "قراءة ذات صلة", anchor: "#related-reading" },
        { label: "المصادر", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "النقاط الرئيسية",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "يتيح LM Studio ضبط التحميل على بطاقة الرسومات وطول السياق لكل نموذج، وتقديم النماذج عبر واجهة متوافقة مع OpenAI ومعالجة الطلبات بالتوازي؛ ولا تصف وثائقه تدريب محولات LoRA أو تحميلها." },
            { type: "plain-terms", text: "إضافة إلى المحادثة، يمكنك تحديد الجزء الذي يعمل من النموذج على بطاقة الرسومات، ومقدار النص الذي يأخذه في الاعتبار، والسماح لبرامج أخرى على جهازك باستخدامه." },
          ],
          items: [
            "يحدد التحميل على بطاقة الرسومات مقدار ما يعمل من النموذج عليها؛ والباقي يعمل على المعالج بسرعة أقل.",
            "السياق الأطول يحتاج ذاكرة أكبر.",
            "يُشغَّل خادم API من تبويب Developer أو بالأمر `lms server start`؛ وتستخدم أمثلة الوثائق المنفذ 1234.",
            "منذ الإصدار 0.4.0 يعالج محرك llama.cpp الطلبات بالتوازي (الافتراضي: 4). وأضاف محرك MLX الطلبات المتوازية في الإصدار 0.4.2 (للنماذج النصية فقط).",
            "لم نجد في الوثائق تدريباً لمحولات LoRA أو تحميلاً لها؛ ادمج المحول بالنموذج أولاً.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "التحميل على بطاقة الرسومات يحدد مقدار ما يعمل من النموذج عليها",
          content: "تضبطه عند تحميل النموذج، من إعدادات التحميل أو من سطر الأوامر.",
          items: [
            "**التحميل الكامل** هو الأسرع عادة إذا اتسعت ذاكرة الرسومات للنموذج وسياقه.",
            "**التحميل الجزئي** يتيح نموذجاً أكبر مع بقاء بعض الطبقات على المعالج، فتنخفض السرعة.",
            "**إعدادات افتراضية لكل نموذج:** افتح My Models واضغط رمز الترس بجانب النموذج واحفظ إعدادات التحميل.",
            "**CPU Thread Pool Size** في الإعدادات المتقدمة يحدد عدد خيوط المعالج المخصصة للجزء غير الموجود على بطاقة الرسومات.",
            "**قدّر أولاً:** الخيار `--estimate-only` يعرض الذاكرة المتوقعة دون تحميل النموذج.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "طول السياق يستهلك ذاكرة مقابل محادثات أطول",
          content: "طول السياق هو عدد الرموز التي يستطيع النموذج أخذها في الاعتبار دفعة واحدة.",
          items: [
            "اضبطه من إعدادات التحميل أو بالخيار `--context-length`.",
            "القيمة الأكبر تحتاج ذاكرة أكبر، وقد ينتقل جزء من نموذج كان يتسع سابقاً إلى المعالج.",
            "لكل نموذج حد أقصى تذكره بطاقة النموذج.",
            "ابدأ بـ 8192 رمزاً وارفع القيمة فقط عندما تتطلب مستنداتك أو شيفرتك ذلك.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "خادم API المحلي يربط تطبيقات أخرى بنموذجك",
          content: "يقدم LM Studio نقاط نهاية متوافقة مع OpenAI (النماذج وchat completions وcompletions وembeddings وresponses) وأخرى متوافقة مع Anthropic.",
          numberedItems: [
            "افتح تبويب Developer: نزّل نموذجاً أولاً ثم انتقل إلى تبويب Developer في LM Studio.",
            "شغّل الخادم: فعّل مفتاح Start server أو نفّذ `lms server start` في الطرفية.",
            "اربط تطبيقك: استخدم http://localhost:1234/v1 عنواناً أساسياً في عميل OpenAI.",
          ],
          items: [
            "يستمع الخادم افتراضياً على جهازك فقط (127.0.0.1).",
            "إذا فتحته للشبكة ففعّل المصادقة كما توصي الوثائق.",
            "للأجهزة بلا شاشة يوفر LM Studio الخدمة الخلفية llmster.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "الطلبات المتوازية تغني عن الانتظار في الطابور",
          content: "منذ LM Studio 0.4.0 يمكن معالجة عدة طلبات للنموذج نفسه معاً (continuous batching).",
          items: [
            "اضبط **Max Concurrent Predictions** في إعدادات التحميل المتقدمة؛ القيمة الافتراضية 4.",
            "يدعم llama.cpp ذلك منذ 0.4.0، ومحرك MLX منذ 0.4.2، وحالياً للنماذج النصية فقط.",
            "يفيد ذلك المهام المجمعة والوكلاء، لكن كل إجابة قد تتأخر عند تنفيذ الكثير معاً.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "فيديو: Claude Code مع LM Studio على عتاد محلي",
          content: "في هذا الفيديو من المجتمع يشغّل مطور Claude Code مع نموذج Qwen على جهازه المزود ببطاقة رسومات ويصل إليه من MacBook عبر LM Link. إنه فيديو لطرف ثالث وليس اختباراً أجريناه.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "محولات LoRA يجب دمجها قبل استخدامها في LM Studio",
          content: "لم نجد في وثائق LM Studio تدريباً لمحولات LoRA ولا خياراً لتحميل محول منفصل.",
          items: [
            "درّب المحول بأداة تدريب مثل Unsloth.",
            "حوّله إلى صيغة GGUF بسكربت التحويل من llama.cpp.",
            "ادمجه مع النموذج الأساسي المطابق بالأداة `llama-export-lora`.",
            "استورد الملف بالأمر `lms import` ثم حمّله كأي نموذج آخر.",
            "استخدم النموذج الأساسي نفسه الذي دُرّب عليه المحول.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "فك الترميز التخميني قد يسرّع الإجابات",
          content: "يقترح نموذج مساعد صغير الرموز ويتحقق منها النموذج الكبير.",
          items: [
            "يجب أن يستخدم النموذج المساعد مفردات النموذج الرئيسي نفسها.",
            "مع تفعيل Developer Mode (Settings > Developer) اختره تحت Speculative Decoding في الشريط الجانبي للمحادثة.",
            "تعتمد الفائدة على زوج النماذج والمهمة، فقارن عدد الرموز في الثانية مع الميزة وبدونها.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "أخطاء شائعة تبطئ النموذج أو تمنع تحميله",
          items: [
            "**ضبط سياق طويل جداً افتراضياً.** يستهلك ذاكرة قد يحتاجها النموذج نفسه.",
            "**تحميل أكثر مما تتسع له ذاكرة الرسومات.** استخدم التقدير أو خفّض القيمة.",
            "**فتح الخادم للشبكة دون مصادقة.** قد يستخدمه آخرون على الشبكة.",
            "**محاولة تحميل ملف LoRA وحده.** ادمجه أولاً مع النموذج الأساسي.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "الأسئلة الشائعة",
          faqs: [
            { q: "هل يدعم LM Studio محولات LoRA؟", a: "لم نجد في الوثائق خياراً لتحميل محول LoRA منفصل أو تدريبه. يمكنك دمجه مع نموذجه الأساسي باستخدام llama.cpp ثم استيراد ملف GGUF الناتج." },
            { q: "أين توجد إعدادات بطاقة الرسومات في LM Studio؟", a: "في إعدادات التحميل التي تظهر عند تحميل نموذج، ويمكن حفظها لكل نموذج من My Models." },
            { q: "كيف أشغّل خادم API في LM Studio؟", a: "افتح تبويب Developer وفعّل Start server، أو نفّذ lms server start في الطرفية." },
            { q: "ما المنفذ الذي تستخدمه واجهة LM Studio؟", a: "تستخدم أمثلة الوثائق المنفذ 1234، ويمكنك اختيار غيره بالأمر lms server start --port." },
            { q: "هل يستطيع LM Studio معالجة عدة طلبات معاً؟", a: "نعم. منذ الإصدار 0.4.0 يعالج محرك llama.cpp الطلبات بالتوازي، والقيمة الافتراضية لـ Max Concurrent Predictions هي 4. وأضاف محرك MLX الطلبات المتوازية في الإصدار 0.4.2 (للنماذج النصية فقط)." },
            { q: "ما الفرق بين واجهة LM Studio وواجهة Ollama؟", a: "كلتاهما تقدم نقاط نهاية متوافقة مع OpenAI. يستخدم LM Studio المنفذ 1234 في أمثلته، ويستخدم Ollama المنفذ 11434 افتراضياً." },
            { q: "أين أضع ملف GGUF نزّلته بنفسي؟", a: "نفّذ lms import مع مسار الملف، أو ضعه داخل ~/.lmstudio/models/publisher/model/." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "قراءة ذات صلة",
          items: [
            "[كيفية تثبيت LM Studio](/ar/local-llms/how-to-install-lm-studio)",
            "[Ollama مقابل LM Studio](/ar/local-llms/ollama-vs-lm-studio)",
            "[واجهات API محلية متوافقة مع OpenAI](/ar/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui مقابل vLLM وllama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "المصادر",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-pt.webp",
      title: "Configurações avançadas do LM Studio: GPU, servidor API e LoRA",
      seoTitle: "Configurações avançadas do LM Studio: GPU, API e LoRA",
      intro: "O LM Studio é um app desktop para rodar modelos de linguagem localmente e tem mais controles do que a janela de chat sugere. Este guia cobre offload na GPU, tamanho de contexto, servidor API local, requisições paralelas, decodificação especulativa e o que fazer com um adaptador LoRA.",
      metaDescription: "Configurações avançadas do LM Studio: offload na GPU, tamanho de contexto, servidor API local na porta 1234, requisições paralelas e adaptadores LoRA.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**As configurações mais importantes do LM Studio são o offload na GPU e o tamanho de contexto, que definem se um modelo cabe na memória. O servidor API local é iniciado na aba Developer e pode atender várias requisições em paralelo.**",
      audience: 'Engenheiros que fazem deploy de LLMs locais em produção ou ambientes empresariais',
      readTime: '5 min de leitura',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio avançado',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Configurações avançadas do LM Studio: GPU, API e LoRA",
        "description": "Configurações avançadas do LM Studio: offload na GPU, tamanho de contexto, servidor API local na porta 1234, requisições paralelas e adaptadores LoRA.",
        "url": "https://www.promptquorum.com/pt/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "pt-BR"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "O servidor API local conecta outros apps ao seu modelo",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Abra a aba Developer",
            "text": "Baixe um modelo primeiro e depois abra a aba Developer no LM Studio."
          },
          {
            "@type": "HowToStep",
            "name": "Inicie o servidor",
            "text": "Ative a chave Start server ou execute `lms server start` no terminal."
          },
          {
            "@type": "HowToStep",
            "name": "Conecte seu app",
            "text": "Use http://localhost:1234/v1 como URL base no seu cliente OpenAI."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "O LM Studio aceita adaptadores LoRA?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Não encontramos na documentação opção para carregar ou treinar um adaptador LoRA separado. Você pode mesclá-lo ao modelo base com o llama.cpp e importar o arquivo GGUF."
            }
          },
          {
            "@type": "Question",
            "name": "Onde ficam as configurações de GPU no LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nas opções que aparecem ao carregar um modelo. Em My Models você pode salvá-las por modelo."
            }
          },
          {
            "@type": "Question",
            "name": "Como inicio o servidor API do LM Studio?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Abra a aba Developer e ative Start server, ou execute lms server start no terminal."
            }
          },
          {
            "@type": "Question",
            "name": "Qual porta a API do LM Studio usa?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Os exemplos da documentação usam a porta 1234. Você pode escolher outra com lms server start --port."
            }
          },
          {
            "@type": "Question",
            "name": "O LM Studio atende várias requisições ao mesmo tempo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sim. Desde a versão 0.4.0, o motor llama.cpp processa requisições paralelas; Max Concurrent Predictions é 4 por padrão. O motor MLX passou a suportá-las na versão 0.4.2 (somente modelos de texto)."
            }
          },
          {
            "@type": "Question",
            "name": "Qual a diferença entre a API do LM Studio e a do Ollama?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "As duas oferecem endpoints compatíveis com OpenAI. O LM Studio usa a porta 1234 nos exemplos e o Ollama usa a 11434 por padrão."
            }
          },
          {
            "@type": "Question",
            "name": "Onde coloco um arquivo GGUF que baixei?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Execute lms import com o caminho do arquivo ou coloque-o em ~/.lmstudio/models/publisher/model/."
            }
          }
        ]
      },
      toc: [
        { label: "Principais pontos", anchor: "#key-takeaways" },
        { label: "O offload na GPU define quanto do modelo roda na placa de vídeo", anchor: "#gpu-memory" },
        { label: "O tamanho de contexto troca memória por conversas mais longas", anchor: "#context-window" },
        { label: "O servidor API local conecta outros apps ao seu modelo", anchor: "#local-api" },
        { label: "Requisições paralelas substituem a fila de espera", anchor: "#parallel-requests" },
        { label: "Vídeo: Claude Code com LM Studio em hardware próprio", anchor: "#video-walkthrough" },
        { label: "Adaptadores LoRA precisam ser mesclados antes de usar no LM Studio", anchor: "#lora-finetuning" },
        { label: "A decodificação especulativa pode acelerar as respostas", anchor: "#speed" },
        { label: "Erros comuns deixam o modelo lento ou impedem o carregamento", anchor: "#common-mistakes" },
        { label: "Perguntas frequentes", anchor: "#faq" },
        { label: "Leitura relacionada", anchor: "#related-reading" },
        { label: "Fontes", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "Principais pontos",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "O LM Studio permite ajustar o offload na GPU e o contexto de cada modelo, servir modelos por uma API compatível com OpenAI e processar requisições em paralelo; a documentação não descreve treinamento nem carregamento de adaptadores LoRA." },
            { type: "plain-terms", text: "Além de conversar, você decide quanto do modelo roda na placa de vídeo, quanto texto ele considera e permite que outros programas do computador o usem." },
          ],
          items: [
            "O offload na GPU define quanto do modelo roda na placa de vídeo; o restante roda mais devagar no processador.",
            "Um contexto maior precisa de mais memória.",
            "O servidor API é iniciado na aba Developer ou com `lms server start`; os exemplos da documentação usam a porta 1234.",
            "Desde a versão 0.4.0, o motor llama.cpp processa requisições em paralelo (padrão: 4). O motor MLX passou a suportá-las na versão 0.4.2 (somente modelos de texto).",
            "Não encontramos treinamento nem carregamento de adaptadores LoRA na documentação; primeiro mescle o adaptador ao modelo.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "O offload na GPU define quanto do modelo roda na placa de vídeo",
          content: "Você ajusta isso ao carregar o modelo, nas configurações de carregamento ou na linha de comando.",
          items: [
            "**Offload completo** costuma ser o mais rápido se o modelo e o contexto cabem na memória de vídeo.",
            "**Offload parcial** permite um modelo maior, com algumas camadas no processador. A velocidade cai.",
            "**Padrões por modelo:** abra My Models, clique na engrenagem ao lado do modelo e salve as configurações.",
            "**CPU Thread Pool Size**, nas opções avançadas, define quantas threads do processador cuidam da parte que não está na GPU.",
            "**Estime antes:** `--estimate-only` mostra a memória prevista sem carregar o modelo.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "O tamanho de contexto troca memória por conversas mais longas",
          content: "O tamanho de contexto é o número de tokens que o modelo consegue considerar de uma vez.",
          items: [
            "Ajuste nas configurações de carregamento ou com `--context-length`.",
            "Um valor maior exige mais memória; um modelo que cabia antes pode passar em parte para o processador.",
            "Cada modelo tem um máximo, indicado na ficha dele.",
            "Comece com 8.192 tokens e aumente só quando seus documentos ou código precisarem.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "O servidor API local conecta outros apps ao seu modelo",
          content: "O LM Studio oferece endpoints compatíveis com OpenAI (modelos, chat completions, completions, embeddings, responses) e também compatíveis com Anthropic.",
          numberedItems: [
            "Abra a aba Developer: Baixe um modelo primeiro e depois abra a aba Developer no LM Studio.",
            "Inicie o servidor: Ative a chave Start server ou execute `lms server start` no terminal.",
            "Conecte seu app: Use http://localhost:1234/v1 como URL base no seu cliente OpenAI.",
          ],
          items: [
            "Por padrão, o servidor só escuta no seu próprio computador (127.0.0.1).",
            "Se abrir para a rede, ative a autenticação, como a documentação recomenda.",
            "Para máquinas sem tela, há o serviço llmster.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "Requisições paralelas substituem a fila de espera",
          content: "Desde o LM Studio 0.4.0, várias requisições ao mesmo modelo podem ser processadas juntas (continuous batching).",
          items: [
            "Ajuste **Max Concurrent Predictions** nas opções avançadas de carregamento; o padrão é 4.",
            "O llama.cpp suporta isso desde a 0.4.0; o motor MLX desde a 0.4.2, por enquanto só para modelos de texto.",
            "Ajuda em tarefas em lote e com agentes. Cada resposta pode demorar mais quando há muitas ao mesmo tempo.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "Vídeo: Claude Code com LM Studio em hardware próprio",
          content: "Neste vídeo da comunidade, um desenvolvedor roda o Claude Code com um modelo Qwen na própria máquina com GPU e acessa de um MacBook pelo LM Link. É um vídeo de terceiros, não um teste nosso.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "Adaptadores LoRA precisam ser mesclados antes de usar no LM Studio",
          content: "Não encontramos na documentação do LM Studio treinamento LoRA nem opção para carregar um adaptador separado.",
          items: [
            "Treine o adaptador com uma ferramenta como o Unsloth.",
            "Converta-o para GGUF com o script de conversão do llama.cpp.",
            "Mescle-o ao modelo base correspondente com `llama-export-lora`.",
            "Importe o arquivo com `lms import` e carregue como qualquer outro modelo.",
            "Use exatamente o modelo base em que o adaptador foi treinado.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "A decodificação especulativa pode acelerar as respostas",
          content: "Um modelo rascunho pequeno propõe tokens e o modelo grande os confere.",
          items: [
            "O modelo rascunho precisa usar o mesmo vocabulário do principal.",
            "Com o Developer Mode ativado (Settings > Developer), escolha-o em Speculative Decoding na barra lateral do chat.",
            "O ganho depende do par de modelos e da tarefa; compare tokens por segundo com e sem ele.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "Erros comuns deixam o modelo lento ou impedem o carregamento",
          items: [
            "**Definir um contexto muito longo por padrão.** Ele ocupa memória que o próprio modelo pode precisar.",
            "**Mandar para a GPU mais do que cabe.** Use a estimativa ou reduza o valor.",
            "**Abrir o servidor para a rede sem autenticação.** Outras pessoas da rede poderiam usá-lo.",
            "**Tentar carregar um arquivo LoRA sozinho.** Mescle-o antes ao modelo base.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Perguntas frequentes",
          faqs: [
            { q: "O LM Studio aceita adaptadores LoRA?", a: "Não encontramos na documentação opção para carregar ou treinar um adaptador LoRA separado. Você pode mesclá-lo ao modelo base com o llama.cpp e importar o arquivo GGUF." },
            { q: "Onde ficam as configurações de GPU no LM Studio?", a: "Nas opções que aparecem ao carregar um modelo. Em My Models você pode salvá-las por modelo." },
            { q: "Como inicio o servidor API do LM Studio?", a: "Abra a aba Developer e ative Start server, ou execute lms server start no terminal." },
            { q: "Qual porta a API do LM Studio usa?", a: "Os exemplos da documentação usam a porta 1234. Você pode escolher outra com lms server start --port." },
            { q: "O LM Studio atende várias requisições ao mesmo tempo?", a: "Sim. Desde a versão 0.4.0, o motor llama.cpp processa requisições paralelas; Max Concurrent Predictions é 4 por padrão. O motor MLX passou a suportá-las na versão 0.4.2 (somente modelos de texto)." },
            { q: "Qual a diferença entre a API do LM Studio e a do Ollama?", a: "As duas oferecem endpoints compatíveis com OpenAI. O LM Studio usa a porta 1234 nos exemplos e o Ollama usa a 11434 por padrão." },
            { q: "Onde coloco um arquivo GGUF que baixei?", a: "Execute lms import com o caminho do arquivo ou coloque-o em ~/.lmstudio/models/publisher/model/." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "Leitura relacionada",
          items: [
            "[Como instalar o LM Studio](/pt/local-llms/how-to-install-lm-studio)",
            "[Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio)",
            "[APIs locais compatíveis com OpenAI](/pt/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "Fontes",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
    ko: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: '도구 및 인터페이스',
      heroImage: "/images/lm-studio-advanced-features-overview-hero-ko.webp",
      title: "LM Studio 고급 설정: GPU 오프로드, API, LoRA",
      seoTitle: "LM Studio 고급 설정: GPU 오프로드, API, LoRA",
      intro: "LM Studio는 로컬에서 언어 모델을 실행하는 데스크톱 앱으로, 채팅 창에서 보이는 것보다 설정이 많습니다. 이 가이드는 GPU 오프로드, 컨텍스트 길이, 로컬 API 서버, 병렬 요청, 추측 디코딩, LoRA 어댑터 처리 방법을 설명합니다.",
      metaDescription: "LM Studio 고급 설정 안내: GPU 오프로드, 컨텍스트 길이, 1234 포트의 로컬 API 서버, 병렬 요청, 추측 디코딩, LoRA 어댑터 사용 방법까지 정리했습니다.",
      publishDate: '2026-04-04',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**LM Studio에서 가장 중요한 설정은 GPU 오프로드와 컨텍스트 길이이며, 모델이 메모리에 들어가는지를 결정합니다. 로컬 API 서버는 Developer 탭에서 시작하며 여러 요청을 병렬로 처리할 수 있습니다.**",
      audience: '프로덕션 또는 엔터프라이즈 환경에서 로컬 LLM을 배포하는 엔지니어',
      readTime: '5분 읽기',
      educationalLevel: 'Advanced',
      primaryTerm: 'LM Studio 고급',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "LM Studio 고급 설정: GPU 오프로드, API, LoRA",
        "description": "LM Studio 고급 설정 안내: GPU 오프로드, 컨텍스트 길이, 1234 포트의 로컬 API 서버, 병렬 요청, 추측 디코딩, LoRA 어댑터 사용 방법까지 정리했습니다.",
        "url": "https://www.promptquorum.com/ko/local-llms/lm-studio-advanced-features",
        "datePublished": "2026-04-04",
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Person",
          "name": "Hans Kuepper",
          "sameAs": "https://www.linkedin.com/in/hanskuepper/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "PromptQuorum",
          "url": "https://www.promptquorum.com"
        },
        "inLanguage": "ko"
      },
      howToSchema: {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "로컬 API 서버는 다른 앱을 모델에 연결한다",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Developer 탭 열기",
            "text": "먼저 모델을 내려받은 뒤 LM Studio의 Developer 탭으로 이동합니다."
          },
          {
            "@type": "HowToStep",
            "name": "서버 시작",
            "text": "Start server 스위치를 켜거나 터미널에서 `lms server start`를 실행합니다."
          },
          {
            "@type": "HowToStep",
            "name": "앱 연결",
            "text": "OpenAI 클라이언트의 기본 URL을 http://localhost:1234/v1로 지정합니다."
          }
        ]
      },
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "LM Studio는 LoRA 어댑터를 지원하나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "문서에서 별도의 LoRA 어댑터를 불러오거나 학습하는 옵션을 찾지 못했습니다. llama.cpp로 베이스 모델에 병합한 뒤 GGUF 파일을 가져오면 됩니다."
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio의 GPU 설정은 어디에 있나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "모델을 불러올 때 나타나는 로드 설정에 있으며, My Models에서 모델별로 저장할 수 있습니다."
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio API 서버는 어떻게 시작하나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Developer 탭에서 Start server를 켜거나 터미널에서 lms server start를 실행합니다."
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio API는 어떤 포트를 쓰나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "문서 예시는 1234 포트를 사용합니다. lms server start --port로 바꿀 수 있습니다."
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio는 여러 요청을 동시에 처리할 수 있나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "네. 0.4.0 버전부터 llama.cpp 엔진이 병렬 요청을 처리하며 Max Concurrent Predictions 기본값은 4입니다. MLX 엔진도 0.4.2부터 병렬 요청을 지원합니다(텍스트 모델만)."
            }
          },
          {
            "@type": "Question",
            "name": "LM Studio API와 Ollama API의 차이는 무엇인가요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "둘 다 OpenAI 호환 엔드포인트를 제공합니다. LM Studio 예시는 1234 포트, Ollama 기본값은 11434 포트입니다."
            }
          },
          {
            "@type": "Question",
            "name": "직접 내려받은 GGUF 파일은 어디에 두나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "파일 경로로 lms import를 실행하거나 ~/.lmstudio/models/publisher/model/ 아래에 둡니다."
            }
          }
        ]
      },
      toc: [
        { label: "핵심 요약", anchor: "#key-takeaways" },
        { label: "GPU 오프로드는 모델의 어느 정도를 그래픽 카드에서 실행할지 정한다", anchor: "#gpu-memory" },
        { label: "컨텍스트 길이는 메모리를 써서 더 긴 대화를 가능하게 한다", anchor: "#context-window" },
        { label: "로컬 API 서버는 다른 앱을 모델에 연결한다", anchor: "#local-api" },
        { label: "병렬 요청은 대기열을 없애 준다", anchor: "#parallel-requests" },
        { label: "영상: 로컬 하드웨어에서 LM Studio로 Claude Code 사용하기", anchor: "#video-walkthrough" },
        { label: "LoRA 어댑터는 LM Studio에서 쓰기 전에 병합해야 한다", anchor: "#lora-finetuning" },
        { label: "추측 디코딩은 응답을 더 빠르게 할 수 있다", anchor: "#speed" },
        { label: "흔한 실수는 모델을 느리게 하거나 로드를 막는다", anchor: "#common-mistakes" },
        { label: "자주 묻는 질문", anchor: "#faq" },
        { label: "관련 글", anchor: "#related-reading" },
        { label: "출처", anchor: "#sources" },
      ],
      sections: {
        tldr: {
          id: "key-takeaways",
          title: "핵심 요약",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "LM Studio는 모델별로 GPU 오프로드와 컨텍스트 길이를 설정하고 OpenAI 호환 API로 제공하며 요청을 병렬 처리할 수 있지만, 공식 문서에는 LoRA 학습이나 어댑터 로드 설명이 없습니다." },
            { type: "plain-terms", text: "채팅 외에도 모델의 어느 정도를 그래픽 카드에서 실행할지, 얼마나 많은 글을 참고할지 정하고, 다른 프로그램이 모델을 쓰게 할 수 있습니다." },
          ],
          items: [
            "GPU 오프로드는 모델의 어느 정도를 그래픽 카드에서 실행할지 정합니다. 나머지는 CPU에서 더 느리게 실행됩니다.",
            "컨텍스트가 길수록 메모리가 더 필요합니다.",
            "API 서버는 Developer 탭이나 `lms server start`로 시작하며, 문서 예시는 1234 포트를 씁니다.",
            "0.4.0 버전부터 llama.cpp 엔진이 요청을 병렬 처리합니다(기본값 4). MLX 엔진도 0.4.2부터 병렬 요청을 지원합니다(텍스트 모델만).",
            "문서에서 LoRA 학습이나 어댑터 로드 기능을 찾지 못했습니다. 먼저 모델에 병합하세요.",
          ],
        },
        gpuMemory: {
          id: "gpu-memory",
          title: "GPU 오프로드는 모델의 어느 정도를 그래픽 카드에서 실행할지 정한다",
          content: "모델을 불러올 때 로드 설정이나 명령줄에서 지정합니다.",
          items: [
            "**전체 오프로드**는 모델과 컨텍스트가 VRAM에 모두 들어가면 대체로 가장 빠릅니다.",
            "**부분 오프로드**는 일부 레이어를 CPU에 두어 더 큰 모델을 실행하지만 속도가 떨어집니다.",
            "**모델별 기본값:** My Models를 열고 모델 옆의 톱니바퀴를 눌러 로드 설정을 저장합니다.",
            "고급 로드 설정의 **CPU Thread Pool Size**는 GPU에 올라가지 않은 부분을 처리할 CPU 스레드 수입니다.",
            "**미리 추정:** `--estimate-only`는 모델을 불러오지 않고 예상 메모리를 보여줍니다.",
          ],
          codeBlock: "lms ls\nlms load <model_key> --gpu max --context-length 8192\nlms load <model_key> --context-length 8192 --estimate-only",
          codeLanguage: "bash",
        },
        contextWindow: {
          id: "context-window",
          title: "컨텍스트 길이는 메모리를 써서 더 긴 대화를 가능하게 한다",
          content: "컨텍스트 길이는 모델이 한 번에 참고할 수 있는 토큰 수입니다.",
          items: [
            "로드 설정이나 `--context-length`로 지정합니다.",
            "값이 크면 메모리가 더 필요해, 전에는 들어가던 모델의 일부가 CPU로 넘어갈 수 있습니다.",
            "모델마다 최댓값이 있으며 모델 카드에서 확인합니다.",
            "8,192 토큰으로 시작하고 문서나 코드에 필요할 때만 늘리세요.",
          ],
        },
        localApi: {
          id: "local-api",
          title: "로컬 API 서버는 다른 앱을 모델에 연결한다",
          content: "LM Studio는 OpenAI 호환 엔드포인트(models, chat completions, completions, embeddings, responses)와 Anthropic 호환 엔드포인트를 제공합니다.",
          numberedItems: [
            "Developer 탭 열기: 먼저 모델을 내려받은 뒤 LM Studio의 Developer 탭으로 이동합니다.",
            "서버 시작: Start server 스위치를 켜거나 터미널에서 `lms server start`를 실행합니다.",
            "앱 연결: OpenAI 클라이언트의 기본 URL을 http://localhost:1234/v1로 지정합니다.",
          ],
          items: [
            "기본적으로 서버는 내 컴퓨터(127.0.0.1)에서만 접속할 수 있습니다.",
            "네트워크에 공개한다면 문서 권장대로 인증을 켜세요.",
            "화면이 없는 장비에는 헤드리스 데몬 llmster가 있습니다.",
          ],
          codeBlock: "from openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nreply = client.chat.completions.create(\n    model=\"<model_key>\",\n    messages=[{\"role\": \"user\", \"content\": \"Hello\"}],\n)\nprint(reply.choices[0].message.content)",
          codeLanguage: "python",
        },
        parallelRequests: {
          id: "parallel-requests",
          title: "병렬 요청은 대기열을 없애 준다",
          content: "LM Studio 0.4.0부터 같은 모델에 보낸 여러 요청을 함께 처리할 수 있습니다(continuous batching).",
          items: [
            "고급 로드 설정의 **Max Concurrent Predictions**에서 지정하며 기본값은 4입니다.",
            "llama.cpp는 0.4.0부터, MLX 엔진은 0.4.2부터 지원합니다(현재는 텍스트 모델만).",
            "일괄 작업과 에이전트에 유용합니다. 동시에 많이 실행하면 개별 응답은 느려질 수 있습니다.",
          ],
          codeBlock: "from concurrent.futures import ThreadPoolExecutor\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")\nprompts = [\"Define RAM.\", \"Define VRAM.\", \"Define GGUF.\", \"Define LoRA.\"]\n\ndef ask(p):\n    r = client.chat.completions.create(model=\"<model_key>\", messages=[{\"role\": \"user\", \"content\": p}])\n    return r.choices[0].message.content\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    for answer in pool.map(ask, prompts):\n        print(answer)",
          codeLanguage: "python",
        },
        videoWalkthrough: {
          id: "video-walkthrough",
          title: "영상: 로컬 하드웨어에서 LM Studio로 Claude Code 사용하기",
          content: "이 커뮤니티 영상에서는 개발자가 자신의 GPU 컴퓨터에서 Qwen 모델로 Claude Code를 실행하고 LM Link를 통해 MacBook에서 접속합니다. 제3자의 영상이며 저희가 직접 테스트한 것은 아닙니다.",
          youtubeUrl: "https://www.youtube.com/watch?v=3zSANOIBHYw",
        },
        lora: {
          id: "lora-finetuning",
          title: "LoRA 어댑터는 LM Studio에서 쓰기 전에 병합해야 한다",
          content: "LM Studio 문서에서 LoRA 학습이나 별도 어댑터를 불러오는 옵션을 찾지 못했습니다.",
          items: [
            "Unsloth 같은 학습 도구로 어댑터를 학습합니다.",
            "llama.cpp의 변환 스크립트로 어댑터를 GGUF로 변환합니다.",
            "`llama-export-lora`로 해당 베이스 모델에 병합합니다.",
            "`lms import`로 가져온 뒤 다른 모델처럼 불러옵니다.",
            "어댑터를 학습할 때 사용한 베이스 모델을 그대로 써야 합니다.",
          ],
          codeBlock: "llama-export-lora -m base-model.gguf --lora adapter.gguf -o merged.gguf\nlms import merged.gguf",
          codeLanguage: "bash",
        },
        speed: {
          id: "speed",
          title: "추측 디코딩은 응답을 더 빠르게 할 수 있다",
          content: "작은 초안 모델이 토큰을 제안하고 큰 모델이 이를 확인합니다.",
          items: [
            "초안 모델은 주 모델과 같은 어휘를 사용해야 합니다.",
            "Developer Mode를 켠 상태에서(Settings > Developer) 채팅 사이드바의 Speculative Decoding에서 선택합니다.",
            "효과는 모델 조합과 작업에 따라 다르므로 켰을 때와 껐을 때의 초당 토큰 수를 비교하세요.",
          ],
        },
        commonMistakes: {
          id: "common-mistakes",
          title: "흔한 실수는 모델을 느리게 하거나 로드를 막는다",
          items: [
            "**기본값을 지나치게 긴 컨텍스트로 두기.** 모델 자체에 필요한 메모리를 차지합니다.",
            "**VRAM보다 많이 오프로드하기.** 추정값을 확인하거나 값을 낮추세요.",
            "**인증 없이 서버를 네트워크에 공개하기.** 같은 네트워크의 다른 사람이 사용할 수 있습니다.",
            "**LoRA 파일만 따로 불러오려 하기.** 먼저 베이스 모델에 병합하세요.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "자주 묻는 질문",
          faqs: [
            { q: "LM Studio는 LoRA 어댑터를 지원하나요?", a: "문서에서 별도의 LoRA 어댑터를 불러오거나 학습하는 옵션을 찾지 못했습니다. llama.cpp로 베이스 모델에 병합한 뒤 GGUF 파일을 가져오면 됩니다." },
            { q: "LM Studio의 GPU 설정은 어디에 있나요?", a: "모델을 불러올 때 나타나는 로드 설정에 있으며, My Models에서 모델별로 저장할 수 있습니다." },
            { q: "LM Studio API 서버는 어떻게 시작하나요?", a: "Developer 탭에서 Start server를 켜거나 터미널에서 lms server start를 실행합니다." },
            { q: "LM Studio API는 어떤 포트를 쓰나요?", a: "문서 예시는 1234 포트를 사용합니다. lms server start --port로 바꿀 수 있습니다." },
            { q: "LM Studio는 여러 요청을 동시에 처리할 수 있나요?", a: "네. 0.4.0 버전부터 llama.cpp 엔진이 병렬 요청을 처리하며 Max Concurrent Predictions 기본값은 4입니다. MLX 엔진도 0.4.2부터 병렬 요청을 지원합니다(텍스트 모델만)." },
            { q: "LM Studio API와 Ollama API의 차이는 무엇인가요?", a: "둘 다 OpenAI 호환 엔드포인트를 제공합니다. LM Studio 예시는 1234 포트, Ollama 기본값은 11434 포트입니다." },
            { q: "직접 내려받은 GGUF 파일은 어디에 두나요?", a: "파일 경로로 lms import를 실행하거나 ~/.lmstudio/models/publisher/model/ 아래에 둡니다." },
          ],
        },
        relatedReading: {
          id: "related-reading",
          title: "관련 글",
          items: [
            "[LM Studio 설치 방법](/ko/local-llms/how-to-install-lm-studio)",
            "[Ollama와 LM Studio 비교](/ko/local-llms/ollama-vs-lm-studio)",
            "[OpenAI 호환 로컬 API](/ko/local-llms/local-llm-openai-compatible-api)",
            "[text-generation-webui, vLLM, llama.cpp 비교](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
          ],
        },
        sources: {
          id: "sources",
          title: "출처",
          items: [
            "[LM Studio: local API server](https://lmstudio.ai/docs/developer/core/server)",
            "[LM Studio: OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)",
            "[LM Studio: lms load](https://lmstudio.ai/docs/cli/local-models/load)",
            "[LM Studio: lms server start](https://lmstudio.ai/docs/cli/serve/server-start)",
            "[LM Studio: parallel requests](https://lmstudio.ai/docs/app/advanced/parallel-requests)",
            "[LM Studio: speculative decoding](https://lmstudio.ai/docs/app/advanced/speculative-decoding)",
            "[LM Studio: import models](https://lmstudio.ai/docs/app/advanced/import-model)",
            "[LM Studio 0.4.0](https://lmstudio.ai/blog/0.4.0)",
            "[LM Studio 0.4.2 changelog](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2)",
            "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          ],
        },
      },
    },
  };
