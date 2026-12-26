// Auto-generated from src/lib/local-llms/content.ts
// Slug: llamacpp-vs-ollama-vs-vllm
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-11',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-en.webp",
      title: "llama.cpp vs Ollama vs vLLM 2026: Speed, Setup and GPUs",
      seoTitle: "llama.cpp vs Ollama vs vLLM 2026: Speed, Setup and GPUs",
      intro: "llama.cpp, Ollama and vLLM all run open-weight language models on your own hardware and all offer an OpenAI-compatible API. They differ in how much you set up yourself and what they are built for. This comparison is based on each project's official documentation; PromptQuorum did not run speed tests.",
      metaDescription: "llama.cpp vs Ollama vs vLLM compared: is Ollama slower, which handles many users, which runs on Mac, Windows or AMD, and how to start each API server.",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Choose Ollama for the shortest route to a running model, llama.cpp when you want control over every setting, and vLLM when one server has to answer many requests at once. All three can handle parallel requests.**",
      audience: 'Developers familiar with Ollama or LM Studio optimizing local LLM workflows',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM Backend',
      readTime: '5 min',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp vs Ollama vs vLLM 2026: Speed, Setup and GPUs",
        "description": "llama.cpp vs Ollama vs vLLM compared: is Ollama slower, which handles many users, which runs on Mac, Windows or AMD, and how to start each API server.",
        "url": "https://www.promptquorum.com/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is Ollama slower than llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not by a fixed amount. It depends on version, settings, model and hardware. Ollama chooses many settings for you, so compare both with the same model, precision and context length."
            }
          },
          {
            "@type": "Question",
            "name": "Is vLLM faster than llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLM is designed for throughput with many simultaneous requests. For a single user the result depends on hardware and model, and we have not measured it."
            }
          },
          {
            "@type": "Question",
            "name": "Which should a beginner use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama, because one command downloads and runs a model."
            }
          },
          {
            "@type": "Question",
            "name": "Does vLLM work on a Mac?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "On Apple Silicon, yes, through the community-maintained plugin vLLM-Metal. There is also a CPU build."
            }
          },
          {
            "@type": "Question",
            "name": "Can vLLM load GGUF files?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, with the separate GGUF plugin. The vLLM documentation calls GGUF support highly experimental and under-optimized."
            }
          },
          {
            "@type": "Question",
            "name": "Can I run all three on one machine?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, on different ports, if there is enough memory for the models you load."
            }
          }
        ]
      },
      toc: [
        { label: "Key Takeaways", anchor: "#tldr" },
        { label: "Side by side: llama.cpp, Ollama and vLLM", anchor: "#features" },
        { label: "Is Ollama slower than llama.cpp, and is vLLM faster?", anchor: "#speed" },
        { label: "All three handle several requests at once", anchor: "#batching" },
        { label: "Hardware and operating systems decide a lot", anchor: "#hardware" },
        { label: "Ollama needs the fewest steps", anchor: "#setup" },
        { label: "All three offer an OpenAI-compatible API", anchor: "#api" },
        { label: "Which one should you use?", anchor: "#when" },
        { label: "Common mistakes when choosing", anchor: "#mistakes" },
        { label: "Frequently Asked Questions", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "Key Takeaways",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama is the simplest of the three to start, llama.cpp gives the most direct control, and vLLM is a serving engine designed for many simultaneous requests." },
            { type: "plain-terms", text: "All three are programs that run an AI model on your own computer or server. Ollama does most of the setup for you, llama.cpp lets you adjust the details, and vLLM is made for a server that many people use." },
          ],
          items: [
            "**Ollama:** install, then `ollama run <model>`. Parallel requests are configurable with `OLLAMA_NUM_PARALLEL`.",
            "**llama.cpp:** `llama serve` starts an OpenAI-compatible server with continuous batching enabled by default.",
            "**vLLM:** `vllm serve <model>` on Linux; built around continuous batching.",
            "**Mac:** llama.cpp and Ollama use Metal; vLLM needs the community plugin vLLM-Metal.",
            "**Speed:** there is no single ranking. Measure with your model and your hardware.",
          ],
        },
        features: {
          id: "features",
          title: "Side by side: llama.cpp, Ollama and vLLM",
          content: "**The biggest differences are installation, model format and operating system support.**",
          columns: ["Feature", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"Feature": "Main purpose", "llama.cpp": "Flexible local inference", "Ollama": "Easy local model use", "vLLM": "Serving many requests"},
            {"Feature": "Install", "llama.cpp": "Package manager or binary", "Ollama": "Installer or script", "vLLM": "Python package"},
            {"Feature": "Model format", "llama.cpp": "GGUF", "Ollama": "Ollama library, GGUF import", "vLLM": "Hugging Face; GGUF via plugin"},
            {"Feature": "Parallel requests", "llama.cpp": "Yes, server slots", "Ollama": "Yes, configurable", "vLLM": "Yes, continuous batching"},
            {"Feature": "Several GPUs", "llama.cpp": "Yes, split modes", "Ollama": "Yes, spreads large models", "vLLM": "Yes"},
            {"Feature": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "Via vLLM-Metal plugin"},
            {"Feature": "Windows", "llama.cpp": "Yes", "Ollama": "Yes", "vLLM": "Via WSL"},
            {"Feature": "License", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "Is Ollama slower than llama.cpp, and is vLLM faster?",
          content: "**There is no fixed percentage: speed depends on the model, quantization, context length, hardware, version and number of simultaneous requests.** We have not measured the three against each other, so we give no tokens-per-second figures. To compare them fairly:",
          items: [
            "Use the same model at the same precision and the same context length.",
            "Check that the whole model is on the GPU in every tool.",
            "Measure one request and several parallel requests separately; the order can change.",
            "Use `ollama run <model> --verbose` for Ollama, `llama-bench` for llama.cpp and `vllm bench serve` for vLLM. The tools measure differently, so for a direct comparison send the same requests to each API server and time them.",
          ],
        },
        batching: {
          id: "batching",
          title: "All three handle several requests at once",
          content: "**The difference is design focus, not a yes-or-no feature.**",
          items: [
            "**vLLM:** continuous batching of incoming requests, chunked prefill and prefix caching. It is the one designed around multi-user serving.",
            "**llama.cpp:** the server supports parallel decoding with several users. Continuous batching is on by default; `--parallel` sets the number of slots.",
            "**Ollama:** `OLLAMA_NUM_PARALLEL` sets how many requests a model processes at once. Outside MLX on Apple hardware the default is 1, and more slots need more memory.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "Hardware and operating systems decide a lot",
          content: "**llama.cpp and Ollama run on macOS, Windows and Linux; vLLM is made for Linux.**",
          items: [
            "**llama.cpp:** backends include Metal, CUDA and Vulkan. Several GPUs can share a model with `--split-mode`.",
            "**Ollama:** supports NVIDIA and AMD GPUs, Apple Metal and Vulkan. A model that does not fit on one GPU is spread across all available GPUs.",
            "**vLLM:** supports NVIDIA, AMD and Intel GPUs and CPUs. Apple Silicon works through the community plugin vLLM-Metal. On Windows, use WSL.",
          ],
        },
        setup: {
          id: "setup",
          title: "Ollama needs the fewest steps",
          content: "**Each tool can be started with one or two commands once its requirements are met.** The code block shows one way for each; vLLM needs Linux and Python 3.11 to 3.14.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "All three offer an OpenAI-compatible API",
          content: "**Programs written for the OpenAI API can usually be pointed at any of them by changing the base URL.** Not every OpenAI feature is covered by each server.",
          items: [
            "**llama.cpp:** the project says it makes no strong claims of full compatibility, but that it suffices for many apps.",
            "**Ollama:** base URL `http://localhost:11434/v1/`.",
            "**vLLM:** OpenAI-compatible server, also with an Anthropic Messages API.",
          ],
        },
        when: {
          id: "when",
          title: "Which one should you use?",
          items: [
            "**You want to chat or code locally with little setup:** Ollama.",
            "**You want to tune layers, splitting and server options, or run on unusual hardware:** llama.cpp.",
            "**You are serving a team or an application with many simultaneous users on Linux:** vLLM.",
            "**You use a Mac:** start with Ollama or llama.cpp.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "Common mistakes when choosing",
          items: [
            "**Assuming llama.cpp and Ollama can only take one request at a time.** Both support parallel requests.",
            "**Assuming vLLM needs an NVIDIA card.** AMD and Intel GPUs and CPUs are supported too.",
            "**Comparing speed across different quantizations.** A GGUF file and a Hugging Face checkpoint are not necessarily the same precision.",
            "**Expecting identical answers.** Different formats, defaults and sampling settings can change the output.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Frequently Asked Questions",
          faqs: [
            { q: "Is Ollama slower than llama.cpp?", a: "Not by a fixed amount. It depends on version, settings, model and hardware. Ollama chooses many settings for you, so compare both with the same model, precision and context length." },
            { q: "Is vLLM faster than llama.cpp?", a: "vLLM is designed for throughput with many simultaneous requests. For a single user the result depends on hardware and model, and we have not measured it." },
            { q: "Which should a beginner use?", a: "Ollama, because one command downloads and runs a model." },
            { q: "Does vLLM work on a Mac?", a: "On Apple Silicon, yes, through the community-maintained plugin vLLM-Metal. There is also a CPU build." },
            { q: "Can vLLM load GGUF files?", a: "Yes, with the separate GGUF plugin. The vLLM documentation calls GGUF support highly experimental and under-optimized." },
            { q: "Can I run all three on one machine?", a: "Yes, on different ports, if there is enough memory for the models you load." },
          ],
        },
        relatedReading: {
          title: "Related Reading",
          items: [
            "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)",
            "[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio)",
            "[How to install Ollama](/local-llms/how-to-install-ollama)",
            "[Local OpenAI-compatible API guide](/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/power-local-llm/llama-swap-review)",
            "[RamaLama](/power-local-llm/ramalama-review)",
            "[llamactl](/power-local-llm/llamactl-review)",
            "[Paddler](/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "Sources",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-es.webp",
      title: "llama.cpp vs Ollama vs vLLM 2026: velocidad y GPU",
      seoTitle: "llama.cpp vs Ollama vs vLLM 2026: velocidad y GPU",
      intro: "llama.cpp, Ollama y vLLM ejecutan modelos de lenguaje de pesos abiertos en tu propio hardware y todos ofrecen una API compatible con OpenAI. Se diferencian en cuánto tienes que configurar y en para qué están pensados. Esta comparativa se basa en la documentación oficial de cada proyecto; PromptQuorum no ha hecho pruebas de velocidad.",
      metaDescription: "llama.cpp, Ollama y vLLM comparados: ¿Ollama es más lento?, cuál atiende a muchos usuarios, cuál funciona en Mac, Windows o AMD y cómo arrancar su API.",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Elige Ollama para tener un modelo en marcha por el camino más corto, llama.cpp si quieres controlar cada ajuste y vLLM cuando un servidor debe responder muchas peticiones a la vez. Los tres admiten peticiones en paralelo.**",
      audience: 'Desarrolladores familiarizados con Ollama o LM Studio que optimizan flujos de trabajo con LLM locales',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM Backend',
      readTime: '5 min de lectura',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp vs Ollama vs vLLM 2026: velocidad y GPU",
        "description": "llama.cpp, Ollama y vLLM comparados: ¿Ollama es más lento?, cuál atiende a muchos usuarios, cuál funciona en Mac, Windows o AMD y cómo arrancar su API.",
        "url": "https://www.promptquorum.com/es/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Es Ollama más lento que llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No en una cantidad fija. Depende de la versión, los ajustes, el modelo y el hardware. Ollama elige muchos ajustes por ti, así que compara con el mismo modelo, precisión y contexto."
            }
          },
          {
            "@type": "Question",
            "name": "¿Es vLLM más rápido que llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLM está diseñado para dar rendimiento con muchas peticiones simultáneas. Con un solo usuario el resultado depende del hardware y del modelo, y no lo hemos medido."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cuál conviene a un principiante?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama, porque un solo comando descarga y ejecuta un modelo."
            }
          },
          {
            "@type": "Question",
            "name": "¿Funciona vLLM en un Mac?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "En Apple Silicon sí, con el plugin vLLM-Metal que mantiene la comunidad. También existe una versión para CPU."
            }
          },
          {
            "@type": "Question",
            "name": "¿Puede vLLM cargar archivos GGUF?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, con el plugin GGUF aparte. La documentación de vLLM califica ese soporte de muy experimental y poco optimizado."
            }
          },
          {
            "@type": "Question",
            "name": "¿Puedo ejecutar los tres en una misma máquina?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, en puertos distintos, si hay memoria suficiente para los modelos cargados."
            }
          }
        ]
      },
      toc: [
        { label: "Puntos clave", anchor: "#tldr" },
        { label: "llama.cpp, Ollama y vLLM frente a frente", anchor: "#features" },
        { label: "¿Es Ollama más lento que llama.cpp, y vLLM más rápido?", anchor: "#speed" },
        { label: "Los tres atienden varias peticiones a la vez", anchor: "#batching" },
        { label: "El hardware y el sistema operativo pesan mucho", anchor: "#hardware" },
        { label: "Ollama es el que requiere menos pasos", anchor: "#setup" },
        { label: "Los tres ofrecen una API compatible con OpenAI", anchor: "#api" },
        { label: "¿Cuál deberías usar?", anchor: "#when" },
        { label: "Errores comunes al elegir", anchor: "#mistakes" },
        { label: "Preguntas frecuentes", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "Puntos clave",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama es el más fácil de arrancar, llama.cpp ofrece el control más directo y vLLM es un motor de servicio diseñado para muchas peticiones simultáneas." },
            { type: "plain-terms", text: "Los tres son programas que ejecutan un modelo de IA en tu ordenador o servidor. Ollama hace casi toda la configuración, llama.cpp te deja ajustar los detalles y vLLM está pensado para servidores que usan muchas personas." },
          ],
          items: [
            "**Ollama:** instala y ejecuta `ollama run <model>`. Las peticiones paralelas se ajustan con `OLLAMA_NUM_PARALLEL`.",
            "**llama.cpp:** `llama serve` inicia un servidor compatible con OpenAI con batching continuo activado por defecto.",
            "**vLLM:** `vllm serve <model>` en Linux; construido en torno al batching continuo.",
            "**Mac:** llama.cpp y Ollama usan Metal; vLLM necesita el plugin comunitario vLLM-Metal.",
            "**Velocidad:** no hay una clasificación única. Mide con tu modelo y tu hardware.",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp, Ollama y vLLM frente a frente",
          content: "**Las mayores diferencias están en la instalación, el formato de modelo y los sistemas operativos.**",
          columns: ["Aspecto", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"Aspecto": "Uso principal", "llama.cpp": "Inferencia local flexible", "Ollama": "Uso local sencillo", "vLLM": "Atender muchas peticiones"},
            {"Aspecto": "Instalación", "llama.cpp": "Gestor de paquetes o binario", "Ollama": "Instalador o script", "vLLM": "Paquete de Python"},
            {"Aspecto": "Formato de modelo", "llama.cpp": "GGUF", "Ollama": "Biblioteca Ollama, importa GGUF", "vLLM": "Hugging Face; GGUF con plugin"},
            {"Aspecto": "Peticiones paralelas", "llama.cpp": "Sí, slots del servidor", "Ollama": "Sí, configurable", "vLLM": "Sí, batching continuo"},
            {"Aspecto": "Varias GPU", "llama.cpp": "Sí, modos de reparto", "Ollama": "Sí, reparte modelos grandes", "vLLM": "Sí"},
            {"Aspecto": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "Con el plugin vLLM-Metal"},
            {"Aspecto": "Windows", "llama.cpp": "Sí", "Ollama": "Sí", "vLLM": "Mediante WSL"},
            {"Aspecto": "Licencia", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "¿Es Ollama más lento que llama.cpp, y vLLM más rápido?",
          content: "**No hay un porcentaje fijo: la velocidad depende del modelo, la cuantización, la longitud de contexto, el hardware, la versión y el número de peticiones simultáneas.** No hemos medido los tres entre sí, así que no damos cifras de tokens por segundo. Para compararlos con justicia:",
          items: [
            "Usa el mismo modelo con la misma precisión y la misma longitud de contexto.",
            "Comprueba que el modelo esté entero en la GPU en cada herramienta.",
            "Mide por separado una sola petición y varias en paralelo; el orden puede cambiar.",
            "Usa `ollama run <model> --verbose` para Ollama, `llama-bench` para llama.cpp y `vllm bench serve` para vLLM. Miden de forma distinta, así que para una comparación directa envía las mismas peticiones a cada servidor API y cronometra.",
          ],
        },
        batching: {
          id: "batching",
          title: "Los tres atienden varias peticiones a la vez",
          content: "**La diferencia está en el enfoque del diseño, no en tener o no la función.**",
          items: [
            "**vLLM:** batching continuo de las peticiones entrantes, prellenado por fragmentos y caché de prefijos. Es el diseñado para muchos usuarios.",
            "**llama.cpp:** el servidor admite decodificación paralela para varios usuarios. El batching continuo viene activado; `--parallel` fija el número de slots.",
            "**Ollama:** `OLLAMA_NUM_PARALLEL` fija cuántas peticiones procesa un modelo a la vez. Fuera de MLX en hardware Apple el valor por defecto es 1, y más slots requieren más memoria.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "El hardware y el sistema operativo pesan mucho",
          content: "**llama.cpp y Ollama funcionan en macOS, Windows y Linux; vLLM está hecho para Linux.**",
          items: [
            "**llama.cpp:** entre sus backends están Metal, CUDA y Vulkan. Varias GPU pueden repartirse un modelo con `--split-mode`.",
            "**Ollama:** admite GPU NVIDIA y AMD, Apple Metal y Vulkan. Un modelo que no cabe en una GPU se reparte entre todas las disponibles.",
            "**vLLM:** admite GPU NVIDIA, AMD e Intel y también CPU. Apple Silicon funciona con el plugin comunitario vLLM-Metal. En Windows, usa WSL.",
          ],
        },
        setup: {
          id: "setup",
          title: "Ollama es el que requiere menos pasos",
          content: "**Cumplidos los requisitos, cada herramienta arranca con uno o dos comandos.** El bloque de código muestra una forma para cada una; vLLM necesita Linux y Python 3.11 a 3.14.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "Los tres ofrecen una API compatible con OpenAI",
          content: "**Un programa escrito para la API de OpenAI suele poder apuntar a cualquiera de ellos cambiando la URL base.** No todos los servidores cubren todas las funciones de OpenAI.",
          items: [
            "**llama.cpp:** el proyecto no promete compatibilidad completa, pero indica que basta para muchas aplicaciones.",
            "**Ollama:** URL base `http://localhost:11434/v1/`.",
            "**vLLM:** servidor compatible con OpenAI, también con la API Anthropic Messages.",
          ],
        },
        when: {
          id: "when",
          title: "¿Cuál deberías usar?",
          items: [
            "**Chatear o programar en local con poca configuración:** Ollama.",
            "**Ajustar capas, reparto y opciones del servidor, o usar hardware poco común:** llama.cpp.",
            "**Dar servicio a un equipo o una aplicación con muchos usuarios simultáneos en Linux:** vLLM.",
            "**Usas un Mac:** empieza con Ollama o llama.cpp.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "Errores comunes al elegir",
          items: [
            "**Pensar que llama.cpp y Ollama solo admiten una petición a la vez.** Ambos admiten peticiones paralelas.",
            "**Pensar que vLLM necesita una tarjeta NVIDIA.** También admite GPU AMD e Intel y CPU.",
            "**Comparar velocidad con cuantizaciones distintas.** Un archivo GGUF y un checkpoint de Hugging Face no tienen por qué tener la misma precisión.",
            "**Esperar respuestas idénticas.** Formatos, valores por defecto y parámetros de muestreo distintos pueden cambiar la salida.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Preguntas frecuentes",
          faqs: [
            { q: "¿Es Ollama más lento que llama.cpp?", a: "No en una cantidad fija. Depende de la versión, los ajustes, el modelo y el hardware. Ollama elige muchos ajustes por ti, así que compara con el mismo modelo, precisión y contexto." },
            { q: "¿Es vLLM más rápido que llama.cpp?", a: "vLLM está diseñado para dar rendimiento con muchas peticiones simultáneas. Con un solo usuario el resultado depende del hardware y del modelo, y no lo hemos medido." },
            { q: "¿Cuál conviene a un principiante?", a: "Ollama, porque un solo comando descarga y ejecuta un modelo." },
            { q: "¿Funciona vLLM en un Mac?", a: "En Apple Silicon sí, con el plugin vLLM-Metal que mantiene la comunidad. También existe una versión para CPU." },
            { q: "¿Puede vLLM cargar archivos GGUF?", a: "Sí, con el plugin GGUF aparte. La documentación de vLLM califica ese soporte de muy experimental y poco optimizado." },
            { q: "¿Puedo ejecutar los tres en una misma máquina?", a: "Sí, en puertos distintos, si hay memoria suficiente para los modelos cargados." },
          ],
        },
        relatedReading: {
          title: "Lecturas relacionadas",
          items: [
            "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)",
            "[Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio)",
            "[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama)",
            "[API local compatible con OpenAI](/es/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/es/power-local-llm/llama-swap-review)",
            "[RamaLama](/es/power-local-llm/ramalama-review)",
            "[llamactl](/es/power-local-llm/llamactl-review)",
            "[Paddler](/es/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "Fuentes",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-ar.webp",
      title: "llama.cpp وOllama وvLLM في 2026: السرعة ومعالجات GPU",
      seoTitle: "llama.cpp وOllama وvLLM في 2026: السرعة ومعالجات GPU",
      intro: "تشغّل llama.cpp وOllama وvLLM نماذج لغوية مفتوحة الأوزان على جهازك، وتوفر جميعها واجهة API متوافقة مع OpenAI. تختلف في مقدار الإعداد المطلوب منك وفي الغرض الذي صُمم له كل منها. تستند هذه المقارنة إلى التوثيق الرسمي لكل مشروع، ولم تُجرِ PromptQuorum اختبارات سرعة.",
      metaDescription: "مقارنة llama.cpp وOllama وvLLM: هل Ollama أبطأ؟ أيها يخدم عدة مستخدمين، وأيها يعمل على Mac أو Windows أو AMD، وكيف تشغّل خادم API لكل منها.",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**اختر Ollama لأقصر طريق إلى نموذج يعمل، وllama.cpp إذا أردت التحكم في كل إعداد، وvLLM عندما يتعين على خادم واحد الرد على طلبات كثيرة معًا. وتدعم الأدوات الثلاث الطلبات المتوازية.**",
      audience: 'المطورون الملمّون بـ Ollama أو LM Studio الذين يحسّنون مسارات عمل نماذج LLM المحلية',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM Backend',
      readTime: '5 دقائق للقراءة',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp وOllama وvLLM في 2026: السرعة ومعالجات GPU",
        "description": "مقارنة llama.cpp وOllama وvLLM: هل Ollama أبطأ؟ أيها يخدم عدة مستخدمين، وأيها يعمل على Mac أو Windows أو AMD، وكيف تشغّل خادم API لكل منها.",
        "url": "https://www.promptquorum.com/ar/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "هل Ollama أبطأ من llama.cpp؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "ليس بمقدار ثابت، فالأمر يعتمد على الإصدار والإعدادات والنموذج والعتاد. يختار Ollama كثيرًا من الإعدادات نيابة عنك، فقارن بالنموذج والدقة وطول السياق نفسها."
            }
          },
          {
            "@type": "Question",
            "name": "هل vLLM أسرع من llama.cpp؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "صُمم vLLM للإنتاجية العالية مع طلبات متزامنة كثيرة. أما مع مستخدم واحد فتتوقف النتيجة على العتاد والنموذج، ولم نقِسها."
            }
          },
          {
            "@type": "Question",
            "name": "أيها يناسب المبتدئ؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama، لأن أمرًا واحدًا ينزّل النموذج ويشغّله."
            }
          },
          {
            "@type": "Question",
            "name": "هل يعمل vLLM على Mac؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم على Apple Silicon عبر الإضافة vLLM-Metal التي يرعاها المجتمع. وتوجد أيضًا نسخة للمعالج المركزي."
            }
          },
          {
            "@type": "Question",
            "name": "هل يستطيع vLLM تحميل ملفات GGUF؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم باستخدام إضافة GGUF المنفصلة. ويصف توثيق vLLM هذا الدعم بأنه تجريبي للغاية وغير محسّن بالقدر الكافي."
            }
          },
          {
            "@type": "Question",
            "name": "هل يمكنني تشغيل الثلاثة على جهاز واحد؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم على منافذ مختلفة، إذا كانت الذاكرة تكفي للنماذج المحمّلة."
            }
          }
        ]
      },
      toc: [
        { label: "أهم النقاط", anchor: "#tldr" },
        { label: "مقارنة مباشرة بين llama.cpp وOllama وvLLM", anchor: "#features" },
        { label: "هل Ollama أبطأ من llama.cpp، وهل vLLM أسرع؟", anchor: "#speed" },
        { label: "الأدوات الثلاث تعالج عدة طلبات في الوقت نفسه", anchor: "#batching" },
        { label: "العتاد ونظام التشغيل يحسمان الكثير", anchor: "#hardware" },
        { label: "Ollama يحتاج أقل عدد من الخطوات", anchor: "#setup" },
        { label: "الثلاثة توفر واجهة API متوافقة مع OpenAI", anchor: "#api" },
        { label: "أيها ينبغي أن تستخدم؟", anchor: "#when" },
        { label: "أخطاء شائعة عند الاختيار", anchor: "#mistakes" },
        { label: "الأسئلة الشائعة", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "أهم النقاط",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama هو الأسهل في البدء، وllama.cpp يمنحك التحكم المباشر الأكبر، وvLLM محرك تقديم مصمم لطلبات متزامنة كثيرة." },
            { type: "plain-terms", text: "الثلاثة برامج تشغّل نموذج ذكاء اصطناعي على حاسوبك أو خادمك. يتولى Ollama معظم الإعداد، ويتيح llama.cpp ضبط التفاصيل، أما vLLM فمصنوع لخادم يستخدمه كثيرون." },
          ],
          items: [
            "**Ollama:** ثبّته ثم نفّذ `ollama run <model>`. تُضبط الطلبات المتوازية عبر `OLLAMA_NUM_PARALLEL`.",
            "**llama.cpp:** يشغّل الأمر `llama serve` خادمًا متوافقًا مع OpenAI، والتجميع المستمر مفعّل افتراضيًا.",
            "**vLLM:** الأمر `vllm serve <model>` على Linux، وهو مبني حول التجميع المستمر.",
            "**Mac:** يستخدم llama.cpp وOllama تقنية Metal، ويحتاج vLLM إلى الإضافة المجتمعية vLLM-Metal.",
            "**السرعة:** لا يوجد ترتيب واحد. قِس باستخدام نموذجك وعتادك.",
          ],
        },
        features: {
          id: "features",
          title: "مقارنة مباشرة بين llama.cpp وOllama وvLLM",
          content: "**أكبر الفروق في التثبيت وصيغة النموذج وأنظمة التشغيل المدعومة.**",
          columns: ["الميزة", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"الميزة": "الغرض الرئيسي", "llama.cpp": "استدلال محلي مرن", "Ollama": "استخدام محلي سهل", "vLLM": "خدمة طلبات كثيرة"},
            {"الميزة": "التثبيت", "llama.cpp": "مدير حزم أو ملف تنفيذي", "Ollama": "مثبّت أو سكربت", "vLLM": "حزمة Python"},
            {"الميزة": "صيغة النموذج", "llama.cpp": "GGUF", "Ollama": "مكتبة Ollama واستيراد GGUF", "vLLM": "Hugging Face وGGUF بإضافة"},
            {"الميزة": "الطلبات المتوازية", "llama.cpp": "نعم، خانات الخادم", "Ollama": "نعم، قابلة للضبط", "vLLM": "نعم، تجميع مستمر"},
            {"الميزة": "عدة معالجات GPU", "llama.cpp": "نعم، أنماط تقسيم", "Ollama": "نعم، يوزع النماذج الكبيرة", "vLLM": "نعم"},
            {"الميزة": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "عبر إضافة vLLM-Metal"},
            {"الميزة": "Windows", "llama.cpp": "نعم", "Ollama": "نعم", "vLLM": "عبر WSL"},
            {"الميزة": "الترخيص", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "هل Ollama أبطأ من llama.cpp، وهل vLLM أسرع؟",
          content: "**لا توجد نسبة ثابتة: تعتمد السرعة على النموذج والتكميم وطول السياق والعتاد والإصدار وعدد الطلبات المتزامنة.** لم نقِس الأدوات الثلاث مقابل بعضها، لذلك لا نذكر أرقامًا بالرموز في الثانية. للمقارنة العادلة:",
          items: [
            "استخدم النموذج نفسه بالدقة نفسها وطول السياق نفسه.",
            "تأكد من أن النموذج بأكمله على GPU في كل أداة.",
            "قِس طلبًا واحدًا وعدة طلبات متوازية كلًا على حدة، فقد يتغير الترتيب.",
            "استخدم `ollama run <model> --verbose` مع Ollama و`llama-bench` مع llama.cpp و`vllm bench serve` مع vLLM. تقيس هذه الأدوات بطرق مختلفة، فللمقارنة المباشرة أرسل الطلبات نفسها إلى كل خادم API وقِس الزمن.",
          ],
        },
        batching: {
          id: "batching",
          title: "الأدوات الثلاث تعالج عدة طلبات في الوقت نفسه",
          content: "**الفرق في تركيز التصميم، لا في وجود الميزة أو غيابها.**",
          items: [
            "**vLLM:** تجميع مستمر للطلبات الواردة وتعبئة مسبقة مجزأة وتخزين مؤقت للبادئات. وهو المصمم أساسًا لخدمة عدة مستخدمين.",
            "**llama.cpp:** يدعم الخادم فك الترميز المتوازي لعدة مستخدمين. التجميع المستمر مفعّل افتراضيًا، ويحدد `--parallel` عدد الخانات.",
            "**Ollama:** يحدد `OLLAMA_NUM_PARALLEL` عدد الطلبات التي يعالجها النموذج معًا. خارج MLX على عتاد Apple تكون القيمة الافتراضية 1، وزيادة الخانات تحتاج ذاكرة أكبر.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "العتاد ونظام التشغيل يحسمان الكثير",
          content: "**يعمل llama.cpp وOllama على macOS وWindows وLinux، أما vLLM فمصنوع لنظام Linux.**",
          items: [
            "**llama.cpp:** من الواجهات الخلفية Metal وCUDA وVulkan. ويمكن لعدة معالجات GPU تقاسم نموذج باستخدام `--split-mode`.",
            "**Ollama:** يدعم معالجات NVIDIA وAMD وApple Metal وVulkan. والنموذج الذي لا يتسع له معالج واحد يُوزَّع على كل المعالجات المتاحة.",
            "**vLLM:** يدعم معالجات NVIDIA وAMD وIntel الرسومية والمعالجات المركزية. ويعمل Apple Silicon عبر الإضافة المجتمعية vLLM-Metal. على Windows استخدم WSL.",
          ],
        },
        setup: {
          id: "setup",
          title: "Ollama يحتاج أقل عدد من الخطوات",
          content: "**عند توفر المتطلبات يمكن تشغيل كل أداة بأمر أو أمرين.** يعرض صندوق الشيفرة طريقة لكل منها، ويحتاج vLLM إلى Linux وPython من 3.11 إلى 3.14.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "الثلاثة توفر واجهة API متوافقة مع OpenAI",
          content: "**يمكن عادةً توجيه برنامج مكتوب لواجهة OpenAI إلى أي منها بتغيير عنوان URL الأساسي.** لا يغطي كل خادم جميع وظائف OpenAI.",
          items: [
            "**llama.cpp:** لا يدّعي المشروع توافقًا كاملًا، لكنه يقول إنه يكفي لكثير من التطبيقات.",
            "**Ollama:** العنوان الأساسي `http://localhost:11434/v1/`.",
            "**vLLM:** خادم متوافق مع OpenAI، ويوفر أيضًا واجهة Anthropic Messages.",
          ],
        },
        when: {
          id: "when",
          title: "أيها ينبغي أن تستخدم؟",
          items: [
            "**دردشة أو برمجة محلية بإعداد قليل:** Ollama.",
            "**ضبط الطبقات والتقسيم وخيارات الخادم، أو استخدام عتاد غير شائع:** llama.cpp.",
            "**خدمة فريق أو تطبيق بمستخدمين متزامنين كثيرين على Linux:** vLLM.",
            "**تستخدم Mac:** ابدأ بـ Ollama أو llama.cpp.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "أخطاء شائعة عند الاختيار",
          items: [
            "**الظن بأن llama.cpp وOllama لا يقبلان إلا طلبًا واحدًا في كل مرة.** كلاهما يدعم الطلبات المتوازية.",
            "**الظن بأن vLLM يحتاج بطاقة NVIDIA.** فهو يدعم أيضًا معالجات AMD وIntel والمعالجات المركزية.",
            "**مقارنة السرعة بين تكميمات مختلفة.** ليس بالضرورة أن يكون لملف GGUF ونقطة تحقق Hugging Face الدقة نفسها.",
            "**توقع إجابات متطابقة.** قد تغيّر الصيغ والإعدادات الافتراضية ومعاملات أخذ العينات الناتج.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "الأسئلة الشائعة",
          faqs: [
            { q: "هل Ollama أبطأ من llama.cpp؟", a: "ليس بمقدار ثابت، فالأمر يعتمد على الإصدار والإعدادات والنموذج والعتاد. يختار Ollama كثيرًا من الإعدادات نيابة عنك، فقارن بالنموذج والدقة وطول السياق نفسها." },
            { q: "هل vLLM أسرع من llama.cpp؟", a: "صُمم vLLM للإنتاجية العالية مع طلبات متزامنة كثيرة. أما مع مستخدم واحد فتتوقف النتيجة على العتاد والنموذج، ولم نقِسها." },
            { q: "أيها يناسب المبتدئ؟", a: "Ollama، لأن أمرًا واحدًا ينزّل النموذج ويشغّله." },
            { q: "هل يعمل vLLM على Mac؟", a: "نعم على Apple Silicon عبر الإضافة vLLM-Metal التي يرعاها المجتمع. وتوجد أيضًا نسخة للمعالج المركزي." },
            { q: "هل يستطيع vLLM تحميل ملفات GGUF؟", a: "نعم باستخدام إضافة GGUF المنفصلة. ويصف توثيق vLLM هذا الدعم بأنه تجريبي للغاية وغير محسّن بالقدر الكافي." },
            { q: "هل يمكنني تشغيل الثلاثة على جهاز واحد؟", a: "نعم على منافذ مختلفة، إذا كانت الذاكرة تكفي للنماذج المحمّلة." },
          ],
        },
        relatedReading: {
          title: "قراءات ذات صلة",
          items: [
            "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)",
            "[مقارنة Ollama وLM Studio](/ar/local-llms/ollama-vs-lm-studio)",
            "[طريقة تثبيت Ollama](/ar/local-llms/how-to-install-ollama)",
            "[واجهة API محلية متوافقة مع OpenAI](/ar/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI وvLLM وllama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/ar/power-local-llm/llama-swap-review)",
            "[RamaLama](/ar/power-local-llm/ramalama-review)",
            "[llamactl](/ar/power-local-llm/llamactl-review)",
            "[Paddler](/ar/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "المصادر",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Interfaces',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-pt.webp",
      title: "llama.cpp vs Ollama vs vLLM 2026: velocidade e GPUs",
      seoTitle: "llama.cpp vs Ollama vs vLLM 2026: velocidade e GPUs",
      intro: "llama.cpp, Ollama e vLLM rodam modelos de linguagem de pesos abertos no seu próprio hardware e todos oferecem uma API compatível com a OpenAI. Eles diferem no quanto você precisa configurar e no objetivo de cada um. Esta comparação se baseia na documentação oficial dos projetos; a PromptQuorum não fez testes de velocidade.",
      metaDescription: "llama.cpp, Ollama e vLLM comparados: o Ollama é mais lento? Qual atende muitos usuários, qual roda em Mac, Windows ou AMD e como iniciar cada API.",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Escolha o Ollama para colocar um modelo no ar pelo caminho mais curto, o llama.cpp se quiser controlar cada ajuste e o vLLM quando um servidor precisa responder a muitas requisições ao mesmo tempo. Os três aceitam requisições paralelas.**",
      audience: 'Desenvolvedores familiarizados com Ollama ou LM Studio que otimizam fluxos de trabalho com LLMs locais',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM Backend',
      readTime: '5 min de leitura',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp vs Ollama vs vLLM 2026: velocidade e GPUs",
        "description": "llama.cpp, Ollama e vLLM comparados: o Ollama é mais lento? Qual atende muitos usuários, qual roda em Mac, Windows ou AMD e como iniciar cada API.",
        "url": "https://www.promptquorum.com/pt/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "O Ollama é mais lento que o llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Não em um valor fixo. Depende da versão, dos ajustes, do modelo e do hardware. O Ollama escolhe muitos ajustes por você, então compare com o mesmo modelo, precisão e contexto."
            }
          },
          {
            "@type": "Question",
            "name": "O vLLM é mais rápido que o llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "O vLLM é projetado para vazão com muitas requisições simultâneas. Com um único usuário o resultado depende do hardware e do modelo, e não o medimos."
            }
          },
          {
            "@type": "Question",
            "name": "Qual é o melhor para iniciantes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "O Ollama, porque um único comando baixa e roda um modelo."
            }
          },
          {
            "@type": "Question",
            "name": "O vLLM funciona no Mac?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Em Apple Silicon sim, com o plugin vLLM-Metal mantido pela comunidade. Também há uma versão para CPU."
            }
          },
          {
            "@type": "Question",
            "name": "O vLLM carrega arquivos GGUF?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sim, com o plugin GGUF separado. A documentação do vLLM chama esse suporte de altamente experimental e pouco otimizado."
            }
          },
          {
            "@type": "Question",
            "name": "Posso rodar os três na mesma máquina?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sim, em portas diferentes, se houver memória suficiente para os modelos carregados."
            }
          }
        ]
      },
      toc: [
        { label: "Principais pontos", anchor: "#tldr" },
        { label: "llama.cpp, Ollama e vLLM lado a lado", anchor: "#features" },
        { label: "O Ollama é mais lento que o llama.cpp, e o vLLM é mais rápido?", anchor: "#speed" },
        { label: "Os três atendem várias requisições ao mesmo tempo", anchor: "#batching" },
        { label: "Hardware e sistema operacional pesam muito", anchor: "#hardware" },
        { label: "O Ollama é o que exige menos passos", anchor: "#setup" },
        { label: "Os três oferecem uma API compatível com a OpenAI", anchor: "#api" },
        { label: "Qual você deve usar?", anchor: "#when" },
        { label: "Erros comuns na escolha", anchor: "#mistakes" },
        { label: "Perguntas frequentes", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "Principais pontos",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "O Ollama é o mais simples de iniciar, o llama.cpp dá o controle mais direto e o vLLM é um motor de serviço projetado para muitas requisições simultâneas." },
            { type: "plain-terms", text: "Os três são programas que rodam um modelo de IA no seu computador ou servidor. O Ollama faz quase toda a configuração, o llama.cpp permite ajustar os detalhes e o vLLM é feito para servidores usados por muitas pessoas." },
          ],
          items: [
            "**Ollama:** instale e execute `ollama run <model>`. As requisições paralelas são ajustadas com `OLLAMA_NUM_PARALLEL`.",
            "**llama.cpp:** `llama serve` inicia um servidor compatível com a OpenAI, com batching contínuo ativado por padrão.",
            "**vLLM:** `vllm serve <model>` no Linux; construído em torno do batching contínuo.",
            "**Mac:** llama.cpp e Ollama usam Metal; o vLLM precisa do plugin comunitário vLLM-Metal.",
            "**Velocidade:** não existe um ranking único. Meça com o seu modelo e o seu hardware.",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp, Ollama e vLLM lado a lado",
          content: "**As maiores diferenças estão na instalação, no formato do modelo e nos sistemas operacionais.**",
          columns: ["Aspecto", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"Aspecto": "Foco principal", "llama.cpp": "Inferência local flexível", "Ollama": "Uso local simples", "vLLM": "Atender muitas requisições"},
            {"Aspecto": "Instalação", "llama.cpp": "Gerenciador de pacotes ou binário", "Ollama": "Instalador ou script", "vLLM": "Pacote Python"},
            {"Aspecto": "Formato de modelo", "llama.cpp": "GGUF", "Ollama": "Biblioteca Ollama, importa GGUF", "vLLM": "Hugging Face; GGUF com plugin"},
            {"Aspecto": "Requisições paralelas", "llama.cpp": "Sim, slots do servidor", "Ollama": "Sim, configurável", "vLLM": "Sim, batching contínuo"},
            {"Aspecto": "Várias GPUs", "llama.cpp": "Sim, modos de divisão", "Ollama": "Sim, divide modelos grandes", "vLLM": "Sim"},
            {"Aspecto": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "Com o plugin vLLM-Metal"},
            {"Aspecto": "Windows", "llama.cpp": "Sim", "Ollama": "Sim", "vLLM": "Via WSL"},
            {"Aspecto": "Licença", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "O Ollama é mais lento que o llama.cpp, e o vLLM é mais rápido?",
          content: "**Não há um percentual fixo: a velocidade depende do modelo, da quantização, do tamanho do contexto, do hardware, da versão e do número de requisições simultâneas.** Não medimos os três entre si, por isso não informamos tokens por segundo. Para comparar de forma justa:",
          items: [
            "Use o mesmo modelo, com a mesma precisão e o mesmo tamanho de contexto.",
            "Confira se o modelo está inteiro na GPU em cada ferramenta.",
            "Meça separadamente uma requisição única e várias em paralelo; a ordem pode mudar.",
            "Use `ollama run <model> --verbose` no Ollama, `llama-bench` no llama.cpp e `vllm bench serve` no vLLM. Elas medem de formas diferentes, então para uma comparação direta envie as mesmas requisições a cada servidor de API e cronometre.",
          ],
        },
        batching: {
          id: "batching",
          title: "Os três atendem várias requisições ao mesmo tempo",
          content: "**A diferença está no foco do projeto, não em ter ou não o recurso.**",
          items: [
            "**vLLM:** batching contínuo das requisições, prefill em blocos e cache de prefixos. É o projetado para muitos usuários.",
            "**llama.cpp:** o servidor aceita decodificação paralela para vários usuários. O batching contínuo vem ativado; `--parallel` define o número de slots.",
            "**Ollama:** `OLLAMA_NUM_PARALLEL` define quantas requisições um modelo processa ao mesmo tempo. Fora do MLX em hardware Apple, o padrão é 1, e mais slots exigem mais memória.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "Hardware e sistema operacional pesam muito",
          content: "**llama.cpp e Ollama rodam em macOS, Windows e Linux; o vLLM é feito para Linux.**",
          items: [
            "**llama.cpp:** os backends incluem Metal, CUDA e Vulkan. Várias GPUs podem dividir um modelo com `--split-mode`.",
            "**Ollama:** suporta GPUs NVIDIA e AMD, Apple Metal e Vulkan. Um modelo que não cabe em uma GPU é distribuído entre todas as disponíveis.",
            "**vLLM:** suporta GPUs NVIDIA, AMD e Intel e também CPUs. Apple Silicon funciona com o plugin comunitário vLLM-Metal. No Windows, use o WSL.",
          ],
        },
        setup: {
          id: "setup",
          title: "O Ollama é o que exige menos passos",
          content: "**Com os requisitos atendidos, cada ferramenta inicia com um ou dois comandos.** O bloco de código mostra uma forma para cada; o vLLM precisa de Linux e Python 3.11 a 3.14.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "Os três oferecem uma API compatível com a OpenAI",
          content: "**Um programa escrito para a API da OpenAI geralmente pode apontar para qualquer um deles trocando a URL base.** Nem todo servidor cobre todos os recursos da OpenAI.",
          items: [
            "**llama.cpp:** o projeto não promete compatibilidade total, mas diz que ela basta para muitos aplicativos.",
            "**Ollama:** URL base `http://localhost:11434/v1/`.",
            "**vLLM:** servidor compatível com a OpenAI, também com a API Anthropic Messages.",
          ],
        },
        when: {
          id: "when",
          title: "Qual você deve usar?",
          items: [
            "**Conversar ou programar localmente com pouca configuração:** Ollama.",
            "**Ajustar camadas, divisão e opções do servidor, ou usar hardware incomum:** llama.cpp.",
            "**Atender uma equipe ou aplicação com muitos usuários simultâneos no Linux:** vLLM.",
            "**Você usa Mac:** comece com Ollama ou llama.cpp.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "Erros comuns na escolha",
          items: [
            "**Achar que llama.cpp e Ollama só aceitam uma requisição por vez.** Os dois aceitam requisições paralelas.",
            "**Achar que o vLLM exige uma placa NVIDIA.** GPUs AMD e Intel e CPUs também são suportadas.",
            "**Comparar velocidade com quantizações diferentes.** Um arquivo GGUF e um checkpoint do Hugging Face não têm necessariamente a mesma precisão.",
            "**Esperar respostas idênticas.** Formatos, padrões e parâmetros de amostragem diferentes podem mudar a saída.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Perguntas frequentes",
          faqs: [
            { q: "O Ollama é mais lento que o llama.cpp?", a: "Não em um valor fixo. Depende da versão, dos ajustes, do modelo e do hardware. O Ollama escolhe muitos ajustes por você, então compare com o mesmo modelo, precisão e contexto." },
            { q: "O vLLM é mais rápido que o llama.cpp?", a: "O vLLM é projetado para vazão com muitas requisições simultâneas. Com um único usuário o resultado depende do hardware e do modelo, e não o medimos." },
            { q: "Qual é o melhor para iniciantes?", a: "O Ollama, porque um único comando baixa e roda um modelo." },
            { q: "O vLLM funciona no Mac?", a: "Em Apple Silicon sim, com o plugin vLLM-Metal mantido pela comunidade. Também há uma versão para CPU." },
            { q: "O vLLM carrega arquivos GGUF?", a: "Sim, com o plugin GGUF separado. A documentação do vLLM chama esse suporte de altamente experimental e pouco otimizado." },
            { q: "Posso rodar os três na mesma máquina?", a: "Sim, em portas diferentes, se houver memória suficiente para os modelos carregados." },
          ],
        },
        relatedReading: {
          title: "Leituras relacionadas",
          items: [
            "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)",
            "[Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio)",
            "[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama)",
            "[API local compatível com a OpenAI](/pt/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/pt/power-local-llm/llama-swap-review)",
            "[RamaLama](/pt/power-local-llm/ramalama-review)",
            "[llamactl](/pt/power-local-llm/llamactl-review)",
            "[Paddler](/pt/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "Fontes",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    de: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Tools & Schnittstellen',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-de.webp",
      title: "llama.cpp vs Ollama vs vLLM 2026: Tempo, Setup und GPUs",
      seoTitle: "llama.cpp vs Ollama vs vLLM 2026: Tempo, Setup und GPUs",
      intro: "llama.cpp, Ollama und vLLM führen Sprachmodelle mit offenen Gewichten auf eigener Hardware aus und bieten alle eine OpenAI-kompatible API. Sie unterscheiden sich darin, wie viel Sie selbst einrichten und wofür sie gebaut sind. Dieser Vergleich beruht auf der offiziellen Dokumentation der Projekte; PromptQuorum hat keine Geschwindigkeitstests durchgeführt.",
      metaDescription: "llama.cpp, Ollama und vLLM im Vergleich: Ist Ollama langsamer, was bedient viele Nutzer, was läuft auf Mac, Windows oder AMD und wie startet die API?",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Nehmen Sie Ollama für den kürzesten Weg zum laufenden Modell, llama.cpp, wenn Sie jede Einstellung selbst steuern wollen, und vLLM, wenn ein Server viele Anfragen gleichzeitig beantworten muss. Alle drei können Anfragen parallel verarbeiten.**",
      audience: 'Entwickler, die mit Ollama oder LM Studio vertraut sind und ihren lokalen LLM-Workflow optimieren möchten',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM-Backend',
      readTime: '5 Min. Lesezeit',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp vs Ollama vs vLLM 2026: Tempo, Setup und GPUs",
        "description": "llama.cpp, Ollama und vLLM im Vergleich: Ist Ollama langsamer, was bedient viele Nutzer, was läuft auf Mac, Windows oder AMD und wie startet die API?",
        "url": "https://www.promptquorum.com/de/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Ist Ollama langsamer als llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nicht um einen festen Betrag. Es hängt von Version, Einstellungen, Modell und Hardware ab. Ollama wählt viele Einstellungen selbst, vergleichen Sie also mit gleichem Modell, gleicher Genauigkeit und Kontextlänge."
            }
          },
          {
            "@type": "Question",
            "name": "Ist vLLM schneller als llama.cpp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLM ist auf Durchsatz bei vielen gleichzeitigen Anfragen ausgelegt. Bei einem einzelnen Nutzer hängt das Ergebnis von Hardware und Modell ab; wir haben es nicht gemessen."
            }
          },
          {
            "@type": "Question",
            "name": "Was eignet sich für Einsteiger?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama, weil ein Befehl ein Modell herunterlädt und startet."
            }
          },
          {
            "@type": "Question",
            "name": "Läuft vLLM auf einem Mac?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Auf Apple Silicon ja, über das von der Community gepflegte Plugin vLLM-Metal. Außerdem gibt es eine CPU-Variante."
            }
          },
          {
            "@type": "Question",
            "name": "Kann vLLM GGUF-Dateien laden?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ja, mit dem separaten GGUF-Plugin. Die vLLM-Dokumentation nennt die GGUF-Unterstützung hochexperimentell und wenig optimiert."
            }
          },
          {
            "@type": "Question",
            "name": "Kann ich alle drei auf einem Rechner betreiben?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ja, auf verschiedenen Ports, wenn der Speicher für die geladenen Modelle reicht."
            }
          }
        ]
      },
      toc: [
        { label: "Das Wichtigste in Kürze", anchor: "#tldr" },
        { label: "llama.cpp, Ollama und vLLM im direkten Vergleich", anchor: "#features" },
        { label: "Ist Ollama langsamer als llama.cpp, und ist vLLM schneller?", anchor: "#speed" },
        { label: "Alle drei verarbeiten mehrere Anfragen gleichzeitig", anchor: "#batching" },
        { label: "Hardware und Betriebssystem entscheiden viel", anchor: "#hardware" },
        { label: "Ollama braucht die wenigsten Schritte", anchor: "#setup" },
        { label: "Alle drei bieten eine OpenAI-kompatible API", anchor: "#api" },
        { label: "Welches Tool sollten Sie nehmen?", anchor: "#when" },
        { label: "Häufige Fehler bei der Auswahl", anchor: "#mistakes" },
        { label: "Häufige Fragen", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "Das Wichtigste in Kürze",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama ist am einfachsten zu starten, llama.cpp bietet die direkteste Kontrolle, und vLLM ist eine Serving-Engine für viele gleichzeitige Anfragen." },
            { type: "plain-terms", text: "Alle drei sind Programme, die ein KI-Modell auf Ihrem Rechner oder Server ausführen. Ollama nimmt Ihnen die meiste Einrichtung ab, llama.cpp lässt Sie Details einstellen, und vLLM ist für Server gedacht, die viele Menschen nutzen." },
          ],
          items: [
            "**Ollama:** installieren, dann `ollama run <model>`. Parallele Anfragen stellen Sie mit `OLLAMA_NUM_PARALLEL` ein.",
            "**llama.cpp:** `llama serve` startet einen OpenAI-kompatiblen Server, Continuous Batching ist standardmäßig aktiv.",
            "**vLLM:** `vllm serve <model>` unter Linux; rund um Continuous Batching gebaut.",
            "**Mac:** llama.cpp und Ollama nutzen Metal; vLLM braucht das Community-Plugin vLLM-Metal.",
            "**Tempo:** Es gibt keine allgemeine Rangfolge. Messen Sie mit Ihrem Modell auf Ihrer Hardware.",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp, Ollama und vLLM im direkten Vergleich",
          content: "**Die größten Unterschiede liegen bei Installation, Modellformat und Betriebssystemen.**",
          columns: ["Merkmal", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"Merkmal": "Hauptzweck", "llama.cpp": "Flexible lokale Inferenz", "Ollama": "Einfache lokale Nutzung", "vLLM": "Viele Anfragen bedienen"},
            {"Merkmal": "Installation", "llama.cpp": "Paketmanager oder Binary", "Ollama": "Installer oder Skript", "vLLM": "Python-Paket"},
            {"Merkmal": "Modellformat", "llama.cpp": "GGUF", "Ollama": "Ollama-Bibliothek, GGUF-Import", "vLLM": "Hugging Face; GGUF per Plugin"},
            {"Merkmal": "Parallele Anfragen", "llama.cpp": "Ja, Server-Slots", "Ollama": "Ja, einstellbar", "vLLM": "Ja, Continuous Batching"},
            {"Merkmal": "Mehrere GPUs", "llama.cpp": "Ja, Split-Modi", "Ollama": "Ja, verteilt große Modelle", "vLLM": "Ja"},
            {"Merkmal": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "Per Plugin vLLM-Metal"},
            {"Merkmal": "Windows", "llama.cpp": "Ja", "Ollama": "Ja", "vLLM": "Über WSL"},
            {"Merkmal": "Lizenz", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "Ist Ollama langsamer als llama.cpp, und ist vLLM schneller?",
          content: "**Einen festen Prozentwert gibt es nicht: Das Tempo hängt von Modell, Quantisierung, Kontextlänge, Hardware, Version und der Zahl gleichzeitiger Anfragen ab.** Wir haben die drei nicht gegeneinander gemessen und nennen deshalb keine Tokens pro Sekunde. So vergleichen Sie fair:",
          items: [
            "Dasselbe Modell in derselben Genauigkeit und mit derselben Kontextlänge verwenden.",
            "Prüfen, dass das Modell in jedem Tool vollständig auf der GPU liegt.",
            "Eine einzelne Anfrage und mehrere parallele Anfragen getrennt messen; die Reihenfolge kann sich ändern.",
            "`ollama run <model> --verbose` für Ollama, `llama-bench` für llama.cpp und `vllm bench serve` für vLLM nutzen. Die Werkzeuge messen unterschiedlich, für einen direkten Vergleich schicken Sie deshalb dieselben Anfragen an jeden API-Server und stoppen die Zeit.",
          ],
        },
        batching: {
          id: "batching",
          title: "Alle drei verarbeiten mehrere Anfragen gleichzeitig",
          content: "**Der Unterschied liegt im Schwerpunkt, nicht darin, ob die Funktion vorhanden ist.**",
          items: [
            "**vLLM:** Continuous Batching eingehender Anfragen, Chunked Prefill und Prefix-Caching. Es ist von Grund auf für viele Nutzer ausgelegt.",
            "**llama.cpp:** Der Server unterstützt paralleles Decoding für mehrere Nutzer. Continuous Batching ist standardmäßig an; `--parallel` legt die Zahl der Slots fest.",
            "**Ollama:** `OLLAMA_NUM_PARALLEL` bestimmt, wie viele Anfragen ein Modell gleichzeitig bearbeitet. Außerhalb von MLX auf Apple-Hardware ist der Standard 1, und mehr Slots brauchen mehr Speicher.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "Hardware und Betriebssystem entscheiden viel",
          content: "**llama.cpp und Ollama laufen unter macOS, Windows und Linux; vLLM ist für Linux gemacht.**",
          items: [
            "**llama.cpp:** Backends sind unter anderem Metal, CUDA und Vulkan. Mit `--split-mode` teilen sich mehrere GPUs ein Modell.",
            "**Ollama:** unterstützt NVIDIA- und AMD-GPUs, Apple Metal und Vulkan. Passt ein Modell nicht auf eine GPU, wird es auf alle verfügbaren verteilt.",
            "**vLLM:** unterstützt GPUs von NVIDIA, AMD und Intel sowie CPUs. Apple Silicon läuft über das Community-Plugin vLLM-Metal. Unter Windows nutzen Sie WSL.",
          ],
        },
        setup: {
          id: "setup",
          title: "Ollama braucht die wenigsten Schritte",
          content: "**Sind die Voraussetzungen erfüllt, startet jedes Tool mit ein oder zwei Befehlen.** Der Codeblock zeigt je einen Weg; vLLM braucht Linux und Python 3.11 bis 3.14.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "Alle drei bieten eine OpenAI-kompatible API",
          content: "**Programme für die OpenAI-API lassen sich meist auf jedes der drei umstellen, indem Sie die Basis-URL ändern.** Nicht jede OpenAI-Funktion wird von jedem Server abgedeckt.",
          items: [
            "**llama.cpp:** Das Projekt verspricht keine vollständige Kompatibilität, nach seiner Erfahrung reicht sie aber für viele Apps.",
            "**Ollama:** Basis-URL `http://localhost:11434/v1/`.",
            "**vLLM:** OpenAI-kompatibler Server, zusätzlich mit Anthropic Messages API.",
          ],
        },
        when: {
          id: "when",
          title: "Welches Tool sollten Sie nehmen?",
          items: [
            "**Lokal chatten oder programmieren mit wenig Aufwand:** Ollama.",
            "**Layer, Aufteilung und Serveroptionen selbst einstellen oder ungewöhnliche Hardware nutzen:** llama.cpp.",
            "**Ein Team oder eine Anwendung mit vielen gleichzeitigen Nutzern unter Linux bedienen:** vLLM.",
            "**Sie nutzen einen Mac:** Beginnen Sie mit Ollama oder llama.cpp.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "Häufige Fehler bei der Auswahl",
          items: [
            "**Annehmen, llama.cpp und Ollama könnten nur eine Anfrage auf einmal.** Beide unterstützen parallele Anfragen.",
            "**Annehmen, vLLM brauche eine NVIDIA-Karte.** Auch AMD- und Intel-GPUs sowie CPUs werden unterstützt.",
            "**Tempo bei verschiedenen Quantisierungen vergleichen.** Eine GGUF-Datei und ein Hugging-Face-Checkpoint haben nicht zwingend dieselbe Genauigkeit.",
            "**Identische Antworten erwarten.** Andere Formate, Voreinstellungen und Sampling-Werte können die Ausgabe verändern.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Häufige Fragen",
          faqs: [
            { q: "Ist Ollama langsamer als llama.cpp?", a: "Nicht um einen festen Betrag. Es hängt von Version, Einstellungen, Modell und Hardware ab. Ollama wählt viele Einstellungen selbst, vergleichen Sie also mit gleichem Modell, gleicher Genauigkeit und Kontextlänge." },
            { q: "Ist vLLM schneller als llama.cpp?", a: "vLLM ist auf Durchsatz bei vielen gleichzeitigen Anfragen ausgelegt. Bei einem einzelnen Nutzer hängt das Ergebnis von Hardware und Modell ab; wir haben es nicht gemessen." },
            { q: "Was eignet sich für Einsteiger?", a: "Ollama, weil ein Befehl ein Modell herunterlädt und startet." },
            { q: "Läuft vLLM auf einem Mac?", a: "Auf Apple Silicon ja, über das von der Community gepflegte Plugin vLLM-Metal. Außerdem gibt es eine CPU-Variante." },
            { q: "Kann vLLM GGUF-Dateien laden?", a: "Ja, mit dem separaten GGUF-Plugin. Die vLLM-Dokumentation nennt die GGUF-Unterstützung hochexperimentell und wenig optimiert." },
            { q: "Kann ich alle drei auf einem Rechner betreiben?", a: "Ja, auf verschiedenen Ports, wenn der Speicher für die geladenen Modelle reicht." },
          ],
        },
        relatedReading: {
          title: "Weiterlesen",
          items: [
            "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)",
            "[Ollama vs LM Studio](/de/local-llms/ollama-vs-lm-studio)",
            "[Ollama installieren](/de/local-llms/how-to-install-ollama)",
            "[Lokale OpenAI-kompatible API](/de/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI vs vLLM vs llama.cpp](/de/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/de/power-local-llm/llama-swap-review)",
            "[RamaLama](/de/power-local-llm/ramalama-review)",
            "[llamactl](/de/power-local-llm/llamactl-review)",
            "[Paddler](/de/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "Quellen",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Outils & Interfaces',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-fr.webp",
      title: "llama.cpp vs Ollama vs vLLM 2026 : vitesse et GPU",
      seoTitle: "llama.cpp vs Ollama vs vLLM 2026 : vitesse et GPU",
      intro: "llama.cpp, Ollama et vLLM exécutent des modèles de langage à poids ouverts sur votre propre matériel et proposent tous une API compatible OpenAI. Ils diffèrent par ce que vous devez configurer et par leur usage prévu. Ce comparatif s'appuie sur la documentation officielle de chaque projet ; PromptQuorum n'a réalisé aucun test de vitesse.",
      metaDescription: "llama.cpp, Ollama et vLLM comparés : Ollama est-il plus lent, lequel sert de nombreux utilisateurs et lequel tourne sur Mac, Windows ou GPU AMD ?",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**Choisissez Ollama pour lancer un modèle au plus vite, llama.cpp pour contrôler chaque réglage, et vLLM lorsqu'un serveur doit répondre à de nombreuses requêtes en même temps. Les trois gèrent les requêtes parallèles.**",
      audience: 'Développeurs familiers avec Ollama ou LM Studio souhaitant optimiser leurs workflows LLM locaux',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM Backend',
      readTime: '5 min de lecture',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp vs Ollama vs vLLM 2026 : vitesse et GPU",
        "description": "llama.cpp, Ollama et vLLM comparés : Ollama est-il plus lent, lequel sert de nombreux utilisateurs et lequel tourne sur Mac, Windows ou GPU AMD ?",
        "url": "https://www.promptquorum.com/fr/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Ollama est-il plus lent que llama.cpp ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Pas d'une valeur fixe. Cela dépend de la version, des réglages, du modèle et du matériel. Ollama choisit beaucoup de réglages lui-même : comparez avec le même modèle, la même précision et le même contexte."
            }
          },
          {
            "@type": "Question",
            "name": "vLLM est-il plus rapide que llama.cpp ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLM est conçu pour le débit avec de nombreuses requêtes simultanées. Pour un seul utilisateur, le résultat dépend du matériel et du modèle ; nous ne l'avons pas mesuré."
            }
          },
          {
            "@type": "Question",
            "name": "Que choisir quand on débute ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama, car une seule commande télécharge et lance un modèle."
            }
          },
          {
            "@type": "Question",
            "name": "vLLM fonctionne-t-il sur Mac ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sur Apple Silicon, oui, grâce au plugin communautaire vLLM-Metal. Une version CPU existe aussi."
            }
          },
          {
            "@type": "Question",
            "name": "vLLM peut-il charger des fichiers GGUF ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Oui, avec le plugin GGUF séparé. La documentation de vLLM qualifie ce support de très expérimental et peu optimisé."
            }
          },
          {
            "@type": "Question",
            "name": "Puis-je faire tourner les trois sur une seule machine ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Oui, sur des ports différents, si la mémoire suffit pour les modèles chargés."
            }
          }
        ]
      },
      toc: [
        { label: "L'essentiel", anchor: "#tldr" },
        { label: "llama.cpp, Ollama et vLLM côte à côte", anchor: "#features" },
        { label: "Ollama est-il plus lent que llama.cpp, et vLLM plus rapide ?", anchor: "#speed" },
        { label: "Les trois traitent plusieurs requêtes à la fois", anchor: "#batching" },
        { label: "Le matériel et le système comptent beaucoup", anchor: "#hardware" },
        { label: "Ollama demande le moins d'étapes", anchor: "#setup" },
        { label: "Les trois proposent une API compatible OpenAI", anchor: "#api" },
        { label: "Lequel choisir ?", anchor: "#when" },
        { label: "Erreurs fréquentes au moment de choisir", anchor: "#mistakes" },
        { label: "Questions fréquentes", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "L'essentiel",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama est le plus simple à démarrer, llama.cpp offre le contrôle le plus direct, et vLLM est un moteur de service conçu pour de nombreuses requêtes simultanées." },
            { type: "plain-terms", text: "Les trois sont des programmes qui font tourner un modèle d'IA sur votre ordinateur ou serveur. Ollama fait l'essentiel de la configuration, llama.cpp permet d'ajuster les détails, et vLLM vise les serveurs utilisés par beaucoup de personnes." },
          ],
          items: [
            "**Ollama :** installez, puis `ollama run <model>`. Les requêtes parallèles se règlent avec `OLLAMA_NUM_PARALLEL`.",
            "**llama.cpp :** `llama serve` lance un serveur compatible OpenAI, avec le batching continu activé par défaut.",
            "**vLLM :** `vllm serve <model>` sous Linux ; construit autour du batching continu.",
            "**Mac :** llama.cpp et Ollama utilisent Metal ; vLLM nécessite le plugin communautaire vLLM-Metal.",
            "**Vitesse :** il n'existe pas de classement unique. Mesurez avec votre modèle et votre matériel.",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp, Ollama et vLLM côte à côte",
          content: "**Les principales différences portent sur l'installation, le format des modèles et les systèmes pris en charge.**",
          columns: ["Critère", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"Critère": "Usage principal", "llama.cpp": "Inférence locale flexible", "Ollama": "Usage local simple", "vLLM": "Servir beaucoup de requêtes"},
            {"Critère": "Installation", "llama.cpp": "Gestionnaire de paquets ou binaire", "Ollama": "Installeur ou script", "vLLM": "Paquet Python"},
            {"Critère": "Format de modèle", "llama.cpp": "GGUF", "Ollama": "Bibliothèque Ollama, import GGUF", "vLLM": "Hugging Face ; GGUF via plugin"},
            {"Critère": "Requêtes parallèles", "llama.cpp": "Oui, slots du serveur", "Ollama": "Oui, réglable", "vLLM": "Oui, batching continu"},
            {"Critère": "Plusieurs GPU", "llama.cpp": "Oui, modes de répartition", "Ollama": "Oui, répartit les gros modèles", "vLLM": "Oui"},
            {"Critère": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "Via le plugin vLLM-Metal"},
            {"Critère": "Windows", "llama.cpp": "Oui", "Ollama": "Oui", "vLLM": "Via WSL"},
            {"Critère": "Licence", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "Ollama est-il plus lent que llama.cpp, et vLLM plus rapide ?",
          content: "**Il n'y a pas de pourcentage fixe : la vitesse dépend du modèle, de la quantification, de la longueur de contexte, du matériel, de la version et du nombre de requêtes simultanées.** Nous n'avons pas mesuré les trois entre eux et ne donnons donc aucun chiffre en tokens par seconde. Pour comparer équitablement :",
          items: [
            "Utilisez le même modèle, à la même précision et avec la même longueur de contexte.",
            "Vérifiez que le modèle est entièrement sur le GPU dans chaque outil.",
            "Mesurez séparément une requête seule et plusieurs requêtes parallèles ; l'ordre peut changer.",
            "Utilisez `ollama run <model> --verbose` pour Ollama, `llama-bench` pour llama.cpp et `vllm bench serve` pour vLLM. Ces outils ne mesurent pas de la même façon : pour une comparaison directe, envoyez les mêmes requêtes à chaque serveur API et chronométrez.",
          ],
        },
        batching: {
          id: "batching",
          title: "Les trois traitent plusieurs requêtes à la fois",
          content: "**La différence tient à l'orientation de la conception, pas à la présence ou l'absence de la fonction.**",
          items: [
            "**vLLM :** batching continu des requêtes entrantes, préremplissage par morceaux et cache de préfixes. C'est celui qui est conçu pour de nombreux utilisateurs.",
            "**llama.cpp :** le serveur prend en charge le décodage parallèle pour plusieurs utilisateurs. Le batching continu est actif par défaut ; `--parallel` fixe le nombre de slots.",
            "**Ollama :** `OLLAMA_NUM_PARALLEL` fixe le nombre de requêtes qu'un modèle traite simultanément. Hors MLX sur matériel Apple, la valeur par défaut est 1, et davantage de slots demandent plus de mémoire.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "Le matériel et le système comptent beaucoup",
          content: "**llama.cpp et Ollama tournent sous macOS, Windows et Linux ; vLLM est conçu pour Linux.**",
          items: [
            "**llama.cpp :** les backends incluent Metal, CUDA et Vulkan. Plusieurs GPU peuvent se partager un modèle avec `--split-mode`.",
            "**Ollama :** prend en charge les GPU NVIDIA et AMD, Apple Metal et Vulkan. Un modèle trop grand pour un GPU est réparti sur tous les GPU disponibles.",
            "**vLLM :** prend en charge les GPU NVIDIA, AMD et Intel ainsi que les CPU. Apple Silicon passe par le plugin communautaire vLLM-Metal. Sous Windows, utilisez WSL.",
          ],
        },
        setup: {
          id: "setup",
          title: "Ollama demande le moins d'étapes",
          content: "**Une fois les prérequis réunis, chaque outil démarre en une ou deux commandes.** Le bloc de code montre une méthode pour chacun ; vLLM exige Linux et Python 3.11 à 3.14.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "Les trois proposent une API compatible OpenAI",
          content: "**Un programme écrit pour l'API OpenAI peut généralement viser l'un des trois en changeant l'URL de base.** Chaque serveur ne couvre pas toutes les fonctions d'OpenAI.",
          items: [
            "**llama.cpp :** le projet ne revendique pas une compatibilité complète, mais indique qu'elle suffit pour de nombreuses applications.",
            "**Ollama :** URL de base `http://localhost:11434/v1/`.",
            "**vLLM :** serveur compatible OpenAI, avec aussi une API Anthropic Messages.",
          ],
        },
        when: {
          id: "when",
          title: "Lequel choisir ?",
          items: [
            "**Discuter ou coder en local avec peu de configuration :** Ollama.",
            "**Régler les couches, la répartition et le serveur, ou utiliser un matériel inhabituel :** llama.cpp.",
            "**Servir une équipe ou une application avec beaucoup d'utilisateurs simultanés sous Linux :** vLLM.",
            "**Vous êtes sur Mac :** commencez par Ollama ou llama.cpp.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "Erreurs fréquentes au moment de choisir",
          items: [
            "**Croire que llama.cpp et Ollama ne traitent qu'une requête à la fois.** Les deux gèrent les requêtes parallèles.",
            "**Croire que vLLM exige une carte NVIDIA.** Les GPU AMD et Intel et les CPU sont aussi pris en charge.",
            "**Comparer la vitesse avec des quantifications différentes.** Un fichier GGUF et un checkpoint Hugging Face n'ont pas forcément la même précision.",
            "**Attendre des réponses identiques.** Les formats, réglages par défaut et paramètres d'échantillonnage peuvent modifier le résultat.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "Questions fréquentes",
          faqs: [
            { q: "Ollama est-il plus lent que llama.cpp ?", a: "Pas d'une valeur fixe. Cela dépend de la version, des réglages, du modèle et du matériel. Ollama choisit beaucoup de réglages lui-même : comparez avec le même modèle, la même précision et le même contexte." },
            { q: "vLLM est-il plus rapide que llama.cpp ?", a: "vLLM est conçu pour le débit avec de nombreuses requêtes simultanées. Pour un seul utilisateur, le résultat dépend du matériel et du modèle ; nous ne l'avons pas mesuré." },
            { q: "Que choisir quand on débute ?", a: "Ollama, car une seule commande télécharge et lance un modèle." },
            { q: "vLLM fonctionne-t-il sur Mac ?", a: "Sur Apple Silicon, oui, grâce au plugin communautaire vLLM-Metal. Une version CPU existe aussi." },
            { q: "vLLM peut-il charger des fichiers GGUF ?", a: "Oui, avec le plugin GGUF séparé. La documentation de vLLM qualifie ce support de très expérimental et peu optimisé." },
            { q: "Puis-je faire tourner les trois sur une seule machine ?", a: "Oui, sur des ports différents, si la mémoire suffit pour les modèles chargés." },
          ],
        },
        relatedReading: {
          title: "À lire aussi",
          items: [
            "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)",
            "[Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio)",
            "[Installer Ollama](/fr/local-llms/how-to-install-ollama)",
            "[API locale compatible OpenAI](/fr/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/fr/power-local-llm/llama-swap-review)",
            "[RamaLama](/fr/power-local-llm/ramalama-review)",
            "[llamactl](/fr/power-local-llm/llamactl-review)",
            "[Paddler](/fr/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "Sources",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'ツール＆インターフェイス',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-ja.webp",
      title: "llama.cpp・Ollamaの違いとvLLM 2026",
      seoTitle: "llama.cpp・Ollamaの違いとvLLM 2026",
      intro: "llama.cpp、Ollama、vLLMはいずれもオープンウェイトの言語モデルを自分のハードウェアで動かし、OpenAI互換APIを提供します。違いは、自分で設定する量と想定している用途です。この比較は各プロジェクトの公式ドキュメントに基づいており、PromptQuorumは速度テストを行っていません。",
      metaDescription: "llama.cpp、Ollama、vLLMを比較。Ollamaは遅いのか、多人数に向くのはどれか、Mac・Windows・AMDでの対応、各APIサーバーの起動方法を公式ドキュメントに基づいて解説します。",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**最短でモデルを動かすならOllama、設定を細かく制御したいならllama.cpp、1台のサーバーで多数のリクエストを同時にさばくならvLLMを選びます。3つとも並列リクエストに対応しています。**",
      audience: 'ローカルLLMワークフローを最適化したい、OllamaやLM Studioに慣れた開発者',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLMバックエンド',
      readTime: '5分で読める',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp・Ollamaの違いとvLLM 2026",
        "description": "llama.cpp、Ollama、vLLMを比較。Ollamaは遅いのか、多人数に向くのはどれか、Mac・Windows・AMDでの対応、各APIサーバーの起動方法を公式ドキュメントに基づいて解説します。",
        "url": "https://www.promptquorum.com/ja/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "llama.cppとOllamaの違いは何ですか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollamaはインストールとモデル管理をまとめて行うツールで、少ない操作でモデルを動かせます。llama.cppはサーバーや分割などの設定を直接指定できる推論ソフトです。どちらもOpenAI互換APIと並列リクエストに対応しています。"
            }
          },
          {
            "@type": "Question",
            "name": "Ollamaはllama.cppより遅いですか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "一定の差があるわけではありません。バージョン、設定、モデル、ハードウェアによります。Ollamaは多くの設定を自動で決めるため、モデル、精度、コンテキスト長をそろえて比べてください。"
            }
          },
          {
            "@type": "Question",
            "name": "vLLMはllama.cppより速いですか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLMは多数の同時リクエストでのスループットを重視した設計です。1人で使う場合はハードウェアとモデル次第で、当サイトでは測定していません。"
            }
          },
          {
            "@type": "Question",
            "name": "初心者にはどれが向いていますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollamaです。1つのコマンドでモデルのダウンロードと実行ができます。"
            }
          },
          {
            "@type": "Question",
            "name": "vLLMはMacで使えますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Apple Siliconでは、コミュニティが保守するプラグインvLLM-Metalで使えます。CPU版もあります。"
            }
          },
          {
            "@type": "Question",
            "name": "vLLMはGGUFファイルを読み込めますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "別途GGUFプラグインを入れれば可能です。vLLMのドキュメントは、この対応を非常に実験的で最適化が不十分だとしています。"
            }
          },
          {
            "@type": "Question",
            "name": "3つを1台で同時に動かせますか？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "読み込むモデル分のメモリがあれば、別々のポートで動かせます。"
            }
          }
        ]
      },
      toc: [
        { label: "要点", anchor: "#tldr" },
        { label: "llama.cpp・Ollama・vLLMの比較表", anchor: "#features" },
        { label: "Ollamaはllama.cppより遅い？ vLLMは速い？", anchor: "#speed" },
        { label: "3つとも複数のリクエストを同時に処理できる", anchor: "#batching" },
        { label: "ハードウェアとOSで選択肢が変わる", anchor: "#hardware" },
        { label: "手順が最も少ないのはOllama", anchor: "#setup" },
        { label: "3つともOpenAI互換APIを提供する", anchor: "#api" },
        { label: "どれを使うべきか", anchor: "#when" },
        { label: "選ぶときによくある誤解", anchor: "#mistakes" },
        { label: "よくある質問", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "要点",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollamaは始めるのが最も簡単で、llama.cppは細かく直接制御でき、vLLMは多数の同時リクエスト向けに設計された推論サーバーです。" },
            { type: "plain-terms", text: "3つとも、AIモデルを自分のパソコンやサーバーで動かすプログラムです。Ollamaは設定の大部分を自動で行い、llama.cppは細部を調整でき、vLLMは多くの人が使うサーバー向けです。" },
          ],
          items: [
            "**Ollama：** インストール後に`ollama run <model>`。並列数は`OLLAMA_NUM_PARALLEL`で設定します。",
            "**llama.cpp：** `llama serve`でOpenAI互換サーバーが起動し、連続バッチ処理は既定で有効です。",
            "**vLLM：** Linuxで`vllm serve <model>`。連続バッチ処理を中心に設計されています。",
            "**Mac：** llama.cppとOllamaはMetalを使います。vLLMはコミュニティ製プラグインvLLM-Metalが必要です。",
            "**速度：** 一律の順位はありません。使うモデルとハードウェアで測定してください。",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp・Ollama・vLLMの比較表",
          content: "**大きな違いは、インストール方法、モデル形式、対応OSです。**",
          columns: ["項目", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"項目": "主な用途", "llama.cpp": "柔軟なローカル推論", "Ollama": "手軽なローカル利用", "vLLM": "多数のリクエスト処理"},
            {"項目": "インストール", "llama.cpp": "パッケージ管理かバイナリ", "Ollama": "インストーラーかスクリプト", "vLLM": "Pythonパッケージ"},
            {"項目": "モデル形式", "llama.cpp": "GGUF", "Ollama": "Ollamaライブラリ、GGUF取込", "vLLM": "Hugging Face、GGUFは追加"},
            {"項目": "並列リクエスト", "llama.cpp": "対応（サーバースロット）", "Ollama": "対応（設定可能）", "vLLM": "対応（連続バッチ）"},
            {"項目": "複数GPU", "llama.cpp": "対応（分割モード）", "Ollama": "対応（大型モデルを分散）", "vLLM": "対応"},
            {"項目": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "vLLM-Metalプラグイン"},
            {"項目": "Windows", "llama.cpp": "対応", "Ollama": "対応", "vLLM": "WSL経由"},
            {"項目": "ライセンス", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "Ollamaはllama.cppより遅い？ vLLMは速い？",
          content: "**決まった割合はありません。速度はモデル、量子化、コンテキスト長、ハードウェア、バージョン、同時リクエスト数によって変わります。** 当サイトは3つを比較測定していないため、トークン毎秒の数値は掲載しません。公平に比べるには次のようにします。",
          items: [
            "同じモデルを、同じ精度とコンテキスト長で使う。",
            "どのツールでもモデル全体がGPUに載っていることを確認する。",
            "単一リクエストと複数の並列リクエストを分けて測る。順位が変わることがあります。",
            "Ollamaは`ollama run <model> --verbose`、llama.cppは`llama-bench`、vLLMは`vllm bench serve`で測れます。測り方が異なるため、直接比べる場合は同じリクエストを各APIサーバーに送って時間を計ります。",
          ],
        },
        batching: {
          id: "batching",
          title: "3つとも複数のリクエストを同時に処理できる",
          content: "**違いは機能の有無ではなく、設計の重点です。**",
          items: [
            "**vLLM：** 受信リクエストの連続バッチ処理、分割プリフィル、プレフィックスキャッシュを備え、多人数向けの提供を中心に設計されています。",
            "**llama.cpp：** サーバーは複数ユーザーの並列デコードに対応します。連続バッチ処理は既定で有効で、`--parallel`でスロット数を指定します。",
            "**Ollama：** `OLLAMA_NUM_PARALLEL`でモデルが同時に処理する数を指定します。Apple向けのMLX以外では既定値は1で、増やすほどメモリが必要です。",
          ],
        },
        hardware: {
          id: "hardware",
          title: "ハードウェアとOSで選択肢が変わる",
          content: "**llama.cppとOllamaはmacOS、Windows、Linuxで動きます。vLLMはLinux向けです。**",
          items: [
            "**llama.cpp：** Metal、CUDA、Vulkanなどに対応します。`--split-mode`で複数GPUにモデルを分割できます。",
            "**Ollama：** NVIDIAとAMDのGPU、Apple Metal、Vulkanに対応します。1枚のGPUに収まらないモデルは、利用可能な全GPUに分散されます。",
            "**vLLM：** NVIDIA、AMD、IntelのGPUとCPUに対応します。Apple Siliconはコミュニティ製のvLLM-Metalで動き、WindowsではWSLを使います。",
          ],
        },
        setup: {
          id: "setup",
          title: "手順が最も少ないのはOllama",
          content: "**前提条件がそろえば、どれも1〜2個のコマンドで起動できます。** 以下はそれぞれの一例です。vLLMにはLinuxとPython 3.11〜3.14が必要です。",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "3つともOpenAI互換APIを提供する",
          content: "**OpenAI API向けのプログラムは、多くの場合ベースURLを変えるだけで接続できます。** ただし、すべての機能が各サーバーで使えるわけではありません。",
          items: [
            "**llama.cpp：** 完全な互換性は保証していませんが、多くのアプリには十分だと説明しています。",
            "**Ollama：** ベースURLは`http://localhost:11434/v1/`です。",
            "**vLLM：** OpenAI互換サーバーで、Anthropic Messages APIにも対応します。",
          ],
        },
        when: {
          id: "when",
          title: "どれを使うべきか",
          items: [
            "**少ない設定でローカルのチャットやコーディングをしたい：** Ollama。",
            "**レイヤー、分割、サーバー設定を調整したい、または特殊なハードウェアを使う：** llama.cpp。",
            "**Linuxで多くの同時ユーザーがいるチームやアプリに提供する：** vLLM。",
            "**Macを使っている：** まずOllamaかllama.cppから。",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "選ぶときによくある誤解",
          items: [
            "**llama.cppとOllamaは一度に1件しか処理できないと考える。** どちらも並列リクエストに対応しています。",
            "**vLLMにはNVIDIA製GPUが必須だと考える。** AMDやIntelのGPU、CPUにも対応しています。",
            "**異なる量子化のまま速度を比べる。** GGUFファイルとHugging Faceのチェックポイントは精度が同じとは限りません。",
            "**同じ回答が返ると期待する。** 形式、既定値、サンプリング設定の違いで出力は変わります。",
          ],
        },
        faqSection: {
          id: "faq",
          title: "よくある質問",
          faqs: [
            { q: "llama.cppとOllamaの違いは何ですか？", a: "Ollamaはインストールとモデル管理をまとめて行うツールで、少ない操作でモデルを動かせます。llama.cppはサーバーや分割などの設定を直接指定できる推論ソフトです。どちらもOpenAI互換APIと並列リクエストに対応しています。" },
            { q: "Ollamaはllama.cppより遅いですか？", a: "一定の差があるわけではありません。バージョン、設定、モデル、ハードウェアによります。Ollamaは多くの設定を自動で決めるため、モデル、精度、コンテキスト長をそろえて比べてください。" },
            { q: "vLLMはllama.cppより速いですか？", a: "vLLMは多数の同時リクエストでのスループットを重視した設計です。1人で使う場合はハードウェアとモデル次第で、当サイトでは測定していません。" },
            { q: "初心者にはどれが向いていますか？", a: "Ollamaです。1つのコマンドでモデルのダウンロードと実行ができます。" },
            { q: "vLLMはMacで使えますか？", a: "Apple Siliconでは、コミュニティが保守するプラグインvLLM-Metalで使えます。CPU版もあります。" },
            { q: "vLLMはGGUFファイルを読み込めますか？", a: "別途GGUFプラグインを入れれば可能です。vLLMのドキュメントは、この対応を非常に実験的で最適化が不十分だとしています。" },
            { q: "3つを1台で同時に動かせますか？", a: "読み込むモデル分のメモリがあれば、別々のポートで動かせます。" },
          ],
        },
        relatedReading: {
          title: "関連記事",
          items: [
            "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)",
            "[OllamaとLM Studioの比較](/ja/local-llms/ollama-vs-lm-studio)",
            "[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama)",
            "[OpenAI互換のローカルAPI](/ja/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI・vLLM・llama.cpp比較](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/ja/power-local-llm/llama-swap-review)",
            "[RamaLama](/ja/power-local-llm/ramalama-review)",
            "[llamactl](/ja/power-local-llm/llamactl-review)",
            "[Paddler](/ja/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "出典",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: '工具与接口',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-zh.webp",
      title: "llama.cpp、Ollama、vLLM比较2026",
      seoTitle: "llama.cpp、Ollama、vLLM比较2026",
      intro: "llama.cpp、Ollama 和 vLLM 都能在你自己的硬件上运行开放权重语言模型，并且都提供兼容 OpenAI 的 API。区别在于需要你自行配置多少，以及各自面向的用途。本对比基于各项目的官方文档；PromptQuorum 没有做速度测试。",
      metaDescription: "对比 llama.cpp、Ollama 和 vLLM：Ollama 是否更慢，哪个适合多用户，在 Mac、Windows、AMD 上的支持情况，以及各自如何启动 API 服务器。内容基于官方文档。",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**想最快跑起一个模型选 Ollama，想控制每一项设置选 llama.cpp，需要一台服务器同时响应大量请求则选 vLLM。三者都支持并行请求。**",
      audience: '评估本地LLM推理后端选择的开发者和技术用户',
      educationalLevel: 'Intermediate',
      primaryTerm: '推理后端选择',
      readTime: '阅读约5分钟',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp、Ollama、vLLM比较2026",
        "description": "对比 llama.cpp、Ollama 和 vLLM：Ollama 是否更慢，哪个适合多用户，在 Mac、Windows、AMD 上的支持情况，以及各自如何启动 API 服务器。内容基于官方文档。",
        "url": "https://www.promptquorum.com/zh/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Ollama 比 llama.cpp 慢吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "没有固定差距，取决于版本、设置、模型和硬件。Ollama 会自动决定很多设置，比较时请保持模型、精度和上下文长度一致。"
            }
          },
          {
            "@type": "Question",
            "name": "vLLM 比 llama.cpp 快吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLM 的设计目标是在大量并发请求下提高吞吐量。单用户时结果取决于硬件和模型，我们没有测量过。"
            }
          },
          {
            "@type": "Question",
            "name": "新手应该用哪个？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama，一条命令就能下载并运行模型。"
            }
          },
          {
            "@type": "Question",
            "name": "vLLM 能在 Mac 上运行吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "在 Apple Silicon 上可以，通过社区维护的插件 vLLM-Metal。另外也有 CPU 版本。"
            }
          },
          {
            "@type": "Question",
            "name": "vLLM 能加载 GGUF 文件吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "可以，需要单独安装 GGUF 插件。vLLM 文档称该支持高度实验性且优化不足。"
            }
          },
          {
            "@type": "Question",
            "name": "三者能装在同一台机器上运行吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "可以，使用不同端口，只要内存足够加载模型。"
            }
          }
        ]
      },
      toc: [
        { label: "要点", anchor: "#tldr" },
        { label: "llama.cpp、Ollama、vLLM 逐项对比", anchor: "#features" },
        { label: "Ollama 比 llama.cpp 慢吗？vLLM 更快吗？", anchor: "#speed" },
        { label: "三者都能同时处理多个请求", anchor: "#batching" },
        { label: "硬件和操作系统很关键", anchor: "#hardware" },
        { label: "Ollama 的步骤最少", anchor: "#setup" },
        { label: "三者都提供兼容 OpenAI 的 API", anchor: "#api" },
        { label: "应该用哪一个？", anchor: "#when" },
        { label: "选择时的常见误区", anchor: "#mistakes" },
        { label: "常见问题", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "要点",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama 上手最简单，llama.cpp 的控制最直接，vLLM 是为大量并发请求设计的推理服务引擎。" },
            { type: "plain-terms", text: "三者都是在你的电脑或服务器上运行 AI 模型的程序。Ollama 替你完成大部分设置，llama.cpp 让你调整细节，vLLM 面向多人使用的服务器。" },
          ],
          items: [
            "**Ollama：** 安装后运行 `ollama run <model>`，并行请求数用 `OLLAMA_NUM_PARALLEL` 设置。",
            "**llama.cpp：** `llama serve` 启动兼容 OpenAI 的服务器，连续批处理默认开启。",
            "**vLLM：** 在 Linux 上运行 `vllm serve <model>`，围绕连续批处理构建。",
            "**Mac：** llama.cpp 和 Ollama 使用 Metal；vLLM 需要社区插件 vLLM-Metal。",
            "**速度：** 没有统一的排名，请用你的模型和硬件实测。",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp、Ollama、vLLM 逐项对比",
          content: "**最大的区别在于安装方式、模型格式和支持的操作系统。**",
          columns: ["项目", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"项目": "主要用途", "llama.cpp": "灵活的本地推理", "Ollama": "简便的本地使用", "vLLM": "服务大量请求"},
            {"项目": "安装", "llama.cpp": "包管理器或二进制文件", "Ollama": "安装程序或脚本", "vLLM": "Python 包"},
            {"项目": "模型格式", "llama.cpp": "GGUF", "Ollama": "Ollama 模型库，可导入 GGUF", "vLLM": "Hugging Face；GGUF 需插件"},
            {"项目": "并行请求", "llama.cpp": "支持（服务器槽位）", "Ollama": "支持（可配置）", "vLLM": "支持（连续批处理）"},
            {"项目": "多 GPU", "llama.cpp": "支持（多种切分模式）", "Ollama": "支持（分摊大模型）", "vLLM": "支持"},
            {"项目": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "通过 vLLM-Metal 插件"},
            {"项目": "Windows", "llama.cpp": "支持", "Ollama": "支持", "vLLM": "通过 WSL"},
            {"项目": "许可证", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "Ollama 比 llama.cpp 慢吗？vLLM 更快吗？",
          content: "**没有固定的百分比：速度取决于模型、量化方式、上下文长度、硬件、版本和并发请求数。** 我们没有对三者做对比测量，因此不给出每秒 token 数。要公平比较：",
          items: [
            "使用同一模型、相同精度和相同上下文长度。",
            "确认每个工具都把整个模型放在 GPU 上。",
            "单个请求和多个并行请求分开测量，排名可能不同。",
            "Ollama 用 `ollama run <model> --verbose`，llama.cpp 用 `llama-bench`，vLLM 用 `vllm bench serve`。三者测量方式不同，直接比较时应向各 API 服务器发送相同请求并计时。",
          ],
        },
        batching: {
          id: "batching",
          title: "三者都能同时处理多个请求",
          content: "**区别在于设计重点，而不是有没有这个功能。**",
          items: [
            "**vLLM：** 对传入请求做连续批处理，支持分块预填充和前缀缓存，是专为多用户服务设计的。",
            "**llama.cpp：** 服务器支持多用户并行解码，连续批处理默认开启，`--parallel` 设置槽位数。",
            "**Ollama：** `OLLAMA_NUM_PARALLEL` 设置一个模型同时处理的请求数。除 Apple 硬件上的 MLX 外默认值为 1，槽位越多占用内存越多。",
          ],
        },
        hardware: {
          id: "hardware",
          title: "硬件和操作系统很关键",
          content: "**llama.cpp 和 Ollama 可在 macOS、Windows、Linux 上运行；vLLM 面向 Linux。**",
          items: [
            "**llama.cpp：** 后端包括 Metal、CUDA 和 Vulkan，可用 `--split-mode` 让多块 GPU 分担一个模型。",
            "**Ollama：** 支持 NVIDIA 和 AMD GPU、Apple Metal 与 Vulkan。单块 GPU 放不下的模型会分摊到所有可用 GPU。",
            "**vLLM：** 支持 NVIDIA、AMD、Intel GPU 以及 CPU。Apple Silicon 通过社区插件 vLLM-Metal 支持；Windows 上请使用 WSL。",
          ],
        },
        setup: {
          id: "setup",
          title: "Ollama 的步骤最少",
          content: "**满足前置条件后，每个工具一两条命令即可启动。** 代码块各给出一种方式；vLLM 需要 Linux 和 Python 3.11 至 3.14。",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "三者都提供兼容 OpenAI 的 API",
          content: "**为 OpenAI API 编写的程序通常只需修改基础 URL 即可连接任意一个。** 但并非每个服务器都覆盖全部功能。",
          items: [
            "**llama.cpp：** 项目并未强调完全兼容，但表示足以支持许多应用。",
            "**Ollama：** 基础 URL 为 `http://localhost:11434/v1/`。",
            "**vLLM：** 兼容 OpenAI 的服务器，同时提供 Anthropic Messages API。",
          ],
        },
        when: {
          id: "when",
          title: "应该用哪一个？",
          items: [
            "**想少配置就在本地聊天或写代码：** Ollama。",
            "**想调整层数、切分和服务器参数，或使用少见硬件：** llama.cpp。",
            "**在 Linux 上为大量并发用户的团队或应用提供服务：** vLLM。",
            "**使用 Mac：** 先从 Ollama 或 llama.cpp 开始。",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "选择时的常见误区",
          items: [
            "**以为 llama.cpp 和 Ollama 一次只能处理一个请求。** 两者都支持并行请求。",
            "**以为 vLLM 必须用 NVIDIA 显卡。** 它也支持 AMD、Intel GPU 和 CPU。",
            "**用不同量化版本比较速度。** GGUF 文件和 Hugging Face 检查点的精度不一定相同。",
            "**期望回答完全一致。** 格式、默认值和采样参数不同都会改变输出。",
          ],
        },
        faqSection: {
          id: "faq",
          title: "常见问题",
          faqs: [
            { q: "Ollama 比 llama.cpp 慢吗？", a: "没有固定差距，取决于版本、设置、模型和硬件。Ollama 会自动决定很多设置，比较时请保持模型、精度和上下文长度一致。" },
            { q: "vLLM 比 llama.cpp 快吗？", a: "vLLM 的设计目标是在大量并发请求下提高吞吐量。单用户时结果取决于硬件和模型，我们没有测量过。" },
            { q: "新手应该用哪个？", a: "Ollama，一条命令就能下载并运行模型。" },
            { q: "vLLM 能在 Mac 上运行吗？", a: "在 Apple Silicon 上可以，通过社区维护的插件 vLLM-Metal。另外也有 CPU 版本。" },
            { q: "vLLM 能加载 GGUF 文件吗？", a: "可以，需要单独安装 GGUF 插件。vLLM 文档称该支持高度实验性且优化不足。" },
            { q: "三者能装在同一台机器上运行吗？", a: "可以，使用不同端口，只要内存足够加载模型。" },
          ],
        },
        relatedReading: {
          title: "相关阅读",
          items: [
            "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)",
            "[Ollama 与 LM Studio 对比](/zh/local-llms/ollama-vs-lm-studio)",
            "[如何安装 Ollama](/zh/local-llms/how-to-install-ollama)",
            "[兼容 OpenAI 的本地 API](/zh/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI、vLLM、llama.cpp 对比](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/zh/power-local-llm/llama-swap-review)",
            "[RamaLama](/zh/power-local-llm/ramalama-review)",
            "[llamactl](/zh/power-local-llm/llamactl-review)",
            "[Paddler](/zh/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "来源",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
    ko: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: '도구 및 인터페이스',
      heroImage: "/images/llamacpp-vs-ollama-vs-vllm-overview-hero-ko.webp",
      title: "llama.cpp와 Ollama 차이, vLLM 비교 2026",
      seoTitle: "llama.cpp와 Ollama 차이, vLLM 비교 2026",
      intro: "llama.cpp, Ollama, vLLM은 모두 오픈 웨이트 언어 모델을 직접 보유한 하드웨어에서 실행하며 OpenAI 호환 API를 제공합니다. 차이는 직접 설정해야 하는 범위와 각 도구가 겨냥한 용도입니다. 이 비교는 각 프로젝트의 공식 문서를 바탕으로 하며, PromptQuorum은 속도 테스트를 하지 않았습니다.",
      metaDescription: "llama.cpp, Ollama, vLLM 비교: Ollama가 더 느린지, 다중 사용자에 맞는 도구, Mac·Windows·AMD 지원, API 서버 실행 방법을 공식 문서로 정리했습니다.",
      publishDate: '2026-04-05',
      dateModified: '2026-12-11',
      leadAnswerBlock: "**가장 빨리 모델을 실행하려면 Ollama, 모든 설정을 직접 다루려면 llama.cpp, 서버 한 대가 많은 요청에 동시에 응답해야 한다면 vLLM을 선택하세요. 세 가지 모두 병렬 요청을 처리합니다.**",
      audience: 'Ollama 또는 LM Studio에 익숙하고 로컬 LLM 워크플로를 최적화하려는 개발자',
      educationalLevel: 'Intermediate',
      primaryTerm: 'LLM 백엔드',
      readTime: '5분',
      schema: {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "llama.cpp와 Ollama 차이, vLLM 비교 2026",
        "description": "llama.cpp, Ollama, vLLM 비교: Ollama가 더 느린지, 다중 사용자에 맞는 도구, Mac·Windows·AMD 지원, API 서버 실행 방법을 공식 문서로 정리했습니다.",
        "url": "https://www.promptquorum.com/ko/local-llms/llamacpp-vs-ollama-vs-vllm",
        "datePublished": "2026-04-05",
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
      faqSchema: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "llama.cpp와 Ollama의 차이는 무엇인가요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ollama는 설치와 모델 관리를 대신해 주어 적은 단계로 모델을 실행하는 도구이고, llama.cpp는 서버와 GPU 분할 같은 설정을 직접 지정하는 추론 소프트웨어입니다. 둘 다 OpenAI 호환 API와 병렬 요청을 지원합니다."
            }
          },
          {
            "@type": "Question",
            "name": "Ollama는 llama.cpp보다 느린가요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "일정한 차이가 있는 것은 아닙니다. 버전, 설정, 모델, 하드웨어에 따라 다릅니다. Ollama는 많은 설정을 자동으로 정하므로 모델, 정밀도, 컨텍스트 길이를 맞춰 비교하세요."
            }
          },
          {
            "@type": "Question",
            "name": "vLLM은 llama.cpp보다 빠른가요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "vLLM은 동시 요청이 많을 때의 처리량을 목표로 설계되었습니다. 단일 사용자의 결과는 하드웨어와 모델에 달려 있으며 측정하지 않았습니다."
            }
          },
          {
            "@type": "Question",
            "name": "초보자에게는 무엇이 좋나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "명령 하나로 모델을 내려받아 실행하는 Ollama입니다."
            }
          },
          {
            "@type": "Question",
            "name": "vLLM은 Mac에서 동작하나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Apple Silicon에서는 커뮤니티가 관리하는 vLLM-Metal 플러그인으로 동작합니다. CPU 버전도 있습니다."
            }
          },
          {
            "@type": "Question",
            "name": "vLLM이 GGUF 파일을 읽을 수 있나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "별도의 GGUF 플러그인을 설치하면 가능합니다. vLLM 문서는 이 지원이 매우 실험적이며 최적화가 부족하다고 밝힙니다."
            }
          },
          {
            "@type": "Question",
            "name": "세 가지를 한 컴퓨터에서 함께 실행할 수 있나요?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "불러오는 모델을 담을 메모리가 충분하면 서로 다른 포트로 실행할 수 있습니다."
            }
          }
        ]
      },
      toc: [
        { label: "핵심 요약", anchor: "#tldr" },
        { label: "llama.cpp, Ollama, vLLM 항목별 비교", anchor: "#features" },
        { label: "Ollama는 llama.cpp보다 느릴까? vLLM은 더 빠를까?", anchor: "#speed" },
        { label: "세 가지 모두 여러 요청을 동시에 처리한다", anchor: "#batching" },
        { label: "하드웨어와 운영체제가 선택을 좌우한다", anchor: "#hardware" },
        { label: "단계가 가장 적은 것은 Ollama", anchor: "#setup" },
        { label: "세 가지 모두 OpenAI 호환 API를 제공한다", anchor: "#api" },
        { label: "어떤 것을 써야 할까?", anchor: "#when" },
        { label: "선택할 때 흔한 실수", anchor: "#mistakes" },
        { label: "자주 묻는 질문", anchor: "#faq" },
      ],
      sections: {
        tldr: {
          id: "tldr",
          title: "핵심 요약",
          isTldr: true,
          snippetBlocks: [
            { type: "one-sentence", text: "Ollama는 시작하기 가장 쉽고, llama.cpp는 가장 직접적인 제어를 제공하며, vLLM은 많은 동시 요청을 위해 설계된 서빙 엔진입니다." },
            { type: "plain-terms", text: "세 가지 모두 AI 모델을 내 컴퓨터나 서버에서 실행하는 프로그램입니다. Ollama는 설정 대부분을 대신해 주고, llama.cpp는 세부 조정이 가능하며, vLLM은 많은 사람이 쓰는 서버용입니다." },
          ],
          items: [
            "**Ollama:** 설치한 뒤 `ollama run <model>`. 병렬 요청 수는 `OLLAMA_NUM_PARALLEL`로 설정합니다.",
            "**llama.cpp:** `llama serve`로 OpenAI 호환 서버를 실행하며 연속 배칭이 기본으로 켜져 있습니다.",
            "**vLLM:** Linux에서 `vllm serve <model>`. 연속 배칭을 중심으로 만들어졌습니다.",
            "**Mac:** llama.cpp와 Ollama는 Metal을 사용하고, vLLM은 커뮤니티 플러그인 vLLM-Metal이 필요합니다.",
            "**속도:** 하나의 순위는 없습니다. 사용하는 모델과 하드웨어로 측정하세요.",
          ],
        },
        features: {
          id: "features",
          title: "llama.cpp, Ollama, vLLM 항목별 비교",
          content: "**가장 큰 차이는 설치 방식, 모델 형식, 지원 운영체제입니다.**",
          columns: ["항목", "llama.cpp", "Ollama", "vLLM"],
          rows: [
            {"항목": "주 용도", "llama.cpp": "유연한 로컬 추론", "Ollama": "간편한 로컬 사용", "vLLM": "다수 요청 처리"},
            {"항목": "설치", "llama.cpp": "패키지 관리자 또는 바이너리", "Ollama": "설치 프로그램 또는 스크립트", "vLLM": "Python 패키지"},
            {"항목": "모델 형식", "llama.cpp": "GGUF", "Ollama": "Ollama 라이브러리, GGUF 가져오기", "vLLM": "Hugging Face, GGUF는 플러그인"},
            {"항목": "병렬 요청", "llama.cpp": "지원(서버 슬롯)", "Ollama": "지원(설정 가능)", "vLLM": "지원(연속 배칭)"},
            {"항목": "다중 GPU", "llama.cpp": "지원(분할 모드)", "Ollama": "지원(큰 모델 분산)", "vLLM": "지원"},
            {"항목": "Apple Silicon", "llama.cpp": "Metal", "Ollama": "Metal", "vLLM": "vLLM-Metal 플러그인"},
            {"항목": "Windows", "llama.cpp": "지원", "Ollama": "지원", "vLLM": "WSL 사용"},
            {"항목": "라이선스", "llama.cpp": "MIT", "Ollama": "MIT", "vLLM": "Apache 2.0"},
          ],
        },
        speed: {
          id: "speed",
          title: "Ollama는 llama.cpp보다 느릴까? vLLM은 더 빠를까?",
          content: "**정해진 비율은 없습니다. 속도는 모델, 양자화, 컨텍스트 길이, 하드웨어, 버전, 동시 요청 수에 따라 달라집니다.** 세 도구를 서로 측정하지 않았으므로 초당 토큰 수치는 제시하지 않습니다. 공정하게 비교하려면 다음을 지키세요.",
          items: [
            "같은 모델을 같은 정밀도와 컨텍스트 길이로 사용합니다.",
            "모든 도구에서 모델 전체가 GPU에 올라갔는지 확인합니다.",
            "단일 요청과 여러 병렬 요청을 따로 측정합니다. 순위가 바뀔 수 있습니다.",
            "Ollama는 `ollama run <model> --verbose`, llama.cpp는 `llama-bench`, vLLM은 `vllm bench serve`를 사용합니다. 측정 방식이 다르므로 직접 비교할 때는 같은 요청을 각 API 서버에 보내 시간을 잽니다.",
          ],
        },
        batching: {
          id: "batching",
          title: "세 가지 모두 여러 요청을 동시에 처리한다",
          content: "**차이는 기능의 유무가 아니라 설계의 초점입니다.**",
          items: [
            "**vLLM:** 들어오는 요청의 연속 배칭, 청크 단위 프리필, 프리픽스 캐싱을 갖췄으며 다중 사용자 서빙을 중심으로 설계되었습니다.",
            "**llama.cpp:** 서버가 여러 사용자의 병렬 디코딩을 지원합니다. 연속 배칭은 기본으로 켜져 있고 `--parallel`로 슬롯 수를 정합니다.",
            "**Ollama:** `OLLAMA_NUM_PARALLEL`로 모델이 동시에 처리하는 요청 수를 정합니다. Apple 하드웨어의 MLX 외에는 기본값이 1이며, 슬롯이 늘면 메모리가 더 필요합니다.",
          ],
        },
        hardware: {
          id: "hardware",
          title: "하드웨어와 운영체제가 선택을 좌우한다",
          content: "**llama.cpp와 Ollama는 macOS, Windows, Linux에서 실행되고, vLLM은 Linux용입니다.**",
          items: [
            "**llama.cpp:** Metal, CUDA, Vulkan 등의 백엔드를 지원합니다. `--split-mode`로 여러 GPU가 모델을 나눠 담을 수 있습니다.",
            "**Ollama:** NVIDIA와 AMD GPU, Apple Metal, Vulkan을 지원합니다. GPU 한 개에 들어가지 않는 모델은 사용 가능한 모든 GPU에 분산됩니다.",
            "**vLLM:** NVIDIA, AMD, Intel GPU와 CPU를 지원합니다. Apple Silicon은 커뮤니티 플러그인 vLLM-Metal로 실행하고, Windows에서는 WSL을 사용합니다.",
          ],
        },
        setup: {
          id: "setup",
          title: "단계가 가장 적은 것은 Ollama",
          content: "**요구 사항이 갖춰지면 각 도구는 명령 한두 개로 시작됩니다.** 코드 블록은 도구별 한 가지 방법입니다. vLLM은 Linux와 Python 3.11~3.14가 필요합니다.",
          codeBlock: "# Ollama\nollama run gemma4\n\n# llama.cpp (OpenAI-compatible server)\nllama serve -hf ggml-org/Qwen3.5-0.8B-GGUF\n\n# vLLM (Linux)\nuv pip install vllm\nvllm serve Qwen/Qwen2.5-1.5B-Instruct",
          codeLanguage: "bash",
        },
        api: {
          id: "api",
          title: "세 가지 모두 OpenAI 호환 API를 제공한다",
          content: "**OpenAI API용 프로그램은 대개 기본 URL만 바꾸면 어느 쪽에도 연결할 수 있습니다.** 다만 모든 서버가 모든 기능을 지원하지는 않습니다.",
          items: [
            "**llama.cpp:** 완전한 호환을 내세우지는 않지만 많은 앱에는 충분하다고 설명합니다.",
            "**Ollama:** 기본 URL은 `http://localhost:11434/v1/`입니다.",
            "**vLLM:** OpenAI 호환 서버이며 Anthropic Messages API도 제공합니다.",
          ],
        },
        when: {
          id: "when",
          title: "어떤 것을 써야 할까?",
          items: [
            "**설정을 최소화해 로컬에서 채팅이나 코딩:** Ollama.",
            "**레이어, 분할, 서버 옵션을 조정하거나 흔치 않은 하드웨어 사용:** llama.cpp.",
            "**Linux에서 동시 사용자가 많은 팀이나 애플리케이션 서비스:** vLLM.",
            "**Mac 사용자:** Ollama나 llama.cpp로 시작하세요.",
          ],
        },
        mistakes: {
          id: "mistakes",
          title: "선택할 때 흔한 실수",
          items: [
            "**llama.cpp와 Ollama가 한 번에 요청 하나만 처리한다고 생각하기.** 둘 다 병렬 요청을 지원합니다.",
            "**vLLM에 NVIDIA 카드가 꼭 필요하다고 생각하기.** AMD, Intel GPU와 CPU도 지원합니다.",
            "**서로 다른 양자화로 속도 비교하기.** GGUF 파일과 Hugging Face 체크포인트의 정밀도가 같다고 할 수 없습니다.",
            "**똑같은 답변 기대하기.** 형식, 기본값, 샘플링 설정에 따라 출력이 달라질 수 있습니다.",
          ],
        },
        faqSection: {
          id: "faq",
          title: "자주 묻는 질문",
          faqs: [
            { q: "llama.cpp와 Ollama의 차이는 무엇인가요?", a: "Ollama는 설치와 모델 관리를 대신해 주어 적은 단계로 모델을 실행하는 도구이고, llama.cpp는 서버와 GPU 분할 같은 설정을 직접 지정하는 추론 소프트웨어입니다. 둘 다 OpenAI 호환 API와 병렬 요청을 지원합니다." },
            { q: "Ollama는 llama.cpp보다 느린가요?", a: "일정한 차이가 있는 것은 아닙니다. 버전, 설정, 모델, 하드웨어에 따라 다릅니다. Ollama는 많은 설정을 자동으로 정하므로 모델, 정밀도, 컨텍스트 길이를 맞춰 비교하세요." },
            { q: "vLLM은 llama.cpp보다 빠른가요?", a: "vLLM은 동시 요청이 많을 때의 처리량을 목표로 설계되었습니다. 단일 사용자의 결과는 하드웨어와 모델에 달려 있으며 측정하지 않았습니다." },
            { q: "초보자에게는 무엇이 좋나요?", a: "명령 하나로 모델을 내려받아 실행하는 Ollama입니다." },
            { q: "vLLM은 Mac에서 동작하나요?", a: "Apple Silicon에서는 커뮤니티가 관리하는 vLLM-Metal 플러그인으로 동작합니다. CPU 버전도 있습니다." },
            { q: "vLLM이 GGUF 파일을 읽을 수 있나요?", a: "별도의 GGUF 플러그인을 설치하면 가능합니다. vLLM 문서는 이 지원이 매우 실험적이며 최적화가 부족하다고 밝힙니다." },
            { q: "세 가지를 한 컴퓨터에서 함께 실행할 수 있나요?", a: "불러오는 모델을 담을 메모리가 충분하면 서로 다른 포트로 실행할 수 있습니다." },
          ],
        },
        relatedReading: {
          title: "관련 글",
          items: [
            "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)",
            "[Ollama와 LM Studio 비교](/ko/local-llms/ollama-vs-lm-studio)",
            "[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama)",
            "[OpenAI 호환 로컬 API](/ko/local-llms/local-llm-openai-compatible-api)",
            "[Text Generation WebUI, vLLM, llama.cpp 비교](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp)",
            "[llama-swap](/ko/power-local-llm/llama-swap-review)",
            "[RamaLama](/ko/power-local-llm/ramalama-review)",
            "[llamactl](/ko/power-local-llm/llamactl-review)",
            "[Paddler](/ko/power-local-llm/paddler-review)",
          ],
        },
        sources: {
          title: "출처",
          items: [
            "[llama.cpp: README](https://github.com/ggml-org/llama.cpp)",
            "[llama.cpp: server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
            "[llama.cpp: multi-GPU](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)",
            "[Ollama: README](https://github.com/ollama/ollama)",
            "[Ollama: FAQ](https://docs.ollama.com/faq)",
            "[Ollama: GPU support](https://docs.ollama.com/gpu)",
            "[Ollama: OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)",
            "[vLLM: README](https://github.com/vllm-project/vllm)",
            "[vLLM: GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/index.html)",
            "[vLLM: GGUF](https://docs.vllm.ai/en/latest/features/quantization/gguf.html)",
          ],
        },
      },
    },
  };
