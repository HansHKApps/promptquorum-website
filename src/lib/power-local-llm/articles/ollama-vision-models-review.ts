// Ollama Vision Models Review: A Practical Guide to Running Vision-Capable Models via Ollama
// Slug: ollama-vision-models-review
// Companion to: local-vision-models-llava-ollama-2026.ts (multi-model vision comparison hub),
// llava-review.ts (LLaVA-specific deep dive), and top-open-source-models-ollama.ts (Ollama's broader model catalog)

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-05-19',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-en.webp',
    title: 'Ollama Vision Models: How to Actually Run Image Models Locally',
    seoTitle: 'Ollama Vision Models: Which Ones, Tested Commands',
    intro:
      'Ollama, the local model runner built on top of [llama.cpp](https://github.com/ggml-org/llama.cpp), added multimodal (image-input) support in version 0.1.15 back in December 2023, and rebuilt it into a dedicated multimodal engine in May 2025. This guide is a focused, practical reference for actually running vision-capable models (also called VLMs, or vision-language models) through Ollama today: which models are currently listed in its [library](https://ollama.com/library), the real CLI and HTTP API syntax for passing an image, and honest guidance on what Ollama is not good for. If you want a deep dive on one specific model, see PromptQuorum\'s [LLaVA review](/power-local-llm/llava-review); for a broader comparison across all local vision models regardless of runner, see the [local vision models guide](/power-local-llm/local-vision-models-llava-ollama-2026).',
    metaDescription:
      'Ollama vision models: LLaVA, Llama 3.2 Vision, Qwen3-VL, Gemma 4, Qwen3.5 and more. Verified pull/run commands and the exact image API JSON.',
    twitterDescription:
      'Ollama vision models 2026: a focused, practical guide to running image-capable models (VLMs) through Ollama — real CLI commands, the actual /api/generate and /api/chat JSON shape for images, and which vision models are currently in Ollama\'s library, verified.',
    audience:
      'Developers who already use or are considering Ollama and want a practical, verified reference for running vision-capable models through it specifically, rather than a comparison of vision models in the abstract.',
    readTime: '12 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Ollama vision models',
    targetKeywords: [
      'best ollama vision model',
      'ollama pull model manifest file does not exist',
      'ollama vision models',
      'ollama image input',
      'ollama run llava',
      'ollama vision api',
      'ollama multimodal',
      'ollama pull vision model',
      'ollama vision models list',
      'ollama api generate images',
      'ollama vlm',
      'ollama vision language models',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollama supports running vision-capable (multimodal) models locally, and has since version 0.1.15 in December 2023.** As of this review, Ollama\'s own [model library](https://ollama.com/library) lists LLaVA (and its `llava-llama3`/`llava-phi3`/`bakllava` variants), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, and Mistral Small 3.1 as vision-capable. Pull one with `ollama pull llava`, run it with `ollama run llava "describe this image: ./photo.jpg"`, or call it programmatically via `/api/generate` or `/api/chat` with a base64-encoded image in an `images` array. This guide covers the real commands, the documented API shape, and where Ollama is and is not the right tool — for a dedicated review of LLaVA specifically, see PromptQuorum\'s [LLaVA review](/power-local-llm/llava-review).',
    quickAnswerTop: {
      en: {
        question: 'Which vision models does Ollama support and how do I run one?',
        answer:
          'As of this review, Ollama\'s library lists LLaVA (plus llava-llama3, llava-phi3, and bakllava variants), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B and up), Gemma 4, Qwen3.5, Llama 4, and Mistral Small 3.1 as vision-capable models you can pull directly. Run `ollama pull <model>` then `ollama run <model> "describe this image: ./photo.jpg"` — referencing the image\'s file path directly in the prompt text is enough; there is no separate `--image` flag. For programmatic use, POST to `http://localhost:11434/api/generate` or `/api/chat` with the image as a base64-encoded string in an `images` array, documented in Ollama\'s own `docs/api.md`. Ollama added this multimodal support in version 0.1.15 (December 2023) and rebuilt it into a dedicated multimodal engine in May 2025 for newer models like Llama 4, Gemma 3, Qwen2.5-VL, and Mistral Small 3.1. Ollama is inference-only — it cannot fine-tune or train a model — and, being built primarily around open-weight models, will generally lag the newest proprietary cloud multimodal capability.',
        bullets: [
          'Verified vision-capable models currently in Ollama\'s library: LLaVA, llava-llama3, llava-phi3, bakllava, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: `ollama pull <model>` then `ollama run <model> "describe this image: ./photo.jpg"` — reference the file path directly in the prompt.',
          'HTTP API: POST to `/api/generate` or `/api/chat` with a base64-encoded image in an `images` array, per Ollama\'s own `docs/api.md`.',
          'Multimodal support added in Ollama v0.1.15 (December 2023); rebuilt into a dedicated multimodal engine in May 2025.',
          'Ollama is inference-only: no fine-tuning or training support.',
          'Built on llama.cpp since Ollama\'s mid-2023 origin; now also supports Apple\'s MLX as an alternative backend on Apple Silicon.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'History: Ollama, llama.cpp, and Multimodal Support', anchor: 'history' },
      { label: 'Which Vision Models Are Actually in Ollama\'s Library', anchor: 'available-models' },
      { label: 'Pulling and Running a Vision Model: Step by Step', anchor: 'install-walkthrough' },
      { label: 'Real Usage Examples: CLI and HTTP API', anchor: 'usage-examples' },
      { label: 'VRAM and Hardware Guidance', anchor: 'vram-guidance' },
      { label: 'What Ollama Is Not Good For', anchor: 'limitations' },
      { label: 'Alternatives to Ollama for Vision Models', anchor: 'alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama has supported running vision-capable (multimodal) models locally since version 0.1.15 in December 2023, currently lists LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, and Mistral Small 3.1 in its library, and supports both a simple CLI (reference an image file path in the prompt) and an HTTP API (base64-encoded images in a JSON `images` array).',
          },
          {
            type: 'plain-terms',
            text: 'Ollama is the tool that lets you download and run AI models on your own computer with a single command, and several of those models can also look at pictures and answer questions about them — this guide shows the actual commands and API calls to do that.',
          },
        ],
        items: [
          'Multimodal support added in Ollama v0.1.15 (December 12, 2023); rebuilt into a dedicated multimodal engine in May 2025.',
          'Verified vision-capable models currently listed: LLaVA (plus llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: reference an image file path directly in the `ollama run` prompt text — no separate flag.',
          'HTTP API: `/api/generate` and `/api/chat` accept a base64-encoded image in an `images` array, documented in Ollama\'s own `docs/api.md`.',
          'Ollama is inference-only: it runs models, it does not fine-tune or train them.',
          'Built on llama.cpp since Ollama\'s mid-2023 origin (GitHub repository created June 26, 2023, MIT-licensed); now also supports Apple\'s MLX as an alternative backend on Apple Silicon.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The model list above reflects what PromptQuorum confirmed live on ollama.com/library at the time of this review. Ollama\'s library changes; verify a model\'s current listing before depending on it — see the Sources section for the exact library URLs checked.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'History: Ollama, llama.cpp, and Multimodal Support',
        content: [
          '**Ollama\'s [GitHub repository](https://github.com/ollama/ollama) was created on June 26, 2023**, and is licensed under MIT. It wraps [llama.cpp](https://github.com/ggml-org/llama.cpp), the C/C++ inference engine for GGUF-format models, behind a Docker-like command-line interface and local HTTP API — the core value proposition being that `ollama run llama3` downloads and runs a model without the user managing dependencies, GPU drivers, or the underlying inference engine directly.',
          '**Multimodal (image-input) support was added in [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15), released December 12, 2023**, alongside LLaVA as the first supported vision model. The release notes describe running `ollama run llava` and then typing an image file path directly into the interactive prompt, plus a new `images` parameter added to the `/api/generate` HTTP endpoint accepting base64-encoded PNG or JPEG images up to 100MB.',
          '**Ollama rebuilt multimodal support into a dedicated multimodal engine around May 2025**, according to Ollama\'s own blog, adding first-class vision support for newer model families including Llama 4, Gemma 3, Qwen2.5-VL, and Mistral Small 3.1 — with per-model handling of image resolution, positional metadata, and attention mechanisms rather than the more generic approach used for the original LLaVA integration.',
          '**Ollama primarily runs on the llama.cpp backend, and separately supports Apple\'s MLX framework** as an alternative backend on Apple Silicon hardware, which some newer multimodal models can use for improved performance on Mac.',
        ],
        faqs: [
          {
            q: 'When did Ollama add support for vision models?',
            a: 'Ollama added multimodal (image-input) support in version 0.1.15, released December 12, 2023, with LLaVA as the first supported vision model. It rebuilt this into a dedicated multimodal engine around May 2025 for newer model families like Llama 4, Gemma 3, Qwen2.5-VL, and Mistral Small 3.1.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Which Vision Models Are Actually in Ollama\'s Library',
        content: [
          'PromptQuorum verified each of the following models live on [ollama.com/library](https://ollama.com/library) at the time of this review — this list reflects what is actually pullable today, not a general survey of vision-language models that may or may not be packaged for Ollama.',
        ],
        itemHeadings: true,
        columns: ['Model', 'Maker', 'Notes'],
        rows: [
          {
            'Model': '[llava](https://ollama.com/library/llava)',
            'Maker': 'UW-Madison / Microsoft Research / Columbia (research)',
            'Notes': '7B/13B/34B; see PromptQuorum\'s [dedicated LLaVA review](/power-local-llm/llava-review)',
          },
          {
            'Model': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            'Maker': 'Community variants',
            'Notes': 'LLaVA-architecture models fine-tuned on different base LLMs',
          },
          {
            'Model': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            'Maker': 'Meta',
            'Notes': '11B and 90B sizes; strong general image Q&A',
          },
          {
            'Model': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            'Maker': 'Alibaba (Qwen team)',
            'Notes': '3B/7B/32B/72B; strong OCR and document understanding',
          },
          {
            'Model': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            'Maker': 'Alibaba (Qwen team)',
            'Notes': '2B-235B; newer than qwen2.5vl, up to 256K context, aimed at OCR and visual-agent tasks',
          },
          {
            'Model': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            'Maker': 'OpenBMB',
            'Notes': '~8B, ~5.5 GB; strong document OCR at low VRAM, multi-image support',
          },
          {
            'Model': '[moondream](https://ollama.com/library/moondream)',
            'Maker': 'Independent (Vikhyat K.)',
            'Notes': '1.8B, ~1.7 GB; a small option for lightweight/edge use',
          },
          {
            'Model': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            'Maker': 'IBM',
            'Notes': '~2.4 GB; tuned for visual document analysis — tables, charts, infographics',
          },
          {
            'Model': '[gemma3](https://ollama.com/library/gemma3)',
            'Maker': 'Google',
            'Notes': '4B/12B/27B sizes are multimodal (270M and 1B are text-only)',
          },
          {
            'Model': '[llama4](https://ollama.com/library/llama4)',
            'Maker': 'Meta',
            'Notes': 'Mixture-of-experts, natively multimodal; large (67 GB+) download',
          },
          {
            'Model': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            'Maker': 'Mistral AI',
            'Notes': '24B, ~15 GB; Apache-2.0 licensed, vision plus text',
          },
          {
            'Model': '[gemma4](https://ollama.com/library/gemma4)',
            'Maker': 'Google',
            'Notes': 'E2B to 31B; text, image and audio input; tagged for tools and thinking',
          },
          {
            'Model': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            'Maker': 'Alibaba (Qwen)',
            'Notes': '0.8B to 122B; image input, 256K context; tagged for tools and thinking',
          },
          {
            'Model': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            'Maker': 'Alibaba (Qwen)',
            'Notes': 'Later Qwen releases with image input; default downloads about 18-37 GB',
          },
          {
            'Model': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            'Maker': 'Z.ai',
            'Notes': 'About 2.7 GB; an OCR model for complex documents',
          },
        ],
        note: 'Ollama\'s library changes quickly, and its [vision filter](https://ollama.com/search?c=vision) lists many more models than this table. `qwen3-vl` requires Ollama 0.12.7 or later and ranges from 2B (1.9 GB) to 235B (143 GB). A standalone `llava-next` library page was not confirmed. Check `ollama.com/library/<name>` before depending on a model name: this table is a snapshot, not a live feed.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Pulling and Running a Vision Model: Step by Step',
        content: 'This walkthrough uses LLaVA as the example, but the same steps apply to any model from the table above.',
        numberedItems: [
          {
            title: 'Install Ollama.',
            whyItMatters: 'Download [Ollama](https://ollama.com) for macOS, Linux, or Windows. Installation is a standard installer/package.',
          },
          {
            title: 'Pull a vision model.',
            whyItMatters: 'Run `ollama pull llava` (or `ollama pull qwen2.5vl`, `ollama pull minicpm-v`, etc.) — this downloads the model weights, sized from under 2 GB (Moondream) to tens of gigabytes (Llama 4).',
          },
          {
            title: 'Run it with an image referenced in the prompt.',
            whyItMatters: 'Run `ollama run llava "describe this image: ./photo.jpg"`. Ollama detects the `.jpg`/`.png` file path in the prompt text and attaches the image automatically — this pattern has worked since v0.1.15 in December 2023.',
          },
          {
            title: 'Or call the HTTP API directly.',
            whyItMatters: 'POST to `http://localhost:11434/api/generate` or `/api/chat` with the image base64-encoded in an `images` array — the exact JSON shape is documented in Ollama\'s own [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md), and shown in the Usage Examples section below.',
          },
          {
            title: '(Optional) Use the official client libraries.',
            whyItMatters: 'The official `ollama` Python and JavaScript libraries accept an image file path directly and handle base64 encoding for you, avoiding manual encoding in scripts.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Real Usage Examples: CLI and HTTP API',
        content: [
          'These examples are drawn directly from Ollama\'s own documentation and verified request/response shapes — not invented syntax.',
        ],
        codeBlock: `# Pull and run via CLI — reference the image path directly in the prompt
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API: /api/generate (documented in Ollama's docs/api.md) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# --- HTTP API: /api/chat (multi-turn, also documented in docs/api.md) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python: official ollama library (handles base64 encoding for you) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: raw HTTP API with manual base64 encoding ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: 'The exact JSON field names (`images` as a list of base64 strings, `stream`, `prompt` vs `messages`) are documented in [Ollama\'s docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) — verify against the current version of that file before scripting a production integration, since the API can evolve between releases.',
        items: [
          '**No separate image flag exists in the CLI.** Ollama detects a `.jpg`/`.png`/similar file path inside the prompt text itself and attaches it automatically.',
          '**`/api/generate` uses `prompt`; `/api/chat` uses `messages`.** Both accept an `images` array of base64-encoded strings; `/api/chat` supports multi-turn conversations with images attached to individual messages.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM and Hardware Guidance',
        content: [
          'Ollama\'s own model library pages list each model\'s download size, which is a reasonable proxy for the VRAM or RAM a quantized model needs to run — PromptQuorum did not find a separately published, authoritative VRAM table from Ollama beyond these per-model download sizes.',
        ],
        columns: ['Model', 'Approx. size', 'Practical minimum'],
        rows: [
          { 'Model': 'Moondream', 'Approx. size': '~1.7 GB', 'Practical minimum': '4 GB VRAM / runs on modest hardware' },
          { 'Model': 'Granite 3.2 Vision', 'Approx. size': '~2.4 GB', 'Practical minimum': '4-6 GB VRAM' },
          { 'Model': 'LLaVA 7B / MiniCPM-V', 'Approx. size': '~4.7-5.5 GB', 'Practical minimum': '6-8 GB VRAM' },
          { 'Model': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', 'Approx. size': '~6-8 GB', 'Practical minimum': '8-10 GB VRAM' },
          { 'Model': 'Mistral Small 3.1', 'Approx. size': '~15 GB', 'Practical minimum': '16-24 GB VRAM' },
          { 'Model': 'LLaVA 34B / Qwen2.5-VL 32B', 'Approx. size': '~20-21 GB', 'Practical minimum': '24 GB+ VRAM' },
          { 'Model': 'Llama 3.2 Vision 90B / Llama 4', 'Approx. size': '~55-67 GB+', 'Practical minimum': 'Multi-GPU or high-memory Apple Silicon' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are approximate download sizes, not measured VRAM benchmarks — PromptQuorum did not run its own hardware tests for this article. A model can run on CPU alone at much slower speed if it does not fit in available VRAM; actual usable VRAM headroom also depends on context length and batch size.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What Ollama Is Not Good For',
        content: [
          'Ollama is a strong, actively developed way to run vision-capable models locally, but it is the wrong tool for the following situations:',
        ],
        items: [
          '**Fine-tuning or training a model.** Ollama is inference-only — it runs pre-trained model weights, it does not provide a training or fine-tuning pipeline. If you need to fine-tune a vision-language model on your own data, you need a different toolchain (such as the original LLaVA repository\'s own training scripts, or a framework like Hugging Face Transformers).',
          '**Bleeding-edge proprietary multimodal capability.** Ollama\'s library is built around open-weight models. As of this review, GPT, Claude, and Gemini\'s cloud vision APIs generally lead open local models on complex scene understanding, handwriting recognition, and ambiguous imagery — Ollama is the right tool for private, self-hosted use at zero marginal cost per image, not for matching the absolute state of the art.',
          '**Precise numeric extraction from charts and graphs.** This is a limitation of the underlying vision-language models themselves, not specific to Ollama as a runner — verify any extracted numbers against source data regardless of which model or runner you use.',
          '**A single unified answer to "which model is best."** The right vision model via Ollama depends on the task: Qwen2.5-VL for OCR-heavy document work, MiniCPM-V for OCR at lower VRAM, Llama 3.2 Vision for general image Q&A, Moondream for a small footprint. See PromptQuorum\'s [local vision models comparison](/power-local-llm/local-vision-models-llava-ollama-2026) for task-by-task guidance.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives to Ollama for Vision Models',
        itemHeadings: true,
        columns: ['Tool', 'Best fit', 'License'],
        rows: [
          {
            'Tool': '[LM Studio](https://lmstudio.ai)',
            'Best fit': 'GUI-first local model runner; confirmed to support vision-capable models with image attachment in its chat interface',
            'License': 'Free, proprietary application',
          },
          {
            'Tool': '[llama.cpp](https://github.com/ggml-org/llama.cpp) directly',
            'Best fit': 'Maximum low-level control over inference, including multimodal (llama.cpp mtmd-style) support, without Ollama\'s wrapper layer',
            'License': 'MIT',
          },
          {
            'Tool': '[LLaVA\'s own repository](https://github.com/haotian-liu/LLaVA)',
            'Best fit': 'Research-grade control, training/fine-tuning scripts — see PromptQuorum\'s [LLaVA review](/power-local-llm/llava-review)',
            'License': 'Apache-2.0 (code); base-model-dependent for checkpoints',
          },
          {
            'Tool': 'MLC-LLM / MLC Chat',
            'Best fit': 'On-device LLM deployment across platforms; PromptQuorum found no confirmed, officially documented vision-language model (VLM) support as of this review — verify current status before relying on it for vision tasks',
            'License': 'Apache-2.0',
          },
          {
            'Tool': 'Cloud VLM APIs (GPT, Claude, Gemini vision)',
            'Best fit': 'Highest available multimodal capability, no local hardware or setup needed',
            'License': 'Proprietary (paid API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Ollama support vision models?',
            a: 'Yes. Ollama added multimodal (image-input) support in version 0.1.15, released December 12, 2023, and rebuilt it into a dedicated multimodal engine around May 2025. As of this review, its library lists LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, and Mistral Small 3.1 as vision-capable models.',
          },
          {
            q: 'What does VLM mean, and does Ollama run VLMs?',
            a: 'VLM stands for vision-language model: a model that accepts both image and text input, unlike a text-only LLM. "Ollama vision model" and "Ollama VLM" refer to the same thing — every model in the table above is a VLM you can pull and run through Ollama.',
          },
          {
            q: 'How do I pass an image to a model in Ollama?',
            a: 'From the CLI, reference the image\'s file path directly in the prompt text: `ollama run llava "describe this image: ./photo.jpg"`. There is no separate `--image` flag. Programmatically, POST to `/api/generate` or `/api/chat` with the image base64-encoded in an `images` array, per Ollama\'s own docs/api.md.',
          },
          {
            q: 'What is the exact JSON format for sending an image to Ollama\'s API?',
            a: 'For `/api/generate`: `{"model": "llava", "prompt": "...", "images": ["<base64 string>"]}`. For `/api/chat`: `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<base64 string>"]}]}`. Both are documented in Ollama\'s GitHub repository under `docs/api.md`.',
          },
          {
            q: 'Which vision models are currently available in Ollama\'s library?',
            a: 'As verified for this review: LLaVA (plus llava-llama3, llava-phi3, bakllava variants), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL (2B to 235B), MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B and larger), Gemma 4, Qwen3.5, Llama 4, and Mistral Small 3.1. Check ollama.com/library directly, since this list can change.',
          },
          {
            q: 'Can Ollama fine-tune a vision model?',
            a: 'No. Ollama is inference-only — it runs pre-trained model weights but does not provide a training or fine-tuning pipeline. Fine-tuning requires a different toolchain, such as the original model\'s own training scripts or a framework like Hugging Face Transformers.',
          },
          {
            q: 'Is Ollama built on llama.cpp?',
            a: 'Yes. Ollama wraps llama.cpp, the C/C++ inference engine for GGUF-format models, behind a simpler command-line interface and HTTP API. Ollama\'s GitHub repository was created June 26, 2023. It also supports Apple\'s MLX framework as an alternative backend on Apple Silicon.',
          },
          {
            q: 'How does Ollama compare to cloud vision APIs like GPT or Gemini?',
            a: 'Ollama runs models locally at zero marginal cost per request and processes images on your own machine by default, but its library is built around open-weight models, which generally trail proprietary cloud vision APIs on complex scene understanding, handwriting, and ambiguous imagery. Choose Ollama for privacy, cost control at volume, and offline use; choose a cloud API for the highest available capability.',
          },
          {
            q: 'Which is the best Ollama vision model?',
            a: 'It depends on the task and your memory. By download size and library description: Moondream (about 1.7 GB) is a light option, `qwen2.5vl`, `qwen3-vl` and `glm-ocr` are aimed at documents and OCR, and `gemma4` or `qwen3.5` are newer general multimodal options. For a multimodal Llama, pull `llama3.2-vision` or `llama4`. PromptQuorum has not benchmarked these models against each other, so test them on your own images.',
          },
          {
            q: 'Why do I get "pull model manifest: file does not exist" in Ollama?',
            a: 'The error usually means no model or tag with that exact name exists in Ollama\'s library. Check the spelling on `ollama.com/library/<name>`, for example `llama3.2-vision`, `qwen2.5vl` and `qwen3-vl`. Also update Ollama, because newer models can require a recent release (`qwen3-vl` needs 0.12.7 or later).',
          },
          {
            q: 'Can Ollama generate images?',
            a: 'Vision models in this guide read images and answer in text; they do not create pictures. Ollama added [experimental image generation](https://ollama.com/blog/image-generation) in January 2026, and the [v0.32.6 release notes](https://github.com/ollama/ollama/releases/tag/v0.32.6) say it was temporarily removed. Check the current release notes before planning around it.',
          },
          {
            q: 'Do Ollama vision models support tool calling?',
            a: 'Some do. Ollama\'s library tags `qwen3-vl`, `qwen3.5`, `gemma4`, `mistral-small3.1`, `llama4` and `granite3.2-vision` with "tools". The `llava` and `llama3.2-vision` pages carry no tools tag.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Ollama has offered a genuinely simple path to running vision-capable models locally since December 2023, and its May 2025 multimodal engine rebuild kept that experience current for newer model families like Llama 4, Gemma 3, Qwen2.5-VL, and Mistral Small 3.1 alongside long-standing options like LLaVA. The core workflow — `ollama pull`, then `ollama run` with an image path in the prompt, or the documented `/api/generate`/`/api/chat` HTTP endpoints — has been stable since the original v0.1.15 release, which is itself a point in Ollama\'s favor for anyone building on top of it. It is not a training tool, and it will not match the newest proprietary cloud multimodal capability, but for private, self-hosted, zero-marginal-cost image understanding, it remains one of the most practical entry points available. Pair this guide with PromptQuorum\'s [LLaVA review](/power-local-llm/llava-review) for depth on one specific model, or the [local vision models comparison](/power-local-llm/local-vision-models-llava-ollama-2026) for task-by-task model selection across the full local vision-model landscape.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama on GitHub](https://github.com/ollama/ollama) — repository creation date, license, and release history.',
          '[Ollama v0.1.15 release notes](https://github.com/ollama/ollama/releases/tag/v0.1.15) — the original multimodal/LLaVA support announcement, December 12, 2023.',
          '[Ollama\'s new engine for multimodal models](https://ollama.com/blog/multimodal-models) — the May 2025 multimodal engine rebuild, covering Llama 4, Gemma 3, Qwen2.5-VL, and Mistral Small 3.1.',
          '[Ollama API documentation](https://github.com/ollama/ollama/blob/main/docs/api.md) — the documented `/api/generate` and `/api/chat` request/response shape for images.',
          '[Ollama model library](https://ollama.com/library) — the live library used to verify every model listed in this article, including individual pages for [llava](https://ollama.com/library/llava), [llama3.2-vision](https://ollama.com/library/llama3.2-vision), [qwen2.5vl](https://ollama.com/library/qwen2.5vl), [qwen3-vl](https://ollama.com/library/qwen3-vl), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [qwen3.6](https://ollama.com/library/qwen3.6), [qwen3.8](https://ollama.com/library/qwen3.8), [qwen4](https://ollama.com/library/qwen4), [glm-ocr](https://ollama.com/library/glm-ocr), [minicpm-v](https://ollama.com/library/minicpm-v), [moondream](https://ollama.com/library/moondream), [granite3.2-vision](https://ollama.com/library/granite3.2-vision), [gemma3](https://ollama.com/library/gemma3), [llama4](https://ollama.com/library/llama4), and [mistral-small3.1](https://ollama.com/library/mistral-small3.1).',
          '[image generation (experimental)](https://ollama.com/blog/image-generation) — the January 2026 announcement of experimental image generation.',
          '[v0.32.6 release notes](https://github.com/ollama/ollama/releases/tag/v0.32.6) — notes that image generation was temporarily removed.',
          '[Ollama releases](https://github.com/ollama/ollama/releases) — release history; v0.40.22 was published on December 5, 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LLaVA Review (2026)](/power-local-llm/llava-review) — a dedicated deep dive on LLaVA specifically, including its history and license nuance.',
          '[Local Vision Models 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama Multimodal Setup](/power-local-llm/local-vision-models-llava-ollama-2026) — a broader, task-by-task comparison across current local vision models.',
          '[Ollama\'s Open-Source Model Catalog: Best Models by Use Case](/local-llms/top-open-source-models-ollama) — Ollama\'s wider model catalog beyond vision, including which text models are most popular.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama Vision Models (2026): How to Actually Run Image Models Locally',
      description:
        'Ollama vision models: LLaVA, Llama 3.2 Vision, Qwen3-VL, Gemma 4, Qwen3.5 and more. Verified pull/run commands and the exact image API JSON.',
      url: 'https://www.promptquorum.com/power-local-llm/ollama-vision-models-review',
      inLanguage: 'en',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Developers running or considering vision-capable models through Ollama' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'Multimodal AI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Ollama Vision Models (2026)', item: 'https://www.promptquorum.com/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-de.webp',
    title: 'Ollama-Vision-Modelle: So führen Sie Bildmodelle wirklich lokal aus',
    seoTitle: 'Ollama-Vision-Modelle: Ein praktischer Leitfaden',
    intro:
      'Ollama, der lokale Modell-Runner auf Basis von [llama.cpp](https://github.com/ggml-org/llama.cpp), fügte die Unterstützung für Multimodalität (Bildeingabe) bereits in Version 0.1.15 im Dezember 2023 hinzu und baute sie im Mai 2025 zu einer dedizierten Multimodal-Engine um. Dieser Leitfaden ist eine fokussierte, praktische Referenz zum tatsächlichen Ausführen von Vision-fähigen Modellen über Ollama: welche Modelle derzeit in seiner [Bibliothek](https://ollama.com/library) gelistet sind, die echte CLI- und HTTP-API-Syntax zum Übergeben eines Bildes, sowie ehrliche Hinweise darauf, wofür Ollama nicht geeignet ist. Für einen Tiefgang zu einem bestimmten Modell siehe PromptQuorums [LLaVA-Rezension](/de/power-local-llm/llava-review); für einen breiteren Vergleich über alle lokalen Vision-Modelle hinweg, unabhängig vom Runner, siehe den [Leitfaden zu lokalen Vision-Modellen](/de/power-local-llm/local-vision-models-llava-ollama-2026).',
    metaDescription:
      'Ollama-Vision-Modelle 2026: die praktische Anleitung zum Ausführen bildfähiger Modelle über Ollama. Echte pull/run-Befehle, die /api/generate-JSON-Form mit Base64-Bildern, und welche Modelle tatsächlich gelistet sind.',
    twitterDescription:
      'Ollama-Vision-Modelle 2026: ein fokussierter, praktischer Leitfaden zum Ausführen bildfähiger Modelle über Ollama — echte CLI-Befehle, die tatsächliche /api/generate- und /api/chat-JSON-Form für Bilder, und welche Vision-Modelle derzeit in Ollamas Bibliothek verfügbar sind, verifiziert.',
    audience:
      'Entwickler, die Ollama bereits nutzen oder in Betracht ziehen und eine praktische, verifizierte Referenz zum Ausführen von Vision-fähigen Modellen speziell darüber suchen, statt eines abstrakten Vergleichs von Vision-Modellen.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Ollama-Vision-Modelle',
    targetKeywords: [
      'bestes ollama vision modell',
      'ollama vision modelle',
      'ollama bildeingabe',
      'ollama run llava',
      'ollama vision api',
      'ollama multimodal',
      'ollama pull vision modell',
      'ollama vision modelle liste',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollama unterstützt das lokale Ausführen von Vision-fähigen (multimodalen) Modellen, und zwar seit Version 0.1.15 im Dezember 2023.** Zum Zeitpunkt dieser Rezension listet Ollamas eigene [Modellbibliothek](https://ollama.com/library) LLaVA (und seine Varianten `llava-llama3`/`llava-phi3`/`bakllava`), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 und Mistral Small 3.1 als Vision-fähig auf. Laden Sie eines mit `ollama pull llava` herunter, führen Sie es mit `ollama run llava "describe this image: ./photo.jpg"` aus, oder rufen Sie es programmatisch über `/api/generate` oder `/api/chat` mit einem Base64-kodierten Bild in einem `images`-Array auf. Dieser Leitfaden behandelt die echten Befehle, die dokumentierte API-Form und wo Ollama das richtige Werkzeug ist und wo nicht — für eine dedizierte Rezension zu LLaVA speziell siehe PromptQuorums [LLaVA-Rezension](/de/power-local-llm/llava-review).',
    quickAnswerTop: {
      en: {
        question: 'Welche Vision-Modelle unterstützt Ollama und wie führe ich eines aus?',
        answer:
          'Zum Zeitpunkt dieser Rezension listet Ollamas Bibliothek LLaVA (plus llava-llama3-, llava-phi3- und bakllava-Varianten), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B und größer), Gemma 4, Qwen3.5, Llama 4 und Mistral Small 3.1 als Vision-fähige Modelle, die Sie direkt herunterladen können. Führen Sie `ollama pull <modell>` aus, dann `ollama run <modell> "describe this image: ./photo.jpg"` — es genügt, den Dateipfad des Bildes direkt im Prompttext zu referenzieren; es gibt kein separates `--image`-Flag. Für die programmatische Nutzung senden Sie eine POST-Anfrage an `http://localhost:11434/api/generate` oder `/api/chat` mit dem Bild als Base64-kodiertem String in einem `images`-Array, dokumentiert in Ollamas eigenem `docs/api.md`. Ollama fügte diese Multimodal-Unterstützung in Version 0.1.15 (Dezember 2023) hinzu und baute sie im Mai 2025 zu einer dedizierten Multimodal-Engine für neuere Modelle wie Llama 4, Gemma 3, Qwen2.5-VL und Mistral Small 3.1 um. Ollama dient ausschließlich der Inferenz — es kann kein Modell feinabstimmen oder trainieren — und wird, da es hauptsächlich um Open-Weight-Modelle herum aufgebaut ist, im Allgemeinen der neuesten proprietären Cloud-Multimodal-Fähigkeit hinterherhinken.',
        bullets: [
          'Verifizierte Vision-fähige Modelle derzeit in Ollamas Bibliothek: LLaVA, llava-llama3, llava-phi3, bakllava, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: `ollama pull <modell>` dann `ollama run <modell> "describe this image: ./photo.jpg"` — Dateipfad direkt im Prompt referenzieren.',
          'HTTP-API: POST an `/api/generate` oder `/api/chat` mit einem Base64-kodierten Bild in einem `images`-Array, gemäß Ollamas eigenem `docs/api.md`.',
          'Multimodal-Unterstützung hinzugefügt in Ollama v0.1.15 (Dezember 2023); im Mai 2025 zu einer dedizierten Multimodal-Engine umgebaut.',
          'Ollama dient ausschließlich der Inferenz: keine Unterstützung für Feinabstimmung oder Training.',
          'Baut seit Ollamas Ursprung Mitte 2023 auf llama.cpp auf; unterstützt inzwischen auch Apples MLX als alternatives Backend auf Apple Silicon.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Geschichte: Ollama, llama.cpp und Multimodal-Unterstützung', anchor: 'history' },
      { label: 'Welche Vision-Modelle sich tatsächlich in Ollamas Bibliothek befinden', anchor: 'available-models' },
      { label: 'Ein Vision-Modell herunterladen und ausführen: Schritt für Schritt', anchor: 'install-walkthrough' },
      { label: 'Echte Nutzungsbeispiele: CLI und HTTP-API', anchor: 'usage-examples' },
      { label: 'VRAM- und Hardware-Hinweise', anchor: 'vram-guidance' },
      { label: 'Wofür Ollama nicht geeignet ist', anchor: 'limitations' },
      { label: 'Alternativen zu Ollama für Vision-Modelle', anchor: 'alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama unterstützt das lokale Ausführen von Vision-fähigen (multimodalen) Modellen seit Version 0.1.15 im Dezember 2023, listet derzeit LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 und Mistral Small 3.1 in seiner Bibliothek und unterstützt sowohl eine einfache CLI (Bilddateipfad im Prompt referenzieren) als auch eine HTTP-API (Base64-kodierte Bilder in einem JSON-`images`-Array).',
          },
          {
            type: 'plain-terms',
            text: 'Ollama ist das Tool, mit dem Sie KI-Modelle mit einem einzigen Befehl auf Ihrem eigenen Computer herunterladen und ausführen können, und mehrere dieser Modelle können auch Bilder betrachten und Fragen dazu beantworten — dieser Leitfaden zeigt die tatsächlichen Befehle und API-Aufrufe dafür.',
          },
        ],
        items: [
          'Multimodal-Unterstützung hinzugefügt in Ollama v0.1.15 (12. Dezember 2023); im Mai 2025 zu einer dedizierten Multimodal-Engine umgebaut.',
          'Verifizierte Vision-fähige Modelle, derzeit gelistet: LLaVA (plus llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: Bilddateipfad direkt im `ollama run`-Prompttext referenzieren — kein separates Flag.',
          'HTTP-API: `/api/generate` und `/api/chat` akzeptieren ein Base64-kodiertes Bild in einem `images`-Array, dokumentiert in Ollamas eigenem `docs/api.md`.',
          'Ollama dient ausschließlich der Inferenz: Es führt Modelle aus, feinabstimmen oder trainieren tut es sie nicht.',
          'Baut seit Ollamas Ursprung Mitte 2023 auf llama.cpp auf (GitHub-Repository erstellt am 26. Juni 2023, MIT-lizenziert); unterstützt inzwischen auch Apples MLX als alternatives Backend auf Apple Silicon.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die obige Modellliste spiegelt wider, was PromptQuorum zum Zeitpunkt dieser Rezension live auf ollama.com/library bestätigt hat. Ollamas Bibliothek ändert sich; überprüfen Sie den aktuellen Eintrag eines Modells, bevor Sie sich darauf verlassen — siehe den Abschnitt Quellen für die genauen geprüften Bibliotheks-URLs.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Geschichte: Ollama, llama.cpp und Multimodal-Unterstützung',
        content: [
          '**Ollamas [GitHub-Repository](https://github.com/ollama/ollama) wurde am 26. Juni 2023 erstellt** und steht unter der MIT-Lizenz. Es umhüllt [llama.cpp](https://github.com/ggml-org/llama.cpp), die C/C++-Inferenz-Engine für Modelle im GGUF-Format, mit einer Docker-ähnlichen Kommandozeilenschnittstelle und lokalen HTTP-API — der Kernnutzen besteht darin, dass `ollama run llama3` ein Modell herunterlädt und ausführt, ohne dass der Nutzer Abhängigkeiten, GPU-Treiber oder die zugrunde liegende Inferenz-Engine direkt verwalten muss.',
          '**Die Unterstützung für Multimodalität (Bildeingabe) wurde in [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15) hinzugefügt, veröffentlicht am 12. Dezember 2023**, zusammen mit LLaVA als erstem unterstütztem Vision-Modell. Die Release-Notes beschreiben, `ollama run llava` auszuführen und dann einen Bilddateipfad direkt in die interaktive Eingabeaufforderung einzutippen, plus einen neuen `images`-Parameter, der zum `/api/generate`-HTTP-Endpunkt hinzugefügt wurde und Base64-kodierte PNG- oder JPEG-Bilder bis zu 100 MB akzeptiert.',
          '**Ollama baute die Multimodal-Unterstützung um Mai 2025 zu einer dedizierten Multimodal-Engine um**, laut Ollamas eigenem Blog, und fügte erstklassige Vision-Unterstützung für neuere Modellfamilien hinzu, darunter Llama 4, Gemma 3, Qwen2.5-VL und Mistral Small 3.1 — mit modellspezifischer Behandlung von Bildauflösung, Positionsmetadaten und Attention-Mechanismen statt des generischeren Ansatzes, der für die ursprüngliche LLaVA-Integration verwendet wurde.',
          '**Ollama läuft primär auf dem llama.cpp-Backend und unterstützt separat Apples MLX-Framework** als alternatives Backend auf Apple-Silicon-Hardware, das einige neuere multimodale Modelle für verbesserte Leistung auf dem Mac nutzen können.',
        ],
        faqs: [
          {
            q: 'Wann fügte Ollama die Unterstützung für Vision-Modelle hinzu?',
            a: 'Ollama fügte die Unterstützung für Multimodalität (Bildeingabe) in Version 0.1.15 hinzu, veröffentlicht am 12. Dezember 2023, mit LLaVA als erstem unterstütztem Vision-Modell. Es baute dies um Mai 2025 zu einer dedizierten Multimodal-Engine für neuere Modellfamilien wie Llama 4, Gemma 3, Qwen2.5-VL und Mistral Small 3.1 um.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Welche Vision-Modelle sich tatsächlich in Ollamas Bibliothek befinden',
        content: [
          'PromptQuorum hat jedes der folgenden Modelle live auf [ollama.com/library](https://ollama.com/library) zum Zeitpunkt dieser Rezension überprüft — diese Liste spiegelt wider, was heute tatsächlich herunterladbar ist, nicht eine allgemeine Übersicht über Vision-Language-Modelle, die möglicherweise für Ollama verpackt sind oder nicht.',
        ],
        itemHeadings: true,
        columns: ['Modell', 'Hersteller', 'Hinweise'],
        rows: [
          {
            'Modell': '[llava](https://ollama.com/library/llava)',
            'Hersteller': 'UW-Madison / Microsoft Research / Columbia (Forschung)',
            'Hinweise': '7B/13B/34B; siehe PromptQuorums [dedizierte LLaVA-Rezension](/de/power-local-llm/llava-review)',
          },
          {
            'Modell': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            'Hersteller': 'Community-Varianten',
            'Hinweise': 'LLaVA-Architektur-Modelle, feinabgestimmt auf unterschiedlichen Basis-LLMs',
          },
          {
            'Modell': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            'Hersteller': 'Meta',
            'Hinweise': 'Größen 11B und 90B; starke allgemeine Bild-Q&A',
          },
          {
            'Modell': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            'Hersteller': 'Alibaba (Qwen-Team)',
            'Hinweise': '3B/7B/32B/72B; starke OCR und Dokumentenverständnis',
          },
          {
            'Modell': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            'Hersteller': 'Alibaba (Qwen-Team)',
            'Hinweise': '2B-235B; neuer als qwen2.5vl, bis zu 256K Kontext, ausgelegt auf OCR- und Agenten-Aufgaben',
          },
          {
            'Modell': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            'Hersteller': 'OpenBMB',
            'Hinweise': '~8B, ~5,5 GB; starke Dokument-OCR bei geringem VRAM, Multi-Bild-Unterstützung',
          },
          {
            'Modell': '[moondream](https://ollama.com/library/moondream)',
            'Hersteller': 'Unabhängig (Vikhyat K.)',
            'Hinweise': '1,8B, ~1,7 GB; eine kleine Option für leichtgewichtige/Edge-Nutzung',
          },
          {
            'Modell': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            'Hersteller': 'IBM',
            'Hinweise': '~2,4 GB; für visuelle Dokumentenanalyse abgestimmt — Tabellen, Diagramme, Infografiken',
          },
          {
            'Modell': '[gemma3](https://ollama.com/library/gemma3)',
            'Hersteller': 'Google',
            'Hinweise': 'Größen 4B/12B/27B sind multimodal (270M und 1B sind reine Textmodelle)',
          },
          {
            'Modell': '[llama4](https://ollama.com/library/llama4)',
            'Hersteller': 'Meta',
            'Hinweise': 'Mixture-of-Experts, nativ multimodal; großer (67 GB+) Download',
          },
          {
            'Modell': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            'Hersteller': 'Mistral AI',
            'Hinweise': '24B, ~15 GB; Apache-2.0-lizenziert, Vision plus Text',
          },
          {
            'Modell': '[gemma4](https://ollama.com/library/gemma4)',
            'Hersteller': 'Google',
            'Hinweise': 'E2B bis 31B; Text-, Bild- und Audioeingabe; mit den Tags tools und thinking',
          },
          {
            'Modell': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            'Hersteller': 'Alibaba (Qwen)',
            'Hinweise': '0,8B bis 122B; Bildeingabe, 256K Kontext; mit den Tags tools und thinking',
          },
          {
            'Modell': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            'Hersteller': 'Alibaba (Qwen)',
            'Hinweise': 'Neuere Qwen-Versionen mit Bildeingabe; Standard-Downloads etwa 18-37 GB',
          },
          {
            'Modell': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            'Hersteller': 'Z.ai',
            'Hinweise': 'Etwa 2,7 GB; ein OCR-Modell für komplexe Dokumente',
          },
        ],
        note: 'Ollamas Bibliothek ändert sich schnell, und ihr [Vision-Filter](https://ollama.com/search?c=vision) listet deutlich mehr Modelle als diese Tabelle. `qwen3-vl` erfordert Ollama 0.12.7 oder neuer und reicht von 2B (1,9 GB) bis 235B (143 GB). Eine eigenständige Bibliotheksseite für `llava-next` ließ sich nicht bestätigen. Prüfen Sie `ollama.com/library/<name>`, bevor Sie sich auf einen Modellnamen verlassen: Diese Tabelle ist eine Momentaufnahme, kein Live-Feed.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Ein Vision-Modell herunterladen und ausführen: Schritt für Schritt',
        content: 'Diese Anleitung verwendet LLaVA als Beispiel, doch dieselben Schritte gelten für jedes Modell aus der obigen Tabelle.',
        numberedItems: [
          {
            title: 'Ollama installieren.',
            whyItMatters: 'Laden Sie [Ollama](https://ollama.com) für macOS, Linux oder Windows herunter. Die Installation ist ein Standard-Installer/Paket.',
          },
          {
            title: 'Ein Vision-Modell herunterladen.',
            whyItMatters: 'Führen Sie `ollama pull llava` aus (oder `ollama pull qwen2.5vl`, `ollama pull minicpm-v` usw.) — dies lädt die Modellgewichte herunter, deren Größe von unter 2 GB (Moondream) bis zu mehreren zehn Gigabyte (Llama 4) reicht.',
          },
          {
            title: 'Mit einem im Prompt referenzierten Bild ausführen.',
            whyItMatters: 'Führen Sie `ollama run llava "describe this image: ./photo.jpg"` aus. Ollama erkennt den `.jpg`/`.png`-Dateipfad im Prompttext und hängt das Bild automatisch an — dieses Muster funktioniert seit v0.1.15 im Dezember 2023.',
          },
          {
            title: 'Oder die HTTP-API direkt aufrufen.',
            whyItMatters: 'Senden Sie eine POST-Anfrage an `http://localhost:11434/api/generate` oder `/api/chat` mit dem Base64-kodierten Bild in einem `images`-Array — die genaue JSON-Form ist in Ollamas eigenem [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) dokumentiert und wird im Abschnitt Nutzungsbeispiele unten gezeigt.',
          },
          {
            title: '(Optional) Die offiziellen Client-Bibliotheken verwenden.',
            whyItMatters: 'Die offiziellen `ollama`-Python- und JavaScript-Bibliotheken akzeptieren direkt einen Bilddateipfad und übernehmen die Base64-Kodierung für Sie, sodass manuelle Kodierung in Skripten entfällt.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Echte Nutzungsbeispiele: CLI und HTTP-API',
        content: [
          'Diese Beispiele stammen direkt aus Ollamas eigener Dokumentation und verifizierten Anfrage-/Antwortformen — keine erfundene Syntax.',
        ],
        codeBlock: `# Herunterladen und über CLI ausführen — Bildpfad direkt im Prompt referenzieren
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP-API: /api/generate (dokumentiert in Ollamas docs/api.md) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<Base64-kodierte Bilddaten>"]
}'

# --- HTTP-API: /api/chat (mehrstufig, ebenfalls in docs/api.md dokumentiert) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<Base64-kodierte Bilddaten>"] }
  ]
}'

# --- Python: offizielle ollama-Bibliothek (übernimmt Base64-Kodierung für Sie) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: rohe HTTP-API mit manueller Base64-Kodierung ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: 'Die genauen JSON-Feldnamen (`images` als Liste von Base64-Strings, `stream`, `prompt` versus `messages`) sind in [Ollamas docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) dokumentiert — überprüfen Sie die aktuelle Version dieser Datei, bevor Sie eine Produktionsintegration skripten, da sich die API zwischen Releases weiterentwickeln kann.',
        items: [
          '**Es gibt kein separates Bild-Flag in der CLI.** Ollama erkennt einen `.jpg`/`.png`/ähnlichen Dateipfad innerhalb des Prompttextes selbst und hängt ihn automatisch an.',
          '**`/api/generate` verwendet `prompt`; `/api/chat` verwendet `messages`.** Beide akzeptieren ein `images`-Array aus Base64-kodierten Strings; `/api/chat` unterstützt mehrstufige Konversationen mit Bildern, die einzelnen Nachrichten zugeordnet sind.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM- und Hardware-Hinweise',
        content: [
          'Ollamas eigene Modellbibliotheksseiten listen die Downloadgröße jedes Modells auf, was ein vernünftiger Näherungswert für den VRAM- oder RAM-Bedarf eines quantisierten Modells ist — PromptQuorum fand keine separat veröffentlichte, autoritative VRAM-Tabelle von Ollama über diese modellspezifischen Downloadgrößen hinaus.',
        ],
        columns: ['Modell', 'Ungefähre Größe', 'Praktisches Minimum'],
        rows: [
          { 'Modell': 'Moondream', 'Ungefähre Größe': '~1,7 GB', 'Praktisches Minimum': '4 GB VRAM / läuft auf bescheidener Hardware' },
          { 'Modell': 'Granite 3.2 Vision', 'Ungefähre Größe': '~2,4 GB', 'Praktisches Minimum': '4-6 GB VRAM' },
          { 'Modell': 'LLaVA 7B / MiniCPM-V', 'Ungefähre Größe': '~4,7-5,5 GB', 'Praktisches Minimum': '6-8 GB VRAM' },
          { 'Modell': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', 'Ungefähre Größe': '~6-8 GB', 'Praktisches Minimum': '8-10 GB VRAM' },
          { 'Modell': 'Mistral Small 3.1', 'Ungefähre Größe': '~15 GB', 'Praktisches Minimum': '16-24 GB VRAM' },
          { 'Modell': 'LLaVA 34B / Qwen2.5-VL 32B', 'Ungefähre Größe': '~20-21 GB', 'Praktisches Minimum': '24 GB+ VRAM' },
          { 'Modell': 'Llama 3.2 Vision 90B / Llama 4', 'Ungefähre Größe': '~55-67 GB+', 'Praktisches Minimum': 'Multi-GPU oder Apple Silicon mit viel Speicher' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind ungefähre Downloadgrößen, keine gemessenen VRAM-Benchmarks — PromptQuorum hat für diesen Artikel keine eigenen Hardware-Tests durchgeführt. Ein Modell kann bei viel geringerer Geschwindigkeit allein auf der CPU laufen, wenn es nicht in den verfügbaren VRAM passt; der tatsächlich nutzbare VRAM-Spielraum hängt zudem von Kontextlänge und Batchgröße ab.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Wofür Ollama nicht geeignet ist',
        content: [
          'Ollama ist ein starker, aktiv weiterentwickelter Weg, um Vision-fähige Modelle lokal auszuführen, ist aber das falsche Werkzeug für die folgenden Situationen:',
        ],
        items: [
          '**Feinabstimmung oder Training eines Modells.** Ollama dient ausschließlich der Inferenz — es führt vortrainierte Modellgewichte aus, bietet aber keine Trainings- oder Feinabstimmungs-Pipeline. Wenn Sie ein Vision-Language-Modell mit Ihren eigenen Daten feinabstimmen müssen, benötigen Sie eine andere Toolchain (etwa die eigenen Trainingsskripte des originalen LLaVA-Repositorys oder ein Framework wie Hugging Face Transformers).',
          '**Neueste proprietäre Multimodal-Fähigkeit.** Ollamas Bibliothek ist um Open-Weight-Modelle herum aufgebaut. Zum Zeitpunkt dieser Rezension führen die Cloud-Vision-APIs von GPT, Claude und Gemini im Allgemeinen bei komplexem Szenenverständnis, Handschrifterkennung und mehrdeutigen Bildern gegenüber offenen lokalen Modellen — Ollama ist das richtige Werkzeug für private, selbst gehostete Nutzung ohne Grenzkosten pro Bild, nicht für das Erreichen des absoluten Stands der Technik.',
          '**Präzise numerische Extraktion aus Diagrammen und Grafiken.** Dies ist eine Einschränkung der zugrunde liegenden Vision-Language-Modelle selbst, nicht spezifisch für Ollama als Runner — überprüfen Sie extrahierte Zahlen stets gegen die Quelldaten, unabhängig davon, welches Modell oder welchen Runner Sie verwenden.',
          '**Eine einzige einheitliche Antwort auf „welches Modell ist am besten".** Das richtige Vision-Modell über Ollama hängt von der Aufgabe ab: Qwen2.5-VL für OCR-lastige Dokumentenarbeit, MiniCPM-V für OCR bei niedrigerem VRAM, Llama 3.2 Vision für allgemeine Bild-Q&A, Moondream für einen kleinen Fußabdruck. Siehe PromptQuorums [Vergleich lokaler Vision-Modelle](/de/power-local-llm/local-vision-models-llava-ollama-2026) für aufgabenspezifische Hinweise.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen zu Ollama für Vision-Modelle',
        itemHeadings: true,
        columns: ['Tool', 'Am besten für', 'Lizenz'],
        rows: [
          {
            'Tool': '[LM Studio](https://lmstudio.ai)',
            'Am besten für': 'GUI-orientierter lokaler Modell-Runner; bestätigt, Vision-fähige Modelle mit Bildanhang in seiner Chat-Oberfläche zu unterstützen',
            'Lizenz': 'Kostenlos, proprietäre Anwendung',
          },
          {
            'Tool': '[llama.cpp](https://github.com/ggml-org/llama.cpp) direkt',
            'Am besten für': 'Maximale Low-Level-Kontrolle über die Inferenz, einschließlich Multimodal-Unterstützung (im Stil von llama.cpp mtmd), ohne Ollamas Wrapper-Schicht',
            'Lizenz': 'MIT',
          },
          {
            'Tool': '[LLaVAs eigenes Repository](https://github.com/haotian-liu/LLaVA)',
            'Am besten für': 'Forschungsgerechte Kontrolle, Trainings-/Feinabstimmungsskripte — siehe PromptQuorums [LLaVA-Rezension](/de/power-local-llm/llava-review)',
            'Lizenz': 'Apache-2.0 (Code); basismodellabhängig für Checkpoints',
          },
          {
            'Tool': 'MLC-LLM / MLC Chat',
            'Am besten für': 'On-Device-LLM-Deployment über Plattformen hinweg; PromptQuorum fand zum Zeitpunkt dieser Rezension keine bestätigte, offiziell dokumentierte Unterstützung für Vision-Language-Modelle (VLM) — prüfen Sie den aktuellen Status, bevor Sie sich für Vision-Aufgaben darauf verlassen',
            'Lizenz': 'Apache-2.0',
          },
          {
            'Tool': 'Cloud-VLM-APIs (GPT, Claude, Gemini Vision)',
            'Am besten für': 'Höchste verfügbare multimodale Fähigkeit, keine lokale Hardware oder Einrichtung nötig',
            'Lizenz': 'Proprietär (kostenpflichtige API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Unterstützt Ollama Vision-Modelle?',
            a: 'Ja. Ollama fügte die Unterstützung für Multimodalität (Bildeingabe) in Version 0.1.15 hinzu, veröffentlicht am 12. Dezember 2023, und baute sie um Mai 2025 zu einer dedizierten Multimodal-Engine um. Zum Zeitpunkt dieser Rezension listet seine Bibliothek LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 und Mistral Small 3.1 als Vision-fähige Modelle.',
          },
          {
            q: 'Wie übergebe ich ein Bild an ein Modell in Ollama?',
            a: 'Referenzieren Sie über die CLI den Dateipfad des Bildes direkt im Prompttext: `ollama run llava "describe this image: ./photo.jpg"`. Es gibt kein separates `--image`-Flag. Programmatisch senden Sie eine POST-Anfrage an `/api/generate` oder `/api/chat` mit dem Base64-kodierten Bild in einem `images`-Array, gemäß Ollamas eigenem docs/api.md.',
          },
          {
            q: 'Was ist das genaue JSON-Format zum Senden eines Bildes an Ollamas API?',
            a: 'Für `/api/generate`: `{"model": "llava", "prompt": "...", "images": ["<Base64-String>"]}`. Für `/api/chat`: `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<Base64-String>"]}]}`. Beide sind in Ollamas GitHub-Repository unter `docs/api.md` dokumentiert.',
          },
          {
            q: 'Welche Vision-Modelle sind derzeit in Ollamas Bibliothek verfügbar?',
            a: 'Für diese Rezension verifiziert: LLaVA (plus llava-llama3-, llava-phi3-, bakllava-Varianten), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B und größer), Gemma 4, Qwen3.5, Llama 4 und Mistral Small 3.1. Prüfen Sie ollama.com/library direkt, da sich diese Liste ändern kann.',
          },
          {
            q: 'Kann Ollama ein Vision-Modell feinabstimmen?',
            a: 'Nein. Ollama dient ausschließlich der Inferenz — es führt vortrainierte Modellgewichte aus, bietet aber keine Trainings- oder Feinabstimmungs-Pipeline. Feinabstimmung erfordert eine andere Toolchain, etwa die eigenen Trainingsskripte des Originalmodells oder ein Framework wie Hugging Face Transformers.',
          },
          {
            q: 'Baut Ollama auf llama.cpp auf?',
            a: 'Ja. Ollama umhüllt llama.cpp, die C/C++-Inferenz-Engine für Modelle im GGUF-Format, mit einer einfacheren Kommandozeilenschnittstelle und HTTP-API. Ollamas GitHub-Repository wurde am 26. Juni 2023 erstellt. Es unterstützt außerdem Apples MLX-Framework als alternatives Backend auf Apple Silicon.',
          },
          {
            q: 'Wie schneidet Ollama im Vergleich zu Cloud-Vision-APIs wie GPT oder Gemini ab?',
            a: 'Ollama führt Modelle lokal ohne Grenzkosten pro Anfrage aus und verarbeitet Bilder standardmäßig auf dem eigenen Gerät, doch seine Bibliothek ist um Open-Weight-Modelle herum aufgebaut, die im Allgemeinen proprietären Cloud-Vision-APIs bei komplexem Szenenverständnis, Handschrift und mehrdeutigen Bildern hinterherhinken. Wählen Sie Ollama für Datenschutz, Kostenkontrolle bei hohem Volumen und Offline-Nutzung; wählen Sie eine Cloud-API für die höchste verfügbare Fähigkeit.',
          },
          {
            q: 'Was bedeutet VLM, und führt Ollama VLMs aus?',
            a: 'VLM steht für Vision-Language-Modell: ein Modell, das anders als ein reines Text-LLM Bild- und Texteingaben akzeptiert. „Ollama-Vision-Modell“ und „Ollama VLM“ meinen dasselbe: Jedes Modell in der Tabelle oben ist ein VLM, das Sie über Ollama herunterladen und ausführen können.',
          },
          {
            q: 'Was ist das beste Vision-Modell für Ollama?',
            a: 'Das hängt von der Aufgabe und Ihrem Speicher ab. Nach Downloadgröße und Bibliotheksbeschreibung: Moondream (etwa 1,7 GB) ist eine leichte Option, `qwen2.5vl`, `qwen3-vl` und `glm-ocr` zielen auf Dokumente und OCR, `gemma4` oder `qwen3.5` sind neuere allgemeine multimodale Optionen. Für ein multimodales Llama laden Sie `llama3.2-vision` oder `llama4`. PromptQuorum hat diese Modelle nicht gegeneinander gebenchmarkt, testen Sie sie also mit Ihren eigenen Bildern.',
          },
          {
            q: 'Warum erscheint in Ollama „pull model manifest: file does not exist“?',
            a: 'Der Fehler bedeutet meist, dass es in Ollamas Bibliothek kein Modell oder Tag mit genau diesem Namen gibt. Prüfen Sie die Schreibweise auf `ollama.com/library/<name>`, etwa `llama3.2-vision`, `qwen2.5vl` und `qwen3-vl`. Aktualisieren Sie außerdem Ollama, denn neuere Modelle können ein aktuelles Release erfordern (`qwen3-vl` braucht 0.12.7 oder neuer).',
          },
          {
            q: 'Kann Ollama Bilder generieren?',
            a: 'Die Vision-Modelle in diesem Leitfaden lesen Bilder und antworten als Text, sie erzeugen keine Bilder. Ollama führte im Januar 2026 eine [experimentelle Bildgenerierung](https://ollama.com/blog/image-generation) ein, und laut den [Release-Notes zu v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) wurde sie vorübergehend entfernt. Prüfen Sie die aktuellen Release-Notes, bevor Sie damit planen.',
          },
          {
            q: 'Unterstützen Ollama-Vision-Modelle Tool-Calling?',
            a: 'Einige. Ollamas Bibliothek kennzeichnet `qwen3-vl`, `qwen3.5`, `gemma4`, `mistral-small3.1`, `llama4` und `granite3.2-vision` mit „tools“. Die Seiten zu `llava` und `llama3.2-vision` haben keinen Tools-Tag.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Ollama bietet seit Dezember 2023 einen wirklich einfachen Weg, Vision-fähige Modelle lokal auszuführen, und der Umbau der Multimodal-Engine im Mai 2025 hielt dieses Erlebnis für neuere Modellfamilien wie Llama 4, Gemma 3, Qwen2.5-VL und Mistral Small 3.1 neben langjährigen Optionen wie LLaVA aktuell. Der Kern-Workflow — `ollama pull`, dann `ollama run` mit einem Bildpfad im Prompt, oder die dokumentierten `/api/generate`/`/api/chat`-HTTP-Endpunkte — ist seit der ursprünglichen v0.1.15-Veröffentlichung stabil geblieben, was selbst ein Pluspunkt für Ollama für jeden ist, der darauf aufbaut. Es ist kein Trainingswerkzeug, und es wird nicht mit der neuesten proprietären Cloud-Multimodal-Fähigkeit mithalten können, doch für privates, selbst gehostetes Bildverständnis ohne Grenzkosten bleibt es einer der praktischsten verfügbaren Einstiegspunkte. Kombinieren Sie diesen Leitfaden mit PromptQuorums [LLaVA-Rezension](/de/power-local-llm/llava-review) für Tiefgang zu einem bestimmten Modell oder dem [Vergleich lokaler Vision-Modelle](/de/power-local-llm/local-vision-models-llava-ollama-2026) für aufgabenspezifische Modellauswahl über die gesamte lokale Vision-Modell-Landschaft hinweg.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama auf GitHub](https://github.com/ollama/ollama) — Erstellungsdatum des Repositorys, Lizenz und Release-Historie.',
          '[Ollama v0.1.15 Release-Notes](https://github.com/ollama/ollama/releases/tag/v0.1.15) — die ursprüngliche Ankündigung der Multimodal-/LLaVA-Unterstützung, 12. Dezember 2023.',
          '[Ollamas neue Engine für multimodale Modelle](https://ollama.com/blog/multimodal-models) — der Umbau der Multimodal-Engine im Mai 2025, mit Llama 4, Gemma 3, Qwen2.5-VL und Mistral Small 3.1.',
          '[Ollama-API-Dokumentation](https://github.com/ollama/ollama/blob/main/docs/api.md) — die dokumentierte Form der `/api/generate`- und `/api/chat`-Anfragen/Antworten für Bilder.',
          '[Ollama-Modellbibliothek](https://ollama.com/library) — die Live-Bibliothek, mit der jedes in diesem Artikel gelistete Modell verifiziert wurde, einschließlich einzelner Seiten für [llava](https://ollama.com/library/llava), [llama3.2-vision](https://ollama.com/library/llama3.2-vision), [qwen2.5vl](https://ollama.com/library/qwen2.5vl), [qwen3-vl](https://ollama.com/library/qwen3-vl), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [qwen3.6](https://ollama.com/library/qwen3.6), [qwen3.8](https://ollama.com/library/qwen3.8), [qwen4](https://ollama.com/library/qwen4), [glm-ocr](https://ollama.com/library/glm-ocr), [minicpm-v](https://ollama.com/library/minicpm-v), [moondream](https://ollama.com/library/moondream), [granite3.2-vision](https://ollama.com/library/granite3.2-vision), [gemma3](https://ollama.com/library/gemma3), [llama4](https://ollama.com/library/llama4) und [mistral-small3.1](https://ollama.com/library/mistral-small3.1).',
          '[Bildgenerierung in Ollama (experimentell)](https://ollama.com/blog/image-generation) — die Ankündigung der experimentellen Bildgenerierung vom Januar 2026.',
          '[Release-Notes zu v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) — Hinweis, dass die Bildgenerierung vorübergehend entfernt wurde.',
          '[Ollama-Releases](https://github.com/ollama/ollama/releases) — Release-Historie; v0.40.22 erschien am 5. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LLaVA-Rezension (2026)](/de/power-local-llm/llava-review) — ein dedizierter Tiefgang zu LLaVA speziell, einschließlich seiner Geschichte und Lizenznuance.',
          '[Lokale Vision-Modelle 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama-Multimodal-Setup](/de/power-local-llm/local-vision-models-llava-ollama-2026) — ein breiterer, aufgabenspezifischer Vergleich über aktuelle lokale Vision-Modelle hinweg.',
          '[Ollama Neueste Version 2026: Beste Modelle nach Anwendungsfall](/de/local-llms/top-open-source-models-ollama) — Ollamas breiterer Modellkatalog jenseits von Vision, einschließlich welcher Textmodelle am beliebtesten sind.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama-Vision-Modelle (2026): So führen Sie Bildmodelle wirklich lokal aus',
      description:
        'Ollama-Vision-Modelle 2026: die praktische Anleitung zum Ausführen bildfähiger Modelle über Ollama. Echte pull/run-Befehle, die /api/generate-JSON-Form mit Base64-Bildern, und welche Modelle tatsächlich gelistet sind.',
      url: 'https://www.promptquorum.com/de/power-local-llm/ollama-vision-models-review',
      inLanguage: 'de',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Entwickler, die Vision-fähige Modelle über Ollama ausführen oder in Betracht ziehen' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-Language-Modell' },
        { '@type': 'Thing', name: 'Multimodale KI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/de/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/de/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Ollama-Vision-Modelle (2026)', item: 'https://www.promptquorum.com/de/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-fr.webp',
    title: 'Modèles de vision Ollama: comment exécuter réellement des modèles d\'image en local',
    seoTitle: 'Modèles de vision Ollama: un guide pratique',
    intro:
      'Ollama, l\'exécuteur de modèles locaux construit sur [llama.cpp](https://github.com/ggml-org/llama.cpp), a ajouté la prise en charge multimodale (entrée d\'image) dès la version 0.1.15 en décembre 2023, et l\'a reconstruite en un moteur multimodal dédié en mai 2025. Ce guide est une référence pratique et ciblée pour exécuter réellement des modèles capables de vision via Ollama aujourd\'hui : quels modèles sont actuellement listés dans sa [bibliothèque](https://ollama.com/library), la vraie syntaxe CLI et API HTTP pour transmettre une image, et des conseils honnêtes sur ce pour quoi Ollama n\'est pas adapté. Pour un approfondissement sur un modèle spécifique, voir l\'[avis LLaVA](/fr/power-local-llm/llava-review) de PromptQuorum ; pour une comparaison plus large de tous les modèles de vision locaux quel que soit l\'exécuteur, voir le [guide des modèles de vision locaux](/fr/power-local-llm/local-vision-models-llava-ollama-2026).',
    metaDescription:
      'Modèles de vision Ollama 2026 : le guide pratique pour exécuter des modèles capables d\'image via Ollama. Vraies commandes pull/run, la forme JSON de /api/generate avec des images en base64, et quels modèles sont réellement listés.',
    twitterDescription:
      'Modèles de vision Ollama 2026 : un guide pratique et ciblé pour exécuter des modèles capables d\'image via Ollama — vraies commandes CLI, la forme JSON réelle de /api/generate et /api/chat pour les images, et quels modèles de vision figurent actuellement dans la bibliothèque d\'Ollama, vérifiés.',
    audience:
      'Développeurs qui utilisent déjà Ollama ou l\'envisagent et veulent une référence pratique et vérifiée pour exécuter spécifiquement des modèles capables de vision via cet outil, plutôt qu\'une comparaison abstraite des modèles de vision.',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'modèles de vision Ollama',
    targetKeywords: [
      'meilleur modèle de vision ollama',
      'ollama vision',
      'modèles de vision ollama',
      'ollama entrée image',
      'ollama run llava',
      'ollama vision api',
      'ollama multimodal',
      'ollama pull modèle vision',
      'liste modèles vision ollama',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollama prend en charge l\'exécution locale de modèles capables de vision (multimodaux), et ce depuis la version 0.1.15 en décembre 2023.** Au moment de cet avis, la [bibliothèque de modèles](https://ollama.com/library) propre à Ollama liste LLaVA (et ses variantes `llava-llama3`/`llava-phi3`/`bakllava`), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 et Mistral Small 3.1 comme capables de vision. Téléchargez-en un avec `ollama pull llava`, exécutez-le avec `ollama run llava "describe this image: ./photo.jpg"`, ou appelez-le par programmation via `/api/generate` ou `/api/chat` avec une image encodée en base64 dans un tableau `images`. Ce guide couvre les vraies commandes, la forme d\'API documentée, et où Ollama est ou n\'est pas le bon outil — pour un avis dédié à LLaVA spécifiquement, voir l\'[avis LLaVA](/fr/power-local-llm/llava-review) de PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: 'Quels modèles de vision Ollama prend-il en charge et comment en exécuter un ?',
        answer:
          'Au moment de cet avis, la bibliothèque d\'Ollama liste LLaVA (plus les variantes llava-llama3, llava-phi3 et bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B et plus), Gemma 4, Qwen3.5, Llama 4 et Mistral Small 3.1 comme modèles capables de vision que vous pouvez télécharger directement. Exécutez `ollama pull <modèle>` puis `ollama run <modèle> "describe this image: ./photo.jpg"` — référencer le chemin de fichier de l\'image directement dans le texte du prompt suffit ; il n\'existe pas d\'indicateur `--image` séparé. Pour un usage programmatique, envoyez une requête POST à `http://localhost:11434/api/generate` ou `/api/chat` avec l\'image encodée en base64 dans un tableau `images`, documenté dans le `docs/api.md` propre à Ollama. Ollama a ajouté cette prise en charge multimodale dans la version 0.1.15 (décembre 2023) et l\'a reconstruite en un moteur multimodal dédié en mai 2025 pour des modèles plus récents comme Llama 4, Gemma 3, Qwen2.5-VL et Mistral Small 3.1. Ollama est réservé à l\'inférence — il ne peut pas affiner ni entraîner un modèle — et, étant construit principalement autour de modèles à poids ouverts, sera généralement en retard sur la toute dernière capacité multimodale propriétaire cloud.',
        bullets: [
          'Modèles capables de vision vérifiés actuellement dans la bibliothèque d\'Ollama : LLaVA, llava-llama3, llava-phi3, bakllava, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI : `ollama pull <modèle>` puis `ollama run <modèle> "describe this image: ./photo.jpg"` — référencer le chemin de fichier directement dans le prompt.',
          'API HTTP : requête POST vers `/api/generate` ou `/api/chat` avec une image encodée en base64 dans un tableau `images`, selon le `docs/api.md` propre à Ollama.',
          'Prise en charge multimodale ajoutée dans Ollama v0.1.15 (décembre 2023) ; reconstruite en un moteur multimodal dédié en mai 2025.',
          'Ollama est réservé à l\'inférence : aucune prise en charge de l\'affinage ou de l\'entraînement.',
          'Construit sur llama.cpp depuis les origines d\'Ollama mi-2023 ; prend désormais aussi en charge MLX d\'Apple comme backend alternatif sur Apple Silicon.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Histoire : Ollama, llama.cpp et la prise en charge multimodale', anchor: 'history' },
      { label: 'Quels modèles de vision figurent réellement dans la bibliothèque d\'Ollama', anchor: 'available-models' },
      { label: 'Télécharger et exécuter un modèle de vision : étape par étape', anchor: 'install-walkthrough' },
      { label: 'Exemples d\'utilisation réels : CLI et API HTTP', anchor: 'usage-examples' },
      { label: 'Conseils VRAM et matériel', anchor: 'vram-guidance' },
      { label: 'Pour quoi Ollama n\'est pas adapté', anchor: 'limitations' },
      { label: 'Alternatives à Ollama pour les modèles de vision', anchor: 'alternatives' },
      { label: 'Questions fréquemment posées', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama prend en charge l\'exécution locale de modèles capables de vision (multimodaux) depuis la version 0.1.15 en décembre 2023, liste actuellement LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 et Mistral Small 3.1 dans sa bibliothèque, et prend en charge à la fois une CLI simple (référencer un chemin de fichier image dans le prompt) et une API HTTP (images encodées en base64 dans un tableau JSON `images`).',
          },
          {
            type: 'plain-terms',
            text: 'Ollama est l\'outil qui vous permet de télécharger et d\'exécuter des modèles d\'IA sur votre propre ordinateur avec une seule commande, et plusieurs de ces modèles peuvent aussi regarder des images et répondre à des questions à leur sujet — ce guide montre les vraies commandes et appels d\'API pour y parvenir.',
          },
        ],
        items: [
          'Prise en charge multimodale ajoutée dans Ollama v0.1.15 (12 décembre 2023) ; reconstruite en un moteur multimodal dédié en mai 2025.',
          'Modèles capables de vision vérifiés actuellement listés : LLaVA (plus llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI : référencer un chemin de fichier image directement dans le texte du prompt `ollama run` — aucun indicateur séparé.',
          'API HTTP : `/api/generate` et `/api/chat` acceptent une image encodée en base64 dans un tableau `images`, documenté dans le `docs/api.md` propre à Ollama.',
          'Ollama est réservé à l\'inférence : il exécute des modèles, il ne les affine ni ne les entraîne.',
          'Construit sur llama.cpp depuis les origines d\'Ollama mi-2023 (dépôt GitHub créé le 26 juin 2023, sous licence MIT) ; prend désormais aussi en charge MLX d\'Apple comme backend alternatif sur Apple Silicon.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La liste de modèles ci-dessus reflète ce que PromptQuorum a confirmé en direct sur ollama.com/library au moment de cet avis. La bibliothèque d\'Ollama évolue ; vérifiez la fiche actuelle d\'un modèle avant d\'en dépendre — voir la section Sources pour les URL exactes de bibliothèque vérifiées.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Histoire : Ollama, llama.cpp et la prise en charge multimodale',
        content: [
          '**Le [dépôt GitHub](https://github.com/ollama/ollama) d\'Ollama a été créé le 26 juin 2023**, et est sous licence MIT. Il enveloppe [llama.cpp](https://github.com/ggml-org/llama.cpp), le moteur d\'inférence C/C++ pour les modèles au format GGUF, derrière une interface en ligne de commande de type Docker et une API HTTP locale — la proposition de valeur centrale étant que `ollama run llama3` télécharge et exécute un modèle sans que l\'utilisateur ait à gérer directement les dépendances, les pilotes GPU ou le moteur d\'inférence sous-jacent.',
          '**La prise en charge multimodale (entrée d\'image) a été ajoutée dans [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15), sortie le 12 décembre 2023**, avec LLaVA comme premier modèle de vision pris en charge. Les notes de version décrivent l\'exécution de `ollama run llava` puis la saisie directe d\'un chemin de fichier image dans l\'invite interactive, ainsi qu\'un nouveau paramètre `images` ajouté au point de terminaison HTTP `/api/generate` acceptant des images PNG ou JPEG encodées en base64 jusqu\'à 100 Mo.',
          '**Ollama a reconstruit la prise en charge multimodale en un moteur multimodal dédié vers mai 2025**, selon le propre blog d\'Ollama, ajoutant une prise en charge de vision de premier ordre pour des familles de modèles plus récentes, notamment Llama 4, Gemma 3, Qwen2.5-VL et Mistral Small 3.1 — avec une gestion propre à chaque modèle de la résolution d\'image, des métadonnées de position et des mécanismes d\'attention, plutôt que l\'approche plus générique utilisée pour l\'intégration originale de LLaVA.',
          '**Ollama fonctionne principalement sur le backend llama.cpp, et prend séparément en charge le framework MLX d\'Apple** comme backend alternatif sur le matériel Apple Silicon, que certains modèles multimodaux plus récents peuvent utiliser pour de meilleures performances sur Mac.',
        ],
        faqs: [
          {
            q: 'Quand Ollama a-t-il ajouté la prise en charge des modèles de vision ?',
            a: 'Ollama a ajouté la prise en charge multimodale (entrée d\'image) dans la version 0.1.15, sortie le 12 décembre 2023, avec LLaVA comme premier modèle de vision pris en charge. Il a reconstruit cela en un moteur multimodal dédié vers mai 2025 pour des familles de modèles plus récentes comme Llama 4, Gemma 3, Qwen2.5-VL et Mistral Small 3.1.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Quels modèles de vision figurent réellement dans la bibliothèque d\'Ollama',
        content: [
          'PromptQuorum a vérifié chacun des modèles suivants en direct sur [ollama.com/library](https://ollama.com/library) au moment de cet avis — cette liste reflète ce qui est réellement téléchargeable aujourd\'hui, pas un panorama général des modèles vision-langage qui pourraient ou non être empaquetés pour Ollama.',
        ],
        itemHeadings: true,
        columns: ['Modèle', 'Créateur', 'Remarques'],
        rows: [
          {
            'Modèle': '[llava](https://ollama.com/library/llava)',
            'Créateur': 'UW-Madison / Microsoft Research / Columbia (recherche)',
            'Remarques': '7B/13B/34B ; voir l\'[avis LLaVA dédié](/fr/power-local-llm/llava-review) de PromptQuorum',
          },
          {
            'Modèle': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            'Créateur': 'Variantes communautaires',
            'Remarques': 'Modèles d\'architecture LLaVA affinés sur différents LLM de base',
          },
          {
            'Modèle': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            'Créateur': 'Meta',
            'Remarques': 'Tailles 11B et 90B ; solide Q&R d\'image générale',
          },
          {
            'Modèle': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            'Créateur': 'Alibaba (équipe Qwen)',
            'Remarques': '3B/7B/32B/72B ; forte OCR et compréhension documentaire',
          },
          {
            'Modèle': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            'Créateur': 'Alibaba (équipe Qwen)',
            'Remarques': '2B-235B ; plus récent que qwen2.5vl, jusqu\'à 256K de contexte, conçu pour l\'OCR et les agents visuels',
          },
          {
            'Modèle': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            'Créateur': 'OpenBMB',
            'Remarques': '~8B, ~5,5 Go ; forte OCR documentaire à faible VRAM, prise en charge multi-image',
          },
          {
            'Modèle': '[moondream](https://ollama.com/library/moondream)',
            'Créateur': 'Indépendant (Vikhyat K.)',
            'Remarques': '1,8B, ~1,7 Go ; une option légère pour un usage léger/embarqué',
          },
          {
            'Modèle': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            'Créateur': 'IBM',
            'Remarques': '~2,4 Go ; réglé pour l\'analyse de documents visuels — tableaux, graphiques, infographies',
          },
          {
            'Modèle': '[gemma3](https://ollama.com/library/gemma3)',
            'Créateur': 'Google',
            'Remarques': 'Les tailles 4B/12B/27B sont multimodales (270M et 1B sont uniquement textuelles)',
          },
          {
            'Modèle': '[llama4](https://ollama.com/library/llama4)',
            'Créateur': 'Meta',
            'Remarques': 'Mixture-of-experts, nativement multimodal ; téléchargement volumineux (67 Go+)',
          },
          {
            'Modèle': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            'Créateur': 'Mistral AI',
            'Remarques': '24B, ~15 Go ; sous licence Apache-2.0, vision plus texte',
          },
          {
            'Modèle': '[gemma4](https://ollama.com/library/gemma4)',
            'Créateur': 'Google',
            'Remarques': 'E2B à 31B ; entrée texte, image et audio ; étiquettes tools et thinking',
          },
          {
            'Modèle': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            'Créateur': 'Alibaba (Qwen)',
            'Remarques': '0.8B à 122B ; entrée image, contexte 256K ; étiquettes tools et thinking',
          },
          {
            'Modèle': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            'Créateur': 'Alibaba (Qwen)',
            'Remarques': 'Versions Qwen plus récentes avec entrée image ; téléchargements par défaut d\'environ 18-37 Go',
          },
          {
            'Modèle': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            'Créateur': 'Z.ai',
            'Remarques': 'Environ 2,7 Go ; un modèle OCR pour documents complexes',
          },
        ],
        note: 'La bibliothèque d\'Ollama évolue vite, et son [filtre vision](https://ollama.com/search?c=vision) liste bien plus de modèles que ce tableau. `qwen3-vl` nécessite Ollama 0.12.7 ou plus récent et va de 2B (1,9 Go) à 235B (143 Go). Aucune page de bibliothèque autonome `llava-next` n\'a été confirmée. Vérifiez `ollama.com/library/<nom>` avant de dépendre d\'un nom de modèle : ce tableau est un instantané, pas un flux en direct.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Télécharger et exécuter un modèle de vision : étape par étape',
        content: 'Ce guide utilise LLaVA comme exemple, mais les mêmes étapes s\'appliquent à n\'importe quel modèle du tableau ci-dessus.',
        numberedItems: [
          {
            title: 'Installer Ollama.',
            whyItMatters: 'Téléchargez [Ollama](https://ollama.com) pour macOS, Linux ou Windows. L\'installation est un installateur/paquet standard.',
          },
          {
            title: 'Télécharger un modèle de vision.',
            whyItMatters: 'Exécutez `ollama pull llava` (ou `ollama pull qwen2.5vl`, `ollama pull minicpm-v`, etc.) — cela télécharge les poids du modèle, dont la taille varie de moins de 2 Go (Moondream) à plusieurs dizaines de gigaoctets (Llama 4).',
          },
          {
            title: 'L\'exécuter avec une image référencée dans le prompt.',
            whyItMatters: 'Exécutez `ollama run llava "describe this image: ./photo.jpg"`. Ollama détecte le chemin de fichier `.jpg`/`.png` dans le texte du prompt et attache l\'image automatiquement — ce schéma fonctionne depuis la v0.1.15 en décembre 2023.',
          },
          {
            title: 'Ou appeler directement l\'API HTTP.',
            whyItMatters: 'Envoyez une requête POST à `http://localhost:11434/api/generate` ou `/api/chat` avec l\'image encodée en base64 dans un tableau `images` — la forme JSON exacte est documentée dans le [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) propre à Ollama, et présentée dans la section Exemples d\'utilisation ci-dessous.',
          },
          {
            title: '(Optionnel) Utiliser les bibliothèques clientes officielles.',
            whyItMatters: 'Les bibliothèques officielles Python et JavaScript `ollama` acceptent directement un chemin de fichier image et gèrent l\'encodage base64 pour vous, évitant un encodage manuel dans les scripts.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemples d\'utilisation réels : CLI et API HTTP',
        content: [
          'Ces exemples proviennent directement de la documentation propre à Ollama et de formes de requête/réponse vérifiées — pas d\'une syntaxe inventée.',
        ],
        codeBlock: `# Télécharger et exécuter via la CLI — référencer le chemin de l'image directement dans le prompt
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- API HTTP : /api/generate (documentée dans le docs/api.md d'Ollama) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<données image encodées en base64>"]
}'

# --- API HTTP : /api/chat (multi-tours, également documentée dans docs/api.md) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<données image encodées en base64>"] }
  ]
}'

# --- Python : bibliothèque officielle ollama (gère l'encodage base64 pour vous) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python : API HTTP brute avec encodage base64 manuel ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: 'Les noms de champs JSON exacts (`images` en tant que liste de chaînes base64, `stream`, `prompt` contre `messages`) sont documentés dans le [docs/api.md d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — vérifiez la version actuelle de ce fichier avant de scripter une intégration en production, car l\'API peut évoluer entre les versions.',
        items: [
          '**Aucun indicateur image séparé n\'existe dans la CLI.** Ollama détecte un chemin de fichier `.jpg`/`.png`/similaire à l\'intérieur du texte du prompt lui-même et l\'attache automatiquement.',
          '**`/api/generate` utilise `prompt` ; `/api/chat` utilise `messages`.** Les deux acceptent un tableau `images` de chaînes encodées en base64 ; `/api/chat` prend en charge les conversations multi-tours avec des images attachées à des messages individuels.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'Conseils VRAM et matériel',
        content: [
          'Les propres pages de bibliothèque de modèles d\'Ollama listent la taille de téléchargement de chaque modèle, ce qui constitue une approximation raisonnable de la VRAM ou de la RAM nécessaire pour exécuter un modèle quantifié — PromptQuorum n\'a trouvé aucun tableau VRAM faisant autorité publié séparément par Ollama au-delà de ces tailles de téléchargement par modèle.',
        ],
        columns: ['Modèle', 'Taille approx.', 'Minimum pratique'],
        rows: [
          { 'Modèle': 'Moondream', 'Taille approx.': '~1,7 Go', 'Minimum pratique': '4 Go de VRAM / fonctionne sur du matériel modeste' },
          { 'Modèle': 'Granite 3.2 Vision', 'Taille approx.': '~2,4 Go', 'Minimum pratique': '4-6 Go de VRAM' },
          { 'Modèle': 'LLaVA 7B / MiniCPM-V', 'Taille approx.': '~4,7-5,5 Go', 'Minimum pratique': '6-8 Go de VRAM' },
          { 'Modèle': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', 'Taille approx.': '~6-8 Go', 'Minimum pratique': '8-10 Go de VRAM' },
          { 'Modèle': 'Mistral Small 3.1', 'Taille approx.': '~15 Go', 'Minimum pratique': '16-24 Go de VRAM' },
          { 'Modèle': 'LLaVA 34B / Qwen2.5-VL 32B', 'Taille approx.': '~20-21 Go', 'Minimum pratique': '24 Go+ de VRAM' },
          { 'Modèle': 'Llama 3.2 Vision 90B / Llama 4', 'Taille approx.': '~55-67 Go+', 'Minimum pratique': 'Multi-GPU ou Apple Silicon à forte mémoire' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s\'agit de tailles de téléchargement approximatives, pas de benchmarks VRAM mesurés — PromptQuorum n\'a pas réalisé ses propres tests matériels pour cet article. Un modèle peut fonctionner uniquement sur CPU à une vitesse bien plus lente s\'il ne tient pas dans la VRAM disponible ; la marge de VRAM réellement utilisable dépend aussi de la longueur de contexte et de la taille de lot.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Pour quoi Ollama n\'est pas adapté',
        content: [
          'Ollama est un moyen solide et activement développé d\'exécuter des modèles capables de vision en local, mais c\'est le mauvais outil pour les situations suivantes :',
        ],
        items: [
          '**Affiner ou entraîner un modèle.** Ollama est réservé à l\'inférence — il exécute des poids de modèle pré-entraînés, il ne fournit pas de pipeline d\'entraînement ou d\'affinage. Si vous devez affiner un modèle vision-langage sur vos propres données, il vous faut une autre chaîne d\'outils (comme les propres scripts d\'entraînement du dépôt LLaVA original, ou un framework comme Hugging Face Transformers).',
          '**La toute dernière capacité multimodale propriétaire.** La bibliothèque d\'Ollama est construite autour de modèles à poids ouverts. Au moment de cet avis, les API cloud de vision de GPT, Claude et Gemini devancent généralement les modèles locaux ouverts sur la compréhension de scènes complexes, la reconnaissance d\'écriture manuscrite et les images ambiguës — Ollama est le bon outil pour un usage privé et auto-hébergé à coût marginal nul par image, pas pour égaler l\'état de l\'art absolu.',
          '**L\'extraction numérique précise de graphiques et diagrammes.** C\'est une limite des modèles vision-langage sous-jacents eux-mêmes, pas spécifique à Ollama en tant qu\'exécuteur — vérifiez tout chiffre extrait par rapport aux données source, quel que soit le modèle ou l\'exécuteur utilisé.',
          '**Une réponse unique et unifiée à « quel est le meilleur modèle ».** Le bon modèle de vision via Ollama dépend de la tâche : Qwen2.5-VL pour un travail documentaire à forte composante OCR, MiniCPM-V pour l\'OCR à VRAM plus faible, Llama 3.2 Vision pour la Q&R d\'image générale, Moondream pour une faible empreinte. Voir la [comparaison des modèles de vision locaux](/fr/power-local-llm/local-vision-models-llava-ollama-2026) de PromptQuorum pour des conseils tâche par tâche.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives à Ollama pour les modèles de vision',
        itemHeadings: true,
        columns: ['Outil', 'Idéal pour', 'Licence'],
        rows: [
          {
            'Outil': '[LM Studio](https://lmstudio.ai)',
            'Idéal pour': 'Exécuteur de modèles locaux orienté interface graphique ; confirmé pour prendre en charge des modèles capables de vision avec pièce jointe image dans son interface de chat',
            'Licence': 'Gratuit, application propriétaire',
          },
          {
            'Outil': '[llama.cpp](https://github.com/ggml-org/llama.cpp) directement',
            'Idéal pour': 'Contrôle bas niveau maximal sur l\'inférence, y compris la prise en charge multimodale (style llama.cpp mtmd), sans la couche d\'encapsulation d\'Ollama',
            'Licence': 'MIT',
          },
          {
            'Outil': '[Le propre dépôt de LLaVA](https://github.com/haotian-liu/LLaVA)',
            'Idéal pour': 'Contrôle de niveau recherche, scripts d\'entraînement/affinage — voir l\'[avis LLaVA](/fr/power-local-llm/llava-review) de PromptQuorum',
            'Licence': 'Apache-2.0 (code) ; dépendant du modèle de base pour les checkpoints',
          },
          {
            'Outil': 'MLC-LLM / MLC Chat',
            'Idéal pour': 'Déploiement de LLM sur l\'appareil sur plusieurs plateformes ; PromptQuorum n\'a trouvé aucune prise en charge confirmée et officiellement documentée de modèles vision-langage (VLM) au moment de cet avis — vérifiez l\'état actuel avant de vous y fier pour des tâches de vision',
            'Licence': 'Apache-2.0',
          },
          {
            'Outil': 'API VLM cloud (GPT, Claude, Gemini Vision)',
            'Idéal pour': 'Capacité multimodale la plus élevée disponible, aucun matériel local ni configuration nécessaire',
            'Licence': 'Propriétaire (API payante)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Ollama prend-il en charge les modèles de vision ?',
            a: 'Oui. Ollama a ajouté la prise en charge multimodale (entrée d\'image) dans la version 0.1.15, sortie le 12 décembre 2023, et l\'a reconstruite en un moteur multimodal dédié vers mai 2025. Au moment de cet avis, sa bibliothèque liste LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 et Mistral Small 3.1 comme modèles capables de vision.',
          },
          {
            q: 'Comment transmettre une image à un modèle dans Ollama ?',
            a: 'Depuis la CLI, référencez le chemin de fichier de l\'image directement dans le texte du prompt : `ollama run llava "describe this image: ./photo.jpg"`. Il n\'existe pas d\'indicateur `--image` séparé. Par programmation, envoyez une requête POST à `/api/generate` ou `/api/chat` avec l\'image encodée en base64 dans un tableau `images`, selon le propre docs/api.md d\'Ollama.',
          },
          {
            q: 'Quel est le format JSON exact pour envoyer une image à l\'API d\'Ollama ?',
            a: 'Pour `/api/generate` : `{"model": "llava", "prompt": "...", "images": ["<chaîne base64>"]}`. Pour `/api/chat` : `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<chaîne base64>"]}]}`. Les deux sont documentés dans le dépôt GitHub d\'Ollama sous `docs/api.md`.',
          },
          {
            q: 'Quels modèles de vision sont actuellement disponibles dans la bibliothèque d\'Ollama ?',
            a: 'Vérifiés pour cet avis : LLaVA (plus les variantes llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B et plus), Gemma 4, Qwen3.5, Llama 4 et Mistral Small 3.1. Vérifiez directement ollama.com/library, car cette liste peut changer.',
          },
          {
            q: 'Ollama peut-il affiner un modèle de vision ?',
            a: 'Non. Ollama est réservé à l\'inférence — il exécute des poids de modèle pré-entraînés mais ne fournit pas de pipeline d\'entraînement ou d\'affinage. L\'affinage nécessite une autre chaîne d\'outils, comme les propres scripts d\'entraînement du modèle original ou un framework comme Hugging Face Transformers.',
          },
          {
            q: 'Ollama est-il construit sur llama.cpp ?',
            a: 'Oui. Ollama enveloppe llama.cpp, le moteur d\'inférence C/C++ pour les modèles au format GGUF, derrière une interface en ligne de commande et une API HTTP plus simples. Le dépôt GitHub d\'Ollama a été créé le 26 juin 2023. Il prend également en charge le framework MLX d\'Apple comme backend alternatif sur Apple Silicon.',
          },
          {
            q: 'Comment Ollama se compare-t-il aux API de vision cloud comme GPT ou Gemini ?',
            a: 'Ollama exécute des modèles en local à coût marginal nul par requête et traite les images par défaut sur votre propre appareil, mais sa bibliothèque est construite autour de modèles à poids ouverts, qui accusent généralement un retard sur les API de vision cloud propriétaires en matière de compréhension de scènes complexes, d\'écriture manuscrite et d\'images ambiguës. Choisissez Ollama pour la confidentialité, le contrôle des coûts à volume et l\'usage hors ligne ; choisissez une API cloud pour la capacité la plus élevée disponible.',
          },
          {
            q: 'Que signifie VLM, et Ollama exécute-t-il des VLM ?',
            a: 'VLM signifie modèle vision-langage : un modèle qui accepte des images et du texte, contrairement à un LLM uniquement textuel. « Modèle de vision Ollama » et « VLM Ollama » désignent la même chose : chaque modèle du tableau ci-dessus est un VLM que vous pouvez télécharger et exécuter avec Ollama.',
          },
          {
            q: 'Quel est le meilleur modèle de vision Ollama ?',
            a: 'Cela dépend de la tâche et de votre mémoire. D\'après la taille de téléchargement et la description de la bibliothèque : Moondream (environ 1,7 Go) est une option légère, `qwen2.5vl`, `qwen3-vl` et `glm-ocr` visent les documents et l\'OCR, et `gemma4` ou `qwen3.5` sont des options multimodales générales plus récentes. Pour un Llama multimodal, téléchargez `llama3.2-vision` ou `llama4`. PromptQuorum n\'a pas comparé ces modèles par benchmark, testez-les donc sur vos propres images.',
          },
          {
            q: 'Pourquoi Ollama affiche-t-il « pull model manifest: file does not exist » ?',
            a: 'Cette erreur signifie généralement qu\'aucun modèle ou tag portant exactement ce nom n\'existe dans la bibliothèque d\'Ollama. Vérifiez l\'orthographe sur `ollama.com/library/<nom>`, par exemple `llama3.2-vision`, `qwen2.5vl` et `qwen3-vl`. Mettez aussi Ollama à jour, car les modèles récents peuvent exiger une version récente (`qwen3-vl` demande la 0.12.7 ou plus).',
          },
          {
            q: 'Ollama peut-il générer des images ?',
            a: 'Les modèles de vision de ce guide lisent des images et répondent en texte ; ils n\'en créent pas. Ollama a ajouté une [génération d\'images expérimentale](https://ollama.com/blog/image-generation) en janvier 2026, et les [notes de version v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) indiquent qu\'elle a été temporairement retirée. Consultez les notes de version actuelles avant de compter dessus.',
          },
          {
            q: 'Les modèles de vision Ollama prennent-ils en charge l\'appel d\'outils ?',
            a: 'Certains. La bibliothèque d\'Ollama étiquette `qwen3-vl`, `qwen3.5`, `gemma4`, `mistral-small3.1`, `llama4` et `granite3.2-vision` avec « tools ». Les pages `llava` et `llama3.2-vision` n\'ont pas cette étiquette.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Ollama offre un chemin réellement simple vers l\'exécution locale de modèles capables de vision depuis décembre 2023, et la reconstruction de son moteur multimodal en mai 2025 a maintenu cette expérience à jour pour des familles de modèles plus récentes comme Llama 4, Gemma 3, Qwen2.5-VL et Mistral Small 3.1, aux côtés d\'options bien établies comme LLaVA. Le flux de travail central — `ollama pull`, puis `ollama run` avec un chemin d\'image dans le prompt, ou les points de terminaison HTTP documentés `/api/generate`/`/api/chat` — est resté stable depuis la version originale v0.1.15, ce qui est en soi un point en faveur d\'Ollama pour quiconque construit dessus. Ce n\'est pas un outil d\'entraînement, et il n\'égalera pas la toute dernière capacité multimodale propriétaire cloud, mais pour une compréhension d\'image privée, auto-hébergée et à coût marginal nul, il reste l\'un des points d\'entrée les plus pratiques disponibles. Combinez ce guide avec l\'[avis LLaVA](/fr/power-local-llm/llava-review) de PromptQuorum pour approfondir un modèle spécifique, ou la [comparaison des modèles de vision locaux](/fr/power-local-llm/local-vision-models-llava-ollama-2026) pour une sélection de modèle tâche par tâche sur l\'ensemble du paysage des modèles de vision locaux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama sur GitHub](https://github.com/ollama/ollama) — date de création du dépôt, licence et historique des versions.',
          '[Notes de version d\'Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15) — l\'annonce originale de la prise en charge multimodale/LLaVA, le 12 décembre 2023.',
          '[Le nouveau moteur d\'Ollama pour les modèles multimodaux](https://ollama.com/blog/multimodal-models) — la reconstruction du moteur multimodal de mai 2025, couvrant Llama 4, Gemma 3, Qwen2.5-VL et Mistral Small 3.1.',
          '[Documentation de l\'API Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — la forme documentée des requêtes/réponses `/api/generate` et `/api/chat` pour les images.',
          '[Bibliothèque de modèles Ollama](https://ollama.com/library) — la bibliothèque en direct utilisée pour vérifier chaque modèle listé dans cet article, y compris les pages individuelles pour [llava](https://ollama.com/library/llava), [llama3.2-vision](https://ollama.com/library/llama3.2-vision), [qwen2.5vl](https://ollama.com/library/qwen2.5vl), [qwen3-vl](https://ollama.com/library/qwen3-vl), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [qwen3.6](https://ollama.com/library/qwen3.6), [qwen3.8](https://ollama.com/library/qwen3.8), [qwen4](https://ollama.com/library/qwen4), [glm-ocr](https://ollama.com/library/glm-ocr), [minicpm-v](https://ollama.com/library/minicpm-v), [moondream](https://ollama.com/library/moondream), [granite3.2-vision](https://ollama.com/library/granite3.2-vision), [gemma3](https://ollama.com/library/gemma3), [llama4](https://ollama.com/library/llama4) et [mistral-small3.1](https://ollama.com/library/mistral-small3.1).',
          '[Génération d\'images Ollama (expérimentale)](https://ollama.com/blog/image-generation) — l\'annonce de janvier 2026 de la génération d\'images expérimentale.',
          '[Notes de version v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) — indiquent le retrait temporaire de la génération d\'images.',
          '[Versions d\'Ollama](https://github.com/ollama/ollama/releases) — historique des versions ; la v0.40.22 a été publiée le 5 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis LLaVA (2026)](/fr/power-local-llm/llava-review) — un approfondissement dédié à LLaVA spécifiquement, incluant son histoire et la nuance de sa licence.',
          '[Modèles de vision locaux 2026 : LLaVA, Llama 3.2 Vision, Qwen3-VL & configuration multimodale Ollama](/fr/power-local-llm/local-vision-models-llava-ollama-2026) — une comparaison plus large et tâche par tâche des modèles de vision locaux actuels.',
          '[Dernière version d\'Ollama 2026 : Meilleurs modèles par cas d\'usage](/fr/local-llms/top-open-source-models-ollama) — le catalogue de modèles plus large d\'Ollama au-delà de la vision, y compris les modèles textuels les plus populaires.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Modèles de vision Ollama (2026) : comment exécuter réellement des modèles d\'image en local',
      description:
        'Modèles de vision Ollama 2026 : le guide pratique pour exécuter des modèles capables d\'image via Ollama. Vraies commandes pull/run, la forme JSON de /api/generate avec des images en base64, et quels modèles sont réellement listés.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/ollama-vision-models-review',
      inLanguage: 'fr',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Développeurs exécutant ou envisageant des modèles capables de vision via Ollama' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Modèle vision-langage' },
        { '@type': 'Thing', name: 'IA multimodale' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/fr/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/fr/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Modèles de vision Ollama (2026)', item: 'https://www.promptquorum.com/fr/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-es.webp',
    title: 'Modelos de visión de Ollama: cómo ejecutar realmente modelos de imagen en local',
    seoTitle: 'Modelos de visión de Ollama: una guía práctica',
    intro:
      'Ollama, el ejecutor de modelos locales construido sobre [llama.cpp](https://github.com/ggml-org/llama.cpp), añadió soporte multimodal (entrada de imagen) ya en la versión 0.1.15 en diciembre de 2023, y lo reconstruyó en un motor multimodal dedicado en mayo de 2025. Esta guía es una referencia práctica y enfocada para ejecutar realmente modelos capaces de visión a través de Ollama hoy: qué modelos figuran actualmente en su [biblioteca](https://ollama.com/library), la sintaxis real de CLI y API HTTP para pasar una imagen, y orientación honesta sobre para qué no es bueno Ollama. Para un análisis profundo de un modelo específico, consulta el [análisis de LLaVA](/es/power-local-llm/llava-review) de PromptQuorum; para una comparación más amplia entre todos los modelos de visión locales sin importar el ejecutor, consulta la [guía de modelos de visión locales](/es/power-local-llm/local-vision-models-llava-ollama-2026).',
    metaDescription:
      'Modelos de visión de Ollama 2026: la guía práctica para ejecutar modelos capaces de imagen a través de Ollama. Comandos reales pull/run, la forma JSON de /api/generate con imágenes en base64, y qué modelos están realmente listados.',
    twitterDescription:
      'Modelos de visión de Ollama 2026: una guía práctica y enfocada para ejecutar modelos capaces de imagen a través de Ollama — comandos CLI reales, la forma JSON real de /api/generate y /api/chat para imágenes, y qué modelos de visión hay actualmente en la biblioteca de Ollama, verificados.',
    audience:
      'Desarrolladores que ya usan Ollama o lo están considerando y quieren una referencia práctica y verificada para ejecutar específicamente modelos capaces de visión a través de él, en lugar de una comparación abstracta de modelos de visión.',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'modelos de visión de Ollama',
    targetKeywords: [
      'mejor modelo de visión ollama',
      'ollama vision',
      'modelos de visión ollama',
      'ollama entrada de imagen',
      'ollama run llava',
      'ollama vision api',
      'ollama multimodal',
      'ollama pull modelo de visión',
      'lista modelos de visión ollama',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollama admite la ejecución local de modelos capaces de visión (multimodales), y lo hace desde la versión 0.1.15 en diciembre de 2023.** Al momento de este análisis, la propia [biblioteca de modelos](https://ollama.com/library) de Ollama lista LLaVA (y sus variantes `llava-llama3`/`llava-phi3`/`bakllava`), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 y Mistral Small 3.1 como capaces de visión. Descarga uno con `ollama pull llava`, ejecútalo con `ollama run llava "describe this image: ./photo.jpg"`, o llámalo mediante programación vía `/api/generate` o `/api/chat` con una imagen codificada en base64 en un arreglo `images`. Esta guía cubre los comandos reales, la forma de API documentada, y dónde Ollama es y no es la herramienta adecuada — para un análisis dedicado a LLaVA específicamente, consulta el [análisis de LLaVA](/es/power-local-llm/llava-review) de PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: '¿Qué modelos de visión admite Ollama y cómo ejecuto uno?',
        answer:
          'Al momento de este análisis, la biblioteca de Ollama lista LLaVA (más las variantes llava-llama3, llava-phi3 y bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B y superiores), Gemma 4, Qwen3.5, Llama 4 y Mistral Small 3.1 como modelos capaces de visión que puedes descargar directamente. Ejecuta `ollama pull <modelo>` y luego `ollama run <modelo> "describe this image: ./photo.jpg"` — basta con referenciar la ruta del archivo de imagen directamente en el texto del prompt; no existe una bandera `--image` separada. Para uso programático, envía una solicitud POST a `http://localhost:11434/api/generate` o `/api/chat` con la imagen codificada en base64 en un arreglo `images`, documentado en el propio `docs/api.md` de Ollama. Ollama añadió este soporte multimodal en la versión 0.1.15 (diciembre de 2023) y lo reconstruyó en un motor multimodal dedicado en mayo de 2025 para modelos más recientes como Llama 4, Gemma 3, Qwen2.5-VL y Mistral Small 3.1. Ollama es solo de inferencia — no puede ajustar ni entrenar un modelo — y, al estar construido principalmente en torno a modelos de pesos abiertos, generalmente irá por detrás de la más reciente capacidad multimodal propietaria en la nube.',
        bullets: [
          'Modelos capaces de visión verificados actualmente en la biblioteca de Ollama: LLaVA, llava-llama3, llava-phi3, bakllava, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: `ollama pull <modelo>` y luego `ollama run <modelo> "describe this image: ./photo.jpg"` — referenciar la ruta del archivo directamente en el prompt.',
          'API HTTP: solicitud POST a `/api/generate` o `/api/chat` con una imagen codificada en base64 en un arreglo `images`, según el propio `docs/api.md` de Ollama.',
          'Soporte multimodal añadido en Ollama v0.1.15 (diciembre de 2023); reconstruido en un motor multimodal dedicado en mayo de 2025.',
          'Ollama es solo de inferencia: sin soporte para ajuste fino o entrenamiento.',
          'Construido sobre llama.cpp desde los orígenes de Ollama a mediados de 2023; ahora también admite MLX de Apple como backend alternativo en Apple Silicon.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Historia: Ollama, llama.cpp y el soporte multimodal', anchor: 'history' },
      { label: 'Qué modelos de visión hay realmente en la biblioteca de Ollama', anchor: 'available-models' },
      { label: 'Descargar y ejecutar un modelo de visión: paso a paso', anchor: 'install-walkthrough' },
      { label: 'Ejemplos de uso reales: CLI y API HTTP', anchor: 'usage-examples' },
      { label: 'Orientación sobre VRAM y hardware', anchor: 'vram-guidance' },
      { label: 'Para qué no es bueno Ollama', anchor: 'limitations' },
      { label: 'Alternativas a Ollama para modelos de visión', anchor: 'alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama admite la ejecución local de modelos capaces de visión (multimodales) desde la versión 0.1.15 en diciembre de 2023, actualmente lista LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 y Mistral Small 3.1 en su biblioteca, y admite tanto una CLI simple (referenciar la ruta de un archivo de imagen en el prompt) como una API HTTP (imágenes codificadas en base64 en un arreglo JSON `images`).',
          },
          {
            type: 'plain-terms',
            text: 'Ollama es la herramienta que te permite descargar y ejecutar modelos de IA en tu propio ordenador con un solo comando, y varios de esos modelos también pueden mirar imágenes y responder preguntas sobre ellas — esta guía muestra los comandos reales y las llamadas de API para lograrlo.',
          },
        ],
        items: [
          'Soporte multimodal añadido en Ollama v0.1.15 (12 de diciembre de 2023); reconstruido en un motor multimodal dedicado en mayo de 2025.',
          'Modelos capaces de visión verificados actualmente listados: LLaVA (más llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: referenciar la ruta de un archivo de imagen directamente en el texto del prompt de `ollama run` — sin bandera separada.',
          'API HTTP: `/api/generate` y `/api/chat` aceptan una imagen codificada en base64 en un arreglo `images`, documentado en el propio `docs/api.md` de Ollama.',
          'Ollama es solo de inferencia: ejecuta modelos, no los ajusta ni entrena.',
          'Construido sobre llama.cpp desde los orígenes de Ollama a mediados de 2023 (repositorio de GitHub creado el 26 de junio de 2023, con licencia MIT); ahora también admite MLX de Apple como backend alternativo en Apple Silicon.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La lista de modelos anterior refleja lo que PromptQuorum confirmó en vivo en ollama.com/library al momento de este análisis. La biblioteca de Ollama cambia; verifica la ficha actual de un modelo antes de depender de ella — consulta la sección Fuentes para las URL exactas de biblioteca verificadas.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Historia: Ollama, llama.cpp y el soporte multimodal',
        content: [
          '**El [repositorio de GitHub](https://github.com/ollama/ollama) de Ollama se creó el 26 de junio de 2023**, y tiene licencia MIT. Envuelve [llama.cpp](https://github.com/ggml-org/llama.cpp), el motor de inferencia en C/C++ para modelos en formato GGUF, detrás de una interfaz de línea de comandos al estilo Docker y una API HTTP local — la propuesta de valor central es que `ollama run llama3` descarga y ejecuta un modelo sin que el usuario tenga que gestionar directamente dependencias, controladores de GPU o el motor de inferencia subyacente.',
          '**El soporte multimodal (entrada de imagen) se añadió en [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15), lanzada el 12 de diciembre de 2023**, junto con LLaVA como primer modelo de visión compatible. Las notas de la versión describen ejecutar `ollama run llava` y luego escribir directamente la ruta de un archivo de imagen en el prompt interactivo, además de un nuevo parámetro `images` añadido al endpoint HTTP `/api/generate` que acepta imágenes PNG o JPEG codificadas en base64 de hasta 100 MB.',
          '**Ollama reconstruyó el soporte multimodal en un motor multimodal dedicado alrededor de mayo de 2025**, según el propio blog de Ollama, añadiendo soporte de visión de primera clase para familias de modelos más recientes, incluyendo Llama 4, Gemma 3, Qwen2.5-VL y Mistral Small 3.1 — con manejo específico por modelo de la resolución de imagen, metadatos posicionales y mecanismos de atención, en lugar del enfoque más genérico usado para la integración original de LLaVA.',
          '**Ollama funciona principalmente sobre el backend llama.cpp, y por separado admite el framework MLX de Apple** como backend alternativo en hardware Apple Silicon, que algunos modelos multimodales más recientes pueden usar para mejor rendimiento en Mac.',
        ],
        faqs: [
          {
            q: '¿Cuándo añadió Ollama soporte para modelos de visión?',
            a: 'Ollama añadió soporte multimodal (entrada de imagen) en la versión 0.1.15, lanzada el 12 de diciembre de 2023, con LLaVA como primer modelo de visión compatible. Lo reconstruyó en un motor multimodal dedicado alrededor de mayo de 2025 para familias de modelos más recientes como Llama 4, Gemma 3, Qwen2.5-VL y Mistral Small 3.1.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Qué modelos de visión hay realmente en la biblioteca de Ollama',
        content: [
          'PromptQuorum verificó cada uno de los siguientes modelos en vivo en [ollama.com/library](https://ollama.com/library) al momento de este análisis — esta lista refleja lo que realmente se puede descargar hoy, no un panorama general de modelos visión-lenguaje que puedan o no estar empaquetados para Ollama.',
        ],
        itemHeadings: true,
        columns: ['Modelo', 'Creador', 'Notas'],
        rows: [
          {
            'Modelo': '[llava](https://ollama.com/library/llava)',
            'Creador': 'UW-Madison / Microsoft Research / Columbia (investigación)',
            'Notas': '7B/13B/34B; consulta el [análisis dedicado de LLaVA](/es/power-local-llm/llava-review) de PromptQuorum',
          },
          {
            'Modelo': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            'Creador': 'Variantes comunitarias',
            'Notas': 'Modelos de arquitectura LLaVA ajustados sobre distintos LLM base',
          },
          {
            'Modelo': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            'Creador': 'Meta',
            'Notas': 'Tamaños 11B y 90B; sólida Q&A de imagen general',
          },
          {
            'Modelo': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            'Creador': 'Alibaba (equipo Qwen)',
            'Notas': '3B/7B/32B/72B; fuerte OCR y comprensión documental',
          },
          {
            'Modelo': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            'Creador': 'Alibaba (equipo Qwen)',
            'Notas': '2B-235B; más reciente que qwen2.5vl, hasta 256K de contexto, orientado a tareas de OCR y agentes visuales',
          },
          {
            'Modelo': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            'Creador': 'OpenBMB',
            'Notas': '~8B, ~5,5 GB; fuerte OCR documental con bajo VRAM, soporte multi-imagen',
          },
          {
            'Modelo': '[moondream](https://ollama.com/library/moondream)',
            'Creador': 'Independiente (Vikhyat K.)',
            'Notas': '1,8B, ~1,7 GB; una opción liviana para uso ligero/en el borde',
          },
          {
            'Modelo': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            'Creador': 'IBM',
            'Notas': '~2,4 GB; ajustado para análisis de documentos visuales — tablas, gráficos, infografías',
          },
          {
            'Modelo': '[gemma3](https://ollama.com/library/gemma3)',
            'Creador': 'Google',
            'Notas': 'Los tamaños 4B/12B/27B son multimodales (270M y 1B son solo texto)',
          },
          {
            'Modelo': '[llama4](https://ollama.com/library/llama4)',
            'Creador': 'Meta',
            'Notas': 'Mixture-of-experts, nativamente multimodal; descarga voluminosa (67 GB+)',
          },
          {
            'Modelo': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            'Creador': 'Mistral AI',
            'Notas': '24B, ~15 GB; con licencia Apache-2.0, visión más texto',
          },
          {
            'Modelo': '[gemma4](https://ollama.com/library/gemma4)',
            'Creador': 'Google',
            'Notas': 'E2B a 31B; entrada de texto, imagen y audio; etiquetas tools y thinking',
          },
          {
            'Modelo': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            'Creador': 'Alibaba (Qwen)',
            'Notas': '0.8B a 122B; entrada de imagen, contexto de 256K; etiquetas tools y thinking',
          },
          {
            'Modelo': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            'Creador': 'Alibaba (Qwen)',
            'Notas': 'Versiones Qwen más recientes con entrada de imagen; descargas por defecto de unos 18-37 GB',
          },
          {
            'Modelo': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            'Creador': 'Z.ai',
            'Notas': 'Unos 2.7 GB; un modelo OCR para documentos complejos',
          },
        ],
        note: 'La biblioteca de Ollama cambia rápido y su [filtro de visión](https://ollama.com/search?c=vision) lista muchos más modelos que esta tabla. `qwen3-vl` requiere Ollama 0.12.7 o posterior y va de 2B (1.9 GB) a 235B (143 GB). No se confirmó una página propia de `llava-next`. Revisa `ollama.com/library/<nombre>` antes de depender de un nombre de modelo: esta tabla es una instantánea, no un feed en vivo.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Descargar y ejecutar un modelo de visión: paso a paso',
        content: 'Esta guía usa LLaVA como ejemplo, pero los mismos pasos aplican a cualquier modelo de la tabla anterior.',
        numberedItems: [
          {
            title: 'Instalar Ollama.',
            whyItMatters: 'Descarga [Ollama](https://ollama.com) para macOS, Linux o Windows. La instalación es un instalador/paquete estándar.',
          },
          {
            title: 'Descargar un modelo de visión.',
            whyItMatters: 'Ejecuta `ollama pull llava` (o `ollama pull qwen2.5vl`, `ollama pull minicpm-v`, etc.) — esto descarga los pesos del modelo, cuyo tamaño va desde menos de 2 GB (Moondream) hasta decenas de gigabytes (Llama 4).',
          },
          {
            title: 'Ejecutarlo con una imagen referenciada en el prompt.',
            whyItMatters: 'Ejecuta `ollama run llava "describe this image: ./photo.jpg"`. Ollama detecta la ruta de archivo `.jpg`/`.png` en el texto del prompt y adjunta la imagen automáticamente — este patrón funciona desde la v0.1.15 en diciembre de 2023.',
          },
          {
            title: 'O llamar directamente a la API HTTP.',
            whyItMatters: 'Envía una solicitud POST a `http://localhost:11434/api/generate` o `/api/chat` con la imagen codificada en base64 en un arreglo `images` — la forma JSON exacta está documentada en el propio [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) de Ollama, y se muestra en la sección Ejemplos de uso a continuación.',
          },
          {
            title: '(Opcional) Usar las bibliotecas cliente oficiales.',
            whyItMatters: 'Las bibliotecas oficiales de Python y JavaScript de `ollama` aceptan directamente una ruta de archivo de imagen y manejan la codificación base64 por ti, evitando la codificación manual en scripts.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Ejemplos de uso reales: CLI y API HTTP',
        content: [
          'Estos ejemplos provienen directamente de la propia documentación de Ollama y de formas de solicitud/respuesta verificadas — no de una sintaxis inventada.',
        ],
        codeBlock: `# Descargar y ejecutar vía CLI — referenciar la ruta de la imagen directamente en el prompt
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- API HTTP: /api/generate (documentada en el docs/api.md de Ollama) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<datos de imagen codificados en base64>"]
}'

# --- API HTTP: /api/chat (multi-turno, también documentada en docs/api.md) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<datos de imagen codificados en base64>"] }
  ]
}'

# --- Python: biblioteca oficial ollama (maneja la codificación base64 por ti) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: API HTTP en bruto con codificación base64 manual ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: 'Los nombres exactos de los campos JSON (`images` como lista de cadenas base64, `stream`, `prompt` frente a `messages`) están documentados en el [docs/api.md de Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — verifica la versión actual de ese archivo antes de programar una integración en producción, ya que la API puede evolucionar entre versiones.',
        items: [
          '**No existe una bandera de imagen separada en la CLI.** Ollama detecta una ruta de archivo `.jpg`/`.png`/similar dentro del propio texto del prompt y la adjunta automáticamente.',
          '**`/api/generate` usa `prompt`; `/api/chat` usa `messages`.** Ambos aceptan un arreglo `images` de cadenas codificadas en base64; `/api/chat` admite conversaciones multi-turno con imágenes adjuntas a mensajes individuales.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'Orientación sobre VRAM y hardware',
        content: [
          'Las propias páginas de biblioteca de modelos de Ollama listan el tamaño de descarga de cada modelo, lo cual es una aproximación razonable de la VRAM o RAM que necesita ejecutar un modelo cuantizado — PromptQuorum no encontró una tabla de VRAM autoritativa publicada por separado por Ollama más allá de estos tamaños de descarga por modelo.',
        ],
        columns: ['Modelo', 'Tamaño aprox.', 'Mínimo práctico'],
        rows: [
          { 'Modelo': 'Moondream', 'Tamaño aprox.': '~1,7 GB', 'Mínimo práctico': '4 GB de VRAM / funciona en hardware modesto' },
          { 'Modelo': 'Granite 3.2 Vision', 'Tamaño aprox.': '~2,4 GB', 'Mínimo práctico': '4-6 GB de VRAM' },
          { 'Modelo': 'LLaVA 7B / MiniCPM-V', 'Tamaño aprox.': '~4,7-5,5 GB', 'Mínimo práctico': '6-8 GB de VRAM' },
          { 'Modelo': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', 'Tamaño aprox.': '~6-8 GB', 'Mínimo práctico': '8-10 GB de VRAM' },
          { 'Modelo': 'Mistral Small 3.1', 'Tamaño aprox.': '~15 GB', 'Mínimo práctico': '16-24 GB de VRAM' },
          { 'Modelo': 'LLaVA 34B / Qwen2.5-VL 32B', 'Tamaño aprox.': '~20-21 GB', 'Mínimo práctico': '24 GB+ de VRAM' },
          { 'Modelo': 'Llama 3.2 Vision 90B / Llama 4', 'Tamaño aprox.': '~55-67 GB+', 'Mínimo práctico': 'Multi-GPU o Apple Silicon con mucha memoria' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos son tamaños de descarga aproximados, no benchmarks de VRAM medidos — PromptQuorum no realizó sus propias pruebas de hardware para este artículo. Un modelo puede ejecutarse solo en CPU a una velocidad mucho más lenta si no cabe en la VRAM disponible; el margen de VRAM realmente utilizable también depende de la longitud de contexto y el tamaño del lote.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para qué no es bueno Ollama',
        content: [
          'Ollama es una forma sólida y activamente desarrollada de ejecutar modelos capaces de visión en local, pero es la herramienta equivocada para las siguientes situaciones:',
        ],
        items: [
          '**Ajustar o entrenar un modelo.** Ollama es solo de inferencia — ejecuta pesos de modelo preentrenados, no proporciona un pipeline de entrenamiento o ajuste fino. Si necesitas ajustar un modelo visión-lenguaje con tus propios datos, necesitas otra cadena de herramientas (como los propios scripts de entrenamiento del repositorio original de LLaVA, o un framework como Hugging Face Transformers).',
          '**La más reciente capacidad multimodal propietaria.** La biblioteca de Ollama está construida en torno a modelos de pesos abiertos. Al momento de este análisis, las API de visión en la nube de GPT, Claude y Gemini generalmente superan a los modelos locales abiertos en comprensión de escenas complejas, reconocimiento de escritura manuscrita e imágenes ambiguas — Ollama es la herramienta adecuada para uso privado y autoalojado a costo marginal cero por imagen, no para igualar el estado del arte absoluto.',
          '**Extracción numérica precisa de gráficos y diagramas.** Esta es una limitación de los propios modelos visión-lenguaje subyacentes, no específica de Ollama como ejecutor — verifica cualquier número extraído contra los datos de origen, sin importar qué modelo o ejecutor uses.',
          '**Una única respuesta unificada a "qué modelo es el mejor".** El modelo de visión adecuado vía Ollama depende de la tarea: Qwen2.5-VL para trabajo documental con mucho OCR, MiniCPM-V para OCR con menor VRAM, Llama 3.2 Vision para Q&A de imagen general, Moondream para una huella ligera. Consulta la [comparación de modelos de visión locales](/es/power-local-llm/local-vision-models-llava-ollama-2026) de PromptQuorum para orientación tarea por tarea.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas a Ollama para modelos de visión',
        itemHeadings: true,
        columns: ['Herramienta', 'Mejor para', 'Licencia'],
        rows: [
          {
            'Herramienta': '[LM Studio](https://lmstudio.ai)',
            'Mejor para': 'Ejecutor de modelos locales centrado en GUI; confirmado que admite modelos capaces de visión con adjunto de imagen en su interfaz de chat',
            'Licencia': 'Gratuito, aplicación propietaria',
          },
          {
            'Herramienta': '[llama.cpp](https://github.com/ggml-org/llama.cpp) directamente',
            'Mejor para': 'Máximo control de bajo nivel sobre la inferencia, incluido soporte multimodal (estilo llama.cpp mtmd), sin la capa envolvente de Ollama',
            'Licencia': 'MIT',
          },
          {
            'Herramienta': '[El propio repositorio de LLaVA](https://github.com/haotian-liu/LLaVA)',
            'Mejor para': 'Control de nivel de investigación, scripts de entrenamiento/ajuste fino — consulta el [análisis de LLaVA](/es/power-local-llm/llava-review) de PromptQuorum',
            'Licencia': 'Apache-2.0 (código); dependiente del modelo base para los checkpoints',
          },
          {
            'Herramienta': 'MLC-LLM / MLC Chat',
            'Mejor para': 'Despliegue de LLM en el dispositivo en varias plataformas; PromptQuorum no encontró soporte confirmado y oficialmente documentado de modelos visión-lenguaje (VLM) al momento de este análisis — verifica el estado actual antes de depender de él para tareas de visión',
            'Licencia': 'Apache-2.0',
          },
          {
            'Herramienta': 'APIs VLM en la nube (GPT, Claude, Gemini Vision)',
            'Mejor para': 'La mayor capacidad multimodal disponible, sin necesidad de hardware local ni configuración',
            'Licencia': 'Propietaria (API de pago)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ollama admite modelos de visión?',
            a: 'Sí. Ollama añadió soporte multimodal (entrada de imagen) en la versión 0.1.15, lanzada el 12 de diciembre de 2023, y lo reconstruyó en un motor multimodal dedicado alrededor de mayo de 2025. Al momento de este análisis, su biblioteca lista LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 y Mistral Small 3.1 como modelos capaces de visión.',
          },
          {
            q: '¿Cómo paso una imagen a un modelo en Ollama?',
            a: 'Desde la CLI, referencia la ruta del archivo de imagen directamente en el texto del prompt: `ollama run llava "describe this image: ./photo.jpg"`. No existe una bandera `--image` separada. Mediante programación, envía una solicitud POST a `/api/generate` o `/api/chat` con la imagen codificada en base64 en un arreglo `images`, según el propio docs/api.md de Ollama.',
          },
          {
            q: '¿Cuál es el formato JSON exacto para enviar una imagen a la API de Ollama?',
            a: 'Para `/api/generate`: `{"model": "llava", "prompt": "...", "images": ["<cadena base64>"]}`. Para `/api/chat`: `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<cadena base64>"]}]}`. Ambos están documentados en el repositorio de GitHub de Ollama bajo `docs/api.md`.',
          },
          {
            q: '¿Qué modelos de visión están actualmente disponibles en la biblioteca de Ollama?',
            a: 'Verificados para este análisis: LLaVA (más las variantes llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B y superiores), Gemma 4, Qwen3.5, Llama 4 y Mistral Small 3.1. Verifica directamente ollama.com/library, ya que esta lista puede cambiar.',
          },
          {
            q: '¿Puede Ollama ajustar un modelo de visión?',
            a: 'No. Ollama es solo de inferencia — ejecuta pesos de modelo preentrenados pero no proporciona un pipeline de entrenamiento o ajuste fino. El ajuste fino requiere otra cadena de herramientas, como los propios scripts de entrenamiento del modelo original o un framework como Hugging Face Transformers.',
          },
          {
            q: '¿Está Ollama construido sobre llama.cpp?',
            a: 'Sí. Ollama envuelve llama.cpp, el motor de inferencia en C/C++ para modelos en formato GGUF, detrás de una interfaz de línea de comandos y API HTTP más simples. El repositorio de GitHub de Ollama se creó el 26 de junio de 2023. También admite el framework MLX de Apple como backend alternativo en Apple Silicon.',
          },
          {
            q: '¿Cómo se compara Ollama con las API de visión en la nube como GPT o Gemini?',
            a: 'Ollama ejecuta modelos localmente a costo marginal cero por solicitud y procesa las imágenes por defecto en tu propio dispositivo, pero su biblioteca está construida en torno a modelos de pesos abiertos, que generalmente van por detrás de las API de visión en la nube propietarias en comprensión de escenas complejas, escritura manuscrita e imágenes ambiguas. Elige Ollama para privacidad, control de costos a volumen y uso sin conexión; elige una API en la nube para la mayor capacidad disponible.',
          },
          {
            q: '¿Qué significa VLM y Ollama ejecuta VLM?',
            a: 'VLM significa modelo de visión y lenguaje: un modelo que acepta imagen y texto, a diferencia de un LLM solo de texto. «Modelo de visión de Ollama» y «VLM de Ollama» son lo mismo: cada modelo de la tabla anterior es un VLM que puedes descargar y ejecutar con Ollama.',
          },
          {
            q: '¿Cuál es el mejor modelo de visión de Ollama?',
            a: 'Depende de la tarea y de tu memoria. Según el tamaño de descarga y la descripción de la biblioteca: Moondream (unos 1.7 GB) es una opción ligera, `qwen2.5vl`, `qwen3-vl` y `glm-ocr` se orientan a documentos y OCR, y `gemma4` o `qwen3.5` son opciones multimodales generales más recientes. Para un Llama multimodal, descarga `llama3.2-vision` o `llama4`. PromptQuorum no ha comparado estos modelos con benchmarks, así que pruébalos con tus propias imágenes.',
          },
          {
            q: '¿Por qué Ollama muestra «pull model manifest: file does not exist»?',
            a: 'El error suele indicar que en la biblioteca de Ollama no existe un modelo o tag con ese nombre exacto. Revisa la ortografía en `ollama.com/library/<nombre>`, por ejemplo `llama3.2-vision`, `qwen2.5vl` y `qwen3-vl`. Actualiza también Ollama, porque los modelos nuevos pueden requerir una versión reciente (`qwen3-vl` necesita 0.12.7 o posterior).',
          },
          {
            q: '¿Ollama puede generar imágenes?',
            a: 'Los modelos de visión de esta guía leen imágenes y responden en texto; no crean imágenes. Ollama añadió una [generación de imágenes experimental](https://ollama.com/blog/image-generation) en enero de 2026, y las [notas de la versión v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) indican que se retiró temporalmente. Revisa las notas actuales antes de contar con ella.',
          },
          {
            q: '¿Los modelos de visión de Ollama admiten llamadas a herramientas?',
            a: 'Algunos sí. La biblioteca de Ollama etiqueta con «tools» a `qwen3-vl`, `qwen3.5`, `gemma4`, `mistral-small3.1`, `llama4` y `granite3.2-vision`. Las páginas de `llava` y `llama3.2-vision` no tienen esa etiqueta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Ollama ha ofrecido un camino genuinamente simple para ejecutar modelos capaces de visión en local desde diciembre de 2023, y la reconstrucción de su motor multimodal en mayo de 2025 mantuvo esa experiencia actualizada para familias de modelos más recientes como Llama 4, Gemma 3, Qwen2.5-VL y Mistral Small 3.1, junto a opciones consolidadas como LLaVA. El flujo de trabajo central —`ollama pull`, luego `ollama run` con una ruta de imagen en el prompt, o los endpoints HTTP documentados `/api/generate`/`/api/chat`— se ha mantenido estable desde el lanzamiento original v0.1.15, lo cual es en sí mismo un punto a favor de Ollama para quien construya sobre él. No es una herramienta de entrenamiento, y no igualará la más reciente capacidad multimodal propietaria en la nube, pero para la comprensión de imágenes privada, autoalojada y de costo marginal cero, sigue siendo uno de los puntos de entrada más prácticos disponibles. Combina esta guía con el [análisis de LLaVA](/es/power-local-llm/llava-review) de PromptQuorum para profundizar en un modelo específico, o la [comparación de modelos de visión locales](/es/power-local-llm/local-vision-models-llava-ollama-2026) para una selección de modelo tarea por tarea en todo el panorama de modelos de visión locales.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ollama en GitHub](https://github.com/ollama/ollama) — fecha de creación del repositorio, licencia e historial de versiones.',
          '[Notas de la versión v0.1.15 de Ollama](https://github.com/ollama/ollama/releases/tag/v0.1.15) — el anuncio original del soporte multimodal/LLaVA, 12 de diciembre de 2023.',
          '[El nuevo motor de Ollama para modelos multimodales](https://ollama.com/blog/multimodal-models) — la reconstrucción del motor multimodal de mayo de 2025, que cubre Llama 4, Gemma 3, Qwen2.5-VL y Mistral Small 3.1.',
          '[Documentación de la API de Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — la forma documentada de solicitudes/respuestas de `/api/generate` y `/api/chat` para imágenes.',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library) — la biblioteca en vivo usada para verificar cada modelo listado en este artículo, incluidas páginas individuales para [llava](https://ollama.com/library/llava), [llama3.2-vision](https://ollama.com/library/llama3.2-vision), [qwen2.5vl](https://ollama.com/library/qwen2.5vl), [qwen3-vl](https://ollama.com/library/qwen3-vl), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [qwen3.6](https://ollama.com/library/qwen3.6), [qwen3.8](https://ollama.com/library/qwen3.8), [qwen4](https://ollama.com/library/qwen4), [glm-ocr](https://ollama.com/library/glm-ocr), [minicpm-v](https://ollama.com/library/minicpm-v), [moondream](https://ollama.com/library/moondream), [granite3.2-vision](https://ollama.com/library/granite3.2-vision), [gemma3](https://ollama.com/library/gemma3), [llama4](https://ollama.com/library/llama4) y [mistral-small3.1](https://ollama.com/library/mistral-small3.1).',
          '[Generación de imágenes en Ollama (experimental)](https://ollama.com/blog/image-generation) — el anuncio de enero de 2026 de la generación de imágenes experimental.',
          '[Notas de la versión v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) — indican que la generación de imágenes se retiró temporalmente.',
          '[Versiones de Ollama](https://github.com/ollama/ollama/releases) — historial de versiones; la v0.40.22 se publicó el 5 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LLaVA (2026)](/es/power-local-llm/llava-review) — un análisis dedicado a LLaVA específicamente, incluyendo su historia y el matiz de su licencia.',
          '[Modelos de visión locales 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL y configuración multimodal de Ollama](/es/power-local-llm/local-vision-models-llava-ollama-2026) — una comparación más amplia, tarea por tarea, de los modelos de visión locales actuales.',
          '[Última versión de Ollama 2026: Mejores modelos por caso de uso](/es/local-llms/top-open-source-models-ollama) — el catálogo de modelos más amplio de Ollama más allá de la visión, incluyendo qué modelos de texto son más populares.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Modelos de visión de Ollama (2026): cómo ejecutar realmente modelos de imagen en local',
      description:
        'Modelos de visión de Ollama 2026: la guía práctica para ejecutar modelos capaces de imagen a través de Ollama. Comandos reales pull/run, la forma JSON de /api/generate con imágenes en base64, y qué modelos están realmente listados.',
      url: 'https://www.promptquorum.com/es/power-local-llm/ollama-vision-models-review',
      inLanguage: 'es',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desarrolladores que ejecutan o consideran modelos capaces de visión a través de Ollama' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Modelo visión-lenguaje' },
        { '@type': 'Thing', name: 'IA multimodal' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/es/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/es/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Modelos de visión de Ollama (2026)', item: 'https://www.promptquorum.com/es/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-ja.webp',
    title: 'Ollamaのビジョンモデル:画像モデルをローカルで実際に動かす方法',
    seoTitle: 'Ollamaビジョンモデル:実践ガイド',
    intro:
      '[llama.cpp](https://github.com/ggml-org/llama.cpp)上に構築されたローカルモデルランナーOllamaは、2023年12月のバージョン0.1.15でマルチモーダル(画像入力)対応を追加し、2025年5月には専用のマルチモーダルエンジンへと作り直された。本ガイドは、Ollamaで実際にビジョン対応モデルを動かすための実践的なリファレンスである。現在[ライブラリ](https://ollama.com/library)に掲載されているモデル、画像を渡す実際のCLIおよびHTTP APIの構文、そしてOllamaが不向きな用途についても正直に解説する。特定のモデルを深く知りたい場合はPromptQuorumの[LLaVAレビュー](/ja/power-local-llm/llava-review)を、ランナーを問わずローカルビジョンモデル全体を比較したい場合は[ローカルビジョンモデルガイド](/ja/power-local-llm/local-vision-models-llava-ollama-2026)を参照してほしい。',
    metaDescription:
      'Ollamaビジョンモデル2026:Ollamaで画像対応モデルを動かす実践ガイド。実際のpull/runコマンド、base64画像を使う/api/generateのJSON形式、実際に掲載されているモデル一覧。',
    twitterDescription:
      'Ollamaビジョンモデル2026:Ollamaで画像対応モデルを動かすための実践ガイド。実際のCLIコマンド、/api/generateと/api/chatの実際のJSON形式、現在Ollamaのライブラリにあるビジョンモデルを検証済みで解説。',
    audience:
      'Ollamaをすでに使っている、または導入を検討している開発者で、抽象的なビジョンモデル比較ではなく、Ollamaで実際にビジョン対応モデルを動かすための実践的で検証済みのリファレンスを求める人。',
    readTime: '12分で読めます',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Ollama ビジョンモデル',
    targetKeywords: [
      'ollama vision',
      'ollama ビジョンモデル',
      'ollama 画像入力',
      'ollama run llava',
      'ollama vision api',
      'ollama マルチモーダル',
      'ollama pull vision model',
      'ollama ビジョンモデル 一覧',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollamaはビジョン対応(マルチモーダル)モデルをローカルで動かせる。2023年12月のバージョン0.1.15以降、それは可能だ。** 本レビュー時点で、Ollama自身の[モデルライブラリ](https://ollama.com/library)にはLLaVA(および`llava-llama3`/`llava-phi3`/`bakllava`の各バリアント)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1がビジョン対応モデルとして掲載されている。`ollama pull llava`でダウンロードし、`ollama run llava "describe this image: ./photo.jpg"`で実行するか、`/api/generate`または`/api/chat`にbase64エンコードした画像を`images`配列で渡してプログラムから呼び出せる。本ガイドでは実際のコマンド、ドキュメント化されたAPI形式、そしてOllamaが向いている場面と向いていない場面を正直に扱う——LLaVA単体の詳細レビューはPromptQuorumの[LLaVAレビュー](/ja/power-local-llm/llava-review)を参照。',
    quickAnswerTop: {
      en: {
        question: 'Ollamaはどのビジョンモデルに対応しており、どうやって実行すればよいか?',
        answer:
          '本レビュー時点で、Ollamaのライブラリには直接pullできるビジョン対応モデルとしてLLaVA(llava-llama3、llava-phi3、bakllavaの各バリアントを含む)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3(4B以上)、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1が掲載されている。`ollama pull <モデル名>`を実行し、続けて`ollama run <モデル名> "describe this image: ./photo.jpg"`を実行する——プロンプトのテキスト中に画像のファイルパスを直接書けばよく、専用の`--image`フラグは存在しない。プログラムから使う場合は、`http://localhost:11434/api/generate`または`/api/chat`に対して、base64エンコードした文字列を`images`配列に入れてPOSTする。これはOllama自身の`docs/api.md`に記載されている。Ollamaはこのマルチモーダル対応をバージョン0.1.15(2023年12月)で追加し、2025年5月にはLlama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1といった新しいモデル向けに専用のマルチモーダルエンジンへと作り直した。Ollamaは推論専用であり——モデルのファインチューニングや学習はできない——オープンウェイトモデルを中心に構築されているため、最新のプロプライエタリなクラウドのマルチモーダル性能には一般に及ばない。',
        bullets: [
          '現在Ollamaのライブラリで確認済みのビジョン対応モデル:LLaVA、llava-llama3、llava-phi3、bakllava、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1。',
          'CLI:`ollama pull <モデル名>`の後に`ollama run <モデル名> "describe this image: ./photo.jpg"`——プロンプト中にファイルパスを直接書く。',
          'HTTP API:Ollama自身の`docs/api.md`に従い、`/api/generate`または`/api/chat`にbase64エンコードした画像を`images`配列に入れてPOSTする。',
          'マルチモーダル対応はOllama v0.1.15(2023年12月)で追加され、2025年5月に専用のマルチモーダルエンジンへ作り直された。',
          'Ollamaは推論専用:ファインチューニングや学習には対応していない。',
          'Ollamaが2023年半ばに誕生して以来llama.cppを基盤としており、現在はApple Siliconの代替バックエンドとしてAppleのMLXにも対応している。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: '歴史:Ollama、llama.cpp、マルチモーダル対応', anchor: 'history' },
      { label: 'Ollamaのライブラリに実際にあるビジョンモデル', anchor: 'available-models' },
      { label: 'ビジョンモデルのpullと実行:手順', anchor: 'install-walkthrough' },
      { label: '実際の使用例:CLIとHTTP API', anchor: 'usage-examples' },
      { label: 'VRAMとハードウェアの目安', anchor: 'vram-guidance' },
      { label: 'Ollamaが向いていない用途', anchor: 'limitations' },
      { label: 'Ollamaの代替となるビジョンモデルツール', anchor: 'alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollamaは2023年12月のバージョン0.1.15以降ビジョン対応(マルチモーダル)モデルのローカル実行に対応しており、現在ライブラリにはLLaVA、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1が掲載され、シンプルなCLI(プロンプト中に画像ファイルパスを記載)とHTTP API(JSONの`images`配列にbase64エンコード画像)の両方に対応している。',
          },
          {
            type: 'plain-terms',
            text: 'Ollamaは、コマンド一つでAIモデルを自分のパソコンにダウンロードして動かせるツールで、その中のいくつかのモデルは画像を見て質問に答えることもできる——本ガイドはそのための実際のコマンドとAPI呼び出しを示す。',
          },
        ],
        items: [
          'マルチモーダル対応はOllama v0.1.15(2023年12月12日)で追加され、2025年5月に専用のマルチモーダルエンジンへ作り直された。',
          '現在掲載が確認されているビジョン対応モデル:LLaVA(llava-llama3、llava-phi3、bakllavaを含む)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1。',
          'CLI:`ollama run`のプロンプトテキスト中に画像ファイルパスを直接記載する——専用フラグはない。',
          'HTTP API:`/api/generate`と`/api/chat`はOllama自身の`docs/api.md`に記載の通り、`images`配列にbase64エンコード画像を受け付ける。',
          'Ollamaは推論専用:モデルを実行するだけで、ファインチューニングや学習はしない。',
          'Ollamaが2023年半ばに誕生して以来llama.cppを基盤とする(GitHubリポジトリは2023年6月26日作成、MITライセンス)。現在はApple Siliconの代替バックエンドとしてAppleのMLXにも対応。',
        ],
        callouts: [
          {
            type: 'note',
            text: '上記のモデル一覧は、本レビュー作成時にPromptQuorumがollama.com/libraryで実際に確認した内容を反映している。Ollamaのライブラリは変化するため、依存する前に最新の掲載状況を確認してほしい——確認した正確なライブラリURLは出典セクションを参照。',
          },
        ],
      },
      history: {
        id: 'history',
        title: '歴史:Ollama、llama.cpp、マルチモーダル対応',
        content: [
          '**Ollamaの[GitHubリポジトリ](https://github.com/ollama/ollama)は2023年6月26日に作成され**、MITライセンスの下で公開されている。GGUF形式のモデル用C/C++推論エンジンである[llama.cpp](https://github.com/ggml-org/llama.cpp)を、Docker風のコマンドラインインターフェースとローカルHTTP APIでラップしている——`ollama run llama3`だけで、依存関係やGPUドライバー、推論エンジン自体をユーザーが直接管理せずにモデルをダウンロードして実行できることが核心的な価値だ。',
          '**マルチモーダル(画像入力)対応は2023年12月12日リリースの[Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15)で追加され**、最初の対応ビジョンモデルとしてLLaVAが加わった。リリースノートでは、`ollama run llava`を実行し、対話プロンプトに画像ファイルパスを直接入力する方法と、`/api/generate`のHTTPエンドポイントに追加された、最大100MBのbase64エンコードPNGまたはJPEG画像を受け付ける新しい`images`パラメータが説明されている。',
          '**Ollamaは2025年5月頃、マルチモーダル対応を専用のマルチモーダルエンジンへと作り直した**——Ollama自身のブログによれば、Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1といった新しいモデルファミリー向けの本格的なビジョン対応を追加し、元のLLaVA統合で使われていたより汎用的な手法ではなく、画像解像度・位置メタデータ・アテンション機構をモデルごとに扱うようにした。',
          '**Ollamaは主にllama.cppバックエンド上で動作し、別途Apple Siliconハードウェア向けの代替バックエンドとしてAppleのMLXフレームワークにも対応している**。一部の新しいマルチモーダルモデルはMac上での性能向上のためにこれを利用できる。',
        ],
        faqs: [
          {
            q: 'Ollamaはいつビジョンモデルに対応したのか?',
            a: 'Ollamaは2023年12月12日リリースのバージョン0.1.15でマルチモーダル(画像入力)対応を追加し、最初の対応ビジョンモデルはLLaVAだった。2025年5月頃には、Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1といった新しいモデルファミリー向けに専用のマルチモーダルエンジンへ作り直した。',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Ollamaのライブラリに実際にあるビジョンモデル',
        content: [
          'PromptQuorumは本レビュー作成時、以下の各モデルを[ollama.com/library](https://ollama.com/library)上で実際に確認した——この一覧は、Ollama用にパッケージ化されているかどうか不明なビジョン言語モデル全般の調査ではなく、今日実際にpullできるものを反映している。',
        ],
        itemHeadings: true,
        columns: ['モデル', '開発元', '備考'],
        rows: [
          {
            'モデル': '[llava](https://ollama.com/library/llava)',
            '開発元': 'UW-Madison / Microsoft Research / Columbia(研究)',
            '備考': '7B/13B/34B;PromptQuorumの[LLaVA専門レビュー](/ja/power-local-llm/llava-review)を参照',
          },
          {
            'モデル': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            '開発元': 'コミュニティ製バリアント',
            '備考': 'LLaVAアーキテクチャを異なるベースLLMでファインチューニングしたモデル群',
          },
          {
            'モデル': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            '開発元': 'Meta',
            '備考': '11Bと90Bサイズ;汎用的な画像Q&Aに強い',
          },
          {
            'モデル': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            '開発元': 'Alibaba(Qwenチーム)',
            '備考': '3B/7B/32B/72B;強力なOCRと文書理解',
          },
          {
            'モデル': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            '開発元': 'Alibaba(Qwenチーム)',
            '備考': '2B〜235B;qwen2.5vlより新しく、最大256Kコンテキスト、OCR/ビジュアルエージェント向け',
          },
          {
            'モデル': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            '開発元': 'OpenBMB',
            '備考': '約8B、約5.5GB;低VRAMで強力な文書OCR、複数画像対応',
          },
          {
            'モデル': '[moondream](https://ollama.com/library/moondream)',
            '開発元': '個人開発(Vikhyat K.)',
            '備考': '1.8B、約1.7GB;小型で、軽量/エッジ用途向け',
          },
          {
            'モデル': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            '開発元': 'IBM',
            '備考': '約2.4GB;表・グラフ・インフォグラフィックなど視覚的な文書解析に特化',
          },
          {
            'モデル': '[gemma3](https://ollama.com/library/gemma3)',
            '開発元': 'Google',
            '備考': '4B/12B/27Bサイズがマルチモーダル(270Mと1Bはテキスト専用)',
          },
          {
            'モデル': '[llama4](https://ollama.com/library/llama4)',
            '開発元': 'Meta',
            '備考': 'Mixture-of-Experts構成でネイティブにマルチモーダル;大容量(67GB以上)のダウンロード',
          },
          {
            'モデル': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            '開発元': 'Mistral AI',
            '備考': '24B、約15GB;Apache-2.0ライセンス、ビジョンとテキストの両対応',
          },
          {
            'モデル': '[gemma4](https://ollama.com/library/gemma4)',
            '開発元': 'Google',
            '備考': 'E2B〜31B。テキスト・画像・音声入力に対応。tools・thinkingタグ付き',
          },
          {
            'モデル': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            '開発元': 'Alibaba (Qwen)',
            '備考': '0.8B〜122B。画像入力、256Kコンテキスト。tools・thinkingタグ付き',
          },
          {
            'モデル': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            '開発元': 'Alibaba (Qwen)',
            '備考': '画像入力に対応する新しいQwen系。既定のダウンロードは約18〜37GB',
          },
          {
            'モデル': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            '開発元': 'Z.ai',
            '備考': '約2.7GB。複雑な文書向けのOCRモデル',
          },
        ],
        note: 'Ollamaのライブラリは更新が速く、[visionフィルター](https://ollama.com/search?c=vision)にはこの表より多くのモデルが並んでいる。`qwen3-vl`はOllama 0.12.7以降が必要で、2B(1.9GB)から235B(143GB)まである。`llava-next`単独のライブラリページは確認できなかった。モデル名に依存する前に`ollama.com/library/<name>`を確認してほしい。この表はある時点のスナップショットであり、ライブフィードではない。',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'ビジョンモデルのpullと実行:手順',
        content: 'この手順ではLLaVAを例に使うが、上記の表にあるどのモデルにも同じ手順が当てはまる。',
        numberedItems: [
          {
            title: 'Ollamaをインストールする。',
            whyItMatters: 'macOS、Linux、Windows用に[Ollama](https://ollama.com)をダウンロードする。インストールは標準的なインストーラー/パッケージだ。',
          },
          {
            title: 'ビジョンモデルをpullする。',
            whyItMatters: '`ollama pull llava`(または`ollama pull qwen2.5vl`、`ollama pull minicpm-v`など)を実行する——これによりモデルの重みがダウンロードされる。サイズは2GB未満(Moondream)から数十GB(Llama 4)まで幅がある。',
          },
          {
            title: 'プロンプトに画像を記載して実行する。',
            whyItMatters: '`ollama run llava "describe this image: ./photo.jpg"`を実行する。Ollamaはプロンプトのテキスト中の`.jpg`/`.png`ファイルパスを検出し、自動的に画像を添付する——このパターンは2023年12月のv0.1.15以降ずっと機能している。',
          },
          {
            title: 'または直接HTTP APIを呼び出す。',
            whyItMatters: '`http://localhost:11434/api/generate`または`/api/chat`に対して、base64エンコードした画像を`images`配列に入れてPOSTする——正確なJSON形式はOllama自身の[docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)に記載されており、下の使用例セクションでも示す。',
          },
          {
            title: '(任意)公式クライアントライブラリを使う。',
            whyItMatters: '公式の`ollama` PythonおよびJavaScriptライブラリは画像ファイルパスを直接受け付け、base64エンコードを自動で処理してくれるため、スクリプト内で手動エンコードする必要がない。',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '実際の使用例:CLIとHTTP API',
        content: [
          'これらの例はOllama自身のドキュメントおよび検証済みのリクエスト/レスポンス形式から直接引用したものであり、創作した構文ではない。',
        ],
        codeBlock: `# CLI経由でpullして実行——プロンプト内に画像パスを直接記載
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API: /api/generate (Ollamaのdocs/api.mdに記載) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# --- HTTP API: /api/chat (マルチターン、こちらもdocs/api.mdに記載) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python: 公式ollamaライブラリ(base64エンコードを自動処理) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: 手動base64エンコードによる生のHTTP API呼び出し ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: '正確なJSONフィールド名(base64文字列のリストとしての`images`、`stream`、`prompt`と`messages`の使い分け)は[Ollamaのdocs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)に記載されている——APIはリリース間で変わり得るため、本番連携をスクリプト化する前に最新版のファイルと照らし合わせて確認してほしい。',
        items: [
          '**CLIに専用の画像フラグは存在しない。** Ollamaはプロンプトテキスト自体に含まれる`.jpg`/`.png`などのファイルパスを検出し、自動的に添付する。',
          '**`/api/generate`は`prompt`を使い、`/api/chat`は`messages`を使う。** どちらもbase64エンコードされた文字列の`images`配列を受け付け、`/api/chat`は個々のメッセージに画像を添付したマルチターン会話に対応する。',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAMとハードウェアの目安',
        content: [
          'Ollama自身のモデルライブラリページには各モデルのダウンロードサイズが記載されており、量子化モデルの実行に必要なVRAMやRAMの目安として妥当な指標になる——PromptQuorumは、このモデルごとのダウンロードサイズ以外にOllamaが独自に公開している権威あるVRAM表は見つけられなかった。',
        ],
        columns: ['モデル', '概算サイズ', '実用的な最小要件'],
        rows: [
          { 'モデル': 'Moondream', '概算サイズ': '約1.7GB', '実用的な最小要件': '4GB VRAM/控えめなハードウェアでも動作' },
          { 'モデル': 'Granite 3.2 Vision', '概算サイズ': '約2.4GB', '実用的な最小要件': '4〜6GB VRAM' },
          { 'モデル': 'LLaVA 7B / MiniCPM-V', '概算サイズ': '約4.7〜5.5GB', '実用的な最小要件': '6〜8GB VRAM' },
          { 'モデル': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', '概算サイズ': '約6〜8GB', '実用的な最小要件': '8〜10GB VRAM' },
          { 'モデル': 'Mistral Small 3.1', '概算サイズ': '約15GB', '実用的な最小要件': '16〜24GB VRAM' },
          { 'モデル': 'LLaVA 34B / Qwen2.5-VL 32B', '概算サイズ': '約20〜21GB', '実用的な最小要件': '24GB以上のVRAM' },
          { 'モデル': 'Llama 3.2 Vision 90B / Llama 4', '概算サイズ': '約55〜67GB以上', '実用的な最小要件': 'マルチGPUまたは大容量メモリのApple Silicon' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは概算のダウンロードサイズであり、実測のVRAMベンチマークではない——PromptQuorumは本記事のために独自のハードウェアテストを行っていない。VRAMに収まらない場合でも、モデルはCPUのみでずっと低速に動作できる。実際に使えるVRAMの余裕は、コンテキスト長やバッチサイズにも左右される。',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ollamaが向いていない用途',
        content: [
          'Ollamaはビジョン対応モデルをローカルで動かすための、活発に開発が続く優れた手段だが、以下の状況には向いていない。',
        ],
        items: [
          '**モデルのファインチューニングや学習。** Ollamaは推論専用であり——学習済みの重みを実行するだけで、学習やファインチューニングのパイプラインは提供しない。自前のデータでビジョン言語モデルをファインチューニングしたい場合は、別のツールチェーン(元のLLaVAリポジトリ自体の学習スクリプトや、Hugging Face Transformersのようなフレームワークなど)が必要になる。',
          '**最先端のプロプライエタリなマルチモーダル性能。** Ollamaのライブラリはオープンウェイトモデルを中心に構築されている。本レビュー時点では、GPT、Claude、Geminiのクラウドビジョンaiは、複雑なシーン理解、手書き文字認識、曖昧な画像において一般にオープンなローカルモデルをリードしている——Ollamaは1画像あたりの限界費用ゼロでプライベートに自己ホストする用途に向いており、絶対的な最先端に張り合うためのものではない。',
          '**グラフや図表からの正確な数値抽出。** これはOllamaというランナー固有の制約ではなく、基盤となるビジョン言語モデル自体の限界である——どのモデルやランナーを使う場合でも、抽出した数値は元データと必ず照合してほしい。',
          '**「どのモデルが最良か」への単一の答え。** Ollamaでどのビジョンモデルが適しているかはタスク次第だ:OCR中心の文書処理にはQwen2.5-VL、低VRAMでのOCRにはMiniCPM-V、汎用的な画像Q&AにはLlama 3.2 Vision、軽量重視ならMoondream。タスク別の詳しい指針はPromptQuorumの[ローカルビジョンモデル比較](/ja/power-local-llm/local-vision-models-llava-ollama-2026)を参照。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Ollamaの代替となるビジョンモデルツール',
        itemHeadings: true,
        columns: ['ツール', '最適な用途', 'ライセンス'],
        rows: [
          {
            'ツール': '[LM Studio](https://lmstudio.ai)',
            '最適な用途': 'GUI中心のローカルモデルランナー;チャットインターフェースでの画像添付によるビジョン対応モデルのサポートを確認済み',
            'ライセンス': '無料、プロプライエタリなアプリケーション',
          },
          {
            'ツール': '[llama.cpp](https://github.com/ggml-org/llama.cpp)を直接使用',
            '最適な用途': 'Ollamaのラッパー層なしで、マルチモーダル(llama.cpp mtmd形式)対応を含む推論への最大限の低レベル制御',
            'ライセンス': 'MIT',
          },
          {
            'ツール': '[LLaVA自身のリポジトリ](https://github.com/haotian-liu/LLaVA)',
            '最適な用途': '研究レベルの制御、学習/ファインチューニングスクリプト——PromptQuorumの[LLaVAレビュー](/ja/power-local-llm/llava-review)を参照',
            'ライセンス': 'Apache-2.0(コード);チェックポイントはベースモデル依存',
          },
          {
            'ツール': 'MLC-LLM / MLC Chat',
            '最適な用途': 'プラットフォーム横断のオンデバイスLLM展開;本レビュー時点でビジョン言語モデル(VLM)対応が公式に文書化されていることは確認できなかった——ビジョンタスクで頼る前に最新状況を確認してほしい',
            'ライセンス': 'Apache-2.0',
          },
          {
            'ツール': 'クラウドVLM API(GPT、Claude、Geminiビジョン)',
            '最適な用途': '入手可能な中で最高のマルチモーダル性能、ローカルのハードウェアやセットアップが不要',
            'ライセンス': 'プロプライエタリ(有料API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ollamaはビジョンモデルに対応しているか?',
            a: 'はい。Ollamaは2023年12月12日リリースのバージョン0.1.15でマルチモーダル(画像入力)対応を追加し、2025年5月頃に専用のマルチモーダルエンジンへ作り直した。本レビュー時点で、ライブラリにはLLaVA、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1がビジョン対応モデルとして掲載されている。',
          },
          {
            q: 'Ollamaでモデルに画像を渡すにはどうすればよいか?',
            a: 'CLIからは、プロンプトのテキスト中に画像のファイルパスを直接記載する:`ollama run llava "describe this image: ./photo.jpg"`。専用の`--image`フラグはない。プログラムからは、Ollama自身のdocs/api.mdに従い、`/api/generate`または`/api/chat`にbase64エンコードした画像を`images`配列に入れてPOSTする。',
          },
          {
            q: 'Ollamaのapiに画像を送る際の正確なJSON形式は?',
            a: '`/api/generate`の場合:`{"model": "llava", "prompt": "...", "images": ["<base64 string>"]}`。`/api/chat`の場合:`{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<base64 string>"]}]}`。どちらもOllamaのGitHubリポジトリの`docs/api.md`に記載されている。',
          },
          {
            q: '現在Ollamaのライブラリで利用できるビジョンモデルは?',
            a: '本レビューで確認したもの:LLaVA(llava-llama3、llava-phi3、bakllavaの各バリアントを含む)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3(4B以上)、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1。この一覧は変わり得るため、ollama.com/libraryを直接確認してほしい。',
          },
          {
            q: 'Ollamaはビジョンモデルをファインチューニングできるか?',
            a: 'いいえ。Ollamaは推論専用であり——学習済みの重みを実行するだけで、学習やファインチューニングのパイプラインは提供しない。ファインチューニングには、元のモデル自体の学習スクリプトやHugging Face Transformersのようなフレームワークなど、別のツールチェーンが必要になる。',
          },
          {
            q: 'Ollamaはllama.cppを基盤にしているのか?',
            a: 'はい。OllamaはGGUF形式のモデル用C/C++推論エンジンであるllama.cppを、よりシンプルなコマンドラインインターフェースとHTTP APIでラップしている。OllamaのGitHubリポジトリは2023年6月26日に作成された。Apple Siliconの代替バックエンドとしてAppleのMLXフレームワークにも対応している。',
          },
          {
            q: 'OllamaはGPTやGeminiのようなクラウドビジョンAPIとどう比較されるか?',
            a: 'Ollamaはリクエストごとの限界費用ゼロでローカルにモデルを実行し、画像をデバイス上に留めておけるが、そのライブラリはオープンウェイトモデルを中心に構築されており、複雑なシーン理解、手書き文字、曖昧な画像においては一般にプロプライエタリなクラウドビジョンAPIに劣る。プライバシー、大量利用時のコスト管理、オフライン利用にはOllamaを、入手可能な最高性能を求めるならクラウドAPIを選ぶとよい。',
          },
          {
            q: 'VLMとは何か。OllamaでVLMは動くのか?',
            a: 'VLMはビジョン言語モデルの略で、テキスト専用のLLMと違い、画像とテキストの両方を入力できる。「Ollamaのビジョンモデル」と「Ollama VLM」は同じ意味で、上の表のモデルはいずれもOllamaでダウンロードして実行できるVLMだ。',
          },
          {
            q: 'Ollamaで一番よいビジョンモデルはどれか?',
            a: '用途とメモリ次第だ。ダウンロードサイズとライブラリの説明で見ると、Moondream(約1.7GB)は軽量な選択肢で、`qwen2.5vl`・`qwen3-vl`・`glm-ocr`は文書とOCR向け、`gemma4`や`qwen3.5`はより新しい汎用マルチモーダルの選択肢だ。マルチモーダルのLlamaなら`llama3.2-vision`か`llama4`をpullする。PromptQuorumはこれらをベンチマークで比較していないので、自分の画像で試してほしい。',
          },
          {
            q: 'Ollamaで「pull model manifest: file does not exist」と出るのはなぜ?',
            a: '多くの場合、その名前のモデルやタグがOllamaライブラリに存在しないという意味だ。`ollama.com/library/<name>`で綴りを確認する(例:`llama3.2-vision`、`qwen2.5vl`、`qwen3-vl`)。新しいモデルは新しいOllamaを要求することがあるので、アップデートもしてほしい(`qwen3-vl`は0.12.7以降)。',
          },
          {
            q: 'Ollamaは画像を生成できるか?',
            a: '本ガイドのビジョンモデルは画像を読み取ってテキストで答えるもので、画像は作らない。Ollamaは2026年1月に[実験的な画像生成](https://ollama.com/blog/image-generation)を追加したが、[v0.32.6のリリースノート](https://github.com/ollama/ollama/releases/tag/v0.32.6)には一時的に削除したとある。利用を前提にする前に最新のリリースノートを確認してほしい。',
          },
          {
            q: 'Ollamaのビジョンモデルはツール呼び出しに対応するか?',
            a: '対応するものもある。Ollamaライブラリでは`qwen3-vl`、`qwen3.5`、`gemma4`、`mistral-small3.1`、`llama4`、`granite3.2-vision`に「tools」タグが付いている。`llava`と`llama3.2-vision`のページには付いていない。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'Ollamaは2023年12月以降、ビジョン対応モデルをローカルで動かすための本当にシンプルな手段を提供し続けており、2025年5月のマルチモーダルエンジン刷新によって、LLaVAのような従来からの選択肢と並んで、Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1といった新しいモデルファミリー向けにもその体験を最新に保っている。中核となるワークフロー——`ollama pull`の後、プロンプトに画像パスを入れて`ollama run`するか、ドキュメント化された`/api/generate`/`/api/chat`のHTTPエンドポイントを使う——は最初のv0.1.15リリース以来安定しており、これはこの上に何かを構築する人にとってOllamaの強みの一つだ。学習ツールではなく、最新のプロプライエタリなクラウドのマルチモーダル性能には及ばないが、プライベートに自己ホストし、画像処理の限界費用をゼロに抑えたい用途には、依然として最も実用的な入り口の一つであり続けている。特定のモデルを深く知りたい場合はPromptQuorumの[LLaVAレビュー](/ja/power-local-llm/llava-review)を、ローカルビジョンモデル全体からタスク別に選びたい場合は[ローカルビジョンモデル比較](/ja/power-local-llm/local-vision-models-llava-ollama-2026)を併せて参照してほしい。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollama on GitHub](https://github.com/ollama/ollama) — リポジトリの作成日、ライセンス、リリース履歴。',
          '[Ollama v0.1.15リリースノート](https://github.com/ollama/ollama/releases/tag/v0.1.15) — 2023年12月12日、マルチモーダル/LLaVA対応の最初の発表。',
          '[Ollamaのマルチモーダルモデル向け新エンジン](https://ollama.com/blog/multimodal-models) — 2025年5月のマルチモーダルエンジン刷新。Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1を対象。',
          '[Ollama APIドキュメント](https://github.com/ollama/ollama/blob/main/docs/api.md) — 画像に関する`/api/generate`と`/api/chat`のドキュメント化されたリクエスト/レスポンス形式。',
          '[Ollamaモデルライブラリ](https://ollama.com/library) — 本記事に掲載した全モデルの確認に使用したライブラリ本体。個別ページとして[llava](https://ollama.com/library/llava)、[llama3.2-vision](https://ollama.com/library/llama3.2-vision)、[qwen2.5vl](https://ollama.com/library/qwen2.5vl)、[qwen3-vl](https://ollama.com/library/qwen3-vl)、[gemma4](https://ollama.com/library/gemma4)、[qwen3.5](https://ollama.com/library/qwen3.5)、[qwen3.6](https://ollama.com/library/qwen3.6)、[qwen3.8](https://ollama.com/library/qwen3.8)、[qwen4](https://ollama.com/library/qwen4)、[glm-ocr](https://ollama.com/library/glm-ocr)、[minicpm-v](https://ollama.com/library/minicpm-v)、[moondream](https://ollama.com/library/moondream)、[granite3.2-vision](https://ollama.com/library/granite3.2-vision)、[gemma3](https://ollama.com/library/gemma3)、[llama4](https://ollama.com/library/llama4)、[mistral-small3.1](https://ollama.com/library/mistral-small3.1)を含む。',
          '[Ollamaの画像生成(実験的)](https://ollama.com/blog/image-generation) — 2026年1月の実験的な画像生成の発表。',
          '[v0.32.6リリースノート](https://github.com/ollama/ollama/releases/tag/v0.32.6) — 画像生成を一時的に削除した旨の記載。',
          '[Ollamaリリース一覧](https://github.com/ollama/ollama/releases) — リリース履歴。v0.40.22は2026年12月5日公開。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LLaVAレビュー(2026)](/ja/power-local-llm/llava-review) — LLaVA単体を深く掘り下げたレビュー。歴史やライセンスの注意点を含む。',
          '[ローカルビジョンモデル2026:LLaVA、Llama 3.2 Vision、Qwen3-VL & Ollamaマルチモーダルセットアップ](/ja/power-local-llm/local-vision-models-llava-ollama-2026) — 現在のローカルビジョンモデルをタスク別に幅広く比較。',
          '[Ollama最新バージョン2026:用途別おすすめモデル](/ja/local-llms/top-open-source-models-ollama) — ビジョン以外を含むOllamaの幅広いモデルカタログと、人気のテキストモデル。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollamaのビジョンモデル(2026):画像モデルをローカルで実際に動かす方法',
      description:
        'Ollamaビジョンモデル2026:Ollamaで画像対応モデルを動かす実践ガイド。実際のpull/runコマンド、base64画像を使う/api/generateのJSON形式、実際に掲載されているモデル一覧。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/ollama-vision-models-review',
      inLanguage: 'ja',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Ollama経由でビジョン対応モデルを動かす、または検討している開発者' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'Multimodal AI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ja/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ja/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Ollamaのビジョンモデル(2026)', item: 'https://www.promptquorum.com/ja/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-pt.webp',
    title: 'Modelos de Visão do Ollama: Como Realmente Rodar Modelos de Imagem Localmente',
    seoTitle: 'Modelos de Visão do Ollama: Guia Prático',
    intro:
      'O Ollama, o executor de modelos locais construído sobre o [llama.cpp](https://github.com/ggml-org/llama.cpp), adicionou suporte multimodal (entrada de imagem) na versão 0.1.15 em dezembro de 2023, e o reconstruiu como um mecanismo multimodal dedicado em maio de 2025. Este guia é uma referência prática e focada em realmente rodar modelos com capacidade de visão pelo Ollama hoje: quais modelos estão listados atualmente em sua [biblioteca](https://ollama.com/library), a sintaxe real de CLI e API HTTP para passar uma imagem, e orientações honestas sobre para que o Ollama não serve. Para um aprofundamento em um modelo específico, veja a [análise do LLaVA](/pt/power-local-llm/llava-review) do PromptQuorum; para uma comparação mais ampla entre todos os modelos de visão locais, independentemente do executor, veja o [guia de modelos de visão locais](/pt/power-local-llm/local-vision-models-llava-ollama-2026).',
    metaDescription:
      'Modelos de visão do Ollama 2026: o guia prático para rodar modelos com capacidade de imagem pelo Ollama. Comandos reais de pull/run, o formato JSON do /api/generate com imagens em base64, e quais modelos estão realmente listados.',
    twitterDescription:
      'Modelos de visão do Ollama 2026: um guia prático e focado para rodar modelos com capacidade de imagem pelo Ollama — comandos CLI reais, o formato JSON real de /api/generate e /api/chat para imagens, e quais modelos de visão estão atualmente na biblioteca do Ollama, verificados.',
    audience:
      'Desenvolvedores que já usam ou estão considerando o Ollama e querem uma referência prática e verificada especificamente para rodar modelos com capacidade de visão por ele, em vez de uma comparação abstrata de modelos de visão.',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Modelos de visão do Ollama',
    targetKeywords: [
      'melhor modelo de visão ollama',
      'ollama vision',
      'modelos de visão ollama',
      'ollama entrada de imagem',
      'ollama run llava',
      'ollama vision api',
      'ollama multimodal',
      'ollama pull modelo de visão',
      'lista de modelos de visão ollama',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**O Ollama oferece suporte para rodar modelos com capacidade de visão (multimodais) localmente, desde a versão 0.1.15 em dezembro de 2023.** No momento desta análise, a própria [biblioteca de modelos](https://ollama.com/library) do Ollama lista LLaVA (e suas variantes `llava-llama3`/`llava-phi3`/`bakllava`), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 e Mistral Small 3.1 como modelos com capacidade de visão. Baixe um com `ollama pull llava`, execute-o com `ollama run llava "describe this image: ./photo.jpg"`, ou chame-o programaticamente via `/api/generate` ou `/api/chat` com uma imagem codificada em base64 em um array `images`. Este guia cobre os comandos reais, o formato de API documentado e onde o Ollama é — e não é — a ferramenta certa. Para uma análise dedicada ao LLaVA especificamente, veja a [análise do LLaVA](/pt/power-local-llm/llava-review) do PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: 'Quais modelos de visão o Ollama suporta e como executo um?',
        answer:
          'No momento desta análise, a biblioteca do Ollama lista LLaVA (mais as variantes llava-llama3, llava-phi3 e bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B em diante), Gemma 4, Qwen3.5, Llama 4 e Mistral Small 3.1 como modelos com capacidade de visão que podem ser baixados diretamente. Execute `ollama pull <modelo>` e depois `ollama run <modelo> "describe this image: ./photo.jpg"` — basta referenciar o caminho do arquivo de imagem diretamente no texto do prompt; não existe uma flag `--image` separada. Para uso programático, envie um POST para `http://localhost:11434/api/generate` ou `/api/chat` com a imagem como string codificada em base64 em um array `images`, documentado no próprio `docs/api.md` do Ollama. O Ollama adicionou esse suporte multimodal na versão 0.1.15 (dezembro de 2023) e o reconstruiu como um mecanismo multimodal dedicado em maio de 2025 para modelos mais novos como Llama 4, Gemma 3, Qwen2.5-VL e Mistral Small 3.1. O Ollama é apenas para inferência — não consegue fazer fine-tuning ou treinar um modelo — e, por ser construído principalmente em torno de modelos de peso aberto, geralmente fica atrás da capacidade multimodal proprietária mais recente na nuvem.',
        bullets: [
          'Modelos com capacidade de visão verificados atualmente na biblioteca do Ollama: LLaVA, llava-llama3, llava-phi3, bakllava, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: `ollama pull <modelo>` e depois `ollama run <modelo> "describe this image: ./photo.jpg"` — referencie o caminho do arquivo diretamente no prompt.',
          'API HTTP: POST para `/api/generate` ou `/api/chat` com uma imagem codificada em base64 em um array `images`, conforme o próprio `docs/api.md` do Ollama.',
          'Suporte multimodal adicionado no Ollama v0.1.15 (dezembro de 2023); reconstruído como um mecanismo multimodal dedicado em maio de 2025.',
          'O Ollama é apenas para inferência: sem suporte a fine-tuning ou treinamento.',
          'Construído sobre o llama.cpp desde a origem do Ollama em meados de 2023; agora também suporta o MLX da Apple como backend alternativo em Apple Silicon.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Resposta Rápida', anchor: 'quick-answer' },
      { label: 'História: Ollama, llama.cpp e Suporte Multimodal', anchor: 'history' },
      { label: 'Quais Modelos de Visão Estão Realmente na Biblioteca do Ollama', anchor: 'available-models' },
      { label: 'Baixando e Executando um Modelo de Visão: Passo a Passo', anchor: 'install-walkthrough' },
      { label: 'Exemplos Reais de Uso: CLI e API HTTP', anchor: 'usage-examples' },
      { label: 'Orientação de VRAM e Hardware', anchor: 'vram-guidance' },
      { label: 'Para que o Ollama Não Serve', anchor: 'limitations' },
      { label: 'Alternativas ao Ollama para Modelos de Visão', anchor: 'alternatives' },
      { label: 'Perguntas Frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura Relacionada', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Ollama suporta rodar modelos com capacidade de visão (multimodais) localmente desde a versão 0.1.15 em dezembro de 2023, atualmente lista LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 e Mistral Small 3.1 em sua biblioteca, e suporta tanto uma CLI simples (referenciando o caminho de um arquivo de imagem no prompt) quanto uma API HTTP (imagens codificadas em base64 em um array JSON `images`).',
          },
          {
            type: 'plain-terms',
            text: 'O Ollama é a ferramenta que permite baixar e rodar modelos de IA no seu próprio computador com um único comando, e vários desses modelos também conseguem olhar para imagens e responder perguntas sobre elas — este guia mostra os comandos e chamadas de API reais para fazer isso.',
          },
        ],
        items: [
          'Suporte multimodal adicionado no Ollama v0.1.15 (12 de dezembro de 2023); reconstruído como um mecanismo multimodal dedicado em maio de 2025.',
          'Modelos com capacidade de visão verificados atualmente listados: LLaVA (mais llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: referencie o caminho do arquivo de imagem diretamente no texto do prompt de `ollama run` — sem flag separada.',
          'API HTTP: `/api/generate` e `/api/chat` aceitam uma imagem codificada em base64 em um array `images`, documentado no próprio `docs/api.md` do Ollama.',
          'O Ollama é apenas para inferência: ele executa modelos, não faz fine-tuning nem os treina.',
          'Construído sobre o llama.cpp desde a origem do Ollama em meados de 2023 (repositório GitHub criado em 26 de junho de 2023, licenciado sob MIT); agora também suporta o MLX da Apple como backend alternativo em Apple Silicon.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A lista de modelos acima reflete o que o PromptQuorum confirmou ao vivo em ollama.com/library no momento desta análise. A biblioteca do Ollama muda; verifique a listagem atual de um modelo antes de depender dela — veja a seção Fontes para as URLs exatas da biblioteca verificadas.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'História: Ollama, llama.cpp e Suporte Multimodal',
        content: [
          '**O [repositório GitHub](https://github.com/ollama/ollama) do Ollama foi criado em 26 de junho de 2023** e é licenciado sob MIT. Ele envolve o [llama.cpp](https://github.com/ggml-org/llama.cpp), o mecanismo de inferência em C/C++ para modelos no formato GGUF, com uma interface de linha de comando ao estilo Docker e uma API HTTP local — a proposta de valor central é que `ollama run llama3` baixa e executa um modelo sem que o usuário precise gerenciar dependências, drivers de GPU ou o próprio mecanismo de inferência diretamente.',
          '**O suporte multimodal (entrada de imagem) foi adicionado no [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15), lançado em 12 de dezembro de 2023**, junto com o LLaVA como primeiro modelo de visão suportado. As notas de lançamento descrevem executar `ollama run llava` e depois digitar o caminho de um arquivo de imagem diretamente no prompt interativo, além de um novo parâmetro `images` adicionado ao endpoint HTTP `/api/generate`, aceitando imagens PNG ou JPEG codificadas em base64 de até 100MB.',
          '**O Ollama reconstruiu o suporte multimodal como um mecanismo multimodal dedicado por volta de maio de 2025**, segundo o próprio blog do Ollama, adicionando suporte de visão de primeira classe para famílias de modelos mais novas, incluindo Llama 4, Gemma 3, Qwen2.5-VL e Mistral Small 3.1 — com tratamento por modelo de resolução de imagem, metadados posicionais e mecanismos de atenção, em vez da abordagem mais genérica usada na integração original do LLaVA.',
          '**O Ollama roda principalmente no backend llama.cpp e, separadamente, suporta o framework MLX da Apple** como backend alternativo em hardware Apple Silicon, que alguns modelos multimodais mais novos podem usar para melhor desempenho no Mac.',
        ],
        faqs: [
          {
            q: 'Quando o Ollama adicionou suporte a modelos de visão?',
            a: 'O Ollama adicionou suporte multimodal (entrada de imagem) na versão 0.1.15, lançada em 12 de dezembro de 2023, com o LLaVA como primeiro modelo de visão suportado. Ele reconstruiu isso como um mecanismo multimodal dedicado por volta de maio de 2025 para famílias de modelos mais novas, como Llama 4, Gemma 3, Qwen2.5-VL e Mistral Small 3.1.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Quais Modelos de Visão Estão Realmente na Biblioteca do Ollama',
        content: [
          'O PromptQuorum verificou cada um dos modelos a seguir ao vivo em [ollama.com/library](https://ollama.com/library) no momento desta análise — esta lista reflete o que é realmente possível baixar hoje, não um levantamento geral de modelos de visão-linguagem que podem ou não estar empacotados para o Ollama.',
        ],
        itemHeadings: true,
        columns: ['Modelo', 'Criador', 'Notas'],
        rows: [
          {
            'Modelo': '[llava](https://ollama.com/library/llava)',
            'Criador': 'UW-Madison / Microsoft Research / Columbia (pesquisa)',
            'Notas': '7B/13B/34B; veja a [análise dedicada ao LLaVA](/pt/power-local-llm/llava-review) do PromptQuorum',
          },
          {
            'Modelo': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            'Criador': 'Variantes da comunidade',
            'Notas': 'Modelos de arquitetura LLaVA ajustados sobre diferentes LLMs base',
          },
          {
            'Modelo': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            'Criador': 'Meta',
            'Notas': 'Tamanhos 11B e 90B; forte em Q&A de imagem geral',
          },
          {
            'Modelo': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            'Criador': 'Alibaba (equipe Qwen)',
            'Notas': '3B/7B/32B/72B; forte OCR e compreensão de documentos',
          },
          {
            'Modelo': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            'Criador': 'Alibaba (equipe Qwen)',
            'Notas': '2B-235B; mais recente que o qwen2.5vl, até 256K de contexto, voltado a tarefas de OCR e agente visual',
          },
          {
            'Modelo': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            'Criador': 'OpenBMB',
            'Notas': '~8B, ~5,5 GB; forte OCR de documentos com baixo VRAM, suporte a múltiplas imagens',
          },
          {
            'Modelo': '[moondream](https://ollama.com/library/moondream)',
            'Criador': 'Independente (Vikhyat K.)',
            'Notas': '1,8B, ~1,7 GB; uma opção pequena, para uso leve/em edge',
          },
          {
            'Modelo': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            'Criador': 'IBM',
            'Notas': '~2,4 GB; ajustado para análise visual de documentos — tabelas, gráficos, infográficos',
          },
          {
            'Modelo': '[gemma3](https://ollama.com/library/gemma3)',
            'Criador': 'Google',
            'Notas': 'Tamanhos 4B/12B/27B são multimodais (270M e 1B são apenas texto)',
          },
          {
            'Modelo': '[llama4](https://ollama.com/library/llama4)',
            'Criador': 'Meta',
            'Notas': 'Mixture-of-experts, nativamente multimodal; download grande (67 GB+)',
          },
          {
            'Modelo': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            'Criador': 'Mistral AI',
            'Notas': '24B, ~15 GB; licenciado sob Apache-2.0, visão mais texto',
          },
          {
            'Modelo': '[gemma4](https://ollama.com/library/gemma4)',
            'Criador': 'Google',
            'Notas': 'E2B a 31B; entrada de texto, imagem e áudio; tags tools e thinking',
          },
          {
            'Modelo': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            'Criador': 'Alibaba (Qwen)',
            'Notas': '0.8B a 122B; entrada de imagem, contexto de 256K; tags tools e thinking',
          },
          {
            'Modelo': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            'Criador': 'Alibaba (Qwen)',
            'Notas': 'Versões Qwen mais novas com entrada de imagem; downloads padrão de cerca de 18-37 GB',
          },
          {
            'Modelo': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            'Criador': 'Z.ai',
            'Notas': 'Cerca de 2.7 GB; um modelo de OCR para documentos complexos',
          },
        ],
        note: 'A biblioteca do Ollama muda rápido, e o [filtro de visão](https://ollama.com/search?c=vision) lista muito mais modelos do que esta tabela. O `qwen3-vl` exige o Ollama 0.12.7 ou mais recente e vai de 2B (1.9 GB) a 235B (143 GB). Não foi confirmada uma página própria para `llava-next`. Verifique `ollama.com/library/<nome>` antes de depender de um nome de modelo: esta tabela é um retrato do momento, não um feed ao vivo.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Baixando e Executando um Modelo de Visão: Passo a Passo',
        content: 'Este passo a passo usa o LLaVA como exemplo, mas os mesmos passos se aplicam a qualquer modelo da tabela acima.',
        numberedItems: [
          {
            title: 'Instale o Ollama.',
            whyItMatters: 'Baixe o [Ollama](https://ollama.com) para macOS, Linux ou Windows. A instalação é um instalador/pacote padrão.',
          },
          {
            title: 'Baixe um modelo de visão.',
            whyItMatters: 'Execute `ollama pull llava` (ou `ollama pull qwen2.5vl`, `ollama pull minicpm-v`, etc.) — isso baixa os pesos do modelo, com tamanhos que vão de menos de 2 GB (Moondream) a dezenas de gigabytes (Llama 4).',
          },
          {
            title: 'Execute-o com uma imagem referenciada no prompt.',
            whyItMatters: 'Execute `ollama run llava "describe this image: ./photo.jpg"`. O Ollama detecta o caminho de arquivo `.jpg`/`.png` no texto do prompt e anexa a imagem automaticamente — esse padrão funciona desde a v0.1.15 em dezembro de 2023.',
          },
          {
            title: 'Ou chame a API HTTP diretamente.',
            whyItMatters: 'Envie um POST para `http://localhost:11434/api/generate` ou `/api/chat` com a imagem codificada em base64 em um array `images` — o formato JSON exato está documentado no [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) do próprio Ollama, e mostrado na seção de Exemplos de Uso abaixo.',
          },
          {
            title: '(Opcional) Use as bibliotecas de cliente oficiais.',
            whyItMatters: 'As bibliotecas oficiais `ollama` para Python e JavaScript aceitam um caminho de arquivo de imagem diretamente e cuidam da codificação base64 para você, evitando codificação manual em scripts.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemplos Reais de Uso: CLI e API HTTP',
        content: [
          'Estes exemplos vêm diretamente da própria documentação do Ollama e de formatos de requisição/resposta verificados — não é sintaxe inventada.',
        ],
        codeBlock: `# Baixar e executar via CLI — referencie o caminho da imagem diretamente no prompt
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- API HTTP: /api/generate (documentado no docs/api.md do Ollama) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# --- API HTTP: /api/chat (múltiplos turnos, também documentado no docs/api.md) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python: biblioteca oficial ollama (trata a codificação base64 para você) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: API HTTP bruta com codificação base64 manual ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: 'Os nomes exatos dos campos JSON (`images` como uma lista de strings em base64, `stream`, `prompt` versus `messages`) estão documentados no [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) do Ollama — verifique a versão atual desse arquivo antes de programar uma integração de produção, já que a API pode evoluir entre versões.',
        items: [
          '**Não existe uma flag de imagem separada na CLI.** O Ollama detecta um caminho de arquivo `.jpg`/`.png`/similar dentro do próprio texto do prompt e o anexa automaticamente.',
          '**`/api/generate` usa `prompt`; `/api/chat` usa `messages`.** Ambos aceitam um array `images` de strings codificadas em base64; `/api/chat` suporta conversas de múltiplos turnos com imagens anexadas a mensagens individuais.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'Orientação de VRAM e Hardware',
        content: [
          'As próprias páginas da biblioteca de modelos do Ollama listam o tamanho de download de cada modelo, o que é uma boa aproximação da VRAM ou RAM que um modelo quantizado precisa para rodar — o PromptQuorum não encontrou uma tabela de VRAM autoritativa publicada separadamente pelo Ollama além desses tamanhos de download por modelo.',
        ],
        columns: ['Modelo', 'Tamanho aprox.', 'Mínimo prático'],
        rows: [
          { 'Modelo': 'Moondream', 'Tamanho aprox.': '~1,7 GB', 'Mínimo prático': '4 GB de VRAM / roda em hardware modesto' },
          { 'Modelo': 'Granite 3.2 Vision', 'Tamanho aprox.': '~2,4 GB', 'Mínimo prático': '4-6 GB de VRAM' },
          { 'Modelo': 'LLaVA 7B / MiniCPM-V', 'Tamanho aprox.': '~4,7-5,5 GB', 'Mínimo prático': '6-8 GB de VRAM' },
          { 'Modelo': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', 'Tamanho aprox.': '~6-8 GB', 'Mínimo prático': '8-10 GB de VRAM' },
          { 'Modelo': 'Mistral Small 3.1', 'Tamanho aprox.': '~15 GB', 'Mínimo prático': '16-24 GB de VRAM' },
          { 'Modelo': 'LLaVA 34B / Qwen2.5-VL 32B', 'Tamanho aprox.': '~20-21 GB', 'Mínimo prático': '24 GB+ de VRAM' },
          { 'Modelo': 'Llama 3.2 Vision 90B / Llama 4', 'Tamanho aprox.': '~55-67 GB+', 'Mínimo prático': 'Múltiplas GPUs ou Apple Silicon com muita memória' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estes são tamanhos de download aproximados, não benchmarks de VRAM medidos — o PromptQuorum não realizou seus próprios testes de hardware para este artigo. Um modelo pode rodar apenas na CPU, muito mais lentamente, se não couber na VRAM disponível; a margem de VRAM realmente utilizável também depende do tamanho do contexto e do batch.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para que o Ollama Não Serve',
        content: [
          'O Ollama é uma forma sólida e ativamente desenvolvida de rodar modelos com capacidade de visão localmente, mas é a ferramenta errada para as seguintes situações:',
        ],
        items: [
          '**Fazer fine-tuning ou treinar um modelo.** O Ollama é apenas para inferência — ele executa pesos de modelos já treinados, não oferece um pipeline de treinamento ou fine-tuning. Se você precisa fazer fine-tuning de um modelo de visão-linguagem com seus próprios dados, precisa de outro conjunto de ferramentas (como os próprios scripts de treinamento do repositório original do LLaVA, ou um framework como o Hugging Face Transformers).',
          '**Capacidade multimodal proprietária de última geração.** A biblioteca do Ollama é construída em torno de modelos de peso aberto. No momento desta análise, as APIs de visão em nuvem do GPT, Claude e Gemini geralmente lideram em relação aos modelos locais abertos em compreensão de cenas complexas, reconhecimento de caligrafia e imagens ambíguas — o Ollama é a ferramenta certa para uso privado e autogerenciado a custo marginal zero por imagem, não para igualar o estado da arte absoluto.',
          '**Extração numérica precisa de gráficos e tabelas.** Isso é uma limitação dos próprios modelos de visão-linguagem subjacentes, não específica do Ollama como executor — sempre verifique quaisquer números extraídos em relação aos dados de origem, independentemente do modelo ou executor usado.',
          '**Uma resposta unificada única para "qual modelo é o melhor".** O modelo de visão certo via Ollama depende da tarefa: Qwen2.5-VL para trabalho intenso em OCR de documentos, MiniCPM-V para OCR com menos VRAM, Llama 3.2 Vision para Q&A geral de imagens, Moondream para um consumo baixo. Veja a [comparação de modelos de visão locais](/pt/power-local-llm/local-vision-models-llava-ollama-2026) do PromptQuorum para orientação tarefa por tarefa.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas ao Ollama para Modelos de Visão',
        itemHeadings: true,
        columns: ['Ferramenta', 'Melhor uso', 'Licença'],
        rows: [
          {
            'Ferramenta': '[LM Studio](https://lmstudio.ai)',
            'Melhor uso': 'Executor de modelos locais focado em GUI; confirmado suporte a modelos com capacidade de visão com anexo de imagem em sua interface de chat',
            'Licença': 'Gratuito, aplicação proprietária',
          },
          {
            'Ferramenta': '[llama.cpp](https://github.com/ggml-org/llama.cpp) diretamente',
            'Melhor uso': 'Controle de baixo nível máximo sobre a inferência, incluindo suporte multimodal (estilo llama.cpp mtmd), sem a camada de wrapper do Ollama',
            'Licença': 'MIT',
          },
          {
            'Ferramenta': '[Repositório próprio do LLaVA](https://github.com/haotian-liu/LLaVA)',
            'Melhor uso': 'Controle de nível de pesquisa, scripts de treinamento/fine-tuning — veja a [análise do LLaVA](/pt/power-local-llm/llava-review) do PromptQuorum',
            'Licença': 'Apache-2.0 (código); depende do modelo base para os checkpoints',
          },
          {
            'Ferramenta': 'MLC-LLM / MLC Chat',
            'Melhor uso': 'Implantação de LLM no dispositivo em múltiplas plataformas; o PromptQuorum não encontrou suporte confirmado e oficialmente documentado a modelos de visão-linguagem (VLM) no momento desta análise — verifique o status atual antes de depender dele para tarefas de visão',
            'Licença': 'Apache-2.0',
          },
          {
            'Ferramenta': 'APIs de VLM em nuvem (GPT, Claude, visão do Gemini)',
            'Melhor uso': 'A maior capacidade multimodal disponível, sem necessidade de hardware ou configuração local',
            'Licença': 'Proprietária (API paga)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O Ollama suporta modelos de visão?',
            a: 'Sim. O Ollama adicionou suporte multimodal (entrada de imagem) na versão 0.1.15, lançada em 12 de dezembro de 2023, e o reconstruiu como um mecanismo multimodal dedicado por volta de maio de 2025. No momento desta análise, sua biblioteca lista LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4 e Mistral Small 3.1 como modelos com capacidade de visão.',
          },
          {
            q: 'Como passo uma imagem para um modelo no Ollama?',
            a: 'Pela CLI, referencie o caminho do arquivo da imagem diretamente no texto do prompt: `ollama run llava "describe this image: ./photo.jpg"`. Não existe uma flag `--image` separada. Programaticamente, envie um POST para `/api/generate` ou `/api/chat` com a imagem codificada em base64 em um array `images`, conforme o docs/api.md do próprio Ollama.',
          },
          {
            q: 'Qual é o formato JSON exato para enviar uma imagem para a API do Ollama?',
            a: 'Para `/api/generate`: `{"model": "llava", "prompt": "...", "images": ["<base64 string>"]}`. Para `/api/chat`: `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<base64 string>"]}]}`. Ambos estão documentados no repositório GitHub do Ollama, em `docs/api.md`.',
          },
          {
            q: 'Quais modelos de visão estão atualmente disponíveis na biblioteca do Ollama?',
            a: 'Conforme verificado para esta análise: LLaVA (mais as variantes llava-llama3, llava-phi3, bakllava), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3 (4B em diante), Gemma 4, Qwen3.5, Llama 4 e Mistral Small 3.1. Verifique diretamente em ollama.com/library, já que esta lista pode mudar.',
          },
          {
            q: 'O Ollama consegue fazer fine-tuning de um modelo de visão?',
            a: 'Não. O Ollama é apenas para inferência — ele executa pesos de modelos já treinados, mas não oferece um pipeline de treinamento ou fine-tuning. Fazer fine-tuning exige outro conjunto de ferramentas, como os próprios scripts de treinamento do modelo original ou um framework como o Hugging Face Transformers.',
          },
          {
            q: 'O Ollama é construído sobre o llama.cpp?',
            a: 'Sim. O Ollama envolve o llama.cpp, o mecanismo de inferência em C/C++ para modelos no formato GGUF, com uma interface de linha de comando mais simples e uma API HTTP. O repositório GitHub do Ollama foi criado em 26 de junho de 2023. Ele também suporta o framework MLX da Apple como backend alternativo em Apple Silicon.',
          },
          {
            q: 'Como o Ollama se compara a APIs de visão em nuvem como GPT ou Gemini?',
            a: 'O Ollama executa modelos localmente a custo marginal zero por requisição e processa as imagens por padrão no seu próprio dispositivo, mas sua biblioteca é construída em torno de modelos de peso aberto, que geralmente ficam atrás das APIs de visão em nuvem proprietárias em compreensão de cenas complexas, caligrafia e imagens ambíguas. Escolha o Ollama para privacidade, controle de custo em volume e uso offline; escolha uma API em nuvem para a maior capacidade disponível.',
          },
          {
            q: 'O que significa VLM e o Ollama roda VLMs?',
            a: 'VLM significa modelo de visão e linguagem: um modelo que aceita imagem e texto, diferente de um LLM apenas de texto. “Modelo de visão do Ollama” e “VLM do Ollama” são a mesma coisa: cada modelo da tabela acima é um VLM que você pode baixar e rodar pelo Ollama.',
          },
          {
            q: 'Qual é o melhor modelo de visão do Ollama?',
            a: 'Depende da tarefa e da sua memória. Pelo tamanho do download e pela descrição na biblioteca: o Moondream (cerca de 1.7 GB) é uma opção leve, `qwen2.5vl`, `qwen3-vl` e `glm-ocr` são voltados a documentos e OCR, e `gemma4` ou `qwen3.5` são opções multimodais gerais mais novas. Para um Llama multimodal, baixe `llama3.2-vision` ou `llama4`. A PromptQuorum não comparou esses modelos em benchmarks, então teste com suas próprias imagens.',
          },
          {
            q: 'Por que o Ollama mostra “pull model manifest: file does not exist”?',
            a: 'O erro geralmente indica que não existe na biblioteca do Ollama um modelo ou tag com esse nome exato. Confira a grafia em `ollama.com/library/<nome>`, por exemplo `llama3.2-vision`, `qwen2.5vl` e `qwen3-vl`. Atualize também o Ollama, pois modelos novos podem exigir uma versão recente (o `qwen3-vl` precisa da 0.12.7 ou superior).',
          },
          {
            q: 'O Ollama gera imagens?',
            a: 'Os modelos de visão deste guia leem imagens e respondem em texto; eles não criam imagens. O Ollama adicionou [geração de imagens experimental](https://ollama.com/blog/image-generation) em janeiro de 2026, e as [notas da versão v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) dizem que ela foi removida temporariamente. Confira as notas atuais antes de contar com o recurso.',
          },
          {
            q: 'Os modelos de visão do Ollama aceitam chamada de ferramentas?',
            a: 'Alguns sim. A biblioteca do Ollama marca `qwen3-vl`, `qwen3.5`, `gemma4`, `mistral-small3.1`, `llama4` e `granite3.2-vision` com a tag “tools”. As páginas de `llava` e `llama3.2-vision` não têm essa tag.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Ollama oferece um caminho genuinamente simples para rodar modelos com capacidade de visão localmente desde dezembro de 2023, e sua reconstrução do mecanismo multimodal em maio de 2025 manteve essa experiência atualizada para famílias de modelos mais novas, como Llama 4, Gemma 3, Qwen2.5-VL e Mistral Small 3.1, ao lado de opções consolidadas como o LLaVA. O fluxo de trabalho principal — `ollama pull`, depois `ollama run` com um caminho de imagem no prompt, ou os endpoints HTTP documentados `/api/generate`/`/api/chat` — permanece estável desde o lançamento original da v0.1.15, o que já é, em si, um ponto a favor do Ollama para quem constrói sobre ele. Não é uma ferramenta de treinamento, e não vai igualar a capacidade multimodal proprietária em nuvem mais recente, mas para compreensão de imagens privada, autogerenciada e a custo marginal zero, continua sendo uma das portas de entrada mais práticas disponíveis. Combine este guia com a [análise do LLaVA](/pt/power-local-llm/llava-review) do PromptQuorum para aprofundamento em um modelo específico, ou a [comparação de modelos de visão locais](/pt/power-local-llm/local-vision-models-llava-ollama-2026) para escolha de modelo tarefa por tarefa em todo o cenário de modelos de visão locais.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Ollama no GitHub](https://github.com/ollama/ollama) — data de criação do repositório, licença e histórico de versões.',
          '[Notas de lançamento do Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15) — o anúncio original de suporte multimodal/LLaVA, 12 de dezembro de 2023.',
          '[Novo mecanismo do Ollama para modelos multimodais](https://ollama.com/blog/multimodal-models) — a reconstrução do mecanismo multimodal de maio de 2025, cobrindo Llama 4, Gemma 3, Qwen2.5-VL e Mistral Small 3.1.',
          '[Documentação da API do Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — o formato documentado de requisição/resposta de `/api/generate` e `/api/chat` para imagens.',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library) — a biblioteca ao vivo usada para verificar cada modelo listado neste artigo, incluindo páginas individuais para [llava](https://ollama.com/library/llava), [llama3.2-vision](https://ollama.com/library/llama3.2-vision), [qwen2.5vl](https://ollama.com/library/qwen2.5vl), [qwen3-vl](https://ollama.com/library/qwen3-vl), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [qwen3.6](https://ollama.com/library/qwen3.6), [qwen3.8](https://ollama.com/library/qwen3.8), [qwen4](https://ollama.com/library/qwen4), [glm-ocr](https://ollama.com/library/glm-ocr), [minicpm-v](https://ollama.com/library/minicpm-v), [moondream](https://ollama.com/library/moondream), [granite3.2-vision](https://ollama.com/library/granite3.2-vision), [gemma3](https://ollama.com/library/gemma3), [llama4](https://ollama.com/library/llama4) e [mistral-small3.1](https://ollama.com/library/mistral-small3.1).',
          '[Geração de imagens no Ollama (experimental)](https://ollama.com/blog/image-generation) — o anúncio de janeiro de 2026 da geração de imagens experimental.',
          '[Notas da versão v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) — informam que a geração de imagens foi removida temporariamente.',
          '[Versões do Ollama](https://github.com/ollama/ollama/releases) — histórico de versões; a v0.40.22 foi publicada em 5 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura Relacionada',
        items: [
          '[Análise do LLaVA (2026)](/pt/power-local-llm/llava-review) — um aprofundamento dedicado ao LLaVA especificamente, incluindo sua história e nuances de licenciamento.',
          '[Modelos de Visão Locais 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Configuração Multimodal do Ollama](/pt/power-local-llm/local-vision-models-llava-ollama-2026) — uma comparação mais ampla, tarefa por tarefa, entre os modelos de visão locais atuais.',
          '[Versão Mais Recente do Ollama 2026: Melhores Modelos por Caso de Uso](/pt/local-llms/top-open-source-models-ollama) — o catálogo mais amplo de modelos do Ollama além da visão, incluindo quais modelos de texto são mais populares.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Modelos de Visão do Ollama (2026): Como Realmente Rodar Modelos de Imagem Localmente',
      description:
        'Modelos de visão do Ollama 2026: o guia prático para rodar modelos com capacidade de imagem pelo Ollama. Comandos reais de pull/run, o formato JSON do /api/generate com imagens em base64, e quais modelos estão realmente listados.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/ollama-vision-models-review',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desenvolvedores que rodam ou consideram modelos com capacidade de visão pelo Ollama' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'Multimodal AI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/pt/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/pt/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Modelos de Visão do Ollama (2026)', item: 'https://www.promptquorum.com/pt/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-ar.webp',
    title: 'نماذج الرؤية في Ollama: كيف تُشغّل نماذج الصور محليًا فعليًا',
    seoTitle: 'نماذج رؤية Ollama: دليل عملي للتشغيل',
    intro:
      'أضاف Ollama، مُشغّل النماذج المحلي المبني فوق [llama.cpp](https://github.com/ggml-org/llama.cpp)، دعم الوسائط المتعددة (إدخال الصور) في الإصدار 0.1.15 في ديسمبر 2023، وأعاد بناءه ليصبح محرك وسائط متعددة مخصصًا في مايو 2025. هذا الدليل مرجع عملي ومركّز لتشغيل النماذج القادرة على الرؤية عبر Ollama اليوم فعليًا: ما هي النماذج المدرجة حاليًا في [مكتبته](https://ollama.com/library)، وصيغة سطر الأوامر وواجهة HTTP API الفعلية لتمرير صورة، وإرشادات صريحة حول ما لا يصلح له Ollama. للاطلاع بعمق على نموذج محدد، راجع [مراجعة LLaVA](/ar/power-local-llm/llava-review) من PromptQuorum؛ ولمقارنة أوسع بين جميع نماذج الرؤية المحلية بغض النظر عن المُشغّل، راجع [دليل نماذج الرؤية المحلية](/ar/power-local-llm/local-vision-models-llava-ollama-2026).',
    metaDescription:
      'نماذج رؤية Ollama 2026: الدليل العملي لتشغيل النماذج القادرة على معالجة الصور عبر Ollama. أوامر pull/run فعلية، وصيغة JSON الخاصة بـ /api/generate باستخدام صور base64، والنماذج المدرجة فعليًا.',
    twitterDescription:
      'نماذج رؤية Ollama 2026: دليل عملي ومركّز لتشغيل النماذج القادرة على معالجة الصور عبر Ollama — أوامر سطر أوامر فعلية، وصيغة JSON الفعلية لـ /api/generate و/api/chat للصور، ونماذج الرؤية المدرجة حاليًا في مكتبة Ollama، تم التحقق منها.',
    audience:
      'المطورون الذين يستخدمون Ollama بالفعل أو يفكرون في استخدامه ويريدون مرجعًا عمليًا موثقًا لتشغيل النماذج القادرة على الرؤية عبره تحديدًا، بدلًا من مقارنة مجردة لنماذج الرؤية.',
    readTime: '12 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'نماذج رؤية Ollama',
    targetKeywords: [
      'llama متعدد الوسائط',
      'استدعاء أداة ollama',
      'نماذج رؤية ollama',
      'ollama إدخال الصور',
      'ollama run llava',
      'ollama vision api',
      'ollama متعدد الوسائط',
      'ollama pull نموذج رؤية',
      'قائمة نماذج رؤية ollama',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**يدعم Ollama تشغيل النماذج القادرة على الرؤية (متعددة الوسائط) محليًا، وذلك منذ الإصدار 0.1.15 في ديسمبر 2023.** حتى وقت هذه المراجعة، تُدرج [مكتبة نماذج](https://ollama.com/library) Ollama نفسها LLaVA (وأشكاله `llava-llama3`/`llava-phi3`/`bakllava`)، وLlama 3.2 Vision، وQwen2.5-VL، وQwen3-VL، وMiniCPM-V، وMoondream، وGranite 3.2 Vision، وGemma 3، وGemma 4، وQwen3.5، وLlama 4، وMistral Small 3.1 بوصفها نماذج قادرة على الرؤية. نزّل أحدها عبر `ollama pull llava`، وشغّله عبر `ollama run llava "describe this image: ./photo.jpg"`، أو استدعه برمجيًا عبر `/api/generate` أو `/api/chat` مع صورة مُرمّزة بـ base64 ضمن مصفوفة `images`. يغطي هذا الدليل الأوامر الفعلية، وصيغة API الموثقة، وأين يكون Ollama الأداة الصحيحة وأين لا يكون — للاطلاع على مراجعة مخصصة لـ LLaVA تحديدًا، راجع [مراجعة LLaVA](/ar/power-local-llm/llava-review) من PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: 'ما نماذج الرؤية التي يدعمها Ollama وكيف أُشغّل واحدًا منها؟',
        answer:
          'حتى وقت هذه المراجعة، تُدرج مكتبة Ollama LLaVA (بالإضافة إلى أشكال llava-llama3 وllava-phi3 وbakllava)، وLlama 3.2 Vision، وQwen2.5-VL، وQwen3-VL، وMiniCPM-V، وMoondream، وGranite 3.2 Vision، وGemma 3 (4B فأكبر)، وGemma 4، وQwen3.5، وLlama 4، وMistral Small 3.1 بوصفها نماذج قادرة على الرؤية يمكن تنزيلها مباشرة. شغّل `ollama pull <النموذج>` ثم `ollama run <النموذج> "describe this image: ./photo.jpg"` — تكفي الإشارة إلى مسار ملف الصورة مباشرة داخل نص الطلب؛ لا توجد راية `--image` منفصلة. للاستخدام البرمجي، أرسل طلب POST إلى `http://localhost:11434/api/generate` أو `/api/chat` مع الصورة كسلسلة مُرمّزة بـ base64 ضمن مصفوفة `images`، كما هو موثق في `docs/api.md` الخاص بـ Ollama نفسه. أضاف Ollama هذا الدعم متعدد الوسائط في الإصدار 0.1.15 (ديسمبر 2023) وأعاد بناءه ليصبح محرك وسائط متعددة مخصصًا في مايو 2025 لنماذج أحدث مثل Llama 4 وGemma 3 وQwen2.5-VL وMistral Small 3.1. وOllama مخصص للاستدلال فقط — لا يمكنه ضبط نموذج دقيقًا (fine-tuning) أو تدريبه — ولأنه مبني بشكل أساسي حول نماذج مفتوحة الأوزان، فسيتخلف عمومًا عن أحدث القدرات السحابية الاحتكارية متعددة الوسائط.',
        bullets: [
          'نماذج قادرة على الرؤية تم التحقق منها حاليًا في مكتبة Ollama: LLaVA، وllava-llama3، وllava-phi3، وbakllava، وLlama 3.2 Vision، وQwen2.5-VL، وQwen3-VL، وMiniCPM-V، وMoondream، وGranite 3.2 Vision، وGemma 3، وGemma 4، وQwen3.5، وLlama 4، وMistral Small 3.1.',
          'سطر الأوامر: `ollama pull <النموذج>` ثم `ollama run <النموذج> "describe this image: ./photo.jpg"` — أشِر إلى مسار الملف مباشرة داخل الطلب.',
          'واجهة HTTP: أرسل POST إلى `/api/generate` أو `/api/chat` مع صورة مُرمّزة بـ base64 ضمن مصفوفة `images`، وفق `docs/api.md` الخاص بـ Ollama نفسه.',
          'أُضيف دعم الوسائط المتعددة في Ollama v0.1.15 (ديسمبر 2023)؛ وأُعيد بناؤه ليصبح محرك وسائط متعددة مخصصًا في مايو 2025.',
          'Ollama مخصص للاستدلال فقط: لا يدعم الضبط الدقيق أو التدريب.',
          'مبني على llama.cpp منذ نشأة Ollama في منتصف 2023؛ ويدعم الآن أيضًا إطار MLX من Apple كخلفية بديلة على شرائح Apple Silicon.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'التاريخ: Ollama وllama.cpp ودعم الوسائط المتعددة', anchor: 'history' },
      { label: 'نماذج الرؤية الموجودة فعليًا في مكتبة Ollama', anchor: 'available-models' },
      { label: 'تنزيل نموذج رؤية وتشغيله: خطوة بخطوة', anchor: 'install-walkthrough' },
      { label: 'أمثلة استخدام حقيقية: سطر الأوامر وHTTP API', anchor: 'usage-examples' },
      { label: 'إرشادات VRAM والعتاد', anchor: 'vram-guidance' },
      { label: 'ما لا يصلح له Ollama', anchor: 'limitations' },
      { label: 'بدائل Ollama لنماذج الرؤية', anchor: 'alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يدعم Ollama تشغيل النماذج القادرة على الرؤية (متعددة الوسائط) محليًا منذ الإصدار 0.1.15 في ديسمبر 2023، ويُدرج حاليًا LLaVA وLlama 3.2 Vision وQwen2.5-VL وQwen3-VL وMiniCPM-V وMoondream وGranite 3.2 Vision وGemma 3 وGemma 4 وQwen3.5 وLlama 4 وMistral Small 3.1 في مكتبته، ويدعم كلًا من سطر أوامر بسيط (الإشارة إلى مسار ملف صورة في الطلب) وواجهة HTTP API (صور مُرمّزة بـ base64 ضمن مصفوفة `images` بصيغة JSON).',
          },
          {
            type: 'plain-terms',
            text: 'Ollama هو الأداة التي تتيح لك تنزيل نماذج الذكاء الاصطناعي وتشغيلها على جهازك الخاص بأمر واحد، وبإمكان عدد من هذه النماذج أيضًا النظر إلى الصور والإجابة عن أسئلة بشأنها — يوضح هذا الدليل الأوامر واستدعاءات API الفعلية للقيام بذلك.',
          },
        ],
        items: [
          'أُضيف دعم الوسائط المتعددة في Ollama v0.1.15 (12 ديسمبر 2023)؛ وأُعيد بناؤه ليصبح محرك وسائط متعددة مخصصًا في مايو 2025.',
          'نماذج قادرة على الرؤية تم التحقق منها ومدرجة حاليًا: LLaVA (بالإضافة إلى llava-llama3 وllava-phi3 وbakllava)، وLlama 3.2 Vision، وQwen2.5-VL، وQwen3-VL، وMiniCPM-V، وMoondream، وGranite 3.2 Vision، وGemma 3، وGemma 4، وQwen3.5، وLlama 4، وMistral Small 3.1.',
          'سطر الأوامر: أشِر إلى مسار ملف الصورة مباشرة داخل نص طلب `ollama run` — لا توجد راية منفصلة.',
          'واجهة HTTP: تقبل `/api/generate` و`/api/chat` صورة مُرمّزة بـ base64 ضمن مصفوفة `images`، موثقة في `docs/api.md` الخاص بـ Ollama نفسه.',
          'Ollama مخصص للاستدلال فقط: يُشغّل النماذج، ولا يضبطها دقيقًا ولا يدربها.',
          'مبني على llama.cpp منذ نشأة Ollama في منتصف 2023 (أُنشئ مستودع GitHub في 26 يونيو 2023، برخصة MIT)؛ ويدعم الآن أيضًا إطار MLX من Apple كخلفية بديلة على شرائح Apple Silicon.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعكس قائمة النماذج أعلاه ما أكّده PromptQuorum مباشرة على ollama.com/library وقت إعداد هذه المراجعة. تتغير مكتبة Ollama؛ تحقق من الإدراج الحالي لأي نموذج قبل الاعتماد عليه — راجع قسم المصادر للاطلاع على روابط المكتبة الدقيقة التي تم فحصها.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'التاريخ: Ollama وllama.cpp ودعم الوسائط المتعددة',
        content: [
          '**أُنشئ [مستودع GitHub](https://github.com/ollama/ollama) الخاص بـ Ollama في 26 يونيو 2023**، وهو مرخّص بموجب MIT. وهو يُغلّف [llama.cpp](https://github.com/ggml-org/llama.cpp)، محرك الاستدلال بلغة C/C++ الخاص بالنماذج بصيغة GGUF، بواجهة سطر أوامر شبيهة بـ Docker وواجهة HTTP محلية — والقيمة الأساسية هي أن `ollama run llama3` يُنزّل النموذج ويُشغّله دون أن يُضطر المستخدم لإدارة الاعتماديات أو تعريفات GPU أو محرك الاستدلال نفسه مباشرة.',
          '**أُضيف دعم الوسائط المتعددة (إدخال الصور) في [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15)، الصادر في 12 ديسمبر 2023**، إلى جانب LLaVA كأول نموذج رؤية مدعوم. تصف ملاحظات الإصدار تشغيل `ollama run llava` ثم كتابة مسار ملف صورة مباشرة في الطلب التفاعلي، إضافة إلى معلمة `images` جديدة أُضيفت إلى نقطة نهاية HTTP الخاصة بـ `/api/generate` تقبل صور PNG أو JPEG مُرمّزة بـ base64 حتى 100 ميغابايت.',
          '**أعاد Ollama بناء دعم الوسائط المتعددة ليصبح محرك وسائط متعددة مخصصًا في حدود مايو 2025**، وفقًا لمدونة Ollama نفسها، مضيفًا دعم رؤية من الدرجة الأولى لعائلات نماذج أحدث تشمل Llama 4 وGemma 3 وQwen2.5-VL وMistral Small 3.1 — مع معالجة خاصة بكل نموذج لدقة الصورة والبيانات الوصفية الموضعية وآليات الانتباه، بدلًا من النهج الأكثر عمومية المُستخدم في تكامل LLaVA الأصلي.',
          '**يعمل Ollama بشكل أساسي على خلفية llama.cpp، ويدعم بشكل منفصل إطار MLX من Apple** كخلفية بديلة على عتاد Apple Silicon، والذي يمكن لبعض النماذج متعددة الوسائط الأحدث استخدامه لتحسين الأداء على Mac.',
        ],
        faqs: [
          {
            q: 'متى أضاف Ollama دعم نماذج الرؤية؟',
            a: 'أضاف Ollama دعم الوسائط المتعددة (إدخال الصور) في الإصدار 0.1.15، الصادر في 12 ديسمبر 2023، وكان LLaVA أول نموذج رؤية مدعوم. وأعاد بناء ذلك ليصبح محرك وسائط متعددة مخصصًا في حدود مايو 2025 لعائلات نماذج أحدث مثل Llama 4 وGemma 3 وQwen2.5-VL وMistral Small 3.1.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'نماذج الرؤية الموجودة فعليًا في مكتبة Ollama',
        content: [
          'تحقق PromptQuorum من كل نموذج من النماذج التالية مباشرة على [ollama.com/library](https://ollama.com/library) وقت إعداد هذه المراجعة — تعكس هذه القائمة ما يمكن تنزيله فعليًا اليوم، وليست مسحًا عامًا لنماذج الرؤية واللغة التي قد تكون أو لا تكون مُجهّزة لـ Ollama.',
        ],
        itemHeadings: true,
        columns: ['النموذج', 'الجهة المطوّرة', 'ملاحظات'],
        rows: [
          {
            'النموذج': '[llava](https://ollama.com/library/llava)',
            'الجهة المطوّرة': 'جامعة ويسكونسن-ماديسون / مايكروسوفت للأبحاث / كولومبيا (بحثي)',
            'ملاحظات': '7B/13B/34B؛ راجع [مراجعة LLaVA المخصصة](/ar/power-local-llm/llava-review) من PromptQuorum',
          },
          {
            'النموذج': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            'الجهة المطوّرة': 'أشكال مطورة من المجتمع',
            'ملاحظات': 'نماذج بمعمارية LLaVA مضبوطة دقيقًا على نماذج لغوية أساسية مختلفة',
          },
          {
            'النموذج': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            'الجهة المطوّرة': 'Meta',
            'ملاحظات': 'حجما 11B و90B؛ أداء قوي في الإجابة عن أسئلة الصور العامة',
          },
          {
            'النموذج': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            'الجهة المطوّرة': 'Alibaba (فريق Qwen)',
            'ملاحظات': '3B/7B/32B/72B؛ تعرف ضوئي على الحروف وفهم مستندات قويان',
          },
          {
            'النموذج': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            'الجهة المطوّرة': 'Alibaba (فريق Qwen)',
            'ملاحظات': '2B إلى 235B؛ أحدث من qwen2.5vl، بسياق يصل إلى 256K، وموجه لمهام التعرف الضوئي والوكيل البصري',
          },
          {
            'النموذج': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            'الجهة المطوّرة': 'OpenBMB',
            'ملاحظات': '~8B، ~5.5 غيغابايت؛ تعرف ضوئي قوي على المستندات بذاكرة VRAM منخفضة، ودعم صور متعددة',
          },
          {
            'النموذج': '[moondream](https://ollama.com/library/moondream)',
            'الجهة المطوّرة': 'مستقل (Vikhyat K.)',
            'ملاحظات': '1.8B، ~1.7 غيغابايت؛ خيار صغير للاستخدام الخفيف/على الحافة',
          },
          {
            'النموذج': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            'الجهة المطوّرة': 'IBM',
            'ملاحظات': '~2.4 غيغابايت؛ مضبوط لتحليل المستندات البصرية — الجداول والرسوم البيانية والإنفوغرافيك',
          },
          {
            'النموذج': '[gemma3](https://ollama.com/library/gemma3)',
            'الجهة المطوّرة': 'Google',
            'ملاحظات': 'الأحجام 4B/12B/27B متعددة الوسائط (270M و1B نصية فقط)',
          },
          {
            'النموذج': '[llama4](https://ollama.com/library/llama4)',
            'الجهة المطوّرة': 'Meta',
            'ملاحظات': 'بنية خليط خبراء، متعددة الوسائط أصليًا؛ تنزيل كبير (67 غيغابايت فأكثر)',
          },
          {
            'النموذج': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            'الجهة المطوّرة': 'Mistral AI',
            'ملاحظات': '24B، ~15 غيغابايت؛ برخصة Apache-2.0، رؤية ونص معًا',
          },
          {
            'النموذج': '[gemma4](https://ollama.com/library/gemma4)',
            'الجهة المطوّرة': 'Google',
            'ملاحظات': 'من E2B إلى 31B؛ إدخال نص وصورة وصوت؛ موسوم بـ tools وthinking',
          },
          {
            'النموذج': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            'الجهة المطوّرة': 'Alibaba (Qwen)',
            'ملاحظات': 'من 0.8B إلى 122B؛ إدخال صور وسياق 256K؛ موسوم بـ tools وthinking',
          },
          {
            'النموذج': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            'الجهة المطوّرة': 'Alibaba (Qwen)',
            'ملاحظات': 'إصدارات Qwen أحدث تقبل الصور؛ التنزيل الافتراضي نحو 18-37 GB',
          },
          {
            'النموذج': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            'الجهة المطوّرة': 'Z.ai',
            'ملاحظات': 'نحو 2.7 GB؛ نموذج OCR للمستندات المعقدة',
          },
        ],
        note: 'تتغير مكتبة Ollama بسرعة، ويعرض [مرشح الرؤية](https://ollama.com/search?c=vision) فيها نماذج أكثر بكثير من هذا الجدول. يتطلب `qwen3-vl` الإصدار 0.12.7 من Ollama أو أحدث، ويتراوح بين 2B (1.9 GB) و235B (143 GB). لم تتأكد صفحة مستقلة لـ `llava-next` في المكتبة. تحقق من `ollama.com/library/<الاسم>` قبل الاعتماد على اسم نموذج: هذا الجدول لقطة زمنية وليس تغذية مباشرة.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'تنزيل نموذج رؤية وتشغيله: خطوة بخطوة',
        content: 'يستخدم هذا الشرح LLaVA كمثال، لكن الخطوات نفسها تنطبق على أي نموذج من الجدول أعلاه.',
        numberedItems: [
          {
            title: 'ثبّت Ollama.',
            whyItMatters: 'نزّل [Ollama](https://ollama.com) لـ macOS أو Linux أو Windows. التثبيت عبارة عن مثبّت/حزمة قياسية.',
          },
          {
            title: 'نزّل نموذج رؤية.',
            whyItMatters: 'شغّل `ollama pull llava` (أو `ollama pull qwen2.5vl` أو `ollama pull minicpm-v` وغيرها) — يُنزّل هذا أوزان النموذج، بحجم يتراوح من أقل من 2 غيغابايت (Moondream) إلى عشرات الغيغابايتات (Llama 4).',
          },
          {
            title: 'شغّله مع الإشارة إلى صورة في الطلب.',
            whyItMatters: 'شغّل `ollama run llava "describe this image: ./photo.jpg"`. يكتشف Ollama مسار الملف `.jpg`/`.png` داخل نص الطلب ويُرفق الصورة تلقائيًا — يعمل هذا النمط منذ الإصدار v0.1.15 في ديسمبر 2023.',
          },
          {
            title: 'أو استدعِ واجهة HTTP مباشرة.',
            whyItMatters: 'أرسل POST إلى `http://localhost:11434/api/generate` أو `/api/chat` مع الصورة مُرمّزة بـ base64 ضمن مصفوفة `images` — صيغة JSON الدقيقة موثقة في [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) الخاص بـ Ollama نفسه، وموضحة في قسم أمثلة الاستخدام أدناه.',
          },
          {
            title: '(اختياري) استخدم مكتبات العميل الرسمية.',
            whyItMatters: 'تقبل مكتبتا `ollama` الرسميتان لـ Python وJavaScript مسار ملف صورة مباشرة وتتوليان ترميز base64 نيابة عنك، فتتجنب الترميز اليدوي في النصوص البرمجية.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'أمثلة استخدام حقيقية: سطر الأوامر وHTTP API',
        content: [
          'هذه الأمثلة مأخوذة مباشرة من وثائق Ollama نفسها ومن صيغ طلب/استجابة تم التحقق منها — وليست صيغة مُختلقة.',
        ],
        codeBlock: `# التنزيل والتشغيل عبر سطر الأوامر — أشِر إلى مسار الصورة مباشرة في الطلب
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API: /api/generate (موثق في docs/api.md الخاص بـ Ollama) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# --- HTTP API: /api/chat (متعدد الأدوار، موثق أيضًا في docs/api.md) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python: مكتبة ollama الرسمية (تتولى ترميز base64 نيابة عنك) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: استدعاء HTTP API مباشرة مع ترميز base64 يدوي ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: 'أسماء حقول JSON الدقيقة (`images` كقائمة سلاسل base64، و`stream`، و`prompt` مقابل `messages`) موثقة في [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md) الخاص بـ Ollama — تحقق من الإصدار الحالي لهذا الملف قبل برمجة تكامل إنتاجي، لأن الواجهة قد تتطور بين الإصدارات.',
        items: [
          '**لا توجد راية صورة منفصلة في سطر الأوامر.** يكتشف Ollama مسار ملف `.jpg`/`.png` أو ما شابه داخل نص الطلب نفسه ويُرفقه تلقائيًا.',
          '**تستخدم `/api/generate` الحقل `prompt`؛ وتستخدم `/api/chat` الحقل `messages`.** يقبل كلاهما مصفوفة `images` من سلاسل مُرمّزة بـ base64؛ وتدعم `/api/chat` محادثات متعددة الأدوار مع إرفاق صور برسائل فردية.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'إرشادات VRAM والعتاد',
        content: [
          'تُدرج صفحات مكتبة نماذج Ollama نفسها حجم تنزيل كل نموذج، وهو مؤشر معقول لذاكرة VRAM أو RAM التي يحتاجها نموذج مُكمّم للعمل — لم يجد PromptQuorum جدول VRAM موثوقًا منشورًا بشكل منفصل من Ollama يتجاوز أحجام التنزيل هذه لكل نموذج.',
        ],
        columns: ['النموذج', 'الحجم التقريبي', 'الحد الأدنى العملي'],
        rows: [
          { 'النموذج': 'Moondream', 'الحجم التقريبي': '~1.7 غيغابايت', 'الحد الأدنى العملي': '4 غيغابايت VRAM / يعمل على عتاد متواضع' },
          { 'النموذج': 'Granite 3.2 Vision', 'الحجم التقريبي': '~2.4 غيغابايت', 'الحد الأدنى العملي': '4-6 غيغابايت VRAM' },
          { 'النموذج': 'LLaVA 7B / MiniCPM-V', 'الحجم التقريبي': '~4.7-5.5 غيغابايت', 'الحد الأدنى العملي': '6-8 غيغابايت VRAM' },
          { 'النموذج': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', 'الحجم التقريبي': '~6-8 غيغابايت', 'الحد الأدنى العملي': '8-10 غيغابايت VRAM' },
          { 'النموذج': 'Mistral Small 3.1', 'الحجم التقريبي': '~15 غيغابايت', 'الحد الأدنى العملي': '16-24 غيغابايت VRAM' },
          { 'النموذج': 'LLaVA 34B / Qwen2.5-VL 32B', 'الحجم التقريبي': '~20-21 غيغابايت', 'الحد الأدنى العملي': '24 غيغابايت VRAM فأكثر' },
          { 'النموذج': 'Llama 3.2 Vision 90B / Llama 4', 'الحجم التقريبي': '~55-67 غيغابايت فأكثر', 'الحد الأدنى العملي': 'وحدات GPU متعددة أو Apple Silicon بذاكرة كبيرة' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أحجام تنزيل تقريبية، وليست قياسات VRAM فعلية — لم يُجرِ PromptQuorum اختبارات عتاد خاصة به لهذا المقال. يمكن لنموذج أن يعمل على المعالج وحده بسرعة أبطأ بكثير إذا لم يتّسع في VRAM المتاحة؛ كما تعتمد هوامش VRAM القابلة للاستخدام فعليًا على طول السياق وحجم الدفعة.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا يصلح له Ollama',
        content: [
          'يُعد Ollama وسيلة قوية ومُطوَّرة باستمرار لتشغيل النماذج القادرة على الرؤية محليًا، لكنه الأداة الخطأ في الحالات التالية:',
        ],
        items: [
          '**ضبط نموذج دقيقًا أو تدريبه.** Ollama مخصص للاستدلال فقط — يُشغّل أوزان نماذج مُدرَّبة مسبقًا، ولا يوفر خط أنابيب للتدريب أو الضبط الدقيق. إذا احتجت إلى ضبط نموذج رؤية-لغة دقيقًا على بياناتك الخاصة، فستحتاج إلى مجموعة أدوات مختلفة (مثل نصوص التدريب الخاصة بمستودع LLaVA الأصلي، أو إطار مثل Hugging Face Transformers).',
          '**القدرة الاحتكارية الأحدث متعددة الوسائط.** مكتبة Ollama مبنية حول نماذج مفتوحة الأوزان. حتى وقت هذه المراجعة، تتفوق عمومًا واجهات الرؤية السحابية لـ GPT وClaude وGemini على النماذج المحلية المفتوحة في فهم المشاهد المعقدة والتعرف على الخط اليدوي والصور الغامضة — Ollama هو الأداة الصحيحة للاستخدام الخاص والمُستضاف ذاتيًا بتكلفة هامشية صفرية لكل صورة، وليس لمضاهاة أحدث ما توصلت إليه التقنية.',
          '**استخراج أرقام دقيقة من الرسوم البيانية والمخططات.** هذا قيد على نماذج الرؤية-اللغة الأساسية نفسها، وليس خاصًا بـ Ollama كمُشغّل — تحقق دائمًا من أي أرقام مستخرجة مقابل البيانات المصدرية بغض النظر عن النموذج أو المُشغّل المستخدم.',
          '**إجابة موحّدة واحدة عن "أي نموذج هو الأفضل".** يعتمد اختيار نموذج الرؤية المناسب عبر Ollama على المهمة: Qwen2.5-VL لعمل مستندات كثيف التعرف الضوئي، وMiniCPM-V للتعرف الضوئي بذاكرة VRAM أقل، وLlama 3.2 Vision للإجابة العامة عن أسئلة الصور، وMoondream لبصمة خفيفة. راجع [مقارنة نماذج الرؤية المحلية](/ar/power-local-llm/local-vision-models-llava-ollama-2026) من PromptQuorum لإرشادات مفصّلة حسب المهمة.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'بدائل Ollama لنماذج الرؤية',
        itemHeadings: true,
        columns: ['الأداة', 'الأنسب لـ', 'الرخصة'],
        rows: [
          {
            'الأداة': '[LM Studio](https://lmstudio.ai)',
            'الأنسب لـ': 'مُشغّل نماذج محلي يعتمد على الواجهة الرسومية أولًا؛ مُؤكَّد دعمه للنماذج القادرة على الرؤية مع إرفاق الصور في واجهة الدردشة',
            'الرخصة': 'مجاني، تطبيق احتكاري',
          },
          {
            'الأداة': '[llama.cpp](https://github.com/ggml-org/llama.cpp) مباشرة',
            'الأنسب لـ': 'أقصى تحكم منخفض المستوى في الاستدلال، بما في ذلك دعم الوسائط المتعددة (بأسلوب llama.cpp mtmd)، دون طبقة تغليف Ollama',
            'الرخصة': 'MIT',
          },
          {
            'الأداة': '[مستودع LLaVA نفسه](https://github.com/haotian-liu/LLaVA)',
            'الأنسب لـ': 'تحكم على مستوى بحثي، ونصوص تدريب/ضبط دقيق — راجع [مراجعة LLaVA](/ar/power-local-llm/llava-review) من PromptQuorum',
            'الرخصة': 'Apache-2.0 (الكود)؛ ويعتمد على النموذج الأساسي بالنسبة لنقاط التفتيش',
          },
          {
            'الأداة': 'MLC-LLM / MLC Chat',
            'الأنسب لـ': 'نشر نماذج لغوية على الجهاز عبر منصات متعددة؛ لم يجد PromptQuorum دعمًا موثقًا رسميًا ومؤكدًا لنماذج الرؤية-اللغة حتى وقت هذه المراجعة — تحقق من الوضع الحالي قبل الاعتماد عليه لمهام الرؤية',
            'الرخصة': 'Apache-2.0',
          },
          {
            'الأداة': 'واجهات VLM السحابية (GPT، Claude، رؤية Gemini)',
            'الأنسب لـ': 'أعلى قدرة متعددة الوسائط متاحة، دون الحاجة إلى عتاد أو إعداد محلي',
            'الرخصة': 'احتكارية (API مدفوعة)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يدعم Ollama نماذج الرؤية؟',
            a: 'نعم. أضاف Ollama دعم الوسائط المتعددة (إدخال الصور) في الإصدار 0.1.15، الصادر في 12 ديسمبر 2023، وأعاد بناءه ليصبح محرك وسائط متعددة مخصصًا في حدود مايو 2025. حتى وقت هذه المراجعة، تُدرج مكتبته LLaVA وLlama 3.2 Vision وQwen2.5-VL وQwen3-VL وMiniCPM-V وMoondream وGranite 3.2 Vision وGemma 3 وGemma 4 وQwen3.5 وLlama 4 وMistral Small 3.1 بوصفها نماذج قادرة على الرؤية.',
          },
          {
            q: 'كيف أُمرر صورة إلى نموذج في Ollama؟',
            a: 'من سطر الأوامر، أشِر إلى مسار ملف الصورة مباشرة داخل نص الطلب: `ollama run llava "describe this image: ./photo.jpg"`. لا توجد راية `--image` منفصلة. برمجيًا، أرسل POST إلى `/api/generate` أو `/api/chat` مع الصورة مُرمّزة بـ base64 ضمن مصفوفة `images`، وفق docs/api.md الخاص بـ Ollama نفسه.',
          },
          {
            q: 'ما صيغة JSON الدقيقة لإرسال صورة إلى واجهة Ollama؟',
            a: 'لـ `/api/generate`: `{"model": "llava", "prompt": "...", "images": ["<base64 string>"]}`. لـ `/api/chat`: `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<base64 string>"]}]}`. كلاهما موثق في مستودع Ollama على GitHub تحت `docs/api.md`.',
          },
          {
            q: 'ما نماذج الرؤية المتاحة حاليًا في مكتبة Ollama؟',
            a: 'كما تم التحقق منه لهذه المراجعة: LLaVA (بالإضافة إلى أشكال llava-llama3 وllava-phi3 وbakllava)، وLlama 3.2 Vision، وQwen2.5-VL، وQwen3-VL، وMiniCPM-V، وMoondream، وGranite 3.2 Vision، وGemma 3 (4B فأكبر)، وGemma 4، وQwen3.5، وLlama 4، وMistral Small 3.1. تحقق مباشرة من ollama.com/library لأن هذه القائمة قد تتغير.',
          },
          {
            q: 'هل يمكن لـ Ollama ضبط نموذج رؤية دقيقًا؟',
            a: 'لا. Ollama مخصص للاستدلال فقط — يُشغّل أوزان نماذج مُدرَّبة مسبقًا لكنه لا يوفر خط أنابيب للتدريب أو الضبط الدقيق. يتطلب الضبط الدقيق مجموعة أدوات مختلفة، مثل نصوص التدريب الخاصة بالنموذج الأصلي نفسه أو إطار مثل Hugging Face Transformers.',
          },
          {
            q: 'هل Ollama مبني على llama.cpp؟',
            a: 'نعم. يُغلّف Ollama برنامج llama.cpp، محرك الاستدلال بلغة C/C++ الخاص بالنماذج بصيغة GGUF، بواجهة سطر أوامر أبسط وواجهة HTTP. أُنشئ مستودع Ollama على GitHub في 26 يونيو 2023. كما يدعم إطار MLX من Apple كخلفية بديلة على شرائح Apple Silicon.',
          },
          {
            q: 'كيف يقارن Ollama بواجهات الرؤية السحابية مثل GPT أو Gemini؟',
            a: 'يُشغّل Ollama النماذج محليًا بتكلفة هامشية صفرية لكل طلب ويعالج الصور افتراضيًا على جهازك، لكن مكتبته مبنية حول نماذج مفتوحة الأوزان، والتي عادةً ما تتخلف عن واجهات الرؤية السحابية الاحتكارية في فهم المشاهد المعقدة والخط اليدوي والصور الغامضة. اختر Ollama من أجل الخصوصية والتحكم بالتكلفة عند الحجم الكبير والاستخدام دون اتصال؛ واختر واجهة سحابية للحصول على أعلى قدرة متاحة.',
          },
          {
            q: 'ماذا يعني VLM، وهل يشغّل Ollama نماذج VLM؟',
            a: 'VLM اختصار لنموذج الرؤية واللغة: نموذج يقبل الصور والنص معًا، بخلاف LLM النصي فقط. عبارتا «نموذج رؤية Ollama» و«Ollama VLM» تعنيان الشيء نفسه: كل نموذج في الجدول أعلاه هو VLM يمكنك تنزيله وتشغيله عبر Ollama.',
          },
          {
            q: 'ما أفضل نموذج رؤية في Ollama؟',
            a: 'يعتمد ذلك على المهمة وعلى الذاكرة المتاحة. بحسب حجم التنزيل ووصف المكتبة: Moondream (نحو 1.7 GB) خيار خفيف، و`qwen2.5vl` و`qwen3-vl` و`glm-ocr` موجهة للمستندات وOCR، و`gemma4` أو `qwen3.5` خيارات متعددة الوسائط أحدث للاستخدام العام. وللحصول على Llama متعدد الوسائط نزّل `llama3.2-vision` أو `llama4`. لم تُجرِ PromptQuorum مقارنة معيارية بين هذه النماذج، فاختبرها على صورك.',
          },
          {
            q: 'لماذا يظهر في Ollama الخطأ "pull model manifest: file does not exist"؟',
            a: 'يعني الخطأ غالبًا أنه لا يوجد في مكتبة Ollama نموذج أو وسم بهذا الاسم تمامًا. تحقق من الكتابة على `ollama.com/library/<الاسم>`، مثل `llama3.2-vision` و`qwen2.5vl` و`qwen3-vl`. وحدّث Ollama أيضًا، فقد تتطلب النماذج الأحدث إصدارًا حديثًا (يحتاج `qwen3-vl` إلى 0.12.7 أو أحدث).',
          },
          {
            q: 'هل يستطيع Ollama توليد الصور؟',
            a: 'نماذج الرؤية في هذا الدليل تقرأ الصور وتجيب نصًا، ولا تنشئ صورًا. أضاف Ollama [توليد صور تجريبيًا](https://ollama.com/blog/image-generation) في يناير 2026، وتذكر [ملاحظات الإصدار v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) أنه أُزيل مؤقتًا. راجع ملاحظات الإصدار الحالية قبل التخطيط للاعتماد عليه.',
          },
          {
            q: 'هل تدعم نماذج رؤية Ollama استدعاء الأدوات؟',
            a: 'بعضها يدعمه. تضع مكتبة Ollama وسم "tools" على `qwen3-vl` و`qwen3.5` و`gemma4` و`mistral-small3.1` و`llama4` و`granite3.2-vision`. ولا تحمل صفحتا `llava` و`llama3.2-vision` هذا الوسم.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'يوفر Ollama منذ ديسمبر 2023 مسارًا بسيطًا فعليًا لتشغيل النماذج القادرة على الرؤية محليًا، وأبقت إعادة بناء محرك الوسائط المتعددة في مايو 2025 تلك التجربة محدّثة لعائلات نماذج أحدث مثل Llama 4 وGemma 3 وQwen2.5-VL وMistral Small 3.1 إلى جانب خيارات راسخة مثل LLaVA. ظل سير العمل الأساسي — `ollama pull` ثم `ollama run` مع مسار صورة في الطلب، أو نقطتا نهاية HTTP الموثقتان `/api/generate`/`/api/chat` — مستقرًا منذ إصدار v0.1.15 الأصلي، وهذا بحد ذاته نقطة لصالح Ollama لمن يبني فوقه. إنه ليس أداة تدريب، ولن يضاهي أحدث قدرة سحابية احتكارية متعددة الوسائط، لكن لفهم الصور بشكل خاص ومُستضاف ذاتيًا وبتكلفة هامشية صفرية، يظل واحدًا من أكثر نقاط الدخول العملية المتاحة. اقرن هذا الدليل مع [مراجعة LLaVA](/ar/power-local-llm/llava-review) من PromptQuorum للتعمق في نموذج محدد، أو [مقارنة نماذج الرؤية المحلية](/ar/power-local-llm/local-vision-models-llava-ollama-2026) لاختيار النموذج حسب المهمة عبر مشهد نماذج الرؤية المحلية بأكمله.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Ollama على GitHub](https://github.com/ollama/ollama) — تاريخ إنشاء المستودع، والرخصة، وسجل الإصدارات.',
          '[ملاحظات إصدار Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15) — الإعلان الأصلي لدعم الوسائط المتعددة/LLaVA، 12 ديسمبر 2023.',
          '[محرك Ollama الجديد للنماذج متعددة الوسائط](https://ollama.com/blog/multimodal-models) — إعادة بناء محرك الوسائط المتعددة في مايو 2025، ويغطي Llama 4 وGemma 3 وQwen2.5-VL وMistral Small 3.1.',
          '[وثائق واجهة Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — صيغة الطلب/الاستجابة الموثقة لـ `/api/generate` و`/api/chat` الخاصة بالصور.',
          '[مكتبة نماذج Ollama](https://ollama.com/library) — المكتبة الحية المستخدمة للتحقق من كل نموذج مذكور في هذا المقال، بما في ذلك صفحات مستقلة لـ [llava](https://ollama.com/library/llava) و[llama3.2-vision](https://ollama.com/library/llama3.2-vision) و[qwen2.5vl](https://ollama.com/library/qwen2.5vl) و[qwen3-vl](https://ollama.com/library/qwen3-vl) و[gemma4](https://ollama.com/library/gemma4) و[qwen3.5](https://ollama.com/library/qwen3.5) و[qwen3.6](https://ollama.com/library/qwen3.6) و[qwen3.8](https://ollama.com/library/qwen3.8) و[qwen4](https://ollama.com/library/qwen4) و[glm-ocr](https://ollama.com/library/glm-ocr) و[minicpm-v](https://ollama.com/library/minicpm-v) و[moondream](https://ollama.com/library/moondream) و[granite3.2-vision](https://ollama.com/library/granite3.2-vision) و[gemma3](https://ollama.com/library/gemma3) و[llama4](https://ollama.com/library/llama4) و[mistral-small3.1](https://ollama.com/library/mistral-small3.1).',
          '[توليد الصور في Ollama (تجريبي)](https://ollama.com/blog/image-generation) — إعلان يناير 2026 عن توليد الصور التجريبي.',
          '[ملاحظات الإصدار v0.32.6](https://github.com/ollama/ollama/releases/tag/v0.32.6) — تذكر أن توليد الصور أُزيل مؤقتًا.',
          '[إصدارات Ollama](https://github.com/ollama/ollama/releases) — سجل الإصدارات؛ نُشر v0.40.22 في 5 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LLaVA (2026)](/ar/power-local-llm/llava-review) — تعمّق مخصص في LLaVA تحديدًا، بما في ذلك تاريخه وتفاصيل الترخيص.',
          '[نماذج الرؤية المحلية 2026: LLaVA وLlama 3.2 Vision وQwen3-VL وإعداد Ollama متعدد الوسائط](/ar/power-local-llm/local-vision-models-llava-ollama-2026) — مقارنة أوسع حسب المهمة بين نماذج الرؤية المحلية الحالية.',
          '[أحدث إصدار من Ollama 2026: أفضل النماذج حسب حالة الاستخدام](/ar/local-llms/top-open-source-models-ollama) — كتالوج Ollama الأوسع من النماذج بما يتجاوز الرؤية، بما في ذلك النماذج النصية الأكثر شيوعًا.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'نماذج الرؤية في Ollama (2026): كيف تُشغّل نماذج الصور محليًا فعليًا',
      description:
        'نماذج رؤية Ollama 2026: الدليل العملي لتشغيل النماذج القادرة على معالجة الصور عبر Ollama. أوامر pull/run فعلية، وصيغة JSON الخاصة بـ /api/generate باستخدام صور base64، والنماذج المدرجة فعليًا.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/ollama-vision-models-review',
      inLanguage: 'ar',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'مطورون يشغّلون أو يفكرون في تشغيل نماذج قادرة على الرؤية عبر Ollama' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'Multimodal AI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ar/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ar/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'نماذج الرؤية في Ollama (2026)', item: 'https://www.promptquorum.com/ar/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-zh.webp',
    title: 'Ollama视觉模型:如何真正在本地运行图像模型',
    seoTitle: 'Ollama视觉模型:实用运行指南',
    intro:
      '基于[llama.cpp](https://github.com/ggml-org/llama.cpp)构建的本地模型运行工具Ollama,早在2023年12月的0.1.15版本中就加入了多模态(图像输入)支持,并在2025年5月将其重构为专门的多模态引擎。本指南是一份聚焦实践的参考资料,介绍如何真正通过Ollama运行具备视觉能力的模型:目前其[模型库](https://ollama.com/library)中列出了哪些模型、传递图像的真实CLI与HTTP API语法,以及Ollama不适合做什么的坦诚说明。如果想深入了解某个具体模型,请参阅PromptQuorum的[LLaVA评测](/zh/power-local-llm/llava-review);若想不分运行工具、更广泛地比较所有本地视觉模型,请参阅[本地视觉模型指南](/zh/power-local-llm/local-vision-models-llava-ollama-2026)。',
    metaDescription:
      'Ollama视觉模型2026:通过Ollama运行具备图像能力模型的实用指南。真实的pull/run命令、使用base64图像的/api/generate JSON格式,以及实际列出的模型。',
    twitterDescription:
      'Ollama视觉模型2026:聚焦实践的Ollama图像模型运行指南——真实CLI命令、/api/generate与/api/chat处理图像的真实JSON格式,以及目前Ollama模型库中经核实的视觉模型。',
    audience:
      '已经在使用或正考虑使用Ollama、希望获得关于如何通过它运行视觉模型的实用、经核实参考资料的开发者,而非抽象层面的视觉模型比较。',
    readTime: '12分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Ollama视觉模型',
    targetKeywords: [
      'ollama vision',
      'ollama视觉模型',
      'ollama图像输入',
      'ollama run llava',
      'ollama vision api',
      'ollama多模态',
      'ollama pull视觉模型',
      'ollama视觉模型列表',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollama支持在本地运行具备视觉能力(多模态)的模型,自2023年12月的0.1.15版本起便是如此。** 截至本次评测,Ollama自己的[模型库](https://ollama.com/library)列出了LLaVA(及其`llava-llama3`/`llava-phi3`/`bakllava`变体)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4以及Mistral Small 3.1作为具备视觉能力的模型。使用`ollama pull llava`下载,通过`ollama run llava "describe this image: ./photo.jpg"`运行,或通过`/api/generate`或`/api/chat`以`images`数组中的base64编码图像方式进行程序化调用。本指南涵盖真实命令、有文档记录的API格式,以及Ollama适合与不适合的场景——若想深入了解LLaVA本身,请参阅PromptQuorum的[LLaVA评测](/zh/power-local-llm/llava-review)。',
    quickAnswerTop: {
      en: {
        question: 'Ollama支持哪些视觉模型?如何运行它们?',
        answer:
          '截至本次评测,Ollama的模型库列出了可直接下载的视觉模型:LLaVA(及llava-llama3、llava-phi3、bakllava变体)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3(4B及以上)、Gemma 4、Qwen3.5、Llama 4以及Mistral Small 3.1。先运行`ollama pull <模型>`,再运行`ollama run <模型> "describe this image: ./photo.jpg"`——只需在提示词文本中直接引用图像的文件路径即可,不存在单独的`--image`参数。若要程序化调用,可向`http://localhost:11434/api/generate`或`/api/chat`发送POST请求,将图像以base64编码字符串的形式放入`images`数组中,这在Ollama自己的`docs/api.md`中有文档说明。Ollama在0.1.15版本(2023年12月)加入了这一多模态支持,并于2025年5月为Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1等较新模型将其重构为专门的多模态引擎。Ollama仅用于推理——无法对模型进行微调或训练——而且由于主要围绕开放权重模型构建,通常会落后于最新的专有云端多模态能力。',
        bullets: [
          '目前Ollama模型库中已核实的视觉模型:LLaVA、llava-llama3、llava-phi3、bakllava、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1。',
          'CLI:先`ollama pull <模型>`,再`ollama run <模型> "describe this image: ./photo.jpg"`——直接在提示词中引用文件路径。',
          'HTTP API:按照Ollama自己的`docs/api.md`,向`/api/generate`或`/api/chat`发送POST请求,在`images`数组中放入base64编码图像。',
          '多模态支持于Ollama v0.1.15(2023年12月)加入;2025年5月重构为专门的多模态引擎。',
          'Ollama仅用于推理:不支持微调或训练。',
          '自Ollama于2023年年中诞生以来一直基于llama.cpp构建;现在还支持在Apple Silicon上以Apple的MLX作为替代后端。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: '历史:Ollama、llama.cpp与多模态支持', anchor: 'history' },
      { label: 'Ollama模型库中实际有哪些视觉模型', anchor: 'available-models' },
      { label: '下载并运行视觉模型:分步说明', anchor: 'install-walkthrough' },
      { label: '真实使用示例:CLI与HTTP API', anchor: 'usage-examples' },
      { label: 'VRAM与硬件指南', anchor: 'vram-guidance' },
      { label: 'Ollama不适合做什么', anchor: 'limitations' },
      { label: 'Ollama视觉模型的替代方案', anchor: 'alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama自2023年12月的0.1.15版本起支持在本地运行具备视觉能力(多模态)的模型,目前其模型库中列出了LLaVA、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4和Mistral Small 3.1,并同时支持简单的CLI(在提示词中引用图像文件路径)和HTTP API(在JSON的`images`数组中放入base64编码图像)。',
          },
          {
            type: 'plain-terms',
            text: 'Ollama是一款让你只用一条命令就能在自己电脑上下载并运行AI模型的工具,其中一些模型还能识别图片并回答关于图片的问题——本指南展示了实现这一点的实际命令和API调用方式。',
          },
        ],
        items: [
          '多模态支持于Ollama v0.1.15(2023年12月12日)加入;2025年5月重构为专门的多模态引擎。',
          '目前已核实列出的视觉模型:LLaVA(含llava-llama3、llava-phi3、bakllava)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4、Mistral Small 3.1。',
          'CLI:直接在`ollama run`的提示词文本中引用图像文件路径——无需单独参数。',
          'HTTP API:`/api/generate`和`/api/chat`都接受在`images`数组中放入base64编码图像,这在Ollama自己的`docs/api.md`中有文档说明。',
          'Ollama仅用于推理:它运行模型,但不对其进行微调或训练。',
          '自Ollama于2023年年中诞生以来一直基于llama.cpp构建(GitHub仓库创建于2023年6月26日,采用MIT许可);现在还支持在Apple Silicon上以Apple的MLX作为替代后端。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上模型列表反映了PromptQuorum在撰写本评测时于ollama.com/library上实时核实的内容。Ollama的模型库会发生变化;在依赖某个模型之前请核实其当前上架状态——具体核实过的模型库网址见资料来源部分。',
          },
        ],
      },
      history: {
        id: 'history',
        title: '历史:Ollama、llama.cpp与多模态支持',
        content: [
          '**Ollama的[GitHub仓库](https://github.com/ollama/ollama)创建于2023年6月26日**,采用MIT许可证。它将面向GGUF格式模型的C/C++推理引擎[llama.cpp](https://github.com/ggml-org/llama.cpp)封装在类似Docker的命令行界面和本地HTTP API之后——其核心价值在于,`ollama run llama3`就能下载并运行一个模型,而无需用户直接管理依赖项、GPU驱动或底层推理引擎。',
          '**多模态(图像输入)支持于2023年12月12日发布的[Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15)中加入**,LLaVA是第一个受支持的视觉模型。发布说明中描述了运行`ollama run llava`后直接在交互式提示符中输入图像文件路径的方法,以及在`/api/generate` HTTP端点新增的`images`参数,该参数接受最大100MB的base64编码PNG或JPEG图像。',
          '**Ollama大约在2025年5月将多模态支持重构为专门的多模态引擎**,据Ollama自己的博客介绍,该更新为Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1等较新模型系列加入了一流的视觉支持——针对图像分辨率、位置元数据和注意力机制采用了逐模型处理方式,而不是原本LLaVA集成所用的更通用方式。',
          '**Ollama主要运行在llama.cpp后端上,并另外支持Apple的MLX框架**作为Apple Silicon硬件上的替代后端,部分较新的多模态模型可借此在Mac上获得更好的性能。',
        ],
        faqs: [
          {
            q: 'Ollama是何时加入视觉模型支持的?',
            a: 'Ollama在2023年12月12日发布的0.1.15版本中加入了多模态(图像输入)支持,LLaVA是第一个受支持的视觉模型。大约在2025年5月,它将其重构为专门的多模态引擎,以支持Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1等较新的模型系列。',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Ollama模型库中实际有哪些视觉模型',
        content: [
          'PromptQuorum在撰写本评测时,在[ollama.com/library](https://ollama.com/library)上逐一核实了以下模型——该列表反映的是今天实际可以下载的模型,而不是对可能已打包、也可能未打包进Ollama的视觉语言模型的泛泛调查。',
        ],
        itemHeadings: true,
        columns: ['模型', '开发者', '备注'],
        rows: [
          {
            '模型': '[llava](https://ollama.com/library/llava)',
            '开发者': '威斯康星大学麦迪逊分校 / 微软研究院 / 哥伦比亚大学(研究项目)',
            '备注': '7B/13B/34B;参见PromptQuorum的[LLaVA专项评测](/zh/power-local-llm/llava-review)',
          },
          {
            '模型': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            '开发者': '社区变体',
            '备注': '基于不同基座LLM微调的LLaVA架构模型',
          },
          {
            '模型': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            '开发者': 'Meta',
            '备注': '11B和90B两种规格;通用图像问答能力较强',
          },
          {
            '模型': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            '开发者': '阿里巴巴(Qwen团队)',
            '备注': '3B/7B/32B/72B;OCR与文档理解能力较强',
          },
          {
            '模型': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            '开发者': '阿里巴巴(Qwen团队)',
            '备注': '2B至235B;比qwen2.5vl更新,上下文最高达256K,面向OCR和视觉智能体任务',
          },
          {
            '模型': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            '开发者': 'OpenBMB',
            '备注': '约8B、约5.5GB;在低VRAM下OCR能力较强,支持多图输入',
          },
          {
            '模型': '[moondream](https://ollama.com/library/moondream)',
            '开发者': '独立开发者(Vikhyat K.)',
            '备注': '1.8B、约1.7GB;体积较小,适合轻量/边缘场景',
          },
          {
            '模型': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            '开发者': 'IBM',
            '备注': '约2.4GB;针对表格、图表、信息图等视觉文档分析进行了调优',
          },
          {
            '模型': '[gemma3](https://ollama.com/library/gemma3)',
            '开发者': 'Google',
            '备注': '4B/12B/27B规格具备多模态能力(270M和1B仅支持文本)',
          },
          {
            '模型': '[llama4](https://ollama.com/library/llama4)',
            '开发者': 'Meta',
            '备注': '混合专家架构,原生多模态;下载体积较大(67GB以上)',
          },
          {
            '模型': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            '开发者': 'Mistral AI',
            '备注': '24B、约15GB;Apache-2.0许可,视觉与文本兼具',
          },
          {
            '模型': '[gemma4](https://ollama.com/library/gemma4)',
            '开发者': 'Google',
            '备注': 'E2B至31B;支持文本、图像和音频输入;带tools和thinking标签',
          },
          {
            '模型': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            '开发者': 'Alibaba (Qwen)',
            '备注': '0.8B至122B;支持图像输入,256K上下文;带tools和thinking标签',
          },
          {
            '模型': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            '开发者': 'Alibaba (Qwen)',
            '备注': '较新的Qwen版本,支持图像输入;默认下载约18-37 GB',
          },
          {
            '模型': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            '开发者': 'Z.ai',
            '备注': '约2.7 GB;面向复杂文档的OCR模型',
          },
        ],
        note: 'Ollama模型库更新很快,其[视觉筛选页](https://ollama.com/search?c=vision)列出的模型远多于本表。`qwen3-vl`需要Ollama 0.12.7或更高版本,规格从2B(1.9 GB)到235B(143 GB)。未能确认存在独立的`llava-next`模型库页面。依赖某个模型名称前,请先查看`ollama.com/library/<名称>`:本表是某一时刻的快照,并非实时数据。',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: '下载并运行视觉模型:分步说明',
        content: '本流程以LLaVA为例,但同样的步骤适用于上表中的任何模型。',
        numberedItems: [
          {
            title: '安装Ollama。',
            whyItMatters: '为macOS、Linux或Windows下载[Ollama](https://ollama.com)。安装过程是标准的安装程序/软件包形式。',
          },
          {
            title: '下载一个视觉模型。',
            whyItMatters: '运行`ollama pull llava`(或`ollama pull qwen2.5vl`、`ollama pull minicpm-v`等)——这会下载模型权重,大小从不到2GB(Moondream)到数十GB(Llama 4)不等。',
          },
          {
            title: '在提示词中引用图像并运行。',
            whyItMatters: '运行`ollama run llava "describe this image: ./photo.jpg"`。Ollama会检测提示词文本中的`.jpg`/`.png`文件路径,并自动附加该图像——这一模式自2023年12月的v0.1.15版本以来一直有效。',
          },
          {
            title: '或者直接调用HTTP API。',
            whyItMatters: '向`http://localhost:11434/api/generate`或`/api/chat`发送POST请求,在`images`数组中放入base64编码的图像——确切的JSON格式记录在Ollama自己的[docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)中,下方的使用示例部分也有展示。',
          },
          {
            title: '(可选)使用官方客户端库。',
            whyItMatters: '官方的`ollama` Python和JavaScript库可以直接接受图像文件路径,并替你处理base64编码,避免在脚本中手动编码。',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '真实使用示例:CLI与HTTP API',
        content: [
          '以下示例直接取自Ollama自己的文档以及经过核实的请求/响应格式——并非凭空编造的语法。',
        ],
        codeBlock: `# 通过CLI下载并运行——在提示词中直接引用图像路径
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API: /api/generate (记录于Ollama的docs/api.md) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# --- HTTP API: /api/chat (多轮对话,同样记录于docs/api.md) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python: 官方ollama库(自动处理base64编码) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: 手动base64编码调用原始HTTP API ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: '确切的JSON字段名称(作为base64字符串列表的`images`、`stream`、`prompt`与`messages`的用法区别)记录在[Ollama的docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)中——由于API可能会在版本之间演进,在将其编写进生产集成脚本之前,请对照该文件的当前版本进行核实。',
        items: [
          '**CLI中不存在单独的图像参数。** Ollama会检测提示词文本本身中包含的`.jpg`/`.png`等文件路径,并自动附加该图像。',
          '**`/api/generate`使用`prompt`;`/api/chat`使用`messages`。** 两者都接受一个由base64编码字符串组成的`images`数组;`/api/chat`支持多轮对话,可为单条消息附加图像。',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM与硬件指南',
        content: [
          'Ollama自己的模型库页面列出了每个模型的下载体积,这可以合理地作为量化模型运行所需VRAM或RAM的参考——PromptQuorum没有找到除这些逐模型下载体积之外、由Ollama单独发布的权威VRAM表。',
        ],
        columns: ['模型', '大致体积', '实用最低要求'],
        rows: [
          { '模型': 'Moondream', '大致体积': '约1.7GB', '实用最低要求': '4GB VRAM/在配置较低的硬件上也能运行' },
          { '模型': 'Granite 3.2 Vision', '大致体积': '约2.4GB', '实用最低要求': '4-6GB VRAM' },
          { '模型': 'LLaVA 7B / MiniCPM-V', '大致体积': '约4.7-5.5GB', '实用最低要求': '6-8GB VRAM' },
          { '模型': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', '大致体积': '约6-8GB', '实用最低要求': '8-10GB VRAM' },
          { '模型': 'Mistral Small 3.1', '大致体积': '约15GB', '实用最低要求': '16-24GB VRAM' },
          { '模型': 'LLaVA 34B / Qwen2.5-VL 32B', '大致体积': '约20-21GB', '实用最低要求': '24GB以上VRAM' },
          { '模型': 'Llama 3.2 Vision 90B / Llama 4', '大致体积': '约55-67GB以上', '实用最低要求': '多GPU或大内存Apple Silicon' },
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是大致的下载体积,而非实测的VRAM基准数据——PromptQuorum并未为本文进行自己的硬件测试。如果模型无法容纳进可用VRAM,仍可仅用CPU运行,但速度会慢得多;实际可用的VRAM余量还取决于上下文长度和批处理大小。',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ollama不适合做什么',
        content: [
          'Ollama是一种在本地运行具备视觉能力模型的可靠且持续更新的方式,但在以下场景中并非合适的工具:',
        ],
        items: [
          '**对模型进行微调或训练。** Ollama仅用于推理——它运行已训练好的模型权重,不提供训练或微调流程。如果你需要在自己的数据上微调一个视觉语言模型,需要使用另一套工具链(例如LLaVA原始仓库自带的训练脚本,或Hugging Face Transformers之类的框架)。',
          '**最前沿的专有多模态能力。** Ollama的模型库围绕开放权重模型构建。截至本次评测,GPT、Claude和Gemini的云端视觉API在复杂场景理解、手写识别和模糊图像方面通常领先于开放的本地模型——Ollama适合以零边际成本进行私有、自托管的图像处理,而不是用来匹配绝对最前沿的技术水平。',
          '**从图表和曲线图中精确提取数字。** 这是底层视觉语言模型本身的局限性,并非Ollama这一运行工具所特有——无论使用哪种模型或运行工具,都应始终将提取出的数字与原始数据进行核对。',
          '**"哪个模型最好"这类问题没有统一答案。** 通过Ollama选择哪个视觉模型取决于具体任务:OCR密集型的文档处理适合Qwen2.5-VL,低VRAM下的OCR适合MiniCPM-V,通用图像问答适合Llama 3.2 Vision,而追求轻量则适合Moondream。按任务给出的详细建议请参见PromptQuorum的[本地视觉模型比较](/zh/power-local-llm/local-vision-models-llava-ollama-2026)。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Ollama视觉模型的替代方案',
        itemHeadings: true,
        columns: ['工具', '最适合场景', '许可'],
        rows: [
          {
            '工具': '[LM Studio](https://lmstudio.ai)',
            '最适合场景': '以图形界面为主的本地模型运行工具;已确认在其聊天界面中支持带图像附件的视觉模型',
            '许可': '免费的专有应用程序',
          },
          {
            '工具': '直接使用[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '最适合场景': '在不经过Ollama封装层的情况下,对推理(包括llama.cpp mtmd风格的多模态支持)拥有最大限度的底层控制',
            '许可': 'MIT',
          },
          {
            '工具': '[LLaVA自身的仓库](https://github.com/haotian-liu/LLaVA)',
            '最适合场景': '研究级别的控制、训练/微调脚本——参见PromptQuorum的[LLaVA评测](/zh/power-local-llm/llava-review)',
            '许可': 'Apache-2.0(代码);权重文件的许可取决于基座模型',
          },
          {
            '工具': 'MLC-LLM / MLC Chat',
            '最适合场景': '跨平台的端侧LLM部署;截至本次评测,PromptQuorum未发现官方文档中有明确认定的视觉语言模型(VLM)支持——在依赖其完成视觉任务前请核实最新状态',
            '许可': 'Apache-2.0',
          },
          {
            '工具': '云端VLM API(GPT、Claude、Gemini视觉)',
            '最适合场景': '可获得的最高多模态能力,无需本地硬件或配置',
            '许可': '专有(付费API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ollama支持视觉模型吗?',
            a: '支持。Ollama在2023年12月12日发布的0.1.15版本中加入了多模态(图像输入)支持,并在大约2025年5月将其重构为专门的多模态引擎。截至本次评测,其模型库中列出了LLaVA、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3、Gemma 4、Qwen3.5、Llama 4和Mistral Small 3.1作为具备视觉能力的模型。',
          },
          {
            q: '如何在Ollama中向模型传递图像?',
            a: '在CLI中,直接在提示词文本中引用图像的文件路径:`ollama run llava "describe this image: ./photo.jpg"`。不存在单独的`--image`参数。程序化调用时,按照Ollama自己的docs/api.md,向`/api/generate`或`/api/chat`发送POST请求,并在`images`数组中放入base64编码的图像。',
          },
          {
            q: '向Ollama的API发送图像的确切JSON格式是什么?',
            a: '对于`/api/generate`:`{"model": "llava", "prompt": "...", "images": ["<base64 string>"]}`。对于`/api/chat`:`{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<base64 string>"]}]}`。两者都记录在Ollama的GitHub仓库中的`docs/api.md`里。',
          },
          {
            q: 'Ollama模型库目前提供哪些视觉模型?',
            a: '本次评测核实的结果为:LLaVA(含llava-llama3、llava-phi3、bakllava变体)、Llama 3.2 Vision、Qwen2.5-VL、Qwen3-VL、MiniCPM-V、Moondream、Granite 3.2 Vision、Gemma 3(4B及以上)、Gemma 4、Qwen3.5、Llama 4以及Mistral Small 3.1。由于该列表可能发生变化,请直接查看ollama.com/library确认。',
          },
          {
            q: 'Ollama能否对视觉模型进行微调?',
            a: '不能。Ollama仅用于推理——它运行已训练好的模型权重,但不提供训练或微调流程。微调需要另一套工具链,例如原始模型自带的训练脚本,或Hugging Face Transformers之类的框架。',
          },
          {
            q: 'Ollama是基于llama.cpp构建的吗?',
            a: '是的。Ollama将面向GGUF格式模型的C/C++推理引擎llama.cpp,封装在更简单的命令行界面和HTTP API之后。Ollama的GitHub仓库创建于2023年6月26日。它还支持在Apple Silicon上以Apple的MLX框架作为替代后端。',
          },
          {
            q: 'Ollama与GPT或Gemini等云端视觉API相比如何?',
            a: 'Ollama以每次请求零边际成本在本地运行模型,并默认在本机处理图像,但其模型库围绕开放权重模型构建,在复杂场景理解、手写识别和模糊图像方面通常不及专有的云端视觉API。若看重隐私、大规模使用时的成本控制以及离线可用性,选择Ollama;若追求可获得的最高能力,选择云端API。',
          },
          {
            q: 'VLM是什么意思?Ollama能运行VLM吗?',
            a: 'VLM指视觉语言模型:与纯文本LLM不同,它同时接受图像和文本输入。“Ollama视觉模型”和“Ollama VLM”是同一个意思:上表中的每个模型都是可以通过Ollama下载并运行的VLM。',
          },
          {
            q: 'Ollama最好的视觉模型是哪个?',
            a: '取决于任务和内存。按下载大小和模型库介绍:Moondream(约1.7 GB)较轻量,`qwen2.5vl`、`qwen3-vl`和`glm-ocr`面向文档和OCR,`gemma4`或`qwen3.5`是较新的通用多模态选择。需要多模态Llama时,可拉取`llama3.2-vision`或`llama4`。PromptQuorum未对这些模型做过横向基准测试,请用自己的图片试一试。',
          },
          {
            q: '为什么Ollama提示“pull model manifest: file does not exist”?',
            a: '这个错误通常表示Ollama模型库中没有该名称完全一致的模型或标签。请在`ollama.com/library/<名称>`核对拼写,例如`llama3.2-vision`、`qwen2.5vl`和`qwen3-vl`。也请升级Ollama,因为较新的模型可能需要较新的版本(`qwen3-vl`需要0.12.7或更高)。',
          },
          {
            q: 'Ollama能生成图片吗?',
            a: '本指南中的视觉模型只是读取图片并用文字回答,不会生成图片。Ollama于2026年1月加入了[实验性图像生成](https://ollama.com/blog/image-generation),而[v0.32.6发布说明](https://github.com/ollama/ollama/releases/tag/v0.32.6)称该功能已暂时移除。依赖它之前请查看最新发布说明。',
          },
          {
            q: 'Ollama的视觉模型支持工具调用吗?',
            a: '部分支持。Ollama模型库给`qwen3-vl`、`qwen3.5`、`gemma4`、`mistral-small3.1`、`llama4`和`granite3.2-vision`标注了“tools”。`llava`和`llama3.2-vision`页面没有该标签。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '自2023年12月以来,Ollama一直提供着一种真正简单的方式来本地运行具备视觉能力的模型,而其2025年5月的多模态引擎重构,让这种体验在LLaVA等成熟选项之外,对Llama 4、Gemma 3、Qwen2.5-VL、Mistral Small 3.1等较新模型系列同样保持最新。核心工作流程——先`ollama pull`,再在提示词中带上图像路径运行`ollama run`,或使用有文档记录的`/api/generate`/`/api/chat` HTTP端点——自最初的v0.1.15版本以来一直保持稳定,这对于在其之上进行构建的开发者而言本身就是一个优势。它不是训练工具,也无法匹敌最新的专有云端多模态能力,但对于私有、自托管且边际成本为零的图像理解需求而言,它仍是目前最实用的入门方式之一。若想深入了解某个具体模型,可搭配阅读PromptQuorum的[LLaVA评测](/zh/power-local-llm/llava-review);若想在整个本地视觉模型格局中按任务选型,可参阅[本地视觉模型比较](/zh/power-local-llm/local-vision-models-llava-ollama-2026)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Ollama的GitHub仓库](https://github.com/ollama/ollama) —— 仓库创建日期、许可证及发布历史。',
          '[Ollama v0.1.15发布说明](https://github.com/ollama/ollama/releases/tag/v0.1.15) —— 2023年12月12日,多模态/LLaVA支持的最初公告。',
          '[Ollama面向多模态模型的新引擎](https://ollama.com/blog/multimodal-models) —— 2025年5月的多模态引擎重构,涵盖Llama 4、Gemma 3、Qwen2.5-VL和Mistral Small 3.1。',
          '[Ollama API文档](https://github.com/ollama/ollama/blob/main/docs/api.md) —— 关于图像处理的`/api/generate`和`/api/chat`有文档记录的请求/响应格式。',
          '[Ollama模型库](https://ollama.com/library) —— 用于核实本文所列每个模型的实时模型库,包含[llava](https://ollama.com/library/llava)、[llama3.2-vision](https://ollama.com/library/llama3.2-vision)、[qwen2.5vl](https://ollama.com/library/qwen2.5vl)、[qwen3-vl](https://ollama.com/library/qwen3-vl)、[gemma4](https://ollama.com/library/gemma4)、[qwen3.5](https://ollama.com/library/qwen3.5)、[qwen3.6](https://ollama.com/library/qwen3.6)、[qwen3.8](https://ollama.com/library/qwen3.8)、[qwen4](https://ollama.com/library/qwen4)、[glm-ocr](https://ollama.com/library/glm-ocr)、[minicpm-v](https://ollama.com/library/minicpm-v)、[moondream](https://ollama.com/library/moondream)、[granite3.2-vision](https://ollama.com/library/granite3.2-vision)、[gemma3](https://ollama.com/library/gemma3)、[llama4](https://ollama.com/library/llama4)以及[mistral-small3.1](https://ollama.com/library/mistral-small3.1)的独立页面。',
          '[Ollama图像生成(实验性)](https://ollama.com/blog/image-generation) — 2026年1月关于实验性图像生成的公告。',
          '[v0.32.6发布说明](https://github.com/ollama/ollama/releases/tag/v0.32.6) — 说明图像生成功能已暂时移除。',
          '[Ollama版本发布页](https://github.com/ollama/ollama/releases) — 版本历史;v0.40.22发布于2026年12月5日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LLaVA评测(2026)](/zh/power-local-llm/llava-review) —— 专门深入探讨LLaVA本身,包括其历史与许可细节。',
          '[本地视觉模型2026:LLaVA、Llama 3.2 Vision、Qwen3-VL与Ollama多模态配置](/zh/power-local-llm/local-vision-models-llava-ollama-2026) —— 对当前本地视觉模型更广泛的按任务比较。',
          '[Ollama最新版本2026:按用例划分的最佳模型](/zh/local-llms/top-open-source-models-ollama) —— Ollama在视觉之外更广泛的模型目录,包括哪些文本模型最受欢迎。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama视觉模型(2026):如何真正在本地运行图像模型',
      description:
        'Ollama视觉模型2026:通过Ollama运行具备图像能力模型的实用指南。真实的pull/run命令、使用base64图像的/api/generate JSON格式,以及实际列出的模型。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/ollama-vision-models-review',
      inLanguage: 'zh',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '正在或考虑通过Ollama运行视觉模型的开发者' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'Multimodal AI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/zh/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/zh/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Ollama视觉模型(2026)', item: 'https://www.promptquorum.com/zh/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-03-05',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ollama-vision-models-review-hero-ko.webp',
    title: 'Ollama 비전 모델: 이미지 모델을 로컬에서 실제로 실행하는 방법',
    seoTitle: 'Ollama 비전 모델: 실전 실행 가이드',
    intro:
      '[llama.cpp](https://github.com/ggml-org/llama.cpp) 위에 구축된 로컬 모델 실행 도구인 Ollama는 2023년 12월 출시된 버전 0.1.15에서 멀티모달(이미지 입력) 지원을 추가했고, 2025년 5월에는 전용 멀티모달 엔진으로 재구축했다. 이 가이드는 Ollama로 비전 지원 모델을 실제로 실행하기 위한 실용적인 참고 자료다: 현재 [라이브러리](https://ollama.com/library)에 등록된 모델은 무엇인지, 이미지를 전달하는 실제 CLI 및 HTTP API 문법은 어떻게 되는지, 그리고 Ollama가 적합하지 않은 부분에 대한 솔직한 안내까지 다룬다. 특정 모델을 더 깊이 알고 싶다면 PromptQuorum의 [LLaVA 리뷰](/ko/power-local-llm/llava-review)를, 실행 도구와 무관하게 로컬 비전 모델 전반을 비교하고 싶다면 [로컬 비전 모델 가이드](/ko/power-local-llm/local-vision-models-llava-ollama-2026)를 참고하라.',
    metaDescription:
      'Ollama 비전 모델 2026: Ollama로 이미지 지원 모델을 실행하는 실전 가이드. 실제 pull/run 명령어, base64 이미지를 사용하는 /api/generate JSON 형식, 실제로 등록된 모델 목록.',
    twitterDescription:
      'Ollama 비전 모델 2026: Ollama로 이미지 지원 모델을 실행하는 실용적이고 집중적인 가이드 — 실제 CLI 명령어, /api/generate 및 /api/chat의 실제 이미지 JSON 형식, 그리고 현재 Ollama 라이브러리에 있는 비전 모델을 검증하여 정리했다.',
    audience:
      '이미 Ollama를 사용 중이거나 도입을 고려 중이며, 추상적인 비전 모델 비교가 아니라 Ollama로 비전 지원 모델을 실제로 실행하는 실용적이고 검증된 참고 자료를 원하는 개발자.',
    readTime: '12분 소요',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Ollama 비전 모델',
    targetKeywords: [
      'llama 멀티모달',
      'ollama 비전 모델',
      'ollama 이미지 입력',
      'ollama run llava',
      'ollama vision api',
      'ollama 멀티모달',
      'ollama pull 비전 모델',
      'ollama 비전 모델 목록',
      'ollama api generate images',
    ],
    current_models_mentioned: ['LLaVA', 'Llama 3.2 Vision', 'Qwen2.5-VL', 'Qwen3-VL', 'Qwen3.5', 'Gemma 4', 'MiniCPM-V', 'Moondream', 'Gemma 3', 'Llama 4', 'Mistral Small 3.1', 'Granite 3.2 Vision', 'GLM-OCR'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**Ollama는 비전 지원(멀티모달) 모델을 로컬에서 실행할 수 있으며, 2023년 12월 버전 0.1.15부터 이를 지원해왔다.** 이 리뷰 작성 시점 기준, Ollama 자체 [모델 라이브러리](https://ollama.com/library)에는 LLaVA(및 `llava-llama3`/`llava-phi3`/`bakllava` 변형), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1이 비전 지원 모델로 등록되어 있다. `ollama pull llava`로 다운로드하고, `ollama run llava "describe this image: ./photo.jpg"`로 실행하거나, `/api/generate` 또는 `/api/chat`에 base64로 인코딩된 이미지를 `images` 배열에 담아 프로그래밍 방식으로 호출할 수 있다. 이 가이드는 실제 명령어, 문서화된 API 형식, 그리고 Ollama가 적합한 곳과 그렇지 않은 곳을 솔직하게 다룬다 — LLaVA 자체에 대한 심층 리뷰는 PromptQuorum의 [LLaVA 리뷰](/ko/power-local-llm/llava-review)를 참고하라.',
    quickAnswerTop: {
      en: {
        question: 'Ollama는 어떤 비전 모델을 지원하며 어떻게 실행하는가?',
        answer:
          '이 리뷰 작성 시점 기준, Ollama 라이브러리에는 직접 pull할 수 있는 비전 지원 모델로 LLaVA(llava-llama3, llava-phi3, bakllava 변형 포함), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3(4B 이상), Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1이 등록되어 있다. `ollama pull <모델>`을 실행한 뒤 `ollama run <모델> "describe this image: ./photo.jpg"`를 실행하면 된다 — 프롬프트 텍스트 안에 이미지 파일 경로를 직접 적기만 하면 되며, 별도의 `--image` 플래그는 존재하지 않는다. 프로그래밍 방식으로 사용하려면 `http://localhost:11434/api/generate` 또는 `/api/chat`에 base64로 인코딩된 문자열을 `images` 배열에 담아 POST 요청을 보내면 되며, 이는 Ollama 자체의 `docs/api.md`에 문서화되어 있다. Ollama는 버전 0.1.15(2023년 12월)에서 이 멀티모달 지원을 추가했고, 2025년 5월에는 Llama 4, Gemma 3, Qwen2.5-VL, Mistral Small 3.1 같은 최신 모델을 위해 전용 멀티모달 엔진으로 재구축했다. Ollama는 추론 전용이므로 — 모델을 파인튜닝하거나 학습시킬 수 없으며 — 주로 오픈 웨이트 모델을 중심으로 구축되어 있어 최신 독점 클라우드 멀티모달 성능에는 일반적으로 뒤처진다.',
        bullets: [
          '현재 Ollama 라이브러리에서 확인된 비전 지원 모델: LLaVA, llava-llama3, llava-phi3, bakllava, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: `ollama pull <모델>` 실행 후 `ollama run <모델> "describe this image: ./photo.jpg"` — 프롬프트에 파일 경로를 직접 적는다.',
          'HTTP API: Ollama 자체의 `docs/api.md`에 따라 `/api/generate` 또는 `/api/chat`에 base64로 인코딩된 이미지를 `images` 배열에 담아 POST한다.',
          '멀티모달 지원은 Ollama v0.1.15(2023년 12월)에서 추가되었으며, 2025년 5월 전용 멀티모달 엔진으로 재구축되었다.',
          'Ollama는 추론 전용: 파인튜닝이나 학습은 지원하지 않는다.',
          'Ollama가 2023년 중반에 등장한 이후 줄곧 llama.cpp를 기반으로 하며, 현재는 Apple Silicon에서 대체 백엔드로 Apple의 MLX도 지원한다.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: '역사: Ollama, llama.cpp, 그리고 멀티모달 지원', anchor: 'history' },
      { label: 'Ollama 라이브러리에 실제로 있는 비전 모델', anchor: 'available-models' },
      { label: '비전 모델 다운로드 및 실행: 단계별 가이드', anchor: 'install-walkthrough' },
      { label: '실제 사용 예시: CLI와 HTTP API', anchor: 'usage-examples' },
      { label: 'VRAM 및 하드웨어 가이드', anchor: 'vram-guidance' },
      { label: 'Ollama가 적합하지 않은 경우', anchor: 'limitations' },
      { label: 'Ollama 비전 모델의 대안', anchor: 'alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama는 2023년 12월 버전 0.1.15부터 비전 지원(멀티모달) 모델의 로컬 실행을 지원하며, 현재 라이브러리에는 LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1이 등록되어 있고, 간단한 CLI(프롬프트에 이미지 파일 경로 지정)와 HTTP API(JSON `images` 배열에 base64로 인코딩된 이미지) 방식을 모두 지원한다.',
          },
          {
            type: 'plain-terms',
            text: 'Ollama는 명령어 하나로 자신의 컴퓨터에 AI 모델을 내려받아 실행할 수 있게 해주는 도구이며, 그중 일부 모델은 이미지를 보고 그에 관한 질문에 답할 수도 있다 — 이 가이드는 그렇게 하기 위한 실제 명령어와 API 호출 방법을 보여준다.',
          },
        ],
        items: [
          '멀티모달 지원은 Ollama v0.1.15(2023년 12월 12일)에서 추가되었으며, 2025년 5월 전용 멀티모달 엔진으로 재구축되었다.',
          '현재 등록이 확인된 비전 지원 모델: LLaVA(llava-llama3, llava-phi3, bakllava 포함), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1.',
          'CLI: `ollama run` 프롬프트 텍스트 안에 이미지 파일 경로를 직접 적는다 — 별도 플래그 없음.',
          'HTTP API: `/api/generate`와 `/api/chat`은 Ollama 자체의 `docs/api.md`에 문서화된 대로 `images` 배열에 base64로 인코딩된 이미지를 받는다.',
          'Ollama는 추론 전용: 모델을 실행할 뿐, 파인튜닝하거나 학습시키지 않는다.',
          'Ollama가 2023년 중반에 등장한 이후 줄곧 llama.cpp를 기반으로 함(GitHub 저장소는 2023년 6월 26일 생성, MIT 라이선스); 현재는 Apple Silicon에서 대체 백엔드로 Apple의 MLX도 지원한다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '위 모델 목록은 본 리뷰 작성 시점에 PromptQuorum이 ollama.com/library에서 실시간으로 확인한 내용을 반영한 것이다. Ollama의 라이브러리는 변경되므로, 특정 모델에 의존하기 전에 현재 등록 상태를 확인하라 — 정확히 확인한 라이브러리 URL은 출처 섹션을 참고하라.',
          },
        ],
      },
      history: {
        id: 'history',
        title: '역사: Ollama, llama.cpp, 그리고 멀티모달 지원',
        content: [
          '**Ollama의 [GitHub 저장소](https://github.com/ollama/ollama)는 2023년 6월 26일에 생성되었으며**, MIT 라이선스로 배포된다. GGUF 형식 모델용 C/C++ 추론 엔진인 [llama.cpp](https://github.com/ggml-org/llama.cpp)를 Docker와 유사한 명령줄 인터페이스와 로컬 HTTP API로 감싸고 있다 — 핵심 가치는 `ollama run llama3` 한 번으로 사용자가 의존성, GPU 드라이버, 추론 엔진 자체를 직접 관리할 필요 없이 모델을 다운로드하고 실행할 수 있다는 점이다.',
          '**멀티모달(이미지 입력) 지원은 2023년 12월 12일 출시된 [Ollama v0.1.15](https://github.com/ollama/ollama/releases/tag/v0.1.15)에서 추가되었으며**, 첫 지원 비전 모델로 LLaVA가 함께 도입되었다. 릴리스 노트에는 `ollama run llava`를 실행한 뒤 대화형 프롬프트에 이미지 파일 경로를 직접 입력하는 방법과, `/api/generate` HTTP 엔드포인트에 추가된 새로운 `images` 매개변수(최대 100MB의 base64 인코딩 PNG 또는 JPEG 이미지 지원)가 설명되어 있다.',
          '**Ollama는 2025년 5월경 멀티모달 지원을 전용 멀티모달 엔진으로 재구축했다**. Ollama 자체 블로그에 따르면, 이 업데이트는 Llama 4, Gemma 3, Qwen2.5-VL, Mistral Small 3.1 등 최신 모델 계열을 위한 정식 비전 지원을 추가했으며, 기존 LLaVA 통합에 사용되던 보다 범용적인 방식 대신 이미지 해상도, 위치 메타데이터, 어텐션 메커니즘을 모델별로 처리한다.',
          '**Ollama는 주로 llama.cpp 백엔드에서 동작하며, 별도로 Apple Silicon 하드웨어에서 대체 백엔드로 Apple의 MLX 프레임워크도 지원한다**. 일부 최신 멀티모달 모델은 Mac에서 더 나은 성능을 위해 이를 활용할 수 있다.',
        ],
        faqs: [
          {
            q: 'Ollama는 언제 비전 모델 지원을 추가했는가?',
            a: 'Ollama는 2023년 12월 12일 출시된 버전 0.1.15에서 멀티모달(이미지 입력) 지원을 추가했으며, 첫 지원 비전 모델은 LLaVA였다. 2025년 5월경에는 Llama 4, Gemma 3, Qwen2.5-VL, Mistral Small 3.1 같은 최신 모델 계열을 위해 전용 멀티모달 엔진으로 재구축했다.',
          },
        ],
      },
      availableModels: {
        id: 'available-models',
        title: 'Ollama 라이브러리에 실제로 있는 비전 모델',
        content: [
          'PromptQuorum은 본 리뷰 작성 시점에 다음 모델들을 [ollama.com/library](https://ollama.com/library)에서 직접 확인했다 — 이 목록은 Ollama용으로 패키징되었는지 여부가 불확실한 비전 언어 모델 전반에 대한 일반적인 조사가 아니라, 오늘 실제로 pull 가능한 모델을 반영한다.',
        ],
        itemHeadings: true,
        columns: ['모델', '개발사', '비고'],
        rows: [
          {
            '모델': '[llava](https://ollama.com/library/llava)',
            '개발사': 'UW-Madison / Microsoft Research / Columbia(연구 프로젝트)',
            '비고': '7B/13B/34B; PromptQuorum의 [LLaVA 전문 리뷰](/ko/power-local-llm/llava-review) 참고',
          },
          {
            '모델': '[llava-llama3](https://ollama.com/library/llava-llama3) / [llava-phi3](https://ollama.com/library/llava-phi3) / [bakllava](https://ollama.com/library/bakllava)',
            '개발사': '커뮤니티 변형',
            '비고': '서로 다른 베이스 LLM에 파인튜닝된 LLaVA 아키텍처 모델',
          },
          {
            '모델': '[llama3.2-vision](https://ollama.com/library/llama3.2-vision)',
            '개발사': 'Meta',
            '비고': '11B 및 90B 크기; 범용 이미지 질의응답에 강함',
          },
          {
            '모델': '[qwen2.5vl](https://ollama.com/library/qwen2.5vl)',
            '개발사': '알리바바(Qwen 팀)',
            '비고': '3B/7B/32B/72B; 강력한 OCR 및 문서 이해 능력',
          },
          {
            '모델': '[qwen3-vl](https://ollama.com/library/qwen3-vl)',
            '개발사': '알리바바(Qwen 팀)',
            '비고': '2B~235B; qwen2.5vl보다 최신이며 최대 256K 컨텍스트, OCR/비주얼 에이전트 작업용',
          },
          {
            '모델': '[minicpm-v](https://ollama.com/library/minicpm-v)',
            '개발사': 'OpenBMB',
            '비고': '약 8B, 약 5.5GB; 낮은 VRAM에서도 강력한 문서 OCR, 다중 이미지 지원',
          },
          {
            '모델': '[moondream](https://ollama.com/library/moondream)',
            '개발사': '개인 개발자(Vikhyat K.)',
            '비고': '1.8B, 약 1.7GB; 작은 모델로 경량/엣지 용도에 적합',
          },
          {
            '모델': '[granite3.2-vision](https://ollama.com/library/granite3.2-vision)',
            '개발사': 'IBM',
            '비고': '약 2.4GB; 표, 차트, 인포그래픽 등 시각적 문서 분석에 특화',
          },
          {
            '모델': '[gemma3](https://ollama.com/library/gemma3)',
            '개발사': 'Google',
            '비고': '4B/12B/27B 크기가 멀티모달(270M과 1B는 텍스트 전용)',
          },
          {
            '모델': '[llama4](https://ollama.com/library/llama4)',
            '개발사': 'Meta',
            '비고': '전문가 혼합(Mixture-of-Experts) 구조로 네이티브 멀티모달; 다운로드 용량이 큼(67GB 이상)',
          },
          {
            '모델': '[mistral-small3.1](https://ollama.com/library/mistral-small3.1)',
            '개발사': 'Mistral AI',
            '비고': '24B, 약 15GB; Apache-2.0 라이선스, 비전과 텍스트 모두 지원',
          },
          {
            '모델': '[gemma4](https://ollama.com/library/gemma4)',
            '개발사': 'Google',
            '비고': 'E2B~31B. 텍스트·이미지·오디오 입력. tools, thinking 태그',
          },
          {
            '모델': '[qwen3.5](https://ollama.com/library/qwen3.5)',
            '개발사': 'Alibaba (Qwen)',
            '비고': '0.8B~122B. 이미지 입력, 256K 컨텍스트. tools, thinking 태그',
          },
          {
            '모델': '[qwen3.6](https://ollama.com/library/qwen3.6) / [qwen3.8](https://ollama.com/library/qwen3.8) / [qwen4](https://ollama.com/library/qwen4)',
            '개발사': 'Alibaba (Qwen)',
            '비고': '이미지 입력을 지원하는 최신 Qwen 계열. 기본 다운로드 약 18~37GB',
          },
          {
            '모델': '[glm-ocr](https://ollama.com/library/glm-ocr)',
            '개발사': 'Z.ai',
            '비고': '약 2.7GB. 복잡한 문서용 OCR 모델',
          },
        ],
        note: 'Ollama 라이브러리는 빠르게 바뀌며, [vision 필터](https://ollama.com/search?c=vision)에는 이 표보다 훨씬 많은 모델이 있다. `qwen3-vl`은 Ollama 0.12.7 이상이 필요하며 2B(1.9GB)부터 235B(143GB)까지 있다. 독립된 `llava-next` 라이브러리 페이지는 확인되지 않았다. 모델 이름에 의존하기 전에 `ollama.com/library/<이름>`을 확인하라. 이 표는 특정 시점의 스냅샷이지 실시간 피드가 아니다.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: '비전 모델 다운로드 및 실행: 단계별 가이드',
        content: '이 가이드는 LLaVA를 예시로 사용하지만, 동일한 절차가 위 표의 모든 모델에 적용된다.',
        numberedItems: [
          {
            title: 'Ollama를 설치한다.',
            whyItMatters: 'macOS, Linux, Windows용 [Ollama](https://ollama.com)를 다운로드한다. 설치는 표준 설치 프로그램/패키지 형태다.',
          },
          {
            title: '비전 모델을 다운로드한다.',
            whyItMatters: '`ollama pull llava`(또는 `ollama pull qwen2.5vl`, `ollama pull minicpm-v` 등)를 실행한다 — 이렇게 하면 모델 가중치가 다운로드되며, 크기는 2GB 미만(Moondream)에서 수십 GB(Llama 4)까지 다양하다.',
          },
          {
            title: '프롬프트에 이미지를 지정하여 실행한다.',
            whyItMatters: '`ollama run llava "describe this image: ./photo.jpg"`를 실행한다. Ollama는 프롬프트 텍스트 안의 `.jpg`/`.png` 파일 경로를 감지하여 자동으로 이미지를 첨부한다 — 이 방식은 2023년 12월 v0.1.15 이후 계속 작동해왔다.',
          },
          {
            title: '또는 HTTP API를 직접 호출한다.',
            whyItMatters: '`http://localhost:11434/api/generate` 또는 `/api/chat`에 base64로 인코딩된 이미지를 `images` 배열에 담아 POST 요청을 보낸다 — 정확한 JSON 형식은 Ollama 자체의 [docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)에 문서화되어 있으며, 아래 사용 예시 섹션에서도 보여준다.',
          },
          {
            title: '(선택 사항) 공식 클라이언트 라이브러리를 사용한다.',
            whyItMatters: '공식 `ollama` Python 및 JavaScript 라이브러리는 이미지 파일 경로를 직접 받아들이고 base64 인코딩을 대신 처리해주므로, 스크립트에서 수동으로 인코딩할 필요가 없다.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '실제 사용 예시: CLI와 HTTP API',
        content: [
          '아래 예시들은 Ollama 자체 문서와 검증된 요청/응답 형식에서 직접 가져온 것으로, 임의로 지어낸 문법이 아니다.',
        ],
        codeBlock: `# CLI로 다운로드하고 실행 — 프롬프트에 이미지 경로를 직접 지정
ollama pull llava
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API: /api/generate (Ollama의 docs/api.md에 문서화됨) ---
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# --- HTTP API: /api/chat (멀티턴, 마찬가지로 docs/api.md에 문서화됨) ---
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python: 공식 ollama 라이브러리 (base64 인코딩을 대신 처리) ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])

# --- Python: 수동 base64 인코딩을 사용한 원시 HTTP API 호출 ---
import base64
import requests

def ask_vision_model(image_path: str, prompt: str, model: str = "llava") -> str:
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": model, "prompt": prompt, "images": [image_b64], "stream": False},
    )
    return response.json()["response"]`,
        codeLanguage: 'bash',
        note: '정확한 JSON 필드명(base64 문자열 목록으로서의 `images`, `stream`, `prompt`와 `messages`의 구분)은 [Ollama의 docs/api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)에 문서화되어 있다 — API는 릴리스마다 변경될 수 있으므로, 프로덕션 연동을 스크립트화하기 전에 해당 파일의 최신 버전과 대조해 확인하라.',
        items: [
          '**CLI에는 별도의 이미지 플래그가 없다.** Ollama는 프롬프트 텍스트 자체에 포함된 `.jpg`/`.png` 등의 파일 경로를 감지하여 자동으로 첨부한다.',
          '**`/api/generate`는 `prompt`를 사용하고, `/api/chat`은 `messages`를 사용한다.** 둘 다 base64로 인코딩된 문자열의 `images` 배열을 받으며, `/api/chat`은 개별 메시지에 이미지를 첨부한 멀티턴 대화를 지원한다.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM 및 하드웨어 가이드',
        content: [
          'Ollama 자체 모델 라이브러리 페이지에는 각 모델의 다운로드 크기가 나와 있으며, 이는 양자화된 모델을 실행하는 데 필요한 VRAM이나 RAM의 합리적인 대략치로 볼 수 있다 — PromptQuorum은 모델별 다운로드 크기 외에 Ollama가 별도로 공개한 권위 있는 VRAM 표는 찾지 못했다.',
        ],
        columns: ['모델', '대략적인 크기', '실용적인 최소 사양'],
        rows: [
          { '모델': 'Moondream', '대략적인 크기': '약 1.7GB', '실용적인 최소 사양': 'VRAM 4GB / 사양이 낮은 하드웨어에서도 동작' },
          { '모델': 'Granite 3.2 Vision', '대략적인 크기': '약 2.4GB', '실용적인 최소 사양': 'VRAM 4-6GB' },
          { '모델': 'LLaVA 7B / MiniCPM-V', '대략적인 크기': '약 4.7-5.5GB', '실용적인 최소 사양': 'VRAM 6-8GB' },
          { '모델': 'Llama 3.2 Vision 11B / Qwen2.5-VL 7B', '대략적인 크기': '약 6-8GB', '실용적인 최소 사양': 'VRAM 8-10GB' },
          { '모델': 'Mistral Small 3.1', '대략적인 크기': '약 15GB', '실용적인 최소 사양': 'VRAM 16-24GB' },
          { '모델': 'LLaVA 34B / Qwen2.5-VL 32B', '대략적인 크기': '약 20-21GB', '실용적인 최소 사양': 'VRAM 24GB 이상' },
          { '모델': 'Llama 3.2 Vision 90B / Llama 4', '대략적인 크기': '약 55-67GB 이상', '실용적인 최소 사양': '멀티 GPU 또는 대용량 메모리의 Apple Silicon' },
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 대략적인 다운로드 크기이지 실측된 VRAM 벤치마크가 아니다 — PromptQuorum은 이 글을 위해 자체 하드웨어 테스트를 진행하지 않았다. 사용 가능한 VRAM에 맞지 않으면 모델은 CPU만으로도 훨씬 느리게 실행될 수 있다. 실제로 사용 가능한 VRAM 여유분은 컨텍스트 길이와 배치 크기에도 좌우된다.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ollama가 적합하지 않은 경우',
        content: [
          'Ollama는 비전 지원 모델을 로컬에서 실행하는 견고하고 활발히 개발되고 있는 방법이지만, 다음과 같은 상황에는 적합하지 않다.',
        ],
        items: [
          '**모델 파인튜닝이나 학습.** Ollama는 추론 전용이다 — 학습된 모델 가중치를 실행할 뿐, 학습이나 파인튜닝 파이프라인을 제공하지 않는다. 자체 데이터로 비전 언어 모델을 파인튜닝해야 한다면, 원본 LLaVA 저장소 자체의 학습 스크립트나 Hugging Face Transformers 같은 프레임워크 등 별도의 도구 체인이 필요하다.',
          '**최첨단 독점 멀티모달 성능.** Ollama의 라이브러리는 오픈 웨이트 모델을 중심으로 구축되어 있다. 본 리뷰 작성 시점 기준, GPT, Claude, Gemini의 클라우드 비전 API는 복잡한 장면 이해, 손글씨 인식, 모호한 이미지 처리에서 일반적으로 오픈된 로컬 모델을 앞선다 — Ollama는 이미지당 한계 비용 제로로 프라이빗하게 자체 호스팅하는 용도에 적합하며, 절대적인 최첨단 성능을 따라잡기 위한 도구는 아니다.',
          '**차트와 그래프에서의 정확한 수치 추출.** 이는 Ollama라는 실행 도구 자체의 한계가 아니라 기반이 되는 비전 언어 모델 자체의 한계다 — 어떤 모델이나 실행 도구를 사용하든 추출한 수치는 항상 원본 데이터와 대조 확인해야 한다.',
          '**"어떤 모델이 최고인가"에 대한 단일한 답.** Ollama에서 어떤 비전 모델이 적합한지는 작업에 따라 다르다: OCR 비중이 높은 문서 작업에는 Qwen2.5-VL, 낮은 VRAM에서의 OCR에는 MiniCPM-V, 범용 이미지 질의응답에는 Llama 3.2 Vision, 가장 가벼운 용도에는 Moondream이 적합하다. 작업별 세부 지침은 PromptQuorum의 [로컬 비전 모델 비교](/ko/power-local-llm/local-vision-models-llava-ollama-2026)를 참고하라.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Ollama 비전 모델의 대안',
        itemHeadings: true,
        columns: ['도구', '가장 적합한 용도', '라이선스'],
        rows: [
          {
            '도구': '[LM Studio](https://lmstudio.ai)',
            '가장 적합한 용도': 'GUI 중심의 로컬 모델 실행 도구; 채팅 인터페이스에서 이미지 첨부를 통한 비전 지원 모델 사용을 확인함',
            '라이선스': '무료, 독점 애플리케이션',
          },
          {
            '도구': '[llama.cpp](https://github.com/ggml-org/llama.cpp) 직접 사용',
            '가장 적합한 용도': 'Ollama의 래퍼 계층 없이, 멀티모달(llama.cpp mtmd 방식) 지원을 포함한 추론에 대한 최대한의 저수준 제어',
            '라이선스': 'MIT',
          },
          {
            '도구': '[LLaVA 자체 저장소](https://github.com/haotian-liu/LLaVA)',
            '가장 적합한 용도': '연구 수준의 제어, 학습/파인튜닝 스크립트 — PromptQuorum의 [LLaVA 리뷰](/ko/power-local-llm/llava-review) 참고',
            '라이선스': 'Apache-2.0(코드); 체크포인트는 베이스 모델에 따라 다름',
          },
          {
            '도구': 'MLC-LLM / MLC Chat',
            '가장 적합한 용도': '여러 플랫폼에 걸친 온디바이스 LLM 배포; 본 리뷰 작성 시점 기준 공식적으로 문서화된 비전 언어 모델(VLM) 지원은 확인되지 않았다 — 비전 작업에 의존하기 전에 최신 상태를 확인하라',
            '라이선스': 'Apache-2.0',
          },
          {
            '도구': '클라우드 VLM API(GPT, Claude, Gemini 비전)',
            '가장 적합한 용도': '현재 이용 가능한 최고의 멀티모달 성능, 로컬 하드웨어나 설정 불필요',
            '라이선스': '독점(유료 API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama는 비전 모델을 지원하는가?',
            a: '그렇다. Ollama는 2023년 12월 12일 출시된 버전 0.1.15에서 멀티모달(이미지 입력) 지원을 추가했고, 2025년 5월경 전용 멀티모달 엔진으로 재구축했다. 본 리뷰 작성 시점 기준, 라이브러리에는 LLaVA, Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3, Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1이 비전 지원 모델로 등록되어 있다.',
          },
          {
            q: 'Ollama에서 모델에 이미지를 전달하려면 어떻게 해야 하는가?',
            a: 'CLI에서는 프롬프트 텍스트 안에 이미지의 파일 경로를 직접 적으면 된다: `ollama run llava "describe this image: ./photo.jpg"`. 별도의 `--image` 플래그는 없다. 프로그래밍 방식으로는 Ollama 자체의 docs/api.md에 따라 `/api/generate` 또는 `/api/chat`에 base64로 인코딩된 이미지를 `images` 배열에 담아 POST하면 된다.',
          },
          {
            q: 'Ollama의 API에 이미지를 보낼 때 정확한 JSON 형식은 무엇인가?',
            a: '`/api/generate`의 경우: `{"model": "llava", "prompt": "...", "images": ["<base64 string>"]}`. `/api/chat`의 경우: `{"model": "llava", "messages": [{"role": "user", "content": "...", "images": ["<base64 string>"]}]}`. 둘 다 Ollama의 GitHub 저장소 내 `docs/api.md`에 문서화되어 있다.',
          },
          {
            q: '현재 Ollama 라이브러리에서 이용 가능한 비전 모델은 무엇인가?',
            a: '본 리뷰에서 확인한 바로는: LLaVA(llava-llama3, llava-phi3, bakllava 변형 포함), Llama 3.2 Vision, Qwen2.5-VL, Qwen3-VL, MiniCPM-V, Moondream, Granite 3.2 Vision, Gemma 3(4B 이상), Gemma 4, Qwen3.5, Llama 4, Mistral Small 3.1이다. 이 목록은 바뀔 수 있으므로 ollama.com/library를 직접 확인하라.',
          },
          {
            q: 'Ollama로 비전 모델을 파인튜닝할 수 있는가?',
            a: '아니다. Ollama는 추론 전용이다 — 학습된 모델 가중치를 실행할 뿐, 학습이나 파인튜닝 파이프라인은 제공하지 않는다. 파인튜닝을 하려면 원본 모델 자체의 학습 스크립트나 Hugging Face Transformers 같은 프레임워크 등 별도의 도구 체인이 필요하다.',
          },
          {
            q: 'Ollama는 llama.cpp를 기반으로 하는가?',
            a: '그렇다. Ollama는 GGUF 형식 모델용 C/C++ 추론 엔진인 llama.cpp를 더 단순한 명령줄 인터페이스와 HTTP API로 감싼 것이다. Ollama의 GitHub 저장소는 2023년 6월 26일에 생성되었다. Apple Silicon에서 대체 백엔드로 Apple의 MLX 프레임워크도 지원한다.',
          },
          {
            q: 'Ollama는 GPT나 Gemini 같은 클라우드 비전 API와 비교하면 어떤가?',
            a: 'Ollama는 요청당 한계 비용 제로로 모델을 로컬에서 실행하며 이미지를 기기 안에 유지할 수 있지만, 그 라이브러리는 오픈 웨이트 모델을 중심으로 구축되어 있어 복잡한 장면 이해, 손글씨, 모호한 이미지 처리에서 대체로 독점 클라우드 비전 API에 뒤처진다. 프라이버시, 대량 사용 시 비용 관리, 오프라인 사용을 원한다면 Ollama를, 이용 가능한 최고 성능을 원한다면 클라우드 API를 선택하라.',
          },
          {
            q: 'VLM은 무슨 뜻이며 Ollama에서 VLM을 실행할 수 있는가?',
            a: 'VLM은 비전-언어 모델로, 텍스트 전용 LLM과 달리 이미지와 텍스트를 함께 입력받는 모델이다. "Ollama 비전 모델"과 "Ollama VLM"은 같은 뜻이며, 위 표의 모든 모델은 Ollama로 내려받아 실행할 수 있는 VLM이다.',
          },
          {
            q: 'Ollama에서 가장 좋은 비전 모델은 무엇인가?',
            a: '작업과 메모리에 따라 다르다. 다운로드 크기와 라이브러리 설명 기준으로 Moondream(약 1.7GB)은 가벼운 선택지이고, `qwen2.5vl`, `qwen3-vl`, `glm-ocr`는 문서와 OCR용이며, `gemma4`나 `qwen3.5`는 더 최신의 범용 멀티모달 선택지다. 멀티모달 Llama가 필요하면 `llama3.2-vision`이나 `llama4`를 pull하라. PromptQuorum은 이 모델들을 벤치마크로 비교하지 않았으므로 직접 가진 이미지로 시험해 보라.',
          },
          {
            q: 'Ollama에서 "pull model manifest: file does not exist" 오류가 나는 이유는?',
            a: '대개 Ollama 라이브러리에 그 이름과 정확히 일치하는 모델이나 태그가 없다는 뜻이다. `ollama.com/library/<이름>`에서 철자를 확인하라(예: `llama3.2-vision`, `qwen2.5vl`, `qwen3-vl`). 최신 모델은 최신 Ollama가 필요할 수 있으니 업데이트도 하라(`qwen3-vl`은 0.12.7 이상).',
          },
          {
            q: 'Ollama로 이미지를 생성할 수 있는가?',
            a: '이 가이드의 비전 모델은 이미지를 읽고 텍스트로 답할 뿐 그림을 만들지 않는다. Ollama는 2026년 1월 [실험적 이미지 생성](https://ollama.com/blog/image-generation)을 추가했으며, [v0.32.6 릴리스 노트](https://github.com/ollama/ollama/releases/tag/v0.32.6)에는 일시적으로 제거했다고 적혀 있다. 계획에 넣기 전에 최신 릴리스 노트를 확인하라.',
          },
          {
            q: 'Ollama 비전 모델은 도구 호출을 지원하는가?',
            a: '일부 지원한다. Ollama 라이브러리는 `qwen3-vl`, `qwen3.5`, `gemma4`, `mistral-small3.1`, `llama4`, `granite3.2-vision`에 "tools" 태그를 붙인다. `llava`와 `llama3.2-vision` 페이지에는 이 태그가 없다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Ollama는 2023년 12월 이후 비전 지원 모델을 로컬에서 실행하는 진정으로 간단한 방법을 제공해왔으며, 2025년 5월의 멀티모달 엔진 재구축은 LLaVA 같은 기존 옵션과 나란히 Llama 4, Gemma 3, Qwen2.5-VL, Mistral Small 3.1 같은 최신 모델 계열에 대해서도 그 경험을 최신 상태로 유지했다. 핵심 워크플로우 — `ollama pull` 후 프롬프트에 이미지 경로를 넣어 `ollama run`을 실행하거나, 문서화된 `/api/generate`/`/api/chat` HTTP 엔드포인트를 사용하는 방식 — 는 최초의 v0.1.15 릴리스 이후 안정적으로 유지되어 왔으며, 이는 그 위에 무언가를 구축하려는 사람들에게 그 자체로 Ollama의 장점이다. 학습 도구는 아니며 최신 독점 클라우드 멀티모달 성능에는 미치지 못하지만, 프라이빗하고 자체 호스팅되며 한계 비용이 제로인 이미지 이해 용도로는 여전히 가장 실용적인 진입점 중 하나로 남아 있다. 특정 모델을 더 깊이 알고 싶다면 PromptQuorum의 [LLaVA 리뷰](/ko/power-local-llm/llava-review)를, 전체 로컬 비전 모델 환경에서 작업별로 모델을 선택하고 싶다면 [로컬 비전 모델 비교](/ko/power-local-llm/local-vision-models-llava-ollama-2026)를 함께 참고하라.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 Ollama](https://github.com/ollama/ollama) — 저장소 생성일, 라이선스, 릴리스 이력.',
          '[Ollama v0.1.15 릴리스 노트](https://github.com/ollama/ollama/releases/tag/v0.1.15) — 2023년 12월 12일, 멀티모달/LLaVA 지원에 대한 최초 발표.',
          '[멀티모달 모델을 위한 Ollama의 새 엔진](https://ollama.com/blog/multimodal-models) — 2025년 5월의 멀티모달 엔진 재구축, Llama 4, Gemma 3, Qwen2.5-VL, Mistral Small 3.1을 다룸.',
          '[Ollama API 문서](https://github.com/ollama/ollama/blob/main/docs/api.md) — 이미지에 대한 `/api/generate` 및 `/api/chat`의 문서화된 요청/응답 형식.',
          '[Ollama 모델 라이브러리](https://ollama.com/library) — 본 글에 나열된 모든 모델을 확인하는 데 사용한 실시간 라이브러리이며, [llava](https://ollama.com/library/llava), [llama3.2-vision](https://ollama.com/library/llama3.2-vision), [qwen2.5vl](https://ollama.com/library/qwen2.5vl), [qwen3-vl](https://ollama.com/library/qwen3-vl), [gemma4](https://ollama.com/library/gemma4), [qwen3.5](https://ollama.com/library/qwen3.5), [qwen3.6](https://ollama.com/library/qwen3.6), [qwen3.8](https://ollama.com/library/qwen3.8), [qwen4](https://ollama.com/library/qwen4), [glm-ocr](https://ollama.com/library/glm-ocr), [minicpm-v](https://ollama.com/library/minicpm-v), [moondream](https://ollama.com/library/moondream), [granite3.2-vision](https://ollama.com/library/granite3.2-vision), [gemma3](https://ollama.com/library/gemma3), [llama4](https://ollama.com/library/llama4), [mistral-small3.1](https://ollama.com/library/mistral-small3.1)의 개별 페이지를 포함한다.',
          '[Ollama 이미지 생성(실험적)](https://ollama.com/blog/image-generation) — 2026년 1월 실험적 이미지 생성 발표.',
          '[v0.32.6 릴리스 노트](https://github.com/ollama/ollama/releases/tag/v0.32.6) — 이미지 생성이 일시적으로 제거되었음을 알린다.',
          '[Ollama 릴리스](https://github.com/ollama/ollama/releases) — 릴리스 이력. v0.40.22는 2026년 12월 5일 공개.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[LLaVA 리뷰(2026)](/ko/power-local-llm/llava-review) — LLaVA 자체를 심층적으로 다룬 리뷰로, 역사와 라이선스 관련 세부 사항을 포함한다.',
          '[로컬 비전 모델 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama 멀티모달 설정](/ko/power-local-llm/local-vision-models-llava-ollama-2026) — 현재의 로컬 비전 모델 전반을 작업별로 폭넓게 비교한다.',
          '[Ollama 최신 버전 2026: 용도별 추천 모델](/ko/local-llms/top-open-source-models-ollama) — 비전 이외 영역까지 포함한 Ollama의 더 넓은 모델 카탈로그와 인기 텍스트 모델.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama 비전 모델(2026): 이미지 모델을 로컬에서 실제로 실행하는 방법',
      description:
        'Ollama 비전 모델 2026: Ollama로 이미지 지원 모델을 실행하는 실전 가이드. 실제 pull/run 명령어, base64 이미지를 사용하는 /api/generate JSON 형식, 실제로 등록된 모델 목록.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/ollama-vision-models-review',
      inLanguage: 'ko',
      datePublished: '2026-09-06',
      dateModified: '2026-12-12',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Ollama로 비전 지원 모델을 실행 중이거나 고려 중인 개발자' },
      about: [
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'Multimodal AI' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ko/power-local-llm/ollama-vision-models-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Ollama 비전 모델(2026)', item: 'https://www.promptquorum.com/ko/power-local-llm/ollama-vision-models-review' },
      ],
    },
  },
}
