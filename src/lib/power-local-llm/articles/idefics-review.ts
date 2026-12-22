// Idefics Review: HuggingFace's Open Vision-Language Model Family (Idefics, Idefics2, Idefics3)
// Slug: idefics-review
// Companion to: llava-review.ts (comparable open VLM), ollama-vision-models-review.ts (no Idefics page found
// in Ollama's library on 2026-12-22), local-vision-models-llava-ollama-2026.ts, apps/idefics.ts (directory entry)

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-en.webp',
    title: 'Idefics Review: HuggingFace\'s Open Vision-Language Models, Compared from the Model Cards',
    seoTitle: 'Idefics Review: Idefics vs Idefics2 vs Idefics3 Compared',
    intro:
      'Idefics is a family of open vision-language models built by the HuggingFace M4 team, explicitly designed as an open reproduction of DeepMind\'s Flamingo. The family has three generations — the original Idefics, Idefics2, and Idefics3 — and they are not interchangeable: they use different base language models, different licenses in practice, and very different hardware requirements. This review covers the real history, which version to actually use today, the VRAM figures from the model cards, and where Idefics is not a good fit, especially for resource-constrained local setups. For a comparable open vision-language model with broader tooling support, see PromptQuorum\'s [LLaVA review](/power-local-llm/llava-review); for running vision models specifically through Ollama (PromptQuorum found no Idefics page in Ollama\'s library on 22 December 2026), see the [Ollama vision models guide](/power-local-llm/ollama-vision-models-review).',
    metaDescription:
      'Idefics review: Idefics, Idefics2 and Idefics3 compared on license terms, model-card VRAM figures and benchmarks, and SmolVLM as the later model.',
    twitterDescription:
      'Idefics, Idefics2 and Idefics3 compared: license terms per generation, VRAM figures from the Idefics2 model card, developer-reported benchmarks and where SmolVLM fits.',
    audience:
      'Developers and researchers evaluating open vision-language models who want a comparison of Idefics\' three generations based on the model cards, including license and hardware trade-offs, rather than marketing claims.',
    readTime: '11 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'idefics review',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'idefics license',
      'idefics vram requirements',
      'huggingface vision language model',
      'idefics vs llava',
      'flamingo open reproduction',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics is HuggingFace M4\'s family of open vision-language models, built as an open reproduction of DeepMind\'s Flamingo.** Idefics3 (8B, August 2024) is the newest generation. Its model card lists Apache 2.0 with Llama 3.1 terms for the backbone; the Idefics2 card lists 18-21 GB VRAM in float16.',
    quickAnswerTop: {
      en: {
        question: 'What is Idefics and which version should I actually use — Idefics, Idefics2, or Idefics3?',
        answer:
          'Idefics is HuggingFace M4\'s family of open vision-language models; the original model card describes it as an open-access reproduction of Flamingo, Deepmind\'s closed-source visual language model. For most tasks, Idefics3 (8B, August 2024) is the newest of the three, and its model card reports higher DocVQA and MathVista scores than Idefics2. Idefics2 (8B, April 2024) fits if you want a Mistral-7B-v0.1 backbone without Llama 3.1 terms. The original Idefics (9B/80B, 2023) is the oldest; its model card refers to a non-commercial research license for the LLaMA(1) weights. PromptQuorum found no Idefics page in Ollama\'s library on 22 December 2026.',
        bullets: [
          'Three generations exist: Idefics (2023, 9B/80B), Idefics2 (April 2024, 8B) and Idefics3 (August 2024, 8B), according to their HuggingFace model cards, read on 22 December 2026.',
          'Idefics3 is the newest; its model card reports DocVQA 87.7 against 74.0 for Idefics2 (developer-reported scores).',
          'License: the Idefics2 card lists Apache-2.0 (Mistral-7B-v0.1 backbone); the Idefics3 card says the checkpoints are released under Apache 2.0, and its Llama-3.1-8B-Instruct backbone comes with Meta\'s Llama 3.1 license terms.',
          'The original Idefics card refers to a non-commercial research license for the LLaMA(1) weights, and its HuggingFace license tag is "other".',
          'VRAM: the Idefics2 model card lists 18.1-21.0 GB peak GPU memory in float16 with FlashAttention-2 and 6.0-8.9 GB with 4-bit quantization (H100 measurements).',
          'PromptQuorum found no Idefics page in Ollama\'s library; Ollama issues #2183 and #3677 are open feature requests for it.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'History: HuggingFace M4 and the Flamingo Reproduction', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3: What Actually Changed', anchor: 'versions' },
      { label: 'Benchmarks: Idefics3 vs Idefics2 (Developer-Reported)', anchor: 'benchmarks' },
      { label: 'License Nuance: It Is Not Simply Apache-2.0', anchor: 'license' },
      { label: 'Real Usage Example: Transformers Library', anchor: 'usage-example' },
      { label: 'VRAM and Hardware Requirements', anchor: 'vram-guidance' },
      { label: 'What Idefics Is Not Good For', anchor: 'limitations' },
      { label: 'Alternatives and Competitors', anchor: 'alternatives' },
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
            text: 'Idefics is HuggingFace M4\'s open reproduction of DeepMind\'s Flamingo; its newest generation is Idefics3 (8B, August 2024), and license terms and VRAM figures differ across the three generations.',
          },
          {
            type: 'plain-terms',
            text: 'Idefics is a family of AI models made by HuggingFace that can look at images and answer questions about them, similar to LLaVA — this review explains which of its three versions to actually use, what it costs in GPU memory, and where it falls short.',
          },
        ],
        items: [
          'Three generations exist: Idefics (2023), Idefics2 (April 2024), Idefics3 (August 2024) — each a distinct model, not a drop-in upgrade.',
          'Idefics3 is the newest generation; its model card reports higher OCR and document scores than Idefics2 (developer-reported, see the benchmarks section).',
          'License differs by generation: the original Idefics card refers to a non-commercial research license for its LLaMA(1) weights; the Idefics2 card lists Apache-2.0; the Idefics3 card says Apache 2.0, and its Llama-3.1-8B-Instruct backbone has Llama 3.1 license terms.',
          'VRAM: the Idefics2 model card lists 18-21 GB in float16 and 6-9 GB with 4-bit quantization; LLaVA\'s README lists under 8 GB for LLaVA-1.5-7B in 4-bit.',
          'No Idefics page in Ollama\'s library when PromptQuorum looked; Ollama issues #2183 and #3677 are open feature requests. SmolVLM, a later HuggingFace model based on Idefics3, is listed in the llama.cpp docs.',
          'Best fit: document-heavy OCR and multi-image reasoning tasks with adequate GPU memory, not resource-constrained or real-time local setups.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Stale-project warning: the Idefics3 repository (the newest Idefics model) shows its last change on December 2, 2024, a model-card edit; its model files date from September 2024 or earlier. The project may be unmaintained, and HuggingFace\'s later work is the SmolVLM line. Check the model cards before relying on it.',
          },
          {
            type: 'note',
            text: 'PromptQuorum read the HuggingFace model cards for idefics-80b, idefics2-8b and Idefics3-8B-Llama3, the Transformers documentation and Ollama\'s issue tracker on 22 December 2026. PromptQuorum ran no benchmarks of its own; see Sources for the exact links.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'History: HuggingFace M4 and the Flamingo Reproduction',
        content: [
          '**The original [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) model card describes it as an open-access reproduction of Flamingo, Deepmind\'s closed-source visual language model.** The HuggingFace M4 team released it in 2023 in two sizes, 9B and 80B parameters, combining a vision encoder with a LLaMA(1) language model backbone.',
          '**The original Idefics has a mixed license, according to its model card.** The card lists the CLIP vision encoder and the additional weights as MIT, and says the LLaMA(1) weights are under Meta\'s non-commercial research license, which users should request from Meta directly. Anyone planning commercial use should read the card and Meta\'s terms.',
          '**Idefics2 (8B), April 2024**, replaced the LLaMA(1) backbone with [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1) and paired it with a [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384) vision encoder. Its [model card](https://huggingface.co/HuggingFaceM4/idefics2-8b) lists the model as Apache-2.0, as are both parent models, which avoids the LLaMA(1) restriction of the original. The card says Idefics2 improves markedly on Idefics1 while being 10x smaller.',
          '**Idefics3 (8B), August 2024**, kept the SigLIP vision encoder but switched the language backbone to [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct). The [technical report](https://arxiv.org/abs/2408.12637) was posted on arXiv on August 22, 2024. Its [model card](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) reports higher scores than Idefics2 on document, OCR and reasoning benchmarks (see below) and names Transformers above version 4.46.',
        ],
        faqs: [
          {
            q: 'Is Idefics a reproduction of DeepMind\'s Flamingo?',
            a: 'Yes. The original Idefics model card describes it as an open-access reproduction of Flamingo, Deepmind\'s closed-source visual language model. Idefics2 and Idefics3 are later HuggingFace M4 models; their cards describe their own architectures.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3: What Actually Changed',
        content: [
          'The three generations are distinct models with different backbones, not one model with version bumps. This is what the HuggingFace model cards, read on 22 December 2026, say.',
        ],
        itemHeadings: true,
        columns: ['Version', 'Released', 'Backbone', 'Notes'],
        rows: [
          {
            'Version': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) (9B/80B)',
            'Released': '2023',
            'Backbone': 'LLaMA(1) + custom vision encoder',
            'Notes': 'Non-commercial research license for LLaMA(1); oldest',
          },
          {
            'Version': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b) (8B)',
            'Released': 'April 2024',
            'Backbone': 'Mistral-7B-v0.1 + SigLIP',
            'Notes': 'Apache-2.0 per card; 10x smaller than Idefics1',
          },
          {
            'Version': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (8B)',
            'Released': 'August 2024',
            'Backbone': 'Llama-3.1-8B-Instruct + SigLIP',
            'Notes': 'Higher DocVQA/MathVista per card; Llama 3.1 terms for backbone',
          },
        ],
        note: 'PromptQuorum found no "Idefics4" release on 22 December 2026: a HuggingFace search showed only an unrelated user repository with that name, and Idefics3 is the newest repository in the HuggingFaceM4 Idefics family. HuggingFace\'s later model line is SmolVLM, listed in the alternatives table.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3 vs Idefics2: Developer-Reported Benchmarks',
        content: [
          'The Idefics3 model card reports higher scores for Idefics3-8B than for Idefics2-8B on all five benchmarks in its technical summary. The scores are the developers\' own; PromptQuorum ran none of these benchmarks.',
        ],
        columns: ['Benchmark', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'Benchmark': 'MMMU (val)', 'Idefics2-8B': '45.2', 'Idefics3-8B': '46.6' },
          { 'Benchmark': 'MathVista (test)', 'Idefics2-8B': '52.2', 'Idefics3-8B': '58.4' },
          { 'Benchmark': 'MMStar (val)', 'Idefics2-8B': '49.5', 'Idefics3-8B': '55.9' },
          { 'Benchmark': 'DocVQA (test)', 'Idefics2-8B': '74.0', 'Idefics3-8B': '87.7' },
          { 'Benchmark': 'TextVQA (val)', 'Idefics2-8B': '73.0', 'Idefics3-8B': '74.9' },
        ],
        note: 'Source: the Idefics3-8B-Llama3 model card, read on 22 December 2026. The largest gap is on DocVQA (87.7 against 74.0).',
      },
      license: {
        id: 'license',
        title: 'License Nuance: It Is Not Simply Apache-2.0',
        content: [
          'PromptQuorum\'s directory entry for Idefics lists "Apache 2.0" and points to the Idefics3 repository, whose model card says the checkpoints are released under Apache 2.0. The practical license picture differs by generation.',
          '**Idefics2 is the simplest case:** its model card lists Apache-2.0, and both parent models, the Mistral-7B-v0.1 language backbone and the SigLIP vision encoder, are Apache-2.0 too.',
          '**Idefics3 has an extra layer.** Its model card says the checkpoints are released under Apache 2.0 and names Meta-Llama-3.1-8B-Instruct as a parent model. Meta\'s [Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) covers Llama 3.1 materials; it includes an acceptable use policy; if, on the Llama 3.1 release date, the monthly active users of the licensee\'s (or its affiliates\') products or services exceeded 700 million in the preceding calendar month, the licensee must request a license from Meta; and distributed derivatives carry attribution and naming conditions (see the license text). Anyone deploying Idefics3 commercially should read Meta\'s license and the model card, and take legal advice where needed.',
          '**The original Idefics is the most restrictive.** Its model card says the LLaMA(1) weights fall under a non-commercial license focused on research, to be requested from Meta, while the CLIP vision encoder and the additional weights are MIT. The HuggingFace license tag on the repository is "other". Check the card before any commercial plan.',
        ],
        faqs: [
          {
            q: 'Is Idefics free to use commercially?',
            a: 'It depends on the generation, according to the model cards. The Idefics2 card lists Apache-2.0. The Idefics3 card says Apache 2.0, and its Llama-3.1-8B-Instruct backbone comes with Meta\'s Llama 3.1 Community License, which includes a request-a-license clause above 700 million monthly active users. The original Idefics card refers to a non-commercial research license for the LLaMA(1) weights.',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: 'Real Usage Example: Transformers Library',
        content: [
          'Idefics3 loads through Hugging Face Transformers with `AutoModelForImageTextToText` and `AutoProcessor`, as in the [Transformers Idefics3 documentation](https://huggingface.co/docs/transformers/en/model_doc/idefics3), read on 22 December 2026. The model card names Transformers above 4.46 and still shows the older `AutoModelForVision2Seq` class. PromptQuorum did not run this code.',
        ],
        codeBlock: `# Adapted from the Transformers Idefics3 documentation; not run by PromptQuorum

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'The example follows the Transformers Idefics3 documentation, adapted by PromptQuorum. The Transformers API changes between releases, so compare it with the current documentation before scripting an integration.',
        items: [
          '**No Ollama path was found.** Idefics runs through Transformers. Other runtimes have their own support: the [vLLM supported-models list](https://docs.vllm.ai/en/latest/models/supported_models/) names `Idefics3ForConditionalGeneration`, and [mistral.rs](https://github.com/EricLBuehler/mistral.rs) has Idefics 2 and Idefics 3 examples. See the FAQ.',
          '**Image resolution settings change memory use.** The Idefics3 card describes the `size={"longest_edge": N*364}` setting, and the Idefics2 card describes turning off image splitting as a way to lower memory use.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM and Hardware Requirements',
        content: [
          'The Idefics2 model card lists peak GPU memory measured on an H100. PromptQuorum found no equivalent table on the Idefics3 card; Idefics3 also has 8B parameters, but its figures may differ.',
        ],
        columns: ['Configuration', 'Approx. VRAM', 'Notes'],
        rows: [
          { 'Configuration': 'float16 + FlashAttention-2', 'Approx. VRAM': '18.1 / 21.0 GB', 'Notes': 'Without / with image splitting (Idefics2 card)' },
          { 'Configuration': 'float32, no FlashAttention-2', 'Approx. VRAM': 'Up to 54.9 GB', 'Notes': 'With image splitting (Idefics2 card)' },
          { 'Configuration': '4-bit (bitsandbytes) + FA2', 'Approx. VRAM': '6.0 / 8.9 GB', 'Notes': 'Without / with image splitting (Idefics2 card)' },
          { 'Configuration': 'LLaVA-1.5-7B, 4-bit (comparison)', 'Approx. VRAM': 'Under 8 GB', 'Notes': 'LLaVA README; see [LLaVA review](/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum ran no hardware benchmarks for this page. The Idefics rows come from the Idefics2 model card (H100, peak GPU memory) and the LLaVA row from its README with 4-bit quantization, so the rows are not like-for-like. The Transformers [task guide](https://huggingface.co/docs/transformers/main/en/tasks/idefics) says the 9B checkpoint used in its examples needs at least 20 GB of GPU memory unquantized.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What Idefics Is Not Good For',
        content: [
          'Idefics3 is a capable open vision-language model, but it is the wrong choice for the following situations:',
        ],
        items: [
          '**Tight GPU budgets.** The Idefics2 card lists 18-21 GB peak in float16 and 6-9 GB with 4-bit quantization. LLaVA\'s README lists under 8 GB for LLaVA-1.5-7B in 4-bit, and the SmolVLM card lists 5.02 GB minimum GPU RAM for SmolVLM. On a GPU with 8 GB or less, Idefics needs 4-bit quantization and may lose some accuracy.',
          '**Low-latency use.** PromptQuorum found no latency figures on the Idefics cards. A model that splits each image into several sub-images does more work per image, and smaller models need less memory (the SmolVLM card lists 3.87 GB for moondream2 and 5.02 GB for SmolVLM).',
          '**An Ollama or llama.cpp workflow.** PromptQuorum found no Idefics page in Ollama\'s library, and Ollama issues #2183 and #3677 are open feature requests. The llama.cpp multimodal docs list SmolVLM, not Idefics. For models you can pull today, see PromptQuorum\'s [Ollama vision models guide](/power-local-llm/ollama-vision-models-review).',
          '**Assuming one license for all versions.** Check which generation you deploy and read its model card, particularly the Llama 3.1 license terms behind Idefics3.',
          '**Prompts in other languages.** The Idefics2 and Idefics3 model cards list English as the language ("Language(s) (NLP): en"). The cards make no statement about other languages, so test your own language and documents before relying on it.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives and Competitors',
        itemHeadings: true,
        columns: ['Tool', 'Best fit', 'License'],
        rows: [
          {
            'Tool': '[LLaVA](/power-local-llm/llava-review)',
            'Best fit': 'Broader tooling support, including Ollama and llama.cpp packaging; its README lists under 8 GB at 4-bit for 7B',
            'License': 'Apache-2.0 (code); base-model-dependent for checkpoints',
          },
          {
            'Tool': '[Ollama\'s vision models](/power-local-llm/ollama-vision-models-review)',
            'Best fit': 'Simplest local setup via `ollama pull`/`ollama run`; no Idefics page found there on 22 December 2026',
            'License': 'Varies by model',
          },
          {
            'Tool': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            'Best fit': 'Smaller HuggingFace model based on Idefics3 (per its card); listed in the llama.cpp docs',
            'License': 'Apache-2.0',
          },
          {
            'Tool': '[MLC Chat](/power-local-llm/mlc-chat-review)',
            'Best fit': 'On-device chat app; PromptQuorum\'s review lists no official vision support',
            'License': 'Apache-2.0',
          },
          {
            'Tool': 'Cloud VLM APIs (GPT-4o, Claude, Gemini vision)',
            'Best fit': 'No local setup needed; prompts and images go to the vendor',
            'License': 'Proprietary (paid API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is Idefics?',
            a: 'Idefics is a family of open vision-language models built by HuggingFace\'s M4 team, explicitly designed as an open reproduction of DeepMind\'s Flamingo. It exists in three generations: the original Idefics (2023, 9B/80B), Idefics2 (April 2024, 8B), and Idefics3 (August 2024, 8B).',
          },
          {
            q: 'Which version of Idefics should I use — Idefics, Idefics2, or Idefics3?',
            a: 'Idefics3 for most tasks: its model card reports higher document and OCR scores than Idefics2. Idefics2 if you want a Mistral-7B-v0.1 backbone without Llama 3.1 terms. The original Idefics is the oldest, and its card refers to a non-commercial research license for the LLaMA(1) weights.',
          },
          {
            q: 'Is Idefics fully open-source and free to use commercially?',
            a: 'It depends on the generation, according to the model cards. The Idefics2 card lists Apache-2.0. The Idefics3 card says Apache 2.0, and its Llama-3.1-8B-Instruct backbone comes with Meta\'s Llama 3.1 Community License, including a request-a-license clause above 700 million monthly active users. The original Idefics card refers to a non-commercial research license for the LLaMA(1) weights.',
          },
          {
            q: 'How much VRAM does Idefics need?',
            a: 'The Idefics2 model card reports 18.1 GB peak GPU memory in float16 with FlashAttention-2 (21.0 GB with image splitting) and 6.0-8.9 GB with 4-bit bitsandbytes quantization, measured on an H100. PromptQuorum found no such table on the Idefics3 card. LLaVA\'s README lists under 8 GB for LLaVA-1.5-7B in 4-bit.',
          },
          {
            q: 'Can I run Idefics through Ollama?',
            a: 'PromptQuorum found no Idefics page in Ollama\'s library on 22 December 2026, and Ollama issues #2183 (original Idefics) and #3677 (Idefics2) are open feature requests. Idefics runs through Hugging Face Transformers; see the next question for other runtimes.',
          },
          {
            q: 'Is Idefics based on DeepMind\'s Flamingo?',
            a: 'Yes, according to the original Idefics model card, which describes it as an open-access reproduction of Flamingo, Deepmind\'s closed-source visual language model. Idefics2 and Idefics3 are later models from the same HuggingFace M4 team.',
          },
          {
            q: 'Can I run Idefics3 outside Transformers?',
            a: 'Partly. The vLLM supported-models list names Idefics3ForConditionalGeneration with HuggingFaceM4/Idefics3-8B-Llama3, and the mistral.rs project has Idefics 2 and Idefics 3 examples. The llama.cpp multimodal docs list SmolVLM and SmolVLM2, not Idefics. PromptQuorum did not run any of these.',
          },
          {
            q: 'Is there a newer HuggingFace model than Idefics3?',
            a: 'HuggingFace published SmolVLM and SmolVLM2 later. The SmolVLM card says its architecture is based on Idefics3 and that the checkpoints are released under Apache 2.0. PromptQuorum found no statement that SmolVLM replaces Idefics.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'According to its model card, Idefics3 is the newest Idefics generation, with higher document and OCR scores than Idefics2, and it suits document-heavy work when you have the GPU memory: the Idefics2 card lists 18-21 GB in float16 and 6-9 GB with 4-bit quantization. The Idefics3 repository shows no model update since September 2024 and only a model-card edit on December 2, 2024. Licenses differ by generation: Idefics2 lists Apache-2.0, while Idefics3 adds Meta\'s Llama 3.1 terms. Choose Idefics3 for document understanding when memory and license terms fit; choose Idefics2 if you want a Mistral backbone; look at SmolVLM for a smaller footprint; and for Ollama-based workflows use PromptQuorum\'s [LLaVA review](/power-local-llm/llava-review) or the [Ollama vision models guide](/power-local-llm/ollama-vision-models-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Idefics-80B model card](https://huggingface.co/HuggingFaceM4/idefics-80b) — Flamingo reproduction statement, license structure, model sizes.',
          '[Idefics2-8b model card](https://huggingface.co/HuggingFaceM4/idefics2-8b) — parent models, Apache-2.0 tag, 10x smaller statement, measured peak GPU memory.',
          '[Idefics3-8B-Llama3 model card](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — parent models, Apache 2.0 statement, benchmark table, language field, Transformers version.',
          '[Idefics3 technical report on arXiv](https://arxiv.org/abs/2408.12637) — submission date August 22, 2024.',
          '[Idefics3 Transformers documentation](https://huggingface.co/docs/transformers/en/model_doc/idefics3) — current usage example.',
          '[Transformers task guide for Idefics](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — at least 20 GB of GPU memory for the 9B checkpoint used in its examples.',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — terms for Llama 3.1 materials, including the 700 million monthly active users clause.',
          '[Ollama GitHub issue #2183](https://github.com/ollama/ollama/issues/2183) and [issue #3677](https://github.com/ollama/ollama/issues/3677) — open feature requests for Idefics and Idefics2.',
          '[vLLM supported models](https://docs.vllm.ai/en/latest/models/supported_models/) and [mistral.rs](https://github.com/EricLBuehler/mistral.rs) — runtime support beyond Transformers.',
          '[llama.cpp multimodal documentation](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — lists SmolVLM, not Idefics.',
          '[SmolVLM-Instruct model card](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — architecture based on Idefics3, Apache 2.0, minimum GPU RAM table.',
          '[LLaVA repository](https://github.com/haotian-liu/LLaVA) — 4-bit memory figure for LLaVA-1.5-7B.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LLaVA Review (2026)](/power-local-llm/llava-review) — a comparable open vision-language model with broader tooling support.',
          '[Ollama Vision Models (2026)](/power-local-llm/ollama-vision-models-review) — which vision models are actually pullable through Ollama today.',
          '[Local Vision Models 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama Multimodal Setup](/power-local-llm/local-vision-models-llava-ollama-2026) — a broader, task-by-task comparison across current local vision models.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Idefics Review (2026): HuggingFace\'s Open Vision-Language Models, Compared from the Model Cards',
      description:
        'Idefics review: Idefics, Idefics2 and Idefics3 compared on license terms, model-card VRAM figures and benchmarks, and SmolVLM as the later model.',
      url: 'https://www.promptquorum.com/power-local-llm/idefics-review',
      inLanguage: 'en',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Developers and researchers evaluating open vision-language models' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Idefics Review (2026)', item: 'https://www.promptquorum.com/power-local-llm/idefics-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-de.webp',
    title: 'Idefics-Rezension: HuggingFaces offene Vision-Language-Modelle, verglichen anhand der Modellkarten',
    seoTitle: 'Idefics-Rezension: Idefics vs Idefics2 vs Idefics3',
    intro:
      'Idefics ist eine Familie offener Vision-Language-Modelle des HuggingFace-M4-Teams, die ausdrücklich als offene Nachbildung von DeepMinds Flamingo konzipiert wurde. Die Familie umfasst drei Generationen — das ursprüngliche Idefics, Idefics2 und Idefics3 — und diese sind nicht austauschbar: Sie nutzen unterschiedliche Basis-Sprachmodelle, in der Praxis unterschiedliche Lizenzen und sehr unterschiedliche Hardwareanforderungen. Diese Rezension behandelt die tatsächliche Geschichte, welche Version heute wirklich zu verwenden ist, die VRAM-Angaben der Modellkarten und wo Idefics nicht passt, insbesondere für ressourcenbeschränkte lokale Setups. Für ein vergleichbares offenes Vision-Language-Modell mit breiterer Tool-Unterstützung siehe PromptQuorums [LLaVA-Rezension](/de/power-local-llm/llava-review); für das Ausführen von Vision-Modellen speziell über Ollama (PromptQuorum fand am 22. Dezember 2026 keine Idefics-Seite in der Ollama-Bibliothek) siehe den [Ollama-Vision-Modelle-Leitfaden](/de/power-local-llm/ollama-vision-models-review).',
    metaDescription:
      'Idefics-Rezension: Idefics, Idefics2 und Idefics3 im Vergleich: Lizenzbedingungen, VRAM-Angaben der Modellkarten, Benchmarks und das spätere SmolVLM.',
    twitterDescription:
      'Idefics, Idefics2 und Idefics3 im Vergleich: Lizenzbedingungen je Generation, VRAM-Angaben der Idefics2-Modellkarte, von den Entwicklern berichtete Benchmarks und der Platz von SmolVLM.',
    audience:
      'Entwickler und Forscher, die offene Vision-Language-Modelle bewerten und einen Vergleich der drei Idefics-Generationen auf Basis der Modellkarten suchen, einschließlich Lizenz- und Hardware-Kompromissen, statt Marketingaussagen.',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'idefics test',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'idefics lizenz',
      'idefics vram anforderungen',
      'huggingface vision language modell',
      'idefics vs llava',
      'flamingo offene nachbildung',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics ist die Familie offener Vision-Language-Modelle des HuggingFace-M4-Teams, gebaut als offene Reproduktion von DeepMinds Flamingo.** Idefics3 (8B, August 2024) ist die neueste Generation. Seine Modellkarte nennt Apache 2.0 mit Llama-3.1-Bedingungen für das Backbone; die Idefics2-Karte nennt 18-21 GB VRAM in float16.',
    quickAnswerTop: {
      en: {
        question: 'Was ist Idefics und welche Version sollte ich tatsächlich verwenden — Idefics, Idefics2 oder Idefics3?',
        answer:
          'Idefics ist die Familie offener Vision-Language-Modelle des HuggingFace-M4-Teams; die Modellkarte des ursprünglichen Idefics beschreibt sie als offen zugängliche Reproduktion von Flamingo, einem geschlossenen visuellen Sprachmodell von Deepmind. Für die meisten Aufgaben ist Idefics3 (8B, August 2024) die neueste der drei Generationen; seine Modellkarte nennt höhere DocVQA- und MathVista-Werte als bei Idefics2. Idefics2 (8B, April 2024) passt, wenn Sie ein Mistral-7B-v0.1-Backbone ohne Llama-3.1-Bedingungen möchten. Das ursprüngliche Idefics (9B/80B, 2023) ist die älteste Generation; seine Modellkarte verweist für die LLaMA(1)-Gewichte auf eine nicht kommerzielle Forschungslizenz. PromptQuorum fand am 22. Dezember 2026 keine Idefics-Seite in der Ollama-Bibliothek.',
        bullets: [
          'Es gibt drei Generationen: Idefics (2023, 9B/80B), Idefics2 (April 2024, 8B) und Idefics3 (August 2024, 8B), laut ihren HuggingFace-Modellkarten, gelesen am 22. Dezember 2026.',
          'Idefics3 ist die neueste Generation; seine Modellkarte nennt für DocVQA 87,7 gegenüber 74,0 bei Idefics2 (von den Entwicklern berichtete Werte).',
          'Lizenz: Die Idefics2-Karte nennt Apache-2.0 (Backbone Mistral-7B-v0.1); die Idefics3-Karte nennt Apache 2.0 für die Checkpoints, und das Backbone Llama-3.1-8B-Instruct unterliegt Metas Llama-3.1-Lizenzbedingungen.',
          'Die Karte des ursprünglichen Idefics verweist für die LLaMA(1)-Gewichte auf eine nicht kommerzielle Forschungslizenz; das HuggingFace-Lizenz-Tag lautet „other“.',
          'VRAM: Die Idefics2-Modellkarte nennt 18,1-21,0 GB Spitzen-GPU-Speicher in float16 mit FlashAttention-2 und 6,0-8,9 GB mit 4-Bit-Quantisierung (Messungen auf einer H100).',
          'PromptQuorum fand keine Idefics-Seite in der Ollama-Bibliothek; die Ollama-Issues #2183 und #3677 sind offene Feature-Anfragen dafür.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Geschichte: HuggingFace M4 und die Flamingo-Nachbildung', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3: Was sich tatsächlich geändert hat', anchor: 'versions' },
      { label: 'Benchmarks: Idefics3 vs. Idefics2 (von den Entwicklern berichtet)', anchor: 'benchmarks' },
      { label: 'Lizenznuance: Es ist nicht einfach Apache-2.0', anchor: 'license' },
      { label: 'Echtes Nutzungsbeispiel: Transformers-Bibliothek', anchor: 'usage-example' },
      { label: 'VRAM- und Hardwareanforderungen', anchor: 'vram-guidance' },
      { label: 'Wofür Idefics nicht geeignet ist', anchor: 'limitations' },
      { label: 'Alternativen und Wettbewerber', anchor: 'alternatives' },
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
            text: 'Idefics ist die offene Reproduktion von DeepMinds Flamingo durch das HuggingFace-M4-Team; die neueste Generation ist Idefics3 (8B, August 2024), und Lizenzbedingungen sowie VRAM-Angaben unterscheiden sich zwischen den drei Generationen.',
          },
          {
            type: 'plain-terms',
            text: 'Idefics ist eine Familie von KI-Modellen von HuggingFace, die Bilder betrachten und Fragen dazu beantworten können, ähnlich wie LLaVA — diese Rezension erklärt, welche der drei Versionen tatsächlich zu verwenden ist, was sie an GPU-Speicher kostet und wo sie an ihre Grenzen stößt.',
          },
        ],
        items: [
          'Drei Generationen existieren: Idefics (2023), Idefics2 (April 2024), Idefics3 (August 2024) — jede ein eigenständiges Modell, kein einfaches Upgrade.',
          'Idefics3 ist die neueste Generation; seine Modellkarte nennt höhere OCR- und Dokumentwerte als bei Idefics2 (von den Entwicklern berichtet, siehe Abschnitt Benchmarks).',
          'Die Lizenz unterscheidet sich je Generation: Die Karte des ursprünglichen Idefics verweist für die LLaMA(1)-Gewichte auf eine nicht kommerzielle Forschungslizenz; die Idefics2-Karte nennt Apache-2.0; die Idefics3-Karte nennt Apache 2.0, und sein Backbone Llama-3.1-8B-Instruct unterliegt den Llama-3.1-Lizenzbedingungen.',
          'VRAM: Die Idefics2-Modellkarte nennt 18-21 GB in float16 und 6-9 GB mit 4-Bit-Quantisierung; die README von LLaVA nennt unter 8 GB für LLaVA-1.5-7B in 4-Bit.',
          'PromptQuorum fand keine Idefics-Seite in der Ollama-Bibliothek; die Ollama-Issues #2183 und #3677 sind offene Feature-Anfragen. SmolVLM, ein späteres HuggingFace-Modell auf Basis von Idefics3, steht in der llama.cpp-Dokumentation.',
          'Am besten geeignet für: dokumentenlastige OCR- und Multi-Bild-Denkaufgaben mit ausreichendem GPU-Speicher, nicht für ressourcenbeschränkte oder Echtzeit-lokale Setups.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Warnung vor einem möglicherweise veralteten Projekt: Das Idefics3-Repository (das neueste Idefics-Modell) zeigt seine letzte Änderung am 2. Dezember 2024, eine Bearbeitung der Modellkarte; seine Modelldateien stammen von September 2024 oder früher. Das Projekt wird möglicherweise nicht mehr gepflegt, und HuggingFaces spätere Arbeit ist die SmolVLM-Reihe. Prüfen Sie die Modellkarten, bevor Sie sich darauf verlassen.',
          },
          {
            type: 'note',
            text: 'PromptQuorum hat am 22. Dezember 2026 die HuggingFace-Modellkarten zu idefics-80b, idefics2-8b und Idefics3-8B-Llama3, die Transformers-Dokumentation und den Issue-Tracker von Ollama gelesen. PromptQuorum hat keine eigenen Benchmarks durchgeführt; die genauen Links stehen unter Quellen.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Geschichte: HuggingFace M4 und die Flamingo-Nachbildung',
        content: [
          '**Die Modellkarte des ursprünglichen [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) beschreibt es als offen zugängliche Reproduktion von Flamingo, einem geschlossenen visuellen Sprachmodell von Deepmind.** Das HuggingFace-M4-Team veröffentlichte es 2023 in zwei Größen, 9B und 80B Parametern, und kombinierte einen Vision-Encoder mit einem LLaMA(1)-Sprachmodell-Backbone.',
          '**Das ursprüngliche Idefics hat laut seiner Modellkarte eine gemischte Lizenz.** Die Karte führt den CLIP-Vision-Encoder und die zusätzlichen Gewichte unter MIT auf und nennt für die LLaMA(1)-Gewichte Metas nicht kommerzielle Forschungslizenz, die Nutzer direkt bei Meta beantragen sollen. Wer eine kommerzielle Nutzung plant, sollte die Karte und Metas Bedingungen lesen.',
          '**Idefics2 (8B), April 2024,** ersetzte das LLaMA(1)-Backbone durch [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1) und kombinierte es mit einem [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384)-Vision-Encoder. Die [Modellkarte](https://huggingface.co/HuggingFaceM4/idefics2-8b) führt das Modell als Apache-2.0 auf, ebenso beide Ausgangsmodelle; damit entfällt die LLaMA(1)-Beschränkung des Originals. Die Karte beschreibt einen deutlichen Leistungssprung gegenüber Idefics1 bei einem zehnmal kleineren Modell.',
          '**Idefics3 (8B), August 2024,** behielt den SigLIP-Vision-Encoder bei, wechselte aber das Sprach-Backbone zu [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct). Der [technische Bericht](https://arxiv.org/abs/2408.12637) erschien am 22. August 2024 auf arXiv. Die [Modellkarte](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) nennt höhere Werte als bei Idefics2 in Benchmarks zu Dokumenten, OCR und Reasoning (siehe unten) und nennt Transformers in einer Version über 4.46.',
        ],
        faqs: [
          {
            q: 'Ist Idefics eine Nachbildung von DeepMinds Flamingo?',
            a: 'Ja. Die Modellkarte des ursprünglichen Idefics beschreibt es als offen zugängliche Reproduktion von Flamingo, einem geschlossenen visuellen Sprachmodell von Deepmind. Idefics2 und Idefics3 sind spätere Modelle des HuggingFace-M4-Teams; ihre Karten beschreiben jeweils eine eigene Architektur.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3: Was sich tatsächlich geändert hat',
        content: [
          'Die drei Generationen sind eigenständige Modelle mit unterschiedlichen Backbones, keine Versionssprünge eines einzelnen Modells. Das steht in den HuggingFace-Modellkarten, gelesen am 22. Dezember 2026.',
        ],
        itemHeadings: true,
        columns: ['Version', 'Veröffentlicht', 'Basis', 'Hinweise'],
        rows: [
          {
            'Version': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) (9B/80B)',
            'Veröffentlicht': '2023',
            'Basis': 'LLaMA(1) + eigener Vision-Encoder',
            'Hinweise': 'Nicht kommerzielle Forschungslizenz für LLaMA(1); älteste',
          },
          {
            'Version': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b) (8B)',
            'Veröffentlicht': 'April 2024',
            'Basis': 'Mistral-7B-v0.1 + SigLIP',
            'Hinweise': 'Apache-2.0 laut Karte; 10x kleiner als Idefics1',
          },
          {
            'Version': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (8B)',
            'Veröffentlicht': 'August 2024',
            'Basis': 'Llama-3.1-8B-Instruct + SigLIP',
            'Hinweise': 'Höhere DocVQA/MathVista laut Karte; Llama-3.1-Bedingungen',
          },
        ],
        note: 'PromptQuorum fand am 22. Dezember 2026 kein bestätigtes „Idefics4“: Eine HuggingFace-Suche zeigte nur ein nicht verwandtes Nutzer-Repository mit diesem Namen, und Idefics3 ist das neueste Repository der Idefics-Familie in der Organisation HuggingFaceM4. HuggingFaces spätere Modellreihe ist SmolVLM, aufgeführt in der Alternativen-Tabelle.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3 vs. Idefics2: von den Entwicklern berichtete Benchmarks',
        content: [
          'Die Idefics3-Modellkarte nennt für Idefics3-8B in allen fünf Benchmarks ihrer technischen Zusammenfassung höhere Werte als für Idefics2-8B. Die Werte stammen von den Entwicklern; PromptQuorum hat keinen dieser Benchmarks durchgeführt.',
        ],
        columns: ['Benchmark', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'Benchmark': 'MMMU (val)', 'Idefics2-8B': '45,2', 'Idefics3-8B': '46,6' },
          { 'Benchmark': 'MathVista (test)', 'Idefics2-8B': '52,2', 'Idefics3-8B': '58,4' },
          { 'Benchmark': 'MMStar (val)', 'Idefics2-8B': '49,5', 'Idefics3-8B': '55,9' },
          { 'Benchmark': 'DocVQA (test)', 'Idefics2-8B': '74,0', 'Idefics3-8B': '87,7' },
          { 'Benchmark': 'TextVQA (val)', 'Idefics2-8B': '73,0', 'Idefics3-8B': '74,9' },
        ],
        note: 'Quelle: Modellkarte Idefics3-8B-Llama3, gelesen am 22. Dezember 2026. Der größte Abstand liegt bei DocVQA (87,7 gegenüber 74,0).',
      },
      license: {
        id: 'license',
        title: 'Lizenznuance: Es ist nicht einfach Apache-2.0',
        content: [
          'Der Verzeichniseintrag von PromptQuorum für Idefics nennt „Apache 2.0“ und verweist auf das Idefics3-Repository, dessen Modellkarte sagt, die Checkpoints stünden unter Apache 2.0. Die praktische Lizenzlage unterscheidet sich je Generation.',
          '**Idefics2 ist der einfachste Fall:** Seine Modellkarte nennt Apache-2.0, und beide Ausgangsmodelle, das Sprach-Backbone Mistral-7B-v0.1 und der SigLIP-Vision-Encoder, sind ebenfalls Apache-2.0.',
          '**Bei Idefics3 kommt eine Ebene hinzu.** Seine Modellkarte sagt, die Checkpoints stünden unter Apache 2.0, und nennt Meta-Llama-3.1-8B-Instruct als Ausgangsmodell. Metas [Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) gilt für Llama-3.1-Materialien; sie enthält eine Acceptable Use Policy; lagen die monatlich aktiven Nutzer der Produkte oder Dienste des Lizenznehmers (oder seiner verbundenen Unternehmen) am Veröffentlichungsdatum von Llama 3.1 im vorangegangenen Kalendermonat über 700 Millionen, muss er bei Meta eine Lizenz anfragen; für weitergegebene Ableitungen gelten Hinweis- und Namensbedingungen (siehe Lizenztext). Wer Idefics3 kommerziell einsetzt, sollte Metas Lizenz und die Modellkarte lesen und bei Bedarf rechtlichen Rat einholen.',
          '**Das ursprüngliche Idefics ist am restriktivsten.** Seine Modellkarte sagt, die LLaMA(1)-Gewichte unterlägen einer nicht kommerziellen Lizenz mit Forschungsfokus, die bei Meta zu beantragen ist, während der CLIP-Vision-Encoder und die zusätzlichen Gewichte unter MIT stehen. Das HuggingFace-Lizenz-Tag des Repositorys lautet „other“. Lesen Sie die Karte vor jeder kommerziellen Planung.',
        ],
        faqs: [
          {
            q: 'Ist Idefics kostenlos für kommerzielle Nutzung?',
            a: 'Laut den Modellkarten hängt es von der Generation ab. Die Idefics2-Karte nennt Apache-2.0. Die Idefics3-Karte nennt Apache 2.0, und das Backbone Llama-3.1-8B-Instruct unterliegt Metas Llama 3.1 Community License, die oberhalb von 700 Millionen monatlich aktiven Nutzern eine Lizenzanfrage verlangt. Die Karte des ursprünglichen Idefics verweist für die LLaMA(1)-Gewichte auf eine nicht kommerzielle Forschungslizenz.',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: 'Echtes Nutzungsbeispiel: Transformers-Bibliothek',
        content: [
          'Idefics3 wird über Hugging Face Transformers mit `AutoModelForImageTextToText` und `AutoProcessor` geladen, wie in der [Transformers-Dokumentation zu Idefics3](https://huggingface.co/docs/transformers/en/model_doc/idefics3), gelesen am 22. Dezember 2026. Die Modellkarte nennt Transformers über 4.46 und zeigt noch die ältere Klasse `AutoModelForVision2Seq`. PromptQuorum hat diesen Code nicht ausgeführt.',
        ],
        codeBlock: `# Angepasst aus der Transformers-Dokumentation zu Idefics3; von PromptQuorum nicht ausgeführt

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'Das Beispiel folgt der Transformers-Dokumentation zu Idefics3, angepasst von PromptQuorum. Die Transformers-API ändert sich zwischen Versionen; vergleichen Sie sie mit der aktuellen Dokumentation, bevor Sie eine Integration skripten.',
        items: [
          '**Ein Ollama-Weg wurde nicht gefunden.** Idefics läuft über Transformers. Andere Laufzeitumgebungen haben eigene Unterstützung: Die [Liste unterstützter Modelle von vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) nennt `Idefics3ForConditionalGeneration`, und [mistral.rs](https://github.com/EricLBuehler/mistral.rs) hat Beispiele für Idefics 2 und Idefics 3. Siehe die FAQ.',
          '**Einstellungen zur Bildauflösung verändern den Speicherbedarf.** Die Idefics3-Karte beschreibt die Einstellung `size={"longest_edge": N*364}`, und die Idefics2-Karte beschreibt das Abschalten der Bildaufteilung als Weg, den Speicherbedarf zu senken.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM- und Hardwareanforderungen',
        content: [
          'Die Idefics2-Modellkarte nennt den auf einer H100 gemessenen Spitzen-GPU-Speicher. PromptQuorum fand auf der Idefics3-Karte keine vergleichbare Tabelle; Idefics3 hat ebenfalls 8B Parameter, die Werte können aber abweichen.',
        ],
        columns: ['Konfiguration', 'Ca. VRAM', 'Hinweise'],
        rows: [
          { 'Konfiguration': 'float16 + FlashAttention-2', 'Ca. VRAM': '18,1 / 21,0 GB', 'Hinweise': 'Ohne / mit Bildaufteilung (Idefics2-Karte)' },
          { 'Konfiguration': 'float32, ohne FlashAttention-2', 'Ca. VRAM': 'Bis 54,9 GB', 'Hinweise': 'Mit Bildaufteilung (Idefics2-Karte)' },
          { 'Konfiguration': '4-Bit (bitsandbytes) + FA2', 'Ca. VRAM': '6,0 / 8,9 GB', 'Hinweise': 'Ohne / mit Bildaufteilung (Idefics2-Karte)' },
          { 'Konfiguration': 'LLaVA-1.5-7B, 4-Bit (Vergleich)', 'Ca. VRAM': 'Unter 8 GB', 'Hinweise': 'LLaVA-README; siehe [LLaVA-Rezension](/de/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat für diese Seite keine Hardware-Benchmarks durchgeführt. Die Idefics-Zeilen stammen aus der Idefics2-Modellkarte (H100, Spitzen-GPU-Speicher), die LLaVA-Zeile aus dessen README mit 4-Bit-Quantisierung; die Zeilen sind daher nicht direkt vergleichbar. Der [Aufgabenleitfaden](https://huggingface.co/docs/transformers/main/en/tasks/idefics) von Transformers nennt für den in den Beispielen genutzten 9B-Checkpoint mindestens 20 GB GPU-Speicher ohne Quantisierung.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Wofür Idefics nicht geeignet ist',
        content: [
          'Idefics3 ist ein leistungsfähiges offenes Vision-Language-Modell, aber die falsche Wahl für folgende Situationen:',
        ],
        items: [
          '**Knappe GPU-Budgets.** Die Idefics2-Karte nennt 18-21 GB Spitze in float16 und 6-9 GB mit 4-Bit-Quantisierung. Die README von LLaVA nennt unter 8 GB für LLaVA-1.5-7B in 4-Bit, und die SmolVLM-Karte nennt 5,02 GB minimalen GPU-RAM für SmolVLM. Auf einer GPU mit 8 GB oder weniger braucht Idefics 4-Bit-Quantisierung und verliert dabei eventuell etwas Genauigkeit.',
          '**Anwendungen mit niedriger Latenz.** PromptQuorum fand auf den Idefics-Karten keine Latenzangaben. Ein Modell, das jedes Bild in mehrere Teilbilder zerlegt, leistet pro Bild mehr Rechenarbeit, und kleinere Modelle brauchen weniger Speicher (die SmolVLM-Karte nennt 3,87 GB für moondream2 und 5,02 GB für SmolVLM).',
          '**Ein Ollama- oder llama.cpp-Workflow.** PromptQuorum fand keine Idefics-Seite in der Ollama-Bibliothek, und die Ollama-Issues #2183 und #3677 sind offene Feature-Anfragen. Die Multimodal-Dokumentation von llama.cpp nennt SmolVLM, nicht Idefics. Für Modelle, die Sie heute ziehen können, siehe PromptQuorums [Leitfaden zu Ollama-Vision-Modellen](/de/power-local-llm/ollama-vision-models-review).',
          '**Eine einheitliche Lizenz für alle Versionen anzunehmen.** Prüfen Sie, welche Generation Sie einsetzen, und lesen Sie deren Modellkarte, besonders die Llama-3.1-Lizenzbedingungen hinter Idefics3.',
          '**Prompts in anderen Sprachen.** Die Modellkarten von Idefics2 und Idefics3 nennen Englisch als Sprache („Language(s) (NLP): en“). Zu anderen Sprachen machen die Karten keine Aussage; testen Sie daher Ihre eigene Sprache und Ihre Dokumente, bevor Sie sich darauf verlassen.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen und Wettbewerber',
        itemHeadings: true,
        columns: ['Tool', 'Am besten geeignet', 'Lizenz'],
        rows: [
          {
            'Tool': '[LLaVA](/de/power-local-llm/llava-review)',
            'Am besten geeignet': 'Breitere Tool-Unterstützung, auch Ollama- und llama.cpp-Paketierung; laut README unter 8 GB bei 4-Bit für 7B',
            'Lizenz': 'Apache-2.0 (Code); basismodellabhängig für Checkpoints',
          },
          {
            'Tool': '[Ollamas Vision-Modelle](/de/power-local-llm/ollama-vision-models-review)',
            'Am besten geeignet': 'Einfachste lokale Einrichtung per `ollama pull`/`ollama run`; dort am 22. Dezember 2026 keine Idefics-Seite gefunden',
            'Lizenz': 'Je nach Modell unterschiedlich',
          },
          {
            'Tool': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            'Am besten geeignet': 'Kleineres HuggingFace-Modell auf Basis von Idefics3 (laut Karte); in der llama.cpp-Dokumentation aufgeführt',
            'Lizenz': 'Apache-2.0',
          },
          {
            'Tool': '[MLC Chat](/de/power-local-llm/mlc-chat-review)',
            'Am besten geeignet': 'Chat-App auf dem Gerät; laut PromptQuorum-Rezension keine offizielle Bildunterstützung',
            'Lizenz': 'Apache-2.0',
          },
          {
            'Tool': 'Cloud-VLM-APIs (GPT-4o, Claude, Gemini Vision)',
            'Am besten geeignet': 'Keine lokale Einrichtung nötig; Prompts und Bilder gehen an den Anbieter',
            'Lizenz': 'Proprietär (kostenpflichtige API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist Idefics?',
            a: 'Idefics ist eine Familie offener Vision-Language-Modelle des HuggingFace-M4-Teams, ausdrücklich als offene Nachbildung von DeepMinds Flamingo konzipiert. Es existiert in drei Generationen: das ursprüngliche Idefics (2023, 9B/80B), Idefics2 (April 2024, 8B) und Idefics3 (August 2024, 8B).',
          },
          {
            q: 'Welche Version von Idefics sollte ich verwenden — Idefics, Idefics2 oder Idefics3?',
            a: 'Idefics3 für die meisten Aufgaben: Seine Modellkarte nennt höhere Dokument- und OCR-Werte als Idefics2. Idefics2, wenn Sie ein Mistral-7B-v0.1-Backbone ohne Llama-3.1-Bedingungen möchten. Das ursprüngliche Idefics ist das älteste, und seine Karte verweist für die LLaMA(1)-Gewichte auf eine nicht kommerzielle Forschungslizenz.',
          },
          {
            q: 'Ist Idefics vollständig quelloffen und kostenlos für kommerzielle Nutzung?',
            a: 'Laut den Modellkarten hängt es von der Generation ab. Die Idefics2-Karte nennt Apache-2.0. Die Idefics3-Karte nennt Apache 2.0, und das Backbone Llama-3.1-8B-Instruct unterliegt Metas Llama 3.1 Community License mit einer Lizenzanfrage-Klausel oberhalb von 700 Millionen monatlich aktiven Nutzern. Die Karte des ursprünglichen Idefics verweist für die LLaMA(1)-Gewichte auf eine nicht kommerzielle Forschungslizenz.',
          },
          {
            q: 'Wie viel VRAM benötigt Idefics?',
            a: 'Die Idefics2-Modellkarte nennt 18,1 GB Spitzen-GPU-Speicher in float16 mit FlashAttention-2 (21,0 GB mit Bildaufteilung) und 6,0-8,9 GB mit 4-Bit-bitsandbytes-Quantisierung, gemessen auf einer H100. PromptQuorum fand auf der Idefics3-Karte keine solche Tabelle. Die README von LLaVA nennt unter 8 GB für LLaVA-1.5-7B in 4-Bit.',
          },
          {
            q: 'Kann ich Idefics über Ollama ausführen?',
            a: 'PromptQuorum fand am 22. Dezember 2026 keine Idefics-Seite in der Ollama-Bibliothek, und die Ollama-Issues #2183 (ursprüngliches Idefics) und #3677 (Idefics2) sind offene Feature-Anfragen. Idefics läuft über Hugging Face Transformers; andere Laufzeitumgebungen stehen in der nächsten Frage.',
          },
          {
            q: 'Basiert Idefics auf DeepMinds Flamingo?',
            a: 'Ja, laut der Modellkarte des ursprünglichen Idefics, die es als offen zugängliche Reproduktion von Flamingo beschreibt, einem geschlossenen visuellen Sprachmodell von Deepmind. Idefics2 und Idefics3 sind spätere Modelle desselben HuggingFace-M4-Teams.',
          },
          {
            q: 'Kann ich Idefics3 außerhalb von Transformers ausführen?',
            a: 'Teilweise. Die Liste unterstützter Modelle von vLLM nennt Idefics3ForConditionalGeneration mit HuggingFaceM4/Idefics3-8B-Llama3, und das Projekt mistral.rs hat Beispiele für Idefics 2 und Idefics 3. Die Multimodal-Dokumentation von llama.cpp nennt SmolVLM und SmolVLM2, nicht Idefics. PromptQuorum hat keine dieser Wege ausgeführt.',
          },
          {
            q: 'Gibt es ein neueres HuggingFace-Modell als Idefics3?',
            a: 'HuggingFace veröffentlichte später SmolVLM und SmolVLM2. Die SmolVLM-Karte sagt, die Architektur basiere auf Idefics3, und die Checkpoints stünden unter Apache 2.0. PromptQuorum fand keine Aussage, dass SmolVLM Idefics ersetzt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Laut seiner Modellkarte ist Idefics3 die neueste Idefics-Generation, mit höheren Dokument- und OCR-Werten als Idefics2, und passt zu dokumentlastiger Arbeit, wenn GPU-Speicher vorhanden ist: Die Idefics2-Karte nennt 18-21 GB in float16 und 6-9 GB mit 4-Bit-Quantisierung. Das Idefics3-Repository zeigt seit September 2024 kein Modell-Update und nur eine Bearbeitung der Modellkarte am 2. Dezember 2024. Die Lizenzen unterscheiden sich je Generation: Idefics2 nennt Apache-2.0, Idefics3 kommt mit Metas Llama-3.1-Bedingungen. Wählen Sie Idefics3 für Dokumentverständnis, wenn Speicher und Lizenzbedingungen passen; Idefics2, wenn Sie ein Mistral-Backbone möchten; SmolVLM für einen kleineren Speicherbedarf; und für Ollama-basierte Workflows PromptQuorums [LLaVA-Rezension](/de/power-local-llm/llava-review) oder den [Leitfaden zu Ollama-Vision-Modellen](/de/power-local-llm/ollama-vision-models-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Modellkarte Idefics-80B](https://huggingface.co/HuggingFaceM4/idefics-80b) — Aussage zur Flamingo-Reproduktion, Lizenzstruktur, Modellgrößen.',
          '[Modellkarte Idefics2-8b](https://huggingface.co/HuggingFaceM4/idefics2-8b) — Ausgangsmodelle, Apache-2.0-Tag, Aussage zu 10x kleiner, gemessener Spitzen-GPU-Speicher.',
          '[Modellkarte Idefics3-8B-Llama3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — Ausgangsmodelle, Apache-2.0-Aussage, Benchmark-Tabelle, Sprachfeld, Transformers-Version.',
          '[Technischer Bericht zu Idefics3 auf arXiv](https://arxiv.org/abs/2408.12637) — Einreichungsdatum 22. August 2024.',
          '[Transformers-Dokumentation zu Idefics3](https://huggingface.co/docs/transformers/en/model_doc/idefics3) — aktuelles Nutzungsbeispiel.',
          '[Transformers-Aufgabenleitfaden zu Idefics](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — mindestens 20 GB GPU-Speicher für den in den Beispielen genutzten 9B-Checkpoint.',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — Bedingungen für Llama-3.1-Materialien, einschließlich der Klausel zu 700 Millionen monatlich aktiven Nutzern.',
          '[Ollama-GitHub-Issue #2183](https://github.com/ollama/ollama/issues/2183) und [Issue #3677](https://github.com/ollama/ollama/issues/3677) — offene Feature-Anfragen für Idefics und Idefics2.',
          '[vLLM: unterstützte Modelle](https://docs.vllm.ai/en/latest/models/supported_models/) und [mistral.rs](https://github.com/EricLBuehler/mistral.rs) — Laufzeit-Unterstützung außerhalb von Transformers.',
          '[Multimodal-Dokumentation von llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — nennt SmolVLM, nicht Idefics.',
          '[Modellkarte SmolVLM-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — auf Idefics3 basierende Architektur, Apache 2.0, Tabelle zum minimalen GPU-RAM.',
          '[LLaVA-Repository](https://github.com/haotian-liu/LLaVA) — 4-Bit-Speicherangabe für LLaVA-1.5-7B.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LLaVA-Rezension (2026)](/de/power-local-llm/llava-review) — ein vergleichbares offenes Vision-Language-Modell mit breiterer Tool-Unterstützung.',
          '[Ollama-Vision-Modelle (2026)](/de/power-local-llm/ollama-vision-models-review) — welche Vision-Modelle heute tatsächlich über Ollama abrufbar sind.',
          '[Lokale Vision-Modelle 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama-Multimodal-Setup](/de/power-local-llm/local-vision-models-llava-ollama-2026) — ein breiterer, aufgabenbezogener Vergleich aktueller lokaler Vision-Modelle.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Idefics-Rezension (2026): HuggingFaces offene Vision-Language-Modelle, verglichen anhand der Modellkarten',
      description:
        'Idefics-Rezension: Idefics, Idefics2 und Idefics3 im Vergleich: Lizenzbedingungen, VRAM-Angaben der Modellkarten, Benchmarks und das spätere SmolVLM.',
      url: 'https://www.promptquorum.com/de/power-local-llm/idefics-review',
      inLanguage: 'de',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Entwickler und Forscher, die offene Vision-Language-Modelle bewerten' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/de/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/de/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Idefics-Rezension (2026)', item: 'https://www.promptquorum.com/de/power-local-llm/idefics-review' },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-fr.webp',
    title: 'Avis sur Idefics : les modèles vision-langage ouverts de HuggingFace, comparés d\'après leurs fiches',
    seoTitle: 'Avis sur Idefics : Idefics vs Idefics2 vs Idefics3',
    intro:
      'Idefics est une famille de modèles vision-langage ouverts créée par l\'équipe M4 de HuggingFace, explicitement conçue comme une reproduction ouverte de Flamingo de DeepMind. La famille compte trois générations — l\'Idefics original, Idefics2 et Idefics3 — et elles ne sont pas interchangeables : elles utilisent des modèles de langage de base différents, des licences différentes en pratique, et des exigences matérielles très différentes. Cet avis couvre l\'histoire réelle, la version à utiliser réellement aujourd\'hui, les chiffres de VRAM des fiches de modèle, et les cas où Idefics ne convient pas, notamment pour les configurations locales à ressources limitées. Pour un modèle vision-langage ouvert comparable avec une prise en charge d\'outils plus large, voir l\'[avis LLaVA](/fr/power-local-llm/llava-review) de PromptQuorum ; pour exécuter des modèles de vision spécifiquement via Ollama (PromptQuorum n\'a trouvé aucune page Idefics dans la bibliothèque d\'Ollama le 22 décembre 2026), voir le [guide des modèles de vision Ollama](/fr/power-local-llm/ollama-vision-models-review).',
    metaDescription:
      'Avis Idefics : Idefics, Idefics2 et Idefics3 comparés sur les licences, la VRAM des fiches de modèle, les benchmarks et le modèle plus récent SmolVLM.',
    twitterDescription:
      'Idefics, Idefics2 et Idefics3 comparés : licence de chaque génération, VRAM de la fiche d\'Idefics2, benchmarks publiés par les développeurs et place de SmolVLM.',
    audience:
      'Développeurs et chercheurs évaluant des modèles vision-langage ouverts qui souhaitent une comparaison des trois générations d\'Idefics fondée sur les fiches de modèle, y compris les compromis de licence et de matériel, plutôt que des affirmations marketing.',
    readTime: '11 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'avis idefics',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'licence idefics',
      'idefics exigences vram',
      'modèle vision langage huggingface',
      'idefics vs llava',
      'reproduction ouverte flamingo',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics est la famille de modèles vision-langage ouverts de HuggingFace M4, une reproduction ouverte de Flamingo.** Idefics3 (août 2024) est la plus récente. Sa fiche indique Apache 2.0, avec les conditions Llama 3.1 pour le socle; celle d\'Idefics2 indique 18 à 21 Go de VRAM en float16.',
    quickAnswerTop: {
      en: {
        question: 'Qu\'est-ce qu\'Idefics et quelle version devrais-je réellement utiliser — Idefics, Idefics2 ou Idefics3 ?',
        answer:
          'Idefics est la famille de modèles vision-langage ouverts de l\'équipe HuggingFace M4; la fiche du premier Idefics la décrit comme une reproduction en accès ouvert de Flamingo, un modèle visuel de langage fermé développé par Deepmind. Pour la plupart des tâches, Idefics3 (8B, août 2024) est la plus récente des trois générations, et sa fiche indique des scores DocVQA et MathVista supérieurs à ceux d\'Idefics2. Idefics2 (8B, avril 2024) convient si vous voulez un socle Mistral-7B-v0.1 sans conditions Llama 3.1. Le premier Idefics (9B/80B, 2023) est la plus ancienne; sa fiche renvoie, pour les poids LLaMA(1), à une licence de recherche non commerciale. PromptQuorum n\'a trouvé aucune page Idefics dans la bibliothèque d\'Ollama le 22 décembre 2026.',
        bullets: [
          'Trois générations existent : Idefics (2023, 9B/80B), Idefics2 (avril 2024, 8B) et Idefics3 (août 2024, 8B), selon leurs fiches de modèle HuggingFace, lues le 22 décembre 2026.',
          'Idefics3 est la plus récente; sa fiche indique 87,7 sur DocVQA contre 74,0 pour Idefics2 (scores publiés par les développeurs).',
          'Licence : la fiche d\'Idefics2 indique Apache-2.0 (socle Mistral-7B-v0.1); celle d\'Idefics3 indique Apache 2.0 pour les checkpoints, et son socle Llama-3.1-8B-Instruct relève des conditions de licence Llama 3.1 de Meta.',
          'La fiche du premier Idefics renvoie, pour les poids LLaMA(1), à une licence de recherche non commerciale; son étiquette de licence HuggingFace est « other ».',
          'VRAM : la fiche d\'Idefics2 indique un pic de 18,1 à 21,0 Go de mémoire GPU en float16 avec FlashAttention-2 et de 6,0 à 8,9 Go avec une quantification 4 bits (mesures sur H100).',
          'PromptQuorum n\'a trouvé aucune page Idefics dans la bibliothèque d\'Ollama; les issues Ollama #2183 et #3677 sont des demandes de fonctionnalité ouvertes.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Histoire : HuggingFace M4 et la reproduction de Flamingo', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3 : ce qui a vraiment changé', anchor: 'versions' },
      { label: 'Benchmarks : Idefics3 contre Idefics2 (publiés par les développeurs)', anchor: 'benchmarks' },
      { label: 'Nuance de licence : ce n\'est pas simplement Apache-2.0', anchor: 'license' },
      { label: 'Exemple d\'utilisation réel : bibliothèque Transformers', anchor: 'usage-example' },
      { label: 'Exigences en VRAM et matériel', anchor: 'vram-guidance' },
      { label: 'Pour quoi Idefics n\'est pas adapté', anchor: 'limitations' },
      { label: 'Alternatives et concurrents', anchor: 'alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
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
            text: 'Idefics est la reproduction ouverte de Flamingo (DeepMind) par l\'équipe HuggingFace M4; sa génération la plus récente est Idefics3 (8B, août 2024), et les licences comme la VRAM diffèrent entre les trois générations.',
          },
          {
            type: 'plain-terms',
            text: 'Idefics est une famille de modèles d\'IA créés par HuggingFace capables de regarder des images et de répondre à des questions à leur sujet, comme LLaVA — cet avis explique laquelle de ses trois versions utiliser réellement, ce qu\'elle coûte en mémoire GPU, et ses limites.',
          },
        ],
        items: [
          'Trois générations existent : Idefics (2023), Idefics2 (avril 2024), Idefics3 (août 2024) — chacune un modèle distinct, pas une simple mise à jour.',
          'Idefics3 est la génération la plus récente; sa fiche indique des scores OCR et documents supérieurs à ceux d\'Idefics2 (publiés par les développeurs, voir la section benchmarks).',
          'La licence varie selon la génération : la fiche du premier Idefics renvoie à une licence de recherche non commerciale pour les poids LLaMA(1); celle d\'Idefics2 indique Apache-2.0; celle d\'Idefics3 indique Apache 2.0, et son socle Llama-3.1-8B-Instruct relève des conditions Llama 3.1.',
          'VRAM : la fiche d\'Idefics2 indique 18 à 21 Go en float16 et 6 à 9 Go avec une quantification 4 bits; le README de LLaVA indique moins de 8 Go pour LLaVA-1.5-7B en 4 bits.',
          'PromptQuorum n\'a trouvé aucune page Idefics dans la bibliothèque d\'Ollama; les issues Ollama #2183 et #3677 sont des demandes de fonctionnalité ouvertes. SmolVLM, un modèle HuggingFace plus récent basé sur Idefics3, figure dans la documentation de llama.cpp.',
          'Le mieux adapté : tâches OCR intensives en documents et raisonnement multi-images avec suffisamment de mémoire GPU, pas les configurations locales à ressources limitées ou en temps réel.',
        ],
        callouts: [
          {
            type: 'warning',
            text: "Avertissement projet possiblement abandonné : le dépôt d'Idefics3 (le modèle Idefics le plus récent) affiche sa dernière modification au 2 décembre 2024, une édition de la fiche du modèle; ses fichiers de modèle datent de septembre 2024 ou avant. Le projet n'est peut-être plus maintenu, et les travaux plus récents de HuggingFace sont la série SmolVLM. Consultez les fiches de modèle avant de vous y fier.",
          },
          {
            type: 'note',
            text: 'PromptQuorum a lu le 22 décembre 2026 les fiches de modèle HuggingFace d\'idefics-80b, d\'idefics2-8b et d\'Idefics3-8B-Llama3, la documentation de Transformers et le suivi des issues d\'Ollama. PromptQuorum n\'a mené aucun benchmark propre; les liens exacts figurent dans la section Sources.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Histoire : HuggingFace M4 et la reproduction de Flamingo',
        content: [
          '**La fiche du premier [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) le décrit comme une reproduction en accès ouvert de Flamingo, un modèle visuel de langage fermé développé par Deepmind.** L\'équipe HuggingFace M4 l\'a publié en 2023 en deux tailles, 9B et 80B paramètres, en combinant un encodeur de vision avec un socle de langage LLaMA(1).',
          '**Le premier Idefics a une licence mixte, selon sa fiche.** La fiche place l\'encodeur de vision CLIP et les poids supplémentaires sous MIT, et indique que les poids LLaMA(1) relèvent de la licence de recherche non commerciale de Meta, à demander directement à Meta. Quiconque envisage un usage commercial devrait lire la fiche et les conditions de Meta.',
          '**Idefics2 (8B), avril 2024,** a remplacé le socle LLaMA(1) par [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1) et l\'a associé à un encodeur de vision [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384). Sa [fiche](https://huggingface.co/HuggingFaceM4/idefics2-8b) indique Apache-2.0, comme pour les deux modèles parents, ce qui écarte la restriction LLaMA(1) du premier. La fiche décrit un net gain de performance par rapport à Idefics1 pour un modèle dix fois plus petit.',
          '**Idefics3 (8B), août 2024,** a conservé l\'encodeur de vision SigLIP mais changé le socle de langage pour [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct). Le [rapport technique](https://arxiv.org/abs/2408.12637) a été publié sur arXiv le 22 août 2024. Sa [fiche](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) indique des scores supérieurs à ceux d\'Idefics2 sur des benchmarks de documents, d\'OCR et de raisonnement (voir plus bas) et mentionne Transformers au-delà de la version 4.46.',
        ],
        faqs: [
          {
            q: 'Idefics est-il une reproduction de Flamingo de DeepMind ?',
            a: 'Oui. La fiche du premier Idefics le décrit comme une reproduction en accès ouvert de Flamingo, un modèle visuel de langage fermé développé par Deepmind. Idefics2 et Idefics3 sont des modèles ultérieurs de l\'équipe HuggingFace M4; leurs fiches décrivent chacune leur propre architecture.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3 : ce qui a vraiment changé',
        content: [
          'Les trois générations sont des modèles distincts, avec des socles différents, et non un seul modèle mis à jour. Voici ce que disent les fiches de modèle HuggingFace, lues le 22 décembre 2026.',
        ],
        itemHeadings: true,
        columns: ['Version', 'Sortie', 'Socle', 'Remarques'],
        rows: [
          {
            'Version': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) (9B/80B)',
            'Sortie': '2023',
            'Socle': 'LLaMA(1) + encodeur visuel maison',
            'Remarques': 'Licence de recherche non commerciale pour LLaMA(1); la plus ancienne',
          },
          {
            'Version': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b) (8B)',
            'Sortie': 'Avril 2024',
            'Socle': 'Mistral-7B-v0.1 + SigLIP',
            'Remarques': 'Apache-2.0 selon la fiche; 10 fois plus petit qu\'Idefics1',
          },
          {
            'Version': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (8B)',
            'Sortie': 'Août 2024',
            'Socle': 'Llama-3.1-8B-Instruct + SigLIP',
            'Remarques': 'DocVQA/MathVista supérieurs (fiche); conditions Llama 3.1',
          },
        ],
        note: 'PromptQuorum n\'a trouvé aucun « Idefics4 » confirmé le 22 décembre 2026 : une recherche HuggingFace n\'a montré qu\'un dépôt d\'utilisateur sans lien portant ce nom, et Idefics3 est le dépôt le plus récent de la famille Idefics dans l\'organisation HuggingFaceM4. La série plus récente de HuggingFace est SmolVLM, citée dans le tableau des alternatives.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3 contre Idefics2 : benchmarks publiés par les développeurs',
        content: [
          'La fiche d\'Idefics3 indique, pour Idefics3-8B, des scores supérieurs à ceux d\'Idefics2-8B sur les cinq benchmarks de son résumé technique. Ces scores viennent des développeurs; PromptQuorum n\'a exécuté aucun de ces benchmarks.',
        ],
        columns: ['Benchmark', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'Benchmark': 'MMMU (val)', 'Idefics2-8B': '45,2', 'Idefics3-8B': '46,6' },
          { 'Benchmark': 'MathVista (test)', 'Idefics2-8B': '52,2', 'Idefics3-8B': '58,4' },
          { 'Benchmark': 'MMStar (val)', 'Idefics2-8B': '49,5', 'Idefics3-8B': '55,9' },
          { 'Benchmark': 'DocVQA (test)', 'Idefics2-8B': '74,0', 'Idefics3-8B': '87,7' },
          { 'Benchmark': 'TextVQA (val)', 'Idefics2-8B': '73,0', 'Idefics3-8B': '74,9' },
        ],
        note: 'Source : fiche du modèle Idefics3-8B-Llama3, lue le 22 décembre 2026. L\'écart le plus grand concerne DocVQA (87,7 contre 74,0).',
      },
      license: {
        id: 'license',
        title: 'Nuance de licence : ce n\'est pas simplement Apache-2.0',
        content: [
          'La fiche d\'annuaire de PromptQuorum pour Idefics indique « Apache 2.0 » et pointe vers le dépôt d\'Idefics3, dont la fiche dit que les checkpoints sont publiés sous Apache 2.0. La situation de licence varie en pratique selon la génération.',
          '**Idefics2 est le cas le plus simple:** sa fiche indique Apache-2.0, et ses deux modèles parents, le socle de langage Mistral-7B-v0.1 et l\'encodeur de vision SigLIP, sont aussi sous Apache-2.0.',
          '**Idefics3 ajoute une couche.** Sa fiche dit que les checkpoints sont publiés sous Apache 2.0 et cite Meta-Llama-3.1-8B-Instruct comme modèle parent. La [Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) de Meta couvre les contenus Llama 3.1; elle comprend une politique d\'utilisation acceptable ; si, à la date de sortie de Llama 3.1, les utilisateurs actifs mensuels des produits ou services du licencié (ou de ses sociétés affiliées) dépassaient 700 millions le mois civil précédent, il doit demander une licence à Meta ; les dérivés distribués sont soumis à des conditions d\'attribution et de nommage (voir le texte de la licence). Quiconque déploie Idefics3 commercialement devrait lire la licence de Meta et la fiche du modèle, et demander un avis juridique si nécessaire.',
          '**Le premier Idefics est le plus restrictif.** Sa fiche dit que les poids LLaMA(1) relèvent d\'une licence non commerciale axée sur la recherche, à demander à Meta, tandis que l\'encodeur de vision CLIP et les poids supplémentaires sont sous MIT. L\'étiquette de licence HuggingFace du dépôt est « other ». Lisez la fiche avant tout projet commercial.',
        ],
        faqs: [
          {
            q: 'Idefics est-il gratuit pour un usage commercial ?',
            a: 'Cela dépend de la génération, selon les fiches de modèle. Celle d\'Idefics2 indique Apache-2.0. Celle d\'Idefics3 indique Apache 2.0, et son socle Llama-3.1-8B-Instruct relève de la Llama 3.1 Community License de Meta, qui prévoit une demande de licence au-delà de 700 millions d\'utilisateurs actifs mensuels. La fiche du premier Idefics renvoie, pour les poids LLaMA(1), à une licence de recherche non commerciale.',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: 'Exemple d\'utilisation réel : bibliothèque Transformers',
        content: [
          'Idefics3 se charge via Hugging Face Transformers avec `AutoModelForImageTextToText` et `AutoProcessor`, comme dans la [documentation Transformers d\'Idefics3](https://huggingface.co/docs/transformers/main/fr/model_doc/idefics3), lue le 22 décembre 2026. La fiche du modèle mentionne Transformers au-delà de 4.46 et montre encore l\'ancienne classe `AutoModelForVision2Seq`. PromptQuorum n\'a pas exécuté ce code.',
        ],
        codeBlock: `# Adapté de la documentation Transformers d'Idefics3; non exécuté par PromptQuorum

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'L\'exemple suit la documentation Transformers d\'Idefics3, adaptée par PromptQuorum. L\'API de Transformers change d\'une version à l\'autre; comparez-la à la documentation actuelle avant de scripter une intégration.',
        items: [
          '**Aucune voie Ollama n\'a été trouvée.** Idefics fonctionne via Transformers. D\'autres moteurs ont leur propre prise en charge : la [liste des modèles pris en charge par vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) cite `Idefics3ForConditionalGeneration`, et [mistral.rs](https://github.com/EricLBuehler/mistral.rs) propose des exemples pour Idefics 2 et Idefics 3. Voir la FAQ.',
          '**Les réglages de résolution d\'image modifient l\'usage mémoire.** La fiche d\'Idefics3 décrit le réglage `size={"longest_edge": N*364}`, et celle d\'Idefics2 décrit la désactivation du découpage d\'image comme moyen de réduire la mémoire.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'Exigences en VRAM et matériel',
        content: [
          'La fiche d\'Idefics2 indique le pic de mémoire GPU mesuré sur une H100. PromptQuorum n\'a trouvé aucun tableau équivalent sur la fiche d\'Idefics3; Idefics3 compte aussi 8B paramètres, mais ses valeurs peuvent différer.',
        ],
        columns: ['Configuration', 'VRAM approx.', 'Remarques'],
        rows: [
          { 'Configuration': 'float16 + FlashAttention-2', 'VRAM approx.': '18,1 / 21,0 Go', 'Remarques': 'Sans / avec découpage d\'image (fiche Idefics2)' },
          { 'Configuration': 'float32, sans FlashAttention-2', 'VRAM approx.': 'Jusqu\'à 54,9 Go', 'Remarques': 'Avec découpage d\'image (fiche Idefics2)' },
          { 'Configuration': '4 bits (bitsandbytes) + FA2', 'VRAM approx.': '6,0 / 8,9 Go', 'Remarques': 'Sans / avec découpage d\'image (fiche Idefics2)' },
          { 'Configuration': 'LLaVA-1.5-7B, 4 bits (comparaison)', 'VRAM approx.': 'Moins de 8 Go', 'Remarques': 'README de LLaVA; voir l\'[avis sur LLaVA](/fr/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n\'a mené aucun benchmark matériel pour cette page. Les lignes Idefics viennent de la fiche d\'Idefics2 (H100, pic de mémoire GPU) et la ligne LLaVA de son README avec quantification 4 bits; les lignes ne sont donc pas strictement comparables. Le [guide des tâches](https://huggingface.co/docs/transformers/main/en/tasks/idefics) de Transformers indique que le checkpoint 9B utilisé dans ses exemples demande au moins 20 Go de mémoire GPU sans quantification.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Pour quoi Idefics n\'est pas adapté',
        content: [
          'Idefics3 est un modèle vision-langage ouvert compétent, mais c\'est le mauvais choix dans les situations suivantes :',
        ],
        items: [
          '**Budgets GPU serrés.** La fiche d\'Idefics2 indique un pic de 18 à 21 Go en float16 et de 6 à 9 Go avec une quantification 4 bits. Le README de LLaVA indique moins de 8 Go pour LLaVA-1.5-7B en 4 bits, et la fiche de SmolVLM indique 5,02 Go de RAM GPU minimale pour SmolVLM. Sur un GPU de 8 Go ou moins, Idefics demande une quantification 4 bits et peut perdre en précision.',
          '**Usages à faible latence.** PromptQuorum n\'a trouvé aucune mesure de latence sur les fiches d\'Idefics. Un modèle qui découpe chaque image en plusieurs sous-images fait plus de calcul par image, et les modèles plus petits demandent moins de mémoire (la fiche de SmolVLM indique 3,87 Go pour moondream2 et 5,02 Go pour SmolVLM).',
          '**Un flux de travail Ollama ou llama.cpp.** PromptQuorum n\'a trouvé aucune page Idefics dans la bibliothèque d\'Ollama, et les issues Ollama #2183 et #3677 sont des demandes de fonctionnalité ouvertes. La documentation multimodale de llama.cpp cite SmolVLM, pas Idefics. Pour les modèles que vous pouvez télécharger aujourd\'hui, voir le [guide PromptQuorum des modèles de vision Ollama](/fr/power-local-llm/ollama-vision-models-review).',
          '**Supposer une licence unique pour toutes les versions.** Vérifiez quelle génération vous déployez et lisez sa fiche de modèle, surtout les conditions de licence Llama 3.1 derrière Idefics3.',
          '**Les invites dans d\'autres langues.** Les fiches d\'Idefics2 et d\'Idefics3 indiquent l\'anglais comme langue (« Language(s) (NLP): en »). Elles ne disent rien des autres langues; testez donc votre propre langue et vos documents avant de vous y fier.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives et concurrents',
        itemHeadings: true,
        columns: ['Outil', 'Meilleur usage', 'Licence'],
        rows: [
          {
            'Outil': '[LLaVA](/fr/power-local-llm/llava-review)',
            'Meilleur usage': 'Prise en charge plus large des outils, dont Ollama et llama.cpp; son README indique moins de 8 Go en 4 bits pour le 7B',
            'Licence': 'Apache-2.0 (code) ; dépend du modèle de base pour les checkpoints',
          },
          {
            'Outil': '[Modèles de vision d\'Ollama](/fr/power-local-llm/ollama-vision-models-review)',
            'Meilleur usage': 'Installation locale la plus simple via `ollama pull`/`ollama run`; aucune page Idefics trouvée le 22 décembre 2026',
            'Licence': 'Varie selon le modèle',
          },
          {
            'Outil': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            'Meilleur usage': 'Modèle HuggingFace plus petit basé sur Idefics3 (selon sa fiche); cité dans la documentation de llama.cpp',
            'Licence': 'Apache-2.0',
          },
          {
            'Outil': '[MLC Chat](/fr/power-local-llm/mlc-chat-review)',
            'Meilleur usage': 'Application de chat sur l\'appareil; l\'avis de PromptQuorum n\'indique aucune prise en charge officielle de la vision',
            'Licence': 'Apache-2.0',
          },
          {
            'Outil': 'API VLM cloud (GPT-4o, Claude, Gemini vision)',
            'Meilleur usage': 'Aucune installation locale; invites et images partent chez le fournisseur',
            'Licence': 'Propriétaire (API payante)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qu\'est-ce qu\'Idefics ?',
            a: 'Idefics est une famille de modèles vision-langage ouverts créée par l\'équipe M4 de HuggingFace, explicitement conçue comme une reproduction ouverte de Flamingo de DeepMind. Elle existe en trois générations : l\'Idefics original (2023, 9B/80B), Idefics2 (avril 2024, 8B) et Idefics3 (août 2024, 8B).',
          },
          {
            q: 'Quelle version d\'Idefics devrais-je utiliser — Idefics, Idefics2 ou Idefics3 ?',
            a: 'Idefics3 pour la plupart des tâches : sa fiche indique des scores documents et OCR supérieurs à ceux d\'Idefics2. Idefics2 si vous voulez un socle Mistral-7B-v0.1 sans conditions Llama 3.1. Le premier Idefics est le plus ancien, et sa fiche renvoie, pour les poids LLaMA(1), à une licence de recherche non commerciale.',
          },
          {
            q: 'Idefics est-il entièrement open source et gratuit pour un usage commercial ?',
            a: 'Cela dépend de la génération, selon les fiches de modèle. Celle d\'Idefics2 indique Apache-2.0. Celle d\'Idefics3 indique Apache 2.0, et son socle Llama-3.1-8B-Instruct relève de la Llama 3.1 Community License de Meta, avec une clause de demande de licence au-delà de 700 millions d\'utilisateurs actifs mensuels. La fiche du premier Idefics renvoie, pour les poids LLaMA(1), à une licence de recherche non commerciale.',
          },
          {
            q: 'De combien de VRAM Idefics a-t-il besoin ?',
            a: 'La fiche d\'Idefics2 indique un pic de 18,1 Go de mémoire GPU en float16 avec FlashAttention-2 (21,0 Go avec découpage d\'image) et de 6,0 à 8,9 Go avec une quantification 4 bits bitsandbytes, mesuré sur une H100. PromptQuorum n\'a trouvé aucun tableau de ce type sur la fiche d\'Idefics3. Le README de LLaVA indique moins de 8 Go pour LLaVA-1.5-7B en 4 bits.',
          },
          {
            q: 'Puis-je exécuter Idefics via Ollama ?',
            a: 'PromptQuorum n\'a trouvé aucune page Idefics dans la bibliothèque d\'Ollama le 22 décembre 2026, et les issues Ollama #2183 (premier Idefics) et #3677 (Idefics2) sont des demandes de fonctionnalité ouvertes. Idefics fonctionne via Hugging Face Transformers; voir la question suivante pour d\'autres moteurs.',
          },
          {
            q: 'Idefics est-il basé sur Flamingo de DeepMind ?',
            a: 'Oui, selon la fiche du premier Idefics, qui le décrit comme une reproduction en accès ouvert de Flamingo, un modèle visuel de langage fermé développé par Deepmind. Idefics2 et Idefics3 sont des modèles ultérieurs de la même équipe HuggingFace M4.',
          },
          {
            q: 'Puis-je exécuter Idefics3 hors de Transformers ?',
            a: 'En partie. La liste des modèles pris en charge par vLLM cite Idefics3ForConditionalGeneration avec HuggingFaceM4/Idefics3-8B-Llama3, et le projet mistral.rs propose des exemples pour Idefics 2 et Idefics 3. La documentation multimodale de llama.cpp cite SmolVLM et SmolVLM2, pas Idefics. PromptQuorum n\'a exécuté aucune de ces voies.',
          },
          {
            q: 'Existe-t-il un modèle HuggingFace plus récent qu\'Idefics3 ?',
            a: 'HuggingFace a publié ensuite SmolVLM et SmolVLM2. La fiche de SmolVLM dit que son architecture repose sur Idefics3 et que les checkpoints sont publiés sous Apache 2.0. PromptQuorum n\'a trouvé aucune déclaration indiquant que SmolVLM remplace Idefics.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Selon sa fiche, Idefics3 est la génération Idefics la plus récente, avec des scores documents et OCR supérieurs à ceux d\'Idefics2, et elle convient aux travaux riches en documents si la mémoire GPU est disponible : la fiche d\'Idefics2 indique 18 à 21 Go en float16 et 6 à 9 Go avec une quantification 4 bits. Le dépôt d\'Idefics3 n\'affiche aucune mise à jour de modèle depuis septembre 2024, seulement une édition de la fiche le 2 décembre 2024. Les licences varient selon la génération : Idefics2 indique Apache-2.0, tandis qu\'Idefics3 ajoute les conditions Llama 3.1 de Meta. Choisissez Idefics3 pour la compréhension de documents si mémoire et licence conviennent; Idefics2 si vous voulez un socle Mistral; SmolVLM pour une empreinte plus petite; et, pour des flux de travail avec Ollama, l\'[avis PromptQuorum sur LLaVA](/fr/power-local-llm/llava-review) ou le [guide des modèles de vision Ollama](/fr/power-local-llm/ollama-vision-models-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Fiche du modèle Idefics-80B](https://huggingface.co/HuggingFaceM4/idefics-80b) — reproduction de Flamingo, structure de licence, tailles de modèle.',
          '[Fiche du modèle Idefics2-8b](https://huggingface.co/HuggingFaceM4/idefics2-8b) — modèles parents, étiquette Apache-2.0, mention d\'un modèle dix fois plus petit, pic de mémoire GPU mesuré.',
          '[Fiche du modèle Idefics3-8B-Llama3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — modèles parents, mention Apache 2.0, tableau de benchmarks, champ de langue, version de Transformers.',
          '[Rapport technique d\'Idefics3 sur arXiv](https://arxiv.org/abs/2408.12637) — date de dépôt : 22 août 2024.',
          '[Documentation Transformers d\'Idefics3](https://huggingface.co/docs/transformers/main/fr/model_doc/idefics3) — exemple d\'utilisation actuel.',
          '[Guide des tâches Transformers pour Idefics](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — au moins 20 Go de mémoire GPU pour le checkpoint 9B de ses exemples.',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — conditions des contenus Llama 3.1, dont la clause des 700 millions d\'utilisateurs actifs mensuels.',
          '[Issue GitHub Ollama #2183](https://github.com/ollama/ollama/issues/2183) et [issue #3677](https://github.com/ollama/ollama/issues/3677) — demandes de fonctionnalité ouvertes pour Idefics et Idefics2.',
          '[Modèles pris en charge par vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) et [mistral.rs](https://github.com/EricLBuehler/mistral.rs) — prise en charge hors Transformers.',
          '[Documentation multimodale de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — cite SmolVLM, pas Idefics.',
          '[Fiche du modèle SmolVLM-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — architecture basée sur Idefics3, Apache 2.0, tableau de RAM GPU minimale.',
          '[Dépôt LLaVA](https://github.com/haotian-liu/LLaVA) — chiffre mémoire 4 bits pour LLaVA-1.5-7B.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis LLaVA (2026)](/fr/power-local-llm/llava-review) — un modèle vision-langage ouvert comparable avec un support d\'outils plus large.',
          '[Modèles de vision Ollama (2026)](/fr/power-local-llm/ollama-vision-models-review) — quels modèles de vision sont réellement téléchargeables via Ollama aujourd\'hui.',
          '[Modèles de vision locaux 2026 : LLaVA, Llama 3.2 Vision, Qwen3-VL & configuration multimodale Ollama](/fr/power-local-llm/local-vision-models-llava-ollama-2026) — une comparaison plus large, tâche par tâche, des modèles de vision locaux actuels.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Avis sur Idefics (2026) : les modèles vision-langage ouverts de HuggingFace, comparés d\'après leurs fiches',
      description:
        'Avis Idefics : Idefics, Idefics2 et Idefics3 comparés sur les licences, la VRAM des fiches de modèle, les benchmarks et le modèle plus récent SmolVLM.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/idefics-review',
      inLanguage: 'fr',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Développeurs et chercheurs évaluant des modèles vision-langage ouverts' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/fr/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/fr/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Avis sur Idefics (2026)', item: 'https://www.promptquorum.com/fr/power-local-llm/idefics-review' },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-es.webp',
    title: 'Análisis de Idefics: los modelos de visión-lenguaje abiertos de HuggingFace, comparados a partir de sus fichas',
    seoTitle: 'Análisis de Idefics: Idefics vs Idefics2 vs Idefics3',
    intro:
      'Idefics es una familia de modelos de visión-lenguaje abiertos creada por el equipo M4 de HuggingFace, diseñada explícitamente como una reproducción abierta de Flamingo de DeepMind. La familia tiene tres generaciones — el Idefics original, Idefics2 e Idefics3 — y no son intercambiables: usan modelos de lenguaje base distintos, licencias distintas en la práctica y requisitos de hardware muy diferentes. Este análisis cubre la historia real, qué versión usar realmente hoy, las cifras de VRAM de las fichas de modelo y dónde Idefics no encaja bien, especialmente en configuraciones locales con recursos limitados. Para un modelo de visión-lenguaje abierto comparable con un soporte de herramientas más amplio, consulta el [análisis de LLaVA](/es/power-local-llm/llava-review) de PromptQuorum; para ejecutar modelos de visión específicamente mediante Ollama (PromptQuorum no encontró ninguna página de Idefics en la biblioteca de Ollama el 22 de diciembre de 2026), consulta la [guía de modelos de visión de Ollama](/es/power-local-llm/ollama-vision-models-review).',
    metaDescription:
      'Análisis de Idefics: Idefics, Idefics2 e Idefics3 comparados en licencias, VRAM de las fichas de modelo, benchmarks y SmolVLM, un modelo posterior.',
    twitterDescription:
      'Idefics, Idefics2 e Idefics3 comparados: licencia de cada generación, VRAM de la ficha de Idefics2, benchmarks publicados por los desarrolladores y el lugar de SmolVLM.',
    audience:
      'Desarrolladores e investigadores que evalúan modelos de visión-lenguaje abiertos y buscan una comparación de las tres generaciones de Idefics basada en las fichas de modelo, incluidos los compromisos de licencia y hardware, en lugar de afirmaciones de marketing.',
    readTime: '11 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'análisis idefics',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'licencia idefics',
      'requisitos vram idefics',
      'modelo visión lenguaje huggingface',
      'idefics vs llava',
      'reproducción abierta flamingo',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics es la familia de modelos de visión-lenguaje abiertos de HuggingFace M4, reproducción abierta de Flamingo.** Idefics3 (agosto de 2024) es la más reciente. Su ficha indica Apache 2.0, con condiciones de Llama 3.1 para el backbone; la de Idefics2 indica 18-21 GB de VRAM en float16.',
    quickAnswerTop: {
      en: {
        question: '¿Qué es Idefics y qué versión debería usar realmente — Idefics, Idefics2 o Idefics3?',
        answer:
          'Idefics es la familia de modelos de visión-lenguaje abiertos del equipo HuggingFace M4; la ficha del Idefics original la describe como una reproducción de acceso abierto de Flamingo, un modelo visual de lenguaje cerrado desarrollado por Deepmind. Para la mayoría de las tareas, Idefics3 (8B, agosto de 2024) es la más reciente de las tres generaciones, y su ficha indica puntuaciones de DocVQA y MathVista superiores a las de Idefics2. Idefics2 (8B, abril de 2024) encaja si quieres un backbone Mistral-7B-v0.1 sin condiciones de Llama 3.1. El Idefics original (9B/80B, 2023) es la más antigua; su ficha remite, para los pesos de LLaMA(1), a una licencia de investigación no comercial. PromptQuorum no encontró ninguna página de Idefics en la biblioteca de Ollama el 22 de diciembre de 2026.',
        bullets: [
          'Existen tres generaciones: Idefics (2023, 9B/80B), Idefics2 (abril de 2024, 8B) e Idefics3 (agosto de 2024, 8B), según sus fichas de modelo de HuggingFace, leídas el 22 de diciembre de 2026.',
          'Idefics3 es la más reciente; su ficha indica 87,7 en DocVQA frente a 74,0 de Idefics2 (puntuaciones publicadas por los desarrolladores).',
          'Licencia: la ficha de Idefics2 indica Apache-2.0 (backbone Mistral-7B-v0.1); la de Idefics3 indica Apache 2.0 para los checkpoints, y su backbone Llama-3.1-8B-Instruct tiene las condiciones de licencia de Llama 3.1 de Meta.',
          'La ficha del Idefics original remite, para los pesos de LLaMA(1), a una licencia de investigación no comercial; su etiqueta de licencia en HuggingFace es «other».',
          'VRAM: la ficha de Idefics2 indica un pico de 18,1-21,0 GB de memoria de GPU en float16 con FlashAttention-2 y de 6,0-8,9 GB con cuantización de 4 bits (mediciones en una H100).',
          'PromptQuorum no encontró ninguna página de Idefics en la biblioteca de Ollama; los issues #2183 y #3677 de Ollama son solicitudes de función abiertas.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Historia: HuggingFace M4 y la reproducción de Flamingo', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3: qué cambió realmente', anchor: 'versions' },
      { label: 'Benchmarks: Idefics3 frente a Idefics2 (publicados por los desarrolladores)', anchor: 'benchmarks' },
      { label: 'Matiz de licencia: no es simplemente Apache-2.0', anchor: 'license' },
      { label: 'Ejemplo de uso real: biblioteca Transformers', anchor: 'usage-example' },
      { label: 'Requisitos de VRAM y hardware', anchor: 'vram-guidance' },
      { label: 'Para qué no es bueno Idefics', anchor: 'limitations' },
      { label: 'Alternativas y competidores', anchor: 'alternatives' },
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
            text: 'Idefics es la reproducción abierta de Flamingo (DeepMind) del equipo HuggingFace M4; su generación más reciente es Idefics3 (8B, agosto de 2024), y las licencias y la VRAM difieren entre las tres generaciones.',
          },
          {
            type: 'plain-terms',
            text: 'Idefics es una familia de modelos de IA creados por HuggingFace que pueden mirar imágenes y responder preguntas sobre ellas, similar a LLaVA — este análisis explica cuál de sus tres versiones usar realmente, cuánto cuesta en memoria de GPU y dónde se queda corto.',
          },
        ],
        items: [
          'Existen tres generaciones: Idefics (2023), Idefics2 (abril de 2024), Idefics3 (agosto de 2024) — cada una un modelo distinto, no una simple actualización.',
          'Idefics3 es la generación más reciente; su ficha indica puntuaciones de OCR y documentos superiores a las de Idefics2 (publicadas por los desarrolladores, ver la sección de benchmarks).',
          'La licencia cambia según la generación: la ficha del Idefics original remite a una licencia de investigación no comercial para los pesos de LLaMA(1); la de Idefics2 indica Apache-2.0; la de Idefics3 indica Apache 2.0, y su backbone Llama-3.1-8B-Instruct tiene las condiciones de Llama 3.1.',
          'VRAM: la ficha de Idefics2 indica 18-21 GB en float16 y 6-9 GB con cuantización de 4 bits; el README de LLaVA indica menos de 8 GB para LLaVA-1.5-7B en 4 bits.',
          'PromptQuorum no encontró ninguna página de Idefics en la biblioteca de Ollama; los issues #2183 y #3677 de Ollama son solicitudes de función abiertas. SmolVLM, un modelo posterior de HuggingFace basado en Idefics3, aparece en la documentación de llama.cpp.',
          'Mejor uso: tareas intensivas en OCR de documentos y razonamiento multi-imagen con memoria de GPU suficiente, no configuraciones locales con recursos limitados o en tiempo real.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Aviso de proyecto posiblemente abandonado: el repositorio de Idefics3 (el modelo Idefics más reciente) muestra su último cambio el 2 de diciembre de 2024, una edición de la ficha del modelo; sus archivos de modelo datan de septiembre de 2024 o antes. Puede que el proyecto ya no se mantenga, y el trabajo posterior de HuggingFace es la serie SmolVLM. Revisa las fichas de modelo antes de depender de él.',
          },
          {
            type: 'note',
            text: 'PromptQuorum leyó el 22 de diciembre de 2026 las fichas de modelo de HuggingFace de idefics-80b, idefics2-8b e Idefics3-8B-Llama3, la documentación de Transformers y el rastreador de issues de Ollama. PromptQuorum no realizó benchmarks propios; los enlaces exactos están en Fuentes.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'Historia: HuggingFace M4 y la reproducción de Flamingo',
        content: [
          '**La ficha del [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) original lo describe como una reproducción de acceso abierto de Flamingo, un modelo visual de lenguaje cerrado desarrollado por Deepmind.** El equipo HuggingFace M4 lo publicó en 2023 en dos tamaños, 9B y 80B parámetros, combinando un codificador de visión con un backbone de lenguaje LLaMA(1).',
          '**El Idefics original tiene una licencia mixta, según su ficha.** La ficha sitúa el codificador de visión CLIP y los pesos adicionales bajo MIT, e indica que los pesos de LLaMA(1) están sujetos a la licencia de investigación no comercial de Meta, que los usuarios deben solicitar directamente a Meta. Quien planee un uso comercial debería leer la ficha y las condiciones de Meta.',
          '**Idefics2 (8B), abril de 2024,** sustituyó el backbone LLaMA(1) por [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1) y lo combinó con un codificador de visión [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384). Su [ficha](https://huggingface.co/HuggingFaceM4/idefics2-8b) indica Apache-2.0, igual que los dos modelos de origen, lo que evita la restricción de LLaMA(1) del original. La ficha describe un salto significativo de rendimiento frente a Idefics1 con un modelo diez veces más pequeño.',
          '**Idefics3 (8B), agosto de 2024,** mantuvo el codificador de visión SigLIP, pero cambió el backbone de lenguaje a [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct). El [informe técnico](https://arxiv.org/abs/2408.12637) se publicó en arXiv el 22 de agosto de 2024. Su [ficha](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) indica puntuaciones superiores a las de Idefics2 en benchmarks de documentos, OCR y razonamiento (ver abajo) y menciona Transformers por encima de la versión 4.46.',
        ],
        faqs: [
          {
            q: '¿Idefics es una reproducción de Flamingo de DeepMind?',
            a: 'Sí. La ficha del Idefics original lo describe como una reproducción de acceso abierto de Flamingo, un modelo visual de lenguaje cerrado desarrollado por Deepmind. Idefics2 e Idefics3 son modelos posteriores del equipo HuggingFace M4; sus fichas describen cada una su propia arquitectura.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3: qué cambió realmente',
        content: [
          'Las tres generaciones son modelos distintos con backbones diferentes, no un único modelo con nuevas versiones. Esto es lo que dicen las fichas de modelo de HuggingFace, leídas el 22 de diciembre de 2026.',
        ],
        itemHeadings: true,
        columns: ['Versión', 'Publicado', 'Base', 'Notas'],
        rows: [
          {
            'Versión': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) (9B/80B)',
            'Publicado': '2023',
            'Base': 'LLaMA(1) + codificador de visión propio',
            'Notas': 'Licencia de investigación no comercial para LLaMA(1); la más antigua',
          },
          {
            'Versión': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b) (8B)',
            'Publicado': 'Abril de 2024',
            'Base': 'Mistral-7B-v0.1 + SigLIP',
            'Notas': 'Apache-2.0 según la ficha; 10 veces menor que Idefics1',
          },
          {
            'Versión': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (8B)',
            'Publicado': 'Agosto de 2024',
            'Base': 'Llama-3.1-8B-Instruct + SigLIP',
            'Notas': 'DocVQA/MathVista mayores (ficha); condiciones de Llama 3.1',
          },
        ],
        note: 'PromptQuorum no encontró ningún «Idefics4» confirmado el 22 de diciembre de 2026: una búsqueda en HuggingFace solo mostró un repositorio de usuario sin relación con ese nombre, e Idefics3 es el repositorio más reciente de la familia Idefics en la organización HuggingFaceM4. La serie posterior de HuggingFace es SmolVLM, incluida en la tabla de alternativas.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3 frente a Idefics2: benchmarks publicados por los desarrolladores',
        content: [
          'La ficha de Idefics3 indica para Idefics3-8B puntuaciones superiores a las de Idefics2-8B en los cinco benchmarks de su resumen técnico. Las puntuaciones son de los desarrolladores; PromptQuorum no ejecutó ninguno de estos benchmarks.',
        ],
        columns: ['Benchmark', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'Benchmark': 'MMMU (val)', 'Idefics2-8B': '45,2', 'Idefics3-8B': '46,6' },
          { 'Benchmark': 'MathVista (test)', 'Idefics2-8B': '52,2', 'Idefics3-8B': '58,4' },
          { 'Benchmark': 'MMStar (val)', 'Idefics2-8B': '49,5', 'Idefics3-8B': '55,9' },
          { 'Benchmark': 'DocVQA (test)', 'Idefics2-8B': '74,0', 'Idefics3-8B': '87,7' },
          { 'Benchmark': 'TextVQA (val)', 'Idefics2-8B': '73,0', 'Idefics3-8B': '74,9' },
        ],
        note: 'Fuente: ficha del modelo Idefics3-8B-Llama3, leída el 22 de diciembre de 2026. La mayor diferencia está en DocVQA (87,7 frente a 74,0).',
      },
      license: {
        id: 'license',
        title: 'Matiz de licencia: no es simplemente Apache-2.0',
        content: [
          'La entrada de PromptQuorum para Idefics en su directorio indica «Apache 2.0» y enlaza al repositorio de Idefics3, cuya ficha dice que los checkpoints se publican bajo Apache 2.0. En la práctica, la licencia cambia según la generación.',
          '**Idefics2 es el caso más simple:** su ficha indica Apache-2.0, y sus dos modelos de origen, el backbone de lenguaje Mistral-7B-v0.1 y el codificador de visión SigLIP, también son Apache-2.0.',
          '**Idefics3 añade una capa.** Su ficha dice que los checkpoints se publican bajo Apache 2.0 y nombra Meta-Llama-3.1-8B-Instruct como modelo de origen. La [Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) de Meta cubre los materiales de Llama 3.1; incluye una política de uso aceptable; si, en la fecha de lanzamiento de Llama 3.1, los usuarios activos mensuales de los productos o servicios del licenciatario (o de sus afiliadas) superaban los 700 millones en el mes natural anterior, debe solicitar una licencia a Meta; los derivados distribuidos tienen condiciones de atribución y denominación (consulta el texto de la licencia). Quien despliegue Idefics3 con fines comerciales debería leer la licencia de Meta y la ficha del modelo, y buscar asesoría legal si hace falta.',
          '**El Idefics original es el más restrictivo.** Su ficha dice que los pesos de LLaMA(1) están sujetos a una licencia no comercial centrada en la investigación, que debe solicitarse a Meta, mientras que el codificador de visión CLIP y los pesos adicionales son MIT. La etiqueta de licencia de HuggingFace del repositorio es «other». Lee la ficha antes de cualquier plan comercial.',
        ],
        faqs: [
          {
            q: '¿Idefics es gratuito para uso comercial?',
            a: 'Depende de la generación, según las fichas de modelo. La de Idefics2 indica Apache-2.0. La de Idefics3 indica Apache 2.0, y su backbone Llama-3.1-8B-Instruct tiene la Llama 3.1 Community License de Meta, que exige solicitar una licencia por encima de 700 millones de usuarios activos mensuales. La ficha del Idefics original remite, para los pesos de LLaMA(1), a una licencia de investigación no comercial.',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: 'Ejemplo de uso real: biblioteca Transformers',
        content: [
          'Idefics3 se carga con Hugging Face Transformers mediante `AutoModelForImageTextToText` y `AutoProcessor`, como en la [documentación de Transformers sobre Idefics3](https://huggingface.co/docs/transformers/main/es/model_doc/idefics3), leída el 22 de diciembre de 2026. La ficha del modelo menciona Transformers por encima de 4.46 y aún muestra la clase anterior `AutoModelForVision2Seq`. PromptQuorum no ejecutó este código.',
        ],
        codeBlock: `# Adaptado de la documentación de Transformers sobre Idefics3; no ejecutado por PromptQuorum

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'El ejemplo sigue la documentación de Transformers sobre Idefics3, adaptada por PromptQuorum. La API de Transformers cambia entre versiones; compárala con la documentación actual antes de crear un script de integración.',
        items: [
          '**No se encontró ninguna vía con Ollama.** Idefics funciona con Transformers. Otros entornos de ejecución tienen su propio soporte: la [lista de modelos compatibles de vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) nombra `Idefics3ForConditionalGeneration`, y [mistral.rs](https://github.com/EricLBuehler/mistral.rs) tiene ejemplos de Idefics 2 e Idefics 3. Consulta las preguntas frecuentes.',
          '**Los ajustes de resolución de imagen cambian el uso de memoria.** La ficha de Idefics3 describe el ajuste `size={"longest_edge": N*364}`, y la de Idefics2 describe desactivar la división de imágenes como forma de reducir la memoria.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'Requisitos de VRAM y hardware',
        content: [
          'La ficha de Idefics2 indica el pico de memoria de GPU medido en una H100. PromptQuorum no encontró una tabla equivalente en la ficha de Idefics3; Idefics3 también tiene 8B parámetros, pero sus valores pueden diferir.',
        ],
        columns: ['Configuración', 'VRAM aprox.', 'Notas'],
        rows: [
          { 'Configuración': 'float16 + FlashAttention-2', 'VRAM aprox.': '18,1 / 21,0 GB', 'Notas': 'Sin / con división de imagen (ficha de Idefics2)' },
          { 'Configuración': 'float32, sin FlashAttention-2', 'VRAM aprox.': 'Hasta 54,9 GB', 'Notas': 'Con división de imagen (ficha de Idefics2)' },
          { 'Configuración': '4 bits (bitsandbytes) + FA2', 'VRAM aprox.': '6,0 / 8,9 GB', 'Notas': 'Sin / con división de imagen (ficha de Idefics2)' },
          { 'Configuración': 'LLaVA-1.5-7B, 4 bits (comparación)', 'VRAM aprox.': 'Menos de 8 GB', 'Notas': 'README de LLaVA; ver el [análisis de LLaVA](/es/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ejecutó benchmarks de hardware para esta página. Las filas de Idefics proceden de la ficha de Idefics2 (H100, pico de memoria de GPU) y la fila de LLaVA de su README con cuantización de 4 bits, por lo que las filas no son comparables de forma directa. La [guía de tareas](https://huggingface.co/docs/transformers/main/en/tasks/idefics) de Transformers indica que el checkpoint de 9B de sus ejemplos necesita al menos 20 GB de memoria de GPU sin cuantizar.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para qué no es bueno Idefics',
        content: [
          'Idefics3 es un modelo de visión-lenguaje abierto competente, pero es la elección equivocada en las siguientes situaciones:',
        ],
        items: [
          '**Presupuestos de GPU ajustados.** La ficha de Idefics2 indica un pico de 18-21 GB en float16 y de 6-9 GB con cuantización de 4 bits. El README de LLaVA indica menos de 8 GB para LLaVA-1.5-7B en 4 bits, y la ficha de SmolVLM indica 5,02 GB de RAM de GPU mínima para SmolVLM. En una GPU de 8 GB o menos, Idefics necesita cuantización de 4 bits y puede perder algo de precisión.',
          '**Uso de baja latencia.** PromptQuorum no encontró cifras de latencia en las fichas de Idefics. Un modelo que divide cada imagen en varias subimágenes hace más trabajo por imagen, y los modelos más pequeños necesitan menos memoria (la ficha de SmolVLM indica 3,87 GB para moondream2 y 5,02 GB para SmolVLM).',
          '**Un flujo con Ollama o llama.cpp.** PromptQuorum no encontró ninguna página de Idefics en la biblioteca de Ollama, y los issues #2183 y #3677 de Ollama son solicitudes de función abiertas. La documentación multimodal de llama.cpp nombra SmolVLM, no Idefics. Para modelos que puedes descargar hoy, consulta la [guía de PromptQuorum sobre modelos de visión en Ollama](/es/power-local-llm/ollama-vision-models-review).',
          '**Suponer una única licencia para todas las versiones.** Comprueba qué generación despliegas y lee su ficha de modelo, sobre todo las condiciones de licencia de Llama 3.1 detrás de Idefics3.',
          '**Prompts en otros idiomas.** Las fichas de Idefics2 e Idefics3 indican el inglés como idioma («Language(s) (NLP): en»). Las fichas no dicen nada sobre otros idiomas, así que prueba tu propio idioma y tus documentos antes de depender de él.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas y competidores',
        itemHeadings: true,
        columns: ['Herramienta', 'Mejor uso', 'Licencia'],
        rows: [
          {
            'Herramienta': '[LLaVA](/es/power-local-llm/llava-review)',
            'Mejor uso': 'Soporte de herramientas más amplio, incluido el empaquetado para Ollama y llama.cpp; su README indica menos de 8 GB en 4 bits para 7B',
            'Licencia': 'Apache-2.0 (código); depende del modelo base para los checkpoints',
          },
          {
            'Herramienta': '[Modelos de visión de Ollama](/es/power-local-llm/ollama-vision-models-review)',
            'Mejor uso': 'Configuración local más simple con `ollama pull`/`ollama run`; allí no se encontró página de Idefics el 22 de diciembre de 2026',
            'Licencia': 'Varía según el modelo',
          },
          {
            'Herramienta': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            'Mejor uso': 'Modelo más pequeño de HuggingFace basado en Idefics3 (según su ficha); incluido en la documentación de llama.cpp',
            'Licencia': 'Apache-2.0',
          },
          {
            'Herramienta': '[MLC Chat](/es/power-local-llm/mlc-chat-review)',
            'Mejor uso': 'App de chat en el dispositivo; el análisis de PromptQuorum indica que no tiene soporte oficial de visión',
            'Licencia': 'Apache-2.0',
          },
          {
            'Herramienta': 'APIs de VLM en la nube (GPT-4o, Claude, visión de Gemini)',
            'Mejor uso': 'No requiere configuración local; los prompts y las imágenes van al proveedor',
            'Licencia': 'Propietaria (API de pago)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es Idefics?',
            a: 'Idefics es una familia de modelos de visión-lenguaje abiertos creada por el equipo M4 de HuggingFace, diseñada explícitamente como una reproducción abierta de Flamingo de DeepMind. Existe en tres generaciones: el Idefics original (2023, 9B/80B), Idefics2 (abril de 2024, 8B) e Idefics3 (agosto de 2024, 8B).',
          },
          {
            q: '¿Qué versión de Idefics debería usar — Idefics, Idefics2 o Idefics3?',
            a: 'Idefics3 para la mayoría de las tareas: su ficha indica puntuaciones de documentos y OCR superiores a las de Idefics2. Idefics2 si quieres un backbone Mistral-7B-v0.1 sin condiciones de Llama 3.1. El Idefics original es el más antiguo, y su ficha remite, para los pesos de LLaMA(1), a una licencia de investigación no comercial.',
          },
          {
            q: '¿Idefics es completamente de código abierto y gratuito para uso comercial?',
            a: 'Depende de la generación, según las fichas de modelo. La de Idefics2 indica Apache-2.0. La de Idefics3 indica Apache 2.0, y su backbone Llama-3.1-8B-Instruct tiene la Llama 3.1 Community License de Meta, con una cláusula de solicitud de licencia por encima de 700 millones de usuarios activos mensuales. La ficha del Idefics original remite, para los pesos de LLaMA(1), a una licencia de investigación no comercial.',
          },
          {
            q: '¿Cuánta VRAM necesita Idefics?',
            a: 'La ficha de Idefics2 indica un pico de 18,1 GB de memoria de GPU en float16 con FlashAttention-2 (21,0 GB con división de imagen) y de 6,0-8,9 GB con cuantización de 4 bits con bitsandbytes, medidos en una H100. PromptQuorum no encontró una tabla así en la ficha de Idefics3. El README de LLaVA indica menos de 8 GB para LLaVA-1.5-7B en 4 bits.',
          },
          {
            q: '¿Puedo ejecutar Idefics mediante Ollama?',
            a: 'PromptQuorum no encontró ninguna página de Idefics en la biblioteca de Ollama el 22 de diciembre de 2026, y los issues #2183 (Idefics original) y #3677 (Idefics2) de Ollama son solicitudes de función abiertas. Idefics funciona con Hugging Face Transformers; consulta la siguiente pregunta para otros entornos.',
          },
          {
            q: '¿Idefics está basado en Flamingo de DeepMind?',
            a: 'Sí, según la ficha del Idefics original, que lo describe como una reproducción de acceso abierto de Flamingo, un modelo visual de lenguaje cerrado desarrollado por Deepmind. Idefics2 e Idefics3 son modelos posteriores del mismo equipo HuggingFace M4.',
          },
          {
            q: '¿Puedo ejecutar Idefics3 fuera de Transformers?',
            a: 'En parte. La lista de modelos compatibles de vLLM nombra Idefics3ForConditionalGeneration con HuggingFaceM4/Idefics3-8B-Llama3, y el proyecto mistral.rs tiene ejemplos de Idefics 2 e Idefics 3. La documentación multimodal de llama.cpp nombra SmolVLM y SmolVLM2, no Idefics. PromptQuorum no ejecutó ninguna de estas vías.',
          },
          {
            q: '¿Hay un modelo de HuggingFace más reciente que Idefics3?',
            a: 'HuggingFace publicó después SmolVLM y SmolVLM2. La ficha de SmolVLM dice que su arquitectura se basa en Idefics3 y que los checkpoints se publican bajo Apache 2.0. PromptQuorum no encontró ninguna declaración de que SmolVLM sustituya a Idefics.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Según su ficha, Idefics3 es la generación Idefics más reciente, con puntuaciones de documentos y OCR superiores a las de Idefics2, y encaja en trabajos centrados en documentos si dispones de memoria de GPU: la ficha de Idefics2 indica 18-21 GB en float16 y 6-9 GB con cuantización de 4 bits. El repositorio de Idefics3 no muestra ninguna actualización de modelo desde septiembre de 2024, solo una edición de la ficha el 2 de diciembre de 2024. Las licencias cambian según la generación: Idefics2 indica Apache-2.0, mientras que Idefics3 añade las condiciones de Llama 3.1 de Meta. Elige Idefics3 para comprensión de documentos si la memoria y la licencia encajan; Idefics2 si quieres un backbone Mistral; SmolVLM para una huella menor; y, para flujos con Ollama, el [análisis de LLaVA de PromptQuorum](/es/power-local-llm/llava-review) o la [guía de modelos de visión en Ollama](/es/power-local-llm/ollama-vision-models-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ficha del modelo Idefics-80B](https://huggingface.co/HuggingFaceM4/idefics-80b) — reproducción de Flamingo, estructura de licencia, tamaños de modelo.',
          '[Ficha del modelo Idefics2-8b](https://huggingface.co/HuggingFaceM4/idefics2-8b) — modelos de origen, etiqueta Apache-2.0, mención de un modelo diez veces menor, pico de memoria de GPU medido.',
          '[Ficha del modelo Idefics3-8B-Llama3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — modelos de origen, mención de Apache 2.0, tabla de benchmarks, campo de idioma, versión de Transformers.',
          '[Informe técnico de Idefics3 en arXiv](https://arxiv.org/abs/2408.12637) — fecha de envío: 22 de agosto de 2024.',
          '[Documentación de Transformers sobre Idefics3](https://huggingface.co/docs/transformers/main/es/model_doc/idefics3) — ejemplo de uso actual.',
          '[Guía de tareas de Transformers para Idefics](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — al menos 20 GB de memoria de GPU para el checkpoint de 9B de sus ejemplos.',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — condiciones de los materiales de Llama 3.1, incluida la cláusula de 700 millones de usuarios activos mensuales.',
          '[Issue de GitHub de Ollama #2183](https://github.com/ollama/ollama/issues/2183) y [issue #3677](https://github.com/ollama/ollama/issues/3677) — solicitudes de función abiertas para Idefics e Idefics2.',
          '[Modelos compatibles de vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) y [mistral.rs](https://github.com/EricLBuehler/mistral.rs) — soporte fuera de Transformers.',
          '[Documentación multimodal de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — nombra SmolVLM, no Idefics.',
          '[Ficha del modelo SmolVLM-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — arquitectura basada en Idefics3, Apache 2.0, tabla de RAM de GPU mínima.',
          '[Repositorio de LLaVA](https://github.com/haotian-liu/LLaVA) — cifra de memoria en 4 bits para LLaVA-1.5-7B.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LLaVA (2026)](/es/power-local-llm/llava-review) — un modelo de visión-lenguaje abierto comparable con soporte de herramientas más amplio.',
          '[Modelos de visión de Ollama (2026)](/es/power-local-llm/ollama-vision-models-review) — qué modelos de visión son realmente descargables mediante Ollama hoy.',
          '[Modelos de visión locales 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL y configuración multimodal de Ollama](/es/power-local-llm/local-vision-models-llava-ollama-2026) — una comparación más amplia, tarea por tarea, de los modelos de visión locales actuales.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Análisis de Idefics (2026): los modelos de visión-lenguaje abiertos de HuggingFace, comparados a partir de sus fichas',
      description:
        'Análisis de Idefics: Idefics, Idefics2 e Idefics3 comparados en licencias, VRAM de las fichas de modelo, benchmarks y SmolVLM, un modelo posterior.',
      url: 'https://www.promptquorum.com/es/power-local-llm/idefics-review',
      inLanguage: 'es',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desarrolladores e investigadores que evalúan modelos de visión-lenguaje abiertos' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/es/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/es/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Análisis de Idefics (2026)', item: 'https://www.promptquorum.com/es/power-local-llm/idefics-review' },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-ja.webp',
    title: 'Idefics レビュー:HuggingFaceのオープンなビジョン言語モデルをモデルカードから比較する',
    seoTitle: 'Idefics レビュー:Idefics2/3の違い',
    intro:
      'IdeficsはHuggingFaceのM4チームが開発したオープンなビジョン言語モデルのファミリーで、DeepMindのFlamingoのオープンな再現として設計されています。このファミリーにはオリジナルのIdefics、Idefics2、Idefics3の3世代があり、互換性はありません。それぞれ異なるベース言語モデルを使い、実際のライセンスも異なり、ハードウェア要件も大きく異なります。本レビューでは、これまでの経緯、今日どのバージョンを使うべきか、VRAMの数値、そして特にリソースの限られたローカル環境でIdeficsが向いていない点を扱います。より幅広いツール対応を持つ比較対象のオープンビジョン言語モデルについてはPromptQuorumの[LLaVAレビュー](/ja/power-local-llm/llava-review)を、Ollamaでビジョンモデルを動かす方法については[Ollamaビジョンモデルガイド](/ja/power-local-llm/ollama-vision-models-review)をご覧ください(2026年12月22日にOllamaのライブラリでIdeficsのページは見つかりませんでした)。',
    metaDescription:
      'Idefics、Idefics2、Idefics3をライセンス、モデルカードのVRAM、ベンチマークで比較し、後から出たSmolVLMにも触れます。',
    twitterDescription:
      'Idefics、Idefics2、Idefics3の比較:世代ごとのライセンス、Idefics2のモデルカードに記載のVRAM、開発者が公表したベンチマーク、SmolVLMの位置づけ。',
    audience:
      'オープンなビジョン言語モデルを評価している開発者や研究者で、マーケティング上の主張ではなく、ライセンスとハードウェアのトレードオフを含むIdeficsの3世代の比較を求める方向けです。',
    readTime: '11分で読めます',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'idefics レビュー',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'idefics ライセンス',
      'idefics vram 要件',
      'huggingface ビジョン言語モデル',
      'idefics vs llava',
      'flamingo オープン再現',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**IdeficsはHuggingFace M4チームによるオープンなビジョン言語モデルのファミリーで、DeepMindのFlamingoのオープンな再現として作られました。** 最新はIdefics3(8B、2024年8月)です。モデルカードはApache 2.0とし、バックボーンにはLlama 3.1の条件が付きます。Idefics2のカードはfloat16で18~21 GBのVRAMと記載しています。',
    quickAnswerTop: {
      en: {
        question: 'Ideficsとは何ですか。Idefics、Idefics2、Idefics3のどれを使えばよいですか?',
        answer:
          'IdeficsはHuggingFace M4チームによるオープンなビジョン言語モデルのファミリーで、初代のモデルカードはDeepmindが開発したクローズドな視覚言語モデルFlamingoのオープンアクセスな再現と説明しています。多くのタスクでは、3世代のうち最新のIdefics3(8B、2024年8月)が候補になり、そのモデルカードはIdefics2よりDocVQAとMathVistaのスコアが高いと記載しています。Llama 3.1の条件なしでMistral-7B-v0.1のバックボーンを使いたい場合は、Idefics2(8B、2024年4月)が合います。初代Idefics(9B/80B、2023年)は最も古い世代で、モデルカードはLLaMA(1)の重みについて非商用の研究用ライセンスに言及しています。PromptQuorumは2026年12月22日にOllamaのライブラリでIdeficsのページを見つけられませんでした。',
        bullets: [
          '3世代あります:Idefics(2023年、9B/80B)、Idefics2(2024年4月、8B)、Idefics3(2024年8月、8B)。2026年12月22日に読み取ったHuggingFaceのモデルカードによります。',
          'Idefics3が最新です。モデルカードはDocVQAでIdefics2の74.0に対し87.7と記載しています(開発者が公表したスコア)。',
          'ライセンス:Idefics2のカードはApache-2.0(Mistral-7B-v0.1バックボーン)、Idefics3のカードはチェックポイントをApache 2.0で公開すると記載しており、バックボーンのLlama-3.1-8B-InstructにはMetaのLlama 3.1ライセンス条件が付きます。',
          '初代Ideficsのカードは、LLaMA(1)の重みについて非商用の研究用ライセンスに言及しており、HuggingFaceのライセンスタグは「other」です。',
          'VRAM:Idefics2のモデルカードは、FlashAttention-2を使うfloat16でピークGPUメモリ18.1~21.0 GB、4ビット量子化で6.0~8.9 GBと記載しています(H100での測定)。',
          'PromptQuorumはOllamaのライブラリでIdeficsのページを見つけられませんでした。Ollamaのissue #2183と#3677は未解決の機能リクエストです。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: '歴史:HuggingFace M4とFlamingoの再現', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3:実際に何が変わったか', anchor: 'versions' },
      { label: 'ベンチマーク:Idefics3とIdefics2(開発者の公表値)', anchor: 'benchmarks' },
      { label: 'ライセンスの注意点:単純なApache-2.0ではない', anchor: 'license' },
      { label: '実際の使用例:Transformersライブラリ', anchor: 'usage-example' },
      { label: 'VRAMとハードウェア要件', anchor: 'vram-guidance' },
      { label: 'Ideficsが向いていない用途', anchor: 'limitations' },
      { label: '代替ツールと競合', anchor: 'alternatives' },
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
            text: 'IdeficsはHuggingFace M4チームによるDeepMindのFlamingoのオープンな再現で、最新世代はIdefics3(8B、2024年8月)です。ライセンス条件とVRAMの数値は3世代で異なります。',
          },
          {
            type: 'plain-terms',
            text: 'IdeficsはHuggingFaceが作った、画像を見てその内容に関する質問に答えられるAIモデルのファミリーで、LLaVAに似ています。本レビューでは、3つのバージョンのどれを使うべきか、GPUメモリの必要量、向いていない点を説明します。',
          },
        ],
        items: [
          '3世代があります:Idefics(2023年)、Idefics2(2024年4月)、Idefics3(2024年8月)。それぞれ別のモデルで、単純なアップグレードではありません。',
          'Idefics3が最新世代で、モデルカードはIdefics2よりOCRと文書のスコアが高いと記載しています(開発者の公表値、ベンチマークの節を参照)。',
          'ライセンスは世代ごとに異なります。初代のカードはLLaMA(1)の重みに非商用の研究用ライセンスを挙げ、Idefics2のカードはApache-2.0、Idefics3のカードはApache 2.0とし、バックボーンのLlama-3.1-8B-InstructにはLlama 3.1のライセンス条件が付きます。',
          'VRAM:Idefics2のモデルカードはfloat16で18~21 GB、4ビット量子化で6~9 GBと記載しています。LLaVAのREADMEはLLaVA-1.5-7Bの4ビットで8 GB未満と記載しています。',
          'PromptQuorumはOllamaのライブラリでIdeficsのページを見つけられず、issue #2183と#3677は未解決の機能リクエストです。Idefics3をベースにしたHuggingFaceの後続モデルSmolVLMは、llama.cppのドキュメントに掲載されています。',
          '向いている用途:GPUメモリに余裕がある環境での、文書中心のOCRと複数画像の推論です。リソースの限られた環境やリアルタイム用途のローカル環境には向きません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '更新停止の可能性に関する警告:Idefics3のリポジトリ(Idefics系で最新)の最終変更は2024年12月2日のモデルカード編集で、モデルファイルは2024年9月かそれ以前のものです。プロジェクトはメンテナンスされていない可能性があり、HuggingFaceの後続の取り組みはSmolVLMシリーズです。利用前にモデルカードをご確認ください。',
          },
          {
            type: 'note',
            text: 'PromptQuorumは2026年12月22日に、idefics-80b、idefics2-8b、Idefics3-8B-Llama3のHuggingFaceモデルカード、Transformersのドキュメント、Ollamaのissueトラッカーを読み取りました。PromptQuorum独自のベンチマークは実施していません。正確なリンクは出典の節にあります。',
          },
        ],
      },
      history: {
        id: 'history',
        title: '歴史:HuggingFace M4とFlamingoの再現',
        content: [
          '**初代[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b)のモデルカードは、DeepMindが開発したクローズドな視覚言語モデルFlamingoのオープンアクセスな再現と説明しています。** HuggingFace M4チームが2023年に9Bと80Bの2サイズで公開し、ビジョンエンコーダーとLLaMA(1)の言語モデルバックボーンを組み合わせています。',
          '**初代Ideficsはモデルカードによると混合ライセンスです。** カードはCLIPビジョンエンコーダーと追加の重みをMITとし、LLaMA(1)の重みにはMetaの非商用研究ライセンスが適用されると記載しています。このライセンスは利用者がMetaに直接申請する必要があります。商用利用を検討する場合は、カードとMetaの条件をお読みください。',
          '**Idefics2(8B、2024年4月)**は、LLaMA(1)のバックボーンを[Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1)に置き換え、[SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384)ビジョンエンコーダーと組み合わせました。[モデルカード](https://huggingface.co/HuggingFaceM4/idefics2-8b)はApache-2.0と記載し、親モデル2つもApache-2.0であるため、初代のLLaMA(1)の制限は避けられます。カードは、10分の1の大きさのモデルでIdefics1から性能が大きく向上したと説明しています。',
          '**Idefics3(8B、2024年8月)**は、SigLIPビジョンエンコーダーを維持し、言語バックボーンを[Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct)に切り替えました。[技術レポート](https://arxiv.org/abs/2408.12637)は2024年8月22日にarXivに投稿されています。[モデルカード](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)は、文書、OCR、推論のベンチマークでIdefics2より高いスコアを記載し(下記参照)、Transformersの4.46超を挙げています。',
        ],
        faqs: [
          {
            q: 'IdeficsはDeepMindのFlamingoの再現なのですか?',
            a: 'はい。初代Ideficsのモデルカードは、DeepMindが開発したクローズドな視覚言語モデルFlamingoのオープンアクセスな再現と説明しています。Idefics2とIdefics3は同じHuggingFace M4チームの後続モデルで、それぞれのカードが独自のアーキテクチャを説明しています。',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3:実際に何が変わったか',
        content: [
          '3世代は、バージョン違いの1つのモデルではなく、バックボーンの異なる別々のモデルです。以下は、2026年12月22日に読み取ったHuggingFaceのモデルカードの記載です。',
        ],
        itemHeadings: true,
        columns: ['バージョン', 'リリース', 'ベース', '備考'],
        rows: [
          {
            'バージョン': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b)(9B/80B)',
            'リリース': '2023年',
            'ベース': 'LLaMA(1) + 独自ビジョンエンコーダー',
            '備考': 'LLaMA(1)は非商用の研究用ライセンス。最も古い',
          },
          {
            'バージョン': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b)(8B)',
            'リリース': '2024年4月',
            'ベース': 'Mistral-7B-v0.1 + SigLIP',
            '備考': 'カード上はApache-2.0。Idefics1の10分の1の大きさ',
          },
          {
            'バージョン': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)(8B)',
            'リリース': '2024年8月',
            'ベース': 'Llama-3.1-8B-Instruct + SigLIP',
            '備考': 'カード上はDocVQA/MathVistaが高い。Llama 3.1の条件あり',
          },
        ],
        note: 'PromptQuorumは2026年12月22日に「Idefics4」の存在を示す情報を見つけられませんでした。HuggingFaceで検索すると、同名の無関係なユーザーリポジトリが1件あるだけで、HuggingFaceM4組織のIdefics系リポジトリではIdefics3が最新です。HuggingFaceの後続のモデルシリーズはSmolVLMで、代替の表に載せています。',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3とIdefics2:開発者が公表したベンチマーク',
        content: [
          'Idefics3のモデルカードは、技術的な要約にある5つのベンチマークすべてで、Idefics3-8BがIdefics2-8Bより高いスコアだと記載しています。スコアは開発者によるもので、PromptQuorumはこれらのベンチマークを実行していません。',
        ],
        columns: ['ベンチマーク', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'ベンチマーク': 'MMMU (val)', 'Idefics2-8B': '45.2', 'Idefics3-8B': '46.6' },
          { 'ベンチマーク': 'MathVista (test)', 'Idefics2-8B': '52.2', 'Idefics3-8B': '58.4' },
          { 'ベンチマーク': 'MMStar (val)', 'Idefics2-8B': '49.5', 'Idefics3-8B': '55.9' },
          { 'ベンチマーク': 'DocVQA (test)', 'Idefics2-8B': '74.0', 'Idefics3-8B': '87.7' },
          { 'ベンチマーク': 'TextVQA (val)', 'Idefics2-8B': '73.0', 'Idefics3-8B': '74.9' },
        ],
        note: '出典:Idefics3-8B-Llama3のモデルカード(2026年12月22日に読み取り)。差が最も大きいのはDocVQAです(87.7対74.0)。',
      },
      license: {
        id: 'license',
        title: 'ライセンスの注意点:単純なApache-2.0ではない',
        content: [
          'PromptQuorumのディレクトリのIdefics項目は「Apache 2.0」とし、Idefics3のリポジトリにリンクしています。そのモデルカードはチェックポイントをApache 2.0で公開すると記載しています。実際のライセンス状況は世代ごとに異なります。',
          '**Idefics2は最もシンプルです。** モデルカードはApache-2.0と記載し、親モデルである言語バックボーンのMistral-7B-v0.1とSigLIPビジョンエンコーダーもApache-2.0です。',
          '**Idefics3にはもう1層あります。** モデルカードはチェックポイントをApache 2.0で公開するとし、親モデルとしてMeta-Llama-3.1-8B-Instructを挙げています。Metaの[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/)はLlama 3.1の素材に適用され、利用規定を含みます。Llama 3.1のリリース日時点で、ライセンシー(またはその関連会社)の製品・サービスの直前の暦月の月間アクティブユーザー数が7億人を超える場合は、Metaにライセンスを申請する必要があります。配布する派生物には表示と名称に関する条件もあります(ライセンス本文を参照)。Idefics3を商用で展開する場合は、Metaのライセンスとモデルカードをお読みになり、必要に応じて法律の専門家にご相談ください。',
          '**初代Ideficsは最も制限が厳しいです。** モデルカードによると、LLaMA(1)の重みには研究目的の非商用ライセンスが適用され、Metaへの申請が必要です。CLIPビジョンエンコーダーと追加の重みはMITです。リポジトリのHuggingFaceライセンスタグは「other」です。商用利用を計画する前にカードをお読みください。',
        ],
        faqs: [
          {
            q: 'Ideficsは商用利用が無料ですか?',
            a: 'モデルカードによると、世代によって異なります。Idefics2のカードはApache-2.0です。Idefics3のカードはApache 2.0とし、バックボーンのLlama-3.1-8B-InstructにはMetaのLlama 3.1 Community Licenseが適用され、月間アクティブユーザー数が7億人を超える場合にライセンス申請を求める条項があります。初代Ideficsのカードは、LLaMA(1)の重みについて非商用の研究用ライセンスに言及しています。',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: '実際の使用例:Transformersライブラリ',
        content: [
          'Idefics3は、2026年12月22日に読み取った[TransformersのIdefics3ドキュメント](https://huggingface.co/docs/transformers/main/ja/model_doc/idefics3)にあるとおり、Hugging Face Transformersの`AutoModelForImageTextToText`と`AutoProcessor`で読み込みます。モデルカードはTransformersの4.46超を挙げ、旧来の`AutoModelForVision2Seq`クラスを今も示しています。PromptQuorumはこのコードを実行していません。',
        ],
        codeBlock: `# TransformersのIdefics3ドキュメントを基に改変。PromptQuorumは未実行

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'この例はTransformersのIdefics3ドキュメントに沿ってPromptQuorumが改変したものです。TransformersのAPIはリリースごとに変わるため、連携スクリプトを書く前に最新のドキュメントと照らし合わせてください。',
        items: [
          '**Ollamaで使う方法は見つかりませんでした。** IdeficsはTransformersで動かします。ほかの実行環境にも独自の対応があり、[vLLMの対応モデル一覧](https://docs.vllm.ai/en/latest/models/supported_models/)には`Idefics3ForConditionalGeneration`が載り、[mistral.rs](https://github.com/EricLBuehler/mistral.rs)にはIdefics 2とIdefics 3の例があります。FAQもご覧ください。',
          '**画像解像度の設定でメモリ使用量が変わります。** Idefics3のカードは`size={"longest_edge": N*364}`という設定を説明し、Idefics2のカードは画像分割をオフにしてメモリを減らす方法を説明しています。',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAMとハードウェア要件',
        content: [
          'Idefics2のモデルカードには、H100で測定したピークGPUメモリが記載されています。PromptQuorumはIdefics3のカードに同様の表を見つけられませんでした。Idefics3も8Bパラメーターですが、数値は異なる可能性があります。',
        ],
        columns: ['構成', '概算VRAM', '備考'],
        rows: [
          { '構成': 'float16 + FlashAttention-2', '概算VRAM': '18.1 / 21.0 GB', '備考': '画像分割なし/あり(Idefics2のカード)' },
          { '構成': 'float32、FlashAttention-2なし', '概算VRAM': '最大54.9 GB', '備考': '画像分割あり(Idefics2のカード)' },
          { '構成': '4ビット(bitsandbytes)+ FA2', '概算VRAM': '6.0 / 8.9 GB', '備考': '画像分割なし/あり(Idefics2のカード)' },
          { '構成': 'LLaVA-1.5-7B、4ビット(比較用)', '概算VRAM': '8 GB未満', '備考': 'LLaVAのREADME。[LLaVAレビュー](/ja/power-local-llm/llava-review)参照' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはこのページのためにハードウェアのベンチマークを実施していません。Ideficsの行はIdefics2のモデルカード(H100、ピークGPUメモリ)から、LLaVAの行は4ビット量子化のREADMEから取っているため、行どうしを同じ条件で比べることはできません。Transformersの[タスクガイド](https://huggingface.co/docs/transformers/main/en/tasks/idefics)は、例で使われている9Bチェックポイントには、量子化なしで少なくとも20 GBのGPUメモリが必要と記載しています。',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ideficsが向いていない用途',
        content: [
          'Idefics3は有能なオープンビジョン言語モデルですが、次のような状況には向いていません。',
        ],
        items: [
          '**GPUの予算が厳しい場合。** Idefics2のカードはfloat16でピーク18~21 GB、4ビット量子化で6~9 GBと記載しています。LLaVAのREADMEはLLaVA-1.5-7Bの4ビットで8 GB未満、SmolVLMのカードはSmolVLMの最小GPU RAMを5.02 GBと記載しています。8 GB以下のGPUでは、Ideficsに4ビット量子化が必要で、精度がいくらか下がる可能性があります。',
          '**低遅延が必要な用途。** PromptQuorumはIdeficsのカードに遅延の数値を見つけられませんでした。画像を複数のサブ画像に分割するモデルは画像1枚あたりの処理が増え、小さいモデルはメモリが少なくて済みます(SmolVLMのカードはmoondream2を3.87 GB、SmolVLMを5.02 GBと記載)。',
          '**Ollamaやllama.cppのワークフロー。** PromptQuorumはOllamaのライブラリでIdeficsのページを見つけられず、Ollamaのissue #2183と#3677は未解決の機能リクエストです。llama.cppのマルチモーダルのドキュメントにはSmolVLMが載っていますが、Ideficsは載っていません。今すぐ取得できるモデルは、PromptQuorumの[Ollamaビジョンモデルガイド](/ja/power-local-llm/ollama-vision-models-review)をご覧ください。',
          '**全バージョンが同じライセンスだと考えること。** 展開する世代を確認し、その世代のモデルカードをお読みください。特にIdefics3の背後にあるLlama 3.1のライセンス条件が重要です。',
          '**日本語など他言語のプロンプト。** Idefics2とIdefics3のモデルカードは、言語を英語としています(「Language(s) (NLP): en」)。カードは他の言語について何も述べていないため、日本語のプロンプトや日本語の文書を使う場合は、利用前にご自身で試してください。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '代替ツールと競合',
        itemHeadings: true,
        columns: ['ツール', '最適な用途', 'ライセンス'],
        rows: [
          {
            'ツール': '[LLaVA](/ja/power-local-llm/llava-review)',
            '最適な用途': 'Ollamaやllama.cppのパッケージ化を含む、より幅広いツール対応。READMEは7Bの4ビットで8 GB未満と記載',
            'ライセンス': 'Apache-2.0(コード);チェックポイントはベースモデル依存',
          },
          {
            'ツール': '[Ollamaのビジョンモデル](/ja/power-local-llm/ollama-vision-models-review)',
            '最適な用途': '`ollama pull`/`ollama run`で最も簡単にローカル環境を用意できる。2026年12月22日にIdeficsのページは見つからず',
            'ライセンス': 'モデルにより異なる',
          },
          {
            'ツール': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            '最適な用途': 'Idefics3をベースにした、より小さいHuggingFaceのモデル(カードによる)。llama.cppのドキュメントに掲載',
            'ライセンス': 'Apache-2.0',
          },
          {
            'ツール': '[MLC Chat](/ja/power-local-llm/mlc-chat-review)',
            '最適な用途': '端末上のチャットアプリ。PromptQuorumのレビューでは公式のビジョン対応なし',
            'ライセンス': 'Apache-2.0',
          },
          {
            'ツール': 'クラウドVLM API(GPT-4o、Claude、Geminiビジョン)',
            '最適な用途': 'ローカルの準備は不要。プロンプトと画像はベンダーに送信される',
            'ライセンス': 'プロプライエタリ(有料API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ideficsとは何ですか?',
            a: 'IdeficsはHuggingFaceのM4チームによるオープンなビジョン言語モデルのファミリーで、DeepMindのFlamingoのオープンな再現として設計されました。世代は3つあります:オリジナルのIdefics(2023年、9B/80B)、Idefics2(2024年4月、8B)、Idefics3(2024年8月、8B)。',
          },
          {
            q: 'Idefics、Idefics2、Idefics3のどのバージョンを使えばよいですか?',
            a: '多くのタスクにはIdefics3です。モデルカードはIdefics2より文書とOCRのスコアが高いと記載しています。Llama 3.1の条件なしでMistral-7B-v0.1のバックボーンを使いたい場合はIdefics2です。初代Ideficsは最も古く、カードはLLaMA(1)の重みについて非商用の研究用ライセンスに言及しています。',
          },
          {
            q: 'Ideficsは完全にオープンソースで、商用利用は無料ですか?',
            a: 'モデルカードによると、世代によって異なります。Idefics2のカードはApache-2.0です。Idefics3のカードはApache 2.0とし、バックボーンのLlama-3.1-8B-InstructにはMetaのLlama 3.1 Community Licenseが適用され、月間アクティブユーザー数が7億人を超える場合にライセンス申請を求める条項があります。初代Ideficsのカードは、LLaMA(1)の重みについて非商用の研究用ライセンスに言及しています。',
          },
          {
            q: 'IdeficsにはどれくらいのVRAMが必要ですか?',
            a: 'Idefics2のモデルカードは、FlashAttention-2を使うfloat16でピークGPUメモリ18.1 GB(画像分割ありで21.0 GB)、bitsandbytesの4ビット量子化で6.0~8.9 GBと記載しています。いずれもH100での測定です。PromptQuorumはIdefics3のカードにこのような表を見つけられませんでした。LLaVAのREADMEはLLaVA-1.5-7Bの4ビットで8 GB未満と記載しています。',
          },
          {
            q: 'IdeficsをOllama経由で実行できますか?',
            a: 'PromptQuorumは2026年12月22日にOllamaのライブラリでIdeficsのページを見つけられず、Ollamaのissue #2183(初代Idefics)と#3677(Idefics2)は未解決の機能リクエストです。IdeficsはHugging Face Transformersで動かします。ほかの実行環境は次の質問をご覧ください。',
          },
          {
            q: 'IdeficsはDeepMindのFlamingoに基づいていますか?',
            a: 'はい。初代Ideficsのモデルカードは、DeepMindが開発したクローズドな視覚言語モデルFlamingoのオープンアクセスな再現と説明しています。Idefics2とIdefics3は同じHuggingFace M4チームの後続モデルです。',
          },
          {
            q: 'Idefics3をTransformers以外で動かせますか?',
            a: '一部は可能です。vLLMの対応モデル一覧にはIdefics3ForConditionalGenerationとHuggingFaceM4/Idefics3-8B-Llama3が載っており、mistral.rsプロジェクトにはIdefics 2とIdefics 3の例があります。llama.cppのマルチモーダルのドキュメントにはSmolVLMとSmolVLM2が載っていますが、Ideficsは載っていません。PromptQuorumはこれらのいずれも実行していません。',
          },
          {
            q: 'Idefics3より新しいHuggingFaceのモデルはありますか?',
            a: 'HuggingFaceはその後、SmolVLMとSmolVLM2を公開しました。SmolVLMのカードは、アーキテクチャがIdefics3をベースにしていて、チェックポイントはApache 2.0で公開されると記載しています。PromptQuorumは、SmolVLMがIdeficsに取って代わるという記載を見つけられませんでした。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'モデルカードによると、Idefics3はIdefics系で最新の世代で、Idefics2より文書とOCRのスコアが高く、GPUメモリに余裕があれば文書中心の作業に向きます。Idefics2のカードはfloat16で18~21 GB、4ビット量子化で6~9 GBと記載しています。Idefics3のリポジトリには2024年9月以降のモデル更新がなく、2024年12月2日のモデルカード編集があるだけです。ライセンスは世代ごとに異なり、Idefics2はApache-2.0、Idefics3にはMetaのLlama 3.1の条件が加わります。メモリとライセンスが合うなら文書理解にはIdefics3、Mistralバックボーンを使いたいならIdefics2、より小さい規模ならSmolVLMを選び、Ollamaを使うワークフローにはPromptQuorumの[LLaVAレビュー](/ja/power-local-llm/llava-review)か[Ollamaビジョンモデルガイド](/ja/power-local-llm/ollama-vision-models-review)をご覧ください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Idefics-80Bのモデルカード](https://huggingface.co/HuggingFaceM4/idefics-80b) — Flamingoの再現に関する記述、ライセンス構成、モデルサイズ。',
          '[Idefics2-8bのモデルカード](https://huggingface.co/HuggingFaceM4/idefics2-8b) — 親モデル、Apache-2.0タグ、10分の1の大きさという記述、測定されたピークGPUメモリ。',
          '[Idefics3-8B-Llama3のモデルカード](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — 親モデル、Apache 2.0の記述、ベンチマークの表、言語フィールド、Transformersのバージョン。',
          '[arXivのIdefics3技術レポート](https://arxiv.org/abs/2408.12637) — 投稿日は2024年8月22日。',
          '[TransformersのIdefics3ドキュメント](https://huggingface.co/docs/transformers/main/ja/model_doc/idefics3) — 現在の使用例。',
          '[TransformersのIdefics用タスクガイド](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — 例の9Bチェックポイントには少なくとも20 GBのGPUメモリ。',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — Llama 3.1の素材に関する条件(月間アクティブユーザー数7億人の条項を含む)。',
          '[OllamaのGitHub issue #2183](https://github.com/ollama/ollama/issues/2183)と[issue #3677](https://github.com/ollama/ollama/issues/3677) — IdeficsとIdefics2の未解決の機能リクエスト。',
          '[vLLMの対応モデル](https://docs.vllm.ai/en/latest/models/supported_models/)と[mistral.rs](https://github.com/EricLBuehler/mistral.rs) — Transformers以外の実行環境の対応。',
          '[llama.cppのマルチモーダルのドキュメント](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — SmolVLMを掲載、Ideficsは掲載なし。',
          '[SmolVLM-Instructのモデルカード](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — Idefics3ベースのアーキテクチャ、Apache 2.0、最小GPU RAMの表。',
          '[LLaVAリポジトリ](https://github.com/haotian-liu/LLaVA) — LLaVA-1.5-7Bの4ビットのメモリ数値。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LLaVAレビュー(2026)](/ja/power-local-llm/llava-review) — より幅広いツール対応を持つ、比較可能なオープンビジョン言語モデル。',
          '[Ollamaビジョンモデル(2026)](/ja/power-local-llm/ollama-vision-models-review) — 今日Ollama経由で実際にpull可能なビジョンモデル。',
          '[ローカルビジョンモデル2026:LLaVA、Llama 3.2 Vision、Qwen3-VL & Ollamaマルチモーダルセットアップ](/ja/power-local-llm/local-vision-models-llava-ollama-2026) — 現在のローカルビジョンモデルをタスク別に幅広く比較。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Idefics レビュー(2026):HuggingFaceのオープンなビジョン言語モデルをモデルカードから比較する',
      description:
        'Idefics、Idefics2、Idefics3をライセンス、モデルカードのVRAM、ベンチマークで比較し、後から出たSmolVLMにも触れます。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/idefics-review',
      inLanguage: 'ja',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'オープンなビジョン言語モデルを評価している開発者や研究者' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ja/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ja/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Idefics レビュー(2026)', item: 'https://www.promptquorum.com/ja/power-local-llm/idefics-review' },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-pt.webp',
    title: 'Análise do Idefics: os modelos de visão-linguagem abertos da HuggingFace, comparados a partir das fichas dos modelos',
    seoTitle: 'Análise do Idefics: Idefics vs Idefics2 vs Idefics3',
    intro:
      'O Idefics é uma família de modelos de visão-linguagem abertos criada pela equipe M4 da HuggingFace, projetada explicitamente como uma reprodução aberta do Flamingo, da DeepMind. A família tem três gerações — o Idefics original, o Idefics2 e o Idefics3 — e elas não são intercambiáveis: usam modelos de linguagem base diferentes, licenças diferentes na prática e requisitos de hardware muito diferentes. Esta análise cobre a história real, qual versão realmente usar hoje, os números de VRAM das fichas do modelo e onde o Idefics não é uma boa opção, especialmente para configurações locais com recursos limitados. Para um modelo de visão-linguagem aberto comparável com suporte de ferramentas mais amplo, veja a [análise do LLaVA](/pt/power-local-llm/llava-review) do PromptQuorum; para rodar modelos de visão especificamente pelo Ollama (O PromptQuorum não encontrou nenhuma página do Idefics na biblioteca do Ollama em 22 de dezembro de 2026), veja o [guia de modelos de visão do Ollama](/pt/power-local-llm/ollama-vision-models-review).',
    metaDescription:
      'Análise do Idefics: Idefics, Idefics2 e Idefics3 comparados em licenças, VRAM das fichas do modelo, benchmarks e SmolVLM, um modelo posterior.',
    twitterDescription:
      'Idefics, Idefics2 e Idefics3 comparados: licença de cada geração, VRAM da ficha do Idefics2, benchmarks publicados pelos desenvolvedores e o lugar do SmolVLM.',
    audience:
      'Desenvolvedores e pesquisadores avaliando modelos de visão-linguagem abertos que querem uma comparação das três gerações do Idefics com base nas fichas do modelo, incluindo trade-offs de licença e hardware, em vez de alegações de marketing.',
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'análise idefics',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'licença idefics',
      'requisitos vram idefics',
      'modelo visão linguagem huggingface',
      'idefics vs llava',
      'reprodução aberta flamingo',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics é a família de modelos de visão e linguagem abertos do HuggingFace M4, reprodução aberta do Flamingo.** O Idefics3 (agosto de 2024) é o mais recente. A ficha indica Apache 2.0, com condições do Llama 3.1 para o backbone; a do Idefics2, 18-21 GB de VRAM em float16.',
    quickAnswerTop: {
      en: {
        question: 'O que é o Idefics e qual versão devo realmente usar — Idefics, Idefics2 ou Idefics3?',
        answer:
          'O Idefics é a família de modelos de visão e linguagem abertos da equipe HuggingFace M4; a ficha do Idefics original o descreve como uma reprodução de acesso aberto do Flamingo, um modelo visual de linguagem fechado desenvolvido pela Deepmind. Para a maioria das tarefas, o Idefics3 (8B, agosto de 2024) é a mais recente das três gerações, e a ficha dele indica pontuações de DocVQA e MathVista maiores que as do Idefics2. O Idefics2 (8B, abril de 2024) serve se você quer um backbone Mistral-7B-v0.1 sem as condições do Llama 3.1. O Idefics original (9B/80B, 2023) é a geração mais antiga; a ficha dele remete, para os pesos do LLaMA(1), a uma licença de pesquisa não comercial. O PromptQuorum não encontrou nenhuma página do Idefics na biblioteca do Ollama em 22 de dezembro de 2026.',
        bullets: [
          'Existem três gerações: Idefics (2023, 9B/80B), Idefics2 (abril de 2024, 8B) e Idefics3 (agosto de 2024, 8B), segundo as fichas do modelo no HuggingFace, lidas em 22 de dezembro de 2026.',
          'O Idefics3 é o mais recente; a ficha dele indica 87,7 em DocVQA contra 74,0 do Idefics2 (pontuações publicadas pelos desenvolvedores).',
          'Licença: a ficha do Idefics2 indica Apache-2.0 (backbone Mistral-7B-v0.1); a do Idefics3 indica Apache 2.0 para os checkpoints, e o backbone Llama-3.1-8B-Instruct tem as condições de licença do Llama 3.1 da Meta.',
          'A ficha do Idefics original remete, para os pesos do LLaMA(1), a uma licença de pesquisa não comercial; a etiqueta de licença dele no HuggingFace é “other”.',
          'VRAM: a ficha do Idefics2 indica pico de 18,1-21,0 GB de memória da GPU em float16 com FlashAttention-2 e de 6,0-8,9 GB com quantização de 4 bits (medições em uma H100).',
          'O PromptQuorum não encontrou nenhuma página do Idefics na biblioteca do Ollama; as issues #2183 e #3677 do Ollama são pedidos de recurso em aberto.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Resposta Rápida', anchor: 'quick-answer' },
      { label: 'História: HuggingFace M4 e a Reprodução do Flamingo', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3: O Que Realmente Mudou', anchor: 'versions' },
      { label: 'Benchmarks: Idefics3 contra Idefics2 (publicados pelos desenvolvedores)', anchor: 'benchmarks' },
      { label: 'Nuance de Licença: Não É Simplesmente Apache-2.0', anchor: 'license' },
      { label: 'Exemplo Real de Uso: Biblioteca Transformers', anchor: 'usage-example' },
      { label: 'Requisitos de VRAM e Hardware', anchor: 'vram-guidance' },
      { label: 'Para que o Idefics Não Serve', anchor: 'limitations' },
      { label: 'Alternativas e Concorrentes', anchor: 'alternatives' },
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
            text: 'O Idefics é a reprodução aberta do Flamingo (DeepMind) pela equipe HuggingFace M4; a geração mais recente é o Idefics3 (8B, agosto de 2024), e licenças e VRAM variam entre as três gerações.',
          },
          {
            type: 'plain-terms',
            text: 'O Idefics é uma família de modelos de IA feitos pela HuggingFace que conseguem olhar para imagens e responder perguntas sobre elas, semelhante ao LLaVA — esta análise explica qual das três versões realmente usar, quanto ela custa em memória de GPU e onde ela deixa a desejar.',
          },
        ],
        items: [
          'Existem três gerações: Idefics (2023), Idefics2 (abril de 2024), Idefics3 (agosto de 2024) — cada uma um modelo distinto, não uma simples atualização.',
          'O Idefics3 é a geração mais recente; a ficha dele indica pontuações de OCR e documentos maiores que as do Idefics2 (publicadas pelos desenvolvedores, veja a seção de benchmarks).',
          'A licença varia por geração: a ficha do Idefics original remete a uma licença de pesquisa não comercial para os pesos do LLaMA(1); a do Idefics2 indica Apache-2.0; a do Idefics3 indica Apache 2.0, e o backbone Llama-3.1-8B-Instruct tem as condições do Llama 3.1.',
          'VRAM: a ficha do Idefics2 indica 18-21 GB em float16 e 6-9 GB com quantização de 4 bits; o README do LLaVA indica menos de 8 GB para o LLaVA-1.5-7B em 4 bits.',
          'O PromptQuorum não encontrou nenhuma página do Idefics na biblioteca do Ollama; as issues #2183 e #3677 do Ollama são pedidos de recurso em aberto. O SmolVLM, um modelo posterior do HuggingFace baseado no Idefics3, aparece na documentação do llama.cpp.',
          'Melhor uso: tarefas intensivas em OCR de documentos e raciocínio com múltiplas imagens, com memória de GPU suficiente, não configurações locais com recursos limitados ou em tempo real.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Aviso de projeto possivelmente abandonado: o repositório do Idefics3 (o modelo Idefics mais recente) mostra a última alteração em 2 de dezembro de 2024, uma edição da ficha do modelo; os arquivos do modelo são de setembro de 2024 ou anteriores. O projeto pode não estar mais sendo mantido, e o trabalho posterior do HuggingFace é a série SmolVLM. Confira as fichas do modelo antes de depender dele.',
          },
          {
            type: 'note',
            text: 'O PromptQuorum leu em 22 de dezembro de 2026 as fichas do modelo no HuggingFace de idefics-80b, idefics2-8b e Idefics3-8B-Llama3, a documentação do Transformers e o rastreador de issues do Ollama. O PromptQuorum não executou benchmarks próprios; os links exatos estão em Fontes.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'História: HuggingFace M4 e a Reprodução do Flamingo',
        content: [
          '**A ficha do [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) original o descreve como uma reprodução de acesso aberto do Flamingo, um modelo visual de linguagem fechado desenvolvido pela Deepmind.** A equipe HuggingFace M4 o lançou em 2023 em dois tamanhos, 9B e 80B parâmetros, combinando um codificador de visão com um backbone de linguagem LLaMA(1).',
          '**O Idefics original tem uma licença mista, segundo a ficha dele.** A ficha coloca o codificador de visão CLIP e os pesos adicionais sob MIT e diz que os pesos do LLaMA(1) estão sujeitos à licença de pesquisa não comercial da Meta, que os usuários devem solicitar diretamente à Meta. Quem planeja uso comercial deveria ler a ficha e os termos da Meta.',
          '**O Idefics2 (8B), abril de 2024,** trocou o backbone LLaMA(1) pelo [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1) e o combinou com um codificador de visão [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384). A [ficha](https://huggingface.co/HuggingFaceM4/idefics2-8b) indica Apache-2.0, assim como os dois modelos de origem, o que evita a restrição do LLaMA(1) do original. A ficha descreve um salto significativo de desempenho em relação ao Idefics1 com um modelo dez vezes menor.',
          '**O Idefics3 (8B), agosto de 2024,** manteve o codificador de visão SigLIP, mas trocou o backbone de linguagem para o [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct). O [relatório técnico](https://arxiv.org/abs/2408.12637) foi publicado no arXiv em 22 de agosto de 2024. A [ficha](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) indica pontuações maiores que as do Idefics2 em benchmarks de documentos, OCR e raciocínio (veja abaixo) e cita o Transformers acima da versão 4.46.',
        ],
        faqs: [
          {
            q: 'O Idefics é uma reprodução do Flamingo da DeepMind?',
            a: 'Sim. A ficha do Idefics original o descreve como uma reprodução de acesso aberto do Flamingo, um modelo visual de linguagem fechado desenvolvido pela Deepmind. O Idefics2 e o Idefics3 são modelos posteriores da equipe HuggingFace M4; as fichas deles descrevem, cada uma, a própria arquitetura.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3: O Que Realmente Mudou',
        content: [
          'As três gerações são modelos distintos, com backbones diferentes, e não um único modelo com novas versões. Isto é o que dizem as fichas do modelo no HuggingFace, lidas em 22 de dezembro de 2026.',
        ],
        itemHeadings: true,
        columns: ['Versão', 'Lançamento', 'Base', 'Notas'],
        rows: [
          {
            'Versão': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) (9B/80B)',
            'Lançamento': '2023',
            'Base': 'LLaMA(1) + codificador de visão próprio',
            'Notas': 'Licença de pesquisa não comercial para LLaMA(1); a mais antiga',
          },
          {
            'Versão': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b) (8B)',
            'Lançamento': 'Abril de 2024',
            'Base': 'Mistral-7B-v0.1 + SigLIP',
            'Notas': 'Apache-2.0 segundo a ficha; 10 vezes menor que o Idefics1',
          },
          {
            'Versão': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (8B)',
            'Lançamento': 'Agosto de 2024',
            'Base': 'Llama-3.1-8B-Instruct + SigLIP',
            'Notas': 'DocVQA/MathVista maiores (ficha); condições do Llama 3.1',
          },
        ],
        note: 'O PromptQuorum não encontrou nenhum “Idefics4” confirmado em 22 de dezembro de 2026: uma busca no HuggingFace mostrou só um repositório de usuário sem relação com esse nome, e o Idefics3 é o repositório mais recente da família Idefics na organização HuggingFaceM4. A série posterior do HuggingFace é o SmolVLM, citada na tabela de alternativas.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3 contra Idefics2: benchmarks publicados pelos desenvolvedores',
        content: [
          'A ficha do Idefics3 indica, para o Idefics3-8B, pontuações maiores que as do Idefics2-8B nos cinco benchmarks do resumo técnico dela. As pontuações são dos desenvolvedores; o PromptQuorum não executou nenhum desses benchmarks.',
        ],
        columns: ['Benchmark', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'Benchmark': 'MMMU (val)', 'Idefics2-8B': '45,2', 'Idefics3-8B': '46,6' },
          { 'Benchmark': 'MathVista (test)', 'Idefics2-8B': '52,2', 'Idefics3-8B': '58,4' },
          { 'Benchmark': 'MMStar (val)', 'Idefics2-8B': '49,5', 'Idefics3-8B': '55,9' },
          { 'Benchmark': 'DocVQA (test)', 'Idefics2-8B': '74,0', 'Idefics3-8B': '87,7' },
          { 'Benchmark': 'TextVQA (val)', 'Idefics2-8B': '73,0', 'Idefics3-8B': '74,9' },
        ],
        note: 'Fonte: ficha do modelo Idefics3-8B-Llama3, lida em 22 de dezembro de 2026. A maior diferença está no DocVQA (87,7 contra 74,0).',
      },
      license: {
        id: 'license',
        title: 'Nuance de Licença: Não É Simplesmente Apache-2.0',
        content: [
          'A entrada do Idefics no diretório do PromptQuorum indica “Apache 2.0” e aponta para o repositório do Idefics3, cuja ficha diz que os checkpoints são publicados sob Apache 2.0. Na prática, a situação de licença varia por geração.',
          '**O Idefics2 é o caso mais simples:** a ficha dele indica Apache-2.0, e os dois modelos de origem, o backbone de linguagem Mistral-7B-v0.1 e o codificador de visão SigLIP, também são Apache-2.0.',
          '**O Idefics3 tem uma camada a mais.** A ficha dele diz que os checkpoints são publicados sob Apache 2.0 e cita o Meta-Llama-3.1-8B-Instruct como modelo de origem. A [Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) da Meta cobre os materiais do Llama 3.1; ela inclui uma política de uso aceitável; se, na data de lançamento do Llama 3.1, os usuários ativos mensais dos produtos ou serviços do licenciado (ou de suas afiliadas) superavam 700 milhões no mês civil anterior, ele deve solicitar uma licença à Meta; derivados distribuídos têm condições de atribuição e nomenclatura (veja o texto da licença). Quem implanta o Idefics3 comercialmente deveria ler a licença da Meta e a ficha do modelo, e buscar orientação jurídica quando necessário.',
          '**O Idefics original é o mais restritivo.** A ficha dele diz que os pesos do LLaMA(1) estão sujeitos a uma licença não comercial voltada à pesquisa, a ser solicitada à Meta, enquanto o codificador de visão CLIP e os pesos adicionais são MIT. A etiqueta de licença do repositório no HuggingFace é “other”. Leia a ficha antes de qualquer plano comercial.',
        ],
        faqs: [
          {
            q: 'O Idefics é gratuito para uso comercial?',
            a: 'Depende da geração, segundo as fichas do modelo. A do Idefics2 indica Apache-2.0. A do Idefics3 indica Apache 2.0, e o backbone Llama-3.1-8B-Instruct tem a Llama 3.1 Community License da Meta, que exige solicitar uma licença acima de 700 milhões de usuários ativos mensais. A ficha do Idefics original remete, para os pesos do LLaMA(1), a uma licença de pesquisa não comercial.',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: 'Exemplo Real de Uso: Biblioteca Transformers',
        content: [
          'O Idefics3 é carregado com o Hugging Face Transformers usando `AutoModelForImageTextToText` e `AutoProcessor`, como na [documentação do Transformers sobre o Idefics3](https://huggingface.co/docs/transformers/main/pt/model_doc/idefics3), lida em 22 de dezembro de 2026. A ficha do modelo cita o Transformers acima da 4.46 e ainda mostra a classe anterior `AutoModelForVision2Seq`. O PromptQuorum não executou este código.',
        ],
        codeBlock: `# Adaptado da documentação do Transformers sobre o Idefics3; não executado pelo PromptQuorum

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'O exemplo segue a documentação do Transformers sobre o Idefics3, adaptada pelo PromptQuorum. A API do Transformers muda entre versões; compare com a documentação atual antes de criar um script de integração.',
        items: [
          '**Nenhum caminho com Ollama foi encontrado.** O Idefics roda com o Transformers. Outros ambientes de execução têm suporte próprio: a [lista de modelos compatíveis do vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) cita `Idefics3ForConditionalGeneration`, e o [mistral.rs](https://github.com/EricLBuehler/mistral.rs) tem exemplos do Idefics 2 e do Idefics 3. Veja o FAQ.',
          '**Ajustes de resolução de imagem mudam o uso de memória.** A ficha do Idefics3 descreve o ajuste `size={"longest_edge": N*364}`, e a do Idefics2 descreve desativar a divisão de imagens como forma de reduzir a memória.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'Requisitos de VRAM e Hardware',
        content: [
          'A ficha do Idefics2 indica o pico de memória da GPU medido em uma H100. O PromptQuorum não encontrou tabela equivalente na ficha do Idefics3; o Idefics3 também tem 8B parâmetros, mas os valores podem diferir.',
        ],
        columns: ['Configuração', 'VRAM aprox.', 'Notas'],
        rows: [
          { 'Configuração': 'float16 + FlashAttention-2', 'VRAM aprox.': '18,1 / 21,0 GB', 'Notas': 'Sem / com divisão de imagem (ficha do Idefics2)' },
          { 'Configuração': 'float32, sem FlashAttention-2', 'VRAM aprox.': 'Até 54,9 GB', 'Notas': 'Com divisão de imagem (ficha do Idefics2)' },
          { 'Configuração': '4 bits (bitsandbytes) + FA2', 'VRAM aprox.': '6,0 / 8,9 GB', 'Notas': 'Sem / com divisão de imagem (ficha do Idefics2)' },
          { 'Configuração': 'LLaVA-1.5-7B, 4 bits (comparação)', 'VRAM aprox.': 'Menos de 8 GB', 'Notas': 'README do LLaVA; veja a [análise do LLaVA](/pt/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não executou benchmarks de hardware para esta página. As linhas do Idefics vêm da ficha do Idefics2 (H100, pico de memória da GPU) e a linha do LLaVA vem do README dele com quantização de 4 bits; por isso as linhas não são diretamente comparáveis. O [guia de tarefas](https://huggingface.co/docs/transformers/main/en/tasks/idefics) do Transformers diz que o checkpoint de 9B usado nos exemplos precisa de pelo menos 20 GB de memória da GPU sem quantização.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Para que o Idefics Não Serve',
        content: [
          'O Idefics3 é um modelo de visão-linguagem aberto competente, mas é a escolha errada nas seguintes situações:',
        ],
        items: [
          '**Orçamentos de GPU apertados.** A ficha do Idefics2 indica pico de 18-21 GB em float16 e de 6-9 GB com quantização de 4 bits. O README do LLaVA indica menos de 8 GB para o LLaVA-1.5-7B em 4 bits, e a ficha do SmolVLM indica 5,02 GB de RAM de GPU mínima para o SmolVLM. Em uma GPU de 8 GB ou menos, o Idefics precisa de quantização de 4 bits e pode perder um pouco de precisão.',
          '**Uso de baixa latência.** O PromptQuorum não encontrou números de latência nas fichas do Idefics. Um modelo que divide cada imagem em várias subimagens faz mais trabalho por imagem, e modelos menores precisam de menos memória (a ficha do SmolVLM indica 3,87 GB para o moondream2 e 5,02 GB para o SmolVLM).',
          '**Um fluxo com Ollama ou llama.cpp.** O PromptQuorum não encontrou nenhuma página do Idefics na biblioteca do Ollama, e as issues #2183 e #3677 do Ollama são pedidos de recurso em aberto. A documentação multimodal do llama.cpp cita o SmolVLM, não o Idefics. Para modelos que você pode baixar hoje, veja o [guia do PromptQuorum sobre modelos de visão no Ollama](/pt/power-local-llm/ollama-vision-models-review).',
          '**Supor uma única licença para todas as versões.** Confira qual geração você implanta e leia a ficha do modelo dela, principalmente as condições de licença do Llama 3.1 por trás do Idefics3.',
          '**Prompts em outros idiomas.** As fichas do Idefics2 e do Idefics3 indicam o inglês como idioma (“Language(s) (NLP): en”). As fichas não dizem nada sobre outros idiomas; por isso, teste seu próprio idioma e seus documentos antes de depender do modelo.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas e Concorrentes',
        itemHeadings: true,
        columns: ['Ferramenta', 'Melhor uso', 'Licença'],
        rows: [
          {
            'Ferramenta': '[LLaVA](/pt/power-local-llm/llava-review)',
            'Melhor uso': 'Suporte de ferramentas mais amplo, incluindo empacotamento para Ollama e llama.cpp; o README indica menos de 8 GB em 4 bits para 7B',
            'Licença': 'Apache-2.0 (código); depende do modelo base para os checkpoints',
          },
          {
            'Ferramenta': '[Modelos de visão do Ollama](/pt/power-local-llm/ollama-vision-models-review)',
            'Melhor uso': 'Configuração local mais simples com `ollama pull`/`ollama run`; nenhuma página do Idefics encontrada lá em 22 de dezembro de 2026',
            'Licença': 'Varia conforme o modelo',
          },
          {
            'Ferramenta': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            'Melhor uso': 'Modelo menor do HuggingFace baseado no Idefics3 (segundo a ficha); citado na documentação do llama.cpp',
            'Licença': 'Apache-2.0',
          },
          {
            'Ferramenta': '[MLC Chat](/pt/power-local-llm/mlc-chat-review)',
            'Melhor uso': 'App de chat no dispositivo; a análise do PromptQuorum indica que não há suporte oficial a visão',
            'Licença': 'Apache-2.0',
          },
          {
            'Ferramenta': 'APIs de VLM em nuvem (GPT-4o, Claude, visão do Gemini)',
            'Melhor uso': 'Sem configuração local; prompts e imagens vão para o provedor',
            'Licença': 'Proprietária (API paga)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O que é o Idefics?',
            a: 'O Idefics é uma família de modelos de visão-linguagem abertos criada pela equipe M4 da HuggingFace, projetada explicitamente como uma reprodução aberta do Flamingo da DeepMind. Existe em três gerações: o Idefics original (2023, 9B/80B), o Idefics2 (abril de 2024, 8B) e o Idefics3 (agosto de 2024, 8B).',
          },
          {
            q: 'Qual versão do Idefics devo usar — Idefics, Idefics2 ou Idefics3?',
            a: 'O Idefics3 para a maioria das tarefas: a ficha dele indica pontuações de documentos e OCR maiores que as do Idefics2. O Idefics2 se você quer um backbone Mistral-7B-v0.1 sem as condições do Llama 3.1. O Idefics original é o mais antigo, e a ficha dele remete, para os pesos do LLaMA(1), a uma licença de pesquisa não comercial.',
          },
          {
            q: 'O Idefics é totalmente open source e gratuito para uso comercial?',
            a: 'Depende da geração, segundo as fichas do modelo. A do Idefics2 indica Apache-2.0. A do Idefics3 indica Apache 2.0, e o backbone Llama-3.1-8B-Instruct tem a Llama 3.1 Community License da Meta, com cláusula de solicitação de licença acima de 700 milhões de usuários ativos mensais. A ficha do Idefics original remete, para os pesos do LLaMA(1), a uma licença de pesquisa não comercial.',
          },
          {
            q: 'Quanta VRAM o Idefics precisa?',
            a: 'A ficha do Idefics2 indica pico de 18,1 GB de memória da GPU em float16 com FlashAttention-2 (21,0 GB com divisão de imagem) e de 6,0-8,9 GB com quantização de 4 bits com bitsandbytes, medidos em uma H100. O PromptQuorum não encontrou tabela assim na ficha do Idefics3. O README do LLaVA indica menos de 8 GB para o LLaVA-1.5-7B em 4 bits.',
          },
          {
            q: 'Posso rodar o Idefics pelo Ollama?',
            a: 'O PromptQuorum não encontrou nenhuma página do Idefics na biblioteca do Ollama em 22 de dezembro de 2026, e as issues #2183 (Idefics original) e #3677 (Idefics2) do Ollama são pedidos de recurso em aberto. O Idefics roda com o Hugging Face Transformers; veja a próxima pergunta sobre outros ambientes.',
          },
          {
            q: 'O Idefics é baseado no Flamingo da DeepMind?',
            a: 'Sim, segundo a ficha do Idefics original, que o descreve como uma reprodução de acesso aberto do Flamingo, um modelo visual de linguagem fechado desenvolvido pela Deepmind. O Idefics2 e o Idefics3 são modelos posteriores da mesma equipe HuggingFace M4.',
          },
          {
            q: 'Posso executar o Idefics3 fora do Transformers?',
            a: 'Em parte. A lista de modelos compatíveis do vLLM cita Idefics3ForConditionalGeneration com HuggingFaceM4/Idefics3-8B-Llama3, e o projeto mistral.rs tem exemplos do Idefics 2 e do Idefics 3. A documentação multimodal do llama.cpp cita o SmolVLM e o SmolVLM2, não o Idefics. O PromptQuorum não executou nenhum desses caminhos.',
          },
          {
            q: 'Existe um modelo do HuggingFace mais recente que o Idefics3?',
            a: 'O HuggingFace publicou depois o SmolVLM e o SmolVLM2. A ficha do SmolVLM diz que a arquitetura dele se baseia no Idefics3 e que os checkpoints são publicados sob Apache 2.0. O PromptQuorum não encontrou nenhuma declaração de que o SmolVLM substitui o Idefics.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'Segundo a ficha dele, o Idefics3 é a geração Idefics mais recente, com pontuações de documentos e OCR maiores que as do Idefics2, e serve para trabalhos centrados em documentos se você tem memória de GPU: a ficha do Idefics2 indica 18-21 GB em float16 e 6-9 GB com quantização de 4 bits. O repositório do Idefics3 não mostra atualização de modelo desde setembro de 2024, só uma edição da ficha em 2 de dezembro de 2024. As licenças variam por geração: o Idefics2 indica Apache-2.0, enquanto o Idefics3 acrescenta as condições do Llama 3.1 da Meta. Escolha o Idefics3 para compreensão de documentos se memória e licença se encaixam; o Idefics2 se você quer um backbone Mistral; o SmolVLM para uma pegada menor; e, para fluxos com Ollama, a [análise do LLaVA do PromptQuorum](/pt/power-local-llm/llava-review) ou o [guia de modelos de visão no Ollama](/pt/power-local-llm/ollama-vision-models-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Ficha do modelo Idefics-80B](https://huggingface.co/HuggingFaceM4/idefics-80b) — reprodução do Flamingo, estrutura de licença, tamanhos do modelo.',
          '[Ficha do modelo Idefics2-8b](https://huggingface.co/HuggingFaceM4/idefics2-8b) — modelos de origem, etiqueta Apache-2.0, menção a um modelo dez vezes menor, pico de memória da GPU medido.',
          '[Ficha do modelo Idefics3-8B-Llama3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — modelos de origem, menção a Apache 2.0, tabela de benchmarks, campo de idioma, versão do Transformers.',
          '[Relatório técnico do Idefics3 no arXiv](https://arxiv.org/abs/2408.12637) — data de envio: 22 de agosto de 2024.',
          '[Documentação do Transformers sobre o Idefics3](https://huggingface.co/docs/transformers/main/pt/model_doc/idefics3) — exemplo de uso atual.',
          '[Guia de tarefas do Transformers para o Idefics](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — pelo menos 20 GB de memória da GPU para o checkpoint de 9B dos exemplos.',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — condições dos materiais do Llama 3.1, incluindo a cláusula de 700 milhões de usuários ativos mensais.',
          '[Issue #2183 do Ollama no GitHub](https://github.com/ollama/ollama/issues/2183) e [issue #3677](https://github.com/ollama/ollama/issues/3677) — pedidos de recurso em aberto para o Idefics e o Idefics2.',
          '[Modelos compatíveis do vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) e [mistral.rs](https://github.com/EricLBuehler/mistral.rs) — suporte fora do Transformers.',
          '[Documentação multimodal do llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — cita o SmolVLM, não o Idefics.',
          '[Ficha do modelo SmolVLM-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — arquitetura baseada no Idefics3, Apache 2.0, tabela de RAM de GPU mínima.',
          '[Repositório do LLaVA](https://github.com/haotian-liu/LLaVA) — número de memória em 4 bits para o LLaVA-1.5-7B.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura Relacionada',
        items: [
          '[Análise do LLaVA (2026)](/pt/power-local-llm/llava-review) — um modelo de visão-linguagem aberto comparável com suporte de ferramentas mais amplo.',
          '[Modelos de Visão do Ollama (2026)](/pt/power-local-llm/ollama-vision-models-review) — quais modelos de visão são realmente baixáveis pelo Ollama hoje.',
          '[Modelos de Visão Locais 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Configuração Multimodal do Ollama](/pt/power-local-llm/local-vision-models-llava-ollama-2026) — uma comparação mais ampla, tarefa por tarefa, entre os modelos de visão locais atuais.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Análise do Idefics (2026): os modelos de visão-linguagem abertos da HuggingFace, comparados a partir das fichas dos modelos',
      description:
        'Análise do Idefics: Idefics, Idefics2 e Idefics3 comparados em licenças, VRAM das fichas do modelo, benchmarks e SmolVLM, um modelo posterior.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/idefics-review',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desenvolvedores e pesquisadores avaliando modelos de visão-linguagem abertos' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/pt/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/pt/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Análise do Idefics (2026)', item: 'https://www.promptquorum.com/pt/power-local-llm/idefics-review' },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-ar.webp',
    title: 'مراجعة Idefics: نماذج الرؤية-اللغة المفتوحة من HuggingFace، مقارنة من بطاقات النماذج',
    seoTitle: 'مراجعة Idefics: Idefics مقابل Idefics2 مقابل Idefics3',
    intro:
      'Idefics هي عائلة من نماذج الرؤية-اللغة المفتوحة طورها فريق M4 التابع لـ HuggingFace، وصُممت صراحة بوصفها نسخة مفتوحة من Flamingo الخاص بـ DeepMind. تضم العائلة ثلاثة أجيال — Idefics الأصلي، وIdefics2، وIdefics3 — وهي غير قابلة للتبديل: تستخدم نماذج لغوية أساسية مختلفة، ورخصًا مختلفة من الناحية العملية، ومتطلبات عتاد مختلفة جدًا. تتناول هذه المراجعة التاريخ الفعلي، والإصدار الذي يجب استخدامه فعليًا اليوم، وأرقام VRAM الواردة في بطاقات النماذج، والحالات التي لا يناسبها Idefics، خصوصًا في الإعدادات المحلية محدودة الموارد. للاطلاع على نموذج رؤية-لغة مفتوح مماثل بدعم أدوات أوسع، راجع [مراجعة LLaVA](/ar/power-local-llm/llava-review) من PromptQuorum؛ ولتشغيل نماذج الرؤية تحديدًا عبر Ollama (لم يجد PromptQuorum صفحة لـ Idefics في مكتبة Ollama في 22 ديسمبر 2026)، راجع [دليل نماذج رؤية Ollama](/ar/power-local-llm/ollama-vision-models-review).',
    metaDescription:
      'مراجعة Idefics: مقارنة Idefics وIdefics2 وIdefics3 من حيث التراخيص وVRAM الوارد في بطاقات النماذج ونتائج الاختبارات، مع SmolVLM بوصفه نموذجًا لاحقًا.',
    twitterDescription:
      'مقارنة Idefics وIdefics2 وIdefics3: ترخيص كل جيل، وVRAM الوارد في بطاقة Idefics2، ونتائج الاختبارات التي نشرها المطورون، وموقع SmolVLM.',
    audience:
      'المطورون والباحثون الذين يقيّمون نماذج الرؤية-اللغة المفتوحة ويريدون مقارنة بين أجيال Idefics الثلاثة مبنية على بطاقات النماذج، بما في ذلك مقايضات الترخيص والعتاد، بدلًا من ادعاءات تسويقية.',
    readTime: '11 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'مراجعة idefics',
      'idefics مقابل idefics2',
      'idefics3 huggingface',
      'ترخيص idefics',
      'متطلبات vram idefics',
      'نموذج رؤية لغة huggingface',
      'idefics مقابل llava',
      'نسخة مفتوحة من flamingo',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics عائلة نماذج رؤية-لغة مفتوحة من فريق HuggingFace M4، بُنيت كإعادة إنتاج مفتوحة لنموذج Flamingo من DeepMind.** أحدث جيل هو Idefics3 (8B، أغسطس 2024). تذكر بطاقته Apache 2.0 مع شروط Llama 3.1 للنموذج الأساسي، وتذكر بطاقة Idefics2 ما بين 18 و21 GB من VRAM بصيغة float16.',
    quickAnswerTop: {
      en: {
        question: 'ما هو Idefics وأي إصدار يجب أن أستخدمه فعليًا — Idefics أم Idefics2 أم Idefics3؟',
        answer:
          'Idefics عائلة نماذج رؤية-لغة مفتوحة من فريق HuggingFace M4، وتصفها بطاقة النموذج الأول بأنها إعادة إنتاج مفتوحة الوصول لنموذج Flamingo، وهو نموذج لغة بصرية مغلق طورته Deepmind. في معظم المهام يمكن النظر في Idefics3 (8B، أغسطس 2024) بوصفه الأحدث بين الأجيال الثلاثة، وتذكر بطاقته نتائج DocVQA وMathVista أعلى من Idefics2. أما Idefics2 (8B، أبريل 2024) فيناسب من يريد نموذجًا أساسيًا من Mistral-7B-v0.1 دون شروط Llama 3.1. وIdefics الأصلي (9B/80B، 2023) هو الجيل الأقدم، وتشير بطاقته إلى ترخيص بحثي غير تجاري لأوزان LLaMA(1). لم يجد PromptQuorum صفحة لـ Idefics في مكتبة Ollama في 22 ديسمبر 2026.',
        bullets: [
          'توجد ثلاثة أجيال: Idefics (2023، 9B/80B) وIdefics2 (أبريل 2024، 8B) وIdefics3 (أغسطس 2024، 8B)، بحسب بطاقات نماذج HuggingFace التي قُرئت في 22 ديسمبر 2026.',
          'Idefics3 هو الأحدث، وتذكر بطاقته 87.7 في DocVQA مقابل 74.0 لـ Idefics2 (نتائج نشرها المطورون).',
          'الترخيص: تذكر بطاقة Idefics2 الترخيص Apache-2.0 (النموذج الأساسي Mistral-7B-v0.1)، وتذكر بطاقة Idefics3 أن نقاط التحقق تُصدر بترخيص Apache 2.0، بينما يخضع نموذجها الأساسي Llama-3.1-8B-Instruct لشروط ترخيص Llama 3.1 من Meta.',
          'تشير بطاقة Idefics الأصلي إلى ترخيص بحثي غير تجاري لأوزان LLaMA(1)، ووسم الترخيص في HuggingFace هو «other».',
          'VRAM: تذكر بطاقة Idefics2 ذروة ذاكرة GPU من 18.1 إلى 21.0 GB بصيغة float16 مع FlashAttention-2، ومن 6.0 إلى 8.9 GB مع تكميم 4 بت (قياسات على H100).',
          'لم يجد PromptQuorum صفحة لـ Idefics في مكتبة Ollama، وقضايا Ollama رقم #2183 و#3677 طلبات ميزة ما تزال مفتوحة.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'التاريخ: HuggingFace M4 ونسخة Flamingo', anchor: 'history' },
      { label: 'Idefics مقابل Idefics2 مقابل Idefics3: ما الذي تغيّر فعليًا', anchor: 'versions' },
      { label: 'الاختبارات: Idefics3 مقابل Idefics2 (نتائج المطورين)', anchor: 'benchmarks' },
      { label: 'فرق الترخيص: ليس مجرد Apache-2.0', anchor: 'license' },
      { label: 'مثال استخدام حقيقي: مكتبة Transformers', anchor: 'usage-example' },
      { label: 'متطلبات VRAM والعتاد', anchor: 'vram-guidance' },
      { label: 'ما لا يصلح له Idefics', anchor: 'limitations' },
      { label: 'البدائل والمنافسون', anchor: 'alternatives' },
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
            text: 'Idefics إعادة إنتاج مفتوحة لنموذج Flamingo من DeepMind قدّمها فريق HuggingFace M4، وأحدث أجياله Idefics3 (8B، أغسطس 2024)، وتختلف شروط الترخيص وأرقام VRAM بين الأجيال الثلاثة.',
          },
          {
            type: 'plain-terms',
            text: 'Idefics عائلة نماذج ذكاء اصطناعي من HuggingFace يمكنها النظر إلى الصور والإجابة عن أسئلة بشأنها، على غرار LLaVA — توضح هذه المراجعة أي الإصدارات الثلاثة يجب استخدامه فعليًا، وتكلفته من ذاكرة GPU، وأين يقصر.',
          },
        ],
        items: [
          'توجد ثلاثة أجيال: Idefics (2023)، وIdefics2 (أبريل 2024)، وIdefics3 (أغسطس 2024) — كل منها نموذج مستقل، وليس مجرد ترقية بسيطة.',
          'Idefics3 هو الجيل الأحدث، وتذكر بطاقته نتائج OCR والمستندات أعلى من Idefics2 (نتائج المطورين، انظر قسم الاختبارات).',
          'يختلف الترخيص بحسب الجيل: تشير بطاقة Idefics الأصلي إلى ترخيص بحثي غير تجاري لأوزان LLaMA(1)، وتذكر بطاقة Idefics2 الترخيص Apache-2.0، وتذكر بطاقة Idefics3 الترخيص Apache 2.0 بينما يخضع نموذجها الأساسي Llama-3.1-8B-Instruct لشروط Llama 3.1.',
          'VRAM: تذكر بطاقة Idefics2 ما بين 18 و21 GB بصيغة float16 وما بين 6 و9 GB مع تكميم 4 بت، ويذكر ملف README الخاص بـ LLaVA أقل من 8 GB لـ LLaVA-1.5-7B بتكميم 4 بت.',
          'لم يجد PromptQuorum صفحة لـ Idefics في مكتبة Ollama، وقضايا Ollama رقم #2183 و#3677 طلبات ميزة مفتوحة. ويرد SmolVLM، وهو نموذج لاحق من HuggingFace مبني على Idefics3، في وثائق llama.cpp.',
          'الأنسب لـ: مهام التعرف الضوئي المكثفة على المستندات والاستدلال متعدد الصور مع ذاكرة GPU كافية، وليس الإعدادات المحلية محدودة الموارد أو الفورية.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تحذير من مشروع قد يكون متوقفًا: يُظهر مستودع Idefics3 (أحدث نماذج Idefics) آخر تغيير في 2 ديسمبر 2024، وهو تعديل على بطاقة النموذج، وتعود ملفات النموذج إلى سبتمبر 2024 أو قبله. قد لا يكون المشروع قيد الصيانة، والعمل اللاحق في HuggingFace هو سلسلة SmolVLM. راجع بطاقات النماذج قبل الاعتماد عليه.',
          },
          {
            type: 'note',
            text: 'قرأ PromptQuorum في 22 ديسمبر 2026 بطاقات نماذج HuggingFace الخاصة بـ idefics-80b وidefics2-8b وIdefics3-8B-Llama3، ووثائق Transformers، وتتبّع القضايا في Ollama. لم يُجرِ PromptQuorum اختبارات أداء خاصة به، وتوجد الروابط الدقيقة في قسم المصادر.',
          },
        ],
      },
      history: {
        id: 'history',
        title: 'التاريخ: HuggingFace M4 ونسخة Flamingo',
        content: [
          '**تصف بطاقة نموذج [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) الأصلي النموذج بأنه إعادة إنتاج مفتوحة الوصول لنموذج Flamingo، وهو نموذج لغة بصرية مغلق طورته Deepmind.** أصدره فريق HuggingFace M4 في 2023 بحجمين، 9B و80B معامل، ويجمع بين مشفّر رؤية ونموذج لغوي أساسي من LLaMA(1).',
          '**يملك Idefics الأصلي ترخيصًا مختلطًا بحسب بطاقته.** تدرج البطاقة مشفّر الرؤية CLIP والأوزان الإضافية تحت MIT، وتذكر أن أوزان LLaMA(1) تخضع لترخيص Meta البحثي غير التجاري الذي يجب على المستخدمين طلبه من Meta مباشرة. من يخطط لاستخدام تجاري ينبغي أن يقرأ البطاقة وشروط Meta.',
          '**Idefics2 (8B)، أبريل 2024،** استبدل النموذج الأساسي LLaMA(1) بـ [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1) وجمعه مع مشفّر الرؤية [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384). تذكر [بطاقته](https://huggingface.co/HuggingFaceM4/idefics2-8b) الترخيص Apache-2.0، وكذلك النموذجان الأصليان، وهذا يتجنب قيد LLaMA(1) الموجود في النموذج الأصلي. وتصف البطاقة قفزة كبيرة في الأداء مقارنة بـ Idefics1 مع نموذج أصغر بعشر مرات.',
          '**Idefics3 (8B)، أغسطس 2024،** أبقى على مشفّر الرؤية SigLIP لكنه غيّر النموذج اللغوي الأساسي إلى [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct). نُشر [التقرير التقني](https://arxiv.org/abs/2408.12637) على arXiv في 22 أغسطس 2024. وتذكر [بطاقته](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) نتائج أعلى من Idefics2 في اختبارات المستندات وOCR والاستدلال (انظر أدناه)، وتذكر Transformers بإصدار أعلى من 4.46.',
        ],
        faqs: [
          {
            q: 'هل Idefics نسخة من Flamingo الخاص بـ DeepMind؟',
            a: 'نعم. تصف بطاقة نموذج Idefics الأصلي النموذج بأنه إعادة إنتاج مفتوحة الوصول لنموذج Flamingo، وهو نموذج لغة بصرية مغلق طورته Deepmind. وIdefics2 وIdefics3 نموذجان لاحقان من فريق HuggingFace M4 نفسه، وتصف بطاقة كل منهما بنيته الخاصة.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics مقابل Idefics2 مقابل Idefics3: ما الذي تغيّر فعليًا',
        content: [
          'الأجيال الثلاثة نماذج مستقلة بنماذج أساسية مختلفة، وليست نموذجًا واحدًا بإصدارات متتالية. هذا ما تذكره بطاقات نماذج HuggingFace التي قُرئت في 22 ديسمبر 2026.',
        ],
        itemHeadings: true,
        columns: ['الإصدار', 'الإصدار (تاريخ)', 'القاعدة', 'ملاحظات'],
        rows: [
          {
            'الإصدار': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b) (9B/80B)',
            'الإصدار (تاريخ)': '2023',
            'القاعدة': 'LLaMA(1) + مُرمّز رؤية مخصص',
            'ملاحظات': 'ترخيص بحثي غير تجاري لـ LLaMA(1)؛ الأقدم',
          },
          {
            'الإصدار': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b) (8B)',
            'الإصدار (تاريخ)': 'أبريل 2024',
            'القاعدة': 'Mistral-7B-v0.1 + SigLIP',
            'ملاحظات': 'Apache-2.0 بحسب البطاقة؛ أصغر بعشر مرات من Idefics1',
          },
          {
            'الإصدار': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) (8B)',
            'الإصدار (تاريخ)': 'أغسطس 2024',
            'القاعدة': 'Llama-3.1-8B-Instruct + SigLIP',
            'ملاحظات': 'DocVQA/MathVista أعلى بحسب البطاقة؛ شروط Llama 3.1',
          },
        ],
        note: 'لم يجد PromptQuorum في 22 ديسمبر 2026 ما يؤكد وجود «Idefics4»: أظهر البحث في HuggingFace مستودعًا واحدًا غير ذي صلة لمستخدم بهذا الاسم، وIdefics3 هو أحدث مستودع لعائلة Idefics في منظمة HuggingFaceM4. وسلسلة HuggingFace اللاحقة هي SmolVLM المذكورة في جدول البدائل.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3 مقابل Idefics2: نتائج الاختبارات التي نشرها المطورون',
        content: [
          'تذكر بطاقة Idefics3 نتائج أعلى لـ Idefics3-8B منها لـ Idefics2-8B في الاختبارات الخمسة الواردة في ملخصها التقني. النتائج من المطورين أنفسهم، ولم يُشغّل PromptQuorum أيًّا من هذه الاختبارات.',
        ],
        columns: ['الاختبار', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { 'الاختبار': 'MMMU (val)', 'Idefics2-8B': '45.2', 'Idefics3-8B': '46.6' },
          { 'الاختبار': 'MathVista (test)', 'Idefics2-8B': '52.2', 'Idefics3-8B': '58.4' },
          { 'الاختبار': 'MMStar (val)', 'Idefics2-8B': '49.5', 'Idefics3-8B': '55.9' },
          { 'الاختبار': 'DocVQA (test)', 'Idefics2-8B': '74.0', 'Idefics3-8B': '87.7' },
          { 'الاختبار': 'TextVQA (val)', 'Idefics2-8B': '73.0', 'Idefics3-8B': '74.9' },
        ],
        note: 'المصدر: بطاقة نموذج Idefics3-8B-Llama3 التي قُرئت في 22 ديسمبر 2026. أكبر فارق في DocVQA (87.7 مقابل 74.0).',
      },
      license: {
        id: 'license',
        title: 'فرق الترخيص: ليس مجرد Apache-2.0',
        content: [
          'يذكر إدراج Idefics في دليل PromptQuorum الترخيص «Apache 2.0» ويرتبط بمستودع Idefics3 الذي تقول بطاقته إن نقاط التحقق تُصدر بترخيص Apache 2.0. وتختلف الصورة العملية للترخيص بحسب الجيل.',
          '**Idefics2 هو الحالة الأبسط:** تذكر بطاقته الترخيص Apache-2.0، وكذلك النموذجان الأصليان، النموذج اللغوي الأساسي Mistral-7B-v0.1 ومشفّر الرؤية SigLIP.',
          '**Idefics3 يضيف طبقة أخرى.** تقول بطاقته إن نقاط التحقق تُصدر بترخيص Apache 2.0، وتذكر Meta-Llama-3.1-8B-Instruct نموذجًا أصليًا. يغطي [ترخيص Llama 3.1 المجتمعي](https://www.llama.com/llama3_1/license/) من Meta مواد Llama 3.1؛ وهو يتضمن سياسة استخدام مقبول؛ وإذا تجاوز عدد المستخدمين النشطين شهريًا لمنتجات المرخَّص له أو خدماته (أو منتجات الشركات التابعة له) 700 مليون في الشهر التقويمي السابق بتاريخ إصدار Llama 3.1، فعليه طلب ترخيص من Meta؛ وتخضع المشتقات الموزَّعة لشروط إسناد وتسمية (راجع نص الترخيص). من ينشر Idefics3 تجاريًا ينبغي أن يقرأ ترخيص Meta وبطاقة النموذج، وأن يستشير مختصًا قانونيًا عند الحاجة.',
          '**Idefics الأصلي هو الأكثر تقييدًا.** تقول بطاقته إن أوزان LLaMA(1) تخضع لترخيص غير تجاري يركز على البحث ويُطلب من Meta، بينما مشفّر الرؤية CLIP والأوزان الإضافية تحت MIT. ووسم الترخيص في HuggingFace لهذا المستودع هو «other». اقرأ البطاقة قبل أي خطة تجارية.',
        ],
        faqs: [
          {
            q: 'هل Idefics مجاني للاستخدام التجاري؟',
            a: 'يعتمد ذلك على الجيل بحسب بطاقات النماذج. تذكر بطاقة Idefics2 الترخيص Apache-2.0. وتذكر بطاقة Idefics3 الترخيص Apache 2.0، بينما يخضع نموذجها الأساسي Llama-3.1-8B-Instruct لترخيص Llama 3.1 المجتمعي من Meta الذي يتضمن بند طلب ترخيص عند تجاوز 700 مليون مستخدم نشط شهريًا. وتشير بطاقة Idefics الأصلي إلى ترخيص بحثي غير تجاري لأوزان LLaMA(1).',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: 'مثال استخدام حقيقي: مكتبة Transformers',
        content: [
          'يُحمَّل Idefics3 عبر Hugging Face Transformers باستخدام `AutoModelForImageTextToText` و`AutoProcessor`، كما في [وثائق Transformers الخاصة بـ Idefics3](https://huggingface.co/docs/transformers/main/ar/model_doc/idefics3) التي قُرئت في 22 ديسمبر 2026. تذكر بطاقة النموذج Transformers بإصدار أعلى من 4.46 وما تزال تعرض الفئة الأقدم `AutoModelForVision2Seq`. لم يُشغّل PromptQuorum هذا الكود.',
        ],
        codeBlock: `# مقتبس من وثائق Transformers الخاصة بـ Idefics3؛ لم يشغّله PromptQuorum

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: 'يتبع المثال وثائق Transformers الخاصة بـ Idefics3 بعد تكييفها من PromptQuorum. تتغير واجهة Transformers بين الإصدارات، فقارنها بالوثائق الحالية قبل كتابة سكربت للتكامل.',
        items: [
          '**لم يُعثر على مسار عبر Ollama.** يعمل Idefics عبر Transformers. وللبيئات الأخرى دعمها الخاص: تذكر [قائمة النماذج المدعومة في vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) الفئة `Idefics3ForConditionalGeneration`، ويضم [mistral.rs](https://github.com/EricLBuehler/mistral.rs) أمثلة لـ Idefics 2 وIdefics 3. انظر الأسئلة الشائعة.',
          '**إعدادات دقة الصورة تغيّر استخدام الذاكرة.** تصف بطاقة Idefics3 الإعداد `size={"longest_edge": N*364}`، وتصف بطاقة Idefics2 إيقاف تقسيم الصور وسيلة لخفض الذاكرة.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'متطلبات VRAM والعتاد',
        content: [
          'تذكر بطاقة Idefics2 ذروة ذاكرة GPU المقاسة على H100. لم يجد PromptQuorum جدولًا مماثلًا في بطاقة Idefics3؛ وIdefics3 أيضًا 8B معامل، لكن أرقامه قد تختلف.',
        ],
        columns: ['الإعداد', 'VRAM تقريبي', 'ملاحظات'],
        rows: [
          { 'الإعداد': 'float16 + FlashAttention-2', 'VRAM تقريبي': '18.1 / 21.0 GB', 'ملاحظات': 'دون / مع تقسيم الصورة (بطاقة Idefics2)' },
          { 'الإعداد': 'float32 دون FlashAttention-2', 'VRAM تقريبي': 'حتى 54.9 GB', 'ملاحظات': 'مع تقسيم الصورة (بطاقة Idefics2)' },
          { 'الإعداد': '4 بت (bitsandbytes) + FA2', 'VRAM تقريبي': '6.0 / 8.9 GB', 'ملاحظات': 'دون / مع تقسيم الصورة (بطاقة Idefics2)' },
          { 'الإعداد': 'LLaVA-1.5-7B بتكميم 4 بت (للمقارنة)', 'VRAM تقريبي': 'أقل من 8 GB', 'ملاحظات': 'README الخاص بـ LLaVA؛ انظر [مراجعة LLaVA](/ar/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يُشغّل PromptQuorum اختبارات عتاد لهذه الصفحة. صفوف Idefics مأخوذة من بطاقة Idefics2 (H100، ذروة ذاكرة GPU)، وصف LLaVA من ملف README الخاص به بتكميم 4 بت، لذا فالصفوف غير متكافئة في المقارنة. يذكر [دليل المهام](https://huggingface.co/docs/transformers/main/en/tasks/idefics) في Transformers أن نقطة التحقق 9B المستخدمة في أمثلته تحتاج إلى 20 GB على الأقل من ذاكرة GPU دون تكميم.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا يصلح له Idefics',
        content: [
          'Idefics3 نموذج رؤية-لغة مفتوح قادر، لكنه الخيار الخطأ في الحالات التالية:',
        ],
        items: [
          '**ميزانيات GPU الضيقة.** تذكر بطاقة Idefics2 ذروة من 18 إلى 21 GB بصيغة float16 ومن 6 إلى 9 GB مع تكميم 4 بت. ويذكر README الخاص بـ LLaVA أقل من 8 GB لـ LLaVA-1.5-7B بتكميم 4 بت، وتذكر بطاقة SmolVLM أن الحد الأدنى لذاكرة GPU لـ SmolVLM هو 5.02 GB. على GPU بسعة 8 GB أو أقل يحتاج Idefics إلى تكميم 4 بت وقد تنخفض الدقة قليلًا.',
          '**الاستخدام منخفض التأخير.** لم يجد PromptQuorum أرقام زمن استجابة في بطاقات Idefics. النموذج الذي يقسّم كل صورة إلى عدة صور فرعية يبذل عملًا أكبر لكل صورة، والنماذج الأصغر تحتاج ذاكرة أقل (تذكر بطاقة SmolVLM 3.87 GB لـ moondream2 و5.02 GB لـ SmolVLM).',
          '**سير عمل Ollama أو llama.cpp.** لم يجد PromptQuorum صفحة لـ Idefics في مكتبة Ollama، وقضايا Ollama رقم #2183 و#3677 طلبات ميزة مفتوحة. وتذكر وثائق llama.cpp للنماذج متعددة الوسائط SmolVLM ولا تذكر Idefics. وللنماذج التي يمكنك سحبها اليوم انظر [دليل PromptQuorum لنماذج الرؤية في Ollama](/ar/power-local-llm/ollama-vision-models-review).',
          '**افتراض ترخيص واحد لكل الإصدارات.** تحقق من الجيل الذي تنشره واقرأ بطاقة نموذجه، خصوصًا شروط ترخيص Llama 3.1 خلف Idefics3.',
          '**المطالبات بلغات أخرى.** تذكر بطاقتا Idefics2 وIdefics3 الإنجليزية لغةً للنموذج («Language(s) (NLP): en»). ولا تذكر البطاقتان شيئًا عن لغات أخرى، لذا اختبر لغتك ومستنداتك قبل الاعتماد عليه.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'البدائل والمنافسون',
        itemHeadings: true,
        columns: ['الأداة', 'الأنسب لـ', 'الرخصة'],
        rows: [
          {
            'الأداة': '[LLaVA](/ar/power-local-llm/llava-review)',
            'الأنسب لـ': 'دعم أوسع للأدوات، بما في ذلك حزم Ollama وllama.cpp؛ يذكر README أقل من 8 GB بتكميم 4 بت لنموذج 7B',
            'الرخصة': 'Apache-2.0 (الكود)؛ ويعتمد على النموذج الأساسي بالنسبة لنقاط التفتيش',
          },
          {
            'الأداة': '[نماذج رؤية Ollama](/ar/power-local-llm/ollama-vision-models-review)',
            'الأنسب لـ': 'أبسط إعداد محلي عبر `ollama pull`/`ollama run`؛ لم تُوجد هناك صفحة لـ Idefics في 22 ديسمبر 2026',
            'الرخصة': 'تختلف حسب النموذج',
          },
          {
            'الأداة': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            'الأنسب لـ': 'نموذج أصغر من HuggingFace مبني على Idefics3 (بحسب بطاقته)؛ مذكور في وثائق llama.cpp',
            'الرخصة': 'Apache-2.0',
          },
          {
            'الأداة': '[MLC Chat](/ar/power-local-llm/mlc-chat-review)',
            'الأنسب لـ': 'تطبيق دردشة على الجهاز؛ تذكر مراجعة PromptQuorum أنه بلا دعم رسمي للرؤية',
            'الرخصة': 'Apache-2.0',
          },
          {
            'الأداة': 'واجهات VLM السحابية (GPT-4o، Claude، رؤية Gemini)',
            'الأنسب لـ': 'لا يحتاج إعدادًا محليًا؛ تُرسَل المطالبات والصور إلى المزود',
            'الرخصة': 'احتكارية (API مدفوعة)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هو Idefics؟',
            a: 'Idefics عائلة من نماذج الرؤية-اللغة المفتوحة طورها فريق M4 التابع لـ HuggingFace، صُممت صراحةً كنسخة مفتوحة من Flamingo الخاص بـ DeepMind. توجد ثلاثة أجيال: Idefics الأصلي (2023، 9B/80B)، وIdefics2 (أبريل 2024، 8B)، وIdefics3 (أغسطس 2024، 8B).',
          },
          {
            q: 'أي إصدار من Idefics يجب أن أستخدم — Idefics أم Idefics2 أم Idefics3؟',
            a: 'Idefics3 لمعظم المهام: تذكر بطاقته نتائج مستندات وOCR أعلى من Idefics2. وIdefics2 إذا أردت نموذجًا أساسيًا من Mistral-7B-v0.1 دون شروط Llama 3.1. أما Idefics الأصلي فهو الأقدم، وتشير بطاقته إلى ترخيص بحثي غير تجاري لأوزان LLaMA(1).',
          },
          {
            q: 'هل Idefics مفتوح المصدر بالكامل ومجاني للاستخدام التجاري؟',
            a: 'يعتمد ذلك على الجيل بحسب بطاقات النماذج. تذكر بطاقة Idefics2 الترخيص Apache-2.0. وتذكر بطاقة Idefics3 الترخيص Apache 2.0، بينما يخضع نموذجها الأساسي Llama-3.1-8B-Instruct لترخيص Llama 3.1 المجتمعي من Meta مع بند طلب ترخيص عند تجاوز 700 مليون مستخدم نشط شهريًا. وتشير بطاقة Idefics الأصلي إلى ترخيص بحثي غير تجاري لأوزان LLaMA(1).',
          },
          {
            q: 'كم من VRAM يحتاج Idefics؟',
            a: 'تذكر بطاقة Idefics2 ذروة ذاكرة GPU قدرها 18.1 GB بصيغة float16 مع FlashAttention-2 (و21.0 GB مع تقسيم الصور) ومن 6.0 إلى 8.9 GB مع تكميم 4 بت عبر bitsandbytes، قيست على H100. لم يجد PromptQuorum جدولًا كهذا في بطاقة Idefics3. ويذكر README الخاص بـ LLaVA أقل من 8 GB لـ LLaVA-1.5-7B بتكميم 4 بت.',
          },
          {
            q: 'هل يمكنني تشغيل Idefics عبر Ollama؟',
            a: 'لم يجد PromptQuorum صفحة لـ Idefics في مكتبة Ollama في 22 ديسمبر 2026، وقضايا Ollama رقم #2183 (Idefics الأصلي) و#3677 (Idefics2) طلبات ميزة مفتوحة. يعمل Idefics عبر Hugging Face Transformers؛ انظر السؤال التالي لبيئات التشغيل الأخرى.',
          },
          {
            q: 'هل يستند Idefics إلى Flamingo الخاص بـ DeepMind؟',
            a: 'نعم، بحسب بطاقة Idefics الأصلي التي تصفه بأنه إعادة إنتاج مفتوحة الوصول لنموذج Flamingo، وهو نموذج لغة بصرية مغلق طورته Deepmind. وIdefics2 وIdefics3 نموذجان لاحقان من فريق HuggingFace M4 نفسه.',
          },
          {
            q: 'هل يمكنني تشغيل Idefics3 خارج Transformers؟',
            a: 'جزئيًا. تذكر قائمة النماذج المدعومة في vLLM الفئة Idefics3ForConditionalGeneration مع HuggingFaceM4/Idefics3-8B-Llama3، ويضم مشروع mistral.rs أمثلة لـ Idefics 2 وIdefics 3. وتذكر وثائق llama.cpp للنماذج متعددة الوسائط SmolVLM وSmolVLM2 ولا تذكر Idefics. لم يُشغّل PromptQuorum أيًّا من هذه المسارات.',
          },
          {
            q: 'هل يوجد نموذج أحدث من Idefics3 لدى HuggingFace؟',
            a: 'نشرت HuggingFace لاحقًا SmolVLM وSmolVLM2. تقول بطاقة SmolVLM إن بنيته مبنية على Idefics3 وإن نقاط التحقق تُصدر بترخيص Apache 2.0. لم يجد PromptQuorum ما يفيد بأن SmolVLM يحل محل Idefics.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'بحسب بطاقته، Idefics3 هو أحدث أجيال Idefics، بنتائج مستندات وOCR أعلى من Idefics2، ويناسب العمل المرتكز على المستندات إذا توفرت ذاكرة GPU: تذكر بطاقة Idefics2 ما بين 18 و21 GB بصيغة float16 وما بين 6 و9 GB مع تكميم 4 بت. لا يُظهر مستودع Idefics3 أي تحديث للنموذج منذ سبتمبر 2024، وإنما تعديلًا على البطاقة في 2 ديسمبر 2024. وتختلف التراخيص بحسب الجيل: Idefics2 يذكر Apache-2.0، أما Idefics3 فيضيف شروط Llama 3.1 من Meta. اختر Idefics3 لفهم المستندات إذا ناسبت الذاكرة وشروط الترخيص، وIdefics2 إذا أردت نموذجًا أساسيًا من Mistral، وSmolVLM لبصمة أصغر، ولسير العمل المعتمد على Ollama انظر [مراجعة LLaVA من PromptQuorum](/ar/power-local-llm/llava-review) أو [دليل نماذج الرؤية في Ollama](/ar/power-local-llm/ollama-vision-models-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[بطاقة نموذج Idefics-80B](https://huggingface.co/HuggingFaceM4/idefics-80b) — الإشارة إلى إعادة إنتاج Flamingo، وبنية الترخيص، وأحجام النماذج.',
          '[بطاقة نموذج Idefics2-8b](https://huggingface.co/HuggingFaceM4/idefics2-8b) — النماذج الأصلية، ووسم Apache-2.0، والإشارة إلى نموذج أصغر بعشر مرات، وذروة ذاكرة GPU المقاسة.',
          '[بطاقة نموذج Idefics3-8B-Llama3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — النماذج الأصلية، وعبارة Apache 2.0، وجدول الاختبارات، وحقل اللغة، وإصدار Transformers.',
          '[التقرير التقني لـ Idefics3 على arXiv](https://arxiv.org/abs/2408.12637) — تاريخ الإرسال 22 أغسطس 2024.',
          '[وثائق Transformers الخاصة بـ Idefics3](https://huggingface.co/docs/transformers/main/ar/model_doc/idefics3) — مثال الاستخدام الحالي.',
          '[دليل مهام Transformers الخاص بـ Idefics](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — 20 GB على الأقل من ذاكرة GPU لنقطة التحقق 9B في أمثلته.',
          '[ترخيص Meta Llama 3.1 المجتمعي](https://www.llama.com/llama3_1/license/) — شروط مواد Llama 3.1، بما فيها بند 700 مليون مستخدم نشط شهريًا.',
          '[قضية Ollama على GitHub رقم #2183](https://github.com/ollama/ollama/issues/2183) و[القضية #3677](https://github.com/ollama/ollama/issues/3677) — طلبا ميزة مفتوحان لـ Idefics وIdefics2.',
          '[النماذج المدعومة في vLLM](https://docs.vllm.ai/en/latest/models/supported_models/) و[mistral.rs](https://github.com/EricLBuehler/mistral.rs) — الدعم خارج Transformers.',
          '[وثائق llama.cpp للنماذج متعددة الوسائط](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — تذكر SmolVLM ولا تذكر Idefics.',
          '[بطاقة نموذج SmolVLM-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — بنية مبنية على Idefics3، وApache 2.0، وجدول الحد الأدنى لذاكرة GPU.',
          '[مستودع LLaVA](https://github.com/haotian-liu/LLaVA) — رقم الذاكرة بتكميم 4 بت لـ LLaVA-1.5-7B.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LLaVA (2026)](/ar/power-local-llm/llava-review) — نموذج رؤية-لغة مفتوح مماثل بدعم أدوات أوسع.',
          '[نماذج رؤية Ollama (2026)](/ar/power-local-llm/ollama-vision-models-review) — أي نماذج الرؤية القابلة للتنزيل فعليًا عبر Ollama اليوم.',
          '[نماذج الرؤية المحلية 2026: LLaVA وLlama 3.2 Vision وQwen3-VL وإعداد Ollama متعدد الوسائط](/ar/power-local-llm/local-vision-models-llava-ollama-2026) — مقارنة أوسع حسب المهمة بين نماذج الرؤية المحلية الحالية.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مراجعة Idefics (2026): نماذج الرؤية-اللغة المفتوحة من HuggingFace، مقارنة من بطاقات النماذج',
      description:
        'مراجعة Idefics: مقارنة Idefics وIdefics2 وIdefics3 من حيث التراخيص وVRAM الوارد في بطاقات النماذج ونتائج الاختبارات، مع SmolVLM بوصفه نموذجًا لاحقًا.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/idefics-review',
      inLanguage: 'ar',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'مطورون وباحثون يقيّمون نماذج الرؤية-اللغة المفتوحة' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ar/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ar/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'مراجعة Idefics (2026)', item: 'https://www.promptquorum.com/ar/power-local-llm/idefics-review' },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-zh.webp',
    title: 'Idefics评测:HuggingFace开源视觉语言模型,基于模型卡片的对比',
    seoTitle: 'Idefics评测:Idefics2与Idefics3对比',
    intro:
      'Idefics是HuggingFace M4团队打造的一系列开源视觉语言模型,明确定位为对DeepMind Flamingo的开放复现。该系列包含三代——原始Idefics、Idefics2和Idefics3——它们并不能互相替代:使用不同的基座语言模型,实际许可证也不同,硬件需求差异也很大。本评测涵盖真实历史、今天究竟该用哪个版本、模型卡片中的VRAM数据,以及Idefics不适合的场景,尤其是资源有限的本地环境。若想深入了解一个工具支持更广的类似开源视觉语言模型,请参阅PromptQuorum的[LLaVA评测](/zh/power-local-llm/llava-review);若想专门通过Ollama运行视觉模型(PromptQuorum于2026年12月22日在Ollama库中未找到Idefics页面),请参阅[Ollama视觉模型指南](/zh/power-local-llm/ollama-vision-models-review)。',
    metaDescription:
      'Idefics、Idefics2与Idefics3逐代对比:许可证、模型卡片中的显存数据、开发者公布的基准测试,并说明后来的模型SmolVLM的位置。',
    twitterDescription:
      'Idefics、Idefics2与Idefics3对比:各代许可证、Idefics2模型卡片中的显存数据、开发者公布的基准成绩,以及SmolVLM的位置。',
    audience:
      '正在评估开源视觉语言模型的开发者和研究人员,希望获得基于模型卡片对Idefics三代模型的比较,包括许可证与硬件方面的权衡,而非营销说辞。',
    readTime: '11分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'idefics评测',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'idefics许可证',
      'idefics vram需求',
      'huggingface视觉语言模型',
      'idefics vs llava',
      'flamingo开源复现',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics是HuggingFace M4团队的开源视觉语言模型系列,定位为DeepMind Flamingo的开放复现。** 最新一代是Idefics3(8B,2024年8月)。其模型卡片标注Apache 2.0,基座模型适用Llama 3.1条款;Idefics2的卡片给出float16下18-21 GB显存。',
    quickAnswerTop: {
      en: {
        question: 'Idefics是什么?我究竟应该使用Idefics、Idefics2还是Idefics3?',
        answer:
          'Idefics是HuggingFace M4团队的开源视觉语言模型系列,初代模型卡片称其为Deepmind开发的闭源视觉语言模型Flamingo的开放复现。多数任务可考虑三代中最新的Idefics3(8B,2024年8月),其模型卡片列出的DocVQA和MathVista成绩高于Idefics2。如果想用Mistral-7B-v0.1基座而不受Llama 3.1条款约束,Idefics2(8B,2024年4月)更合适。初代Idefics(9B/80B,2023年)是最早的一代,其模型卡片提到LLaMA(1)权重适用非商业研究许可。PromptQuorum于2026年12月22日在Ollama库中未找到Idefics页面。',
        bullets: [
          '共有三代:Idefics(2023年,9B/80B)、Idefics2(2024年4月,8B)、Idefics3(2024年8月,8B),依据2026年12月22日读取的各自HuggingFace模型卡片。',
          'Idefics3是最新一代;其模型卡片列出DocVQA为87.7,Idefics2为74.0(开发者公布的成绩)。',
          '许可证:Idefics2的卡片标注Apache-2.0(Mistral-7B-v0.1基座);Idefics3的卡片称检查点以Apache 2.0发布,其Llama-3.1-8B-Instruct基座适用Meta的Llama 3.1许可条款。',
          '初代Idefics的卡片提到LLaMA(1)权重适用非商业研究许可,其HuggingFace许可证标签为“other”。',
          '显存:Idefics2模型卡片列出,使用FlashAttention-2的float16峰值GPU内存为18.1-21.0 GB,4位量化为6.0-8.9 GB(H100实测)。',
          'PromptQuorum未在Ollama库中找到Idefics页面;Ollama的issue #2183和#3677是未解决的功能请求。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: '历史:HuggingFace M4与Flamingo复现', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3:究竟发生了哪些变化', anchor: 'versions' },
      { label: '基准测试:Idefics3与Idefics2(开发者公布)', anchor: 'benchmarks' },
      { label: '许可证细节:并非简单的Apache-2.0', anchor: 'license' },
      { label: '真实使用示例:Transformers库', anchor: 'usage-example' },
      { label: 'VRAM与硬件要求', anchor: 'vram-guidance' },
      { label: 'Idefics不适合做什么', anchor: 'limitations' },
      { label: '替代方案与竞品', anchor: 'alternatives' },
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
            text: 'Idefics是HuggingFace M4团队对DeepMind Flamingo的开放复现,最新一代是Idefics3(8B,2024年8月);三代的许可条款和显存数据各不相同。',
          },
          {
            type: 'plain-terms',
            text: 'Idefics是HuggingFace打造的一系列AI模型,能够识别图像并回答关于图像的问题,类似于LLaVA——本评测说明了三个版本中哪个才是实际该用的、它对GPU显存的消耗,以及它的不足之处。',
          },
        ],
        items: [
          '存在三代模型:Idefics(2023年)、Idefics2(2024年4月)、Idefics3(2024年8月)——每一代都是独立的模型,而非简单的版本升级。',
          'Idefics3是最新一代;其模型卡片列出的OCR和文档成绩高于Idefics2(开发者公布,见基准测试一节)。',
          '许可证因代而异:初代卡片提到LLaMA(1)权重适用非商业研究许可;Idefics2的卡片标注Apache-2.0;Idefics3的卡片称Apache 2.0,其Llama-3.1-8B-Instruct基座适用Llama 3.1许可条款。',
          '显存:Idefics2模型卡片列出float16下18-21 GB、4位量化下6-9 GB;LLaVA的README称LLaVA-1.5-7B在4位下不到8 GB。',
          'PromptQuorum未在Ollama库中找到Idefics页面;Ollama的issue #2183和#3677是未解决的功能请求。基于Idefics3的后续HuggingFace模型SmolVLM列在llama.cpp文档中。',
          '最适合:拥有足够GPU显存的文档密集型OCR和多图推理任务,而非资源有限或实时性要求高的本地环境。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '项目可能已停止维护的警告:Idefics3仓库(Idefics系列最新)的最近一次变更是2024年12月2日的模型卡片编辑,模型文件来自2024年9月或更早。该项目可能已不再维护,HuggingFace后续的工作是SmolVLM系列。依赖之前请查看模型卡片。',
          },
          {
            type: 'note',
            text: 'PromptQuorum于2026年12月22日读取了idefics-80b、idefics2-8b和Idefics3-8B-Llama3的HuggingFace模型卡片、Transformers文档和Ollama的issue跟踪页。PromptQuorum没有运行自己的基准测试;准确链接见资料来源一节。',
          },
        ],
      },
      history: {
        id: 'history',
        title: '历史:HuggingFace M4与Flamingo复现',
        content: [
          '**初代[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b)的模型卡片称其为Deepmind开发的闭源视觉语言模型Flamingo的开放复现。** HuggingFace M4团队于2023年发布,有9B和80B两种规模,把视觉编码器与LLaMA(1)语言模型基座结合在一起。',
          '**根据模型卡片,初代Idefics采用混合许可。** 卡片把CLIP视觉编码器和新增权重列为MIT,并称LLaMA(1)权重适用Meta的非商业研究许可,用户须直接向Meta申请。计划商用的读者应阅读该卡片和Meta的条款。',
          '**Idefics2(8B,2024年4月)**把LLaMA(1)基座换成[Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1),并搭配[SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384)视觉编码器。其[模型卡片](https://huggingface.co/HuggingFaceM4/idefics2-8b)标注Apache-2.0,两个上游模型也是Apache-2.0,因此避开了初代的LLaMA(1)限制。卡片称,相比Idefics1,它在模型缩小到十分之一的情况下性能有显著提升。',
          '**Idefics3(8B,2024年8月)**保留SigLIP视觉编码器,把语言基座换成[Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct)。[技术报告](https://arxiv.org/abs/2408.12637)于2024年8月22日发布在arXiv。其[模型卡片](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)列出的文档、OCR和推理基准成绩高于Idefics2(见下文),并写明Transformers需高于4.46版本。',
        ],
        faqs: [
          {
            q: 'Idefics是DeepMind Flamingo的复现吗?',
            a: '是。初代Idefics的模型卡片称其为Deepmind开发的闭源视觉语言模型Flamingo的开放复现。Idefics2和Idefics3是HuggingFace M4团队后来的模型,各自的卡片说明了自己的架构。',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3:究竟发生了哪些变化',
        content: [
          '这三代是基座不同的独立模型,不是同一模型的版本升级。以下内容依据2026年12月22日读取的HuggingFace模型卡片。',
        ],
        itemHeadings: true,
        columns: ['版本', '发布时间', '基座', '备注'],
        rows: [
          {
            '版本': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b)(9B/80B)',
            '发布时间': '2023年',
            '基座': 'LLaMA(1) + 自研视觉编码器',
            '备注': 'LLaMA(1)适用非商业研究许可;最早一代',
          },
          {
            '版本': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b)(8B)',
            '发布时间': '2024年4月',
            '基座': 'Mistral-7B-v0.1 + SigLIP',
            '备注': '卡片标注Apache-2.0;比Idefics1小10倍',
          },
          {
            '版本': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)(8B)',
            '发布时间': '2024年8月',
            '基座': 'Llama-3.1-8B-Instruct + SigLIP',
            '备注': '卡片列出DocVQA/MathVista更高;适用Llama 3.1条款',
          },
        ],
        note: 'PromptQuorum于2026年12月22日没有找到可确认的“Idefics4”:在HuggingFace上搜索只看到一个同名的无关用户仓库,而在HuggingFaceM4组织的Idefics系列中,Idefics3是最新的仓库。HuggingFace后来的模型系列是SmolVLM,列在替代方案表中。',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3与Idefics2:开发者公布的基准成绩',
        content: [
          'Idefics3的模型卡片称,在技术摘要的五项基准上,Idefics3-8B的成绩都高于Idefics2-8B。这些成绩由开发者公布;PromptQuorum没有运行其中任何一项基准。',
        ],
        columns: ['基准', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { '基准': 'MMMU (val)', 'Idefics2-8B': '45.2', 'Idefics3-8B': '46.6' },
          { '基准': 'MathVista (test)', 'Idefics2-8B': '52.2', 'Idefics3-8B': '58.4' },
          { '基准': 'MMStar (val)', 'Idefics2-8B': '49.5', 'Idefics3-8B': '55.9' },
          { '基准': 'DocVQA (test)', 'Idefics2-8B': '74.0', 'Idefics3-8B': '87.7' },
          { '基准': 'TextVQA (val)', 'Idefics2-8B': '73.0', 'Idefics3-8B': '74.9' },
        ],
        note: '来源:Idefics3-8B-Llama3模型卡片(2026年12月22日读取)。差距最大的是DocVQA(87.7对74.0)。',
      },
      license: {
        id: 'license',
        title: '许可证细节:并非简单的Apache-2.0',
        content: [
          'PromptQuorum目录中的Idefics条目标注“Apache 2.0”,并链接到Idefics3仓库,其模型卡片称检查点以Apache 2.0发布。实际的许可情况因代而异。',
          '**Idefics2最简单:**其模型卡片标注Apache-2.0,两个上游模型,即语言基座Mistral-7B-v0.1和SigLIP视觉编码器,也都是Apache-2.0。',
          '**Idefics3多了一层。** 其模型卡片称检查点以Apache 2.0发布,并把Meta-Llama-3.1-8B-Instruct列为上游模型。Meta的[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/)适用于Llama 3.1材料,包含可接受使用政策;若在Llama 3.1发布日,被许可方(或其关联公司)的产品或服务在上一个日历月的月活跃用户超过7亿,则须向Meta申请许可;对分发的衍生物另有署名和命名条件(详见许可文本)。商用部署Idefics3的读者应阅读Meta的许可和模型卡片,必要时咨询法律专业人士。',
          '**初代Idefics限制最多。** 其模型卡片称,LLaMA(1)权重适用面向研究的非商业许可,需向Meta申请,而CLIP视觉编码器和新增权重为MIT。仓库的HuggingFace许可证标签是“other”。制定任何商用计划前请先阅读该卡片。',
        ],
        faqs: [
          {
            q: 'Idefics可以免费商用吗?',
            a: '根据模型卡片,这取决于具体一代。Idefics2的卡片标注Apache-2.0。Idefics3的卡片称Apache 2.0,其Llama-3.1-8B-Instruct基座适用Meta的Llama 3.1 Community License,其中有月活跃用户超过7亿时须申请许可的条款。初代Idefics的卡片提到LLaMA(1)权重适用非商业研究许可。',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: '真实使用示例:Transformers库',
        content: [
          'Idefics3通过Hugging Face Transformers的`AutoModelForImageTextToText`和`AutoProcessor`加载,见2026年12月22日读取的[Transformers的Idefics3文档](https://huggingface.co/docs/transformers/main/zh/model_doc/idefics3)。模型卡片写明Transformers需高于4.46,并仍显示旧的`AutoModelForVision2Seq`类。PromptQuorum没有运行这段代码。',
        ],
        codeBlock: `# 改编自Transformers的Idefics3文档;PromptQuorum未运行

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: '该示例依据Transformers的Idefics3文档,由PromptQuorum改编。Transformers的API在不同版本间会变化,编写集成脚本前请对照当前文档。',
        items: [
          '**没有找到Ollama的使用途径。** Idefics通过Transformers运行。其他运行环境有各自的支持:[vLLM的支持模型列表](https://docs.vllm.ai/en/latest/models/supported_models/)列出了`Idefics3ForConditionalGeneration`,[mistral.rs](https://github.com/EricLBuehler/mistral.rs)有Idefics 2和Idefics 3的示例。见常见问题。',
          '**图像分辨率设置会改变内存占用。** Idefics3的卡片描述了`size={"longest_edge": N*364}`设置,Idefics2的卡片则把关闭图像切分作为降低内存的方法。',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM与硬件要求',
        content: [
          'Idefics2的模型卡片列出了在H100上测得的峰值GPU内存。PromptQuorum没有在Idefics3的卡片上找到类似的表;Idefics3同样是8B参数,但数值可能不同。',
        ],
        columns: ['配置', '大致VRAM', '备注'],
        rows: [
          { '配置': 'float16 + FlashAttention-2', '大致VRAM': '18.1 / 21.0 GB', '备注': '不切分/切分图像(Idefics2卡片)' },
          { '配置': 'float32,无FlashAttention-2', '大致VRAM': '最高54.9 GB', '备注': '切分图像(Idefics2卡片)' },
          { '配置': '4位(bitsandbytes)+ FA2', '大致VRAM': '6.0 / 8.9 GB', '备注': '不切分/切分图像(Idefics2卡片)' },
          { '配置': 'LLaVA-1.5-7B,4位(对照)', '大致VRAM': '不到8 GB', '备注': 'LLaVA的README;见[LLaVA评测](/zh/power-local-llm/llava-review)' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum没有为本页运行硬件基准测试。Idefics各行来自Idefics2模型卡片(H100,峰值GPU内存),LLaVA一行来自其README中的4位量化数据,因此各行不能直接对比。Transformers的[任务指南](https://huggingface.co/docs/transformers/main/en/tasks/idefics)称示例所用的9B检查点在不量化时至少需要20 GB GPU内存。',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Idefics不适合做什么',
        content: [
          'Idefics3是一款能力出色的开源视觉语言模型,但在以下情况下并非合适的选择:',
        ],
        items: [
          '**GPU预算紧张。** Idefics2的卡片列出float16下峰值18-21 GB、4位量化下6-9 GB。LLaVA的README称LLaVA-1.5-7B在4位下不到8 GB,SmolVLM的卡片列出SmolVLM最低GPU内存为5.02 GB。在8 GB或更小的GPU上,Idefics需要4位量化,精度可能会有所下降。',
          '**低延迟场景。** PromptQuorum没有在Idefics的卡片上找到延迟数据。把每张图像切分成多个子图像的模型,每张图像的计算量更大;较小的模型占用内存更少(SmolVLM的卡片列出moondream2为3.87 GB,SmolVLM为5.02 GB)。',
          '**Ollama或llama.cpp工作流。** PromptQuorum没有在Ollama库中找到Idefics页面,Ollama的issue #2183和#3677是未解决的功能请求。llama.cpp的多模态文档列出了SmolVLM,没有列出Idefics。想要现在就能拉取的模型,请看PromptQuorum的[Ollama视觉模型指南](/zh/power-local-llm/ollama-vision-models-review)。',
          '**假设所有版本使用同一许可证。** 请确认部署的是哪一代,并阅读该代的模型卡片,尤其是Idefics3背后的Llama 3.1许可条款。',
          '**其他语言的提示词。** Idefics2和Idefics3的模型卡片把语言列为英语(“Language(s) (NLP): en”)。卡片没有说明其他语言,因此在依赖它之前,请用自己的语言和文档先行测试。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '替代方案与竞品',
        itemHeadings: true,
        columns: ['工具', '最适合场景', '许可'],
        rows: [
          {
            '工具': '[LLaVA](/zh/power-local-llm/llava-review)',
            '最适合场景': '工具支持更广,包括Ollama和llama.cpp的打包;其README称7B在4位下不到8 GB',
            '许可': 'Apache-2.0(代码);权重文件的许可取决于基座模型',
          },
          {
            '工具': '[Ollama的视觉模型](/zh/power-local-llm/ollama-vision-models-review)',
            '最适合场景': '通过`ollama pull`/`ollama run`部署最简单;2026年12月22日未在其中找到Idefics页面',
            '许可': '因模型而异',
          },
          {
            '工具': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            '最适合场景': '基于Idefics3的更小HuggingFace模型(据其卡片);列在llama.cpp文档中',
            '许可': 'Apache-2.0',
          },
          {
            '工具': '[MLC Chat](/zh/power-local-llm/mlc-chat-review)',
            '最适合场景': '设备端聊天应用;PromptQuorum的评测称其没有官方视觉支持',
            '许可': 'Apache-2.0',
          },
          {
            '工具': '云端VLM API(GPT-4o、Claude、Gemini视觉)',
            '最适合场景': '无需本地部署;提示词和图像会发送给服务商',
            '许可': '专有(付费API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Idefics是什么?',
            a: 'Idefics是HuggingFace M4团队打造的一系列开源视觉语言模型,明确定位为对DeepMind Flamingo的开放复现。它有三代:原始Idefics(2023年,9B/80B)、Idefics2(2024年4月,8B)和Idefics3(2024年8月,8B)。',
          },
          {
            q: '我应该使用哪个版本的Idefics——Idefics、Idefics2还是Idefics3?',
            a: '多数任务选Idefics3:其模型卡片列出的文档和OCR成绩高于Idefics2。想要Mistral-7B-v0.1基座而不受Llama 3.1条款约束,选Idefics2。初代Idefics最早,其卡片提到LLaMA(1)权重适用非商业研究许可。',
          },
          {
            q: 'Idefics是否完全开源、可免费商用?',
            a: '根据模型卡片,这取决于具体一代。Idefics2的卡片标注Apache-2.0。Idefics3的卡片称Apache 2.0,其Llama-3.1-8B-Instruct基座适用Meta的Llama 3.1 Community License,其中有月活跃用户超过7亿时须申请许可的条款。初代Idefics的卡片提到LLaMA(1)权重适用非商业研究许可。',
          },
          {
            q: 'Idefics需要多少VRAM?',
            a: 'Idefics2的模型卡片列出:使用FlashAttention-2的float16峰值GPU内存为18.1 GB(切分图像时21.0 GB),bitsandbytes 4位量化为6.0-8.9 GB,均在H100上测得。PromptQuorum没有在Idefics3的卡片上找到这样的表。LLaVA的README称LLaVA-1.5-7B在4位下不到8 GB。',
          },
          {
            q: '我可以通过Ollama运行Idefics吗?',
            a: 'PromptQuorum于2026年12月22日未在Ollama库中找到Idefics页面,Ollama的issue #2183(初代Idefics)和#3677(Idefics2)是未解决的功能请求。Idefics通过Hugging Face Transformers运行;其他运行环境见下一个问题。',
          },
          {
            q: 'Idefics是基于DeepMind的Flamingo吗?',
            a: '是,依据初代Idefics的模型卡片,它称Idefics是Deepmind开发的闭源视觉语言模型Flamingo的开放复现。Idefics2和Idefics3是同一个HuggingFace M4团队后来的模型。',
          },
          {
            q: '能在Transformers之外运行Idefics3吗?',
            a: '部分可以。vLLM的支持模型列表列出了Idefics3ForConditionalGeneration和HuggingFaceM4/Idefics3-8B-Llama3,mistral.rs项目有Idefics 2和Idefics 3的示例。llama.cpp的多模态文档列出了SmolVLM和SmolVLM2,没有列出Idefics。PromptQuorum没有运行这些途径中的任何一个。',
          },
          {
            q: 'HuggingFace有比Idefics3更新的模型吗?',
            a: 'HuggingFace后来发布了SmolVLM和SmolVLM2。SmolVLM的卡片称其架构基于Idefics3,检查点以Apache 2.0发布。PromptQuorum没有找到SmolVLM取代Idefics的说明。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '根据模型卡片,Idefics3是Idefics系列最新的一代,文档和OCR成绩高于Idefics2,在GPU内存充足时适合以文档为主的工作:Idefics2的卡片列出float16下18-21 GB、4位量化下6-9 GB。Idefics3仓库自2024年9月起没有模型更新,只有2024年12月2日的一次模型卡片编辑。许可证因代而异:Idefics2标注Apache-2.0,Idefics3则附带Meta的Llama 3.1条款。内存和许可条款合适时,文档理解选Idefics3;想要Mistral基座选Idefics2;想要更小的占用看SmolVLM;基于Ollama的工作流请看PromptQuorum的[LLaVA评测](/zh/power-local-llm/llava-review)或[Ollama视觉模型指南](/zh/power-local-llm/ollama-vision-models-review)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Idefics-80B模型卡片](https://huggingface.co/HuggingFaceM4/idefics-80b) — Flamingo复现的说明、许可结构、模型规模。',
          '[Idefics2-8b模型卡片](https://huggingface.co/HuggingFaceM4/idefics2-8b) — 上游模型、Apache-2.0标签、关于小10倍的说法、实测峰值GPU内存。',
          '[Idefics3-8B-Llama3模型卡片](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — 上游模型、Apache 2.0说明、基准表、语言字段、Transformers版本。',
          '[arXiv上的Idefics3技术报告](https://arxiv.org/abs/2408.12637) — 提交日期2024年8月22日。',
          '[Transformers的Idefics3文档](https://huggingface.co/docs/transformers/main/zh/model_doc/idefics3) — 当前的使用示例。',
          '[Transformers的Idefics任务指南](https://huggingface.co/docs/transformers/main/en/tasks/idefics) — 示例所用的9B检查点至少需要20 GB GPU内存。',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — Llama 3.1材料的条款,包括7亿月活跃用户条款。',
          '[Ollama的GitHub issue #2183](https://github.com/ollama/ollama/issues/2183)和[issue #3677](https://github.com/ollama/ollama/issues/3677) — 针对Idefics和Idefics2的未解决功能请求。',
          '[vLLM支持的模型](https://docs.vllm.ai/en/latest/models/supported_models/)和[mistral.rs](https://github.com/EricLBuehler/mistral.rs) — Transformers之外的运行环境支持。',
          '[llama.cpp多模态文档](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — 列出SmolVLM,没有列出Idefics。',
          '[SmolVLM-Instruct模型卡片](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — 基于Idefics3的架构、Apache 2.0、最低GPU内存表。',
          '[LLaVA仓库](https://github.com/haotian-liu/LLaVA) — LLaVA-1.5-7B的4位内存数据。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LLaVA评测(2026)](/zh/power-local-llm/llava-review) —— 一款工具生态更完善的类似开源视觉语言模型。',
          '[Ollama视觉模型(2026)](/zh/power-local-llm/ollama-vision-models-review) —— 今天通过Ollama真正可以下载的视觉模型。',
          '[本地视觉模型2026:LLaVA、Llama 3.2 Vision、Qwen3-VL与Ollama多模态配置](/zh/power-local-llm/local-vision-models-llava-ollama-2026) —— 对当前本地视觉模型更广泛的按任务比较。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Idefics评测(2026):HuggingFace开源视觉语言模型,基于模型卡片的对比',
      description:
        'Idefics、Idefics2与Idefics3逐代对比:许可证、模型卡片中的显存数据、开发者公布的基准测试,并说明后来的模型SmolVLM的位置。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/idefics-review',
      inLanguage: 'zh',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '正在评估开源视觉语言模型的开发者和研究人员' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/zh/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/zh/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Idefics评测(2026)', item: 'https://www.promptquorum.com/zh/power-local-llm/idefics-review' },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-07',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/idefics-review-hero-ko.webp',
    title: 'Idefics 리뷰: HuggingFace의 오픈 비전-언어 모델, 모델 카드로 비교합니다',
    seoTitle: 'Idefics 리뷰: Idefics2와 Idefics3 비교',
    intro:
      'Idefics는 HuggingFace M4 팀이 만든 오픈 비전-언어 모델 계열로, DeepMind의 Flamingo를 오픈 방식으로 재현한 모델로 설계되었습니다. 이 계열에는 원조 Idefics, Idefics2, Idefics3의 세 세대가 있으며 서로 호환되지 않습니다. 세대마다 베이스 언어 모델이 다르고, 실제 라이선스도 다르며, 하드웨어 요구 사항도 크게 다릅니다. 이 리뷰는 지금까지의 경과, 오늘 어떤 버전을 써야 하는지, VRAM 수치, 그리고 특히 리소스가 제한된 로컬 환경에서 Idefics가 적합하지 않은 부분을 다룹니다. 도구 지원 범위가 더 넓은 비슷한 오픈 비전-언어 모델은 PromptQuorum의 [LLaVA 리뷰](/ko/power-local-llm/llava-review)를, Ollama로 비전 모델을 실행하는 방법은 [Ollama 비전 모델 가이드](/ko/power-local-llm/ollama-vision-models-review)를 참조하십시오. 2026년 12월 22일에 Ollama 라이브러리에서 Idefics 페이지는 찾지 못했습니다.',
    metaDescription:
      'Idefics, Idefics2, Idefics3를 라이선스, 모델 카드의 VRAM, 벤치마크로 비교하고 이후에 나온 SmolVLM의 위치도 설명합니다.',
    twitterDescription:
      'Idefics, Idefics2, Idefics3 비교: 세대별 라이선스, Idefics2 모델 카드의 VRAM, 개발자가 발표한 벤치마크, SmolVLM의 위치.',
    audience:
      '오픈 비전-언어 모델을 평가 중이며, 마케팅 주장이 아니라 라이선스 및 하드웨어 트레이드오프를 포함한 Idefics 세 세대의 비교를 원하는 개발자와 연구자를 위한 글입니다.',
    readTime: '11분 소요',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Idefics',
    targetKeywords: [
      'idefics 리뷰',
      'idefics vs idefics2',
      'idefics3 huggingface',
      'idefics 라이선스',
      'idefics vram 요구 사항',
      'huggingface 비전 언어 모델',
      'idefics vs llava',
      'flamingo 오픈 재현',
    ],
    current_models_mentioned: ['Idefics', 'Idefics2', 'Idefics3', 'LLaVA', 'Mistral-7B', 'Llama 3.1', 'SigLIP', 'SmolVLM', 'Flamingo'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      '**Idefics는 HuggingFace M4 팀의 오픈 비전-언어 모델 계열로, DeepMind Flamingo의 오픈 재현으로 만들어졌습니다.** 가장 최신 세대는 Idefics3(8B, 2024년 8월)입니다. 모델 카드는 Apache 2.0을 표기하며 백본에는 Llama 3.1 조건이 적용됩니다. Idefics2 카드는 float16에서 VRAM 18-21 GB를 표기합니다.',
    quickAnswerTop: {
      en: {
        question: 'Idefics란 무엇이며, Idefics, Idefics2, Idefics3 중 무엇을 사용해야 합니까?',
        answer:
          'Idefics는 HuggingFace M4 팀의 오픈 비전-언어 모델 계열이며, 초기 모델 카드는 Deepmind가 개발한 비공개 시각 언어 모델 Flamingo의 오픈 액세스 재현이라고 설명합니다. 대부분의 작업에는 세 세대 중 최신인 Idefics3(8B, 2024년 8월)를 고려할 수 있으며, 모델 카드에는 Idefics2보다 높은 DocVQA와 MathVista 점수가 실려 있습니다. Llama 3.1 조건 없이 Mistral-7B-v0.1 백본을 쓰고 싶다면 Idefics2(8B, 2024년 4월)가 맞습니다. 최초의 Idefics(9B/80B, 2023년)는 가장 오래된 세대이며, 모델 카드는 LLaMA(1) 가중치에 비상업적 연구용 라이선스가 적용된다고 언급합니다. PromptQuorum은 2026년 12월 22일에 Ollama 라이브러리에서 Idefics 페이지를 찾지 못했습니다.',
        bullets: [
          '세 세대가 있습니다: Idefics(2023년, 9B/80B), Idefics2(2024년 4월, 8B), Idefics3(2024년 8월, 8B). 2026년 12월 22일에 읽은 각 HuggingFace 모델 카드에 따른 내용입니다.',
          'Idefics3가 가장 최신입니다. 모델 카드에는 DocVQA가 Idefics2의 74.0 대비 87.7로 실려 있습니다(개발자가 발표한 점수).',
          '라이선스: Idefics2 카드는 Apache-2.0(Mistral-7B-v0.1 백본)을 표기합니다. Idefics3 카드는 체크포인트를 Apache 2.0으로 공개한다고 하며, 백본 Llama-3.1-8B-Instruct에는 Meta의 Llama 3.1 라이선스 조건이 적용됩니다.',
          '최초 Idefics 카드는 LLaMA(1) 가중치에 비상업적 연구용 라이선스가 적용된다고 언급하며, HuggingFace 라이선스 태그는 "other"입니다.',
          'VRAM: Idefics2 모델 카드는 FlashAttention-2를 쓴 float16에서 최대 GPU 메모리 18.1-21.0 GB, 4비트 양자화에서 6.0-8.9 GB를 표기합니다(H100 측정).',
          'PromptQuorum은 Ollama 라이브러리에서 Idefics 페이지를 찾지 못했습니다. Ollama 이슈 #2183과 #3677은 아직 열려 있는 기능 요청입니다.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: '역사: HuggingFace M4와 Flamingo 재현', anchor: 'history' },
      { label: 'Idefics vs Idefics2 vs Idefics3: 실제로 무엇이 바뀌었습니까', anchor: 'versions' },
      { label: '벤치마크: Idefics3와 Idefics2 (개발자 발표)', anchor: 'benchmarks' },
      { label: '라이선스 세부 사항: 단순한 Apache-2.0이 아닙니다', anchor: 'license' },
      { label: '실제 사용 예시: Transformers 라이브러리', anchor: 'usage-example' },
      { label: 'VRAM 및 하드웨어 요구 사항', anchor: 'vram-guidance' },
      { label: 'Idefics가 적합하지 않은 경우', anchor: 'limitations' },
      { label: '대안 및 경쟁 제품', anchor: 'alternatives' },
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
            text: 'Idefics는 HuggingFace M4 팀이 DeepMind의 Flamingo를 오픈으로 재현한 모델이며, 가장 최신 세대는 Idefics3(8B, 2024년 8월)입니다. 라이선스 조건과 VRAM 수치는 세 세대마다 다릅니다.',
          },
          {
            type: 'plain-terms',
            text: 'Idefics는 HuggingFace가 만든 AI 모델 계열로, LLaVA와 마찬가지로 이미지를 보고 그에 관한 질문에 답할 수 있습니다. 이 리뷰는 세 버전 중 무엇을 써야 하는지, GPU 메모리가 얼마나 필요한지, 어떤 점이 부족한지를 설명합니다.',
          },
        ],
        items: [
          '세 세대가 있습니다: Idefics(2023년), Idefics2(2024년 4월), Idefics3(2024년 8월). 각각 별개의 모델이며 단순 업그레이드가 아닙니다.',
          'Idefics3가 가장 최신 세대이며, 모델 카드에는 Idefics2보다 높은 OCR 및 문서 점수가 실려 있습니다(개발자 발표, 벤치마크 절 참조).',
          '라이선스는 세대마다 다릅니다. 최초 카드는 LLaMA(1) 가중치에 비상업적 연구용 라이선스를 언급하고, Idefics2 카드는 Apache-2.0을, Idefics3 카드는 Apache 2.0을 표기하며 백본 Llama-3.1-8B-Instruct에는 Llama 3.1 라이선스 조건이 적용됩니다.',
          'VRAM: Idefics2 모델 카드는 float16에서 18-21 GB, 4비트 양자화에서 6-9 GB를 표기합니다. LLaVA의 README는 LLaVA-1.5-7B를 4비트로 쓸 때 8 GB 미만이라고 밝힙니다.',
          'PromptQuorum은 Ollama 라이브러리에서 Idefics 페이지를 찾지 못했으며, Ollama 이슈 #2183과 #3677은 열려 있는 기능 요청입니다. Idefics3를 기반으로 한 이후의 HuggingFace 모델 SmolVLM은 llama.cpp 문서에 실려 있습니다.',
          '적합한 용도: GPU 메모리가 충분한 환경에서의 문서 중심 OCR과 다중 이미지 추론입니다. 리소스가 제한되거나 실시간성이 필요한 로컬 환경에는 맞지 않습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '유지보수 중단 가능성 경고: Idefics3 저장소(Idefics 계열 중 최신)의 마지막 변경은 2024년 12월 2일의 모델 카드 편집이며, 모델 파일은 2024년 9월 또는 그 이전의 것입니다. 프로젝트가 더 이상 유지되지 않을 수 있고, HuggingFace의 이후 작업은 SmolVLM 시리즈입니다. 의존하기 전에 모델 카드를 확인하십시오.',
          },
          {
            type: 'note',
            text: 'PromptQuorum은 2026년 12월 22일에 idefics-80b, idefics2-8b, Idefics3-8B-Llama3의 HuggingFace 모델 카드와 Transformers 문서, Ollama 이슈 트래커를 읽었습니다. PromptQuorum은 자체 벤치마크를 실행하지 않았으며, 정확한 링크는 출처 절에 있습니다.',
          },
        ],
      },
      history: {
        id: 'history',
        title: '역사: HuggingFace M4와 Flamingo 재현',
        content: [
          '**최초 [Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b)의 모델 카드는 Deepmind가 개발한 비공개 시각 언어 모델 Flamingo의 오픈 액세스 재현이라고 설명합니다.** HuggingFace M4 팀이 2023년에 9B와 80B 두 가지 크기로 공개했으며, 비전 인코더와 LLaMA(1) 언어 모델 백본을 결합했습니다.',
          '**모델 카드에 따르면 최초 Idefics는 혼합 라이선스입니다.** 카드는 CLIP 비전 인코더와 추가 가중치를 MIT로 표기하고, LLaMA(1) 가중치에는 Meta의 비상업적 연구용 라이선스가 적용된다고 밝힙니다. 이 라이선스는 사용자가 Meta에 직접 신청해야 합니다. 상업적 사용을 계획한다면 카드와 Meta의 조건을 읽어 보시기 바랍니다.',
          '**Idefics2(8B, 2024년 4월)**는 LLaMA(1) 백본을 [Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1)로 바꾸고 [SigLIP](https://huggingface.co/google/siglip-so400m-patch14-384) 비전 인코더와 결합했습니다. [모델 카드](https://huggingface.co/HuggingFaceM4/idefics2-8b)는 Apache-2.0을 표기하며 두 상위 모델도 Apache-2.0이어서 최초 모델의 LLaMA(1) 제한을 피합니다. 카드는 10배 작은 모델로 Idefics1보다 성능이 크게 향상되었다고 설명합니다.',
          '**Idefics3(8B, 2024년 8월)**는 SigLIP 비전 인코더를 유지하고 언어 백본을 [Meta-Llama-3.1-8B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct)로 바꿨습니다. [기술 보고서](https://arxiv.org/abs/2408.12637)는 2024년 8월 22일 arXiv에 게재되었습니다. [모델 카드](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)에는 문서, OCR, 추론 벤치마크에서 Idefics2보다 높은 점수가 실려 있으며(아래 참조) Transformers 4.46 초과 버전을 명시합니다.',
        ],
        faqs: [
          {
            q: 'Idefics는 DeepMind의 Flamingo를 재현한 것입니까?',
            a: '예. 최초 Idefics의 모델 카드는 Deepmind가 개발한 비공개 시각 언어 모델 Flamingo의 오픈 액세스 재현이라고 설명합니다. Idefics2와 Idefics3는 같은 HuggingFace M4 팀의 이후 모델이며, 각 카드가 자체 아키텍처를 설명합니다.',
          },
        ],
      },
      versions: {
        id: 'versions',
        title: 'Idefics vs Idefics2 vs Idefics3: 실제로 무엇이 바뀌었습니까',
        content: [
          '세 세대는 버전만 올라간 하나의 모델이 아니라 백본이 서로 다른 별개의 모델입니다. 아래는 2026년 12월 22일에 읽은 HuggingFace 모델 카드의 내용입니다.',
        ],
        itemHeadings: true,
        columns: ['버전', '출시', '베이스', '비고'],
        rows: [
          {
            '버전': '[Idefics](https://huggingface.co/HuggingFaceM4/idefics-80b)(9B/80B)',
            '출시': '2023년',
            '베이스': 'LLaMA(1) + 자체 비전 인코더',
            '비고': 'LLaMA(1)는 비상업적 연구용 라이선스. 가장 오래됨',
          },
          {
            '버전': '[Idefics2](https://huggingface.co/HuggingFaceM4/idefics2-8b)(8B)',
            '출시': '2024년 4월',
            '베이스': 'Mistral-7B-v0.1 + SigLIP',
            '비고': '카드상 Apache-2.0. Idefics1보다 10배 작음',
          },
          {
            '버전': '[Idefics3](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3)(8B)',
            '출시': '2024년 8월',
            '베이스': 'Llama-3.1-8B-Instruct + SigLIP',
            '비고': '카드상 DocVQA/MathVista 더 높음. Llama 3.1 조건',
          },
        ],
        note: 'PromptQuorum은 2026년 12월 22일에 "Idefics4"의 존재를 보여 주는 정보를 찾지 못했습니다. HuggingFace에서 검색하면 같은 이름의 관련 없는 사용자 저장소 하나만 나오며, HuggingFaceM4 조직의 Idefics 계열 저장소 중에서는 Idefics3가 가장 최신입니다. HuggingFace의 이후 모델 시리즈는 SmolVLM이며 대안 표에 실었습니다.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Idefics3와 Idefics2: 개발자가 발표한 벤치마크',
        content: [
          'Idefics3 모델 카드는 기술 요약의 다섯 가지 벤치마크 모두에서 Idefics3-8B가 Idefics2-8B보다 높은 점수라고 밝힙니다. 점수는 개발자가 발표한 것이며, PromptQuorum은 이 벤치마크를 실행하지 않았습니다.',
        ],
        columns: ['벤치마크', 'Idefics2-8B', 'Idefics3-8B'],
        rows: [
          { '벤치마크': 'MMMU (val)', 'Idefics2-8B': '45.2', 'Idefics3-8B': '46.6' },
          { '벤치마크': 'MathVista (test)', 'Idefics2-8B': '52.2', 'Idefics3-8B': '58.4' },
          { '벤치마크': 'MMStar (val)', 'Idefics2-8B': '49.5', 'Idefics3-8B': '55.9' },
          { '벤치마크': 'DocVQA (test)', 'Idefics2-8B': '74.0', 'Idefics3-8B': '87.7' },
          { '벤치마크': 'TextVQA (val)', 'Idefics2-8B': '73.0', 'Idefics3-8B': '74.9' },
        ],
        note: '출처: Idefics3-8B-Llama3 모델 카드(2026년 12월 22일에 읽음). 차이가 가장 큰 항목은 DocVQA입니다(87.7 대 74.0).',
      },
      license: {
        id: 'license',
        title: '라이선스 세부 사항: 단순한 Apache-2.0이 아닙니다',
        content: [
          'PromptQuorum 디렉터리의 Idefics 항목은 "Apache 2.0"을 표기하고 Idefics3 저장소로 연결되며, 그 모델 카드는 체크포인트를 Apache 2.0으로 공개한다고 밝힙니다. 실제 라이선스 상황은 세대마다 다릅니다.',
          '**Idefics2가 가장 단순합니다.** 모델 카드는 Apache-2.0을 표기하며, 상위 모델인 언어 백본 Mistral-7B-v0.1과 SigLIP 비전 인코더도 Apache-2.0입니다.',
          '**Idefics3에는 한 겹이 더 있습니다.** 모델 카드는 체크포인트를 Apache 2.0으로 공개한다고 밝히고, 상위 모델로 Meta-Llama-3.1-8B-Instruct를 명시합니다. Meta의 [Llama 3.1 Community License](https://www.llama.com/llama3_1/license/)는 Llama 3.1 자료에 적용되며, 허용 가능 사용 정책을 포함하며, Llama 3.1 출시일 기준으로 라이선스 이용자(또는 계열사)의 제품·서비스가 직전 달력 월에 월간 활성 사용자 7억 명을 넘었다면 Meta에 라이선스를 요청해야 합니다. 배포하는 파생물에는 표기와 명칭 조건도 붙습니다(라이선스 본문 참조). Idefics3를 상업적으로 배포한다면 Meta의 라이선스와 모델 카드를 읽고 필요하면 법률 전문가와 상담하시기 바랍니다.',
          '**최초 Idefics가 가장 제한적입니다.** 모델 카드에 따르면 LLaMA(1) 가중치에는 연구 중심의 비상업적 라이선스가 적용되며 Meta에 신청해야 하고, CLIP 비전 인코더와 추가 가중치는 MIT입니다. 저장소의 HuggingFace 라이선스 태그는 "other"입니다. 상업적 계획을 세우기 전에 카드를 읽으시기 바랍니다.',
        ],
        faqs: [
          {
            q: 'Idefics는 상업적으로 무료로 사용할 수 있습니까?',
            a: '모델 카드에 따르면 세대마다 다릅니다. Idefics2 카드는 Apache-2.0을 표기합니다. Idefics3 카드는 Apache 2.0을 표기하며, 백본 Llama-3.1-8B-Instruct에는 Meta의 Llama 3.1 Community License가 적용되고 월간 활성 사용자가 7억 명을 넘으면 라이선스를 요청해야 한다는 조항이 있습니다. 최초 Idefics 카드는 LLaMA(1) 가중치에 비상업적 연구용 라이선스를 언급합니다.',
          },
        ],
      },
      usageExample: {
        id: 'usage-example',
        title: '실제 사용 예시: Transformers 라이브러리',
        content: [
          'Idefics3는 2026년 12월 22일에 읽은 [Transformers의 Idefics3 문서](https://huggingface.co/docs/transformers/main/ko/model_doc/idefics3)와 같이 Hugging Face Transformers의 `AutoModelForImageTextToText`와 `AutoProcessor`로 불러옵니다. 모델 카드는 Transformers 4.46 초과를 명시하며 이전의 `AutoModelForVision2Seq` 클래스를 그대로 보여 줍니다. PromptQuorum은 이 코드를 실행하지 않았습니다.',
        ],
        codeBlock: `# Transformers의 Idefics3 문서를 바탕으로 수정함. PromptQuorum은 실행하지 않음

# pip install transformers pillow torch accelerate

from transformers import AutoProcessor, AutoModelForImageTextToText
from PIL import Image
import torch

model_id = "HuggingFaceM4/Idefics3-8B-Llama3"

processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForImageTextToText.from_pretrained(
    model_id,
    dtype=torch.bfloat16,
    device_map="auto",
)

image = Image.open("photo.jpg")

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image"},
            {"type": "text", "text": "What is in this image?"},
        ],
    },
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(text=prompt, images=[image], return_tensors="pt").to(model.device)

generated_ids = model.generate(**inputs, max_new_tokens=200)
generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
print(generated_text[0])`,
        codeLanguage: 'python',
        note: '이 예시는 Transformers의 Idefics3 문서를 따라 PromptQuorum이 수정한 것입니다. Transformers API는 릴리스마다 바뀌므로, 연동 스크립트를 작성하기 전에 최신 문서와 비교하시기 바랍니다.',
        items: [
          '**Ollama를 쓰는 방법은 찾지 못했습니다.** Idefics는 Transformers로 실행합니다. 다른 런타임에는 각자의 지원이 있습니다. [vLLM 지원 모델 목록](https://docs.vllm.ai/en/latest/models/supported_models/)에는 `Idefics3ForConditionalGeneration`이 있고, [mistral.rs](https://github.com/EricLBuehler/mistral.rs)에는 Idefics 2와 Idefics 3 예시가 있습니다. FAQ를 참조하십시오.',
          '**이미지 해상도 설정에 따라 메모리 사용량이 달라집니다.** Idefics3 카드는 `size={"longest_edge": N*364}` 설정을 설명하고, Idefics2 카드는 이미지 분할을 끄는 것을 메모리를 줄이는 방법으로 설명합니다.',
        ],
      },
      vramGuidance: {
        id: 'vram-guidance',
        title: 'VRAM 및 하드웨어 요구 사항',
        content: [
          'Idefics2 모델 카드에는 H100에서 측정한 최대 GPU 메모리가 실려 있습니다. PromptQuorum은 Idefics3 카드에서 같은 표를 찾지 못했습니다. Idefics3도 8B 파라미터이지만 수치는 다를 수 있습니다.',
        ],
        columns: ['구성', '대략적인 VRAM', '비고'],
        rows: [
          { '구성': 'float16 + FlashAttention-2', '대략적인 VRAM': '18.1 / 21.0 GB', '비고': '이미지 분할 없음/있음 (Idefics2 카드)' },
          { '구성': 'float32, FlashAttention-2 없음', '대략적인 VRAM': '최대 54.9 GB', '비고': '이미지 분할 있음 (Idefics2 카드)' },
          { '구성': '4비트(bitsandbytes) + FA2', '대략적인 VRAM': '6.0 / 8.9 GB', '비고': '이미지 분할 없음/있음 (Idefics2 카드)' },
          { '구성': 'LLaVA-1.5-7B, 4비트 (비교용)', '대략적인 VRAM': '8 GB 미만', '비고': 'LLaVA README. [LLaVA 리뷰](/ko/power-local-llm/llava-review) 참조' },
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 이 페이지를 위해 하드웨어 벤치마크를 실행하지 않았습니다. Idefics 행은 Idefics2 모델 카드(H100, 최대 GPU 메모리)에서, LLaVA 행은 4비트 양자화를 쓴 README에서 가져왔으므로 행끼리 같은 조건의 비교는 아닙니다. Transformers의 [작업 가이드](https://huggingface.co/docs/transformers/v4.57.1/ko/tasks/idefics)는 예시에서 쓰는 9B 체크포인트가 양자화 없이 최소 20 GB의 GPU 메모리를 필요로 한다고 밝힙니다.',
          },
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Idefics가 적합하지 않은 경우',
        content: [
          'Idefics3는 유능한 오픈 비전-언어 모델이지만, 다음과 같은 상황에는 맞지 않습니다:',
        ],
        items: [
          '**GPU 예산이 빠듯한 경우.** Idefics2 카드는 float16에서 최대 18-21 GB, 4비트 양자화에서 6-9 GB를 표기합니다. LLaVA의 README는 LLaVA-1.5-7B를 4비트로 쓸 때 8 GB 미만이라고 밝히고, SmolVLM 카드는 SmolVLM의 최소 GPU RAM을 5.02 GB로 표기합니다. 8 GB 이하의 GPU에서는 Idefics에 4비트 양자화가 필요하며 정확도가 다소 떨어질 수 있습니다.',
          '**낮은 지연 시간이 필요한 용도.** PromptQuorum은 Idefics 카드에서 지연 시간 수치를 찾지 못했습니다. 이미지를 여러 하위 이미지로 나누는 모델은 이미지당 연산량이 많고, 작은 모델은 메모리를 덜 씁니다(SmolVLM 카드에는 moondream2가 3.87 GB, SmolVLM이 5.02 GB로 실려 있습니다).',
          '**Ollama나 llama.cpp 워크플로.** PromptQuorum은 Ollama 라이브러리에서 Idefics 페이지를 찾지 못했으며, Ollama 이슈 #2183과 #3677은 열려 있는 기능 요청입니다. llama.cpp 멀티모달 문서에는 SmolVLM이 실려 있고 Idefics는 없습니다. 지금 받을 수 있는 모델은 PromptQuorum의 [Ollama 비전 모델 가이드](/ko/power-local-llm/ollama-vision-models-review)를 참조하십시오.',
          '**모든 버전이 같은 라이선스라고 가정하는 것.** 배포하려는 세대를 확인하고 그 세대의 모델 카드를 읽으십시오. 특히 Idefics3 뒤에 있는 Llama 3.1 라이선스 조건이 중요합니다.',
          '**한국어 등 다른 언어의 프롬프트.** Idefics2와 Idefics3 모델 카드는 언어를 영어로 표기합니다("Language(s) (NLP): en"). 카드는 다른 언어에 대해 아무것도 밝히지 않으므로, 한국어 프롬프트나 한국어 문서를 쓴다면 의존하기 전에 직접 시험하십시오.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '대안 및 경쟁 제품',
        itemHeadings: true,
        columns: ['도구', '가장 적합한 용도', '라이선스'],
        rows: [
          {
            '도구': '[LLaVA](/ko/power-local-llm/llava-review)',
            '가장 적합한 용도': 'Ollama와 llama.cpp 패키징을 포함한 더 넓은 도구 지원. README는 7B를 4비트로 쓸 때 8 GB 미만이라고 밝힘',
            '라이선스': 'Apache-2.0(코드); 체크포인트는 베이스 모델에 따라 다름',
          },
          {
            '도구': '[Ollama의 비전 모델](/ko/power-local-llm/ollama-vision-models-review)',
            '가장 적합한 용도': '`ollama pull`/`ollama run`으로 가장 간단하게 로컬 환경 구성. 2026년 12월 22일에 Idefics 페이지는 없었음',
            '라이선스': '모델에 따라 다름',
          },
          {
            '도구': '[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)',
            '가장 적합한 용도': 'Idefics3 기반의 더 작은 HuggingFace 모델(카드에 따르면). llama.cpp 문서에 수록',
            '라이선스': 'Apache-2.0',
          },
          {
            '도구': '[MLC Chat](/ko/power-local-llm/mlc-chat-review)',
            '가장 적합한 용도': '기기 내 채팅 앱. PromptQuorum 리뷰에 따르면 공식 비전 지원 없음',
            '라이선스': 'Apache-2.0',
          },
          {
            '도구': '클라우드 VLM API(GPT-4o, Claude, Gemini 비전)',
            '가장 적합한 용도': '로컬 구성이 필요 없음. 프롬프트와 이미지가 공급업체로 전송됨',
            '라이선스': '독점(유료 API)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Idefics란 무엇입니까?',
            a: 'Idefics는 HuggingFace M4 팀이 만든 오픈 비전-언어 모델 계열로, DeepMind의 Flamingo를 오픈 방식으로 재현한 모델로 설계되었습니다. 세 세대가 있습니다: 원조 Idefics(2023년, 9B/80B), Idefics2(2024년 4월, 8B), Idefics3(2024년 8월, 8B).',
          },
          {
            q: 'Idefics, Idefics2, Idefics3 중 어떤 버전을 사용해야 합니까?',
            a: '대부분의 작업에는 Idefics3입니다. 모델 카드에 Idefics2보다 높은 문서 및 OCR 점수가 실려 있습니다. Llama 3.1 조건 없이 Mistral-7B-v0.1 백본을 쓰고 싶다면 Idefics2입니다. 최초 Idefics는 가장 오래되었으며, 카드는 LLaMA(1) 가중치에 비상업적 연구용 라이선스를 언급합니다.',
          },
          {
            q: 'Idefics는 완전한 오픈소스이며 상업적으로 무료로 사용할 수 있습니까?',
            a: '모델 카드에 따르면 세대마다 다릅니다. Idefics2 카드는 Apache-2.0을 표기합니다. Idefics3 카드는 Apache 2.0을 표기하며, 백본 Llama-3.1-8B-Instruct에는 Meta의 Llama 3.1 Community License가 적용되고 월간 활성 사용자 7억 명 초과 시 라이선스를 요청해야 한다는 조항이 있습니다. 최초 Idefics 카드는 LLaMA(1) 가중치에 비상업적 연구용 라이선스를 언급합니다.',
          },
          {
            q: 'Idefics에는 얼마나 많은 VRAM이 필요합니까?',
            a: 'Idefics2 모델 카드는 FlashAttention-2를 쓴 float16에서 최대 GPU 메모리 18.1 GB(이미지 분할 시 21.0 GB), bitsandbytes 4비트 양자화에서 6.0-8.9 GB를 표기하며, 모두 H100에서 측정한 값입니다. PromptQuorum은 Idefics3 카드에서 이런 표를 찾지 못했습니다. LLaVA의 README는 LLaVA-1.5-7B를 4비트로 쓸 때 8 GB 미만이라고 밝힙니다.',
          },
          {
            q: 'Idefics를 Ollama를 통해 실행할 수 있습니까?',
            a: 'PromptQuorum은 2026년 12월 22일에 Ollama 라이브러리에서 Idefics 페이지를 찾지 못했으며, Ollama 이슈 #2183(최초 Idefics)과 #3677(Idefics2)은 열려 있는 기능 요청입니다. Idefics는 Hugging Face Transformers로 실행합니다. 다른 런타임은 다음 질문을 참조하십시오.',
          },
          {
            q: 'Idefics는 DeepMind의 Flamingo를 기반으로 합니까?',
            a: '예. 최초 Idefics의 모델 카드는 Deepmind가 개발한 비공개 시각 언어 모델 Flamingo의 오픈 액세스 재현이라고 설명합니다. Idefics2와 Idefics3는 같은 HuggingFace M4 팀의 이후 모델입니다.',
          },
          {
            q: 'Idefics3를 Transformers 밖에서 실행할 수 있나요?',
            a: '일부는 가능합니다. vLLM 지원 모델 목록에는 Idefics3ForConditionalGeneration과 HuggingFaceM4/Idefics3-8B-Llama3가 있고, mistral.rs 프로젝트에는 Idefics 2와 Idefics 3 예시가 있습니다. llama.cpp 멀티모달 문서에는 SmolVLM과 SmolVLM2가 실려 있고 Idefics는 없습니다. PromptQuorum은 이 중 어느 것도 실행하지 않았습니다.',
          },
          {
            q: 'Idefics3보다 새로운 HuggingFace 모델이 있나요?',
            a: 'HuggingFace는 이후 SmolVLM과 SmolVLM2를 공개했습니다. SmolVLM 카드는 아키텍처가 Idefics3를 기반으로 하고 체크포인트를 Apache 2.0으로 공개한다고 밝힙니다. PromptQuorum은 SmolVLM이 Idefics를 대체한다는 설명을 찾지 못했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          '모델 카드에 따르면 Idefics3는 Idefics 계열의 최신 세대로, Idefics2보다 문서 및 OCR 점수가 높고 GPU 메모리에 여유가 있다면 문서 중심 작업에 맞습니다. Idefics2 카드는 float16에서 18-21 GB, 4비트 양자화에서 6-9 GB를 표기합니다. Idefics3 저장소에는 2024년 9월 이후 모델 업데이트가 없고 2024년 12월 2일의 모델 카드 편집만 있습니다. 라이선스는 세대마다 다릅니다. Idefics2는 Apache-2.0을 표기하고, Idefics3에는 Meta의 Llama 3.1 조건이 더해집니다. 메모리와 라이선스 조건이 맞으면 문서 이해에는 Idefics3를, Mistral 백본을 원하면 Idefics2를, 더 작은 규모를 원하면 SmolVLM을 선택하십시오. Ollama 기반 워크플로에는 PromptQuorum의 [LLaVA 리뷰](/ko/power-local-llm/llava-review)나 [Ollama 비전 모델 가이드](/ko/power-local-llm/ollama-vision-models-review)를 참조하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Idefics-80B 모델 카드](https://huggingface.co/HuggingFaceM4/idefics-80b) — Flamingo 재현 설명, 라이선스 구조, 모델 크기.',
          '[Idefics2-8b 모델 카드](https://huggingface.co/HuggingFaceM4/idefics2-8b) — 상위 모델, Apache-2.0 태그, 10배 작다는 설명, 측정된 최대 GPU 메모리.',
          '[Idefics3-8B-Llama3 모델 카드](https://huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3) — 상위 모델, Apache 2.0 설명, 벤치마크 표, 언어 필드, Transformers 버전.',
          '[arXiv의 Idefics3 기술 보고서](https://arxiv.org/abs/2408.12637) — 제출일 2024년 8월 22일.',
          '[Transformers의 Idefics3 문서](https://huggingface.co/docs/transformers/main/ko/model_doc/idefics3) — 현재 사용 예시.',
          '[Transformers의 Idefics 작업 가이드](https://huggingface.co/docs/transformers/v4.57.1/ko/tasks/idefics) — 예시의 9B 체크포인트에 최소 20 GB의 GPU 메모리.',
          '[Meta Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) — Llama 3.1 자료의 조건(월간 활성 사용자 7억 명 조항 포함).',
          '[Ollama GitHub 이슈 #2183](https://github.com/ollama/ollama/issues/2183)와 [이슈 #3677](https://github.com/ollama/ollama/issues/3677) — Idefics와 Idefics2에 대한 열려 있는 기능 요청.',
          '[vLLM 지원 모델](https://docs.vllm.ai/en/latest/models/supported_models/)과 [mistral.rs](https://github.com/EricLBuehler/mistral.rs) — Transformers 밖의 런타임 지원.',
          '[llama.cpp 멀티모달 문서](https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) — SmolVLM이 실려 있고 Idefics는 없음.',
          '[SmolVLM-Instruct 모델 카드](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct) — Idefics3 기반 아키텍처, Apache 2.0, 최소 GPU RAM 표.',
          '[LLaVA 저장소](https://github.com/haotian-liu/LLaVA) — LLaVA-1.5-7B의 4비트 메모리 수치.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[LLaVA 리뷰(2026)](/ko/power-local-llm/llava-review) — 도구 지원 범위가 더 넓은 비슷한 오픈 비전-언어 모델.',
          '[Ollama 비전 모델(2026)](/ko/power-local-llm/ollama-vision-models-review) — 오늘날 Ollama를 통해 실제로 pull 가능한 비전 모델.',
          '[로컬 비전 모델 2026: LLaVA, Llama 3.2 Vision, Qwen3-VL & Ollama 멀티모달 설정](/ko/power-local-llm/local-vision-models-llava-ollama-2026) — 현재 로컬 비전 모델 전반을 작업별로 폭넓게 비교.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Idefics 리뷰(2026): HuggingFace의 오픈 비전-언어 모델, 모델 카드로 비교하다',
      description:
        'Idefics, Idefics2, Idefics3를 라이선스, 모델 카드의 VRAM, 벤치마크로 비교하고 이후에 나온 SmolVLM의 위치도 설명합니다.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/idefics-review',
      inLanguage: 'ko',
      datePublished: '2026-09-07',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '오픈 비전-언어 모델을 평가 중인 개발자와 연구자' },
      about: [
        { '@type': 'Thing', name: 'Idefics' },
        { '@type': 'Thing', name: 'Vision-language model' },
        { '@type': 'Thing', name: 'HuggingFace' },
        { '@type': 'Thing', name: 'Multimodal AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ko/power-local-llm/idefics-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Idefics 리뷰(2026)', item: 'https://www.promptquorum.com/ko/power-local-llm/idefics-review' },
      ],
    },
  },
}
