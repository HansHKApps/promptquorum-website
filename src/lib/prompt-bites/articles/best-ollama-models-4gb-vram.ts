import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: 'Best Ollama Models for 4 GB VRAM?',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-en.webp',
    seoTitle: 'Best Ollama Models Under 4 GB VRAM (2026) | PromptQuorum',
    metaDescription: 'Phi-4 Mini and Qwen3 4B (2.5 GB each), Qwen3.5 2B (1.9 GB) and Gemma 3 1B (0.8 GB) can fit in 4 GB VRAM; Llama 3.1 8B (4.9 GB) cannot. 4-bit tags included.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    current_models_mentioned: ['Phi-4 Mini', 'Qwen3 4B', 'Llama 3.2 3B', 'Qwen3.5 2B', 'Qwen2.5-Coder 3B', 'Qwen3 1.7B', 'Gemma 3 1B', 'Gemma 4 E2B', 'Qwen4'],
    current_hardware_mentioned: ['RTX 3050 Ti Laptop 4 GB', 'RTX 3050 Laptop 4 GB', 'GTX 1650 4 GB', 'GTX 1650 Super 4 GB', 'RX 6500 XT'],
    educationalLevel: 'Intermediate',
    audience: 'Developers with 4 GB VRAM GPUs running local LLMs',
    parentArticle: '/local-llms/fastest-local-llms-low-end-pcs',
    siblingBites: ['best-local-llm-6gb-vram', 'best-ollama-models-rtx-3060-12gb'],
    is_living_page: false,
    leadAnswerBlock:
      'On a 4 GB GPU, models up to about 4 billion parameters can fit at 4-bit. In the Ollama library (read 23 December 2026), Phi-4 Mini and Qwen3 4B are 2.5 GB each, Gemma 3 1B 0.8 GB; Llama 3.1 8B (4.9 GB) does not fit.',
    quickAnswerTop: {
      en: {
        question: 'Best Ollama models for 4 GB VRAM?',
        answer: '4 GB VRAM can fit models up to about 4 billion parameters at 4-bit, with the 3-4B files at the tight end: Phi-4 Mini and Qwen3 4B (~2.5 GB each), Llama 3.2 3B (~2.0 GB), Qwen3.5 2B (~1.9 GB) and Gemma 3 1B (~0.8 GB). Llama 3.1 8B (~4.9 GB) does not fit.',
        bullets: [
          'Phi-4 Mini and Qwen3 4B: largest models with headroom (2.5 GB each)',
          'Qwen3.5 2B: newest Qwen family under 4 GB, text and image input (1.9 GB at q4_K_M)',
          'Gemma 3 1B: smallest option (0.8 GB)',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Beste Ollama-Modelle für 4 GB VRAM?',
        answer: 'In 4 GB VRAM können Modelle bis etwa 4 Milliarden Parameter bei 4-Bit-Quantisierung passen, wobei die 3-4B-Dateien knapp sind: Phi-4 Mini und Qwen3 4B (je ~2,5 GB), Llama 3.2 3B (~2,0 GB), Qwen3.5 2B (~1,9 GB) und Gemma 3 1B (~0,8 GB). Llama 3.1 8B (~4,9 GB) passt nicht.',
        bullets: [
          'Phi-4 Mini und Qwen3 4B: größte Modelle mit Reserve (je 2,5 GB)',
          'Qwen3.5 2B: neueste Qwen-Familie unter 4 GB, Text- und Bildeingabe (1,9 GB bei q4_K_M)',
          'Gemma 3 1B: kleinste Option (0,8 GB)',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Meilleurs modèles Ollama pour 4 Go de VRAM ?',
        answer: '4 Go de VRAM peuvent accueillir des modèles jusqu\'à environ 4 milliards de paramètres en quantification 4 bits, les fichiers de 3 à 4B étant à la limite : Phi-4 Mini et Qwen3 4B (~2,5 Go chacun), Llama 3.2 3B (~2,0 Go), Qwen3.5 2B (~1,9 Go) et Gemma 3 1B (~0,8 Go). Llama 3.1 8B (~4,9 Go) ne rentre pas.',
        bullets: [
          'Phi-4 Mini et Qwen3 4B : les plus grands modèles avec de la marge (2,5 Go chacun)',
          'Qwen3.5 2B : famille Qwen la plus récente sous 4 Go, texte et image (1,9 Go en q4_K_M)',
          'Gemma 3 1B : l\'option la plus petite (0,8 Go)',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: '4 GB VRAM向け最良Ollamaモデルは？',
        answer: '4 GB VRAMには、4ビット量子化で約40億パラメータまでのモデルが収まる可能性があり、3～4Bのファイルはぎりぎりです。Phi-4 MiniとQwen3 4B（各約2.5 GB）、Llama 3.2 3B（約2.0 GB）、Qwen3.5 2B（約1.9 GB）、Gemma 3 1B（約0.8 GB）です。Llama 3.1 8B（約4.9 GB）は収まりません。',
        bullets: [
          'Phi-4 MiniとQwen3 4B: 余裕を残せる最大クラス（各2.5 GB）',
          'Qwen3.5 2B: 4 GB未満で使える最新のQwenファミリー、テキストと画像入力（q4_K_Mで1.9 GB）',
          'Gemma 3 1B: 最小の選択肢（0.8 GB）',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: '4 GB显存最佳Ollama模型？',
        answer: '4 GB显存有可能放下4位量化下约40亿参数以内的模型，3-4B文件已处于边缘：Phi-4 Mini和Qwen3 4B（各约2.5 GB）、Llama 3.2 3B（约2.0 GB）、Qwen3.5 2B（约1.9 GB）和Gemma 3 1B（约0.8 GB）。Llama 3.1 8B（约4.9 GB）放不下。',
        bullets: [
          'Phi-4 Mini和Qwen3 4B：仍留有余量的最大模型（各2.5 GB）',
          'Qwen3.5 2B：4 GB以内可用的最新Qwen系列，支持文本和图像输入（q4_K_M为1.9 GB）',
          'Gemma 3 1B：最小的选择（0.8 GB）',
        ],
        updatedDate: '2026-12',
      },
      es: {
        question: '¿Mejores modelos Ollama para 4 GB de VRAM?',
        answer: 'Con 4 GB de VRAM pueden caber modelos de hasta unos 4000 millones de parámetros con cuantización de 4 bits, con los archivos de 3-4B muy justos: Phi-4 Mini y Qwen3 4B (~2,5 GB cada uno), Llama 3.2 3B (~2,0 GB), Qwen3.5 2B (~1,9 GB) y Gemma 3 1B (~0,8 GB). Llama 3.1 8B (~4,9 GB) no cabe.',
        bullets: [
          'Phi-4 Mini y Qwen3 4B: los mayores con margen (2,5 GB cada uno)',
          'Qwen3.5 2B: familia Qwen más reciente por debajo de 4 GB, entrada de texto e imagen (1,9 GB en q4_K_M)',
          'Gemma 3 1B: la opción más pequeña (0,8 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini and Qwen3 4B (2.5 GB each) are the largest models that leave headroom on a 4 GB GPU',
          'Most default Ollama tags are already 4-bit (Q4_K_M); check the download size, not the parameter count',
          'Llama 3.1 8B (4.9 GB) and Gemma 4 E2B (4.6 GB) do not fit',
          'With only 4 GB of system RAM, stay under about 1.5 GB: Qwen3 0.6B, Gemma 3 1B, Llama 3.2 1B',
          'Run ollama ps after loading: "100% GPU" in the PROCESSOR column means the whole model is in VRAM',
        ],
      },
      body1: {
        title: 'What Fits in 4 GB VRAM',
        content: [
          '<strong>On a 4 GB GPU, models up to about 4 billion parameters can fit at 4-bit quantization, with the 3-4B files at the tight end, and the Ollama download size is the number to check.</strong> A model needs its file size plus room for the context cache (the KV cache), which grows as the conversation gets longer. As a rule of thumb, keep the file at or below about 3 GB so the whole model stays on the GPU.',
          'Phi-4 Mini and Qwen3 4B are the largest models in the table that leave that headroom, at 2.5 GB each. Qwen3.5 2B is the newest Qwen family with a download under 4 GB and accepts images as well as text. Gemma 3 1B and Qwen3 1.7B suit a small file; their context is 32K and 40K. File sizes come from the <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">Ollama model library</a> (read on 23 December 2026); speed depends on your GPU, so no tokens-per-second figures are quoted here. Newer generations do not replace them at this size: Qwen3.6 and Qwen3.8 both start at 27B (17-19 GB), Qwen4 (qwen4:35b-a3b) is a 37 GB download, and no Gemma 4 download is smaller than 4.3 GB.',
        ],
        columns: ['Model', 'Ollama tag', 'File size', 'Notes'],
        rows: [
          { 'Model': 'Phi-4 Mini', 'Ollama tag': 'phi4-mini', 'File size': '2.5 GB', 'Notes': '3.8B parameters, 128K context' },
          { 'Model': 'Qwen3 4B', 'Ollama tag': 'qwen3:4b', 'File size': '2.5 GB', 'Notes': '4B parameters, thinking mode' },
          { 'Model': 'Llama 3.2 3B', 'Ollama tag': 'llama3.2:3b', 'File size': '2.0 GB', 'Notes': '3B parameters, Llama family' },
          { 'Model': 'Qwen3.5 2B', 'Ollama tag': 'qwen3.5:2b-q4_K_M', 'File size': '1.9 GB', 'Notes': 'Text and image input' },
          { 'Model': 'Qwen2.5-Coder 3B', 'Ollama tag': 'qwen2.5-coder:3b', 'File size': '1.9 GB', 'Notes': 'Code model, 32K context' },
          { 'Model': 'Qwen3 1.7B', 'Ollama tag': 'qwen3:1.7b', 'File size': '1.4 GB', 'Notes': 'Leaves most of the VRAM free' },
          { 'Model': 'Gemma 3 1B', 'Ollama tag': 'gemma3:1b', 'File size': '0.8 GB', 'Notes': 'Smallest option in this table' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'On 4 GB of VRAM, Phi-4 Mini (2.5 GB), Qwen3 4B (2.5 GB), Llama 3.2 3B (2.0 GB), Qwen3.5 2B (1.9 GB) and Gemma 3 1B (0.8 GB) can fit at 4-bit; Llama 3.1 8B (4.9 GB) does not.' },
          { type: 'plain-terms', text: 'If your GPU has 4 GB, pick a model whose download is about 3 GB or less and start with phi4-mini or qwen3:4b. 8B models need a 6 GB card or more.' },
        ],
      },
      body2: {
        title: 'What Won\'t Fit in 4 GB',
        content: [
          'These models are commonly requested, but their default Ollama downloads are close to or above 4 GB:',
          'A 6 GB card makes 8B models such as Llama 3.1 8B practical. See the <a href="/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">best local LLMs for 6 GB VRAM</a>. For a full hardware comparison, see <a href="/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">fastest local LLMs for low-end PCs</a>.',
        ],
        items: [
          'Llama 3.1 8B (llama3.1:8b) — 4.9 GB download, no room left for context',
          'Gemma 4 E2B (gemma4:e2b-it-q4_K_M) — 4.6 GB download despite the "2B" name',
          'Gemma 4 E4B (gemma4:e4b-it-q4_K_M) — 6.6 GB download',
          'Qwen3.5 4B (qwen3.5:4b-q4_K_M) and Gemma 3 4B (gemma3:4b) — 3.3 and 3.4 GB; marginal, a long context pushes layers to system RAM',
        ],
      },
      body3: {
        title: 'Which Ollama Models Are 4-Bit?',
        content: [
          '<strong>Most Ollama default tags are already 4-bit: phi4-mini, qwen3:1.7b, gemma3:4b and llama3.1:8b share their file hash with the q4_K_M entry, a 4-bit quantization.</strong> The library page often does not name the quantization on the default tag, so for certainty pull the tag with it in the name, for example ollama run qwen3:4b-thinking-2507-q4_K_M.',
          'Not every small model defaults to 4-bit, and the default can be much larger than the 4-bit file:',
        ],
        items: [
          'gemma2:2b — default is q4_0 (1.6 GB)',
          'smollm2:1.7b — default is q8_0 (1.8 GB); the q4_K_M file is 1.1 GB',
          'qwen3.5:2b — default is listed as 2.7–3.1 GB; qwen3.5:2b-q4_K_M is 1.9 GB',
          'llama3.2:1b — default matches q8_0 (1.3 GB)',
          'qwen3:4b — the default is the same file as qwen3:4b-thinking-2507-q4_K_M (2.5 GB, 256K context); qwen3:4b-q4_K_M is a different, older build (2.6 GB, 40K context)',
        ],
      },
      body4: {
        title: 'Keeping the Model on the GPU',
        content: [
          '<strong>After a model loads, run ollama ps: according to the Ollama FAQ (read on 23 December 2026), "100% GPU" in the PROCESSOR column means the whole model sits in VRAM.</strong> A split such as "48%/52% CPU/GPU" means part of the model runs from system RAM, which works but is slower.',
          'The context window uses VRAM as well. The Ollama context-length documentation (read on 23 December 2026) gives a default of 4k tokens on GPUs with under 24 GiB of VRAM, so a larger num_ctx adds cache that a 4 GB card may not have room for. These settings from the <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">Ollama FAQ</a> can help:',
        ],
        items: [
          'ollama ps — PROCESSOR "100% GPU" means the model is fully in VRAM',
          'num_ctx — raise the context window only as far as VRAM allows',
          'OLLAMA_FLASH_ATTENTION=1 — forces Flash Attention on; per the Ollama FAQ it is already used automatically when the backend and device support it, and it can significantly reduce memory use as the context grows',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — per the Ollama FAQ, about half the cache memory of the default f16 with a very small loss in precision; needs Flash Attention',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About 4 GB VRAM Models',
        faqs: [
          {
            q: 'Is 4 GB VRAM enough for a useful LLM?',
            a: 'Yes, for basic tasks. A 2–4B model such as Phi-4 Mini or Qwen3 4B handles Q&A, short summaries and light coding help. Long documents, multi-step agents and large contexts are limited by the context cache, so 6 GB or more is more comfortable.',
          },
          {
            q: 'Which Ollama model has 4-bit quantization?',
            a: 'Most of them. Default tags such as phi4-mini and gemma3:4b share their hash with the q4_K_M (4-bit) entry. Some defaults differ: smollm2 is q8_0 and gemma2:2b is q4_0. qwen3:4b differs too: its default matches qwen3:4b-thinking-2507-q4_K_M, not qwen3:4b-q4_K_M. Pull a tag with q4_K_M in its name to be sure.',
          },
          {
            q: 'Can I run Llama 3 on 4 GB VRAM?',
            a: 'Not the 8B model: llama3.1:8b is a 4.9 GB download. Llama 3.2 3B fits at 2.0 GB if you specifically want a Llama variant. See <a href="/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">the full VRAM requirements guide</a>.',
          },
          {
            q: 'What GPU has 4 GB VRAM (RTX 3050 Laptop, GTX 1650)?',
            a: 'NVIDIA lists the RTX 3050 Ti Laptop GPU with 4 GB, the RTX 3050 Laptop GPU with 4 GB or 6 GB, and the GTX 1650 and GTX 1650 Super with 4 GB (the NVIDIA <a href="https://www.nvidia.com/en-us/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">RTX 30 Series laptop page</a> and <a href="https://www.nvidia.com/en-us/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">16 Series comparison page</a>, read on 23 December 2026). Ollama requires NVIDIA compute capability 5.0 or higher and documents Vulkan as a route to additional GPUs on Windows and Linux. The AMD RX 6500 XT is not on the ROCm list, so check the <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">Ollama GPU documentation</a> (read on 23 December 2026) before buying.',
          },
          {
            q: 'Can CPU-only mode bypass the 4 GB VRAM limit?',
            a: 'Partly. When a model is larger than VRAM, Ollama splits its layers between the GPU and system RAM, which still runs but more slowly. With no GPU it runs on the CPU entirely, and speed then depends on your RAM and processor.',
          },
          {
            q: 'What can I run with only 4 GB of system RAM?',
            a: 'As a rule of thumb, stay under about 1.5 GB: qwen3:0.6b (0.5 GB), gemma3:1b (0.8 GB), llama3.2:1b (1.3 GB) or qwen3:1.7b (1.4 GB). The operating system and Ollama need part of the 4 GB, so larger models start swapping to disk.',
          },
          {
            q: 'What are the minimum requirements for Ollama?',
            a: 'There is no single minimum: the requirement is the model\'s file size plus the context cache. The smallest models (Gemma 3 270M at 0.3 GB, Qwen3 0.6B at 0.5 GB) run on almost any machine; 3–4B models want about 3 GB of free VRAM or RAM.',
          },
          {
            q: 'Do Gemma 4 and Qwen3.5 fit in 4 GB?',
            a: 'Qwen3.5 0.8B (about 1.2-1.3 GB) and 2B as q4_K_M (1.9 GB) fit with room to spare; the default 2B tag is 2.7-3.1 GB, and the 4B (q4_K_M, 3.3 GB) is marginal. Gemma 4 E2B does not fit: its q4_K_M file is 4.6 GB.',
          },
          {
            q: 'How big is the Ollama download?',
            a: 'It depends on the platform. The latest Ollama release on GitHub, v0.40.25 (published 19 December 2026), lists a 239 MB macOS Ollama.dmg, a 1.8 GB Linux amd64 archive and a 2.1 GB Windows OllamaSetup.exe (<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">GitHub release page</a>, decimal units, read on 23 December 2026). The <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">Ollama Windows documentation</a> (read on 23 December 2026) asks for at least 4 GB of free space for the binary install, and every model is a separate download, from 0.3 GB (Gemma 3 270M) to 243 GB (Llama 3.1 405B). For 4 GB of VRAM, pick a model of about 3 GB or less.',
          },
          {
            q: 'Which Ollama coding model fits 4 GB VRAM?',
            a: 'qwen2.5-coder:3b is a 1.9 GB download with a 32K context window in the Ollama library (read on 23 December 2026), so it can fit with room left for context. The plain qwen2.5-coder tag points to the 7B model (4.7 GB), which does not fit. Phi-4 Mini and Qwen3 4B (2.5 GB each) are general models that can also help with light code questions.',
          },
          {
            q: 'How do I check that a model runs fully on the GPU?',
            a: 'Run ollama ps while the model is loaded. According to the Ollama FAQ (read on 23 December 2026), the PROCESSOR column shows 100% GPU when the model is fully in VRAM, 100% CPU when it is fully in system RAM, and a split such as 48%/52% CPU/GPU when it is shared. On a split, try a smaller model or a shorter context.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Best local LLMs for 6 GB VRAM](/prompt-bites/best-local-llm-6gb-vram)',
          '[Full VRAM requirements guide](/prompt-bites/how-much-vram-for-local-llm)',
          '[Fastest local LLMs for low-end PCs](/local-llms/fastest-local-llms-low-end-pcs)',
          '[Can you run RAG on 2 GB RAM?](/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: 'Beste Ollama-Modelle für 4 GB VRAM?',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-de.webp',
    seoTitle: 'Beste Ollama-Modelle für 4 GB VRAM (2026) | PromptQuorum',
    metaDescription: 'Phi-4 Mini und Qwen3 4B (je 2,5 GB), Qwen3.5 2B (1,9 GB) und Gemma 3 1B (0,8 GB) können in 4 GB VRAM passen; Llama 3.1 8B (4,9 GB) nicht. Mit 4-Bit-Tags.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Auf einer 4-GB-GPU können Modelle bis etwa 4 Milliarden Parameter in 4-Bit passen. In der Ollama-Bibliothek (gelesen am 23. Dezember 2026) sind Phi-4 Mini und Qwen3 4B je 2,5 GB groß, Gemma 3 1B 0,8 GB; Llama 3.1 8B (4,9 GB) passt nicht.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini und Qwen3 4B (je 2,5 GB) sind die größten Modelle, die auf einer 4-GB-GPU Reserve lassen',
          'Die meisten Standard-Tags in Ollama sind bereits 4-Bit (Q4_K_M); entscheidend ist die Downloadgröße, nicht die Parameterzahl',
          'Llama 3.1 8B (4,9 GB) und Gemma 4 E2B (4,6 GB) passen nicht',
          'Bei nur 4 GB Arbeitsspeicher: unter etwa 1,5 GB bleiben, etwa Qwen3 0.6B, Gemma 3 1B, Llama 3.2 1B',
          'Nach dem Laden ollama ps ausführen: „100% GPU“ in der Spalte PROCESSOR heißt, das ganze Modell liegt im VRAM',
        ],
      },
      body1: {
        title: 'Was in 4 GB VRAM passt',
        content: [
          '<strong>Auf einer 4-GB-GPU können Modelle bis etwa 4 Milliarden Parameter bei 4-Bit-Quantisierung passen, wobei die 3-4B-Dateien knapp sind; maßgeblich ist die Ollama-Downloadgröße.</strong> Ein Modell braucht seine Dateigröße plus Platz für den Kontext-Cache (KV-Cache), der mit dem Gesprächsverlauf wächst. Als Faustregel sollte die Datei höchstens etwa 3 GB groß sein, damit das ganze Modell auf der GPU bleibt.',
          'Phi-4 Mini und Qwen3 4B sind mit je 2,5 GB die größten Modelle der Tabelle, die diese Reserve lassen. Qwen3.5 2B ist die neueste Qwen-Familie unter 4 GB und verarbeitet neben Text auch Bilder. Gemma 3 1B und Qwen3 1.7B eignen sich für kleine Dateien; ihr Kontext beträgt 32K und 40K. Die Dateigrößen stammen aus der <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">Ollama-Modellbibliothek</a> (gelesen am 23. Dezember 2026); die Geschwindigkeit hängt von Ihrer GPU ab, daher werden keine Tokens-pro-Sekunde-Werte genannt. Neuere Generationen ersetzen sie in dieser Größe nicht: Qwen3.6 und Qwen3.8 beginnen beide bei 27B (17-19 GB), Qwen4 (qwen4:35b-a3b) ist ein Download von 37 GB, und kein Gemma-4-Download ist kleiner als 4,3 GB.',
        ],
        columns: ['Modell', 'Ollama-Tag', 'Dateigröße', 'Hinweise'],
        rows: [
          { 'Modell': 'Phi-4 Mini', 'Ollama-Tag': 'phi4-mini', 'Dateigröße': '2,5 GB', 'Hinweise': '3,8 Mrd. Parameter, 128K Kontext' },
          { 'Modell': 'Qwen3 4B', 'Ollama-Tag': 'qwen3:4b', 'Dateigröße': '2,5 GB', 'Hinweise': '4 Mrd. Parameter, Denkmodus' },
          { 'Modell': 'Llama 3.2 3B', 'Ollama-Tag': 'llama3.2:3b', 'Dateigröße': '2,0 GB', 'Hinweise': '3 Mrd. Parameter, Llama-Familie' },
          { 'Modell': 'Qwen3.5 2B', 'Ollama-Tag': 'qwen3.5:2b-q4_K_M', 'Dateigröße': '1,9 GB', 'Hinweise': 'Text- und Bildeingabe' },
          { 'Modell': 'Qwen2.5-Coder 3B', 'Ollama-Tag': 'qwen2.5-coder:3b', 'Dateigröße': '1,9 GB', 'Hinweise': 'Code-Modell, 32K Kontext' },
          { 'Modell': 'Qwen3 1.7B', 'Ollama-Tag': 'qwen3:1.7b', 'Dateigröße': '1,4 GB', 'Hinweise': 'Lässt den Großteil des VRAM frei' },
          { 'Modell': 'Gemma 3 1B', 'Ollama-Tag': 'gemma3:1b', 'Dateigröße': '0,8 GB', 'Hinweise': 'Kleinste Option in dieser Tabelle' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Mit 4 GB VRAM können Phi-4 Mini (2,5 GB), Qwen3 4B (2,5 GB), Llama 3.2 3B (2,0 GB), Qwen3.5 2B (1,9 GB) und Gemma 3 1B (0,8 GB) in 4-Bit passen; Llama 3.1 8B (4,9 GB) passt nicht.' },
          { type: 'plain-terms', text: 'Hat Ihre GPU 4 GB, wählen Sie ein Modell mit etwa 3 GB Download oder weniger und beginnen Sie mit phi4-mini oder qwen3:4b. 8B-Modelle brauchen eine Karte mit 6 GB oder mehr.' },
        ],
      },
      body2: {
        title: 'Was nicht in 4 GB passt',
        content: [
          'Diese Modelle werden häufig angefragt, ihr Standard-Download bei Ollama liegt aber nahe an oder über 4 GB:',
          'Eine 6-GB-Karte macht 8B-Modelle wie Llama 3.1 8B praktikabel. Siehe <a href="/de/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">beste lokale LLMs für 6 GB VRAM</a>. Für einen vollständigen Hardware-Vergleich siehe <a href="/de/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">schnellste lokale LLMs für Low-End-PCs</a>.',
        ],
        items: [
          'Llama 3.1 8B (llama3.1:8b) — 4,9 GB Download, kein Platz mehr für den Kontext',
          'Gemma 4 E2B (gemma4:e2b-it-q4_K_M) — 4,6 GB Download trotz „2B“ im Namen',
          'Gemma 4 E4B (gemma4:e4b-it-q4_K_M) — 6,6 GB Download',
          'Qwen3.5 4B (qwen3.5:4b-q4_K_M) und Gemma 3 4B (gemma3:4b) — 3,3 und 3,4 GB; grenzwertig, ein langer Kontext verlagert Schichten in den Arbeitsspeicher',
        ],
      },
      body3: {
        title: 'Welche Ollama-Modelle sind 4-Bit?',
        content: [
          '<strong>Die meisten Standard-Tags bei Ollama sind bereits 4-Bit: phi4-mini, qwen3:1.7b, gemma3:4b und llama3.1:8b haben denselben Datei-Hash wie der Eintrag q4_K_M, eine 4-Bit-Quantisierung.</strong> Die Bibliotheksseite nennt die Quantisierung beim Standard-Tag oft nicht; für Gewissheit laden Sie den Tag mit der Quantisierung im Namen, zum Beispiel ollama run qwen3:4b-thinking-2507-q4_K_M.',
          'Nicht jedes kleine Modell nutzt standardmäßig 4-Bit, und der Standard kann deutlich größer sein als die 4-Bit-Datei:',
        ],
        items: [
          'gemma2:2b — Standard ist q4_0 (1,6 GB)',
          'smollm2:1.7b — Standard ist q8_0 (1,8 GB); die q4_K_M-Datei hat 1,1 GB',
          'qwen3.5:2b — Standard ist mit 2,7–3,1 GB angegeben; qwen3.5:2b-q4_K_M hat 1,9 GB',
          'llama3.2:1b — Standard entspricht q8_0 (1,3 GB)',
          'qwen3:4b — der Standard ist dieselbe Datei wie qwen3:4b-thinking-2507-q4_K_M (2,5 GB, 256K Kontext); qwen3:4b-q4_K_M ist ein anderer, älterer Build (2,6 GB, 40K Kontext)',
        ],
      },
      body4: {
        title: 'So bleibt das Modell auf der GPU',
        content: [
          '<strong>Führen Sie nach dem Laden ollama ps aus: „100% GPU“ in der Spalte PROCESSOR bedeutet laut Ollama-FAQ (gelesen am 23. Dezember 2026), dass das ganze Modell im VRAM liegt.</strong> Eine Aufteilung wie „48%/52% CPU/GPU“ heißt, dass ein Teil des Modells aus dem Arbeitsspeicher läuft, was funktioniert, aber langsamer ist.',
          'Auch das Kontextfenster belegt VRAM. Die Ollama-Dokumentation zur Kontextlänge (gelesen am 23. Dezember 2026) nennt als Standard 4k Token auf GPUs mit weniger als 24 GiB VRAM; ein größeres num_ctx braucht daher Cache, für den eine 4-GB-Karte womöglich keinen Platz hat. Diese Einstellungen aus der <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">Ollama-FAQ</a> können helfen:',
        ],
        items: [
          'ollama ps — PROCESSOR „100% GPU“ bedeutet: Das Modell liegt vollständig im VRAM',
          'num_ctx — das Kontextfenster nur so weit erhöhen, wie der VRAM es zulässt',
          'OLLAMA_FLASH_ATTENTION=1 — erzwingt Flash Attention; laut Ollama-FAQ wird es bei Unterstützung ohnehin automatisch genutzt und kann den Speicherbedarf bei wachsendem Kontext deutlich senken',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — laut Ollama-FAQ etwa die Hälfte des Cache-Speichers von f16 (Standard) bei sehr geringem Genauigkeitsverlust; setzt Flash Attention voraus',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu 4-GB-VRAM-Modellen',
        faqs: [
          {
            q: 'Reichen 4 GB VRAM für ein nützliches LLM?',
            a: 'Ja, für grundlegende Aufgaben. Ein Modell mit 2–4 Mrd. Parametern wie Phi-4 Mini oder Qwen3 4B bewältigt Q&A, kurze Zusammenfassungen und leichte Coding-Hilfe. Lange Dokumente, mehrstufige Agenten und große Kontexte werden vom Kontext-Cache begrenzt; 6 GB oder mehr sind komfortabler.',
          },
          {
            q: 'Welches Ollama-Modell hat 4-Bit-Quantisierung?',
            a: 'Die meisten. Standard-Tags wie phi4-mini und gemma3:4b haben denselben Hash wie der Eintrag q4_K_M (4-Bit). Einige Standards weichen ab: smollm2 ist q8_0, gemma2:2b ist q4_0. Auch qwen3:4b weicht ab: Der Standard entspricht qwen3:4b-thinking-2507-q4_K_M, nicht qwen3:4b-q4_K_M. Laden Sie einen Tag mit q4_K_M im Namen, um sicherzugehen.',
          },
          {
            q: 'Kann ich Llama 3 mit 4 GB VRAM ausführen?',
            a: 'Das 8B-Modell nicht: llama3.1:8b ist ein Download von 4,9 GB. Llama 3.2 3B passt mit 2,0 GB, wenn es unbedingt eine Llama-Variante sein soll. Siehe <a href="/de/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">den vollständigen Leitfaden zum VRAM-Bedarf</a>.',
          },
          {
            q: 'Welche GPU hat 4 GB VRAM (RTX 3050 Laptop, GTX 1650)?',
            a: 'NVIDIA nennt für die RTX 3050 Ti Laptop GPU 4 GB, für die RTX 3050 Laptop GPU 4 oder 6 GB und für GTX 1650 und GTX 1650 Super 4 GB (NVIDIA-Seiten zu den <a href="https://www.nvidia.com/de-de/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">RTX-30-Laptop-GPUs</a> und zum <a href="https://www.nvidia.com/de-de/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">16er-Vergleich</a>, gelesen am 23. Dezember 2026). Ollama verlangt bei NVIDIA Compute Capability 5.0 oder höher und beschreibt Vulkan als Weg zu weiteren GPUs unter Windows und Linux. Die AMD RX 6500 XT steht nicht auf der ROCm-Liste; prüfen Sie vor dem Kauf die <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">Ollama-GPU-Dokumentation</a> (gelesen am 23. Dezember 2026).',
          },
          {
            q: 'Kann der CPU-Modus das 4-GB-VRAM-Limit umgehen?',
            a: 'Teilweise. Ist ein Modell größer als der VRAM, teilt Ollama die Schichten zwischen GPU und Arbeitsspeicher auf; das läuft, aber langsamer. Ohne GPU läuft alles auf der CPU, und die Geschwindigkeit hängt von RAM und Prozessor ab.',
          },
          {
            q: 'Was läuft mit nur 4 GB Arbeitsspeicher?',
            a: 'Als Faustregel unter etwa 1,5 GB bleiben: qwen3:0.6b (0,5 GB), gemma3:1b (0,8 GB), llama3.2:1b (1,3 GB) oder qwen3:1.7b (1,4 GB). Betriebssystem und Ollama brauchen einen Teil der 4 GB, größere Modelle beginnen daher, auf die Festplatte auszulagern.',
          },
          {
            q: 'Was sind die Mindestanforderungen für Ollama?',
            a: 'Es gibt kein festes Minimum: Maßgeblich sind die Dateigröße des Modells plus der Kontext-Cache. Die kleinsten Modelle (Gemma 3 270M mit 0,3 GB, Qwen3 0.6B mit 0,5 GB) laufen auf fast jedem Rechner; Modelle mit 3–4 Mrd. Parametern brauchen etwa 3 GB freien VRAM oder RAM.',
          },
          {
            q: 'Passen Gemma 4 und Qwen3.5 in 4 GB?',
            a: 'Qwen3.5 0.8B (etwa 1,2-1,3 GB) und 2B als q4_K_M (1,9 GB) passen mit Reserve; der Standard-Tag 2B hat 2,7-3,1 GB, die 4B-Version (q4_K_M, 3,3 GB) ist grenzwertig. Gemma 4 E2B passt nicht: Die q4_K_M-Datei hat 4,6 GB.',
          },
          {
            q: 'Wie groß ist der Ollama-Download?',
            a: 'Das hängt von der Plattform ab. Die neueste Ollama-Version auf GitHub, v0.40.25 (veröffentlicht am 19. Dezember 2026), führt für macOS eine Ollama.dmg mit 239 MB, für Linux (amd64) ein Archiv mit 1,8 GB und für Windows eine OllamaSetup.exe mit 2,1 GB auf (<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">GitHub-Release-Seite</a>, Dezimaleinheiten, gelesen am 23. Dezember 2026). Die <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">Ollama-Dokumentation für Windows</a> (gelesen am 23. Dezember 2026) verlangt mindestens 4 GB freien Speicher für die Installation der Programmdateien, und jedes Modell ist ein eigener Download: von 0,3 GB (Gemma 3 270M) bis 243 GB (Llama 3.1 405B). Für 4 GB VRAM eignen sich Modelle mit etwa 3 GB oder weniger.',
          },
          {
            q: 'Welches Ollama-Coding-Modell passt in 4 GB VRAM?',
            a: 'qwen2.5-coder:3b ist in der Ollama-Bibliothek (gelesen am 23. Dezember 2026) ein Download von 1,9 GB mit 32K Kontextfenster und kann daher mit Platz für den Kontext passen. Der einfache Tag qwen2.5-coder verweist auf das 7B-Modell (4,7 GB), das nicht passt. Phi-4 Mini und Qwen3 4B (je 2,5 GB) sind Allzweckmodelle, die bei leichten Code-Fragen ebenfalls helfen können.',
          },
          {
            q: 'Wie prüfe ich, ob ein Modell vollständig auf der GPU läuft?',
            a: 'Führen Sie ollama ps aus, solange das Modell geladen ist. Laut Ollama-FAQ (gelesen am 23. Dezember 2026) zeigt die Spalte PROCESSOR 100% GPU, wenn das Modell vollständig im VRAM liegt, 100% CPU, wenn es ganz im Arbeitsspeicher liegt, und eine Aufteilung wie 48%/52% CPU/GPU, wenn es geteilt ist. Bei einer Aufteilung hilft ein kleineres Modell oder ein kürzerer Kontext.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Beste lokale LLMs für 6 GB VRAM](/de/prompt-bites/best-local-llm-6gb-vram)',
          '[Vollständiger Leitfaden zum VRAM-Bedarf](/de/prompt-bites/how-much-vram-for-local-llm)',
          '[Schnellste lokale LLMs für Low-End-PCs](/de/local-llms/fastest-local-llms-low-end-pcs)',
          '[Kann man RAG mit 2 GB RAM ausführen?](/de/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: 'Meilleurs modèles Ollama pour 4 Go de VRAM ?',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-fr.webp',
    seoTitle: 'Meilleurs modèles Ollama 4 Go VRAM (2026) | PromptQuorum',
    metaDescription: 'Phi-4 Mini et Qwen3 4B (2,5 Go chacun), Qwen3.5 2B (1,9 Go) et Gemma 3 1B (0,8 Go) peuvent tenir dans 4 Go de VRAM ; Llama 3.1 8B non. Tags 4 bits.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Sur un GPU de 4 Go, des modèles jusqu\'à environ 4 milliards de paramètres peuvent tenir en 4 bits. Selon la bibliothèque Ollama (lue le 23 décembre 2026), Phi-4 Mini et Qwen3 4B pèsent 2,5 Go chacun ; Llama 3.1 8B (4,9 Go) ne rentre pas.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini et Qwen3 4B (2,5 Go chacun) sont les plus grands modèles qui laissent de la marge sur un GPU de 4 Go',
          'La plupart des tags Ollama par défaut sont déjà en 4 bits (Q4_K_M) ; vérifiez la taille du téléchargement, pas le nombre de paramètres',
          'Llama 3.1 8B (4,9 Go) et Gemma 4 E2B (4,6 Go) ne rentrent pas',
          'Avec seulement 4 Go de RAM système, restez sous environ 1,5 Go : Qwen3 0.6B, Gemma 3 1B, Llama 3.2 1B',
          'Après le chargement, lancez ollama ps : « 100% GPU » dans la colonne PROCESSOR signifie que tout le modèle est en VRAM',
        ],
      },
      body1: {
        title: 'Ce qui tient dans 4 Go de VRAM',
        content: [
          '<strong>Sur un GPU de 4 Go, des modèles jusqu\'à environ 4 milliards de paramètres peuvent tenir en quantification 4 bits, les fichiers de 3 à 4B étant à la limite, et la taille du téléchargement Ollama est le chiffre à vérifier.</strong> Un modèle exige sa taille de fichier plus de la place pour le cache de contexte (cache KV), qui grandit avec la conversation. En règle générale, gardez le fichier à environ 3 Go au plus pour que tout le modèle reste sur le GPU.',
          'Phi-4 Mini et Qwen3 4B sont les plus grands modèles du tableau à laisser cette marge, avec 2,5 Go chacun. Qwen3.5 2B est la famille Qwen la plus récente sous 4 Go et accepte les images en plus du texte. Gemma 3 1B et Qwen3 1.7B conviennent pour un petit fichier ; leur contexte est de 32K et 40K. Les tailles proviennent de la <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">bibliothèque de modèles Ollama</a> (lue le 23 décembre 2026) ; la vitesse dépend de votre GPU, aucun chiffre de tokens par seconde n\'est donc cité. Les générations plus récentes ne les remplacent pas à cette taille : Qwen3.6 et Qwen3.8 commencent tous deux à 27B (17-19 Go), Qwen4 (qwen4:35b-a3b) pèse 37 Go et aucun téléchargement Gemma 4 ne fait moins de 4,3 Go.',
        ],
        columns: ['Modèle', 'Tag Ollama', 'Taille', 'Remarques'],
        rows: [
          { 'Modèle': 'Phi-4 Mini', 'Tag Ollama': 'phi4-mini', 'Taille': '2,5 Go', 'Remarques': '3,8 Md de paramètres, contexte 128K' },
          { 'Modèle': 'Qwen3 4B', 'Tag Ollama': 'qwen3:4b', 'Taille': '2,5 Go', 'Remarques': '4 Md de paramètres, mode réflexion' },
          { 'Modèle': 'Llama 3.2 3B', 'Tag Ollama': 'llama3.2:3b', 'Taille': '2,0 Go', 'Remarques': '3 Md de paramètres, famille Llama' },
          { 'Modèle': 'Qwen3.5 2B', 'Tag Ollama': 'qwen3.5:2b-q4_K_M', 'Taille': '1,9 Go', 'Remarques': 'Entrée texte et image' },
          { 'Modèle': 'Qwen2.5-Coder 3B', 'Tag Ollama': 'qwen2.5-coder:3b', 'Taille': '1,9 Go', 'Remarques': 'Modèle de code, contexte 32K' },
          { 'Modèle': 'Qwen3 1.7B', 'Tag Ollama': 'qwen3:1.7b', 'Taille': '1,4 Go', 'Remarques': 'Laisse l\'essentiel de la VRAM libre' },
          { 'Modèle': 'Gemma 3 1B', 'Tag Ollama': 'gemma3:1b', 'Taille': '0,8 Go', 'Remarques': 'Option la plus petite du tableau' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Avec 4 Go de VRAM, Phi-4 Mini (2,5 Go), Qwen3 4B (2,5 Go), Llama 3.2 3B (2,0 Go), Qwen3.5 2B (1,9 Go) et Gemma 3 1B (0,8 Go) peuvent tenir en 4 bits ; Llama 3.1 8B (4,9 Go) non.' },
          { type: 'plain-terms', text: 'Si votre GPU a 4 Go, choisissez un modèle dont le téléchargement fait environ 3 Go ou moins et commencez par phi4-mini ou qwen3:4b. Les modèles 8B demandent une carte de 6 Go ou plus.' },
        ],
      },
      body2: {
        title: 'Ce qui ne tient pas dans 4 Go',
        content: [
          'Ces modèles sont souvent demandés, mais leur téléchargement Ollama par défaut approche ou dépasse 4 Go :',
          'Une carte de 6 Go rend les modèles 8B comme Llama 3.1 8B praticables. Voir les <a href="/fr/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">meilleurs LLM locaux pour 6 Go de VRAM</a>. Pour une comparaison matérielle complète, voir les <a href="/fr/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">LLM locaux les plus rapides pour PC d\'entrée de gamme</a>.',
        ],
        items: [
          'Llama 3.1 8B (llama3.1:8b) — 4,9 Go de téléchargement, plus de place pour le contexte',
          'Gemma 4 E2B (gemma4:e2b-it-q4_K_M) — 4,6 Go malgré le « 2B » du nom',
          'Gemma 4 E4B (gemma4:e4b-it-q4_K_M) — 6,6 Go de téléchargement',
          'Qwen3.5 4B (qwen3.5:4b-q4_K_M) et Gemma 3 4B (gemma3:4b) — 3,3 et 3,4 Go ; limite, un long contexte déporte des couches vers la RAM système',
        ],
      },
      body3: {
        title: 'Quels modèles Ollama sont en 4 bits ?',
        content: [
          '<strong>La plupart des tags Ollama par défaut sont déjà en 4 bits : phi4-mini, qwen3:1.7b, gemma3:4b et llama3.1:8b partagent leur empreinte avec l\'entrée q4_K_M, une quantification 4 bits.</strong> La page de la bibliothèque ne nomme souvent pas la quantification du tag par défaut ; pour être sûr, téléchargez le tag qui la contient, par exemple ollama run qwen3:4b-thinking-2507-q4_K_M.',
          'Tous les petits modèles ne sont pas en 4 bits par défaut, et le défaut peut être bien plus lourd que le fichier 4 bits :',
        ],
        items: [
          'gemma2:2b — par défaut q4_0 (1,6 Go)',
          'smollm2:1.7b — par défaut q8_0 (1,8 Go) ; le fichier q4_K_M fait 1,1 Go',
          'qwen3.5:2b — par défaut 2,7 à 3,1 Go ; qwen3.5:2b-q4_K_M fait 1,9 Go',
          'llama3.2:1b — le défaut correspond à q8_0 (1,3 Go)',
          'qwen3:4b — le défaut est le même fichier que qwen3:4b-thinking-2507-q4_K_M (2,5 Go, contexte 256K) ; qwen3:4b-q4_K_M est une autre version, plus ancienne (2,6 Go, contexte 40K)',
        ],
      },
      body4: {
        title: 'Garder le modèle sur le GPU',
        content: [
          '<strong>Après le chargement, lancez ollama ps : selon la FAQ d\'Ollama (lue le 23 décembre 2026), « 100% GPU » dans la colonne PROCESSOR signifie que tout le modèle est en VRAM.</strong> Une répartition comme « 48%/52% CPU/GPU » signifie qu\'une partie du modèle tourne depuis la RAM système, ce qui fonctionne mais plus lentement.',
          'La fenêtre de contexte consomme aussi de la VRAM. La documentation d\'Ollama sur la longueur de contexte (lue le 23 décembre 2026) indique 4k jetons par défaut sur les GPU de moins de 24 GiB de VRAM ; un num_ctx plus grand ajoute donc du cache pour lequel une carte de 4 Go peut manquer de place. Ces réglages de la <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">FAQ d\'Ollama</a> peuvent aider :',
        ],
        items: [
          'ollama ps — PROCESSOR « 100% GPU » : le modèle est entièrement en VRAM',
          'num_ctx — n\'augmentez la fenêtre de contexte que dans la limite de la VRAM',
          'OLLAMA_FLASH_ATTENTION=1 — force l\'activation de Flash Attention ; selon la FAQ d\'Ollama, il est déjà utilisé automatiquement quand le backend et l\'appareil le prennent en charge, et il peut réduire nettement la mémoire utilisée quand le contexte grandit',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — selon la FAQ d\'Ollama, environ la moitié de la mémoire de cache de f16 (défaut) pour une très faible perte de précision ; nécessite Flash Attention',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les modèles pour 4 Go de VRAM',
        faqs: [
          {
            q: '4 Go de VRAM suffisent-ils pour un LLM utile ?',
            a: 'Oui, pour les tâches de base. Un modèle de 2 à 4 Md de paramètres comme Phi-4 Mini ou Qwen3 4B gère les questions-réponses, les résumés courts et une aide légère au code. Documents longs, agents multi-étapes et grands contextes sont limités par le cache de contexte ; 6 Go ou plus sont plus confortables.',
          },
          {
            q: 'Quel modèle Ollama est en quantification 4 bits ?',
            a: 'La plupart. Les tags par défaut comme phi4-mini et gemma3:4b partagent leur empreinte avec l\'entrée q4_K_M (4 bits). Certains défauts diffèrent : smollm2 est en q8_0, gemma2:2b en q4_0. qwen3:4b diffère aussi : son défaut correspond à qwen3:4b-thinking-2507-q4_K_M, pas à qwen3:4b-q4_K_M. Téléchargez un tag avec q4_K_M dans le nom pour en être sûr.',
          },
          {
            q: 'Puis-je exécuter Llama 3 avec 4 Go de VRAM ?',
            a: 'Pas le modèle 8B : llama3.1:8b pèse 4,9 Go. Llama 3.2 3B tient en 2,0 Go si vous voulez une variante Llama. Voir <a href="/fr/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">le guide complet des besoins en VRAM</a>.',
          },
          {
            q: 'Quels GPU ont 4 Go de VRAM (RTX 3050 portable, GTX 1650) ?',
            a: 'NVIDIA indique 4 Go pour la RTX 3050 Ti Laptop GPU, 4 ou 6 Go pour la RTX 3050 Laptop GPU et 4 Go pour les GTX 1650 et GTX 1650 Super (pages NVIDIA des <a href="https://www.nvidia.com/fr-fr/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">GPU portables RTX série 30</a> et <a href="https://www.nvidia.com/fr-fr/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">comparatif série 16</a>, lues le 23 décembre 2026). Ollama exige une compute capability NVIDIA de 5.0 ou plus et décrit Vulkan comme voie vers d\'autres GPU sous Windows et Linux. La RX 6500 XT d\'AMD ne figure pas sur la liste ROCm ; consultez la <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">documentation GPU d\'Ollama</a> (lue le 23 décembre 2026) avant d\'acheter.',
          },
          {
            q: 'Le mode CPU seul contourne-t-il la limite de 4 Go de VRAM ?',
            a: 'En partie. Quand un modèle dépasse la VRAM, Ollama répartit ses couches entre le GPU et la RAM système ; cela fonctionne, mais plus lentement. Sans GPU, tout tourne sur le CPU et la vitesse dépend de la RAM et du processeur.',
          },
          {
            q: 'Que lancer avec seulement 4 Go de RAM système ?',
            a: 'En règle générale, restez sous environ 1,5 Go : qwen3:0.6b (0,5 Go), gemma3:1b (0,8 Go), llama3.2:1b (1,3 Go) ou qwen3:1.7b (1,4 Go). Le système et Ollama occupent une partie des 4 Go ; les modèles plus gros commencent à swapper sur le disque.',
          },
          {
            q: 'Quelle est la configuration minimale d\'Ollama ?',
            a: 'Il n\'y a pas de minimum unique : il faut la taille de fichier du modèle plus le cache de contexte. Les plus petits modèles (Gemma 3 270M à 0,3 Go, Qwen3 0.6B à 0,5 Go) tournent sur presque toute machine ; les modèles de 3 à 4 Md de paramètres demandent environ 3 Go de VRAM ou RAM libre.',
          },
          {
            q: 'Gemma 4 et Qwen3.5 tiennent-ils dans 4 Go ?',
            a: 'Qwen3.5 0.8B (environ 1,2-1,3 Go) et 2B en q4_K_M (1,9 Go) tiennent avec de la marge ; le tag 2B par défaut pèse 2,7-3,1 Go et la version 4B (q4_K_M, 3,3 Go) est limite. Gemma 4 E2B ne tient pas : son fichier q4_K_M fait 4,6 Go.',
          },
          {
            q: 'Combien pèse le téléchargement d\'Ollama ?',
            a: 'Cela dépend de la plateforme. La dernière version d\'Ollama sur GitHub, v0.40.25 (publiée le 19 décembre 2026), propose un Ollama.dmg de 239 Mo pour macOS, une archive Linux amd64 de 1,8 Go et un OllamaSetup.exe de 2,1 Go pour Windows (<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">page de version GitHub</a>, unités décimales, lue le 23 décembre 2026). <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">La documentation Windows d\'Ollama</a> (lue le 23 décembre 2026) demande au moins 4 Go d\'espace libre pour l\'installation des binaires, et chaque modèle est un téléchargement distinct : de 0,3 Go (Gemma 3 270M) à 243 Go (Llama 3.1 405B). Pour 4 Go de VRAM, visez un modèle d\'environ 3 Go ou moins.',
          },
          {
            q: 'Quel modèle Ollama de code tient dans 4 Go de VRAM ?',
            a: 'qwen2.5-coder:3b est un téléchargement de 1,9 Go avec une fenêtre de contexte de 32K dans la bibliothèque Ollama (lue le 23 décembre 2026) ; il peut donc tenir en laissant de la place pour le contexte. Le tag simple qwen2.5-coder désigne le modèle 7B (4,7 Go), qui ne tient pas. Phi-4 Mini et Qwen3 4B (2,5 Go chacun) sont des modèles généralistes qui peuvent aussi aider pour des questions de code simples.',
          },
          {
            q: 'Comment vérifier qu\'un modèle tourne entièrement sur le GPU ?',
            a: 'Lancez ollama ps pendant que le modèle est chargé. Selon la FAQ d\'Ollama (lue le 23 décembre 2026), la colonne PROCESSOR affiche 100% GPU quand le modèle est entièrement en VRAM, 100% CPU quand il est entièrement en RAM système, et une répartition comme 48%/52% CPU/GPU quand il est partagé. En cas de répartition, essayez un modèle plus petit ou un contexte plus court.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Meilleurs LLM locaux pour 6 Go de VRAM](/fr/prompt-bites/best-local-llm-6gb-vram)',
          '[Guide complet des besoins en VRAM](/fr/prompt-bites/how-much-vram-for-local-llm)',
          '[LLM locaux les plus rapides pour PC d\'entrée de gamme](/fr/local-llms/fastest-local-llms-low-end-pcs)',
          '[Peut-on exécuter du RAG avec 2 Go de RAM ?](/fr/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: '4 GB VRAM向け最良Ollamaモデルは？',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-ja.webp',
    seoTitle: '4 GB VRAMで動くOllamaモデル一覧（2026）',
    metaDescription: '4 GB VRAMにはPhi-4 MiniとQwen3 4B（各2.5 GB）、Qwen3.5 2B（1.9 GB）、Gemma 3 1B（0.8 GB）が収まる可能性があります。Llama 3.1 8Bは不可。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      '4 GB GPUでは、4ビット量子化で約40億パラメータまでのモデルが収まる可能性があります。Ollamaライブラリ（2026年12月23日に読み取り）では、Phi-4 MiniとQwen3 4Bが各2.5 GB、Gemma 3 1Bが0.8 GBで、Llama 3.1 8B（4.9 GB）は収まりません。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 MiniとQwen3 4B（各2.5 GB）は、4 GB GPUで余裕を残せる最大のモデルです',
          'Ollamaの既定タグの多くはすでに4ビット（Q4_K_M）です。パラメータ数ではなくダウンロードサイズを確認してください',
          'Llama 3.1 8B（4.9 GB）とGemma 4 E2B（4.6 GB）は収まりません',
          'システムRAMが4 GBだけの場合は約1.5 GB未満に抑えます（Qwen3 0.6B、Gemma 3 1B、Llama 3.2 1B）',
          '読み込み後にollama psを実行します。PROCESSOR列が「100% GPU」なら、モデル全体がVRAMに載っています',
        ],
      },
      body1: {
        title: '4 GB VRAMに収まるモデル',
        content: [
          '<strong>4 GB GPUでは、4ビット量子化で約40億パラメータまでのモデルが収まる可能性があり、3～4Bのファイルはぎりぎりです。確認すべき数値はOllamaのダウンロードサイズです。</strong>モデルにはファイルサイズに加え、会話が長くなるほど増えるコンテキストキャッシュ（KVキャッシュ）の余裕が必要です。目安として、モデル全体をGPUに載せるにはファイルを約3 GB以下に抑えます。',
          'Phi-4 MiniとQwen3 4Bは、表の中でこの余裕を残せる最大のモデルで、各2.5 GBです。Qwen3.5 2Bは4 GB未満で使える最新のQwenファミリーで、テキストに加えて画像も扱えます。Gemma 3 1BとQwen3 1.7Bは小さなファイル向きで、コンテキストは32Kと40Kです。ファイルサイズは<a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">Ollamaモデルライブラリ</a>（2026年12月23日に読み取り）によるものです。速度はGPUに依存するため、トークン毎秒の数値は掲載していません。この容量帯では新世代が代わりにならない点にも注意が必要です。Qwen3.6とQwen3.8はいずれも27B（17～19 GB）からで、Qwen4（qwen4:35b-a3b）は37 GBのダウンロードです。Gemma 4には4.3 GB未満のダウンロードがありません。',
        ],
        columns: ['モデル', 'Ollamaタグ', 'サイズ', '備考'],
        rows: [
          { 'モデル': 'Phi-4 Mini', 'Ollamaタグ': 'phi4-mini', 'サイズ': '2.5 GB', '備考': '38億パラメータ、128Kコンテキスト' },
          { 'モデル': 'Qwen3 4B', 'Ollamaタグ': 'qwen3:4b', 'サイズ': '2.5 GB', '備考': '40億パラメータ、思考モード' },
          { 'モデル': 'Llama 3.2 3B', 'Ollamaタグ': 'llama3.2:3b', 'サイズ': '2.0 GB', '備考': '30億パラメータ、Llamaファミリー' },
          { 'モデル': 'Qwen3.5 2B', 'Ollamaタグ': 'qwen3.5:2b-q4_K_M', 'サイズ': '1.9 GB', '備考': 'テキストと画像入力' },
          { 'モデル': 'Qwen2.5-Coder 3B', 'Ollamaタグ': 'qwen2.5-coder:3b', 'サイズ': '1.9 GB', '備考': 'コード向け、32Kコンテキスト' },
          { 'モデル': 'Qwen3 1.7B', 'Ollamaタグ': 'qwen3:1.7b', 'サイズ': '1.4 GB', '備考': 'VRAMの大半を空けられる' },
          { 'モデル': 'Gemma 3 1B', 'Ollamaタグ': 'gemma3:1b', 'サイズ': '0.8 GB', '備考': 'この表で最小の選択肢' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '4 GB VRAMには、Phi-4 Mini（2.5 GB）、Qwen3 4B（2.5 GB）、Llama 3.2 3B（2.0 GB）、Qwen3.5 2B（1.9 GB）、Gemma 3 1B（0.8 GB）が4ビットで収まる可能性がありますが、Llama 3.1 8B（4.9 GB）は収まりません。' },
          { type: 'plain-terms', text: 'GPUが4 GBなら、ダウンロードが約3 GB以下のモデルを選び、まずphi4-miniかqwen3:4bから始めてください。8Bモデルには6 GB以上のカードが必要です。' },
        ],
      },
      body2: {
        title: '4 GBに収まらないモデル',
        content: [
          '次のモデルはよく求められますが、Ollamaの既定のダウンロードが4 GB前後かそれ以上です。',
          '6 GBのカードがあれば、Llama 3.1 8Bのような8Bモデルが現実的になります。<a href="/ja/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">6 GB VRAM向けローカルLLM</a>を参照してください。ハードウェアの総合比較は<a href="/ja/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">低スペックPC向け高速ローカルLLM</a>を参照してください。',
        ],
        items: [
          'Llama 3.1 8B（llama3.1:8b）— ダウンロード4.9 GB、コンテキスト用の余地なし',
          'Gemma 4 E2B（gemma4:e2b-it-q4_K_M）— 名前に「2B」とあってもダウンロード4.6 GB',
          'Gemma 4 E4B（gemma4:e4b-it-q4_K_M）— ダウンロード6.6 GB',
          'Qwen3.5 4B（qwen3.5:4b-q4_K_M）とGemma 3 4B（gemma3:4b）— 3.3 GBと3.4 GB。ぎりぎりで、長いコンテキストでは一部の層がシステムRAMに移ります',
        ],
      },
      body3: {
        title: '4ビットのOllamaモデルはどれか',
        content: [
          '<strong>Ollamaの既定タグの多くはすでに4ビットです。phi4-mini、qwen3:1.7b、gemma3:4b、llama3.1:8bは、4ビット量子化であるq4_K_Mと同じファイルハッシュを持ちます。</strong>ライブラリのページでは既定タグの量子化が明記されないことが多いため、確実にするには量子化名入りのタグを取得します（例: ollama run qwen3:4b-thinking-2507-q4_K_M）。',
          'すべての小型モデルが既定で4ビットとは限らず、既定が4ビット版よりかなり大きいこともあります。',
        ],
        items: [
          'gemma2:2b — 既定はq4_0（1.6 GB）',
          'smollm2:1.7b — 既定はq8_0（1.8 GB）。q4_K_Mは1.1 GB',
          'qwen3.5:2b — 既定は2.7～3.1 GBと表示。qwen3.5:2b-q4_K_Mは1.9 GB',
          'llama3.2:1b — 既定はq8_0相当（1.3 GB）',
          'qwen3:4b — 既定はqwen3:4b-thinking-2507-q4_K_Mと同じファイル（2.5 GB、256Kコンテキスト）。qwen3:4b-q4_K_Mは別の古いビルド（2.6 GB、40Kコンテキスト）',
        ],
      },
      body4: {
        title: 'モデルをGPUに載せ続けるには',
        content: [
          '<strong>モデルの読み込み後にollama psを実行します。OllamaのFAQ（2026年12月23日に読み取り）によると、PROCESSOR列が「100% GPU」ならモデル全体がVRAMに載っています。</strong>「48%/52% CPU/GPU」のように分かれている場合は、モデルの一部がシステムRAMで動いており、動作はしますが遅くなります。',
          'コンテキストウィンドウもVRAMを使います。Ollamaのコンテキスト長に関するドキュメント（2026年12月23日に読み取り）では、VRAMが24 GiB未満のGPUの既定は4kトークンとされており、num_ctxを大きくすると、4 GBのカードでは収まらない量のキャッシュが加わることがあります。<a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">OllamaのFAQ</a>にある次の設定が役立つ場合があります。',
        ],
        items: [
          'ollama ps — PROCESSORが「100% GPU」ならモデルは完全にVRAM内にあります',
          'num_ctx — コンテキストウィンドウはVRAMが許す範囲でのみ広げます',
          'OLLAMA_FLASH_ATTENTION=1 — Flash Attentionを強制的に有効にします。OllamaのFAQによると、バックエンドとデバイスが対応していれば自動的に使われ、コンテキストが伸びたときのメモリ使用量を大きく減らせる場合があります',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — OllamaのFAQによると、既定のf16の約半分のキャッシュメモリで、精度の低下はごくわずかです。Flash Attentionが必要です',
        ],
      },
      faq: {
        id: 'faq',
        title: '4 GB VRAMモデルに関するよくある質問',
        faqs: [
          {
            q: '4 GB VRAMで実用的なLLMを動かせますか？',
            a: 'はい、基本的な用途なら可能です。Phi-4 MiniやQwen3 4Bのような20〜40億パラメータのモデルで、質疑応答、短い要約、軽いコーディング支援をこなせます。長い文書、多段階エージェント、大きなコンテキストはコンテキストキャッシュが制約になるため、6 GB以上のほうが快適です。',
          },
          {
            q: '4ビット量子化のOllamaモデルはどれですか？',
            a: 'ほとんどです。phi4-miniやgemma3:4bなどの既定タグは、q4_K_M（4ビット）と同じハッシュを持ちます。例外もあり、smollm2はq8_0、gemma2:2bはq4_0です。qwen3:4bも例外で、既定はqwen3:4b-q4_K_Mではなくqwen3:4b-thinking-2507-q4_K_Mと一致します。確実にするにはq4_K_M入りのタグを取得してください。',
          },
          {
            q: '4 GB VRAMでLlama 3を動かせますか？',
            a: '8Bモデルは無理です。llama3.1:8bのダウンロードは4.9 GBあります。Llamaにこだわるなら、Llama 3.2 3Bが2.0 GBで収まります。<a href="/ja/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">VRAM要件の完全ガイド</a>を参照してください。',
          },
          {
            q: '4 GB VRAMのGPUはどれですか（RTX 3050 Laptop、GTX 1650など）？',
            a: 'NVIDIAの<a href="https://www.nvidia.com/ja-jp/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">RTX 30シリーズノートPC向けページ</a>と<a href="https://www.nvidia.com/ja-jp/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">16シリーズ比較ページ</a>（2026年12月23日に読み取り）では、RTX 3050 Ti Laptop GPUが4 GB、RTX 3050 Laptop GPUが4 GBまたは6 GB、GTX 1650とGTX 1650 Superが4 GBです。OllamaはNVIDIAのcompute capability 5.0以上を必要とし、WindowsとLinuxでは追加のGPUを使う手段としてVulkanを記載しています。AMDのRX 6500 XTはROCm対応リストにないため、購入前に<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">OllamaのGPUドキュメント</a>（2026年12月23日に読み取り）を確認してください。',
          },
          {
            q: 'CPUのみのモードで4 GB VRAMの制限を回避できますか？',
            a: '部分的に可能です。モデルがVRAMより大きい場合、OllamaはGPUとシステムRAMに層を分割して動かしますが、速度は落ちます。GPUなしならすべてCPUで動き、速度はRAMとプロセッサ次第です。',
          },
          {
            q: 'システムRAMが4 GBだけでも動くモデルは？',
            a: '目安は約1.5 GB未満です。qwen3:0.6b（0.5 GB）、gemma3:1b（0.8 GB）、llama3.2:1b（1.3 GB）、qwen3:1.7b（1.4 GB）などです。OSとOllamaが4 GBの一部を使うため、これより大きいモデルはディスクへのスワップが始まります。',
          },
          {
            q: 'Ollamaの最小要件は？',
            a: '固定の最小値はなく、モデルのファイルサイズとコンテキストキャッシュが必要量になります。最小クラス（Gemma 3 270Mは0.3 GB、Qwen3 0.6Bは0.5 GB）はほぼどのマシンでも動き、30〜40億パラメータのモデルは約3 GBの空きVRAMまたはRAMが目安です。',
          },
          {
            q: 'Gemma 4とQwen3.5は4 GBに収まりますか？',
            a: 'Qwen3.5 0.8B（約1.2～1.3 GB）と、q4_K_Mの2B（1.9 GB）は余裕で収まります。既定タグの2Bは2.7～3.1 GBで、4B（q4_K_M、3.3 GB）はぎりぎりです。Gemma 4 E2Bはq4_K_Mのファイルが4.6 GBで、収まりません。',
          },
          {
            q: 'Ollama本体のダウンロードサイズは？',
            a: 'プラットフォームによって異なります。GitHubの最新リリースv0.40.25（2026年12月19日公開）には、macOS用Ollama.dmgが239 MB、Linux amd64用アーカイブが1.8 GB、Windows用OllamaSetup.exeが2.1 GBと記載されています（<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">GitHubリリースページ</a>、10進単位、2026年12月23日に読み取り）。<a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">OllamaのWindowsドキュメント</a>（2026年12月23日に読み取り）はバイナリのインストールに4 GB以上の空き容量を求めており、モデルはそれぞれ別のダウンロードで、0.3 GB（Gemma 3 270M）から243 GB（Llama 3.1 405B）まであります。4 GB VRAMなら、約3 GB以下のモデルを選びます。',
          },
          {
            q: '4 GB VRAMに収まるOllamaのコード向けモデルは？',
            a: 'Ollamaライブラリ（2026年12月23日に読み取り）では、qwen2.5-coder:3bは32Kコンテキストでダウンロード1.9 GBのため、コンテキスト用の余地を残して収まる可能性があります。qwen2.5-coderをサイズ指定なしで取得すると7Bモデル（4.7 GB）になり、収まりません。Phi-4 MiniとQwen3 4B（各2.5 GB）は汎用モデルで、軽いコードの質問にも使える場合があります。',
          },
          {
            q: 'モデルがGPUだけで動いているかを確認するには？',
            a: 'モデルを読み込んだ状態でollama psを実行します。OllamaのFAQ（2026年12月23日に読み取り）によると、PROCESSOR列は、モデルがすべてVRAM内なら100% GPU、すべてシステムRAM内なら100% CPU、分かれているなら48%/52% CPU/GPUのように表示されます。分かれている場合は、小さいモデルか短いコンテキストを試してください。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[6 GB VRAM向けローカルLLM](/ja/prompt-bites/best-local-llm-6gb-vram)',
          '[VRAM要件の完全ガイド](/ja/prompt-bites/how-much-vram-for-local-llm)',
          '[低スペックPC向け高速ローカルLLM](/ja/local-llms/fastest-local-llms-low-end-pcs)',
          '[2 GB RAMでRAGを動かせますか？](/ja/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: '4 GB显存最佳Ollama模型？',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-zh.webp',
    seoTitle: '4 GB显存可用的Ollama模型推荐（2026）',
    metaDescription: '4 GB显存可能放下Phi-4 Mini和Qwen3 4B（各2.5 GB）、Qwen3.5 2B（1.9 GB）、Gemma 3 1B（0.8 GB）；Llama 3.1 8B（4.9 GB）放不下。含4位量化标签。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      '在4 GB显卡上，4位量化下约40亿参数以内的模型有可能放得下。Ollama模型库（读取于2026年12月23日）中，Phi-4 Mini和Qwen3 4B各为2.5 GB，Gemma 3 1B为0.8 GB；Llama 3.1 8B（4.9 GB）放不下。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini和Qwen3 4B（各2.5 GB）是4 GB显卡上仍留有余量的最大模型',
          'Ollama的大多数默认标签已是4位（Q4_K_M）；应看下载大小，而不是参数量',
          'Llama 3.1 8B（4.9 GB）和Gemma 4 E2B（4.6 GB）放不下',
          '系统内存只有4 GB时，请控制在约1.5 GB以内：Qwen3 0.6B、Gemma 3 1B、Llama 3.2 1B',
          '加载后运行ollama ps：PROCESSOR列显示“100% GPU”表示整个模型都在显存中',
        ],
      },
      body1: {
        title: '4 GB显存能容纳的模型',
        content: [
          '<strong>在4 GB显卡上，4位量化下约40亿参数以内的模型有可能放下，3-4B文件已处于边缘；需要核对的数字是Ollama的下载大小。</strong>模型除文件大小外，还需要为上下文缓存（KV缓存）留出空间，缓存会随对话变长而增长。经验法则是文件不超过约3 GB，这样整个模型才能留在GPU上。',
          'Phi-4 Mini和Qwen3 4B是表中仍能留出这一余量的最大模型，各2.5 GB。Qwen3.5 2B是4 GB以内可用的最新Qwen系列，除文本外还支持图像。Gemma 3 1B和Qwen3 1.7B适合文件小的需求，上下文分别为32K和40K。文件大小来自<a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">Ollama模型库</a>（读取于2026年12月23日）；速度取决于你的GPU，因此这里不列出每秒token数。新一代模型在这个体量上也无法替代它们：Qwen3.6和Qwen3.8都从27B（17-19 GB）起步，Qwen4（qwen4:35b-a3b）下载为37 GB，Gemma 4的下载都不小于4.3 GB。',
        ],
        columns: ['模型', 'Ollama标签', '文件大小', '说明'],
        rows: [
          { '模型': 'Phi-4 Mini', 'Ollama标签': 'phi4-mini', '文件大小': '2.5 GB', '说明': '38亿参数，128K上下文' },
          { '模型': 'Qwen3 4B', 'Ollama标签': 'qwen3:4b', '文件大小': '2.5 GB', '说明': '40亿参数，思考模式' },
          { '模型': 'Llama 3.2 3B', 'Ollama标签': 'llama3.2:3b', '文件大小': '2.0 GB', '说明': '30亿参数，Llama系列' },
          { '模型': 'Qwen3.5 2B', 'Ollama标签': 'qwen3.5:2b-q4_K_M', '文件大小': '1.9 GB', '说明': '支持文本和图像输入' },
          { '模型': 'Qwen2.5-Coder 3B', 'Ollama标签': 'qwen2.5-coder:3b', '文件大小': '1.9 GB', '说明': '代码模型，32K上下文' },
          { '模型': 'Qwen3 1.7B', 'Ollama标签': 'qwen3:1.7b', '文件大小': '1.4 GB', '说明': '留出大部分显存' },
          { '模型': 'Gemma 3 1B', 'Ollama标签': 'gemma3:1b', '文件大小': '0.8 GB', '说明': '本表中最小的选择' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '4 GB显存有可能放下4位量化的Phi-4 Mini（2.5 GB）、Qwen3 4B（2.5 GB）、Llama 3.2 3B（2.0 GB）、Qwen3.5 2B（1.9 GB）和Gemma 3 1B（0.8 GB）；Llama 3.1 8B（4.9 GB）放不下。' },
          { type: 'plain-terms', text: '如果你的GPU是4 GB，请选择下载约3 GB或更小的模型，先试phi4-mini或qwen3:4b。8B模型需要6 GB或更大的显卡。' },
        ],
      },
      body2: {
        title: '4 GB放不下的模型',
        content: [
          '以下模型经常被问到，但它们的Ollama默认下载接近或超过4 GB：',
          '6 GB显卡可让Llama 3.1 8B这类8B模型变得实用。参见<a href="/zh/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">6 GB显存的最佳本地LLM</a>。完整硬件对比参见<a href="/zh/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">低端电脑上最快的本地LLM</a>。',
        ],
        items: [
          'Llama 3.1 8B（llama3.1:8b）— 下载4.9 GB，没有上下文空间',
          'Gemma 4 E2B（gemma4:e2b-it-q4_K_M）— 名称带“2B”，但下载达4.6 GB',
          'Gemma 4 E4B（gemma4:e4b-it-q4_K_M）— 下载6.6 GB',
          'Qwen3.5 4B（qwen3.5:4b-q4_K_M）和Gemma 3 4B（gemma3:4b）— 3.3 GB和3.4 GB；处于边缘，长上下文会把部分层挤到系统内存',
        ],
      },
      body3: {
        title: '哪些Ollama模型是4位的？',
        content: [
          '<strong>Ollama的大多数默认标签已是4位：phi4-mini、qwen3:1.7b、gemma3:4b和llama3.1:8b与q4_K_M条目的文件哈希相同，q4_K_M即4位量化。</strong>模型库页面通常不标明默认标签的量化方式，想确认可以拉取名称里带量化的标签，例如ollama run qwen3:4b-thinking-2507-q4_K_M。',
          '并非所有小模型默认都是4位，默认版本也可能比4位文件大得多：',
        ],
        items: [
          'gemma2:2b — 默认是q4_0（1.6 GB）',
          'smollm2:1.7b — 默认是q8_0（1.8 GB）；q4_K_M文件为1.1 GB',
          'qwen3.5:2b — 默认标注为2.7–3.1 GB；qwen3.5:2b-q4_K_M为1.9 GB',
          'llama3.2:1b — 默认对应q8_0（1.3 GB）',
          'qwen3:4b — 默认与qwen3:4b-thinking-2507-q4_K_M是同一文件（2.5 GB，256K上下文）；qwen3:4b-q4_K_M是另一个较旧的版本（2.6 GB，40K上下文）',
        ],
      },
      body4: {
        title: '让模型留在GPU上',
        content: [
          '<strong>模型加载后运行ollama ps：根据Ollama FAQ（读取于2026年12月23日），PROCESSOR列显示“100% GPU”表示整个模型都在显存中。</strong>如果显示“48%/52% CPU/GPU”这样的拆分，说明部分模型在系统内存中运行，能用但更慢。',
          '上下文窗口同样占用显存。Ollama的上下文长度文档（读取于2026年12月23日）给出的默认值是：显存低于24 GiB的GPU为4k token，因此调大num_ctx会增加缓存，4 GB显卡可能放不下。<a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">Ollama FAQ</a>中的以下设置可能有帮助：',
        ],
        items: [
          'ollama ps — PROCESSOR为“100% GPU”表示模型完全在显存中',
          'num_ctx — 仅在显存允许的范围内调大上下文窗口',
          'OLLAMA_FLASH_ATTENTION=1 — 强制开启Flash Attention；根据Ollama FAQ，后端和设备支持时会自动使用，并可在上下文变长时显著减少内存占用',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — 据Ollama FAQ，缓存内存约为默认f16的一半，精度损失很小；需要开启Flash Attention',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于4 GB显存模型的快速解答',
        faqs: [
          {
            q: '4 GB显存够运行有用的LLM吗？',
            a: '够用于基础任务。Phi-4 Mini或Qwen3 4B这类20亿至40亿参数的模型可以处理问答、简短摘要和轻量编程辅助。长文档、多步骤智能体和大上下文受上下文缓存限制，6 GB或更多会更从容。',
          },
          {
            q: '哪个Ollama模型是4位量化？',
            a: '大多数都是。phi4-mini和gemma3:4b等默认标签与q4_K_M（4位）条目的哈希相同。也有例外：smollm2默认是q8_0，gemma2:2b默认是q4_0。qwen3:4b也是例外：默认对应qwen3:4b-thinking-2507-q4_K_M，而不是qwen3:4b-q4_K_M。拉取名称里带q4_K_M的标签即可确保无误。',
          },
          {
            q: '4 GB显存能运行Llama 3吗？',
            a: '8B模型不行：llama3.1:8b下载大小为4.9 GB。如果一定要Llama系列，Llama 3.2 3B只需2.0 GB。参见<a href="/zh/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">完整的显存需求指南</a>。',
          },
          {
            q: '哪些GPU有4 GB显存（RTX 3050 Laptop、GTX 1650等）？',
            a: 'NVIDIA的<a href="https://www.nvidia.com/zh-cn/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">RTX 30系列笔记本页面</a>和<a href="https://www.nvidia.com/zh-cn/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">16系列对比页面</a>（读取于2026年12月23日）列出：RTX 3050 Ti Laptop GPU为4 GB，RTX 3050 Laptop GPU为4 GB或6 GB，GTX 1650和GTX 1650 Super为4 GB。Ollama要求NVIDIA显卡的compute capability为5.0或更高，并说明在Windows和Linux上可通过Vulkan支持更多GPU。AMD的RX 6500 XT不在ROCm列表中，购买前请查看<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">Ollama GPU文档</a>（读取于2026年12月23日）。',
          },
          {
            q: '纯CPU模式能绕过4 GB显存限制吗？',
            a: '部分可以。模型大于显存时，Ollama会把层拆分到GPU和系统内存，仍能运行但更慢。没有GPU时完全在CPU上运行，速度取决于内存和处理器。',
          },
          {
            q: '系统内存只有4 GB能运行什么？',
            a: '经验法则是控制在约1.5 GB以内：qwen3:0.6b（0.5 GB）、gemma3:1b（0.8 GB）、llama3.2:1b（1.3 GB）或qwen3:1.7b（1.4 GB）。操作系统和Ollama会占用这4 GB的一部分，更大的模型会开始使用磁盘交换。',
          },
          {
            q: 'Ollama的最低配置要求是什么？',
            a: '没有统一的最低要求：需求是模型文件大小加上上下文缓存。最小的模型（Gemma 3 270M为0.3 GB，Qwen3 0.6B为0.5 GB）几乎能在任何机器上运行；30亿至40亿参数的模型需要约3 GB的空闲显存或内存。',
          },
          {
            q: 'Gemma 4和Qwen3.5能放进4 GB吗？',
            a: 'Qwen3.5 0.8B（约1.2-1.3 GB）和q4_K_M的2B（1.9 GB）可以留有余量地放下；默认的2B标签为2.7-3.1 GB，4B版本（q4_K_M，3.3 GB）处于边缘。Gemma 4 E2B放不下：其q4_K_M文件为4.6 GB。',
          },
          {
            q: 'Ollama本体有多大？',
            a: '因平台而异。GitHub上Ollama的最新版本v0.40.25（2026年12月19日发布）列出：macOS版Ollama.dmg为239 MB，Linux amd64压缩包为1.8 GB，Windows版OllamaSetup.exe为2.1 GB（<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">GitHub发布页</a>，十进制单位，读取于2026年12月23日）。<a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">Ollama的Windows文档</a>（读取于2026年12月23日）要求至少4 GB可用空间用于安装程序文件，而每个模型都是单独下载：从0.3 GB（Gemma 3 270M）到243 GB（Llama 3.1 405B）。4 GB显存请选约3 GB或更小的模型。',
          },
          {
            q: '哪个Ollama代码模型适合4 GB显存？',
            a: 'Ollama模型库（读取于2026年12月23日）中，qwen2.5-coder:3b下载大小为1.9 GB，上下文窗口为32K，因此有可能放下并留出上下文空间。不带参数规格的qwen2.5-coder指向7B模型（4.7 GB），放不下。Phi-4 Mini和Qwen3 4B（各2.5 GB）是通用模型，处理简单的代码问题时也可能有帮助。',
          },
          {
            q: '如何确认模型完全在GPU上运行？',
            a: '模型加载后运行ollama ps。根据Ollama FAQ（读取于2026年12月23日），模型完全在显存中时PROCESSOR列显示100% GPU，完全在系统内存中时显示100% CPU，两者共用时显示48%/52% CPU/GPU这样的拆分。出现拆分时，可尝试更小的模型或更短的上下文。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[6 GB显存的最佳本地LLM](/zh/prompt-bites/best-local-llm-6gb-vram)',
          '[显存需求完整指南](/zh/prompt-bites/how-much-vram-for-local-llm)',
          '[低端电脑上最快的本地LLM](/zh/local-llms/fastest-local-llms-low-end-pcs)',
          '[能在2 GB内存上运行RAG吗？](/zh/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: '¿Mejores modelos Ollama para 4 GB de VRAM?',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-es.webp',
    seoTitle: 'Los mejores modelos Ollama para 4 GB de VRAM (2026)',
    metaDescription: 'Phi-4 Mini y Qwen3 4B (2,5 GB cada uno), Qwen3.5 2B (1,9 GB) y Gemma 3 1B (0,8 GB) pueden caber en 4 GB de VRAM; Llama 3.1 8B no. Con etiquetas de 4 bits.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'En una GPU de 4 GB pueden caber modelos de hasta unos 4000 millones de parámetros en 4 bits. En la biblioteca de Ollama (leída el 23 de diciembre de 2026), Phi-4 Mini y Qwen3 4B pesan 2,5 GB cada uno; Llama 3.1 8B (4,9 GB) no cabe.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini y Qwen3 4B (2,5 GB cada uno) son los mayores modelos que dejan margen en una GPU de 4 GB',
          'La mayoría de las etiquetas predeterminadas de Ollama ya son de 4 bits (Q4_K_M); mire el tamaño de descarga, no el número de parámetros',
          'Llama 3.1 8B (4,9 GB) y Gemma 4 E2B (4,6 GB) no caben',
          'Con solo 4 GB de RAM del sistema, manténgase por debajo de unos 1,5 GB: Qwen3 0.6B, Gemma 3 1B, Llama 3.2 1B',
          'Tras cargar, ejecute ollama ps: «100% GPU» en la columna PROCESSOR indica que todo el modelo está en VRAM',
        ],
      },
      body1: {
        title: 'Qué cabe en 4 GB de VRAM',
        content: [
          '<strong>En una GPU de 4 GB pueden caber modelos de hasta unos 4000 millones de parámetros con cuantización de 4 bits, con los archivos de 3-4B muy justos, y el dato a comprobar es el tamaño de descarga de Ollama.</strong> Un modelo necesita su tamaño de archivo más espacio para la caché de contexto (caché KV), que crece a medida que la conversación se alarga. Como regla general, mantenga el archivo en unos 3 GB o menos para que todo el modelo quede en la GPU.',
          'Phi-4 Mini y Qwen3 4B son los mayores modelos de la tabla que dejan ese margen, con 2,5 GB cada uno. Qwen3.5 2B es la familia Qwen más reciente por debajo de 4 GB y admite imágenes además de texto. Gemma 3 1B y Qwen3 1.7B sirven para un archivo pequeño; su contexto es de 32K y 40K. Los tamaños proceden de la <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">biblioteca de modelos de Ollama</a> (leída el 23 de diciembre de 2026); la velocidad depende de su GPU, así que no se citan tokens por segundo. Las generaciones más nuevas no los sustituyen a este tamaño: Qwen3.6 y Qwen3.8 empiezan ambos en 27B (17-19 GB), Qwen4 (qwen4:35b-a3b) es una descarga de 37 GB y ninguna descarga de Gemma 4 es menor de 4,3 GB.',
        ],
        columns: ['Modelo', 'Etiqueta Ollama', 'Tamaño', 'Notas'],
        rows: [
          { 'Modelo': 'Phi-4 Mini', 'Etiqueta Ollama': 'phi4-mini', 'Tamaño': '2,5 GB', 'Notas': '3800 M de parámetros, contexto 128K' },
          { 'Modelo': 'Qwen3 4B', 'Etiqueta Ollama': 'qwen3:4b', 'Tamaño': '2,5 GB', 'Notas': '4000 M de parámetros, modo de razonamiento' },
          { 'Modelo': 'Llama 3.2 3B', 'Etiqueta Ollama': 'llama3.2:3b', 'Tamaño': '2,0 GB', 'Notas': '3000 M de parámetros, familia Llama' },
          { 'Modelo': 'Qwen3.5 2B', 'Etiqueta Ollama': 'qwen3.5:2b-q4_K_M', 'Tamaño': '1,9 GB', 'Notas': 'Entrada de texto e imagen' },
          { 'Modelo': 'Qwen2.5-Coder 3B', 'Etiqueta Ollama': 'qwen2.5-coder:3b', 'Tamaño': '1,9 GB', 'Notas': 'Modelo de código, contexto 32K' },
          { 'Modelo': 'Qwen3 1.7B', 'Etiqueta Ollama': 'qwen3:1.7b', 'Tamaño': '1,4 GB', 'Notas': 'Deja libre la mayor parte de la VRAM' },
          { 'Modelo': 'Gemma 3 1B', 'Etiqueta Ollama': 'gemma3:1b', 'Tamaño': '0,8 GB', 'Notas': 'La opción más pequeña de la tabla' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Con 4 GB de VRAM pueden caber en 4 bits Phi-4 Mini (2,5 GB), Qwen3 4B (2,5 GB), Llama 3.2 3B (2,0 GB), Qwen3.5 2B (1,9 GB) y Gemma 3 1B (0,8 GB); Llama 3.1 8B (4,9 GB) no.' },
          { type: 'plain-terms', text: 'Si su GPU tiene 4 GB, elija un modelo cuya descarga ronde los 3 GB o menos y empiece por phi4-mini o qwen3:4b. Los modelos de 8B necesitan una tarjeta de 6 GB o más.' },
        ],
      },
      body2: {
        title: 'Qué no cabe en 4 GB',
        content: [
          'Estos modelos se piden con frecuencia, pero su descarga predeterminada en Ollama se acerca o supera los 4 GB:',
          'Una tarjeta de 6 GB hace prácticos los modelos de 8B como Llama 3.1 8B. Consulte los <a href="/es/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">mejores LLM locales para 6 GB de VRAM</a>. Para una comparación completa de hardware, consulte los <a href="/es/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">LLM locales más rápidos para PC de gama baja</a>.',
        ],
        items: [
          'Llama 3.1 8B (llama3.1:8b) — descarga de 4,9 GB, sin espacio para el contexto',
          'Gemma 4 E2B (gemma4:e2b-it-q4_K_M) — descarga de 4,6 GB pese al «2B» del nombre',
          'Gemma 4 E4B (gemma4:e4b-it-q4_K_M) — descarga de 6,6 GB',
          'Qwen3.5 4B (qwen3.5:4b-q4_K_M) y Gemma 3 4B (gemma3:4b) — 3,3 y 3,4 GB; al límite, un contexto largo pasa capas a la RAM del sistema',
        ],
      },
      body3: {
        title: '¿Qué modelos de Ollama son de 4 bits?',
        content: [
          '<strong>La mayoría de las etiquetas predeterminadas de Ollama ya son de 4 bits: phi4-mini, qwen3:1.7b, gemma3:4b y llama3.1:8b comparten el hash de archivo con la entrada q4_K_M, una cuantización de 4 bits.</strong> La página de la biblioteca suele no nombrar la cuantización de la etiqueta predeterminada; para asegurarse, descargue la etiqueta que la incluya en el nombre, por ejemplo ollama run qwen3:4b-thinking-2507-q4_K_M.',
          'No todos los modelos pequeños usan 4 bits por defecto, y el predeterminado puede ser mucho mayor que el archivo de 4 bits:',
        ],
        items: [
          'gemma2:2b — el predeterminado es q4_0 (1,6 GB)',
          'smollm2:1.7b — el predeterminado es q8_0 (1,8 GB); el archivo q4_K_M pesa 1,1 GB',
          'qwen3.5:2b — el predeterminado figura con 2,7 a 3,1 GB; qwen3.5:2b-q4_K_M pesa 1,9 GB',
          'llama3.2:1b — el predeterminado coincide con q8_0 (1,3 GB)',
          'qwen3:4b — el predeterminado es el mismo archivo que qwen3:4b-thinking-2507-q4_K_M (2,5 GB, contexto 256K); qwen3:4b-q4_K_M es otra compilación, más antigua (2,6 GB, contexto 40K)',
        ],
      },
      body4: {
        title: 'Cómo mantener el modelo en la GPU',
        content: [
          '<strong>Tras cargar el modelo, ejecute ollama ps: según las preguntas frecuentes de Ollama (leídas el 23 de diciembre de 2026), «100% GPU» en la columna PROCESSOR significa que todo el modelo está en VRAM.</strong> Un reparto como «48%/52% CPU/GPU» indica que parte del modelo se ejecuta desde la RAM del sistema, lo que funciona pero es más lento.',
          'La ventana de contexto también consume VRAM. La documentación de Ollama sobre la longitud de contexto (leída el 23 de diciembre de 2026) indica 4k tokens por defecto en GPU con menos de 24 GiB de VRAM, así que un num_ctx mayor añade caché para la que una tarjeta de 4 GB quizá no tenga sitio. Estos ajustes de las <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">preguntas frecuentes de Ollama</a> pueden ayudar:',
        ],
        items: [
          'ollama ps — PROCESSOR «100% GPU» significa que el modelo está entero en VRAM',
          'num_ctx — amplíe la ventana de contexto solo hasta donde permita la VRAM',
          'OLLAMA_FLASH_ATTENTION=1 — fuerza Flash Attention; según las preguntas frecuentes de Ollama, ya se usa automáticamente cuando el backend y el dispositivo lo admiten, y puede reducir bastante el uso de memoria al crecer el contexto',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — según las preguntas frecuentes de Ollama, usa aproximadamente la mitad de memoria de caché que f16 (predeterminado) con una pérdida de precisión muy pequeña; requiere Flash Attention',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre modelos para 4 GB de VRAM',
        faqs: [
          {
            q: '¿Bastan 4 GB de VRAM para un LLM útil?',
            a: 'Sí, para tareas básicas. Un modelo de 2 a 4 mil millones de parámetros como Phi-4 Mini o Qwen3 4B resuelve preguntas y respuestas, resúmenes cortos y ayuda ligera de programación. Los documentos largos, los agentes de varios pasos y los contextos grandes están limitados por la caché de contexto; 6 GB o más es más cómodo.',
          },
          {
            q: '¿Qué modelo de Ollama tiene cuantización de 4 bits?',
            a: 'La mayoría. Etiquetas predeterminadas como phi4-mini y gemma3:4b comparten el hash con la entrada q4_K_M (4 bits). Algunas difieren: smollm2 es q8_0 y gemma2:2b es q4_0. qwen3:4b también difiere: su etiqueta predeterminada coincide con qwen3:4b-thinking-2507-q4_K_M, no con qwen3:4b-q4_K_M. Descargue una etiqueta con q4_K_M en el nombre para estar seguro.',
          },
          {
            q: '¿Puedo ejecutar Llama 3 con 4 GB de VRAM?',
            a: 'El modelo de 8B no: llama3.1:8b son 4,9 GB de descarga. Llama 3.2 3B cabe con 2,0 GB si busca una variante de Llama. Consulte <a href="/es/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">la guía completa de requisitos de VRAM</a>.',
          },
          {
            q: '¿Qué GPU tiene 4 GB de VRAM (RTX 3050 portátil, GTX 1650)?',
            a: 'NVIDIA indica 4 GB para la RTX 3050 Ti Laptop GPU, 4 o 6 GB para la RTX 3050 Laptop GPU y 4 GB para la GTX 1650 y la GTX 1650 Super (páginas de NVIDIA sobre las <a href="https://www.nvidia.com/es-es/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">GPU portátiles RTX serie 30</a> y la <a href="https://www.nvidia.com/es-es/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">comparativa de la serie 16</a>, leídas el 23 de diciembre de 2026). Ollama exige compute capability 5.0 o superior en NVIDIA y documenta Vulkan como vía para GPU adicionales en Windows y Linux. La AMD RX 6500 XT no figura en la lista ROCm; revise la <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">documentación de GPU de Ollama</a> (leída el 23 de diciembre de 2026) antes de comprar.',
          },
          {
            q: '¿Puede el modo solo CPU saltarse el límite de 4 GB de VRAM?',
            a: 'En parte. Cuando un modelo supera la VRAM, Ollama reparte sus capas entre la GPU y la RAM del sistema; funciona, pero más lento. Sin GPU todo corre en la CPU y la velocidad depende de la RAM y del procesador.',
          },
          {
            q: '¿Qué puedo ejecutar con solo 4 GB de RAM del sistema?',
            a: 'Como regla general, manténgase por debajo de unos 1,5 GB: qwen3:0.6b (0,5 GB), gemma3:1b (0,8 GB), llama3.2:1b (1,3 GB) o qwen3:1.7b (1,4 GB). El sistema operativo y Ollama usan parte de los 4 GB, así que los modelos mayores empiezan a usar el disco.',
          },
          {
            q: '¿Cuáles son los requisitos mínimos de Ollama?',
            a: 'No hay un mínimo único: el requisito es el tamaño de archivo del modelo más la caché de contexto. Los modelos más pequeños (Gemma 3 270M con 0,3 GB, Qwen3 0.6B con 0,5 GB) funcionan en casi cualquier equipo; los de 3 a 4 mil millones de parámetros piden unos 3 GB de VRAM o RAM libre.',
          },
          {
            q: '¿Caben Gemma 4 y Qwen3.5 en 4 GB?',
            a: 'Qwen3.5 0.8B (unos 1,2-1,3 GB) y 2B en q4_K_M (1,9 GB) caben con holgura; la etiqueta 2B predeterminada pesa 2,7-3,1 GB y la versión 4B (q4_K_M, 3,3 GB) va justa. Gemma 4 E2B no cabe: su archivo q4_K_M pesa 4,6 GB.',
          },
          {
            q: '¿Cuánto pesa Ollama?',
            a: 'Depende de la plataforma. La versión más reciente de Ollama en GitHub, v0.40.25 (publicada el 19 de diciembre de 2026), incluye un Ollama.dmg de 239 MB para macOS, un archivo Linux amd64 de 1,8 GB y un OllamaSetup.exe de 2,1 GB para Windows (<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">página de la versión en GitHub</a>, unidades decimales, leída el 23 de diciembre de 2026). <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">La documentación de Ollama para Windows</a> (leída el 23 de diciembre de 2026) pide al menos 4 GB de espacio libre para instalar los binarios, y cada modelo es una descarga aparte: desde 0,3 GB (Gemma 3 270M) hasta 243 GB (Llama 3.1 405B). Con 4 GB de VRAM, elija modelos de unos 3 GB o menos, como phi4-mini o qwen3:4b (2,5 GB cada uno).',
          },
          {
            q: '¿Qué modelo de código de Ollama cabe en 4 GB de VRAM?',
            a: 'En la biblioteca de Ollama (leída el 23 de diciembre de 2026), qwen2.5-coder:3b es una descarga de 1,9 GB con ventana de contexto de 32K, así que puede caber dejando espacio para el contexto. La etiqueta simple qwen2.5-coder apunta al modelo de 7B (4,7 GB), que no cabe. Phi-4 Mini y Qwen3 4B (2,5 GB cada uno) son modelos generales que también pueden ayudar con consultas de código sencillas.',
          },
          {
            q: '¿Cómo compruebo que un modelo se ejecuta por completo en la GPU?',
            a: 'Ejecute ollama ps con el modelo cargado. Según las preguntas frecuentes de Ollama (leídas el 23 de diciembre de 2026), la columna PROCESSOR muestra 100% GPU cuando el modelo está entero en VRAM, 100% CPU cuando está entero en la RAM del sistema y un reparto como 48%/52% CPU/GPU cuando se comparte. Si hay reparto, pruebe un modelo menor o un contexto más corto.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Mejores LLM locales para 6 GB de VRAM](/es/prompt-bites/best-local-llm-6gb-vram)',
          '[Guía completa de requisitos de VRAM](/es/prompt-bites/how-much-vram-for-local-llm)',
          '[LLM locales más rápidos para PC de gama baja](/es/local-llms/fastest-local-llms-low-end-pcs)',
          '[¿Se puede ejecutar RAG con 2 GB de RAM?](/es/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: 'Melhores modelos Ollama para 4 GB de VRAM?',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-pt.webp',
    seoTitle: 'Melhores modelos Ollama para 4 GB de VRAM (2026)',
    metaDescription: 'Phi-4 Mini e Qwen3 4B (2,5 GB cada), Qwen3.5 2B (1,9 GB) e Gemma 3 1B (0,8 GB) podem caber em 4 GB de VRAM; Llama 3.1 8B (4,9 GB) não. Com tags de 4 bits.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Em uma GPU de 4 GB, modelos de até cerca de 4 bilhões de parâmetros podem caber em 4 bits. Na biblioteca do Ollama (lida em 23 de dezembro de 2026), Phi-4 Mini e Qwen3 4B têm 2,5 GB cada; Llama 3.1 8B (4,9 GB) não cabe.',
    quickAnswerTop: {
      pt: {
        question: 'Melhores modelos Ollama para 4 GB de VRAM?',
        answer: 'Com 4 GB de VRAM podem caber modelos de até cerca de 4 bilhões de parâmetros em quantização de 4 bits, com os arquivos de 3-4B no limite: Phi-4 Mini e Qwen3 4B (~2,5 GB cada), Llama 3.2 3B (~2,0 GB), Qwen3.5 2B (~1,9 GB) e Gemma 3 1B (~0,8 GB). Llama 3.1 8B (~4,9 GB) não cabe.',
        bullets: [
          'Phi-4 Mini e Qwen3 4B: os maiores com folga (2,5 GB cada)',
          'Qwen3.5 2B: família Qwen mais recente abaixo de 4 GB, entrada de texto e imagem (1,9 GB em q4_K_M)',
          'Gemma 3 1B: a menor opção (0,8 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini e Qwen3 4B (2,5 GB cada) são os maiores modelos que deixam folga em uma GPU de 4 GB',
          'A maioria das tags padrão do Ollama já é de 4 bits (Q4_K_M); verifique o tamanho do download, não a contagem de parâmetros',
          'Llama 3.1 8B (4,9 GB) e Gemma 4 E2B (4,6 GB) não cabem',
          'Com apenas 4 GB de RAM do sistema, fique abaixo de cerca de 1,5 GB: Qwen3 0.6B, Gemma 3 1B, Llama 3.2 1B',
          'Depois de carregar, execute ollama ps: «100% GPU» na coluna PROCESSOR significa que o modelo inteiro está na VRAM',
        ],
      },
      body1: {
        title: 'O que cabe em 4 GB de VRAM',
        content: [
          '<strong>Em uma GPU de 4 GB podem caber modelos de até cerca de 4 bilhões de parâmetros em quantização de 4 bits, com os arquivos de 3-4B no limite, e o número a conferir é o tamanho do download no Ollama.</strong> Um modelo precisa do tamanho do arquivo mais espaço para o cache de contexto (cache KV), que cresce conforme a conversa se alonga. Como regra prática, mantenha o arquivo em cerca de 3 GB ou menos para que o modelo inteiro fique na GPU.',
          'Phi-4 Mini e Qwen3 4B são os maiores modelos da tabela que deixam essa folga, com 2,5 GB cada. Qwen3.5 2B é a família Qwen mais recente abaixo de 4 GB e aceita imagens além de texto. Gemma 3 1B e Qwen3 1.7B servem para um arquivo pequeno; o contexto deles é de 32K e 40K. Os tamanhos vêm da <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">biblioteca de modelos do Ollama</a> (lida em 23 de dezembro de 2026); a velocidade depende da sua GPU, então não são citados valores de tokens por segundo. As gerações mais novas não os substituem nesse tamanho: o Qwen3.6 e o Qwen3.8 começam ambos em 27B (17-19 GB), o Qwen4 (qwen4:35b-a3b) é um download de 37 GB e nenhum download do Gemma 4 é menor que 4,3 GB.',
        ],
        columns: ['Modelo', 'Tag do Ollama', 'Tamanho', 'Observações'],
        rows: [
          { 'Modelo': 'Phi-4 Mini', 'Tag do Ollama': 'phi4-mini', 'Tamanho': '2,5 GB', 'Observações': '3,8 bi de parâmetros, contexto de 128K' },
          { 'Modelo': 'Qwen3 4B', 'Tag do Ollama': 'qwen3:4b', 'Tamanho': '2,5 GB', 'Observações': '4 bi de parâmetros, modo de raciocínio' },
          { 'Modelo': 'Llama 3.2 3B', 'Tag do Ollama': 'llama3.2:3b', 'Tamanho': '2,0 GB', 'Observações': '3 bi de parâmetros, família Llama' },
          { 'Modelo': 'Qwen3.5 2B', 'Tag do Ollama': 'qwen3.5:2b-q4_K_M', 'Tamanho': '1,9 GB', 'Observações': 'Entrada de texto e imagem' },
          { 'Modelo': 'Qwen2.5-Coder 3B', 'Tag do Ollama': 'qwen2.5-coder:3b', 'Tamanho': '1,9 GB', 'Observações': 'Modelo de código, contexto de 32K' },
          { 'Modelo': 'Qwen3 1.7B', 'Tag do Ollama': 'qwen3:1.7b', 'Tamanho': '1,4 GB', 'Observações': 'Deixa a maior parte da VRAM livre' },
          { 'Modelo': 'Gemma 3 1B', 'Tag do Ollama': 'gemma3:1b', 'Tamanho': '0,8 GB', 'Observações': 'Menor opção desta tabela' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Com 4 GB de VRAM podem caber em 4 bits Phi-4 Mini (2,5 GB), Qwen3 4B (2,5 GB), Llama 3.2 3B (2,0 GB), Qwen3.5 2B (1,9 GB) e Gemma 3 1B (0,8 GB); Llama 3.1 8B (4,9 GB) não.' },
          { type: 'plain-terms', text: 'Se a sua GPU tem 4 GB, escolha um modelo com download de cerca de 3 GB ou menos e comece por phi4-mini ou qwen3:4b. Modelos de 8B exigem uma placa de 6 GB ou mais.' },
        ],
      },
      body2: {
        title: 'O que não cabe em 4 GB',
        content: [
          'Estes modelos são muito pedidos, mas o download padrão no Ollama fica perto ou acima de 4 GB:',
          'Uma placa de 6 GB torna práticos os modelos de 8B, como o Llama 3.1 8B. Veja os <a href="/pt/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">melhores LLMs locais para 6 GB de VRAM</a>. Para uma comparação completa de hardware, veja os <a href="/pt/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">LLMs locais mais rápidos para PCs de baixo custo</a>.',
        ],
        items: [
          'Llama 3.1 8B (llama3.1:8b) — download de 4,9 GB, sem espaço para o contexto',
          'Gemma 4 E2B (gemma4:e2b-it-q4_K_M) — download de 4,6 GB apesar do «2B» no nome',
          'Gemma 4 E4B (gemma4:e4b-it-q4_K_M) — download de 6,6 GB',
          'Qwen3.5 4B (qwen3.5:4b-q4_K_M) e Gemma 3 4B (gemma3:4b) — 3,3 e 3,4 GB; no limite, um contexto longo move camadas para a RAM do sistema',
        ],
      },
      body3: {
        title: 'Quais modelos do Ollama são de 4 bits?',
        content: [
          '<strong>A maioria das tags padrão do Ollama já é de 4 bits: phi4-mini, qwen3:1.7b, gemma3:4b e llama3.1:8b compartilham o hash do arquivo com a entrada q4_K_M, uma quantização de 4 bits.</strong> A página da biblioteca muitas vezes não nomeia a quantização da tag padrão; para ter certeza, baixe a tag com a quantização no nome, por exemplo ollama run qwen3:4b-thinking-2507-q4_K_M.',
          'Nem todo modelo pequeno usa 4 bits por padrão, e o padrão pode ser bem maior que o arquivo de 4 bits:',
        ],
        items: [
          'gemma2:2b — o padrão é q4_0 (1,6 GB)',
          'smollm2:1.7b — o padrão é q8_0 (1,8 GB); o arquivo q4_K_M tem 1,1 GB',
          'qwen3.5:2b — o padrão consta com 2,7 a 3,1 GB; qwen3.5:2b-q4_K_M tem 1,9 GB',
          'llama3.2:1b — o padrão corresponde a q8_0 (1,3 GB)',
          'qwen3:4b — o padrão é o mesmo arquivo que qwen3:4b-thinking-2507-q4_K_M (2,5 GB, contexto de 256K); qwen3:4b-q4_K_M é outra versão, mais antiga (2,6 GB, contexto de 40K)',
        ],
      },
      body4: {
        title: 'Como manter o modelo na GPU',
        content: [
          '<strong>Depois de carregar o modelo, execute ollama ps: segundo o FAQ do Ollama (lido em 23 de dezembro de 2026), «100% GPU» na coluna PROCESSOR significa que o modelo inteiro está na VRAM.</strong> Uma divisão como «48%/52% CPU/GPU» indica que parte do modelo roda a partir da RAM do sistema, o que funciona, mas é mais lento.',
          'A janela de contexto também usa VRAM. A documentação do Ollama sobre o tamanho do contexto (lida em 23 de dezembro de 2026) indica 4k tokens como padrão em GPUs com menos de 24 GiB de VRAM; um num_ctx maior acrescenta cache para o qual uma placa de 4 GB pode não ter espaço. Estes ajustes do <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">FAQ do Ollama</a> podem ajudar:',
        ],
        items: [
          'ollama ps — PROCESSOR «100% GPU» significa que o modelo está inteiro na VRAM',
          'num_ctx — aumente a janela de contexto só até onde a VRAM permitir',
          'OLLAMA_FLASH_ATTENTION=1 — força o Flash Attention; segundo o FAQ do Ollama, ele já é usado automaticamente quando o backend e o dispositivo o suportam, e pode reduzir bastante o uso de memória conforme o contexto cresce',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — segundo o FAQ do Ollama, cerca de metade da memória de cache do f16 (padrão), com perda de precisão muito pequena; exige Flash Attention',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre modelos com 4 GB de VRAM',
        faqs: [
          {
            q: '4 GB de VRAM bastam para um LLM útil?',
            a: 'Sim, para tarefas básicas. Um modelo de 2 a 4 bilhões de parâmetros, como Phi-4 Mini ou Qwen3 4B, resolve perguntas e respostas, resumos curtos e ajuda leve de programação. Documentos longos, agentes de várias etapas e contextos grandes são limitados pelo cache de contexto; 6 GB ou mais é mais confortável.',
          },
          {
            q: 'Qual modelo do Ollama tem quantização de 4 bits?',
            a: 'A maioria. Tags padrão como phi4-mini e gemma3:4b compartilham o hash com a entrada q4_K_M (4 bits). Algumas diferem: smollm2 é q8_0 e gemma2:2b é q4_0. O qwen3:4b também difere: o padrão corresponde a qwen3:4b-thinking-2507-q4_K_M, não a qwen3:4b-q4_K_M. Baixe uma tag com q4_K_M no nome para ter certeza.',
          },
          {
            q: 'Posso executar o Llama 3 com 4 GB de VRAM?',
            a: 'O modelo de 8B não: llama3.1:8b tem 4,9 GB de download. O Llama 3.2 3B cabe com 2,0 GB se você quiser uma variante Llama. Veja <a href="/pt/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">o guia completo de requisitos de VRAM</a>.',
          },
          {
            q: 'Qual GPU tem 4 GB de VRAM (RTX 3050 notebook, GTX 1650)?',
            a: 'A NVIDIA lista 4 GB para a RTX 3050 Ti Laptop GPU, 4 ou 6 GB para a RTX 3050 Laptop GPU e 4 GB para a GTX 1650 e a GTX 1650 Super (páginas da NVIDIA sobre as <a href="https://www.nvidia.com/pt-br/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">GPUs para notebook RTX série 30</a> e a <a href="https://www.nvidia.com/pt-br/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">comparação da série 16</a>, lidas em 23 de dezembro de 2026). O Ollama exige compute capability 5.0 ou superior na NVIDIA e documenta o Vulkan como caminho para GPUs adicionais no Windows e no Linux. A AMD RX 6500 XT não está na lista ROCm; consulte a <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">documentação de GPU do Ollama</a> (lida em 23 de dezembro de 2026) antes de comprar.',
          },
          {
            q: 'O modo somente CPU contorna o limite de 4 GB de VRAM?',
            a: 'Em parte. Quando o modelo é maior que a VRAM, o Ollama divide as camadas entre a GPU e a RAM do sistema; funciona, porém mais devagar. Sem GPU, tudo roda na CPU e a velocidade depende da RAM e do processador.',
          },
          {
            q: 'O que posso executar com apenas 4 GB de RAM do sistema?',
            a: 'Como regra prática, fique abaixo de cerca de 1,5 GB: qwen3:0.6b (0,5 GB), gemma3:1b (0,8 GB), llama3.2:1b (1,3 GB) ou qwen3:1.7b (1,4 GB). O sistema operacional e o Ollama usam parte dos 4 GB, então modelos maiores passam a usar o disco.',
          },
          {
            q: 'Quais são os requisitos mínimos do Ollama?',
            a: 'Não há um mínimo único: o requisito é o tamanho do arquivo do modelo mais o cache de contexto. Os menores modelos (Gemma 3 270M com 0,3 GB, Qwen3 0.6B com 0,5 GB) rodam em quase qualquer máquina; modelos de 3 a 4 bilhões de parâmetros pedem cerca de 3 GB de VRAM ou RAM livre.',
          },
          {
            q: 'Gemma 4 e Qwen3.5 cabem em 4 GB?',
            a: 'Qwen3.5 0.8B (cerca de 1,2-1,3 GB) e 2B em q4_K_M (1,9 GB) cabem com folga; a tag 2B padrão tem 2,7-3,1 GB e a versão 4B (q4_K_M, 3,3 GB) fica no limite. O Gemma 4 E2B não cabe: o arquivo q4_K_M tem 4,6 GB.',
          },
          {
            q: 'Quanto pesa o Ollama?',
            a: 'Depende da plataforma. A versão mais recente do Ollama no GitHub, v0.40.25 (publicada em 19 de dezembro de 2026), lista um Ollama.dmg de 239 MB para macOS, um arquivo Linux amd64 de 1,8 GB e um OllamaSetup.exe de 2,1 GB para Windows (<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">página da versão no GitHub</a>, unidades decimais, lida em 23 de dezembro de 2026). <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">A documentação do Ollama para Windows</a> (lida em 23 de dezembro de 2026) pede pelo menos 4 GB de espaço livre para instalar os binários, e cada modelo é um download separado: de 0,3 GB (Gemma 3 270M) a 243 GB (Llama 3.1 405B). Com 4 GB de VRAM, escolha modelos de cerca de 3 GB ou menos.',
          },
          {
            q: 'Qual modelo de código do Ollama cabe em 4 GB de VRAM?',
            a: 'Na biblioteca do Ollama (lida em 23 de dezembro de 2026), o qwen2.5-coder:3b é um download de 1,9 GB com janela de contexto de 32K, então pode caber deixando espaço para o contexto. A tag simples qwen2.5-coder aponta para o modelo de 7B (4,7 GB), que não cabe. Phi-4 Mini e Qwen3 4B (2,5 GB cada) são modelos gerais que também podem ajudar em dúvidas simples de código.',
          },
          {
            q: 'Como verifico se um modelo roda inteiramente na GPU?',
            a: 'Execute ollama ps com o modelo carregado. Segundo o FAQ do Ollama (lido em 23 de dezembro de 2026), a coluna PROCESSOR mostra 100% GPU quando o modelo está inteiro na VRAM, 100% CPU quando está inteiro na RAM do sistema e uma divisão como 48%/52% CPU/GPU quando é compartilhado. Havendo divisão, teste um modelo menor ou um contexto mais curto.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Melhores LLMs locais para 6 GB de VRAM](/pt/prompt-bites/best-local-llm-6gb-vram)',
          '[Guia completo de requisitos de VRAM](/pt/prompt-bites/how-much-vram-for-local-llm)',
          '[LLMs locais mais rápidos para PCs de baixo custo](/pt/local-llms/fastest-local-llms-low-end-pcs)',
          '[É possível executar RAG com 2 GB de RAM?](/pt/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: 'أفضل نماذج ⁨Ollama⁩ لـ⁨4 GB VRAM⁩؟',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-ar.webp',
    seoTitle: 'أفضل نماذج ⁨Ollama⁩ لـ⁨4 GB VRAM⁩ ⁨(2026)⁩',
    metaDescription: 'قد تتسع ⁨4 GB VRAM⁩ لـ⁨Phi-4 Mini⁩ و⁨Qwen3 4B⁩ (⁨2.5 GB⁩ لكل منهما) و⁨Qwen3.5 2B⁩ (⁨1.9 GB⁩) و⁨Gemma 3 1B⁩ (⁨0.8 GB⁩). أما ⁨Llama 3.1 8B⁩ فلا يتسع.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'على بطاقة 4 GB قد تتسع نماذج حتى نحو 4 مليارات معامل بتكميم 4 بت. في مكتبة Ollama (قُرئت في 23 ديسمبر 2026) حجم تنزيل Phi-4 Mini وQwen3 4B هو 2.5 GB لكل منهما، وGemma 3 1B هو 0.8 GB؛ أما Llama 3.1 8B (‏4.9 GB) فلا يتسع.',
    quickAnswerTop: {
      ar: {
        question: 'أفضل نماذج Ollama لـ4 GB VRAM؟',
        answer: 'قد تتسع 4 GB VRAM لنماذج حتى نحو 4 مليارات معامل بتكميم 4 بت، وتكون ملفات 3-4B على الحد: Phi-4 Mini وQwen3 4B (~2.5 GB لكل منهما) وLlama 3.2 3B (~2.0 GB) وQwen3.5 2B (~1.9 GB) وGemma 3 1B (~0.8 GB). أما Llama 3.1 8B (~4.9 GB) فلا يتسع.',
        bullets: [
          'Phi-4 Mini وQwen3 4B: أكبر النماذج مع هامش (‏2.5 GB لكل منهما)',
          'Qwen3.5 2B: أحدث عائلة Qwen بحجم أقل من 4 GB، إدخال نص وصورة (‏1.9 GB بصيغة q4_K_M)',
          'Gemma 3 1B: أصغر خيار (‏0.8 GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini وQwen3 4B (‏2.5 GB لكل منهما) هما أكبر نموذجين يتركان هامشاً على بطاقة 4 GB',
          'معظم وسوم Ollama الافتراضية بتكميم 4 بت أصلاً (Q4_K_M)؛ انظر إلى حجم التنزيل لا إلى عدد المعاملات',
          'Llama 3.1 8B (‏4.9 GB) وGemma 4 E2B (‏4.6 GB) لا يتسعان',
          'مع 4 GB فقط من ذاكرة النظام، ابقَ دون نحو 1.5 GB: Qwen3 0.6B وGemma 3 1B وLlama 3.2 1B',
          'بعد التحميل شغّل ollama ps: القيمة "100% GPU" في عمود PROCESSOR تعني أن النموذج كله في VRAM',
        ],
      },
      body1: {
        title: 'ما يتسع في 4 GB VRAM',
        content: [
          '<strong>على بطاقة 4 GB قد تتسع نماذج حتى نحو 4 مليارات معامل بتكميم 4 بت، وتكون ملفات 3-4B على الحد، والرقم الذي يجب فحصه هو حجم تنزيل Ollama.</strong> يحتاج النموذج إلى حجم ملفه إضافة إلى مساحة لذاكرة السياق (ذاكرة KV) التي تكبر مع طول المحادثة. كقاعدة عامة، أبقِ الملف عند نحو 3 GB أو أقل ليبقى النموذج كله على البطاقة.',
          'Phi-4 Mini وQwen3 4B هما أكبر نموذجين في الجدول يتركان هذا الهامش، بواقع 2.5 GB لكل منهما. Qwen3.5 2B هي أحدث عائلة Qwen بحجم أقل من 4 GB، وتقبل الصور إضافة إلى النص. يناسب Gemma 3 1B وQwen3 1.7B ملفاً صغيراً، وسياقهما 32K و40K. الأحجام من <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">مكتبة نماذج Ollama</a> (قُرئت في 23 ديسمبر 2026)؛ والسرعة تعتمد على بطاقتك، لذلك لا تُذكر أرقام الرموز في الثانية. ولا تحلّ الأجيال الأحدث محلها بهذا الحجم: يبدأ كلٌّ من Qwen3.6 وQwen3.8 من 27B (‏17-19 GB)، وQwen4 (qwen4:35b-a3b) تنزيل بحجم 37 GB، ولا يوجد تنزيل لـGemma 4 أصغر من 4.3 GB.',
        ],
        columns: ['النموذج', 'وسم Ollama', 'حجم الملف', 'ملاحظات'],
        rows: [
          { 'النموذج': 'Phi-4 Mini', 'وسم Ollama': 'phi4-mini', 'حجم الملف': '2.5 GB', 'ملاحظات': '3.8 مليار معامل، سياق 128K' },
          { 'النموذج': 'Qwen3 4B', 'وسم Ollama': 'qwen3:4b', 'حجم الملف': '2.5 GB', 'ملاحظات': '4 مليارات معامل، وضع التفكير' },
          { 'النموذج': 'Llama 3.2 3B', 'وسم Ollama': 'llama3.2:3b', 'حجم الملف': '2.0 GB', 'ملاحظات': '3 مليارات معامل، عائلة Llama' },
          { 'النموذج': 'Qwen3.5 2B', 'وسم Ollama': 'qwen3.5:2b-q4_K_M', 'حجم الملف': '1.9 GB', 'ملاحظات': 'إدخال نص وصورة' },
          { 'النموذج': 'Qwen2.5-Coder 3B', 'وسم Ollama': 'qwen2.5-coder:3b', 'حجم الملف': '1.9 GB', 'ملاحظات': 'نموذج برمجة، سياق 32K' },
          { 'النموذج': 'Qwen3 1.7B', 'وسم Ollama': 'qwen3:1.7b', 'حجم الملف': '1.4 GB', 'ملاحظات': 'يترك معظم VRAM حراً' },
          { 'النموذج': 'Gemma 3 1B', 'وسم Ollama': 'gemma3:1b', 'حجم الملف': '0.8 GB', 'ملاحظات': 'أصغر خيار في هذا الجدول' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'مع 4 GB VRAM قد تتسع بتكميم 4 بت النماذج Phi-4 Mini (‏2.5 GB) وQwen3 4B (‏2.5 GB) وLlama 3.2 3B (‏2.0 GB) وQwen3.5 2B (‏1.9 GB) وGemma 3 1B (‏0.8 GB)؛ أما Llama 3.1 8B (‏4.9 GB) فلا يتسع.' },
          { type: 'plain-terms', text: 'إذا كانت بطاقتك 4 GB فاختر نموذجاً بحجم تنزيل نحو 3 GB أو أقل وابدأ بـphi4-mini أو qwen3:4b. نماذج 8B تحتاج بطاقة 6 GB أو أكثر.' },
        ],
      },
      body2: {
        title: 'ما لا يتسع في 4 GB',
        content: [
          'هذه النماذج تُطلب كثيراً، لكن تنزيلها الافتراضي في Ollama قريب من 4 GB أو أكبر:',
          'بطاقة 6 GB تجعل نماذج 8B مثل Llama 3.1 8B عملية. راجع <a href="/ar/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">أفضل نماذج اللغة الكبيرة المحلية لـ6 GB VRAM</a>. للمقارنة الشاملة للعتاد، راجع <a href="/ar/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">أسرع نماذج اللغة الكبيرة المحلية للحواسيب منخفضة المستوى</a>.',
        ],
        items: [
          'Llama 3.1 8B (llama3.1:8b) — تنزيل 4.9 GB، بلا مساحة للسياق',
          'Gemma 4 E2B (gemma4:e2b-it-q4_K_M) — تنزيل 4.6 GB رغم «2B» في الاسم',
          'Gemma 4 E4B (gemma4:e4b-it-q4_K_M) — تنزيل 6.6 GB',
          'Qwen3.5 4B (qwen3.5:4b-q4_K_M) وGemma 3 4B (gemma3:4b) — 3.3 و3.4 GB؛ على الحد، والسياق الطويل ينقل طبقات إلى ذاكرة النظام',
        ],
      },
      body3: {
        title: 'أي نماذج Ollama بتكميم 4 بت؟',
        content: [
          '<strong>معظم وسوم Ollama الافتراضية بتكميم 4 بت أصلاً: phi4-mini وqwen3:1.7b وgemma3:4b وllama3.1:8b تشترك في بصمة الملف مع إدخال q4_K_M، وهو تكميم 4 بت.</strong> كثيراً ما لا تذكر صفحة المكتبة التكميم في الوسم الافتراضي، ولليقين نزّل الوسم الذي يحمل التكميم في اسمه، مثل ollama run qwen3:4b-thinking-2507-q4_K_M.',
          'ليس كل نموذج صغير افتراضياً بتكميم 4 بت، وقد يكون الافتراضي أكبر بكثير من ملف 4 بت:',
        ],
        items: [
          'gemma2:2b — الافتراضي q4_0 (‏1.6 GB)',
          'smollm2:1.7b — الافتراضي q8_0 (‏1.8 GB)؛ وملف q4_K_M حجمه 1.1 GB',
          'qwen3.5:2b — الافتراضي مدرج بحجم 2.7–3.1 GB؛ وqwen3.5:2b-q4_K_M حجمه 1.9 GB',
          'llama3.2:1b — الافتراضي يطابق q8_0 (‏1.3 GB)',
          'qwen3:4b — الافتراضي هو الملف نفسه qwen3:4b-thinking-2507-q4_K_M (‏2.5 GB، سياق 256K)؛ أما qwen3:4b-q4_K_M فهو إصدار آخر أقدم (‏2.6 GB، سياق 40K)',
        ],
      },
      body4: {
        title: 'إبقاء النموذج على البطاقة',
        content: [
          '<strong>بعد تحميل النموذج شغّل ollama ps: بحسب الأسئلة الشائعة لـ Ollama (قُرئت في 23 ديسمبر 2026)، تعني القيمة "100% GPU" في عمود PROCESSOR أن النموذج كله في VRAM.</strong> أما التوزيع مثل "48%/52% CPU/GPU" فيعني أن جزءاً من النموذج يعمل من ذاكرة النظام، وهذا يعمل لكنه أبطأ.',
          'نافذة السياق تستهلك VRAM أيضاً. توثيق Ollama عن طول السياق (قُرئ في 23 ديسمبر 2026) يذكر 4k رمز افتراضياً على البطاقات التي تقل عن 24 GiB من VRAM، لذا فإن رفع num_ctx يضيف ذاكرة مؤقتة قد لا تتسع لها بطاقة 4 GB. وقد تفيد هذه الإعدادات من <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">الأسئلة الشائعة لـ Ollama</a>:',
        ],
        items: [
          'ollama ps — القيمة "100% GPU" في PROCESSOR تعني أن النموذج كله في VRAM',
          'num_ctx — ارفع نافذة السياق بالقدر الذي يسمح به VRAM فقط',
          'OLLAMA_FLASH_ATTENTION=1 — يفرض تفعيل Flash Attention؛ وتذكر الأسئلة الشائعة لـ Ollama أنه يُستخدم تلقائياً أصلاً عندما يدعمه الجهاز والواجهة الخلفية المحددة، وأنه قد يقلل استهلاك الذاكرة كثيراً مع نمو السياق',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — بحسب الأسئلة الشائعة لـ Ollama، نحو نصف ذاكرة التخزين المؤقت لـ f16 (الافتراضي) مع فقدان دقة صغير جداً؛ ويتطلب Flash Attention',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول النماذج بـ4 GB VRAM',
        faqs: [
          {
            q: 'هل 4 GB VRAM كافية لنموذج لغة مفيد؟',
            a: 'نعم، للمهام الأساسية. نموذج من 2 إلى 4 مليارات معامل مثل Phi-4 Mini أو Qwen3 4B يتعامل مع الأسئلة والأجوبة والتلخيص القصير ومساعدة البرمجة الخفيفة. المستندات الطويلة والوكلاء متعددو الخطوات والسياقات الكبيرة يحدّها حجم ذاكرة السياق، فتكون 6 GB أو أكثر أريح.',
          },
          {
            q: 'أي نموذج Ollama بتكميم 4 بت؟',
            a: 'معظمها. الوسوم الافتراضية مثل phi4-mini وgemma3:4b تشترك في البصمة مع إدخال q4_K_M (4 بت). بعض الافتراضيات تختلف: smollm2 هو q8_0 وgemma2:2b هو q4_0. ويختلف qwen3:4b أيضاً: افتراضيه يطابق qwen3:4b-thinking-2507-q4_K_M لا qwen3:4b-q4_K_M. نزّل وسماً يحمل q4_K_M في اسمه لتتأكد.',
          },
          {
            q: 'هل يمكنني تشغيل Llama 3 بـ4 GB VRAM؟',
            a: 'ليس نموذج 8B: حجم تنزيل llama3.1:8b هو 4.9 GB. أما Llama 3.2 3B فيتسع بـ2.0 GB إذا أردت متغيراً من Llama. راجع <a href="/ar/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">الدليل الشامل لمتطلبات VRAM</a>.',
          },
          {
            q: 'ما بطاقات GPU التي تحتوي 4 GB VRAM (مثل RTX 3050 Laptop وGTX 1650)؟',
            a: 'تذكر صفحتا NVIDIA <a href="https://www.nvidia.com/en-us/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">RTX 30 للحواسيب المحمولة</a> و<a href="https://www.nvidia.com/en-us/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">مقارنة السلسلة 16</a> (قُرئتا في 23 ديسمبر 2026) سعة 4 GB لبطاقة RTX 3050 Ti Laptop GPU، و4 أو 6 GB لبطاقة RTX 3050 Laptop GPU، و4 GB لبطاقتي GTX 1650 وGTX 1650 Super. يشترط Ollama مع بطاقات NVIDIA compute capability بقيمة 5.0 أو أعلى، ويذكر Vulkan طريقاً إلى بطاقات إضافية على Windows وLinux. بطاقة AMD RX 6500 XT غير مدرجة في قائمة ROCm، فراجع <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">وثائق GPU في Ollama</a> (قُرئت في 23 ديسمبر 2026) قبل الشراء.',
          },
          {
            q: 'هل يمكن لوضع CPU فقط تجاوز حد 4 GB VRAM؟',
            a: 'جزئياً. عندما يكون النموذج أكبر من VRAM، يوزّع Ollama طبقاته بين البطاقة وذاكرة النظام، ويعمل لكن أبطأ. بدون بطاقة يعمل كل شيء على المعالج وتعتمد السرعة على الذاكرة والمعالج.',
          },
          {
            q: 'ماذا أشغّل بـ4 GB فقط من ذاكرة النظام؟',
            a: 'كقاعدة عامة ابقَ دون نحو 1.5 GB: qwen3:0.6b (‏0.5 GB) أو gemma3:1b (‏0.8 GB) أو llama3.2:1b (‏1.3 GB) أو qwen3:1.7b (‏1.4 GB). يستهلك النظام وOllama جزءاً من الـ4 GB، فتبدأ النماذج الأكبر باستخدام القرص.',
          },
          {
            q: 'ما الحد الأدنى لمتطلبات Ollama؟',
            a: 'لا يوجد حد أدنى واحد: المتطلب هو حجم ملف النموذج مضافاً إليه ذاكرة السياق. أصغر النماذج (Gemma 3 270M بحجم 0.3 GB وQwen3 0.6B بحجم 0.5 GB) تعمل على أي جهاز تقريباً؛ ونماذج 3 إلى 4 مليارات معامل تحتاج نحو 3 GB من VRAM أو الذاكرة الحرة.',
          },
          {
            q: 'هل يتسع Gemma 4 وQwen3.5 في 4 GB؟',
            a: 'يتسع Qwen3.5 بنسخة 0.8B (نحو 1.2-1.3 GB) ونسخة 2B بصيغة q4_K_M (‏1.9 GB) براحة؛ أما الوسم الافتراضي 2B فحجمه 2.7-3.1 GB، ونسخة 4B (‏q4_K_M، ‏3.3 GB) على الحد. أما Gemma 4 E2B فلا يتسع: ملفه بصيغة q4_K_M حجمه 4.6 GB.',
          },
          {
            q: 'ما حجم تنزيل Ollama نفسه؟',
            a: 'يعتمد ذلك على المنصة. تذكر آخر نسخة من Ollama على GitHub، وهي v0.40.25 (نُشرت في 19 ديسمبر 2026)، ملف Ollama.dmg لنظام macOS بحجم 239 MB، وأرشيف Linux amd64 بحجم 1.8 GB، وملف OllamaSetup.exe لنظام Windows بحجم 2.1 GB (<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">صفحة الإصدار على GitHub</a>، بالوحدات العشرية، قُرئت في 23 ديسمبر 2026). وتطلب <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">وثائق Ollama لنظام Windows</a> (قُرئت في 23 ديسمبر 2026) مساحة حرة لا تقل عن 4 GB لتثبيت الملفات التنفيذية، وكل نموذج تنزيل منفصل: من 0.3 GB (Gemma 3 270M) إلى 243 GB (Llama 3.1 405B). مع 4 GB VRAM اختر نماذج بحجم نحو 3 GB أو أقل.',
          },
          {
            q: 'أي نموذج برمجة في Ollama يتسع في 4 GB VRAM؟',
            a: 'في مكتبة Ollama (قُرئت في 23 ديسمبر 2026) يبلغ حجم تنزيل qwen2.5-coder:3b ‏1.9 GB بنافذة سياق 32K، لذا قد يتسع مع ترك مساحة للسياق. أما الوسم المجرد qwen2.5-coder فيشير إلى نموذج 7B (‏4.7 GB) الذي لا يتسع. وPhi-4 Mini وQwen3 4B (‏2.5 GB لكل منهما) نموذجان عامان قد يفيدان أيضاً في أسئلة البرمجة البسيطة.',
          },
          {
            q: 'كيف أتحقق من أن النموذج يعمل بالكامل على البطاقة؟',
            a: 'شغّل ollama ps والنموذج محمّل. بحسب الأسئلة الشائعة لـ Ollama (قُرئت في 23 ديسمبر 2026) يعرض عمود PROCESSOR القيمة 100% GPU عندما يكون النموذج كله في VRAM، و100% CPU عندما يكون كله في ذاكرة النظام، وتوزيعاً مثل 48%/52% CPU/GPU عندما يكون موزعاً بينهما. عند التوزيع جرّب نموذجاً أصغر أو سياقاً أقصر.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[أفضل نماذج اللغة الكبيرة المحلية لـ6 GB VRAM](/ar/prompt-bites/best-local-llm-6gb-vram)',
          '[الدليل الشامل لمتطلبات VRAM](/ar/prompt-bites/how-much-vram-for-local-llm)',
          '[أسرع نماذج اللغة الكبيرة المحلية للحواسيب منخفضة المستوى](/ar/local-llms/fastest-local-llms-low-end-pcs)',
          '[هل يمكن تشغيل RAG بـ2 GB RAM؟](/ar/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    title: '4GB VRAM에서 쓸 수 있는 Ollama 모델은?',
    heroImage: '/images/best-ollama-models-4gb-vram-overview-hero-ko.webp',
    seoTitle: 'Ollama 4GB VRAM 모델 추천 (2026)',
    metaDescription: '4GB VRAM에는 Phi-4 Mini·Qwen3 4B(각 2.5GB), Qwen3.5 2B(1.9GB), Gemma 3 1B(0.8GB)가 들어갈 수 있습니다. Llama 3.1 8B는 불가.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      '4GB GPU에는 4비트 양자화 기준 약 40억 파라미터까지의 모델이 들어갈 수 있습니다. Ollama 라이브러리(2026년 12월 23일에 읽음)에서 Phi-4 Mini와 Qwen3 4B는 각 2.5GB, Gemma 3 1B는 0.8GB이며, Llama 3.1 8B(4.9GB)는 들어가지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: '4GB VRAM에서 쓸 수 있는 Ollama 모델은 무엇입니까?',
        answer: '4GB VRAM에는 4비트 양자화 기준 약 40억 파라미터까지의 모델이 들어갈 수 있으며, 3-4B 파일은 한계선입니다: Phi-4 Mini와 Qwen3 4B(각 ~2.5GB), Llama 3.2 3B(~2.0GB), Qwen3.5 2B(~1.9GB), Gemma 3 1B(~0.8GB). Llama 3.1 8B(~4.9GB)는 들어가지 않습니다.',
        bullets: [
          'Phi-4 Mini와 Qwen3 4B: 여유를 남기는 최대 모델 (각 2.5GB)',
          'Qwen3.5 2B: 4GB 미만으로 쓸 수 있는 최신 Qwen 계열, 텍스트와 이미지 입력 (q4_K_M 기준 1.9GB)',
          'Gemma 3 1B: 가장 작은 선택지 (0.8GB)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Phi-4 Mini와 Qwen3 4B(각 2.5GB)는 4GB GPU에서 여유를 남기는 가장 큰 모델입니다',
          'Ollama 기본 태그의 대부분은 이미 4비트(Q4_K_M)입니다. 파라미터 수가 아니라 다운로드 크기를 확인하십시오',
          'Llama 3.1 8B(4.9GB)와 Gemma 4 E2B(4.6GB)는 들어가지 않습니다',
          '시스템 RAM이 4GB뿐이라면 약 1.5GB 미만으로 유지하십시오: Qwen3 0.6B, Gemma 3 1B, Llama 3.2 1B',
          '로드 후 ollama ps를 실행하십시오. PROCESSOR 열이 "100% GPU"이면 모델 전체가 VRAM에 있습니다',
        ],
      },
      body1: {
        title: '4GB VRAM에 들어가는 모델',
        content: [
          '<strong>4GB GPU에는 4비트 양자화 기준 약 40억 파라미터까지의 모델이 들어갈 수 있고 3-4B 파일은 한계선이며, 확인해야 할 숫자는 Ollama 다운로드 크기입니다.</strong> 모델에는 파일 크기에 더해 대화가 길어질수록 커지는 컨텍스트 캐시(KV 캐시) 공간이 필요합니다. 경험상 모델 전체를 GPU에 두려면 파일을 약 3GB 이하로 유지하십시오.',
          'Phi-4 Mini와 Qwen3 4B는 표에서 이 여유를 남기는 가장 큰 모델이며 각 2.5GB입니다. Qwen3.5 2B는 4GB 미만으로 쓸 수 있는 최신 Qwen 계열로 텍스트와 함께 이미지도 처리합니다. Gemma 3 1B와 Qwen3 1.7B는 작은 파일이 필요할 때 적합하며 컨텍스트는 각각 32K와 40K입니다. 파일 크기는 <a href="https://ollama.com/library" class="text-primary hover:underline" rel="noopener">Ollama 모델 라이브러리</a>(2026년 12월 23일에 읽음) 기준이며, 속도는 GPU에 따라 달라 초당 토큰 수치는 싣지 않았습니다. 이 크기에서는 최신 세대가 대체하지 못합니다. Qwen3.6과 Qwen3.8 모두 27B(17-19GB)부터 시작하고, Qwen4(qwen4:35b-a3b)는 다운로드가 37GB이며, Gemma 4에는 4.3GB보다 작은 다운로드가 없습니다.',
        ],
        columns: ['모델', 'Ollama 태그', '파일 크기', '비고'],
        rows: [
          { '모델': 'Phi-4 Mini', 'Ollama 태그': 'phi4-mini', '파일 크기': '2.5GB', '비고': '38억 파라미터, 128K 컨텍스트' },
          { '모델': 'Qwen3 4B', 'Ollama 태그': 'qwen3:4b', '파일 크기': '2.5GB', '비고': '40억 파라미터, 사고 모드' },
          { '모델': 'Llama 3.2 3B', 'Ollama 태그': 'llama3.2:3b', '파일 크기': '2.0GB', '비고': '30억 파라미터, Llama 계열' },
          { '모델': 'Qwen3.5 2B', 'Ollama 태그': 'qwen3.5:2b-q4_K_M', '파일 크기': '1.9GB', '비고': '텍스트·이미지 입력' },
          { '모델': 'Qwen2.5-Coder 3B', 'Ollama 태그': 'qwen2.5-coder:3b', '파일 크기': '1.9GB', '비고': '코드 모델, 32K 컨텍스트' },
          { '모델': 'Qwen3 1.7B', 'Ollama 태그': 'qwen3:1.7b', '파일 크기': '1.4GB', '비고': 'VRAM 대부분을 비워 둠' },
          { '모델': 'Gemma 3 1B', 'Ollama 태그': 'gemma3:1b', '파일 크기': '0.8GB', '비고': '이 표에서 가장 작은 선택지' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '4GB VRAM에는 Phi-4 Mini(2.5GB), Qwen3 4B(2.5GB), Llama 3.2 3B(2.0GB), Qwen3.5 2B(1.9GB), Gemma 3 1B(0.8GB)가 4비트로 들어갈 수 있으며, Llama 3.1 8B(4.9GB)는 들어가지 않습니다.' },
          { type: 'plain-terms', text: 'GPU가 4GB라면 다운로드가 약 3GB 이하인 모델을 고르고 phi4-mini나 qwen3:4b부터 시작하십시오. 8B 모델에는 6GB 이상의 카드가 필요합니다.' },
        ],
      },
      body2: {
        title: '4GB에 들어가지 않는 모델',
        content: [
          '다음 모델들은 자주 요청되지만 Ollama 기본 다운로드가 4GB에 가깝거나 그 이상입니다:',
          '6GB 카드가 있으면 Llama 3.1 8B 같은 8B 모델을 현실적으로 쓸 수 있습니다. <a href="/ko/prompt-bites/best-local-llm-6gb-vram" class="text-primary hover:underline">6GB VRAM 최적 로컬 LLM</a>을 참조하십시오. 전체 하드웨어 비교는 <a href="/ko/local-llms/fastest-local-llms-low-end-pcs" class="text-primary hover:underline">저사양 PC용 최속 로컬 LLM</a>을 참조하십시오.',
        ],
        items: [
          'Llama 3.1 8B(llama3.1:8b) — 다운로드 4.9GB, 컨텍스트 여유 없음',
          'Gemma 4 E2B(gemma4:e2b-it-q4_K_M) — 이름에 "2B"가 있어도 다운로드 4.6GB',
          'Gemma 4 E4B(gemma4:e4b-it-q4_K_M) — 다운로드 6.6GB',
          'Qwen3.5 4B(qwen3.5:4b-q4_K_M)와 Gemma 3 4B(gemma3:4b) — 3.3GB와 3.4GB. 한계선이며 긴 컨텍스트에서는 일부 레이어가 시스템 RAM으로 넘어갑니다',
        ],
      },
      body3: {
        title: '어떤 Ollama 모델이 4비트입니까?',
        content: [
          '<strong>Ollama 기본 태그의 대부분은 이미 4비트입니다: phi4-mini, qwen3:1.7b, gemma3:4b, llama3.1:8b는 4비트 양자화인 q4_K_M 항목과 파일 해시가 같습니다.</strong> 라이브러리 페이지는 기본 태그의 양자화를 명시하지 않는 경우가 많으므로, 확실히 하려면 이름에 양자화가 들어 있는 태그를 받으십시오. 예: ollama run qwen3:4b-thinking-2507-q4_K_M.',
          '모든 소형 모델이 기본으로 4비트인 것은 아니며, 기본 태그가 4비트 파일보다 훨씬 클 수 있습니다:',
        ],
        items: [
          'gemma2:2b — 기본은 q4_0(1.6GB)',
          'smollm2:1.7b — 기본은 q8_0(1.8GB). q4_K_M 파일은 1.1GB',
          'qwen3.5:2b — 기본은 2.7~3.1GB로 표기. qwen3.5:2b-q4_K_M은 1.9GB',
          'llama3.2:1b — 기본은 q8_0과 일치(1.3GB)',
          'qwen3:4b — 기본은 qwen3:4b-thinking-2507-q4_K_M과 같은 파일(2.5GB, 256K 컨텍스트). qwen3:4b-q4_K_M은 다른 구버전 빌드(2.6GB, 40K 컨텍스트)',
        ],
      },
      body4: {
        title: '모델을 GPU에 유지하는 방법',
        content: [
          '<strong>모델을 로드한 뒤 ollama ps를 실행하십시오. Ollama FAQ(2026년 12월 23일에 읽음)에 따르면 PROCESSOR 열이 "100% GPU"이면 모델 전체가 VRAM에 있습니다.</strong> "48%/52% CPU/GPU"처럼 나뉘어 있으면 모델 일부가 시스템 RAM에서 실행되며, 동작은 하지만 느립니다.',
          '컨텍스트 윈도우도 VRAM을 사용합니다. Ollama의 컨텍스트 길이 문서(2026년 12월 23일에 읽음)는 VRAM이 24 GiB 미만인 GPU의 기본값을 4k 토큰으로 안내하므로, num_ctx를 키우면 4GB 카드에는 자리가 없을 수 있는 캐시가 추가됩니다. <a href="https://docs.ollama.com/faq" class="text-primary hover:underline" rel="noopener">Ollama FAQ</a>의 다음 설정이 도움이 될 수 있습니다:',
        ],
        items: [
          'ollama ps — PROCESSOR가 "100% GPU"이면 모델이 전부 VRAM에 있습니다',
          'num_ctx — 컨텍스트 윈도우는 VRAM이 허용하는 만큼만 늘리십시오',
          'OLLAMA_FLASH_ATTENTION=1 — Flash Attention을 강제로 켭니다. Ollama FAQ에 따르면 백엔드와 장치가 지원하면 이미 자동으로 사용되며, 컨텍스트가 길어질 때 메모리 사용을 크게 줄일 수 있습니다',
          'OLLAMA_KV_CACHE_TYPE=q8_0 — Ollama FAQ에 따르면 기본값 f16의 약 절반 캐시 메모리를 쓰며 정밀도 손실은 매우 작습니다. Flash Attention이 필요합니다',
        ],
      },
      faq: {
        id: 'faq',
        title: '4GB VRAM 모델에 관한 자주 묻는 질문',
        faqs: [
          {
            q: '4GB VRAM으로 유용한 LLM을 실행할 수 있습니까?',
            a: '예, 기본 작업에는 충분합니다. Phi-4 Mini나 Qwen3 4B 같은 20억~40억 파라미터 모델은 질의응답, 짧은 요약, 가벼운 코딩 보조를 처리합니다. 긴 문서, 다단계 에이전트, 큰 컨텍스트는 컨텍스트 캐시가 한계가 되므로 6GB 이상이 더 여유롭습니다.',
          },
          {
            q: '어떤 Ollama 모델이 4비트 양자화입니까?',
            a: '대부분입니다. phi4-mini, gemma3:4b 같은 기본 태그는 q4_K_M(4비트) 항목과 해시가 같습니다. 예외도 있어 smollm2는 q8_0, gemma2:2b는 q4_0입니다. qwen3:4b도 예외로, 기본은 qwen3:4b-q4_K_M이 아니라 qwen3:4b-thinking-2507-q4_K_M과 일치합니다. 확실히 하려면 이름에 q4_K_M이 들어간 태그를 받으십시오.',
          },
          {
            q: '4GB VRAM으로 Llama 3를 실행할 수 있습니까?',
            a: '8B 모델은 불가합니다. llama3.1:8b는 다운로드가 4.9GB입니다. Llama 변형을 원하신다면 Llama 3.2 3B가 2.0GB로 들어갑니다. <a href="/ko/prompt-bites/how-much-vram-for-local-llm" class="text-primary hover:underline">전체 VRAM 요구사항 가이드</a>를 참조하십시오.',
          },
          {
            q: '4GB VRAM을 갖춘 GPU는 어떤 것이 있습니까(RTX 3050 Laptop, GTX 1650 등)?',
            a: 'NVIDIA의 <a href="https://www.nvidia.com/ko-kr/geforce/laptops/30-series/" class="text-primary hover:underline" rel="noopener">RTX 30 시리즈 노트북 페이지</a>와 <a href="https://www.nvidia.com/ko-kr/geforce/graphics-cards/compare/?section=compare-16" class="text-primary hover:underline" rel="noopener">16 시리즈 비교 페이지</a>(2026년 12월 23일에 읽음)에는 RTX 3050 Ti Laptop GPU가 4GB, RTX 3050 Laptop GPU가 4GB 또는 6GB, GTX 1650과 GTX 1650 Super가 4GB로 나와 있습니다. Ollama는 NVIDIA의 compute capability 5.0 이상을 요구하고, Windows와 Linux에서 추가 GPU를 쓰는 방법으로 Vulkan을 안내합니다. AMD RX 6500 XT는 ROCm 지원 목록에 없으므로 구매 전에 <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline" rel="noopener">Ollama GPU 문서</a>(2026년 12월 23일에 읽음)를 확인하십시오.',
          },
          {
            q: 'CPU 전용 모드로 4GB VRAM 제한을 우회할 수 있습니까?',
            a: '부분적으로 가능합니다. 모델이 VRAM보다 크면 Ollama가 레이어를 GPU와 시스템 RAM에 나누어 실행하며, 동작은 하지만 느려집니다. GPU가 없으면 전부 CPU에서 실행되고 속도는 RAM과 프로세서에 달려 있습니다.',
          },
          {
            q: '시스템 RAM이 4GB뿐이라면 무엇을 실행할 수 있습니까?',
            a: '경험상 약 1.5GB 미만으로 유지하십시오: qwen3:0.6b(0.5GB), gemma3:1b(0.8GB), llama3.2:1b(1.3GB), qwen3:1.7b(1.4GB). 운영체제와 Ollama가 4GB의 일부를 쓰므로 더 큰 모델은 디스크 스와핑이 시작됩니다.',
          },
          {
            q: 'Ollama의 최소 요구 사양은 무엇입니까?',
            a: '단일 최소값은 없으며, 모델 파일 크기에 컨텍스트 캐시를 더한 만큼이 필요합니다. 가장 작은 모델(Gemma 3 270M은 0.3GB, Qwen3 0.6B는 0.5GB)은 거의 모든 기기에서 실행되고, 30억~40억 파라미터 모델은 약 3GB의 여유 VRAM 또는 RAM이 필요합니다.',
          },
          {
            q: 'Gemma 4와 Qwen3.5는 4GB에 들어갑니까?',
            a: 'Qwen3.5 0.8B(약 1.2-1.3GB)와 q4_K_M 형식의 2B(1.9GB)는 여유 있게 들어갑니다. 기본 2B 태그는 2.7-3.1GB이고, 4B(q4_K_M, 3.3GB)는 한계선입니다. Gemma 4 E2B는 q4_K_M 파일이 4.6GB라서 들어가지 않습니다.',
          },
          {
            q: 'Ollama 자체의 다운로드 크기는 얼마입니까?',
            a: '플랫폼에 따라 다릅니다. GitHub의 최신 Ollama 릴리스 v0.40.25(2026년 12월 19일 게시)에는 macOS용 Ollama.dmg 239MB, Linux amd64 아카이브 1.8GB, Windows용 OllamaSetup.exe 2.1GB가 올라와 있습니다(<a href="https://github.com/ollama/ollama/releases/tag/v0.40.25" class="text-primary hover:underline" rel="noopener">GitHub 릴리스 페이지</a>, 십진 단위, 2026년 12월 23일에 읽음). <a href="https://docs.ollama.com/windows" class="text-primary hover:underline" rel="noopener">Ollama의 Windows 문서</a>(2026년 12월 23일에 읽음)는 바이너리 설치에 4GB 이상의 여유 공간을 요구하며, 모델은 각각 별도 다운로드로 0.3GB(Gemma 3 270M)부터 243GB(Llama 3.1 405B)까지 있습니다. 4GB VRAM이라면 약 3GB 이하의 모델을 고르십시오.',
          },
          {
            q: '4GB VRAM에 들어가는 Ollama 코딩 모델은 무엇입니까?',
            a: 'Ollama 라이브러리(2026년 12월 23일에 읽음)에서 qwen2.5-coder:3b는 다운로드 1.9GB에 32K 컨텍스트 윈도우를 제공하므로, 컨텍스트 여유를 남기고 들어갈 수 있습니다. 크기 지정 없는 qwen2.5-coder는 7B 모델(4.7GB)을 가리키며 들어가지 않습니다. Phi-4 Mini와 Qwen3 4B(각 2.5GB)는 범용 모델로, 간단한 코드 질문에도 도움이 될 수 있습니다.',
          },
          {
            q: '모델이 GPU에서만 실행되는지 어떻게 확인합니까?',
            a: '모델이 로드된 상태에서 ollama ps를 실행하십시오. Ollama FAQ(2026년 12월 23일에 읽음)에 따르면 PROCESSOR 열은 모델이 전부 VRAM에 있으면 100% GPU, 전부 시스템 RAM에 있으면 100% CPU, 나뉘어 있으면 48%/52% CPU/GPU 같은 비율로 표시됩니다. 나뉘어 있다면 더 작은 모델이나 더 짧은 컨텍스트를 시도하십시오.',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[6GB VRAM 최적 로컬 LLM](/ko/prompt-bites/best-local-llm-6gb-vram)',
          '[VRAM 요구사항 전체 가이드](/ko/prompt-bites/how-much-vram-for-local-llm)',
          '[저사양 PC용 최속 로컬 LLM](/ko/local-llms/fastest-local-llms-low-end-pcs)',
          '[2 GB RAM으로 RAG를 실행할 수 있습니까?](/ko/prompt-bites/can-you-run-rag-on-2gb-ram)',
        ],
      },
    },
  },
}
