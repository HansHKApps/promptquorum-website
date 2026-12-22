import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-en.webp',
    title: 'Best Quantization for 6 GB VRAM: Which Level Fits?',
    dateModified: '2026-12-22',
    seoTitle: 'Best LLM Quantization for 6 GB VRAM: How to Choose',
    metaDescription: 'Q4_K_M should fit 8B LLMs on 6 GB VRAM by calculation: a 4.9–5.0 GB file plus 4k KV cache. Q5_K_M is tight; Q6_K and Q8_0 do not fit. Quality cost shown.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    last_full_refresh: '2026-12-22',
    current_models_mentioned: ['Qwen3 8B', 'Qwen3 4B', 'Qwen3.5 4B', 'Qwen3.5 9B', 'Llama 3 8B', 'Llama 3.1 8B', 'Phi-4-mini'],
    educationalLevel: 'Beginner',
    parentArticle: '/local-llms/llm-quantization-explained',
    siblingBites: ['best-local-llm-6gb-vram', 'what-is-q4-k-m-quantization'],
    is_living_page: false,
    leadAnswerBlock: '**Q4_K_M is the recommended quantization for 8B models on a 6 GB GPU: the files are about 4.9–5.0 GB (4.58 GiB for Llama 3.1 8B), so by calculation a 4k-token context should still fit.** Q5_K_M is tight; Q6_K and Q8_0 do not fit.',
    quickAnswerTop: {
      en: {
        question: 'What quantization level is best for 6 GB VRAM?',
        answer: 'Q4_K_M. At this level the Llama 3.1 8B file is 4.58 GiB and the Qwen3 8B file is 5.03 GB; a 4k-token KV cache for Qwen3 8B adds about 0.56 GiB (calculated), which still fits 6 GB. Q5_K_M is too tight, and Q6_K and above do not fit.',
        bullets: [
          'Llama 3.1 8B at Q4_K_M: 4.58 GiB; Qwen3 8B at Q4_K_M: 5.03 GB (llama.cpp README, Hugging Face)',
          'Qwen3 8B at Q5_K_M: 5.85 GB, about 6.0 GiB with a 4k KV cache (calculated): too tight',
          'Qwen3 14B at Q4_K_M: 9 GB: no quantization level makes it comfortable on 6 GB',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Welche Quantisierungsstufe ist die beste für 6 GB VRAM?',
        answer: 'Q4_K_M. Auf dieser Stufe ist die Datei von Llama 3.1 8B 4,58 GiB und die von Qwen3 8B 5,03 GB groß; ein 4k-Token-KV-Cache für Qwen3 8B kommt mit etwa 0,56 GiB hinzu (berechnet) und passt noch in 6 GB. Q5_K_M ist zu knapp, Q6_K und höher passen nicht.',
        bullets: [
          'Llama 3.1 8B bei Q4_K_M: 4,58 GiB; Qwen3 8B bei Q4_K_M: 5,03 GB (llama.cpp-README, Hugging Face)',
          'Qwen3 8B bei Q5_K_M: 5,85 GB, mit 4k-KV-Cache etwa 6,0 GiB (berechnet): zu knapp',
          'Qwen3 14B bei Q4_K_M: 9 GB: Keine Quantisierungsstufe macht es auf 6 GB komfortabel',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Quel niveau de quantisation est le meilleur pour 6 Go de VRAM ?',
        answer: 'Q4_K_M. À ce niveau, le fichier de Llama 3.1 8B fait 4,58 GiB et celui de Qwen3 8B 5,03 Go ; un cache KV de 4k tokens pour Qwen3 8B ajoute environ 0,56 GiB (calculé), ce qui tient encore dans 6 Go. Q5_K_M est trop juste, Q6_K et au-dessus ne tiennent pas.',
        bullets: [
          'Llama 3.1 8B en Q4_K_M : 4,58 GiB ; Qwen3 8B en Q4_K_M : 5,03 Go (README llama.cpp, Hugging Face)',
          'Qwen3 8B en Q5_K_M : 5,85 Go, soit environ 6,0 GiB avec un cache KV de 4k (calculé) : trop juste',
          'Qwen3 14B en Q4_K_M : 9 Go : aucun niveau de quantisation ne le rend confortable sur 6 Go',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: '6 GB VRAM に最適な量子化レベルはどれですか？',
        answer: 'Q4_K_M です。このレベルでは Llama 3.1 8B のファイルが 4.58 GiB、Qwen3 8B が 5.03 GB で、Qwen3 8B の 4k トークン分の KV キャッシュ約 0.56 GiB（計算値）を足しても 6 GB に収まります。Q5_K_M は余裕がなく、Q6_K 以上は収まりません。',
        bullets: [
          'Q4_K_M の Llama 3.1 8B は 4.58 GiB、Qwen3 8B は 5.03 GB（llama.cpp README、Hugging Face）',
          'Qwen3 8B の Q5_K_M は 5.85 GB で、4k の KV キャッシュを足すと約 6.0 GiB（計算値）：余裕なし',
          'Qwen3 14B の Q4_K_M は 9 GB：どの量子化でも 6 GB では快適に動きません',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: '6 GB 显存最佳量化等级是哪个？',
        answer: 'Q4_K_M。该等级下 Llama 3.1 8B 文件为 4.58 GiB，Qwen3 8B 为 5.03 GB；Qwen3 8B 的 4k tokens KV 缓存约增加 0.56 GiB（计算值），仍可放入 6 GB。Q5_K_M 余量太小，Q6_K 及以上放不下。',
        bullets: [
          'Q4_K_M 下 Llama 3.1 8B 为 4.58 GiB，Qwen3 8B 为 5.03 GB（llama.cpp README、Hugging Face）',
          'Qwen3 8B 的 Q5_K_M 为 5.85 GB，加 4k KV 缓存约 6.0 GiB（计算值）：余量太小',
          'Qwen3 14B 的 Q4_K_M 为 9 GB：任何量化等级在 6 GB 上都不宽裕',
        ],
        updatedDate: '2026-12',
      },
      es: {
        question: '¿Cuál es el mejor nivel de cuantización para 6 GB de VRAM?',
        answer: 'Q4_K_M. En este nivel el archivo de Llama 3.1 8B pesa 4,58 GiB y el de Qwen3 8B 5,03 GB; una caché KV de 4k tokens para Qwen3 8B añade unos 0,56 GiB (calculado) y aún cabe en 6 GB. Q5_K_M queda demasiado justo; Q6_K y superiores no caben.',
        bullets: [
          'Llama 3.1 8B en Q4_K_M: 4,58 GiB; Qwen3 8B en Q4_K_M: 5,03 GB (README de llama.cpp, Hugging Face)',
          'Qwen3 8B en Q5_K_M: 5,85 GB, unos 6,0 GiB con caché KV de 4k (calculado): demasiado justo',
          'Qwen3 14B en Q4_K_M: 9 GB: ningún nivel de cuantización lo hace cómodo en 6 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'On a 6 GB card, use Q4_K_M for 7B–8B models: Qwen3 8B is 5.03 GB and Llama 3.1 8B is 4.58 GiB at this level',
          'Rule of thumb: model file + KV cache + runtime overhead must stay below your VRAM; a 4k-token KV cache for Qwen3 8B is about 0.56 GiB (calculated, f16)',
          'Q5_K_M (Qwen3 8B: 5.85 GB) plus a 4k KV cache is about 6.0 GiB (calculated): too tight, so use it only with a 2k context',
          'Qwen3 14B at Q4_K_M is 9 GB and does not fit entirely in 6 GB, so part would run from slower system memory; a smaller model fits fully, and whether it beats a lower level of a bigger model depends on your task, so test both',
          'Quality cost on Llama 3 8B (llama.cpp perplexity README, F16 baseline, calculated): Q8_0 +0.02%, Q5_K_M +0.89%, Q4_K_M +2.8%, Q3_K_M +10.5%, Q2_K +56.4%',
        ],
      },
      body1: {
        title: 'How to Choose a Quantization Level for 6 GB VRAM',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M is the highest common quantization level whose Qwen3 8B file plus a 4k-token KV cache fits in 6 GB of VRAM by calculation.' },
          { type: 'plain-terms', text: 'Pick the highest quantization level whose model file plus KV cache still fits your VRAM. Lower levels save memory but lose more accuracy; higher levels keep accuracy but need more memory.' },
        ],
        content: [
          'Choose the highest quantization level whose model file plus KV cache still fits your VRAM. Lower levels (Q2_K, Q3_K_M) save memory but lose more accuracy; higher levels (Q6_K, Q8_0) keep more accuracy but need more memory. The table uses file sizes from the [llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) (Llama 3.1 8B, in GiB) and the [Qwen3-8B-GGUF model card](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Qwen3 8B, in GB). That repository lists no Q2_K or Q3_K_M file, shown as n/a.',
          'KV cache calculation for Qwen3 8B: its [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) lists 36 layers, 8 key-value heads and a head dimension of 128. At f16, one token needs 2 × 36 × 8 × 128 × 2 bytes = 147,456 bytes, so 4,096 tokens need about 0.56 GiB and 8,192 tokens about 1.1 GiB. This is a calculation, not a measurement; the CUDA runtime and your display also use VRAM.',
          'With Qwen3 8B, Q4_K_M leaves about 0.75 GiB of a 6 GiB card at 4k tokens (6 − 4.69 − 0.56). Q5_K_M leaves none at 4k and about 0.3 GiB at 2k, so use it only with a short context. Ollama defaults to a 4k context on GPUs under 24 GiB ([Ollama context-length docs](https://docs.ollama.com/context-length)), so set `num_ctx` explicitly when you test Q5_K_M.',
          'To estimate a model that is not in the table, use file size ≈ parameters × bits per weight ÷ 8. PromptQuorum arithmetic for Qwen3 8B: 8.19 billion parameters (Ollama library) × 4.89 bits per weight (llama.cpp table, Q4_K_M) ÷ 8 ≈ 5.01 GB, close to the 5.03 GB file on Hugging Face.',
          'PromptQuorum read the llama.cpp quantize and perplexity READMEs, the Hugging Face model cards and the Ollama library pages on 22 December 2026. File sizes can change when a repository is re-uploaded, so compare them with the current file listing before you download.',
        ],
        columns: ['Quantization', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + 4k KV (GiB)', 'On a 6 GB card'],
        rows: [
          { 'Quantization': 'Q2_K', 'Llama 3.1 8B (GiB)': '2.95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', 'On a 6 GB card': 'Fits; largest quality loss' },
          { 'Quantization': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3.74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', 'On a 6 GB card': 'Fits; lower quality than Q4' },
          { 'Quantization': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4.58', 'Qwen3 8B (GB)': '5.03', 'Qwen3 8B + 4k KV (GiB)': '~5.25', 'On a 6 GB card': 'Fits (calculated); recommended' },
          { 'Quantization': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5.33', 'Qwen3 8B (GB)': '5.85', 'Qwen3 8B + 4k KV (GiB)': '~6.01', 'On a 6 GB card': 'Tight; short context only' },
          { 'Quantization': 'Q6_K', 'Llama 3.1 8B (GiB)': '6.14', 'Qwen3 8B (GB)': '6.73', 'Qwen3 8B + 4k KV (GiB)': '~6.83', 'On a 6 GB card': 'Does not fit' },
          { 'Quantization': 'Q8_0', 'Llama 3.1 8B (GiB)': '7.95', 'Qwen3 8B (GB)': '8.71', 'Qwen3 8B + 4k KV (GiB)': '~8.67', 'On a 6 GB card': 'Does not fit' },
        ],
      },
      body3: {
        title: 'What Each Quantization Level Costs in Quality',
        content: [
          '**In the llama.cpp perplexity README for Llama 3 8B, Q4_K_M has 2.8% higher perplexity than F16, Q3_K_M 10.5% and Q2_K 56.4% (PromptQuorum arithmetic from the README rows).** The table shows the README rows without an importance matrix (wikitext-2, CUDA, RTX 4090). The last column is PromptQuorum arithmetic: level ÷ F16 − 1. Lower perplexity is better.',
          'Perplexity measures how well a model predicts text, not how well it solves your task, and one model is not every model. The README\'s older table for Llama 2 70B lists smaller increases (Q4_K_M +1.20%, Q3_K_M +4.72%, Q2_K +8.82%), which points to larger models losing less; it is a different model generation, so read it as a trend, not a comparison.',
          'IQ4_XS is a smaller 4-bit option. In the README rows that use an importance matrix ("WT 10m"), Llama 3 8B IQ4_XS is 4.14 GiB at perplexity 6.460 and Q4_K_M is 4.58 GiB at 6.383: 0.44 GiB smaller and 1.2% higher perplexity (calculated). These rows depend on the calibration data used for the matrix.',
        ],
        columns: ['Quantization', 'File (GiB)', 'Perplexity', 'vs F16 (calculated)'],
        rows: [
          { 'Quantization': 'F16', 'File (GiB)': '14.97', 'Perplexity': '6.233', 'vs F16 (calculated)': 'base' },
          { 'Quantization': 'Q8_0', 'File (GiB)': '7.96', 'Perplexity': '6.234', 'vs F16 (calculated)': '+0.02%' },
          { 'Quantization': 'Q6_K', 'File (GiB)': '6.14', 'Perplexity': '6.253', 'vs F16 (calculated)': '+0.32%' },
          { 'Quantization': 'Q5_K_M', 'File (GiB)': '5.33', 'Perplexity': '6.289', 'vs F16 (calculated)': '+0.89%' },
          { 'Quantization': 'Q4_K_M', 'File (GiB)': '4.58', 'Perplexity': '6.407', 'vs F16 (calculated)': '+2.8%' },
          { 'Quantization': 'Q4_K_S', 'File (GiB)': '4.37', 'Perplexity': '6.501', 'vs F16 (calculated)': '+4.3%' },
          { 'Quantization': 'Q3_K_M', 'File (GiB)': '3.74', 'Perplexity': '6.888', 'vs F16 (calculated)': '+10.5%' },
          { 'Quantization': 'Q2_K', 'File (GiB)': '2.96', 'Perplexity': '9.752', 'vs F16 (calculated)': '+56.4%' },
        ],
      },
      body2: {
        title: 'Models That Work at Q4_K_M on 6 GB VRAM',
        content: [
          'Qwen3 8B is a widely used 8B option. Its Hugging Face GGUF file at Q4_K_M is 5.03 GB, the license is Apache-2.0, and the model card states 32,768 tokens of native context (131,072 with YaRN); on 6 GB you will run far less. Run `ollama run qwen3:8b` (the [Ollama library](https://ollama.com/library/qwen3:8b) lists 5.2 GB at Q4_K_M).',
          'Llama 3.1 8B has the smaller file: 4.58 GiB at Q4_K_M in the llama.cpp table, and the Ollama library lists `llama3.1:8b` at 4.9 GB (Q4_K_M), which is the same size in decimal GB. Both fit 6 GB with a short context.',
          'If an 8B model leaves too little context headroom, two options use about the same memory, and PromptQuorum has not measured which gives better answers: a smaller model at a higher level, or the same 8B model at a lower level. Qwen3 4B at Q8_0 is a 4.28 GB file on [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) (about 3.99 GiB). It has the same 36 layers, 8 key-value heads and head dimension of 128 as the 8B model, so a 4k cache adds the same 0.56 GiB: about 4.55 GiB in total (calculated).',
          'Qwen\'s own repository has no Q3_K_M file. The third-party [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) repository lists Qwen3 8B at Q3_K_M as 4.12 GB, about 4.40 GiB with a 4k cache (calculated). On Llama 3 8B, Q3_K_M costs more quality than Q4_K_M (table above); for these two Qwen3 models, test both on your own prompts.',
          '`ollama run phi4-mini` is a 3.8B model listed at 2.5 GB in the Ollama library. At Q8_0 (8.5 bits per weight in the llama.cpp table) a 3.8B model would be about 4.0 GB by calculation (3.8 × 10⁹ × 8.5 / 8 bytes).',
          'Qwen3.5 is Qwen\'s newer small-model family (Apache-2.0, text and image input). The [Ollama library](https://ollama.com/library/qwen3.5) lists `qwen3.5:4b` at 3.3 GB, which fits 6 GB, and `qwen3.5:9b` at 6.6 GB (including a 0.9 GB vision projector), which does not fit with room for a context. Qwen3.5 mixes linear-attention and full-attention layers, so the KV cache formula above applies only to its full-attention layers; read the layer layout in the model\'s config.json before you calculate.',
          'A 14B model does not fit entirely in 6 GB. Qwen3 14B at Q4_K_M is 9 GB ([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)), so part would run from system memory, which is slower. Even at the Q2_K rate of 3.16 bits per weight from the llama.cpp table, 14.8 billion parameters need about 5.8 GB (calculated) before any KV cache, and Q2_K has the largest quality loss. Use a smaller model at Q4_K_M for a full GPU fit.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Quantization on 6 GB VRAM',
        faqs: [
          {
            q: 'How do I choose an LLM quantization level for 6GB VRAM requirements?',
            a: 'Add the model file, the KV cache for the context length you need and some room for the runtime and display, then take the highest level that still fits. File size ≈ parameters × bits per weight ÷ 8; KV cache = 2 × layers × KV heads × head dimension × tokens × bytes per value. For an 8B model on 6 GB this gives Q4_K_M: 5.03 GB plus 0.56 GiB at 4k is about 5.25 GiB (calculated). Check the result with `ollama ps`.',
          },
          {
            q: 'Can I run a 14B model on 6 GB VRAM?',
            a: 'Not comfortably. Qwen3 14B at Q4_K_M is 9 GB (Hugging Face). Q2_K would need about 5.8 GB for the weights alone (calculated from 3.16 bits per weight), which leaves no room for context, and it has the largest quality loss. Run a 7B–8B model at Q4_K_M instead.',
          },
          {
            q: 'Is Q4_K_M or Q4_K_S better for 6 GB VRAM?',
            a: 'Q4_K_M. In the llama.cpp table for Llama 3.1 8B, Q4_K_S is 4.36 GiB and Q4_K_M is 4.58 GiB, a difference of 0.22 GiB. Q4_K_M already fits 6 GB with a 4k context by calculation, so Q4_K_S is only worth considering if you need that last bit of memory.',
          },
          {
            q: 'Should I use Q5_K_M instead of Q4_K_M at 6 GB VRAM?',
            a: 'Only with a short context. Qwen3 8B at Q5_K_M is 5.85 GB; with a 4k KV cache (about 0.56 GiB, calculated) the total is about 6.0 GiB, which leaves nothing for the CUDA runtime or display. At 2k tokens the total is about 5.7 GiB. Set `num_ctx` to 2048 in Ollama and check with `ollama ps` that the model stays at 100% GPU.',
          },
          {
            q: 'What happens if my model exceeds 6 GB VRAM?',
            a: 'Ollama can load a model partly onto the GPU and partly into system memory, and `ollama ps` shows the split in its PROCESSOR column (for example 48%/52% CPU/GPU, as in the Ollama FAQ). Layers that run from system memory generally make generation slower (not measured here). If you see a CPU share, choose a smaller quantization, a smaller model or a shorter context.',
          },
          {
            q: 'Which is better on 6 GB VRAM: Qwen3 4B at Q8_0 or Qwen3 8B at Q3_K_M, and how much VRAM do they use?',
            a: 'Both fit. Qwen3 4B at Q8_0 is a 4.28 GB file, about 4.55 GiB with a 4k cache; Qwen3 8B at Q3_K_M is a 4.12 GB third-party file (unsloth), about 4.40 GiB with a 4k cache (both calculated). PromptQuorum has not benchmarked the two and cites no comparison of them on this page; the llama.cpp perplexity table only compares levels of one model (Q8_0 +0.02%, Q3_K_M +10.5% on Llama 3 8B). Test both on your own prompts.',
          },
          {
            q: 'What is Qwen3 4B performance on 6GB VRAM, and at which quantization does it run?',
            a: 'By calculation it fits at every level in Qwen\'s GGUF repository: Q4_K_M is 2.50 GB, Q5_K_M 2.89 GB, Q6_K 3.31 GB and Q8_0 4.28 GB. With a 4k KV cache of 0.56 GiB (calculated), even Q8_0 totals about 4.55 GiB. Generation speed depends on your GPU, and PromptQuorum has not measured it.',
          },
          {
            q: 'What is the difference between Q6_K and Q8_0?',
            a: 'On Llama 3 8B, the llama.cpp perplexity README shows Q6_K at +0.32% and Q8_0 at +0.02% over F16 (calculated), for files of 6.14 and 7.96 GiB. Neither 8B file fits 6 GB. For a 4B model both fit (Qwen3 4B: Q6_K 3.31 GB, Q8_0 4.28 GB), and whether the small perplexity gap shows in your task has not been measured here.',
          },
          {
            q: 'Can I quantize the KV cache to save VRAM on a 6 GB card?',
            a: 'Yes in Ollama. The Ollama FAQ describes `OLLAMA_KV_CACHE_TYPE`: f16 is the default, q8_0 uses about half the memory with a very small loss of precision, and q4_0 about a quarter. The Ollama FAQ says the quantized cache needs Flash Attention, which Ollama uses automatically when the backend and devices support it; `OLLAMA_FLASH_ATTENTION=1` forces it on. For Qwen3 8B at 4k, about half of 0.56 GiB is roughly 0.28 GiB at q8_0 (calculated).',
          },
          {
            q: 'Does Qwen3.5 9B fit in 6 GB VRAM?',
            a: 'Not in Ollama: the library lists `qwen3.5:9b` at 6.6 GB (Q4_K_M, text and image, including a 0.9 GB vision projector), so it does not fit with room for a context. The third-party unsloth text weights are smaller, at 5.68 GB for Q4_K_M (about 5.29 GiB) and 4.67 GB for Q3_K_M, but Q4_K_M leaves only about 0.7 GiB of a 6 GiB card before the KV cache and runtime. Qwen3.5 4B (3.3 GB in Ollama) fits.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Best Local LLM for 6 GB VRAM](/prompt-bites/best-local-llm-6gb-vram) -- 6GB VRAM guide',
          '[Best Ollama Models for 4 GB VRAM](/prompt-bites/best-ollama-models-4gb-vram) -- 4GB VRAM models',
          '[Q4_K_M vs Q8_0: Which Quantization to Use?](/prompt-bites/q4-k-m-vs-q8-0) -- quantization comparison',
          '[What Is Q4_K_M Quantization?](/prompt-bites/what-is-q4-k-m-quantization) -- quantization explainer',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-de.webp',
    title: 'Beste Quantisierung für 6 GB VRAM: Welche Stufe passt?',
    seoTitle: 'Beste LLM-Quantisierung für 6 GB VRAM: Stufe wählen',
    metaDescription: 'Q4_K_M sollte rechnerisch für 8B-LLMs auf 6 GB VRAM passen: 4,9–5,0 GB Datei plus 4k-KV-Cache. Q5_K_M ist knapp, Q6_K und Q8_0 nicht. Mit Qualitätskosten.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M ist die empfohlene Quantisierung für 8B-Modelle auf einer 6-GB-GPU: Die Dateien sind etwa 4,9–5,0 GB groß (Llama 3.1 8B: 4,58 GiB), ein 4k-Token-Kontext sollte rechnerisch also noch passen.** Q5_K_M ist knapp, Q6_K und Q8_0 passen nicht.',
    quickAnswerTop: {
      de: {
        question: 'Welche Quantisierungsstufe ist die beste für 6 GB VRAM?',
        answer: 'Q4_K_M. Auf dieser Stufe ist die Datei von Llama 3.1 8B 4,58 GiB und die von Qwen3 8B 5,03 GB groß; ein 4k-Token-KV-Cache für Qwen3 8B kommt mit etwa 0,56 GiB hinzu (berechnet) und passt noch in 6 GB. Q5_K_M ist zu knapp, Q6_K und höher passen nicht.',
        bullets: [
          'Llama 3.1 8B bei Q4_K_M: 4,58 GiB; Qwen3 8B bei Q4_K_M: 5,03 GB (llama.cpp-README, Hugging Face)',
          'Qwen3 8B bei Q5_K_M: 5,85 GB, mit 4k-KV-Cache etwa 6,0 GiB (berechnet): zu knapp',
          'Qwen3 14B bei Q4_K_M: 9 GB: Keine Quantisierungsstufe macht es auf 6 GB komfortabel',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Auf einer 6-GB-Karte nutzen Sie Q4_K_M für 7B–8B-Modelle: Qwen3 8B ist hier 5,03 GB, Llama 3.1 8B 4,58 GiB groß',
          'Faustregel: Modelldatei + KV-Cache + Laufzeit-Overhead müssen unter Ihrem VRAM bleiben; ein 4k-Token-KV-Cache für Qwen3 8B beträgt etwa 0,56 GiB (berechnet, f16)',
          'Q5_K_M (Qwen3 8B: 5,85 GB) plus 4k-KV-Cache ergibt etwa 6,0 GiB (berechnet): zu knapp, nur mit 2k Kontext verwenden',
          'Qwen3 14B bei Q4_K_M ist 9 GB groß und passt nicht vollständig in 6 GB, ein Teil liefe also aus dem langsameren Arbeitsspeicher; ein kleineres Modell passt vollständig, und ob es eine niedrigere Stufe eines größeren Modells schlägt, hängt von Ihrer Aufgabe ab, testen Sie beides',
          'Qualitätskosten bei Llama 3 8B (llama.cpp-Perplexity-README, Basis F16, berechnet): Q8_0 +0,02%, Q5_K_M +0,89%, Q4_K_M +2,8%, Q3_K_M +10,5%, Q2_K +56,4%',
        ],
      },
      body1: {
        title: 'So wählen Sie die Quantisierungsstufe für 6 GB VRAM',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M ist die höchste gängige Quantisierungsstufe, deren Qwen3-8B-Datei samt 4k-Token-KV-Cache rechnerisch in 6 GB VRAM passt.' },
          { type: 'plain-terms', text: 'Wählen Sie die höchste Quantisierungsstufe, deren Modelldatei plus KV-Cache noch in Ihren VRAM passt. Niedrigere Stufen sparen Speicher, verlieren aber mehr Genauigkeit; höhere behalten die Genauigkeit, brauchen aber mehr Speicher.' },
        ],
        content: [
          'Wählen Sie die höchste Quantisierungsstufe, deren Modelldatei plus KV-Cache noch in Ihren VRAM passt. Niedrigere Stufen (Q2_K, Q3_K_M) sparen Speicher, verlieren aber mehr Genauigkeit; höhere Stufen (Q6_K, Q8_0) behalten mehr Genauigkeit, brauchen aber mehr Speicher. Die Tabelle nutzt Dateigrößen aus dem [llama.cpp-quantize-README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) (Llama 3.1 8B, in GiB) und der [Qwen3-8B-GGUF-Modellkarte](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Qwen3 8B, in GB). Dieses Repository listet keine Q2_K- oder Q3_K_M-Datei (in der Tabelle n/a).',
          'KV-Cache-Berechnung für Qwen3 8B: Die [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) nennt 36 Schichten, 8 Key-Value-Köpfe und eine Kopfdimension von 128. Bei f16 braucht ein Token 2 × 36 × 8 × 128 × 2 Byte = 147.456 Byte, also benötigen 4.096 Token etwa 0,56 GiB und 8.192 Token etwa 1,1 GiB. Das ist eine Berechnung, keine Messung; auch die CUDA-Laufzeit und Ihre Bildschirmausgabe belegen VRAM.',
          'Bei Qwen3 8B lässt Q4_K_M mit 4k Token etwa 0,75 GiB einer 6-GiB-Karte frei (6 − 4,69 − 0,56). Q5_K_M lässt bei 4k nichts frei und bei 2k etwa 0,3 GiB, verwenden Sie es daher nur mit kurzem Kontext. Ollama nutzt auf GPUs unter 24 GiB standardmäßig 4k Kontext ([Ollama-Dokumentation zur Kontextlänge](https://docs.ollama.com/context-length)); setzen Sie `num_ctx` beim Test von Q5_K_M daher ausdrücklich.',
          'Für ein Modell, das nicht in der Tabelle steht, gilt Dateigröße ≈ Parameter × Bit pro Gewicht ÷ 8. Rechnung von PromptQuorum für Qwen3 8B: 8,19 Milliarden Parameter (Ollama-Bibliothek) × 4,89 Bit pro Gewicht (llama.cpp-Tabelle, Q4_K_M) ÷ 8 ≈ 5,01 GB, nahe an der 5,03-GB-Datei auf Hugging Face.',
          'PromptQuorum hat die llama.cpp-READMEs zu quantize und perplexity, die Hugging-Face-Modellkarten und die Seiten der Ollama-Bibliothek am 22. Dezember 2026 gelesen. Dateigrößen können sich ändern, wenn ein Repository neu hochgeladen wird; vergleichen Sie sie vor dem Download mit der aktuellen Dateiliste.',
        ],
        columns: ['Quantisierung', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + 4k KV (GiB)', 'Auf 6-GB-Karte'],
        rows: [
          { 'Quantisierung': 'Q2_K', 'Llama 3.1 8B (GiB)': '2,95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', 'Auf 6-GB-Karte': 'Passt; größter Qualitätsverlust' },
          { 'Quantisierung': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3,74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', 'Auf 6-GB-Karte': 'Passt; schlechter als Q4' },
          { 'Quantisierung': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4,58', 'Qwen3 8B (GB)': '5,03', 'Qwen3 8B + 4k KV (GiB)': '~5,25', 'Auf 6-GB-Karte': 'Passt (berechnet); empfohlen' },
          { 'Quantisierung': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5,33', 'Qwen3 8B (GB)': '5,85', 'Qwen3 8B + 4k KV (GiB)': '~6,01', 'Auf 6-GB-Karte': 'Knapp; nur kurzer Kontext' },
          { 'Quantisierung': 'Q6_K', 'Llama 3.1 8B (GiB)': '6,14', 'Qwen3 8B (GB)': '6,73', 'Qwen3 8B + 4k KV (GiB)': '~6,83', 'Auf 6-GB-Karte': 'Passt nicht' },
          { 'Quantisierung': 'Q8_0', 'Llama 3.1 8B (GiB)': '7,95', 'Qwen3 8B (GB)': '8,71', 'Qwen3 8B + 4k KV (GiB)': '~8,67', 'Auf 6-GB-Karte': 'Passt nicht' },
        ],
      },
      body3: {
        title: 'Was jede Quantisierungsstufe an Qualität kostet',
        content: [
          '**Im Perplexity-README von llama.cpp liegt bei Llama 3 8B die Perplexität von Q4_K_M um 2,8% über F16, bei Q3_K_M um 10,5% und bei Q2_K um 56,4% (Rechnung von PromptQuorum aus den README-Zeilen).** Die Tabelle zeigt die README-Zeilen ohne Importance-Matrix (wikitext-2, CUDA, RTX 4090). Die letzte Spalte ist eine Rechnung von PromptQuorum: Stufe ÷ F16 − 1. Niedrigere Perplexität ist besser.',
          'Die Perplexität misst, wie gut ein Modell Text vorhersagt, nicht wie gut es Ihre Aufgabe löst, und ein Modell steht nicht für alle. Die ältere README-Tabelle für Llama 2 70B nennt kleinere Anstiege (Q4_K_M +1,20%, Q3_K_M +4,72%, Q2_K +8,82%); das deutet darauf hin, dass größere Modelle weniger verlieren. Es ist eine andere Modellgeneration, lesen Sie es also als Tendenz, nicht als Vergleich.',
          'IQ4_XS ist eine kleinere 4-Bit-Option. In den README-Zeilen mit Importance-Matrix („WT 10m“) ist Llama 3 8B als IQ4_XS 4,14 GiB groß bei einer Perplexität von 6,460, als Q4_K_M 4,58 GiB bei 6,383: 0,44 GiB kleiner und 1,2% höhere Perplexität (berechnet). Diese Zeilen hängen von den Kalibrierdaten der Matrix ab.',
        ],
        columns: ['Quantisierung', 'Datei (GiB)', 'Perplexität', 'vs. F16 (berechnet)'],
        rows: [
          { 'Quantisierung': 'F16', 'Datei (GiB)': '14,97', 'Perplexität': '6,233', 'vs. F16 (berechnet)': 'Basis' },
          { 'Quantisierung': 'Q8_0', 'Datei (GiB)': '7,96', 'Perplexität': '6,234', 'vs. F16 (berechnet)': '+0,02%' },
          { 'Quantisierung': 'Q6_K', 'Datei (GiB)': '6,14', 'Perplexität': '6,253', 'vs. F16 (berechnet)': '+0,32%' },
          { 'Quantisierung': 'Q5_K_M', 'Datei (GiB)': '5,33', 'Perplexität': '6,289', 'vs. F16 (berechnet)': '+0,89%' },
          { 'Quantisierung': 'Q4_K_M', 'Datei (GiB)': '4,58', 'Perplexität': '6,407', 'vs. F16 (berechnet)': '+2,8%' },
          { 'Quantisierung': 'Q4_K_S', 'Datei (GiB)': '4,37', 'Perplexität': '6,501', 'vs. F16 (berechnet)': '+4,3%' },
          { 'Quantisierung': 'Q3_K_M', 'Datei (GiB)': '3,74', 'Perplexität': '6,888', 'vs. F16 (berechnet)': '+10,5%' },
          { 'Quantisierung': 'Q2_K', 'Datei (GiB)': '2,96', 'Perplexität': '9,752', 'vs. F16 (berechnet)': '+56,4%' },
        ],
      },
      body2: {
        title: 'Modelle für Q4_K_M auf 6 GB VRAM',
        content: [
          'Qwen3 8B ist eine weit verbreitete 8B-Option. Die GGUF-Datei auf Hugging Face ist bei Q4_K_M 5,03 GB groß, die Lizenz ist Apache-2.0, und die Modellkarte nennt 32.768 Token nativen Kontext (131.072 mit YaRN); auf 6 GB nutzen Sie deutlich weniger. Starten Sie mit `ollama run qwen3:8b` (die [Ollama-Bibliothek](https://ollama.com/library/qwen3:8b) nennt 5,2 GB bei Q4_K_M).',
          'Llama 3.1 8B hat die kleinere Datei: 4,58 GiB bei Q4_K_M in der llama.cpp-Tabelle; die Ollama-Bibliothek nennt `llama3.1:8b` mit 4,9 GB (Q4_K_M), das ist dieselbe Größe in dezimalen GB. Beide passen mit kurzem Kontext auf 6 GB.',
          'Lässt ein 8B-Modell zu wenig Kontextspielraum, verbrauchen zwei Optionen etwa gleich viel Speicher, und PromptQuorum hat nicht gemessen, welche bessere Antworten liefert: ein kleineres Modell auf höherer Stufe oder dasselbe 8B-Modell auf niedrigerer Stufe. Qwen3 4B bei Q8_0 ist auf [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) 4,28 GB groß (etwa 3,99 GiB). Es hat wie das 8B-Modell 36 Schichten, 8 Key-Value-Köpfe und eine Kopfdimension von 128, ein 4k-Cache kommt also ebenfalls mit 0,56 GiB hinzu: insgesamt etwa 4,55 GiB (berechnet).',
          'Das Qwen-Repository selbst enthält keine Q3_K_M-Datei. Das Drittanbieter-Repository [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) listet Qwen3 8B bei Q3_K_M mit 4,12 GB, mit 4k-Cache etwa 4,40 GiB (berechnet). Bei Llama 3 8B kostet Q3_K_M mehr Qualität als Q4_K_M (Tabelle oben); testen Sie diese beiden Qwen3-Modelle daher mit Ihren eigenen Prompts.',
          '`ollama run phi4-mini` ist ein 3,8B-Modell, das die Ollama-Bibliothek mit 2,5 GB listet. Bei Q8_0 (8,5 Bit pro Gewicht laut llama.cpp-Tabelle) wäre ein 3,8B-Modell rechnerisch etwa 4,0 GB groß (3,8 × 10⁹ × 8,5 / 8 Byte).',
          'Qwen3.5 ist die neuere Familie kleiner Qwen-Modelle (Apache-2.0, Text- und Bildeingabe). Die [Ollama-Bibliothek](https://ollama.com/library/qwen3.5) listet `qwen3.5:4b` mit 3,3 GB, das passt in 6 GB, und `qwen3.5:9b` mit 6,6 GB (einschließlich eines 0,9 GB großen Vision-Projektors), das mit Platz für einen Kontext nicht passt. Qwen3.5 mischt Linear-Attention- und Full-Attention-Schichten, die KV-Cache-Formel oben gilt daher nur für die Full-Attention-Schichten; lesen Sie vor der Rechnung die Schichtstruktur in der config.json des Modells.',
          'Ein 14B-Modell passt nicht vollständig in 6 GB. Qwen3 14B bei Q4_K_M ist 9 GB groß ([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)), daher würde ein Teil aus dem Arbeitsspeicher laufen, was langsamer ist. Selbst mit der Q2_K-Rate von 3,16 Bit pro Gewicht aus der llama.cpp-Tabelle brauchen 14,8 Milliarden Parameter etwa 5,8 GB (berechnet), noch vor dem KV-Cache, und Q2_K hat den größten Qualitätsverlust. Nehmen Sie für eine vollständige GPU-Passung ein kleineres Modell bei Q4_K_M.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zur Quantisierung bei 6 GB VRAM',
        faqs: [
          {
            q: 'Wie wähle ich eine Quantisierungsstufe für ein LLM anhand des VRAM-Bedarfs?',
            a: 'Addieren Sie Modelldatei, KV-Cache für die benötigte Kontextlänge und etwas Reserve für Laufzeit und Bildschirmausgabe, und nehmen Sie die höchste Stufe, die noch passt. Dateigröße ≈ Parameter × Bit pro Gewicht ÷ 8; KV-Cache = 2 × Schichten × KV-Köpfe × Kopfdimension × Token × Byte pro Wert. Für ein 8B-Modell auf 6 GB ergibt das Q4_K_M: 5,03 GB plus 0,56 GiB bei 4k sind etwa 5,25 GiB (berechnet). Prüfen Sie das Ergebnis mit `ollama ps`.',
          },
          {
            q: 'Kann ich ein 14B-Modell auf 6 GB VRAM betreiben?',
            a: 'Nicht komfortabel. Qwen3 14B bei Q4_K_M ist 9 GB groß (Hugging Face). Q2_K bräuchte allein für die Gewichte etwa 5,8 GB (berechnet aus 3,16 Bit pro Gewicht), lässt also keinen Platz für Kontext und hat den größten Qualitätsverlust. Nutzen Sie stattdessen ein 7B–8B-Modell bei Q4_K_M.',
          },
          {
            q: 'Ist Q4_K_M oder Q4_K_S besser für 6 GB VRAM?',
            a: 'Q4_K_M. In der llama.cpp-Tabelle für Llama 3.1 8B ist Q4_K_S 4,36 GiB und Q4_K_M 4,58 GiB groß, ein Unterschied von 0,22 GiB. Q4_K_M passt mit 4k Kontext bereits in 6 GB; Q4_K_S lohnt nur, wenn Sie diesen letzten Rest Speicher brauchen.',
          },
          {
            q: 'Sollte ich Q5_K_M statt Q4_K_M bei 6 GB VRAM verwenden?',
            a: 'Nur mit kurzem Kontext. Qwen3 8B bei Q5_K_M ist 5,85 GB groß; mit 4k-KV-Cache (etwa 0,56 GiB, berechnet) ergeben sich etwa 6,0 GiB, sodass nichts für CUDA-Laufzeit oder Bildschirmausgabe bleibt. Bei 2k Token sind es etwa 5,7 GiB. Setzen Sie in Ollama `num_ctx` auf 2048 und prüfen Sie mit `ollama ps`, dass das Modell bei 100% GPU bleibt.',
          },
          {
            q: 'Was passiert, wenn mein Modell 6 GB VRAM überschreitet?',
            a: 'Ollama kann ein Modell teils auf der GPU und teils im Arbeitsspeicher laden; `ollama ps` zeigt die Aufteilung in der Spalte PROCESSOR (etwa 48%/52% CPU/GPU, wie in der Ollama-FAQ). Schichten, die im Arbeitsspeicher laufen, machen die Generierung in der Regel langsamer (hier nicht gemessen). Sehen Sie einen CPU-Anteil, wählen Sie eine kleinere Quantisierung, ein kleineres Modell oder einen kürzeren Kontext.',
          },
          {
            q: 'Was ist bei 6 GB VRAM besser: Qwen3 4B bei Q8_0 oder Qwen3 8B bei Q3_K_M, und wie viel VRAM brauchen sie?',
            a: 'Beide passen. Qwen3 4B bei Q8_0 ist eine 4,28-GB-Datei, mit 4k-Cache etwa 4,55 GiB; Qwen3 8B bei Q3_K_M ist eine 4,12-GB-Datei eines Drittanbieters (unsloth), mit 4k-Cache etwa 4,40 GiB (beides berechnet). PromptQuorum hat die beiden nicht gemessen und nennt auf dieser Seite keinen Vergleich; die Perplexity-Tabelle von llama.cpp vergleicht nur Stufen eines Modells (Q8_0 +0,02%, Q3_K_M +10,5% bei Llama 3 8B). Testen Sie beide mit Ihren eigenen Prompts.',
          },
          {
            q: 'Läuft Qwen3 4B auf 6 GB VRAM, und mit welcher Quantisierung?',
            a: 'Rechnerisch passt es auf jeder Stufe im GGUF-Repository von Qwen: Q4_K_M ist 2,50 GB groß, Q5_K_M 2,89 GB, Q6_K 3,31 GB und Q8_0 4,28 GB. Mit einem 4k-KV-Cache von 0,56 GiB (berechnet) kommt selbst Q8_0 auf etwa 4,55 GiB. Die Generierungsgeschwindigkeit hängt von Ihrer GPU ab; PromptQuorum hat sie nicht gemessen.',
          },
          {
            q: 'Was ist der Unterschied zwischen Q6_K und Q8_0?',
            a: 'Bei Llama 3 8B zeigt das Perplexity-README von llama.cpp Q6_K mit +0,32% und Q8_0 mit +0,02% gegenüber F16 (berechnet), bei Dateien von 6,14 und 7,96 GiB. Keine der beiden 8B-Dateien passt in 6 GB. Bei einem 4B-Modell passen beide (Qwen3 4B: Q6_K 3,31 GB, Q8_0 4,28 GB); ob sich die kleine Perplexitätslücke in Ihrer Aufgabe zeigt, wurde hier nicht gemessen.',
          },
          {
            q: 'Kann ich den KV-Cache quantisieren, um auf einer 6-GB-Karte VRAM zu sparen?',
            a: 'In Ollama ja. Die Ollama-FAQ beschreibt `OLLAMA_KV_CACHE_TYPE`: f16 ist der Standard, q8_0 braucht etwa die Hälfte des Speichers bei sehr geringem Genauigkeitsverlust, q4_0 etwa ein Viertel. Laut Ollama-FAQ setzt der quantisierte Cache Flash Attention voraus; Ollama nutzt es automatisch, wenn Backend und Geräte es unterstützen, und `OLLAMA_FLASH_ATTENTION=1` erzwingt es. Bei Qwen3 8B und 4k ist etwa die Hälfte von 0,56 GiB rund 0,28 GiB bei q8_0 (berechnet).',
          },
          {
            q: 'Passt Qwen3.5 9B in 6 GB VRAM?',
            a: 'In Ollama nicht: Die Bibliothek listet `qwen3.5:9b` mit 6,6 GB (Q4_K_M, Text und Bild, einschließlich eines 0,9 GB großen Vision-Projektors), es passt also nicht mit Platz für einen Kontext. Die Text-Gewichte von unsloth (Drittanbieter) sind kleiner, mit 5,68 GB bei Q4_K_M (etwa 5,29 GiB) und 4,67 GB bei Q3_K_M, doch Q4_K_M lässt auf einer 6-GiB-Karte vor KV-Cache und Laufzeit nur etwa 0,7 GiB frei. Qwen3.5 4B (3,3 GB in Ollama) passt.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Bestes lokales LLM für 6 GB VRAM](/de/prompt-bites/best-local-llm-6gb-vram) -- Leitfaden für 6 GB VRAM',
          '[Beste Ollama-Modelle für 4 GB VRAM](/de/prompt-bites/best-ollama-models-4gb-vram) -- Modelle für 4 GB VRAM',
          '[Q4_K_M vs. Q8_0: Welche Quantisierung?](/de/prompt-bites/q4-k-m-vs-q8-0) -- Quantisierungsvergleich',
          '[Was ist Q4_K_M-Quantisierung?](/de/prompt-bites/what-is-q4-k-m-quantization) -- Quantisierung erklärt',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-fr.webp',
    title: 'Meilleure quantisation pour 6 Go de VRAM : quel niveau choisir ?',
    seoTitle: 'Meilleure quantisation LLM pour 6 Go de VRAM : le choix',
    metaDescription: 'Q4_K_M devrait tenir, par le calcul, pour les LLM 8B avec 6 Go de VRAM : fichier de 4,9–5,0 Go plus cache KV de 4k. Q5_K_M est juste ; Q6_K et Q8_0 non.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M est la quantisation recommandée pour les modèles 8B sur un GPU de 6 Go : les fichiers font environ 4,9–5,0 Go (4,58 GiB pour Llama 3.1 8B), donc, par le calcul, un contexte de 4k tokens devrait tenir.** Q5_K_M est juste, Q6_K et Q8_0 ne tiennent pas.',
    quickAnswerTop: {
      fr: {
        question: 'Quel niveau de quantisation est le meilleur pour 6 Go de VRAM ?',
        answer: 'Q4_K_M. À ce niveau, le fichier de Llama 3.1 8B fait 4,58 GiB et celui de Qwen3 8B 5,03 Go ; un cache KV de 4k tokens pour Qwen3 8B ajoute environ 0,56 GiB (calculé), ce qui tient encore dans 6 Go. Q5_K_M est trop juste, Q6_K et au-dessus ne tiennent pas.',
        bullets: [
          'Llama 3.1 8B en Q4_K_M : 4,58 GiB ; Qwen3 8B en Q4_K_M : 5,03 Go (README llama.cpp, Hugging Face)',
          'Qwen3 8B en Q5_K_M : 5,85 Go, soit environ 6,0 GiB avec un cache KV de 4k (calculé) : trop juste',
          'Qwen3 14B en Q4_K_M : 9 Go : aucun niveau de quantisation ne le rend confortable sur 6 Go',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Sur une carte de 6 Go, utilisez Q4_K_M pour les modèles 7B–8B : Qwen3 8B fait 5,03 Go et Llama 3.1 8B 4,58 GiB à ce niveau',
          'Règle pratique : fichier du modèle + cache KV + surcoût d\'exécution doivent rester sous votre VRAM ; un cache KV de 4k tokens pour Qwen3 8B représente environ 0,56 GiB (calculé, f16)',
          'Q5_K_M (Qwen3 8B : 5,85 Go) plus un cache KV de 4k donne environ 6,0 GiB (calculé) : trop juste, à réserver à un contexte de 2k',
          'Qwen3 14B en Q4_K_M fait 9 Go et ne tient pas entièrement dans 6 Go : une partie tournerait depuis la mémoire système, plus lente ; un modèle plus petit tient entièrement, et savoir s\'il bat un niveau inférieur d\'un modèle plus grand dépend de votre tâche, testez les deux',
          'Coût en qualité sur Llama 3 8B (README perplexity de llama.cpp, base F16, calculé) : Q8_0 +0,02 %, Q5_K_M +0,89 %, Q4_K_M +2,8 %, Q3_K_M +10,5 %, Q2_K +56,4 %',
        ],
      },
      body1: {
        title: 'Comment choisir le niveau de quantisation pour 6 Go de VRAM',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M est le plus haut niveau de quantisation courant dont le fichier de Qwen3 8B plus un cache KV de 4k tokens tient, par le calcul, dans 6 Go de VRAM.' },
          { type: 'plain-terms', text: 'Choisissez le plus haut niveau de quantisation dont le fichier du modèle plus le cache KV tient encore dans votre VRAM. Les niveaux bas économisent de la mémoire mais perdent plus de précision ; les niveaux hauts gardent la précision mais demandent plus de mémoire.' },
        ],
        content: [
          'Choisissez le plus haut niveau de quantisation dont le fichier du modèle plus le cache KV tient encore dans votre VRAM. Les niveaux bas (Q2_K, Q3_K_M) économisent de la mémoire mais perdent plus de précision ; les niveaux hauts (Q6_K, Q8_0) gardent plus de précision mais demandent plus de mémoire. Le tableau reprend les tailles de fichier du [README quantize de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) (Llama 3.1 8B, en GiB) et de la [fiche du modèle Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Qwen3 8B, en Go). Ce dépôt ne propose aucun fichier Q2_K ni Q3_K_M (n/a dans le tableau).',
          'Calcul du cache KV pour Qwen3 8B : son [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) indique 36 couches, 8 têtes clé-valeur et une dimension de tête de 128. En f16, un token demande 2 × 36 × 8 × 128 × 2 octets = 147 456 octets ; 4 096 tokens représentent donc environ 0,56 GiB et 8 192 tokens environ 1,1 GiB. C\'est un calcul, pas une mesure ; le runtime CUDA et votre affichage utilisent aussi de la VRAM.',
          'Avec Qwen3 8B, Q4_K_M laisse environ 0,75 GiB sur une carte de 6 GiB à 4k tokens (6 − 4,69 − 0,56). Q5_K_M n\'en laisse aucun à 4k et environ 0,3 GiB à 2k : réservez-le à un contexte court. Ollama utilise par défaut un contexte de 4k sur les GPU de moins de 24 GiB ([documentation Ollama sur la longueur de contexte](https://docs.ollama.com/context-length)) ; définissez donc `num_ctx` explicitement pour tester Q5_K_M.',
          'Pour estimer un modèle absent du tableau, utilisez taille du fichier ≈ paramètres × bits par poids ÷ 8. Calcul de PromptQuorum pour Qwen3 8B : 8,19 milliards de paramètres (bibliothèque Ollama) × 4,89 bits par poids (tableau llama.cpp, Q4_K_M) ÷ 8 ≈ 5,01 Go, proche du fichier de 5,03 Go sur Hugging Face.',
          'PromptQuorum a lu les README quantize et perplexity de llama.cpp, les fiches de modèle Hugging Face et les pages de la bibliothèque Ollama le 22 décembre 2026. Les tailles de fichier peuvent changer lorsqu\'un dépôt est remis en ligne ; comparez-les à la liste de fichiers actuelle avant de télécharger.',
        ],
        columns: ['Quantisation', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (Go)', 'Qwen3 8B + KV 4k (GiB)', 'Sur carte de 6 Go'],
        rows: [
          { 'Quantisation': 'Q2_K', 'Llama 3.1 8B (GiB)': '2,95', 'Qwen3 8B (Go)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'Sur carte de 6 Go': 'Tient ; plus forte perte' },
          { 'Quantisation': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3,74', 'Qwen3 8B (Go)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'Sur carte de 6 Go': 'Tient ; qualité sous Q4' },
          { 'Quantisation': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4,58', 'Qwen3 8B (Go)': '5,03', 'Qwen3 8B + KV 4k (GiB)': '~5,25', 'Sur carte de 6 Go': 'Tient (calculé) ; recommandé' },
          { 'Quantisation': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5,33', 'Qwen3 8B (Go)': '5,85', 'Qwen3 8B + KV 4k (GiB)': '~6,01', 'Sur carte de 6 Go': 'Juste ; contexte court' },
          { 'Quantisation': 'Q6_K', 'Llama 3.1 8B (GiB)': '6,14', 'Qwen3 8B (Go)': '6,73', 'Qwen3 8B + KV 4k (GiB)': '~6,83', 'Sur carte de 6 Go': 'Ne tient pas' },
          { 'Quantisation': 'Q8_0', 'Llama 3.1 8B (GiB)': '7,95', 'Qwen3 8B (Go)': '8,71', 'Qwen3 8B + KV 4k (GiB)': '~8,67', 'Sur carte de 6 Go': 'Ne tient pas' },
        ],
      },
      body3: {
        title: 'Ce que chaque niveau de quantisation coûte en qualité',
        content: [
          '**Dans le README perplexity de llama.cpp pour Llama 3 8B, la perplexité de Q4_K_M est de 2,8 % au-dessus de F16, celle de Q3_K_M de 10,5 % et celle de Q2_K de 56,4 % (calcul de PromptQuorum à partir des lignes du README).** Le tableau reprend les lignes du README sans matrice d\'importance (wikitext-2, CUDA, RTX 4090). La dernière colonne est un calcul de PromptQuorum : niveau ÷ F16 − 1. Une perplexité plus basse est meilleure.',
          'La perplexité mesure la capacité d\'un modèle à prédire du texte, pas à résoudre votre tâche, et un modèle ne vaut pas pour tous. L\'ancien tableau du README pour Llama 2 70B indique des hausses plus faibles (Q4_K_M +1,20 %, Q3_K_M +4,72 %, Q2_K +8,82 %), ce qui laisse penser que les grands modèles perdent moins ; c\'est une autre génération de modèles, lisez-le donc comme une tendance, pas comme une comparaison.',
          'IQ4_XS est une option 4 bits plus petite. Dans les lignes du README avec matrice d\'importance (« WT 10m »), Llama 3 8B en IQ4_XS fait 4,14 GiB pour une perplexité de 6,460, contre 4,58 GiB et 6,383 en Q4_K_M : 0,44 GiB de moins et 1,2 % de perplexité en plus (calculé). Ces lignes dépendent des données de calibration de la matrice.',
        ],
        columns: ['Quantisation', 'Fichier (GiB)', 'Perplexité', 'vs F16 (calculé)'],
        rows: [
          { 'Quantisation': 'F16', 'Fichier (GiB)': '14,97', 'Perplexité': '6,233', 'vs F16 (calculé)': 'base' },
          { 'Quantisation': 'Q8_0', 'Fichier (GiB)': '7,96', 'Perplexité': '6,234', 'vs F16 (calculé)': '+0,02 %' },
          { 'Quantisation': 'Q6_K', 'Fichier (GiB)': '6,14', 'Perplexité': '6,253', 'vs F16 (calculé)': '+0,32 %' },
          { 'Quantisation': 'Q5_K_M', 'Fichier (GiB)': '5,33', 'Perplexité': '6,289', 'vs F16 (calculé)': '+0,89 %' },
          { 'Quantisation': 'Q4_K_M', 'Fichier (GiB)': '4,58', 'Perplexité': '6,407', 'vs F16 (calculé)': '+2,8 %' },
          { 'Quantisation': 'Q4_K_S', 'Fichier (GiB)': '4,37', 'Perplexité': '6,501', 'vs F16 (calculé)': '+4,3 %' },
          { 'Quantisation': 'Q3_K_M', 'Fichier (GiB)': '3,74', 'Perplexité': '6,888', 'vs F16 (calculé)': '+10,5 %' },
          { 'Quantisation': 'Q2_K', 'Fichier (GiB)': '2,96', 'Perplexité': '9,752', 'vs F16 (calculé)': '+56,4 %' },
        ],
      },
      body2: {
        title: 'Modèles adaptés à Q4_K_M avec 6 Go de VRAM',
        content: [
          'Qwen3 8B est une option 8B très utilisée. Son fichier GGUF sur Hugging Face en Q4_K_M fait 5,03 Go, la licence est Apache-2.0 et la fiche indique 32 768 tokens de contexte natif (131 072 avec YaRN) ; sur 6 Go, vous en utiliserez bien moins. Lancez `ollama run qwen3:8b` (la [bibliothèque Ollama](https://ollama.com/library/qwen3:8b) indique 5,2 Go en Q4_K_M).',
          'Llama 3.1 8B a le fichier le plus petit : 4,58 GiB en Q4_K_M dans le tableau llama.cpp ; la bibliothèque Ollama indique `llama3.1:8b` à 4,9 Go (Q4_K_M), soit la même taille en Go décimaux. Les deux tiennent dans 6 Go avec un contexte court.',
          'Si un modèle 8B laisse trop peu de marge de contexte, deux options occupent à peu près la même mémoire, et PromptQuorum n\'a pas mesuré laquelle donne de meilleures réponses : un modèle plus petit à un niveau supérieur, ou le même modèle 8B à un niveau inférieur. Qwen3 4B en Q8_0 est un fichier de 4,28 Go sur [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) (environ 3,99 GiB). Il a les mêmes 36 couches, 8 têtes clé-valeur et dimension de tête de 128 que le modèle 8B ; un cache de 4k ajoute donc aussi 0,56 GiB : environ 4,55 GiB au total (calculé).',
          'Le dépôt de Qwen n\'a pas de fichier Q3_K_M. Le dépôt tiers [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) indique Qwen3 8B en Q3_K_M à 4,12 Go, soit environ 4,40 GiB avec un cache de 4k (calculé). Sur Llama 3 8B, Q3_K_M coûte plus de qualité que Q4_K_M (tableau ci-dessus) ; pour ces deux modèles Qwen3, testez les deux avec vos propres prompts.',
          '`ollama run phi4-mini` est un modèle 3.8B que la bibliothèque Ollama indique à 2,5 Go. En Q8_0 (8,5 bits par poids dans le tableau llama.cpp), un modèle 3.8B ferait environ 4,0 Go par le calcul (3,8 × 10⁹ × 8,5 / 8 octets).',
          'Qwen3.5 est la famille plus récente de petits modèles de Qwen (Apache-2.0, entrée texte et image). La [bibliothèque Ollama](https://ollama.com/library/qwen3.5) indique `qwen3.5:4b` à 3,3 Go, ce qui tient dans 6 Go, et `qwen3.5:9b` à 6,6 Go (projecteur de vision de 0,9 Go inclus), ce qui ne tient pas avec de la place pour un contexte. Qwen3.5 mélange des couches d\'attention linéaire et d\'attention complète ; la formule du cache KV ci-dessus ne vaut donc que pour ses couches d\'attention complète : lisez la structure des couches dans le config.json du modèle avant de calculer.',
          'Un modèle 14B ne tient pas entièrement dans 6 Go. Qwen3 14B en Q4_K_M fait 9 Go ([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)) ; une partie tournerait donc depuis la mémoire système, ce qui est plus lent. Même au taux Q2_K de 3,16 bits par poids du tableau llama.cpp, 14,8 milliards de paramètres demandent environ 5,8 Go (calculé) avant tout cache KV, et Q2_K a la plus forte perte de qualité. Pour tenir entièrement sur le GPU, prenez un modèle plus petit en Q4_K_M.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur la quantisation avec 6 Go de VRAM',
        faqs: [
          {
            q: 'Comment choisir un niveau de quantisation pour un LLM selon la VRAM requise ?',
            a: 'Additionnez le fichier du modèle, le cache KV pour la longueur de contexte voulue et une marge pour l\'environnement d\'exécution et l\'affichage, puis prenez le niveau le plus élevé qui tient encore. Taille du fichier ≈ paramètres × bits par poids ÷ 8 ; cache KV = 2 × couches × têtes KV × dimension de tête × tokens × octets par valeur. Pour un modèle 8B sur 6 Go, cela donne Q4_K_M : 5,03 Go plus 0,56 GiB à 4k, soit environ 5,25 GiB (calculé). Vérifiez le résultat avec `ollama ps`.',
          },
          {
            q: 'Puis-je exécuter un modèle 14B avec 6 Go de VRAM ?',
            a: 'Pas confortablement. Qwen3 14B en Q4_K_M fait 9 Go (Hugging Face). Q2_K demanderait environ 5,8 Go pour les seuls poids (calculé à 3,16 bits par poids), sans place pour le contexte, avec la plus forte perte de qualité. Utilisez plutôt un modèle 7B–8B en Q4_K_M.',
          },
          {
            q: 'Q4_K_M ou Q4_K_S pour 6 Go de VRAM ?',
            a: 'Q4_K_M. Dans le tableau llama.cpp pour Llama 3.1 8B, Q4_K_S fait 4,36 GiB et Q4_K_M 4,58 GiB, soit 0,22 GiB d\'écart. Q4_K_M tient déjà dans 6 Go avec un contexte de 4k ; Q4_K_S ne vaut le coup que si vous avez besoin de ce dernier reste de mémoire.',
          },
          {
            q: 'Faut-il utiliser Q5_K_M plutôt que Q4_K_M avec 6 Go de VRAM ?',
            a: 'Seulement avec un contexte court. Qwen3 8B en Q5_K_M fait 5,85 Go ; avec un cache KV de 4k (environ 0,56 GiB, calculé), le total atteint environ 6,0 GiB, sans rien pour le runtime CUDA ni l\'affichage. À 2k tokens, le total est d\'environ 5,7 GiB. Réglez `num_ctx` sur 2048 dans Ollama et vérifiez avec `ollama ps` que le modèle reste à 100% GPU.',
          },
          {
            q: 'Que se passe-t-il si mon modèle dépasse 6 Go de VRAM ?',
            a: 'Ollama peut charger un modèle en partie sur le GPU et en partie en mémoire système ; `ollama ps` affiche la répartition dans la colonne PROCESSOR (par exemple 48%/52% CPU/GPU, comme dans la FAQ d\'Ollama). Les couches exécutées depuis la mémoire système ralentissent en général la génération (non mesuré ici). Si une part CPU apparaît, choisissez une quantisation plus petite, un modèle plus petit ou un contexte plus court.',
          },
          {
            q: 'Que vaut mieux avec 6 Go de VRAM : Qwen3 4B en Q8_0 ou Qwen3 8B en Q3_K_M, et quelle VRAM utilisent-ils ?',
            a: 'Les deux tiennent. Qwen3 4B en Q8_0 est un fichier de 4,28 Go, environ 4,55 GiB avec un cache de 4k ; Qwen3 8B en Q3_K_M est un fichier tiers de 4,12 Go (unsloth), environ 4,40 GiB avec un cache de 4k (tout calculé). PromptQuorum n\'a pas testé les deux et ne cite aucune comparaison sur cette page ; le tableau perplexity de llama.cpp ne compare que des niveaux d\'un même modèle (Q8_0 +0,02 %, Q3_K_M +10,5 % sur Llama 3 8B). Testez les deux avec vos propres prompts.',
          },
          {
            q: 'Qwen3 4B tourne-t-il avec 6 Go de VRAM, et à quelle quantisation ?',
            a: 'Par le calcul, il tient à tous les niveaux du dépôt GGUF de Qwen : Q4_K_M fait 2,50 Go, Q5_K_M 2,89 Go, Q6_K 3,31 Go et Q8_0 4,28 Go. Avec un cache KV de 4k de 0,56 GiB (calculé), même Q8_0 atteint environ 4,55 GiB. La vitesse de génération dépend de votre GPU ; PromptQuorum ne l\'a pas mesurée.',
          },
          {
            q: 'Quelle est la différence entre Q6_K et Q8_0 ?',
            a: 'Sur Llama 3 8B, le README perplexity de llama.cpp indique Q6_K à +0,32 % et Q8_0 à +0,02 % par rapport à F16 (calculé), pour des fichiers de 6,14 et 7,96 GiB. Aucun des deux fichiers 8B ne tient dans 6 Go. Pour un modèle 4B, les deux tiennent (Qwen3 4B : Q6_K 3,31 Go, Q8_0 4,28 Go) ; savoir si le faible écart de perplexité se voit dans votre tâche n\'a pas été mesuré ici.',
          },
          {
            q: 'Puis-je quantifier le cache KV pour économiser de la VRAM sur une carte de 6 Go ?',
            a: 'Oui dans Ollama. La FAQ d\'Ollama décrit `OLLAMA_KV_CACHE_TYPE` : f16 est la valeur par défaut, q8_0 utilise environ la moitié de la mémoire avec une très faible perte de précision, et q4_0 environ un quart. Selon la FAQ d\'Ollama, le cache quantifié nécessite Flash Attention, qu\'Ollama utilise automatiquement quand le backend et les appareils le prennent en charge ; `OLLAMA_FLASH_ATTENTION=1` le force. Pour Qwen3 8B à 4k, la moitié de 0,56 GiB donne environ 0,28 GiB en q8_0 (calculé).',
          },
          {
            q: 'Qwen3.5 9B tient-il dans 6 Go de VRAM ?',
            a: 'Pas dans Ollama : la bibliothèque indique `qwen3.5:9b` à 6,6 Go (Q4_K_M, texte et image, projecteur de vision de 0,9 Go inclus), donc il ne tient pas avec de la place pour un contexte. Les poids texte tiers d\'unsloth sont plus petits, 5,68 Go en Q4_K_M (environ 5,29 GiB) et 4,67 Go en Q3_K_M, mais Q4_K_M ne laisse qu\'environ 0,7 GiB sur une carte de 6 GiB avant le cache KV et l\'environnement d\'exécution. Qwen3.5 4B (3,3 Go dans Ollama) tient.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Meilleur LLM local pour 6 Go de VRAM](/fr/prompt-bites/best-local-llm-6gb-vram) -- guide 6 Go de VRAM',
          '[Meilleurs modèles Ollama pour 4 Go de VRAM](/fr/prompt-bites/best-ollama-models-4gb-vram) -- modèles pour 4 Go de VRAM',
          '[Q4_K_M ou Q8_0 : quelle quantisation choisir ?](/fr/prompt-bites/q4-k-m-vs-q8-0) -- comparaison de quantisations',
          '[Qu\'est-ce que la quantisation Q4_K_M ?](/fr/prompt-bites/what-is-q4-k-m-quantization) -- explication de la quantisation',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-ja.webp',
    title: '6 GB VRAM に最適な量子化レベルは？',
    seoTitle: '6GB VRAMの量子化選び：Q4_K_MとQ5_K_M',
    metaDescription: '6 GB VRAMの8B LLMはQ4_K_Mが計算上収まる見込み：4.9〜5.0 GBのファイルと4kのKVキャッシュ。Q5_K_Mは余裕なし、Q6_K以上は不可。品質コスト付き。',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**6 GB GPUで8BモデルにはQ4_K_Mがおすすめです。ファイルは約4.9〜5.0 GB（Llama 3.1 8Bは4.58 GiB）で、計算上は4kトークンのコンテキストも収まる見込みです。** Q5_K_Mは余裕がなく、Q6_KとQ8_0は収まりません。',
    quickAnswerTop: {
      ja: {
        question: '6 GB VRAM に最適な量子化レベルはどれですか？',
        answer: 'Q4_K_M です。このレベルでは Llama 3.1 8B のファイルが 4.58 GiB、Qwen3 8B が 5.03 GB で、Qwen3 8B の 4k トークン分の KV キャッシュ約 0.56 GiB（計算値）を足しても 6 GB に収まります。Q5_K_M は余裕がなく、Q6_K 以上は収まりません。',
        bullets: [
          'Q4_K_M の Llama 3.1 8B は 4.58 GiB、Qwen3 8B は 5.03 GB（llama.cpp README、Hugging Face）',
          'Qwen3 8B の Q5_K_M は 5.85 GB で、4k の KV キャッシュを足すと約 6.0 GiB（計算値）：余裕なし',
          'Qwen3 14B の Q4_K_M は 9 GB：どの量子化でも 6 GB では快適に動きません',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB カードでは 7B〜8B モデルに Q4_K_M を使います。このレベルで Qwen3 8B は 5.03 GB、Llama 3.1 8B は 4.58 GiB です',
          '目安：モデルファイル + KV キャッシュ + ランタイムのオーバーヘッドが VRAM 未満であること。Qwen3 8B の 4k トークン分の KV キャッシュは約 0.56 GiB（計算値、f16）です',
          'Q5_K_M（Qwen3 8B：5.85 GB）に 4k の KV キャッシュを足すと約 6.0 GiB（計算値）で余裕がないため、2k コンテキストでのみ使います',
          'Qwen3 14B の Q4_K_M は 9 GB で 6 GB に完全には収まらず、一部は遅いシステムメモリから動作します。小さいモデルなら完全に収まり、大きいモデルの低いレベルより良いかはタスク次第なので、両方を試してください',
          'Llama 3 8B での品質コスト（llama.cpp perplexity README、F16 基準、計算値）：Q8_0 +0.02%、Q5_K_M +0.89%、Q4_K_M +2.8%、Q3_K_M +10.5%、Q2_K +56.4%',
        ],
      },
      body1: {
        title: '6 GB VRAM で量子化レベルを選ぶ方法',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M は、Qwen3 8B のファイルと 4k トークンの KV キャッシュが 6 GB VRAM に計算上収まる最も高い一般的な量子化レベルです。' },
          { type: 'plain-terms', text: 'モデルファイルと KV キャッシュの合計が VRAM に収まる最も高い量子化レベルを選びます。低いレベルはメモリを節約しますが精度の低下が大きく、高いレベルは精度を保てますがメモリを多く使います。' },
        ],
        content: [
          'モデルファイルと KV キャッシュの合計が VRAM に収まる最も高い量子化レベルを選びます。低いレベル（Q2_K、Q3_K_M）はメモリを節約しますが精度の低下が大きく、高いレベル（Q6_K、Q8_0）は精度を保てますがメモリを多く使います。表のファイルサイズは [llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)（Llama 3.1 8B、GiB）と [Qwen3-8B-GGUF モデルカード](https://huggingface.co/Qwen/Qwen3-8B-GGUF)（Qwen3 8B、GB）によります。このリポジトリには Q2_K と Q3_K_M のファイルがないため、表では n/a としています。',
          'Qwen3 8B の KV キャッシュの計算：[config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) には 36 層、8 個の key-value ヘッド、ヘッド次元 128 とあります。f16 では 1 トークンあたり 2 × 36 × 8 × 128 × 2 バイト = 147,456 バイトで、4,096 トークンなら約 0.56 GiB、8,192 トークンなら約 1.1 GiB です。これは計算値であり実測ではありません。CUDA ランタイムやディスプレイ出力も VRAM を使います。',
          'Qwen3 8B の場合、4k トークンでの Q4_K_M は 6 GiB カードの約 0.75 GiB を残します（6 − 4.69 − 0.56）。Q5_K_M は 4k では残りがなく、2k で約 0.3 GiB のため、短いコンテキストでのみ使ってください。Ollama は 24 GiB 未満の GPU で既定のコンテキストを 4k にします（[Ollama のコンテキスト長ドキュメント](https://docs.ollama.com/context-length)）。Q5_K_M を試すときは `num_ctx` を明示してください。',
          '表にないモデルは、ファイルサイズ ≈ パラメータ数 × 1 重みあたりのビット数 ÷ 8 で見積もれます。PromptQuorum による Qwen3 8B の計算：81.9 億パラメータ（Ollama ライブラリ）× 4.89 ビット（llama.cpp の表、Q4_K_M）÷ 8 ≈ 5.01 GB で、Hugging Face の 5.03 GB のファイルに近い値です。',
          'PromptQuorum は llama.cpp の quantize と perplexity の README、Hugging Face のモデルカード、Ollama ライブラリのページを 2026年12月22日に読み取りました。リポジトリが再アップロードされるとファイルサイズが変わることがあるため、ダウンロード前に最新のファイル一覧と比べてください。',
        ],
        columns: ['量子化', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + 4k KV (GiB)', '6 GB カードでの可否'],
        rows: [
          { '量子化': 'Q2_K', 'Llama 3.1 8B (GiB)': '2.95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', '6 GB カードでの可否': '収まる。品質低下が最大' },
          { '量子化': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3.74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', '6 GB カードでの可否': '収まる。Q4 より低品質' },
          { '量子化': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4.58', 'Qwen3 8B (GB)': '5.03', 'Qwen3 8B + 4k KV (GiB)': '~5.25', '6 GB カードでの可否': '計算上収まる。推奨' },
          { '量子化': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5.33', 'Qwen3 8B (GB)': '5.85', 'Qwen3 8B + 4k KV (GiB)': '~6.01', '6 GB カードでの可否': '余裕なし。短い文脈のみ' },
          { '量子化': 'Q6_K', 'Llama 3.1 8B (GiB)': '6.14', 'Qwen3 8B (GB)': '6.73', 'Qwen3 8B + 4k KV (GiB)': '~6.83', '6 GB カードでの可否': '収まらない' },
          { '量子化': 'Q8_0', 'Llama 3.1 8B (GiB)': '7.95', 'Qwen3 8B (GB)': '8.71', 'Qwen3 8B + 4k KV (GiB)': '~8.67', '6 GB カードでの可否': '収まらない' },
        ],
      },
      body3: {
        title: '量子化レベルごとの品質コスト',
        content: [
          '**llama.cpp の perplexity README の Llama 3 8B では、F16 に比べてパープレキシティが Q4_K_M で 2.8%、Q3_K_M で 10.5%、Q2_K で 56.4% 高くなっています（README の行から PromptQuorum が計算）。** 表は README の重要度行列なしの行（wikitext-2、CUDA、RTX 4090）です。最後の列は PromptQuorum の計算（レベル ÷ F16 − 1）です。パープレキシティは低いほど良い値です。',
          'パープレキシティはモデルがテキストをどれだけ予測できるかを示す値で、あなたのタスクをどれだけ解けるかを示すものではなく、1 つのモデルがすべてのモデルを代表するわけでもありません。README の古い Llama 2 70B の表では上昇幅が小さく（Q4_K_M +1.20%、Q3_K_M +4.72%、Q2_K +8.82%）、大きいモデルほど劣化が小さい傾向がうかがえますが、モデルの世代が違うため、比較ではなく傾向として読んでください。',
          'IQ4_XS はより小さい 4 ビットの選択肢です。README の重要度行列あり（「WT 10m」）の行では、Llama 3 8B の IQ4_XS は 4.14 GiB でパープレキシティ 6.460、Q4_K_M は 4.58 GiB で 6.383 です。0.44 GiB 小さく、パープレキシティは 1.2% 高くなります（計算値）。これらの行は行列の作成に使った較正データに依存します。',
        ],
        columns: ['量子化', 'ファイル (GiB)', 'パープレキシティ', 'F16 比（計算値）'],
        rows: [
          { '量子化': 'F16', 'ファイル (GiB)': '14.97', 'パープレキシティ': '6.233', 'F16 比（計算値）': '基準' },
          { '量子化': 'Q8_0', 'ファイル (GiB)': '7.96', 'パープレキシティ': '6.234', 'F16 比（計算値）': '+0.02%' },
          { '量子化': 'Q6_K', 'ファイル (GiB)': '6.14', 'パープレキシティ': '6.253', 'F16 比（計算値）': '+0.32%' },
          { '量子化': 'Q5_K_M', 'ファイル (GiB)': '5.33', 'パープレキシティ': '6.289', 'F16 比（計算値）': '+0.89%' },
          { '量子化': 'Q4_K_M', 'ファイル (GiB)': '4.58', 'パープレキシティ': '6.407', 'F16 比（計算値）': '+2.8%' },
          { '量子化': 'Q4_K_S', 'ファイル (GiB)': '4.37', 'パープレキシティ': '6.501', 'F16 比（計算値）': '+4.3%' },
          { '量子化': 'Q3_K_M', 'ファイル (GiB)': '3.74', 'パープレキシティ': '6.888', 'F16 比（計算値）': '+10.5%' },
          { '量子化': 'Q2_K', 'ファイル (GiB)': '2.96', 'パープレキシティ': '9.752', 'F16 比（計算値）': '+56.4%' },
        ],
      },
      body2: {
        title: '6 GB VRAM で Q4_K_M を使えるモデル',
        content: [
          'Qwen3 8B は広く使われている 8B の選択肢です。Hugging Face の GGUF ファイルは Q4_K_M で 5.03 GB、ライセンスは Apache-2.0、モデルカードによるネイティブのコンテキストは 32,768 トークン（YaRN で 131,072）ですが、6 GB ではそれよりかなり短くなります。`ollama run qwen3:8b` で実行できます（[Ollama ライブラリ](https://ollama.com/library/qwen3:8b)では Q4_K_M で 5.2 GB）。',
          'Llama 3.1 8B はファイルが小さく、llama.cpp の表では Q4_K_M で 4.58 GiB、Ollama ライブラリでは `llama3.1:8b` が 4.9 GB（Q4_K_M）で、十進 GB では同じサイズです。どちらも短いコンテキストなら 6 GB に収まります。',
          '8B モデルではコンテキストの余裕が足りない場合、ほぼ同じメモリ量の選択肢が 2 つあり、どちらの回答が良いかは PromptQuorum では測定していません。小さいモデルの高いレベルか、同じ 8B モデルの低いレベルです。Qwen3 4B の Q8_0 は [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) で 4.28 GB のファイル（約 3.99 GiB）です。8B モデルと同じ 36 層、8 個のキー・バリューヘッド、ヘッド次元 128 なので、4k のキャッシュも同じ 0.56 GiB 増え、合計は約 4.55 GiB です（計算値）。',
          'Qwen 公式リポジトリには Q3_K_M のファイルがありません。サードパーティの [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) では、Qwen3 8B の Q3_K_M が 4.12 GB で、4k のキャッシュを足すと約 4.40 GiB です（計算値）。Llama 3 8B では Q3_K_M は Q4_K_M より品質の低下が大きい（上の表）ため、この 2 つの Qwen3 モデルは自分のプロンプトで両方試してください。',
          '`ollama run phi4-mini` は 3.8B モデルで、Ollama ライブラリでは 2.5 GB です。Q8_0（llama.cpp の表で 1 重みあたり 8.5 ビット）では、3.8B モデルは計算上約 4.0 GB になります（3.8 × 10⁹ × 8.5 / 8 バイト）。',
          '日本語中心の用途なら、日本語モデルも選択肢です。例として [SakanaAI/TinySwallow-1.5B-Instruct-GGUF](https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-GGUF) は Q8_0 が 1.65 GB、Q5_K_M が 1.13 GB で、6 GB に余裕で収まります。ライセンスと性能はモデルカードで確認してください。PromptQuorum は性能を測定していません。',
          'Qwen3.5 は Qwen の新しい小型モデルシリーズです（Apache-2.0、テキストと画像の入力）。[Ollama ライブラリ](https://ollama.com/library/qwen3.5)では `qwen3.5:4b` が 3.3 GB で 6 GB に収まり、`qwen3.5:9b` は 6.6 GB（0.9 GB のビジョンプロジェクターを含む）で、コンテキスト分の余裕を残して収めることはできません。Qwen3.5 は線形アテンション層とフルアテンション層を混在させているため、上の KV キャッシュの式はフルアテンション層にのみ当てはまります。計算の前にモデルの config.json で層構成を確認してください。',
          '14B モデルは 6 GB に完全には収まりません。Qwen3 14B の Q4_K_M は 9 GB です（[Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)）。そのため一部はシステムメモリから動作し、速度が遅くなります。llama.cpp の表の Q2_K の 1 重みあたり 3.16 ビットでも、148 億パラメータで KV キャッシュ以前に約 5.8 GB（計算値）が必要で、Q2_K は品質低下が最大です。GPU にすべて載せるには、小さいモデルを Q4_K_M で使ってください。',
        ],
      },
      faq: {
        id: 'faq',
        title: '6 GB VRAM の量子化に関するクイック回答',
        faqs: [
          {
            q: 'VRAM 要件から LLM の量子化レベルを選ぶにはどうすればよいですか？',
            a: 'モデルのファイル、必要なコンテキスト長の KV キャッシュ、ランタイムと画面出力の余裕を足し、収まる中で最も高いレベルを選びます。ファイルサイズ ≈ パラメータ数 × 1 重みあたりのビット数 ÷ 8、KV キャッシュ = 2 × 層数 × KV ヘッド数 × ヘッド次元 × トークン数 × 1 値あたりのバイト数です。6 GB の 8B モデルでは Q4_K_M になります：5.03 GB に 4k の 0.56 GiB を足して約 5.25 GiB です（計算値）。結果は `ollama ps` で確認してください。',
          },
          {
            q: '6 GB VRAM で 14B モデルを動かせますか？',
            a: '快適には動きません。Qwen3 14B の Q4_K_M は 9 GB です（Hugging Face）。Q2_K は重みだけで約 5.8 GB（1 重みあたり 3.16 ビットからの計算値）必要で、コンテキストの余地がなく、品質低下も最大です。代わりに 7B〜8B モデルを Q4_K_M で使ってください。',
          },
          {
            q: '6 GB VRAM では Q4_K_M と Q4_K_S のどちらが良いですか？',
            a: 'Q4_K_M です。llama.cpp の Llama 3.1 8B の表では Q4_K_S が 4.36 GiB、Q4_K_M が 4.58 GiB で、差は 0.22 GiB です。Q4_K_M は 4k コンテキストでもすでに 6 GB に収まるため、Q4_K_S はその分のメモリが本当に必要な場合のみ検討してください。',
          },
          {
            q: '6 GB VRAM で Q4_K_M の代わりに Q5_K_M を使うべきですか？',
            a: '短いコンテキストの場合のみです。Qwen3 8B の Q5_K_M は 5.85 GB で、4k の KV キャッシュ（約 0.56 GiB、計算値）を足すと約 6.0 GiB になり、CUDA ランタイムやディスプレイの分が残りません。2k トークンなら合計は約 5.7 GiB です。Ollama で `num_ctx` を 2048 に設定し、`ollama ps` でモデルが 100% GPU のままか確認してください。',
          },
          {
            q: 'モデルが 6 GB VRAM を超えるとどうなりますか？',
            a: 'Ollama はモデルを GPU とシステムメモリに分けて読み込めます。`ollama ps` の PROCESSOR 列に配分が表示されます（Ollama FAQ の例では 48%/52% CPU/GPU）。システムメモリで動く層があると、一般に生成速度は低下します（ここでは測定していません）。CPU の割合が表示される場合は、より小さい量子化、より小さいモデル、または短いコンテキストを選んでください。',
          },
          {
            q: '6 GB VRAM では Qwen3 4B の Q8_0 と Qwen3 8B の Q3_K_M のどちらが良く、VRAM はどれくらい使いますか？',
            a: 'どちらも収まります。Qwen3 4B の Q8_0 は 4.28 GB のファイルで、4k のキャッシュを足すと約 4.55 GiB です。Qwen3 8B の Q3_K_M はサードパーティ（unsloth）の 4.12 GB のファイルで、4k のキャッシュを足すと約 4.40 GiB です（いずれも計算値）。PromptQuorum はこの 2 つを測定しておらず、このページでは両者の比較を引用していません。llama.cpp の perplexity の表は 1 つのモデルのレベル同士しか比べていません（Llama 3 8B で Q8_0 +0.02%、Q3_K_M +10.5%）。自分のプロンプトで両方試してください。',
          },
          {
            q: 'Qwen3 4B は 6 GB VRAM で動きますか？どの量子化が使えますか？',
            a: '計算上は、Qwen の GGUF リポジトリにあるすべてのレベルで収まります。Q4_K_M は 2.50 GB、Q5_K_M は 2.89 GB、Q6_K は 3.31 GB、Q8_0 は 4.28 GB です。4k の KV キャッシュ 0.56 GiB（計算値）を足しても、Q8_0 は合計約 4.55 GiB です。生成速度は GPU によって異なり、PromptQuorum は測定していません。',
          },
          {
            q: 'Q6_K と Q8_0 の違いは何ですか？',
            a: 'Llama 3 8B では、llama.cpp の perplexity README で F16 に対して Q6_K が +0.32%、Q8_0 が +0.02%（計算値）で、ファイルは 6.14 GiB と 7.96 GiB です。8B のファイルはどちらも 6 GB に収まりません。4B モデルなら両方収まります（Qwen3 4B：Q6_K 3.31 GB、Q8_0 4.28 GB）。このわずかなパープレキシティの差がタスクに表れるかは、ここでは測定していません。',
          },
          {
            q: '6 GB のカードで KV キャッシュを量子化して VRAM を節約できますか？',
            a: 'Ollama では可能です。Ollama の FAQ は `OLLAMA_KV_CACHE_TYPE` を説明しています。既定は f16、q8_0 はメモリを約半分にし精度低下はごくわずか、q4_0 は約 4 分の 1 です。Ollama の FAQ によると、量子化したキャッシュには Flash Attention が必要で、バックエンドとデバイスが対応していれば Ollama が自動で使い、`OLLAMA_FLASH_ATTENTION=1` で強制的に有効にできます。Qwen3 8B の 4k では、0.56 GiB の約半分で、q8_0 なら約 0.28 GiB です（計算値）。',
          },
          {
            q: 'Qwen3.5 9B は 6 GB VRAM に収まりますか？',
            a: 'Ollama では収まりません。ライブラリでは `qwen3.5:9b` が 6.6 GB（Q4_K_M、テキストと画像、0.9 GB のビジョンプロジェクターを含む）なので、コンテキスト分の余裕を残して収めることはできません。サードパーティの unsloth のテキスト用重みはより小さく、Q4_K_M が 5.68 GB（約 5.29 GiB）、Q3_K_M が 4.67 GB ですが、Q4_K_M では 6 GiB のカードに KV キャッシュとランタイム分の余裕が約 0.7 GiB しか残りません。Qwen3.5 4B（Ollama で 3.3 GB）は収まります。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[6 GB VRAM に最適なローカル LLM](/ja/prompt-bites/best-local-llm-6gb-vram) -- 6 GB VRAM ガイド',
          '[4 GB VRAM に最適な Ollama モデル](/ja/prompt-bites/best-ollama-models-4gb-vram) -- 4 GB VRAM 向けモデル',
          '[Q4_K_M と Q8_0：どちらを選ぶか](/ja/prompt-bites/q4-k-m-vs-q8-0) -- 量子化の比較',
          '[Q4_K_M 量子化とは](/ja/prompt-bites/what-is-q4-k-m-quantization) -- 量子化の解説',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-zh.webp',
    title: '6 GB 显存最佳量化等级是哪个？',
    seoTitle: '6GB 显存怎么选量化等级：Q4_K_M 够用吗',
    metaDescription: '6 GB 显存跑 8B LLM，Q4_K_M 按计算应可容纳：4.9–5.0 GB 的文件加 4k KV 缓存。Q5_K_M 余量很小，Q6_K 及以上放不下。含各等级质量代价。',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**6 GB 显卡上的 8B 模型推荐使用 Q4_K_M：文件约 4.9–5.0 GB（Llama 3.1 8B 为 4.58 GiB），按计算 4k tokens 上下文应仍可容纳。** Q5_K_M 余量很小，Q6_K 和 Q8_0 放不下。',
    quickAnswerTop: {
      zh: {
        question: '6 GB 显存最佳量化等级是哪个？',
        answer: 'Q4_K_M。该等级下 Llama 3.1 8B 文件为 4.58 GiB，Qwen3 8B 为 5.03 GB；Qwen3 8B 的 4k tokens KV 缓存约增加 0.56 GiB（计算值），仍可放入 6 GB。Q5_K_M 余量太小，Q6_K 及以上放不下。',
        bullets: [
          'Q4_K_M 下 Llama 3.1 8B 为 4.58 GiB，Qwen3 8B 为 5.03 GB（llama.cpp README、Hugging Face）',
          'Qwen3 8B 的 Q5_K_M 为 5.85 GB，加 4k KV 缓存约 6.0 GiB（计算值）：余量太小',
          'Qwen3 14B 的 Q4_K_M 为 9 GB：任何量化等级在 6 GB 上都不宽裕',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6 GB 显卡上，7B–8B 模型使用 Q4_K_M：该等级下 Qwen3 8B 为 5.03 GB，Llama 3.1 8B 为 4.58 GiB',
          '经验规则：模型文件 + KV 缓存 + 运行时开销必须低于显存；Qwen3 8B 的 4k tokens KV 缓存约 0.56 GiB（计算值，f16）',
          'Q5_K_M（Qwen3 8B：5.85 GB）加 4k KV 缓存约 6.0 GiB（计算值）：余量太小，仅适合 2k 上下文',
          'Qwen3 14B 的 Q4_K_M 为 9 GB，无法完整放入 6 GB，一部分要从较慢的系统内存运行；更小的模型可以完整放入，它是否优于更大模型的低等级取决于你的任务，请两者都测试',
          'Llama 3 8B 的质量代价（llama.cpp perplexity README，以 F16 为基准，计算值）：Q8_0 +0.02%，Q5_K_M +0.89%，Q4_K_M +2.8%，Q3_K_M +10.5%，Q2_K +56.4%',
        ],
      },
      body1: {
        title: '如何为 6 GB 显存选择量化等级',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M 是 Qwen3 8B 模型文件加 4k tokens KV 缓存按计算仍能放入 6 GB 显存的最高常用量化等级。' },
          { type: 'plain-terms', text: '选择模型文件加 KV 缓存仍能放入显存的最高量化等级。等级越低越省内存但精度损失越大；等级越高精度越好但占用更多内存。' },
        ],
        content: [
          '选择模型文件加 KV 缓存仍能放入显存的最高量化等级。较低等级（Q2_K、Q3_K_M）省内存但精度损失更大；较高等级（Q6_K、Q8_0）精度保留更多但需要更多内存。表中文件大小来自 [llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)（Llama 3.1 8B，单位 GiB）和 [Qwen3-8B-GGUF 模型卡](https://huggingface.co/Qwen/Qwen3-8B-GGUF)（Qwen3 8B，单位 GB）。该仓库没有 Q2_K 和 Q3_K_M 文件，表中标为 n/a。',
          'Qwen3 8B 的 KV 缓存计算：其 [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) 列出 36 层、8 个 key-value 头、头维度 128。f16 下每个 token 需要 2 × 36 × 8 × 128 × 2 字节 = 147,456 字节，所以 4,096 tokens 约 0.56 GiB，8,192 tokens 约 1.1 GiB。这是计算值而非实测；CUDA 运行时和显示输出也会占用显存。',
          '对 Qwen3 8B，4k tokens 下 Q4_K_M 在 6 GiB 显卡上约剩 0.75 GiB（6 − 4.69 − 0.56）。Q5_K_M 在 4k 下没有余量，在 2k 下约剩 0.3 GiB，因此仅适合短上下文。Ollama 在低于 24 GiB 显存的 GPU 上默认使用 4k 上下文（[Ollama 上下文长度文档](https://docs.ollama.com/context-length)），测试 Q5_K_M 时请显式设置 `num_ctx`。',
          '表中没有的模型可按 文件大小 ≈ 参数量 × 每权重位数 ÷ 8 估算。PromptQuorum 对 Qwen3 8B 的计算：81.9 亿参数（Ollama 库）× 4.89 位（llama.cpp 表，Q4_K_M）÷ 8 ≈ 5.01 GB，与 Hugging Face 上 5.03 GB 的文件接近。',
          'PromptQuorum 于 2026年12月22日读取了 llama.cpp 的 quantize 与 perplexity README、Hugging Face 模型卡和 Ollama 库页面。仓库重新上传后文件大小可能变化，下载前请与当前文件列表核对。',
        ],
        columns: ['量化等级', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + 4k KV (GiB)', '6 GB 显卡上'],
        rows: [
          { '量化等级': 'Q2_K', 'Llama 3.1 8B (GiB)': '2.95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', '6 GB 显卡上': '可容纳；质量损失最大' },
          { '量化等级': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3.74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', '6 GB 显卡上': '可容纳；质量低于 Q4' },
          { '量化等级': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4.58', 'Qwen3 8B (GB)': '5.03', 'Qwen3 8B + 4k KV (GiB)': '~5.25', '6 GB 显卡上': '按计算可容纳；推荐' },
          { '量化等级': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5.33', 'Qwen3 8B (GB)': '5.85', 'Qwen3 8B + 4k KV (GiB)': '~6.01', '6 GB 显卡上': '余量小；仅限短上下文' },
          { '量化等级': 'Q6_K', 'Llama 3.1 8B (GiB)': '6.14', 'Qwen3 8B (GB)': '6.73', 'Qwen3 8B + 4k KV (GiB)': '~6.83', '6 GB 显卡上': '放不下' },
          { '量化等级': 'Q8_0', 'Llama 3.1 8B (GiB)': '7.95', 'Qwen3 8B (GB)': '8.71', 'Qwen3 8B + 4k KV (GiB)': '~8.67', '6 GB 显卡上': '放不下' },
        ],
      },
      body3: {
        title: '每个量化等级的质量代价',
        content: [
          '**在 llama.cpp 的 perplexity README 中，Llama 3 8B 的困惑度相对 F16，Q4_K_M 高 2.8%，Q3_K_M 高 10.5%，Q2_K 高 56.4%（PromptQuorum 根据 README 各行计算）。** 表中为 README 中不使用重要性矩阵的行（wikitext-2，CUDA，RTX 4090）。最后一列是 PromptQuorum 的计算：等级 ÷ F16 − 1。困惑度越低越好。',
          '困惑度衡量模型预测文本的能力，而不是解决你任务的能力，一个模型也不能代表所有模型。README 中较旧的 Llama 2 70B 表显示升幅更小（Q4_K_M +1.20%，Q3_K_M +4.72%，Q2_K +8.82%），说明大模型损失可能更少；但那是不同世代的模型，请当作趋势而非对比。',
          'IQ4_XS 是更小的 4 位选项。在 README 使用重要性矩阵（“WT 10m”）的行中，Llama 3 8B 的 IQ4_XS 为 4.14 GiB，困惑度 6.460；Q4_K_M 为 4.58 GiB，困惑度 6.383：小 0.44 GiB，困惑度高 1.2%（计算值）。这些行取决于生成矩阵所用的校准数据。',
        ],
        columns: ['量化', '文件 (GiB)', '困惑度', '相对 F16（计算值）'],
        rows: [
          { '量化': 'F16', '文件 (GiB)': '14.97', '困惑度': '6.233', '相对 F16（计算值）': '基准' },
          { '量化': 'Q8_0', '文件 (GiB)': '7.96', '困惑度': '6.234', '相对 F16（计算值）': '+0.02%' },
          { '量化': 'Q6_K', '文件 (GiB)': '6.14', '困惑度': '6.253', '相对 F16（计算值）': '+0.32%' },
          { '量化': 'Q5_K_M', '文件 (GiB)': '5.33', '困惑度': '6.289', '相对 F16（计算值）': '+0.89%' },
          { '量化': 'Q4_K_M', '文件 (GiB)': '4.58', '困惑度': '6.407', '相对 F16（计算值）': '+2.8%' },
          { '量化': 'Q4_K_S', '文件 (GiB)': '4.37', '困惑度': '6.501', '相对 F16（计算值）': '+4.3%' },
          { '量化': 'Q3_K_M', '文件 (GiB)': '3.74', '困惑度': '6.888', '相对 F16（计算值）': '+10.5%' },
          { '量化': 'Q2_K', '文件 (GiB)': '2.96', '困惑度': '9.752', '相对 F16（计算值）': '+56.4%' },
        ],
      },
      body2: {
        title: '6 GB 显存上适合 Q4_K_M 的模型',
        content: [
          'Qwen3 8B 是广泛使用的 8B 选项。其 Hugging Face GGUF 文件在 Q4_K_M 下为 5.03 GB，许可证为 Apache-2.0，模型卡称原生上下文为 32,768 tokens（YaRN 下 131,072）；在 6 GB 上实际可用的要短得多。运行 `ollama run qwen3:8b`（[Ollama 库](https://ollama.com/library/qwen3:8b)标注 Q4_K_M 为 5.2 GB）。',
          'Llama 3.1 8B 文件更小：llama.cpp 表中 Q4_K_M 为 4.58 GiB，Ollama 库标注 `llama3.1:8b` 为 4.9 GB（Q4_K_M），按十进制 GB 是同样的大小。两者在短上下文下都能放入 6 GB。',
          '如果 8B 模型留给上下文的余量太少，有两个占用内存相近的选项，PromptQuorum 没有测量哪个回答更好：小模型用更高等级，或同一 8B 模型用更低等级。Qwen3 4B 的 Q8_0 在 [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) 上为 4.28 GB（约 3.99 GiB）。它与 8B 模型同为 36 层、8 个键值头、头维度 128，因此 4k 缓存同样增加 0.56 GiB，总计约 4.55 GiB（计算值）。',
          'Qwen 官方仓库没有 Q3_K_M 文件。第三方仓库 [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) 列出的 Qwen3 8B Q3_K_M 为 4.12 GB，加 4k 缓存约 4.40 GiB（计算值）。在 Llama 3 8B 上，Q3_K_M 的质量损失大于 Q4_K_M（见上表）；对这两个 Qwen3 模型，请用自己的提示词两者都测试。',
          '`ollama run phi4-mini` 是 3.8B 模型，Ollama 库列为 2.5 GB。在 Q8_0（llama.cpp 表中每权重 8.5 位）下，3.8B 模型按计算约为 4.0 GB（3.8 × 10⁹ × 8.5 / 8 字节）。',
          'Qwen3.5 是 Qwen 较新的小模型系列（Apache-2.0，支持文本和图像输入）。[Ollama 库](https://ollama.com/library/qwen3.5)列出 `qwen3.5:4b` 为 3.3 GB，可放入 6 GB；`qwen3.5:9b` 为 6.6 GB（含 0.9 GB 的视觉投影器），无法在留出上下文空间的情况下放入。Qwen3.5 混合使用线性注意力层和完整注意力层，因此上面的 KV 缓存公式只适用于其完整注意力层；计算前请在模型的 config.json 中查看层结构。',
          '14B 模型无法完整放入 6 GB。Qwen3 14B 的 Q4_K_M 为 9 GB（[Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)），因此一部分要从系统内存运行，速度更慢。即使按 llama.cpp 表中 Q2_K 的每权重 3.16 位，148 亿参数在计入 KV 缓存之前就需要约 5.8 GB（计算值），而且 Q2_K 的质量损失最大。要完整放在 GPU 上，请改用更小的模型并选 Q4_K_M。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 6 GB 显存量化的快速解答',
        faqs: [
          {
            q: '如何根据显存需求为 LLM 选择量化等级？',
            a: '把模型文件、所需上下文长度的 KV 缓存，以及运行时和显示输出的余量相加，选择仍能放下的最高等级。文件大小 ≈ 参数量 × 每权重位数 ÷ 8；KV 缓存 = 2 × 层数 × KV 头数 × 头维度 × tokens × 每个值的字节数。对 6 GB 上的 8B 模型，结果是 Q4_K_M：5.03 GB 加 4k 的 0.56 GiB 约为 5.25 GiB（计算值）。请用 `ollama ps` 检查结果。',
          },
          {
            q: '6 GB 显存能运行 14B 模型吗？',
            a: '无法宽裕运行。Qwen3 14B 的 Q4_K_M 为 9 GB（Hugging Face）。Q2_K 仅权重就约需 5.8 GB（按每权重 3.16 位计算），没有上下文空间，且质量损失最大。请改用 Q4_K_M 的 7B–8B 模型。',
          },
          {
            q: '6 GB 显存应选 Q4_K_M 还是 Q4_K_S？',
            a: 'Q4_K_M。在 llama.cpp 的 Llama 3.1 8B 表中，Q4_K_S 为 4.36 GiB，Q4_K_M 为 4.58 GiB，相差 0.22 GiB。Q4_K_M 在 4k 上下文下已能放入 6 GB，只有确实需要这点内存时才考虑 Q4_K_S。',
          },
          {
            q: '6 GB 显存应该用 Q5_K_M 代替 Q4_K_M 吗？',
            a: '仅限短上下文。Qwen3 8B 的 Q5_K_M 为 5.85 GB；加上 4k KV 缓存（约 0.56 GiB，计算值）总计约 6.0 GiB，没有给 CUDA 运行时或显示输出留余量。2k tokens 时总计约 5.7 GiB。请在 Ollama 中把 `num_ctx` 设为 2048，并用 `ollama ps` 确认模型保持 100% GPU。',
          },
          {
            q: '模型超过 6 GB 显存会怎样？',
            a: 'Ollama 可以把模型一部分加载到 GPU、一部分放在系统内存；`ollama ps` 的 PROCESSOR 列会显示分配比例（Ollama FAQ 中的例子是 48%/52% CPU/GPU）。在系统内存中运行的层通常会让生成速度变慢（此处未测量）。如果看到 CPU 占比，请选择更低的量化、更小的模型或更短的上下文。',
          },
          {
            q: '6 GB 显存上 Qwen3 4B 的 Q8_0 和 Qwen3 8B 的 Q3_K_M 哪个更好，各占多少显存？',
            a: '两者都放得下。Qwen3 4B 的 Q8_0 文件为 4.28 GB，加 4k 缓存约 4.55 GiB；Qwen3 8B 的 Q3_K_M 是第三方（unsloth）的 4.12 GB 文件，加 4k 缓存约 4.40 GiB（均为计算值）。PromptQuorum 没有测试这两者，本页也没有引用对它们的比较；llama.cpp 的困惑度表只比较同一模型的不同等级（Llama 3 8B：Q8_0 +0.02%，Q3_K_M +10.5%）。请用自己的提示词两者都测试。',
          },
          {
            q: 'Qwen3 4B 能在 6 GB 显存上运行吗？用哪种量化？',
            a: '按计算，Qwen 的 GGUF 仓库中的每个等级都放得下：Q4_K_M 为 2.50 GB，Q5_K_M 为 2.89 GB，Q6_K 为 3.31 GB，Q8_0 为 4.28 GB。加上 4k 的 KV 缓存 0.56 GiB（计算值），Q8_0 总计也只有约 4.55 GiB。生成速度取决于你的 GPU，PromptQuorum 没有测量。',
          },
          {
            q: 'Q6_K 和 Q8_0 有什么区别？',
            a: '在 Llama 3 8B 上，llama.cpp 的 perplexity README 显示相对 F16，Q6_K 为 +0.32%，Q8_0 为 +0.02%（计算值），文件分别为 6.14 和 7.96 GiB。这两个 8B 文件都放不进 6 GB。对于 4B 模型两者都放得下（Qwen3 4B：Q6_K 3.31 GB，Q8_0 4.28 GB）；这点很小的困惑度差距是否会体现在你的任务中，这里没有测量。',
          },
          {
            q: '可以量化 KV 缓存来节省 6 GB 显卡的显存吗？',
            a: 'Ollama 可以。Ollama 常见问题介绍了 `OLLAMA_KV_CACHE_TYPE`：默认是 f16，q8_0 使用约一半内存，精度损失很小，q4_0 约为四分之一。Ollama 常见问题指出，量化缓存需要 Flash Attention；后端和设备支持时 Ollama 会自动使用，设置 `OLLAMA_FLASH_ATTENTION=1` 可强制开启。对 Qwen3 8B 的 4k，0.56 GiB 的约一半即 q8_0 下约 0.28 GiB（计算值）。',
          },
          {
            q: 'Qwen3.5 9B 能放进 6 GB 显存吗？',
            a: '在 Ollama 中放不下：库中 `qwen3.5:9b` 为 6.6 GB（Q4_K_M，文本和图像，含 0.9 GB 的视觉投影器），因此无法在留出上下文空间的情况下放入。第三方 unsloth 的纯文本权重更小，Q4_K_M 为 5.68 GB（约 5.29 GiB），Q3_K_M 为 4.67 GB，但 Q4_K_M 在 6 GiB 显卡上留给 KV 缓存和运行时的空间只有约 0.7 GiB。Qwen3.5 4B（Ollama 中 3.3 GB）放得下。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[6 GB 显存最佳本地 LLM](/zh/prompt-bites/best-local-llm-6gb-vram) -- 6 GB 显存指南',
          '[4 GB 显存最佳 Ollama 模型](/zh/prompt-bites/best-ollama-models-4gb-vram) -- 4 GB 显存模型',
          '[Q4_K_M 与 Q8_0：该选哪种量化？](/zh/prompt-bites/q4-k-m-vs-q8-0) -- 量化对比',
          '[什么是 Q4_K_M 量化？](/zh/prompt-bites/what-is-q4-k-m-quantization) -- 量化讲解',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-pt.webp',
    title: 'Melhor quantização para 6 GB de VRAM: qual nível cabe?',
    seoTitle: 'Melhor quantização para 6 GB VRAM 2026 | PromptQuorum',
    metaDescription: 'Q4_K_M deve caber, pelo cálculo, em LLMs 8B com 6 GB de VRAM: arquivo de 4,9–5,0 GB mais cache KV de 4k. Q5_K_M fica apertado; Q6_K e Q8_0 não cabem.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M é a quantização recomendada para modelos 8B em uma GPU de 6 GB: os arquivos têm cerca de 4,9–5,0 GB (4,58 GiB no Llama 3.1 8B), então, pelo cálculo, um contexto de 4k tokens deve caber.** Q5_K_M fica apertado; Q6_K e Q8_0 não cabem.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor nível de quantização para 6 GB de VRAM?',
        answer: 'Q4_K_M. Nesse nível, o arquivo do Llama 3.1 8B tem 4,58 GiB e o do Qwen3 8B tem 5,03 GB; um cache KV de 4k tokens para o Qwen3 8B soma cerca de 0,56 GiB (calculado) e ainda cabe em 6 GB. Q5_K_M fica apertado demais; Q6_K e acima não cabem.',
        bullets: [
          'Llama 3.1 8B em Q4_K_M: 4,58 GiB; Qwen3 8B em Q4_K_M: 5,03 GB (README do llama.cpp, Hugging Face)',
          'Qwen3 8B em Q5_K_M: 5,85 GB, cerca de 6,0 GiB com cache KV de 4k (calculado): apertado demais',
          'Qwen3 14B em Q4_K_M: 9 GB: nenhum nível de quantização o deixa confortável em 6 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Em uma placa de 6 GB, use Q4_K_M para modelos 7B–8B: o Qwen3 8B tem 5,03 GB e o Llama 3.1 8B 4,58 GiB nesse nível',
          'Regra prática: arquivo do modelo + cache KV + overhead do runtime precisam ficar abaixo da sua VRAM; um cache KV de 4k tokens para o Qwen3 8B é de cerca de 0,56 GiB (calculado, f16)',
          'Q5_K_M (Qwen3 8B: 5,85 GB) mais um cache KV de 4k dá cerca de 6,0 GiB (calculado): apertado demais, use só com contexto de 2k',
          'O Qwen3 14B em Q4_K_M tem 9 GB e não cabe inteiro em 6 GB, então parte rodaria na memória do sistema, mais lenta; um modelo menor cabe inteiro, e se ele supera um nível mais baixo de um modelo maior depende da sua tarefa, teste os dois',
          'Custo de qualidade no Llama 3 8B (README de perplexity do llama.cpp, base F16, calculado): Q8_0 +0,02%, Q5_K_M +0,89%, Q4_K_M +2,8%, Q3_K_M +10,5%, Q2_K +56,4%',
        ],
      },
      body1: {
        title: 'Como escolher o nível de quantização para 6 GB de VRAM',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M é o maior nível de quantização comum cujo arquivo do Qwen3 8B mais um cache KV de 4k tokens cabe, pelo cálculo, em 6 GB de VRAM.' },
          { type: 'plain-terms', text: 'Escolha o maior nível de quantização cujo arquivo do modelo mais o cache KV ainda caiba na sua VRAM. Níveis baixos economizam memória, mas perdem mais precisão; níveis altos mantêm a precisão, mas exigem mais memória.' },
        ],
        content: [
          'Escolha o maior nível de quantização cujo arquivo do modelo mais o cache KV ainda caiba na sua VRAM. Níveis baixos (Q2_K, Q3_K_M) economizam memória, mas perdem mais precisão; níveis altos (Q6_K, Q8_0) mantêm mais precisão, mas exigem mais memória. A tabela usa tamanhos de arquivo do [README do quantize do llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) (Llama 3.1 8B, em GiB) e da [página do modelo Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Qwen3 8B, em GB). Esse repositório não lista arquivos Q2_K nem Q3_K_M (n/a na tabela).',
          'Cálculo do cache KV para o Qwen3 8B: o [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) informa 36 camadas, 8 cabeças de chave-valor e dimensão de cabeça 128. Em f16, um token precisa de 2 × 36 × 8 × 128 × 2 bytes = 147.456 bytes; assim, 4.096 tokens exigem cerca de 0,56 GiB e 8.192 tokens cerca de 1,1 GiB. É um cálculo, não uma medição; o runtime do CUDA e a saída de vídeo também usam VRAM.',
          'Com o Qwen3 8B, o Q4_K_M deixa cerca de 0,75 GiB livres em uma placa de 6 GiB a 4k tokens (6 − 4,69 − 0,56). O Q5_K_M não deixa nada a 4k e cerca de 0,3 GiB a 2k; use-o só com contexto curto. O Ollama usa por padrão 4k de contexto em GPUs com menos de 24 GiB ([documentação do Ollama sobre tamanho de contexto](https://docs.ollama.com/context-length)); por isso, defina `num_ctx` explicitamente ao testar o Q5_K_M.',
          'Para estimar um modelo que não está na tabela, use tamanho do arquivo ≈ parâmetros × bits por peso ÷ 8. Cálculo da PromptQuorum para o Qwen3 8B: 8,19 bilhões de parâmetros (biblioteca do Ollama) × 4,89 bits por peso (tabela do llama.cpp, Q4_K_M) ÷ 8 ≈ 5,01 GB, perto do arquivo de 5,03 GB no Hugging Face.',
          'A PromptQuorum leu os READMEs de quantize e perplexity do llama.cpp, os cartões de modelo do Hugging Face e as páginas da biblioteca do Ollama em 22 de dezembro de 2026. Os tamanhos de arquivo podem mudar quando um repositório é reenviado; compare-os com a lista de arquivos atual antes de baixar.',
        ],
        columns: ['Quantização', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + KV 4k (GiB)', 'Em placa de 6 GB'],
        rows: [
          { 'Quantização': 'Q2_K', 'Llama 3.1 8B (GiB)': '2,95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'Em placa de 6 GB': 'Cabe; maior perda' },
          { 'Quantização': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3,74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'Em placa de 6 GB': 'Cabe; abaixo do Q4' },
          { 'Quantização': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4,58', 'Qwen3 8B (GB)': '5,03', 'Qwen3 8B + KV 4k (GiB)': '~5,25', 'Em placa de 6 GB': 'Cabe (calculado); recomendado' },
          { 'Quantização': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5,33', 'Qwen3 8B (GB)': '5,85', 'Qwen3 8B + KV 4k (GiB)': '~6,01', 'Em placa de 6 GB': 'Apertado; só contexto curto' },
          { 'Quantização': 'Q6_K', 'Llama 3.1 8B (GiB)': '6,14', 'Qwen3 8B (GB)': '6,73', 'Qwen3 8B + KV 4k (GiB)': '~6,83', 'Em placa de 6 GB': 'Não cabe' },
          { 'Quantização': 'Q8_0', 'Llama 3.1 8B (GiB)': '7,95', 'Qwen3 8B (GB)': '8,71', 'Qwen3 8B + KV 4k (GiB)': '~8,67', 'Em placa de 6 GB': 'Não cabe' },
        ],
      },
      body3: {
        title: 'O que cada nível de quantização custa em qualidade',
        content: [
          '**No README de perplexity do llama.cpp para o Llama 3 8B, o Q4_K_M tem perplexidade 2,8% maior que o F16, o Q3_K_M 10,5% e o Q2_K 56,4% (cálculo da PromptQuorum a partir das linhas do README).** A tabela mostra as linhas do README sem matriz de importância (wikitext-2, CUDA, RTX 4090). A última coluna é um cálculo da PromptQuorum: nível ÷ F16 − 1. Perplexidade menor é melhor.',
          'A perplexidade mede o quanto um modelo prevê texto, não o quanto ele resolve a sua tarefa, e um modelo não representa todos. A tabela mais antiga do README para o Llama 2 70B mostra aumentos menores (Q4_K_M +1,20%, Q3_K_M +4,72%, Q2_K +8,82%), o que indica que modelos maiores perdem menos; é outra geração de modelos, então leia como tendência, não como comparação.',
          'O IQ4_XS é uma opção de 4 bits menor. Nas linhas do README com matriz de importância ("WT 10m"), o Llama 3 8B em IQ4_XS tem 4,14 GiB e perplexidade 6,460, e em Q4_K_M tem 4,58 GiB e 6,383: 0,44 GiB menor e 1,2% mais perplexidade (calculado). Essas linhas dependem dos dados de calibração da matriz.',
        ],
        columns: ['Quantização', 'Arquivo (GiB)', 'Perplexidade', 'vs F16 (calculado)'],
        rows: [
          { 'Quantização': 'F16', 'Arquivo (GiB)': '14,97', 'Perplexidade': '6,233', 'vs F16 (calculado)': 'base' },
          { 'Quantização': 'Q8_0', 'Arquivo (GiB)': '7,96', 'Perplexidade': '6,234', 'vs F16 (calculado)': '+0,02%' },
          { 'Quantização': 'Q6_K', 'Arquivo (GiB)': '6,14', 'Perplexidade': '6,253', 'vs F16 (calculado)': '+0,32%' },
          { 'Quantização': 'Q5_K_M', 'Arquivo (GiB)': '5,33', 'Perplexidade': '6,289', 'vs F16 (calculado)': '+0,89%' },
          { 'Quantização': 'Q4_K_M', 'Arquivo (GiB)': '4,58', 'Perplexidade': '6,407', 'vs F16 (calculado)': '+2,8%' },
          { 'Quantização': 'Q4_K_S', 'Arquivo (GiB)': '4,37', 'Perplexidade': '6,501', 'vs F16 (calculado)': '+4,3%' },
          { 'Quantização': 'Q3_K_M', 'Arquivo (GiB)': '3,74', 'Perplexidade': '6,888', 'vs F16 (calculado)': '+10,5%' },
          { 'Quantização': 'Q2_K', 'Arquivo (GiB)': '2,96', 'Perplexidade': '9,752', 'vs F16 (calculado)': '+56,4%' },
        ],
      },
      body2: {
        title: 'Modelos que funcionam com Q4_K_M em 6 GB de VRAM',
        content: [
          'O Qwen3 8B é uma opção 8B bastante usada. O arquivo GGUF no Hugging Face em Q4_K_M tem 5,03 GB, a licença é Apache-2.0 e a página do modelo informa 32.768 tokens de contexto nativo (131.072 com YaRN); em 6 GB você usará bem menos. Execute com `ollama run qwen3:8b` (a [biblioteca do Ollama](https://ollama.com/library/qwen3:8b) informa 5,2 GB em Q4_K_M).',
          'O Llama 3.1 8B tem o arquivo menor: 4,58 GiB em Q4_K_M na tabela do llama.cpp; a biblioteca do Ollama lista o `llama3.1:8b` com 4,9 GB (Q4_K_M), o mesmo tamanho em GB decimais. Os dois cabem em 6 GB com contexto curto.',
          'Se um modelo 8B deixa pouca margem de contexto, duas opções usam quase a mesma memória, e a PromptQuorum não mediu qual dá respostas melhores: um modelo menor em nível mais alto ou o mesmo modelo 8B em nível mais baixo. O Qwen3 4B em Q8_0 tem um arquivo de 4,28 GB no [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) (cerca de 3,99 GiB). Ele tem as mesmas 36 camadas, 8 cabeças chave-valor e dimensão de cabeça de 128 do modelo 8B, então um cache de 4k também soma 0,56 GiB: cerca de 4,55 GiB no total (calculado).',
          'O repositório da própria Qwen não tem arquivo Q3_K_M. O repositório de terceiros [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) lista o Qwen3 8B em Q3_K_M com 4,12 GB, cerca de 4,40 GiB com cache de 4k (calculado). No Llama 3 8B, o Q3_K_M custa mais qualidade que o Q4_K_M (tabela acima); para esses dois modelos Qwen3, teste os dois com seus próprios prompts.',
          '`ollama run phi4-mini` é um modelo 3.8B que a biblioteca do Ollama lista com 2,5 GB. Em Q8_0 (8,5 bits por peso na tabela do llama.cpp), um modelo 3.8B teria cerca de 4,0 GB pelo cálculo (3,8 × 10⁹ × 8,5 / 8 bytes).',
          'O Qwen3.5 é a família mais nova de modelos pequenos da Qwen (Apache-2.0, entrada de texto e imagem). A [biblioteca do Ollama](https://ollama.com/library/qwen3.5) lista `qwen3.5:4b` com 3,3 GB, que cabe em 6 GB, e `qwen3.5:9b` com 6,6 GB (incluindo um projetor de visão de 0,9 GB), que não cabe com espaço para um contexto. O Qwen3.5 mistura camadas de atenção linear e de atenção completa, então a fórmula do cache KV acima vale só para as camadas de atenção completa; leia a estrutura de camadas no config.json do modelo antes de calcular.',
          'Um modelo 14B não cabe inteiro em 6 GB. O Qwen3 14B em Q4_K_M tem 9 GB ([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)), então parte rodaria na memória do sistema, o que é mais lento. Mesmo com a taxa do Q2_K de 3,16 bits por peso da tabela do llama.cpp, 14,8 bilhões de parâmetros precisam de cerca de 5,8 GB (calculado) antes de qualquer cache KV, e o Q2_K tem a maior perda de qualidade. Para caber inteiro na GPU, use um modelo menor em Q4_K_M.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre quantização com 6 GB de VRAM',
        faqs: [
          {
            q: 'Como escolher o nível de quantização de um LLM com base na VRAM necessária?',
            a: 'Some o arquivo do modelo, o cache KV para o comprimento de contexto desejado e uma folga para o runtime e a tela, e escolha o nível mais alto que ainda cabe. Tamanho do arquivo ≈ parâmetros × bits por peso ÷ 8; cache KV = 2 × camadas × cabeças KV × dimensão da cabeça × tokens × bytes por valor. Para um modelo 8B em 6 GB, isso dá Q4_K_M: 5,03 GB mais 0,56 GiB em 4k são cerca de 5,25 GiB (calculado). Confira o resultado com `ollama ps`.',
          },
          {
            q: 'Posso rodar um modelo 14B com 6 GB de VRAM?',
            a: 'Não de forma confortável. O Qwen3 14B em Q4_K_M tem 9 GB (Hugging Face). O Q2_K precisaria de cerca de 5,8 GB só para os pesos (calculado a 3,16 bits por peso), sem espaço para o contexto e com a maior perda de qualidade. Use um modelo 7B–8B em Q4_K_M.',
          },
          {
            q: 'Q4_K_M ou Q4_K_S para 6 GB de VRAM?',
            a: 'Q4_K_M. Na tabela do llama.cpp para o Llama 3.1 8B, o Q4_K_S tem 4,36 GiB e o Q4_K_M 4,58 GiB, uma diferença de 0,22 GiB. O Q4_K_M já cabe em 6 GB com contexto de 4k; o Q4_K_S só vale a pena se você precisar dessa última folga de memória.',
          },
          {
            q: 'Devo usar Q5_K_M em vez de Q4_K_M com 6 GB de VRAM?',
            a: 'Só com contexto curto. O Qwen3 8B em Q5_K_M tem 5,85 GB; com um cache KV de 4k (cerca de 0,56 GiB, calculado) o total fica em cerca de 6,0 GiB, sem nada para o runtime do CUDA ou para o vídeo. Com 2k tokens, o total é de cerca de 5,7 GiB. Defina `num_ctx` como 2048 no Ollama e confirme com `ollama ps` que o modelo continua em 100% GPU.',
          },
          {
            q: 'O que acontece se meu modelo passar de 6 GB de VRAM?',
            a: 'O Ollama pode carregar um modelo parte na GPU e parte na memória do sistema; o `ollama ps` mostra a divisão na coluna PROCESSOR (por exemplo 48%/52% CPU/GPU, como no FAQ do Ollama). Camadas executadas na memória do sistema costumam deixar a geração mais lenta (não medido aqui). Se aparecer uma fatia de CPU, escolha uma quantização menor, um modelo menor ou um contexto mais curto.',
          },
          {
            q: 'O que é melhor com 6 GB de VRAM: Qwen3 4B em Q8_0 ou Qwen3 8B em Q3_K_M, e quanta VRAM eles usam?',
            a: 'Os dois cabem. O Qwen3 4B em Q8_0 é um arquivo de 4,28 GB, cerca de 4,55 GiB com cache de 4k; o Qwen3 8B em Q3_K_M é um arquivo de terceiros de 4,12 GB (unsloth), cerca de 4,40 GiB com cache de 4k (tudo calculado). A PromptQuorum não mediu os dois e não cita nesta página nenhuma comparação entre eles; a tabela de perplexity do llama.cpp só compara níveis de um mesmo modelo (Q8_0 +0,02%, Q3_K_M +10,5% no Llama 3 8B). Teste os dois com seus próprios prompts.',
          },
          {
            q: 'O Qwen3 4B roda com 6 GB de VRAM, e em qual quantização?',
            a: 'Pelo cálculo, cabe em todos os níveis do repositório GGUF da Qwen: Q4_K_M tem 2,50 GB, Q5_K_M 2,89 GB, Q6_K 3,31 GB e Q8_0 4,28 GB. Com um cache KV de 4k de 0,56 GiB (calculado), até o Q8_0 soma cerca de 4,55 GiB. A velocidade de geração depende da sua GPU; a PromptQuorum não a mediu.',
          },
          {
            q: 'Qual é a diferença entre Q6_K e Q8_0?',
            a: 'No Llama 3 8B, o README de perplexity do llama.cpp mostra o Q6_K em +0,32% e o Q8_0 em +0,02% sobre o F16 (calculado), com arquivos de 6,14 e 7,96 GiB. Nenhum dos dois arquivos 8B cabe em 6 GB. Para um modelo 4B os dois cabem (Qwen3 4B: Q6_K 3,31 GB, Q8_0 4,28 GB); se a pequena diferença de perplexidade aparece na sua tarefa, não foi medido aqui.',
          },
          {
            q: 'Posso quantizar o cache KV para economizar VRAM numa placa de 6 GB?',
            a: 'No Ollama, sim. O FAQ do Ollama descreve `OLLAMA_KV_CACHE_TYPE`: f16 é o padrão, q8_0 usa cerca de metade da memória com perda muito pequena de precisão, e q4_0 cerca de um quarto. Segundo o FAQ do Ollama, o cache quantizado exige Flash Attention, que o Ollama usa automaticamente quando o backend e os dispositivos o suportam; `OLLAMA_FLASH_ATTENTION=1` o força. Para o Qwen3 8B em 4k, cerca de metade de 0,56 GiB é aproximadamente 0,28 GiB em q8_0 (calculado).',
          },
          {
            q: 'O Qwen3.5 9B cabe em 6 GB de VRAM?',
            a: 'No Ollama não: a biblioteca lista `qwen3.5:9b` com 6,6 GB (Q4_K_M, texto e imagem, incluindo um projetor de visão de 0,9 GB), então não cabe com espaço para um contexto. Os pesos de texto de terceiros da unsloth são menores, com 5,68 GB em Q4_K_M (cerca de 5,29 GiB) e 4,67 GB em Q3_K_M, mas o Q4_K_M deixa só cerca de 0,7 GiB numa placa de 6 GiB antes do cache KV e do runtime. O Qwen3.5 4B (3,3 GB no Ollama) cabe.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Melhor LLM local para 6 GB de VRAM](/pt/prompt-bites/best-local-llm-6gb-vram) -- guia para 6 GB de VRAM',
          '[Melhores modelos Ollama para 4 GB de VRAM](/pt/prompt-bites/best-ollama-models-4gb-vram) -- modelos para 4 GB de VRAM',
          '[Q4_K_M vs Q8_0: qual quantização usar?](/pt/prompt-bites/q4-k-m-vs-q8-0) -- comparação de quantizações',
          '[O que é a quantização Q4_K_M?](/pt/prompt-bites/what-is-q4-k-m-quantization) -- explicação da quantização',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-es.webp',
    title: 'Mejor cuantización para 6 GB de VRAM: ¿qué nivel cabe?',
    seoTitle: 'Mejor cuantización para 6 GB VRAM 2026 | PromptQuorum',
    metaDescription: 'Q4_K_M debería caber, según el cálculo, en LLM de 8B con 6 GB de VRAM: archivo de 4,9–5,0 GB más caché KV de 4k. Q5_K_M queda justo; Q6_K y Q8_0 no caben.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M es la cuantización recomendada para modelos 8B en una GPU de 6 GB: los archivos pesan unos 4,9–5,0 GB (4,58 GiB en Llama 3.1 8B), así que, según el cálculo, un contexto de 4k tokens debería caber.** Q5_K_M queda justo; Q6_K y Q8_0 no caben.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es el mejor nivel de cuantización para 6 GB de VRAM?',
        answer: 'Q4_K_M. En este nivel el archivo de Llama 3.1 8B pesa 4,58 GiB y el de Qwen3 8B 5,03 GB; una caché KV de 4k tokens para Qwen3 8B añade unos 0,56 GiB (calculado) y aún cabe en 6 GB. Q5_K_M queda demasiado justo; Q6_K y superiores no caben.',
        bullets: [
          'Llama 3.1 8B en Q4_K_M: 4,58 GiB; Qwen3 8B en Q4_K_M: 5,03 GB (README de llama.cpp, Hugging Face)',
          'Qwen3 8B en Q5_K_M: 5,85 GB, unos 6,0 GiB con caché KV de 4k (calculado): demasiado justo',
          'Qwen3 14B en Q4_K_M: 9 GB: ningún nivel de cuantización lo hace cómodo en 6 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'En una tarjeta de 6 GB, usa Q4_K_M para modelos 7B–8B: Qwen3 8B pesa 5,03 GB y Llama 3.1 8B 4,58 GiB en este nivel',
          'Regla práctica: archivo del modelo + caché KV + sobrecarga del runtime deben quedar por debajo de tu VRAM; una caché KV de 4k tokens para Qwen3 8B son unos 0,56 GiB (calculado, f16)',
          'Q5_K_M (Qwen3 8B: 5,85 GB) más una caché KV de 4k son unos 6,0 GiB (calculado): demasiado justo, úsalo solo con contexto de 2k',
          'Qwen3 14B en Q4_K_M pesa 9 GB y no cabe entero en 6 GB, así que parte se ejecutaría desde la memoria del sistema, más lenta; un modelo más pequeño cabe entero, y si supera a un nivel inferior de un modelo mayor depende de tu tarea, prueba ambos',
          'Coste de calidad en Llama 3 8B (README de perplexity de llama.cpp, base F16, calculado): Q8_0 +0,02 %, Q5_K_M +0,89 %, Q4_K_M +2,8 %, Q3_K_M +10,5 %, Q2_K +56,4 %',
        ],
      },
      body1: {
        title: 'Cómo elegir el nivel de cuantización para 6 GB de VRAM',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M es el nivel de cuantización común más alto cuyo archivo de Qwen3 8B más una caché KV de 4k tokens cabe, según el cálculo, en 6 GB de VRAM.' },
          { type: 'plain-terms', text: 'Elige el nivel de cuantización más alto cuyo archivo del modelo más la caché KV aún quepa en tu VRAM. Los niveles bajos ahorran memoria pero pierden más precisión; los altos conservan precisión pero necesitan más memoria.' },
        ],
        content: [
          'Elige el nivel de cuantización más alto cuyo archivo del modelo más la caché KV aún quepa en tu VRAM. Los niveles bajos (Q2_K, Q3_K_M) ahorran memoria pero pierden más precisión; los altos (Q6_K, Q8_0) conservan más precisión pero necesitan más memoria. La tabla usa tamaños de archivo del [README de quantize de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) (Llama 3.1 8B, en GiB) y de la [ficha del modelo Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Qwen3 8B, en GB). Ese repositorio no ofrece archivos Q2_K ni Q3_K_M (n/a en la tabla).',
          'Cálculo de la caché KV para Qwen3 8B: su [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) indica 36 capas, 8 cabezas clave-valor y una dimensión de cabeza de 128. En f16, un token necesita 2 × 36 × 8 × 128 × 2 bytes = 147.456 bytes, así que 4.096 tokens requieren unos 0,56 GiB y 8.192 tokens unos 1,1 GiB. Es un cálculo, no una medición; el runtime de CUDA y tu pantalla también usan VRAM.',
          'Con Qwen3 8B, Q4_K_M deja unos 0,75 GiB de una tarjeta de 6 GiB a 4k tokens (6 − 4,69 − 0,56). Q5_K_M no deja nada a 4k y unos 0,3 GiB a 2k, así que úsalo solo con contexto corto. Ollama usa por defecto 4k de contexto en GPU de menos de 24 GiB ([documentación de Ollama sobre longitud de contexto](https://docs.ollama.com/context-length)); define `num_ctx` de forma explícita al probar Q5_K_M.',
          'Para estimar un modelo que no está en la tabla, usa tamaño del archivo ≈ parámetros × bits por peso ÷ 8. Cálculo de PromptQuorum para Qwen3 8B: 8,19 mil millones de parámetros (biblioteca de Ollama) × 4,89 bits por peso (tabla de llama.cpp, Q4_K_M) ÷ 8 ≈ 5,01 GB, cerca del archivo de 5,03 GB en Hugging Face.',
          'PromptQuorum leyó los README de quantize y perplexity de llama.cpp, las fichas de modelo de Hugging Face y las páginas de la biblioteca de Ollama el 22 de diciembre de 2026. Los tamaños de archivo pueden cambiar cuando se vuelve a subir un repositorio; compáralos con la lista de archivos actual antes de descargar.',
        ],
        columns: ['Cuantización', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + KV 4k (GiB)', 'En tarjeta de 6 GB'],
        rows: [
          { 'Cuantización': 'Q2_K', 'Llama 3.1 8B (GiB)': '2,95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'En tarjeta de 6 GB': 'Cabe; mayor pérdida' },
          { 'Cuantización': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3,74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'En tarjeta de 6 GB': 'Cabe; menos calidad que Q4' },
          { 'Cuantización': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4,58', 'Qwen3 8B (GB)': '5,03', 'Qwen3 8B + KV 4k (GiB)': '~5,25', 'En tarjeta de 6 GB': 'Cabe (calculado); recomendado' },
          { 'Cuantización': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5,33', 'Qwen3 8B (GB)': '5,85', 'Qwen3 8B + KV 4k (GiB)': '~6,01', 'En tarjeta de 6 GB': 'Justo; solo contexto corto' },
          { 'Cuantización': 'Q6_K', 'Llama 3.1 8B (GiB)': '6,14', 'Qwen3 8B (GB)': '6,73', 'Qwen3 8B + KV 4k (GiB)': '~6,83', 'En tarjeta de 6 GB': 'No cabe' },
          { 'Cuantización': 'Q8_0', 'Llama 3.1 8B (GiB)': '7,95', 'Qwen3 8B (GB)': '8,71', 'Qwen3 8B + KV 4k (GiB)': '~8,67', 'En tarjeta de 6 GB': 'No cabe' },
        ],
      },
      body3: {
        title: 'Lo que cuesta en calidad cada nivel de cuantización',
        content: [
          '**En el README de perplexity de llama.cpp para Llama 3 8B, Q4_K_M tiene una perplejidad un 2,8 % mayor que F16, Q3_K_M un 10,5 % y Q2_K un 56,4 % (cálculo de PromptQuorum a partir de las filas del README).** La tabla muestra las filas del README sin matriz de importancia (wikitext-2, CUDA, RTX 4090). La última columna es un cálculo de PromptQuorum: nivel ÷ F16 − 1. Una perplejidad menor es mejor.',
          'La perplejidad mide cuánto acierta un modelo al predecir texto, no cuánto resuelve tu tarea, y un modelo no representa a todos. La tabla más antigua del README para Llama 2 70B muestra subidas menores (Q4_K_M +1,20 %, Q3_K_M +4,72 %, Q2_K +8,82 %), lo que apunta a que los modelos grandes pierden menos; es otra generación de modelos, así que léelo como tendencia, no como comparación.',
          'IQ4_XS es una opción de 4 bits más pequeña. En las filas del README con matriz de importancia («WT 10m»), Llama 3 8B en IQ4_XS pesa 4,14 GiB con perplejidad 6,460, y en Q4_K_M pesa 4,58 GiB con 6,383: 0,44 GiB menos y un 1,2 % más de perplejidad (calculado). Estas filas dependen de los datos de calibración de la matriz.',
        ],
        columns: ['Cuantización', 'Archivo (GiB)', 'Perplejidad', 'vs F16 (calculado)'],
        rows: [
          { 'Cuantización': 'F16', 'Archivo (GiB)': '14,97', 'Perplejidad': '6,233', 'vs F16 (calculado)': 'base' },
          { 'Cuantización': 'Q8_0', 'Archivo (GiB)': '7,96', 'Perplejidad': '6,234', 'vs F16 (calculado)': '+0,02 %' },
          { 'Cuantización': 'Q6_K', 'Archivo (GiB)': '6,14', 'Perplejidad': '6,253', 'vs F16 (calculado)': '+0,32 %' },
          { 'Cuantización': 'Q5_K_M', 'Archivo (GiB)': '5,33', 'Perplejidad': '6,289', 'vs F16 (calculado)': '+0,89 %' },
          { 'Cuantización': 'Q4_K_M', 'Archivo (GiB)': '4,58', 'Perplejidad': '6,407', 'vs F16 (calculado)': '+2,8 %' },
          { 'Cuantización': 'Q4_K_S', 'Archivo (GiB)': '4,37', 'Perplejidad': '6,501', 'vs F16 (calculado)': '+4,3 %' },
          { 'Cuantización': 'Q3_K_M', 'Archivo (GiB)': '3,74', 'Perplejidad': '6,888', 'vs F16 (calculado)': '+10,5 %' },
          { 'Cuantización': 'Q2_K', 'Archivo (GiB)': '2,96', 'Perplejidad': '9,752', 'vs F16 (calculado)': '+56,4 %' },
        ],
      },
      body2: {
        title: 'Modelos que funcionan con Q4_K_M en 6 GB de VRAM',
        content: [
          'Qwen3 8B es una opción 8B muy utilizada. Su archivo GGUF en Hugging Face en Q4_K_M pesa 5,03 GB, la licencia es Apache-2.0 y la ficha indica 32.768 tokens de contexto nativo (131.072 con YaRN); en 6 GB usarás mucho menos. Ejecútalo con `ollama run qwen3:8b` (la [biblioteca de Ollama](https://ollama.com/library/qwen3:8b) indica 5,2 GB en Q4_K_M).',
          'Llama 3.1 8B tiene el archivo más pequeño: 4,58 GiB en Q4_K_M en la tabla de llama.cpp; la biblioteca de Ollama indica `llama3.1:8b` con 4,9 GB (Q4_K_M), el mismo tamaño en GB decimales. Ambos caben en 6 GB con contexto corto.',
          'Si un modelo de 8B deja poco margen de contexto, hay dos opciones con una memoria parecida, y PromptQuorum no ha medido cuál da mejores respuestas: un modelo más pequeño en un nivel superior o el mismo modelo de 8B en un nivel inferior. Qwen3 4B en Q8_0 es un archivo de 4,28 GB en [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) (unos 3,99 GiB). Tiene las mismas 36 capas, 8 cabezas clave-valor y dimensión de cabeza de 128 que el modelo de 8B, así que una caché de 4k también suma 0,56 GiB: unos 4,55 GiB en total (calculado).',
          'El repositorio propio de Qwen no tiene archivo Q3_K_M. El repositorio de terceros [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) lista Qwen3 8B en Q3_K_M con 4,12 GB, unos 4,40 GiB con caché de 4k (calculado). En Llama 3 8B, Q3_K_M cuesta más calidad que Q4_K_M (tabla anterior); para estos dos modelos Qwen3, prueba ambos con tus propios prompts.',
          '`ollama run phi4-mini` es un modelo 3.8B que la biblioteca de Ollama lista con 2,5 GB. En Q8_0 (8,5 bits por peso en la tabla de llama.cpp), un modelo 3.8B pesaría unos 4,0 GB por cálculo (3,8 × 10⁹ × 8,5 / 8 bytes).',
          'Qwen3.5 es la familia más reciente de modelos pequeños de Qwen (Apache-2.0, entrada de texto e imagen). La [biblioteca de Ollama](https://ollama.com/library/qwen3.5) lista `qwen3.5:4b` con 3,3 GB, que cabe en 6 GB, y `qwen3.5:9b` con 6,6 GB (incluido un proyector de visión de 0,9 GB), que no cabe con espacio para un contexto. Qwen3.5 mezcla capas de atención lineal y de atención completa, así que la fórmula de la caché KV anterior solo vale para sus capas de atención completa; lee la estructura de capas en el config.json del modelo antes de calcular.',
          'Un modelo 14B no cabe entero en 6 GB. Qwen3 14B en Q4_K_M pesa 9 GB ([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)), así que parte se ejecutaría desde la memoria del sistema, que es más lenta. Incluso con la tasa de Q2_K de 3,16 bits por peso de la tabla de llama.cpp, 14,8 mil millones de parámetros necesitan unos 5,8 GB (calculado) antes de cualquier caché KV, y Q2_K tiene la mayor pérdida de calidad. Para que quepa entero en la GPU, usa un modelo más pequeño en Q4_K_M.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre cuantización con 6 GB de VRAM',
        faqs: [
          {
            q: '¿Cómo elijo un nivel de cuantización para un LLM según la VRAM necesaria?',
            a: 'Suma el archivo del modelo, la caché KV para la longitud de contexto que necesitas y algo de margen para el runtime y la pantalla, y toma el nivel más alto que aún quepa. Tamaño del archivo ≈ parámetros × bits por peso ÷ 8; caché KV = 2 × capas × cabezas KV × dimensión de cabeza × tokens × bytes por valor. Para un modelo de 8B en 6 GB, el resultado es Q4_K_M: 5,03 GB más 0,56 GiB a 4k son unos 5,25 GiB (calculado). Comprueba el resultado con `ollama ps`.',
          },
          {
            q: '¿Puedo ejecutar un modelo 14B con 6 GB de VRAM?',
            a: 'No de forma cómoda. Qwen3 14B en Q4_K_M pesa 9 GB (Hugging Face). Q2_K necesitaría unos 5,8 GB solo para los pesos (calculado a 3,16 bits por peso), sin espacio para el contexto y con la mayor pérdida de calidad. Usa un modelo 7B–8B en Q4_K_M.',
          },
          {
            q: '¿Q4_K_M o Q4_K_S para 6 GB de VRAM?',
            a: 'Q4_K_M. En la tabla de llama.cpp para Llama 3.1 8B, Q4_K_S pesa 4,36 GiB y Q4_K_M 4,58 GiB, una diferencia de 0,22 GiB. Q4_K_M ya cabe en 6 GB con contexto de 4k; Q4_K_S solo compensa si necesitas ese último margen de memoria.',
          },
          {
            q: '¿Debo usar Q5_K_M en lugar de Q4_K_M con 6 GB de VRAM?',
            a: 'Solo con contexto corto. Qwen3 8B en Q5_K_M pesa 5,85 GB; con una caché KV de 4k (unos 0,56 GiB, calculado) el total es de unos 6,0 GiB, sin nada para el runtime de CUDA ni la pantalla. A 2k tokens el total es de unos 5,7 GiB. Fija `num_ctx` en 2048 en Ollama y comprueba con `ollama ps` que el modelo sigue al 100% GPU.',
          },
          {
            q: '¿Qué pasa si mi modelo supera los 6 GB de VRAM?',
            a: 'Ollama puede cargar un modelo en parte en la GPU y en parte en la memoria del sistema; `ollama ps` muestra el reparto en la columna PROCESSOR (por ejemplo 48%/52% CPU/GPU, como en las FAQ de Ollama). Las capas que se ejecutan desde la memoria del sistema suelen ralentizar la generación (no medido aquí). Si ves una parte en CPU, elige una cuantización más baja, un modelo más pequeño o un contexto más corto.',
          },
          {
            q: '¿Qué es mejor con 6 GB de VRAM: Qwen3 4B en Q8_0 o Qwen3 8B en Q3_K_M, y cuánta VRAM usan?',
            a: 'Ambos caben. Qwen3 4B en Q8_0 es un archivo de 4,28 GB, unos 4,55 GiB con caché de 4k; Qwen3 8B en Q3_K_M es un archivo de terceros de 4,12 GB (unsloth), unos 4,40 GiB con caché de 4k (todo calculado). PromptQuorum no ha medido ninguno de los dos y no cita en esta página ninguna comparación entre ellos; la tabla de perplexity de llama.cpp solo compara niveles de un mismo modelo (Q8_0 +0,02 %, Q3_K_M +10,5 % en Llama 3 8B). Prueba ambos con tus propios prompts.',
          },
          {
            q: '¿Funciona Qwen3 4B con 6 GB de VRAM, y con qué cuantización?',
            a: 'Según el cálculo, cabe en todos los niveles del repositorio GGUF de Qwen: Q4_K_M pesa 2,50 GB, Q5_K_M 2,89 GB, Q6_K 3,31 GB y Q8_0 4,28 GB. Con una caché KV de 4k de 0,56 GiB (calculado), incluso Q8_0 suma unos 4,55 GiB. La velocidad de generación depende de tu GPU; PromptQuorum no la ha medido.',
          },
          {
            q: '¿Cuál es la diferencia entre Q6_K y Q8_0?',
            a: 'En Llama 3 8B, el README de perplexity de llama.cpp muestra Q6_K en +0,32 % y Q8_0 en +0,02 % sobre F16 (calculado), con archivos de 6,14 y 7,96 GiB. Ninguno de los dos archivos de 8B cabe en 6 GB. En un modelo de 4B caben ambos (Qwen3 4B: Q6_K 3,31 GB, Q8_0 4,28 GB); si la pequeña diferencia de perplejidad se nota en tu tarea, aquí no se ha medido.',
          },
          {
            q: '¿Puedo cuantizar la caché KV para ahorrar VRAM en una tarjeta de 6 GB?',
            a: 'En Ollama, sí. Las preguntas frecuentes de Ollama describen `OLLAMA_KV_CACHE_TYPE`: f16 es el valor por defecto, q8_0 usa cerca de la mitad de la memoria con una pérdida de precisión muy pequeña, y q4_0 cerca de una cuarta parte. Según las preguntas frecuentes de Ollama, la caché cuantizada requiere Flash Attention, que Ollama usa automáticamente cuando el backend y los dispositivos lo admiten; `OLLAMA_FLASH_ATTENTION=1` lo fuerza. Para Qwen3 8B a 4k, la mitad de 0,56 GiB es aproximadamente 0,28 GiB en q8_0 (calculado).',
          },
          {
            q: '¿Cabe Qwen3.5 9B en 6 GB de VRAM?',
            a: 'En Ollama no: la biblioteca lista `qwen3.5:9b` con 6,6 GB (Q4_K_M, texto e imagen, incluido un proyector de visión de 0,9 GB), así que no cabe con espacio para un contexto. Los pesos de texto de terceros de unsloth son menores, con 5,68 GB en Q4_K_M (unos 5,29 GiB) y 4,67 GB en Q3_K_M, pero Q4_K_M deja solo unos 0,7 GiB en una tarjeta de 6 GiB antes de la caché KV y el runtime. Qwen3.5 4B (3,3 GB en Ollama) sí cabe.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Mejor LLM local para 6 GB de VRAM](/es/prompt-bites/best-local-llm-6gb-vram) -- guía para 6 GB de VRAM',
          '[Mejores modelos de Ollama para 4 GB de VRAM](/es/prompt-bites/best-ollama-models-4gb-vram) -- modelos para 4 GB de VRAM',
          '[Q4_K_M vs Q8_0: ¿qué cuantización usar?](/es/prompt-bites/q4-k-m-vs-q8-0) -- comparación de cuantizaciones',
          '[¿Qué es la cuantización Q4_K_M?](/es/prompt-bites/what-is-q4-k-m-quantization) -- explicación de la cuantización',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-ar.webp',
    title: 'أفضل تكميم لـ⁨6 GB VRAM⁩: أي مستوى يتسع؟',
    seoTitle: 'أفضل تكميم لـ⁨6 GB VRAM⁩: كيف تختار المستوى؟',
    metaDescription: 'من المتوقع حسابياً أن يتسع Q4_K_M لنماذج LLM بحجم 8B على 6 GB VRAM: ملف 4.9–5.0 GB مع KV بسياق 4k. Q5_K_M ضيق، و Q6_K و Q8_0 لا يتسعان.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**Q4_K_M هو التكميم الموصى به لنماذج 8B على بطاقة بذاكرة 6 GB: حجم الملفات نحو 4.9–5.0 GB (4.58 GiB في Llama 3.1 8B)، فيُتوقع حسابيًا أن يتسع سياق بطول 4k رمز.** Q5_K_M ضيق، ولا يتسع Q6_K ولا Q8_0.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل مستوى تكميم لـ 6 GB VRAM؟',
        answer: 'Q4_K_M. عند هذا المستوى يبلغ ملف Llama 3.1 8B نحو 4.58 GiB وملف Qwen3 8B نحو 5.03 GB؛ وتضيف ذاكرة KV لسياق 4k رمز في Qwen3 8B نحو 0.56 GiB (محسوبة) ويظل المجموع داخل 6 GB. Q5_K_M ضيق جداً، ولا يتسع Q6_K وما فوقه.',
        bullets: [
          'Llama 3.1 8B عند Q4_K_M: 4.58 GiB؛ وQwen3 8B عند Q4_K_M: 5.03 GB (README الخاص بـ llama.cpp، وHugging Face)',
          'Qwen3 8B عند Q5_K_M: 5.85 GB، ونحو 6.0 GiB مع KV لسياق 4k (محسوب): ضيق جداً',
          'Qwen3 14B عند Q4_K_M: 9 GB: لا يجعله أي مستوى تكميم مريحاً على 6 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'على بطاقة 6 GB استخدم Q4_K_M لنماذج 7B–8B: يبلغ Qwen3 8B نحو 5.03 GB وLlama 3.1 8B نحو 4.58 GiB عند هذا المستوى',
          'قاعدة عملية: يجب أن يبقى ملف النموذج + ذاكرة KV + حِمل التشغيل أقل من VRAM لديك؛ وذاكرة KV لسياق 4k رمز في Qwen3 8B نحو 0.56 GiB (محسوبة، f16)',
          'Q5_K_M (Qwen3 8B: 5.85 GB) مع KV لسياق 4k يبلغ نحو 6.0 GiB (محسوب): ضيق جداً، فاستخدمه مع سياق 2k فقط',
          'Qwen3 14B عند Q4_K_M بحجم 9 GB ولا يتسع بالكامل في 6 GB، فسيعمل جزء منه من ذاكرة النظام الأبطأ؛ ويتسع نموذج أصغر بالكامل، وهل يتفوق على مستوى أدنى من نموذج أكبر يعتمد على مهمتك، لذا اختبر الاثنين',
          'كلفة الجودة في Llama 3 8B (README الخاص بـ perplexity في llama.cpp، الأساس F16، محسوبة): Q8_0 +0.02%، وQ5_K_M +0.89%، وQ4_K_M +2.8%، وQ3_K_M +10.5%، وQ2_K +56.4%',
        ],
      },
      body1: {
        title: 'كيف تختار مستوى التكميم لـ 6 GB VRAM',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M هو أعلى مستوى تكميم شائع يتسع معه ملف نموذج Qwen3 8B مع ذاكرة KV لسياق 4k رمز في 6 GB VRAM حسابيًا.' },
          { type: 'plain-terms', text: 'اختر أعلى مستوى تكميم يظل ملف النموذج مع ذاكرة KV معه داخل VRAM لديك. المستويات الأدنى توفر الذاكرة لكنها تفقد دقة أكبر، والأعلى تحفظ الدقة لكنها تحتاج ذاكرة أكثر.' },
        ],
        content: [
          'اختر أعلى مستوى تكميم يظل ملف النموذج مع ذاكرة KV معه داخل VRAM لديك. المستويات الأدنى (Q2_K وQ3_K_M) توفر الذاكرة لكنها تفقد دقة أكبر، والأعلى (Q6_K وQ8_0) تحفظ دقة أكثر لكنها تحتاج ذاكرة أكثر. يعتمد الجدول على أحجام الملفات من [README الخاص بـ quantize في llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) (Llama 3.1 8B، بوحدة GiB) و[بطاقة نموذج Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Qwen3 8B، بوحدة GB). لا يضم هذا المستودع ملفي Q2_K وQ3_K_M، ولذلك يظهران في الجدول بالرمز n/a.',
          'حساب ذاكرة KV لـ Qwen3 8B: يذكر [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) أن للنموذج 36 طبقة و8 رؤوس مفتاح-قيمة وبُعد رأس 128. بدقة f16 يحتاج كل رمز إلى 2 × 36 × 8 × 128 × 2 بايت = 147,456 بايت، فيحتاج 4,096 رمز إلى نحو 0.56 GiB و8,192 رمز إلى نحو 1.1 GiB. هذا حساب وليس قياساً؛ كما أن بيئة تشغيل CUDA وإخراج الشاشة يستهلكان VRAM أيضاً.',
          'مع Qwen3 8B يترك Q4_K_M نحو 0.75 GiB من بطاقة 6 GiB عند سياق 4k (6 − 4.69 − 0.56). أما Q5_K_M فلا يترك شيئاً عند 4k ونحو 0.3 GiB عند 2k، لذا استخدمه مع سياق قصير فقط. يستخدم Ollama سياقاً افتراضياً بطول 4k على وحدات GPU الأقل من 24 GiB ([وثائق Ollama حول طول السياق](https://docs.ollama.com/context-length))؛ فاضبط `num_ctx` صراحةً عند اختبار Q5_K_M.',
          'لتقدير نموذج غير موجود في الجدول استخدم: حجم الملف ≈ عدد المعاملات × عدد البتات لكل وزن ÷ 8. حساب PromptQuorum لنموذج Qwen3 8B: 8.19 مليار معامل (مكتبة Ollama) × 4.89 بت لكل وزن (جدول llama.cpp، Q4_K_M) ÷ 8 ≈ 5.01 GB، قريب من ملف 5.03 GB على Hugging Face.',
          'قرأت PromptQuorum ملفي README الخاصين بـ quantize وperplexity في llama.cpp وبطاقات النماذج على Hugging Face وصفحات مكتبة Ollama في 22 ديسمبر 2026. قد تتغير أحجام الملفات عند إعادة رفع المستودع، فقارنها بقائمة الملفات الحالية قبل التنزيل.',
        ],
        columns: ['التكميم', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + KV 4k (GiB)', 'على بطاقة 6 GB'],
        rows: [
          { 'التكميم': 'Q2_K', 'Llama 3.1 8B (GiB)': '2.95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'على بطاقة 6 GB': 'يتسع؛ أكبر فقد جودة' },
          { 'التكميم': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3.74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + KV 4k (GiB)': 'n/a', 'على بطاقة 6 GB': 'يتسع؛ أقل جودة من Q4' },
          { 'التكميم': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4.58', 'Qwen3 8B (GB)': '5.03', 'Qwen3 8B + KV 4k (GiB)': '~5.25', 'على بطاقة 6 GB': 'يتسع (محسوب)؛ موصى به' },
          { 'التكميم': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5.33', 'Qwen3 8B (GB)': '5.85', 'Qwen3 8B + KV 4k (GiB)': '~6.01', 'على بطاقة 6 GB': 'ضيق؛ سياق قصير فقط' },
          { 'التكميم': 'Q6_K', 'Llama 3.1 8B (GiB)': '6.14', 'Qwen3 8B (GB)': '6.73', 'Qwen3 8B + KV 4k (GiB)': '~6.83', 'على بطاقة 6 GB': 'لا يتسع' },
          { 'التكميم': 'Q8_0', 'Llama 3.1 8B (GiB)': '7.95', 'Qwen3 8B (GB)': '8.71', 'Qwen3 8B + KV 4k (GiB)': '~8.67', 'على بطاقة 6 GB': 'لا يتسع' },
        ],
      },
      body3: {
        title: 'كلفة الجودة لكل مستوى تكميم',
        content: [
          '**في README الخاص بـ perplexity في llama.cpp لنموذج Llama 3 8B، تزيد حيرة Q4_K_M بنسبة 2.8% عن F16، وحيرة Q3_K_M بنسبة 10.5% وQ2_K بنسبة 56.4% (حساب من PromptQuorum انطلاقاً من صفوف README).** يعرض الجدول صفوف README التي لا تستخدم مصفوفة أهمية (wikitext-2، وCUDA، وRTX 4090). العمود الأخير حساب من PromptQuorum: المستوى ÷ F16 − 1. كلما قلّت الحيرة كان ذلك أفضل.',
          'تقيس الحيرة مدى قدرة النموذج على توقع النص، لا مدى حله لمهمتك، ونموذج واحد لا يمثل كل النماذج. يعرض جدول README الأقدم لنموذج Llama 2 70B زيادات أصغر (Q4_K_M +1.20%، وQ3_K_M +4.72%، وQ2_K +8.82%)، ما يشير إلى أن النماذج الأكبر تفقد أقل؛ لكنه جيل آخر من النماذج، فاقرأه كاتجاه لا كمقارنة.',
          'IQ4_XS خيار 4 بت أصغر. في صفوف README التي تستخدم مصفوفة أهمية ("WT 10m") يبلغ حجم Llama 3 8B عند IQ4_XS نحو 4.14 GiB بحيرة 6.460، وعند Q4_K_M نحو 4.58 GiB بحيرة 6.383: أصغر بـ 0.44 GiB وبحيرة أعلى بنسبة 1.2% (محسوبة). تعتمد هذه الصفوف على بيانات المعايرة المستخدمة للمصفوفة.',
        ],
        columns: ['التكميم', 'الملف (GiB)', 'الحيرة', 'مقابل F16 (محسوب)'],
        rows: [
          { 'التكميم': 'F16', 'الملف (GiB)': '14.97', 'الحيرة': '6.233', 'مقابل F16 (محسوب)': 'الأساس' },
          { 'التكميم': 'Q8_0', 'الملف (GiB)': '7.96', 'الحيرة': '6.234', 'مقابل F16 (محسوب)': '+0.02%' },
          { 'التكميم': 'Q6_K', 'الملف (GiB)': '6.14', 'الحيرة': '6.253', 'مقابل F16 (محسوب)': '+0.32%' },
          { 'التكميم': 'Q5_K_M', 'الملف (GiB)': '5.33', 'الحيرة': '6.289', 'مقابل F16 (محسوب)': '+0.89%' },
          { 'التكميم': 'Q4_K_M', 'الملف (GiB)': '4.58', 'الحيرة': '6.407', 'مقابل F16 (محسوب)': '+2.8%' },
          { 'التكميم': 'Q4_K_S', 'الملف (GiB)': '4.37', 'الحيرة': '6.501', 'مقابل F16 (محسوب)': '+4.3%' },
          { 'التكميم': 'Q3_K_M', 'الملف (GiB)': '3.74', 'الحيرة': '6.888', 'مقابل F16 (محسوب)': '+10.5%' },
          { 'التكميم': 'Q2_K', 'الملف (GiB)': '2.96', 'الحيرة': '9.752', 'مقابل F16 (محسوب)': '+56.4%' },
        ],
      },
      body2: {
        title: 'نماذج تعمل عند Q4_K_M على 6 GB VRAM',
        content: [
          'Qwen3 8B خيار 8B واسع الاستخدام. ملف GGUF الخاص به على Hugging Face عند Q4_K_M بحجم 5.03 GB، ورخصته Apache-2.0، وتذكر بطاقة النموذج سياقاً أصلياً بطول 32,768 رمز (131,072 مع YaRN)؛ وعلى 6 GB ستستخدم أقل بكثير. شغّله بالأمر `ollama run qwen3:8b` (تذكر [مكتبة Ollama](https://ollama.com/library/qwen3:8b) حجم 5.2 GB عند Q4_K_M).',
          'ملف Llama 3.1 8B أصغر: 4.58 GiB عند Q4_K_M في جدول llama.cpp، وتذكر مكتبة Ollama أن `llama3.1:8b` بحجم 4.9 GB (Q4_K_M)، وهو الحجم نفسه بالـ GB العشري. يتسع كلاهما في 6 GB مع سياق قصير.',
          'إذا ترك نموذج 8B هامش سياق قليلاً جداً، فهناك خياران بذاكرة متقاربة، ولم تقس PromptQuorum أيهما يعطي إجابات أفضل: نموذج أصغر بمستوى أعلى، أو نموذج 8B نفسه بمستوى أدنى. يبلغ ملف Qwen3 4B عند Q8_0 نحو 4.28 GB على [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF) (نحو 3.99 GiB). وله الطبقات نفسها (36) ورؤوس المفتاح-القيمة نفسها (8) وبُعد الرأس نفسه (128) كنموذج 8B، فتضيف ذاكرة 4k المقدار نفسه 0.56 GiB: نحو 4.55 GiB في المجموع (محسوب).',
          'لا يضم مستودع Qwen نفسه ملف Q3_K_M. أما مستودع الطرف الثالث [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) فيذكر Qwen3 8B عند Q3_K_M بحجم 4.12 GB، أي نحو 4.40 GiB مع ذاكرة 4k (محسوب). وفي Llama 3 8B يفقد Q3_K_M جودة أكثر من Q4_K_M (الجدول أعلاه)؛ فاختبر هذين النموذجين من Qwen3 بمطالباتك الخاصة.',
          '`ollama run phi4-mini` نموذج بحجم 3.8B تذكره مكتبة Ollama بحجم 2.5 GB. وعند Q8_0 (8.5 بت لكل وزن في جدول llama.cpp) يبلغ حجم نموذج 3.8B نحو 4.0 GB حسابياً (3.8 × 10⁹ × 8.5 / 8 بايت).',
          'Qwen3.5 هي عائلة Qwen الأحدث من النماذج الصغيرة (Apache-2.0، مدخلات نص وصورة). تذكر [مكتبة Ollama](https://ollama.com/library/qwen3.5) أن `qwen3.5:4b` بحجم 3.3 GB ويتسع في 6 GB، وأن `qwen3.5:9b` بحجم 6.6 GB (يشمل مسقطاً بصرياً بحجم 0.9 GB) ولا يتسع مع ترك مساحة للسياق. يمزج Qwen3.5 بين طبقات انتباه خطي وطبقات انتباه كامل، لذا تنطبق معادلة ذاكرة KV أعلاه على طبقات الانتباه الكامل فقط؛ فاقرأ بنية الطبقات في config.json الخاص بالنموذج قبل الحساب.',
          'لا يتسع نموذج 14B بالكامل في 6 GB. حجم Qwen3 14B عند Q4_K_M هو 9 GB ([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF))، لذا سيعمل جزء منه من ذاكرة النظام، وهذا أبطأ. وحتى بمعدل Q2_K البالغ 3.16 بت لكل وزن في جدول llama.cpp تحتاج 14.8 مليار معامل إلى نحو 5.8 GB (محسوب) قبل أي ذاكرة KV، كما أن Q2_K يفقد أكبر قدر من الجودة. لكي يتسع كاملاً في GPU استخدم نموذجاً أصغر عند Q4_K_M.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول التكميم على 6 GB VRAM',
        faqs: [
          {
            q: 'كيف أختار مستوى التكميم لنموذج LLM بحسب متطلبات VRAM؟',
            a: 'اجمع ملف النموذج وذاكرة KV لطول السياق الذي تحتاجه وهامشاً لبيئة التشغيل والشاشة، ثم اختر أعلى مستوى يظل متسعاً. حجم الملف ≈ عدد المعاملات × البتات لكل وزن ÷ 8؛ وذاكرة KV = 2 × الطبقات × رؤوس KV × بُعد الرأس × الرموز × البايتات لكل قيمة. لنموذج 8B على 6 GB تكون النتيجة Q4_K_M: 5.03 GB مع 0.56 GiB عند 4k تساوي نحو 5.25 GiB (محسوب). تحقق من النتيجة بالأمر `ollama ps`.',
          },
          {
            q: 'هل أستطيع تشغيل نموذج 14B على 6 GB VRAM؟',
            a: 'ليس بشكل مريح. حجم Qwen3 14B عند Q4_K_M هو 9 GB (Hugging Face). أما Q2_K فيحتاج نحو 5.8 GB للأوزان وحدها (محسوب بمعدل 3.16 بت لكل وزن)، فلا يبقى مكان للسياق، ويفقد أكبر قدر من الجودة. استخدم نموذج 7B–8B عند Q4_K_M.',
          },
          {
            q: 'هل Q4_K_M أم Q4_K_S أفضل لـ 6 GB VRAM؟',
            a: 'Q4_K_M. في جدول llama.cpp لـ Llama 3.1 8B يبلغ Q4_K_S نحو 4.36 GiB وQ4_K_M نحو 4.58 GiB، أي فرق 0.22 GiB. يتسع Q4_K_M أصلاً في 6 GB مع سياق 4k، فلا يستحق Q4_K_S النظر إلا إذا احتجت هذا الهامش الأخير من الذاكرة.',
          },
          {
            q: 'هل أستخدم Q5_K_M بدل Q4_K_M مع 6 GB VRAM؟',
            a: 'فقط مع سياق قصير. حجم Qwen3 8B عند Q5_K_M هو 5.85 GB؛ ومع KV لسياق 4k (نحو 0.56 GiB، محسوب) يصل المجموع إلى نحو 6.0 GiB، فلا يبقى شيء لبيئة CUDA أو الشاشة. وعند 2k رمز يكون المجموع نحو 5.7 GiB. اضبط `num_ctx` على 2048 في Ollama وتأكد بالأمر `ollama ps` أن النموذج يبقى عند 100% GPU.',
          },
          {
            q: 'ماذا يحدث إذا تجاوز نموذجي 6 GB VRAM؟',
            a: 'يستطيع Ollama تحميل النموذج جزئياً على GPU وجزئياً في ذاكرة النظام، ويعرض `ollama ps` التوزيع في عمود PROCESSOR (مثل 48%/52% CPU/GPU كما في أسئلة Ollama الشائعة). والطبقات التي تعمل من ذاكرة النظام تبطئ التوليد عادةً (لم يُقَس هنا). إذا ظهرت نسبة CPU فاختر تكميماً أدنى أو نموذجاً أصغر أو سياقاً أقصر.',
          },
          {
            q: 'أيهما أفضل على 6 GB VRAM: Qwen3 4B عند Q8_0 أم Qwen3 8B عند Q3_K_M، وكم VRAM يستخدمان؟',
            a: 'كلاهما يتسع. ملف Qwen3 4B عند Q8_0 بحجم 4.28 GB، أي نحو 4.55 GiB مع ذاكرة 4k؛ وملف Qwen3 8B عند Q3_K_M من طرف ثالث (unsloth) بحجم 4.12 GB، أي نحو 4.40 GiB مع ذاكرة 4k (كلها محسوبة). لم تقس PromptQuorum أياً منهما ولا تورد في هذه الصفحة أي مقارنة بينهما؛ فجدول perplexity في llama.cpp لا يقارن إلا مستويات النموذج الواحد (Q8_0 +0.02% وQ3_K_M +10.5% في Llama 3 8B). اختبر الاثنين بمطالباتك الخاصة.',
          },
          {
            q: 'هل يعمل Qwen3 4B على 6 GB VRAM، وبأي تكميم؟',
            a: 'حسابياً يتسع عند كل المستويات في مستودع GGUF الخاص بـ Qwen: Q4_K_M بحجم 2.50 GB، وQ5_K_M بحجم 2.89 GB، وQ6_K بحجم 3.31 GB، وQ8_0 بحجم 4.28 GB. ومع ذاكرة KV لسياق 4k بحجم 0.56 GiB (محسوبة) يبلغ مجموع Q8_0 نحو 4.55 GiB فقط. تعتمد سرعة التوليد على وحدة GPU لديك، ولم تقسها PromptQuorum.',
          },
          {
            q: 'ما الفرق بين Q6_K وQ8_0؟',
            a: 'في Llama 3 8B يعرض README الخاص بـ perplexity في llama.cpp أن Q6_K عند +0.32% وQ8_0 عند +0.02% مقارنة بـ F16 (محسوبة)، بملفين حجمهما 6.14 و7.96 GiB. لا يتسع أي من ملفي 8B في 6 GB. أما في نموذج 4B فيتسع الاثنان (Qwen3 4B: Q6_K بحجم 3.31 GB وQ8_0 بحجم 4.28 GB)؛ وهل يظهر هذا الفارق الصغير في الحيرة في مهمتك لم يُقَس هنا.',
          },
          {
            q: 'هل أستطيع تكميم ذاكرة KV لتوفير VRAM على بطاقة 6 GB؟',
            a: 'نعم في Ollama. تصف أسئلة Ollama الشائعة المتغير `OLLAMA_KV_CACHE_TYPE`: القيمة الافتراضية f16، ويستخدم q8_0 نحو نصف الذاكرة مع فقد دقة صغير جداً، ويستخدم q4_0 نحو الربع. وتذكر أسئلة Ollama الشائعة أن الذاكرة المكمّمة تتطلب Flash Attention، وهو ما يستخدمه Ollama تلقائياً عندما تدعمه الواجهة الخلفية والأجهزة، ويفرضه `OLLAMA_FLASH_ATTENTION=1`. في Qwen3 8B عند 4k يعادل نصف 0.56 GiB نحو 0.28 GiB عند q8_0 (محسوب).',
          },
          {
            q: 'هل يتسع Qwen3.5 9B في 6 GB VRAM؟',
            a: 'ليس في Ollama: تذكر المكتبة أن `qwen3.5:9b` بحجم 6.6 GB (Q4_K_M، نص وصورة، يشمل مسقطاً بصرياً بحجم 0.9 GB)، فلا يتسع مع ترك مساحة للسياق. أما أوزان النص من طرف ثالث (unsloth) فهي أصغر، بحجم 5.68 GB عند Q4_K_M (نحو 5.29 GiB) و4.67 GB عند Q3_K_M، لكن Q4_K_M لا يترك على بطاقة 6 GiB سوى نحو 0.7 GiB قبل ذاكرة KV وبيئة التشغيل. أما Qwen3.5 4B (بحجم 3.3 GB في Ollama) فيتسع.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[أفضل LLM محلي لـ 6 GB VRAM](/ar/prompt-bites/best-local-llm-6gb-vram) -- دليل 6 GB VRAM',
          '[أفضل نماذج Ollama لـ 4 GB VRAM](/ar/prompt-bites/best-ollama-models-4gb-vram) -- نماذج 4 GB VRAM',
          '[Q4_K_M مقابل Q8_0: أي تكميم تستخدم؟](/ar/prompt-bites/q4-k-m-vs-q8-0) -- مقارنة التكميم',
          '[ما هو تكميم Q4_K_M؟](/ar/prompt-bites/what-is-q4-k-m-quantization) -- شرح التكميم',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/best-quantization-6gb-vram-overview-hero-ko.webp',
    title: '6GB VRAM에 최적화된 양자화: 어떤 레벨이 적합한가?',
    seoTitle: '6GB VRAM 양자화 선택: Q4_K_M vs Q5_K_M',
    metaDescription: '6GB VRAM의 8B LLM에는 Q4_K_M이 계산상 들어갈 것으로 보입니다. 4.9~5.0GB 파일과 4k KV 캐시. Q5_K_M은 여유가 없고 Q6_K 이상은 불가합니다.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-22',
    leadAnswerBlock: '**6GB GPU에서 8B 모델에는 Q4_K_M을 권장합니다. 파일은 약 4.9~5.0GB(Llama 3.1 8B는 4.58 GiB)이며 계산상 4k 토큰 컨텍스트도 들어갈 것으로 보입니다.** Q5_K_M은 여유가 없고 Q6_K와 Q8_0은 들어가지 않습니다.',
    targetKeywords: [
      '6GB VRAM 양자화',
      '6GB 그래픽카드 LLM 실행',
      'Q4_K_M 6GB VRAM',
      'Ollama 6GB VRAM 모델',
      '로컬 LLM 양자화 레벨',
    ],
    readTime: '5분 분량',
    quickAnswerTop: {
      ko: {
        question: '6GB VRAM에 가장 적합한 양자화 레벨은 무엇입니까?',
        answer: 'Q4_K_M입니다. 이 레벨에서 Llama 3.1 8B 파일은 4.58 GiB, Qwen3 8B 파일은 5.03GB이며, Qwen3 8B의 4k 토큰 KV 캐시 약 0.56 GiB(계산값)를 더해도 6GB 안에 들어갑니다. Q5_K_M은 여유가 너무 적고 Q6_K 이상은 들어가지 않습니다.',
        bullets: [
          'Q4_K_M에서 Llama 3.1 8B는 4.58 GiB, Qwen3 8B는 5.03GB (llama.cpp README, Hugging Face)',
          'Qwen3 8B의 Q5_K_M은 5.85GB이며 4k KV 캐시를 더하면 약 6.0 GiB(계산값): 여유 부족',
          'Qwen3 14B의 Q4_K_M은 9GB: 어떤 양자화 레벨로도 6GB에서 여유롭지 않습니다',
        ],
        updatedDate: '2026-12',
      },
    },
    schema: {
      inLanguage: 'ko',
      canonicalUrl: 'https://www.promptquorum.com/ko/prompt-bites/best-quantization-6gb-vram',
    },
    breadcrumbSchema: {
      items: [
        { position: 1, name: '홈', url: 'https://www.promptquorum.com/ko' },
        { position: 2, name: '프롬프트 바이트', url: 'https://www.promptquorum.com/ko/prompt-bites' },
        { position: 3, name: '6GB VRAM에 최적화된 양자화', url: 'https://www.promptquorum.com/ko/prompt-bites/best-quantization-6gb-vram' },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '6GB 카드에서는 7B~8B 모델에 Q4_K_M을 사용합니다. 이 레벨에서 Qwen3 8B는 5.03GB, Llama 3.1 8B는 4.58 GiB입니다',
          '기준: 모델 파일 + KV 캐시 + 런타임 오버헤드가 VRAM보다 작아야 합니다. Qwen3 8B의 4k 토큰 KV 캐시는 약 0.56 GiB(계산값, f16)입니다',
          'Q5_K_M(Qwen3 8B: 5.85GB)에 4k KV 캐시를 더하면 약 6.0 GiB(계산값)로 여유가 없으므로 2k 컨텍스트에서만 사용합니다',
          'Qwen3 14B의 Q4_K_M은 9GB로 6GB에 전부 들어가지 않아 일부는 더 느린 시스템 메모리에서 실행됩니다. 더 작은 모델은 전부 들어가며, 더 큰 모델의 낮은 레벨보다 나은지는 작업에 따라 다르므로 둘 다 시험하십시오',
          'Llama 3 8B의 품질 비용(llama.cpp perplexity README, F16 기준, 계산값): Q8_0 +0.02%, Q5_K_M +0.89%, Q4_K_M +2.8%, Q3_K_M +10.5%, Q2_K +56.4%',
        ],
      },
      body1: {
        title: '6GB VRAM에서 양자화 레벨을 고르는 방법',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Q4_K_M은 Qwen3 8B 모델 파일과 4k 토큰 KV 캐시가 6GB VRAM에 계산상 들어가는 가장 높은 일반 양자화 레벨입니다.' },
          { type: 'plain-terms', text: '모델 파일과 KV 캐시의 합이 VRAM에 들어가는 가장 높은 양자화 레벨을 고르십시오. 낮은 레벨은 메모리를 아끼지만 정확도 손실이 크고, 높은 레벨은 정확도를 유지하지만 메모리를 더 사용합니다.' },
        ],
        content: [
          '모델 파일과 KV 캐시의 합이 VRAM에 들어가는 가장 높은 양자화 레벨을 고르십시오. 낮은 레벨(Q2_K, Q3_K_M)은 메모리를 아끼지만 정확도 손실이 크고, 높은 레벨(Q6_K, Q8_0)은 정확도를 더 유지하지만 메모리를 더 사용합니다. 표의 파일 크기는 [llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)(Llama 3.1 8B, GiB)와 [Qwen3-8B-GGUF 모델 카드](https://huggingface.co/Qwen/Qwen3-8B-GGUF)(Qwen3 8B, GB)에서 가져왔습니다. 이 저장소에는 Q2_K와 Q3_K_M 파일이 없어 표에 n/a로 표시했습니다.',
          'Qwen3 8B KV 캐시 계산: [config.json](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json)에는 36개 레이어, 8개 key-value 헤드, 헤드 차원 128이 나와 있습니다. f16에서 토큰 하나는 2 × 36 × 8 × 128 × 2바이트 = 147,456바이트이므로 4,096 토큰은 약 0.56 GiB, 8,192 토큰은 약 1.1 GiB입니다. 이는 계산값이며 측정값이 아닙니다. CUDA 런타임과 화면 출력도 VRAM을 사용합니다.',
          'Qwen3 8B 기준으로 4k 토큰에서 Q4_K_M은 6 GiB 카드의 약 0.75 GiB를 남깁니다(6 − 4.69 − 0.56). Q5_K_M은 4k에서 남는 공간이 없고 2k에서 약 0.3 GiB이므로 짧은 컨텍스트에서만 사용하십시오. Ollama는 24 GiB 미만 GPU에서 기본 컨텍스트를 4k로 사용합니다([Ollama 컨텍스트 길이 문서](https://docs.ollama.com/context-length)). Q5_K_M을 시험할 때는 `num_ctx`를 직접 지정하십시오.',
          '표에 없는 모델은 파일 크기 ≈ 파라미터 수 × 가중치당 비트 수 ÷ 8로 추정할 수 있습니다. PromptQuorum의 Qwen3 8B 계산: 81.9억 파라미터(Ollama 라이브러리) × 4.89비트(llama.cpp 표, Q4_K_M) ÷ 8 ≈ 5.01GB로, Hugging Face의 5.03GB 파일과 가깝습니다.',
          'PromptQuorum은 llama.cpp의 quantize·perplexity README, Hugging Face 모델 카드, Ollama 라이브러리 페이지를 2026년 12월 22일에 읽었습니다. 저장소를 다시 올리면 파일 크기가 바뀔 수 있으므로 다운로드 전에 현재 파일 목록과 비교하십시오.',
        ],
        columns: ['양자화', 'Llama 3.1 8B (GiB)', 'Qwen3 8B (GB)', 'Qwen3 8B + 4k KV (GiB)', '6GB 카드에서'],
        rows: [
          { '양자화': 'Q2_K', 'Llama 3.1 8B (GiB)': '2.95', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', '6GB 카드에서': '들어감; 품질 손실 최대' },
          { '양자화': 'Q3_K_M', 'Llama 3.1 8B (GiB)': '3.74', 'Qwen3 8B (GB)': 'n/a', 'Qwen3 8B + 4k KV (GiB)': 'n/a', '6GB 카드에서': '들어감; Q4보다 낮은 품질' },
          { '양자화': 'Q4_K_M', 'Llama 3.1 8B (GiB)': '4.58', 'Qwen3 8B (GB)': '5.03', 'Qwen3 8B + 4k KV (GiB)': '~5.25', '6GB 카드에서': '계산상 들어감; 권장' },
          { '양자화': 'Q5_K_M', 'Llama 3.1 8B (GiB)': '5.33', 'Qwen3 8B (GB)': '5.85', 'Qwen3 8B + 4k KV (GiB)': '~6.01', '6GB 카드에서': '빠듯함; 짧은 컨텍스트만' },
          { '양자화': 'Q6_K', 'Llama 3.1 8B (GiB)': '6.14', 'Qwen3 8B (GB)': '6.73', 'Qwen3 8B + 4k KV (GiB)': '~6.83', '6GB 카드에서': '들어가지 않음' },
          { '양자화': 'Q8_0', 'Llama 3.1 8B (GiB)': '7.95', 'Qwen3 8B (GB)': '8.71', 'Qwen3 8B + 4k KV (GiB)': '~8.67', '6GB 카드에서': '들어가지 않음' },
        ],
      },
      body3: {
        title: '양자화 레벨별 품질 비용',
        content: [
          '**llama.cpp의 perplexity README에서 Llama 3 8B의 퍼플렉서티는 F16보다 Q4_K_M이 2.8%, Q3_K_M이 10.5%, Q2_K가 56.4% 높습니다(README 행을 바탕으로 PromptQuorum이 계산).** 표는 README에서 중요도 행렬을 쓰지 않은 행(wikitext-2, CUDA, RTX 4090)입니다. 마지막 열은 PromptQuorum의 계산(레벨 ÷ F16 − 1)입니다. 퍼플렉서티는 낮을수록 좋습니다.',
          '퍼플렉서티는 모델이 텍스트를 얼마나 잘 예측하는지를 나타낼 뿐, 사용자의 작업을 얼마나 잘 푸는지를 나타내지 않으며, 한 모델이 모든 모델을 대표하지도 않습니다. README의 오래된 Llama 2 70B 표는 상승 폭이 더 작아(Q4_K_M +1.20%, Q3_K_M +4.72%, Q2_K +8.82%) 큰 모델일수록 손실이 적은 경향을 보여 주지만, 모델 세대가 다르므로 비교가 아닌 경향으로 읽으십시오.',
          'IQ4_XS는 더 작은 4비트 선택지입니다. README에서 중요도 행렬을 쓴("WT 10m") 행을 보면 Llama 3 8B의 IQ4_XS는 4.14 GiB에 퍼플렉서티 6.460, Q4_K_M은 4.58 GiB에 6.383입니다. 0.44 GiB 작고 퍼플렉서티는 1.2% 높습니다(계산값). 이 행들은 행렬 생성에 쓴 보정 데이터에 따라 달라집니다.',
        ],
        columns: ['양자화', '파일 (GiB)', '퍼플렉서티', 'F16 대비(계산값)'],
        rows: [
          { '양자화': 'F16', '파일 (GiB)': '14.97', '퍼플렉서티': '6.233', 'F16 대비(계산값)': '기준' },
          { '양자화': 'Q8_0', '파일 (GiB)': '7.96', '퍼플렉서티': '6.234', 'F16 대비(계산값)': '+0.02%' },
          { '양자화': 'Q6_K', '파일 (GiB)': '6.14', '퍼플렉서티': '6.253', 'F16 대비(계산값)': '+0.32%' },
          { '양자화': 'Q5_K_M', '파일 (GiB)': '5.33', '퍼플렉서티': '6.289', 'F16 대비(계산값)': '+0.89%' },
          { '양자화': 'Q4_K_M', '파일 (GiB)': '4.58', '퍼플렉서티': '6.407', 'F16 대비(계산값)': '+2.8%' },
          { '양자화': 'Q4_K_S', '파일 (GiB)': '4.37', '퍼플렉서티': '6.501', 'F16 대비(계산값)': '+4.3%' },
          { '양자화': 'Q3_K_M', '파일 (GiB)': '3.74', '퍼플렉서티': '6.888', 'F16 대비(계산값)': '+10.5%' },
          { '양자화': 'Q2_K', '파일 (GiB)': '2.96', '퍼플렉서티': '9.752', 'F16 대비(계산값)': '+56.4%' },
        ],
      },
      body2: {
        title: '6GB VRAM에서 Q4_K_M으로 쓸 수 있는 모델',
        content: [
          'Qwen3 8B는 널리 쓰이는 8B 선택지입니다. Hugging Face의 GGUF 파일은 Q4_K_M에서 5.03GB이고 라이선스는 Apache-2.0이며, 모델 카드에는 기본 컨텍스트 32,768 토큰(YaRN 사용 시 131,072)으로 나와 있지만 6GB에서는 훨씬 짧게 사용하게 됩니다. `ollama run qwen3:8b`로 실행합니다([Ollama 라이브러리](https://ollama.com/library/qwen3:8b)에는 Q4_K_M 5.2GB로 표시).',
          'Llama 3.1 8B는 파일이 더 작습니다. llama.cpp 표에서 Q4_K_M은 4.58 GiB이고, Ollama 라이브러리는 `llama3.1:8b`를 4.9GB(Q4_K_M)로 표시하며 십진 GB로는 같은 크기입니다. 둘 다 짧은 컨텍스트라면 6GB에 들어갑니다.',
          '8B 모델이 컨텍스트 여유를 너무 적게 남긴다면 메모리가 비슷한 선택지가 둘 있으며, 어느 쪽이 더 나은 답을 내는지는 PromptQuorum이 측정하지 않았습니다. 더 작은 모델의 높은 레벨이거나, 같은 8B 모델의 낮은 레벨입니다. Qwen3 4B의 Q8_0은 [Hugging Face](https://huggingface.co/Qwen/Qwen3-4B-GGUF)에서 4.28GB 파일(약 3.99 GiB)입니다. 8B 모델과 레이어 36개, 키-값 헤드 8개, 헤드 차원 128이 같아서 4k 캐시도 똑같이 0.56 GiB가 늘어나 합계는 약 4.55 GiB입니다(계산값).',
          'Qwen 공식 저장소에는 Q3_K_M 파일이 없습니다. 서드파티 [unsloth/Qwen3-8B-GGUF](https://huggingface.co/unsloth/Qwen3-8B-GGUF) 저장소는 Qwen3 8B Q3_K_M을 4.12GB로 올려 두었으며, 4k 캐시를 더하면 약 4.40 GiB입니다(계산값). Llama 3 8B에서는 Q3_K_M이 Q4_K_M보다 품질 손실이 큽니다(위 표). 이 두 Qwen3 모델은 자신의 프롬프트로 둘 다 시험하십시오.',
          '`ollama run phi4-mini`는 Ollama 라이브러리에 2.5GB로 올라와 있는 3.8B 모델입니다. Q8_0(llama.cpp 표에서 가중치당 8.5비트)에서는 3.8B 모델이 계산상 약 4.0GB가 됩니다(3.8 × 10⁹ × 8.5 / 8바이트).',
          '한국어 중심이라면 한국어 모델도 선택지입니다. 예로 [LGAI-EXAONE/EXAONE-3.5-2.4B-Instruct-GGUF](https://huggingface.co/LGAI-EXAONE/EXAONE-3.5-2.4B-Instruct-GGUF)(영어·한국어)의 Q8_0은 2.84GB로 6GB에 여유롭게 들어갑니다. 라이선스는 비상업 조건(EXAONE AI Model License Agreement 1.1 - NC)이므로 모델 카드에서 확인하십시오. PromptQuorum은 성능을 측정하지 않았습니다.',
          'Qwen3.5는 Qwen의 최신 소형 모델 계열입니다(Apache-2.0, 텍스트·이미지 입력). [Ollama 라이브러리](https://ollama.com/library/qwen3.5)에서 `qwen3.5:4b`는 3.3GB로 6GB에 들어가고, `qwen3.5:9b`는 6.6GB(0.9GB 비전 프로젝터 포함)로, 컨텍스트 여유를 두고는 들어가지 않습니다. Qwen3.5는 선형 어텐션 레이어와 전체 어텐션 레이어를 섞어 쓰므로 위의 KV 캐시 공식은 전체 어텐션 레이어에만 해당합니다. 계산 전에 모델의 config.json에서 레이어 구성을 확인하십시오.',
          '14B 모델은 6GB에 전부 들어가지 않습니다. Qwen3 14B의 Q4_K_M은 9GB이므로([Hugging Face](https://huggingface.co/Qwen/Qwen3-14B-GGUF)) 일부는 시스템 메모리에서 실행되어 느려집니다. llama.cpp 표의 Q2_K 가중치당 3.16비트로 계산해도 148억 파라미터는 KV 캐시 이전에 약 5.8GB(계산값)가 필요하며, Q2_K는 품질 손실이 가장 큽니다. GPU에 전부 올리려면 더 작은 모델을 Q4_K_M으로 사용하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '6GB VRAM 양자화에 대한 빠른 답변',
        faqs: [
          {
            q: 'VRAM 요구량에 따라 LLM 양자화 레벨을 어떻게 고릅니까?',
            a: '모델 파일, 필요한 컨텍스트 길이의 KV 캐시, 런타임과 화면 출력 여유분을 더한 뒤 들어가는 가장 높은 레벨을 고릅니다. 파일 크기 ≈ 파라미터 수 × 가중치당 비트 수 ÷ 8, KV 캐시 = 2 × 레이어 수 × KV 헤드 수 × 헤드 차원 × 토큰 수 × 값당 바이트 수입니다. 6GB의 8B 모델이라면 Q4_K_M이 나옵니다. 5.03GB에 4k의 0.56 GiB를 더하면 약 5.25 GiB입니다(계산값). 결과는 `ollama ps`로 확인하십시오.',
          },
          {
            q: '6GB VRAM에서 14B 모델을 실행할 수 있습니까?',
            a: '여유롭게는 불가능합니다. Qwen3 14B의 Q4_K_M은 9GB입니다(Hugging Face). Q2_K는 가중치만으로 약 5.8GB(가중치당 3.16비트로 계산)가 필요해 컨텍스트 공간이 없고 품질 손실도 가장 큽니다. 대신 7B~8B 모델을 Q4_K_M으로 사용하십시오.',
          },
          {
            q: '6GB VRAM에는 Q4_K_M과 Q4_K_S 중 무엇이 좋습니까?',
            a: 'Q4_K_M입니다. llama.cpp의 Llama 3.1 8B 표에서 Q4_K_S는 4.36 GiB, Q4_K_M은 4.58 GiB로 차이는 0.22 GiB입니다. Q4_K_M은 4k 컨텍스트에서도 이미 6GB에 들어가므로, 그 정도의 메모리가 꼭 필요할 때만 Q4_K_S를 고려하십시오.',
          },
          {
            q: '6GB VRAM에서 Q4_K_M 대신 Q5_K_M을 써도 됩니까?',
            a: '짧은 컨텍스트에서만 가능합니다. Qwen3 8B의 Q5_K_M은 5.85GB이며 4k KV 캐시(약 0.56 GiB, 계산값)를 더하면 약 6.0 GiB로 CUDA 런타임이나 화면 출력을 위한 공간이 남지 않습니다. 2k 토큰에서는 합계가 약 5.7 GiB입니다. Ollama에서 `num_ctx`를 2048로 설정하고 `ollama ps`로 모델이 100% GPU에 있는지 확인하십시오.',
          },
          {
            q: '모델이 6GB VRAM을 초과하면 어떻게 됩니까?',
            a: 'Ollama는 모델을 GPU와 시스템 메모리에 나누어 로드할 수 있으며, `ollama ps`의 PROCESSOR 열에 배분이 표시됩니다(Ollama FAQ의 예: 48%/52% CPU/GPU). 시스템 메모리에서 실행되는 레이어가 있으면 일반적으로 생성 속도가 느려집니다(여기서는 측정하지 않았습니다). CPU 비율이 보이면 더 낮은 양자화, 더 작은 모델 또는 더 짧은 컨텍스트를 선택하십시오.',
          },
          {
            q: '6GB VRAM에서는 Qwen3 4B Q8_0과 Qwen3 8B Q3_K_M 중 무엇이 낫고, VRAM은 얼마나 씁니까?',
            a: '둘 다 들어갑니다. Qwen3 4B Q8_0은 4.28GB 파일로 4k 캐시를 더하면 약 4.55 GiB이고, Qwen3 8B Q3_K_M은 서드파티(unsloth)의 4.12GB 파일로 4k 캐시를 더하면 약 4.40 GiB입니다(모두 계산값). PromptQuorum은 둘을 측정하지 않았고 이 페이지에서 둘의 비교를 인용하지 않습니다. llama.cpp의 perplexity 표는 한 모델의 레벨끼리만 비교합니다(Llama 3 8B에서 Q8_0 +0.02%, Q3_K_M +10.5%). 자신의 프롬프트로 둘 다 시험하십시오.',
          },
          {
            q: 'Qwen3 4B는 6GB VRAM에서 돌아갑니까? 어떤 양자화로 쓸 수 있습니까?',
            a: '계산상 Qwen의 GGUF 저장소에 있는 모든 레벨에서 들어갑니다. Q4_K_M은 2.50GB, Q5_K_M은 2.89GB, Q6_K는 3.31GB, Q8_0은 4.28GB입니다. 4k KV 캐시 0.56 GiB(계산값)를 더해도 Q8_0은 합계 약 4.55 GiB입니다. 생성 속도는 GPU에 따라 다르며 PromptQuorum은 측정하지 않았습니다.',
          },
          {
            q: 'Q6_K와 Q8_0의 차이는 무엇입니까?',
            a: 'Llama 3 8B에서 llama.cpp의 perplexity README는 F16 대비 Q6_K를 +0.32%, Q8_0을 +0.02%(계산값)로 보여 주며, 파일은 각각 6.14 GiB와 7.96 GiB입니다. 8B 파일은 둘 다 6GB에 들어가지 않습니다. 4B 모델에서는 둘 다 들어갑니다(Qwen3 4B: Q6_K 3.31GB, Q8_0 4.28GB). 이 작은 퍼플렉서티 차이가 작업에서 드러나는지는 여기서 측정하지 않았습니다.',
          },
          {
            q: '6GB 카드에서 VRAM을 아끼려고 KV 캐시를 양자화할 수 있습니까?',
            a: 'Ollama에서는 가능합니다. Ollama FAQ는 `OLLAMA_KV_CACHE_TYPE`을 설명합니다. 기본값은 f16이고, q8_0은 메모리를 약 절반으로 줄이며 정밀도 손실은 아주 작고, q4_0은 약 4분의 1입니다. Ollama FAQ에 따르면 양자화한 캐시에는 Flash Attention이 필요하며, 백엔드와 장치가 지원하면 Ollama가 자동으로 쓰고 `OLLAMA_FLASH_ATTENTION=1`로 강제로 켤 수 있습니다. Qwen3 8B의 4k에서는 0.56 GiB의 절반인 약 0.28 GiB가 q8_0 값입니다(계산값).',
          },
          {
            q: 'Qwen3.5 9B는 6GB VRAM에 들어갑니까?',
            a: 'Ollama에서는 들어가지 않습니다. 라이브러리는 `qwen3.5:9b`를 6.6GB(Q4_K_M, 텍스트·이미지, 0.9GB 비전 프로젝터 포함)로 올려 두었으므로 컨텍스트 여유를 두고는 들어가지 않습니다. 서드파티 unsloth의 텍스트 가중치는 더 작아 Q4_K_M이 5.68GB(약 5.29 GiB), Q3_K_M이 4.67GB이지만, Q4_K_M은 6 GiB 카드에서 KV 캐시와 런타임 전에 약 0.7 GiB만 남깁니다. Qwen3.5 4B(Ollama 3.3GB)는 들어갑니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[6GB VRAM용 최고의 로컬 LLM](/ko/prompt-bites/best-local-llm-6gb-vram) -- 6GB VRAM 가이드',
          '[4GB VRAM용 최고의 Ollama 모델](/ko/prompt-bites/best-ollama-models-4gb-vram) -- 4GB VRAM 모델',
          '[Q4_K_M vs Q8_0: 어떤 양자화를 쓸까?](/ko/prompt-bites/q4-k-m-vs-q8-0) -- 양자화 비교',
          '[Q4_K_M 양자화란?](/ko/prompt-bites/what-is-q4-k-m-quantization) -- 양자화 설명',
        ],
      },
    },
  },
}
