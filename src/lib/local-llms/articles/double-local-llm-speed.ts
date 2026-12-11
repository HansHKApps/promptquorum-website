// Slug: double-local-llm-speed
// Refreshed 2026-12-11 (full-depth refresh; JSON-LD is generated from the visible sections)

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Hardware & Performance",
    "title": "How to Speed Up a Local LLM: Settings That Change Tokens per Second",
    "heroImage": "/images/double-local-llm-speed-overview-hero-en.webp",
    "seoTitle": "Speed Up a Local LLM in 2026: Ollama, llama.cpp, vLLM",
    "intro": "A local LLM gets faster when the whole model sits on the GPU, the context is no larger than needed, and the engine matches the workload: single-user chat or many parallel requests. This guide covers the settings documented by Ollama, llama.cpp and vLLM, and how to measure your own gain. It gives no speedup figures, because the gain depends on your hardware, model and prompt.",
    "metaDescription": "Speed up a local LLM: check GPU offload, flash attention, KV cache quantization, batching, speculative decoding. Flags from Ollama, llama.cpp, vLLM docs.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Local LLM speed mostly comes from four things: keeping the whole model on the GPU, a context window and KV cache that fit in memory, batch settings that match your workload, and an engine built for it. Measure tokens per second before and after every change.**",
    "audience": "Engineers deploying local LLMs in production or enterprise environments",
    "readTime": "10 min read",
    "educationalLevel": "Advanced",
    "primaryTerm": "local LLM speed optimization",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Is the Whole Model on the GPU?",
        "anchor": "#gpu-memory"
      },
      {
        "label": "Which Batch Settings Matter?",
        "anchor": "#batch-size"
      },
      {
        "label": "Which Engine Fits Your Workload?",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Do Flash Attention and KV Cache Quantization Help?",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "Does Quantization Speed Up Inference?",
        "anchor": "#quantization-speed"
      },
      {
        "label": "What Is Speculative Decoding?",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "How Do You Measure a Change?",
        "anchor": "#practical-gains"
      },
      {
        "label": "Common Mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Related Reading",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "A local LLM runs faster when the whole model is on the GPU, the context and KV cache fit in memory, and the engine and batch settings match your workload; measure tokens per second before and after each change."
          },
          {
            "type": "plain-terms",
            "text": "If a local model feels slow, first check where it runs: a model that spills from the GPU into system memory is usually much slower. After that, the settings that matter depend on whether you chat alone or serve several people at once. Change one setting at a time and compare tokens per second."
          }
        ],
        "items": [
          "**Check GPU offload first.** `ollama ps` shows a Processor column such as `100% GPU` or a CPU/GPU split ([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Keep the context as small as the task allows.** Ollama's default context depends on VRAM (4k below 24 GiB, 32k from 24 GiB, 256k from 48 GiB); a larger context needs more memory.",
          "**Flash attention and KV cache quantization save memory,** which can let a model or context stay on the GPU. Ollama lists `q8_0` as about half the memory of `f16`.",
          "**Batching raises total throughput, not single-request speed.** It matters when several requests run at once.",
          "**Speculative decoding** in llama.cpp pairs a large model with a small draft model; the llama.cpp docs give no speedup figure.",
          "**Measure your own gain** with `ollama run <model> --verbose` or `llama-bench`; numbers from other machines do not transfer."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "Is the Whole Model on the GPU?",
        "content": [
          "**The first check is whether the model fits in GPU memory, because a model that is split between GPU and CPU runs at the pace of the slower part.** In Ollama, `ollama ps` lists the Processor for each loaded model: `100% GPU`, `100% CPU` or a split such as `48%/52% CPU/GPU` ([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), read 2026-12-11).",
          "If the model is split, use a smaller model, a lower quantization, a shorter context or a quantized KV cache (next sections). In llama.cpp, `-ngl` sets how many layers go to VRAM and accepts a number, `auto` or `all`.",
          "In vLLM, `--gpu-memory-utilization` sets the share of GPU memory the engine may use for weights, activations and KV cache. The default depends on platform and version: the current vLLM optimization page lists 1.0 on CUDA and ROCm with the extensible KV cache and 0.92 elsewhere, so read the page for your version before copying a value. Leave headroom if other programs use the same GPU."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "Which Batch and Parallel Settings Matter?",
        "content": [
          "**Batch and parallel settings change how many requests are served together, so they raise total throughput for several users but do not make one request finish sooner.** For a single user chatting, the defaults are usually the right starting point.",
          "The table lists the documented defaults and guidance from each project (documentation read 2026-12-11). vLLM recommends smaller `max_num_batched_tokens` for better inter-token latency and larger values for time to first token and throughput; it names values above 8192 for throughput on large GPUs."
        ],
        "columns": [
          "Setting",
          "Engine",
          "Default or guidance"
        ],
        "rows": [
          {
            "Setting": "`-b` / `-ub`",
            "Engine": "llama.cpp server",
            "Default or guidance": "2048 / 512"
          },
          {
            "Setting": "`-np` (server slots)",
            "Engine": "llama.cpp server",
            "Default or guidance": "auto (-1)"
          },
          {
            "Setting": "`-cb` continuous batching",
            "Engine": "llama.cpp server",
            "Default or guidance": "enabled"
          },
          {
            "Setting": "`OLLAMA_NUM_PARALLEL`",
            "Engine": "Ollama",
            "Default or guidance": "1 on most backends"
          },
          {
            "Setting": "`OLLAMA_MAX_QUEUE`",
            "Engine": "Ollama",
            "Default or guidance": "512 queued requests"
          },
          {
            "Setting": "`max_num_batched_tokens`",
            "Engine": "vLLM",
            "Default or guidance": "above 8192 for throughput"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "Which Engine Fits Your Workload?",
        "content": [
          "**Pick the engine for the workload, then tune it; no engine is faster in every case.** The comparison below only describes what each project documents, not a speed ranking."
        ],
        "items": [
          "**vLLM:** built for serving many requests; its documentation describes chunked prefill (enabled by default whenever possible) and its PagedAttention paper describes paged KV cache memory ([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). Typical use: an API shared by several users on a GPU server.",
          "**llama.cpp:** runs GGUF models on CPU, GPU or both and exposes the most flags (`-ngl`, `-fa`, `-ctk`, `-ctv`, `-md`). Typical use: one user who wants control over every setting.",
          "**Ollama:** provides a simple CLI and local API for running models; its server settings are environment variables such as `OLLAMA_FLASH_ATTENTION` and `OLLAMA_NUM_PARALLEL`. Typical use: personal setups and local apps.",
          "Switching engines changes model formats (GGUF versus safetensors) and flags, so test on your own model before committing. See [Text-Generation-WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Do Flash Attention and KV Cache Quantization Help?",
        "content": [
          "**Both mainly save memory, which helps speed only when it keeps the model and context on the GPU.** Ollama uses flash attention automatically when the backend and devices support it, and `OLLAMA_FLASH_ATTENTION=1` forces it on ([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), read 2026-12-11).",
          "`OLLAMA_KV_CACHE_TYPE` quantizes the KV cache when flash attention is on and applies to all models. The default is `f16`. Ollama describes `q8_0` as about half the memory of `f16` with a very small loss in precision, and `q4_0` as about a quarter with a small to medium loss that can show more at large contexts. It notes that models with a high GQA count, such as Qwen2, may be affected more.",
          "In llama.cpp, `-fa` accepts `on`, `off` or `auto` (default `auto`), and `-ctk` / `-ctv` set the K and V cache types (default `f16`) ([llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md), read 2026-12-11). Check `llama-server --help` for the cache types your build accepts."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "Does Quantization Speed Up Inference?",
        "content": [
          "**Quantization mainly reduces the memory a model needs; whether it also raises tokens per second depends on the hardware, so measure it.** A smaller file means less data to load and more room for context and KV cache.",
          "Do not assume that Q4 and Q5 run at the same speed as FP16 or that they are always faster: no primary source behind this page supports a general rule. Compare two quantizations of the same model with `llama-bench` on your machine. Background: [LLM Quantization Explained](/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "What Is Speculative Decoding?",
        "content": [
          "**Speculative decoding lets a small draft model propose tokens that the large target model then verifies, which can raise generation speed when the drafts are often right.** The llama.cpp documentation calls the speedup substantial in that case but gives no figure ([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md), read 2026-12-11).",
          "llama.cpp supports draft models (`-md`), model-specific drafts, and draftless n-gram modes. The same page recommends `ngram-simple` for rewriting source code and `ngram-mod` for iterating over text, reasoning models and summarization. With sampling other than greedy, output can differ between implementations and devices.",
          "Flag names have changed between releases (the old `--draft-max` is removed in current docs), so run `llama-server --help` for your version."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "How Do You Measure Whether a Change Helped?",
        "content": [
          "**Change one setting at a time and compare tokens per second on the same prompt, model and context length.** Results from other machines, including benchmark tables online, do not transfer to your hardware."
        ],
        "numberedItems": [
          "Close other GPU-heavy programs and note the engine version.",
          "Run the baseline three times with the same prompt and record the eval rate.",
          "Change one setting, run three times again, and compare.",
          "Keep the change only if the gain is larger than the spread between runs and the output quality is acceptable."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Speed Optimization Mistakes",
        "items": [
          "**Tuning before checking offload.** A model split between GPU and CPU is a frequent cause of slow output; run `ollama ps` first.",
          "**Setting GPU memory utilization to the maximum on a shared GPU.** Other programs and the display need memory too; vLLM suggests values below 1.0 to reserve it.",
          "**Treating batch size as a latency setting.** Batching raises total throughput; one request does not finish sooner.",
          "**Trusting copied numbers.** Speedups quoted for other hardware, models or prompts rarely hold on your machine.",
          "**Changing several settings at once.** You cannot tell which one helped or hurt."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What is the most effective way to speed up local LLM inference?",
            "a": "Start by checking that the whole model runs on the GPU (`ollama ps` in Ollama). A model split between GPU and CPU is a frequent cause of slow output. After that, reduce context size, try flash attention and a quantized KV cache, and measure each change with `ollama run <model> --verbose` or `llama-bench`."
          },
          {
            "q": "Does batch processing improve single-request latency?",
            "a": "No. Batching raises total throughput across several requests. For one request, larger batches can increase the wait. vLLM documents that smaller `max_num_batched_tokens` values give better inter-token latency and larger values give better time to first token and throughput."
          },
          {
            "q": "Is vLLM faster than Ollama?",
            "a": "It depends on the workload. vLLM documents features for serving many requests, such as chunked prefill. For one user on a consumer GPU, the difference may be small or reversed, and this page has no measurement that says otherwise. Test your own model with both."
          },
          {
            "q": "Does quantization speed up inference?",
            "a": "Its main effect is lower memory use. Whether tokens per second rise depends on the hardware and engine, so compare two quantizations of the same model with `llama-bench` instead of assuming."
          },
          {
            "q": "What GPU memory utilization should I set in vLLM?",
            "a": "`--gpu-memory-utilization` sets the share of GPU memory vLLM may use. The default depends on platform and version, so check the docs for your version. Set a value below 1.0 when other processes use the same GPU."
          },
          {
            "q": "Why is my local LLM slow on the first prompt?",
            "a": "The first request loads the model into memory. Ollama keeps a model loaded for 5 minutes by default; `OLLAMA_KEEP_ALIVE` changes this (a negative value keeps it loaded) and the API `keep_alive` parameter overrides it."
          },
          {
            "q": "Can CPU-only inference be sped up?",
            "a": "Somewhat. In llama.cpp, `-t` sets the CPU threads for generation, so test values near the number of physical cores. A smaller model or lower quantization also helps. For interactive chat with larger models, a GPU is usually needed."
          },
          {
            "q": "How does context length affect speed?",
            "a": "A larger context needs more memory and more work per request. Ollama's default context depends on VRAM: 4k below 24 GiB, 32k from 24 GiB and 256k from 48 GiB ([Ollama docs](https://docs.ollama.com/context-length), read 2026-12-11). `OLLAMA_CONTEXT_LENGTH` or `num_ctx` overrides it; set one explicitly if it matters. Use only the context the task needs, and see [Long-Context Local LLMs](/local-llms/long-context-local-llms)."
          },
          {
            "q": "What is speculative decoding?",
            "a": "A small draft model proposes tokens and the large model verifies them. llama.cpp supports it with `-md` and draftless n-gram modes. Its documentation gives no speedup figure, and results depend on how often the drafts are right."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Engine comparison.",
          "[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) -- Hardware tuning.",
          "[Multi-GPU Local LLMs](/local-llms/multi-gpu-local-llms) -- Scaling techniques.",
          "[LLM Quantization Explained](/local-llms/llm-quantization-explained) -- Memory and quality trade-offs.",
          "[Fix Local LLM Errors](/local-llms/troubleshooting-local-llm-setup) -- GPU not detected, out of memory."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Ollama. FAQ (flash attention, KV cache type, keep-alive, parallel requests, context length). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- read 2026-12-11.",
          "llama.cpp. Server README (flags and defaults). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- read 2026-12-11.",
          "llama.cpp. Speculative decoding. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- read 2026-12-11.",
          "vLLM. Optimization and tuning. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- read 2026-12-11.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "de": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Hardware & Performance",
    "title": "Lokales LLM schneller machen: Einstellungen, die Tokens pro Sekunde verändern",
    "heroImage": "/images/double-local-llm-speed-overview-hero-de.webp",
    "seoTitle": "Lokales LLM beschleunigen 2026: Ollama, llama.cpp, vLLM",
    "intro": "Ein lokales LLM wird schneller, wenn das ganze Modell auf der GPU liegt, der Kontext nicht größer ist als nötig und die Engine zum Einsatz passt: Chat für eine Person oder viele parallele Anfragen. Dieser Leitfaden behandelt die in der Dokumentation von Ollama, llama.cpp und vLLM beschriebenen Einstellungen und zeigt, wie Sie Ihren eigenen Gewinn messen. Er nennt keine Beschleunigungswerte, weil der Gewinn von Hardware, Modell und Prompt abhängt.",
    "metaDescription": "Lokales LLM beschleunigen: GPU-Offload prüfen, Flash Attention, KV-Cache-Quantisierung, Batching, Speculative Decoding. Flags aus Ollama und llama.cpp.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Die Geschwindigkeit eines lokalen LLM hängt vor allem von vier Dingen ab: das ganze Modell auf der GPU, ein Kontext und KV-Cache, die in den Speicher passen, Batch-Einstellungen passend zur Last und eine dafür gebaute Engine. Messen Sie Tokens pro Sekunde vor und nach jeder Änderung.**",
    "audience": "Entwickler, die lokale LLMs in Produktions- oder Unternehmensumgebungen einsetzen",
    "readTime": "10 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "primaryTerm": "lokale LLM-Geschwindigkeitsoptimierung",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Liegt das ganze Modell auf der GPU?",
        "anchor": "#gpu-memory"
      },
      {
        "label": "Welche Batch-Einstellungen zählen?",
        "anchor": "#batch-size"
      },
      {
        "label": "Welche Engine passt zu Ihrer Last?",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Helfen Flash Attention und KV-Cache-Quantisierung?",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "Beschleunigt Quantisierung die Inferenz?",
        "anchor": "#quantization-speed"
      },
      {
        "label": "Was ist Speculative Decoding?",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "Wie messen Sie eine Änderung?",
        "anchor": "#practical-gains"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ein lokales LLM läuft schneller, wenn das ganze Modell auf der GPU liegt, Kontext und KV-Cache in den Speicher passen und Engine sowie Batch-Einstellungen zur Last passen; messen Sie Tokens pro Sekunde vor und nach jeder Änderung."
          },
          {
            "type": "plain-terms",
            "text": "Wenn sich ein lokales Modell langsam anfühlt, prüfen Sie zuerst, wo es läuft: Ein Modell, das von der GPU in den Arbeitsspeicher überläuft, ist meist deutlich langsamer. Danach hängt es davon ab, ob Sie allein chatten oder mehrere Personen gleichzeitig bedienen. Ändern Sie jeweils eine Einstellung und vergleichen Sie die Tokens pro Sekunde."
          }
        ],
        "items": [
          "**Prüfen Sie zuerst das GPU-Offload.** `ollama ps` zeigt eine Spalte Processor, etwa `100% GPU` oder eine CPU/GPU-Aufteilung ([Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Halten Sie den Kontext so klein, wie die Aufgabe erlaubt.** Der Standardkontext von Ollama hängt vom VRAM ab (4k unter 24 GiB, 32k ab 24 GiB, 256k ab 48 GiB); ein größerer Kontext braucht mehr Speicher.",
          "**Flash Attention und KV-Cache-Quantisierung sparen Speicher** und können so Modell oder Kontext auf der GPU halten. Ollama beschreibt `q8_0` mit etwa der Hälfte des Speichers von `f16`.",
          "**Batching erhöht den Gesamtdurchsatz, nicht die Geschwindigkeit einer einzelnen Anfrage.** Es lohnt sich bei mehreren gleichzeitigen Anfragen.",
          "**Speculative Decoding** in llama.cpp kombiniert ein großes Modell mit einem kleinen Entwurfsmodell; die llama.cpp-Dokumentation nennt keinen Beschleunigungswert.",
          "**Messen Sie Ihren eigenen Gewinn** mit `ollama run <Modell> --verbose` oder `llama-bench`; Zahlen von anderen Rechnern lassen sich nicht übertragen."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "Liegt das ganze Modell auf der GPU?",
        "content": [
          "**Zuerst prüfen Sie, ob das Modell in den GPU-Speicher passt, denn ein zwischen GPU und CPU aufgeteiltes Modell läuft im Tempo des langsameren Teils.** In Ollama listet `ollama ps` für jedes geladene Modell den Prozessor: `100% GPU`, `100% CPU` oder eine Aufteilung wie `48%/52% CPU/GPU` ([Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), gelesen am 2026-12-11).",
          "Ist das Modell aufgeteilt, nehmen Sie ein kleineres Modell, eine niedrigere Quantisierung, einen kürzeren Kontext oder einen quantisierten KV-Cache (nächste Abschnitte). In llama.cpp legt `-ngl` fest, wie viele Schichten in den VRAM kommen; erlaubt sind eine Zahl, `auto` oder `all`.",
          "In vLLM legt `--gpu-memory-utilization` fest, welchen Anteil des GPU-Speichers die Engine für Gewichte, Aktivierungen und KV-Cache nutzen darf. Der Standardwert hängt von Plattform und Version ab: Die aktuelle vLLM-Optimierungsseite nennt 1.0 für CUDA und ROCm mit dem erweiterbaren KV-Cache und 0.92 sonst. Lesen Sie die Seite zu Ihrer Version, bevor Sie einen Wert übernehmen. Lassen Sie Reserve, wenn andere Programme dieselbe GPU nutzen."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "Welche Batch- und Parallelitäts-Einstellungen zählen?",
        "content": [
          "**Batch- und Parallelitäts-Einstellungen bestimmen, wie viele Anfragen gemeinsam bedient werden; sie erhöhen den Gesamtdurchsatz für mehrere Nutzer, lassen aber eine einzelne Anfrage nicht schneller fertig werden.** Für eine einzelne Person im Chat sind die Standardwerte meist der richtige Ausgangspunkt.",
          "Die Tabelle nennt die dokumentierten Standardwerte und Hinweise der Projekte (Dokumentation gelesen am 2026-12-11). vLLM empfiehlt kleinere `max_num_batched_tokens` für bessere Latenz zwischen Tokens und größere Werte für Zeit bis zum ersten Token und Durchsatz; für Durchsatz auf großen GPUs nennt es Werte über 8192."
        ],
        "columns": [
          "Einstellung",
          "Engine",
          "Standard oder Hinweis"
        ],
        "rows": [
          {
            "Einstellung": "`-b` / `-ub`",
            "Engine": "llama.cpp Server",
            "Standard oder Hinweis": "2048 / 512"
          },
          {
            "Einstellung": "`-np` (Server-Slots)",
            "Engine": "llama.cpp Server",
            "Standard oder Hinweis": "auto (-1)"
          },
          {
            "Einstellung": "`-cb` Continuous Batching",
            "Engine": "llama.cpp Server",
            "Standard oder Hinweis": "aktiviert"
          },
          {
            "Einstellung": "`OLLAMA_NUM_PARALLEL`",
            "Engine": "Ollama",
            "Standard oder Hinweis": "1 bei den meisten Backends"
          },
          {
            "Einstellung": "`OLLAMA_MAX_QUEUE`",
            "Engine": "Ollama",
            "Standard oder Hinweis": "512 Anfragen in der Warteschlange"
          },
          {
            "Einstellung": "`max_num_batched_tokens`",
            "Engine": "vLLM",
            "Standard oder Hinweis": "über 8192 für Durchsatz"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "Welche Engine passt zu Ihrer Last?",
        "content": [
          "**Wählen Sie die Engine nach der Last und stimmen Sie sie dann ab; keine Engine ist in jedem Fall am schnellsten.** Der Vergleich beschreibt nur, was die Projekte dokumentieren, und ist keine Geschwindigkeitsrangliste."
        ],
        "items": [
          "**vLLM:** für viele gleichzeitige Anfragen gebaut; die Dokumentation beschreibt Chunked Prefill (wenn möglich standardmäßig aktiv), das PagedAttention-Paper beschreibt einen seitenweise verwalteten KV-Cache ([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). Typischer Einsatz: eine API für mehrere Nutzer auf einem GPU-Server.",
          "**llama.cpp:** führt GGUF-Modelle auf CPU, GPU oder beidem aus und bietet die meisten Flags (`-ngl`, `-fa`, `-ctk`, `-ctv`, `-md`). Typischer Einsatz: eine Person, die jede Einstellung selbst steuern will.",
          "**Ollama:** bietet eine einfache CLI und lokale API zum Ausführen von Modellen; Servereinstellungen sind Umgebungsvariablen wie `OLLAMA_FLASH_ATTENTION` und `OLLAMA_NUM_PARALLEL`. Typischer Einsatz: persönliche Setups und lokale Apps.",
          "Ein Engine-Wechsel ändert Modellformate (GGUF oder Safetensors) und Flags; testen Sie deshalb mit Ihrem eigenen Modell, bevor Sie sich festlegen. Siehe [Text-Generation-WebUI vs vLLM vs llama.cpp](/de/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Helfen Flash Attention und KV-Cache-Quantisierung?",
        "content": [
          "**Beides spart vor allem Speicher; das hilft der Geschwindigkeit nur, wenn dadurch Modell und Kontext auf der GPU bleiben.** Ollama nutzt Flash Attention automatisch, wenn Backend und Geräte es unterstützen, und `OLLAMA_FLASH_ATTENTION=1` erzwingt es ([Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), gelesen am 2026-12-11).",
          "`OLLAMA_KV_CACHE_TYPE` quantisiert den KV-Cache, wenn Flash Attention aktiv ist, und gilt für alle Modelle. Standard ist `f16`. Ollama beschreibt `q8_0` mit etwa der Hälfte des Speichers von `f16` bei sehr kleinem Genauigkeitsverlust und `q4_0` mit etwa einem Viertel bei kleinem bis mittlerem Verlust, der bei großem Kontext stärker auffallen kann. Modelle mit hoher GQA-Zahl, etwa Qwen2, können stärker betroffen sein.",
          "In llama.cpp akzeptiert `-fa` die Werte `on`, `off` oder `auto` (Standard `auto`); `-ctk` / `-ctv` setzen die Typen von K- und V-Cache (Standard `f16`) ([llama.cpp-Server-README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md), gelesen am 2026-12-11). Welche Cache-Typen Ihr Build akzeptiert, zeigt `llama-server --help`."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "Beschleunigt Quantisierung die Inferenz?",
        "content": [
          "**Quantisierung senkt vor allem den Speicherbedarf eines Modells; ob auch die Tokens pro Sekunde steigen, hängt von der Hardware ab, also messen Sie.** Eine kleinere Datei bedeutet weniger zu ladende Daten und mehr Platz für Kontext und KV-Cache.",
          "Gehen Sie nicht davon aus, dass Q4 und Q5 genauso schnell wie FP16 sind oder immer schneller: Keine Primärquelle dieser Seite stützt eine allgemeine Regel. Vergleichen Sie zwei Quantisierungen desselben Modells mit `llama-bench` auf Ihrem Rechner. Hintergrund: [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "Was ist Speculative Decoding?",
        "content": [
          "**Beim Speculative Decoding schlägt ein kleines Entwurfsmodell Tokens vor, die das große Zielmodell prüft; das kann die Erzeugung beschleunigen, wenn die Entwürfe oft stimmen.** Die llama.cpp-Dokumentation nennt die Beschleunigung in diesem Fall erheblich, gibt aber keinen Wert an ([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md), gelesen am 2026-12-11).",
          "llama.cpp unterstützt Entwurfsmodelle (`-md`), modellspezifische Entwürfe und Modi ohne Entwurfsmodell (n-gram). Dieselbe Seite empfiehlt `ngram-simple` zum Umschreiben von Quellcode und `ngram-mod` zum Iterieren über Text, für Reasoning-Modelle und Zusammenfassungen. Bei anderem Sampling als Greedy kann die Ausgabe zwischen Implementierungen und Geräten abweichen.",
          "Flag-Namen haben sich zwischen Versionen geändert (das alte `--draft-max` ist in der aktuellen Dokumentation entfernt); prüfen Sie daher `llama-server --help` für Ihre Version."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "Wie messen Sie, ob eine Änderung geholfen hat?",
        "content": [
          "**Ändern Sie jeweils eine Einstellung und vergleichen Sie die Tokens pro Sekunde bei gleichem Prompt, Modell und gleicher Kontextlänge.** Ergebnisse von anderen Rechnern, auch Benchmark-Tabellen im Netz, lassen sich nicht auf Ihre Hardware übertragen."
        ],
        "numberedItems": [
          "Schließen Sie andere GPU-intensive Programme und notieren Sie die Engine-Version.",
          "Führen Sie die Ausgangslage dreimal mit demselben Prompt aus und notieren Sie die Eval-Rate.",
          "Ändern Sie eine Einstellung, messen Sie erneut dreimal und vergleichen Sie.",
          "Behalten Sie die Änderung nur, wenn der Gewinn größer ist als die Streuung zwischen den Läufen und die Ausgabequalität reicht."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler bei der Geschwindigkeitsoptimierung",
        "items": [
          "**Optimieren, bevor das Offload geprüft ist.** Ein zwischen GPU und CPU aufgeteiltes Modell ist eine häufige Ursache langsamer Ausgabe; führen Sie zuerst `ollama ps` aus.",
          "**GPU-Speicher-Auslastung auf einer geteilten GPU auf das Maximum setzen.** Auch andere Programme und die Anzeige brauchen Speicher; vLLM nennt Werte unter 1.0, um ihn zu reservieren.",
          "**Die Batch-Größe als Latenz-Einstellung verstehen.** Batching erhöht den Gesamtdurchsatz; eine einzelne Anfrage wird nicht schneller fertig.",
          "**Kopierten Zahlen vertrauen.** Beschleunigungen für andere Hardware, Modelle oder Prompts gelten auf Ihrem Rechner selten.",
          "**Mehrere Einstellungen gleichzeitig ändern.** Sie erkennen nicht, welche geholfen oder geschadet hat."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was ist der wirksamste Weg, die lokale LLM-Inferenz zu beschleunigen?",
            "a": "Prüfen Sie zuerst, ob das ganze Modell auf der GPU läuft (`ollama ps` in Ollama). Ein zwischen GPU und CPU aufgeteiltes Modell ist eine häufige Ursache langsamer Ausgabe. Danach verkleinern Sie den Kontext, probieren Flash Attention und einen quantisierten KV-Cache aus und messen jede Änderung mit `ollama run <Modell> --verbose` oder `llama-bench`."
          },
          {
            "q": "Verbessert Batch-Verarbeitung die Latenz einer einzelnen Anfrage?",
            "a": "Nein. Batching erhöht den Gesamtdurchsatz über mehrere Anfragen. Bei einer einzelnen Anfrage können größere Batches die Wartezeit erhöhen. vLLM dokumentiert, dass kleinere `max_num_batched_tokens` eine bessere Latenz zwischen Tokens und größere Werte eine bessere Zeit bis zum ersten Token und mehr Durchsatz liefern."
          },
          {
            "q": "Ist vLLM schneller als Ollama?",
            "a": "Das hängt von der Last ab. vLLM dokumentiert Funktionen für viele gleichzeitige Anfragen, etwa Chunked Prefill. Für eine Person auf einer Consumer-GPU kann der Unterschied klein oder umgekehrt sein; diese Seite hat keine Messung, die etwas anderes zeigt. Testen Sie Ihr Modell mit beiden."
          },
          {
            "q": "Beschleunigt Quantisierung die Inferenz?",
            "a": "Ihr Hauptnutzen ist geringerer Speicherbedarf. Ob die Tokens pro Sekunde steigen, hängt von Hardware und Engine ab; vergleichen Sie zwei Quantisierungen desselben Modells mit `llama-bench`, statt es anzunehmen."
          },
          {
            "q": "Welche GPU-Speicher-Auslastung sollte ich in vLLM einstellen?",
            "a": "`--gpu-memory-utilization` legt fest, welchen Anteil des GPU-Speichers vLLM nutzen darf. Der Standard hängt von Plattform und Version ab; prüfen Sie die Dokumentation Ihrer Version. Wählen Sie einen Wert unter 1.0, wenn andere Prozesse dieselbe GPU nutzen."
          },
          {
            "q": "Warum ist mein lokales LLM beim ersten Prompt langsam?",
            "a": "Die erste Anfrage lädt das Modell in den Speicher. Ollama hält ein Modell standardmäßig 5 Minuten geladen; `OLLAMA_KEEP_ALIVE` ändert das (ein negativer Wert hält es geladen), und der API-Parameter `keep_alive` hat Vorrang."
          },
          {
            "q": "Lässt sich die reine CPU-Inferenz beschleunigen?",
            "a": "Etwas. In llama.cpp legt `-t` die CPU-Threads für die Erzeugung fest; testen Sie Werte nahe der Zahl der physischen Kerne. Auch ein kleineres Modell oder eine niedrigere Quantisierung hilft. Für interaktiven Chat mit größeren Modellen braucht man meist eine GPU."
          },
          {
            "q": "Wie wirkt sich die Kontextlänge auf die Geschwindigkeit aus?",
            "a": "Ein größerer Kontext braucht mehr Speicher und mehr Rechenarbeit pro Anfrage. Der Standardkontext von Ollama hängt vom VRAM ab: 4k unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB ([Ollama-Dokumentation](https://docs.ollama.com/context-length), gelesen am 2026-12-11). `OLLAMA_CONTEXT_LENGTH` oder `num_ctx` überschreibt ihn; setzen Sie einen der beiden ausdrücklich, wenn es darauf ankommt. Nutzen Sie nur den Kontext, den die Aufgabe braucht, siehe [Lokale LLMs mit langem Kontext](/de/local-llms/long-context-local-llms)."
          },
          {
            "q": "Was ist Speculative Decoding?",
            "a": "Ein kleines Entwurfsmodell schlägt Tokens vor, das große Modell prüft sie. llama.cpp unterstützt es mit `-md` und n-gram-Modi ohne Entwurfsmodell. Die Dokumentation nennt keinen Beschleunigungswert; das Ergebnis hängt davon ab, wie oft die Entwürfe stimmen."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/de/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Engine-Vergleich.",
          "[Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) -- Hardware-Abstimmung.",
          "[Multi-GPU für lokale LLMs](/de/local-llms/multi-gpu-local-llms) -- Skalierungstechniken.",
          "[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) -- Speicher und Qualität im Abwägen.",
          "[Lokale LLM-Fehler beheben](/de/local-llms/troubleshooting-local-llm-setup) -- GPU nicht erkannt, zu wenig Speicher."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "Ollama. FAQ (Flash Attention, KV-Cache-Typ, Keep-Alive, parallele Anfragen, Kontextlänge). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- gelesen am 2026-12-11.",
          "llama.cpp. Server-README (Flags und Standardwerte). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- gelesen am 2026-12-11.",
          "llama.cpp. Speculative Decoding. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- gelesen am 2026-12-11.",
          "vLLM. Optimierung und Tuning. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- gelesen am 2026-12-11.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "fr": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Hardware & Performance",
    "title": "Accélérer un LLM local : les réglages qui changent les tokens par seconde",
    "heroImage": "/images/double-local-llm-speed-overview-hero-fr.webp",
    "seoTitle": "Accélérer un LLM local en 2026 : Ollama, llama.cpp, vLLM",
    "intro": "Un LLM local va plus vite lorsque tout le modèle tient sur le GPU, que le contexte n'est pas plus grand que nécessaire et que le moteur correspond à l'usage : chat à un seul utilisateur ou nombreuses requêtes parallèles. Ce guide présente les réglages documentés par Ollama, llama.cpp et vLLM et la façon de mesurer votre propre gain. Il ne donne aucun chiffre d'accélération, car le gain dépend de votre matériel, de votre modèle et de votre prompt.",
    "metaDescription": "Accélérer un LLM local : déchargement GPU, Flash Attention, cache KV quantifié, batching, décodage spéculatif. Options des docs Ollama, llama.cpp et vLLM.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**La vitesse d'un LLM local dépend surtout de quatre points : le modèle entier sur le GPU, un contexte et un cache KV qui tiennent en mémoire, des réglages de batch adaptés à la charge et un moteur conçu pour elle. Mesurez les tokens par seconde avant et après chaque changement.**",
    "audience": "Ingénieurs déployant des LLM locaux en production ou en entreprise",
    "readTime": "10 min de lecture",
    "educationalLevel": "Advanced",
    "primaryTerm": "optimisation vitesse LLM local",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Le modèle entier est-il sur le GPU ?",
        "anchor": "#gpu-memory"
      },
      {
        "label": "Quels réglages de batch comptent ?",
        "anchor": "#batch-size"
      },
      {
        "label": "Quel moteur convient à votre charge ?",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Flash Attention et quantification du cache KV aident-ils ?",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "La quantification accélère-t-elle l'inférence ?",
        "anchor": "#quantization-speed"
      },
      {
        "label": "Qu'est-ce que le décodage spéculatif ?",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "Comment mesurer un changement ?",
        "anchor": "#practical-gains"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Lectures associées",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un LLM local est plus rapide lorsque le modèle entier est sur le GPU, que le contexte et le cache KV tiennent en mémoire et que le moteur et les réglages de batch correspondent à la charge ; mesurez les tokens par seconde avant et après chaque changement."
          },
          {
            "type": "plain-terms",
            "text": "Si un modèle local semble lent, vérifiez d'abord où il s'exécute : un modèle qui déborde du GPU vers la mémoire système est généralement bien plus lent. Ensuite, les réglages utiles dépendent de votre usage : chat seul ou plusieurs personnes en même temps. Changez un seul réglage à la fois et comparez les tokens par seconde."
          }
        ],
        "items": [
          "**Vérifiez d'abord le déchargement GPU.** `ollama ps` affiche une colonne Processor, par exemple `100% GPU` ou une répartition CPU/GPU ([FAQ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Gardez le contexte aussi petit que la tâche le permet.** Le contexte par défaut d'Ollama dépend de la VRAM (4k sous 24 GiB, 32k à partir de 24 GiB, 256k à partir de 48 GiB) ; un contexte plus grand demande plus de mémoire.",
          "**Flash Attention et la quantification du cache KV économisent de la mémoire,** ce qui peut garder modèle ou contexte sur le GPU. Ollama décrit `q8_0` comme environ la moitié de la mémoire de `f16`.",
          "**Le batching augmente le débit total, pas la vitesse d'une requête isolée.** Il compte quand plusieurs requêtes s'exécutent en même temps.",
          "**Le décodage spéculatif** de llama.cpp associe un grand modèle à un petit modèle brouillon ; la documentation de llama.cpp ne donne aucun chiffre d'accélération.",
          "**Mesurez votre propre gain** avec `ollama run <modèle> --verbose` ou `llama-bench` ; les chiffres d'autres machines ne se transposent pas."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "Le modèle entier est-il sur le GPU ?",
        "content": [
          "**Vérifiez d'abord que le modèle tient dans la mémoire du GPU, car un modèle réparti entre GPU et CPU avance au rythme de la partie la plus lente.** Dans Ollama, `ollama ps` indique le processeur de chaque modèle chargé : `100% GPU`, `100% CPU` ou une répartition comme `48%/52% CPU/GPU` ([FAQ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "Si le modèle est réparti, utilisez un modèle plus petit, une quantification plus basse, un contexte plus court ou un cache KV quantifié (sections suivantes). Dans llama.cpp, `-ngl` fixe le nombre de couches en VRAM et accepte un nombre, `auto` ou `all`.",
          "Dans vLLM, `--gpu-memory-utilization` fixe la part de mémoire GPU que le moteur peut utiliser pour les poids, les activations et le cache KV. La valeur par défaut dépend de la plateforme et de la version : la page d'optimisation actuelle de vLLM indique 1.0 sur CUDA et ROCm avec le cache KV extensible et 0.92 ailleurs ; lisez la page de votre version avant de copier une valeur. Laissez de la marge si d'autres programmes utilisent le même GPU."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "Quels réglages de batch et de parallélisme comptent ?",
        "content": [
          "**Les réglages de batch et de parallélisme déterminent combien de requêtes sont servies ensemble : ils augmentent le débit total pour plusieurs utilisateurs, mais ne terminent pas une requête isolée plus tôt.** Pour un seul utilisateur en chat, les valeurs par défaut sont généralement un bon point de départ.",
          "Le tableau donne les valeurs par défaut et les recommandations documentées par chaque projet (documentation lue le 2026-12-11). vLLM recommande de plus petites valeurs de `max_num_batched_tokens` pour une meilleure latence entre tokens et de plus grandes pour le délai avant le premier token et le débit ; il cite des valeurs supérieures à 8192 pour le débit sur de grands GPU."
        ],
        "columns": [
          "Réglage",
          "Moteur",
          "Défaut ou conseil"
        ],
        "rows": [
          {
            "Réglage": "`-b` / `-ub`",
            "Moteur": "serveur llama.cpp",
            "Défaut ou conseil": "2048 / 512"
          },
          {
            "Réglage": "`-np` (slots serveur)",
            "Moteur": "serveur llama.cpp",
            "Défaut ou conseil": "auto (-1)"
          },
          {
            "Réglage": "`-cb` batching continu",
            "Moteur": "serveur llama.cpp",
            "Défaut ou conseil": "activé"
          },
          {
            "Réglage": "`OLLAMA_NUM_PARALLEL`",
            "Moteur": "Ollama",
            "Défaut ou conseil": "1 sur la plupart des backends"
          },
          {
            "Réglage": "`OLLAMA_MAX_QUEUE`",
            "Moteur": "Ollama",
            "Défaut ou conseil": "512 requêtes en file"
          },
          {
            "Réglage": "`max_num_batched_tokens`",
            "Moteur": "vLLM",
            "Défaut ou conseil": "au-delà de 8192 pour le débit"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "Quel moteur convient à votre charge ?",
        "content": [
          "**Choisissez le moteur selon la charge, puis réglez-le ; aucun moteur n'est le plus rapide dans tous les cas.** La comparaison ci-dessous décrit seulement ce que chaque projet documente et ne constitue pas un classement de vitesse."
        ],
        "items": [
          "**vLLM :** conçu pour servir de nombreuses requêtes ; sa documentation décrit le prefill par morceaux (activé par défaut quand c'est possible) et son article PagedAttention décrit un cache KV géré par pages ([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). Usage typique : une API partagée sur un serveur GPU.",
          "**llama.cpp :** exécute des modèles GGUF sur CPU, GPU ou les deux et expose le plus d'options (`-ngl`, `-fa`, `-ctk`, `-ctv`, `-md`). Usage typique : une personne qui veut contrôler chaque réglage.",
          "**Ollama :** fournit une CLI simple et une API locale pour exécuter des modèles ; ses réglages serveur sont des variables d'environnement comme `OLLAMA_FLASH_ATTENTION` et `OLLAMA_NUM_PARALLEL`. Usage typique : installations personnelles et applications locales.",
          "Changer de moteur modifie les formats de modèle (GGUF ou safetensors) et les options ; testez avec votre propre modèle avant de vous engager. Voir [Text-Generation-WebUI vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Flash Attention et quantification du cache KV aident-ils ?",
        "content": [
          "**Les deux économisent surtout de la mémoire, ce qui n'accélère que si le modèle et le contexte restent ainsi sur le GPU.** Ollama utilise Flash Attention automatiquement lorsque le backend et les périphériques le permettent, et `OLLAMA_FLASH_ATTENTION=1` le force ([FAQ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "`OLLAMA_KV_CACHE_TYPE` quantifie le cache KV lorsque Flash Attention est actif et s'applique à tous les modèles. La valeur par défaut est `f16`. Ollama décrit `q8_0` comme environ la moitié de la mémoire de `f16` avec une très faible perte de précision, et `q4_0` comme environ un quart avec une perte faible à moyenne, plus visible sur les grands contextes. Les modèles à fort nombre de GQA, comme Qwen2, peuvent être plus touchés.",
          "Dans llama.cpp, `-fa` accepte `on`, `off` ou `auto` (défaut `auto`), et `-ctk` / `-ctv` fixent les types du cache K et V (défaut `f16`) ([README du serveur llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)). `llama-server --help` indique les types acceptés par votre build."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "La quantification accélère-t-elle l'inférence ?",
        "content": [
          "**La quantification réduit surtout la mémoire nécessaire au modèle ; savoir si elle augmente aussi les tokens par seconde dépend du matériel, alors mesurez.** Un fichier plus petit signifie moins de données à charger et plus de place pour le contexte et le cache KV.",
          "Ne supposez pas que Q4 et Q5 vont aussi vite que FP16, ni qu'ils sont toujours plus rapides : aucune source primaire de cette page ne soutient une règle générale. Comparez deux quantifications du même modèle avec `llama-bench` sur votre machine. Contexte : [Quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "Qu'est-ce que le décodage spéculatif ?",
        "content": [
          "**Le décodage spéculatif laisse un petit modèle brouillon proposer des tokens que le grand modèle cible vérifie, ce qui peut accélérer la génération quand les propositions sont souvent justes.** La documentation de llama.cpp qualifie l'accélération de substantielle dans ce cas, sans donner de chiffre ([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)).",
          "llama.cpp prend en charge les modèles brouillons (`-md`), les brouillons propres à un modèle et des modes sans brouillon (n-gram). La même page recommande `ngram-simple` pour réécrire du code source et `ngram-mod` pour itérer sur du texte, les modèles de raisonnement et les résumés. Avec un échantillonnage autre que glouton, la sortie peut différer selon l'implémentation et le périphérique.",
          "Les noms d'options ont changé entre versions (l'ancien `--draft-max` est supprimé dans la documentation actuelle) ; exécutez `llama-server --help` pour votre version."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "Comment mesurer l'effet d'un changement ?",
        "content": [
          "**Changez un réglage à la fois et comparez les tokens par seconde avec le même prompt, le même modèle et la même longueur de contexte.** Les résultats d'autres machines, y compris les tableaux de benchmarks en ligne, ne se transposent pas à votre matériel."
        ],
        "numberedItems": [
          "Fermez les autres programmes gourmands en GPU et notez la version du moteur.",
          "Exécutez la référence trois fois avec le même prompt et notez le débit d'évaluation.",
          "Changez un réglage, mesurez de nouveau trois fois et comparez.",
          "Gardez le changement seulement si le gain dépasse l'écart entre les exécutions et si la qualité de sortie reste acceptable."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes d'optimisation de la vitesse",
        "items": [
          "**Régler avant d'avoir vérifié le déchargement.** Un modèle réparti entre GPU et CPU est une cause fréquente d'une sortie lente ; lancez d'abord `ollama ps`.",
          "**Fixer l'utilisation de la mémoire GPU au maximum sur un GPU partagé.** D'autres programmes et l'affichage ont aussi besoin de mémoire ; vLLM suggère des valeurs inférieures à 1.0 pour en réserver.",
          "**Traiter la taille de batch comme un réglage de latence.** Le batching augmente le débit total ; une requête isolée ne se termine pas plus tôt.",
          "**Se fier à des chiffres copiés.** Les accélérations citées pour un autre matériel, modèle ou prompt se vérifient rarement chez vous.",
          "**Changer plusieurs réglages à la fois.** Vous ne savez pas lequel a aidé ou nui."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel est le moyen le plus efficace d'accélérer l'inférence d'un LLM local ?",
            "a": "Vérifiez d'abord que le modèle entier tourne sur le GPU (`ollama ps` dans Ollama). Un modèle réparti entre GPU et CPU est une cause fréquente d'une sortie lente. Ensuite, réduisez le contexte, essayez Flash Attention et un cache KV quantifié, et mesurez chaque changement avec `ollama run <modèle> --verbose` ou `llama-bench`."
          },
          {
            "q": "Le traitement par lots améliore-t-il la latence d'une requête isolée ?",
            "a": "Non. Le batching augmente le débit total sur plusieurs requêtes. Pour une seule requête, de plus gros batchs peuvent allonger l'attente. vLLM documente que de plus petites valeurs de `max_num_batched_tokens` donnent une meilleure latence entre tokens et de plus grandes un meilleur délai avant le premier token et un meilleur débit."
          },
          {
            "q": "vLLM est-il plus rapide qu'Ollama ?",
            "a": "Cela dépend de la charge. vLLM documente des fonctions pour servir de nombreuses requêtes, comme le prefill par morceaux. Pour un seul utilisateur sur un GPU grand public, l'écart peut être faible ou inversé, et cette page n'a aucune mesure disant le contraire. Testez votre modèle avec les deux."
          },
          {
            "q": "La quantification accélère-t-elle l'inférence ?",
            "a": "Son effet principal est une mémoire réduite. Que les tokens par seconde augmentent dépend du matériel et du moteur ; comparez deux quantifications du même modèle avec `llama-bench` au lieu de le supposer."
          },
          {
            "q": "Quelle utilisation de la mémoire GPU régler dans vLLM ?",
            "a": "`--gpu-memory-utilization` fixe la part de mémoire GPU que vLLM peut utiliser. La valeur par défaut dépend de la plateforme et de la version ; consultez la documentation de votre version. Choisissez une valeur inférieure à 1.0 si d'autres processus utilisent le même GPU."
          },
          {
            "q": "Pourquoi mon LLM local est-il lent au premier prompt ?",
            "a": "La première requête charge le modèle en mémoire. Ollama garde un modèle chargé 5 minutes par défaut ; `OLLAMA_KEEP_ALIVE` modifie cette durée (une valeur négative le garde chargé) et le paramètre d'API `keep_alive` a priorité."
          },
          {
            "q": "L'inférence CPU seule peut-elle être accélérée ?",
            "a": "Un peu. Dans llama.cpp, `-t` fixe les threads CPU pour la génération ; testez des valeurs proches du nombre de cœurs physiques. Un modèle plus petit ou une quantification plus basse aide aussi. Pour un chat interactif avec de plus gros modèles, un GPU est généralement nécessaire."
          },
          {
            "q": "Comment la longueur du contexte affecte-t-elle la vitesse ?",
            "a": "Un contexte plus grand demande plus de mémoire et plus de calcul par requête. Le contexte par défaut d'Ollama dépend de la VRAM : 4k sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB ([documentation Ollama](https://docs.ollama.com/context-length), lue le 2026-12-11). `OLLAMA_CONTEXT_LENGTH` ou `num_ctx` le remplace ; fixez l'un des deux explicitement si cela compte. N'utilisez que le contexte nécessaire ; voir [LLM locaux à long contexte](/fr/local-llms/long-context-local-llms)."
          },
          {
            "q": "Qu'est-ce que le décodage spéculatif ?",
            "a": "Un petit modèle brouillon propose des tokens et le grand modèle les vérifie. llama.cpp le prend en charge avec `-md` et des modes n-gram sans brouillon. Sa documentation ne donne aucun chiffre d'accélération, et le résultat dépend de la fréquence à laquelle les propositions sont justes."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Comparatif des moteurs.",
          "[Guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide) -- Réglage matériel.",
          "[LLM locaux multi-GPU](/fr/local-llms/multi-gpu-local-llms) -- Techniques de montée en charge.",
          "[Quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) -- Mémoire et qualité.",
          "[Corriger les erreurs de LLM local](/fr/local-llms/troubleshooting-local-llm-setup) -- GPU non détecté, mémoire insuffisante."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Ollama. FAQ (Flash Attention, type de cache KV, keep-alive, requêtes parallèles, longueur de contexte). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- lu le 2026-12-11.",
          "llama.cpp. README du serveur (options et valeurs par défaut). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- lu le 2026-12-11.",
          "llama.cpp. Décodage spéculatif. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- lu le 2026-12-11.",
          "vLLM. Optimisation et réglage. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- lu le 2026-12-11.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "es": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Hardware & Performance",
    "title": "Cómo acelerar un LLM local: ajustes que cambian los tokens por segundo",
    "heroImage": "/images/double-local-llm-speed-overview-hero-es.webp",
    "seoTitle": "Acelerar un LLM local en 2026: Ollama, llama.cpp, vLLM",
    "intro": "Un LLM local va más rápido cuando todo el modelo cabe en la GPU, el contexto no es mayor de lo necesario y el motor encaja con el uso: chat de una persona o muchas solicitudes en paralelo. Esta guía cubre los ajustes documentados por Ollama, llama.cpp y vLLM y cómo medir tu propia mejora. No da cifras de aceleración, porque la mejora depende de tu hardware, tu modelo y tu prompt.",
    "metaDescription": "Acelera un LLM local: revisa descarga a GPU, Flash Attention, caché KV cuantizada, batching y decodificación especulativa. Opciones de Ollama, llama.cpp.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**La velocidad de un LLM local depende sobre todo de cuatro cosas: el modelo completo en la GPU, un contexto y una caché KV que quepan en memoria, ajustes de batch acordes con la carga y un motor pensado para ella. Mide los tokens por segundo antes y después de cada cambio.**",
    "audience": "Ingenieros que despliegan LLMs locales en entornos de producción o empresariales",
    "readTime": "10 min de lectura",
    "educationalLevel": "Advanced",
    "primaryTerm": "optimización de velocidad de LLM local",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "¿Está todo el modelo en la GPU?",
        "anchor": "#gpu-memory"
      },
      {
        "label": "¿Qué ajustes de batch importan?",
        "anchor": "#batch-size"
      },
      {
        "label": "¿Qué motor encaja con tu carga?",
        "anchor": "#engine-tuning"
      },
      {
        "label": "¿Ayudan Flash Attention y la cuantización de la caché KV?",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "¿La cuantización acelera la inferencia?",
        "anchor": "#quantization-speed"
      },
      {
        "label": "¿Qué es la decodificación especulativa?",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "¿Cómo medir un cambio?",
        "anchor": "#practical-gains"
      },
      {
        "label": "Errores comunes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "#faq"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un LLM local va más rápido cuando todo el modelo está en la GPU, el contexto y la caché KV caben en memoria y el motor y los ajustes de batch encajan con la carga; mide los tokens por segundo antes y después de cada cambio."
          },
          {
            "type": "plain-terms",
            "text": "Si un modelo local se siente lento, revisa primero dónde se ejecuta: un modelo que se desborda de la GPU a la memoria del sistema suele ser mucho más lento. Después, los ajustes útiles dependen de si chateas solo o atiendes a varias personas a la vez. Cambia un solo ajuste cada vez y compara los tokens por segundo."
          }
        ],
        "items": [
          "**Revisa primero la descarga a GPU.** `ollama ps` muestra una columna Processor, como `100% GPU` o un reparto CPU/GPU ([FAQ de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Mantén el contexto tan pequeño como permita la tarea.** El contexto por defecto de Ollama depende de la VRAM (4k por debajo de 24 GiB, 32k desde 24 GiB, 256k desde 48 GiB); un contexto mayor necesita más memoria.",
          "**Flash Attention y la cuantización de la caché KV ahorran memoria,** lo que puede mantener el modelo o el contexto en la GPU. Ollama describe `q8_0` como cerca de la mitad de la memoria de `f16`.",
          "**El batching aumenta el rendimiento total, no la velocidad de una solicitud aislada.** Importa cuando varias solicitudes se ejecutan a la vez.",
          "**La decodificación especulativa** de llama.cpp combina un modelo grande con uno pequeño de borrador; la documentación de llama.cpp no da una cifra de aceleración.",
          "**Mide tu propia mejora** con `ollama run <modelo> --verbose` o `llama-bench`; las cifras de otras máquinas no se trasladan."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "¿Está todo el modelo en la GPU?",
        "content": [
          "**Lo primero es comprobar que el modelo cabe en la memoria de la GPU, porque un modelo repartido entre GPU y CPU avanza al ritmo de la parte más lenta.** En Ollama, `ollama ps` muestra el procesador de cada modelo cargado: `100% GPU`, `100% CPU` o un reparto como `48%/52% CPU/GPU` ([FAQ de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "Si el modelo está repartido, usa un modelo más pequeño, una cuantización menor, un contexto más corto o una caché KV cuantizada (secciones siguientes). En llama.cpp, `-ngl` fija cuántas capas van a la VRAM y acepta un número, `auto` o `all`.",
          "En vLLM, `--gpu-memory-utilization` fija la fracción de memoria de la GPU que el motor puede usar para pesos, activaciones y caché KV. El valor por defecto depende de la plataforma y la versión: la página de optimización actual de vLLM indica 1.0 en CUDA y ROCm con la caché KV extensible y 0.92 en otros casos; lee la página de tu versión antes de copiar un valor. Deja margen si otros programas usan la misma GPU."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "¿Qué ajustes de batch y paralelismo importan?",
        "content": [
          "**Los ajustes de batch y paralelismo determinan cuántas solicitudes se atienden juntas: elevan el rendimiento total para varios usuarios, pero no hacen que una solicitud aislada termine antes.** Para una sola persona en chat, los valores por defecto suelen ser el mejor punto de partida.",
          "La tabla recoge los valores por defecto y las recomendaciones documentados por cada proyecto (documentación leída el 2026-12-11). vLLM recomienda valores menores de `max_num_batched_tokens` para mejor latencia entre tokens y mayores para el tiempo hasta el primer token y el rendimiento; para rendimiento en GPU grandes menciona valores superiores a 8192."
        ],
        "columns": [
          "Ajuste",
          "Motor",
          "Valor o consejo"
        ],
        "rows": [
          {
            "Ajuste": "`-b` / `-ub`",
            "Motor": "servidor llama.cpp",
            "Valor o consejo": "2048 / 512"
          },
          {
            "Ajuste": "`-np` (slots del servidor)",
            "Motor": "servidor llama.cpp",
            "Valor o consejo": "auto (-1)"
          },
          {
            "Ajuste": "`-cb` batching continuo",
            "Motor": "servidor llama.cpp",
            "Valor o consejo": "activado"
          },
          {
            "Ajuste": "`OLLAMA_NUM_PARALLEL`",
            "Motor": "Ollama",
            "Valor o consejo": "1 en la mayoría de backends"
          },
          {
            "Ajuste": "`OLLAMA_MAX_QUEUE`",
            "Motor": "Ollama",
            "Valor o consejo": "512 solicitudes en cola"
          },
          {
            "Ajuste": "`max_num_batched_tokens`",
            "Motor": "vLLM",
            "Valor o consejo": "más de 8192 para rendimiento"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "¿Qué motor encaja con tu carga?",
        "content": [
          "**Elige el motor según la carga y después ajústalo; ningún motor es el más rápido en todos los casos.** La comparación solo describe lo que documenta cada proyecto y no es un ranking de velocidad."
        ],
        "items": [
          "**vLLM:** pensado para atender muchas solicitudes; su documentación describe el prefill por fragmentos (activado por defecto cuando es posible) y su artículo sobre PagedAttention describe una caché KV gestionada por páginas ([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). Uso típico: una API compartida en un servidor con GPU.",
          "**llama.cpp:** ejecuta modelos GGUF en CPU, GPU o ambos y expone más opciones (`-ngl`, `-fa`, `-ctk`, `-ctv`, `-md`). Uso típico: una persona que quiere controlar cada ajuste.",
          "**Ollama:** ofrece una CLI sencilla y una API local para ejecutar modelos; sus ajustes de servidor son variables de entorno como `OLLAMA_FLASH_ATTENTION` y `OLLAMA_NUM_PARALLEL`. Uso típico: instalaciones personales y apps locales.",
          "Cambiar de motor modifica los formatos de modelo (GGUF o safetensors) y las opciones; prueba con tu propio modelo antes de decidir. Consulta [Text-Generation-WebUI vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "¿Ayudan Flash Attention y la cuantización de la caché KV?",
        "content": [
          "**Ambas ahorran sobre todo memoria, lo que solo acelera si así el modelo y el contexto permanecen en la GPU.** Ollama usa Flash Attention automáticamente cuando el backend y los dispositivos lo admiten, y `OLLAMA_FLASH_ATTENTION=1` lo fuerza ([FAQ de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "`OLLAMA_KV_CACHE_TYPE` cuantiza la caché KV cuando Flash Attention está activo y se aplica a todos los modelos. El valor por defecto es `f16`. Ollama describe `q8_0` como cerca de la mitad de la memoria de `f16` con una pérdida de precisión muy pequeña, y `q4_0` como cerca de un cuarto con una pérdida de pequeña a media que puede notarse más con contextos grandes. Los modelos con un GQA alto, como Qwen2, pueden verse más afectados.",
          "En llama.cpp, `-fa` acepta `on`, `off` o `auto` (por defecto `auto`), y `-ctk` / `-ctv` fijan los tipos de la caché K y V (por defecto `f16`) ([README del servidor de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)). `llama-server --help` muestra los tipos que acepta tu compilación."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "¿La cuantización acelera la inferencia?",
        "content": [
          "**La cuantización reduce sobre todo la memoria que necesita el modelo; que además suba los tokens por segundo depende del hardware, así que mídelo.** Un archivo más pequeño supone menos datos que cargar y más espacio para contexto y caché KV.",
          "No supongas que Q4 y Q5 van igual de rápido que FP16 ni que siempre son más rápidos: ninguna fuente primaria de esta página respalda una regla general. Compara dos cuantizaciones del mismo modelo con `llama-bench` en tu máquina. Contexto: [Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "¿Qué es la decodificación especulativa?",
        "content": [
          "**En la decodificación especulativa, un modelo pequeño de borrador propone tokens que el modelo grande verifica, lo que puede acelerar la generación cuando los borradores suelen acertar.** La documentación de llama.cpp califica la aceleración de sustancial en ese caso, pero no da una cifra ([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)).",
          "llama.cpp admite modelos de borrador (`-md`), borradores específicos de un modelo y modos sin borrador (n-gram). La misma página recomienda `ngram-simple` para reescribir código fuente y `ngram-mod` para iterar sobre texto, modelos de razonamiento y resúmenes. Con un muestreo distinto del voraz, la salida puede diferir entre implementaciones y dispositivos.",
          "Los nombres de las opciones han cambiado entre versiones (el antiguo `--draft-max` se eliminó en la documentación actual); ejecuta `llama-server --help` para tu versión."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "¿Cómo medir si un cambio ayudó?",
        "content": [
          "**Cambia un ajuste cada vez y compara los tokens por segundo con el mismo prompt, modelo y longitud de contexto.** Los resultados de otras máquinas, incluidas las tablas de benchmarks en internet, no se trasladan a tu hardware."
        ],
        "numberedItems": [
          "Cierra otros programas que usen mucho la GPU y anota la versión del motor.",
          "Ejecuta la línea base tres veces con el mismo prompt y anota la velocidad de evaluación.",
          "Cambia un ajuste, mide otras tres veces y compara.",
          "Conserva el cambio solo si la mejora supera la variación entre ejecuciones y la calidad de la salida es aceptable."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes al optimizar la velocidad",
        "items": [
          "**Ajustar antes de revisar la descarga a GPU.** Un modelo repartido entre GPU y CPU es una causa frecuente de una salida lenta; ejecuta primero `ollama ps`.",
          "**Poner la utilización de memoria de la GPU al máximo en una GPU compartida.** Otros programas y la pantalla también necesitan memoria; vLLM sugiere valores menores de 1.0 para reservarla.",
          "**Tratar el tamaño de batch como un ajuste de latencia.** El batching eleva el rendimiento total; una solicitud aislada no termina antes.",
          "**Fiarse de cifras copiadas.** Las aceleraciones citadas para otro hardware, modelo o prompt rara vez se cumplen en tu máquina.",
          "**Cambiar varios ajustes a la vez.** No sabrás cuál ayudó o perjudicó."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuál es la forma más eficaz de acelerar la inferencia de un LLM local?",
            "a": "Comprueba primero que todo el modelo se ejecuta en la GPU (`ollama ps` en Ollama). Un modelo repartido entre GPU y CPU es una causa frecuente de una salida lenta. Después reduce el contexto, prueba Flash Attention y una caché KV cuantizada, y mide cada cambio con `ollama run <modelo> --verbose` o `llama-bench`."
          },
          {
            "q": "¿El procesamiento por lotes mejora la latencia de una solicitud aislada?",
            "a": "No. El batching aumenta el rendimiento total entre varias solicitudes. Para una sola solicitud, lotes mayores pueden alargar la espera. vLLM documenta que valores menores de `max_num_batched_tokens` dan mejor latencia entre tokens y valores mayores dan mejor tiempo hasta el primer token y más rendimiento."
          },
          {
            "q": "¿Es vLLM más rápido que Ollama?",
            "a": "Depende de la carga. vLLM documenta funciones para atender muchas solicitudes, como el prefill por fragmentos. Para una persona con una GPU de consumo, la diferencia puede ser pequeña o inversa, y esta página no tiene ninguna medición que diga lo contrario. Prueba tu modelo con ambos."
          },
          {
            "q": "¿La cuantización acelera la inferencia?",
            "a": "Su efecto principal es reducir la memoria. Que suban los tokens por segundo depende del hardware y del motor; compara dos cuantizaciones del mismo modelo con `llama-bench` en lugar de suponerlo."
          },
          {
            "q": "¿Qué utilización de memoria de GPU debo fijar en vLLM?",
            "a": "`--gpu-memory-utilization` fija la fracción de memoria de la GPU que vLLM puede usar. El valor por defecto depende de la plataforma y la versión; consulta la documentación de tu versión. Elige un valor menor de 1.0 si otros procesos usan la misma GPU."
          },
          {
            "q": "¿Por qué mi LLM local es lento con el primer prompt?",
            "a": "La primera solicitud carga el modelo en memoria. Ollama mantiene un modelo cargado 5 minutos por defecto; `OLLAMA_KEEP_ALIVE` lo cambia (un valor negativo lo mantiene cargado) y el parámetro de API `keep_alive` tiene prioridad."
          },
          {
            "q": "¿Se puede acelerar la inferencia solo con CPU?",
            "a": "Algo. En llama.cpp, `-t` fija los hilos de CPU para la generación; prueba valores cercanos al número de núcleos físicos. Un modelo más pequeño o una cuantización menor también ayuda. Para chat interactivo con modelos grandes suele hacer falta una GPU."
          },
          {
            "q": "¿Cómo afecta la longitud del contexto a la velocidad?",
            "a": "Un contexto mayor necesita más memoria y más trabajo por solicitud. El contexto por defecto de Ollama depende de la VRAM: 4k por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB ([documentación de Ollama](https://docs.ollama.com/context-length), leída el 2026-12-11). `OLLAMA_CONTEXT_LENGTH` o `num_ctx` lo sustituye; fija uno de los dos explícitamente si importa. Usa solo el contexto que necesita la tarea; consulta [LLM locales de contexto largo](/es/local-llms/long-context-local-llms)."
          },
          {
            "q": "¿Qué es la decodificación especulativa?",
            "a": "Un modelo pequeño de borrador propone tokens y el modelo grande los verifica. llama.cpp la admite con `-md` y modos n-gram sin borrador. Su documentación no da una cifra de aceleración, y el resultado depende de con qué frecuencia aciertan los borradores."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Comparación de motores.",
          "[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) -- Ajuste de hardware.",
          "[LLM locales con varias GPU](/es/local-llms/multi-gpu-local-llms) -- Técnicas de escalado.",
          "[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) -- Memoria y calidad.",
          "[Solucionar errores de LLM local](/es/local-llms/troubleshooting-local-llm-setup) -- GPU no detectada, falta de memoria."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "Ollama. FAQ (Flash Attention, tipo de caché KV, keep-alive, solicitudes paralelas, longitud de contexto). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- leído el 2026-12-11.",
          "llama.cpp. README del servidor (opciones y valores por defecto). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- leído el 2026-12-11.",
          "llama.cpp. Decodificación especulativa. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- leído el 2026-12-11.",
          "vLLM. Optimización y ajuste. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- leído el 2026-12-11.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Hardware & Performance",
    "title": "Como acelerar um LLM local: ajustes que mudam os tokens por segundo",
    "heroImage": "/images/double-local-llm-speed-overview-hero-pt.webp",
    "seoTitle": "Acelerar um LLM local em 2026: Ollama, llama.cpp, vLLM",
    "intro": "Um LLM local fica mais rápido quando o modelo inteiro cabe na GPU, o contexto não é maior que o necessário e o motor combina com o uso: chat para uma pessoa ou muitas requisições em paralelo. Este guia cobre os ajustes documentados por Ollama, llama.cpp e vLLM e como medir o seu próprio ganho. Ele não traz números de aceleração, porque o ganho depende do seu hardware, do modelo e do prompt.",
    "metaDescription": "Acelere um LLM local: veja o offload na GPU, Flash Attention, cache KV quantizado, batching e decodificação especulativa. Opções de Ollama e llama.cpp.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**A velocidade de um LLM local depende principalmente de quatro coisas: o modelo inteiro na GPU, um contexto e um cache KV que caibam na memória, ajustes de batch adequados à carga e um motor feito para ela. Meça os tokens por segundo antes e depois de cada mudança.**",
    "audience": "Engenheiros implantando LLMs locais em ambientes de produção ou empresariais",
    "readTime": "10 min de leitura",
    "educationalLevel": "Advanced",
    "primaryTerm": "otimização de velocidade de LLM local",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "O modelo inteiro está na GPU?",
        "anchor": "#gpu-memory"
      },
      {
        "label": "Quais ajustes de batch importam?",
        "anchor": "#batch-size"
      },
      {
        "label": "Qual motor combina com a sua carga?",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Flash Attention e quantização do cache KV ajudam?",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "A quantização acelera a inferência?",
        "anchor": "#quantization-speed"
      },
      {
        "label": "O que é decodificação especulativa?",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "Como medir uma mudança?",
        "anchor": "#practical-gains"
      },
      {
        "label": "Erros comuns",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "#faq"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Um LLM local roda mais rápido quando o modelo inteiro está na GPU, o contexto e o cache KV cabem na memória e o motor e os ajustes de batch combinam com a carga; meça os tokens por segundo antes e depois de cada mudança."
          },
          {
            "type": "plain-terms",
            "text": "Se um modelo local parece lento, verifique primeiro onde ele roda: um modelo que transborda da GPU para a memória do sistema costuma ficar bem mais lento. Depois, os ajustes úteis dependem de você conversar sozinho ou atender várias pessoas ao mesmo tempo. Mude um ajuste por vez e compare os tokens por segundo."
          }
        ],
        "items": [
          "**Verifique primeiro o offload para a GPU.** `ollama ps` mostra uma coluna Processor, como `100% GPU` ou uma divisão CPU/GPU ([FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Mantenha o contexto tão pequeno quanto a tarefa permitir.** O contexto padrão do Ollama depende da VRAM (4k abaixo de 24 GiB, 32k a partir de 24 GiB, 256k a partir de 48 GiB); um contexto maior exige mais memória.",
          "**Flash Attention e a quantização do cache KV economizam memória,** o que pode manter modelo ou contexto na GPU. O Ollama descreve `q8_0` como cerca de metade da memória de `f16`.",
          "**O batching aumenta o throughput total, não a velocidade de uma requisição isolada.** Ele importa quando várias requisições rodam ao mesmo tempo.",
          "**A decodificação especulativa** do llama.cpp combina um modelo grande com um modelo rascunho pequeno; a documentação do llama.cpp não informa um número de aceleração.",
          "**Meça o seu próprio ganho** com `ollama run <modelo> --verbose` ou `llama-bench`; números de outras máquinas não se transferem."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "O modelo inteiro está na GPU?",
        "content": [
          "**A primeira verificação é se o modelo cabe na memória da GPU, porque um modelo dividido entre GPU e CPU anda no ritmo da parte mais lenta.** No Ollama, `ollama ps` lista o processador de cada modelo carregado: `100% GPU`, `100% CPU` ou uma divisão como `48%/52% CPU/GPU` ([FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "Se o modelo estiver dividido, use um modelo menor, uma quantização mais baixa, um contexto mais curto ou um cache KV quantizado (próximas seções). No llama.cpp, `-ngl` define quantas camadas vão para a VRAM e aceita um número, `auto` ou `all`.",
          "No vLLM, `--gpu-memory-utilization` define a fração da memória da GPU que o motor pode usar para pesos, ativações e cache KV. O padrão depende da plataforma e da versão: a página de otimização atual do vLLM indica 1.0 em CUDA e ROCm com o cache KV extensível e 0.92 nos demais casos; leia a página da sua versão antes de copiar um valor. Deixe folga se outros programas usam a mesma GPU."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "Quais ajustes de batch e paralelismo importam?",
        "content": [
          "**Os ajustes de batch e paralelismo definem quantas requisições são atendidas juntas: aumentam o throughput total para vários usuários, mas não fazem uma requisição isolada terminar antes.** Para uma pessoa conversando sozinha, os padrões costumam ser o melhor ponto de partida.",
          "A tabela traz os padrões e as orientações documentados por cada projeto (documentação lida em 2026-12-11). O vLLM recomenda valores menores de `max_num_batched_tokens` para melhor latência entre tokens e maiores para o tempo até o primeiro token e o throughput; para throughput em GPUs grandes, cita valores acima de 8192."
        ],
        "columns": [
          "Ajuste",
          "Motor",
          "Padrão ou orientação"
        ],
        "rows": [
          {
            "Ajuste": "`-b` / `-ub`",
            "Motor": "servidor llama.cpp",
            "Padrão ou orientação": "2048 / 512"
          },
          {
            "Ajuste": "`-np` (slots do servidor)",
            "Motor": "servidor llama.cpp",
            "Padrão ou orientação": "auto (-1)"
          },
          {
            "Ajuste": "`-cb` batching contínuo",
            "Motor": "servidor llama.cpp",
            "Padrão ou orientação": "ativado"
          },
          {
            "Ajuste": "`OLLAMA_NUM_PARALLEL`",
            "Motor": "Ollama",
            "Padrão ou orientação": "1 na maioria dos backends"
          },
          {
            "Ajuste": "`OLLAMA_MAX_QUEUE`",
            "Motor": "Ollama",
            "Padrão ou orientação": "512 requisições na fila"
          },
          {
            "Ajuste": "`max_num_batched_tokens`",
            "Motor": "vLLM",
            "Padrão ou orientação": "acima de 8192 para throughput"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "Qual motor combina com a sua carga?",
        "content": [
          "**Escolha o motor pela carga e depois ajuste-o; nenhum motor é o mais rápido em todos os casos.** A comparação descreve apenas o que cada projeto documenta e não é um ranking de velocidade."
        ],
        "items": [
          "**vLLM:** feito para atender muitas requisições; a documentação descreve o prefill em blocos (ativado por padrão quando possível) e o artigo do PagedAttention descreve um cache KV gerenciado por páginas ([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). Uso típico: uma API compartilhada em um servidor com GPU.",
          "**llama.cpp:** executa modelos GGUF em CPU, GPU ou ambos e expõe mais opções (`-ngl`, `-fa`, `-ctk`, `-ctv`, `-md`). Uso típico: uma pessoa que quer controlar cada ajuste.",
          "**Ollama:** oferece uma CLI simples e uma API local para executar modelos; seus ajustes de servidor são variáveis de ambiente como `OLLAMA_FLASH_ATTENTION` e `OLLAMA_NUM_PARALLEL`. Uso típico: instalações pessoais e apps locais.",
          "Trocar de motor muda os formatos de modelo (GGUF ou safetensors) e as opções; teste com o seu próprio modelo antes de decidir. Veja [Text-Generation-WebUI vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Flash Attention e quantização do cache KV ajudam?",
        "content": [
          "**Ambos economizam principalmente memória, o que só acelera se com isso o modelo e o contexto permanecem na GPU.** O Ollama usa Flash Attention automaticamente quando o backend e os dispositivos o suportam, e `OLLAMA_FLASH_ATTENTION=1` o força ([FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "`OLLAMA_KV_CACHE_TYPE` quantiza o cache KV quando o Flash Attention está ativo e vale para todos os modelos. O padrão é `f16`. O Ollama descreve `q8_0` como cerca de metade da memória de `f16` com perda de precisão muito pequena, e `q4_0` como cerca de um quarto, com perda de pequena a média que pode aparecer mais em contextos grandes. Modelos com GQA alto, como o Qwen2, podem ser mais afetados.",
          "No llama.cpp, `-fa` aceita `on`, `off` ou `auto` (padrão `auto`), e `-ctk` / `-ctv` definem os tipos do cache K e V (padrão `f16`) ([README do servidor do llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)). `llama-server --help` mostra os tipos que o seu build aceita."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "A quantização acelera a inferência?",
        "content": [
          "**A quantização reduz principalmente a memória de que o modelo precisa; se ela também aumenta os tokens por segundo depende do hardware, então meça.** Um arquivo menor significa menos dados para carregar e mais espaço para contexto e cache KV.",
          "Não presuma que Q4 e Q5 rodam tão rápido quanto FP16 nem que são sempre mais rápidos: nenhuma fonte primária desta página sustenta uma regra geral. Compare duas quantizações do mesmo modelo com `llama-bench` na sua máquina. Contexto: [Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "O que é decodificação especulativa?",
        "content": [
          "**Na decodificação especulativa, um modelo rascunho pequeno propõe tokens que o modelo grande verifica, o que pode acelerar a geração quando os rascunhos costumam estar certos.** A documentação do llama.cpp descreve a aceleração como substancial nesse caso, sem informar um número ([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)).",
          "O llama.cpp suporta modelos rascunho (`-md`), rascunhos específicos de um modelo e modos sem rascunho (n-gram). A mesma página recomenda `ngram-simple` para reescrever código-fonte e `ngram-mod` para iterar sobre texto, modelos de raciocínio e resumos. Com amostragem diferente da gananciosa, a saída pode variar entre implementações e dispositivos.",
          "Os nomes das opções mudaram entre versões (o antigo `--draft-max` foi removido na documentação atual); execute `llama-server --help` para a sua versão."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "Como medir se uma mudança ajudou?",
        "content": [
          "**Mude um ajuste por vez e compare os tokens por segundo com o mesmo prompt, modelo e tamanho de contexto.** Resultados de outras máquinas, inclusive tabelas de benchmark na internet, não se transferem para o seu hardware."
        ],
        "numberedItems": [
          "Feche outros programas pesados de GPU e anote a versão do motor.",
          "Execute a linha de base três vezes com o mesmo prompt e anote a taxa de avaliação.",
          "Mude um ajuste, meça mais três vezes e compare.",
          "Mantenha a mudança só se o ganho for maior que a variação entre execuções e a qualidade da saída for aceitável."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns ao otimizar a velocidade",
        "items": [
          "**Ajustar antes de verificar o offload.** Um modelo dividido entre GPU e CPU é uma causa frequente de saída lenta; rode `ollama ps` primeiro.",
          "**Colocar a utilização de memória da GPU no máximo em uma GPU compartilhada.** Outros programas e a tela também precisam de memória; o vLLM sugere valores abaixo de 1.0 para reservá-la.",
          "**Tratar o tamanho do batch como ajuste de latência.** O batching aumenta o throughput total; uma requisição isolada não termina antes.",
          "**Confiar em números copiados.** Acelerações citadas para outro hardware, modelo ou prompt raramente se repetem na sua máquina.",
          "**Mudar vários ajustes ao mesmo tempo.** Você não saberá qual ajudou ou atrapalhou."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual é a forma mais eficaz de acelerar a inferência de um LLM local?",
            "a": "Verifique primeiro se o modelo inteiro roda na GPU (`ollama ps` no Ollama). Um modelo dividido entre GPU e CPU é uma causa frequente de saída lenta. Depois reduza o contexto, teste Flash Attention e um cache KV quantizado e meça cada mudança com `ollama run <modelo> --verbose` ou `llama-bench`."
          },
          {
            "q": "O processamento em lote melhora a latência de uma requisição isolada?",
            "a": "Não. O batching aumenta o throughput total entre várias requisições. Para uma única requisição, lotes maiores podem aumentar a espera. O vLLM documenta que valores menores de `max_num_batched_tokens` dão melhor latência entre tokens e valores maiores dão melhor tempo até o primeiro token e mais throughput."
          },
          {
            "q": "O vLLM é mais rápido que o Ollama?",
            "a": "Depende da carga. O vLLM documenta recursos para atender muitas requisições, como o prefill em blocos. Para uma pessoa com uma GPU de consumo, a diferença pode ser pequena ou inversa, e esta página não tem medição que diga o contrário. Teste o seu modelo com os dois."
          },
          {
            "q": "A quantização acelera a inferência?",
            "a": "Seu efeito principal é menor uso de memória. Se os tokens por segundo sobem depende do hardware e do motor; compare duas quantizações do mesmo modelo com `llama-bench` em vez de presumir."
          },
          {
            "q": "Qual utilização de memória da GPU devo definir no vLLM?",
            "a": "`--gpu-memory-utilization` define a fração da memória da GPU que o vLLM pode usar. O padrão depende da plataforma e da versão; consulte a documentação da sua versão. Escolha um valor abaixo de 1.0 se outros processos usam a mesma GPU."
          },
          {
            "q": "Por que meu LLM local é lento no primeiro prompt?",
            "a": "A primeira requisição carrega o modelo na memória. O Ollama mantém um modelo carregado por 5 minutos por padrão; `OLLAMA_KEEP_ALIVE` muda isso (um valor negativo o mantém carregado) e o parâmetro de API `keep_alive` tem prioridade."
          },
          {
            "q": "A inferência somente em CPU pode ser acelerada?",
            "a": "Um pouco. No llama.cpp, `-t` define as threads de CPU para a geração; teste valores próximos ao número de núcleos físicos. Um modelo menor ou uma quantização mais baixa também ajuda. Para chat interativo com modelos maiores, geralmente é preciso uma GPU."
          },
          {
            "q": "Como o tamanho do contexto afeta a velocidade?",
            "a": "Um contexto maior exige mais memória e mais trabalho por requisição. O contexto padrão do Ollama depende da VRAM: 4k abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB ([documentação do Ollama](https://docs.ollama.com/context-length), lida em 2026-12-11). `OLLAMA_CONTEXT_LENGTH` ou `num_ctx` o substitui; defina um dos dois explicitamente se isso importar. Use só o contexto de que a tarefa precisa; veja [LLMs locais de contexto longo](/pt/local-llms/long-context-local-llms)."
          },
          {
            "q": "O que é decodificação especulativa?",
            "a": "Um modelo rascunho pequeno propõe tokens e o modelo grande os verifica. O llama.cpp a suporta com `-md` e modos n-gram sem rascunho. A documentação não informa número de aceleração, e o resultado depende de com que frequência os rascunhos acertam."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Comparação de motores.",
          "[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) -- Ajuste de hardware.",
          "[LLMs locais com várias GPUs](/pt/local-llms/multi-gpu-local-llms) -- Técnicas de escala.",
          "[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) -- Memória e qualidade.",
          "[Corrigir erros de LLM local](/pt/local-llms/troubleshooting-local-llm-setup) -- GPU não detectada, falta de memória."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "Ollama. FAQ (Flash Attention, tipo de cache KV, keep-alive, requisições paralelas, tamanho de contexto). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- lido em 2026-12-11.",
          "llama.cpp. README do servidor (opções e padrões). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- lido em 2026-12-11.",
          "llama.cpp. Decodificação especulativa. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- lido em 2026-12-11.",
          "vLLM. Otimização e ajuste. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- lido em 2026-12-11.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "ja": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "ハードウェア＆パフォーマンス",
    "title": "ローカルLLMを高速化する方法：トークン/秒を左右する設定",
    "heroImage": "/images/double-local-llm-speed-overview-hero-ja.webp",
    "seoTitle": "ローカルLLM高速化 2026：Ollama・vLLM",
    "intro": "ローカルLLMは、モデル全体がGPUに載り、コンテキストが必要以上に大きくなく、用途（1人のチャットか多数の並列リクエストか）に合うエンジンを使うと速くなります。このガイドでは、Ollama・llama.cpp・vLLMのドキュメントにある設定と、自分の環境での効果の測り方を説明します。効果はハードウェア・モデル・プロンプトで変わるため、高速化の数値は載せていません。",
    "metaDescription": "ローカルLLMを高速化：GPUオフロードの確認、Flash Attention、KVキャッシュ量子化、バッチ設定、投機的デコード。Ollama・llama.cpp・vLLMの公式ドキュメント記載のオプション。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**ローカルLLMの速度は主に4点で決まります。モデル全体をGPUに載せること、メモリに収まるコンテキストとKVキャッシュ、負荷に合ったバッチ設定、そして用途に合うエンジンです。変更の前後でトークン/秒を測定してください。**",
    "audience": "本番・企業環境でローカルLLMをデプロイするエンジニア",
    "readTime": "10分で読める",
    "educationalLevel": "Advanced",
    "primaryTerm": "ローカルLLM速度最適化",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "モデル全体がGPUに載っていますか",
        "anchor": "#gpu-memory"
      },
      {
        "label": "どのバッチ設定が重要ですか",
        "anchor": "#batch-size"
      },
      {
        "label": "負荷に合うエンジンはどれですか",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Flash AttentionとKVキャッシュ量子化は効きますか",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "量子化は推論を速くしますか",
        "anchor": "#quantization-speed"
      },
      {
        "label": "投機的デコードとは何ですか",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "変更の効果をどう測りますか",
        "anchor": "#practical-gains"
      },
      {
        "label": "よくある間違い",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "関連記事",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ローカルLLMは、モデル全体がGPUに載り、コンテキストとKVキャッシュがメモリに収まり、エンジンとバッチ設定が負荷に合っているときに速くなります。変更の前後でトークン/秒を測定してください。"
          },
          {
            "type": "plain-terms",
            "text": "ローカルモデルが遅いと感じたら、まず動作場所を確認します。GPUからシステムメモリにあふれたモデルは、たいてい大きく遅くなります。その後は、1人で使うのか複数人で同時に使うのかで有効な設定が変わります。設定は1つずつ変更し、トークン/秒を比較してください。"
          }
        ],
        "items": [
          "**まずGPUオフロードを確認します。** `ollama ps` のProcessor列に `100% GPU` やCPU/GPUの割合が表示されます（[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "**コンテキストはタスクに必要な最小限にします。** Ollamaの既定のコンテキストはVRAMで決まります（24 GiB未満は4k、24 GiB以上は32k、48 GiB以上は256k）。大きくするとメモリが増えます。",
          "**Flash AttentionとKVキャッシュ量子化はメモリを節約します。** その結果、モデルやコンテキストをGPUに保てる場合があります。Ollamaは `q8_0` を `f16` の約半分のメモリと説明しています。",
          "**バッチ処理は全体のスループットを上げますが、1リクエストの速度は上げません。** 複数リクエストが同時に動く場合に有効です。",
          "**投機的デコード**（llama.cpp）は大きなモデルと小さなドラフトモデルを組み合わせます。llama.cppのドキュメントに高速化の数値はありません。",
          "**自分の環境で効果を測ります。** `ollama run <モデル> --verbose` か `llama-bench` を使います。他のマシンの数値は当てはまりません。"
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "モデル全体がGPUに載っていますか",
        "content": [
          "**最初に、モデルがGPUメモリに収まるかを確認します。GPUとCPUに分割されたモデルは、遅い側の速度で動くためです。** Ollamaでは `ollama ps` が読み込み済みモデルごとにProcessorを表示します。`100% GPU`、`100% CPU`、または `48%/52% CPU/GPU` のような分割です（[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "分割されている場合は、小さいモデル、低い量子化、短いコンテキスト、量子化したKVキャッシュを試します（次のセクション）。llama.cppでは `-ngl` でVRAMに置く層数を指定し、数値・`auto`・`all` を使えます。",
          "vLLMでは `--gpu-memory-utilization` で、重み・活性化・KVキャッシュに使えるGPUメモリの割合を指定します。既定値はプラットフォームとバージョンで異なります。現在のvLLM最適化ページでは、CUDAとROCmで拡張可能なKVキャッシュ使用時に1.0、それ以外で0.92とされています。値をコピーする前に、お使いのバージョンのページを確認してください。同じGPUを他のプログラムが使う場合は余裕を残します。"
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "どのバッチ・並列設定が重要ですか",
        "content": [
          "**バッチ・並列設定は、いくつのリクエストをまとめて処理するかを決めます。複数ユーザー向けの全体スループットは上がりますが、1リクエストが早く終わるわけではありません。** 1人でチャットする場合は、既定値から始めるのが通常は適切です。",
          "表は各プロジェクトのドキュメントにある既定値と推奨です（2026-12-11 確認）。vLLMは、トークン間レイテンシを重視するなら `max_num_batched_tokens` を小さく、最初のトークンまでの時間とスループットを重視するなら大きくするよう案内し、大型GPUでのスループットには8192超の値を挙げています。"
        ],
        "columns": [
          "設定",
          "エンジン",
          "既定値・目安"
        ],
        "rows": [
          {
            "設定": "`-b` / `-ub`",
            "エンジン": "llama.cppサーバー",
            "既定値・目安": "2048 / 512"
          },
          {
            "設定": "`-np`（サーバースロット）",
            "エンジン": "llama.cppサーバー",
            "既定値・目安": "auto (-1)"
          },
          {
            "設定": "`-cb` 連続バッチ処理",
            "エンジン": "llama.cppサーバー",
            "既定値・目安": "有効"
          },
          {
            "設定": "`OLLAMA_NUM_PARALLEL`",
            "エンジン": "Ollama",
            "既定値・目安": "多くのバックエンドで1"
          },
          {
            "設定": "`OLLAMA_MAX_QUEUE`",
            "エンジン": "Ollama",
            "既定値・目安": "待機512件"
          },
          {
            "設定": "`max_num_batched_tokens`",
            "エンジン": "vLLM",
            "既定値・目安": "スループット重視は8192超"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "負荷に合うエンジンはどれですか",
        "content": [
          "**エンジンは負荷で選び、そのうえで調整します。あらゆる場合に最速のエンジンはありません。** 以下は各プロジェクトが文書化している内容の説明で、速度ランキングではありません。"
        ],
        "items": [
          "**vLLM：** 多数のリクエストを処理する用途向け。ドキュメントにはチャンク化プレフィル（可能な場合は既定で有効）、PagedAttention論文にはページ単位のKVキャッシュ管理の説明があります（[Kwon et al., 2023](https://arxiv.org/abs/2309.06180)）。典型的な用途：GPUサーバー上の共有API。",
          "**llama.cpp：** GGUFモデルをCPU・GPU・両方で実行でき、オプションが最も豊富です（`-ngl`、`-fa`、`-ctk`、`-ctv`、`-md`）。典型的な用途：全設定を自分で制御したい個人。",
          "**Ollama：** モデル実行用のシンプルなCLIとローカルAPIを提供します。サーバー設定は `OLLAMA_FLASH_ATTENTION`、`OLLAMA_NUM_PARALLEL` などの環境変数です。典型的な用途：個人の環境とローカルアプリ。",
          "エンジンを変えるとモデル形式（GGUFかsafetensors）とオプションが変わるため、決める前に自分のモデルで試してください。[Text-Generation-WebUI vs vLLM vs llama.cpp](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) も参照してください。"
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Flash AttentionとKVキャッシュ量子化は効きますか",
        "content": [
          "**どちらも主にメモリを節約します。速度向上につながるのは、それでモデルとコンテキストがGPUに収まる場合だけです。** OllamaはバックエンドとデバイスがFlash Attentionに対応していれば自動で使い、`OLLAMA_FLASH_ATTENTION=1` で強制できます（[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "`OLLAMA_KV_CACHE_TYPE` はFlash Attentionが有効なときにKVキャッシュを量子化し、全モデルに適用されます。既定は `f16` です。Ollamaは `q8_0` を `f16` の約半分のメモリで精度低下はごく小さい、`q4_0` を約4分の1で精度低下は小〜中程度（大きなコンテキストで目立つ場合あり）と説明しています。GQA数が多いモデル（Qwen2など）は影響が大きい場合があります。",
          "llama.cppでは `-fa` が `on`・`off`・`auto`（既定 `auto`）、`-ctk` / `-ctv` がK・Vキャッシュの型（既定 `f16`）を指定します（[llama.cppサーバーREADME](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)）。ビルドが受け付ける型は `llama-server --help` で確認します。"
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "量子化は推論を速くしますか",
        "content": [
          "**量子化は主にモデルに必要なメモリを減らします。トークン/秒も上がるかはハードウェア次第なので、測定してください。** ファイルが小さいと読み込むデータが減り、コンテキストとKVキャッシュに使える余地が増えます。",
          "Q4やQ5がFP16と同じ速度、または常に速いと決めつけないでください。このページの一次情報には一般則を裏付けるものがありません。同じモデルの2つの量子化を、自分のマシンで `llama-bench` により比較します。背景：[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)。"
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "投機的デコードとは何ですか",
        "content": [
          "**投機的デコードでは、小さなドラフトモデルがトークンを提案し、大きなターゲットモデルが検証します。ドラフトが当たることが多いと、生成が速くなる場合があります。** llama.cppのドキュメントはその場合の高速化を substantial（大きい）としていますが、数値は示していません（[speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)）。",
          "llama.cppはドラフトモデル（`-md`）、モデル固有のドラフト、ドラフトモデル不要のn-gramモードに対応します。同ページは、ソースコードの書き換えには `ngram-simple`、テキストの反復・推論モデル・要約には `ngram-mod` を推奨しています。貪欲サンプリング以外では、実装やデバイスによって出力が異なる場合があります。",
          "オプション名はバージョン間で変わっています（旧 `--draft-max` は現行ドキュメントで削除）。お使いのバージョンでは `llama-server --help` を確認してください。"
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "変更の効果をどう測りますか",
        "content": [
          "**設定は1つずつ変更し、同じプロンプト・モデル・コンテキスト長でトークン/秒を比較します。** 他のマシンの結果は、ネット上のベンチマーク表も含め、お使いのハードウェアには当てはまりません。"
        ],
        "numberedItems": [
          "GPUを使う他のプログラムを閉じ、エンジンのバージョンを記録します。",
          "同じプロンプトでベースラインを3回実行し、eval rateを記録します。",
          "設定を1つ変えて3回測り直し、比較します。",
          "効果が実行間のばらつきより大きく、出力品質が許容できる場合だけ変更を残します。"
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "高速化でよくある間違い",
        "items": [
          "**オフロードを確認する前に調整する。** GPUとCPUに分割されたモデルは、遅さのよくある原因の一つです。まず `ollama ps` を実行します。",
          "**共有GPUでメモリ使用率を最大にする。** 他のプログラムや画面表示にもメモリが必要です。vLLMは確保のため1.0未満の値を挙げています。",
          "**バッチサイズをレイテンシ設定と考える。** バッチ処理は全体のスループットを上げます。1リクエストが早く終わるわけではありません。",
          "**コピーした数値を信じる。** 他のハードウェア・モデル・プロンプトの高速化率は、自分の環境ではまず再現しません。",
          "**複数の設定を同時に変える。** どれが効いた（悪化させた）のか分かりません。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ローカルLLMの推論を速くする最も効果的な方法は何ですか。",
            "a": "まずモデル全体がGPUで動いているか確認します（Ollamaでは `ollama ps`）。GPUとCPUに分割されたモデルは、遅さのよくある原因の一つです。その後、コンテキストを減らし、Flash Attentionと量子化KVキャッシュを試し、各変更を `ollama run <モデル> --verbose` か `llama-bench` で測定します。"
          },
          {
            "q": "バッチ処理は1リクエストのレイテンシを改善しますか。",
            "a": "いいえ。バッチ処理は複数リクエスト全体のスループットを上げます。1リクエストでは、大きなバッチで待ち時間が増える場合があります。vLLMは、`max_num_batched_tokens` が小さいほどトークン間レイテンシが良く、大きいほど最初のトークンまでの時間とスループットが良いと文書化しています。"
          },
          {
            "q": "vLLMはOllamaより速いですか。",
            "a": "負荷によります。vLLMはチャンク化プレフィルなど、多数のリクエストを処理する機能を文書化しています。コンシューマーGPUで1人が使う場合、差は小さいか逆になることもあり、このページにはそれを覆す測定結果はありません。自分のモデルで両方を試してください。"
          },
          {
            "q": "量子化は推論を速くしますか。",
            "a": "主な効果はメモリ削減です。トークン/秒が上がるかはハードウェアとエンジン次第なので、想定せず、同じモデルの2つの量子化を `llama-bench` で比較してください。"
          },
          {
            "q": "vLLMではGPUメモリ使用率をいくつにすべきですか。",
            "a": "`--gpu-memory-utilization` はvLLMが使えるGPUメモリの割合です。既定値はプラットフォームとバージョンで異なるため、お使いのバージョンのドキュメントを確認してください。他のプロセスが同じGPUを使う場合は1.0未満にします。"
          },
          {
            "q": "最初のプロンプトだけ遅いのはなぜですか。",
            "a": "最初のリクエストでモデルをメモリに読み込むためです。Ollamaは既定でモデルを5分間読み込んだままにします。`OLLAMA_KEEP_ALIVE` で変更でき（負の値で常駐）、APIの `keep_alive` パラメータが優先されます。"
          },
          {
            "q": "CPUのみの推論は速くできますか。",
            "a": "多少は可能です。llama.cppでは `-t` で生成時のCPUスレッド数を指定します。物理コア数付近の値を試してください。小さいモデルや低い量子化も有効です。大きなモデルの対話的チャットには、通常GPUが必要です。"
          },
          {
            "q": "コンテキスト長は速度にどう影響しますか。",
            "a": "コンテキストが大きいと、リクエストごとにメモリと処理が増えます。Ollamaの既定のコンテキストはVRAMで決まります。24 GiB未満は4k、24 GiB以上は32k、48 GiB以上は256kです（[Ollamaドキュメント](https://docs.ollama.com/context-length)、2026-12-11確認）。`OLLAMA_CONTEXT_LENGTH` または `num_ctx` で上書きでき、重要な場合はどちらかを明示的に設定してください。必要な分だけ使ってください。[長いコンテキストのローカルLLM](/ja/local-llms/long-context-local-llms)も参照してください。"
          },
          {
            "q": "投機的デコードとは何ですか。",
            "a": "小さなドラフトモデルがトークンを提案し、大きなモデルが検証します。llama.cppは `-md` とドラフト不要のn-gramモードで対応しています。ドキュメントに高速化の数値はなく、結果はドラフトが当たる頻度に依存します。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- エンジン比較。",
          "[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) -- ハードウェアの調整。",
          "[マルチGPUのローカルLLM](/ja/local-llms/multi-gpu-local-llms) -- スケーリング手法。",
          "[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) -- メモリと品質。",
          "[ローカルLLMエラーの解決](/ja/local-llms/troubleshooting-local-llm-setup) -- GPU未検出、メモリ不足。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "Ollama. FAQ（Flash Attention、KVキャッシュ型、keep-alive、並列リクエスト、コンテキスト長）。[github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- 2026-12-11 確認。",
          "llama.cpp. サーバーREADME（オプションと既定値）。[github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- 2026-12-11 確認。",
          "llama.cpp. 投機的デコード。[github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- 2026-12-11 確認。",
          "vLLM. 最適化とチューニング。[docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- 2026-12-11 確認。",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "zh": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "硬件与性能",
    "title": "如何加速本地LLM：影响每秒token数的设置",
    "heroImage": "/images/double-local-llm-speed-overview-hero-zh.webp",
    "seoTitle": "本地LLM加速指南 2026：Ollama、vLLM",
    "intro": "当整个模型都在GPU上、上下文不超过实际需要、并且推理引擎与使用场景（单人聊天或大量并发请求）相匹配时，本地LLM会更快。本指南介绍Ollama、llama.cpp和vLLM文档中记载的设置，以及如何测量自己的提速效果。文中不给出任何提速数字，因为效果取决于你的硬件、模型和提示词。",
    "metaDescription": "加速本地LLM：检查GPU卸载、Flash Attention、KV缓存量化、批处理设置、推测解码。Ollama、llama.cpp、vLLM文档中的参数。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**本地LLM的速度主要取决于四点：整个模型在GPU上、上下文和KV缓存能放进内存、批处理设置与负载匹配、引擎适合该负载。每次改动前后都要测量每秒token数。**",
    "audience": "在生产或企业环境中部署本地LLM的工程师",
    "readTime": "阅读约10分钟",
    "educationalLevel": "Advanced",
    "primaryTerm": "本地LLM速度优化",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "整个模型都在GPU上吗？",
        "anchor": "#gpu-memory"
      },
      {
        "label": "哪些批处理设置重要？",
        "anchor": "#batch-size"
      },
      {
        "label": "哪种引擎适合你的负载？",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Flash Attention和KV缓存量化有帮助吗？",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "量化能加快推理吗？",
        "anchor": "#quantization-speed"
      },
      {
        "label": "什么是推测解码？",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "如何测量改动的效果？",
        "anchor": "#practical-gains"
      },
      {
        "label": "常见错误",
        "anchor": "#common-mistakes"
      },
      {
        "label": "常见问题",
        "anchor": "#faq"
      },
      {
        "label": "相关阅读",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "当整个模型在GPU上、上下文和KV缓存能放进内存、引擎和批处理设置与负载匹配时，本地LLM运行更快；每次改动前后都要测量每秒token数。"
          },
          {
            "type": "plain-terms",
            "text": "如果本地模型感觉很慢，先检查它在哪里运行：模型从GPU溢出到系统内存时，通常会慢很多。之后哪些设置有用，取决于你是自己聊天还是同时服务多人。每次只改一个设置，并比较每秒token数。"
          }
        ],
        "items": [
          "**先检查GPU卸载。** `ollama ps` 的Processor列会显示 `100% GPU` 或CPU/GPU的分配比例（[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "**上下文只设为任务所需的大小。** Ollama的默认上下文取决于显存（低于24 GiB为4k，24 GiB起为32k，48 GiB起为256k）；上下文越大，占用内存越多。",
          "**Flash Attention和KV缓存量化可节省内存，** 从而可能让模型或上下文留在GPU上。Ollama称 `q8_0` 约为 `f16` 一半的内存。",
          "**批处理提高总吞吐量，而不是单个请求的速度。** 多个请求同时运行时才有意义。",
          "**推测解码**（llama.cpp）把大模型与小的草稿模型配合使用；llama.cpp文档没有给出提速数字。",
          "**测量你自己的提速效果：** 使用 `ollama run <模型> --verbose` 或 `llama-bench`；其他机器上的数字无法直接套用。"
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "整个模型都在GPU上吗？",
        "content": [
          "**首先检查模型能否放进GPU显存，因为被拆分到GPU和CPU的模型会按较慢一方的速度运行。** 在Ollama中，`ollama ps` 会列出每个已加载模型的处理器：`100% GPU`、`100% CPU`，或类似 `48%/52% CPU/GPU` 的拆分（[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "如果模型被拆分，可以改用更小的模型、更低的量化、更短的上下文或量化的KV缓存（见后续章节）。在llama.cpp中，`-ngl` 设置放入显存的层数，可取数字、`auto` 或 `all`。",
          "在vLLM中，`--gpu-memory-utilization` 设置引擎可用于权重、激活和KV缓存的GPU显存比例。默认值因平台和版本而异：当前vLLM优化页面写明，CUDA和ROCm在使用可扩展KV缓存时为1.0，其他情况为0.92；复制数值前请阅读你所用版本的页面。如果其他程序也使用同一块GPU，请留出余量。"
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "哪些批处理和并行设置重要？",
        "content": [
          "**批处理和并行设置决定同时处理多少请求：它们提高多用户场景的总吞吐量，但不会让单个请求更早完成。** 对于一个人聊天，默认值通常是合适的起点。",
          "下表列出各项目文档中的默认值和建议（文档阅读于2026-12-11）。vLLM建议：较小的 `max_num_batched_tokens` 带来更好的token间延迟，较大的值带来更好的首token时间和吞吐量；在大型GPU上追求吞吐量时，它提到高于8192的值。"
        ],
        "columns": [
          "设置",
          "引擎",
          "默认值或建议"
        ],
        "rows": [
          {
            "设置": "`-b` / `-ub`",
            "引擎": "llama.cpp服务器",
            "默认值或建议": "2048 / 512"
          },
          {
            "设置": "`-np`（服务器槽位）",
            "引擎": "llama.cpp服务器",
            "默认值或建议": "auto (-1)"
          },
          {
            "设置": "`-cb` 连续批处理",
            "引擎": "llama.cpp服务器",
            "默认值或建议": "已启用"
          },
          {
            "设置": "`OLLAMA_NUM_PARALLEL`",
            "引擎": "Ollama",
            "默认值或建议": "多数后端为1"
          },
          {
            "设置": "`OLLAMA_MAX_QUEUE`",
            "引擎": "Ollama",
            "默认值或建议": "512个排队请求"
          },
          {
            "设置": "`max_num_batched_tokens`",
            "引擎": "vLLM",
            "默认值或建议": "追求吞吐量时高于8192"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "哪种引擎适合你的负载？",
        "content": [
          "**根据负载选择引擎，然后再调优；没有哪种引擎在所有情况下都最快。** 下面只描述各项目文档中记载的内容，不是速度排名。"
        ],
        "items": [
          "**vLLM：** 面向同时处理大量请求；文档介绍了分块预填充（在可能时默认启用），PagedAttention论文介绍了按页管理的KV缓存（[Kwon et al., 2023](https://arxiv.org/abs/2309.06180)）。典型用途：GPU服务器上多人共用的API。",
          "**llama.cpp：** 可在CPU、GPU或两者上运行GGUF模型，开放的参数最多（`-ngl`、`-fa`、`-ctk`、`-ctv`、`-md`）。典型用途：想自行控制每项设置的个人用户。",
          "**Ollama：** 提供简单的命令行和本地API来运行模型；服务器设置是环境变量，如 `OLLAMA_FLASH_ATTENTION` 和 `OLLAMA_NUM_PARALLEL`。典型用途：个人环境和本地应用。",
          "更换引擎会改变模型格式（GGUF或safetensors）和参数，所以决定前请用自己的模型测试。参见 [Text-Generation-WebUI vs vLLM vs llama.cpp](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)。"
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Flash Attention和KV缓存量化有帮助吗？",
        "content": [
          "**两者主要是节省内存；只有当这让模型和上下文留在GPU上时，才会带来提速。** 当后端和设备支持时，Ollama会自动使用Flash Attention，`OLLAMA_FLASH_ATTENTION=1` 可强制开启（[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "`OLLAMA_KV_CACHE_TYPE` 在启用Flash Attention时量化KV缓存，并作用于所有模型，默认为 `f16`。Ollama称 `q8_0` 约为 `f16` 一半的内存、精度损失很小；`q4_0` 约为四分之一、精度损失为小到中等，在大上下文下可能更明显。GQA数较高的模型（如Qwen2）可能受影响更大。",
          "在llama.cpp中，`-fa` 接受 `on`、`off` 或 `auto`（默认 `auto`），`-ctk` / `-ctv` 设置K和V缓存的类型（默认 `f16`）（[llama.cpp服务器README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)）。你的构建支持哪些缓存类型，请用 `llama-server --help` 查看。"
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "量化能加快推理吗？",
        "content": [
          "**量化主要减少模型所需的内存；每秒token数是否也会提高取决于硬件，所以请实测。** 文件更小意味着要加载的数据更少，并为上下文和KV缓存留出更多空间。",
          "不要假定Q4和Q5与FP16一样快，也不要假定它们总是更快：本页的任何一手来源都不支持这样的一般规律。请在自己的机器上用 `llama-bench` 比较同一模型的两种量化。背景：[LLM量化详解](/zh/local-llms/llm-quantization-explained)。"
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "什么是推测解码？",
        "content": [
          "**推测解码由小的草稿模型提出token，再由大的目标模型验证；当草稿经常正确时，可以加快生成速度。** llama.cpp文档称这种情况下提速显著（substantial），但没有给出数字（[speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)）。",
          "llama.cpp支持草稿模型（`-md`）、特定模型专用草稿，以及无需草稿模型的n-gram模式。同一页建议：改写源代码用 `ngram-simple`，迭代文本、推理模型和摘要用 `ngram-mod`。使用贪心以外的采样时，不同实现和设备上的输出可能不同。",
          "参数名称在不同版本间有变化（旧的 `--draft-max` 在当前文档中已移除）；请对你的版本运行 `llama-server --help`。"
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "如何测量改动是否有效？",
        "content": [
          "**每次只改一个设置，并在相同提示词、模型和上下文长度下比较每秒token数。** 其他机器上的结果（包括网上的基准表）无法套用到你的硬件上。"
        ],
        "numberedItems": [
          "关闭其他占用GPU的程序，并记录引擎版本。",
          "用同一提示词运行基线三次，记录eval rate。",
          "改动一个设置，再测三次并比较。",
          "只有当提升大于多次运行之间的波动、且输出质量可接受时，才保留该改动。"
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "加速时的常见错误",
        "items": [
          "**没检查卸载就开始调优。** 模型被拆分到GPU和CPU是输出慢的一个常见原因；先运行 `ollama ps`。",
          "**在共用GPU上把显存利用率设到最大。** 其他程序和显示也需要显存；vLLM建议使用低于1.0的值来预留。",
          "**把批大小当作延迟设置。** 批处理提高总吞吐量；单个请求不会更早完成。",
          "**轻信复制来的数字。** 针对其他硬件、模型或提示词的提速数字，很少能在你的机器上复现。",
          "**同时改多个设置。** 你无法知道哪个有帮助或有副作用。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "加速本地LLM推理最有效的方法是什么？",
            "a": "先检查整个模型是否在GPU上运行（Ollama中用 `ollama ps`）。模型被拆分到GPU和CPU是输出慢的一个常见原因。之后缩小上下文，尝试Flash Attention和量化KV缓存，并用 `ollama run <模型> --verbose` 或 `llama-bench` 测量每项改动。"
          },
          {
            "q": "批处理能改善单个请求的延迟吗？",
            "a": "不能。批处理提高多个请求的总吞吐量。对单个请求，更大的批次可能增加等待时间。vLLM文档指出：较小的 `max_num_batched_tokens` 带来更好的token间延迟，较大的值带来更好的首token时间和吞吐量。"
          },
          {
            "q": "vLLM比Ollama快吗？",
            "a": "取决于负载。vLLM文档记载了面向大量请求的功能，如分块预填充。对于消费级GPU上的单个用户，差距可能很小甚至相反，本页没有相反的测量数据。请用你的模型分别测试两者。"
          },
          {
            "q": "量化能加快推理吗？",
            "a": "它的主要作用是降低内存占用。每秒token数是否提高取决于硬件和引擎；请用 `llama-bench` 比较同一模型的两种量化，而不是想当然。"
          },
          {
            "q": "在vLLM中应把GPU显存利用率设为多少？",
            "a": "`--gpu-memory-utilization` 设置vLLM可使用的GPU显存比例。默认值因平台和版本而异，请查看你所用版本的文档。如果其他进程也使用同一块GPU，请设为低于1.0的值。"
          },
          {
            "q": "为什么第一次提示词时本地LLM很慢？",
            "a": "第一次请求要把模型加载到内存。Ollama默认让模型保持加载5分钟；`OLLAMA_KEEP_ALIVE` 可修改（负值表示一直保持加载），API的 `keep_alive` 参数优先。"
          },
          {
            "q": "纯CPU推理能加速吗？",
            "a": "能小幅改善。在llama.cpp中，`-t` 设置生成时使用的CPU线程数，可尝试接近物理核心数的值。更小的模型或更低的量化也有帮助。对于较大模型的交互式聊天，通常需要GPU。"
          },
          {
            "q": "上下文长度如何影响速度？",
            "a": "上下文越大，每个请求需要的内存和计算越多。Ollama的默认上下文取决于显存：低于24 GiB为4k，24 GiB起为32k，48 GiB起为256k（[Ollama文档](https://docs.ollama.com/context-length)，2026-12-11查阅）。可用 `OLLAMA_CONTEXT_LENGTH` 或 `num_ctx` 覆盖；如有影响，请显式设置其中之一。只使用任务需要的上下文，另见[长上下文本地LLM](/zh/local-llms/long-context-local-llms)。"
          },
          {
            "q": "什么是推测解码？",
            "a": "小的草稿模型提出token，大模型进行验证。llama.cpp通过 `-md` 以及无需草稿模型的n-gram模式支持它。文档没有给出提速数字，结果取决于草稿的命中频率。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- 引擎对比。",
          "[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) -- 硬件调优。",
          "[多GPU本地LLM](/zh/local-llms/multi-gpu-local-llms) -- 扩展技术。",
          "[LLM量化详解](/zh/local-llms/llm-quantization-explained) -- 内存与质量。",
          "[修复本地LLM错误](/zh/local-llms/troubleshooting-local-llm-setup) -- GPU未检测到、内存不足。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "Ollama. FAQ（Flash Attention、KV缓存类型、keep-alive、并行请求、上下文长度）。[github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- 阅读于2026-12-11。",
          "llama.cpp. 服务器README（参数和默认值）。[github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- 阅读于2026-12-11。",
          "llama.cpp. 推测解码。[github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- 阅读于2026-12-11。",
          "vLLM. 优化与调优。[docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- 阅读于2026-12-11。",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Hardware & Performance",
    "title": "كيف تسرّع نموذج LLM محليًا: إعدادات تغيّر عدد الرموز في الثانية",
    "heroImage": "/images/double-local-llm-speed-overview-hero-ar.webp",
    "seoTitle": "تسريع LLM المحلي 2026: Ollama وllama.cpp وvLLM",
    "intro": "يصبح نموذج LLM المحلي أسرع عندما يكون النموذج كاملًا على وحدة GPU، ولا يزيد السياق عن الحاجة، ويناسب المحرّك طريقة الاستخدام: محادثة لشخص واحد أو طلبات متوازية كثيرة. يشرح هذا الدليل الإعدادات الموثّقة في Ollama وllama.cpp وvLLM وكيفية قياس مكسبك بنفسك. لا يذكر أي أرقام للتسريع، لأن المكسب يتوقف على جهازك ونموذجك والـ prompt.",
    "metaDescription": "تسريع LLM المحلي: افحص نقل الطبقات إلى GPU وFlash Attention وتكميم ذاكرة KV وإعدادات الدفعات والفك التخميني. خيارات موثّقة في Ollama وllama.cpp وvLLM.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**تعتمد سرعة LLM المحلي أساسًا على أربعة أمور: النموذج كاملًا على GPU، وسياق وذاكرة KV تتسعان في الذاكرة، وإعدادات دفعات تناسب الحِمل، ومحرّك مصمم له. قِس الرموز في الثانية قبل كل تغيير وبعده.**",
    "audience": "المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات",
    "readTime": "10 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "primaryTerm": "تحسين سرعة LLM المحلي",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "هل النموذج كاملًا على GPU؟",
        "anchor": "#gpu-memory"
      },
      {
        "label": "أي إعدادات الدفعات تهم؟",
        "anchor": "#batch-size"
      },
      {
        "label": "أي محرّك يناسب حِملك؟",
        "anchor": "#engine-tuning"
      },
      {
        "label": "هل تساعد Flash Attention وتكميم ذاكرة KV؟",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "هل يسرّع التكميم الاستدلال؟",
        "anchor": "#quantization-speed"
      },
      {
        "label": "ما الفك التخميني؟",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "كيف تقيس أثر التغيير؟",
        "anchor": "#practical-gains"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "#common-mistakes"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "#faq"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يعمل LLM المحلي أسرع عندما يكون النموذج كاملًا على GPU وتتسع الذاكرة للسياق وذاكرة KV ويناسب المحرّك وإعدادات الدفعات الحِمل؛ قِس الرموز في الثانية قبل كل تغيير وبعده."
          },
          {
            "type": "plain-terms",
            "text": "إذا بدا النموذج المحلي بطيئًا فافحص أولًا أين يعمل: النموذج الذي يفيض من GPU إلى ذاكرة النظام يكون عادةً أبطأ بكثير. بعد ذلك تعتمد الإعدادات المفيدة على ما إذا كنت تتحدث وحدك أو تخدم عدة أشخاص معًا. غيّر إعدادًا واحدًا في كل مرة وقارن الرموز في الثانية."
          }
        ],
        "items": [
          "**افحص نقل الطبقات إلى GPU أولًا.** يعرض `ollama ps` عمود Processor مثل `100% GPU` أو توزيعًا بين CPU وGPU ([الأسئلة الشائعة لـ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**أبقِ السياق بأصغر حجم تسمح به المهمة.** يعتمد السياق الافتراضي في Ollama على VRAM (4k تحت 24 GiB، و32k من 24 GiB، و256k من 48 GiB)، والسياق الأكبر يحتاج ذاكرة أكثر.",
          "**يوفّر Flash Attention وتكميم ذاكرة KV الذاكرة،** وقد يبقي ذلك النموذج أو السياق على GPU. يصف Ollama النوع `q8_0` بأنه نحو نصف ذاكرة `f16`.",
          "**تزيد الدفعات الإنتاجية الكلية، لا سرعة طلب واحد.** وتهم عند تشغيل عدة طلبات معًا.",
          "**الفك التخميني** في llama.cpp يقرن نموذجًا كبيرًا بنموذج مسودة صغير؛ ولا تذكر وثائق llama.cpp رقمًا للتسريع.",
          "**قِس مكسبك بنفسك** باستخدام `ollama run <النموذج> --verbose` أو `llama-bench`؛ فأرقام الأجهزة الأخرى لا تنطبق عليك."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "هل النموذج كاملًا على GPU؟",
        "content": [
          "**الفحص الأول هو هل يتسع النموذج في ذاكرة GPU، لأن النموذج المقسّم بين GPU وCPU يسير بسرعة الجزء الأبطأ.** في Ollama يعرض `ollama ps` معالج كل نموذج محمّل: `100% GPU` أو `100% CPU` أو توزيعًا مثل `48%/52% CPU/GPU` ([الأسئلة الشائعة لـ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "إذا كان النموذج مقسّمًا فاستخدم نموذجًا أصغر أو تكميمًا أقل أو سياقًا أقصر أو ذاكرة KV مكمّمة (الأقسام التالية). في llama.cpp يحدد `-ngl` عدد الطبقات في VRAM ويقبل رقمًا أو `auto` أو `all`.",
          "في vLLM يحدد `--gpu-memory-utilization` نسبة ذاكرة GPU التي يستخدمها المحرّك للأوزان والتنشيطات وذاكرة KV. القيمة الافتراضية تعتمد على المنصة والإصدار: تذكر صفحة التحسين الحالية في vLLM القيمة 1.0 على CUDA وROCm مع ذاكرة KV القابلة للتوسع و0.92 في الحالات الأخرى، فاقرأ صفحة إصدارك قبل نسخ قيمة. اترك هامشًا إذا كانت برامج أخرى تستخدم GPU نفسها."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "أي إعدادات الدفعات والتوازي تهم؟",
        "content": [
          "**تحدد إعدادات الدفعات والتوازي عدد الطلبات التي تُخدَم معًا: فهي ترفع الإنتاجية الكلية لعدة مستخدمين لكنها لا تجعل طلبًا واحدًا ينتهي أبكر.** وبالنسبة لشخص واحد يتحدث، تكون القيم الافتراضية عادةً نقطة البداية المناسبة.",
          "يعرض الجدول القيم الافتراضية والتوجيهات الموثّقة لدى كل مشروع (قُرئت الوثائق في 2026-12-11). يوصي vLLM بقيم أصغر لـ `max_num_batched_tokens` لتحسين التأخير بين الرموز وبقيم أكبر لزمن الرمز الأول والإنتاجية، ويذكر قيمًا فوق 8192 للإنتاجية على وحدات GPU الكبيرة."
        ],
        "columns": [
          "الإعداد",
          "المحرّك",
          "الافتراضي أو التوجيه"
        ],
        "rows": [
          {
            "الإعداد": "`-b` / `-ub`",
            "المحرّك": "خادم llama.cpp",
            "الافتراضي أو التوجيه": "2048 / 512"
          },
          {
            "الإعداد": "`-np` (فتحات الخادم)",
            "المحرّك": "خادم llama.cpp",
            "الافتراضي أو التوجيه": "auto (-1)"
          },
          {
            "الإعداد": "`-cb` الدفعات المستمرة",
            "المحرّك": "خادم llama.cpp",
            "الافتراضي أو التوجيه": "مفعّل"
          },
          {
            "الإعداد": "`OLLAMA_NUM_PARALLEL`",
            "المحرّك": "Ollama",
            "الافتراضي أو التوجيه": "1 في معظم الواجهات الخلفية"
          },
          {
            "الإعداد": "`OLLAMA_MAX_QUEUE`",
            "المحرّك": "Ollama",
            "الافتراضي أو التوجيه": "512 طلبًا في الانتظار"
          },
          {
            "الإعداد": "`max_num_batched_tokens`",
            "المحرّك": "vLLM",
            "الافتراضي أو التوجيه": "فوق 8192 للإنتاجية"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "أي محرّك يناسب حِملك؟",
        "content": [
          "**اختر المحرّك حسب الحِمل ثم اضبطه؛ لا يوجد محرّك هو الأسرع في كل الحالات.** المقارنة أدناه تصف فقط ما يوثّقه كل مشروع، وليست ترتيبًا للسرعة."
        ],
        "items": [
          "**vLLM:** مصمم لخدمة طلبات كثيرة؛ تصف وثائقه الملء المسبق المجزّأ (مفعّل افتراضيًا متى أمكن) وتصف ورقة PagedAttention ذاكرة KV المُدارة بصفحات ([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). الاستخدام المعتاد: واجهة API مشتركة على خادم GPU.",
          "**llama.cpp:** يشغّل نماذج GGUF على CPU أو GPU أو كليهما ويوفّر أكثر الخيارات (`-ngl` و`-fa` و`-ctk` و`-ctv` و`-md`). الاستخدام المعتاد: شخص يريد التحكم في كل إعداد.",
          "**Ollama:** يوفّر واجهة أوامر بسيطة وAPI محلية لتشغيل النماذج؛ وإعدادات خادمه متغيرات بيئة مثل `OLLAMA_FLASH_ATTENTION` و`OLLAMA_NUM_PARALLEL`. الاستخدام المعتاد: الإعدادات الشخصية والتطبيقات المحلية.",
          "تبديل المحرّك يغيّر صيغ النماذج (GGUF أو safetensors) والخيارات، فاختبر بنموذجك قبل أن تلتزم. راجع [Text-Generation-WebUI vs vLLM vs llama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "هل تساعد Flash Attention وتكميم ذاكرة KV؟",
        "content": [
          "**كلاهما يوفّر الذاكرة أساسًا، ولا يسرّع إلا إذا أبقى ذلك النموذج والسياق على GPU.** يستخدم Ollama خاصية Flash Attention تلقائيًا عندما تدعمها الواجهة الخلفية والأجهزة، ويفرضها `OLLAMA_FLASH_ATTENTION=1` ([الأسئلة الشائعة لـ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "يكمّم `OLLAMA_KV_CACHE_TYPE` ذاكرة KV عند تفعيل Flash Attention ويسري على كل النماذج، وقيمته الافتراضية `f16`. يصف Ollama النوع `q8_0` بأنه نحو نصف ذاكرة `f16` مع فقد دقة صغير جدًا، والنوع `q4_0` بأنه نحو الربع مع فقد صغير إلى متوسط قد يظهر أكثر مع السياقات الكبيرة. وقد تتأثر النماذج ذات عدد GQA المرتفع، مثل Qwen2، أكثر.",
          "في llama.cpp يقبل `-fa` القيم `on` و`off` و`auto` (الافتراضي `auto`)، ويحدد `-ctk` / `-ctv` نوعي ذاكرة K وV (الافتراضي `f16`) ([README خادم llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)). يعرض `llama-server --help` الأنواع التي يقبلها بناؤك."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "هل يسرّع التكميم الاستدلال؟",
        "content": [
          "**يقلّل التكميم أساسًا الذاكرة التي يحتاجها النموذج؛ أما ارتفاع الرموز في الثانية فيعتمد على العتاد، لذا قِس.** الملف الأصغر يعني بيانات أقل للتحميل ومساحة أكبر للسياق وذاكرة KV.",
          "لا تفترض أن Q4 وQ5 بسرعة FP16 نفسها أو أنهما أسرع دائمًا: لا يدعم أي مصدر أولي في هذه الصفحة قاعدة عامة. قارن تكميمين لنموذج واحد بواسطة `llama-bench` على جهازك. خلفية: [شرح تكميم LLM](/ar/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "ما الفك التخميني؟",
        "content": [
          "**في الفك التخميني يقترح نموذج مسودة صغير رموزًا يتحقق منها النموذج الهدف الكبير، وقد يسرّع ذلك التوليد عندما تكون المسودات صحيحة في الغالب.** تصف وثائق llama.cpp التسريع في هذه الحالة بأنه substantial (كبير) دون ذكر رقم ([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)).",
          "يدعم llama.cpp نماذج المسودة (`-md`) ومسودات خاصة بنماذج معيّنة وأوضاعًا بلا نموذج مسودة (n-gram). وتوصي الصفحة نفسها بـ `ngram-simple` لإعادة كتابة الشيفرة المصدرية وبـ `ngram-mod` للتكرار على النصوص ونماذج الاستدلال والتلخيص. ومع أخذ عينات غير الجشع قد تختلف المخرجات بين التطبيقات والأجهزة.",
          "تغيّرت أسماء الخيارات بين الإصدارات (أُزيل الخيار القديم `--draft-max` في الوثائق الحالية)، فشغّل `llama-server --help` لإصدارك."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "كيف تقيس أن التغيير أفاد؟",
        "content": [
          "**غيّر إعدادًا واحدًا في كل مرة وقارن الرموز في الثانية بالـ prompt والنموذج وطول السياق نفسها.** نتائج الأجهزة الأخرى، بما فيها جداول القياس على الإنترنت، لا تنطبق على عتادك."
        ],
        "numberedItems": [
          "أغلق البرامج الأخرى الثقيلة على GPU وسجّل إصدار المحرّك.",
          "شغّل خط الأساس ثلاث مرات بالـ prompt نفسه وسجّل معدل التقييم.",
          "غيّر إعدادًا واحدًا وقِس ثلاث مرات أخرى ثم قارن.",
          "احتفظ بالتغيير فقط إذا كان المكسب أكبر من التفاوت بين التشغيلات وكانت جودة المخرجات مقبولة."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة في تحسين السرعة",
        "items": [
          "**الضبط قبل فحص النقل إلى GPU.** النموذج المقسّم بين GPU وCPU هو أحد الأسباب الشائعة للمخرجات البطيئة؛ شغّل `ollama ps` أولًا.",
          "**رفع استخدام ذاكرة GPU إلى الحد الأقصى على GPU مشتركة.** تحتاج البرامج الأخرى والشاشة إلى ذاكرة أيضًا؛ يقترح vLLM قيمًا أقل من 1.0 لحجزها.",
          "**اعتبار حجم الدفعة إعداد تأخير.** تزيد الدفعات الإنتاجية الكلية، ولا ينتهي الطلب الواحد أبكر.",
          "**الوثوق بأرقام منسوخة.** نادرًا ما تتكرر على جهازك التسريعات المذكورة لعتاد أو نماذج أو prompts أخرى.",
          "**تغيير عدة إعدادات معًا.** لن تعرف أيها أفاد أو أضرّ."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما أكثر الطرق فعالية لتسريع استدلال LLM المحلي؟",
            "a": "افحص أولًا أن النموذج كاملًا يعمل على GPU (`ollama ps` في Ollama). النموذج المقسّم بين GPU وCPU هو أحد الأسباب الشائعة للمخرجات البطيئة. بعد ذلك قلّل السياق وجرّب Flash Attention وذاكرة KV مكمّمة، وقِس كل تغيير بواسطة `ollama run <النموذج> --verbose` أو `llama-bench`."
          },
          {
            "q": "هل تحسّن المعالجة بالدفعات زمن استجابة الطلب الواحد؟",
            "a": "لا. تزيد الدفعات الإنتاجية الكلية عبر عدة طلبات. وللطلب الواحد قد تزيد الدفعات الأكبر زمن الانتظار. يوثّق vLLM أن القيم الأصغر لـ `max_num_batched_tokens` تعطي تأخيرًا أفضل بين الرموز، وأن القيم الأكبر تعطي زمنًا أفضل للرمز الأول وإنتاجية أعلى."
          },
          {
            "q": "هل vLLM أسرع من Ollama؟",
            "a": "يعتمد على الحِمل. يوثّق vLLM ميزات لخدمة طلبات كثيرة مثل الملء المسبق المجزّأ. وبالنسبة لشخص واحد على GPU استهلاكية قد يكون الفرق صغيرًا أو معكوسًا، وليس في هذه الصفحة قياس يخالف ذلك. جرّب نموذجك مع الاثنين."
          },
          {
            "q": "هل يسرّع التكميم الاستدلال؟",
            "a": "تأثيره الرئيسي هو خفض استهلاك الذاكرة. أما ارتفاع الرموز في الثانية فيعتمد على العتاد والمحرّك؛ قارن تكميمين لنموذج واحد بواسطة `llama-bench` بدل الافتراض."
          },
          {
            "q": "ما قيمة استخدام ذاكرة GPU التي أضبطها في vLLM؟",
            "a": "يحدد `--gpu-memory-utilization` نسبة ذاكرة GPU التي يستخدمها vLLM. تعتمد القيمة الافتراضية على المنصة والإصدار، فراجع وثائق إصدارك. اختر قيمة أقل من 1.0 إذا كانت عمليات أخرى تستخدم GPU نفسها."
          },
          {
            "q": "لماذا يكون LLM المحلي بطيئًا عند أول prompt؟",
            "a": "يحمّل الطلب الأول النموذج في الذاكرة. يُبقي Ollama النموذج محمّلًا 5 دقائق افتراضيًا؛ ويغيّر `OLLAMA_KEEP_ALIVE` ذلك (القيمة السالبة تُبقيه محمّلًا) ويسبقه معامل API المسمّى `keep_alive`."
          },
          {
            "q": "هل يمكن تسريع الاستدلال على CPU فقط؟",
            "a": "قليلًا. في llama.cpp يحدد `-t` عدد خيوط CPU للتوليد؛ جرّب قيمًا قريبة من عدد الأنوية الفعلية. ويساعد أيضًا نموذج أصغر أو تكميم أقل. وللمحادثة التفاعلية مع نماذج أكبر تلزم GPU عادةً."
          },
          {
            "q": "كيف يؤثر طول السياق في السرعة؟",
            "a": "السياق الأكبر يحتاج ذاكرة أكثر وعملًا أكثر لكل طلب. يعتمد السياق الافتراضي في Ollama على VRAM: 4k تحت 24 GiB، و32k من 24 GiB، و256k من 48 GiB ([وثائق Ollama](https://docs.ollama.com/context-length)، قُرئت في 2026-12-11). يمكن تجاوزه بـ `OLLAMA_CONTEXT_LENGTH` أو `num_ctx`؛ اضبط أحدهما صراحةً إذا كان الأمر مهمًا. استخدم السياق الذي تحتاجه المهمة فقط، وراجع [نماذج LLM المحلية ذات السياق الطويل](/ar/local-llms/long-context-local-llms)."
          },
          {
            "q": "ما الفك التخميني؟",
            "a": "يقترح نموذج مسودة صغير رموزًا ويتحقق منها النموذج الكبير. يدعمه llama.cpp عبر `-md` وأوضاع n-gram بلا نموذج مسودة. لا تذكر الوثائق رقمًا للتسريع، وتعتمد النتيجة على مدى تكرار صحة المسودات."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- مقارنة المحرّكات.",
          "[دليل عتاد LLM المحلي](/ar/local-llms/local-llm-hardware-guide) -- ضبط العتاد.",
          "[نماذج LLM المحلية بعدة GPU](/ar/local-llms/multi-gpu-local-llms) -- تقنيات التوسّع.",
          "[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) -- الذاكرة والجودة.",
          "[إصلاح أخطاء LLM المحلي](/ar/local-llms/troubleshooting-local-llm-setup) -- عدم اكتشاف GPU ونقص الذاكرة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "Ollama. الأسئلة الشائعة (Flash Attention ونوع ذاكرة KV وkeep-alive والطلبات المتوازية وطول السياق). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- قُرئ في 2026-12-11.",
          "llama.cpp. README الخادم (الخيارات والقيم الافتراضية). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- قُرئ في 2026-12-11.",
          "llama.cpp. الفك التخميني. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- قُرئ في 2026-12-11.",
          "vLLM. التحسين والضبط. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- قُرئ في 2026-12-11.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "하드웨어 및 성능",
    "title": "로컬 LLM 속도 높이기: 초당 토큰 수를 바꾸는 설정",
    "heroImage": "/images/double-local-llm-speed-overview-hero-ko.webp",
    "seoTitle": "로컬 LLM 속도 높이기 2026: Ollama, vLLM",
    "intro": "로컬 LLM은 모델 전체가 GPU에 올라가고, 컨텍스트가 필요 이상으로 크지 않으며, 사용 방식(1인 채팅 또는 다수의 병렬 요청)에 맞는 엔진을 쓸 때 더 빨라집니다. 이 가이드는 Ollama, llama.cpp, vLLM 문서에 나온 설정과 자신의 환경에서 효과를 측정하는 방법을 다룹니다. 효과는 하드웨어, 모델, 프롬프트에 따라 달라지므로 속도 향상 수치는 싣지 않습니다.",
    "metaDescription": "로컬 LLM 속도 높이기: GPU 오프로드 확인, Flash Attention, KV 캐시 양자화, 배치 설정, 추측 디코딩. Ollama, llama.cpp, vLLM 문서의 옵션.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**로컬 LLM 속도는 주로 네 가지로 결정됩니다. 모델 전체를 GPU에 올리기, 메모리에 들어가는 컨텍스트와 KV 캐시, 부하에 맞는 배치 설정, 그리고 그 부하에 맞는 엔진입니다. 변경 전후로 초당 토큰 수를 측정하십시오.**",
    "audience": "프로덕션 또는 엔터프라이즈 환경에서 로컬 LLM을 배포하는 엔지니어",
    "readTime": "10분 읽기",
    "educationalLevel": "Advanced",
    "primaryTerm": "로컬 LLM 속도 최적화",
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "모델 전체가 GPU에 올라가 있습니까?",
        "anchor": "#gpu-memory"
      },
      {
        "label": "어떤 배치 설정이 중요합니까?",
        "anchor": "#batch-size"
      },
      {
        "label": "어떤 엔진이 부하에 맞습니까?",
        "anchor": "#engine-tuning"
      },
      {
        "label": "Flash Attention과 KV 캐시 양자화가 도움이 됩니까?",
        "anchor": "#flash-attention-kv-cache"
      },
      {
        "label": "양자화가 추론을 빠르게 합니까?",
        "anchor": "#quantization-speed"
      },
      {
        "label": "추측 디코딩이란 무엇입니까?",
        "anchor": "#speculative-decoding"
      },
      {
        "label": "변경의 효과를 어떻게 측정합니까?",
        "anchor": "#practical-gains"
      },
      {
        "label": "흔한 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#faq"
      },
      {
        "label": "관련 글",
        "anchor": "#related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "로컬 LLM은 모델 전체가 GPU에 올라가 있고, 컨텍스트와 KV 캐시가 메모리에 들어가며, 엔진과 배치 설정이 부하에 맞을 때 더 빠르게 실행됩니다. 변경 전후로 초당 토큰 수를 측정하십시오."
          },
          {
            "type": "plain-terms",
            "text": "로컬 모델이 느리게 느껴지면 먼저 어디에서 실행되는지 확인하십시오. GPU에서 시스템 메모리로 넘친 모델은 보통 훨씬 느립니다. 그다음에 유효한 설정은 혼자 채팅하는지, 여러 사람이 동시에 쓰는지에 따라 다릅니다. 설정은 한 번에 하나만 바꾸고 초당 토큰 수를 비교하십시오."
          }
        ],
        "items": [
          "**먼저 GPU 오프로드를 확인하십시오.** `ollama ps`의 Processor 열에 `100% GPU` 또는 CPU/GPU 분할이 표시됩니다([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**컨텍스트는 작업에 필요한 만큼만 사용하십시오.** Ollama의 기본 컨텍스트는 VRAM에 따라 달라집니다(24 GiB 미만 4k, 24 GiB부터 32k, 48 GiB부터 256k). 컨텍스트가 커지면 메모리가 더 필요합니다.",
          "**Flash Attention과 KV 캐시 양자화는 메모리를 절약합니다.** 그 덕분에 모델이나 컨텍스트를 GPU에 둘 수 있을 수 있습니다. Ollama는 `q8_0`을 `f16` 메모리의 약 절반으로 설명합니다.",
          "**배치 처리는 전체 처리량을 높이지만 단일 요청의 속도는 높이지 않습니다.** 여러 요청이 동시에 실행될 때 의미가 있습니다.",
          "**추측 디코딩**(llama.cpp)은 큰 모델과 작은 초안 모델을 함께 사용합니다. llama.cpp 문서는 속도 향상 수치를 제시하지 않습니다.",
          "**직접 효과를 측정하십시오.** `ollama run <모델> --verbose` 또는 `llama-bench`를 사용합니다. 다른 기기의 수치는 그대로 적용되지 않습니다."
        ]
      },
      "gpuMemory": {
        "id": "gpu-memory",
        "title": "모델 전체가 GPU에 올라가 있습니까?",
        "content": [
          "**가장 먼저 모델이 GPU 메모리에 들어가는지 확인하십시오. GPU와 CPU로 나뉜 모델은 더 느린 쪽의 속도로 동작하기 때문입니다.** Ollama에서는 `ollama ps`가 로드된 모델별 프로세서를 보여 줍니다. `100% GPU`, `100% CPU`, 또는 `48%/52% CPU/GPU` 같은 분할입니다([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "모델이 나뉘어 있다면 더 작은 모델, 더 낮은 양자화, 더 짧은 컨텍스트, 양자화된 KV 캐시를 사용하십시오(다음 섹션). llama.cpp에서는 `-ngl`이 VRAM에 올릴 레이어 수를 정하며 숫자, `auto`, `all`을 받습니다.",
          "vLLM에서는 `--gpu-memory-utilization`이 가중치, 활성화, KV 캐시에 쓸 수 있는 GPU 메모리 비율을 정합니다. 기본값은 플랫폼과 버전에 따라 다릅니다. 현재 vLLM 최적화 페이지는 CUDA와 ROCm에서 확장 가능한 KV 캐시 사용 시 1.0, 그 외에는 0.92로 안내합니다. 값을 복사하기 전에 사용 중인 버전의 페이지를 확인하십시오. 같은 GPU를 다른 프로그램이 쓴다면 여유를 남기십시오."
        ],
        "codeBlock": "# Ollama: is the model fully on the GPU? Read the PROCESSOR column\nollama ps\n\n# llama.cpp: offload all layers to the GPU\nllama-server -m ./model.gguf -ngl all\n\n# vLLM: fraction of GPU memory the engine may use\nvllm serve Qwen/Qwen2.5-7B-Instruct --gpu-memory-utilization 0.90",
        "codeLanguage": "bash"
      },
      "batchSize": {
        "id": "batch-size",
        "title": "어떤 배치 및 병렬 설정이 중요합니까?",
        "content": [
          "**배치 및 병렬 설정은 몇 개의 요청을 함께 처리할지 정합니다. 여러 사용자에 대한 전체 처리량은 높아지지만, 단일 요청이 더 빨리 끝나지는 않습니다.** 혼자 채팅한다면 기본값에서 시작하는 것이 보통 적절합니다.",
          "표는 각 프로젝트 문서의 기본값과 권장 사항입니다(2026-12-11 확인). vLLM은 토큰 간 지연을 중시하면 `max_num_batched_tokens`를 작게, 첫 토큰까지의 시간과 처리량을 중시하면 크게 설정하라고 안내하며, 대형 GPU에서의 처리량을 위해 8192를 넘는 값을 언급합니다."
        ],
        "columns": [
          "설정",
          "엔진",
          "기본값 또는 권장"
        ],
        "rows": [
          {
            "설정": "`-b` / `-ub`",
            "엔진": "llama.cpp 서버",
            "기본값 또는 권장": "2048 / 512"
          },
          {
            "설정": "`-np`(서버 슬롯)",
            "엔진": "llama.cpp 서버",
            "기본값 또는 권장": "auto (-1)"
          },
          {
            "설정": "`-cb` 연속 배치",
            "엔진": "llama.cpp 서버",
            "기본값 또는 권장": "활성화"
          },
          {
            "설정": "`OLLAMA_NUM_PARALLEL`",
            "엔진": "Ollama",
            "기본값 또는 권장": "대부분의 백엔드에서 1"
          },
          {
            "설정": "`OLLAMA_MAX_QUEUE`",
            "엔진": "Ollama",
            "기본값 또는 권장": "대기 요청 512개"
          },
          {
            "설정": "`max_num_batched_tokens`",
            "엔진": "vLLM",
            "기본값 또는 권장": "처리량 목적은 8192 초과"
          }
        ]
      },
      "engineTuning": {
        "id": "engine-tuning",
        "title": "어떤 엔진이 부하에 맞습니까?",
        "content": [
          "**엔진은 부하에 맞춰 고른 다음 조정하십시오. 모든 경우에 가장 빠른 엔진은 없습니다.** 아래 비교는 각 프로젝트가 문서화한 내용을 설명할 뿐이며 속도 순위가 아닙니다."
        ],
        "items": [
          "**vLLM:** 많은 요청을 처리하도록 만들어졌습니다. 문서는 청크 프리필(가능한 경우 기본 활성화)을, PagedAttention 논문은 페이지 단위의 KV 캐시 관리를 설명합니다([Kwon et al., 2023](https://arxiv.org/abs/2309.06180)). 전형적인 용도: GPU 서버의 공유 API.",
          "**llama.cpp:** GGUF 모델을 CPU, GPU 또는 둘 다에서 실행하며 옵션이 가장 많습니다(`-ngl`, `-fa`, `-ctk`, `-ctv`, `-md`). 전형적인 용도: 모든 설정을 직접 제어하려는 개인.",
          "**Ollama:** 모델 실행을 위한 간단한 CLI와 로컬 API를 제공합니다. 서버 설정은 `OLLAMA_FLASH_ATTENTION`, `OLLAMA_NUM_PARALLEL` 같은 환경 변수입니다. 전형적인 용도: 개인 환경과 로컬 앱.",
          "엔진을 바꾸면 모델 형식(GGUF 또는 safetensors)과 옵션이 달라지므로, 결정하기 전에 자신의 모델로 시험하십시오. [Text-Generation-WebUI vs vLLM vs llama.cpp](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)를 참고하십시오."
        ]
      },
      "flashKv": {
        "id": "flash-attention-kv-cache",
        "title": "Flash Attention과 KV 캐시 양자화가 도움이 됩니까?",
        "content": [
          "**둘 다 주로 메모리를 절약하며, 그 덕분에 모델과 컨텍스트가 GPU에 남을 때만 속도에 도움이 됩니다.** Ollama는 백엔드와 장치가 지원하면 Flash Attention을 자동으로 사용하며, `OLLAMA_FLASH_ATTENTION=1`로 강제할 수 있습니다([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "`OLLAMA_KV_CACHE_TYPE`은 Flash Attention이 켜져 있을 때 KV 캐시를 양자화하며 모든 모델에 적용됩니다. 기본값은 `f16`입니다. Ollama는 `q8_0`을 `f16` 메모리의 약 절반에 정밀도 손실이 매우 작다고, `q4_0`을 약 4분의 1에 작음~중간 정도의 손실(큰 컨텍스트에서 더 두드러질 수 있음)이라고 설명합니다. GQA 수가 큰 모델(예: Qwen2)은 영향이 더 클 수 있습니다.",
          "llama.cpp에서 `-fa`는 `on`, `off`, `auto`(기본값 `auto`)를 받고, `-ctk` / `-ctv`는 K·V 캐시 유형(기본값 `f16`)을 정합니다([llama.cpp 서버 README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)). 빌드가 받는 캐시 유형은 `llama-server --help`로 확인하십시오."
        ],
        "codeBlock": "# Ollama (Linux/macOS shell): set before starting the server\nOLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve\n\n# llama.cpp: flash attention plus 8-bit K and V cache\nllama-server -m ./model.gguf -ngl all -fa on -ctk q8_0 -ctv q8_0",
        "codeLanguage": "bash"
      },
      "quantizationSpeed": {
        "id": "quantization-speed",
        "title": "양자화가 추론을 빠르게 합니까?",
        "content": [
          "**양자화는 주로 모델에 필요한 메모리를 줄입니다. 초당 토큰 수도 오르는지는 하드웨어에 따라 다르므로 직접 측정하십시오.** 파일이 작으면 불러올 데이터가 줄고 컨텍스트와 KV 캐시를 위한 공간이 늘어납니다.",
          "Q4와 Q5가 FP16과 같은 속도이거나 항상 더 빠르다고 가정하지 마십시오. 이 페이지의 어떤 1차 출처도 일반 규칙을 뒷받침하지 않습니다. 같은 모델의 두 양자화를 자신의 기기에서 `llama-bench`로 비교하십시오. 배경: [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)."
        ]
      },
      "speculativeDecoding": {
        "id": "speculative-decoding",
        "title": "추측 디코딩이란 무엇입니까?",
        "content": [
          "**추측 디코딩에서는 작은 초안 모델이 토큰을 제안하고 큰 대상 모델이 이를 검증합니다. 초안이 자주 맞으면 생성 속도가 빨라질 수 있습니다.** llama.cpp 문서는 그 경우의 속도 향상을 substantial(상당함)이라고 하지만 수치는 제시하지 않습니다([speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md)).",
          "llama.cpp는 초안 모델(`-md`), 모델 전용 초안, 초안 모델이 필요 없는 n-gram 모드를 지원합니다. 같은 페이지는 소스 코드 재작성에는 `ngram-simple`을, 텍스트 반복·추론 모델·요약에는 `ngram-mod`를 권장합니다. 탐욕(greedy)이 아닌 샘플링에서는 구현과 장치에 따라 출력이 다를 수 있습니다.",
          "옵션 이름은 버전 사이에 바뀌었습니다(이전 `--draft-max`는 현재 문서에서 제거됨). 사용 중인 버전에서 `llama-server --help`를 실행하십시오."
        ],
        "codeBlock": "# llama.cpp: target model plus a smaller draft model\nllama-server -m ./target-model.gguf -md ./draft-model.gguf -ngl all",
        "codeLanguage": "bash"
      },
      "practicalGains": {
        "id": "practical-gains",
        "title": "변경의 효과를 어떻게 측정합니까?",
        "content": [
          "**설정은 한 번에 하나만 바꾸고, 같은 프롬프트·모델·컨텍스트 길이에서 초당 토큰 수를 비교하십시오.** 다른 기기의 결과는 온라인 벤치마크 표를 포함해 사용 중인 하드웨어에 그대로 적용되지 않습니다."
        ],
        "numberedItems": [
          "GPU를 많이 쓰는 다른 프로그램을 닫고 엔진 버전을 기록합니다.",
          "같은 프롬프트로 기준 측정을 세 번 실행하고 eval rate를 기록합니다.",
          "설정 하나를 바꾸고 다시 세 번 측정해 비교합니다.",
          "향상 폭이 실행 간 편차보다 크고 출력 품질이 허용 가능할 때만 변경을 유지합니다."
        ],
        "codeBlock": "# Ollama: prints prompt eval rate and eval rate (tokens/s) after the answer\nollama run llama3.2 --verbose\n\n# llama.cpp: repeatable benchmark of prompt processing and generation\nllama-bench -m ./model.gguf -ngl 99",
        "codeLanguage": "bash"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "속도 최적화에서 흔한 실수",
        "items": [
          "**오프로드를 확인하기 전에 튜닝하기.** GPU와 CPU로 나뉜 모델은 느린 출력의 흔한 원인 중 하나입니다. 먼저 `ollama ps`를 실행하십시오.",
          "**공유 GPU에서 메모리 사용률을 최대로 설정하기.** 다른 프로그램과 화면 출력도 메모리가 필요합니다. vLLM은 메모리를 남기기 위해 1.0 미만의 값을 제안합니다.",
          "**배치 크기를 지연 시간 설정으로 보기.** 배치 처리는 전체 처리량을 높이며, 단일 요청이 더 빨리 끝나지는 않습니다.",
          "**복사한 수치를 믿기.** 다른 하드웨어, 모델, 프롬프트에서 나온 속도 향상은 자신의 환경에서 재현되기 어렵습니다.",
          "**여러 설정을 한꺼번에 바꾸기.** 어떤 것이 도움이 되었는지 또는 해가 되었는지 알 수 없습니다."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "로컬 LLM 추론을 빠르게 하는 가장 효과적인 방법은 무엇입니까?",
            "a": "먼저 모델 전체가 GPU에서 실행되는지 확인하십시오(Ollama에서는 `ollama ps`). GPU와 CPU로 나뉜 모델은 느린 출력의 흔한 원인 중 하나입니다. 그다음 컨텍스트를 줄이고, Flash Attention과 양자화된 KV 캐시를 시험하며, 각 변경을 `ollama run <모델> --verbose` 또는 `llama-bench`로 측정하십시오."
          },
          {
            "q": "배치 처리가 단일 요청의 지연 시간을 개선합니까?",
            "a": "아니요. 배치 처리는 여러 요청 전체의 처리량을 높입니다. 단일 요청에서는 배치가 커지면 대기 시간이 늘 수 있습니다. vLLM은 `max_num_batched_tokens`가 작을수록 토큰 간 지연이, 클수록 첫 토큰까지의 시간과 처리량이 좋아진다고 문서화합니다."
          },
          {
            "q": "vLLM이 Ollama보다 빠릅니까?",
            "a": "부하에 따라 다릅니다. vLLM은 청크 프리필처럼 많은 요청을 처리하는 기능을 문서화합니다. 일반 소비자용 GPU에서 한 명이 쓰는 경우 차이가 작거나 반대일 수 있으며, 이 페이지에는 이를 반박하는 측정이 없습니다. 자신의 모델로 둘 다 시험하십시오."
          },
          {
            "q": "양자화가 추론을 빠르게 합니까?",
            "a": "주된 효과는 메모리 절감입니다. 초당 토큰 수가 오르는지는 하드웨어와 엔진에 따라 다르므로, 가정하지 말고 같은 모델의 두 양자화를 `llama-bench`로 비교하십시오."
          },
          {
            "q": "vLLM에서 GPU 메모리 사용률을 얼마로 설정해야 합니까?",
            "a": "`--gpu-memory-utilization`은 vLLM이 사용할 수 있는 GPU 메모리 비율을 정합니다. 기본값은 플랫폼과 버전에 따라 다르므로 사용 중인 버전의 문서를 확인하십시오. 같은 GPU를 다른 프로세스가 쓴다면 1.0 미만으로 설정하십시오."
          },
          {
            "q": "첫 프롬프트에서만 로컬 LLM이 느린 이유는 무엇입니까?",
            "a": "첫 요청에서 모델을 메모리에 로드하기 때문입니다. Ollama는 기본적으로 모델을 5분간 로드된 상태로 유지합니다. `OLLAMA_KEEP_ALIVE`로 바꿀 수 있고(음수 값은 계속 유지), API의 `keep_alive` 매개변수가 우선합니다."
          },
          {
            "q": "CPU만으로 하는 추론도 빠르게 할 수 있습니까?",
            "a": "어느 정도는 가능합니다. llama.cpp에서 `-t`는 생성 시 CPU 스레드 수를 정하므로 물리 코어 수 근처의 값을 시험하십시오. 더 작은 모델이나 더 낮은 양자화도 도움이 됩니다. 더 큰 모델의 대화형 채팅에는 보통 GPU가 필요합니다."
          },
          {
            "q": "컨텍스트 길이는 속도에 어떤 영향을 줍니까?",
            "a": "컨텍스트가 클수록 요청마다 메모리와 연산이 더 필요합니다. Ollama의 기본 컨텍스트는 VRAM에 따라 달라집니다. 24 GiB 미만은 4k, 24 GiB부터 32k, 48 GiB부터 256k입니다([Ollama 문서](https://docs.ollama.com/context-length), 2026-12-11 확인). `OLLAMA_CONTEXT_LENGTH` 또는 `num_ctx`로 덮어쓸 수 있으며, 중요하다면 둘 중 하나를 명시적으로 설정하십시오. 작업에 필요한 만큼만 사용하십시오. [긴 컨텍스트 로컬 LLM](/ko/local-llms/long-context-local-llms)도 참고하십시오."
          },
          {
            "q": "추측 디코딩이란 무엇입니까?",
            "a": "작은 초안 모델이 토큰을 제안하고 큰 모델이 이를 검증합니다. llama.cpp는 `-md`와 초안 모델이 필요 없는 n-gram 모드로 지원합니다. 문서에는 속도 향상 수치가 없으며, 결과는 초안이 얼마나 자주 맞는지에 따라 달라집니다."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- 엔진 비교.",
          "[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) -- 하드웨어 튜닝.",
          "[멀티 GPU 로컬 LLM](/ko/local-llms/multi-gpu-local-llms) -- 확장 기법.",
          "[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) -- 메모리와 품질.",
          "[로컬 LLM 오류 해결](/ko/local-llms/troubleshooting-local-llm-setup) -- GPU 미검출, 메모리 부족."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "Ollama. FAQ(Flash Attention, KV 캐시 유형, keep-alive, 병렬 요청, 컨텍스트 길이). [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) -- 2026-12-11 확인.",
          "llama.cpp. 서버 README(옵션과 기본값). [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- 2026-12-11 확인.",
          "llama.cpp. 추측 디코딩. [github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/speculative.md) -- 2026-12-11 확인.",
          "vLLM. 최적화와 튜닝. [docs.vllm.ai/en/latest/configuration/optimization/](https://docs.vllm.ai/en/latest/configuration/optimization/) -- 2026-12-11 확인.",
          "Kwon et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. [arxiv.org/abs/2309.06180](https://arxiv.org/abs/2309.06180)."
        ]
      }
    }
  }
};
