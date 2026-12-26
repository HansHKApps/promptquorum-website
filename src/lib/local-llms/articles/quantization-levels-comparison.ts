// Slug: quantization-levels-comparison

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4 vs Q5 vs Q8: Which Quantization Level Should You Use in 2026?",
    "seoTitle": "Q4 vs Q5 vs Q8 Quantization: Size, Quality, Speed (2026)",
    "intro": "**Q4_K_M is a common starting point: llama.cpp's own table lists it at 4.89 bits per weight and +0.1754 perplexity on Llama-3-8B, while Q8_0 adds only +0.0026 at 8.50 bits.** Quality loss grows quickly below 4 bits (Q2_K: +3.5199), and speed differs by type, so pick the largest type that fits your memory.",
    "metaDescription": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ and MXFP4 compared with llama.cpp's published bits per weight, file sizes and perplexity changes, plus KV cache types.",
    "heroImage": "/images/quantization-levels-comparison-hero-en.webp",
    "publishDate": "2026-04-05",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Q4_K_M is a common starting point: llama.cpp's own table lists it at 4.89 bits per weight and +0.1754 perplexity on Llama-3-8B, while Q8_0 adds only +0.0026 at 8.50 bits.** Quality loss grows quickly below 4 bits (Q2_K: +3.5199), and speed differs by type, so pick the largest type that fits your memory.",
    "audience": "Developers familiar with Ollama or LM Studio optimizing local LLM workflows",
    "readTime": "8 min read",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "What is LLM Quantization?",
        "anchor": "#featured-snippet"
      },
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Quick Facts",
        "anchor": "#quick-facts"
      },
      {
        "label": "Quantization Types Compared",
        "anchor": "#levels"
      },
      {
        "label": "Does Quantization Change Speed?",
        "anchor": "#speed"
      },
      {
        "label": "How to Choose a Level",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ, MXFP4 and NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "KV Cache Quantization",
        "anchor": "#kv-cache"
      },
      {
        "label": "Common Misconceptions",
        "anchor": "#misconceptions"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "What is LLM Quantization?",
        "content": "LLM quantization stores a model's weights in fewer bits per weight, which shrinks the file and the memory it needs at some cost in accuracy.",
        "items": [
          "**Q4_0, Q8_0:** simple block formats; the number is the nominal bit width.",
          "**Q3_K_M, Q4_K_M, Q5_K_M, Q6_K:** K-quants, mixed-precision schemes; S, M and L mark small, medium and large variants.",
          "**IQ4_XS, IQ3_M, IQ2_S:** i-quants, non-linear formats built for fewer bits per weight; an importance matrix (imatrix) can reduce their accuracy loss.",
          "**MXFP4, NVFP4:** 4-bit floating-point formats that llama.cpp lists as file types (MXFP4_MOE, NVFP4)."
        ],
        "note": "For memory-limited machines, Q4_K_M is our suggested starting point."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "Key Takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "In llama.cpp's published figures, Q4_K_M costs +0.1754 perplexity on Llama-3-8B at 4.89 bits per weight, Q8_0 costs +0.0026 at 8.50 bits, and Q2_K costs +3.5199, so a sensible rule is to take the largest level that fits in your memory with room for context."
          },
          {
            "type": "plain-terms",
            "text": "Quantization shrinks a model so it fits in less memory, like compressing a photo. A 4-bit version is much smaller than the original with a small measured quality change on the test model; going down to 2 bits costs far more quality. Perplexity is a text-prediction score, so test your own task before you settle."
          }
        ],
        "items": [
          "**Q4_K_M:** 4.89 bits per weight, 4.58 GiB for Llama 3.1 8B, +0.1754 perplexity (llama.cpp).",
          "**Q5_K_M and Q6_K:** +0.0569 and +0.0217 perplexity at 5.70 and 6.56 bits per weight.",
          "**Q8_0:** 8.50 bits per weight, +0.0026 perplexity; the file is about 1.7 times the size of Q4_K_M.",
          "**Q3_K_M (4.00 bits per weight) and lower:** Q3_K_M adds +0.6569 and Q2_K adds +3.5199 perplexity on the same test model.",
          "**Speed differs:** in llama.cpp's table, text generation ranges from 29.17 tokens per second (F16) to 79.85 (Q2_K) on one unnamed setup.",
          "**Different test models:** sizes come from Llama 3.1 8B and perplexity from Llama-3-8B; do not read them as one experiment.",
          "**Our calculation:** Llama 3.1 70B at Q4_K_M is 43.1 GB versus 280.9 GB at full size, about 85% smaller."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Quick Facts",
        "items": [
          "**Q4_K_M:** 4.89 bits per weight, 4.58 GiB (Llama 3.1 8B), +0.1754 perplexity (Llama-3-8B).",
          "**Q8_0:** 8.50 bits per weight, 7.95 GiB, +0.0026 perplexity.",
          "**Q2_K:** 3.16 bits per weight, 2.95 GiB, +3.5199 perplexity.",
          "**70B example:** 43.1 GB at Q4_K_M versus 280.9 GB original (llama.cpp README, Llama 3.1).",
          "**K/V cache:** Ollama default is f16; q8_0 uses about half the memory and q4_0 about a quarter."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "Quantization Types Compared",
        "rows": [
          {
            "Type": "Q2_K",
            "Bits/weight": "3.16",
            "Size (GiB)": "2.95",
            "Perplexity change": "+3.5199",
            "Tokens/s": "79.85"
          },
          {
            "Type": "Q3_K_M",
            "Bits/weight": "4.00",
            "Size (GiB)": "3.74",
            "Perplexity change": "+0.6569",
            "Tokens/s": "71.68"
          },
          {
            "Type": "IQ4_XS",
            "Bits/weight": "4.46",
            "Size (GiB)": "4.17",
            "Perplexity change": "—",
            "Tokens/s": "77.51"
          },
          {
            "Type": "Q4_K_M",
            "Bits/weight": "4.89",
            "Size (GiB)": "4.58",
            "Perplexity change": "+0.1754",
            "Tokens/s": "71.93"
          },
          {
            "Type": "Q5_K_M",
            "Bits/weight": "5.70",
            "Size (GiB)": "5.33",
            "Perplexity change": "+0.0569",
            "Tokens/s": "67.23"
          },
          {
            "Type": "Q6_K",
            "Bits/weight": "6.56",
            "Size (GiB)": "6.14",
            "Perplexity change": "+0.0217",
            "Tokens/s": "58.67"
          },
          {
            "Type": "Q8_0",
            "Bits/weight": "8.50",
            "Size (GiB)": "7.95",
            "Perplexity change": "+0.0026",
            "Tokens/s": "50.93"
          },
          {
            "Type": "F16",
            "Bits/weight": "16.00",
            "Size (GiB)": "14.96",
            "Perplexity change": "ref.",
            "Tokens/s": "29.17"
          }
        ],
        "columns": [
          "Type",
          "Bits/weight",
          "Size (GiB)",
          "Perplexity change",
          "Tokens/s"
        ],
        "note": "Bits per weight, size and tokens per second: llama.cpp quantize README, Llama 3.1 8B (text generation at 128 tokens; the README does not name the hardware). Perplexity change: quantize.cpp notes for Llama-3-8B; \"—\" = no figure listed, \"ref.\" = reference format (F16 is listed against Mistral-7B). Lower perplexity change is closer to the original."
      },
      "speed": {
        "id": "speed",
        "title": "Does Quantization Change Speed?",
        "items": [
          "**Yes, in llama.cpp's table:** text generation falls from 79.85 tokens per second (Q2_K) to 71.93 (Q4_K_M), 50.93 (Q8_0) and 29.17 (F16) on the README's setup, which it does not describe.",
          "**Prompt processing is flatter:** the same table lists 709 to 923 tokens per second at 512 tokens across all types.",
          "**Our reading:** generating each token reads the weights from memory, so smaller files tend to generate faster. The order is not strict: Q3_K_L (69.38) is slower than Q4_K_S (76.71), so the kernel for each type matters.",
          "**Your hardware will differ.** Treat these as one reference run, not a promise."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "How to Choose a Level",
        "items": [
          "**Step 1, fit in memory:** file size is roughly parameters times bits per weight divided by 8 (our calculation). For 8B parameters at Q4_K_M that is about 4.6 GiB (4.9 GB), close to the 4.58 GiB in the table.",
          "**Step 2, leave room for context:** the K/V cache and runtime need memory on top of the file.",
          "**Step 3, take the largest type that fits:** from Q4_K_M upward, each step costs more memory and lowers the perplexity change (Q5_K_M +0.0569, Q6_K +0.0217, Q8_0 +0.0026).",
          "**Step 4, avoid Q3_K_M (4.00 bits per weight) and lower unless forced:** Q3_K_M and Q2_K show much larger changes on the test model. A larger model at lower bits may still beat a smaller one at higher bits, so test both on your task.",
          "**Step 5, test your own task:** perplexity measures text prediction, not coding, math or tool use."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ, MXFP4 and NVFP4",
        "items": [
          "**IQ types:** llama.cpp lists IQ1 to IQ4 variants. In the README table IQ4_XS is 4.46 bits per weight at 4.17 GiB, between Q3_K_M and Q4_K_M in size; it lists no perplexity figure for it, so we give none.",
          "**MXFP4:** gpt-oss was released with its mixture-of-experts weights in MXFP4 at 4.25 bits per parameter, per the Ollama library page; llama.cpp lists an MXFP4_MOE file type for such models.",
          "**NVFP4:** llama.cpp lists an NVFP4 file type, and Ollama offers nvfp4 and mxfp8 tags for qwen3.6. We found no published perplexity or speed figures for them, so we give none.",
          "**Hardware support varies.** Check the model publisher and your runtime before choosing these formats."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "KV Cache Quantization",
        "items": [
          "**Separate setting:** weight quantization (the file you download) and K/V cache quantization (memory used for context) are independent.",
          "**Ollama:** `OLLAMA_KV_CACHE_TYPE` accepts f16 (default), q8_0 (about half the memory of f16, \"a very small loss in precision\") and q4_0 (about a quarter, \"small-medium loss\" that may be more noticeable at larger contexts), per the Ollama FAQ. It needs Flash Attention and applies to all models.",
          "**llama.cpp:** `--cache-type-k` and `--cache-type-v` accept f32, f16, bf16, f8_e4m3, q8_0, q4_0, q4_1, iq4_nl, q5_0 and q5_1; the default is f16.",
          "**Model dependence:** Ollama notes the effect depends on the model and task, and models with a high GQA count (for example Qwen2) may be affected more."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "Common Misconceptions",
        "items": [
          "\"Quantization does not change speed.\" In llama.cpp's table, text generation speed differs across types on the same setup.",
          "\"4-bit is always fine.\" The measured change on Llama-3-8B is small for Q4_K_M, but it is one model and one metric; check your own task.",
          "\"Q8 is needed for safety.\" Q8_0 adds +0.0026 perplexity there, but it needs about 1.7 times the memory of Q4_K_M.",
          "\"A quantized file can be restored.\" Quantization discards information; converting back to F16 does not recover it.",
          "\"The file size is the memory you need.\" Context (K/V cache) and the runtime add to it."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What is LLM quantization?",
            "a": "Quantization stores a model's weights in fewer bits, which reduces file size and memory use at some cost in accuracy. Speed can change too, depending on the type and hardware."
          },
          {
            "q": "Which quantization level should I use?",
            "a": "Take the largest type that fits your memory with room for context. Q4_K_M is our suggested starting point: llama.cpp lists it at 4.89 bits per weight and +0.1754 perplexity on Llama-3-8B."
          },
          {
            "q": "Does quantization reduce accuracy?",
            "a": "Yes. In llama.cpp's notes for Llama-3-8B the perplexity change is +0.0026 for Q8_0, +0.0217 for Q6_K, +0.0569 for Q5_K_M, +0.1754 for Q4_K_M, +0.6569 for Q3_K_M and +3.5199 for Q2_K. Other models and tasks can differ."
          },
          {
            "q": "Q4 or Q5: which is better?",
            "a": "Q5_K_M has the lower perplexity change (+0.0569 versus +0.1754) and a larger file (5.33 versus 4.58 GiB for Llama 3.1 8B). If it fits with room for context, it is the closer match to the original; if not, use Q4_K_M."
          },
          {
            "q": "Is Q8 worth it?",
            "a": "Q8_0 is the closest to the original in the table (+0.0026) at 7.95 GiB versus 4.58 GiB for Q4_K_M. It is worth it only if you have the memory to spare and your task shows a difference."
          },
          {
            "q": "Should I use Q4 or Q8 for coding?",
            "a": "We have no coding-specific measurement. The published figures are perplexity, a text-prediction score, so run your own coding task at both levels and compare."
          },
          {
            "q": "Is there a Q6 or Q7?",
            "a": "Q6_K is a standard type (6.56 bits per weight, 6.14 GiB for Llama 3.1 8B). llama.cpp does not list a Q7 type; the next step up is Q8_0."
          },
          {
            "q": "What do IQ, MXFP4 and NVFP4 mean?",
            "a": "IQ types are i-quants, non-linear formats for low bit widths. MXFP4 and NVFP4 are 4-bit floating-point formats that llama.cpp lists as file types. We give no quality or speed figures for them because we found none published."
          },
          {
            "q": "Does quantization affect context length?",
            "a": "No. Quantization changes the weights, not the maximum context a model supports. The K/V cache that holds the context uses extra memory and can be quantized separately."
          },
          {
            "q": "Can I restore a Q4 model to full precision?",
            "a": "No. Quantization discards information, so converting a quantized file back to F16 does not recover the original weights. llama-quantize also warns that requantizing already quantized tensors can severely reduce quality."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- Bits per weight, sizes, speeds and the 70B memory example (retrieved 2026-12-11).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- Type list and perplexity notes at Llama-3-8B (retrieved 2026-12-11).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- File types including MXFP4_MOE and NVFP4 (retrieved 2026-12-11).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- Latest release b13171, published 2026-12-11.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- KV cache type options (retrieved 2026-12-11).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- OLLAMA_KV_CACHE_TYPE values and notes (retrieved 2026-12-11).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- MXFP4 at 4.25 bits per parameter (retrieved 2026-12-11).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- nvfp4 and mxfp8 tags (retrieved 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, released 2026-12-05."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4 vs Q5 vs Q8: Which Quantization Level Should You Use in 2026?",
      "description": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ and MXFP4 compared with llama.cpp's published bits per weight, file sizes and perplexity changes, plus KV cache types.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/local-llms/quantization-levels-comparison",
      "inLanguage": "en",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is LLM quantization?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Quantization stores a model's weights in fewer bits, which reduces file size and memory use at some cost in accuracy. Speed can change too, depending on the type and hardware."
          }
        },
        {
          "@type": "Question",
          "name": "Which quantization level should I use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Take the largest type that fits your memory with room for context. Q4_K_M is our suggested starting point: llama.cpp lists it at 4.89 bits per weight and +0.1754 perplexity on Llama-3-8B."
          }
        },
        {
          "@type": "Question",
          "name": "Does quantization reduce accuracy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. In llama.cpp's notes for Llama-3-8B the perplexity change is +0.0026 for Q8_0, +0.0217 for Q6_K, +0.0569 for Q5_K_M, +0.1754 for Q4_K_M, +0.6569 for Q3_K_M and +3.5199 for Q2_K. Other models and tasks can differ."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 or Q5: which is better?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_M has the lower perplexity change (+0.0569 versus +0.1754) and a larger file (5.33 versus 4.58 GiB for Llama 3.1 8B). If it fits with room for context, it is the closer match to the original; if not, use Q4_K_M."
          }
        },
        {
          "@type": "Question",
          "name": "Is Q8 worth it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0 is the closest to the original in the table (+0.0026) at 7.95 GiB versus 4.58 GiB for Q4_K_M. It is worth it only if you have the memory to spare and your task shows a difference."
          }
        },
        {
          "@type": "Question",
          "name": "Should I use Q4 or Q8 for coding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We have no coding-specific measurement. The published figures are perplexity, a text-prediction score, so run your own coding task at both levels and compare."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a Q6 or Q7?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K is a standard type (6.56 bits per weight, 6.14 GiB for Llama 3.1 8B). llama.cpp does not list a Q7 type; the next step up is Q8_0."
          }
        },
        {
          "@type": "Question",
          "name": "What do IQ, MXFP4 and NVFP4 mean?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IQ types are i-quants, non-linear formats for low bit widths. MXFP4 and NVFP4 are 4-bit floating-point formats that llama.cpp lists as file types. We give no quality or speed figures for them because we found none published."
          }
        },
        {
          "@type": "Question",
          "name": "Does quantization affect context length?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Quantization changes the weights, not the maximum context a model supports. The K/V cache that holds the context uses extra memory and can be quantized separately."
          }
        },
        {
          "@type": "Question",
          "name": "Can I restore a Q4 model to full precision?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Quantization discards information, so converting a quantized file back to F16 does not recover the original weights. llama-quantize also warns that requantizing already quantized tensors can severely reduce quality."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "llama.cpp quantization types compared",
      "inLanguage": "en",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16 bits per weight, 2.95 GiB (Llama 3.1 8B), perplexity change +3.5199 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00 bits per weight, 3.74 GiB (Llama 3.1 8B), perplexity change +0.6569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46 bits per weight, 4.17 GiB (Llama 3.1 8B), perplexity change — (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89 bits per weight, 4.58 GiB (Llama 3.1 8B), perplexity change +0.1754 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70 bits per weight, 5.33 GiB (Llama 3.1 8B), perplexity change +0.0569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56 bits per weight, 6.14 GiB (Llama 3.1 8B), perplexity change +0.0217 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50 bits per weight, 7.95 GiB (Llama 3.1 8B), perplexity change +0.0026 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00 bits per weight, 14.96 GiB (Llama 3.1 8B), perplexity change ref."
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4 vs Q5 vs Q8: ¿qué nivel de cuantización usar en 2026?",
    "seoTitle": "Cuantización Q4 vs Q5 vs Q8: tamaño, calidad, velocidad (2026)",
    "intro": "**Q4_K_M es un punto de partida habitual: la propia tabla de llama.cpp lo lista con 4.89 bits por peso y +0.1754 de perplejidad en Llama-3-8B, mientras que Q8_0 solo añade +0.0026 con 8.50 bits.** La pérdida de calidad crece rápido por debajo de 4 bits (Q2_K: +3.5199) y la velocidad cambia según el tipo, así que elige el tipo más grande que quepa en tu memoria.",
    "metaDescription": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ y MXFP4 comparados con los bits por peso, tamaños de archivo y cambios de perplejidad publicados por llama.cpp, más tipos de caché KV.",
    "heroImage": "/images/quantization-levels-comparison-hero-es.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_M es un punto de partida habitual: la propia tabla de llama.cpp lo lista con 4.89 bits por peso y +0.1754 de perplejidad en Llama-3-8B, mientras que Q8_0 solo añade +0.0026 con 8.50 bits.** La pérdida de calidad crece rápido por debajo de 4 bits (Q2_K: +3.5199) y la velocidad cambia según el tipo, así que elige el tipo más grande que quepa en tu memoria.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "¿Qué es la cuantización de LLM?",
        "anchor": "#featured-snippet"
      },
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Datos rápidos",
        "anchor": "#quick-facts"
      },
      {
        "label": "Tipos de cuantización comparados",
        "anchor": "#levels"
      },
      {
        "label": "¿La cuantización cambia la velocidad?",
        "anchor": "#speed"
      },
      {
        "label": "Cómo elegir un nivel",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ, MXFP4 y NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "Cuantización de la caché KV",
        "anchor": "#kv-cache"
      },
      {
        "label": "Ideas erróneas comunes",
        "anchor": "#misconceptions"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "#faq"
      },
      {
        "label": "Fuentes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "¿Qué es la cuantización de LLM?",
        "content": "La cuantización de un LLM guarda los pesos del modelo con menos bits por peso, lo que reduce el tamaño del archivo y la memoria necesaria a cambio de algo de precisión.",
        "items": [
          "**Q4_0, Q8_0:** formatos de bloque simples; el número es el ancho de bits nominal.",
          "**Q3_K_M, Q4_K_M, Q5_K_M, Q6_K:** K-quants, esquemas de precisión mixta; S, M y L indican variantes pequeña, mediana y grande.",
          "**IQ4_XS, IQ3_M, IQ2_S:** i-quants, formatos no lineales pensados para menos bits por peso; una matriz de importancia (imatrix) puede reducir su pérdida de precisión.",
          "**MXFP4, NVFP4:** formatos de coma flotante de 4 bits que llama.cpp lista como tipos de archivo (MXFP4_MOE, NVFP4)."
        ],
        "note": "Para equipos con poca memoria, Q4_K_M es nuestro punto de partida sugerido."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Según las cifras publicadas por llama.cpp, Q4_K_M cuesta +0.1754 de perplejidad en Llama-3-8B con 4.89 bits por peso, Q8_0 +0.0026 con 8.50 bits y Q2_K +3.5199; por eso una regla razonable es elegir el nivel más grande que quepa en tu memoria con espacio para el contexto."
          },
          {
            "type": "plain-terms",
            "text": "La cuantización reduce un modelo para que quepa en menos memoria, como comprimir una foto. Una versión de 4 bits es mucho más pequeña que el original, con un cambio de calidad pequeño medido en el modelo de prueba; con 2 bits se pierde mucha más calidad. La perplejidad mide la predicción de texto, así que prueba tu propia tarea."
          }
        ],
        "items": [
          "**Q4_K_M:** 4.89 bits por peso, 4.58 GiB para Llama 3.1 8B, +0.1754 de perplejidad (llama.cpp).",
          "**Q5_K_M y Q6_K:** +0.0569 y +0.0217 de perplejidad con 5.70 y 6.56 bits por peso.",
          "**Q8_0:** 8.50 bits por peso, +0.0026 de perplejidad; el archivo ocupa unas 1,7 veces lo que Q4_K_M.",
          "**Q3_K_M (4.00 bits por peso) y niveles inferiores:** Q3_K_M añade +0.6569 y Q2_K +3.5199 de perplejidad en el mismo modelo de prueba.",
          "**La velocidad cambia:** en la tabla de llama.cpp, la generación de texto va de 29.17 tokens por segundo (F16) a 79.85 (Q2_K) en una configuración sin nombrar.",
          "**Modelos de prueba distintos:** los tamaños vienen de Llama 3.1 8B y la perplejidad de Llama-3-8B; no los leas como un solo experimento.",
          "**Nuestro cálculo:** Llama 3.1 70B en Q4_K_M ocupa 43.1 GB frente a 280.9 GB a tamaño completo, un 85 % menos."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Datos rápidos",
        "items": [
          "**Q4_K_M:** 4.89 bits por peso, 4.58 GiB (Llama 3.1 8B), +0.1754 de perplejidad (Llama-3-8B).",
          "**Q8_0:** 8.50 bits por peso, 7.95 GiB, +0.0026 de perplejidad.",
          "**Q2_K:** 3.16 bits por peso, 2.95 GiB, +3.5199 de perplejidad.",
          "**Ejemplo de 70B:** 43.1 GB en Q4_K_M frente a 280.9 GB originales (README de llama.cpp, Llama 3.1).",
          "**Caché K/V:** Ollama usa f16 por defecto; q8_0 usa cerca de la mitad de memoria y q4_0 cerca de un cuarto."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "Tipos de cuantización comparados",
        "rows": [
          {
            "Tipo": "Q2_K",
            "Bits/peso": "3.16",
            "Tamaño (GiB)": "2.95",
            "Cambio de perplejidad": "+3.5199",
            "Tokens/s": "79.85"
          },
          {
            "Tipo": "Q3_K_M",
            "Bits/peso": "4.00",
            "Tamaño (GiB)": "3.74",
            "Cambio de perplejidad": "+0.6569",
            "Tokens/s": "71.68"
          },
          {
            "Tipo": "IQ4_XS",
            "Bits/peso": "4.46",
            "Tamaño (GiB)": "4.17",
            "Cambio de perplejidad": "—",
            "Tokens/s": "77.51"
          },
          {
            "Tipo": "Q4_K_M",
            "Bits/peso": "4.89",
            "Tamaño (GiB)": "4.58",
            "Cambio de perplejidad": "+0.1754",
            "Tokens/s": "71.93"
          },
          {
            "Tipo": "Q5_K_M",
            "Bits/peso": "5.70",
            "Tamaño (GiB)": "5.33",
            "Cambio de perplejidad": "+0.0569",
            "Tokens/s": "67.23"
          },
          {
            "Tipo": "Q6_K",
            "Bits/peso": "6.56",
            "Tamaño (GiB)": "6.14",
            "Cambio de perplejidad": "+0.0217",
            "Tokens/s": "58.67"
          },
          {
            "Tipo": "Q8_0",
            "Bits/peso": "8.50",
            "Tamaño (GiB)": "7.95",
            "Cambio de perplejidad": "+0.0026",
            "Tokens/s": "50.93"
          },
          {
            "Tipo": "F16",
            "Bits/peso": "16.00",
            "Tamaño (GiB)": "14.96",
            "Cambio de perplejidad": "ref.",
            "Tokens/s": "29.17"
          }
        ],
        "columns": [
          "Tipo",
          "Bits/peso",
          "Tamaño (GiB)",
          "Cambio de perplejidad",
          "Tokens/s"
        ],
        "note": "Bits por peso, tamaño y tokens por segundo: README de llama.cpp quantize, Llama 3.1 8B (generación de texto a 128 tokens; el README no nombra el hardware). Cambio de perplejidad: notas de quantize.cpp para Llama-3-8B; «—» = sin cifra, «ref.» = formato de referencia (F16 figura frente a Mistral-7B). Cuanto menor el cambio, más cerca del original."
      },
      "speed": {
        "id": "speed",
        "title": "¿La cuantización cambia la velocidad?",
        "items": [
          "**Sí, en la tabla de llama.cpp:** la generación de texto baja de 79.85 tokens por segundo (Q2_K) a 71.93 (Q4_K_M), 50.93 (Q8_0) y 29.17 (F16) en la configuración del README, que no describe.",
          "**El procesamiento del prompt varía menos:** la misma tabla indica de 709 a 923 tokens por segundo a 512 tokens en todos los tipos.",
          "**Nuestra lectura:** generar cada token lee los pesos de la memoria, así que los archivos pequeños tienden a generar más rápido. El orden no es estricto: Q3_K_L (69.38) es más lento que Q4_K_S (76.71), así que importa el kernel de cada tipo.",
          "**Tu hardware será distinto.** Tómalo como una ejecución de referencia, no como una promesa."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "Cómo elegir un nivel",
        "items": [
          "**Paso 1, que quepa en memoria:** el tamaño del archivo es aproximadamente parámetros por bits por peso dividido entre 8 (nuestro cálculo). Para 8B parámetros en Q4_K_M son unos 4.6 GiB (4.9 GB), cerca de los 4.58 GiB de la tabla.",
          "**Paso 2, deja espacio para el contexto:** la caché K/V y el entorno de ejecución necesitan memoria además del archivo.",
          "**Paso 3, toma el tipo más grande que quepa:** de Q4_K_M hacia arriba, cada paso cuesta más memoria y reduce el cambio de perplejidad (Q5_K_M +0.0569, Q6_K +0.0217, Q8_0 +0.0026).",
          "**Paso 4, evita Q3_K_M (4.00 bits por peso) y niveles inferiores salvo necesidad:** Q3_K_M y Q2_K muestran cambios mucho mayores en el modelo de prueba. Un modelo mayor con menos bits quizá aún supere a uno menor con más bits, así que prueba ambos en tu tarea.",
          "**Paso 5, prueba tu propia tarea:** la perplejidad mide la predicción de texto, no programación, matemáticas ni uso de herramientas."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ, MXFP4 y NVFP4",
        "items": [
          "**Tipos IQ:** llama.cpp lista variantes de IQ1 a IQ4. En la tabla del README, IQ4_XS tiene 4.46 bits por peso y 4.17 GiB, entre Q3_K_M y Q4_K_M en tamaño; no lista cifra de perplejidad para él, así que no damos ninguna.",
          "**MXFP4:** gpt-oss se publicó con sus pesos de mezcla de expertos en MXFP4 a 4.25 bits por parámetro, según la página de Ollama; llama.cpp lista un tipo de archivo MXFP4_MOE para esos modelos.",
          "**NVFP4:** llama.cpp lista un tipo de archivo NVFP4 y Ollama ofrece etiquetas nvfp4 y mxfp8 para qwen3.6. No encontramos cifras publicadas de perplejidad ni velocidad para ellos, así que no damos ninguna.",
          "**El soporte de hardware varía.** Consulta al publicador del modelo y a tu entorno antes de elegir estos formatos."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "Cuantización de la caché KV",
        "items": [
          "**Ajuste independiente:** la cuantización de pesos (el archivo que descargas) y la de la caché K/V (la memoria del contexto) son independientes.",
          "**Ollama:** según las FAQ de Ollama, `OLLAMA_KV_CACHE_TYPE` acepta f16 (por defecto), q8_0 (cerca de la mitad de memoria que f16, «a very small loss in precision») y q4_0 (cerca de un cuarto, «small-medium loss», que puede notarse más con contextos grandes). Requiere Flash Attention y se aplica a todos los modelos.",
          "**llama.cpp:** `--cache-type-k` y `--cache-type-v` aceptan f32, f16, bf16, f8_e4m3, q8_0, q4_0, q4_1, iq4_nl, q5_0 y q5_1; el valor por defecto es f16.",
          "**Depende del modelo:** Ollama indica que el efecto depende del modelo y la tarea, y que los modelos con un recuento GQA alto (por ejemplo Qwen2) pueden verse más afectados."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "Ideas erróneas comunes",
        "items": [
          "«La cuantización no cambia la velocidad.» En la tabla de llama.cpp, la velocidad de generación difiere según el tipo en la misma configuración.",
          "«4 bits siempre basta.» El cambio medido en Llama-3-8B es pequeño para Q4_K_M, pero es un modelo y una métrica; comprueba tu propia tarea.",
          "«Hace falta Q8 por seguridad.» Q8_0 añade +0.0026 de perplejidad allí, pero necesita unas 1,7 veces la memoria de Q4_K_M.",
          "«Un archivo cuantizado se puede restaurar.» La cuantización descarta información; reconvertir a F16 no la recupera.",
          "«El tamaño del archivo es la memoria que necesito.» El contexto (caché K/V) y el entorno se suman."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué es la cuantización de LLM?",
            "a": "La cuantización guarda los pesos de un modelo con menos bits, lo que reduce el tamaño del archivo y el uso de memoria a cambio de algo de precisión. La velocidad también puede cambiar según el tipo y el hardware."
          },
          {
            "q": "¿Qué nivel de cuantización debo usar?",
            "a": "Toma el tipo más grande que quepa en tu memoria dejando espacio para el contexto. Q4_K_M es nuestro punto de partida sugerido: llama.cpp lo lista con 4.89 bits por peso y +0.1754 de perplejidad en Llama-3-8B."
          },
          {
            "q": "¿La cuantización reduce la precisión?",
            "a": "Sí. En las notas de llama.cpp para Llama-3-8B, el cambio de perplejidad es +0.0026 para Q8_0, +0.0217 para Q6_K, +0.0569 para Q5_K_M, +0.1754 para Q4_K_M, +0.6569 para Q3_K_M y +3.5199 para Q2_K. Otros modelos y tareas pueden diferir."
          },
          {
            "q": "¿Q4 o Q5: cuál es mejor?",
            "a": "Q5_K_M tiene el menor cambio de perplejidad (+0.0569 frente a +0.1754) y un archivo mayor (5.33 frente a 4.58 GiB en Llama 3.1 8B). Si cabe con espacio para el contexto, queda más cerca del original; si no, usa Q4_K_M."
          },
          {
            "q": "¿Merece la pena Q8?",
            "a": "Q8_0 es el más cercano al original en la tabla (+0.0026) con 7.95 GiB frente a 4.58 GiB de Q4_K_M. Solo merece la pena si te sobra memoria y tu tarea muestra diferencia."
          },
          {
            "q": "¿Q4 o Q8 para programar?",
            "a": "No tenemos una medición específica de programación. Las cifras publicadas son de perplejidad, una medida de predicción de texto; ejecuta tu propia tarea de código en ambos niveles y compara."
          },
          {
            "q": "¿Existe Q6 o Q7?",
            "a": "Q6_K es un tipo estándar (6.56 bits por peso, 6.14 GiB en Llama 3.1 8B). llama.cpp no lista un tipo Q7; el siguiente escalón es Q8_0."
          },
          {
            "q": "¿Qué significan IQ, MXFP4 y NVFP4?",
            "a": "Los tipos IQ son i-quants, formatos no lineales para anchos de bits bajos. MXFP4 y NVFP4 son formatos de coma flotante de 4 bits que llama.cpp lista como tipos de archivo. No damos cifras de calidad ni velocidad porque no encontramos ninguna publicada."
          },
          {
            "q": "¿La cuantización afecta a la longitud de contexto?",
            "a": "No. La cuantización cambia los pesos, no el contexto máximo que admite un modelo. La caché K/V que guarda el contexto usa memoria adicional y puede cuantizarse por separado."
          },
          {
            "q": "¿Puedo restaurar un modelo Q4 a precisión completa?",
            "a": "No. La cuantización descarta información, así que reconvertir un archivo cuantizado a F16 no recupera los pesos originales. llama-quantize también advierte de que recuantizar tensores ya cuantizados puede reducir mucho la calidad."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- Bits por peso, tamaños, velocidades y el ejemplo de memoria de 70B (consultado el 2026-12-11).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- Lista de tipos y notas de perplejidad en Llama-3-8B (consultado el 2026-12-11).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- Tipos de archivo, incluidos MXFP4_MOE y NVFP4 (consultado el 2026-12-11).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- Última versión b13171, publicada el 2026-12-11.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- Opciones de tipo de caché KV (consultado el 2026-12-11).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- Valores y notas de OLLAMA_KV_CACHE_TYPE (consultado el 2026-12-11).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- MXFP4 a 4.25 bits por parámetro (consultado el 2026-12-11).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- Etiquetas nvfp4 y mxfp8 (consultado el 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, publicada el 2026-12-05."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4 vs Q5 vs Q8: ¿qué nivel de cuantización usar en 2026?",
      "description": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ y MXFP4 comparados con los bits por peso, tamaños de archivo y cambios de perplejidad publicados por llama.cpp, más tipos de caché KV.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/es/local-llms/quantization-levels-comparison",
      "inLanguage": "es",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué es la cuantización de LLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La cuantización guarda los pesos de un modelo con menos bits, lo que reduce el tamaño del archivo y el uso de memoria a cambio de algo de precisión. La velocidad también puede cambiar según el tipo y el hardware."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué nivel de cuantización debo usar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Toma el tipo más grande que quepa en tu memoria dejando espacio para el contexto. Q4_K_M es nuestro punto de partida sugerido: llama.cpp lo lista con 4.89 bits por peso y +0.1754 de perplejidad en Llama-3-8B."
          }
        },
        {
          "@type": "Question",
          "name": "¿La cuantización reduce la precisión?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. En las notas de llama.cpp para Llama-3-8B, el cambio de perplejidad es +0.0026 para Q8_0, +0.0217 para Q6_K, +0.0569 para Q5_K_M, +0.1754 para Q4_K_M, +0.6569 para Q3_K_M y +3.5199 para Q2_K. Otros modelos y tareas pueden diferir."
          }
        },
        {
          "@type": "Question",
          "name": "¿Q4 o Q5: cuál es mejor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_M tiene el menor cambio de perplejidad (+0.0569 frente a +0.1754) y un archivo mayor (5.33 frente a 4.58 GiB en Llama 3.1 8B). Si cabe con espacio para el contexto, queda más cerca del original; si no, usa Q4_K_M."
          }
        },
        {
          "@type": "Question",
          "name": "¿Merece la pena Q8?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0 es el más cercano al original en la tabla (+0.0026) con 7.95 GiB frente a 4.58 GiB de Q4_K_M. Solo merece la pena si te sobra memoria y tu tarea muestra diferencia."
          }
        },
        {
          "@type": "Question",
          "name": "¿Q4 o Q8 para programar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No tenemos una medición específica de programación. Las cifras publicadas son de perplejidad, una medida de predicción de texto; ejecuta tu propia tarea de código en ambos niveles y compara."
          }
        },
        {
          "@type": "Question",
          "name": "¿Existe Q6 o Q7?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K es un tipo estándar (6.56 bits por peso, 6.14 GiB en Llama 3.1 8B). llama.cpp no lista un tipo Q7; el siguiente escalón es Q8_0."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué significan IQ, MXFP4 y NVFP4?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los tipos IQ son i-quants, formatos no lineales para anchos de bits bajos. MXFP4 y NVFP4 son formatos de coma flotante de 4 bits que llama.cpp lista como tipos de archivo. No damos cifras de calidad ni velocidad porque no encontramos ninguna publicada."
          }
        },
        {
          "@type": "Question",
          "name": "¿La cuantización afecta a la longitud de contexto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. La cuantización cambia los pesos, no el contexto máximo que admite un modelo. La caché K/V que guarda el contexto usa memoria adicional y puede cuantizarse por separado."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo restaurar un modelo Q4 a precisión completa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. La cuantización descarta información, así que reconvertir un archivo cuantizado a F16 no recupera los pesos originales. llama-quantize también advierte de que recuantizar tensores ya cuantizados puede reducir mucho la calidad."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Tipos de cuantización de llama.cpp comparados",
      "inLanguage": "es",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16 bits por peso, 2.95 GiB (Llama 3.1 8B), cambio de perplejidad +3.5199 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00 bits por peso, 3.74 GiB (Llama 3.1 8B), cambio de perplejidad +0.6569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46 bits por peso, 4.17 GiB (Llama 3.1 8B), cambio de perplejidad — (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89 bits por peso, 4.58 GiB (Llama 3.1 8B), cambio de perplejidad +0.1754 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70 bits por peso, 5.33 GiB (Llama 3.1 8B), cambio de perplejidad +0.0569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56 bits por peso, 6.14 GiB (Llama 3.1 8B), cambio de perplejidad +0.0217 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50 bits por peso, 7.95 GiB (Llama 3.1 8B), cambio de perplejidad +0.0026 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00 bits por peso, 14.96 GiB (Llama 3.1 8B), cambio de perplejidad ref."
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4 مقابل Q5 مقابل Q8: أي مستوى تكميم تستخدم في 2026؟",
    "seoTitle": "تكميم Q4 وQ5 وQ8: الحجم والجودة والسرعة (2026)",
    "intro": "**يُعدّ Q4_K_M نقطة بداية شائعة: يذكر جدول llama.cpp نفسه له 4.89 بت لكل وزن و+0.1754 في الحيرة (perplexity) على Llama-3-8B، بينما يضيف Q8_0 قيمة +0.0026 فقط عند 8.50 بت.** تتزايد خسارة الجودة بسرعة تحت 4 بت (Q2_K: ‏+3.5199) وتختلف السرعة باختلاف النوع، لذا اختر أكبر نوع يتسع في ذاكرتك.",
    "metaDescription": "مقارنة Q4_K_M وQ5_K_M وQ6_K وQ8_0 وIQ وMXFP4 بحسب البتات لكل وزن وأحجام الملفات وتغيّر الحيرة (perplexity) التي ينشرها llama.cpp، مع أنواع ذاكرة KV.",
    "heroImage": "/images/quantization-levels-comparison-hero-ar.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**يُعدّ Q4_K_M نقطة بداية شائعة: يذكر جدول llama.cpp نفسه له 4.89 بت لكل وزن و+0.1754 في الحيرة (perplexity) على Llama-3-8B، بينما يضيف Q8_0 قيمة +0.0026 فقط عند 8.50 بت.** تتزايد خسارة الجودة بسرعة تحت 4 بت (Q2_K: ‏+3.5199) وتختلف السرعة باختلاف النوع، لذا اختر أكبر نوع يتسع في ذاكرتك.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "ما هو تكميم نماذج LLM؟",
        "anchor": "#featured-snippet"
      },
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "حقائق سريعة",
        "anchor": "#quick-facts"
      },
      {
        "label": "مقارنة أنواع التكميم",
        "anchor": "#levels"
      },
      {
        "label": "هل يغيّر التكميم السرعة؟",
        "anchor": "#speed"
      },
      {
        "label": "كيف تختار المستوى",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ وMXFP4 وNVFP4",
        "anchor": "#formats"
      },
      {
        "label": "تكميم ذاكرة KV",
        "anchor": "#kv-cache"
      },
      {
        "label": "مفاهيم خاطئة شائعة",
        "anchor": "#misconceptions"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "#faq"
      },
      {
        "label": "المصادر",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "ما هو تكميم نماذج LLM؟",
        "content": "يخزّن تكميم نموذج LLM أوزانه بعدد بتات أقل لكل وزن، فيصغر الملف وتقلّ الذاكرة المطلوبة مقابل خسارة ما في الدقة.",
        "items": [
          "**Q4_0 وQ8_0:** صيغ كتل بسيطة؛ الرقم هو عرض البت الاسمي.",
          "**Q3_K_M وQ4_K_M وQ5_K_M وQ6_K:** صيغ K-quants، مخططات بدقة مختلطة؛ تشير S وM وL إلى نسخ صغيرة ومتوسطة وكبيرة.",
          "**IQ4_XS وIQ3_M وIQ2_S:** صيغ i-quants غير خطية مصممة لعدد أقل من البتات لكل وزن؛ يمكن لمصفوفة الأهمية (imatrix) أن تقلّل خسارة دقتها.",
          "**MXFP4 وNVFP4:** صيغ فاصلة عائمة بأربع بتات يدرجها llama.cpp أنواع ملفات (MXFP4_MOE وNVFP4)."
        ],
        "note": "للأجهزة محدودة الذاكرة، نقترح Q4_K_M نقطة بداية."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "بحسب الأرقام التي ينشرها llama.cpp، يكلّف Q4_K_M ‏+0.1754 في الحيرة على Llama-3-8B عند 4.89 بت لكل وزن، ويكلّف Q8_0 ‏+0.0026 عند 8.50 بت، ويكلّف Q2_K ‏+3.5199؛ لذلك فإن قاعدة معقولة هي اختيار أكبر مستوى يتسع في ذاكرتك مع ترك مساحة للسياق."
          },
          {
            "type": "plain-terms",
            "text": "يصغّر التكميم النموذج ليتسع في ذاكرة أقل، كما يُضغط ملف صورة. النسخة بأربع بتات أصغر كثيرًا من الأصل مع تغيّر صغير مقيس في الجودة على نموذج الاختبار؛ أما بتَين فتكلّف جودة أكبر بكثير. الحيرة مقياس لتوقع النص، لذا اختبر مهمتك أنت."
          }
        ],
        "items": [
          "**Q4_K_M:** ‏4.89 بت لكل وزن، و4.58 GiB لنموذج Llama 3.1 8B، و+0.1754 في الحيرة (llama.cpp).",
          "**Q5_K_M وQ6_K:** ‏+0.0569 و+0.0217 في الحيرة عند 5.70 و6.56 بت لكل وزن.",
          "**Q8_0:** ‏8.50 بت لكل وزن، و+0.0026 في الحيرة؛ حجم الملف نحو 1.7 ضعف Q4_K_M.",
          "**Q3_K_M (4.00 بت لكل وزن) وما دونه:** يضيف Q3_K_M قيمة +0.6569 ويضيف Q2_K قيمة +3.5199 في الحيرة على نموذج الاختبار نفسه.",
          "**السرعة تختلف:** في جدول llama.cpp يتراوح توليد النص من 29.17 رمزًا في الثانية (F16) إلى 79.85 (Q2_K) على إعداد لم يُذكر اسمه.",
          "**نماذج اختبار مختلفة:** الأحجام من Llama 3.1 8B والحيرة من Llama-3-8B؛ لا تقرأهما كتجربة واحدة.",
          "**حسابنا:** حجم Llama 3.1 70B عند Q4_K_M هو 43.1 GB مقابل 280.9 GB بالحجم الكامل، أي أصغر بنحو 85 %."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "حقائق سريعة",
        "items": [
          "**Q4_K_M:** ‏4.89 بت لكل وزن، و4.58 GiB (Llama 3.1 8B)، و+0.1754 في الحيرة (Llama-3-8B).",
          "**Q8_0:** ‏8.50 بت لكل وزن، و7.95 GiB، و+0.0026 في الحيرة.",
          "**Q2_K:** ‏3.16 بت لكل وزن، و2.95 GiB، و+3.5199 في الحيرة.",
          "**مثال 70B:** ‏43.1 GB عند Q4_K_M مقابل 280.9 GB للأصل (README في llama.cpp، Llama 3.1).",
          "**ذاكرة K/V:** الافتراضي في Ollama هو f16؛ يستخدم q8_0 نحو نصف الذاكرة ويستخدم q4_0 نحو الربع."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "مقارنة أنواع التكميم",
        "rows": [
          {
            "النوع": "Q2_K",
            "بت/وزن": "3.16",
            "الحجم (GiB)": "2.95",
            "تغيّر الحيرة": "+3.5199",
            "رمز/ث": "79.85"
          },
          {
            "النوع": "Q3_K_M",
            "بت/وزن": "4.00",
            "الحجم (GiB)": "3.74",
            "تغيّر الحيرة": "+0.6569",
            "رمز/ث": "71.68"
          },
          {
            "النوع": "IQ4_XS",
            "بت/وزن": "4.46",
            "الحجم (GiB)": "4.17",
            "تغيّر الحيرة": "—",
            "رمز/ث": "77.51"
          },
          {
            "النوع": "Q4_K_M",
            "بت/وزن": "4.89",
            "الحجم (GiB)": "4.58",
            "تغيّر الحيرة": "+0.1754",
            "رمز/ث": "71.93"
          },
          {
            "النوع": "Q5_K_M",
            "بت/وزن": "5.70",
            "الحجم (GiB)": "5.33",
            "تغيّر الحيرة": "+0.0569",
            "رمز/ث": "67.23"
          },
          {
            "النوع": "Q6_K",
            "بت/وزن": "6.56",
            "الحجم (GiB)": "6.14",
            "تغيّر الحيرة": "+0.0217",
            "رمز/ث": "58.67"
          },
          {
            "النوع": "Q8_0",
            "بت/وزن": "8.50",
            "الحجم (GiB)": "7.95",
            "تغيّر الحيرة": "+0.0026",
            "رمز/ث": "50.93"
          },
          {
            "النوع": "F16",
            "بت/وزن": "16.00",
            "الحجم (GiB)": "14.96",
            "تغيّر الحيرة": "ref.",
            "رمز/ث": "29.17"
          }
        ],
        "columns": [
          "النوع",
          "بت/وزن",
          "الحجم (GiB)",
          "تغيّر الحيرة",
          "رمز/ث"
        ],
        "note": "البتات لكل وزن والحجم والرموز في الثانية: ملف README لأداة quantize في llama.cpp، نموذج Llama 3.1 8B (توليد النص عند 128 رمزًا؛ لا يذكر README العتاد). تغيّر الحيرة: ملاحظات quantize.cpp لنموذج Llama-3-8B؛ «—» = لا توجد قيمة مدرجة، «مرجع» = صيغة مرجعية (يُدرج F16 مقابل Mistral-7B). كلما قلّ التغيّر اقتربت الجودة من الأصل."
      },
      "speed": {
        "id": "speed",
        "title": "هل يغيّر التكميم السرعة؟",
        "items": [
          "**نعم، في جدول llama.cpp:** ينخفض توليد النص من 79.85 رمزًا في الثانية (Q2_K) إلى 71.93 (Q4_K_M) و50.93 (Q8_0) و29.17 (F16) على إعداد README الذي لا يصفه.",
          "**معالجة التعليمة (prompt) أكثر ثباتًا:** يذكر الجدول نفسه من 709 إلى 923 رمزًا في الثانية عند 512 رمزًا عبر جميع الأنواع.",
          "**قراءتنا:** يقرأ توليد كل رمز الأوزان من الذاكرة، لذا تميل الملفات الأصغر إلى التوليد أسرع. والترتيب ليس صارمًا: Q3_K_L (‏69.38) أبطأ من Q4_K_S (‏76.71)، فنواة كل نوع مهمة.",
          "**عتادك سيختلف.** اعتبرها تشغيلًا مرجعيًّا لا وعدًا."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "كيف تختار المستوى",
        "items": [
          "**الخطوة 1، أن يتسع في الذاكرة:** حجم الملف تقريبًا المعاملات × البتات لكل وزن ÷ 8 (حسابنا). لـ 8B معامل عند Q4_K_M يكون نحو 4.6 GiB (4.9 GB)، وهو قريب من 4.58 GiB في الجدول.",
          "**الخطوة 2، اترك مساحة للسياق:** تحتاج ذاكرة K/V والبيئة التشغيلية إلى ذاكرة فوق حجم الملف.",
          "**الخطوة 3، خذ أكبر نوع يتسع:** من Q4_K_M صعودًا، تكلّف كل خطوة ذاكرة أكثر وتقلّل تغيّر الحيرة (Q5_K_M ‏+0.0569، وQ6_K ‏+0.0217، وQ8_0 ‏+0.0026).",
          "**الخطوة 4، تجنّب Q3_K_M (4.00 بت لكل وزن) وما دونه إلا للضرورة:** يظهر Q3_K_M وQ2_K تغيّرات أكبر بكثير على نموذج الاختبار. وربما يتفوق نموذج أكبر ببتات أقل على نموذج أصغر ببتات أكثر، لذا اختبرهما على مهمتك.",
          "**الخطوة 5، اختبر مهمتك:** تقيس الحيرة توقع النص، لا البرمجة ولا الرياضيات ولا استخدام الأدوات."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ وMXFP4 وNVFP4",
        "items": [
          "**أنواع IQ:** يدرج llama.cpp متغيرات من IQ1 إلى IQ4. في جدول README يبلغ IQ4_XS ‏4.46 بت لكل وزن و4.17 GiB، بين Q3_K_M وQ4_K_M في الحجم؛ ولا يدرج قيمة حيرة له، لذلك لا نذكر قيمة.",
          "**MXFP4:** صدر gpt-oss بأوزان مزيج الخبراء بصيغة MXFP4 عند 4.25 بت لكل معامل، بحسب صفحة Ollama؛ ويدرج llama.cpp نوع الملف MXFP4_MOE لهذه النماذج.",
          "**NVFP4:** يدرج llama.cpp نوع الملف NVFP4، وتوفر Ollama وسوم nvfp4 وmxfp8 لـ qwen3.6. لم نجد قيمًا منشورة للحيرة أو السرعة لها، لذلك لا نذكر قيمًا.",
          "**يختلف دعم العتاد.** تحقق من ناشر النموذج ومن بيئة التشغيل قبل اختيار هذه الصيغ."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "تكميم ذاكرة KV",
        "items": [
          "**إعداد منفصل:** تكميم الأوزان (الملف الذي تنزّله) وتكميم ذاكرة K/V (الذاكرة المستخدمة للسياق) مستقلان.",
          "**Ollama:** بحسب الأسئلة الشائعة في Ollama يقبل `OLLAMA_KV_CACHE_TYPE` القيم f16 (الافتراضي) وq8_0 (نحو نصف ذاكرة f16، \"a very small loss in precision\") وq4_0 (نحو الربع، \"small-medium loss\" وقد يكون أوضح مع السياقات الأكبر). ويتطلب Flash Attention ويسري على كل النماذج.",
          "**llama.cpp:** يقبل `--cache-type-k` و`--cache-type-v` القيم f32 وf16 وbf16 وf8_e4m3 وq8_0 وq4_0 وq4_1 وiq4_nl وq5_0 وq5_1؛ والافتراضي f16.",
          "**يعتمد على النموذج:** تشير Ollama إلى أن الأثر يعتمد على النموذج والمهمة، وأن النماذج ذات عدد GQA مرتفع (مثل Qwen2) قد تتأثر أكثر."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "مفاهيم خاطئة شائعة",
        "items": [
          "«التكميم لا يغيّر السرعة.» في جدول llama.cpp تختلف سرعة التوليد باختلاف النوع على الإعداد نفسه.",
          "«4 بت مناسبة دائمًا.» التغيّر المقيس على Llama-3-8B صغير لـ Q4_K_M، لكنه نموذج واحد ومقياس واحد؛ تحقق من مهمتك.",
          "«أحتاج Q8 للأمان.» يضيف Q8_0 هناك +0.0026 في الحيرة، لكنه يحتاج نحو 1.7 ضعف ذاكرة Q4_K_M.",
          "«يمكن استعادة ملف مكمَّم.» يتخلص التكميم من المعلومات؛ والتحويل إلى F16 لا يستعيدها.",
          "«حجم الملف هو الذاكرة التي أحتاجها.» يُضاف إليه السياق (ذاكرة K/V) والبيئة التشغيلية."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما هو تكميم نماذج LLM؟",
            "a": "يخزّن التكميم أوزان النموذج بعدد بتات أقل، فيقلّ حجم الملف واستهلاك الذاكرة مقابل خسارة ما في الدقة. وقد تتغير السرعة أيضًا بحسب النوع والعتاد."
          },
          {
            "q": "أي مستوى تكميم أستخدم؟",
            "a": "خذ أكبر نوع يتسع في ذاكرتك مع ترك مساحة للسياق. نقترح Q4_K_M نقطة بداية: يذكر llama.cpp له 4.89 بت لكل وزن و+0.1754 في الحيرة على Llama-3-8B."
          },
          {
            "q": "هل يقلّل التكميم الدقة؟",
            "a": "نعم. في ملاحظات llama.cpp لنموذج Llama-3-8B يبلغ تغيّر الحيرة +0.0026 لـ Q8_0 و+0.0217 لـ Q6_K و+0.0569 لـ Q5_K_M و+0.1754 لـ Q4_K_M و+0.6569 لـ Q3_K_M و+3.5199 لـ Q2_K. وقد تختلف النماذج والمهام الأخرى."
          },
          {
            "q": "Q4 أم Q5: أيهما أفضل؟",
            "a": "لدى Q5_K_M تغيّر حيرة أقل (‏+0.0569 مقابل +0.1754) وملف أكبر (‏5.33 مقابل 4.58 GiB لنموذج Llama 3.1 8B). إن اتسع مع ترك مساحة للسياق فهو أقرب إلى الأصل؛ وإلا فاستخدم Q4_K_M."
          },
          {
            "q": "هل يستحق Q8؟",
            "a": "Q8_0 هو الأقرب إلى الأصل في الجدول (‏+0.0026) بحجم 7.95 GiB مقابل 4.58 GiB لـ Q4_K_M. لا يستحق إلا إذا كانت لديك ذاكرة فائضة وأظهرت مهمتك فرقًا."
          },
          {
            "q": "Q4 أم Q8 للبرمجة؟",
            "a": "ليس لدينا قياس خاص بالبرمجة. الأرقام المنشورة هي الحيرة، وهي مقياس لتوقع النص؛ شغّل مهمة البرمجة الخاصة بك عند المستويين وقارن."
          },
          {
            "q": "هل يوجد Q6 أو Q7؟",
            "a": "Q6_K نوع قياسي (‏6.56 بت لكل وزن، و6.14 GiB لنموذج Llama 3.1 8B). لا يدرج llama.cpp نوع Q7؛ والخطوة التالية هي Q8_0."
          },
          {
            "q": "ماذا تعني IQ وMXFP4 وNVFP4؟",
            "a": "أنواع IQ هي i-quants، صيغ غير خطية لعروض بتات منخفضة. أما MXFP4 وNVFP4 فصيغ فاصلة عائمة بأربع بتات يدرجها llama.cpp أنواع ملفات. لا نذكر أرقام جودة أو سرعة لها لأننا لم نجد أرقامًا منشورة."
          },
          {
            "q": "هل يؤثر التكميم في طول السياق؟",
            "a": "لا. يغيّر التكميم الأوزان لا أقصى سياق يدعمه النموذج. أما ذاكرة K/V التي تحمل السياق فتستهلك ذاكرة إضافية ويمكن تكميمها بشكل منفصل."
          },
          {
            "q": "هل يمكنني إعادة نموذج Q4 إلى الدقة الكاملة؟",
            "a": "لا. يتخلص التكميم من المعلومات، فلا يستعيد تحويل ملف مكمَّم إلى F16 الأوزان الأصلية. كما يحذّر llama-quantize من أن إعادة تكميم موترات مكمَّمة أصلًا قد تخفض الجودة كثيرًا."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- البتات لكل وزن والأحجام والسرعات ومثال ذاكرة 70B (تم الاطلاع في 2026-12-11).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- قائمة الأنواع وملاحظات الحيرة على Llama-3-8B (تم الاطلاع في 2026-12-11).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- أنواع الملفات ومنها MXFP4_MOE وNVFP4 (تم الاطلاع في 2026-12-11).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- أحدث إصدار b13171، نُشر في 2026-12-11.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- خيارات نوع ذاكرة KV (تم الاطلاع في 2026-12-11).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- قيم OLLAMA_KV_CACHE_TYPE وملاحظاته (تم الاطلاع في 2026-12-11).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- MXFP4 عند 4.25 بت لكل معامل (تم الاطلاع في 2026-12-11).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- وسوم nvfp4 وmxfp8 (تم الاطلاع في 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22، صدر في 2026-12-05."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4 مقابل Q5 مقابل Q8: أي مستوى تكميم تستخدم في 2026؟",
      "description": "مقارنة Q4_K_M وQ5_K_M وQ6_K وQ8_0 وIQ وMXFP4 بحسب البتات لكل وزن وأحجام الملفات وتغيّر الحيرة (perplexity) التي ينشرها llama.cpp، مع أنواع ذاكرة KV.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/ar/local-llms/quantization-levels-comparison",
      "inLanguage": "ar",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ar",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ما هو تكميم نماذج LLM؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يخزّن التكميم أوزان النموذج بعدد بتات أقل، فيقلّ حجم الملف واستهلاك الذاكرة مقابل خسارة ما في الدقة. وقد تتغير السرعة أيضًا بحسب النوع والعتاد."
          }
        },
        {
          "@type": "Question",
          "name": "أي مستوى تكميم أستخدم؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "خذ أكبر نوع يتسع في ذاكرتك مع ترك مساحة للسياق. نقترح Q4_K_M نقطة بداية: يذكر llama.cpp له 4.89 بت لكل وزن و+0.1754 في الحيرة على Llama-3-8B."
          }
        },
        {
          "@type": "Question",
          "name": "هل يقلّل التكميم الدقة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. في ملاحظات llama.cpp لنموذج Llama-3-8B يبلغ تغيّر الحيرة +0.0026 لـ Q8_0 و+0.0217 لـ Q6_K و+0.0569 لـ Q5_K_M و+0.1754 لـ Q4_K_M و+0.6569 لـ Q3_K_M و+3.5199 لـ Q2_K. وقد تختلف النماذج والمهام الأخرى."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 أم Q5: أيهما أفضل؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لدى Q5_K_M تغيّر حيرة أقل (‏+0.0569 مقابل +0.1754) وملف أكبر (‏5.33 مقابل 4.58 GiB لنموذج Llama 3.1 8B). إن اتسع مع ترك مساحة للسياق فهو أقرب إلى الأصل؛ وإلا فاستخدم Q4_K_M."
          }
        },
        {
          "@type": "Question",
          "name": "هل يستحق Q8؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0 هو الأقرب إلى الأصل في الجدول (‏+0.0026) بحجم 7.95 GiB مقابل 4.58 GiB لـ Q4_K_M. لا يستحق إلا إذا كانت لديك ذاكرة فائضة وأظهرت مهمتك فرقًا."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 أم Q8 للبرمجة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ليس لدينا قياس خاص بالبرمجة. الأرقام المنشورة هي الحيرة، وهي مقياس لتوقع النص؛ شغّل مهمة البرمجة الخاصة بك عند المستويين وقارن."
          }
        },
        {
          "@type": "Question",
          "name": "هل يوجد Q6 أو Q7؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K نوع قياسي (‏6.56 بت لكل وزن، و6.14 GiB لنموذج Llama 3.1 8B). لا يدرج llama.cpp نوع Q7؛ والخطوة التالية هي Q8_0."
          }
        },
        {
          "@type": "Question",
          "name": "ماذا تعني IQ وMXFP4 وNVFP4؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "أنواع IQ هي i-quants، صيغ غير خطية لعروض بتات منخفضة. أما MXFP4 وNVFP4 فصيغ فاصلة عائمة بأربع بتات يدرجها llama.cpp أنواع ملفات. لا نذكر أرقام جودة أو سرعة لها لأننا لم نجد أرقامًا منشورة."
          }
        },
        {
          "@type": "Question",
          "name": "هل يؤثر التكميم في طول السياق؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. يغيّر التكميم الأوزان لا أقصى سياق يدعمه النموذج. أما ذاكرة K/V التي تحمل السياق فتستهلك ذاكرة إضافية ويمكن تكميمها بشكل منفصل."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني إعادة نموذج Q4 إلى الدقة الكاملة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. يتخلص التكميم من المعلومات، فلا يستعيد تحويل ملف مكمَّم إلى F16 الأوزان الأصلية. كما يحذّر llama-quantize من أن إعادة تكميم موترات مكمَّمة أصلًا قد تخفض الجودة كثيرًا."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "مقارنة أنواع التكميم في llama.cpp",
      "inLanguage": "ar",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16 بت لكل وزن، 2.95 GiB (Llama 3.1 8B)، تغيّر الحيرة +3.5199 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00 بت لكل وزن، 3.74 GiB (Llama 3.1 8B)، تغيّر الحيرة +0.6569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46 بت لكل وزن، 4.17 GiB (Llama 3.1 8B)، تغيّر الحيرة — (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89 بت لكل وزن، 4.58 GiB (Llama 3.1 8B)، تغيّر الحيرة +0.1754 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70 بت لكل وزن، 5.33 GiB (Llama 3.1 8B)، تغيّر الحيرة +0.0569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56 بت لكل وزن، 6.14 GiB (Llama 3.1 8B)، تغيّر الحيرة +0.0217 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50 بت لكل وزن، 7.95 GiB (Llama 3.1 8B)، تغيّر الحيرة +0.0026 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00 بت لكل وزن، 14.96 GiB (Llama 3.1 8B)، تغيّر الحيرة ref."
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4 vs. Q5 vs. Q8: Welche Quantisierungsstufe sollten Sie 2026 nutzen?",
    "seoTitle": "Q4 vs. Q5 vs. Q8 Quantisierung: Größe, Qualität, Tempo (2026)",
    "intro": "**Q4_K_M ist ein verbreiteter Ausgangspunkt: Die eigene Tabelle von llama.cpp nennt 4,89 Bit pro Gewicht und +0,1754 Perplexity bei Llama-3-8B, während Q8_0 bei 8,50 Bit nur +0,0026 hinzufügt.** Der Qualitätsverlust steigt unter 4 Bit schnell (Q2_K: +3,5199), und die Geschwindigkeit unterscheidet sich je nach Typ. Wählen Sie daher den größten Typ, der in Ihren Speicher passt.",
    "metaDescription": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ und MXFP4 im Vergleich anhand der von llama.cpp veröffentlichten Bits pro Gewicht, Dateigrößen und Perplexity-Änderungen, plus KV-Cache-Typen.",
    "heroImage": "/images/quantization-levels-comparison-hero-de.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_M ist ein verbreiteter Ausgangspunkt: Die eigene Tabelle von llama.cpp nennt 4,89 Bit pro Gewicht und +0,1754 Perplexity bei Llama-3-8B, während Q8_0 bei 8,50 Bit nur +0,0026 hinzufügt.** Der Qualitätsverlust steigt unter 4 Bit schnell (Q2_K: +3,5199), und die Geschwindigkeit unterscheidet sich je nach Typ. Wählen Sie daher den größten Typ, der in Ihren Speicher passt.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "Was ist LLM-Quantisierung?",
        "anchor": "#featured-snippet"
      },
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Kurzfakten",
        "anchor": "#quick-facts"
      },
      {
        "label": "Quantisierungstypen im Vergleich",
        "anchor": "#levels"
      },
      {
        "label": "Ändert Quantisierung die Geschwindigkeit?",
        "anchor": "#speed"
      },
      {
        "label": "So wählen Sie eine Stufe",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ, MXFP4 und NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "KV-Cache-Quantisierung",
        "anchor": "#kv-cache"
      },
      {
        "label": "Häufige Irrtümer",
        "anchor": "#misconceptions"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "#faq"
      },
      {
        "label": "Quellen",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "Was ist LLM-Quantisierung?",
        "content": "Bei der LLM-Quantisierung werden die Gewichte eines Modells mit weniger Bit pro Gewicht gespeichert. Das verkleinert die Datei und den Speicherbedarf, kostet aber etwas Genauigkeit.",
        "items": [
          "**Q4_0, Q8_0:** einfache Blockformate; die Zahl ist die nominale Bitbreite.",
          "**Q3_K_M, Q4_K_M, Q5_K_M, Q6_K:** K-Quants, Schemata mit gemischter Präzision; S, M und L stehen für kleine, mittlere und große Varianten.",
          "**IQ4_XS, IQ3_M, IQ2_S:** i-Quants, nichtlineare Formate für weniger Bit pro Gewicht; eine Importance-Matrix (imatrix) kann ihren Genauigkeitsverlust verringern.",
          "**MXFP4, NVFP4:** 4-Bit-Gleitkommaformate, die llama.cpp als Dateitypen führt (MXFP4_MOE, NVFP4)."
        ],
        "note": "Für Rechner mit knappem Speicher ist Q4_K_M unser vorgeschlagener Ausgangspunkt."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nach den von llama.cpp veröffentlichten Zahlen kostet Q4_K_M bei 4,89 Bit pro Gewicht +0,1754 Perplexity auf Llama-3-8B, Q8_0 bei 8,50 Bit +0,0026 und Q2_K +3,5199; daher ist eine sinnvolle Faustregel, die größte Stufe zu wählen, die mit Platz für den Kontext in Ihren Speicher passt."
          },
          {
            "type": "plain-terms",
            "text": "Quantisierung verkleinert ein Modell, sodass es in weniger Speicher passt, ähnlich wie das Komprimieren eines Fotos. Eine 4-Bit-Version ist deutlich kleiner als das Original, bei einer kleinen gemessenen Qualitätsänderung am Testmodell; bei 2 Bit leidet die Qualität weit stärker. Perplexity ist ein Maß für Textvorhersage – testen Sie daher Ihre eigene Aufgabe."
          }
        ],
        "items": [
          "**Q4_K_M:** 4,89 Bit pro Gewicht, 4,58 GiB für Llama 3.1 8B, +0,1754 Perplexity (llama.cpp).",
          "**Q5_K_M und Q6_K:** +0,0569 und +0,0217 Perplexity bei 5,70 und 6,56 Bit pro Gewicht.",
          "**Q8_0:** 8,50 Bit pro Gewicht, +0,0026 Perplexity; die Datei ist etwa 1,7-mal so groß wie Q4_K_M.",
          "**Q3_K_M (4,00 Bit pro Gewicht) und darunter:** Q3_K_M fügt +0,6569 hinzu, Q2_K +3,5199 Perplexity beim selben Testmodell.",
          "**Tempo unterscheidet sich:** In der Tabelle von llama.cpp reicht die Textgenerierung von 29,17 Token pro Sekunde (F16) bis 79,85 (Q2_K) auf einem nicht benannten Aufbau.",
          "**Verschiedene Testmodelle:** Größen stammen von Llama 3.1 8B, Perplexity von Llama-3-8B; lesen Sie beides nicht als ein Experiment.",
          "**Unsere Rechnung:** Llama 3.1 70B ist bei Q4_K_M 43,1 GB groß gegenüber 280,9 GB in voller Größe, also etwa 85 % kleiner."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Kurzfakten",
        "items": [
          "**Q4_K_M:** 4,89 Bit pro Gewicht, 4,58 GiB (Llama 3.1 8B), +0,1754 Perplexity (Llama-3-8B).",
          "**Q8_0:** 8,50 Bit pro Gewicht, 7,95 GiB, +0,0026 Perplexity.",
          "**Q2_K:** 3,16 Bit pro Gewicht, 2,95 GiB, +3,5199 Perplexity.",
          "**70B-Beispiel:** 43,1 GB bei Q4_K_M gegenüber 280,9 GB im Original (llama.cpp-README, Llama 3.1).",
          "**K/V-Cache:** Ollama nutzt standardmäßig f16; q8_0 braucht etwa die Hälfte des Speichers, q4_0 etwa ein Viertel."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "Quantisierungstypen im Vergleich",
        "rows": [
          {
            "Typ": "Q2_K",
            "Bit/Gewicht": "3.16",
            "Größe (GiB)": "2.95",
            "Perplexity-Änderung": "+3.5199",
            "Token/s": "79.85"
          },
          {
            "Typ": "Q3_K_M",
            "Bit/Gewicht": "4.00",
            "Größe (GiB)": "3.74",
            "Perplexity-Änderung": "+0.6569",
            "Token/s": "71.68"
          },
          {
            "Typ": "IQ4_XS",
            "Bit/Gewicht": "4.46",
            "Größe (GiB)": "4.17",
            "Perplexity-Änderung": "—",
            "Token/s": "77.51"
          },
          {
            "Typ": "Q4_K_M",
            "Bit/Gewicht": "4.89",
            "Größe (GiB)": "4.58",
            "Perplexity-Änderung": "+0.1754",
            "Token/s": "71.93"
          },
          {
            "Typ": "Q5_K_M",
            "Bit/Gewicht": "5.70",
            "Größe (GiB)": "5.33",
            "Perplexity-Änderung": "+0.0569",
            "Token/s": "67.23"
          },
          {
            "Typ": "Q6_K",
            "Bit/Gewicht": "6.56",
            "Größe (GiB)": "6.14",
            "Perplexity-Änderung": "+0.0217",
            "Token/s": "58.67"
          },
          {
            "Typ": "Q8_0",
            "Bit/Gewicht": "8.50",
            "Größe (GiB)": "7.95",
            "Perplexity-Änderung": "+0.0026",
            "Token/s": "50.93"
          },
          {
            "Typ": "F16",
            "Bit/Gewicht": "16.00",
            "Größe (GiB)": "14.96",
            "Perplexity-Änderung": "ref.",
            "Token/s": "29.17"
          }
        ],
        "columns": [
          "Typ",
          "Bit/Gewicht",
          "Größe (GiB)",
          "Perplexity-Änderung",
          "Token/s"
        ],
        "note": "Bit pro Gewicht, Größe und Token pro Sekunde: llama.cpp-quantize-README, Llama 3.1 8B (Textgenerierung bei 128 Token; die Hardware nennt das README nicht). Perplexity-Änderung: Hinweise in quantize.cpp für Llama-3-8B; „—“ = keine Angabe, „ref.“ = Referenzformat (F16 ist gegen Mistral-7B angegeben). Je kleiner die Änderung, desto näher am Original."
      },
      "speed": {
        "id": "speed",
        "title": "Ändert Quantisierung die Geschwindigkeit?",
        "items": [
          "**Ja, in der Tabelle von llama.cpp:** Die Textgenerierung sinkt von 79,85 Token pro Sekunde (Q2_K) auf 71,93 (Q4_K_M), 50,93 (Q8_0) und 29,17 (F16) im Aufbau des READMEs, den es nicht beschreibt.",
          "**Prompt-Verarbeitung ist flacher:** Dieselbe Tabelle nennt 709 bis 923 Token pro Sekunde bei 512 Token über alle Typen.",
          "**Unsere Deutung:** Beim Erzeugen jedes Tokens werden die Gewichte aus dem Speicher gelesen, daher erzeugen kleinere Dateien tendenziell schneller. Die Reihenfolge ist nicht strikt: Q3_K_L (69,38) ist langsamer als Q4_K_S (76,71), der Kernel je Typ spielt also eine Rolle.",
          "**Ihre Hardware wird abweichen.** Verstehen Sie das als einen Referenzlauf, nicht als Zusage."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "So wählen Sie eine Stufe",
        "items": [
          "**Schritt 1, in den Speicher passen:** Die Dateigröße beträgt grob Parameter mal Bit pro Gewicht geteilt durch 8 (unsere Rechnung). Bei 8B Parametern und Q4_K_M sind das etwa 4,6 GiB (4,9 GB), nahe an den 4,58 GiB der Tabelle.",
          "**Schritt 2, Platz für den Kontext lassen:** K/V-Cache und Laufzeit brauchen zusätzlich Speicher.",
          "**Schritt 3, den größten passenden Typ nehmen:** Ab Q4_K_M aufwärts kostet jede Stufe mehr Speicher und senkt die Perplexity-Änderung (Q5_K_M +0,0569, Q6_K +0,0217, Q8_0 +0,0026).",
          "**Schritt 4, Q3_K_M (4,00 Bit pro Gewicht) und darunter nur im Notfall:** Q3_K_M und Q2_K zeigen am Testmodell deutlich größere Änderungen. Ein größeres Modell mit weniger Bit kann ein kleineres mit mehr Bit möglicherweise dennoch übertreffen; testen Sie daher beides an Ihrer Aufgabe.",
          "**Schritt 5, eigene Aufgabe testen:** Perplexity misst Textvorhersage, nicht Coding, Mathematik oder Werkzeugnutzung."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ, MXFP4 und NVFP4",
        "items": [
          "**IQ-Typen:** llama.cpp führt IQ1- bis IQ4-Varianten. In der README-Tabelle hat IQ4_XS 4,46 Bit pro Gewicht bei 4,17 GiB, größenmäßig zwischen Q3_K_M und Q4_K_M; für Perplexity nennt sie keinen Wert, daher geben wir keinen an.",
          "**MXFP4:** gpt-oss wurde laut Ollama-Bibliotheksseite mit seinen Mixture-of-Experts-Gewichten in MXFP4 mit 4,25 Bit pro Parameter veröffentlicht; llama.cpp führt für solche Modelle den Dateityp MXFP4_MOE.",
          "**NVFP4:** llama.cpp führt einen NVFP4-Dateityp, und Ollama bietet nvfp4- und mxfp8-Tags für qwen3.6 an. Veröffentlichte Perplexity- oder Geschwindigkeitswerte dafür haben wir nicht gefunden, daher nennen wir keine.",
          "**Die Hardware-Unterstützung variiert.** Prüfen Sie Modellherausgeber und Laufzeit, bevor Sie diese Formate wählen."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "KV-Cache-Quantisierung",
        "items": [
          "**Eigene Einstellung:** Gewichtsquantisierung (die heruntergeladene Datei) und K/V-Cache-Quantisierung (Speicher für den Kontext) sind unabhängig voneinander.",
          "**Ollama:** `OLLAMA_KV_CACHE_TYPE` akzeptiert laut Ollama-FAQ f16 (Standard), q8_0 (etwa die Hälfte des Speichers von f16, „a very small loss in precision“) und q4_0 (etwa ein Viertel, „small-medium loss“, bei größeren Kontexten eventuell stärker spürbar). Es setzt Flash Attention voraus und gilt für alle Modelle.",
          "**llama.cpp:** `--cache-type-k` und `--cache-type-v` akzeptieren f32, f16, bf16, f8_e4m3, q8_0, q4_0, q4_1, iq4_nl, q5_0 und q5_1; Standard ist f16.",
          "**Modellabhängig:** Laut Ollama hängt die Wirkung von Modell und Aufgabe ab; Modelle mit hoher GQA-Zahl (zum Beispiel Qwen2) können stärker betroffen sein."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "Häufige Irrtümer",
        "items": [
          "„Quantisierung ändert die Geschwindigkeit nicht.“ In der Tabelle von llama.cpp unterscheidet sich die Generierungsgeschwindigkeit je Typ auf demselben Aufbau.",
          "„4 Bit ist immer in Ordnung.“ Die gemessene Änderung bei Llama-3-8B ist für Q4_K_M klein, aber es ist ein Modell und eine Kennzahl; prüfen Sie Ihre eigene Aufgabe.",
          "„Q8 braucht man zur Sicherheit.“ Q8_0 fügt dort +0,0026 Perplexity hinzu, braucht aber etwa das 1,7-Fache des Speichers von Q4_K_M.",
          "„Eine quantisierte Datei lässt sich wiederherstellen.“ Quantisierung verwirft Information; die Rückumwandlung in F16 stellt sie nicht wieder her.",
          "„Die Dateigröße ist der benötigte Speicher.“ Kontext (K/V-Cache) und Laufzeit kommen hinzu."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was ist LLM-Quantisierung?",
            "a": "Quantisierung speichert die Gewichte eines Modells mit weniger Bit. Das senkt Dateigröße und Speicherbedarf bei etwas Genauigkeitsverlust. Auch die Geschwindigkeit kann sich ändern, je nach Typ und Hardware."
          },
          {
            "q": "Welche Quantisierungsstufe sollte ich nutzen?",
            "a": "Nehmen Sie den größten Typ, der mit Platz für den Kontext in Ihren Speicher passt. Q4_K_M ist unser vorgeschlagener Ausgangspunkt: llama.cpp nennt 4,89 Bit pro Gewicht und +0,1754 Perplexity bei Llama-3-8B."
          },
          {
            "q": "Verringert Quantisierung die Genauigkeit?",
            "a": "Ja. In den Hinweisen von llama.cpp für Llama-3-8B beträgt die Perplexity-Änderung +0,0026 bei Q8_0, +0,0217 bei Q6_K, +0,0569 bei Q5_K_M, +0,1754 bei Q4_K_M, +0,6569 bei Q3_K_M und +3,5199 bei Q2_K. Andere Modelle und Aufgaben können abweichen."
          },
          {
            "q": "Q4 oder Q5: was ist besser?",
            "a": "Q5_K_M hat die kleinere Perplexity-Änderung (+0,0569 gegenüber +0,1754) und die größere Datei (5,33 gegenüber 4,58 GiB bei Llama 3.1 8B). Passt sie mit Platz für den Kontext, liegt sie näher am Original; sonst nehmen Sie Q4_K_M."
          },
          {
            "q": "Lohnt sich Q8?",
            "a": "Q8_0 liegt in der Tabelle am nächsten am Original (+0,0026) bei 7,95 GiB gegenüber 4,58 GiB für Q4_K_M. Es lohnt sich nur, wenn Sie Speicher übrig haben und Ihre Aufgabe einen Unterschied zeigt."
          },
          {
            "q": "Q4 oder Q8 fürs Programmieren?",
            "a": "Wir haben keine Coding-spezifische Messung. Die veröffentlichten Zahlen sind Perplexity, ein Maß für Textvorhersage; testen Sie Ihre eigene Coding-Aufgabe mit beiden Stufen und vergleichen Sie."
          },
          {
            "q": "Gibt es Q6 oder Q7?",
            "a": "Q6_K ist ein Standardtyp (6,56 Bit pro Gewicht, 6,14 GiB bei Llama 3.1 8B). Einen Q7-Typ führt llama.cpp nicht; die nächste Stufe ist Q8_0."
          },
          {
            "q": "Was bedeuten IQ, MXFP4 und NVFP4?",
            "a": "IQ-Typen sind i-Quants, nichtlineare Formate für niedrige Bitbreiten. MXFP4 und NVFP4 sind 4-Bit-Gleitkommaformate, die llama.cpp als Dateitypen führt. Qualitäts- oder Geschwindigkeitswerte nennen wir nicht, weil wir keine veröffentlichten gefunden haben."
          },
          {
            "q": "Beeinflusst Quantisierung die Kontextlänge?",
            "a": "Nein. Quantisierung ändert die Gewichte, nicht den maximalen Kontext, den ein Modell unterstützt. Der K/V-Cache, der den Kontext hält, braucht zusätzlichen Speicher und lässt sich separat quantisieren."
          },
          {
            "q": "Kann ich ein Q4-Modell auf volle Präzision zurückführen?",
            "a": "Nein. Quantisierung verwirft Information; die Rückumwandlung in F16 stellt die Originalgewichte nicht wieder her. llama-quantize warnt außerdem, dass erneutes Quantisieren bereits quantisierter Tensoren die Qualität stark senken kann."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- Bit pro Gewicht, Größen, Geschwindigkeiten und das 70B-Speicherbeispiel (abgerufen am 2026-12-11).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- Typliste und Perplexity-Hinweise zu Llama-3-8B (abgerufen am 2026-12-11).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- Dateitypen einschließlich MXFP4_MOE und NVFP4 (abgerufen am 2026-12-11).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- Neueste Version b13171, veröffentlicht am 2026-12-11.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- Optionen für KV-Cache-Typen (abgerufen am 2026-12-11).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- Werte und Hinweise zu OLLAMA_KV_CACHE_TYPE (abgerufen am 2026-12-11).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- MXFP4 mit 4,25 Bit pro Parameter (abgerufen am 2026-12-11).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- Tags nvfp4 und mxfp8 (abgerufen am 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, veröffentlicht am 2026-12-05."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4 vs. Q5 vs. Q8: Welche Quantisierungsstufe sollten Sie 2026 nutzen?",
      "description": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ und MXFP4 im Vergleich anhand der von llama.cpp veröffentlichten Bits pro Gewicht, Dateigrößen und Perplexity-Änderungen, plus KV-Cache-Typen.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/de/local-llms/quantization-levels-comparison",
      "inLanguage": "de",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Was ist LLM-Quantisierung?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Quantisierung speichert die Gewichte eines Modells mit weniger Bit. Das senkt Dateigröße und Speicherbedarf bei etwas Genauigkeitsverlust. Auch die Geschwindigkeit kann sich ändern, je nach Typ und Hardware."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Quantisierungsstufe sollte ich nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nehmen Sie den größten Typ, der mit Platz für den Kontext in Ihren Speicher passt. Q4_K_M ist unser vorgeschlagener Ausgangspunkt: llama.cpp nennt 4,89 Bit pro Gewicht und +0,1754 Perplexity bei Llama-3-8B."
          }
        },
        {
          "@type": "Question",
          "name": "Verringert Quantisierung die Genauigkeit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. In den Hinweisen von llama.cpp für Llama-3-8B beträgt die Perplexity-Änderung +0,0026 bei Q8_0, +0,0217 bei Q6_K, +0,0569 bei Q5_K_M, +0,1754 bei Q4_K_M, +0,6569 bei Q3_K_M und +3,5199 bei Q2_K. Andere Modelle und Aufgaben können abweichen."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 oder Q5: was ist besser?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_M hat die kleinere Perplexity-Änderung (+0,0569 gegenüber +0,1754) und die größere Datei (5,33 gegenüber 4,58 GiB bei Llama 3.1 8B). Passt sie mit Platz für den Kontext, liegt sie näher am Original; sonst nehmen Sie Q4_K_M."
          }
        },
        {
          "@type": "Question",
          "name": "Lohnt sich Q8?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0 liegt in der Tabelle am nächsten am Original (+0,0026) bei 7,95 GiB gegenüber 4,58 GiB für Q4_K_M. Es lohnt sich nur, wenn Sie Speicher übrig haben und Ihre Aufgabe einen Unterschied zeigt."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 oder Q8 fürs Programmieren?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Wir haben keine Coding-spezifische Messung. Die veröffentlichten Zahlen sind Perplexity, ein Maß für Textvorhersage; testen Sie Ihre eigene Coding-Aufgabe mit beiden Stufen und vergleichen Sie."
          }
        },
        {
          "@type": "Question",
          "name": "Gibt es Q6 oder Q7?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K ist ein Standardtyp (6,56 Bit pro Gewicht, 6,14 GiB bei Llama 3.1 8B). Einen Q7-Typ führt llama.cpp nicht; die nächste Stufe ist Q8_0."
          }
        },
        {
          "@type": "Question",
          "name": "Was bedeuten IQ, MXFP4 und NVFP4?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IQ-Typen sind i-Quants, nichtlineare Formate für niedrige Bitbreiten. MXFP4 und NVFP4 sind 4-Bit-Gleitkommaformate, die llama.cpp als Dateitypen führt. Qualitäts- oder Geschwindigkeitswerte nennen wir nicht, weil wir keine veröffentlichten gefunden haben."
          }
        },
        {
          "@type": "Question",
          "name": "Beeinflusst Quantisierung die Kontextlänge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Quantisierung ändert die Gewichte, nicht den maximalen Kontext, den ein Modell unterstützt. Der K/V-Cache, der den Kontext hält, braucht zusätzlichen Speicher und lässt sich separat quantisieren."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich ein Q4-Modell auf volle Präzision zurückführen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Quantisierung verwirft Information; die Rückumwandlung in F16 stellt die Originalgewichte nicht wieder her. llama-quantize warnt außerdem, dass erneutes Quantisieren bereits quantisierter Tensoren die Qualität stark senken kann."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Quantisierungstypen von llama.cpp im Vergleich",
      "inLanguage": "de",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16 Bit pro Gewicht, 2.95 GiB (Llama 3.1 8B), Perplexity-Änderung +3.5199 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00 Bit pro Gewicht, 3.74 GiB (Llama 3.1 8B), Perplexity-Änderung +0.6569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46 Bit pro Gewicht, 4.17 GiB (Llama 3.1 8B), Perplexity-Änderung — (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89 Bit pro Gewicht, 4.58 GiB (Llama 3.1 8B), Perplexity-Änderung +0.1754 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70 Bit pro Gewicht, 5.33 GiB (Llama 3.1 8B), Perplexity-Änderung +0.0569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56 Bit pro Gewicht, 6.14 GiB (Llama 3.1 8B), Perplexity-Änderung +0.0217 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50 Bit pro Gewicht, 7.95 GiB (Llama 3.1 8B), Perplexity-Änderung +0.0026 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00 Bit pro Gewicht, 14.96 GiB (Llama 3.1 8B), Perplexity-Änderung ref."
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4, Q5 ou Q8 : quel niveau de quantification choisir en 2026 ?",
    "seoTitle": "Quantification Q4, Q5, Q8 : taille, qualité, vitesse (2026)",
    "intro": "**Q4_K_M est un point de départ courant : le tableau de llama.cpp le donne à 4.89 bits par poids et +0.1754 de perplexité sur Llama-3-8B, tandis que Q8_0 n’ajoute que +0.0026 à 8.50 bits.** La perte de qualité augmente vite sous 4 bits (Q2_K : +3.5199) et la vitesse varie selon le type ; choisissez donc le plus grand type qui tient dans votre mémoire.",
    "metaDescription": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ et MXFP4 comparés d’après les bits par poids, tailles de fichier et variations de perplexité publiés par llama.cpp, plus les types de cache KV.",
    "heroImage": "/images/quantization-levels-comparison-hero-fr.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_M est un point de départ courant : le tableau de llama.cpp le donne à 4.89 bits par poids et +0.1754 de perplexité sur Llama-3-8B, tandis que Q8_0 n’ajoute que +0.0026 à 8.50 bits.** La perte de qualité augmente vite sous 4 bits (Q2_K : +3.5199) et la vitesse varie selon le type ; choisissez donc le plus grand type qui tient dans votre mémoire.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "Qu’est-ce que la quantification d’un LLM ?",
        "anchor": "#featured-snippet"
      },
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Faits rapides",
        "anchor": "#quick-facts"
      },
      {
        "label": "Types de quantification comparés",
        "anchor": "#levels"
      },
      {
        "label": "La quantification change-t-elle la vitesse ?",
        "anchor": "#speed"
      },
      {
        "label": "Comment choisir un niveau",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ, MXFP4 et NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "Quantification du cache KV",
        "anchor": "#kv-cache"
      },
      {
        "label": "Idées reçues",
        "anchor": "#misconceptions"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "Qu’est-ce que la quantification d’un LLM ?",
        "content": "La quantification d’un LLM stocke les poids d’un modèle avec moins de bits par poids, ce qui réduit la taille du fichier et la mémoire nécessaire, au prix d’une certaine perte de précision.",
        "items": [
          "**Q4_0, Q8_0 :** formats par blocs simples ; le nombre est la largeur de bits nominale.",
          "**Q3_K_M, Q4_K_M, Q5_K_M, Q6_K :** K-quants, schémas à précision mixte ; S, M et L désignent les variantes petite, moyenne et grande.",
          "**IQ4_XS, IQ3_M, IQ2_S :** i-quants, formats non linéaires conçus pour moins de bits par poids ; une matrice d’importance (imatrix) peut réduire leur perte de précision.",
          "**MXFP4, NVFP4 :** formats flottants 4 bits que llama.cpp liste comme types de fichier (MXFP4_MOE, NVFP4)."
        ],
        "note": "Pour les machines à mémoire limitée, Q4_K_M est notre point de départ suggéré."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "D’après les chiffres publiés par llama.cpp, Q4_K_M coûte +0.1754 de perplexité sur Llama-3-8B à 4.89 bits par poids, Q8_0 +0.0026 à 8.50 bits et Q2_K +3.5199 ; une règle raisonnable est donc de prendre le plus grand niveau qui tient dans votre mémoire avec de la place pour le contexte."
          },
          {
            "type": "plain-terms",
            "text": "La quantification réduit un modèle pour qu’il tienne dans moins de mémoire, comme la compression d’une photo. Une version 4 bits est bien plus petite que l’original, avec un petit écart de qualité mesuré sur le modèle de test ; à 2 bits, la perte est bien plus forte. La perplexité mesure la prédiction de texte : testez donc votre propre tâche."
          }
        ],
        "items": [
          "**Q4_K_M :** 4.89 bits par poids, 4.58 GiB pour Llama 3.1 8B, +0.1754 de perplexité (llama.cpp).",
          "**Q5_K_M et Q6_K :** +0.0569 et +0.0217 de perplexité à 5.70 et 6.56 bits par poids.",
          "**Q8_0 :** 8.50 bits par poids, +0.0026 de perplexité ; le fichier fait environ 1,7 fois la taille de Q4_K_M.",
          "**Q3_K_M (4.00 bits par poids) et en dessous :** Q3_K_M ajoute +0.6569 et Q2_K +3.5199 de perplexité sur le même modèle de test.",
          "**La vitesse varie :** dans le tableau de llama.cpp, la génération de texte va de 29.17 tokens par seconde (F16) à 79.85 (Q2_K) sur une configuration non nommée.",
          "**Modèles de test différents :** les tailles viennent de Llama 3.1 8B et la perplexité de Llama-3-8B ; ne les lisez pas comme une seule expérience.",
          "**Notre calcul :** Llama 3.1 70B en Q4_K_M fait 43.1 GB contre 280.9 GB en pleine taille, soit environ 85 % de moins."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Faits rapides",
        "items": [
          "**Q4_K_M :** 4.89 bits par poids, 4.58 GiB (Llama 3.1 8B), +0.1754 de perplexité (Llama-3-8B).",
          "**Q8_0 :** 8.50 bits par poids, 7.95 GiB, +0.0026 de perplexité.",
          "**Q2_K :** 3.16 bits par poids, 2.95 GiB, +3.5199 de perplexité.",
          "**Exemple 70B :** 43.1 GB en Q4_K_M contre 280.9 GB à l’origine (README de llama.cpp, Llama 3.1).",
          "**Cache K/V :** Ollama utilise f16 par défaut ; q8_0 consomme environ la moitié de la mémoire, q4_0 environ un quart."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "Types de quantification comparés",
        "rows": [
          {
            "Type": "Q2_K",
            "Bits/poids": "3.16",
            "Taille (GiB)": "2.95",
            "Variation de perplexité": "+3.5199",
            "Tokens/s": "79.85"
          },
          {
            "Type": "Q3_K_M",
            "Bits/poids": "4.00",
            "Taille (GiB)": "3.74",
            "Variation de perplexité": "+0.6569",
            "Tokens/s": "71.68"
          },
          {
            "Type": "IQ4_XS",
            "Bits/poids": "4.46",
            "Taille (GiB)": "4.17",
            "Variation de perplexité": "—",
            "Tokens/s": "77.51"
          },
          {
            "Type": "Q4_K_M",
            "Bits/poids": "4.89",
            "Taille (GiB)": "4.58",
            "Variation de perplexité": "+0.1754",
            "Tokens/s": "71.93"
          },
          {
            "Type": "Q5_K_M",
            "Bits/poids": "5.70",
            "Taille (GiB)": "5.33",
            "Variation de perplexité": "+0.0569",
            "Tokens/s": "67.23"
          },
          {
            "Type": "Q6_K",
            "Bits/poids": "6.56",
            "Taille (GiB)": "6.14",
            "Variation de perplexité": "+0.0217",
            "Tokens/s": "58.67"
          },
          {
            "Type": "Q8_0",
            "Bits/poids": "8.50",
            "Taille (GiB)": "7.95",
            "Variation de perplexité": "+0.0026",
            "Tokens/s": "50.93"
          },
          {
            "Type": "F16",
            "Bits/poids": "16.00",
            "Taille (GiB)": "14.96",
            "Variation de perplexité": "ref.",
            "Tokens/s": "29.17"
          }
        ],
        "columns": [
          "Type",
          "Bits/poids",
          "Taille (GiB)",
          "Variation de perplexité",
          "Tokens/s"
        ],
        "note": "Bits par poids, taille et tokens par seconde : README de llama.cpp quantize, Llama 3.1 8B (génération de texte sur 128 tokens ; le README ne nomme pas le matériel). Variation de perplexité : notes de quantize.cpp pour Llama-3-8B ; « — » = aucun chiffre, « réf. » = format de référence (F16 est indiqué pour Mistral-7B). Plus la variation est faible, plus on est proche de l’original."
      },
      "speed": {
        "id": "speed",
        "title": "La quantification change-t-elle la vitesse ?",
        "items": [
          "**Oui, dans le tableau de llama.cpp :** la génération de texte passe de 79.85 tokens par seconde (Q2_K) à 71.93 (Q4_K_M), 50.93 (Q8_0) et 29.17 (F16) sur la configuration du README, qu’il ne décrit pas.",
          "**Le traitement du prompt varie moins :** le même tableau indique de 709 à 923 tokens par seconde à 512 tokens, tous types confondus.",
          "**Notre lecture :** chaque token généré lit les poids en mémoire ; les fichiers plus petits tendent donc à générer plus vite. L’ordre n’est pas strict : Q3_K_L (69.38) est plus lent que Q4_K_S (76.71), le noyau de chaque type compte.",
          "**Votre matériel différera.** Voyez-y un essai de référence, pas une promesse."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "Comment choisir un niveau",
        "items": [
          "**Étape 1, tenir en mémoire :** la taille du fichier vaut environ paramètres fois bits par poids divisé par 8 (notre calcul). Pour 8B paramètres en Q4_K_M, cela donne environ 4.6 GiB (4.9 GB), proche des 4.58 GiB du tableau.",
          "**Étape 2, garder de la place pour le contexte :** le cache K/V et l’environnement d’exécution demandent de la mémoire en plus du fichier.",
          "**Étape 3, prendre le plus grand type qui tient :** de Q4_K_M vers le haut, chaque palier coûte plus de mémoire et réduit la variation de perplexité (Q5_K_M +0.0569, Q6_K +0.0217, Q8_0 +0.0026).",
          "**Étape 4, éviter Q3_K_M (4.00 bits par poids) et en dessous sauf contrainte :** Q3_K_M et Q2_K montrent des écarts bien plus grands sur le modèle de test. Un modèle plus grand à moins de bits peut parfois encore battre un plus petit à plus de bits ; testez donc les deux sur votre tâche.",
          "**Étape 5, tester votre propre tâche :** la perplexité mesure la prédiction de texte, pas le code, les maths ni l’usage d’outils."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ, MXFP4 et NVFP4",
        "items": [
          "**Types IQ :** llama.cpp liste des variantes IQ1 à IQ4. Dans le tableau du README, IQ4_XS fait 4.46 bits par poids pour 4.17 GiB, entre Q3_K_M et Q4_K_M en taille ; il n’indique aucune perplexité pour ce type, nous n’en donnons donc pas.",
          "**MXFP4 :** gpt-oss a été publié avec ses poids de mélange d’experts en MXFP4 à 4.25 bits par paramètre, selon la page Ollama ; llama.cpp liste un type de fichier MXFP4_MOE pour ces modèles.",
          "**NVFP4 :** llama.cpp liste un type de fichier NVFP4, et Ollama propose des tags nvfp4 et mxfp8 pour qwen3.6. Nous n’avons trouvé aucun chiffre publié de perplexité ou de vitesse pour eux, nous n’en donnons donc pas.",
          "**La prise en charge matérielle varie.** Vérifiez l’éditeur du modèle et votre environnement avant de choisir ces formats."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "Quantification du cache KV",
        "items": [
          "**Réglage distinct :** la quantification des poids (le fichier téléchargé) et celle du cache K/V (la mémoire du contexte) sont indépendantes.",
          "**Ollama :** selon la FAQ d’Ollama, `OLLAMA_KV_CACHE_TYPE` accepte f16 (par défaut), q8_0 (environ la moitié de la mémoire de f16, « a very small loss in precision ») et q4_0 (environ un quart, « small-medium loss », parfois plus visible sur de grands contextes). Il exige Flash Attention et s’applique à tous les modèles.",
          "**llama.cpp :** `--cache-type-k` et `--cache-type-v` acceptent f32, f16, bf16, f8_e4m3, q8_0, q4_0, q4_1, iq4_nl, q5_0 et q5_1 ; la valeur par défaut est f16.",
          "**Dépend du modèle :** Ollama note que l’effet dépend du modèle et de la tâche, et que les modèles à fort nombre GQA (par exemple Qwen2) peuvent être plus touchés."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "Idées reçues",
        "items": [
          "« La quantification ne change pas la vitesse. » Dans le tableau de llama.cpp, la vitesse de génération diffère selon le type sur la même configuration.",
          "« Le 4 bits convient toujours. » L’écart mesuré sur Llama-3-8B est faible pour Q4_K_M, mais c’est un modèle et une mesure ; vérifiez votre propre tâche.",
          "« Il faut Q8 par sécurité. » Q8_0 ajoute +0.0026 de perplexité là-bas, mais demande environ 1,7 fois la mémoire de Q4_K_M.",
          "« On peut restaurer un fichier quantifié. » La quantification élimine de l’information ; reconvertir en F16 ne la récupère pas.",
          "« La taille du fichier est la mémoire nécessaire. » Le contexte (cache K/V) et l’environnement s’y ajoutent."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qu’est-ce que la quantification d’un LLM ?",
            "a": "La quantification stocke les poids d’un modèle avec moins de bits, ce qui réduit la taille du fichier et la mémoire utilisée, au prix d’une certaine précision. La vitesse peut aussi changer selon le type et le matériel."
          },
          {
            "q": "Quel niveau de quantification utiliser ?",
            "a": "Prenez le plus grand type qui tient dans votre mémoire en gardant de la place pour le contexte. Q4_K_M est notre point de départ suggéré : llama.cpp le donne à 4.89 bits par poids et +0.1754 de perplexité sur Llama-3-8B."
          },
          {
            "q": "La quantification réduit-elle la précision ?",
            "a": "Oui. Dans les notes de llama.cpp pour Llama-3-8B, la variation de perplexité est de +0.0026 pour Q8_0, +0.0217 pour Q6_K, +0.0569 pour Q5_K_M, +0.1754 pour Q4_K_M, +0.6569 pour Q3_K_M et +3.5199 pour Q2_K. D’autres modèles et tâches peuvent différer."
          },
          {
            "q": "Q4 ou Q5 : lequel est meilleur ?",
            "a": "Q5_K_M a la plus faible variation de perplexité (+0.0569 contre +0.1754) et un fichier plus gros (5.33 contre 4.58 GiB pour Llama 3.1 8B). S’il tient avec de la place pour le contexte, il est plus proche de l’original ; sinon prenez Q4_K_M."
          },
          {
            "q": "Q8 vaut-il le coup ?",
            "a": "Q8_0 est le plus proche de l’original dans le tableau (+0.0026) pour 7.95 GiB contre 4.58 GiB pour Q4_K_M. Il ne vaut le coup que si vous avez de la mémoire à revendre et que votre tâche montre une différence."
          },
          {
            "q": "Q4 ou Q8 pour coder ?",
            "a": "Nous n’avons aucune mesure propre au code. Les chiffres publiés sont des perplexités, une mesure de prédiction de texte ; exécutez votre propre tâche de code aux deux niveaux et comparez."
          },
          {
            "q": "Existe-t-il un Q6 ou un Q7 ?",
            "a": "Q6_K est un type standard (6.56 bits par poids, 6.14 GiB pour Llama 3.1 8B). llama.cpp ne liste pas de type Q7 ; le palier suivant est Q8_0."
          },
          {
            "q": "Que signifient IQ, MXFP4 et NVFP4 ?",
            "a": "Les types IQ sont des i-quants, des formats non linéaires pour les faibles largeurs de bits. MXFP4 et NVFP4 sont des formats flottants 4 bits que llama.cpp liste comme types de fichier. Nous ne donnons ni qualité ni vitesse pour eux, faute de chiffres publiés trouvés."
          },
          {
            "q": "La quantification affecte-t-elle la longueur de contexte ?",
            "a": "Non. La quantification change les poids, pas le contexte maximal que prend en charge un modèle. Le cache K/V qui contient le contexte consomme de la mémoire en plus et peut être quantifié séparément."
          },
          {
            "q": "Puis-je ramener un modèle Q4 à la pleine précision ?",
            "a": "Non. La quantification élimine de l’information ; reconvertir un fichier quantifié en F16 ne restitue pas les poids d’origine. llama-quantize avertit aussi que requantifier des tenseurs déjà quantifiés peut dégrader fortement la qualité."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- Bits par poids, tailles, vitesses et exemple mémoire 70B (consulté le 2026-12-11).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- Liste des types et notes de perplexité sur Llama-3-8B (consulté le 2026-12-11).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- Types de fichier dont MXFP4_MOE et NVFP4 (consulté le 2026-12-11).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- Dernière version b13171, publiée le 2026-12-11.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- Options de type de cache KV (consulté le 2026-12-11).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- Valeurs et notes d’OLLAMA_KV_CACHE_TYPE (consulté le 2026-12-11).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- MXFP4 à 4.25 bits par paramètre (consulté le 2026-12-11).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- Tags nvfp4 et mxfp8 (consulté le 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, publiée le 2026-12-05."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4, Q5 ou Q8 : quel niveau de quantification choisir en 2026 ?",
      "description": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ et MXFP4 comparés d’après les bits par poids, tailles de fichier et variations de perplexité publiés par llama.cpp, plus les types de cache KV.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/fr/local-llms/quantization-levels-comparison",
      "inLanguage": "fr",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qu’est-ce que la quantification d’un LLM ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La quantification stocke les poids d’un modèle avec moins de bits, ce qui réduit la taille du fichier et la mémoire utilisée, au prix d’une certaine précision. La vitesse peut aussi changer selon le type et le matériel."
          }
        },
        {
          "@type": "Question",
          "name": "Quel niveau de quantification utiliser ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Prenez le plus grand type qui tient dans votre mémoire en gardant de la place pour le contexte. Q4_K_M est notre point de départ suggéré : llama.cpp le donne à 4.89 bits par poids et +0.1754 de perplexité sur Llama-3-8B."
          }
        },
        {
          "@type": "Question",
          "name": "La quantification réduit-elle la précision ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Dans les notes de llama.cpp pour Llama-3-8B, la variation de perplexité est de +0.0026 pour Q8_0, +0.0217 pour Q6_K, +0.0569 pour Q5_K_M, +0.1754 pour Q4_K_M, +0.6569 pour Q3_K_M et +3.5199 pour Q2_K. D’autres modèles et tâches peuvent différer."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 ou Q5 : lequel est meilleur ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_M a la plus faible variation de perplexité (+0.0569 contre +0.1754) et un fichier plus gros (5.33 contre 4.58 GiB pour Llama 3.1 8B). S’il tient avec de la place pour le contexte, il est plus proche de l’original ; sinon prenez Q4_K_M."
          }
        },
        {
          "@type": "Question",
          "name": "Q8 vaut-il le coup ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0 est le plus proche de l’original dans le tableau (+0.0026) pour 7.95 GiB contre 4.58 GiB pour Q4_K_M. Il ne vaut le coup que si vous avez de la mémoire à revendre et que votre tâche montre une différence."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 ou Q8 pour coder ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nous n’avons aucune mesure propre au code. Les chiffres publiés sont des perplexités, une mesure de prédiction de texte ; exécutez votre propre tâche de code aux deux niveaux et comparez."
          }
        },
        {
          "@type": "Question",
          "name": "Existe-t-il un Q6 ou un Q7 ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K est un type standard (6.56 bits par poids, 6.14 GiB pour Llama 3.1 8B). llama.cpp ne liste pas de type Q7 ; le palier suivant est Q8_0."
          }
        },
        {
          "@type": "Question",
          "name": "Que signifient IQ, MXFP4 et NVFP4 ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les types IQ sont des i-quants, des formats non linéaires pour les faibles largeurs de bits. MXFP4 et NVFP4 sont des formats flottants 4 bits que llama.cpp liste comme types de fichier. Nous ne donnons ni qualité ni vitesse pour eux, faute de chiffres publiés trouvés."
          }
        },
        {
          "@type": "Question",
          "name": "La quantification affecte-t-elle la longueur de contexte ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. La quantification change les poids, pas le contexte maximal que prend en charge un modèle. Le cache K/V qui contient le contexte consomme de la mémoire en plus et peut être quantifié séparément."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je ramener un modèle Q4 à la pleine précision ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. La quantification élimine de l’information ; reconvertir un fichier quantifié en F16 ne restitue pas les poids d’origine. llama-quantize avertit aussi que requantifier des tenseurs déjà quantifiés peut dégrader fortement la qualité."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Types de quantification de llama.cpp comparés",
      "inLanguage": "fr",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16 bits par poids, 2.95 GiB (Llama 3.1 8B), variation de perplexité +3.5199 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00 bits par poids, 3.74 GiB (Llama 3.1 8B), variation de perplexité +0.6569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46 bits par poids, 4.17 GiB (Llama 3.1 8B), variation de perplexité — (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89 bits par poids, 4.58 GiB (Llama 3.1 8B), variation de perplexité +0.1754 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70 bits par poids, 5.33 GiB (Llama 3.1 8B), variation de perplexité +0.0569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56 bits par poids, 6.14 GiB (Llama 3.1 8B), variation de perplexité +0.0217 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50 bits par poids, 7.95 GiB (Llama 3.1 8B), variation de perplexité +0.0026 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00 bits par poids, 14.96 GiB (Llama 3.1 8B), variation de perplexité ref."
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4・Q5・Q8の違い：2026年はどの量子化レベルを選ぶべきか",
    "seoTitle": "Q4・Q5・Q8の量子化比較：サイズ・品質・速度（2026）",
    "intro": "**Q4_K_Mは一般的な出発点です。llama.cpp自身の表では4.89ビット/重み、Llama-3-8Bでperplexity +0.1754で、Q8_0は8.50ビットで+0.0026しか増えません。** 4ビット未満では品質低下が急に大きくなり（Q2_K：+3.5199）、速度も型によって異なります。メモリに収まる最大の型を選んでください。",
    "metaDescription": "llama.cppが公表するビット/重み、ファイルサイズ、perplexity変化でQ4_K_M、Q5_K_M、Q6_K、Q8_0、IQ、MXFP4を比較。KVキャッシュの型も解説。",
    "heroImage": "/images/quantization-levels-comparison-hero-ja.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_Mは一般的な出発点です。llama.cpp自身の表では4.89ビット/重み、Llama-3-8Bでperplexity +0.1754で、Q8_0は8.50ビットで+0.0026しか増えません。** 4ビット未満では品質低下が急に大きくなり（Q2_K：+3.5199）、速度も型によって異なります。メモリに収まる最大の型を選んでください。",
    "readTime": "8分で読める",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "LLM量子化とは",
        "anchor": "#featured-snippet"
      },
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "クイックファクト",
        "anchor": "#quick-facts"
      },
      {
        "label": "量子化タイプの比較",
        "anchor": "#levels"
      },
      {
        "label": "量子化で速度は変わるか",
        "anchor": "#speed"
      },
      {
        "label": "レベルの選び方",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ、MXFP4、NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "KVキャッシュの量子化",
        "anchor": "#kv-cache"
      },
      {
        "label": "よくある誤解",
        "anchor": "#misconceptions"
      },
      {
        "label": "よくある質問",
        "anchor": "#faq"
      },
      {
        "label": "出典",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "LLM量子化とは",
        "content": "LLMの量子化は、モデルの重みをより少ないビット数で保存する手法で、精度をいくらか犠牲にして、ファイルサイズと必要メモリを小さくします。",
        "items": [
          "**Q4_0、Q8_0：** 単純なブロック形式。数字は名目上のビット幅です。",
          "**Q3_K_M、Q4_K_M、Q5_K_M、Q6_K：** K-quants（混合精度方式）。S、M、Lは小・中・大のバリアントを表します。",
          "**IQ4_XS、IQ3_M、IQ2_S：** i-quants。少ないビット数向けの非線形形式で、重要度行列（imatrix）で精度低下を抑えられます。",
          "**MXFP4、NVFP4：** llama.cppがファイルタイプとして挙げる4ビット浮動小数点形式（MXFP4_MOE、NVFP4）。"
        ],
        "note": "メモリが限られたマシンでは、Q4_K_Mを出発点として勧めます。"
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "llama.cppが公表する数値では、Q4_K_Mは4.89ビット/重みでLlama-3-8Bのperplexityが+0.1754、Q8_0は8.50ビットで+0.0026、Q2_Kは+3.5199です。そのため、コンテキスト分の余裕を残してメモリに収まる最大のレベルを選ぶのが妥当な目安です。"
          },
          {
            "type": "plain-terms",
            "text": "量子化は、写真を圧縮するようにモデルを小さくして少ないメモリに収める手法です。4ビット版は元より大幅に小さく、テストモデルでの品質変化は小さい一方、2ビットでは品質の損失がはるかに大きくなります。perplexityは文章予測の指標なので、自分の用途で試してください。"
          }
        ],
        "items": [
          "**Q4_K_M：** 4.89ビット/重み、Llama 3.1 8Bで4.58 GiB、perplexity +0.1754（llama.cpp）。",
          "**Q5_K_MとQ6_K：** 5.70／6.56ビット/重みでperplexity +0.0569／+0.0217。",
          "**Q8_0：** 8.50ビット/重み、perplexity +0.0026。ファイルサイズはQ4_K_Mの約1.7倍。",
          "**Q3_K_M（重みあたり4.00ビット）以下：** 同じテストモデルで、Q3_K_Mは+0.6569、Q2_Kは+3.5199増えます。",
          "**速度は異なる：** llama.cppの表では、テキスト生成は名前のない1つの環境で29.17トークン/秒（F16）から79.85（Q2_K）まで幅があります。",
          "**テストモデルが違う：** サイズはLlama 3.1 8B、perplexityはLlama-3-8Bの値です。1つの実験として読まないでください。",
          "**当サイトの計算：** Llama 3.1 70BはQ4_K_Mで43.1 GB、元のサイズは280.9 GBで、約85%小さくなります。"
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "クイックファクト",
        "items": [
          "**Q4_K_M：** 4.89ビット/重み、4.58 GiB（Llama 3.1 8B）、perplexity +0.1754（Llama-3-8B）。",
          "**Q8_0：** 8.50ビット/重み、7.95 GiB、perplexity +0.0026。",
          "**Q2_K：** 3.16ビット/重み、2.95 GiB、perplexity +3.5199。",
          "**70Bの例：** Q4_K_Mで43.1 GB、元は280.9 GB（llama.cpp README、Llama 3.1）。",
          "**K/Vキャッシュ：** Ollamaの標準はf16。q8_0は約半分、q4_0は約4分の1のメモリを使います。"
        ]
      },
      "levels": {
        "id": "levels",
        "title": "量子化タイプの比較",
        "rows": [
          {
            "タイプ": "Q2_K",
            "ビット/重み": "3.16",
            "サイズ(GiB)": "2.95",
            "perplexity変化": "+3.5199",
            "トークン/秒": "79.85"
          },
          {
            "タイプ": "Q3_K_M",
            "ビット/重み": "4.00",
            "サイズ(GiB)": "3.74",
            "perplexity変化": "+0.6569",
            "トークン/秒": "71.68"
          },
          {
            "タイプ": "IQ4_XS",
            "ビット/重み": "4.46",
            "サイズ(GiB)": "4.17",
            "perplexity変化": "—",
            "トークン/秒": "77.51"
          },
          {
            "タイプ": "Q4_K_M",
            "ビット/重み": "4.89",
            "サイズ(GiB)": "4.58",
            "perplexity変化": "+0.1754",
            "トークン/秒": "71.93"
          },
          {
            "タイプ": "Q5_K_M",
            "ビット/重み": "5.70",
            "サイズ(GiB)": "5.33",
            "perplexity変化": "+0.0569",
            "トークン/秒": "67.23"
          },
          {
            "タイプ": "Q6_K",
            "ビット/重み": "6.56",
            "サイズ(GiB)": "6.14",
            "perplexity変化": "+0.0217",
            "トークン/秒": "58.67"
          },
          {
            "タイプ": "Q8_0",
            "ビット/重み": "8.50",
            "サイズ(GiB)": "7.95",
            "perplexity変化": "+0.0026",
            "トークン/秒": "50.93"
          },
          {
            "タイプ": "F16",
            "ビット/重み": "16.00",
            "サイズ(GiB)": "14.96",
            "perplexity変化": "ref.",
            "トークン/秒": "29.17"
          }
        ],
        "columns": [
          "タイプ",
          "ビット/重み",
          "サイズ(GiB)",
          "perplexity変化",
          "トークン/秒"
        ],
        "note": "ビット/重み、サイズ、トークン/秒：llama.cpp quantize README、Llama 3.1 8B（128トークンのテキスト生成。READMEはハードウェアを明記していません）。perplexity変化：quantize.cppのLlama-3-8Bに関する注記。「—」＝記載なし、「基準」＝基準形式（F16はMistral-7Bに対する値）。変化が小さいほど元に近い値です。"
      },
      "speed": {
        "id": "speed",
        "title": "量子化で速度は変わるか",
        "items": [
          "**はい、llama.cppの表では変わります：** READMEの環境（詳細は記載なし）で、テキスト生成は79.85トークン/秒（Q2_K）から71.93（Q4_K_M）、50.93（Q8_0）、29.17（F16）へ下がります。",
          "**プロンプト処理は差が小さい：** 同じ表では、512トークンで全タイプとも709〜923トークン/秒です。",
          "**当サイトの解釈：** 1トークン生成するたびに重みをメモリから読むため、ファイルが小さいほど速くなる傾向があります。ただし順序は厳密ではなく、Q3_K_L（69.38）はQ4_K_S（76.71）より遅いので、タイプごとのカーネルも影響します。",
          "**お使いのハードウェアでは異なります。** 1回の参考実行として見てください。保証ではありません。"
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "レベルの選び方",
        "items": [
          "**手順1、メモリに収める：** ファイルサイズは、おおよそパラメータ数×ビット/重み÷8です（当サイトの計算）。8BパラメータのQ4_K_Mなら約4.6 GiB（4.9 GB）で、表の4.58 GiBに近い値です。",
          "**手順2、コンテキスト分を残す：** K/Vキャッシュと実行環境には、ファイルとは別にメモリが必要です。",
          "**手順3、収まる最大のタイプを選ぶ：** Q4_K_Mより上では、段階が上がるごとにメモリが増え、perplexity変化が小さくなります（Q5_K_M +0.0569、Q6_K +0.0217、Q8_0 +0.0026）。",
          "**手順4、やむを得ない場合を除きQ3_K_M（重みあたり4.00ビット）以下は避ける：** Q3_K_MとQ2_Kはテストモデルで変化がはるかに大きくなります。ビット数が少なくても大きいモデルが小さいモデルを上回る可能性があるため、自分の用途で両方試してください。",
          "**手順5、自分の用途で試す：** perplexityは文章予測を測るもので、コーディング、数学、ツール利用は測りません。"
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ、MXFP4、NVFP4",
        "items": [
          "**IQタイプ：** llama.cppはIQ1〜IQ4のバリアントを挙げています。READMEの表ではIQ4_XSは4.46ビット/重み、4.17 GiBで、サイズはQ3_K_MとQ4_K_Mの間です。perplexityの値は記載がないため、当サイトも示しません。",
          "**MXFP4：** Ollamaのライブラリページによると、gpt-ossはMixture-of-Expertsの重みをパラメータあたり4.25ビットのMXFP4で公開されました。llama.cppにはこうしたモデル向けのMXFP4_MOEというファイルタイプがあります。",
          "**NVFP4：** llama.cppはNVFP4ファイルタイプを挙げており、Ollamaはqwen3.6にnvfp4とmxfp8のタグを提供しています。公表されたperplexityや速度の数値は見つからなかったため、示しません。",
          "**ハードウェアの対応状況はさまざまです。** これらの形式を選ぶ前に、モデルの公開元と実行環境を確認してください。"
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "KVキャッシュの量子化",
        "items": [
          "**別の設定：** 重みの量子化（ダウンロードするファイル）とK/Vキャッシュの量子化（コンテキスト用メモリ）は独立しています。",
          "**Ollama：** OllamaのFAQによると、`OLLAMA_KV_CACHE_TYPE`はf16（標準）、q8_0（f16の約半分のメモリ、\"a very small loss in precision\"）、q4_0（約4分の1、\"small-medium loss\"で、大きいコンテキストほど目立つ場合がある）を受け付けます。Flash Attentionが必要で、全モデルに適用されます。",
          "**llama.cpp：** `--cache-type-k`と`--cache-type-v`は、f32、f16、bf16、f8_e4m3、q8_0、q4_0、q4_1、iq4_nl、q5_0、q5_1を受け付けます。標準はf16です。",
          "**モデル依存：** Ollamaは、影響はモデルとタスクによって異なり、GQA数が多いモデル（例：Qwen2）は影響が大きい場合があると述べています。"
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "よくある誤解",
        "items": [
          "「量子化で速度は変わらない。」llama.cppの表では、同じ環境でもタイプによって生成速度が異なります。",
          "「4ビットなら常に問題ない。」Llama-3-8BでのQ4_K_Mの変化は小さいですが、1つのモデルと1つの指標の結果です。自分の用途で確認してください。",
          "「安全のためにQ8が必要。」Q8_0の増加分はそこでは+0.0026ですが、Q4_K_Mの約1.7倍のメモリが必要です。",
          "「量子化したファイルは元に戻せる。」量子化は情報を捨てるため、F16に再変換しても戻りません。",
          "「ファイルサイズが必要メモリ。」コンテキスト（K/Vキャッシュ）と実行環境の分が加わります。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LLM量子化とは何ですか？",
            "a": "量子化は、モデルの重みをより少ないビット数で保存し、精度をいくらか犠牲にしてファイルサイズとメモリ使用量を減らす手法です。タイプとハードウェアによっては速度も変わります。"
          },
          {
            "q": "どの量子化レベルを使えばよいですか？",
            "a": "コンテキスト分の余裕を残してメモリに収まる最大のタイプを選びます。出発点にはQ4_K_Mを勧めます。llama.cppの記載では4.89ビット/重み、Llama-3-8Bでperplexity +0.1754です。"
          },
          {
            "q": "量子化で精度は下がりますか？",
            "a": "はい。llama.cppのLlama-3-8Bに関する注記では、perplexity変化はQ8_0が+0.0026、Q6_Kが+0.0217、Q5_K_Mが+0.0569、Q4_K_Mが+0.1754、Q3_K_Mが+0.6569、Q2_Kが+3.5199です。他のモデルやタスクでは異なる場合があります。"
          },
          {
            "q": "Q4とQ5はどちらが良いですか？",
            "a": "Q5_K_Mの方がperplexity変化が小さく（+0.0569対+0.1754）、ファイルは大きくなります（Llama 3.1 8Bで5.33対4.58 GiB）。コンテキスト分の余裕を残して収まるなら元に近く、収まらなければQ4_K_Mを使ってください。"
          },
          {
            "q": "Q8は価値がありますか？",
            "a": "Q8_0は表の中で元に最も近く（+0.0026）、サイズは7.95 GiBでQ4_K_Mの4.58 GiBより大きくなります。メモリに余裕があり、自分のタスクで差が出る場合に限って価値があります。"
          },
          {
            "q": "コーディングにはQ4とQ8のどちらですか？",
            "a": "コーディング専用の測定はありません。公表されている数値は文章予測の指標であるperplexityです。自分のコーディングタスクを両方のレベルで実行して比べてください。"
          },
          {
            "q": "Q6やQ7はありますか？",
            "a": "Q6_Kは標準タイプです（6.56ビット/重み、Llama 3.1 8Bで6.14 GiB）。llama.cppにQ7タイプはなく、次の段階はQ8_0です。"
          },
          {
            "q": "IQ、MXFP4、NVFP4とは何ですか？",
            "a": "IQタイプは低ビット幅向けの非線形形式であるi-quantsです。MXFP4とNVFP4は、llama.cppがファイルタイプとして挙げる4ビット浮動小数点形式です。公表された数値が見つからなかったため、品質や速度の数値は示していません。"
          },
          {
            "q": "量子化はコンテキスト長に影響しますか？",
            "a": "いいえ。量子化が変えるのは重みであり、モデルが対応する最大コンテキストではありません。コンテキストを保持するK/Vキャッシュは追加のメモリを使い、別に量子化できます。"
          },
          {
            "q": "Q4モデルを元の精度に戻せますか？",
            "a": "いいえ。量子化は情報を捨てるため、量子化済みファイルをF16に変換しても元の重みは戻りません。llama-quantizeも、量子化済みテンソルの再量子化は品質を大きく下げうると警告しています。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- ビット/重み、サイズ、速度、70Bのメモリ例（2026-12-11閲覧）。",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- タイプ一覧とLlama-3-8Bのperplexity注記（2026-12-11閲覧）。",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- MXFP4_MOEとNVFP4を含むファイルタイプ（2026-12-11閲覧）。",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- 最新リリースb13171、2026-12-11公開。",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- KVキャッシュ型のオプション（2026-12-11閲覧）。",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- OLLAMA_KV_CACHE_TYPEの値と注記（2026-12-11閲覧）。",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- パラメータあたり4.25ビットのMXFP4（2026-12-11閲覧）。",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- nvfp4とmxfp8のタグ（2026-12-11閲覧）。",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22、2026-12-05リリース。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4・Q5・Q8の違い：2026年はどの量子化レベルを選ぶべきか",
      "description": "llama.cppが公表するビット/重み、ファイルサイズ、perplexity変化でQ4_K_M、Q5_K_M、Q6_K、Q8_0、IQ、MXFP4を比較。KVキャッシュの型も解説。",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/ja/local-llms/quantization-levels-comparison",
      "inLanguage": "ja",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ja",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "LLM量子化とは何ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "量子化は、モデルの重みをより少ないビット数で保存し、精度をいくらか犠牲にしてファイルサイズとメモリ使用量を減らす手法です。タイプとハードウェアによっては速度も変わります。"
          }
        },
        {
          "@type": "Question",
          "name": "どの量子化レベルを使えばよいですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "コンテキスト分の余裕を残してメモリに収まる最大のタイプを選びます。出発点にはQ4_K_Mを勧めます。llama.cppの記載では4.89ビット/重み、Llama-3-8Bでperplexity +0.1754です。"
          }
        },
        {
          "@type": "Question",
          "name": "量子化で精度は下がりますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。llama.cppのLlama-3-8Bに関する注記では、perplexity変化はQ8_0が+0.0026、Q6_Kが+0.0217、Q5_K_Mが+0.0569、Q4_K_Mが+0.1754、Q3_K_Mが+0.6569、Q2_Kが+3.5199です。他のモデルやタスクでは異なる場合があります。"
          }
        },
        {
          "@type": "Question",
          "name": "Q4とQ5はどちらが良いですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_Mの方がperplexity変化が小さく（+0.0569対+0.1754）、ファイルは大きくなります（Llama 3.1 8Bで5.33対4.58 GiB）。コンテキスト分の余裕を残して収まるなら元に近く、収まらなければQ4_K_Mを使ってください。"
          }
        },
        {
          "@type": "Question",
          "name": "Q8は価値がありますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0は表の中で元に最も近く（+0.0026）、サイズは7.95 GiBでQ4_K_Mの4.58 GiBより大きくなります。メモリに余裕があり、自分のタスクで差が出る場合に限って価値があります。"
          }
        },
        {
          "@type": "Question",
          "name": "コーディングにはQ4とQ8のどちらですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "コーディング専用の測定はありません。公表されている数値は文章予測の指標であるperplexityです。自分のコーディングタスクを両方のレベルで実行して比べてください。"
          }
        },
        {
          "@type": "Question",
          "name": "Q6やQ7はありますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_Kは標準タイプです（6.56ビット/重み、Llama 3.1 8Bで6.14 GiB）。llama.cppにQ7タイプはなく、次の段階はQ8_0です。"
          }
        },
        {
          "@type": "Question",
          "name": "IQ、MXFP4、NVFP4とは何ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IQタイプは低ビット幅向けの非線形形式であるi-quantsです。MXFP4とNVFP4は、llama.cppがファイルタイプとして挙げる4ビット浮動小数点形式です。公表された数値が見つからなかったため、品質や速度の数値は示していません。"
          }
        },
        {
          "@type": "Question",
          "name": "量子化はコンテキスト長に影響しますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。量子化が変えるのは重みであり、モデルが対応する最大コンテキストではありません。コンテキストを保持するK/Vキャッシュは追加のメモリを使い、別に量子化できます。"
          }
        },
        {
          "@type": "Question",
          "name": "Q4モデルを元の精度に戻せますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。量子化は情報を捨てるため、量子化済みファイルをF16に変換しても元の重みは戻りません。llama-quantizeも、量子化済みテンソルの再量子化は品質を大きく下げうると警告しています。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "llama.cppの量子化タイプ比較",
      "inLanguage": "ja",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16ビット/重み、2.95 GiB（Llama 3.1 8B）、perplexity変化+3.5199（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00ビット/重み、3.74 GiB（Llama 3.1 8B）、perplexity変化+0.6569（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46ビット/重み、4.17 GiB（Llama 3.1 8B）、perplexity変化—（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89ビット/重み、4.58 GiB（Llama 3.1 8B）、perplexity変化+0.1754（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70ビット/重み、5.33 GiB（Llama 3.1 8B）、perplexity変化+0.0569（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56ビット/重み、6.14 GiB（Llama 3.1 8B）、perplexity変化+0.0217（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50ビット/重み、7.95 GiB（Llama 3.1 8B）、perplexity変化+0.0026（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00ビット/重み、14.96 GiB（Llama 3.1 8B）、perplexity変化ref。"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4、Q5还是Q8：2026年该选哪个量化等级？",
    "seoTitle": "Q4、Q5、Q8量化对比：体积、质量、速度（2026）",
    "intro": "**Q4_K_M是常见的起点：llama.cpp自己的表格给出它在Llama-3-8B上为4.89比特每权重、困惑度+0.1754，而Q8_0在8.50比特时仅增加+0.0026。** 低于4比特后质量损失迅速增大（Q2_K：+3.5199），速度也因类型而异，因此请选择内存能容纳的最大类型。",
    "metaDescription": "依据llama.cpp公布的每权重比特数、文件大小和困惑度变化，对比Q4_K_M、Q5_K_M、Q6_K、Q8_0、IQ和MXFP4，并说明KV缓存类型。",
    "heroImage": "/images/quantization-levels-comparison-hero-zh.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_M是常见的起点：llama.cpp自己的表格给出它在Llama-3-8B上为4.89比特每权重、困惑度+0.1754，而Q8_0在8.50比特时仅增加+0.0026。** 低于4比特后质量损失迅速增大（Q2_K：+3.5199），速度也因类型而异，因此请选择内存能容纳的最大类型。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "什么是LLM量化？",
        "anchor": "#featured-snippet"
      },
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "速览",
        "anchor": "#quick-facts"
      },
      {
        "label": "量化类型对比",
        "anchor": "#levels"
      },
      {
        "label": "量化会改变速度吗？",
        "anchor": "#speed"
      },
      {
        "label": "如何选择等级",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ、MXFP4与NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "KV缓存量化",
        "anchor": "#kv-cache"
      },
      {
        "label": "常见误解",
        "anchor": "#misconceptions"
      },
      {
        "label": "常见问题",
        "anchor": "#faq"
      },
      {
        "label": "来源",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "什么是LLM量化？",
        "content": "LLM量化是用更少的比特数存储模型权重，以牺牲一定精度为代价，缩小文件体积和所需内存。",
        "items": [
          "**Q4_0、Q8_0：** 简单的分块格式；数字是名义位宽。",
          "**Q3_K_M、Q4_K_M、Q5_K_M、Q6_K：** K-quants，混合精度方案；S、M、L分别表示小、中、大变体。",
          "**IQ4_XS、IQ3_M、IQ2_S：** i-quants，为更少比特数设计的非线性格式；重要性矩阵（imatrix）可以减小其精度损失。",
          "**MXFP4、NVFP4：** llama.cpp列为文件类型的4比特浮点格式（MXFP4_MOE、NVFP4）。"
        ],
        "note": "对于内存有限的机器，我们建议从Q4_K_M开始。"
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "按llama.cpp公布的数据，Q4_K_M在4.89比特每权重时于Llama-3-8B上的困惑度为+0.1754，Q8_0在8.50比特时为+0.0026，Q2_K为+3.5199；因此一个合理的经验法则是：在给上下文留出空间的前提下，选择内存能容纳的最大等级。"
          },
          {
            "type": "plain-terms",
            "text": "量化就像压缩照片，让模型占用更少内存。4比特版本比原模型小得多，在测试模型上测得的质量变化很小；降到2比特则损失大得多。困惑度衡量的是文本预测，所以请在自己的任务上测试。"
          }
        ],
        "items": [
          "**Q4_K_M：** 4.89比特每权重，Llama 3.1 8B为4.58 GiB，困惑度+0.1754（llama.cpp）。",
          "**Q5_K_M与Q6_K：** 5.70和6.56比特每权重时，困惑度分别为+0.0569和+0.0217。",
          "**Q8_0：** 8.50比特每权重，困惑度+0.0026；文件约为Q4_K_M的1.7倍。",
          "**Q3_K_M（每权重4.00比特）及更低级别：** 同一测试模型上，Q3_K_M增加+0.6569，Q2_K增加+3.5199。",
          "**速度不同：** 在llama.cpp的表中，文本生成速度在一套未具名的配置上从29.17词元/秒（F16）到79.85（Q2_K）不等。",
          "**测试模型不同：** 大小来自Llama 3.1 8B，困惑度来自Llama-3-8B；请不要当作同一个实验来读。",
          "**我们的计算：** Llama 3.1 70B在Q4_K_M下为43.1 GB，原始大小为280.9 GB，约小85%。"
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "速览",
        "items": [
          "**Q4_K_M：** 4.89比特每权重，4.58 GiB（Llama 3.1 8B），困惑度+0.1754（Llama-3-8B）。",
          "**Q8_0：** 8.50比特每权重，7.95 GiB，困惑度+0.0026。",
          "**Q2_K：** 3.16比特每权重，2.95 GiB，困惑度+3.5199。",
          "**70B示例：** Q4_K_M为43.1 GB，原始为280.9 GB（llama.cpp README，Llama 3.1）。",
          "**K/V缓存：** Ollama默认为f16；q8_0约用一半内存，q4_0约用四分之一。"
        ]
      },
      "levels": {
        "id": "levels",
        "title": "量化类型对比",
        "rows": [
          {
            "类型": "Q2_K",
            "比特/权重": "3.16",
            "大小(GiB)": "2.95",
            "困惑度变化": "+3.5199",
            "词元/秒": "79.85"
          },
          {
            "类型": "Q3_K_M",
            "比特/权重": "4.00",
            "大小(GiB)": "3.74",
            "困惑度变化": "+0.6569",
            "词元/秒": "71.68"
          },
          {
            "类型": "IQ4_XS",
            "比特/权重": "4.46",
            "大小(GiB)": "4.17",
            "困惑度变化": "—",
            "词元/秒": "77.51"
          },
          {
            "类型": "Q4_K_M",
            "比特/权重": "4.89",
            "大小(GiB)": "4.58",
            "困惑度变化": "+0.1754",
            "词元/秒": "71.93"
          },
          {
            "类型": "Q5_K_M",
            "比特/权重": "5.70",
            "大小(GiB)": "5.33",
            "困惑度变化": "+0.0569",
            "词元/秒": "67.23"
          },
          {
            "类型": "Q6_K",
            "比特/权重": "6.56",
            "大小(GiB)": "6.14",
            "困惑度变化": "+0.0217",
            "词元/秒": "58.67"
          },
          {
            "类型": "Q8_0",
            "比特/权重": "8.50",
            "大小(GiB)": "7.95",
            "困惑度变化": "+0.0026",
            "词元/秒": "50.93"
          },
          {
            "类型": "F16",
            "比特/权重": "16.00",
            "大小(GiB)": "14.96",
            "困惑度变化": "ref.",
            "词元/秒": "29.17"
          }
        ],
        "columns": [
          "类型",
          "比特/权重",
          "大小(GiB)",
          "困惑度变化",
          "词元/秒"
        ],
        "note": "每权重比特数、大小和词元/秒：llama.cpp quantize README，Llama 3.1 8B（128词元文本生成；README未说明硬件）。困惑度变化：quantize.cpp中针对Llama-3-8B的注释；“—”＝未列出数值，“基准”＝基准格式（F16是相对Mistral-7B列出的）。变化越小越接近原始模型。"
      },
      "speed": {
        "id": "speed",
        "title": "量化会改变速度吗？",
        "items": [
          "**会，在llama.cpp的表中：** 在README的配置（未说明）上，文本生成速度从79.85词元/秒（Q2_K）降到71.93（Q4_K_M）、50.93（Q8_0）和29.17（F16）。",
          "**提示词处理差异较小：** 同一张表中，512词元时各类型为709到923词元/秒。",
          "**我们的解读：** 生成每个词元都要从内存读取权重，所以文件越小往往生成越快。但顺序并不严格：Q3_K_L（69.38）比Q4_K_S（76.71）慢，说明每种类型的内核也有影响。",
          "**你的硬件会有差异。** 请把它当作一次参考运行，而不是承诺。"
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "如何选择等级",
        "items": [
          "**步骤1，先放得进内存：** 文件大小约等于参数量×每权重比特数÷8（我们的计算）。8B参数在Q4_K_M下约为4.6 GiB（4.9 GB），与表中的4.58 GiB接近。",
          "**步骤2，给上下文留空间：** K/V缓存和运行环境需要在文件之外额外占用内存。",
          "**步骤3，选能放下的最大类型：** 从Q4_K_M往上，每升一级都更占内存，也使困惑度变化更小（Q5_K_M +0.0569，Q6_K +0.0217，Q8_0 +0.0026）。",
          "**步骤4，除非迫不得已，避免使用Q3_K_M（每权重4.00比特）及更低级别：** 在测试模型上，Q3_K_M和Q2_K的变化大得多。比特更少的大模型也许仍能胜过比特更多的小模型，所以请在自己的任务上两者都测试。",
          "**步骤5，测试自己的任务：** 困惑度衡量文本预测，而不是编程、数学或工具调用。"
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ、MXFP4与NVFP4",
        "items": [
          "**IQ类型：** llama.cpp列出了IQ1到IQ4的变体。README表格中，IQ4_XS为4.46比特每权重、4.17 GiB，大小介于Q3_K_M和Q4_K_M之间；表中没有它的困惑度数值，因此我们也不给出。",
          "**MXFP4：** 根据Ollama库页面，gpt-oss发布时其混合专家权重采用每参数4.25比特的MXFP4；llama.cpp为这类模型列有MXFP4_MOE文件类型。",
          "**NVFP4：** llama.cpp列有NVFP4文件类型，Ollama为qwen3.6提供nvfp4和mxfp8标签。我们没有找到它们公布的困惑度或速度数据，因此不给出数值。",
          "**硬件支持各不相同。** 选择这些格式之前，请先查看模型发布方和你的运行环境。"
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "KV缓存量化",
        "items": [
          "**独立设置：** 权重量化（你下载的文件）与K/V缓存量化（上下文占用的内存）互相独立。",
          "**Ollama：** 根据Ollama FAQ，`OLLAMA_KV_CACHE_TYPE`接受f16（默认）、q8_0（约为f16一半的内存，\"a very small loss in precision\"）和q4_0（约四分之一，\"small-medium loss\"，在较大上下文下可能更明显）。它需要Flash Attention，并对所有模型生效。",
          "**llama.cpp：** `--cache-type-k`和`--cache-type-v`接受f32、f16、bf16、f8_e4m3、q8_0、q4_0、q4_1、iq4_nl、q5_0和q5_1；默认为f16。",
          "**取决于模型：** Ollama指出，影响取决于模型和任务，GQA数量较高的模型（例如Qwen2）可能受影响更大。"
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "常见误解",
        "items": [
          "“量化不会改变速度。”在llama.cpp的表中，同一配置下不同类型的生成速度并不相同。",
          "“4比特总是够用。”Q4_K_M在Llama-3-8B上测得的变化很小，但这只是一个模型、一项指标；请检查自己的任务。",
          "“为了稳妥需要Q8。”Q8_0在那里只增加+0.0026的困惑度，但所需内存约为Q4_K_M的1.7倍。",
          "“量化后的文件可以还原。”量化会丢弃信息；转换回F16也无法找回。",
          "“文件大小就是所需内存。”上下文（K/V缓存）和运行环境还要额外占用。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "什么是LLM量化？",
            "a": "量化是用更少的比特数存储模型权重，以牺牲一定精度为代价减小文件体积和内存占用。速度也可能随类型和硬件而变化。"
          },
          {
            "q": "我应该使用哪个量化等级？",
            "a": "选择在为上下文留出空间的前提下内存能容纳的最大类型。我们建议从Q4_K_M开始：llama.cpp列出它在Llama-3-8B上为4.89比特每权重、困惑度+0.1754。"
          },
          {
            "q": "量化会降低精度吗？",
            "a": "会。在llama.cpp针对Llama-3-8B的注释中，困惑度变化为：Q8_0为+0.0026，Q6_K为+0.0217，Q5_K_M为+0.0569，Q4_K_M为+0.1754，Q3_K_M为+0.6569，Q2_K为+3.5199。其他模型和任务可能不同。"
          },
          {
            "q": "Q4和Q5哪个更好？",
            "a": "Q5_K_M的困惑度变化更小（+0.0569对+0.1754），文件更大（Llama 3.1 8B为5.33对4.58 GiB）。如果它在留出上下文空间后仍放得下，就更接近原始模型；放不下则使用Q4_K_M。"
          },
          {
            "q": "Q8值得用吗？",
            "a": "Q8_0在表中最接近原始模型（+0.0026），大小为7.95 GiB，而Q4_K_M为4.58 GiB。只有在你内存充裕且自己的任务确实显示出差异时才值得。"
          },
          {
            "q": "写代码该用Q4还是Q8？",
            "a": "我们没有针对编程的测量。已公布的数据是困惑度，即文本预测指标；请在两个等级下运行你自己的编程任务并比较。"
          },
          {
            "q": "有Q6或Q7吗？",
            "a": "Q6_K是标准类型（6.56比特每权重，Llama 3.1 8B为6.14 GiB）。llama.cpp没有列出Q7类型；再往上一级是Q8_0。"
          },
          {
            "q": "IQ、MXFP4和NVFP4是什么意思？",
            "a": "IQ类型是i-quants，适用于低位宽的非线性格式。MXFP4和NVFP4是llama.cpp列为文件类型的4比特浮点格式。由于没有找到已公布的数据，我们不给出它们的质量或速度数值。"
          },
          {
            "q": "量化会影响上下文长度吗？",
            "a": "不会。量化改变的是权重，而不是模型支持的最大上下文。保存上下文的K/V缓存要额外占用内存，并且可以单独量化。"
          },
          {
            "q": "能把Q4模型恢复到完整精度吗？",
            "a": "不能。量化会丢弃信息，因此把量化文件转换回F16并不能恢复原始权重。llama-quantize还警告，对已量化的张量再次量化可能严重降低质量。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- 每权重比特数、大小、速度和70B内存示例（2026-12-11查阅）。",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- 类型列表和Llama-3-8B的困惑度注释（2026-12-11查阅）。",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- 包括MXFP4_MOE和NVFP4在内的文件类型（2026-12-11查阅）。",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- 最新版本b13171，发布于2026-12-11。",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- KV缓存类型选项（2026-12-11查阅）。",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- OLLAMA_KV_CACHE_TYPE的取值与说明（2026-12-11查阅）。",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- 每参数4.25比特的MXFP4（2026-12-11查阅）。",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- nvfp4和mxfp8标签（2026-12-11查阅）。",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22，发布于2026-12-05。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4、Q5还是Q8：2026年该选哪个量化等级？",
      "description": "依据llama.cpp公布的每权重比特数、文件大小和困惑度变化，对比Q4_K_M、Q5_K_M、Q6_K、Q8_0、IQ和MXFP4，并说明KV缓存类型。",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/zh/local-llms/quantization-levels-comparison",
      "inLanguage": "zh",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "zh",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "什么是LLM量化？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "量化是用更少的比特数存储模型权重，以牺牲一定精度为代价减小文件体积和内存占用。速度也可能随类型和硬件而变化。"
          }
        },
        {
          "@type": "Question",
          "name": "我应该使用哪个量化等级？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "选择在为上下文留出空间的前提下内存能容纳的最大类型。我们建议从Q4_K_M开始：llama.cpp列出它在Llama-3-8B上为4.89比特每权重、困惑度+0.1754。"
          }
        },
        {
          "@type": "Question",
          "name": "量化会降低精度吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "会。在llama.cpp针对Llama-3-8B的注释中，困惑度变化为：Q8_0为+0.0026，Q6_K为+0.0217，Q5_K_M为+0.0569，Q4_K_M为+0.1754，Q3_K_M为+0.6569，Q2_K为+3.5199。其他模型和任务可能不同。"
          }
        },
        {
          "@type": "Question",
          "name": "Q4和Q5哪个更好？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_M的困惑度变化更小（+0.0569对+0.1754），文件更大（Llama 3.1 8B为5.33对4.58 GiB）。如果它在留出上下文空间后仍放得下，就更接近原始模型；放不下则使用Q4_K_M。"
          }
        },
        {
          "@type": "Question",
          "name": "Q8值得用吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0在表中最接近原始模型（+0.0026），大小为7.95 GiB，而Q4_K_M为4.58 GiB。只有在你内存充裕且自己的任务确实显示出差异时才值得。"
          }
        },
        {
          "@type": "Question",
          "name": "写代码该用Q4还是Q8？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "我们没有针对编程的测量。已公布的数据是困惑度，即文本预测指标；请在两个等级下运行你自己的编程任务并比较。"
          }
        },
        {
          "@type": "Question",
          "name": "有Q6或Q7吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K是标准类型（6.56比特每权重，Llama 3.1 8B为6.14 GiB）。llama.cpp没有列出Q7类型；再往上一级是Q8_0。"
          }
        },
        {
          "@type": "Question",
          "name": "IQ、MXFP4和NVFP4是什么意思？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IQ类型是i-quants，适用于低位宽的非线性格式。MXFP4和NVFP4是llama.cpp列为文件类型的4比特浮点格式。由于没有找到已公布的数据，我们不给出它们的质量或速度数值。"
          }
        },
        {
          "@type": "Question",
          "name": "量化会影响上下文长度吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不会。量化改变的是权重，而不是模型支持的最大上下文。保存上下文的K/V缓存要额外占用内存，并且可以单独量化。"
          }
        },
        {
          "@type": "Question",
          "name": "能把Q4模型恢复到完整精度吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不能。量化会丢弃信息，因此把量化文件转换回F16并不能恢复原始权重。llama-quantize还警告，对已量化的张量再次量化可能严重降低质量。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "llama.cpp量化类型对比",
      "inLanguage": "zh",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16比特每权重，2.95 GiB（Llama 3.1 8B），困惑度变化+3.5199（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00比特每权重，3.74 GiB（Llama 3.1 8B），困惑度变化+0.6569（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46比特每权重，4.17 GiB（Llama 3.1 8B），困惑度变化—（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89比特每权重，4.58 GiB（Llama 3.1 8B），困惑度变化+0.1754（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70比特每权重，5.33 GiB（Llama 3.1 8B），困惑度变化+0.0569（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56比特每权重，6.14 GiB（Llama 3.1 8B），困惑度变化+0.0217（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50比特每权重，7.95 GiB（Llama 3.1 8B），困惑度变化+0.0026（Llama-3-8B）。"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00比特每权重，14.96 GiB（Llama 3.1 8B），困惑度变化ref。"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4 vs Q5 vs Q8: qual nível de quantização usar em 2026?",
    "seoTitle": "Quantização Q4 vs Q5 vs Q8: tamanho, qualidade, velocidade (2026)",
    "intro": "**Q4_K_M é um ponto de partida comum: a própria tabela do llama.cpp o lista com 4.89 bits por peso e +0.1754 de perplexidade no Llama-3-8B, enquanto o Q8_0 acrescenta só +0.0026 com 8.50 bits.** A perda de qualidade cresce rápido abaixo de 4 bits (Q2_K: +3.5199) e a velocidade varia por tipo; por isso, escolha o maior tipo que caiba na sua memória.",
    "metaDescription": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ e MXFP4 comparados com os bits por peso, tamanhos de arquivo e variações de perplexidade publicados pelo llama.cpp, mais tipos de cache KV.",
    "heroImage": "/images/quantization-levels-comparison-hero-pt.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_M é um ponto de partida comum: a própria tabela do llama.cpp o lista com 4.89 bits por peso e +0.1754 de perplexidade no Llama-3-8B, enquanto o Q8_0 acrescenta só +0.0026 com 8.50 bits.** A perda de qualidade cresce rápido abaixo de 4 bits (Q2_K: +3.5199) e a velocidade varia por tipo; por isso, escolha o maior tipo que caiba na sua memória.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "O que é quantização de LLM?",
        "anchor": "#featured-snippet"
      },
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Fatos rápidos",
        "anchor": "#quick-facts"
      },
      {
        "label": "Tipos de quantização comparados",
        "anchor": "#levels"
      },
      {
        "label": "A quantização muda a velocidade?",
        "anchor": "#speed"
      },
      {
        "label": "Como escolher um nível",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ, MXFP4 e NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "Quantização do cache KV",
        "anchor": "#kv-cache"
      },
      {
        "label": "Equívocos comuns",
        "anchor": "#misconceptions"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "#faq"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "O que é quantização de LLM?",
        "content": "A quantização de um LLM guarda os pesos do modelo com menos bits por peso, o que reduz o tamanho do arquivo e a memória necessária, com alguma perda de precisão.",
        "items": [
          "**Q4_0, Q8_0:** formatos de bloco simples; o número é a largura de bits nominal.",
          "**Q3_K_M, Q4_K_M, Q5_K_M, Q6_K:** K-quants, esquemas de precisão mista; S, M e L indicam variantes pequena, média e grande.",
          "**IQ4_XS, IQ3_M, IQ2_S:** i-quants, formatos não lineares feitos para menos bits por peso; uma matriz de importância (imatrix) pode reduzir sua perda de precisão.",
          "**MXFP4, NVFP4:** formatos de ponto flutuante de 4 bits que o llama.cpp lista como tipos de arquivo (MXFP4_MOE, NVFP4)."
        ],
        "note": "Para máquinas com pouca memória, Q4_K_M é nosso ponto de partida sugerido."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Pelos números publicados pelo llama.cpp, o Q4_K_M custa +0.1754 de perplexidade no Llama-3-8B com 4.89 bits por peso, o Q8_0 custa +0.0026 com 8.50 bits e o Q2_K custa +3.5199; por isso, uma regra sensata é escolher o maior nível que caiba na sua memória com espaço para o contexto."
          },
          {
            "type": "plain-terms",
            "text": "A quantização reduz um modelo para que ele caiba em menos memória, como comprimir uma foto. Uma versão de 4 bits é bem menor que o original, com uma pequena mudança de qualidade medida no modelo de teste; com 2 bits a perda é bem maior. Perplexidade mede previsão de texto, então teste a sua própria tarefa."
          }
        ],
        "items": [
          "**Q4_K_M:** 4.89 bits por peso, 4.58 GiB para o Llama 3.1 8B, +0.1754 de perplexidade (llama.cpp).",
          "**Q5_K_M e Q6_K:** +0.0569 e +0.0217 de perplexidade com 5.70 e 6.56 bits por peso.",
          "**Q8_0:** 8.50 bits por peso, +0.0026 de perplexidade; o arquivo tem cerca de 1,7 vez o tamanho do Q4_K_M.",
          "**Q3_K_M (4.00 bits por peso) e abaixo:** o Q3_K_M acrescenta +0.6569 e o Q2_K +3.5199 de perplexidade no mesmo modelo de teste.",
          "**A velocidade varia:** na tabela do llama.cpp, a geração de texto vai de 29.17 tokens por segundo (F16) a 79.85 (Q2_K) em uma configuração não identificada.",
          "**Modelos de teste diferentes:** os tamanhos vêm do Llama 3.1 8B e a perplexidade do Llama-3-8B; não leia como um único experimento.",
          "**Nosso cálculo:** o Llama 3.1 70B em Q4_K_M tem 43.1 GB contra 280.9 GB no tamanho original, cerca de 85 % menor."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Fatos rápidos",
        "items": [
          "**Q4_K_M:** 4.89 bits por peso, 4.58 GiB (Llama 3.1 8B), +0.1754 de perplexidade (Llama-3-8B).",
          "**Q8_0:** 8.50 bits por peso, 7.95 GiB, +0.0026 de perplexidade.",
          "**Q2_K:** 3.16 bits por peso, 2.95 GiB, +3.5199 de perplexidade.",
          "**Exemplo de 70B:** 43.1 GB em Q4_K_M contra 280.9 GB originais (README do llama.cpp, Llama 3.1).",
          "**Cache K/V:** o padrão do Ollama é f16; q8_0 usa cerca de metade da memória e q4_0 cerca de um quarto."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "Tipos de quantização comparados",
        "rows": [
          {
            "Tipo": "Q2_K",
            "Bits/peso": "3.16",
            "Tamanho (GiB)": "2.95",
            "Mudança de perplexidade": "+3.5199",
            "Tokens/s": "79.85"
          },
          {
            "Tipo": "Q3_K_M",
            "Bits/peso": "4.00",
            "Tamanho (GiB)": "3.74",
            "Mudança de perplexidade": "+0.6569",
            "Tokens/s": "71.68"
          },
          {
            "Tipo": "IQ4_XS",
            "Bits/peso": "4.46",
            "Tamanho (GiB)": "4.17",
            "Mudança de perplexidade": "—",
            "Tokens/s": "77.51"
          },
          {
            "Tipo": "Q4_K_M",
            "Bits/peso": "4.89",
            "Tamanho (GiB)": "4.58",
            "Mudança de perplexidade": "+0.1754",
            "Tokens/s": "71.93"
          },
          {
            "Tipo": "Q5_K_M",
            "Bits/peso": "5.70",
            "Tamanho (GiB)": "5.33",
            "Mudança de perplexidade": "+0.0569",
            "Tokens/s": "67.23"
          },
          {
            "Tipo": "Q6_K",
            "Bits/peso": "6.56",
            "Tamanho (GiB)": "6.14",
            "Mudança de perplexidade": "+0.0217",
            "Tokens/s": "58.67"
          },
          {
            "Tipo": "Q8_0",
            "Bits/peso": "8.50",
            "Tamanho (GiB)": "7.95",
            "Mudança de perplexidade": "+0.0026",
            "Tokens/s": "50.93"
          },
          {
            "Tipo": "F16",
            "Bits/peso": "16.00",
            "Tamanho (GiB)": "14.96",
            "Mudança de perplexidade": "ref.",
            "Tokens/s": "29.17"
          }
        ],
        "columns": [
          "Tipo",
          "Bits/peso",
          "Tamanho (GiB)",
          "Mudança de perplexidade",
          "Tokens/s"
        ],
        "note": "Bits por peso, tamanho e tokens por segundo: README do llama.cpp quantize, Llama 3.1 8B (geração de texto a 128 tokens; o README não nomeia o hardware). Mudança de perplexidade: notas do quantize.cpp para o Llama-3-8B; “—” = sem valor listado, “ref.” = formato de referência (o F16 é listado em relação ao Mistral-7B). Quanto menor a mudança, mais perto do original."
      },
      "speed": {
        "id": "speed",
        "title": "A quantização muda a velocidade?",
        "items": [
          "**Sim, na tabela do llama.cpp:** a geração de texto cai de 79.85 tokens por segundo (Q2_K) para 71.93 (Q4_K_M), 50.93 (Q8_0) e 29.17 (F16) na configuração do README, que ele não descreve.",
          "**O processamento do prompt varia menos:** a mesma tabela lista de 709 a 923 tokens por segundo a 512 tokens em todos os tipos.",
          "**Nossa leitura:** gerar cada token lê os pesos da memória, então arquivos menores tendem a gerar mais rápido. A ordem não é estrita: o Q3_K_L (69.38) é mais lento que o Q4_K_S (76.71), então o kernel de cada tipo importa.",
          "**Seu hardware será diferente.** Trate como uma execução de referência, não como promessa."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "Como escolher um nível",
        "items": [
          "**Passo 1, caber na memória:** o tamanho do arquivo é, grosso modo, parâmetros vezes bits por peso dividido por 8 (nosso cálculo). Para 8B parâmetros em Q4_K_M dá cerca de 4.6 GiB (4.9 GB), próximo dos 4.58 GiB da tabela.",
          "**Passo 2, deixar espaço para o contexto:** o cache K/V e o ambiente de execução precisam de memória além do arquivo.",
          "**Passo 3, pegar o maior tipo que caiba:** do Q4_K_M para cima, cada degrau custa mais memória e reduz a mudança de perplexidade (Q5_K_M +0.0569, Q6_K +0.0217, Q8_0 +0.0026).",
          "**Passo 4, evitar Q3_K_M (4.00 bits por peso) e abaixo, salvo se forçado:** Q3_K_M e Q2_K mostram mudanças bem maiores no modelo de teste. Um modelo maior com menos bits talvez ainda supere um menor com mais bits, então teste os dois na sua tarefa.",
          "**Passo 5, testar a sua tarefa:** perplexidade mede previsão de texto, não programação, matemática ou uso de ferramentas."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ, MXFP4 e NVFP4",
        "items": [
          "**Tipos IQ:** o llama.cpp lista variantes de IQ1 a IQ4. Na tabela do README, o IQ4_XS tem 4.46 bits por peso e 4.17 GiB, entre o Q3_K_M e o Q4_K_M em tamanho; ela não lista valor de perplexidade para ele, então não damos nenhum.",
          "**MXFP4:** o gpt-oss foi lançado com os pesos de mistura de especialistas em MXFP4 a 4.25 bits por parâmetro, segundo a página do Ollama; o llama.cpp lista um tipo de arquivo MXFP4_MOE para esses modelos.",
          "**NVFP4:** o llama.cpp lista um tipo de arquivo NVFP4 e o Ollama oferece tags nvfp4 e mxfp8 para o qwen3.6. Não encontramos valores publicados de perplexidade ou velocidade para eles, então não damos nenhum.",
          "**O suporte de hardware varia.** Confira o publicador do modelo e seu ambiente antes de escolher esses formatos."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "Quantização do cache KV",
        "items": [
          "**Ajuste separado:** a quantização dos pesos (o arquivo baixado) e a do cache K/V (a memória do contexto) são independentes.",
          "**Ollama:** segundo o FAQ do Ollama, `OLLAMA_KV_CACHE_TYPE` aceita f16 (padrão), q8_0 (cerca de metade da memória do f16, “a very small loss in precision”) e q4_0 (cerca de um quarto, “small-medium loss”, que pode ser mais perceptível em contextos maiores). Exige Flash Attention e vale para todos os modelos.",
          "**llama.cpp:** `--cache-type-k` e `--cache-type-v` aceitam f32, f16, bf16, f8_e4m3, q8_0, q4_0, q4_1, iq4_nl, q5_0 e q5_1; o padrão é f16.",
          "**Depende do modelo:** o Ollama observa que o efeito depende do modelo e da tarefa, e que modelos com contagem GQA alta (por exemplo, Qwen2) podem ser mais afetados."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "Equívocos comuns",
        "items": [
          "“Quantização não muda a velocidade.” Na tabela do llama.cpp, a velocidade de geração difere entre os tipos na mesma configuração.",
          "“4 bits sempre serve.” A mudança medida no Llama-3-8B é pequena para o Q4_K_M, mas é um modelo e uma métrica; verifique a sua tarefa.",
          "“Preciso do Q8 por segurança.” O Q8_0 acrescenta +0.0026 de perplexidade ali, mas precisa de cerca de 1,7 vez a memória do Q4_K_M.",
          "“Um arquivo quantizado pode ser restaurado.” A quantização descarta informação; reconverter para F16 não a recupera.",
          "“O tamanho do arquivo é a memória de que preciso.” O contexto (cache K/V) e o ambiente de execução se somam."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O que é quantização de LLM?",
            "a": "A quantização guarda os pesos de um modelo com menos bits, o que reduz o tamanho do arquivo e o uso de memória, com alguma perda de precisão. A velocidade também pode mudar, conforme o tipo e o hardware."
          },
          {
            "q": "Qual nível de quantização devo usar?",
            "a": "Pegue o maior tipo que caiba na sua memória, deixando espaço para o contexto. Q4_K_M é nosso ponto de partida sugerido: o llama.cpp o lista com 4.89 bits por peso e +0.1754 de perplexidade no Llama-3-8B."
          },
          {
            "q": "A quantização reduz a precisão?",
            "a": "Sim. Nas notas do llama.cpp para o Llama-3-8B, a mudança de perplexidade é +0.0026 no Q8_0, +0.0217 no Q6_K, +0.0569 no Q5_K_M, +0.1754 no Q4_K_M, +0.6569 no Q3_K_M e +3.5199 no Q2_K. Outros modelos e tarefas podem diferir."
          },
          {
            "q": "Q4 ou Q5: qual é melhor?",
            "a": "O Q5_K_M tem a menor mudança de perplexidade (+0.0569 contra +0.1754) e o arquivo maior (5.33 contra 4.58 GiB no Llama 3.1 8B). Se couber com espaço para o contexto, fica mais perto do original; se não, use o Q4_K_M."
          },
          {
            "q": "Vale a pena o Q8?",
            "a": "O Q8_0 é o mais próximo do original na tabela (+0.0026), com 7.95 GiB contra 4.58 GiB do Q4_K_M. Só vale a pena se sobrar memória e a sua tarefa mostrar diferença."
          },
          {
            "q": "Q4 ou Q8 para programar?",
            "a": "Não temos medição específica para programação. Os números publicados são de perplexidade, uma medida de previsão de texto; rode a sua própria tarefa de código nos dois níveis e compare."
          },
          {
            "q": "Existe Q6 ou Q7?",
            "a": "O Q6_K é um tipo padrão (6.56 bits por peso, 6.14 GiB no Llama 3.1 8B). O llama.cpp não lista um tipo Q7; o degrau seguinte é o Q8_0."
          },
          {
            "q": "O que significam IQ, MXFP4 e NVFP4?",
            "a": "Os tipos IQ são i-quants, formatos não lineares para larguras de bits baixas. MXFP4 e NVFP4 são formatos de ponto flutuante de 4 bits que o llama.cpp lista como tipos de arquivo. Não damos valores de qualidade ou velocidade porque não encontramos nenhum publicado."
          },
          {
            "q": "A quantização afeta o tamanho do contexto?",
            "a": "Não. A quantização muda os pesos, não o contexto máximo que um modelo suporta. O cache K/V que guarda o contexto usa memória extra e pode ser quantizado separadamente."
          },
          {
            "q": "Posso restaurar um modelo Q4 à precisão total?",
            "a": "Não. A quantização descarta informação, então reconverter um arquivo quantizado para F16 não recupera os pesos originais. O llama-quantize também avisa que requantizar tensores já quantizados pode reduzir muito a qualidade."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- Bits por peso, tamanhos, velocidades e o exemplo de memória de 70B (consultado em 2026-12-11).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- Lista de tipos e notas de perplexidade no Llama-3-8B (consultado em 2026-12-11).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- Tipos de arquivo, incluindo MXFP4_MOE e NVFP4 (consultado em 2026-12-11).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- Versão mais recente b13171, publicada em 2026-12-11.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- Opções de tipo de cache KV (consultado em 2026-12-11).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- Valores e notas do OLLAMA_KV_CACHE_TYPE (consultado em 2026-12-11).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- MXFP4 a 4.25 bits por parâmetro (consultado em 2026-12-11).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- Tags nvfp4 e mxfp8 (consultado em 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, lançado em 2026-12-05."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4 vs Q5 vs Q8: qual nível de quantização usar em 2026?",
      "description": "Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ e MXFP4 comparados com os bits por peso, tamanhos de arquivo e variações de perplexidade publicados pelo llama.cpp, mais tipos de cache KV.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/pt/local-llms/quantization-levels-comparison",
      "inLanguage": "pt-BR",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "O que é quantização de LLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A quantização guarda os pesos de um modelo com menos bits, o que reduz o tamanho do arquivo e o uso de memória, com alguma perda de precisão. A velocidade também pode mudar, conforme o tipo e o hardware."
          }
        },
        {
          "@type": "Question",
          "name": "Qual nível de quantização devo usar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pegue o maior tipo que caiba na sua memória, deixando espaço para o contexto. Q4_K_M é nosso ponto de partida sugerido: o llama.cpp o lista com 4.89 bits por peso e +0.1754 de perplexidade no Llama-3-8B."
          }
        },
        {
          "@type": "Question",
          "name": "A quantização reduz a precisão?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Nas notas do llama.cpp para o Llama-3-8B, a mudança de perplexidade é +0.0026 no Q8_0, +0.0217 no Q6_K, +0.0569 no Q5_K_M, +0.1754 no Q4_K_M, +0.6569 no Q3_K_M e +3.5199 no Q2_K. Outros modelos e tarefas podem diferir."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 ou Q5: qual é melhor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O Q5_K_M tem a menor mudança de perplexidade (+0.0569 contra +0.1754) e o arquivo maior (5.33 contra 4.58 GiB no Llama 3.1 8B). Se couber com espaço para o contexto, fica mais perto do original; se não, use o Q4_K_M."
          }
        },
        {
          "@type": "Question",
          "name": "Vale a pena o Q8?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O Q8_0 é o mais próximo do original na tabela (+0.0026), com 7.95 GiB contra 4.58 GiB do Q4_K_M. Só vale a pena se sobrar memória e a sua tarefa mostrar diferença."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 ou Q8 para programar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não temos medição específica para programação. Os números publicados são de perplexidade, uma medida de previsão de texto; rode a sua própria tarefa de código nos dois níveis e compare."
          }
        },
        {
          "@type": "Question",
          "name": "Existe Q6 ou Q7?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O Q6_K é um tipo padrão (6.56 bits por peso, 6.14 GiB no Llama 3.1 8B). O llama.cpp não lista um tipo Q7; o degrau seguinte é o Q8_0."
          }
        },
        {
          "@type": "Question",
          "name": "O que significam IQ, MXFP4 e NVFP4?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Os tipos IQ são i-quants, formatos não lineares para larguras de bits baixas. MXFP4 e NVFP4 são formatos de ponto flutuante de 4 bits que o llama.cpp lista como tipos de arquivo. Não damos valores de qualidade ou velocidade porque não encontramos nenhum publicado."
          }
        },
        {
          "@type": "Question",
          "name": "A quantização afeta o tamanho do contexto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. A quantização muda os pesos, não o contexto máximo que um modelo suporta. O cache K/V que guarda o contexto usa memória extra e pode ser quantizado separadamente."
          }
        },
        {
          "@type": "Question",
          "name": "Posso restaurar um modelo Q4 à precisão total?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. A quantização descarta informação, então reconverter um arquivo quantizado para F16 não recupera os pesos originais. O llama-quantize também avisa que requantizar tensores já quantizados pode reduzir muito a qualidade."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Tipos de quantização do llama.cpp comparados",
      "inLanguage": "pt-BR",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "3.16 bits por peso, 2.95 GiB (Llama 3.1 8B), mudança de perplexidade +3.5199 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "4.00 bits por peso, 3.74 GiB (Llama 3.1 8B), mudança de perplexidade +0.6569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "4.46 bits por peso, 4.17 GiB (Llama 3.1 8B), mudança de perplexidade — (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "4.89 bits por peso, 4.58 GiB (Llama 3.1 8B), mudança de perplexidade +0.1754 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "5.70 bits por peso, 5.33 GiB (Llama 3.1 8B), mudança de perplexidade +0.0569 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "6.56 bits por peso, 6.14 GiB (Llama 3.1 8B), mudança de perplexidade +0.0217 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "8.50 bits por peso, 7.95 GiB (Llama 3.1 8B), mudança de perplexidade +0.0026 (Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "16.00 bits por peso, 14.96 GiB (Llama 3.1 8B), mudança de perplexidade ref."
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Q4 vs Q5 vs Q8: 2026년에는 어떤 양자화 수준을 써야 할까",
    "seoTitle": "Q4 vs Q5 vs Q8 양자화 비교: 크기·품질·속도 (2026)",
    "intro": "**Q4_K_M은 흔한 출발점입니다. llama.cpp 자체 표에서 Llama-3-8B 기준 가중치당 4.89비트, perplexity +0.1754이며, Q8_0은 8.50비트에서 +0.0026만 늘어납니다.** 4비트 미만에서는 품질 손실이 빠르게 커지고(Q2_K: +3.5199) 속도도 유형마다 다르므로, 메모리에 들어가는 가장 큰 유형을 고르시기 바랍니다.",
    "metaDescription": "llama.cpp가 공개한 가중치당 비트, 파일 크기, perplexity 변화로 Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ, MXFP4를 비교하고 KV 캐시 유형도 설명합니다.",
    "heroImage": "/images/quantization-levels-comparison-hero-ko.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Q4_K_M은 흔한 출발점입니다. llama.cpp 자체 표에서 Llama-3-8B 기준 가중치당 4.89비트, perplexity +0.1754이며, Q8_0은 8.50비트에서 +0.0026만 늘어납니다.** 4비트 미만에서는 품질 손실이 빠르게 커지고(Q2_K: +3.5199) 속도도 유형마다 다르므로, 메모리에 들어가는 가장 큰 유형을 고르시기 바랍니다.",
    "readTime": "8분 읽기",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Quantization",
    "toc": [
      {
        "label": "LLM 양자화란",
        "anchor": "#featured-snippet"
      },
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "빠른 사실",
        "anchor": "#quick-facts"
      },
      {
        "label": "양자화 유형 비교",
        "anchor": "#levels"
      },
      {
        "label": "양자화가 속도를 바꾸는가",
        "anchor": "#speed"
      },
      {
        "label": "수준 고르는 방법",
        "anchor": "#best-choice"
      },
      {
        "label": "IQ, MXFP4, NVFP4",
        "anchor": "#formats"
      },
      {
        "label": "KV 캐시 양자화",
        "anchor": "#kv-cache"
      },
      {
        "label": "흔한 오해",
        "anchor": "#misconceptions"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#faq"
      },
      {
        "label": "출처",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "definition": {
        "id": "featured-snippet",
        "title": "LLM 양자화란",
        "content": "LLM 양자화는 모델의 가중치를 더 적은 비트로 저장하는 방식으로, 정확도를 일부 희생하는 대신 파일 크기와 필요한 메모리를 줄입니다.",
        "items": [
          "**Q4_0, Q8_0:** 단순한 블록 형식이며, 숫자는 명목상의 비트 폭입니다.",
          "**Q3_K_M, Q4_K_M, Q5_K_M, Q6_K:** K-quants, 혼합 정밀도 방식이며 S, M, L은 작은 변형, 중간 변형, 큰 변형을 뜻합니다.",
          "**IQ4_XS, IQ3_M, IQ2_S:** i-quants, 더 적은 비트를 위한 비선형 형식이며 중요도 행렬(imatrix)로 정확도 손실을 줄일 수 있습니다.",
          "**MXFP4, NVFP4:** llama.cpp가 파일 유형으로 나열하는 4비트 부동소수점 형식(MXFP4_MOE, NVFP4)입니다."
        ],
        "note": "메모리가 제한된 기기에서는 Q4_K_M을 출발점으로 권합니다."
      },
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "llama.cpp가 공개한 수치에서 Q4_K_M은 가중치당 4.89비트로 Llama-3-8B perplexity +0.1754, Q8_0은 8.50비트로 +0.0026, Q2_K는 +3.5199이므로, 컨텍스트 공간을 남기고 메모리에 들어가는 가장 큰 수준을 고르는 것이 합리적인 기준입니다."
          },
          {
            "type": "plain-terms",
            "text": "양자화는 사진을 압축하듯 모델을 줄여 더 적은 메모리에 들어가게 합니다. 4비트 버전은 원본보다 훨씬 작고 테스트 모델에서 측정된 품질 변화도 작지만, 2비트는 품질 손실이 훨씬 큽니다. perplexity는 텍스트 예측 지표이므로 자신의 작업으로 시험하시기 바랍니다."
          }
        ],
        "items": [
          "**Q4_K_M:** 가중치당 4.89비트, Llama 3.1 8B 기준 4.58 GiB, perplexity +0.1754(llama.cpp).",
          "**Q5_K_M과 Q6_K:** 가중치당 5.70비트와 6.56비트에서 perplexity +0.0569와 +0.0217.",
          "**Q8_0:** 가중치당 8.50비트, perplexity +0.0026이며 파일은 Q4_K_M의 약 1.7배입니다.",
          "**Q3_K_M(가중치당 4.00비트) 이하:** 같은 테스트 모델에서 Q3_K_M은 +0.6569, Q2_K는 +3.5199 늘어납니다.",
          "**속도가 다름:** llama.cpp 표에서 텍스트 생성은 이름이 밝혀지지 않은 한 환경에서 초당 29.17토큰(F16)에서 79.85토큰(Q2_K)까지입니다.",
          "**테스트 모델이 다름:** 크기는 Llama 3.1 8B, perplexity는 Llama-3-8B 값이므로 하나의 실험으로 읽지 마십시오.",
          "**저희의 계산:** Llama 3.1 70B는 Q4_K_M에서 43.1 GB, 원래 크기는 280.9 GB로 약 85% 작습니다."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "빠른 사실",
        "items": [
          "**Q4_K_M:** 가중치당 4.89비트, 4.58 GiB(Llama 3.1 8B), perplexity +0.1754(Llama-3-8B).",
          "**Q8_0:** 가중치당 8.50비트, 7.95 GiB, perplexity +0.0026.",
          "**Q2_K:** 가중치당 3.16비트, 2.95 GiB, perplexity +3.5199.",
          "**70B 예시:** Q4_K_M 43.1 GB, 원본 280.9 GB(llama.cpp README, Llama 3.1).",
          "**K/V 캐시:** Ollama 기본값은 f16이며 q8_0은 약 절반, q4_0은 약 4분의 1의 메모리를 씁니다."
        ]
      },
      "levels": {
        "id": "levels",
        "title": "양자화 유형 비교",
        "rows": [
          {
            "유형": "Q2_K",
            "비트/가중치": "3.16",
            "크기(GiB)": "2.95",
            "perplexity 변화": "+3.5199",
            "토큰/초": "79.85"
          },
          {
            "유형": "Q3_K_M",
            "비트/가중치": "4.00",
            "크기(GiB)": "3.74",
            "perplexity 변화": "+0.6569",
            "토큰/초": "71.68"
          },
          {
            "유형": "IQ4_XS",
            "비트/가중치": "4.46",
            "크기(GiB)": "4.17",
            "perplexity 변화": "—",
            "토큰/초": "77.51"
          },
          {
            "유형": "Q4_K_M",
            "비트/가중치": "4.89",
            "크기(GiB)": "4.58",
            "perplexity 변화": "+0.1754",
            "토큰/초": "71.93"
          },
          {
            "유형": "Q5_K_M",
            "비트/가중치": "5.70",
            "크기(GiB)": "5.33",
            "perplexity 변화": "+0.0569",
            "토큰/초": "67.23"
          },
          {
            "유형": "Q6_K",
            "비트/가중치": "6.56",
            "크기(GiB)": "6.14",
            "perplexity 변화": "+0.0217",
            "토큰/초": "58.67"
          },
          {
            "유형": "Q8_0",
            "비트/가중치": "8.50",
            "크기(GiB)": "7.95",
            "perplexity 변화": "+0.0026",
            "토큰/초": "50.93"
          },
          {
            "유형": "F16",
            "비트/가중치": "16.00",
            "크기(GiB)": "14.96",
            "perplexity 변화": "ref.",
            "토큰/초": "29.17"
          }
        ],
        "columns": [
          "유형",
          "비트/가중치",
          "크기(GiB)",
          "perplexity 변화",
          "토큰/초"
        ],
        "note": "가중치당 비트, 크기, 초당 토큰: llama.cpp quantize README, Llama 3.1 8B(128토큰 텍스트 생성, README는 하드웨어를 밝히지 않음). perplexity 변화: Llama-3-8B에 대한 quantize.cpp 주석, “—”=수치 없음, “기준”=기준 형식(F16은 Mistral-7B 기준으로 표기). 변화가 작을수록 원본에 가깝습니다."
      },
      "speed": {
        "id": "speed",
        "title": "양자화가 속도를 바꾸는가",
        "items": [
          "**예, llama.cpp 표에서는 바뀝니다:** README의 환경(설명 없음)에서 텍스트 생성은 초당 79.85토큰(Q2_K)에서 71.93(Q4_K_M), 50.93(Q8_0), 29.17(F16)로 내려갑니다.",
          "**프롬프트 처리는 차이가 작음:** 같은 표에서 512토큰 기준 모든 유형이 초당 709~923토큰입니다.",
          "**저희의 해석:** 토큰을 하나 생성할 때마다 메모리에서 가중치를 읽으므로 파일이 작을수록 더 빨리 생성하는 경향이 있습니다. 순서가 엄격하지는 않습니다. Q3_K_L(69.38)은 Q4_K_S(76.71)보다 느리므로 유형별 커널도 영향을 줍니다.",
          "**사용하시는 하드웨어에서는 다를 것입니다.** 한 번의 참고 실행으로 보시고 보장으로 받아들이지 마십시오."
        ]
      },
      "choices": {
        "id": "best-choice",
        "title": "수준 고르는 방법",
        "items": [
          "**1단계, 메모리에 맞추기:** 파일 크기는 대략 파라미터 수 × 가중치당 비트 ÷ 8입니다(저희의 계산). 8B 파라미터의 Q4_K_M은 약 4.6 GiB(4.9 GB)로, 표의 4.58 GiB에 가깝습니다.",
          "**2단계, 컨텍스트 공간 남기기:** K/V 캐시와 런타임에는 파일 크기 외에 메모리가 더 필요합니다.",
          "**3단계, 들어가는 가장 큰 유형 고르기:** Q4_K_M 이상에서는 한 단계 올라갈 때마다 메모리가 더 들고 perplexity 변화는 작아집니다(Q5_K_M +0.0569, Q6_K +0.0217, Q8_0 +0.0026).",
          "**4단계, 불가피한 경우가 아니면 Q3_K_M(가중치당 4.00비트) 이하는 피하기:** 테스트 모델에서 Q3_K_M과 Q2_K는 변화가 훨씬 큽니다. 비트가 적은 큰 모델이 비트가 많은 작은 모델을 이길 가능성도 있으므로 자신의 작업으로 둘 다 시험하십시오.",
          "**5단계, 자신의 작업으로 시험하기:** perplexity는 텍스트 예측을 측정하며 코딩, 수학, 도구 사용을 측정하지 않습니다."
        ]
      },
      "formats": {
        "id": "formats",
        "title": "IQ, MXFP4, NVFP4",
        "items": [
          "**IQ 유형:** llama.cpp는 IQ1~IQ4 변형을 나열합니다. README 표에서 IQ4_XS는 가중치당 4.46비트, 4.17 GiB로 크기상 Q3_K_M과 Q4_K_M 사이입니다. perplexity 수치는 없어서 저희도 제시하지 않습니다.",
          "**MXFP4:** Ollama 라이브러리 페이지에 따르면 gpt-oss는 mixture-of-experts 가중치를 파라미터당 4.25비트 MXFP4로 공개했으며, llama.cpp에는 이런 모델을 위한 MXFP4_MOE 파일 유형이 있습니다.",
          "**NVFP4:** llama.cpp는 NVFP4 파일 유형을 나열하고, Ollama는 qwen3.6에 nvfp4와 mxfp8 태그를 제공합니다. 공개된 perplexity나 속도 수치를 찾지 못해 수치는 제시하지 않습니다.",
          "**하드웨어 지원은 제각각입니다.** 이 형식을 고르기 전에 모델 게시자와 실행 환경을 확인하십시오."
        ]
      },
      "kvcache": {
        "id": "kv-cache",
        "title": "KV 캐시 양자화",
        "items": [
          "**별개의 설정:** 가중치 양자화(내려받는 파일)와 K/V 캐시 양자화(컨텍스트에 쓰는 메모리)는 서로 독립적입니다.",
          "**Ollama:** Ollama FAQ에 따르면 `OLLAMA_KV_CACHE_TYPE`은 f16(기본값), q8_0(f16의 약 절반 메모리, \"a very small loss in precision\"), q4_0(약 4분의 1, \"small-medium loss\"이며 컨텍스트가 클수록 더 두드러질 수 있음)을 받습니다. Flash Attention이 필요하며 모든 모델에 적용됩니다.",
          "**llama.cpp:** `--cache-type-k`와 `--cache-type-v`는 f32, f16, bf16, f8_e4m3, q8_0, q4_0, q4_1, iq4_nl, q5_0, q5_1을 받으며 기본값은 f16입니다.",
          "**모델에 따라 다름:** Ollama는 영향이 모델과 작업에 따라 다르며 GQA 수가 큰 모델(예: Qwen2)은 더 큰 영향을 받을 수 있다고 밝힙니다."
        ]
      },
      "mistakes": {
        "id": "misconceptions",
        "title": "흔한 오해",
        "items": [
          "“양자화는 속도를 바꾸지 않는다.” llama.cpp 표에서는 같은 환경에서도 유형마다 생성 속도가 다릅니다.",
          "“4비트면 항상 괜찮다.” Llama-3-8B에서 Q4_K_M의 측정된 변화는 작지만, 하나의 모델과 하나의 지표입니다. 자신의 작업으로 확인하십시오.",
          "“안전을 위해 Q8이 필요하다.” Q8_0은 거기서 perplexity가 +0.0026만 늘지만 Q4_K_M의 약 1.7배 메모리가 필요합니다.",
          "“양자화한 파일은 복원할 수 있다.” 양자화는 정보를 버리므로 F16으로 다시 변환해도 되살아나지 않습니다.",
          "“파일 크기가 곧 필요한 메모리다.” 컨텍스트(K/V 캐시)와 런타임이 더해집니다."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LLM 양자화란 무엇입니까?",
            "a": "양자화는 모델의 가중치를 더 적은 비트로 저장해 정확도를 일부 희생하는 대신 파일 크기와 메모리 사용량을 줄입니다. 유형과 하드웨어에 따라 속도도 달라질 수 있습니다."
          },
          {
            "q": "어떤 양자화 수준을 써야 합니까?",
            "a": "컨텍스트 공간을 남기고 메모리에 들어가는 가장 큰 유형을 고르십시오. 출발점으로는 Q4_K_M을 권합니다. llama.cpp는 이를 가중치당 4.89비트, Llama-3-8B perplexity +0.1754로 나열합니다."
          },
          {
            "q": "양자화하면 정확도가 떨어집니까?",
            "a": "그렇습니다. llama.cpp의 Llama-3-8B 주석에서 perplexity 변화는 Q8_0 +0.0026, Q6_K +0.0217, Q5_K_M +0.0569, Q4_K_M +0.1754, Q3_K_M +0.6569, Q2_K +3.5199입니다. 다른 모델과 작업에서는 다를 수 있습니다."
          },
          {
            "q": "Q4와 Q5 중 무엇이 낫습니까?",
            "a": "Q5_K_M은 perplexity 변화가 더 작고(+0.0569 대 +0.1754) 파일은 더 큽니다(Llama 3.1 8B 기준 5.33 대 4.58 GiB). 컨텍스트 공간을 남기고도 들어간다면 원본에 더 가깝고, 그렇지 않으면 Q4_K_M을 쓰십시오."
          },
          {
            "q": "Q8은 그만한 가치가 있습니까?",
            "a": "Q8_0은 표에서 원본에 가장 가깝지만(+0.0026) 크기는 7.95 GiB로 Q4_K_M의 4.58 GiB보다 큽니다. 메모리에 여유가 있고 자신의 작업에서 차이가 나타날 때만 가치가 있습니다."
          },
          {
            "q": "코딩에는 Q4와 Q8 중 무엇이 좋습니까?",
            "a": "코딩에 특화된 측정은 없습니다. 공개된 수치는 텍스트 예측 지표인 perplexity이므로, 자신의 코딩 작업을 두 수준에서 실행해 비교하십시오."
          },
          {
            "q": "Q6이나 Q7이 있습니까?",
            "a": "Q6_K는 표준 유형입니다(가중치당 6.56비트, Llama 3.1 8B 기준 6.14 GiB). llama.cpp에는 Q7 유형이 없으며 다음 단계는 Q8_0입니다."
          },
          {
            "q": "IQ, MXFP4, NVFP4는 무엇입니까?",
            "a": "IQ 유형은 낮은 비트 폭을 위한 비선형 형식인 i-quants입니다. MXFP4와 NVFP4는 llama.cpp가 파일 유형으로 나열하는 4비트 부동소수점 형식입니다. 공개된 수치를 찾지 못해 품질이나 속도 수치는 제시하지 않습니다."
          },
          {
            "q": "양자화가 컨텍스트 길이에 영향을 줍니까?",
            "a": "아니요. 양자화는 가중치를 바꿀 뿐 모델이 지원하는 최대 컨텍스트를 바꾸지 않습니다. 컨텍스트를 담는 K/V 캐시는 추가 메모리를 쓰며 따로 양자화할 수 있습니다."
          },
          {
            "q": "Q4 모델을 원래 정밀도로 되돌릴 수 있습니까?",
            "a": "아니요. 양자화는 정보를 버리므로 양자화된 파일을 F16으로 변환해도 원래 가중치는 복원되지 않습니다. llama-quantize도 이미 양자화된 텐서를 다시 양자화하면 품질이 크게 떨어질 수 있다고 경고합니다."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[llama.cpp quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md) -- 가중치당 비트, 크기, 속도, 70B 메모리 예시(2026-12-11 확인).",
          "[llama.cpp quantize.cpp (type list and perplexity notes)](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/quantize.cpp) -- 유형 목록과 Llama-3-8B perplexity 주석(2026-12-11 확인).",
          "[llama.cpp llama.h (file types incl. MXFP4_MOE, NVFP4)](https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h) -- MXFP4_MOE와 NVFP4를 포함한 파일 유형(2026-12-11 확인).",
          "[llama.cpp releases (GitHub)](https://github.com/ggml-org/llama.cpp/releases) -- 최신 릴리스 b13171, 2026-12-11 게시.",
          "[llama.cpp server README (cache-type options)](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) -- KV 캐시 유형 옵션(2026-12-11 확인).",
          "[Ollama FAQ: K/V cache quantization and Flash Attention](https://docs.ollama.com/faq) -- OLLAMA_KV_CACHE_TYPE 값과 설명(2026-12-11 확인).",
          "[Ollama library: gpt-oss](https://ollama.com/library/gpt-oss) -- 파라미터당 4.25비트 MXFP4(2026-12-11 확인).",
          "[Ollama library: qwen3.6 (tags)](https://ollama.com/library/qwen3.6/tags) -- nvfp4와 mxfp8 태그(2026-12-11 확인).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, 2026-12-05 릴리스."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Q4 vs Q5 vs Q8: 2026년에는 어떤 양자화 수준을 써야 할까",
      "description": "llama.cpp가 공개한 가중치당 비트, 파일 크기, perplexity 변화로 Q4_K_M, Q5_K_M, Q6_K, Q8_0, IQ, MXFP4를 비교하고 KV 캐시 유형도 설명합니다.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "url": "https://www.promptquorum.com/ko/local-llms/quantization-levels-comparison",
      "inLanguage": "ko",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LLM Quantization"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ko",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "LLM 양자화란 무엇입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "양자화는 모델의 가중치를 더 적은 비트로 저장해 정확도를 일부 희생하는 대신 파일 크기와 메모리 사용량을 줄입니다. 유형과 하드웨어에 따라 속도도 달라질 수 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "어떤 양자화 수준을 써야 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "컨텍스트 공간을 남기고 메모리에 들어가는 가장 큰 유형을 고르십시오. 출발점으로는 Q4_K_M을 권합니다. llama.cpp는 이를 가중치당 4.89비트, Llama-3-8B perplexity +0.1754로 나열합니다."
          }
        },
        {
          "@type": "Question",
          "name": "양자화하면 정확도가 떨어집니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "그렇습니다. llama.cpp의 Llama-3-8B 주석에서 perplexity 변화는 Q8_0 +0.0026, Q6_K +0.0217, Q5_K_M +0.0569, Q4_K_M +0.1754, Q3_K_M +0.6569, Q2_K +3.5199입니다. 다른 모델과 작업에서는 다를 수 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "Q4와 Q5 중 무엇이 낫습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q5_K_M은 perplexity 변화가 더 작고(+0.0569 대 +0.1754) 파일은 더 큽니다(Llama 3.1 8B 기준 5.33 대 4.58 GiB). 컨텍스트 공간을 남기고도 들어간다면 원본에 더 가깝고, 그렇지 않으면 Q4_K_M을 쓰십시오."
          }
        },
        {
          "@type": "Question",
          "name": "Q8은 그만한 가치가 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q8_0은 표에서 원본에 가장 가깝지만(+0.0026) 크기는 7.95 GiB로 Q4_K_M의 4.58 GiB보다 큽니다. 메모리에 여유가 있고 자신의 작업에서 차이가 나타날 때만 가치가 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "코딩에는 Q4와 Q8 중 무엇이 좋습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "코딩에 특화된 측정은 없습니다. 공개된 수치는 텍스트 예측 지표인 perplexity이므로, 자신의 코딩 작업을 두 수준에서 실행해 비교하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "Q6이나 Q7이 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Q6_K는 표준 유형입니다(가중치당 6.56비트, Llama 3.1 8B 기준 6.14 GiB). llama.cpp에는 Q7 유형이 없으며 다음 단계는 Q8_0입니다."
          }
        },
        {
          "@type": "Question",
          "name": "IQ, MXFP4, NVFP4는 무엇입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IQ 유형은 낮은 비트 폭을 위한 비선형 형식인 i-quants입니다. MXFP4와 NVFP4는 llama.cpp가 파일 유형으로 나열하는 4비트 부동소수점 형식입니다. 공개된 수치를 찾지 못해 품질이나 속도 수치는 제시하지 않습니다."
          }
        },
        {
          "@type": "Question",
          "name": "양자화가 컨텍스트 길이에 영향을 줍니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. 양자화는 가중치를 바꿀 뿐 모델이 지원하는 최대 컨텍스트를 바꾸지 않습니다. 컨텍스트를 담는 K/V 캐시는 추가 메모리를 쓰며 따로 양자화할 수 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "Q4 모델을 원래 정밀도로 되돌릴 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. 양자화는 정보를 버리므로 양자화된 파일을 F16으로 변환해도 원래 가중치는 복원되지 않습니다. llama-quantize도 이미 양자화된 텐서를 다시 양자화하면 품질이 크게 떨어질 수 있다고 경고합니다."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "llama.cpp 양자화 유형 비교",
      "inLanguage": "ko",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Q2_K",
          "description": "가중치당 3.16비트, 2.95 GiB(Llama 3.1 8B), perplexity 변화 +3.5199(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Q3_K_M",
          "description": "가중치당 4.00비트, 3.74 GiB(Llama 3.1 8B), perplexity 변화 +0.6569(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IQ4_XS",
          "description": "가중치당 4.46비트, 4.17 GiB(Llama 3.1 8B), perplexity 변화 —(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Q4_K_M",
          "description": "가중치당 4.89비트, 4.58 GiB(Llama 3.1 8B), perplexity 변화 +0.1754(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Q5_K_M",
          "description": "가중치당 5.70비트, 5.33 GiB(Llama 3.1 8B), perplexity 변화 +0.0569(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Q6_K",
          "description": "가중치당 6.56비트, 6.14 GiB(Llama 3.1 8B), perplexity 변화 +0.0217(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Q8_0",
          "description": "가중치당 8.50비트, 7.95 GiB(Llama 3.1 8B), perplexity 변화 +0.0026(Llama-3-8B)."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "F16",
          "description": "가중치당 16.00비트, 14.96 GiB(Llama 3.1 8B), perplexity 변화 ref."
        }
      ]
    }
  },
}
