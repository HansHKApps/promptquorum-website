// LLaVA Review: The Foundational Open-Source Vision-Language Model
// Slug: llava-review
// Companion to: local-vision-models-llava-ollama-2026.ts (multi-model vision comparison hub),
// ollama-vision-models-review.ts (practical Ollama vision guide), and top-open-source-models-ollama.ts

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-en.webp',
    title: 'LLaVA Review: The Research Model That Started Local Vision AI',
    seoTitle: 'LLaVA Review: An Early Local Vision-Language Model',
    intro:
      'LLaVA (Large Language and Vision Assistant) is the open-source vision-language model that popularized a now-common design for local multimodal AI: a vision encoder feeding into a text-generating LLM. Created by researchers at the University of Wisconsin-Madison, Microsoft Research, and Columbia University, and distributed on [GitHub](https://github.com/haotian-liu/LLaVA) and via the [Ollama library](https://ollama.com/library/llava), it can now be run in a single command (`ollama run llava`). This review covers what LLaVA actually is, real installation and usage commands, its two-layer license (Apache-2.0 code plus base-model-dependent weight licenses), and where it now sits against newer local vision models — the honest picture for 2026.',
    metaDescription:
      'LLaVA review: the foundational open-source vision-language model from UW-Madison and Microsoft Research. Real Ollama commands, its Apache-2.0-plus-base-model license, and how it compares to newer local VLMs in 2026.',
    twitterDescription:
      'LLaVA review 2026: the research model that established the vision-encoder-plus-LLM pattern most local multimodal AI still follows. Real ollama run commands, the Apache-2.0-plus-base-model-license nuance, and an honest look at how it stacks up against newer options.',
    audience:
      'Developers evaluating local, self-hosted vision-language models who want to understand LLaVA\'s history, its actual licensing structure, and whether to use it or a newer model for a new project in 2026.',
    readTime: '13 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA review',
    targetKeywords: [
      'llava review',
      'llava ollama',
      'llava license',
      'llava vs qwen2.5-vl',
      'run llava locally',
      'llava vision model',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA (Large Language and Vision Assistant) is an open-source vision-language model that pairs a vision encoder with a text-generating LLM to answer questions about images.** Researchers at the University of Wisconsin-Madison, Microsoft Research, and Columbia University created it; it is published on [GitHub](https://github.com/haotian-liu/LLaVA) and commonly run through [Ollama](https://ollama.com/library/llava) (`ollama run llava`). The code is licensed under **Apache-2.0**. Checkpoint terms depend on the base model: the original and 13B builds use Vicuna (Llama 2 community license), while Ollama\'s default 7B tag is a Mistral-7B build. The official repository has had no update since August 12, 2024. For current alternatives, see PromptQuorum\'s [local vision models guide](/power-local-llm/local-vision-models-llava-ollama-2026).',
    quickAnswerTop: {
      en: {
        question: 'What is LLaVA and is it still worth using in 2026?',
        answer:
          'LLaVA is still worth using if you want a simple, widely documented way to run local image understanding: `ollama pull llava` gives you a working multimodal assistant. It popularized the pattern of a CLIP vision encoder projected into an LLM. The code is Apache-2.0, but checkpoint terms depend on the base model, so check the tag you pull: Ollama attaches an Apache-2.0 license file to the 7B and 34B tags and the Llama 2 community license to the 13B tag, and the project separately describes its data and checkpoints as research-only. The official repository has had no update since August 12, 2024, so for new projects also look at Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, or MiniCPM-V, which are newer. PromptQuorum has not benchmarked them against LLaVA for this review.',
        bullets: [
          'Created by researchers at UW-Madison, Microsoft Research, and Columbia University; NeurIPS 2023 oral presentation.',
          'Code license: Apache-2.0. Checkpoint terms depend on the base model (Vicuna/Llama 2, Mistral, or Yi).',
          'Runs via `ollama pull llava` (7B, 13B, or 34B) — a common way to use it, alongside the original repo\'s own Python inference scripts.',
          'Established the vision-encoder-plus-LLM pattern most local vision-language models still follow.',
          `Official repository: no update since August 12, 2024 (last commit on main May 11, 2024); ${starsFor('en')('llava')} stars, not archived.`,
          'Newer vision models exist (Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V); compare them for OCR, charts, and multilingual text.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'History: From a Research Paper to a Local AI Standard', anchor: 'history' },
      { label: 'What LLaVA Actually Does', anchor: 'what-it-does' },
      { label: 'Install and Run LLaVA: Step by Step', anchor: 'install-walkthrough' },
      { label: 'Real Usage Examples', anchor: 'usage-examples' },
      { label: 'License and Cost', anchor: 'license-cost' },
      { label: 'What LLaVA Is Not Good For', anchor: 'limitations' },
      { label: 'Alternatives to LLaVA', anchor: 'alternatives' },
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
            text: 'LLaVA is the open-source vision-language model from UW-Madison, Microsoft Research, and Columbia University that popularized the vision-encoder-plus-LLM design, with Apache-2.0 code, checkpoint terms that depend on each base model, and one-command setup through Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'It is a free AI model that can look at a picture and answer questions about it — the research project that proved this could work well and cheaply, now most easily run by typing `ollama run llava` and pointing it at an image file.',
          },
        ],
        items: [
          'Vision-language model combining a CLIP vision encoder with a text decoder: Vicuna in the original, also Mistral-7B and Yi-34B in LLaVA 1.6.',
          'Code license: Apache-2.0. Checkpoint terms follow the base model; Vicuna builds carry the Llama 2 community license.',
          'Runs via `ollama pull llava` in three sizes: 7B, 13B, and 34B.',
          `Official repository: no update since August 12, 2024; ${starsFor('en')('llava')} stars, not archived.`,
          'Popularized the vision-encoder-plus-LLM pattern that many later local vision-language models follow.',
          'The team\'s later work moved to LLaVA-NeXT and LLaVA-OneVision; other newer vision models include Qwen3-VL and Gemma 3.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Stale-project warning: the official LLaVA repository has had no update since August 12, 2024 (last commit on main May 11, 2024; latest release v1.2.0, January 31, 2024). The project may be unmaintained, so check its status before relying on it.',
          },
          {
            type: 'note',
            text: 'The original LLaVA project page states its data, code, and checkpoints are "intended and licensed for research use only", while the GitHub README says the project imposes no constraints beyond the original licenses of the data and base models. Read both before commercial use. See License and Cost below.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'History: From a Research Paper to a Local AI Standard',
        content: [
          '**LLaVA was created by Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee**, researchers affiliated with the University of Wisconsin-Madison, Microsoft Research, and Columbia University, and introduced in the 2023 paper "Visual Instruction Tuning," accepted as a NeurIPS 2023 oral presentation.',
          '**The paper\'s core idea was to generate multimodal instruction-following training data using GPT-4, then use that data to teach an open-source vision encoder and language model to follow visual instructions** — describing images, answering questions about them, and reasoning about visual content in a conversational format, at a fraction of the training cost of building a proprietary multimodal model from scratch.',
          '**LLaVA-1.5, released in October 2023, achieved state-of-the-art results on 11 benchmarks with only simple modifications to the original architecture** — mainly a higher-capacity vision-language connector and academic-task-oriented training data — while training in about one day on 8 A100 GPUs, according to the project\'s own page.',
          '**LLaVA-NeXT (also called LLaVA-1.6), released in January 2024, added support for higher-resolution image input via dynamic patching** (up to 672×672, or 336×1344 for wide/tall images), along with improved OCR and visual reasoning, and support for additional base LLMs beyond Vicuna.',
          `**The public [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) GitHub repository has ${starsFor('en')('llava')} stars** and is not marked archived, but its last update was on August 12, 2024, its last commit on the main branch on May 11, 2024, and its latest release (v1.2.0) on January 31, 2024.`,
          '**The work did not stop with this repository.** The team released further LLaVA-NeXT models in May 2024, including Llama-3 and Qwen-1.5 based checkpoints, then [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/) in August 2024 and LLaVA-Video in October 2024 in the [LLaVA-NeXT repository](https://github.com/LLaVA-VL/LLaVA-NeXT). The OneVision line continues in [a separate repository](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5) with a LLaVA-OneVision-2.5 release on November 18, 2026. PromptQuorum has not tested these successors.',
        ],
        faqs: [
          {
            q: 'Who created LLaVA?',
            a: 'LLaVA was created by Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee, researchers affiliated with the University of Wisconsin-Madison, Microsoft Research, and Columbia University, and introduced in the 2023 paper "Visual Instruction Tuning," a NeurIPS 2023 oral presentation.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'What LLaVA Actually Does',
        content: [
          'LLaVA connects a vision encoder to a large language model so the combined system can accept an image and text prompt together, then generate a natural-language response about the image — answering questions, describing scenes, reading visible text, and reasoning about visual content conversationally.',
        ],
        items: [
          '**CLIP encoder plus LLM decoder.** LLaVA uses a CLIP ViT-L/14 vision encoder to turn an image into visual features, projects them into the language model\'s embedding space through a connector module, and feeds the combined sequence into a base LLM: Vicuna originally, and also Mistral-7B or Yi-34B in LLaVA 1.6.',
          '**Visual instruction tuning.** Instead of training on raw image-caption pairs, LLaVA was fine-tuned on LLaVA-Instruct-150K, a dataset of multi-turn visual conversations generated by prompting GPT-4 with image captions and object-detection annotations — teaching the model to follow open-ended visual instructions rather than just generate captions.',
          '**Three model sizes via Ollama.** The Ollama library packages LLaVA 1.6 as 7B (4.7 GB, the default), 13B (8.0 GB), and 34B (20 GB). Larger models generally give more detailed descriptions but need more memory and run slower.',
          '**LLaVA-1.6 (LLaVA-NeXT) resolution improvements.** The current version supported through Ollama and the official repository handles higher input resolutions via dynamic patching, which noticeably improves text-reading and fine-detail tasks compared to the original 2023 release.',
          '**English-centric training.** LLaVA-Instruct-150K and the underlying benchmarks it was evaluated on are predominantly English-language, so out-of-the-box performance on non-English text within images is weaker than models specifically trained on multilingual document data.',
        ],
        note: 'LLaVA is best understood as the reference implementation of a now-common architecture, not a single fixed product — later community and commercial models (Llama 3.2 Vision, Qwen2.5-VL, MiniCPM-V) follow a similar vision-encoder-plus-LLM pattern with updated training data and higher-resolution encoders.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Install and Run LLaVA: Step by Step',
        content: 'This walkthrough covers the fastest, most common path (Ollama) and notes the original repository\'s own path for reference.',
        numberedItems: [
          {
            title: 'Install Ollama.',
            whyItMatters: 'Download and install [Ollama](https://ollama.com) for macOS, Linux, or Windows. This is the officially listed way to run LLaVA per its [Ollama library page](https://ollama.com/library/llava).',
          },
          {
            title: 'Pull a LLaVA model size.',
            whyItMatters: 'Run `ollama pull llava` for the default 7B model (~4.7 GB), or `ollama pull llava:13b` (~8.0 GB) or `ollama pull llava:34b` (~20 GB) for higher quality at the cost of more VRAM and disk space.',
          },
          {
            title: 'Run it with an image from the CLI.',
            whyItMatters: 'Run `ollama run llava "describe this image: ./photo.jpg"`, referencing a local image file path directly in the prompt text — no separate flag is required.',
          },
          {
            title: '(Alternative) Use the original repository for research-grade control.',
            whyItMatters: 'Clone [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA), run `pip install -e .`, and load a checkpoint from Hugging Face to get the training scripts, evaluation tools, and Gradio demo. The README covers Linux, with separate notes for macOS and Windows. This takes noticeably more setup than Ollama.',
          },
          {
            title: '(Optional) Call it programmatically via the Ollama API.',
            whyItMatters: 'POST to `http://localhost:11434/api/generate` with the image as a base64-encoded string in an `images` array, or use the official `ollama` Python or JavaScript library — see the code example below.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Real Usage Examples',
        content: [
          'These examples use Ollama\'s documented CLI syntax and HTTP API — the primary supported way to run LLaVA today.',
        ],
        codeBlock: `# Install and pull the model
# (download Ollama from https://ollama.com first)
ollama pull llava

# CLI: describe an image by referencing its file path in the prompt
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API (documented in Ollama's own docs/api.md) ---
# /api/generate with a base64-encoded image
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-encoded image data>"]
}'

# /api/chat with a base64-encoded image (multi-turn conversations)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-encoded image data>"] }
  ]
}'

# --- Python example using the official ollama library ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: 'The `images` field accepts base64-encoded image data for the raw HTTP API, documented in [Ollama\'s api.md](https://github.com/ollama/ollama/blob/main/docs/api.md); the official Python and JavaScript libraries accept a file path directly and handle the encoding for you, as shown above.',
        items: [
          '**Referencing a file path in the CLI prompt is enough** — Ollama detects the `.jpg`/`.png` path and attaches the image automatically; no separate `--image` flag exists.',
          '**Larger model sizes cost more VRAM and time.** The 7B model is the fastest and lowest-VRAM option; use 13B or 34B when description accuracy matters more than speed.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'License and Cost',
        content: [
          '**LLaVA\'s code, in the [official GitHub repository](https://github.com/haotian-liu/LLaVA), is licensed under Apache-2.0**, confirmed via the repository\'s LICENSE file and its GitHub-reported license metadata. Apache-2.0 is a permissive license: you may use, modify, and redistribute the code, including commercially, with attribution and a patent grant, and minimal other restriction.',
          '**Checkpoint terms depend on the base model.** The project\'s README says users must comply with the original licenses of the datasets and base models, naming the OpenAI terms of use (GPT-4 generated the training data) and the Llama community license for Llama 2 and Vicuna-v1.5. LLaVA-1.5 and the 13B Ollama tag are Vicuna builds, so the Llama 2 community license applies, including its acceptable-use rules and a separate Meta license for very large commercial services. LLaVA 1.6 also has Mistral-7B and Yi-34B builds; Ollama attaches an Apache-2.0 license file to its 7B and 34B tags.',
          '**LLaVA\'s original project page is stricter than the GitHub repository.** It describes the "data, code, and checkpoint" as "intended and licensed for research use only" and names the training dataset as CC BY-NC 4.0 (non-commercial). The GitHub README states that the project adds no constraints beyond the original licenses. These statements do not fully match, so do not pick the more convenient one without checking.',
          'None of this is legal advice. Before shipping LLaVA — or any fine-tuned checkpoint built on it — in a commercial product, read the GitHub LICENSE file, the project page\'s stated terms, the Llama 2 community license, and consult a lawyer for your specific base model and deployment.',
        ],
        faqs: [
          {
            q: 'What license does LLaVA use?',
            a: 'LLaVA\'s code is licensed under Apache-2.0. Checkpoint terms depend on the base model: Vicuna-based builds (LLaVA-1.5, Ollama\'s 13B tag) carry the Llama 2 community license, while Ollama attaches an Apache-2.0 license file to the 7B and 34B tags. The project page separately says the data, code, and checkpoints are for research use only, and the training dataset is CC BY-NC 4.0. This is not legal advice; read the terms for your specific checkpoint.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What LLaVA Is Not Good For',
        content: [
          'LLaVA remains a genuinely useful, well-documented model, but it is not the strongest choice for every vision task in 2026. It is the wrong tool for the following situations:',
        ],
        items: [
          '**Text-only tasks.** LLaVA is a vision-language model; for a pure text conversation with no image involved, use a dedicated text LLM (through Ollama or otherwise) — running a multimodal model for text-only chat wastes the VRAM its vision encoder occupies for no benefit.',
          '**Needing current-generation OCR or document understanding.** MiniCPM-V, Qwen2.5-VL, Qwen3-VL, and Llama 3.2 Vision were released with newer, document-oriented training. PromptQuorum has not benchmarked them against LLaVA for this review; test your own documents and see the [local vision models comparison](/power-local-llm/local-vision-models-llava-ollama-2026).',
          '**Reading non-English text in images.** LLaVA-Instruct-150K and the model\'s core training data are predominantly English. For Chinese, Japanese, Korean, or other non-Latin scripts, try a model trained on multilingual documents, such as Qwen2.5-VL or Qwen3-VL.',
          '**Precise numeric extraction from charts and graphs.** Like essentially every local vision-language model in 2026, LLaVA is unreliable at reading exact values off complex charts — verify any extracted numbers against the source data regardless of which model you use.',
          '**Expecting active development.** The official repository has had no update since August 12, 2024, so do not expect fixes or new checkpoints there. The team\'s later models are in [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) and [LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5).',
          '**A single, simple license story.** The code license, the base-model terms of each checkpoint, and the research-only statement on the project page do not fully line up, so LLaVA has no one-line license answer.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives to LLaVA',
        itemHeadings: true,
        columns: ['Tool', 'Best fit', 'License'],
        rows: [
          {
            'Tool': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision) (via Ollama)',
            'Best fit': 'General image Q&A; 11B and 90B sizes',
            'License': 'Llama 3.2 community; multimodal rights not granted to EU-domiciled persons or EU-based firms',
          },
          {
            'Tool': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl) (via Ollama)',
            'Best fit': 'OCR and multilingual documents; 3B to 72B',
            'License': 'Apache-2.0 (7B, 32B); Qwen licenses (3B, 72B)',
          },
          {
            'Tool': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            'Best fit': 'Newer Qwen vision line; Ollama sizes from 1.9 GB',
            'License': 'Apache-2.0',
          },
          {
            'Tool': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            'Best fit': 'Compact multimodal models; 4B is a 3.4 GB download',
            'License': 'Gemma Terms of Use',
          },
          {
            'Tool': '[MiniCPM-V](https://ollama.com/library/minicpm-v) (via Ollama)',
            'Best fit': 'Small 5.5 GB Ollama download',
            'License': 'Apache-2.0 (per OpenBMB)',
          },
          {
            'Tool': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (Hugging Face)',
            'Best fit': 'Open research VLM; no official Ollama library entry',
            'License': 'Apache-2.0 (Llama 3 base terms apply)',
          },
          {
            'Tool': 'Cloud vision APIs (GPT, Claude, Gemini)',
            'Best fit': 'Hosted models, no local hardware; images leave your machine',
            'License': 'Proprietary (paid API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is LLaVA?',
            a: 'LLaVA (Large Language and Vision Assistant) is an open-source vision-language model created by researchers at the University of Wisconsin-Madison, Microsoft Research, and Columbia University that combines a vision encoder with a large language model to answer questions about images, introduced in the 2023 paper "Visual Instruction Tuning."',
          },
          {
            q: 'Can I use LLaVA commercially?',
            a: 'LLaVA\'s code is Apache-2.0, which permits commercial use. The checkpoints follow their base models: Vicuna-based builds carry the Llama 2 community license, and other builds use other base licenses. The project page also describes data, code, and checkpoints as research-use-only and the training data as non-commercial (CC BY-NC 4.0). This is not legal advice; check all terms before commercial deployment.',
          },
          {
            q: 'How do I run LLaVA?',
            a: 'A simple way is via Ollama: install Ollama, run `ollama pull llava`, then `ollama run llava "describe this image: ./photo.jpg"`. The original repository also offers its own Python inference scripts and a Gradio demo for research-grade control.',
          },
          {
            q: 'What is the difference between LLaVA, LLaVA-1.5, and LLaVA-NeXT (LLaVA-1.6)?',
            a: 'LLaVA (2023) was the original architecture. LLaVA-1.5 (October 2023) improved benchmark results with a higher-capacity connector and better training data. LLaVA-NeXT, also called LLaVA-1.6 (January 2024), added higher-resolution image input via dynamic patching and improved OCR and visual reasoning. The version distributed through Ollama and the current GitHub repository reflects the LLaVA-1.6/NeXT improvements.',
          },
          {
            q: 'Is LLaVA still actively maintained?',
            a: 'The official repository is not marked archived, but its last update was on August 12, 2024 and its last commit on the main branch on May 11, 2024. Treat it as a finished research release. Related work continues in separate repositories such as LLaVA-NeXT and LLaVA-OneVision.',
          },
          {
            q: 'How does LLaVA compare to newer models like Qwen2.5-VL or Llama 3.2 Vision?',
            a: 'LLaVA popularized the design these models build on, but they are newer: Qwen2.5-VL, Qwen3-VL, and Llama 3.2 Vision were trained with later data and are positioned by their developers for documents and charts. PromptQuorum has not benchmarked them against LLaVA for this review. LLaVA remains attractive for easy setup and extensive tutorials.',
          },
          {
            q: 'Does Ollama actually support running LLaVA?',
            a: 'Yes — `ollama run llava` is an officially listed model on the [Ollama library](https://ollama.com/library/llava), available in 7B, 13B, and 34B sizes, and is one of the most common ways people run LLaVA today, alongside the original repository\'s own inference scripts.',
          },
          {
            q: 'What hardware do I need to run LLaVA?',
            a: 'The default 7B tag is a 4.7 GB download. The project README says LLaVA-1.5-7B with 4-bit quantization uses less than 8 GB of VRAM on one GPU, and LLaVA-13B with 4-bit can run with as little as 12 GB. Ollama can also run on CPU, more slowly. The 34B tag is a 20 GB download and needs considerably more memory.',
          },
          {
            q: 'Which base model does each LLaVA tag on Ollama use?',
            a: 'The default llava (7B) tag is a Mistral-7B based LLaVA 1.6 build, llava:13b is based on Vicuna 13B (Llama 2), and llava:34b uses the Yi-34B based build. Separate community-style tags such as llava-llama3 (5.5 GB) and llava-phi3 (2.9 GB) are also listed in the Ollama library.',
          },
          {
            q: 'Can LLaVA analyze video, and what came after it?',
            a: 'The models in Ollama\'s llava library take text and images, not video. The team\'s later work, LLaVA-NeXT video models, LLaVA-OneVision, and LLaVA-Video, adds video understanding in separate repositories.',
          },
          {
            q: 'How is LLaVA pronounced and what does the name stand for?',
            a: 'LLaVA stands for Large Language and Vision Assistant. The project page and README do not give an official pronunciation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LLaVA earned its place in local AI history: it showed that a vision encoder connected to an open LLM, trained on GPT-4-generated instruction data, could give useful image understanding on a research budget. Its code is Apache-2.0, but checkpoint terms depend on the base model and the project page says research use only, so check before commercial use. The official repository has had no update since August 12, 2024, and newer options such as Qwen3-VL, Gemma 3, Llama 3.2 Vision, and MiniCPM-V are worth testing first for OCR, charts, or non-English text. For an easy, well-documented start, `ollama run llava` still works. Compare options in PromptQuorum\'s [local vision models comparison](/power-local-llm/local-vision-models-llava-ollama-2026).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LLaVA on GitHub](https://github.com/haotian-liu/LLaVA) — the official repository: README, LICENSE, install instructions, and commit history.',
          '["Visual Instruction Tuning" paper (NeurIPS 2023)](https://llava-vl.github.io/) — the project homepage with paper links, licensing statements, and version history.',
          '[LLaVA on Ollama](https://ollama.com/library/llava) — the officially listed model page: sizes, description, and library metadata.',
          '[Ollama API documentation](https://github.com/ollama/ollama/blob/main/docs/api.md) — the documented `/api/generate` and `/api/chat` request/response shape for multimodal models.',
          '[LLaVA-NeXT blog](https://llava-vl.github.io/blog/2024-01-30-llava-next/): resolutions, base models, and model sizes of LLaVA 1.6.',
          '[LLaVA-NeXT repository](https://github.com/LLaVA-VL/LLaVA-NeXT): OneVision and video releases after the original project.',
          '[Llama 3.2 Acceptable Use Policy](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md): the EU restriction on multimodal models.',
          '[Local Vision Models 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama Multimodal Setup](/power-local-llm/local-vision-models-llava-ollama-2026) — PromptQuorum\'s broader comparison across current local vision models.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Vision Models 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama Multimodal Setup](/power-local-llm/local-vision-models-llava-ollama-2026) — the multi-model comparison hub this review complements with LLaVA-specific depth.',
          '[Ollama vision models](/power-local-llm/ollama-vision-models-review): how to run vision models with Ollama.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-de.webp',
    title: 'LLaVA-Rezension: Das Forschungsmodell, das lokale Vision-KI begründete',
    seoTitle: 'LLaVA-Rezension: Ein frühes lokales Vision-Language-Modell',
    intro:
      'LLaVA (Large Language and Vision Assistant) ist das quelloffene Vision-Language-Modell, das ein heute verbreitetes Design für lokale multimodale KI populär gemacht hat: ein Vision-Encoder, der in ein textgenerierendes LLM einspeist. Entwickelt von Forschern der University of Wisconsin-Madison, Microsoft Research und Columbia University, verbreitet auf [GitHub](https://github.com/haotian-liu/LLaVA) und über die [Ollama-Bibliothek](https://ollama.com/library/llava), lässt es sich heute mit einem einzigen Befehl starten (`ollama run llava`). Diese Rezension behandelt, was LLaVA tatsächlich ist, echte Installations- und Nutzungsbefehle, seine zweischichtige Lizenz (Apache-2.0-Code plus basismodellabhängige Gewichtslizenzen) und wo es 2026 im Vergleich zu neueren lokalen Vision-Modellen steht.',
    metaDescription:
      'LLaVA-Rezension: das grundlegende Open-Source-Vision-Language-Modell von UW-Madison und Microsoft Research. Echte Ollama-Befehle, die Apache-2.0-plus-Basismodell-Lizenz und der Vergleich mit neueren lokalen VLMs 2026.',
    twitterDescription:
      'LLaVA-Rezension 2026: das Forschungsmodell, das das Muster Vision-Encoder-plus-LLM begründete, dem die meiste lokale multimodale KI noch folgt. Echte ollama-run-Befehle, die Apache-2.0-plus-Basismodell-Lizenznuance und ein ehrlicher Vergleich mit neueren Optionen.',
    audience:
      'Entwickler, die lokale, selbst gehostete Vision-Language-Modelle evaluieren und LLaVAs Geschichte, seine tatsächliche Lizenzstruktur und die Frage verstehen wollen, ob sie es oder ein neueres Modell für ein neues Projekt 2026 verwenden sollten.',
    readTime: '13 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA Rezension',
    targetKeywords: [
      'llava test',
      'llava ollama',
      'llava lizenz',
      'llava vs qwen2.5-vl',
      'llava lokal ausführen',
      'llava vision modell',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA (Large Language and Vision Assistant) ist ein quelloffenes Vision-Language-Modell, das einen Vision-Encoder mit einem textgenerierenden LLM verbindet, um Fragen zu Bildern zu beantworten.** Entwickelt wurde es von Forschern der University of Wisconsin-Madison, von Microsoft Research und der Columbia University; es liegt auf [GitHub](https://github.com/haotian-liu/LLaVA) und wird meist über [Ollama](https://ollama.com/library/llava) ausgeführt (`ollama run llava`). Der Code steht unter **Apache-2.0**. Die Bedingungen der Checkpoints hängen vom Basismodell ab: Das Original und die 13B-Variante nutzen Vicuna (Llama-2-Community-Lizenz), der Standard-Tag 7B bei Ollama ist ein Mistral-7B-Build. Das offizielle Repository hat seit dem 12. August 2024 kein Update mehr erhalten. Aktuelle Alternativen zeigt PromptQuorums [Leitfaden zu lokalen Vision-Modellen](/de/power-local-llm/local-vision-models-llava-ollama-2026).',
    quickAnswerTop: {
      en: {
        question: 'Was ist LLaVA und lohnt es sich 2026 noch?',
        answer:
          'LLaVA lohnt sich weiterhin, wenn Sie einen einfachen, gut dokumentierten Weg zur lokalen Bildanalyse suchen: `ollama pull llava` liefert Ihnen einen funktionierenden multimodalen Assistenten. Es hat das Muster eines CLIP-Vision-Encoders populär gemacht, der in ein LLM projiziert wird. Der Code steht unter Apache-2.0, die Checkpoint-Bedingungen hängen jedoch vom Basismodell ab. Prüfen Sie deshalb den geladenen Tag: Ollama legt den 7B- und 34B-Tags eine Apache-2.0-Lizenzdatei bei und dem 13B-Tag die Llama-2-Community-Lizenz; zusätzlich bezeichnet das Projekt Daten und Checkpoints als reine Forschungsartefakte. Das offizielle Repository hat seit dem 12. August 2024 kein Update mehr erhalten. Für neue Projekte sollten Sie daher auch die neueren Modelle Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision oder MiniCPM-V prüfen. PromptQuorum hat sie für diese Rezension nicht gegen LLaVA getestet.',
        bullets: [
          'Entwickelt von Forschern der UW-Madison, Microsoft Research und Columbia University; NeurIPS-2023-Oral-Präsentation.',
          'Code-Lizenz: Apache-2.0. Checkpoint-Bedingungen hängen vom Basismodell ab (Vicuna/Llama 2, Mistral oder Yi).',
          'Läuft über `ollama pull llava` (7B, 13B oder 34B) — ein verbreiteter Weg, es zu nutzen, neben den eigenen Python-Inferenzskripten des Originalrepositorys.',
          'Begründete das Muster Vision-Encoder-plus-LLM, dem die meisten lokalen Vision-Language-Modelle noch folgen.',
          `Offizielles Repository: kein Update seit dem 12. August 2024 (letzter Commit auf main am 11. Mai 2024); ${starsFor('de')('llava')} Sterne, nicht archiviert.`,
          'Es gibt neuere Vision-Modelle (Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V); vergleichen Sie sie bei OCR, Diagrammen und mehrsprachigem Text.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Geschichte: Von einem Forschungspapier zum lokalen KI-Standard', anchor: 'history' },
      { label: 'Was LLaVA tatsächlich tut', anchor: 'what-it-does' },
      { label: 'LLaVA installieren und ausführen: Schritt für Schritt', anchor: 'install-walkthrough' },
      { label: 'Echte Nutzungsbeispiele', anchor: 'usage-examples' },
      { label: 'Lizenz und Kosten', anchor: 'license-cost' },
      { label: 'Wofür LLaVA nicht geeignet ist', anchor: 'limitations' },
      { label: 'Alternativen zu LLaVA', anchor: 'alternatives' },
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
            text: 'LLaVA ist das quelloffene Vision-Language-Modell von UW-Madison, Microsoft Research und Columbia University, das das Design aus Vision-Encoder und LLM populär gemacht hat, mit Apache-2.0-Code, vom jeweiligen Basismodell abhängigen Checkpoint-Bedingungen und Einrichtung per einzelnem Ollama-Befehl.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist ein kostenloses KI-Modell, das ein Bild betrachten und Fragen dazu beantworten kann — das Forschungsprojekt, das bewies, dass dies gut und günstig funktionieren kann, heute am einfachsten ausführbar, indem man `ollama run llava` eintippt und auf eine Bilddatei verweist.',
          },
        ],
        items: [
          'Vision-Language-Modell aus einem CLIP-Vision-Encoder und einem Text-Decoder: im Original Vicuna, in LLaVA 1.6 auch Mistral-7B und Yi-34B.',
          'Code-Lizenz: Apache-2.0. Checkpoint-Bedingungen folgen dem Basismodell; Vicuna-Builds tragen die Llama-2-Community-Lizenz.',
          'Läuft über `ollama pull llava` in drei Größen: 7B, 13B und 34B.',
          `Offizielles Repository: kein Update seit dem 12. August 2024; ${starsFor('de')('llava')} Sterne, nicht archiviert.`,
          'Machte das Muster Vision-Encoder plus LLM populär, dem viele spätere lokale Vision-Language-Modelle folgen.',
          'Die spätere Arbeit des Teams findet in LLaVA-NeXT und LLaVA-OneVision statt; weitere neuere Vision-Modelle sind Qwen3-VL und Gemma 3.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Warnung: Das offizielle LLaVA-Repository hat seit dem 12. August 2024 kein Update erhalten (letzter Commit auf main am 11. Mai 2024; neuestes Release v1.2.0 vom 31. Januar 2024). Das Projekt wird möglicherweise nicht mehr gepflegt; prüfen Sie den Stand, bevor Sie sich darauf verlassen.',
          },
          {
            type: 'note',
            text: 'Die ursprüngliche LLaVA-Projektseite erklärt Daten, Code und Checkpoints als „intended and licensed for research use only“ (nur für Forschung), während das GitHub-README sagt, das Projekt erlege über die Originallizenzen der Daten und Basismodelle hinaus keine Beschränkungen auf. Lesen Sie beides vor kommerzieller Nutzung. Siehe unten „Lizenz und Kosten“.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Geschichte: Von einem Forschungspapier zum lokalen KI-Standard',
        content: [
          '**LLaVA wurde von Haotian Liu, Chunyuan Li, Qingyang Wu und Yong Jae Lee entwickelt**, Forschern mit Zugehörigkeit zur University of Wisconsin-Madison, Microsoft Research und Columbia University, und im Paper „Visual Instruction Tuning" von 2023 vorgestellt, akzeptiert als NeurIPS-2023-Oral-Präsentation.',
          '**Die Kernidee des Papers war, multimodale Instruction-Following-Trainingsdaten mit GPT-4 zu generieren** und diese Daten dann zu nutzen, um einem quelloffenen Vision-Encoder und Sprachmodell beizubringen, visuellen Anweisungen zu folgen — Bilder zu beschreiben, Fragen dazu zu beantworten und über visuelle Inhalte im Gesprächsformat nachzudenken, zu einem Bruchteil der Trainingskosten eines proprietären multimodalen Modells von Grund auf.',
          '**LLaVA-1.5, veröffentlicht im Oktober 2023, erzielte State-of-the-Art-Ergebnisse auf 11 Benchmarks mit nur einfachen Modifikationen der ursprünglichen Architektur** — hauptsächlich ein leistungsfähigerer Vision-Language-Connector und akademisch ausgerichtete Trainingsdaten — bei einer Trainingszeit von etwa einem Tag auf 8 A100-GPUs, laut der eigenen Projektseite.',
          '**LLaVA-NeXT (auch LLaVA-1.6 genannt), veröffentlicht im Januar 2024, fügte Unterstützung für höher aufgelöste Bildeingaben über dynamisches Patching hinzu** (bis zu 672×672 oder 336×1344 für breite/hohe Bilder), zusammen mit verbesserter OCR und visuellem Schlussfolgern sowie Unterstützung für weitere Basis-LLMs jenseits von Vicuna.',
          `**Das öffentliche GitHub-Repository [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) hat ${starsFor('de')('llava')} Sterne** und ist nicht als archiviert markiert; das letzte Update stammt jedoch vom 12. August 2024, der letzte Commit im Hauptbranch vom 11. Mai 2024 und das neueste Release (v1.2.0) vom 31. Januar 2024.`,
          '**Die Arbeit endete nicht mit diesem Repository.** Das Team veröffentlichte im Mai 2024 weitere LLaVA-NeXT-Modelle, darunter Checkpoints auf Basis von Llama 3 und Qwen 1.5, dann im August 2024 [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/) und im Oktober 2024 LLaVA-Video im [LLaVA-NeXT-Repository](https://github.com/LLaVA-VL/LLaVA-NeXT). Die OneVision-Reihe wird in [einem eigenen Repository](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5) fortgeführt, mit LLaVA-OneVision-2.5 vom 18. November 2026. PromptQuorum hat diese Nachfolger nicht getestet.',
        ],
        faqs: [
          {
            q: 'Wer hat LLaVA entwickelt?',
            a: 'LLaVA wurde von Haotian Liu, Chunyuan Li, Qingyang Wu und Yong Jae Lee entwickelt, Forschern mit Zugehörigkeit zur University of Wisconsin-Madison, Microsoft Research und Columbia University, und im Paper „Visual Instruction Tuning" von 2023 vorgestellt, einer NeurIPS-2023-Oral-Präsentation.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Was LLaVA tatsächlich tut',
        content: [
          'LLaVA verbindet einen Vision-Encoder mit einem großen Sprachmodell, sodass das kombinierte System ein Bild und einen Textprompt gemeinsam entgegennehmen und daraufhin eine natürlichsprachliche Antwort zum Bild erzeugen kann — Fragen beantworten, Szenen beschreiben, sichtbaren Text lesen und im Gesprächsformat über visuelle Inhalte nachdenken.',
        ],
        items: [
          '**CLIP-Encoder plus LLM-Decoder.** LLaVA wandelt ein Bild mit einem CLIP-ViT-L/14-Vision-Encoder in visuelle Merkmale um, projiziert diese über ein Konnektormodul in den Embedding-Raum des Sprachmodells und speist die kombinierte Sequenz in ein Basis-LLM ein: ursprünglich Vicuna, in LLaVA 1.6 auch Mistral-7B oder Yi-34B.',
          '**Visual Instruction Tuning.** Statt auf rohen Bild-Beschriftung-Paaren zu trainieren, wurde LLaVA auf LLaVA-Instruct-150K feinabgestimmt, einem Datensatz mehrstufiger visueller Konversationen, die durch Prompting von GPT-4 mit Bildbeschriftungen und Objekterkennungsannotationen generiert wurden — was dem Modell beibringt, offenen visuellen Anweisungen zu folgen, statt nur Bildunterschriften zu generieren.',
          '**Drei Modellgrößen über Ollama.** Die Ollama-Bibliothek bietet LLaVA 1.6 als 7B (4,7 GB, Standard), 13B (8,0 GB) und 34B (20 GB). Größere Modelle liefern meist detailliertere Beschreibungen, brauchen aber mehr Speicher und laufen langsamer.',
          '**LLaVA-1.6-(LLaVA-NeXT)-Auflösungsverbesserungen.** Die aktuelle, über Ollama und das offizielle Repository unterstützte Version verarbeitet höhere Eingabeauflösungen über dynamisches Patching, was Textlese- und Feindetailaufgaben im Vergleich zur ursprünglichen Version von 2023 merklich verbessert.',
          '**Englischzentriertes Training.** LLaVA-Instruct-150K und die zugrunde liegenden Benchmarks, gegen die es evaluiert wurde, sind überwiegend englischsprachig, sodass die Leistung bei nicht-englischem Text in Bildern out-of-the-box schwächer ist als bei Modellen, die speziell auf mehrsprachigen Dokumentdaten trainiert wurden.',
        ],
        note: 'LLaVA versteht sich am besten als Referenzimplementierung einer heute verbreiteten Architektur, nicht als einzelnes festes Produkt — spätere Community- und kommerzielle Modelle (Llama 3.2 Vision, Qwen2.5-VL, MiniCPM-V) folgen einem ähnlichen Muster aus Vision-Encoder plus LLM, mit aktualisierten Trainingsdaten und höher auflösenden Encodern.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'LLaVA installieren und ausführen: Schritt für Schritt',
        content: 'Diese Anleitung behandelt den schnellsten, gängigsten Weg (Ollama) und verweist auf den eigenen Weg des Originalrepositorys als Referenz.',
        numberedItems: [
          {
            title: 'Ollama installieren.',
            whyItMatters: 'Laden Sie [Ollama](https://ollama.com) für macOS, Linux oder Windows herunter und installieren Sie es. Dies ist der offiziell aufgeführte Weg, LLaVA laut seiner [Ollama-Bibliotheksseite](https://ollama.com/library/llava) auszuführen.',
          },
          {
            title: 'Eine LLaVA-Modellgröße herunterladen.',
            whyItMatters: 'Führen Sie `ollama pull llava` für das Standardmodell 7B (~4,7 GB) aus, oder `ollama pull llava:13b` (~8,0 GB) beziehungsweise `ollama pull llava:34b` (~20 GB) für höhere Qualität auf Kosten von mehr VRAM und Speicherplatz.',
          },
          {
            title: 'Mit einem Bild über die CLI ausführen.',
            whyItMatters: 'Führen Sie `ollama run llava "describe this image: ./photo.jpg"` aus und verweisen Sie dabei direkt im Prompttext auf einen lokalen Bilddateipfad — es ist kein separates Flag erforderlich.',
          },
          {
            title: '(Alternative) Das Originalrepository für forschungsgerechte Kontrolle nutzen.',
            whyItMatters: 'Klonen Sie [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA), führen Sie `pip install -e .` aus und laden Sie einen Checkpoint von Hugging Face, um Trainingsskripte, Evaluationswerkzeuge und die Gradio-Demo zu nutzen. Das README beschreibt Linux, für macOS und Windows gibt es eigene Hinweise. Der Aufwand ist deutlich höher als mit Ollama.',
          },
          {
            title: '(Optional) Programmatisch über die Ollama-API aufrufen.',
            whyItMatters: 'Senden Sie eine POST-Anfrage an `http://localhost:11434/api/generate` mit dem Bild als Base64-kodiertem String in einem `images`-Array, oder nutzen Sie die offizielle `ollama`-Python- oder JavaScript-Bibliothek — siehe Codebeispiel unten.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Echte Nutzungsbeispiele',
        content: [
          'Diese Beispiele verwenden die dokumentierte CLI-Syntax und HTTP-API von Ollama — den primären unterstützten Weg, LLaVA heute auszuführen.',
        ],
        codeBlock: `# Installieren und das Modell herunterladen
# (zuerst Ollama von https://ollama.com herunterladen)
ollama pull llava

# CLI: ein Bild beschreiben, indem der Dateipfad im Prompt referenziert wird
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP-API (dokumentiert in Ollamas eigener docs/api.md) ---
# /api/generate mit einem Base64-kodierten Bild
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<base64-kodierte Bilddaten>"]
}'

# /api/chat mit einem Base64-kodierten Bild (mehrstufige Konversationen)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<base64-kodierte Bilddaten>"] }
  ]
}'

# --- Python-Beispiel mit der offiziellen ollama-Bibliothek ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: 'Das Feld `images` akzeptiert Base64-kodierte Bilddaten für die rohe HTTP-API, dokumentiert in [Ollamas api.md](https://github.com/ollama/ollama/blob/main/docs/api.md); die offiziellen Python- und JavaScript-Bibliotheken akzeptieren direkt einen Dateipfad und übernehmen die Kodierung für Sie, wie oben gezeigt.',
        items: [
          '**Das Referenzieren eines Dateipfads im CLI-Prompt genügt** — Ollama erkennt den `.jpg`/`.png`-Pfad und hängt das Bild automatisch an; es gibt kein separates `--image`-Flag.',
          '**Größere Modellgrößen kosten mehr VRAM und Zeit.** Das 7B-Modell ist die schnellste Option mit dem geringsten VRAM-Bedarf; nutzen Sie 13B oder 34B, wenn die Beschreibungsgenauigkeit wichtiger ist als die Geschwindigkeit.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Lizenz und Kosten',
        content: [
          '**LLaVAs Code im [offiziellen GitHub-Repository](https://github.com/haotian-liu/LLaVA) steht unter Apache-2.0**, bestätigt über die LICENSE-Datei des Repositorys und dessen von GitHub gemeldete Lizenzmetadaten. Apache-2.0 ist eine freizügige Lizenz: Sie dürfen den Code nutzen, verändern und weitergeben, auch kommerziell, mit Namensnennung und einer Patentgewährung, sowie minimalen weiteren Einschränkungen.',
          '**Die Checkpoint-Bedingungen hängen vom Basismodell ab.** Laut README müssen Nutzer die Originallizenzen der Datensätze und Basismodelle einhalten; genannt werden die OpenAI-Nutzungsbedingungen (GPT-4 erzeugte die Trainingsdaten) und die Llama-Community-Lizenz für Llama 2 und Vicuna-v1.5. LLaVA-1.5 und der 13B-Tag bei Ollama sind Vicuna-Builds, für sie gilt die Llama-2-Community-Lizenz samt Nutzungsrichtlinie und gesonderter Meta-Lizenz für sehr große kommerzielle Dienste. LLaVA 1.6 gibt es auch mit Mistral-7B und Yi-34B; Ollama legt den 7B- und 34B-Tags eine Apache-2.0-Lizenzdatei bei.',
          '**Die ursprüngliche Projektseite ist strenger als das GitHub-Repository.** Sie bezeichnet „data, code, and checkpoint“ als „intended and licensed for research use only“ und nennt den Trainingsdatensatz CC BY-NC 4.0 (nicht kommerziell). Das GitHub-README sagt, das Projekt füge den Originallizenzen keine Beschränkungen hinzu. Diese Aussagen passen nicht vollständig zusammen; wählen Sie nicht ungeprüft die bequemere.',
          'Nichts davon ist Rechtsberatung. Lesen Sie vor dem Einsatz von LLaVA — oder jedem darauf aufbauenden feinabgestimmten Checkpoint — in einem kommerziellen Produkt die GitHub-LICENSE-Datei, die auf der Projektseite genannten Bedingungen, die Llama-2-Community-Lizenz, und konsultieren Sie einen Anwalt für Ihr spezifisches Basismodell und Deployment.',
        ],
        faqs: [
          {
            q: 'Welche Lizenz verwendet LLaVA?',
            a: 'Der Code von LLaVA steht unter Apache-2.0. Die Checkpoint-Bedingungen hängen vom Basismodell ab: Vicuna-Builds (LLaVA-1.5, der 13B-Tag bei Ollama) tragen die Llama-2-Community-Lizenz, den 7B- und 34B-Tags legt Ollama eine Apache-2.0-Lizenzdatei bei. Die Projektseite erklärt Daten, Code und Checkpoints zusätzlich als nur für Forschung bestimmt, der Trainingsdatensatz steht unter CC BY-NC 4.0. Dies ist keine Rechtsberatung; prüfen Sie die Bedingungen Ihres konkreten Checkpoints.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Wofür LLaVA nicht geeignet ist',
        content: [
          'LLaVA bleibt ein wirklich nützliches, gut dokumentiertes Modell, ist jedoch 2026 nicht mehr die stärkste Wahl für jede Vision-Aufgabe. Es ist das falsche Werkzeug für die folgenden Situationen:',
        ],
        items: [
          '**Reine Textaufgaben.** LLaVA ist ein Vision-Language-Modell; für ein reines Textgespräch ohne Bildbeteiligung nutzen Sie ein dediziertes Text-LLM (über Ollama oder anderweitig) — ein multimodales Modell für reinen Textchat auszuführen verschwendet den VRAM, den sein Vision-Encoder ohne jeden Nutzen belegt.',
          '**Wenn Sie OCR oder Dokumentenverständnis der aktuellen Generation brauchen.** MiniCPM-V, Qwen2.5-VL, Qwen3-VL und Llama 3.2 Vision erschienen mit neuerem, dokumentorientiertem Training. PromptQuorum hat sie für diese Rezension nicht gegen LLaVA getestet; prüfen Sie eigene Dokumente und den [Vergleich lokaler Vision-Modelle](/de/power-local-llm/local-vision-models-llava-ollama-2026).',
          '**Nicht-englischen Text in Bildern lesen.** LLaVA-Instruct-150K und die wichtigsten Trainingsdaten sind überwiegend englisch. Für Chinesisch, Japanisch, Koreanisch oder andere nicht-lateinische Schriften probieren Sie ein mehrsprachig auf Dokumenten trainiertes Modell wie Qwen2.5-VL oder Qwen3-VL.',
          '**Präzise numerische Extraktion aus Diagrammen und Grafiken.** Wie im Grunde jedes lokale Vision-Language-Modell 2026 ist LLaVA unzuverlässig beim Ablesen exakter Werte aus komplexen Diagrammen — überprüfen Sie extrahierte Zahlen stets gegen die Quelldaten, unabhängig davon, welches Modell Sie verwenden.',
          '**Wenn Sie aktive Weiterentwicklung erwarten.** Das offizielle Repository hat seit dem 12. August 2024 kein Update erhalten; rechnen Sie dort nicht mit Korrekturen oder neuen Checkpoints. Spätere Modelle des Teams finden Sie in [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) und [LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5).',
          '**Wenn Sie eine einfache Lizenzlage brauchen.** Code-Lizenz, Basismodell-Bedingungen der Checkpoints und der Forschungsvorbehalt der Projektseite passen nicht vollständig zusammen; eine Antwort in einem Satz gibt es nicht.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen zu LLaVA',
        itemHeadings: true,
        columns: ['Tool', 'Am besten für', 'Lizenz'],
        rows: [
          {
            'Tool': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision) (über Ollama)',
            'Am besten für': 'Allgemeine Bildfragen; Größen 11B und 90B',
            'Lizenz': 'Llama-3.2-Community; keine multimodalen Rechte bei Wohnsitz oder Hauptgeschäftssitz in der EU',
          },
          {
            'Tool': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl) (über Ollama)',
            'Am besten für': 'OCR und mehrsprachige Dokumente; 3B bis 72B',
            'Lizenz': 'Apache-2.0 (7B, 32B); Qwen-Lizenzen (3B, 72B)',
          },
          {
            'Tool': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            'Am besten für': 'Neuere Qwen-Vision-Reihe; Ollama-Größen ab 1,9 GB',
            'Lizenz': 'Apache-2.0',
          },
          {
            'Tool': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            'Am besten für': 'Kompakte multimodale Modelle; 4B ist ein 3,4-GB-Download',
            'Lizenz': 'Gemma-Nutzungsbedingungen',
          },
          {
            'Tool': '[MiniCPM-V](https://ollama.com/library/minicpm-v) (über Ollama)',
            'Am besten für': 'Kleiner Ollama-Download (5,5 GB)',
            'Lizenz': 'Apache-2.0 (laut OpenBMB)',
          },
          {
            'Tool': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (Hugging Face)',
            'Am besten für': 'Offenes Forschungs-VLM; kein offizieller Ollama-Eintrag',
            'Lizenz': 'Apache-2.0 (Llama-3-Basisbedingungen gelten)',
          },
          {
            'Tool': 'Cloud-Vision-APIs (GPT, Claude, Gemini)',
            'Am besten für': 'Gehostete Modelle, keine lokale Hardware; Bilder verlassen Ihren Rechner',
            'Lizenz': 'Proprietär (kostenpflichtige API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist LLaVA?',
            a: 'LLaVA (Large Language and Vision Assistant) ist ein quelloffenes Vision-Language-Modell von Forschern der University of Wisconsin-Madison, Microsoft Research und Columbia University, das einen Vision-Encoder mit einem großen Sprachmodell kombiniert, um Fragen zu Bildern zu beantworten, vorgestellt im Paper „Visual Instruction Tuning" von 2023.',
          },
          {
            q: 'Darf ich LLaVA kommerziell nutzen?',
            a: 'Der Code von LLaVA steht unter Apache-2.0 und darf kommerziell genutzt werden. Die Checkpoints folgen ihren Basismodellen: Vicuna-Builds tragen die Llama-2-Community-Lizenz, andere Builds andere Basislizenzen. Die Projektseite erklärt Daten, Code und Checkpoints außerdem als nur für Forschung und die Trainingsdaten als nicht kommerziell (CC BY-NC 4.0). Dies ist keine Rechtsberatung; prüfen Sie alle Bedingungen vor dem kommerziellen Einsatz.',
          },
          {
            q: 'Wie führe ich LLaVA aus?',
            a: 'Ein einfacher Weg führt über Ollama: Ollama installieren, `ollama pull llava` ausführen, dann `ollama run llava "describe this image: ./photo.jpg"`. Das Originalrepository bietet zudem eigene Python-Inferenzskripte und eine Gradio-Demo für forschungsgerechte Kontrolle.',
          },
          {
            q: 'Was ist der Unterschied zwischen LLaVA, LLaVA-1.5 und LLaVA-NeXT (LLaVA-1.6)?',
            a: 'LLaVA (2023) war die ursprüngliche Architektur. LLaVA-1.5 (Oktober 2023) verbesserte die Benchmark-Ergebnisse mit einem leistungsfähigeren Connector und besseren Trainingsdaten. LLaVA-NeXT, auch LLaVA-1.6 genannt (Januar 2024), fügte höher aufgelöste Bildeingaben über dynamisches Patching hinzu und verbesserte OCR und visuelles Schlussfolgern. Die über Ollama und das aktuelle GitHub-Repository verbreitete Version spiegelt die Verbesserungen von LLaVA-1.6/NeXT wider.',
          },
          {
            q: 'Wird LLaVA noch aktiv gepflegt?',
            a: 'Das offizielle Repository ist nicht als archiviert markiert, das letzte Update stammt aber vom 12. August 2024 und der letzte Commit im Hauptbranch vom 11. Mai 2024. Betrachten Sie es als abgeschlossene Forschungsveröffentlichung. Verwandte Arbeit läuft in eigenen Repositorys wie LLaVA-NeXT und LLaVA-OneVision weiter.',
          },
          {
            q: 'Wie schneidet LLaVA im Vergleich zu neueren Modellen wie Qwen2.5-VL oder Llama 3.2 Vision ab?',
            a: 'LLaVA hat das Design populär gemacht, auf dem diese Modelle aufbauen, sie sind aber neuer: Qwen2.5-VL, Qwen3-VL und Llama 3.2 Vision wurden mit späteren Daten trainiert und werden von ihren Entwicklern für Dokumente und Diagramme positioniert. PromptQuorum hat sie für diese Rezension nicht gegen LLaVA getestet. LLaVA bleibt wegen der einfachen Einrichtung und vieler Anleitungen attraktiv.',
          },
          {
            q: 'Unterstützt Ollama tatsächlich das Ausführen von LLaVA?',
            a: 'Ja — `ollama run llava` ist ein offiziell aufgeführtes Modell in der [Ollama-Bibliothek](https://ollama.com/library/llava), verfügbar in den Größen 7B, 13B und 34B, und ist heute einer der gängigsten Wege, LLaVA auszuführen, neben den eigenen Inferenzskripten des Originalrepositorys.',
          },
          {
            q: 'Welche Hardware benötige ich, um LLaVA auszuführen?',
            a: 'Der Standard-Tag 7B ist ein Download von 4,7 GB. Laut Projekt-README braucht LLaVA-1.5-7B mit 4-Bit-Quantisierung weniger als 8 GB VRAM auf einer GPU, LLaVA-13B mit 4 Bit läuft ab 12 GB. Ollama läuft auch auf der CPU, aber langsamer. Der 34B-Tag ist 20 GB groß und braucht deutlich mehr Speicher.',
          },
          {
            q: 'Welches Basismodell nutzt welcher LLaVA-Tag bei Ollama?',
            a: 'Der Standard-Tag llava (7B) ist ein LLaVA-1.6-Build auf Mistral-7B, llava:13b basiert auf Vicuna 13B (Llama 2) und llava:34b auf Yi-34B. In der Ollama-Bibliothek stehen zudem eigene Tags wie llava-llama3 (5,5 GB) und llava-phi3 (2,9 GB).',
          },
          {
            q: 'Kann LLaVA Videos analysieren, und was kam danach?',
            a: 'Die Modelle in Ollamas llava-Bibliothek verarbeiten Text und Bilder, keine Videos. Spätere Arbeiten des Teams – die LLaVA-NeXT-Videomodelle, LLaVA-OneVision und LLaVA-Video – bieten Videoverständnis in eigenen Repositorys.',
          },
          {
            q: 'Wie spricht man LLaVA aus, und wofür steht der Name?',
            a: 'LLaVA steht für Large Language and Vision Assistant. Projektseite und README nennen keine offizielle Aussprache.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'LLaVA hat seinen Platz in der Geschichte lokaler KI verdient: Es zeigte, dass ein Vision-Encoder an einem offenen LLM, trainiert mit von GPT-4 erzeugten Instruktionsdaten, mit Forschungsbudget nützliches Bildverständnis liefern kann. Der Code steht unter Apache-2.0, die Checkpoint-Bedingungen hängen aber vom Basismodell ab, und die Projektseite spricht von reiner Forschungsnutzung – prüfen Sie das vor kommerziellem Einsatz. Das offizielle Repository hat seit dem 12. August 2024 kein Update erhalten; für OCR, Diagramme oder nicht-englischen Text sollten Sie zuerst neuere Optionen wie Qwen3-VL, Gemma 3, Llama 3.2 Vision oder MiniCPM-V testen. Für einen einfachen, gut dokumentierten Einstieg funktioniert `ollama run llava` weiterhin. Mehr im [Vergleich lokaler Vision-Modelle](/de/power-local-llm/local-vision-models-llava-ollama-2026).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LLaVA auf GitHub](https://github.com/haotian-liu/LLaVA) — das offizielle Repository: README, LICENSE, Installationsanleitung und Commit-Historie.',
          '["Visual Instruction Tuning"-Paper (NeurIPS 2023)](https://llava-vl.github.io/) — die Projekt-Homepage mit Paper-Links, Lizenzaussagen und Versionsgeschichte.',
          '[LLaVA auf Ollama](https://ollama.com/library/llava) — die offiziell aufgeführte Modellseite: Größen, Beschreibung und Bibliotheksmetadaten.',
          '[Ollama-API-Dokumentation](https://github.com/ollama/ollama/blob/main/docs/api.md) — die dokumentierte Form der `/api/generate`- und `/api/chat`-Anfragen/Antworten für multimodale Modelle.',
          '[LLaVA-NeXT-Blog](https://llava-vl.github.io/blog/2024-01-30-llava-next/): Auflösungen, Basismodelle und Modellgrößen von LLaVA 1.6.',
          '[LLaVA-NeXT-Repository](https://github.com/LLaVA-VL/LLaVA-NeXT): OneVision- und Video-Veröffentlichungen nach dem Originalprojekt.',
          '[Nutzungsrichtlinie zu Llama 3.2](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md): die EU-Einschränkung für multimodale Modelle.',
          '[Lokale Vision-Modelle 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama-Multimodal-Setup](/de/power-local-llm/local-vision-models-llava-ollama-2026) — PromptQuorums breiterer Vergleich aktueller lokaler Vision-Modelle.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Lokale Vision-Modelle 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama-Multimodal-Setup](/de/power-local-llm/local-vision-models-llava-ollama-2026) — der Vergleichs-Hub mehrerer Modelle, den diese Rezension mit LLaVA-spezifischer Tiefe ergänzt.',
          '[Vision-Modelle mit Ollama](/de/power-local-llm/ollama-vision-models-review): Vision-Modelle mit Ollama ausführen.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-fr.webp',
    title: 'LLaVA: avis — le modèle de recherche à l\'origine de l\'IA visuelle locale',
    seoTitle: 'LLaVA: avis — un modèle vision-langage local précoce',
    intro:
      'LLaVA (Large Language and Vision Assistant) est le modèle vision-langage open source qui a popularisé une architecture aujourd\'hui répandue dans l\'IA multimodale locale : un encodeur visuel alimentant un LLM générateur de texte. Créé par des chercheurs de l\'université du Wisconsin-Madison, de Microsoft Research et de l\'université Columbia, distribué sur [GitHub](https://github.com/haotian-liu/LLaVA) et via la [bibliothèque Ollama](https://ollama.com/library/llava), il peut désormais être exécuté en une seule commande (`ollama run llava`). Cet avis couvre ce qu\'est réellement LLaVA, de vraies commandes d\'installation et d\'utilisation, sa licence à deux niveaux (code Apache-2.0 plus licences de poids dépendantes du modèle de base), et sa place actuelle face aux modèles de vision locaux plus récents — le tableau honnête pour 2026.',
    metaDescription:
      'Avis LLaVA : le modèle vision-langage open source fondateur de l\'UW-Madison et de Microsoft Research. Vraies commandes Ollama, sa licence Apache-2.0 plus modèle de base, et sa comparaison aux VLM locaux plus récents en 2026.',
    twitterDescription:
      'Avis LLaVA 2026 : le modèle de recherche qui a établi le schéma encodeur-visuel-plus-LLM que suit encore la plupart de l\'IA multimodale locale. Vraies commandes ollama run, la nuance de licence Apache-2.0 plus modèle de base, et un regard honnête sur sa place face aux options plus récentes.',
    audience:
      'Développeurs évaluant des modèles vision-langage locaux et auto-hébergés qui veulent comprendre l\'histoire de LLaVA, sa structure de licence réelle, et s\'il faut l\'utiliser ou opter pour un modèle plus récent pour un nouveau projet en 2026.',
    readTime: '13 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA avis',
    targetKeywords: [
      'llava avis',
      'llava ollama',
      'llava licence',
      'llava vs qwen2.5-vl',
      'exécuter llava localement',
      'llava modèle vision',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA (Large Language and Vision Assistant) est un modèle vision-langage open source qui associe un encodeur visuel à un LLM pour répondre à des questions sur des images.** Des chercheurs de l\'université du Wisconsin-Madison, de Microsoft Research et de l\'université Columbia l\'ont créé ; il est publié sur [GitHub](https://github.com/haotian-liu/LLaVA) et s\'exécute le plus souvent via [Ollama](https://ollama.com/library/llava) (`ollama run llava`). Le code est sous **Apache-2.0**. Les conditions des checkpoints dépendent du modèle de base : l\'original et la version 13B reposent sur Vicuna (licence communautaire Llama 2), le tag 7B par défaut d\'Ollama est une version Mistral-7B. Le dépôt officiel n\'a reçu aucune mise à jour depuis le 12 août 2024. Pour les alternatives actuelles, voir le [guide des modèles de vision locaux](/fr/power-local-llm/local-vision-models-llava-ollama-2026) de PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: 'Qu\'est-ce que LLaVA et vaut-il encore le coup en 2026 ?',
        answer:
          'LLaVA vaut encore le coup si vous cherchez une voie simple et bien documentée pour analyser des images en local : `ollama pull llava` fournit un assistant multimodal fonctionnel. Il a popularisé le schéma d\'un encodeur visuel CLIP projeté dans un LLM. Le code est sous Apache-2.0, mais les conditions des checkpoints dépendent du modèle de base : vérifiez le tag téléchargé. Ollama joint un fichier de licence Apache-2.0 aux tags 7B et 34B et la licence communautaire Llama 2 au tag 13B ; le projet déclare aussi ses données et checkpoints réservés à la recherche. Le dépôt officiel n\'a reçu aucune mise à jour depuis le 12 août 2024 ; pour un nouveau projet, regardez aussi Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision ou MiniCPM-V, plus récents. PromptQuorum ne les a pas testés face à LLaVA pour cet avis.',
        bullets: [
          'Créé par des chercheurs de l\'UW-Madison, de Microsoft Research et de l\'université Columbia ; présentation orale à NeurIPS 2023.',
          'Licence du code : Apache-2.0. Les conditions des checkpoints dépendent du modèle de base (Vicuna/Llama 2, Mistral ou Yi).',
          'S\'exécute via `ollama pull llava` (7B, 13B ou 34B) — une façon courante de l\'utiliser, aux côtés des scripts d\'inférence Python du dépôt d\'origine.',
          'A établi le schéma encodeur-visuel-plus-LLM que suivent encore la plupart des modèles vision-langage locaux.',
          `Dépôt officiel : aucune mise à jour depuis le 12 août 2024 (dernier commit sur main le 11 mai 2024) ; ${starsFor('fr')('llava')} étoiles, non archivé.`,
          'Des modèles de vision plus récents existent (Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V) ; comparez-les pour l\'OCR, les graphiques et le texte multilingue.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Histoire : d\'un article de recherche à une référence de l\'IA locale', anchor: 'history' },
      { label: 'Ce que fait réellement LLaVA', anchor: 'what-it-does' },
      { label: 'Installer et exécuter LLaVA : étape par étape', anchor: 'install-walkthrough' },
      { label: 'Exemples d\'utilisation réels', anchor: 'usage-examples' },
      { label: 'Licence et coût', anchor: 'license-cost' },
      { label: 'Pour quoi LLaVA n\'est pas adapté', anchor: 'limitations' },
      { label: 'Alternatives à LLaVA', anchor: 'alternatives' },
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
            text: 'LLaVA est le modèle vision-langage open source de l\'UW-Madison, de Microsoft Research et de l\'université Columbia qui a popularisé l\'architecture encodeur visuel plus LLM, avec un code Apache-2.0, des conditions de checkpoint selon le modèle de base et une installation en une commande via Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'C\'est un modèle d\'IA gratuit capable de regarder une image et de répondre à des questions à son sujet — le projet de recherche qui a prouvé que cela pouvait bien fonctionner et à moindre coût, aujourd\'hui exécutable le plus simplement en tapant `ollama run llava` et en pointant vers un fichier image.',
          },
        ],
        items: [
          'Modèle vision-langage combinant un encodeur visuel CLIP et un décodeur de texte : Vicuna à l\'origine, aussi Mistral-7B et Yi-34B dans LLaVA 1.6.',
          'Licence du code : Apache-2.0. Les conditions des checkpoints suivent le modèle de base ; les versions Vicuna relèvent de la licence communautaire Llama 2.',
          'S\'exécute via `ollama pull llava` en trois tailles : 7B, 13B et 34B.',
          `Dépôt officiel : aucune mise à jour depuis le 12 août 2024 ; ${starsFor('fr')('llava')} étoiles, non archivé.`,
          'A popularisé le schéma encodeur visuel plus LLM repris par de nombreux modèles locaux ultérieurs.',
          'Les travaux ultérieurs de l\'équipe se poursuivent dans LLaVA-NeXT et LLaVA-OneVision ; Qwen3-VL et Gemma 3 sont d\'autres modèles plus récents.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Projet inactif : le dépôt officiel de LLaVA n\'a reçu aucune mise à jour depuis le 12 août 2024 (dernier commit sur main le 11 mai 2024 ; dernière version v1.2.0 le 31 janvier 2024). Le projet n\'est peut-être plus maintenu : vérifiez son état avant de vous y fier.',
          },
          {
            type: 'note',
            text: 'La page d\'origine du projet LLaVA indique que les données, le code et les checkpoints sont « intended and licensed for research use only » (réservés à la recherche), tandis que le README GitHub dit n\'imposer aucune contrainte au-delà des licences d\'origine des données et modèles de base. Lisez les deux avant tout usage commercial. Voir « Licence et coût » ci-dessous.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Histoire : d\'un article de recherche à une référence de l\'IA locale',
        content: [
          '**LLaVA a été créé par Haotian Liu, Chunyuan Li, Qingyang Wu et Yong Jae Lee**, chercheurs affiliés à l\'université du Wisconsin-Madison, à Microsoft Research et à l\'université Columbia, et présenté dans l\'article de 2023 « Visual Instruction Tuning », accepté en présentation orale à NeurIPS 2023.',
          '**L\'idée centrale de l\'article était de générer des données d\'entraînement multimodales de suivi d\'instructions en utilisant GPT-4**, puis d\'utiliser ces données pour apprendre à un encodeur visuel et un modèle de langage open source à suivre des instructions visuelles — décrire des images, répondre à des questions à leur sujet et raisonner sur du contenu visuel dans un format conversationnel, pour une fraction du coût d\'entraînement d\'un modèle multimodal propriétaire construit de zéro.',
          '**LLaVA-1.5, sorti en octobre 2023, a atteint des résultats à l\'état de l\'art sur 11 benchmarks avec seulement de simples modifications de l\'architecture d\'origine** — principalement un connecteur vision-langage plus performant et des données d\'entraînement orientées tâches académiques — tout en s\'entraînant en environ une journée sur 8 GPU A100, selon la page du projet.',
          '**LLaVA-NeXT (aussi appelé LLaVA-1.6), sorti en janvier 2024, a ajouté la prise en charge d\'entrées d\'image en plus haute résolution via un découpage dynamique** (jusqu\'à 672×672, ou 336×1344 pour les images larges/hautes), avec une OCR et un raisonnement visuel améliorés, ainsi que la prise en charge de LLM de base supplémentaires au-delà de Vicuna.',
          `**Le dépôt GitHub public [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) compte ${starsFor('fr')('llava')} étoiles** et n'est pas marqué comme archivé, mais sa dernière mise à jour date du 12 août 2024, son dernier commit sur la branche principale du 11 mai 2024 et sa dernière version (v1.2.0) du 31 janvier 2024.`,
          '**Les travaux ne se sont pas arrêtés à ce dépôt.** L\'équipe a publié d\'autres modèles LLaVA-NeXT en mai 2024, dont des checkpoints basés sur Llama 3 et Qwen 1.5, puis [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/) en août 2024 et LLaVA-Video en octobre 2024 dans le [dépôt LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT). La gamme OneVision continue dans [un dépôt distinct](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5), avec LLaVA-OneVision-2.5 publié le 18 novembre 2026. PromptQuorum n\'a pas testé ces successeurs.',
        ],
        faqs: [
          {
            q: 'Qui a créé LLaVA ?',
            a: 'LLaVA a été créé par Haotian Liu, Chunyuan Li, Qingyang Wu et Yong Jae Lee, chercheurs affiliés à l\'université du Wisconsin-Madison, à Microsoft Research et à l\'université Columbia, et présenté dans l\'article de 2023 « Visual Instruction Tuning », une présentation orale à NeurIPS 2023.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Ce que fait réellement LLaVA',
        content: [
          'LLaVA connecte un encodeur visuel à un grand modèle de langage afin que le système combiné puisse accepter une image et un prompt textuel ensemble, puis générer une réponse en langage naturel à propos de l\'image — répondre à des questions, décrire des scènes, lire du texte visible et raisonner sur du contenu visuel de manière conversationnelle.',
        ],
        items: [
          '**Encodeur CLIP et décodeur LLM.** LLaVA convertit une image en caractéristiques visuelles avec un encodeur CLIP ViT-L/14, les projette dans l\'espace d\'embedding du modèle de langage via un module connecteur, puis transmet la séquence combinée à un LLM de base : Vicuna à l\'origine, aussi Mistral-7B ou Yi-34B dans LLaVA 1.6.',
          '**Instruction tuning visuel.** Plutôt que de s\'entraîner sur des paires image-légende brutes, LLaVA a été affiné sur LLaVA-Instruct-150K, un ensemble de conversations visuelles multi-tours générées en sollicitant GPT-4 avec des légendes d\'images et des annotations de détection d\'objets — apprenant au modèle à suivre des instructions visuelles ouvertes plutôt que de simplement générer des légendes.',
          '**Trois tailles via Ollama.** La bibliothèque Ollama propose LLaVA 1.6 en 7B (4.7 GB, par défaut), 13B (8.0 GB) et 34B (20 GB). Les grands modèles donnent en général des descriptions plus détaillées, mais demandent plus de mémoire et sont plus lents.',
          '**Améliorations de résolution de LLaVA-1.6 (LLaVA-NeXT).** La version actuelle prise en charge via Ollama et le dépôt officiel gère des résolutions d\'entrée plus élevées via un découpage dynamique, ce qui améliore sensiblement les tâches de lecture de texte et de détail fin par rapport à la version d\'origine de 2023.',
          '**Entraînement centré sur l\'anglais.** LLaVA-Instruct-150K et les benchmarks sous-jacents sur lesquels il a été évalué sont majoritairement en anglais, donc la performance sur du texte non anglais dans les images est plus faible d\'emblée que celle de modèles spécifiquement entraînés sur des données documentaires multilingues.',
        ],
        note: 'LLaVA se comprend mieux comme l\'implémentation de référence d\'une architecture désormais courante, pas comme un produit unique et figé — les modèles communautaires et commerciaux ultérieurs (Llama 3.2 Vision, Qwen2.5-VL, MiniCPM-V) suivent un schéma similaire d\'encodeur visuel plus LLM, avec des données d\'entraînement actualisées et des encodeurs à plus haute résolution.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Installer et exécuter LLaVA : étape par étape',
        content: 'Ce guide couvre le chemin le plus rapide et le plus courant (Ollama) et mentionne pour référence le chemin propre au dépôt d\'origine.',
        numberedItems: [
          {
            title: 'Installer Ollama.',
            whyItMatters: 'Téléchargez et installez [Ollama](https://ollama.com) pour macOS, Linux ou Windows. C\'est le moyen officiellement listé d\'exécuter LLaVA selon sa [page de bibliothèque Ollama](https://ollama.com/library/llava).',
          },
          {
            title: 'Télécharger une taille de modèle LLaVA.',
            whyItMatters: 'Exécutez `ollama pull llava` pour le modèle 7B par défaut (~4,7 Go), ou `ollama pull llava:13b` (~8,0 Go) ou `ollama pull llava:34b` (~20 Go) pour une meilleure qualité au prix de plus de VRAM et d\'espace disque.',
          },
          {
            title: 'L\'exécuter avec une image depuis la CLI.',
            whyItMatters: 'Exécutez `ollama run llava "describe this image: ./photo.jpg"`, en référençant directement un chemin de fichier image local dans le texte du prompt — aucun indicateur séparé n\'est requis.',
          },
          {
            title: '(Alternative) Utiliser le dépôt d\'origine pour un contrôle de niveau recherche.',
            whyItMatters: 'Clonez [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA), lancez `pip install -e .` et chargez un checkpoint depuis Hugging Face pour disposer des scripts d\'entraînement, des outils d\'évaluation et de la démo Gradio. Le README couvre Linux, avec des notes distinctes pour macOS et Windows. La mise en place demande nettement plus d\'efforts qu\'avec Ollama.',
          },
          {
            title: '(Optionnel) L\'appeler par programmation via l\'API Ollama.',
            whyItMatters: 'Envoyez une requête POST à `http://localhost:11434/api/generate` avec l\'image encodée en base64 dans un tableau `images`, ou utilisez la bibliothèque officielle Python ou JavaScript `ollama` — voir l\'exemple de code ci-dessous.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemples d\'utilisation réels',
        content: [
          'Ces exemples utilisent la syntaxe CLI documentée d\'Ollama et son API HTTP — le moyen principal et pris en charge d\'exécuter LLaVA aujourd\'hui.',
        ],
        codeBlock: `# Installer et télécharger le modèle
# (téléchargez d'abord Ollama depuis https://ollama.com)
ollama pull llava

# CLI : décrire une image en référençant son chemin de fichier dans le prompt
ollama run llava "describe this image: ./photo.jpg"

# --- API HTTP (documentée dans le docs/api.md propre à Ollama) ---
# /api/generate avec une image encodée en base64
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<données image encodées en base64>"]
}'

# /api/chat avec une image encodée en base64 (conversations multi-tours)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<données image encodées en base64>"] }
  ]
}'

# --- Exemple Python avec la bibliothèque officielle ollama ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: 'Le champ `images` accepte des données image encodées en base64 pour l\'API HTTP brute, documentée dans [le api.md d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) ; les bibliothèques officielles Python et JavaScript acceptent directement un chemin de fichier et gèrent l\'encodage pour vous, comme montré ci-dessus.',
        items: [
          '**Référencer un chemin de fichier dans le prompt CLI suffit** — Ollama détecte le chemin `.jpg`/`.png` et attache l\'image automatiquement ; il n\'existe pas d\'indicateur `--image` séparé.',
          '**Les tailles de modèle plus grandes coûtent plus de VRAM et de temps.** Le modèle 7B est l\'option la plus rapide et la moins gourmande en VRAM ; utilisez 13B ou 34B lorsque la précision de description importe plus que la vitesse.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licence et coût',
        content: [
          '**Le code de LLaVA, dans le [dépôt GitHub officiel](https://github.com/haotian-liu/LLaVA), est sous licence Apache-2.0**, confirmé via le fichier LICENSE du dépôt et ses métadonnées de licence rapportées par GitHub. Apache-2.0 est une licence permissive : vous pouvez utiliser, modifier et redistribuer le code, y compris commercialement, avec attribution et une concession de brevet, et une restriction minimale supplémentaire.',
          '**Les conditions des checkpoints dépendent du modèle de base.** Selon le README, les utilisateurs doivent respecter les licences d\'origine des jeux de données et modèles de base, dont les conditions d\'utilisation d\'OpenAI (GPT-4 a généré les données d\'entraînement) et la licence communautaire Llama pour Llama 2 et Vicuna-v1.5. LLaVA-1.5 et le tag 13B d\'Ollama sont des versions Vicuna : la licence communautaire Llama 2 s\'applique, avec sa politique d\'usage et une licence Meta séparée pour les très grands services commerciaux. LLaVA 1.6 existe aussi en Mistral-7B et Yi-34B ; Ollama joint un fichier Apache-2.0 aux tags 7B et 34B.',
          '**La page d\'origine du projet est plus stricte que le dépôt GitHub.** Elle décrit les « data, code, and checkpoint » comme « intended and licensed for research use only » et indique que le jeu de données est sous CC BY-NC 4.0 (non commercial). Le README GitHub affirme que le projet n\'ajoute aucune contrainte aux licences d\'origine. Ces déclarations ne concordent pas entièrement : ne retenez pas la plus commode sans vérifier.',
          'Rien de tout cela n\'est un conseil juridique. Avant de déployer LLaVA — ou tout checkpoint affiné construit dessus — dans un produit commercial, lisez le fichier LICENSE de GitHub, les conditions énoncées sur la page du projet, la licence communautaire Llama 2, et consultez un avocat pour votre modèle de base et déploiement spécifiques.',
        ],
        faqs: [
          {
            q: 'Quelle licence utilise LLaVA ?',
            a: 'Le code de LLaVA est sous Apache-2.0. Les conditions des checkpoints dépendent du modèle de base : les versions Vicuna (LLaVA-1.5, tag 13B d\'Ollama) relèvent de la licence communautaire Llama 2, tandis qu\'Ollama joint un fichier Apache-2.0 aux tags 7B et 34B. La page du projet réserve par ailleurs données, code et checkpoints à la recherche, et le jeu de données est sous CC BY-NC 4.0. Ceci n\'est pas un conseil juridique : lisez les conditions de votre checkpoint.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Pour quoi LLaVA n\'est pas adapté',
        content: [
          'LLaVA reste un modèle véritablement utile et bien documenté, mais ce n\'est plus le choix le plus performant pour toute tâche de vision en 2026. C\'est le mauvais outil pour les situations suivantes :',
        ],
        items: [
          '**Les tâches purement textuelles.** LLaVA est un modèle vision-langage ; pour une conversation textuelle pure sans image impliquée, utilisez un LLM textuel dédié (via Ollama ou autrement) — exécuter un modèle multimodal pour un chat purement textuel gaspille le VRAM occupé par son encodeur visuel sans aucun bénéfice.',
          '**Besoin d\'OCR ou de compréhension de documents de génération actuelle.** MiniCPM-V, Qwen2.5-VL, Qwen3-VL et Llama 3.2 Vision sont sortis avec un entraînement plus récent, orienté documents. PromptQuorum ne les a pas testés face à LLaVA pour cet avis : essayez vos propres documents et voyez le [comparatif des modèles de vision locaux](/fr/power-local-llm/local-vision-models-llava-ollama-2026).',
          '**Lire du texte non anglais dans des images.** LLaVA-Instruct-150K et les données principales sont surtout en anglais. Pour le chinois, le japonais, le coréen ou d\'autres écritures non latines, essayez un modèle entraîné sur des documents multilingues, comme Qwen2.5-VL ou Qwen3-VL.',
          '**L\'extraction numérique précise de graphiques et de diagrammes.** Comme pratiquement tous les modèles vision-langage locaux en 2026, LLaVA n\'est pas fiable pour lire des valeurs exactes sur des graphiques complexes — vérifiez tout chiffre extrait par rapport aux données source, quel que soit le modèle utilisé.',
          '**Attendre un développement actif.** Le dépôt officiel n\'a reçu aucune mise à jour depuis le 12 août 2024 : n\'y attendez ni correctifs ni nouveaux checkpoints. Les modèles ultérieurs de l\'équipe sont dans [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) et [LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5).',
          '**Une situation de licence simple.** La licence du code, les conditions des modèles de base et la mention « recherche uniquement » de la page du projet ne concordent pas entièrement : aucune réponse en une ligne n\'est possible.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives à LLaVA',
        itemHeadings: true,
        columns: ['Outil', 'Idéal pour', 'Licence'],
        rows: [
          {
            'Outil': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision) (via Ollama)',
            'Idéal pour': 'Questions générales sur images ; 11B et 90B',
            'Licence': 'Llama 3.2 ; pas de droits multimodaux pour les personnes ou sociétés établies dans l\'UE',
          },
          {
            'Outil': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl) (via Ollama)',
            'Idéal pour': 'OCR et documents multilingues ; 3B à 72B',
            'Licence': 'Apache-2.0 (7B, 32B) ; licences Qwen (3B, 72B)',
          },
          {
            'Outil': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            'Idéal pour': 'Gamme vision Qwen plus récente ; tailles Ollama dès 1.9 GB',
            'Licence': 'Apache-2.0',
          },
          {
            'Outil': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            'Idéal pour': 'Modèles multimodaux compacts ; 4B pèse 3.4 GB',
            'Licence': 'Conditions d\'utilisation Gemma',
          },
          {
            'Outil': '[MiniCPM-V](https://ollama.com/library/minicpm-v) (via Ollama)',
            'Idéal pour': 'Petit téléchargement Ollama (5.5 GB)',
            'Licence': 'Apache-2.0 (selon OpenBMB)',
          },
          {
            'Outil': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (Hugging Face)',
            'Idéal pour': 'VLM de recherche ouvert ; pas d\'entrée officielle Ollama',
            'Licence': 'Apache-2.0 (conditions Llama 3 applicables)',
          },
          {
            'Outil': 'API de vision cloud (GPT, Claude, Gemini)',
            'Idéal pour': 'Modèles hébergés, sans matériel local ; les images quittent votre machine',
            'Licence': 'Propriétaire (API payante)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Qu\'est-ce que LLaVA ?',
            a: 'LLaVA (Large Language and Vision Assistant) est un modèle vision-langage open source créé par des chercheurs de l\'université du Wisconsin-Madison, de Microsoft Research et de l\'université Columbia, qui combine un encodeur visuel avec un grand modèle de langage pour répondre à des questions sur des images, présenté dans l\'article de 2023 « Visual Instruction Tuning ».',
          },
          {
            q: 'Puis-je utiliser LLaVA commercialement ?',
            a: 'Le code de LLaVA est sous Apache-2.0, qui autorise l\'usage commercial. Les checkpoints suivent leurs modèles de base : les versions Vicuna relèvent de la licence communautaire Llama 2, les autres d\'autres licences. La page du projet réserve en outre données, code et checkpoints à la recherche et déclare les données d\'entraînement non commerciales (CC BY-NC 4.0). Ceci n\'est pas un conseil juridique : vérifiez toutes les conditions avant un déploiement commercial.',
          },
          {
            q: 'Comment exécuter LLaVA ?',
            a: 'Un moyen simple est d\'utiliser Ollama : installez Ollama, exécutez `ollama pull llava`, puis `ollama run llava "describe this image: ./photo.jpg"`. Le dépôt d\'origine propose aussi ses propres scripts d\'inférence Python et une démo Gradio pour un contrôle de niveau recherche.',
          },
          {
            q: 'Quelle est la différence entre LLaVA, LLaVA-1.5 et LLaVA-NeXT (LLaVA-1.6) ?',
            a: 'LLaVA (2023) était l\'architecture d\'origine. LLaVA-1.5 (octobre 2023) a amélioré les résultats de benchmark avec un connecteur plus performant et de meilleures données d\'entraînement. LLaVA-NeXT, aussi appelé LLaVA-1.6 (janvier 2024), a ajouté des entrées d\'image en plus haute résolution via un découpage dynamique et amélioré l\'OCR et le raisonnement visuel. La version distribuée via Ollama et le dépôt GitHub actuel reflète les améliorations de LLaVA-1.6/NeXT.',
          },
          {
            q: 'LLaVA est-il encore activement maintenu ?',
            a: 'Le dépôt officiel n\'est pas marqué comme archivé, mais sa dernière mise à jour date du 12 août 2024 et son dernier commit sur la branche principale du 11 mai 2024. Considérez-le comme une publication de recherche achevée. Les travaux apparentés continuent dans d\'autres dépôts, comme LLaVA-NeXT et LLaVA-OneVision.',
          },
          {
            q: 'Comment LLaVA se compare-t-il à des modèles plus récents comme Qwen2.5-VL ou Llama 3.2 Vision ?',
            a: 'LLaVA a popularisé l\'architecture sur laquelle ces modèles s\'appuient, mais ils sont plus récents : Qwen2.5-VL, Qwen3-VL et Llama 3.2 Vision ont été entraînés avec des données ultérieures et leurs développeurs les destinent aux documents et graphiques. PromptQuorum ne les a pas testés face à LLaVA pour cet avis. LLaVA reste intéressant pour sa simplicité et ses nombreux tutoriels.',
          },
          {
            q: 'Ollama prend-il réellement en charge l\'exécution de LLaVA ?',
            a: 'Oui — `ollama run llava` est un modèle officiellement listé dans la [bibliothèque Ollama](https://ollama.com/library/llava), disponible en tailles 7B, 13B et 34B, et c\'est aujourd\'hui l\'un des moyens les plus courants d\'exécuter LLaVA, aux côtés des propres scripts d\'inférence du dépôt d\'origine.',
          },
          {
            q: 'De quel matériel ai-je besoin pour exécuter LLaVA ?',
            a: 'Le tag 7B par défaut représente 4.7 GB à télécharger. Selon le README du projet, LLaVA-1.5-7B en 4 bits utilise moins de 8 GB de VRAM sur un GPU, et LLaVA-13B en 4 bits peut fonctionner dès 12 GB. Ollama tourne aussi sur CPU, plus lentement. Le tag 34B pèse 20 GB et demande nettement plus de mémoire.',
          },
          {
            q: 'Quel modèle de base utilise chaque tag LLaVA d\'Ollama ?',
            a: 'Le tag llava (7B) par défaut est une version LLaVA 1.6 basée sur Mistral-7B, llava:13b repose sur Vicuna 13B (Llama 2) et llava:34b sur Yi-34B. La bibliothèque Ollama propose aussi des tags distincts comme llava-llama3 (5.5 GB) et llava-phi3 (2.9 GB).',
          },
          {
            q: 'LLaVA analyse-t-il la vidéo, et qu\'est-il venu après ?',
            a: 'Les modèles de la bibliothèque llava d\'Ollama traitent du texte et des images, pas de vidéo. Les travaux ultérieurs de l\'équipe (modèles vidéo LLaVA-NeXT, LLaVA-OneVision, LLaVA-Video) ajoutent la compréhension vidéo dans d\'autres dépôts.',
          },
          {
            q: 'Comment prononce-t-on LLaVA et que signifie ce nom ?',
            a: 'LLaVA signifie Large Language and Vision Assistant. La page du projet et le README ne donnent pas de prononciation officielle.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LLaVA a mérité sa place dans l\'histoire de l\'IA locale : il a montré qu\'un encodeur visuel relié à un LLM ouvert, entraîné sur des instructions générées par GPT-4, pouvait comprendre utilement des images avec un budget de recherche. Son code est sous Apache-2.0, mais les conditions des checkpoints dépendent du modèle de base et la page du projet parle d\'usage réservé à la recherche : vérifiez avant tout usage commercial. Le dépôt officiel n\'a pas été mis à jour depuis le 12 août 2024 ; pour l\'OCR, les graphiques ou le texte non anglais, testez d\'abord Qwen3-VL, Gemma 3, Llama 3.2 Vision ou MiniCPM-V. Pour débuter simplement, `ollama run llava` fonctionne toujours. Voir le [comparatif des modèles de vision locaux](/fr/power-local-llm/local-vision-models-llava-ollama-2026).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LLaVA sur GitHub](https://github.com/haotian-liu/LLaVA) — le dépôt officiel : README, LICENSE, instructions d\'installation et historique des commits.',
          '[Article « Visual Instruction Tuning » (NeurIPS 2023)](https://llava-vl.github.io/) — la page d\'accueil du projet avec liens vers l\'article, affirmations de licence et historique des versions.',
          '[LLaVA sur Ollama](https://ollama.com/library/llava) — la page de modèle officiellement listée : tailles, description et métadonnées de bibliothèque.',
          '[Documentation de l\'API Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — la forme documentée des requêtes/réponses `/api/generate` et `/api/chat` pour les modèles multimodaux.',
          '[Blog LLaVA-NeXT](https://llava-vl.github.io/blog/2024-01-30-llava-next/) : résolutions, modèles de base et tailles de LLaVA 1.6.',
          '[Dépôt LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) : versions OneVision et vidéo après le projet d\'origine.',
          '[Politique d\'utilisation de Llama 3.2](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md) : la restriction UE sur les modèles multimodaux.',
          '[Modèles de vision locaux 2026 : LLaVA, Llama 3.2 Vision, Qwen3-VL & configuration multimodale Ollama](/fr/power-local-llm/local-vision-models-llava-ollama-2026) — la comparaison plus large de PromptQuorum des modèles de vision locaux actuels.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Modèles de vision locaux 2026 : LLaVA, Llama 3.2 Vision, Qwen3-VL & configuration multimodale Ollama](/fr/power-local-llm/local-vision-models-llava-ollama-2026) — le hub de comparaison multi-modèles que cet avis complète avec une profondeur spécifique à LLaVA.',
          '[Modèles de vision Ollama](/fr/power-local-llm/ollama-vision-models-review) : exécuter des modèles de vision avec Ollama.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-es.webp',
    title: 'LLaVA: análisis — el modelo de investigación que inició la IA visual local',
    seoTitle: 'LLaVA: análisis — un modelo visión-lenguaje local pionero',
    intro:
      'LLaVA (Large Language and Vision Assistant) es el modelo visión-lenguaje de código abierto que popularizó un diseño hoy común en la IA multimodal local: un codificador visual que alimenta a un LLM generador de texto. Creado por investigadores de la Universidad de Wisconsin-Madison, Microsoft Research y la Universidad de Columbia, y distribuido en [GitHub](https://github.com/haotian-liu/LLaVA) y a través de la [biblioteca de Ollama](https://ollama.com/library/llava), ahora se puede ejecutar con un solo comando (`ollama run llava`). Este análisis cubre qué es realmente LLaVA, comandos reales de instalación y uso, su licencia de dos niveles (código Apache-2.0 más licencias de pesos dependientes del modelo base), y dónde se sitúa hoy frente a modelos de visión locales más recientes — el panorama honesto para 2026.',
    metaDescription:
      'Análisis de LLaVA: el modelo visión-lenguaje de código abierto fundacional de la UW-Madison y Microsoft Research. Comandos reales de Ollama, su licencia Apache-2.0 más modelo base, y su comparación con VLMs locales más recientes en 2026.',
    twitterDescription:
      'Análisis de LLaVA 2026: el modelo de investigación que estableció el patrón codificador-visual-más-LLM que sigue la mayoría de la IA multimodal local. Comandos reales de ollama run, el matiz de licencia Apache-2.0 más modelo base, y una mirada honesta a cómo se compara con opciones más recientes.',
    audience:
      'Desarrolladores que evalúan modelos visión-lenguaje locales y autoalojados que quieren entender la historia de LLaVA, su estructura de licencia real, y si usarlo o elegir un modelo más reciente para un nuevo proyecto en 2026.',
    readTime: '13 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA análisis',
    targetKeywords: [
      'llava análisis',
      'llava ollama',
      'llava licencia',
      'llava vs qwen2.5-vl',
      'ejecutar llava localmente',
      'llava modelo de visión',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA (Large Language and Vision Assistant) es un modelo de visión y lenguaje de código abierto que une un codificador visual con un LLM para responder preguntas sobre imágenes.** Lo crearon investigadores de la Universidad de Wisconsin-Madison, Microsoft Research y la Universidad de Columbia; está publicado en [GitHub](https://github.com/haotian-liu/LLaVA) y suele ejecutarse con [Ollama](https://ollama.com/library/llava) (`ollama run llava`). El código tiene licencia **Apache-2.0**. Las condiciones de los checkpoints dependen del modelo base: el original y la versión 13B usan Vicuna (licencia comunitaria de Llama 2), y la etiqueta 7B por defecto de Ollama es una versión con Mistral-7B. El repositorio oficial no se actualiza desde el 12 de agosto de 2024. Para ver alternativas actuales, consulta la [guía de modelos de visión locales](/es/power-local-llm/local-vision-models-llava-ollama-2026) de PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: '¿Qué es LLaVA y sigue valiendo la pena en 2026?',
        answer:
          'LLaVA sigue mereciendo la pena si buscas una vía sencilla y bien documentada para entender imágenes en local: `ollama pull llava` te da un asistente multimodal funcional. Popularizó el patrón de un codificador visual CLIP proyectado en un LLM. El código es Apache-2.0, pero las condiciones de los checkpoints dependen del modelo base, así que revisa la etiqueta que descargas: Ollama adjunta un archivo de licencia Apache-2.0 a las etiquetas 7B y 34B y la licencia comunitaria de Llama 2 a la 13B, y el proyecto declara además sus datos y checkpoints solo para investigación. El repositorio oficial no se actualiza desde el 12 de agosto de 2024, así que para proyectos nuevos revisa también Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision o MiniCPM-V, más recientes. PromptQuorum no los ha probado frente a LLaVA para este análisis.',
        bullets: [
          'Creado por investigadores de la UW-Madison, Microsoft Research y la Universidad de Columbia; presentación oral en NeurIPS 2023.',
          'Licencia del código: Apache-2.0. Las condiciones de los checkpoints dependen del modelo base (Vicuna/Llama 2, Mistral o Yi).',
          'Se ejecuta mediante `ollama pull llava` (7B, 13B o 34B) — una forma común de usarlo, junto a los propios scripts de inferencia en Python del repositorio original.',
          'Estableció el patrón codificador-visual-más-LLM que aún siguen la mayoría de los modelos visión-lenguaje locales.',
          `Repositorio oficial: sin actualizaciones desde el 12 de agosto de 2024 (último commit en main el 11 de mayo de 2024); ${starsFor('es')('llava')} estrellas, no archivado.`,
          'Hay modelos de visión más nuevos (Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V); compáralos en OCR, gráficos y texto multilingüe.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Historia: de un artículo de investigación a un estándar de IA local', anchor: 'history' },
      { label: 'Qué hace realmente LLaVA', anchor: 'what-it-does' },
      { label: 'Instalar y ejecutar LLaVA: paso a paso', anchor: 'install-walkthrough' },
      { label: 'Ejemplos de uso reales', anchor: 'usage-examples' },
      { label: 'Licencia y costo', anchor: 'license-cost' },
      { label: 'Para qué no es bueno LLaVA', anchor: 'limitations' },
      { label: 'Alternativas a LLaVA', anchor: 'alternatives' },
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
            text: 'LLaVA es el modelo de visión y lenguaje de código abierto de UW-Madison, Microsoft Research y la Universidad de Columbia que popularizó el diseño de codificador visual más LLM, con código Apache-2.0, condiciones de checkpoint según el modelo base e instalación con un solo comando de Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'Es un modelo de IA gratuito que puede mirar una imagen y responder preguntas sobre ella — el proyecto de investigación que demostró que esto podía funcionar bien y de forma económica, hoy ejecutable de la forma más simple escribiendo `ollama run llava` y apuntando a un archivo de imagen.',
          },
        ],
        items: [
          'Modelo de visión y lenguaje que combina un codificador visual CLIP con un decodificador de texto: Vicuna en el original, también Mistral-7B y Yi-34B en LLaVA 1.6.',
          'Licencia del código: Apache-2.0. Las condiciones de los checkpoints siguen al modelo base; las versiones Vicuna llevan la licencia comunitaria de Llama 2.',
          'Se ejecuta mediante `ollama pull llava` en tres tamaños: 7B, 13B y 34B.',
          `Repositorio oficial: sin actualizaciones desde el 12 de agosto de 2024; ${starsFor('es')('llava')} estrellas, no archivado.`,
          'Popularizó el patrón de codificador visual más LLM que siguen muchos modelos locales posteriores.',
          'El trabajo posterior del equipo continúa en LLaVA-NeXT y LLaVA-OneVision; otros modelos de visión más nuevos son Qwen3-VL y Gemma 3.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Aviso de proyecto inactivo: el repositorio oficial de LLaVA no se actualiza desde el 12 de agosto de 2024 (último commit en main el 11 de mayo de 2024; última versión v1.2.0 el 31 de enero de 2024). Es posible que el proyecto ya no se mantenga; comprueba su estado antes de depender de él.',
          },
          {
            type: 'note',
            text: 'La página original del proyecto LLaVA indica que los datos, el código y los checkpoints están «intended and licensed for research use only» (solo para investigación), mientras que el README de GitHub dice que el proyecto no impone restricciones más allá de las licencias originales de los datos y modelos base. Lee ambos antes de un uso comercial. Consulta «Licencia y costo» más abajo.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Historia: de un artículo de investigación a un estándar de IA local',
        content: [
          '**LLaVA fue creado por Haotian Liu, Chunyuan Li, Qingyang Wu y Yong Jae Lee**, investigadores afiliados a la Universidad de Wisconsin-Madison, Microsoft Research y la Universidad de Columbia, y presentado en el artículo de 2023 "Visual Instruction Tuning", aceptado como presentación oral en NeurIPS 2023.',
          '**La idea central del artículo fue generar datos de entrenamiento multimodales de seguimiento de instrucciones usando GPT-4**, y luego usar esos datos para enseñar a un codificador visual y un modelo de lenguaje de código abierto a seguir instrucciones visuales — describir imágenes, responder preguntas sobre ellas y razonar sobre contenido visual en formato conversacional, a una fracción del costo de entrenamiento de construir un modelo multimodal propietario desde cero.',
          '**LLaVA-1.5, lanzado en octubre de 2023, logró resultados de vanguardia en 11 benchmarks con solo modificaciones simples a la arquitectura original** — principalmente un conector visión-lenguaje de mayor capacidad y datos de entrenamiento orientados a tareas académicas — mientras se entrenaba en aproximadamente un día en 8 GPU A100, según la propia página del proyecto.',
          '**LLaVA-NeXT (también llamado LLaVA-1.6), lanzado en enero de 2024, añadió soporte para entrada de imágenes de mayor resolución mediante parcheo dinámico** (hasta 672×672, o 336×1344 para imágenes anchas/altas), junto con OCR y razonamiento visual mejorados, y soporte para LLMs base adicionales más allá de Vicuna.',
          `**El repositorio público [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) de GitHub tiene ${starsFor('es')('llava')} estrellas** y no está marcado como archivado, pero su última actualización fue el 12 de agosto de 2024, su último commit en la rama principal el 11 de mayo de 2024 y su última versión (v1.2.0) el 31 de enero de 2024.`,
          '**El trabajo no terminó en este repositorio.** El equipo publicó más modelos LLaVA-NeXT en mayo de 2024, incluidos checkpoints basados en Llama 3 y Qwen 1.5, después [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/) en agosto de 2024 y LLaVA-Video en octubre de 2024 en el [repositorio LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT). La línea OneVision continúa en [un repositorio aparte](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5), con LLaVA-OneVision-2.5 publicado el 18 de noviembre de 2026. PromptQuorum no ha probado estos sucesores.',
        ],
        faqs: [
          {
            q: '¿Quién creó LLaVA?',
            a: 'LLaVA fue creado por Haotian Liu, Chunyuan Li, Qingyang Wu y Yong Jae Lee, investigadores afiliados a la Universidad de Wisconsin-Madison, Microsoft Research y la Universidad de Columbia, y presentado en el artículo de 2023 "Visual Instruction Tuning", una presentación oral en NeurIPS 2023.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Qué hace realmente LLaVA',
        content: [
          'LLaVA conecta un codificador visual con un modelo de lenguaje grande para que el sistema combinado pueda aceptar una imagen y un prompt de texto juntos, y luego generar una respuesta en lenguaje natural sobre la imagen — respondiendo preguntas, describiendo escenas, leyendo texto visible y razonando sobre contenido visual de forma conversacional.',
        ],
        items: [
          '**Codificador CLIP más decodificador LLM.** LLaVA convierte la imagen en características visuales con un codificador CLIP ViT-L/14, las proyecta al espacio de embeddings del modelo de lenguaje mediante un módulo conector y pasa la secuencia combinada a un LLM base: Vicuna en origen, y también Mistral-7B o Yi-34B en LLaVA 1.6.',
          '**Ajuste por instrucciones visuales.** En lugar de entrenar con pares imagen-descripción crudos, LLaVA fue ajustado con LLaVA-Instruct-150K, un conjunto de datos de conversaciones visuales multi-turno generadas al pedirle a GPT-4 descripciones de imágenes y anotaciones de detección de objetos — enseñando al modelo a seguir instrucciones visuales abiertas en lugar de solo generar descripciones.',
          '**Tres tamaños con Ollama.** La biblioteca de Ollama ofrece LLaVA 1.6 en 7B (4.7 GB, por defecto), 13B (8.0 GB) y 34B (20 GB). Los modelos grandes suelen dar descripciones más detalladas, pero necesitan más memoria y van más lentos.',
          '**Mejoras de resolución de LLaVA-1.6 (LLaVA-NeXT).** La versión actual soportada mediante Ollama y el repositorio oficial maneja resoluciones de entrada más altas mediante parcheo dinámico, lo que mejora notablemente las tareas de lectura de texto y detalle fino en comparación con la versión original de 2023.',
          '**Entrenamiento centrado en inglés.** LLaVA-Instruct-150K y los benchmarks subyacentes con los que fue evaluado son predominantemente en inglés, por lo que el rendimiento en texto no inglés dentro de imágenes es más débil de fábrica que en modelos entrenados específicamente con datos documentales multilingües.',
        ],
        note: 'LLaVA se entiende mejor como la implementación de referencia de una arquitectura ahora común, no como un producto único y fijo — modelos comunitarios y comerciales posteriores (Llama 3.2 Vision, Qwen2.5-VL, MiniCPM-V) siguen un patrón similar de codificador visual más LLM, con datos de entrenamiento actualizados y codificadores de mayor resolución.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Instalar y ejecutar LLaVA: paso a paso',
        content: 'Esta guía cubre el camino más rápido y común (Ollama) y menciona el propio camino del repositorio original como referencia.',
        numberedItems: [
          {
            title: 'Instalar Ollama.',
            whyItMatters: 'Descarga e instala [Ollama](https://ollama.com) para macOS, Linux o Windows. Esta es la forma oficialmente listada de ejecutar LLaVA según su [página en la biblioteca de Ollama](https://ollama.com/library/llava).',
          },
          {
            title: 'Descargar un tamaño de modelo LLaVA.',
            whyItMatters: 'Ejecuta `ollama pull llava` para el modelo predeterminado de 7B (~4,7 GB), o `ollama pull llava:13b` (~8,0 GB) o `ollama pull llava:34b` (~20 GB) para mayor calidad a costa de más VRAM y espacio en disco.',
          },
          {
            title: 'Ejecutarlo con una imagen desde la CLI.',
            whyItMatters: 'Ejecuta `ollama run llava "describe this image: ./photo.jpg"`, referenciando directamente una ruta de archivo de imagen local en el texto del prompt — no se requiere una bandera separada.',
          },
          {
            title: '(Alternativa) Usar el repositorio original para control de nivel de investigación.',
            whyItMatters: 'Clona [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA), ejecuta `pip install -e .` y carga un checkpoint de Hugging Face para usar los scripts de entrenamiento, las herramientas de evaluación y la demo Gradio. El README cubre Linux, con notas aparte para macOS y Windows. Requiere bastante más preparación que Ollama.',
          },
          {
            title: '(Opcional) Llamarlo programáticamente mediante la API de Ollama.',
            whyItMatters: 'Envía una solicitud POST a `http://localhost:11434/api/generate` con la imagen como una cadena codificada en base64 en un arreglo `images`, o usa la biblioteca oficial de Python o JavaScript `ollama` — ver el ejemplo de código a continuación.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Ejemplos de uso reales',
        content: [
          'Estos ejemplos usan la sintaxis CLI documentada de Ollama y su API HTTP — la forma principal y compatible de ejecutar LLaVA hoy.',
        ],
        codeBlock: `# Instalar y descargar el modelo
# (descarga primero Ollama desde https://ollama.com)
ollama pull llava

# CLI: describir una imagen referenciando su ruta de archivo en el prompt
ollama run llava "describe this image: ./photo.jpg"

# --- API HTTP (documentada en el docs/api.md propio de Ollama) ---
# /api/generate con una imagen codificada en base64
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<datos de imagen codificados en base64>"]
}'

# /api/chat con una imagen codificada en base64 (conversaciones multi-turno)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<datos de imagen codificados en base64>"] }
  ]
}'

# --- Ejemplo en Python usando la biblioteca oficial ollama ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: 'El campo `images` acepta datos de imagen codificados en base64 para la API HTTP en bruto, documentada en el [api.md de Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md); las bibliotecas oficiales de Python y JavaScript aceptan directamente una ruta de archivo y manejan la codificación por ti, como se muestra arriba.',
        items: [
          '**Referenciar una ruta de archivo en el prompt de la CLI es suficiente** — Ollama detecta la ruta `.jpg`/`.png` y adjunta la imagen automáticamente; no existe una bandera `--image` separada.',
          '**Los tamaños de modelo más grandes cuestan más VRAM y tiempo.** El modelo 7B es la opción más rápida y con menor consumo de VRAM; usa 13B o 34B cuando la precisión de la descripción importe más que la velocidad.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licencia y costo',
        content: [
          '**El código de LLaVA, en el [repositorio oficial de GitHub](https://github.com/haotian-liu/LLaVA), tiene licencia Apache-2.0**, confirmado mediante el archivo LICENSE del repositorio y sus metadatos de licencia reportados por GitHub. Apache-2.0 es una licencia permisiva: puedes usar, modificar y redistribuir el código, incluso comercialmente, con atribución y una concesión de patente, y una restricción mínima adicional.',
          '**Las condiciones de los checkpoints dependen del modelo base.** El README dice que hay que cumplir las licencias originales de los conjuntos de datos y modelos base, incluidos los términos de uso de OpenAI (GPT-4 generó los datos de entrenamiento) y la licencia comunitaria de Llama para Llama 2 y Vicuna-v1.5. LLaVA-1.5 y la etiqueta 13B de Ollama son versiones Vicuna: se aplica la licencia comunitaria de Llama 2, con su política de uso y una licencia aparte de Meta para servicios comerciales muy grandes. LLaVA 1.6 también existe con Mistral-7B y Yi-34B; Ollama adjunta un archivo Apache-2.0 a las etiquetas 7B y 34B.',
          '**La página original del proyecto es más estricta que el repositorio de GitHub.** Describe «data, code, and checkpoint» como «intended and licensed for research use only» y señala que el conjunto de entrenamiento es CC BY-NC 4.0 (no comercial). El README de GitHub afirma que el proyecto no añade restricciones a las licencias originales. Las declaraciones no coinciden del todo: no elijas la más cómoda sin comprobarlo.',
          'Nada de esto es asesoría legal. Antes de lanzar LLaVA — o cualquier checkpoint ajustado construido sobre él — en un producto comercial, lee el archivo LICENSE de GitHub, los términos indicados en la página del proyecto, la licencia comunitaria de Llama 2, y consulta a un abogado para tu modelo base y despliegue específicos.',
        ],
        faqs: [
          {
            q: '¿Qué licencia usa LLaVA?',
            a: 'El código de LLaVA tiene licencia Apache-2.0. Las condiciones de los checkpoints dependen del modelo base: las versiones Vicuna (LLaVA-1.5, etiqueta 13B de Ollama) llevan la licencia comunitaria de Llama 2, y Ollama adjunta un archivo Apache-2.0 a las etiquetas 7B y 34B. La página del proyecto reserva además datos, código y checkpoints a la investigación, y el conjunto de datos es CC BY-NC 4.0. Esto no es asesoramiento legal: lee las condiciones de tu checkpoint.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para qué no es bueno LLaVA',
        content: [
          'LLaVA sigue siendo un modelo genuinamente útil y bien documentado, pero ya no es la opción más potente para toda tarea de visión en 2026. Es la herramienta equivocada para las siguientes situaciones:',
        ],
        items: [
          '**Tareas puramente de texto.** LLaVA es un modelo visión-lenguaje; para una conversación puramente textual sin imagen involucrada, usa un LLM de texto dedicado (mediante Ollama o de otra forma) — ejecutar un modelo multimodal para chat solo de texto desperdicia el VRAM que ocupa su codificador visual sin ningún beneficio.',
          '**Si necesitas OCR o comprensión de documentos de generación actual.** MiniCPM-V, Qwen2.5-VL, Qwen3-VL y Llama 3.2 Vision salieron con un entrenamiento más reciente orientado a documentos. PromptQuorum no los ha probado frente a LLaVA para este análisis: prueba tus propios documentos y consulta la [comparativa de modelos de visión locales](/es/power-local-llm/local-vision-models-llava-ollama-2026).',
          '**Leer texto que no está en inglés.** LLaVA-Instruct-150K y los datos principales están sobre todo en inglés. Para chino, japonés, coreano u otras escrituras no latinas, prueba un modelo entrenado con documentos multilingües, como Qwen2.5-VL o Qwen3-VL.',
          '**Extracción numérica precisa de gráficos y diagramas.** Como prácticamente todos los modelos visión-lenguaje locales en 2026, LLaVA no es confiable para leer valores exactos en gráficos complejos — verifica cualquier número extraído contra los datos de origen, sin importar qué modelo uses.',
          '**Esperar desarrollo activo.** El repositorio oficial no se actualiza desde el 12 de agosto de 2024: no esperes allí correcciones ni nuevos checkpoints. Los modelos posteriores del equipo están en [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) y [LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5).',
          '**Una situación de licencias sencilla.** La licencia del código, las condiciones de los modelos base y la mención «solo investigación» de la página del proyecto no encajan del todo: no hay respuesta de una línea.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas a LLaVA',
        itemHeadings: true,
        columns: ['Herramienta', 'Mejor para', 'Licencia'],
        rows: [
          {
            'Herramienta': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision) (vía Ollama)',
            'Mejor para': 'Preguntas generales sobre imágenes; 11B y 90B',
            'Licencia': 'Llama 3.2; sin derechos multimodales para personas domiciliadas o empresas con sede en la UE',
          },
          {
            'Herramienta': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl) (vía Ollama)',
            'Mejor para': 'OCR y documentos multilingües; de 3B a 72B',
            'Licencia': 'Apache-2.0 (7B, 32B); licencias Qwen (3B, 72B)',
          },
          {
            'Herramienta': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            'Mejor para': 'Línea de visión Qwen más nueva; tamaños en Ollama desde 1.9 GB',
            'Licencia': 'Apache-2.0',
          },
          {
            'Herramienta': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            'Mejor para': 'Modelos multimodales compactos; 4B descarga 3.4 GB',
            'Licencia': 'Términos de uso de Gemma',
          },
          {
            'Herramienta': '[MiniCPM-V](https://ollama.com/library/minicpm-v) (vía Ollama)',
            'Mejor para': 'Descarga pequeña en Ollama (5.5 GB)',
            'Licencia': 'Apache-2.0 (según OpenBMB)',
          },
          {
            'Herramienta': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (Hugging Face)',
            'Mejor para': 'VLM abierto de investigación; sin entrada oficial en Ollama',
            'Licencia': 'Apache-2.0 (se aplican términos base de Llama 3)',
          },
          {
            'Herramienta': 'APIs de visión en la nube (GPT, Claude, Gemini)',
            'Mejor para': 'Modelos alojados, sin hardware local; las imágenes salen de tu equipo',
            'Licencia': 'Propietaria (API de pago)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es LLaVA?',
            a: 'LLaVA (Large Language and Vision Assistant) es un modelo visión-lenguaje de código abierto creado por investigadores de la Universidad de Wisconsin-Madison, Microsoft Research y la Universidad de Columbia, que combina un codificador visual con un modelo de lenguaje grande para responder preguntas sobre imágenes, presentado en el artículo de 2023 "Visual Instruction Tuning".',
          },
          {
            q: '¿Puedo usar LLaVA comercialmente?',
            a: 'El código de LLaVA es Apache-2.0, que permite el uso comercial. Los checkpoints siguen a sus modelos base: las versiones Vicuna llevan la licencia comunitaria de Llama 2 y otras usan otras licencias. La página del proyecto describe además datos, código y checkpoints como solo para investigación y los datos de entrenamiento como no comerciales (CC BY-NC 4.0). Esto no es asesoramiento legal: revisa todas las condiciones antes de un despliegue comercial.',
          },
          {
            q: '¿Cómo ejecuto LLaVA?',
            a: 'Una forma sencilla es mediante Ollama: instala Ollama, ejecuta `ollama pull llava`, luego `ollama run llava "describe this image: ./photo.jpg"`. El repositorio original también ofrece sus propios scripts de inferencia en Python y una demo de Gradio para control de nivel de investigación.',
          },
          {
            q: '¿Cuál es la diferencia entre LLaVA, LLaVA-1.5 y LLaVA-NeXT (LLaVA-1.6)?',
            a: 'LLaVA (2023) fue la arquitectura original. LLaVA-1.5 (octubre de 2023) mejoró los resultados de benchmark con un conector de mayor capacidad y mejores datos de entrenamiento. LLaVA-NeXT, también llamado LLaVA-1.6 (enero de 2024), añadió entrada de imágenes de mayor resolución mediante parcheo dinámico y mejoró la OCR y el razonamiento visual. La versión distribuida mediante Ollama y el repositorio actual de GitHub refleja las mejoras de LLaVA-1.6/NeXT.',
          },
          {
            q: '¿Sigue LLaVA activamente mantenido?',
            a: 'El repositorio oficial no está marcado como archivado, pero su última actualización fue el 12 de agosto de 2024 y su último commit en la rama principal el 11 de mayo de 2024. Trátalo como una publicación de investigación terminada. El trabajo relacionado sigue en repositorios aparte como LLaVA-NeXT y LLaVA-OneVision.',
          },
          {
            q: '¿Cómo se compara LLaVA con modelos más recientes como Qwen2.5-VL o Llama 3.2 Vision?',
            a: 'LLaVA popularizó el diseño sobre el que se construyen esos modelos, pero son más nuevos: Qwen2.5-VL, Qwen3-VL y Llama 3.2 Vision se entrenaron con datos posteriores y sus desarrolladores los orientan a documentos y gráficos. PromptQuorum no los ha probado frente a LLaVA para este análisis. LLaVA sigue siendo atractivo por su fácil instalación y sus muchos tutoriales.',
          },
          {
            q: '¿Realmente soporta Ollama la ejecución de LLaVA?',
            a: 'Sí — `ollama run llava` es un modelo oficialmente listado en la [biblioteca de Ollama](https://ollama.com/library/llava), disponible en tamaños 7B, 13B y 34B, y es una de las formas más comunes de ejecutar LLaVA hoy, junto a los propios scripts de inferencia del repositorio original.',
          },
          {
            q: '¿Qué hardware necesito para ejecutar LLaVA?',
            a: 'La etiqueta 7B por defecto descarga 4.7 GB. Según el README del proyecto, LLaVA-1.5-7B con cuantización de 4 bits usa menos de 8 GB de VRAM en una GPU, y LLaVA-13B en 4 bits puede funcionar desde 12 GB. Ollama también funciona en CPU, más lento. La etiqueta 34B pesa 20 GB y necesita bastante más memoria.',
          },
          {
            q: '¿Qué modelo base usa cada etiqueta de LLaVA en Ollama?',
            a: 'La etiqueta llava (7B) por defecto es una versión de LLaVA 1.6 basada en Mistral-7B, llava:13b se basa en Vicuna 13B (Llama 2) y llava:34b en Yi-34B. La biblioteca de Ollama también lista etiquetas aparte como llava-llama3 (5.5 GB) y llava-phi3 (2.9 GB).',
          },
          {
            q: '¿LLaVA analiza video y qué vino después?',
            a: 'Los modelos de la biblioteca llava de Ollama aceptan texto e imágenes, no video. El trabajo posterior del equipo (modelos de video LLaVA-NeXT, LLaVA-OneVision y LLaVA-Video) añade comprensión de video en repositorios separados.',
          },
          {
            q: '¿Cómo se pronuncia LLaVA y qué significa el nombre?',
            a: 'LLaVA significa Large Language and Vision Assistant. La página del proyecto y el README no indican una pronunciación oficial.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'LLaVA se ganó su lugar en la historia de la IA local: demostró que un codificador visual unido a un LLM abierto, entrenado con instrucciones generadas por GPT-4, podía entender imágenes de forma útil con presupuesto de investigación. Su código es Apache-2.0, pero las condiciones de los checkpoints dependen del modelo base y la página del proyecto habla de uso solo para investigación: compruébalo antes de un uso comercial. El repositorio oficial no se actualiza desde el 12 de agosto de 2024; para OCR, gráficos o texto que no esté en inglés, prueba antes Qwen3-VL, Gemma 3, Llama 3.2 Vision o MiniCPM-V. Para empezar de forma sencilla, `ollama run llava` sigue funcionando. Consulta la [comparativa de modelos de visión locales](/es/power-local-llm/local-vision-models-llava-ollama-2026).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[LLaVA en GitHub](https://github.com/haotian-liu/LLaVA) — el repositorio oficial: README, LICENSE, instrucciones de instalación e historial de commits.',
          '[Artículo "Visual Instruction Tuning" (NeurIPS 2023)](https://llava-vl.github.io/) — la página de inicio del proyecto con enlaces al artículo, afirmaciones de licencia e historial de versiones.',
          '[LLaVA en Ollama](https://ollama.com/library/llava) — la página del modelo oficialmente listada: tamaños, descripción y metadatos de la biblioteca.',
          '[Documentación de la API de Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — la forma documentada de las solicitudes/respuestas `/api/generate` y `/api/chat` para modelos multimodales.',
          '[Blog de LLaVA-NeXT](https://llava-vl.github.io/blog/2024-01-30-llava-next/): resoluciones, modelos base y tamaños de LLaVA 1.6.',
          '[Repositorio LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT): lanzamientos de OneVision y video tras el proyecto original.',
          '[Política de uso de Llama 3.2](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md): la restricción de la UE para modelos multimodales.',
          '[Modelos de visión locales 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL y configuración multimodal de Ollama](/es/power-local-llm/local-vision-models-llava-ollama-2026) — la comparación más amplia de PromptQuorum de los modelos de visión locales actuales.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Modelos de visión locales 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL y configuración multimodal de Ollama](/es/power-local-llm/local-vision-models-llava-ollama-2026) — el hub de comparación multi-modelo que este análisis complementa con profundidad específica de LLaVA.',
          '[Modelos de visión en Ollama](/es/power-local-llm/ollama-vision-models-review): cómo ejecutar modelos de visión con Ollama.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-ja.webp',
    title: 'LLaVAレビュー:ローカルビジョンAIの原点となった研究モデル',
    seoTitle: 'LLaVAレビュー:初期のローカルビジョン言語モデル',
    intro:
      'LLaVA(Large Language and Vision Assistant)は、現在のローカルマルチモーダルAIで広く使われる、ビジョンエンコーダーをテキスト生成LLMに接続する方式を広めたオープンソースのビジョン言語モデルです。ウィスコンシン大学マディソン校、Microsoft Research、コロンビア大学の研究者によって開発され、[GitHub](https://github.com/haotian-liu/LLaVA)と[Ollamaライブラリ](https://ollama.com/library/llava)経由で配布されており、現在は一つのコマンド(`ollama run llava`)で実行できます。このレビューでは、LLaVAが実際に何であるか、実際のインストールと使用コマンド、その二層構造のライセンス(Apache-2.0のコードとベースモデル依存の重みライセンス)、そして2026年時点で新しいローカルビジョンモデルと比較してどこに位置するかを、正直に解説します。',
    metaDescription:
      'LLaVAレビュー:UW-MadisonとMicrosoft Researchによる基盤的オープンソースビジョン言語モデル。実際のOllamaコマンド、Apache-2.0とベースモデルのライセンス、2026年の新しいローカルVLMとの比較。',
    twitterDescription:
      'LLaVAレビュー2026:多くのローカルマルチモーダルAIが今も従うビジョンエンコーダー+LLMのパターンを確立した研究モデル。実際のollama runコマンド、Apache-2.0とベースモデルライセンスの微妙な違い、そして新しい選択肢との正直な比較。',
    audience:
      'ローカルでセルフホストするビジョン言語モデルを評価する開発者で、LLaVAの歴史、実際のライセンス構造、そして2026年の新規プロジェクトでこれを使うべきか新しいモデルを選ぶべきかを理解したい人向け。',
    readTime: '13分で読めます',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVAレビュー',
    targetKeywords: [
      'llava レビュー',
      'llava ollama',
      'llava ライセンス',
      'llava vs qwen2.5-vl',
      'llava ローカル実行',
      'llava ビジョンモデル',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA(Large Language and Vision Assistant)は、ビジョンエンコーダーとテキスト生成LLMを組み合わせて画像に関する質問に答える、オープンソースのビジョン言語モデルです。** ウィスコンシン大学マディソン校、Microsoft Research、コロンビア大学の研究者が開発しました。[GitHub](https://github.com/haotian-liu/LLaVA)で公開され、多くの場合[Ollama](https://ollama.com/library/llava)(`ollama run llava`)で実行されます。コードは**Apache-2.0**です。チェックポイントの条件はベースモデルによって異なります。オリジナルと13BはVicuna(Llama 2コミュニティライセンス)ベースで、Ollamaのデフォルトの7BタグはMistral-7Bベースです。公式リポジトリは2024年8月12日以降更新されていません。現在の代替モデルはPromptQuorumの[ローカルビジョンモデルガイド](/ja/power-local-llm/local-vision-models-llava-ollama-2026)をご覧ください。',
    quickAnswerTop: {
      en: {
        question: 'LLaVAとは何か、2026年でも使う価値はあるか?',
        answer:
          '手軽で資料の多い方法でローカル画像認識を試したい場合、LLaVAは今も使う価値があります。`ollama pull llava`だけで動作するマルチモーダルアシスタントになります。CLIPビジョンエンコーダーの出力をLLMに投影する構成を広めたモデルです。コードはApache-2.0ですが、チェックポイントの条件はベースモデル次第なので、取得するタグを確認してください。Ollamaは7Bと34BのタグにApache-2.0のライセンスファイル、13BのタグにLlama 2コミュニティライセンスを付けています。プロジェクト側はデータとチェックポイントを研究利用のみとも記載しています。公式リポジトリは2024年8月12日以降更新がないため、新規プロジェクトではより新しいQwen3-VL、Qwen2.5-VL、Gemma 3、Llama 3.2 Vision、MiniCPM-Vも検討してください。PromptQuorumはこのレビューでLLaVAとの比較テストを行っていません。',
        bullets: [
          'UW-Madison、Microsoft Research、コロンビア大学の研究者によって開発され、NeurIPS 2023でオーラル発表。',
          'コードライセンス:Apache-2.0。チェックポイントの条件はベースモデル次第(Vicuna/Llama 2、Mistral、Yi)。',
          '`ollama pull llava`(7B、13B、34B)で実行可能——オリジナルリポジトリ自体のPython推論スクリプトと並んで、よく使われる利用方法。',
          'ほとんどのローカルビジョン言語モデルが今も従うビジョンエンコーダー+LLMのパターンを確立。',
          `公式リポジトリは2024年8月12日以降更新なし(mainの最終コミットは2024年5月11日)。スター${starsFor('ja')('llava')}、アーカイブ指定なし。`,
          'より新しいビジョンモデル(Qwen3-VL、Qwen2.5-VL、Gemma 3、Llama 3.2 Vision、MiniCPM-V)があります。OCR、グラフ、多言語テキストで比較してください。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: '歴史:研究論文からローカルAIの標準へ', anchor: 'history' },
      { label: 'LLaVAが実際に行うこと', anchor: 'what-it-does' },
      { label: 'LLaVAのインストールと実行:ステップバイステップ', anchor: 'install-walkthrough' },
      { label: '実際の使用例', anchor: 'usage-examples' },
      { label: 'ライセンスと費用', anchor: 'license-cost' },
      { label: 'LLaVAが向いていない用途', anchor: 'limitations' },
      { label: 'LLaVAの代替案', anchor: 'alternatives' },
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
            text: 'LLaVAはUW-Madison、Microsoft Research、コロンビア大学によるオープンソースのビジョン言語モデルで、ビジョンエンコーダー+LLMの構成を広めました。コードはApache-2.0、チェックポイントの条件はベースモデル次第で、Ollamaなら1コマンドで使えます。',
          },
          {
            type: 'plain-terms',
            text: '画像を見て質問に答えられる無料のAIモデルです——これがうまく安価に機能することを証明した研究プロジェクトで、今では`ollama run llava`と入力し、画像ファイルを指定するだけで最も簡単に実行できます。',
          },
        ],
        items: [
          'CLIPビジョンエンコーダーとテキストデコーダーを組み合わせたビジョン言語モデル。オリジナルはVicuna、LLaVA 1.6ではMistral-7BとYi-34Bもあります。',
          'コードライセンス:Apache-2.0。チェックポイントの条件はベースモデルに従い、VicunaベースはLlama 2コミュニティライセンスが適用されます。',
          '`ollama pull llava`で3つのサイズ(7B、13B、34B)を実行可能。',
          `公式リポジトリは2024年8月12日以降更新なし。スター${starsFor('ja')('llava')}、アーカイブ指定なし。`,
          '後の多くのローカルビジョン言語モデルが採用する、ビジョンエンコーダー+LLMの構成を広めた。',
          '開発チームのその後の研究はLLaVA-NeXTとLLaVA-OneVisionで続いています。ほかの新しいビジョンモデルにはQwen3-VLやGemma 3があります。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '更新停止の警告:LLaVAの公式リポジトリは2024年8月12日以降更新されていません(mainの最終コミットは2024年5月11日、最新リリースv1.2.0は2024年1月31日)。保守されていない可能性があるため、利用前に状況を確認してください。',
          },
          {
            type: 'note',
            text: 'LLaVAの元のプロジェクトページは、データ・コード・チェックポイントを「intended and licensed for research use only」(研究利用のみ)としています。一方GitHubのREADMEは、データとベースモデルの元のライセンス以上の制約は課さないとしています。商用利用の前に両方を読んでください。下の「ライセンスとコスト」も参照してください。',
          },
        ],
      },
      history: {
        id: 'history',
        title: '歴史:研究論文からローカルAIの標準へ',
        content: [
          '**LLaVAは、ウィスコンシン大学マディソン校、Microsoft Research、コロンビア大学に所属するHaotian Liu、Chunyuan Li、Qingyang Wu、Yong Jae Leeによって開発され**、2023年の論文「Visual Instruction Tuning」で発表され、NeurIPS 2023でオーラル発表として採択されました。',
          '**論文の中核となるアイデアは、GPT-4を使ってマルチモーダルな指示追従の訓練データを生成し**、そのデータを使ってオープンソースのビジョンエンコーダーと言語モデルに視覚的な指示に従うことを教える——画像を説明し、それに関する質問に答え、会話形式で視覚的な内容について推論する——というもので、プロプライエタリなマルチモーダルモデルをゼロから構築する訓練コストのごく一部で実現しました。',
          '**2023年10月にリリースされたLLaVA-1.5は、元のアーキテクチャへの単純な変更だけで11のベンチマークで最先端の結果を達成しました**——主に、より高性能なビジョン言語コネクターと学術タスク志向の訓練データによるもので、プロジェクト自身のページによれば、8基のA100 GPUで約1日でトレーニングされました。',
          '**2024年1月にリリースされたLLaVA-NeXT(LLaVA-1.6とも呼ばれる)は、動的パッチングによる高解像度画像入力のサポートを追加しました**(672×672、または横長/縦長の画像には336×1344まで)。OCRと視覚的推論の改善に加え、Vicunaを超えた追加のベースLLMのサポートも加わりました。',
          `**公開GitHubリポジトリ[haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA)のスター数は${starsFor('ja')('llava')}**で、アーカイブ指定はありません。ただし最終更新は2024年8月12日、mainブランチの最終コミットは2024年5月11日、最新リリース(v1.2.0)は2024年1月31日です。`,
          '**研究はこのリポジトリで終わりではありません。** 開発チームは2024年5月にLlama 3やQwen 1.5ベースのチェックポイントを含むLLaVA-NeXTモデルを追加し、続いて2024年8月に[LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/)、10月にLLaVA-Videoを[LLaVA-NeXTリポジトリ](https://github.com/LLaVA-VL/LLaVA-NeXT)で公開しました。OneVision系列は[別のリポジトリ](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5)で継続しており、2026年11月18日にLLaVA-OneVision-2.5が公開されました。PromptQuorumはこれらの後継モデルをテストしていません。',
        ],
        faqs: [
          {
            q: 'LLaVAを開発したのは誰ですか?',
            a: 'LLaVAは、ウィスコンシン大学マディソン校、Microsoft Research、コロンビア大学に所属するHaotian Liu、Chunyuan Li、Qingyang Wu、Yong Jae Leeによって開発され、2023年の論文「Visual Instruction Tuning」で発表され、NeurIPS 2023でオーラル発表として採択されました。',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'LLaVAが実際に行うこと',
        content: [
          'LLaVAはビジョンエンコーダーを大規模言語モデルに接続し、組み合わされたシステムが画像とテキストプロンプトを一緒に受け取り、画像に関する自然言語の応答を生成できるようにします——質問への回答、シーンの説明、表示されているテキストの読み取り、そして視覚的な内容についての会話形式の推論を行います。',
        ],
        items: [
          '**CLIPエンコーダー+LLMデコーダー。** LLaVAはCLIP ViT-L/14ビジョンエンコーダーで画像を視覚特徴に変換し、コネクターモジュールで言語モデルの埋め込み空間へ投影して、ベースLLMに入力します。当初はVicuna、LLaVA 1.6ではMistral-7BやYi-34Bもあります。',
          '**ビジュアル指示チューニング。** 生の画像・キャプションペアで訓練する代わりに、LLaVAはLLaVA-Instruct-150Kでファインチューニングされました。これは、GPT-4に画像キャプションと物体検出のアノテーションを与えてプロンプトすることで生成された、複数ターンの視覚的会話データセットです——モデルに単にキャプションを生成するのではなく、オープンエンドな視覚的指示に従うことを教えます。',
          '**Ollamaで使える3サイズ。** OllamaライブラリはLLaVA 1.6を7B(4.7 GB、デフォルト)、13B(8.0 GB)、34B(20 GB)で提供しています。大きいモデルほど一般に詳しい説明ができますが、より多くのメモリが必要で遅くなります。',
          '**LLaVA-1.6(LLaVA-NeXT)の解像度改善。** Ollamaと公式リポジトリを通じてサポートされている現行バージョンは、動的パッチングによってより高い入力解像度に対応しており、2023年のオリジナルリリースと比較してテキスト読み取りと細部のタスクが顕著に改善されています。',
          '**英語中心のトレーニング。** LLaVA-Instruct-150Kと評価対象となった基礎ベンチマークは主に英語であるため、画像内の非英語テキストに対する初期状態でのパフォーマンスは、多言語文書データで特別に訓練されたモデルよりも弱くなります。',
        ],
        note: 'LLaVAは、単一の固定された製品というより、今では一般的になったアーキテクチャのリファレンス実装として理解するのが最も適切です——後続のコミュニティおよび商用モデル(Llama 3.2 Vision、Qwen2.5-VL、MiniCPM-V)は、更新された訓練データとより高解像度のエンコーダーを備えた、ビジョンエンコーダー+LLMという同様のパターンに従っています。',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'LLaVAのインストールと実行:ステップバイステップ',
        content: 'このウォークスルーでは、最も速く一般的な方法(Ollama)を扱い、参考としてオリジナルリポジトリ自体の方法にも触れます。',
        numberedItems: [
          {
            title: 'Ollamaをインストールする。',
            whyItMatters: 'macOS、Linux、Windows向けに[Ollama](https://ollama.com)をダウンロードしてインストールします。これは[Ollamaライブラリページ](https://ollama.com/library/llava)によれば、LLaVAを実行する公式に記載された方法です。',
          },
          {
            title: 'LLaVAのモデルサイズをダウンロードする。',
            whyItMatters: 'デフォルトの7Bモデル(~4.7GB)には`ollama pull llava`を実行するか、より高い品質を求める場合は`ollama pull llava:13b`(~8.0GB)または`ollama pull llava:34b`(~20GB)を実行してください。ただし、より多くのVRAMとディスク容量が必要になります。',
          },
          {
            title: 'CLIから画像を指定して実行する。',
            whyItMatters: '`ollama run llava "describe this image: ./photo.jpg"`を実行し、プロンプトテキスト内で直接ローカルの画像ファイルパスを参照します——別途フラグは不要です。',
          },
          {
            title: '(代替案)研究レベルの制御にはオリジナルリポジトリを使用する。',
            whyItMatters: '[haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA)をクローンして`pip install -e .`を実行し、Hugging Faceからチェックポイントを読み込むと、学習スクリプト、評価ツール、Gradioデモを利用できます。READMEはLinux向けで、macOSとWindowsは別の手順書があります。Ollamaより準備の手間が大きくなります。',
          },
          {
            title: '(オプション)Ollama API経由でプログラムから呼び出す。',
            whyItMatters: '`images`配列にBase64エンコードされた文字列として画像を含め、`http://localhost:11434/api/generate`にPOSTするか、公式の`ollama` PythonまたはJavaScriptライブラリを使用します——下記のコード例を参照。',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '実際の使用例',
        content: [
          'これらの例は、Ollamaのドキュメント化されたCLI構文とHTTP APIを使用しています——今日LLaVAを実行するための主要なサポート方法です。',
        ],
        codeBlock: `# インストールしてモデルをダウンロード
# (まず https://ollama.com からOllamaをダウンロード)
ollama pull llava

# CLI:プロンプト内でファイルパスを参照して画像を説明する
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API(Ollama自身のdocs/api.mdで文書化) ---
# Base64エンコードされた画像を使った /api/generate
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<Base64エンコードされた画像データ>"]
}'

# Base64エンコードされた画像を使った /api/chat(複数ターンの会話)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<Base64エンコードされた画像データ>"] }
  ]
}'

# --- 公式ollamaライブラリを使ったPython例 ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: '`images`フィールドは、[Ollamaのapi.md](https://github.com/ollama/ollama/blob/main/docs/api.md)に文書化されている生のHTTP API用にBase64エンコードされた画像データを受け付けます。公式のPythonおよびJavaScriptライブラリは上記のようにファイルパスを直接受け付け、エンコードを代わりに処理します。',
        items: [
          '**CLIプロンプト内でファイルパスを参照するだけで十分です** — Ollamaは`.jpg`/`.png`パスを検出し、自動的に画像を添付します。個別の`--image`フラグは存在しません。',
          '**大きなモデルサイズはより多くのVRAMと時間を要します。** 7Bモデルは最速で最もVRAM消費の少ない選択肢です。説明の正確さが速度よりも重要な場合は13Bまたは34Bを使用してください。',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'ライセンスと費用',
        content: [
          '**[公式GitHubリポジトリ](https://github.com/haotian-liu/LLaVA)にあるLLaVAのコードはApache-2.0ライセンスです**。これはリポジトリのLICENSEファイルとGitHubが報告するライセンスメタデータによって確認されています。Apache-2.0は寛容なライセンスであり、帰属表示と特許付与を伴い、それ以外の制限はほとんどなく、商用利用を含めてコードを使用・改変・再配布できます。',
          '**チェックポイントの条件はベースモデルによって異なります。** READMEは、データセットとベースモデルの元のライセンスを守るよう求めており、OpenAIの利用規約(学習データはGPT-4で生成)と、Llama 2およびVicuna-v1.5向けのLlamaコミュニティライセンスを挙げています。LLaVA-1.5とOllamaの13BタグはVicunaベースのため、利用ポリシーや超大規模商用サービス向けのMetaの別ライセンスを含むLlama 2コミュニティライセンスが適用されます。LLaVA 1.6にはMistral-7B版とYi-34B版もあり、Ollamaは7Bと34BのタグにApache-2.0のファイルを付けています。',
          '**元のプロジェクトページはGitHubリポジトリより厳しい内容です。** 「data, code, and checkpoint」を「intended and licensed for research use only」とし、学習データセットはCC BY-NC 4.0(非商用)としています。GitHubのREADMEは、元のライセンスに追加の制約を加えないとしています。両者は完全には一致しないため、都合のよい方を確認せずに選ばないでください。',
          'これらはいずれも法的助言ではありません。LLaVA——またはそれを基にファインチューニングされたチェックポイント——を商用製品で出荷する前に、GitHubのLICENSEファイル、プロジェクトページに記載された条件、Llama 2コミュニティライセンスを読み、具体的なベースモデルと展開について弁護士に相談してください。',
        ],
        faqs: [
          {
            q: 'LLaVAはどのライセンスを使用していますか?',
            a: 'LLaVAのコードはApache-2.0です。チェックポイントの条件はベースモデル次第で、Vicunaベース(LLaVA-1.5、Ollamaの13Bタグ)はLlama 2コミュニティライセンス、7Bと34BのタグにはOllamaがApache-2.0のファイルを付けています。プロジェクトページはデータ・コード・チェックポイントを研究利用のみとし、学習データセットはCC BY-NC 4.0です。これは法的助言ではありません。使うチェックポイントの条件を確認してください。',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'LLaVAが向いていない用途',
        content: [
          'LLaVAは本当に有用で、よく文書化されたモデルであり続けていますが、2026年のあらゆるビジョンタスクに最適な選択肢ではもはやありません。以下の状況では不向きなツールです:',
        ],
        items: [
          '**テキストのみのタスク。** LLaVAはビジョン言語モデルです。画像を伴わない純粋なテキスト会話には、専用のテキストLLM(Ollama経由でもそれ以外でも)を使用してください——テキストのみのチャットにマルチモーダルモデルを実行することは、ビジョンエンコーダーが占有するVRAMを、何の利益もなく無駄にすることになります。',
          '**現行世代のOCRや文書理解が必要な場合。** MiniCPM-V、Qwen2.5-VL、Qwen3-VL、Llama 3.2 Visionは、より新しい文書向けの学習で公開されています。PromptQuorumはこのレビューでLLaVAとの比較テストを行っていません。ご自身の文書で試し、[ローカルビジョンモデル比較](/ja/power-local-llm/local-vision-models-llava-ollama-2026)も参照してください。',
          '**画像内の英語以外の文字の読み取り。** LLaVA-Instruct-150Kと主要な学習データは英語が中心です。日本語、中国語、韓国語などの非ラテン文字には、Qwen2.5-VLやQwen3-VLのように多言語文書で学習したモデルを試してください。',
          '**グラフや図表からの正確な数値抽出。** 2026年時点のほぼすべてのローカルビジョン言語モデルと同様、LLaVAは複雑なグラフから正確な値を読み取ることに関して信頼性がありません——使用するモデルにかかわらず、抽出された数値は元のデータと照合してください。',
          '**活発な開発を期待する場合。** 公式リポジトリは2024年8月12日以降更新がないため、修正や新しいチェックポイントは期待できません。チームの後続モデルは[LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT)と[LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5)にあります。',
          '**単純なライセンス関係が必要な場合。** コードのライセンス、各チェックポイントのベースモデル条件、プロジェクトページの研究利用限定の記載は完全には一致せず、一言では答えられません。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'LLaVAの代替案',
        itemHeadings: true,
        columns: ['ツール', '最適な用途', 'ライセンス'],
        rows: [
          {
            'ツール': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision)(Ollama経由)',
            '最適な用途': '一般的な画像Q&A。11Bと90B',
            'ライセンス': 'Llama 3.2コミュニティ。EU居住の個人とEU拠点の企業にはマルチモーダルの権利なし',
          },
          {
            'ツール': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl)(Ollama経由)',
            '最適な用途': 'OCRと多言語文書。3B〜72B',
            'ライセンス': 'Apache-2.0(7B、32B)。3B・72BはQwenライセンス',
          },
          {
            'ツール': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            '最適な用途': 'より新しいQwenの視覚モデル。Ollamaは1.9 GBから',
            'ライセンス': 'Apache-2.0',
          },
          {
            'ツール': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            '最適な用途': '小型マルチモーダル。4Bは3.4 GB',
            'ライセンス': 'Gemma利用規約',
          },
          {
            'ツール': '[MiniCPM-V](https://ollama.com/library/minicpm-v)(Ollama経由)',
            '最適な用途': 'Ollamaで5.5 GBと小容量',
            'ライセンス': 'Apache-2.0(OpenBMBによる)',
          },
          {
            'ツール': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)(Hugging Face)',
            '最適な用途': '研究向けの公開VLM。Ollama公式ライブラリ未登録',
            'ライセンス': 'Apache-2.0(Llama 3の条件も適用)',
          },
          {
            'ツール': 'クラウドビジョンAPI(GPT、Claude、Gemini)',
            '最適な用途': 'ホスト型でローカル機材不要。画像は外部に送信されます',
            'ライセンス': 'プロプライエタリ(有料API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LLaVAとは何ですか?',
            a: 'LLaVA(Large Language and Vision Assistant)は、ウィスコンシン大学マディソン校、Microsoft Research、コロンビア大学の研究者によって開発されたオープンソースのビジョン言語モデルで、ビジョンエンコーダーと大規模言語モデルを組み合わせて画像に関する質問に答えます。2023年の論文「Visual Instruction Tuning」で発表されました。',
          },
          {
            q: 'LLaVAを商用利用できますか?',
            a: 'LLaVAのコードはApache-2.0で、商用利用が認められています。チェックポイントはベースモデルに従います。VicunaベースはLlama 2コミュニティライセンスで、ほかのビルドは別のベースライセンスです。プロジェクトページはデータ・コード・チェックポイントを研究利用のみ、学習データを非商用(CC BY-NC 4.0)ともしています。法的助言ではありません。商用展開の前にすべての条件を確認してください。',
          },
          {
            q: 'LLaVAはどのように実行しますか?',
            a: '簡単な方法はOllama経由です:Ollamaをインストールし、`ollama pull llava`を実行し、次に`ollama run llava "describe this image: ./photo.jpg"`を実行します。オリジナルリポジトリも、研究レベルの制御のために独自のPython推論スクリプトとGradioデモを提供しています。',
          },
          {
            q: 'LLaVA、LLaVA-1.5、LLaVA-NeXT(LLaVA-1.6)の違いは何ですか?',
            a: 'LLaVA(2023年)は元のアーキテクチャでした。LLaVA-1.5(2023年10月)は、より高性能なコネクターと優れた訓練データによりベンチマーク結果を改善しました。LLaVA-NeXT、別名LLaVA-1.6(2024年1月)は、動的パッチングによる高解像度画像入力を追加し、OCRと視覚的推論を改善しました。Ollamaと現在のGitHubリポジトリを通じて配布されているバージョンは、LLaVA-1.6/NeXTの改善を反映しています。',
          },
          {
            q: 'LLaVAはまだ積極的にメンテナンスされていますか?',
            a: '公式リポジトリはアーカイブ指定されていませんが、最終更新は2024年8月12日、mainブランチの最終コミットは2024年5月11日です。完了した研究リリースと考えてください。関連する研究はLLaVA-NeXTやLLaVA-OneVisionなど別のリポジトリで続いています。',
          },
          {
            q: 'LLaVAはQwen2.5-VLやLlama 3.2 Visionといった新しいモデルとどう比較されますか?',
            a: 'LLaVAはこれらのモデルの土台となる構成を広めましたが、あちらの方が新しいモデルです。Qwen2.5-VL、Qwen3-VL、Llama 3.2 Visionはより後のデータで学習され、開発元は文書やグラフ向けと位置付けています。PromptQuorumはこのレビューで比較テストを行っていません。LLaVAは導入の簡単さとチュートリアルの多さで今も魅力があります。',
          },
          {
            q: 'Ollamaは実際にLLaVAの実行をサポートしていますか?',
            a: 'はい——`ollama run llava`は[Ollamaライブラリ](https://ollama.com/library/llava)に公式にリストされているモデルで、7B、13B、34Bのサイズで利用可能であり、オリジナルリポジトリ自体の推論スクリプトと並んで、今日LLaVAを実行する最も一般的な方法の一つです。',
          },
          {
            q: 'LLaVAを実行するにはどのようなハードウェアが必要ですか?',
            a: 'デフォルトの7Bタグは4.7 GBのダウンロードです。プロジェクトのREADMEによると、LLaVA-1.5-7Bは4ビット量子化で1基のGPUのVRAM 8 GB未満、LLaVA-13Bは4ビットで12 GBから動作します。OllamaはCPUでも動きますが遅くなります。34Bタグは20 GBで、かなり多くのメモリが必要です。',
          },
          {
            q: 'OllamaのLLaVAの各タグはどのベースモデルですか?',
            a: 'デフォルトのllava(7B)タグはMistral-7BベースのLLaVA 1.6、llava:13bはVicuna 13B(Llama 2)ベース、llava:34bはYi-34Bベースです。Ollamaライブラリにはllava-llama3(5.5 GB)やllava-phi3(2.9 GB)といった別タグもあります。',
          },
          {
            q: 'LLaVAは動画を解析できますか?後継は?',
            a: 'Ollamaのllavaライブラリのモデルはテキストと画像を扱い、動画は扱いません。チームの後続研究(LLaVA-NeXTの動画モデル、LLaVA-OneVision、LLaVA-Video)は別のリポジトリで動画理解に対応しています。',
          },
          {
            q: 'LLaVAの読み方と名前の意味は?',
            a: 'LLaVAはLarge Language and Vision Assistantの略です。プロジェクトページとREADMEには公式の読み方は記載されていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'LLaVAはローカルAIの歴史に名を残すモデルです。オープンなLLMにビジョンエンコーダーをつなぎ、GPT-4生成の指示データで学習すれば、研究予算でも実用的な画像理解ができることを示しました。コードはApache-2.0ですが、チェックポイントの条件はベースモデル次第で、プロジェクトページは研究利用のみとしているため、商用利用前に確認してください。公式リポジトリは2024年8月12日以降更新がありません。OCR、グラフ、英語以外の文字には、まずQwen3-VL、Gemma 3、Llama 3.2 Vision、MiniCPM-Vを試すとよいでしょう。手軽な入門には`ollama run llava`が今も使えます。[ローカルビジョンモデル比較](/ja/power-local-llm/local-vision-models-llava-ollama-2026)もご覧ください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GitHub上のLLaVA](https://github.com/haotian-liu/LLaVA) — 公式リポジトリ:README、LICENSE、インストール手順、コミット履歴。',
          '[「Visual Instruction Tuning」論文(NeurIPS 2023)](https://llava-vl.github.io/) — 論文へのリンク、ライセンスに関する記述、バージョン履歴を含むプロジェクトのホームページ。',
          '[Ollama上のLLaVA](https://ollama.com/library/llava) — 公式にリストされているモデルページ:サイズ、説明、ライブラリのメタデータ。',
          '[Ollama APIドキュメント](https://github.com/ollama/ollama/blob/main/docs/api.md) — マルチモーダルモデル向けの`/api/generate`と`/api/chat`のリクエスト/レスポンス形式を文書化したもの。',
          '[LLaVA-NeXTブログ](https://llava-vl.github.io/blog/2024-01-30-llava-next/):LLaVA 1.6の解像度、ベースモデル、モデルサイズ。',
          '[LLaVA-NeXTリポジトリ](https://github.com/LLaVA-VL/LLaVA-NeXT):元プロジェクト以降のOneVisionと動画モデル。',
          '[Llama 3.2利用ポリシー](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md):マルチモーダルモデルのEU制限。',
          '[ローカルビジョンモデル2026:LLaVA、Llama 3.2 Vision、Qwen3-VL & Ollamaマルチモーダルセットアップ](/ja/power-local-llm/local-vision-models-llava-ollama-2026) — PromptQuorumの現行ローカルビジョンモデル全体を対象とした、より広範な比較。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルビジョンモデル2026:LLaVA、Llama 3.2 Vision、Qwen3-VL & Ollamaマルチモーダルセットアップ](/ja/power-local-llm/local-vision-models-llava-ollama-2026) — このレビューがLLaVA固有の深さで補完する、複数モデル比較のハブ記事。',
          '[Ollamaのビジョンモデル](/ja/power-local-llm/ollama-vision-models-review):Ollamaでビジョンモデルを動かす方法。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-pt.webp',
    title: 'LLaVA: análise — o modelo de pesquisa que iniciou a IA visual local',
    seoTitle: 'LLaVA: análise — um modelo visão-linguagem local pioneiro',
    intro:
      'LLaVA (Large Language and Vision Assistant) é o modelo visão-linguagem de código aberto que popularizou um design hoje comum na IA multimodal local: um codificador visual alimentando um LLM gerador de texto. Criado por pesquisadores da Universidade de Wisconsin-Madison, Microsoft Research e Universidade Columbia, e distribuído no [GitHub](https://github.com/haotian-liu/LLaVA) e via [biblioteca do Ollama](https://ollama.com/library/llava), agora pode ser executado com um único comando (`ollama run llava`). Esta análise cobre o que o LLaVA realmente é, comandos reais de instalação e uso, sua licença de duas camadas (código Apache-2.0 mais licenças de pesos dependentes do modelo base), e onde ele se posiciona hoje frente a modelos de visão locais mais recentes — o panorama honesto para 2026.',
    metaDescription:
      'Análise do LLaVA: o modelo visão-linguagem de código aberto fundacional da UW-Madison e Microsoft Research. Comandos reais do Ollama, sua licença Apache-2.0 mais modelo base, e comparação com VLMs locais mais recentes em 2026.',
    twitterDescription:
      'Análise do LLaVA 2026: o modelo de pesquisa que estabeleceu o padrão codificador-visual-mais-LLM que a maioria da IA multimodal local ainda segue. Comandos reais de ollama run, a nuance da licença Apache-2.0 mais modelo base, e um olhar honesto sobre como ele se compara a opções mais recentes.',
    audience:
      'Desenvolvedores avaliando modelos visão-linguagem locais e auto-hospedados que querem entender a história do LLaVA, sua estrutura de licenciamento real, e se devem usá-lo ou escolher um modelo mais recente para um novo projeto em 2026.',
    readTime: '13 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA análise',
    targetKeywords: [
      'llava análise',
      'llava ollama',
      'llava licença',
      'llava vs qwen2.5-vl',
      'executar llava localmente',
      'llava modelo de visão',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA (Large Language and Vision Assistant) é um modelo de visão e linguagem open source que une um codificador visual a um LLM para responder perguntas sobre imagens.** Foi criado por pesquisadores da Universidade de Wisconsin-Madison, da Microsoft Research e da Universidade Columbia; está publicado no [GitHub](https://github.com/haotian-liu/LLaVA) e costuma ser executado pelo [Ollama](https://ollama.com/library/llava) (`ollama run llava`). O código tem licença **Apache-2.0**. Os termos dos checkpoints dependem do modelo base: o original e a versão 13B usam Vicuna (licença comunitária do Llama 2), e a tag 7B padrão do Ollama é uma versão com Mistral-7B. O repositório oficial não recebe atualização desde 12 de agosto de 2024. Para alternativas atuais, veja o [guia de modelos de visão locais](/pt/power-local-llm/local-vision-models-llava-ollama-2026) da PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: 'O que é o LLaVA e ainda vale a pena em 2026?',
        answer:
          'O LLaVA ainda vale a pena se você quer um caminho simples e bem documentado para entender imagens localmente: `ollama pull llava` entrega um assistente multimodal funcional. Ele popularizou o padrão de um codificador visual CLIP projetado em um LLM. O código é Apache-2.0, mas os termos dos checkpoints dependem do modelo base, então confira a tag baixada: o Ollama anexa um arquivo de licença Apache-2.0 às tags 7B e 34B e a licença comunitária do Llama 2 à 13B, e o projeto ainda declara dados e checkpoints apenas para pesquisa. O repositório oficial não é atualizado desde 12 de agosto de 2024, então em projetos novos veja também Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision ou MiniCPM-V, mais recentes. A PromptQuorum não os testou contra o LLaVA para esta análise.',
        bullets: [
          'Criado por pesquisadores da UW-Madison, Microsoft Research e Universidade Columbia; apresentação oral na NeurIPS 2023.',
          'Licença do código: Apache-2.0. Os termos dos checkpoints dependem do modelo base (Vicuna/Llama 2, Mistral ou Yi).',
          'Executa via `ollama pull llava` (7B, 13B ou 34B) — uma forma comum de usá-lo, ao lado dos próprios scripts de inferência em Python do repositório original.',
          'Estabeleceu o padrão codificador-visual-mais-LLM que a maioria dos modelos visão-linguagem locais ainda segue.',
          `Repositório oficial: sem atualização desde 12 de agosto de 2024 (último commit na main em 11 de maio de 2024); ${starsFor('pt')('llava')} estrelas, não arquivado.`,
          'Há modelos de visão mais novos (Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V); compare-os em OCR, gráficos e texto multilíngue.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'História: de um artigo de pesquisa a um padrão de IA local', anchor: 'history' },
      { label: 'O que o LLaVA realmente faz', anchor: 'what-it-does' },
      { label: 'Instalar e executar o LLaVA: passo a passo', anchor: 'install-walkthrough' },
      { label: 'Exemplos reais de uso', anchor: 'usage-examples' },
      { label: 'Licença e custo', anchor: 'license-cost' },
      { label: 'Para que o LLaVA não é bom', anchor: 'limitations' },
      { label: 'Alternativas ao LLaVA', anchor: 'alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O LLaVA é o modelo de visão e linguagem open source da UW-Madison, Microsoft Research e Universidade Columbia que popularizou o design de codificador visual mais LLM, com código Apache-2.0, termos de checkpoint conforme o modelo base e uso com um único comando do Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'É um modelo de IA gratuito que consegue olhar para uma imagem e responder perguntas sobre ela — o projeto de pesquisa que provou que isso podia funcionar bem e de forma barata, hoje mais facilmente executado digitando `ollama run llava` e apontando para um arquivo de imagem.',
          },
        ],
        items: [
          'Modelo de visão e linguagem que combina um codificador visual CLIP com um decodificador de texto: Vicuna no original, também Mistral-7B e Yi-34B no LLaVA 1.6.',
          'Licença do código: Apache-2.0. Os termos dos checkpoints seguem o modelo base; versões Vicuna têm a licença comunitária do Llama 2.',
          'Executa via `ollama pull llava` em três tamanhos: 7B, 13B e 34B.',
          `Repositório oficial: sem atualização desde 12 de agosto de 2024; ${starsFor('pt')('llava')} estrelas, não arquivado.`,
          'Popularizou o padrão codificador visual mais LLM seguido por muitos modelos locais posteriores.',
          'O trabalho posterior da equipe continua no LLaVA-NeXT e no LLaVA-OneVision; outros modelos de visão mais novos são Qwen3-VL e Gemma 3.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Aviso de projeto parado: o repositório oficial do LLaVA não é atualizado desde 12 de agosto de 2024 (último commit na main em 11 de maio de 2024; última versão v1.2.0 em 31 de janeiro de 2024). O projeto pode não ter mais manutenção; confira o status antes de depender dele.',
          },
          {
            type: 'note',
            text: 'A página original do projeto LLaVA afirma que dados, código e checkpoints são "intended and licensed for research use only" (somente para pesquisa), enquanto o README do GitHub diz que o projeto não impõe restrições além das licenças originais dos dados e modelos base. Leia os dois antes de uso comercial. Veja "Licença e custo" abaixo.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'História: de um artigo de pesquisa a um padrão de IA local',
        content: [
          '**O LLaVA foi criado por Haotian Liu, Chunyuan Li, Qingyang Wu e Yong Jae Lee**, pesquisadores afiliados à Universidade de Wisconsin-Madison, Microsoft Research e Universidade Columbia, e apresentado no artigo de 2023 "Visual Instruction Tuning", aceito como apresentação oral na NeurIPS 2023.',
          '**A ideia central do artigo foi gerar dados de treinamento multimodais de seguimento de instruções usando o GPT-4**, e então usar esses dados para ensinar um codificador visual e um modelo de linguagem de código aberto a seguir instruções visuais — descrever imagens, responder perguntas sobre elas e raciocinar sobre conteúdo visual em formato conversacional, a uma fração do custo de treinamento de construir um modelo multimodal proprietário do zero.',
          '**O LLaVA-1.5, lançado em outubro de 2023, alcançou resultados de estado da arte em 11 benchmarks com apenas modificações simples na arquitetura original** — principalmente um conector visão-linguagem de maior capacidade e dados de treinamento orientados a tarefas acadêmicas — enquanto treinava em cerca de um dia em 8 GPUs A100, segundo a própria página do projeto.',
          '**O LLaVA-NeXT (também chamado LLaVA-1.6), lançado em janeiro de 2024, adicionou suporte para entrada de imagem em maior resolução via patching dinâmico** (até 672×672, ou 336×1344 para imagens largas/altas), junto com OCR e raciocínio visual melhorados, e suporte para LLMs base adicionais além do Vicuna.',
          `**O repositório público [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) no GitHub tem ${starsFor('pt')('llava')} estrelas** e não está marcado como arquivado, mas a última atualização foi em 12 de agosto de 2024, o último commit na branch principal em 11 de maio de 2024 e a última versão (v1.2.0) em 31 de janeiro de 2024.`,
          '**O trabalho não parou neste repositório.** A equipe lançou mais modelos LLaVA-NeXT em maio de 2024, incluindo checkpoints baseados em Llama 3 e Qwen 1.5, depois o [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/) em agosto de 2024 e o LLaVA-Video em outubro de 2024 no [repositório LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT). A linha OneVision continua em [um repositório separado](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5), com o LLaVA-OneVision-2.5 lançado em 18 de novembro de 2026. A PromptQuorum não testou esses sucessores.',
        ],
        faqs: [
          {
            q: 'Quem criou o LLaVA?',
            a: 'O LLaVA foi criado por Haotian Liu, Chunyuan Li, Qingyang Wu e Yong Jae Lee, pesquisadores afiliados à Universidade de Wisconsin-Madison, Microsoft Research e Universidade Columbia, e apresentado no artigo de 2023 "Visual Instruction Tuning", uma apresentação oral na NeurIPS 2023.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'O que o LLaVA realmente faz',
        content: [
          'O LLaVA conecta um codificador visual a um grande modelo de linguagem para que o sistema combinado possa aceitar uma imagem e um prompt de texto juntos, e então gerar uma resposta em linguagem natural sobre a imagem — respondendo perguntas, descrevendo cenas, lendo texto visível e raciocinando sobre conteúdo visual de forma conversacional.',
        ],
        items: [
          '**Codificador CLIP mais decodificador LLM.** O LLaVA converte a imagem em características visuais com um codificador CLIP ViT-L/14, projeta-as no espaço de embeddings do modelo de linguagem por um módulo conector e envia a sequência combinada a um LLM base: Vicuna originalmente, e também Mistral-7B ou Yi-34B no LLaVA 1.6.',
          '**Ajuste por instruções visuais.** Em vez de treinar com pares brutos de imagem-legenda, o LLaVA foi ajustado no LLaVA-Instruct-150K, um conjunto de dados de conversas visuais multi-turno geradas ao solicitar ao GPT-4 legendas de imagens e anotações de detecção de objetos — ensinando o modelo a seguir instruções visuais abertas em vez de apenas gerar legendas.',
          '**Três tamanhos no Ollama.** A biblioteca do Ollama oferece o LLaVA 1.6 em 7B (4.7 GB, padrão), 13B (8.0 GB) e 34B (20 GB). Modelos maiores costumam descrever com mais detalhes, mas exigem mais memória e são mais lentos.',
          '**Melhorias de resolução do LLaVA-1.6 (LLaVA-NeXT).** A versão atual suportada via Ollama e o repositório oficial lida com resoluções de entrada mais altas via patching dinâmico, o que melhora sensivelmente as tarefas de leitura de texto e detalhes finos em comparação com a versão original de 2023.',
          '**Treinamento centrado em inglês.** O LLaVA-Instruct-150K e os benchmarks subjacentes usados para avaliá-lo são predominantemente em inglês, então o desempenho em texto não inglês dentro de imagens é mais fraco de fábrica do que em modelos treinados especificamente com dados de documentos multilíngues.',
        ],
        note: 'O LLaVA é melhor compreendido como a implementação de referência de uma arquitetura agora comum, não como um único produto fixo — modelos comunitários e comerciais posteriores (Llama 3.2 Vision, Qwen2.5-VL, MiniCPM-V) seguem um padrão semelhante de codificador visual mais LLM, com dados de treinamento atualizados e codificadores de maior resolução.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'Instalar e executar o LLaVA: passo a passo',
        content: 'Este guia cobre o caminho mais rápido e comum (Ollama) e menciona o próprio caminho do repositório original como referência.',
        numberedItems: [
          {
            title: 'Instalar o Ollama.',
            whyItMatters: 'Baixe e instale o [Ollama](https://ollama.com) para macOS, Linux ou Windows. Esta é a forma oficialmente listada de executar o LLaVA segundo sua [página na biblioteca do Ollama](https://ollama.com/library/llava).',
          },
          {
            title: 'Baixar um tamanho de modelo LLaVA.',
            whyItMatters: 'Execute `ollama pull llava` para o modelo padrão de 7B (~4,7 GB), ou `ollama pull llava:13b` (~8,0 GB) ou `ollama pull llava:34b` (~20 GB) para maior qualidade ao custo de mais VRAM e espaço em disco.',
          },
          {
            title: 'Executá-lo com uma imagem a partir da CLI.',
            whyItMatters: 'Execute `ollama run llava "describe this image: ./photo.jpg"`, referenciando diretamente um caminho de arquivo de imagem local no texto do prompt — nenhuma flag separada é necessária.',
          },
          {
            title: '(Alternativa) Usar o repositório original para controle de nível de pesquisa.',
            whyItMatters: 'Clone [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA), rode `pip install -e .` e carregue um checkpoint do Hugging Face para usar os scripts de treinamento, as ferramentas de avaliação e a demo Gradio. O README cobre Linux, com notas separadas para macOS e Windows. Exige bem mais preparo que o Ollama.',
          },
          {
            title: '(Opcional) Chamá-lo programaticamente via API do Ollama.',
            whyItMatters: 'Envie uma requisição POST para `http://localhost:11434/api/generate` com a imagem como uma string codificada em base64 em um array `images`, ou use a biblioteca oficial `ollama` em Python ou JavaScript — veja o exemplo de código abaixo.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'Exemplos reais de uso',
        content: [
          'Estes exemplos usam a sintaxe CLI documentada do Ollama e sua API HTTP — a forma principal e suportada de executar o LLaVA hoje.',
        ],
        codeBlock: `# Instalar e baixar o modelo
# (baixe primeiro o Ollama de https://ollama.com)
ollama pull llava

# CLI: descrever uma imagem referenciando seu caminho de arquivo no prompt
ollama run llava "describe this image: ./photo.jpg"

# --- API HTTP (documentada no docs/api.md do próprio Ollama) ---
# /api/generate com uma imagem codificada em base64
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<dados de imagem codificados em base64>"]
}'

# /api/chat com uma imagem codificada em base64 (conversas multi-turno)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<dados de imagem codificados em base64>"] }
  ]
}'

# --- Exemplo em Python usando a biblioteca oficial ollama ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: 'O campo `images` aceita dados de imagem codificados em base64 para a API HTTP bruta, documentada no [api.md do Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md); as bibliotecas oficiais de Python e JavaScript aceitam diretamente um caminho de arquivo e cuidam da codificação para você, como mostrado acima.',
        items: [
          '**Referenciar um caminho de arquivo no prompt da CLI já é suficiente** — o Ollama detecta o caminho `.jpg`/`.png` e anexa a imagem automaticamente; não existe uma flag `--image` separada.',
          '**Tamanhos de modelo maiores custam mais VRAM e tempo.** O modelo 7B é a opção mais rápida e com menor consumo de VRAM; use 13B ou 34B quando a precisão da descrição importar mais do que a velocidade.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'Licença e custo',
        content: [
          '**O código do LLaVA, no [repositório oficial do GitHub](https://github.com/haotian-liu/LLaVA), tem licença Apache-2.0**, confirmado pelo arquivo LICENSE do repositório e seus metadados de licença reportados pelo GitHub. A Apache-2.0 é uma licença permissiva: você pode usar, modificar e redistribuir o código, incluindo comercialmente, com atribuição e concessão de patente, e restrição mínima adicional.',
          '**Os termos dos checkpoints dependem do modelo base.** O README diz que é preciso cumprir as licenças originais dos conjuntos de dados e modelos base, incluindo os termos de uso da OpenAI (o GPT-4 gerou os dados de treinamento) e a licença comunitária do Llama para Llama 2 e Vicuna-v1.5. O LLaVA-1.5 e a tag 13B do Ollama são versões Vicuna: vale a licença comunitária do Llama 2, com sua política de uso e uma licença à parte da Meta para serviços comerciais muito grandes. O LLaVA 1.6 também existe com Mistral-7B e Yi-34B; o Ollama anexa um arquivo Apache-2.0 às tags 7B e 34B.',
          '**A página original do projeto é mais restritiva que o repositório do GitHub.** Ela descreve "data, code, and checkpoint" como "intended and licensed for research use only" e informa que o conjunto de treinamento é CC BY-NC 4.0 (não comercial). O README do GitHub afirma que o projeto não acrescenta restrições às licenças originais. As declarações não batem totalmente: não escolha a mais conveniente sem verificar.',
          'Nada disso é aconselhamento jurídico. Antes de lançar o LLaVA — ou qualquer checkpoint ajustado construído sobre ele — em um produto comercial, leia o arquivo LICENSE do GitHub, os termos indicados na página do projeto, a licença comunitária do Llama 2, e consulte um advogado para seu modelo base e implantação específicos.',
        ],
        faqs: [
          {
            q: 'Qual licença o LLaVA usa?',
            a: 'O código do LLaVA tem licença Apache-2.0. Os termos dos checkpoints dependem do modelo base: versões Vicuna (LLaVA-1.5, tag 13B do Ollama) têm a licença comunitária do Llama 2, e o Ollama anexa um arquivo Apache-2.0 às tags 7B e 34B. A página do projeto ainda reserva dados, código e checkpoints à pesquisa, e o conjunto de dados é CC BY-NC 4.0. Isto não é aconselhamento jurídico: leia os termos do seu checkpoint.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para que o LLaVA não é bom',
        content: [
          'O LLaVA continua sendo um modelo genuinamente útil e bem documentado, mas não é mais a escolha mais forte para toda tarefa de visão em 2026. É a ferramenta errada para as seguintes situações:',
        ],
        items: [
          '**Tarefas puramente de texto.** O LLaVA é um modelo visão-linguagem; para uma conversa puramente textual sem imagem envolvida, use um LLM de texto dedicado (via Ollama ou de outra forma) — executar um modelo multimodal para chat apenas de texto desperdiça a VRAM que seu codificador visual ocupa sem nenhum benefício.',
          '**Se você precisa de OCR ou compreensão de documentos da geração atual.** MiniCPM-V, Qwen2.5-VL, Qwen3-VL e Llama 3.2 Vision foram lançados com treinamento mais recente voltado a documentos. A PromptQuorum não os testou contra o LLaVA para esta análise: teste seus próprios documentos e veja a [comparação de modelos de visão locais](/pt/power-local-llm/local-vision-models-llava-ollama-2026).',
          '**Ler texto que não está em inglês.** O LLaVA-Instruct-150K e os principais dados de treinamento são predominantemente em inglês. Para chinês, japonês, coreano ou outras escritas não latinas, teste um modelo treinado em documentos multilíngues, como Qwen2.5-VL ou Qwen3-VL.',
          '**Extração numérica precisa de gráficos e diagramas.** Como praticamente todos os modelos visão-linguagem locais em 2026, o LLaVA não é confiável para ler valores exatos em gráficos complexos — verifique quaisquer números extraídos contra os dados de origem, independentemente do modelo usado.',
          '**Esperar desenvolvimento ativo.** O repositório oficial não é atualizado desde 12 de agosto de 2024: não espere correções nem novos checkpoints ali. Os modelos posteriores da equipe estão em [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) e [LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5).',
          '**Uma situação de licença simples.** A licença do código, os termos dos modelos base e a menção "somente pesquisa" da página do projeto não se alinham totalmente: não há resposta de uma linha.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas ao LLaVA',
        itemHeadings: true,
        columns: ['Ferramenta', 'Melhor para', 'Licença'],
        rows: [
          {
            'Ferramenta': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision) (via Ollama)',
            'Melhor para': 'Perguntas gerais sobre imagens; 11B e 90B',
            'Licença': 'Llama 3.2; sem direitos multimodais para pessoas domiciliadas ou empresas sediadas na UE',
          },
          {
            'Ferramenta': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl) (via Ollama)',
            'Melhor para': 'OCR e documentos multilíngues; 3B a 72B',
            'Licença': 'Apache-2.0 (7B, 32B); licenças Qwen (3B, 72B)',
          },
          {
            'Ferramenta': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            'Melhor para': 'Linha de visão Qwen mais nova; tamanhos no Ollama a partir de 1.9 GB',
            'Licença': 'Apache-2.0',
          },
          {
            'Ferramenta': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            'Melhor para': 'Modelos multimodais compactos; o 4B baixa 3.4 GB',
            'Licença': 'Termos de Uso do Gemma',
          },
          {
            'Ferramenta': '[MiniCPM-V](https://ollama.com/library/minicpm-v) (via Ollama)',
            'Melhor para': 'Download pequeno no Ollama (5.5 GB)',
            'Licença': 'Apache-2.0 (segundo a OpenBMB)',
          },
          {
            'Ferramenta': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (Hugging Face)',
            'Melhor para': 'VLM aberto de pesquisa; sem entrada oficial no Ollama',
            'Licença': 'Apache-2.0 (valem os termos base do Llama 3)',
          },
          {
            'Ferramenta': 'APIs de visão em nuvem (GPT, Claude, Gemini)',
            'Melhor para': 'Modelos hospedados, sem hardware local; as imagens saem do seu computador',
            'Licença': 'Proprietária (API paga)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é o LLaVA?',
            a: 'O LLaVA (Large Language and Vision Assistant) é um modelo visão-linguagem de código aberto criado por pesquisadores da Universidade de Wisconsin-Madison, Microsoft Research e Universidade Columbia, que combina um codificador visual com um grande modelo de linguagem para responder perguntas sobre imagens, apresentado no artigo de 2023 "Visual Instruction Tuning".',
          },
          {
            q: 'Posso usar o LLaVA comercialmente?',
            a: 'O código do LLaVA é Apache-2.0, que permite uso comercial. Os checkpoints seguem seus modelos base: versões Vicuna têm a licença comunitária do Llama 2 e outras usam outras licenças. A página do projeto também descreve dados, código e checkpoints como somente para pesquisa e os dados de treinamento como não comerciais (CC BY-NC 4.0). Isto não é aconselhamento jurídico: confira todos os termos antes de um uso comercial.',
          },
          {
            q: 'Como executo o LLaVA?',
            a: 'Uma forma simples é via Ollama: instale o Ollama, execute `ollama pull llava`, depois `ollama run llava "describe this image: ./photo.jpg"`. O repositório original também oferece seus próprios scripts de inferência em Python e uma demo Gradio para controle de nível de pesquisa.',
          },
          {
            q: 'Qual é a diferença entre LLaVA, LLaVA-1.5 e LLaVA-NeXT (LLaVA-1.6)?',
            a: 'O LLaVA (2023) foi a arquitetura original. O LLaVA-1.5 (outubro de 2023) melhorou os resultados de benchmark com um conector de maior capacidade e melhores dados de treinamento. O LLaVA-NeXT, também chamado LLaVA-1.6 (janeiro de 2024), adicionou entrada de imagem em maior resolução via patching dinâmico e melhorou a OCR e o raciocínio visual. A versão distribuída via Ollama e o repositório GitHub atual reflete as melhorias do LLaVA-1.6/NeXT.',
          },
          {
            q: 'O LLaVA ainda é ativamente mantido?',
            a: 'O repositório oficial não está marcado como arquivado, mas a última atualização foi em 12 de agosto de 2024 e o último commit na branch principal em 11 de maio de 2024. Trate-o como uma publicação de pesquisa concluída. Trabalhos relacionados continuam em repositórios separados, como LLaVA-NeXT e LLaVA-OneVision.',
          },
          {
            q: 'Como o LLaVA se compara a modelos mais recentes como Qwen2.5-VL ou Llama 3.2 Vision?',
            a: 'O LLaVA popularizou o design em que esses modelos se baseiam, mas eles são mais novos: Qwen2.5-VL, Qwen3-VL e Llama 3.2 Vision foram treinados com dados posteriores e seus desenvolvedores os posicionam para documentos e gráficos. A PromptQuorum não os testou contra o LLaVA para esta análise. O LLaVA segue atraente pela instalação fácil e pelos muitos tutoriais.',
          },
          {
            q: 'O Ollama realmente suporta executar o LLaVA?',
            a: 'Sim — `ollama run llava` é um modelo oficialmente listado na [biblioteca do Ollama](https://ollama.com/library/llava), disponível nos tamanhos 7B, 13B e 34B, e é uma das formas mais comuns de executar o LLaVA hoje, ao lado dos próprios scripts de inferência do repositório original.',
          },
          {
            q: 'Que hardware preciso para executar o LLaVA?',
            a: 'A tag 7B padrão baixa 4.7 GB. Segundo o README do projeto, o LLaVA-1.5-7B com quantização de 4 bits usa menos de 8 GB de VRAM em uma GPU, e o LLaVA-13B em 4 bits roda a partir de 12 GB. O Ollama também roda na CPU, mais devagar. A tag 34B tem 20 GB e exige bem mais memória.',
          },
          {
            q: 'Qual modelo base cada tag do LLaVA no Ollama usa?',
            a: 'A tag llava (7B) padrão é uma versão do LLaVA 1.6 baseada em Mistral-7B, llava:13b se baseia no Vicuna 13B (Llama 2) e llava:34b no Yi-34B. A biblioteca do Ollama também lista tags separadas como llava-llama3 (5.5 GB) e llava-phi3 (2.9 GB).',
          },
          {
            q: 'O LLaVA analisa vídeo e o que veio depois?',
            a: 'Os modelos da biblioteca llava do Ollama recebem texto e imagens, não vídeo. O trabalho posterior da equipe (modelos de vídeo LLaVA-NeXT, LLaVA-OneVision e LLaVA-Video) adiciona compreensão de vídeo em repositórios separados.',
          },
          {
            q: 'Como se pronuncia LLaVA e o que significa o nome?',
            a: 'LLaVA significa Large Language and Vision Assistant. A página do projeto e o README não informam uma pronúncia oficial.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O LLaVA conquistou seu lugar na história da IA local: mostrou que um codificador visual ligado a um LLM aberto, treinado com instruções geradas pelo GPT-4, podia entender imagens de forma útil com orçamento de pesquisa. O código é Apache-2.0, mas os termos dos checkpoints dependem do modelo base e a página do projeto fala em uso somente para pesquisa: verifique antes de usar comercialmente. O repositório oficial não é atualizado desde 12 de agosto de 2024; para OCR, gráficos ou texto fora do inglês, teste antes Qwen3-VL, Gemma 3, Llama 3.2 Vision ou MiniCPM-V. Para começar de forma simples, `ollama run llava` ainda funciona. Veja a [comparação de modelos de visão locais](/pt/power-local-llm/local-vision-models-llava-ollama-2026).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[LLaVA no GitHub](https://github.com/haotian-liu/LLaVA) — o repositório oficial: README, LICENSE, instruções de instalação e histórico de commits.',
          '[Artigo "Visual Instruction Tuning" (NeurIPS 2023)](https://llava-vl.github.io/) — a página inicial do projeto com links para o artigo, declarações de licença e histórico de versões.',
          '[LLaVA no Ollama](https://ollama.com/library/llava) — a página do modelo oficialmente listada: tamanhos, descrição e metadados da biblioteca.',
          '[Documentação da API do Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — a forma documentada das requisições/respostas `/api/generate` e `/api/chat` para modelos multimodais.',
          '[Blog do LLaVA-NeXT](https://llava-vl.github.io/blog/2024-01-30-llava-next/): resoluções, modelos base e tamanhos do LLaVA 1.6.',
          '[Repositório LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT): lançamentos OneVision e de vídeo após o projeto original.',
          '[Política de uso do Llama 3.2](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md): a restrição da UE para modelos multimodais.',
          '[Modelos de visão locais 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & configuração multimodal do Ollama](/pt/power-local-llm/local-vision-models-llava-ollama-2026) — a comparação mais ampla da PromptQuorum dos modelos de visão locais atuais.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Modelos de visão locais 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & configuração multimodal do Ollama](/pt/power-local-llm/local-vision-models-llava-ollama-2026) — o hub de comparação multi-modelo que esta análise complementa com profundidade específica sobre o LLaVA.',
          '[Modelos de visão no Ollama](/pt/power-local-llm/ollama-vision-models-review): como rodar modelos de visão com Ollama.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-ar.webp',
    title: 'مراجعة LLaVA: النموذج البحثي الذي أطلق الذكاء الاصطناعي البصري المحلي',
    seoTitle: 'مراجعة LLaVA: من أوائل نماذج الرؤية واللغة المحلية',
    intro:
      'LLaVA (Large Language and Vision Assistant) هو نموذج الرؤية-اللغة مفتوح المصدر الذي نشر تصميماً شائعاً اليوم في الذكاء الاصطناعي المحلي متعدد الوسائط: مشفِّر بصري يغذي نموذجًا لغويًا كبيرًا مولِّدًا للنص. طوّره باحثون من جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا، ويُوزَّع على [GitHub](https://github.com/haotian-liu/LLaVA) وعبر [مكتبة Ollama](https://ollama.com/library/llava)، ويمكن الآن تشغيله بأمر واحد (`ollama run llava`). تتناول هذه المراجعة ما هو LLaVA فعليًا، وأوامر تثبيت واستخدام حقيقية، ورخصته ذات الطبقتين (كود بموجب Apache-2.0 بالإضافة إلى رخص أوزان تعتمد على النموذج الأساسي)، وموقعه اليوم مقارنة بنماذج الرؤية المحلية الأحدث — الصورة الصادقة لعام 2026.',
    metaDescription:
      'مراجعة LLaVA: نموذج الرؤية-اللغة التأسيسي مفتوح المصدر من جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش. أوامر Ollama حقيقية، رخصة Apache-2.0 بالإضافة إلى النموذج الأساسي، ومقارنته بنماذج VLM المحلية الأحدث في 2026.',
    twitterDescription:
      'مراجعة LLaVA 2026: النموذج البحثي الذي أرسى نمط مشفِّر بصري بالإضافة إلى نموذج لغوي كبير الذي لا يزال يتبعه معظم الذكاء الاصطناعي المتعدد الوسائط المحلي. أوامر ollama run حقيقية، الفارق الدقيق في رخصة Apache-2.0 بالإضافة إلى النموذج الأساسي، ونظرة صادقة على مكانته مقارنة بالخيارات الأحدث.',
    audience:
      'مطورون يقيّمون نماذج الرؤية-اللغة المحلية والمُستضافة ذاتيًا ويريدون فهم تاريخ LLaVA وبنيته الترخيصية الفعلية، وما إذا كان يجب استخدامه أو اختيار نموذج أحدث لمشروع جديد في 2026.',
    readTime: '13 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'مراجعة LLaVA',
    targetKeywords: [
      'مراجعة llava',
      'llava ollama',
      'رخصة llava',
      'llava مقابل qwen2.5-vl',
      'تشغيل llava محليًا',
      'نموذج رؤية llava',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA (Large Language and Vision Assistant) نموذج رؤية ولغة مفتوح المصدر يجمع بين مشفِّر بصري ونموذج لغوي مولِّد للنص للإجابة عن أسئلة حول الصور.** طوّره باحثون من جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا، وهو منشور على [GitHub](https://github.com/haotian-liu/LLaVA) ويُشغَّل غالباً عبر [Ollama](https://ollama.com/library/llava) (`ollama run llava`). الكود مرخَّص بموجب **Apache-2.0**. أما شروط نقاط التحقق فتعتمد على النموذج الأساسي: النسخة الأصلية ونسخة 13B مبنيتان على Vicuna (رخصة Llama 2 المجتمعية)، بينما وسم 7B الافتراضي في Ollama نسخة مبنية على Mistral-7B. لم يُحدَّث المستودع الرسمي منذ 12 أغسطس 2024. للاطلاع على البدائل الحالية راجع [دليل نماذج الرؤية المحلية](/ar/power-local-llm/local-vision-models-llava-ollama-2026) من PromptQuorum.',
    quickAnswerTop: {
      en: {
        question: 'ما هو LLaVA وهل لا يزال يستحق الاستخدام في 2026؟',
        answer:
          'لا يزال LLaVA يستحق الاستخدام إذا أردت طريقة بسيطة وموثّقة جيداً لفهم الصور محلياً: يمنحك `ollama pull llava` مساعداً متعدد الوسائط جاهزاً للعمل. وقد نشر نمط إسقاط مخرجات مشفِّر CLIP البصري داخل نموذج لغوي. الكود بموجب Apache-2.0، لكن شروط نقاط التحقق تعتمد على النموذج الأساسي، فتحقق من الوسم الذي تنزّله: يرفق Ollama ملف رخصة Apache-2.0 بوسمَي 7B و34B ورخصة Llama 2 المجتمعية بوسم 13B، كما يصف المشروع بياناته ونقاط التحقق بأنها للبحث فقط. لم يُحدَّث المستودع الرسمي منذ 12 أغسطس 2024، لذا انظر في المشاريع الجديدة أيضاً إلى Qwen3-VL وQwen2.5-VL وGemma 3 وLlama 3.2 Vision وMiniCPM-V الأحدث. لم تختبرها PromptQuorum مقابل LLaVA في هذه المراجعة.',
        bullets: [
          'طوّره باحثون من جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا؛ عرض شفهي في NeurIPS 2023.',
          'رخصة الكود: Apache-2.0. شروط نقاط التحقق تعتمد على النموذج الأساسي (Vicuna/Llama 2 أو Mistral أو Yi).',
          'يعمل عبر `ollama pull llava` (7B أو 13B أو 34B) — طريقة شائعة لاستخدامه، إلى جانب سكريبتات الاستدلال الخاصة بلغة Python في المستودع الأصلي.',
          'أرسى نمط مشفِّر بصري بالإضافة إلى نموذج لغوي كبير الذي لا يزال يتبعه معظم نماذج الرؤية-اللغة المحلية.',
          `المستودع الرسمي: لا تحديث منذ 12 أغسطس 2024 (آخر التزام على main في 11 مايو 2024)؛ ${starsFor('ar')('llava')} نجمة، غير مؤرشف.`,
          'توجد نماذج رؤية أحدث (Qwen3-VL وQwen2.5-VL وGemma 3 وLlama 3.2 Vision وMiniCPM-V)؛ قارنها في OCR والمخططات والنص متعدد اللغات.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'التاريخ: من ورقة بحثية إلى معيار للذكاء الاصطناعي المحلي', anchor: 'history' },
      { label: 'ما الذي يفعله LLaVA فعليًا', anchor: 'what-it-does' },
      { label: 'تثبيت وتشغيل LLaVA: خطوة بخطوة', anchor: 'install-walkthrough' },
      { label: 'أمثلة استخدام حقيقية', anchor: 'usage-examples' },
      { label: 'الترخيص والتكلفة', anchor: 'license-cost' },
      { label: 'ما لا يصلح له LLaVA', anchor: 'limitations' },
      { label: 'بدائل LLaVA', anchor: 'alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLaVA نموذج رؤية ولغة مفتوح المصدر من UW-Madison ومايكروسوفت ريسيرش وجامعة كولومبيا نشر تصميم المشفِّر البصري مع النموذج اللغوي، بكود Apache-2.0 وشروط نقاط تحقق تتبع كل نموذج أساسي وتشغيل بأمر واحد عبر Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'إنه نموذج ذكاء اصطناعي مجاني يستطيع النظر إلى صورة والإجابة عن أسئلة حولها — المشروع البحثي الذي أثبت أن هذا يمكن أن يعمل بشكل جيد وبتكلفة زهيدة، ويمكن تشغيله اليوم بأبسط طريقة بكتابة `ollama run llava` والإشارة إلى ملف صورة.',
          },
        ],
        items: [
          'نموذج رؤية ولغة يجمع مشفِّر CLIP البصري مع مفكِّك نصي: Vicuna في الأصل، وأيضاً Mistral-7B وYi-34B في LLaVA 1.6.',
          'رخصة الكود: Apache-2.0. شروط نقاط التحقق تتبع النموذج الأساسي؛ ونسخ Vicuna تخضع لرخصة Llama 2 المجتمعية.',
          'يعمل عبر `ollama pull llava` بثلاثة أحجام: 7B و13B و34B.',
          `المستودع الرسمي: لا تحديث منذ 12 أغسطس 2024؛ ${starsFor('ar')('llava')} نجمة، غير مؤرشف.`,
          'نشر نمط المشفِّر البصري مع النموذج اللغوي الذي تتبعه نماذج محلية لاحقة كثيرة.',
          'انتقل عمل الفريق اللاحق إلى LLaVA-NeXT وLLaVA-OneVision؛ ومن نماذج الرؤية الأحدث أيضاً Qwen3-VL وGemma 3.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تنبيه بتوقف المشروع: لم يُحدَّث مستودع LLaVA الرسمي منذ 12 أغسطس 2024 (آخر التزام على main في 11 مايو 2024؛ وأحدث إصدار v1.2.0 في 31 يناير 2024). قد لا يكون المشروع قيد الصيانة، فتحقق من حالته قبل الاعتماد عليه.',
          },
          {
            type: 'note',
            text: 'تذكر صفحة مشروع LLaVA الأصلية أن البيانات والكود ونقاط التحقق «intended and licensed for research use only» (للبحث فقط)، بينما يقول ملف README على GitHub إن المشروع لا يفرض قيوداً تتجاوز الرخص الأصلية للبيانات والنماذج الأساسية. اقرأ الاثنين قبل الاستخدام التجاري، وراجع قسم الرخصة والتكلفة أدناه.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'التاريخ: من ورقة بحثية إلى معيار للذكاء الاصطناعي المحلي',
        content: [
          '**طوّر LLaVA كل من Haotian Liu وChunyuan Li وQingyang Wu وYong Jae Lee**، وهم باحثون منتسبون إلى جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا، وقُدِّم في ورقة عام 2023 بعنوان "Visual Instruction Tuning"، التي قُبِلت كعرض شفهي في NeurIPS 2023.',
          '**كانت الفكرة الأساسية للورقة هي توليد بيانات تدريب متعددة الوسائط لاتباع التعليمات باستخدام GPT-4**، ثم استخدام هذه البيانات لتعليم مشفِّر بصري ونموذج لغوي مفتوحَي المصدر اتباع التعليمات البصرية — وصف الصور والإجابة عن أسئلة حولها والاستدلال حول المحتوى البصري بصيغة حوارية، بجزء بسيط من تكلفة تدريب بناء نموذج متعدد الوسائط مملوك من الصفر.',
          '**حقق LLaVA-1.5، الذي صدر في أكتوبر 2023، نتائج متطورة على 11 معيارًا قياسيًا بمجرد تعديلات بسيطة على البنية الأصلية** — بشكل أساسي موصل رؤية-لغة أعلى قدرة وبيانات تدريب موجهة نحو المهام الأكاديمية — أثناء التدريب في نحو يوم واحد على 8 وحدات معالجة رسومية A100، وفقًا لصفحة المشروع نفسها.',
          '**أضاف LLaVA-NeXT (المعروف أيضًا باسم LLaVA-1.6)، الذي صدر في يناير 2024، دعمًا لإدخال صور بدقة أعلى عبر التصحيح الديناميكي** (حتى 672×672، أو 336×1344 للصور العريضة/الطويلة)، إلى جانب تحسين استخراج النصوص والاستدلال البصري، ودعم نماذج لغوية أساسية إضافية تتجاوز Vicuna.',
          `**يحمل مستودع [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) العام على GitHub عدد ${starsFor('ar')('llava')} نجمة** وغير مصنَّف كمؤرشف، لكن آخر تحديث له كان في 12 أغسطس 2024، وآخر التزام في الفرع الرئيسي في 11 مايو 2024، وأحدث إصدار (v1.2.0) في 31 يناير 2024.`,
          '**لم يتوقف العمل عند هذا المستودع.** أصدر الفريق نماذج LLaVA-NeXT إضافية في مايو 2024، منها نقاط تحقق مبنية على Llama 3 وQwen 1.5، ثم [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/) في أغسطس 2024 وLLaVA-Video في أكتوبر 2024 ضمن [مستودع LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT). ويستمر خط OneVision في [مستودع منفصل](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5) مع إصدار LLaVA-OneVision-2.5 في 18 نوفمبر 2026. لم تختبر PromptQuorum هذه النماذج اللاحقة.',
        ],
        faqs: [
          {
            q: 'من طوّر LLaVA؟',
            a: 'طوّر LLaVA كل من Haotian Liu وChunyuan Li وQingyang Wu وYong Jae Lee، وهم باحثون منتسبون إلى جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا، وقُدِّم في ورقة عام 2023 بعنوان "Visual Instruction Tuning"، وهي عرض شفهي في NeurIPS 2023.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'ما الذي يفعله LLaVA فعليًا',
        content: [
          'يربط LLaVA مشفِّرًا بصريًا بنموذج لغوي كبير بحيث يمكن للنظام المدمج قبول صورة وموجِّه نصي معًا، ثم توليد استجابة بلغة طبيعية حول الصورة — الإجابة عن الأسئلة، ووصف المشاهد، وقراءة النص المرئي، والاستدلال حول المحتوى البصري بصيغة حوارية.',
        ],
        items: [
          '**مشفِّر CLIP مع مفكِّك لغوي.** يحوّل LLaVA الصورة إلى خصائص بصرية بمشفِّر CLIP ViT-L/14، ويُسقطها عبر وحدة وصل في فضاء تضمين النموذج اللغوي، ثم يمرر التسلسل المدمج إلى نموذج أساسي: Vicuna في الأصل، وأيضاً Mistral-7B أو Yi-34B في LLaVA 1.6.',
          '**الضبط الدقيق بالتعليمات البصرية.** بدلًا من التدريب على أزواج صورة-تعليق خام، خضع LLaVA لضبط دقيق على مجموعة بيانات LLaVA-Instruct-150K، وهي محادثات بصرية متعددة الأدوار وُلِّدت عبر توجيه GPT-4 بتعليقات الصور وتوصيفات الكشف عن الأشياء — ما يعلّم النموذج اتباع تعليمات بصرية مفتوحة بدلًا من مجرد توليد التعليقات.',
          '**ثلاثة أحجام عبر Ollama.** توفر مكتبة Ollama نموذج LLaVA 1.6 بحجم 7B (4.7 GB، الافتراضي) و13B (8.0 GB) و34B (20 GB). تعطي النماذج الأكبر عادةً أوصافاً أدق، لكنها تحتاج ذاكرة أكثر وتعمل أبطأ.',
          '**تحسينات الدقة في LLaVA-1.6 (LLaVA-NeXT).** تتعامل النسخة الحالية المدعومة عبر Ollama والمستودع الرسمي مع دقات إدخال أعلى عبر التصحيح الديناميكي، ما يحسّن بشكل ملحوظ مهام قراءة النصوص والتفاصيل الدقيقة مقارنة بالإصدار الأصلي لعام 2023.',
          '**تدريب يتمحور حول الإنجليزية.** إن LLaVA-Instruct-150K والمعايير القياسية الأساسية التي جرى تقييمه عليها هي بمعظمها باللغة الإنجليزية، لذا فإن الأداء على النصوص غير الإنجليزية داخل الصور أضعف جاهزيًا مقارنة بالنماذج المدرَّبة خصيصًا على بيانات مستندات متعددة اللغات.',
        ],
        note: 'يُفهَم LLaVA على أفضل وجه كتنفيذ مرجعي لبنية شائعة الآن، وليس كمنتج واحد ثابت — تتبع النماذج المجتمعية والتجارية اللاحقة (Llama 3.2 Vision وQwen2.5-VL وMiniCPM-V) نمطًا مشابهًا من مشفِّر بصري بالإضافة إلى نموذج لغوي كبير، مع بيانات تدريب مُحدَّثة ومشفِّرات بدقة أعلى.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'تثبيت وتشغيل LLaVA: خطوة بخطوة',
        content: 'يغطي هذا الدليل أسرع طريق وأكثرها شيوعًا (Ollama) ويشير إلى طريق المستودع الأصلي نفسه للرجوع إليه.',
        numberedItems: [
          {
            title: 'تثبيت Ollama.',
            whyItMatters: 'نزّل وثبّت [Ollama](https://ollama.com) لأنظمة macOS وLinux وWindows. هذه هي الطريقة المدرَجة رسميًا لتشغيل LLaVA وفقًا [لصفحته في مكتبة Ollama](https://ollama.com/library/llava).',
          },
          {
            title: 'تنزيل حجم نموذج LLaVA.',
            whyItMatters: 'شغّل `ollama pull llava` للنموذج الافتراضي 7B (~4.7 جيجابايت)، أو `ollama pull llava:13b` (~8.0 جيجابايت) أو `ollama pull llava:34b` (~20 جيجابايت) لجودة أعلى على حساب المزيد من ذاكرة VRAM ومساحة القرص.',
          },
          {
            title: 'تشغيله بصورة من واجهة سطر الأوامر.',
            whyItMatters: 'شغّل `ollama run llava "describe this image: ./photo.jpg"`، مع الإشارة مباشرة إلى مسار ملف صورة محلي في نص الموجِّه — لا حاجة إلى علامة منفصلة.',
          },
          {
            title: '(بديل) استخدام المستودع الأصلي للتحكم على مستوى البحث.',
            whyItMatters: 'انسخ [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) ثم شغّل `pip install -e .` وحمّل نقطة تحقق من Hugging Face لتحصل على سكربتات التدريب وأدوات التقييم وعرض Gradio. يغطي ملف README نظام Linux مع ملاحظات منفصلة لـ macOS وWindows. يتطلب الإعداد جهداً أكبر بكثير من Ollama.',
          },
          {
            title: '(اختياري) استدعاؤه برمجيًا عبر واجهة برمجة تطبيقات Ollama.',
            whyItMatters: 'أرسل طلب POST إلى `http://localhost:11434/api/generate` مع الصورة كسلسلة مُرمَّزة بترميز base64 ضمن مصفوفة `images`، أو استخدم مكتبة `ollama` الرسمية للغة Python أو JavaScript — انظر مثال الشيفرة أدناه.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: 'أمثلة استخدام حقيقية',
        content: [
          'تستخدم هذه الأمثلة صيغة واجهة سطر الأوامر الموثَّقة في Ollama وواجهة برمجة تطبيقات HTTP الخاصة به — الطريقة الأساسية المدعومة لتشغيل LLaVA اليوم.',
        ],
        codeBlock: `# التثبيت وتنزيل النموذج
# (نزّل Ollama أولًا من https://ollama.com)
ollama pull llava

# واجهة سطر الأوامر: وصف صورة بالإشارة إلى مسار ملفها في الموجِّه
ollama run llava "describe this image: ./photo.jpg"

# --- واجهة برمجة تطبيقات HTTP (موثَّقة في docs/api.md الخاص بـ Ollama) ---
# /api/generate بصورة مُرمَّزة بترميز base64
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<بيانات صورة مُرمَّزة بترميز base64>"]
}'

# /api/chat بصورة مُرمَّزة بترميز base64 (محادثات متعددة الأدوار)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<بيانات صورة مُرمَّزة بترميز base64>"] }
  ]
}'

# --- مثال بلغة Python باستخدام مكتبة ollama الرسمية ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: 'يقبل حقل `images` بيانات صورة مُرمَّزة بترميز base64 لواجهة برمجة تطبيقات HTTP الأولية، الموثَّقة في [ملف api.md الخاص بـ Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md)؛ تقبل مكتبتا Python وJavaScript الرسميتان مسار ملف مباشرة وتتوليان الترميز نيابة عنك، كما هو موضح أعلاه.',
        items: [
          '**تكفي الإشارة إلى مسار ملف في موجِّه واجهة سطر الأوامر** — يكتشف Ollama مسار `.jpg`/`.png` ويرفق الصورة تلقائيًا؛ لا توجد علامة `--image` منفصلة.',
          '**تكلف أحجام النماذج الأكبر المزيد من ذاكرة VRAM والوقت.** نموذج 7B هو الخيار الأسرع والأقل استهلاكًا لذاكرة VRAM؛ استخدم 13B أو 34B عندما تكون دقة الوصف أهم من السرعة.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: 'الترخيص والتكلفة',
        content: [
          '**شيفرة LLaVA، في [المستودع الرسمي على GitHub](https://github.com/haotian-liu/LLaVA)، مرخّصة بموجب Apache-2.0**، وهو ما تأكد من خلال ملف LICENSE في المستودع وبيانات الترخيص الوصفية التي يبلّغ عنها GitHub. رخصة Apache-2.0 متساهلة: يمكنك استخدام الشيفرة وتعديلها وإعادة توزيعها، بما في ذلك تجاريًا، مع الإشارة إلى المصدر ومنح براءة اختراع، وبقيود إضافية طفيفة.',
          '**شروط نقاط التحقق تعتمد على النموذج الأساسي.** ينص README على وجوب الالتزام بالرخص الأصلية لمجموعات البيانات والنماذج الأساسية، ويذكر شروط استخدام OpenAI (إذ ولّد GPT-4 بيانات التدريب) ورخصة Llama المجتمعية لـ Llama 2 وVicuna-v1.5. نسخة LLaVA-1.5 ووسم 13B في Ollama مبنيان على Vicuna، فتسري رخصة Llama 2 المجتمعية بسياسة استخدامها وبرخصة منفصلة من Meta للخدمات التجارية الضخمة جداً. يتوفر LLaVA 1.6 أيضاً بـ Mistral-7B وYi-34B؛ ويرفق Ollama ملف Apache-2.0 بوسمَي 7B و34B.',
          '**صفحة المشروع الأصلية أكثر تشدداً من مستودع GitHub.** فهي تصف «data, code, and checkpoint» بأنها «intended and licensed for research use only» وتذكر أن مجموعة التدريب بموجب CC BY-NC 4.0 (غير تجارية). أما README على GitHub فيقول إن المشروع لا يضيف قيوداً إلى الرخص الأصلية. لا يتطابق البيانان تماماً، فلا تختر الأنسب لك دون تحقق.',
          'لا شيء من هذا يُعد استشارة قانونية. قبل شحن LLaVA — أو أي نقطة تحقق مضبوطة دقيقًا مبنية عليه — في منتج تجاري، اقرأ ملف LICENSE على GitHub، والشروط المذكورة في صفحة المشروع، ورخصة Llama 2 المجتمعية، واستشر محاميًا بشأن نموذجك الأساسي المحدد وطريقة نشرك.',
        ],
        faqs: [
          {
            q: 'ما الرخصة التي يستخدمها LLaVA؟',
            a: 'كود LLaVA مرخَّص بموجب Apache-2.0. تعتمد شروط نقاط التحقق على النموذج الأساسي: نسخ Vicuna (LLaVA-1.5 ووسم 13B في Ollama) تخضع لرخصة Llama 2 المجتمعية، ويرفق Ollama ملف Apache-2.0 بوسمَي 7B و34B. كما تقصر صفحة المشروع البيانات والكود ونقاط التحقق على البحث، ومجموعة البيانات بموجب CC BY-NC 4.0. هذه ليست استشارة قانونية؛ اقرأ شروط نقطة التحقق التي تستخدمها.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا يصلح له LLaVA',
        content: [
          'يظل LLaVA نموذجًا مفيدًا فعليًا وموثَّقًا جيدًا، لكنه لم يعد الخيار الأقوى لكل مهمة رؤية في 2026. إنه الأداة الخاطئة للحالات التالية:',
        ],
        items: [
          '**المهام النصية فقط.** LLaVA نموذج رؤية-لغة؛ لمحادثة نصية بحتة دون إشراك صورة، استخدم نموذجًا لغويًا نصيًا مخصصًا (عبر Ollama أو غيره) — تشغيل نموذج متعدد الوسائط لمحادثة نصية فقط يهدر ذاكرة VRAM التي يشغلها مشفِّره البصري دون أي فائدة.',
          '**عند الحاجة إلى OCR أو فهم مستندات من الجيل الحالي.** صدرت MiniCPM-V وQwen2.5-VL وQwen3-VL وLlama 3.2 Vision بتدريب أحدث موجّه للمستندات. لم تختبرها PromptQuorum مقابل LLaVA في هذه المراجعة؛ جرّب مستنداتك وراجع [مقارنة نماذج الرؤية المحلية](/ar/power-local-llm/local-vision-models-llava-ollama-2026).',
          '**قراءة نص غير إنجليزي في الصور.** بيانات LLaVA-Instruct-150K وبيانات التدريب الأساسية إنجليزية في معظمها. للعربية أو الصينية أو اليابانية أو الكورية وغيرها من الكتابات غير اللاتينية، جرّب نموذجاً مدرَّباً على مستندات متعددة اللغات مثل Qwen2.5-VL أو Qwen3-VL.',
          '**الاستخراج الرقمي الدقيق من المخططات والرسوم البيانية.** مثل جميع نماذج الرؤية-اللغة المحلية تقريبًا في 2026، لا يُعتمَد على LLaVA في قراءة قيم دقيقة من مخططات معقدة — تحقق من أي أرقام مستخرجة مقابل البيانات المصدرية بغض النظر عن النموذج المستخدم.',
          '**توقّع تطوير نشط.** لم يُحدَّث المستودع الرسمي منذ 12 أغسطس 2024، فلا تنتظر منه إصلاحات أو نقاط تحقق جديدة. نماذج الفريق اللاحقة في [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT) و[LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5).',
          '**الحاجة إلى ترخيص بسيط.** رخصة الكود وشروط النماذج الأساسية لنقاط التحقق وبيان «للبحث فقط» في صفحة المشروع لا تتطابق تماماً، فلا توجد إجابة في سطر واحد.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'بدائل LLaVA',
        itemHeadings: true,
        columns: ['الأداة', 'الأنسب لـ', 'الرخصة'],
        rows: [
          {
            'الأداة': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision) (عبر Ollama)',
            'الأنسب لـ': 'أسئلة عامة حول الصور؛ 11B و90B',
            'الرخصة': 'رخصة Llama 3.2؛ لا تُمنح حقوق الوسائط المتعددة للمقيمين أو الشركات التي مقرها في الاتحاد الأوروبي',
          },
          {
            'الأداة': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl) (عبر Ollama)',
            'الأنسب لـ': 'OCR ومستندات متعددة اللغات؛ من 3B إلى 72B',
            'الرخصة': 'Apache-2.0 (7B و32B)؛ رخص Qwen (3B و72B)',
          },
          {
            'الأداة': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            'الأنسب لـ': 'سلسلة Qwen البصرية الأحدث؛ أحجام Ollama من 1.9 GB',
            'الرخصة': 'Apache-2.0',
          },
          {
            'الأداة': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            'الأنسب لـ': 'نماذج متعددة الوسائط صغيرة؛ 4B بحجم 3.4 GB',
            'الرخصة': 'شروط استخدام Gemma',
          },
          {
            'الأداة': '[MiniCPM-V](https://ollama.com/library/minicpm-v) (عبر Ollama)',
            'الأنسب لـ': 'تنزيل صغير عبر Ollama (5.5 GB)',
            'الرخصة': 'Apache-2.0 (بحسب OpenBMB)',
          },
          {
            'الأداة': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (Hugging Face)',
            'الأنسب لـ': 'نموذج بحثي مفتوح؛ غير مدرج رسمياً في Ollama',
            'الرخصة': 'Apache-2.0 (مع شروط Llama 3 الأساسية)',
          },
          {
            'الأداة': 'واجهات رؤية سحابية (GPT وClaude وGemini)',
            'الأنسب لـ': 'نماذج مستضافة دون عتاد محلي؛ صورك تغادر جهازك',
            'الرخصة': 'احتكارية (API مدفوعة)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هو LLaVA؟',
            a: 'LLaVA (Large Language and Vision Assistant) هو نموذج رؤية-لغة مفتوح المصدر طوّره باحثون من جامعة ويسكونسن-ماديسون ومايكروسوفت ريسيرش وجامعة كولومبيا، يجمع بين مشفِّر بصري ونموذج لغوي كبير للإجابة عن أسئلة حول الصور، وقُدِّم في ورقة عام 2023 بعنوان "Visual Instruction Tuning".',
          },
          {
            q: 'هل يمكنني استخدام LLaVA تجاريًا؟',
            a: 'كود LLaVA بموجب Apache-2.0 التي تسمح بالاستخدام التجاري. تتبع نقاط التحقق نماذجها الأساسية: نسخ Vicuna تخضع لرخصة Llama 2 المجتمعية، وغيرها لرخص أساسية أخرى. كما تصف صفحة المشروع البيانات والكود ونقاط التحقق بأنها للبحث فقط، وبيانات التدريب غير تجارية (CC BY-NC 4.0). هذه ليست استشارة قانونية؛ تحقق من جميع الشروط قبل أي نشر تجاري.',
          },
          {
            q: 'كيف أشغّل LLaVA؟',
            a: 'إحدى الطرق البسيطة هي عبر Ollama: ثبّت Ollama، شغّل `ollama pull llava`، ثم `ollama run llava "describe this image: ./photo.jpg"`. يوفر المستودع الأصلي أيضًا سكريبتات استدلال خاصة بلغة Python وعرض Gradio توضيحيًا للتحكم على مستوى البحث.',
          },
          {
            q: 'ما الفرق بين LLaVA وLLaVA-1.5 وLLaVA-NeXT (LLaVA-1.6)؟',
            a: 'كان LLaVA (2023) هو البنية الأصلية. حسّن LLaVA-1.5 (أكتوبر 2023) نتائج المعايير القياسية بموصل أعلى قدرة وبيانات تدريب أفضل. أضاف LLaVA-NeXT، المعروف أيضًا باسم LLaVA-1.6 (يناير 2024)، إدخال صور بدقة أعلى عبر التصحيح الديناميكي وحسّن استخراج النصوص والاستدلال البصري. تعكس النسخة الموزَّعة عبر Ollama ومستودع GitHub الحالي تحسينات LLaVA-1.6/NeXT.',
          },
          {
            q: 'هل لا يزال LLaVA يخضع لصيانة نشطة؟',
            a: 'المستودع الرسمي غير مصنَّف كمؤرشف، لكن آخر تحديث كان في 12 أغسطس 2024 وآخر التزام في الفرع الرئيسي في 11 مايو 2024. اعتبره إصداراً بحثياً مكتملاً. يستمر العمل ذو الصلة في مستودعات منفصلة مثل LLaVA-NeXT وLLaVA-OneVision.',
          },
          {
            q: 'كيف يقارن LLaVA بنماذج أحدث مثل Qwen2.5-VL أو Llama 3.2 Vision؟',
            a: 'نشر LLaVA التصميم الذي تقوم عليه هذه النماذج، لكنها أحدث: درِّبت Qwen2.5-VL وQwen3-VL وLlama 3.2 Vision على بيانات لاحقة ويقدّمها مطوّروها للمستندات والمخططات. لم تختبرها PromptQuorum مقابل LLaVA في هذه المراجعة. ويبقى LLaVA جذاباً لسهولة إعداده وكثرة شروحه.',
          },
          {
            q: 'هل يدعم Ollama فعليًا تشغيل LLaVA؟',
            a: 'نعم — `ollama run llava` نموذج مدرَج رسميًا في [مكتبة Ollama](https://ollama.com/library/llava)، متاح بأحجام 7B و13B و34B، وهو إحدى أكثر الطرق شيوعًا لتشغيل LLaVA اليوم، إلى جانب سكريبتات الاستدلال الخاصة بالمستودع الأصلي.',
          },
          {
            q: 'ما العتاد الذي أحتاجه لتشغيل LLaVA؟',
            a: 'يبلغ تنزيل وسم 7B الافتراضي 4.7 GB. وبحسب README المشروع يستهلك LLaVA-1.5-7B مع تكميم 4 بت أقل من 8 GB من VRAM على GPU واحد، ويمكن تشغيل LLaVA-13B بتكميم 4 بت بدءاً من 12 GB. يعمل Ollama أيضاً على CPU لكن أبطأ. حجم وسم 34B هو 20 GB ويحتاج ذاكرة أكبر بكثير.',
          },
          {
            q: 'ما النموذج الأساسي لكل وسم LLaVA في Ollama؟',
            a: 'وسم llava الافتراضي (7B) نسخة LLaVA 1.6 مبنية على Mistral-7B، وllava:13b مبني على Vicuna 13B (Llama 2)، وllava:34b مبني على Yi-34B. كما تضم مكتبة Ollama وسوماً منفصلة مثل llava-llama3 (5.5 GB) وllava-phi3 (2.9 GB).',
          },
          {
            q: 'هل يحلل LLaVA الفيديو، وما الذي جاء بعده؟',
            a: 'تستقبل نماذج مكتبة llava في Ollama النصوص والصور لا الفيديو. أعمال الفريق اللاحقة (نماذج الفيديو LLaVA-NeXT وLLaVA-OneVision وLLaVA-Video) تضيف فهم الفيديو في مستودعات منفصلة.',
          },
          {
            q: 'كيف يُنطق LLaVA وماذا يعني الاسم؟',
            a: 'الاسم اختصار لـ Large Language and Vision Assistant. لا تحدد صفحة المشروع ولا ملف README نطقاً رسمياً.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'استحق LLaVA مكانته في تاريخ الذكاء الاصطناعي المحلي: أثبت أن مشفِّراً بصرياً موصولاً بنموذج لغوي مفتوح ومدرَّباً على تعليمات ولّدها GPT-4 يمكنه فهم الصور بشكل مفيد بميزانية بحثية. كوده بموجب Apache-2.0، لكن شروط نقاط التحقق تعتمد على النموذج الأساسي، وصفحة المشروع تقصر الاستخدام على البحث، فتحقق قبل الاستخدام التجاري. لم يُحدَّث المستودع الرسمي منذ 12 أغسطس 2024؛ لمهام OCR أو المخططات أو النص غير الإنجليزي جرّب أولاً Qwen3-VL أو Gemma 3 أو Llama 3.2 Vision أو MiniCPM-V. ولبداية سهلة يظل `ollama run llava` صالحاً. راجع [مقارنة نماذج الرؤية المحلية](/ar/power-local-llm/local-vision-models-llava-ollama-2026).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[LLaVA على GitHub](https://github.com/haotian-liu/LLaVA) — المستودع الرسمي: README وLICENSE وتعليمات التثبيت وسجل الالتزامات.',
          '[ورقة "Visual Instruction Tuning" (NeurIPS 2023)](https://llava-vl.github.io/) — الصفحة الرئيسية للمشروع مع روابط الورقة وتصريحات الترخيص وتاريخ الإصدارات.',
          '[LLaVA على Ollama](https://ollama.com/library/llava) — صفحة النموذج المدرَجة رسميًا: الأحجام والوصف والبيانات الوصفية للمكتبة.',
          '[وثائق واجهة برمجة تطبيقات Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md) — الصيغة الموثَّقة لطلبات/استجابات `/api/generate` و`/api/chat` للنماذج متعددة الوسائط.',
          '[مدونة LLaVA-NeXT](https://llava-vl.github.io/blog/2024-01-30-llava-next/): الدقة والنماذج الأساسية وأحجام LLaVA 1.6.',
          '[مستودع LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT): إصدارات OneVision والفيديو بعد المشروع الأصلي.',
          '[سياسة استخدام Llama 3.2](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md): قيد الاتحاد الأوروبي على النماذج متعددة الوسائط.',
          '[نماذج الرؤية المحلية 2026: LLaVA وLlama 3.2 Vision وQwen3-VL وإعداد Ollama متعدد الوسائط](/ar/power-local-llm/local-vision-models-llava-ollama-2026) — مقارنة PromptQuorum الأوسع لنماذج الرؤية المحلية الحالية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[نماذج الرؤية المحلية 2026: LLaVA وLlama 3.2 Vision وQwen3-VL وإعداد Ollama متعدد الوسائط](/ar/power-local-llm/local-vision-models-llava-ollama-2026) — مركز مقارنة متعدد النماذج تكمِّله هذه المراجعة بتعمق خاص بـ LLaVA.',
          '[نماذج الرؤية في Ollama](/ar/power-local-llm/ollama-vision-models-review): كيفية تشغيل نماذج الرؤية عبر Ollama.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-zh.webp',
    title: 'LLaVA评测:开启本地视觉AI的研究模型',
    seoTitle: 'LLaVA评测:早期的本地视觉语言模型',
    intro:
      'LLaVA(Large Language and Vision Assistant)是开源视觉语言模型,推广了如今本地多模态AI中常见的设计:视觉编码器输入到生成文本的LLM中。由威斯康星大学麦迪逊分校、微软研究院和哥伦比亚大学的研究人员创建,发布于[GitHub](https://github.com/haotian-liu/LLaVA)并通过[Ollama库](https://ollama.com/library/llava)分发,现在只需一条命令即可运行(`ollama run llava`)。本评测介绍LLaVA的实际功能、真实的安装和使用命令、其双层许可证(Apache-2.0代码加基础模型相关的权重许可证),以及它在2026年相较于更新的本地视觉模型所处的位置——真实全貌。',
    metaDescription:
      'LLaVA评测:来自UW-Madison和微软研究院的基础性开源视觉语言模型。真实的Ollama命令、Apache-2.0加基础模型许可证,以及与2026年更新的本地VLM的比较。',
    twitterDescription:
      'LLaVA评测2026:确立了大多数本地多模态AI至今仍在遵循的视觉编码器加LLM模式的研究模型。真实的ollama run命令、Apache-2.0加基础模型许可证的细微差别,以及与更新选项的诚实对比。',
    audience:
      '正在评估本地自托管视觉语言模型的开发者,希望了解LLaVA的历史、其真实的许可证结构,以及在2026年新项目中应使用它还是选择更新的模型。',
    readTime: '13分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA评测',
    targetKeywords: [
      'llava 评测',
      'llava ollama',
      'llava 许可证',
      'llava vs qwen2.5-vl',
      'llava 本地运行',
      'llava 视觉模型',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA（Large Language and Vision Assistant）是一个开源视觉语言模型，将视觉编码器与文本生成LLM结合，用于回答关于图片的问题。** 它由威斯康星大学麦迪逊分校、微软研究院和哥伦比亚大学的研究人员开发，发布在[GitHub](https://github.com/haotian-liu/LLaVA)上，常通过[Ollama](https://ollama.com/library/llava)运行（`ollama run llava`）。代码采用**Apache-2.0**许可。检查点条款取决于基础模型：原版和13B基于Vicuna（Llama 2社区许可证），而Ollama默认的7B标签是Mistral-7B版本。官方仓库自2024年8月12日起没有更新。当前的替代方案请见PromptQuorum的[本地视觉模型指南](/zh/power-local-llm/local-vision-models-llava-ollama-2026)。',
    quickAnswerTop: {
      en: {
        question: 'LLaVA是什么,2026年还值得使用吗?',
        answer:
          '如果你想用简单、资料丰富的方式在本地识别图片，LLaVA仍然值得使用：`ollama pull llava`即可得到可用的多模态助手。它让“CLIP视觉编码器投射到LLM”的结构流行起来。代码为Apache-2.0，但检查点条款取决于基础模型，请确认你拉取的标签：Ollama为7B和34B标签附带Apache-2.0许可文件，为13B标签附带Llama 2社区许可证；项目方还称其数据和检查点仅供研究使用。官方仓库自2024年8月12日起没有更新，因此新项目也应考虑更新的Qwen3-VL、Qwen2.5-VL、Gemma 3、Llama 3.2 Vision或MiniCPM-V。PromptQuorum未在本评测中将它们与LLaVA做对比测试。',
        bullets: [
          '由UW-Madison、微软研究院和哥伦比亚大学的研究人员创建;NeurIPS 2023口头报告。',
          '代码许可证：Apache-2.0。检查点条款取决于基础模型（Vicuna/Llama 2、Mistral或Yi）。',
          '通过`ollama pull llava`(7B、13B或34B)运行——常见的使用方式,与原始仓库自身的Python推理脚本并存。',
          '确立了大多数本地视觉语言模型至今仍在遵循的视觉编码器加LLM模式。',
          `官方仓库自2024年8月12日起无更新（main分支最后提交为2024年5月11日）；星标${starsFor('zh')('llava')}，未归档。`,
          '已有更新的视觉模型（Qwen3-VL、Qwen2.5-VL、Gemma 3、Llama 3.2 Vision、MiniCPM-V）；请就OCR、图表和多语言文本进行比较。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: '历史:从一篇研究论文到本地AI的标准', anchor: 'history' },
      { label: 'LLaVA的实际功能', anchor: 'what-it-does' },
      { label: '安装和运行LLaVA:分步指南', anchor: 'install-walkthrough' },
      { label: '真实使用示例', anchor: 'usage-examples' },
      { label: '许可证与费用', anchor: 'license-cost' },
      { label: 'LLaVA不适合做什么', anchor: 'limitations' },
      { label: 'LLaVA的替代方案', anchor: 'alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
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
            text: 'LLaVA是威斯康星大学麦迪逊分校、微软研究院和哥伦比亚大学开发的开源视觉语言模型，让“视觉编码器加LLM”的设计流行起来；代码为Apache-2.0，检查点条款取决于基础模型，通过Ollama一条命令即可使用。',
          },
          {
            type: 'plain-terms',
            text: '这是一个可以查看图像并回答相关问题的免费AI模型——这个研究项目证明了这种方式可以运作良好且成本低廉,如今最简单的运行方式是输入`ollama run llava`并指定一个图像文件。',
          },
        ],
        items: [
          '视觉语言模型，由CLIP视觉编码器和文本解码器组成：原版使用Vicuna，LLaVA 1.6还有Mistral-7B和Yi-34B版本。',
          '代码许可证：Apache-2.0。检查点条款随基础模型而定；Vicuna版本适用Llama 2社区许可证。',
          '通过`ollama pull llava`以三种尺寸运行:7B、13B和34B。',
          `官方仓库自2024年8月12日起无更新；星标${starsFor('zh')('llava')}，未归档。`,
          '推广了许多后续本地视觉语言模型沿用的视觉编码器加LLM模式。',
          '团队后续工作转到了LLaVA-NeXT和LLaVA-OneVision；其他较新的视觉模型包括Qwen3-VL和Gemma 3。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '停更警告：LLaVA官方仓库自2024年8月12日起没有更新（main分支最后提交为2024年5月11日；最新版本v1.2.0发布于2024年1月31日）。该项目可能已停止维护，依赖前请确认其状态。',
          },
          {
            type: 'note',
            text: 'LLaVA最初的项目页面称数据、代码和检查点“intended and licensed for research use only”（仅供研究使用），而GitHub的README称除数据和基础模型的原始许可证外不施加额外限制。商用前请两者都阅读，并参见下文“许可证与费用”。',
          },
        ],
      },
      history: {
        id: 'history',
        title: '历史:从一篇研究论文到本地AI的标准',
        content: [
          '**LLaVA由Haotian Liu、Chunyuan Li、Qingyang Wu和Yong Jae Lee创建**,他们是隶属于威斯康星大学麦迪逊分校、微软研究院和哥伦比亚大学的研究人员,发表于2023年论文《Visual Instruction Tuning》,并被NeurIPS 2023接收为口头报告。',
          '**该论文的核心理念是使用GPT-4生成多模态指令跟随训练数据**,然后利用这些数据教导一个开源视觉编码器和语言模型遵循视觉指令——描述图像、回答有关图像的问题,并以对话形式对视觉内容进行推理,训练成本仅为从零构建专有多模态模型的一小部分。',
          '**LLaVA-1.5于2023年10月发布,仅通过对原始架构的简单修改就在11个基准测试上取得了最先进的结果**——主要是更高容量的视觉语言连接器和面向学术任务的训练数据——根据项目自身的页面,训练在8块A100 GPU上耗时约一天。',
          '**LLaVA-NeXT(也称LLaVA-1.6)于2024年1月发布,通过动态分块增加了对更高分辨率图像输入的支持**(最高可达672×672,宽/高图像则可达336×1344),同时改进了OCR和视觉推理能力,并支持了Vicuna之外的其他基础LLM。',
          `**公开的GitHub仓库[haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA)有${starsFor('zh')('llava')}星标**，未标记为归档，但最后更新为2024年8月12日，主分支最后提交为2024年5月11日，最新版本（v1.2.0）发布于2024年1月31日。`,
          '**研究并未止步于该仓库。** 团队在2024年5月发布了更多LLaVA-NeXT模型（包括基于Llama 3和Qwen 1.5的检查点），随后于2024年8月推出[LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/)，10月在[LLaVA-NeXT仓库](https://github.com/LLaVA-VL/LLaVA-NeXT)发布LLaVA-Video。OneVision系列在[独立仓库](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5)中继续，LLaVA-OneVision-2.5于2026年11月18日发布。PromptQuorum未测试这些后续模型。',
        ],
        faqs: [
          {
            q: 'LLaVA是谁创建的?',
            a: 'LLaVA由Haotian Liu、Chunyuan Li、Qingyang Wu和Yong Jae Lee创建,他们是隶属于威斯康星大学麦迪逊分校、微软研究院和哥伦比亚大学的研究人员,发表于2023年论文《Visual Instruction Tuning》,并被NeurIPS 2023接收为口头报告。',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'LLaVA的实际功能',
        content: [
          'LLaVA将视觉编码器连接到大型语言模型,使组合系统能够同时接受图像和文本提示,然后生成关于该图像的自然语言回应——回答问题、描述场景、读取可见文本,并以对话方式对视觉内容进行推理。',
        ],
        items: [
          '**CLIP编码器加LLM解码器。** LLaVA用CLIP ViT-L/14视觉编码器把图片转成视觉特征，经连接模块投射到语言模型的嵌入空间，再输入基础LLM：最初是Vicuna，LLaVA 1.6还有Mistral-7B或Yi-34B。',
          '**视觉指令微调。** LLaVA没有在原始的图像-标题对上进行训练,而是在LLaVA-Instruct-150K上进行了微调,这是一个通过向GPT-4提供图像标题和目标检测标注生成的多轮视觉对话数据集——教会模型遵循开放式视觉指令,而不仅仅是生成标题。',
          '**Ollama提供三种规格。** Ollama库中的LLaVA 1.6有7B（4.7 GB，默认）、13B（8.0 GB）和34B（20 GB）。模型越大，描述通常越详细，但占用更多内存、速度更慢。',
          '**LLaVA-1.6(LLaVA-NeXT)的分辨率改进。** 通过Ollama和官方仓库支持的当前版本通过动态分块处理更高的输入分辨率,与2023年的原始版本相比,在文本阅读和细节任务方面有明显改善。',
          '**以英语为中心的训练。** LLaVA-Instruct-150K以及用于评估该模型的基础基准测试主要为英语,因此对图像中非英语文本的开箱即用表现,弱于专门在多语言文档数据上训练的模型。',
        ],
        note: '理解LLaVA的最佳方式是将其视为如今已很常见的一种架构的参考实现,而非单一的固定产品——后续的社区和商业模型(Llama 3.2 Vision、Qwen2.5-VL、MiniCPM-V)遵循类似的视觉编码器加LLM模式,采用更新的训练数据和更高分辨率的编码器。',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: '安装和运行LLaVA:分步指南',
        content: '本指南涵盖最快、最常见的方式(Ollama),并提及原始仓库自身的方式以供参考。',
        numberedItems: [
          {
            title: '安装Ollama。',
            whyItMatters: '为macOS、Linux或Windows下载并安装[Ollama](https://ollama.com)。根据其[Ollama库页面](https://ollama.com/library/llava),这是官方列出的运行LLaVA的方式。',
          },
          {
            title: '下载LLaVA的模型尺寸。',
            whyItMatters: '运行`ollama pull llava`以获取默认的7B模型(约4.7 GB),或运行`ollama pull llava:13b`(约8.0 GB)或`ollama pull llava:34b`(约20 GB)以获得更高质量,但代价是更多的VRAM和磁盘空间。',
          },
          {
            title: '从CLI结合图像运行。',
            whyItMatters: '运行`ollama run llava "describe this image: ./photo.jpg"`,直接在提示文本中引用本地图像文件路径——无需单独的标志。',
          },
          {
            title: '(替代方案)使用原始仓库获得研究级控制。',
            whyItMatters: '克隆[haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA)，运行`pip install -e .`，从Hugging Face加载检查点，即可使用训练脚本、评测工具和Gradio演示。README以Linux为主，macOS和Windows另有说明。配置工作量明显高于Ollama。',
          },
          {
            title: '(可选)通过Ollama API以编程方式调用。',
            whyItMatters: '向`http://localhost:11434/api/generate`发送POST请求,将图像作为Base64编码的字符串放入`images`数组中,或使用官方的`ollama` Python或JavaScript库——参见下方的代码示例。',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '真实使用示例',
        content: [
          '这些示例使用Ollama的文档化CLI语法和HTTP API——这是当今运行LLaVA的主要支持方式。',
        ],
        codeBlock: `# 安装并下载模型
# (先从 https://ollama.com 下载Ollama)
ollama pull llava

# CLI:通过在提示中引用文件路径来描述图像
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API(记录于Ollama自身的docs/api.md中) ---
# 使用Base64编码图像的 /api/generate
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<Base64编码的图像数据>"]
}'

# 使用Base64编码图像的 /api/chat(多轮对话)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<Base64编码的图像数据>"] }
  ]
}'

# --- 使用官方ollama库的Python示例 ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: '`images`字段接受用于原始HTTP API的Base64编码图像数据,记录于[Ollama的api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)中;官方的Python和JavaScript库直接接受文件路径,并如上所示为你处理编码。',
        items: [
          '**在CLI提示中引用文件路径即可** —— Ollama会检测`.jpg`/`.png`路径并自动附加图像;没有单独的`--image`标志。',
          '**更大的模型尺寸会消耗更多的VRAM和时间。** 7B模型是速度最快、VRAM消耗最低的选项;当描述准确性比速度更重要时,请使用13B或34B。',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: '许可证与费用',
        content: [
          '**LLaVA在[官方GitHub仓库](https://github.com/haotian-liu/LLaVA)中的代码采用Apache-2.0许可证**,这通过仓库的LICENSE文件及GitHub报告的许可证元数据得到确认。Apache-2.0是一种宽松的许可证:你可以使用、修改和再分发该代码,包括商业用途,只需附带署名和专利授权,且几乎没有其他限制。',
          '**检查点条款取决于基础模型。** README要求用户遵守数据集和基础模型的原始许可证，并点名OpenAI使用条款（训练数据由GPT-4生成）以及适用于Llama 2和Vicuna-v1.5的Llama社区许可证。LLaVA-1.5和Ollama的13B标签基于Vicuna，适用Llama 2社区许可证，包括其使用政策以及超大型商业服务需向Meta另行申请许可的规定。LLaVA 1.6还有Mistral-7B和Yi-34B版本；Ollama为7B和34B标签附带Apache-2.0文件。',
          '**最初的项目页面比GitHub仓库更严格。** 它称“data, code, and checkpoint”“intended and licensed for research use only”，训练数据集为CC BY-NC 4.0（非商业）。GitHub的README则称项目不在原始许可证之外增加限制。两者并不完全一致，未经核实不要只取对自己有利的说法。',
          '以上均不构成法律建议。在将LLaVA——或基于它微调的任何检查点——投入商业产品前,请阅读GitHub的LICENSE文件、项目页面上列出的条款、Llama 2社区许可证,并就你的具体基础模型和部署方式咨询律师。',
        ],
        faqs: [
          {
            q: 'LLaVA采用什么许可证?',
            a: 'LLaVA的代码采用Apache-2.0许可。检查点条款取决于基础模型：Vicuna版本（LLaVA-1.5、Ollama的13B标签）适用Llama 2社区许可证，Ollama为7B和34B标签附带Apache-2.0文件。项目页面另称数据、代码和检查点仅供研究使用，训练数据集为CC BY-NC 4.0。本内容不构成法律意见，请阅读你所用检查点的条款。',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'LLaVA不适合做什么',
        content: [
          'LLaVA仍然是一个真正有用、文档完善的模型,但在2026年它已不再是每一项视觉任务的最强选择。以下情况不适合使用它:',
        ],
        items: [
          '**纯文本任务。** LLaVA是一个视觉语言模型;对于不涉及图像的纯文本对话,请使用专用的文本LLM(通过Ollama或其他方式)——运行多模态模型进行纯文本聊天会浪费其视觉编码器占用的VRAM,却没有任何好处。',
          '**需要当前一代的OCR或文档理解时。** MiniCPM-V、Qwen2.5-VL、Qwen3-VL和Llama 3.2 Vision发布时采用了更新的、面向文档的训练。PromptQuorum未在本评测中将它们与LLaVA做对比测试，请用自己的文档测试，并参见[本地视觉模型对比](/zh/power-local-llm/local-vision-models-llava-ollama-2026)。',
          '**读取图片中的非英文文字。** LLaVA-Instruct-150K和核心训练数据以英文为主。中文、日文、韩文等非拉丁文字，请尝试在多语言文档上训练的模型，如Qwen2.5-VL或Qwen3-VL。',
          '**从图表和图形中精确提取数字。** 与2026年几乎所有本地视觉语言模型一样,LLaVA在从复杂图表中读取精确数值方面并不可靠——无论使用哪个模型,都应将提取的任何数字与源数据进行核对。',
          '**期望持续开发时。** 官方仓库自2024年8月12日起没有更新，不要指望那里有修复或新检查点。团队后续模型见[LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT)和[LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5)。',
          '**需要简单明确的许可时。** 代码许可证、各检查点的基础模型条款和项目页面的“仅供研究”声明并不完全一致，无法一句话回答。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'LLaVA的替代方案',
        itemHeadings: true,
        columns: ['工具', '最适合', '许可证'],
        rows: [
          {
            '工具': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision)(通过Ollama)',
            '最适合': '通用图像问答；11B和90B',
            '许可证': 'Llama 3.2社区许可；未向欧盟居住者或总部在欧盟的公司授予多模态权利',
          },
          {
            '工具': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl)(通过Ollama)',
            '最适合': 'OCR和多语言文档；3B至72B',
            '许可证': 'Apache-2.0（7B、32B）；3B、72B为Qwen许可',
          },
          {
            '工具': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            '最适合': '更新的Qwen视觉系列；Ollama最小1.9 GB',
            '许可证': 'Apache-2.0',
          },
          {
            '工具': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            '最适合': '紧凑型多模态模型；4B下载3.4 GB',
            '许可证': 'Gemma使用条款',
          },
          {
            '工具': '[MiniCPM-V](https://ollama.com/library/minicpm-v)(通过Ollama)',
            '最适合': 'Ollama下载仅5.5 GB',
            '许可证': 'Apache-2.0（据OpenBMB）',
          },
          {
            '工具': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)(Hugging Face)',
            '最适合': '开放研究型VLM；Ollama官方库未收录',
            '许可证': 'Apache-2.0（另受Llama 3基础条款约束）',
          },
          {
            '工具': '云端视觉API（GPT、Claude、Gemini）',
            '最适合': '托管模型，无需本地硬件；图片会离开你的设备',
            '许可证': '专有（付费API）',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LLaVA是什么?',
            a: 'LLaVA(Large Language and Vision Assistant)是一个开源视觉语言模型,由威斯康星大学麦迪逊分校、微软研究院和哥伦比亚大学的研究人员创建,结合视觉编码器与大型语言模型来回答关于图像的问题,发表于2023年论文《Visual Instruction Tuning》。',
          },
          {
            q: '我可以将LLaVA用于商业用途吗?',
            a: 'LLaVA的代码为Apache-2.0，允许商业使用。检查点随其基础模型：Vicuna版本适用Llama 2社区许可证，其他版本适用其他基础许可证。项目页面还称数据、代码和检查点仅供研究使用，训练数据为非商业（CC BY-NC 4.0）。本内容不构成法律意见，商业部署前请核查全部条款。',
          },
          {
            q: '如何运行LLaVA?',
            a: '一种简单的方式是通过Ollama:安装Ollama,运行`ollama pull llava`,然后运行`ollama run llava "describe this image: ./photo.jpg"`。原始仓库也提供了自己的Python推理脚本和Gradio演示,以实现研究级控制。',
          },
          {
            q: 'LLaVA、LLaVA-1.5和LLaVA-NeXT(LLaVA-1.6)之间有什么区别?',
            a: 'LLaVA(2023年)是最初的架构。LLaVA-1.5(2023年10月)通过更高容量的连接器和更好的训练数据改进了基准测试结果。LLaVA-NeXT,也称LLaVA-1.6(2024年1月),通过动态分块增加了更高分辨率的图像输入,并改进了OCR和视觉推理。通过Ollama和当前GitHub仓库分发的版本反映了LLaVA-1.6/NeXT的改进。',
          },
          {
            q: 'LLaVA仍在积极维护吗?',
            a: '官方仓库未标记为归档，但最后更新为2024年8月12日，主分支最后提交为2024年5月11日。可视为已完成的研究发布。相关工作在LLaVA-NeXT、LLaVA-OneVision等独立仓库中继续。',
          },
          {
            q: 'LLaVA与Qwen2.5-VL或Llama 3.2 Vision等更新模型相比如何?',
            a: '这些模型沿用了LLaVA推广开的结构，但发布更晚：Qwen2.5-VL、Qwen3-VL和Llama 3.2 Vision使用更新的数据训练，开发方将其定位于文档和图表。PromptQuorum未在本评测中做对比测试。LLaVA仍以上手简单、教程丰富见长。',
          },
          {
            q: 'Ollama真的支持运行LLaVA吗?',
            a: '是的——`ollama run llava`是[Ollama库](https://ollama.com/library/llava)中官方列出的模型,提供7B、13B和34B三种尺寸,是如今运行LLaVA最常见的方式之一,与原始仓库自身的推理脚本并存。',
          },
          {
            q: '运行LLaVA需要什么硬件?',
            a: '默认7B标签需下载4.7 GB。项目README称，LLaVA-1.5-7B经4位量化后单GPU显存占用低于8 GB，LLaVA-13B经4位量化最低12 GB显存即可运行。Ollama也可用CPU运行，但较慢。34B标签为20 GB，需要明显更多内存。',
          },
          {
            q: 'Ollama上各个LLaVA标签使用什么基础模型？',
            a: '默认的llava（7B）标签是基于Mistral-7B的LLaVA 1.6版本，llava:13b基于Vicuna 13B（Llama 2），llava:34b基于Yi-34B。Ollama库中另有llava-llama3（5.5 GB）和llava-phi3（2.9 GB）等独立标签。',
          },
          {
            q: 'LLaVA能分析视频吗？之后有什么后续？',
            a: 'Ollama的llava库中的模型处理文本和图片，不处理视频。团队的后续工作（LLaVA-NeXT视频模型、LLaVA-OneVision和LLaVA-Video）在独立仓库中支持视频理解。',
          },
          {
            q: 'LLaVA怎么读，名称是什么意思？',
            a: 'LLaVA是Large Language and Vision Assistant的缩写。项目页面和README没有给出官方读音。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'LLaVA在本地AI历史上有其地位：它证明把视觉编码器接到开源LLM上，用GPT-4生成的指令数据训练，以研究级预算就能得到实用的图像理解。代码为Apache-2.0，但检查点条款取决于基础模型，项目页面还称仅供研究使用，商用前请核实。官方仓库自2024年8月12日起没有更新；处理OCR、图表或非英文文字时，建议先测试Qwen3-VL、Gemma 3、Llama 3.2 Vision或MiniCPM-V。想要简单入门，`ollama run llava`依然可用。参见[本地视觉模型对比](/zh/power-local-llm/local-vision-models-llava-ollama-2026)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[GitHub上的LLaVA](https://github.com/haotian-liu/LLaVA) —— 官方仓库:README、LICENSE、安装说明和提交历史。',
          '[《Visual Instruction Tuning》论文(NeurIPS 2023)](https://llava-vl.github.io/) —— 项目主页,包含论文链接、许可证声明和版本历史。',
          '[Ollama上的LLaVA](https://ollama.com/library/llava) —— 官方列出的模型页面:尺寸、描述和库元数据。',
          '[Ollama API文档](https://github.com/ollama/ollama/blob/main/docs/api.md) —— 记录了多模态模型`/api/generate`和`/api/chat`请求/响应格式的文档。',
          '[LLaVA-NeXT博客](https://llava-vl.github.io/blog/2024-01-30-llava-next/)：LLaVA 1.6的分辨率、基础模型和模型规模。',
          '[LLaVA-NeXT仓库](https://github.com/LLaVA-VL/LLaVA-NeXT)：原项目之后的OneVision与视频版本。',
          '[Llama 3.2可接受使用政策](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md)：针对多模态模型的欧盟限制。',
          '[本地视觉模型2026:LLaVA、Llama 3.2 Vision、Qwen3-VL与Ollama多模态设置](/zh/power-local-llm/local-vision-models-llava-ollama-2026) —— PromptQuorum对当前本地视觉模型更广泛的比较。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地视觉模型2026:LLaVA、Llama 3.2 Vision、Qwen3-VL与Ollama多模态设置](/zh/power-local-llm/local-vision-models-llava-ollama-2026) —— 本评测以LLaVA专属深度补充的多模型比较中心。',
          '[Ollama视觉模型](/zh/power-local-llm/ollama-vision-models-review)：如何用Ollama运行视觉模型。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-05',
    designSkin: 'hub',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/llava-review-hero-ko.webp',
    title: 'LLaVA 리뷰: 로컬 비전 AI의 시작을 연 연구 모델',
    seoTitle: 'LLaVA 리뷰: 초기 로컬 비전-언어 모델',
    intro:
      'LLaVA(Large Language and Vision Assistant)는 비전 인코더를 텍스트 생성 LLM에 연결하는, 오늘날 로컬 멀티모달 AI에 흔한 설계를 널리 알린 오픈소스 비전-언어 모델입니다. 위스콘신-매디슨 대학교, Microsoft Research, 컬럼비아 대학교의 연구진이 개발했으며, [GitHub](https://github.com/haotian-liu/LLaVA)와 [Ollama 라이브러리](https://ollama.com/library/llava)를 통해 배포되며, 이제는 명령어 하나(`ollama run llava`)로 실행할 수 있습니다. 이 리뷰에서는 LLaVA가 실제로 무엇인지, 실제 설치 및 사용 명령어, 이중 계층 라이선스(Apache-2.0 코드와 기본 모델에 따라 달라지는 가중치 라이선스), 그리고 2026년 기준 더 새로운 로컬 비전 모델과 비교했을 때 어디에 위치하는지를 솔직하게 다룹니다.',
    metaDescription:
      'LLaVA 리뷰: UW-Madison과 Microsoft Research의 기초적인 오픈소스 비전-언어 모델. 실제 Ollama 명령어, Apache-2.0과 기본 모델 라이선스, 그리고 2026년 더 새로운 로컬 VLM과의 비교.',
    twitterDescription:
      'LLaVA 리뷰 2026: 대부분의 로컬 멀티모달 AI가 여전히 따르는 비전 인코더 플러스 LLM 패턴을 확립한 연구 모델. 실제 ollama run 명령어, Apache-2.0과 기본 모델 라이선스의 미묘한 차이, 그리고 더 새로운 옵션과의 솔직한 비교.',
    audience:
      '로컬 자체 호스팅 비전-언어 모델을 평가하는 개발자로, LLaVA의 역사와 실제 라이선스 구조를 이해하고, 2026년 신규 프로젝트에서 이를 사용해야 할지 아니면 더 새로운 모델을 선택해야 할지 알고자 하는 사람.',
    readTime: '13분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLaVA 리뷰',
    targetKeywords: [
      'llava 리뷰',
      'llava ollama',
      'llava 라이선스',
      'llava vs qwen2.5-vl',
      'llava 로컬 실행',
      'llava 비전 모델',
      'ollama run llava',
      'llava 1.6',
    ],
    current_models_mentioned: ['LLaVA', 'LLaVA-1.5', 'LLaVA-NeXT', 'Qwen2.5-VL', 'Llama 3.2 Vision', 'Qwen3-VL', 'Gemma 3', 'LLaVA-OneVision'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU', 'Apple Silicon'],
    leadAnswerBlock:
      '**LLaVA(Large Language and Vision Assistant)는 비전 인코더와 텍스트 생성 LLM을 결합해 이미지에 관한 질문에 답하는 오픈소스 비전-언어 모델입니다.** 위스콘신대학교 매디슨, Microsoft Research, 컬럼비아대학교 연구진이 개발했으며, [GitHub](https://github.com/haotian-liu/LLaVA)에 공개되어 있고 주로 [Ollama](https://ollama.com/library/llava)로 실행합니다(`ollama run llava`). 코드는 **Apache-2.0** 라이선스입니다. 체크포인트 조건은 기반 모델에 따라 다릅니다. 원본과 13B는 Vicuna(Llama 2 커뮤니티 라이선스) 기반이고, Ollama의 기본 7B 태그는 Mistral-7B 빌드입니다. 공식 저장소는 2024년 8월 12일 이후 업데이트가 없습니다. 최신 대안은 PromptQuorum의 [로컬 비전 모델 가이드](/ko/power-local-llm/local-vision-models-llava-ollama-2026)를 참고하십시오.',
    quickAnswerTop: {
      en: {
        question: 'LLaVA란 무엇이며 2026년에도 사용할 가치가 있습니까?',
        answer:
          '간단하고 자료가 풍부한 방법으로 로컬에서 이미지를 이해하려면 LLaVA는 여전히 쓸 만합니다. `ollama pull llava`만으로 동작하는 멀티모달 어시스턴트를 얻습니다. LLaVA는 CLIP 비전 인코더 출력을 LLM에 투영하는 구조를 널리 알렸습니다. 코드는 Apache-2.0이지만 체크포인트 조건은 기반 모델에 따르므로 받는 태그를 확인해야 합니다. Ollama는 7B와 34B 태그에 Apache-2.0 라이선스 파일을, 13B 태그에 Llama 2 커뮤니티 라이선스를 첨부합니다. 프로젝트 측은 데이터와 체크포인트를 연구 전용이라고도 밝힙니다. 공식 저장소는 2024년 8월 12일 이후 업데이트가 없으므로 새 프로젝트에서는 더 최신인 Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V도 검토하십시오. PromptQuorum은 이 리뷰에서 이들을 LLaVA와 비교 테스트하지 않았습니다.',
        bullets: [
          'UW-Madison, Microsoft Research, 컬럼비아 대학교의 연구진이 개발; NeurIPS 2023 구두 발표.',
          '코드 라이선스: Apache-2.0. 체크포인트 조건은 기반 모델에 따릅니다(Vicuna/Llama 2, Mistral 또는 Yi).',
          '`ollama pull llava`(7B, 13B, 34B)로 실행 가능——원본 저장소 자체의 Python 추론 스크립트와 더불어 흔히 쓰는 사용 방법.',
          '대부분의 로컬 비전-언어 모델이 여전히 따르는 비전 인코더 플러스 LLM 패턴을 확립.',
          `공식 저장소: 2024년 8월 12일 이후 업데이트 없음(main 마지막 커밋 2024년 5월 11일), 스타 ${starsFor('ko')('llava')}, 보관 처리되지 않음.`,
          '더 최신 비전 모델(Qwen3-VL, Qwen2.5-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V)이 있습니다. OCR, 차트, 다국어 텍스트에서 비교해 보십시오.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: '역사: 연구 논문에서 로컬 AI 표준으로', anchor: 'history' },
      { label: 'LLaVA가 실제로 하는 일', anchor: 'what-it-does' },
      { label: 'LLaVA 설치 및 실행: 단계별 안내', anchor: 'install-walkthrough' },
      { label: '실제 사용 예시', anchor: 'usage-examples' },
      { label: '라이선스와 비용', anchor: 'license-cost' },
      { label: 'LLaVA가 적합하지 않은 용도', anchor: 'limitations' },
      { label: 'LLaVA의 대안', anchor: 'alternatives' },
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
            text: 'LLaVA는 UW-Madison, Microsoft Research, 컬럼비아대학교의 오픈소스 비전-언어 모델로, 비전 인코더와 LLM을 결합한 설계를 널리 알렸습니다. 코드는 Apache-2.0이고 체크포인트 조건은 기반 모델에 따르며 Ollama 명령 하나로 사용할 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '이미지를 보고 그에 관한 질문에 답할 수 있는 무료 AI 모델입니다——이것이 잘, 그리고 저렴하게 작동할 수 있음을 증명한 연구 프로젝트로, 오늘날 가장 간단하게는 `ollama run llava`를 입력하고 이미지 파일을 지정하는 것만으로 실행할 수 있습니다.',
          },
        ],
        items: [
          'CLIP 비전 인코더와 텍스트 디코더를 결합한 비전-언어 모델입니다. 원본은 Vicuna를 쓰고, LLaVA 1.6에는 Mistral-7B와 Yi-34B 버전도 있습니다.',
          '코드 라이선스: Apache-2.0. 체크포인트 조건은 기반 모델을 따르며 Vicuna 빌드에는 Llama 2 커뮤니티 라이선스가 적용됩니다.',
          '`ollama pull llava`로 세 가지 크기(7B, 13B, 34B)로 실행 가능.',
          `공식 저장소: 2024년 8월 12일 이후 업데이트 없음, 스타 ${starsFor('ko')('llava')}, 보관 처리되지 않음.`,
          '이후 여러 로컬 비전-언어 모델이 따르는 비전 인코더와 LLM 결합 방식을 널리 알림.',
          '팀의 후속 작업은 LLaVA-NeXT와 LLaVA-OneVision에서 이어집니다. 그 밖의 최신 비전 모델로는 Qwen3-VL과 Gemma 3가 있습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '업데이트 중단 경고: LLaVA 공식 저장소는 2024년 8월 12일 이후 업데이트가 없습니다(main 마지막 커밋 2024년 5월 11일, 최신 릴리스 v1.2.0은 2024년 1월 31일). 유지보수되지 않을 수 있으므로 의존하기 전에 상태를 확인하십시오.',
          },
          {
            type: 'note',
            text: 'LLaVA의 원래 프로젝트 페이지는 데이터, 코드, 체크포인트를 "intended and licensed for research use only"(연구 전용)라고 명시합니다. 반면 GitHub README는 데이터와 기반 모델의 원래 라이선스를 넘는 제약을 두지 않는다고 밝힙니다. 상업적으로 사용하기 전에 둘 다 읽으십시오. 아래 라이선스와 비용 항목도 참고하십시오.',
          },
        ],
      },
      history: {
        id: 'history',
        title: '역사: 연구 논문에서 로컬 AI 표준으로',
        content: [
          '**LLaVA는 위스콘신-매디슨 대학교, Microsoft Research, 컬럼비아 대학교에 소속된 Haotian Liu, Chunyuan Li, Qingyang Wu, Yong Jae Lee가 개발했으며**, 2023년 논문 "Visual Instruction Tuning"에서 소개되었고 NeurIPS 2023 구두 발표로 채택되었습니다.',
          '**논문의 핵심 아이디어는 GPT-4를 사용해 멀티모달 지시 따르기 훈련 데이터를 생성한 다음**, 이 데이터를 사용해 오픈소스 비전 인코더와 언어 모델이 시각적 지시를 따르도록 가르치는 것이었습니다——이미지를 설명하고, 그에 관한 질문에 답하며, 대화 형식으로 시각적 콘텐츠에 대해 추론하도록——이는 처음부터 독점 멀티모달 모델을 구축하는 훈련 비용의 극히 일부만으로 가능했습니다.',
          '**2023년 10월에 출시된 LLaVA-1.5는 원래 아키텍처에 대한 단순한 수정만으로 11개 벤치마크에서 최첨단 결과를 달성했습니다**——주로 더 높은 용량의 비전-언어 커넥터와 학술 작업 지향적인 훈련 데이터로——프로젝트 자체 페이지에 따르면 8개의 A100 GPU에서 약 하루 만에 훈련되었습니다.',
          '**2024년 1월에 출시된 LLaVA-NeXT(LLaVA-1.6이라고도 함)는 동적 패칭을 통해 더 높은 해상도의 이미지 입력 지원을 추가했으며**(최대 672×672, 또는 가로/세로가 긴 이미지의 경우 336×1344), OCR 및 시각적 추론 개선과 함께 Vicuna를 넘어선 추가 기본 LLM 지원도 추가되었습니다.',
          `**공개 GitHub 저장소 [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA)는 스타 ${starsFor('ko')('llava')}개**를 받았고 보관 처리되지 않았지만, 마지막 업데이트는 2024년 8월 12일, 기본 브랜치 마지막 커밋은 2024년 5월 11일, 최신 릴리스(v1.2.0)는 2024년 1월 31일입니다.`,
          '**연구는 이 저장소에서 끝나지 않았습니다.** 팀은 2024년 5월 Llama 3와 Qwen 1.5 기반 체크포인트를 포함한 LLaVA-NeXT 모델을 추가로 공개했고, 이어 2024년 8월 [LLaVA-OneVision](https://llava-vl.github.io/blog/2024-08-05-llava-onevision/), 10월 LLaVA-Video를 [LLaVA-NeXT 저장소](https://github.com/LLaVA-VL/LLaVA-NeXT)에서 선보였습니다. OneVision 계열은 [별도 저장소](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5)에서 이어지며 2026년 11월 18일 LLaVA-OneVision-2.5가 공개되었습니다. PromptQuorum은 이 후속 모델들을 테스트하지 않았습니다.',
        ],
        faqs: [
          {
            q: 'LLaVA는 누가 개발했나요?',
            a: 'LLaVA는 위스콘신-매디슨 대학교, Microsoft Research, 컬럼비아 대학교에 소속된 Haotian Liu, Chunyuan Li, Qingyang Wu, Yong Jae Lee가 개발했으며, 2023년 논문 "Visual Instruction Tuning"에서 소개되었고 NeurIPS 2023 구두 발표로 채택되었습니다.',
          },
        ],
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'LLaVA가 실제로 하는 일',
        content: [
          'LLaVA는 비전 인코더를 대형 언어 모델에 연결하여 결합된 시스템이 이미지와 텍스트 프롬프트를 함께 받아들이고, 그 이미지에 관한 자연어 응답을 생성할 수 있도록 합니다——질문에 답하고, 장면을 설명하고, 보이는 텍스트를 읽고, 시각적 콘텐츠에 대해 대화 형식으로 추론합니다.',
        ],
        items: [
          '**CLIP 인코더와 LLM 디코더.** LLaVA는 CLIP ViT-L/14 비전 인코더로 이미지를 시각 특징으로 바꾸고, 커넥터 모듈로 언어 모델의 임베딩 공간에 투영한 뒤 기반 LLM에 입력합니다. 처음에는 Vicuna였고 LLaVA 1.6에는 Mistral-7B와 Yi-34B도 있습니다.',
          '**시각적 지시 튜닝.** 원시 이미지-캡션 쌍으로 훈련하는 대신, LLaVA는 LLaVA-Instruct-150K에서 미세 조정되었습니다. 이는 GPT-4에 이미지 캡션과 객체 감지 주석을 제시하여 생성한 다중 턴 시각 대화 데이터셋입니다——모델에게 단순히 캡션을 생성하는 것이 아니라 개방형 시각적 지시를 따르도록 가르칩니다.',
          '**Ollama의 세 가지 크기.** Ollama 라이브러리는 LLaVA 1.6을 7B(4.7 GB, 기본), 13B(8.0 GB), 34B(20 GB)로 제공합니다. 큰 모델일수록 대체로 더 자세히 설명하지만 메모리가 더 필요하고 느립니다.',
          '**LLaVA-1.6(LLaVA-NeXT)의 해상도 개선.** Ollama와 공식 저장소를 통해 지원되는 현재 버전은 동적 패칭을 통해 더 높은 입력 해상도를 처리하며, 2023년 원본 릴리스에 비해 텍스트 읽기 및 세부 사항 작업이 눈에 띄게 향상되었습니다.',
          '**영어 중심 훈련.** LLaVA-Instruct-150K와 이를 평가하는 데 사용된 기본 벤치마크는 대부분 영어이므로, 이미지 내 비영어 텍스트에 대한 기본 성능은 다국어 문서 데이터로 특별히 훈련된 모델보다 약합니다.',
        ],
        note: 'LLaVA는 단일 고정 제품이라기보다는 이제는 흔해진 아키텍처의 참조 구현으로 이해하는 것이 가장 적절합니다——이후 커뮤니티 및 상업용 모델(Llama 3.2 Vision, Qwen2.5-VL, MiniCPM-V)은 업데이트된 훈련 데이터와 더 높은 해상도의 인코더를 갖춘, 비전 인코더 플러스 LLM이라는 유사한 패턴을 따릅니다.',
      },
      installWalkthrough: {
        id: 'install-walkthrough',
        title: 'LLaVA 설치 및 실행: 단계별 안내',
        content: '이 안내서는 가장 빠르고 일반적인 경로(Ollama)를 다루며, 참고용으로 원본 저장소 자체의 경로도 언급합니다.',
        numberedItems: [
          {
            title: 'Ollama를 설치합니다.',
            whyItMatters: 'macOS, Linux, Windows용 [Ollama](https://ollama.com)를 다운로드하여 설치합니다. 이는 [Ollama 라이브러리 페이지](https://ollama.com/library/llava)에 따르면 LLaVA를 실행하는 공식적으로 명시된 방법입니다.',
          },
          {
            title: 'LLaVA 모델 크기를 다운로드합니다.',
            whyItMatters: '기본 7B 모델(~4.7GB)을 위해 `ollama pull llava`를 실행하거나, 더 높은 품질을 원하지만 더 많은 VRAM과 디스크 공간을 감수할 경우 `ollama pull llava:13b`(~8.0GB) 또는 `ollama pull llava:34b`(~20GB)를 실행합니다.',
          },
          {
            title: 'CLI에서 이미지와 함께 실행합니다.',
            whyItMatters: '`ollama run llava "describe this image: ./photo.jpg"`를 실행하여 프롬프트 텍스트 내에서 로컬 이미지 파일 경로를 직접 참조합니다——별도의 플래그가 필요하지 않습니다.',
          },
          {
            title: '(대안) 연구 수준의 제어를 위해 원본 저장소를 사용합니다.',
            whyItMatters: '[haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA)를 클론하고 `pip install -e .`를 실행한 뒤 Hugging Face에서 체크포인트를 불러오면 학습 스크립트, 평가 도구, Gradio 데모를 쓸 수 있습니다. README는 Linux를 다루며 macOS와 Windows는 별도 안내가 있습니다. Ollama보다 준비 작업이 훨씬 많습니다.',
          },
          {
            title: '(선택 사항) Ollama API를 통해 프로그래밍 방식으로 호출합니다.',
            whyItMatters: '`images` 배열에 Base64로 인코딩된 문자열로 이미지를 담아 `http://localhost:11434/api/generate`에 POST 요청을 보내거나, 공식 `ollama` Python 또는 JavaScript 라이브러리를 사용합니다——아래 코드 예시를 참조하세요.',
          },
        ],
      },
      usageExamples: {
        id: 'usage-examples',
        title: '실제 사용 예시',
        content: [
          '이 예시들은 Ollama의 문서화된 CLI 구문과 HTTP API를 사용합니다——오늘날 LLaVA를 실행하는 주요 지원 방법입니다.',
        ],
        codeBlock: `# 설치 및 모델 다운로드
# (먼저 https://ollama.com 에서 Ollama를 다운로드하세요)
ollama pull llava

# CLI: 프롬프트에서 파일 경로를 참조하여 이미지 설명
ollama run llava "describe this image: ./photo.jpg"

# --- HTTP API(Ollama 자체 docs/api.md에 문서화됨) ---
# Base64로 인코딩된 이미지를 사용하는 /api/generate
curl http://localhost:11434/api/generate -d '{
  "model": "llava",
  "prompt": "What is in this picture?",
  "stream": false,
  "images": ["<Base64로 인코딩된 이미지 데이터>"]
}'

# Base64로 인코딩된 이미지를 사용하는 /api/chat(다중 턴 대화)
curl http://localhost:11434/api/chat -d '{
  "model": "llava",
  "messages": [
    { "role": "user", "content": "What is in this image?", "images": ["<Base64로 인코딩된 이미지 데이터>"] }
  ]
}'

# --- 공식 ollama 라이브러리를 사용한 Python 예시 ---
import ollama

response = ollama.chat(
    model="llava",
    messages=[{
        "role": "user",
        "content": "What is in this image?",
        "images": ["photo.jpg"],
    }],
)
print(response["message"]["content"])`,
        codeLanguage: 'bash',
        note: '`images` 필드는 [Ollama의 api.md](https://github.com/ollama/ollama/blob/main/docs/api.md)에 문서화된 원시 HTTP API를 위해 Base64로 인코딩된 이미지 데이터를 받아들입니다. 공식 Python 및 JavaScript 라이브러리는 위에 표시된 것처럼 파일 경로를 직접 받아 인코딩을 대신 처리해줍니다.',
        items: [
          '**CLI 프롬프트에서 파일 경로를 참조하는 것만으로 충분합니다** — Ollama가 `.jpg`/`.png` 경로를 감지해 자동으로 이미지를 첨부합니다. 별도의 `--image` 플래그는 없습니다.',
          '**더 큰 모델 크기는 더 많은 VRAM과 시간을 소모합니다.** 7B 모델은 가장 빠르고 VRAM 소비가 가장 적은 옵션입니다. 설명 정확도가 속도보다 더 중요할 때는 13B 또는 34B를 사용하세요.',
        ],
      },
      licenseCost: {
        id: 'license-cost',
        title: '라이선스와 비용',
        content: [
          '**[공식 GitHub 저장소](https://github.com/haotian-liu/LLaVA)에 있는 LLaVA의 코드는 Apache-2.0 라이선스를 따릅니다**. 이는 저장소의 LICENSE 파일과 GitHub가 보고하는 라이선스 메타데이터를 통해 확인됩니다. Apache-2.0은 관대한 라이선스로, 저작자 표시와 특허 부여를 조건으로 하며 그 외에는 최소한의 제한만으로 코드를 상업적 용도를 포함해 사용, 수정, 재배포할 수 있습니다.',
          '**체크포인트 조건은 기반 모델에 따라 다릅니다.** README는 데이터셋과 기반 모델의 원래 라이선스를 지켜야 한다고 하며, OpenAI 이용 약관(학습 데이터를 GPT-4로 생성)과 Llama 2 및 Vicuna-v1.5용 Llama 커뮤니티 라이선스를 명시합니다. LLaVA-1.5와 Ollama의 13B 태그는 Vicuna 빌드이므로 이용 정책과 초대형 상업 서비스에 대한 Meta의 별도 라이선스를 포함한 Llama 2 커뮤니티 라이선스가 적용됩니다. LLaVA 1.6에는 Mistral-7B와 Yi-34B 빌드도 있으며, Ollama는 7B와 34B 태그에 Apache-2.0 파일을 첨부합니다.',
          '**원래 프로젝트 페이지는 GitHub 저장소보다 엄격합니다.** "data, code, and checkpoint"를 "intended and licensed for research use only"라고 설명하고, 학습 데이터셋은 CC BY-NC 4.0(비상업)이라고 밝힙니다. GitHub README는 프로젝트가 원래 라이선스에 제약을 더하지 않는다고 합니다. 두 설명은 완전히 일치하지 않으므로 확인 없이 편한 쪽을 택하지 마십시오.',
          '이 중 어느 것도 법률 자문이 아닙니다. LLaVA——또는 이를 기반으로 미세 조정된 체크포인트——를 상업 제품에 출시하기 전에, GitHub의 LICENSE 파일, 프로젝트 페이지에 명시된 조건, Llama 2 커뮤니티 라이선스를 읽고, 특정 기본 모델과 배포 방식에 대해 변호사와 상담하세요.',
        ],
        faqs: [
          {
            q: 'LLaVA는 어떤 라이선스를 사용하나요?',
            a: 'LLaVA 코드는 Apache-2.0 라이선스입니다. 체크포인트 조건은 기반 모델에 따릅니다. Vicuna 빌드(LLaVA-1.5, Ollama의 13B 태그)에는 Llama 2 커뮤니티 라이선스가 적용되고, 7B와 34B 태그에는 Ollama가 Apache-2.0 파일을 첨부합니다. 프로젝트 페이지는 데이터, 코드, 체크포인트를 연구 전용이라고 하며 학습 데이터셋은 CC BY-NC 4.0입니다. 법률 자문이 아니므로 사용하는 체크포인트의 조건을 확인하십시오.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'LLaVA가 적합하지 않은 용도',
        content: [
          'LLaVA는 여전히 진정으로 유용하고 잘 문서화된 모델이지만, 2026년 기준으로는 모든 비전 작업에서 더 이상 가장 강력한 선택은 아닙니다. 다음과 같은 상황에는 적합하지 않은 도구입니다:',
        ],
        items: [
          '**순수 텍스트 작업.** LLaVA는 비전-언어 모델입니다. 이미지가 관련되지 않은 순수 텍스트 대화에는 전용 텍스트 LLM(Ollama를 통하거나 다른 방식으로)을 사용하세요——텍스트 전용 채팅에 멀티모달 모델을 실행하면 아무런 이득 없이 비전 인코더가 차지하는 VRAM만 낭비하게 됩니다.',
          '**현세대 OCR이나 문서 이해가 필요한 경우.** MiniCPM-V, Qwen2.5-VL, Qwen3-VL, Llama 3.2 Vision은 더 최신의 문서 지향 학습을 거쳐 출시되었습니다. PromptQuorum은 이 리뷰에서 이들을 LLaVA와 비교 테스트하지 않았으므로 직접 문서로 시험하고 [로컬 비전 모델 비교](/ko/power-local-llm/local-vision-models-llava-ollama-2026)를 참고하십시오.',
          '**이미지 속 영어 이외의 글자 읽기.** LLaVA-Instruct-150K와 핵심 학습 데이터는 주로 영어입니다. 한국어, 중국어, 일본어 등 비라틴 문자는 Qwen2.5-VL이나 Qwen3-VL처럼 다국어 문서로 학습한 모델을 시험해 보십시오.',
          '**차트와 그래프에서의 정밀한 수치 추출.** 2026년 기준 거의 모든 로컬 비전-언어 모델과 마찬가지로, LLaVA는 복잡한 차트에서 정확한 값을 읽는 데 신뢰할 수 없습니다——사용하는 모델과 관계없이 추출된 수치는 항상 원본 데이터와 대조하여 확인하세요.',
          '**활발한 개발을 기대하는 경우.** 공식 저장소는 2024년 8월 12일 이후 업데이트가 없으므로 수정이나 새 체크포인트를 기대하지 마십시오. 팀의 후속 모델은 [LLaVA-NeXT](https://github.com/LLaVA-VL/LLaVA-NeXT)와 [LLaVA-OneVision](https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5)에 있습니다.',
          '**단순한 라이선스가 필요한 경우.** 코드 라이선스, 체크포인트별 기반 모델 조건, 프로젝트 페이지의 연구 전용 문구가 완전히 일치하지 않아 한 줄로 답할 수 없습니다.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'LLaVA의 대안',
        itemHeadings: true,
        columns: ['도구', '최적 용도', '라이선스'],
        rows: [
          {
            '도구': '[Llama 3.2 Vision](https://ollama.com/library/llama3.2-vision)(Ollama 경유)',
            '최적 용도': '일반 이미지 질의응답, 11B와 90B',
            '라이선스': 'Llama 3.2 커뮤니티. EU 거주 개인과 EU에 본사를 둔 기업에는 멀티모달 권리 미부여',
          },
          {
            '도구': '[Qwen2.5-VL](https://ollama.com/library/qwen2.5vl)(Ollama 경유)',
            '최적 용도': 'OCR과 다국어 문서, 3B~72B',
            '라이선스': 'Apache-2.0(7B, 32B), 3B·72B는 Qwen 라이선스',
          },
          {
            '도구': '[Qwen3-VL](https://ollama.com/library/qwen3-vl) (Ollama)',
            '최적 용도': '더 최신의 Qwen 비전 계열, Ollama 1.9 GB부터',
            '라이선스': 'Apache-2.0',
          },
          {
            '도구': '[Gemma 3](https://ollama.com/library/gemma3) (Ollama)',
            '최적 용도': '소형 멀티모달 모델, 4B는 3.4 GB',
            '라이선스': 'Gemma 이용 약관',
          },
          {
            '도구': '[MiniCPM-V](https://ollama.com/library/minicpm-v)(Ollama 경유)',
            '최적 용도': 'Ollama 다운로드 5.5 GB로 작음',
            '라이선스': 'Apache-2.0(OpenBMB 기준)',
          },
          {
            '도구': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)(Hugging Face)',
            '최적 용도': '공개 연구용 VLM, Ollama 공식 라이브러리에 없음',
            '라이선스': 'Apache-2.0(Llama 3 기반 조건 적용)',
          },
          {
            '도구': '클라우드 비전 API(GPT, Claude, Gemini)',
            '최적 용도': '호스팅 모델, 로컬 장비 불필요. 이미지가 외부로 전송됩니다',
            '라이선스': '독점(유료 API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LLaVA란 무엇인가요?',
            a: 'LLaVA(Large Language and Vision Assistant)는 위스콘신-매디슨 대학교, Microsoft Research, 컬럼비아 대학교의 연구진이 만든 오픈소스 비전-언어 모델로, 비전 인코더와 대형 언어 모델을 결합해 이미지에 관한 질문에 답하며, 2023년 논문 "Visual Instruction Tuning"에서 소개되었습니다.',
          },
          {
            q: 'LLaVA를 상업적으로 사용할 수 있나요?',
            a: 'LLaVA 코드는 상업적 사용을 허용하는 Apache-2.0입니다. 체크포인트는 기반 모델을 따릅니다. Vicuna 빌드에는 Llama 2 커뮤니티 라이선스가, 다른 빌드에는 다른 기반 라이선스가 적용됩니다. 프로젝트 페이지는 데이터, 코드, 체크포인트를 연구 전용, 학습 데이터를 비상업(CC BY-NC 4.0)이라고도 설명합니다. 법률 자문이 아니므로 상업 배포 전에 모든 조건을 확인하십시오.',
          },
          {
            q: 'LLaVA는 어떻게 실행하나요?',
            a: '간단한 방법은 Ollama를 통하는 것입니다: Ollama를 설치하고, `ollama pull llava`를 실행한 다음, `ollama run llava "describe this image: ./photo.jpg"`를 실행합니다. 원본 저장소도 연구 수준의 제어를 위해 자체 Python 추론 스크립트와 Gradio 데모를 제공합니다.',
          },
          {
            q: 'LLaVA, LLaVA-1.5, LLaVA-NeXT(LLaVA-1.6)의 차이는 무엇인가요?',
            a: 'LLaVA(2023년)는 원래 아키텍처였습니다. LLaVA-1.5(2023년 10월)는 더 높은 용량의 커넥터와 더 나은 훈련 데이터로 벤치마크 결과를 개선했습니다. LLaVA-NeXT, 즉 LLaVA-1.6(2024년 1월)은 동적 패칭을 통해 더 높은 해상도의 이미지 입력을 추가하고 OCR과 시각적 추론을 개선했습니다. Ollama와 현재 GitHub 저장소를 통해 배포되는 버전은 LLaVA-1.6/NeXT의 개선 사항을 반영합니다.',
          },
          {
            q: 'LLaVA는 여전히 활발하게 유지보수되고 있나요?',
            a: '공식 저장소는 보관 처리되지 않았지만 마지막 업데이트는 2024년 8월 12일, 기본 브랜치 마지막 커밋은 2024년 5월 11일입니다. 완료된 연구 릴리스로 보십시오. 관련 작업은 LLaVA-NeXT, LLaVA-OneVision 등 별도 저장소에서 이어집니다.',
          },
          {
            q: 'LLaVA는 Qwen2.5-VL이나 Llama 3.2 Vision 같은 더 새로운 모델과 비교해 어떤가요?',
            a: 'LLaVA는 이 모델들이 기반으로 하는 설계를 널리 알렸지만, 이들이 더 최신입니다. Qwen2.5-VL, Qwen3-VL, Llama 3.2 Vision은 이후 데이터로 학습되었고 개발사는 문서와 차트용으로 소개합니다. PromptQuorum은 이 리뷰에서 비교 테스트하지 않았습니다. LLaVA는 쉬운 설정과 풍부한 튜토리얼이 여전히 장점입니다.',
          },
          {
            q: 'Ollama가 실제로 LLaVA 실행을 지원하나요?',
            a: '예——`ollama run llava`는 [Ollama 라이브러리](https://ollama.com/library/llava)에 공식적으로 등재된 모델로, 7B, 13B, 34B 크기로 제공되며, 원본 저장소 자체의 추론 스크립트와 더불어 오늘날 LLaVA를 실행하는 가장 일반적인 방법 중 하나입니다.',
          },
          {
            q: 'LLaVA를 실행하려면 어떤 하드웨어가 필요한가요?',
            a: '기본 7B 태그는 4.7 GB를 내려받습니다. 프로젝트 README에 따르면 LLaVA-1.5-7B는 4비트 양자화 시 GPU 1개에서 VRAM 8 GB 미만을 사용하고, LLaVA-13B는 4비트로 12 GB부터 실행할 수 있습니다. Ollama는 CPU에서도 동작하지만 느립니다. 34B 태그는 20 GB이며 훨씬 많은 메모리가 필요합니다.',
          },
          {
            q: 'Ollama의 LLaVA 태그는 각각 어떤 기반 모델을 씁니까?',
            a: '기본 llava(7B) 태그는 Mistral-7B 기반 LLaVA 1.6 빌드, llava:13b는 Vicuna 13B(Llama 2) 기반, llava:34b는 Yi-34B 기반입니다. Ollama 라이브러리에는 llava-llama3(5.5 GB), llava-phi3(2.9 GB) 같은 별도 태그도 있습니다.',
          },
          {
            q: 'LLaVA로 동영상을 분석할 수 있습니까? 후속 모델은 무엇입니까?',
            a: 'Ollama의 llava 라이브러리 모델은 텍스트와 이미지를 입력받으며 동영상은 지원하지 않습니다. 팀의 후속 작업(LLaVA-NeXT 동영상 모델, LLaVA-OneVision, LLaVA-Video)은 별도 저장소에서 동영상 이해를 지원합니다.',
          },
          {
            q: 'LLaVA는 어떻게 읽고 무엇의 약자입니까?',
            a: 'LLaVA는 Large Language and Vision Assistant의 약자입니다. 프로젝트 페이지와 README에는 공식 발음이 나와 있지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'LLaVA는 로컬 AI 역사에서 자리를 차지할 만합니다. 비전 인코더를 공개 LLM에 연결하고 GPT-4가 생성한 지시 데이터로 학습하면 연구 예산으로도 쓸 만한 이미지 이해가 가능함을 보였습니다. 코드는 Apache-2.0이지만 체크포인트 조건은 기반 모델에 따르고 프로젝트 페이지는 연구 전용이라고 하므로 상업적 사용 전에 확인하십시오. 공식 저장소는 2024년 8월 12일 이후 업데이트가 없습니다. OCR, 차트, 비영어 텍스트에는 Qwen3-VL, Gemma 3, Llama 3.2 Vision, MiniCPM-V를 먼저 시험해 보십시오. 쉽게 시작하려면 `ollama run llava`가 여전히 유효합니다. [로컬 비전 모델 비교](/ko/power-local-llm/local-vision-models-llava-ollama-2026)를 참고하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 LLaVA](https://github.com/haotian-liu/LLaVA) — 공식 저장소: README, LICENSE, 설치 안내, 커밋 이력.',
          '["Visual Instruction Tuning" 논문(NeurIPS 2023)](https://llava-vl.github.io/) — 논문 링크, 라이선스 명시, 버전 이력이 포함된 프로젝트 홈페이지.',
          '[Ollama의 LLaVA](https://ollama.com/library/llava) — 공식적으로 등재된 모델 페이지: 크기, 설명, 라이브러리 메타데이터.',
          '[Ollama API 문서](https://github.com/ollama/ollama/blob/main/docs/api.md) — 멀티모달 모델을 위한 `/api/generate` 및 `/api/chat` 요청/응답 형식이 문서화된 자료.',
          '[LLaVA-NeXT 블로그](https://llava-vl.github.io/blog/2024-01-30-llava-next/): LLaVA 1.6의 해상도, 기반 모델, 모델 크기.',
          '[LLaVA-NeXT 저장소](https://github.com/LLaVA-VL/LLaVA-NeXT): 원 프로젝트 이후의 OneVision 및 동영상 릴리스.',
          '[Llama 3.2 사용 정책](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/USE_POLICY.md): 멀티모달 모델에 대한 EU 제한.',
          '[로컬 비전 모델 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama 멀티모달 설정](/ko/power-local-llm/local-vision-models-llava-ollama-2026) — 현재 로컬 비전 모델 전반에 대한 PromptQuorum의 더 폭넓은 비교.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 비전 모델 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama 멀티모달 설정](/ko/power-local-llm/local-vision-models-llava-ollama-2026) — 이 리뷰가 LLaVA 특화 깊이로 보완하는 다중 모델 비교 허브.',
          '[Ollama 비전 모델](/ko/power-local-llm/ollama-vision-models-review): Ollama로 비전 모델을 실행하는 방법.',
        ],
      },
    },
  },
}
