// Auto-generated from src/lib/local-llms/content.ts
// Slug: fine-tuning-local-llms-lora
// Generated: refreshed 2026-12-11

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "LoRA Fine-Tuning for Local LLMs 2026: Unsloth, TRL and MLX Guide",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-en.webp",
    "dateModified": "2026-12-11",
    "seoTitle": "LoRA Fine-Tuning Local LLMs 2026: Unsloth, TRL, MLX",
    "intro": "LoRA (Low-Rank Adaptation) fine-tunes a model by training small adapter matrices while the original weights stay frozen. QLoRA also loads the base model in 4-bit. Per the Unsloth requirements page, an 8B model needs a minimum of 6 GB VRAM with QLoRA and 22 GB with 16-bit LoRA. This guide lists current tool versions, a code example for Unsloth and TRL, the MLX route for Apple Silicon, GGUF export for Ollama, and when RAG is the better choice.",
    "metaDescription": "Fine-tune a local LLM with LoRA or QLoRA: Unsloth lists 6 GB VRAM as the minimum for 8B. Unsloth and TRL code, MLX on Mac, GGUF export, LoRA vs RAG.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRA trains small adapter matrices on top of frozen base weights; QLoRA does the same on a 4-bit base model.** Per the Unsloth requirements page, an 8B model needs a minimum of 6 GB VRAM with QLoRA and 22 GB with 16-bit LoRA. This page shows how to train with Unsloth and TRL, how to train on a Mac with MLX, how to export to GGUF for Ollama, and how to choose between fine-tuning and RAG.",
    "audience": "Engineers deploying local LLMs in production or enterprise environments",
    "readTime": "13 min read",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA fine-tuning",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "What Is LoRA?",
        "anchor": "#what-is-lora"
      },
      {
        "label": "What Is QLoRA?",
        "anchor": "#qlora"
      },
      {
        "label": "Which Tool Versions Are Current?",
        "anchor": "#tool-versions"
      },
      {
        "label": "When to Fine-Tune vs RAG",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "Preparing Training Data",
        "anchor": "#training-data"
      },
      {
        "label": "LoRA Training Setup",
        "anchor": "#training-setup"
      },
      {
        "label": "Hyperparameter Tuning",
        "anchor": "#hyperparameters"
      },
      {
        "label": "Evaluation and Testing",
        "anchor": "#evaluation"
      },
      {
        "label": "Common Mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Common Questions",
        "anchor": "#faq"
      },
      {
        "label": "Related Reading",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LoRA fine-tuning trains small adapter matrices on a frozen base model, and QLoRA does so on a 4-bit base, which lowers the minimum VRAM for an 8B model to 6 GB per Unsloth's requirements page."
          },
          {
            "type": "plain-terms",
            "text": "Retraining every weight of a large model needs far more memory than most PCs have. LoRA leaves the original weights untouched and trains a small add-on instead, and QLoRA also compresses the original model to 4-bit so it fits on a smaller GPU. The result is a small adapter file that you can keep separate or merge into the model."
          }
        ],
        "items": [
          "LoRA trains small adapter matrices while the base weights stay frozen. The LoRA paper reports up to 10,000 times fewer trainable parameters and 3 times less GPU memory than full fine-tuning of GPT-3 175B (Hu et al., 2021).",
          "Minimum VRAM per Unsloth: QLoRA needs 3.5 GB (3B), 6 GB (8B), 8.5 GB (14B) and 41 GB (70B); 16-bit LoRA needs 8, 22, 33 and 164 GB. Real needs grow with batch size and sequence length.",
          "Tools: Unsloth (NVIDIA; AMD, Intel and Apple Silicon via its guides), Hugging Face TRL with PEFT, Axolotl (YAML configs) and MLX-LM (Apple Silicon).",
          "Start with r=16, learning rate 2e-4 and 1-3 epochs, the values Unsloth's guide suggests, then evaluate on held-out examples.",
          "Export the result as a GGUF file for Ollama or llama.cpp, and read the base model licence before you share anything."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "How Does LoRA Work?",
        "content": [
          "**LoRA adds small trainable adapter matrices next to the frozen original weights.** Only the adapters are updated during training.",
          "The number of trainable parameters depends on the rank r and on which layers you adapt. The LoRA paper reports up to 10,000 times fewer trainable parameters and 3 times less GPU memory than full fine-tuning of GPT-3 175B with Adam ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "After training you can keep the adapter separate (Unsloth's guide describes it as a small file of about 100 MB) or merge it into the base weights to get one standalone model.",
          "LoRA is typically used to change behavior, tone and output format. For facts that change often, retrieval (RAG) is usually the better fit."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "What Is QLoRA (4-Bit Quantized LoRA)?",
        "content": [
          "**QLoRA loads the frozen base model in 4-bit and trains LoRA adapters on top.** The QLoRA paper reports fine-tuning a 65B model on a single 48 GB GPU while keeping the task performance of 16-bit fine-tuning ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "The table lists the minimum VRAM that [Unsloth documents](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) per model size. Unsloth notes that some models need more, and that an out-of-memory error is often caused by a batch size that is too high.",
          "**In Unsloth, `load_in_4bit=True` selects QLoRA and `load_in_16bit=True` selects 16-bit LoRA;** only one training method can be enabled at a time.",
          "These are minimums from the vendor documentation, not measurements by PromptQuorum."
        ],
        "rows": [
          {
            "Model size": "3B",
            "QLoRA (4-bit)": "3.5 GB",
            "LoRA (16-bit)": "8 GB"
          },
          {
            "Model size": "8B",
            "QLoRA (4-bit)": "6 GB",
            "LoRA (16-bit)": "22 GB"
          },
          {
            "Model size": "14B",
            "QLoRA (4-bit)": "8.5 GB",
            "LoRA (16-bit)": "33 GB"
          },
          {
            "Model size": "70B",
            "QLoRA (4-bit)": "41 GB",
            "LoRA (16-bit)": "164 GB"
          }
        ],
        "columns": [
          "Model size",
          "QLoRA (4-bit)",
          "LoRA (16-bit)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "Which Tool Versions Are Current?",
        "content": "Latest releases per PyPI and GitHub release pages when this page was updated; each had a release within the last three months. Unsloth's GitHub releases use a separate beta tag, so the table gives its PyPI version.",
        "rows": [
          {
            "Tool": "Unsloth",
            "Use": "LoRA/QLoRA training",
            "Version": "2026.12.7",
            "Released": "2026-12-11"
          },
          {
            "Tool": "TRL",
            "Use": "SFTTrainer",
            "Version": "1.20.0",
            "Released": "2026-12-09"
          },
          {
            "Tool": "PEFT",
            "Use": "LoRA adapters",
            "Version": "0.22.0",
            "Released": "2026-11-19"
          },
          {
            "Tool": "Axolotl",
            "Use": "YAML-driven training",
            "Version": "0.21.1",
            "Released": "2026-10-27"
          },
          {
            "Tool": "MLX-LM",
            "Use": "Apple Silicon training",
            "Version": "0.32.2",
            "Released": "2026-10-16"
          },
          {
            "Tool": "llama.cpp",
            "Use": "GGUF conversion",
            "Version": "b13171",
            "Released": "2026-12-11"
          },
          {
            "Tool": "Ollama",
            "Use": "Runs the result",
            "Version": "0.40.22",
            "Released": "2026-12-05"
          }
        ],
        "columns": [
          "Tool",
          "Use",
          "Version",
          "Released"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "Should You Fine-Tune or Use RAG?",
        "content": [
          "Decision matrix:",
          "Before investing in LoRA fine-tuning, verify that better prompting cannot solve the problem first — prompt engineering is faster, reversible, and model-agnostic. For the full decision framework, see [prompt engineering vs fine-tuning: how to decide](https://www.promptquorum.com/prompt-engineering/prompt-engineering-vs-fine-tuning).",
          "Fine-tuning is one path to keeping a coding workflow productive offline. For the broader offline setup — model, IDE, package cache, docs mirror — see [Local Coding LLM Without Internet](/power-local-llm/local-coding-llm-without-internet)."
        ],
        "rows": [
          {
            "Criteria": "Documents change frequency",
            "Fine-Tuning": "Annual or less",
            "RAG": "Weekly or more"
          },
          {
            "Criteria": "Knowledge requirements",
            "Fine-Tuning": "Model needs deep understanding",
            "RAG": "Retrieval suffices"
          },
          {
            "Criteria": "Training data available",
            "Fine-Tuning": "Clean examples of the target output",
            "RAG": "Any documents work"
          },
          {
            "Criteria": "Cost (long-term)",
            "Fine-Tuning": "Training run per update",
            "RAG": "Embedding and retrieval upkeep"
          },
          {
            "Criteria": "Latency",
            "Fine-Tuning": "Faster (no retrieval)",
            "RAG": "Slower (retrieval + LLM)"
          },
          {
            "Criteria": "Best for",
            "Fine-Tuning": "Code, creative writing, domain style",
            "RAG": "Knowledge bases, Q&A"
          }
        ],
        "columns": [
          "Criteria",
          "Fine-Tuning",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "How Do You Prepare Training Data?",
        "content": [
          "**Training data quality decides the result.** Noisy or inconsistent examples teach the model noisy behavior.",
          "**Size:** there is no universal minimum. Start with a few hundred clean examples, train, evaluate on held-out examples and add data where the model fails.",
          "**Format:** JSONL with one conversation per line in the `messages` format, which TRL accepts for conversational data ([TRL dataset formats](https://huggingface.co/docs/trl/dataset_formats)).",
          "Keep some examples out of training so you can evaluate on data the model has not seen."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Fine-Tuning Setup With Unsloth",
        "content": [
          "Install with `pip install unsloth` (or `uv pip install unsloth --torch-backend=auto`, per the Unsloth README). Unsloth states that it trains up to 2× faster with 70% less VRAM ([Unsloth README](https://github.com/unslothai/unsloth)); PromptQuorum did not benchmark this.",
          "The code uses the current TRL API (`SFTConfig`, `processing_class`, `max_length`) and the LoRA settings from Unsloth's guide. PromptQuorum has not run it on a GPU, so compare it with Unsloth's current notebooks if an argument is rejected. Older tutorials pass `tokenizer=` or `max_seq_length` to `SFTTrainer`; current TRL uses `processing_class=` and `SFTConfig(max_length=...)`.",
          "`SFTConfig` enables bf16 by default when fp16 is not set. On GPUs without bfloat16 support, pass `fp16=True, bf16=False`. The last line exports a Q4_K_M GGUF file for Ollama."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "Key Hyperparameters for LoRA Fine-Tuning",
        "rows": [
          {
            "Hyperparameter": "learning_rate",
            "Recommended Value": "2e-4",
            "Typical Range": "1e-4 – 2e-4",
            "Effect": "Lower is more stable but slower to learn"
          },
          {
            "Hyperparameter": "r (lora_r)",
            "Recommended Value": "16",
            "Typical Range": "8 – 128",
            "Effect": "Higher adds capacity and uses more memory"
          },
          {
            "Hyperparameter": "lora_alpha",
            "Recommended Value": "16",
            "Typical Range": "r – 2×r",
            "Effect": "Unsloth suggests alpha equal to r or 2 times r"
          },
          {
            "Hyperparameter": "lora_dropout",
            "Recommended Value": "0",
            "Typical Range": "0 – 0.1",
            "Effect": "0 is the optimized setting"
          },
          {
            "Hyperparameter": "num_train_epochs",
            "Recommended Value": "1–3",
            "Typical Range": "—",
            "Effect": "More epochs raise the risk of overfitting"
          },
          {
            "Hyperparameter": "batch × accumulation",
            "Recommended Value": "2 × 8",
            "Typical Range": "16 effective",
            "Effect": "Lower the batch size if you run out of memory"
          }
        ],
        "columns": [
          "Hyperparameter",
          "Recommended Value",
          "Typical Range",
          "Effect"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "How Do You Evaluate Fine-Tuned Models?",
        "content": [
          "**Training loss:** Should decrease over epochs. If flat, learning rate may be too low.",
          "**Validation loss:** Should decrease but stay above training loss (normal). If increases, overfitting.",
          "**Manual testing:** Run the fine-tuned model on test examples and compare outputs to expected results.",
          "**Benchmark tasks:** Use standard benchmarks (MMLU, HumanEval) to measure improvement."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "What Are the Most Common Fine-Tuning Mistakes?",
        "items": [
          "**Training on too little or inconsistent data.** Add clean examples where the model fails instead of repeating the same ones.",
          "**Too many epochs.** Unsloth's guide says more than 3 epochs gives diminishing returns and raises overfitting risk for most instruction datasets.",
          "**No held-out evaluation set.** Accuracy measured on the training data says nothing about new inputs.",
          "**Copying old API code.** Older tutorials pass `tokenizer=` or `max_seq_length` to `SFTTrainer`; current TRL uses `processing_class=` and `SFTConfig(max_length=...)`. Check the version table first.",
          "**No saved checkpoints.** Set `output_dir` and `save_steps` in `SFTConfig` so a crash does not cost you hours of training."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Common Questions About LoRA Fine-Tuning",
        "faqs": [
          {
            "q": "How much training data is needed?",
            "a": "There is no universal minimum. Start with a few hundred clean examples, evaluate on held-out examples and add data where the model fails. Quality matters more than quantity."
          },
          {
            "q": "Can I fine-tune on a laptop?",
            "a": "Only with a supported GPU or Apple Silicon. Unsloth lists NVIDIA GPUs with compute capability 7.0 or higher, AMD and Intel through their guides, and Apple Silicon through MLX; its CPU-only mode covers chatting with GGUF models, not training. 6 GB is the QLoRA minimum for an 8B model."
          },
          {
            "q": "How do I merge LoRA adapters into the base model?",
            "a": "With PEFT: `model = model.merge_and_unload()`, then save the model. With Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. The merged model has the full size of the base model, not the adapter size."
          },
          {
            "q": "Can I combine multiple LoRA adapters?",
            "a": "PEFT can load several adapters and combine them, for example with `add_weighted_adapter`. The outcome depends on the adapters and the method, so evaluate the combination before you use it."
          },
          {
            "q": "Is a fine-tuned model better than RAG?",
            "a": "It depends on the job. Fine-tuning changes behavior, tone and output format; RAG supplies current facts from your documents at query time. Many setups use both. Test both on your own examples."
          },
          {
            "q": "What is the difference between LoRA and QLoRA?",
            "a": "LoRA keeps the base model in 16-bit; QLoRA loads it in 4-bit. Per Unsloth, an 8B model needs a minimum of 6 GB VRAM with QLoRA and 22 GB with 16-bit LoRA. The QLoRA paper reports that it keeps the task performance of 16-bit fine-tuning in its experiments. In Unsloth, `load_in_4bit=True` selects QLoRA."
          },
          {
            "q": "How do I use a LoRA fine-tuned model in Ollama?",
            "a": "The code above writes a GGUF file with `save_pretrained_gguf` (Q4_K_M). Create a Modelfile with the line `FROM ./gguf_model/<file>.gguf` (use the file name Unsloth wrote), run `ollama create my-model -f Modelfile`, then `ollama run my-model`. Ollama does not quantize GGUF files on import, so quantize first. If you trained with TRL and PEFT, merge the adapter and convert with llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (Ollama import docs, Unsloth GGUF guide). Test a prompt afterwards to confirm the chat template works."
          },
          {
            "q": "Can I fine-tune a 70B model with LoRA on consumer hardware?",
            "a": "Unsloth lists 41 GB as the minimum for 70B QLoRA and 164 GB for 16-bit LoRA, so a single GPU with 48 GB or more is the practical entry point. The QLoRA paper fine-tuned a 65B model on one 48 GB GPU. Whether two 24 GB cards work depends on the framework's multi-GPU support; check its documentation first."
          },
          {
            "q": "What is LoRA and how does it work?",
            "a": "LoRA (Low-Rank Adaptation) freezes the base model and trains small low-rank matrices added to selected layers. The paper reports up to 10,000 times fewer trainable parameters and 3 times less GPU memory than full fine-tuning of GPT-3 175B."
          },
          {
            "q": "Which tool should I use for LoRA fine-tuning?",
            "a": "It depends on your hardware and workflow. Unsloth targets low VRAM and states up to 2× faster training with 70% less VRAM (its own figures). TRL with PEFT is the Hugging Face library stack. Axolotl drives training from YAML configs. On Apple Silicon, MLX-LM trains with `mlx_lm.lora --model <model> --train --data <dir> --iters 600` and merges with `mlx_lm.fuse --model <model>`; the data directory needs a `train.jsonl`, and a quantized model means QLoRA."
          },
          {
            "q": "What file format do LoRA adapter weights use?",
            "a": "PEFT saves `adapter_model.safetensors` and `adapter_config.json`. The size depends on the rank and the adapted layers; Unsloth's guide describes its adapter as about 100 MB."
          },
          {
            "q": "Can I distribute a LoRA fine-tuned model?",
            "a": "You can share adapter weights without the base model, but users need the base model and both licences apply. Read the base model licence first: Llama models use Meta's own community licence with conditions, and other model families differ. Unsloth states that its core package is Apache 2.0 and that some optional components, such as the Unsloth Studio UI, are AGPL-3.0; check the licence of each component you use."
          },
          {
            "q": "How long does LoRA fine-tuning take?",
            "a": "It depends on model size, dataset size, sequence length and GPU, so no single figure holds. Unsloth's guide uses `max_steps = 60` for a quick check; time that, then scale to your dataset and epochs."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local RAG 2026](/local-llms/local-rag-2026) -- Combine fine-tuning with RAG.",
          "[Prompt Engineering Guide](/prompt-engineering) -- Optimize prompts for fine-tuned models.",
          "[Create Custom Local Models](/local-llms/create-custom-local-models) -- Build models from scratch.",
          "[LLM Quantization Explained](/local-llms/llm-quantization-explained) -- how Q4_K_M and GGUF formats work with fine-tuned models.",
          "[Prompt Engineering for Local Models](/local-llms/prompt-engineering-for-local-models) -- optimize prompts before fine-tuning to establish your accuracy baseline.",
          "[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) -- GPU VRAM requirements for LoRA training at every model size."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — original LoRA paper (up to 10,000 times fewer trainable parameters, 3 times less GPU memory for GPT-3 175B).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — QLoRA paper (65B model on one 48 GB GPU).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — minimum VRAM per model size, supported GPUs and operating systems.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — recommended r, alpha, learning rate, epochs and batch size.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer, SFTConfig and dataset formats.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — LoRA training, fusing and data format on Apple Silicon.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — GGUF export (save_pretrained_gguf) and llama.cpp conversion.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — importing GGUF and safetensors models into Ollama."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LoRA Fine-Tuning for Local LLMs 2026: Unsloth, TRL and MLX Guide",
      "description": "Fine-tune a local LLM with LoRA or QLoRA: Unsloth lists 6 GB VRAM as the minimum for 8B. Unsloth and TRL code, MLX on Mac, GGUF export, LoRA vs RAG.",
      "url": "https://www.promptquorum.com/local-llms/fine-tuning-local-llms-lora",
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
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA fine-tuning"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4-bit"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Unsloth training"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Fine-Tune a Local LLM with LoRA Using Unsloth",
      "description": "LoRA fine-tuning trains small adapter matrices on a frozen base model, and QLoRA does so on a 4-bit base, which lowers the minimum VRAM for an 8B model to 6 GB per Unsloth's requirements page.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Install Unsloth and dependencies",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Load base model with LoRA config",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Prepare training examples in JSONL",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Train with SFTTrainer for 3 epochs",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Merge adapter and export to GGUF for Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much training data is needed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no universal minimum. Start with a few hundred clean examples, evaluate on held-out examples and add data where the model fails. Quality matters more than quantity."
          }
        },
        {
          "@type": "Question",
          "name": "Can I fine-tune on a laptop?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only with a supported GPU or Apple Silicon. Unsloth lists NVIDIA GPUs with compute capability 7.0 or higher, AMD and Intel through their guides, and Apple Silicon through MLX; its CPU-only mode covers chatting with GGUF models, not training. 6 GB is the QLoRA minimum for an 8B model."
          }
        },
        {
          "@type": "Question",
          "name": "How do I merge LoRA adapters into the base model?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With PEFT: `model = model.merge_and_unload()`, then save the model. With Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. The merged model has the full size of the base model, not the adapter size."
          }
        },
        {
          "@type": "Question",
          "name": "Can I combine multiple LoRA adapters?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT can load several adapters and combine them, for example with `add_weighted_adapter`. The outcome depends on the adapters and the method, so evaluate the combination before you use it."
          }
        },
        {
          "@type": "Question",
          "name": "Is a fine-tuned model better than RAG?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the job. Fine-tuning changes behavior, tone and output format; RAG supplies current facts from your documents at query time. Many setups use both. Test both on your own examples."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between LoRA and QLoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA keeps the base model in 16-bit; QLoRA loads it in 4-bit. Per Unsloth, an 8B model needs a minimum of 6 GB VRAM with QLoRA and 22 GB with 16-bit LoRA. The QLoRA paper reports that it keeps the task performance of 16-bit fine-tuning in its experiments. In Unsloth, `load_in_4bit=True` selects QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "How do I use a LoRA fine-tuned model in Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The code above writes a GGUF file with `save_pretrained_gguf` (Q4_K_M). Create a Modelfile with the line `FROM ./gguf_model/<file>.gguf` (use the file name Unsloth wrote), run `ollama create my-model -f Modelfile`, then `ollama run my-model`. Ollama does not quantize GGUF files on import, so quantize first. If you trained with TRL and PEFT, merge the adapter and convert with llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (Ollama import docs, Unsloth GGUF guide). Test a prompt afterwards to confirm the chat template works."
          }
        },
        {
          "@type": "Question",
          "name": "Can I fine-tune a 70B model with LoRA on consumer hardware?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unsloth lists 41 GB as the minimum for 70B QLoRA and 164 GB for 16-bit LoRA, so a single GPU with 48 GB or more is the practical entry point. The QLoRA paper fine-tuned a 65B model on one 48 GB GPU. Whether two 24 GB cards work depends on the framework's multi-GPU support; check its documentation first."
          }
        },
        {
          "@type": "Question",
          "name": "What is LoRA and how does it work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA (Low-Rank Adaptation) freezes the base model and trains small low-rank matrices added to selected layers. The paper reports up to 10,000 times fewer trainable parameters and 3 times less GPU memory than full fine-tuning of GPT-3 175B."
          }
        },
        {
          "@type": "Question",
          "name": "Which tool should I use for LoRA fine-tuning?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your hardware and workflow. Unsloth targets low VRAM and states up to 2× faster training with 70% less VRAM (its own figures). TRL with PEFT is the Hugging Face library stack. Axolotl drives training from YAML configs. On Apple Silicon, MLX-LM trains with `mlx_lm.lora --model <model> --train --data <dir> --iters 600` and merges with `mlx_lm.fuse --model <model>`; the data directory needs a `train.jsonl`, and a quantized model means QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "What file format do LoRA adapter weights use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT saves `adapter_model.safetensors` and `adapter_config.json`. The size depends on the rank and the adapted layers; Unsloth's guide describes its adapter as about 100 MB."
          }
        },
        {
          "@type": "Question",
          "name": "Can I distribute a LoRA fine-tuned model?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can share adapter weights without the base model, but users need the base model and both licences apply. Read the base model licence first: Llama models use Meta's own community licence with conditions, and other model families differ. Unsloth states that its core package is Apache 2.0 and that some optional components, such as the Unsloth Studio UI, are AGPL-3.0; check the licence of each component you use."
          }
        },
        {
          "@type": "Question",
          "name": "How long does LoRA fine-tuning take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on model size, dataset size, sequence length and GPU, so no single figure holds. Unsloth's guide uses `max_steps = 60` for a quick check; time that, then scale to your dataset and epochs."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "LoRA Fine-Tuning Workflow",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Prepare training data",
          "description": "Training data quality decides the result. Noisy or inconsistent examples teach the model noisy behavior."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Fine-tune with unsloth or HuggingFace TRL",
          "description": "Minimum VRAM per Unsloth: QLoRA needs 3.5 GB (3B), 6 GB (8B), 8.5 GB (14B) and 41 GB (70B); 16-bit LoRA needs 8, 22, 33 and 164 GB. Real needs grow with batch size and sequence length."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Merge adapters and deploy",
          "description": "Export the result as a GGUF file for Ollama or llama.cpp, and read the base model licence before you share anything."
        }
      ]
    }
  },
  "es": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "Fine-tuning LoRA para LLM locales en 2026: guía de Unsloth, TRL y MLX",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-es.webp",
    "seoTitle": "Fine-tuning LoRA de LLM locales 2026: Unsloth, TRL, MLX",
    "intro": "LoRA (Low-Rank Adaptation) hace fine-tuning de un modelo entrenando pequeñas matrices adaptadoras mientras los pesos originales siguen congelados. QLoRA además carga el modelo base en 4 bits. Según la página de requisitos de Unsloth, un modelo de 8B necesita como mínimo 6 GB de VRAM con QLoRA y 22 GB con LoRA de 16 bits. Esta guía recoge las versiones actuales de las herramientas, un ejemplo de código para Unsloth y TRL, la vía MLX para Apple Silicon, la exportación GGUF para Ollama y cuándo conviene más RAG.",
    "metaDescription": "Haz fine-tuning de un LLM local con LoRA o QLoRA: Unsloth indica 6 GB de VRAM como mínimo para 8B. Código de Unsloth y TRL, MLX en Mac, exportación GGUF, LoRA vs RAG.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRA entrena pequeñas matrices adaptadoras sobre pesos base congelados; QLoRA hace lo mismo sobre un modelo base de 4 bits.** Según la página de requisitos de Unsloth, un modelo de 8B necesita como mínimo 6 GB de VRAM con QLoRA y 22 GB con LoRA de 16 bits. La página muestra cómo entrenar con Unsloth y TRL, cómo entrenar en un Mac con MLX, cómo exportar a GGUF para Ollama y cómo elegir entre fine-tuning y RAG.",
    "audience": "Ingenieros que despliegan LLMs locales en entornos de producción o empresariales",
    "readTime": "13 min de lectura",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA fine-tuning",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "¿Qué es LoRA?",
        "anchor": "#what-is-lora"
      },
      {
        "label": "¿Qué es QLoRA?",
        "anchor": "#qlora"
      },
      {
        "label": "¿Qué versiones de las herramientas son actuales?",
        "anchor": "#tool-versions"
      },
      {
        "label": "Cuándo hacer fine-tuning vs RAG",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "Preparación de datos de entrenamiento",
        "anchor": "#training-data"
      },
      {
        "label": "Configuración de entrenamiento con LoRA",
        "anchor": "#training-setup"
      },
      {
        "label": "Ajuste de hiperparámetros",
        "anchor": "#hyperparameters"
      },
      {
        "label": "Evaluación y pruebas",
        "anchor": "#evaluation"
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
      },
      {
        "label": "Fuentes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "El fine-tuning con LoRA entrena pequeñas matrices adaptadoras sobre un modelo base congelado, y QLoRA lo hace sobre una base de 4 bits, lo que baja el mínimo de VRAM de un modelo de 8B a 6 GB según la página de requisitos de Unsloth."
          },
          {
            "type": "plain-terms",
            "text": "Reentrenar todos los pesos de un modelo grande exige mucha más memoria de la que tienen la mayoría de los PC. LoRA deja intactos los pesos originales y entrena un complemento pequeño; QLoRA además comprime el modelo original a 4 bits para que quepa en una GPU más pequeña. El resultado es un archivo adaptador pequeño que puedes mantener aparte o fusionar con el modelo."
          }
        ],
        "items": [
          "LoRA entrena pequeñas matrices adaptadoras mientras los pesos base siguen congelados. El artículo de LoRA indica hasta 10 000 veces menos parámetros entrenables y 3 veces menos memoria de GPU que el fine-tuning completo de GPT-3 175B (Hu et al., 2021).",
          "VRAM mínima según Unsloth: QLoRA necesita 3.5 GB (3B), 6 GB (8B), 8.5 GB (14B) y 41 GB (70B); LoRA de 16 bits necesita 8, 22, 33 y 164 GB. La necesidad real crece con el tamaño de lote y la longitud de secuencia.",
          "Herramientas: Unsloth (NVIDIA; AMD, Intel y Apple Silicon según sus guías), Hugging Face TRL con PEFT, Axolotl (configuración YAML) y MLX-LM (Apple Silicon).",
          "Empieza con r=16, tasa de aprendizaje 2e-4 y 1-3 épocas, los valores que sugiere la guía de Unsloth, y evalúa con ejemplos reservados.",
          "Exporta el resultado como archivo GGUF para Ollama o llama.cpp y lee la licencia del modelo base antes de compartir nada."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "¿Cómo funciona LoRA?",
        "content": [
          "**LoRA añade pequeñas matrices adaptadoras entrenables junto a los pesos originales congelados.** Durante el entrenamiento solo se actualizan los adaptadores.",
          "El número de parámetros entrenables depende del rango r y de las capas que adaptes. El artículo de LoRA indica hasta 10 000 veces menos parámetros entrenables y 3 veces menos memoria de GPU que el fine-tuning completo de GPT-3 175B con Adam ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "Tras el entrenamiento puedes mantener el adaptador aparte (la guía de Unsloth lo describe como un archivo pequeño de unos 100 MB) o fusionarlo con los pesos base para obtener un modelo independiente.",
          "LoRA se suele usar para cambiar el comportamiento, el tono y el formato de salida. Para datos que cambian con frecuencia, la recuperación (RAG) suele encajar mejor."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "¿Qué es QLoRA (LoRA cuantizado en 4 bits)?",
        "content": [
          "**QLoRA carga el modelo base congelado en 4 bits y entrena adaptadores LoRA encima.** El artículo de QLoRA describe el fine-tuning de un modelo de 65B en una sola GPU de 48 GB manteniendo el rendimiento en tareas del fine-tuning de 16 bits ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "La tabla muestra la VRAM mínima que [documenta Unsloth](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) por tamaño de modelo. Unsloth señala que algunos modelos necesitan más y que un error de memoria suele deberse a un tamaño de lote demasiado alto.",
          "**En Unsloth, `load_in_4bit=True` selecciona QLoRA y `load_in_16bit=True` selecciona LoRA de 16 bits;** solo se puede activar un método de entrenamiento a la vez.",
          "Son mínimos de la documentación del proveedor, no mediciones de PromptQuorum."
        ],
        "rows": [
          {
            "Tamaño del modelo": "3B",
            "QLoRA (4 bits)": "3.5 GB",
            "LoRA (16 bits)": "8 GB"
          },
          {
            "Tamaño del modelo": "8B",
            "QLoRA (4 bits)": "6 GB",
            "LoRA (16 bits)": "22 GB"
          },
          {
            "Tamaño del modelo": "14B",
            "QLoRA (4 bits)": "8.5 GB",
            "LoRA (16 bits)": "33 GB"
          },
          {
            "Tamaño del modelo": "70B",
            "QLoRA (4 bits)": "41 GB",
            "LoRA (16 bits)": "164 GB"
          }
        ],
        "columns": [
          "Tamaño del modelo",
          "QLoRA (4 bits)",
          "LoRA (16 bits)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "¿Qué versiones de las herramientas son actuales?",
        "content": "Últimas versiones según PyPI y las páginas de releases de GitHub al actualizar esta página; cada una tuvo una publicación en los últimos tres meses. Los releases de GitHub de Unsloth usan una etiqueta beta aparte, así que la tabla da su versión de PyPI.",
        "rows": [
          {
            "Herramienta": "Unsloth",
            "Uso": "Entrenamiento LoRA/QLoRA",
            "Versión": "2026.12.7",
            "Publicada": "2026-12-11"
          },
          {
            "Herramienta": "TRL",
            "Uso": "SFTTrainer",
            "Versión": "1.20.0",
            "Publicada": "2026-12-09"
          },
          {
            "Herramienta": "PEFT",
            "Uso": "Adaptadores LoRA",
            "Versión": "0.22.0",
            "Publicada": "2026-11-19"
          },
          {
            "Herramienta": "Axolotl",
            "Uso": "Entrenamiento por YAML",
            "Versión": "0.21.1",
            "Publicada": "2026-10-27"
          },
          {
            "Herramienta": "MLX-LM",
            "Uso": "Entrenamiento en Apple Silicon",
            "Versión": "0.32.2",
            "Publicada": "2026-10-16"
          },
          {
            "Herramienta": "llama.cpp",
            "Uso": "Conversión a GGUF",
            "Versión": "b13171",
            "Publicada": "2026-12-11"
          },
          {
            "Herramienta": "Ollama",
            "Uso": "Ejecuta el resultado",
            "Versión": "0.40.22",
            "Publicada": "2026-12-05"
          }
        ],
        "columns": [
          "Herramienta",
          "Uso",
          "Versión",
          "Publicada"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "¿Deberías hacer fine-tuning o usar RAG?",
        "content": [
          "Matriz de decisión:",
          "Antes de invertir en fine-tuning con LoRA, verifica que un mejor prompting no pueda resolver el problema primero — la ingeniería de prompts es más rápida, reversible e independiente del modelo. Para el marco de decisión completo, consulta [ingeniería de prompts vs fine-tuning: cómo decidir](https://www.promptquorum.com/prompt-engineering/prompt-engineering-vs-fine-tuning).",
          "El fine-tuning es una forma de mantener un flujo de trabajo de codificación productivo sin conexión. Para la configuración offline más completa — modelo, IDE, caché de paquetes, espejo de documentación — consulta [LLM de codificación local sin Internet](/es/power-local-llm/local-coding-llm-without-internet)."
        ],
        "rows": [
          {
            "Criterio": "Frecuencia de cambio de documentos",
            "Fine-Tuning": "Anual o menos",
            "RAG": "Semanal o más"
          },
          {
            "Criterio": "Requisitos de conocimiento",
            "Fine-Tuning": "El modelo necesita comprensión profunda",
            "RAG": "La recuperación es suficiente"
          },
          {
            "Criterio": "Datos de entrenamiento disponibles",
            "Fine-Tuning": "Ejemplos limpios de la salida deseada",
            "RAG": "Sirve cualquier documento"
          },
          {
            "Criterio": "Costo (largo plazo)",
            "Fine-Tuning": "Un entrenamiento por actualización",
            "RAG": "Mantener embeddings y recuperación"
          },
          {
            "Criterio": "Latencia",
            "Fine-Tuning": "Más rápido (sin recuperación)",
            "RAG": "Más lento (recuperación + LLM)"
          },
          {
            "Criterio": "Ideal para",
            "Fine-Tuning": "Código, escritura creativa, estilo del dominio",
            "RAG": "Bases de conocimiento, preguntas y respuestas"
          }
        ],
        "columns": [
          "Criterio",
          "Fine-Tuning",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "¿Cómo preparas los datos de entrenamiento?",
        "content": [
          "**La calidad de los datos de entrenamiento decide el resultado.** Ejemplos con ruido o incoherentes enseñan al modelo un comportamiento con ruido.",
          "**Tamaño:** no hay un mínimo universal. Empieza con unos cientos de ejemplos limpios, entrena, evalúa con ejemplos reservados y añade datos donde el modelo falle.",
          "**Formato:** JSONL con una conversación por línea en formato `messages`, que TRL acepta para datos conversacionales ([formatos de datos de TRL](https://huggingface.co/docs/trl/dataset_formats)).",
          "Reserva algunos ejemplos fuera del entrenamiento para evaluar con datos que el modelo no ha visto."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Configuración de fine-tuning con Unsloth",
        "content": [
          "Instala con `pip install unsloth` (o `uv pip install unsloth --torch-backend=auto`, según el README de Unsloth). Unsloth afirma entrenar hasta 2× más rápido con un 70 % menos de VRAM ([README de Unsloth](https://github.com/unslothai/unsloth)); PromptQuorum no lo ha medido.",
          "El código usa la API actual de TRL (`SFTConfig`, `processing_class`, `max_length`) y los ajustes LoRA de la guía de Unsloth. PromptQuorum no lo ha ejecutado en una GPU; compáralo con los notebooks actuales de Unsloth si se rechaza algún argumento. Tutoriales antiguos pasan `tokenizer=` o `max_seq_length` a `SFTTrainer`; el TRL actual usa `processing_class=` y `SFTConfig(max_length=...)`.",
          "`SFTConfig` activa bf16 por defecto si no se define fp16. En GPU sin soporte de bfloat16 pasa `fp16=True, bf16=False`. La última línea exporta un archivo GGUF Q4_K_M para Ollama."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "Hiperparámetros clave para el fine-tuning con LoRA",
        "rows": [
          {
            "Hiperparámetro": "learning_rate",
            "Valor recomendado": "2e-4",
            "Rango típico": "1e-4 – 2e-4",
            "Efecto": "Más bajo es más estable pero aprende más despacio"
          },
          {
            "Hiperparámetro": "r (lora_r)",
            "Valor recomendado": "16",
            "Rango típico": "8 – 128",
            "Efecto": "Más alto da más capacidad y usa más memoria"
          },
          {
            "Hiperparámetro": "lora_alpha",
            "Valor recomendado": "16",
            "Rango típico": "r – 2×r",
            "Efecto": "Unsloth sugiere alpha igual a r o a 2 veces r"
          },
          {
            "Hiperparámetro": "lora_dropout",
            "Valor recomendado": "0",
            "Rango típico": "0 – 0.1",
            "Efecto": "0 es el ajuste optimizado"
          },
          {
            "Hiperparámetro": "num_train_epochs",
            "Valor recomendado": "1–3",
            "Rango típico": "—",
            "Efecto": "Más épocas aumentan el riesgo de sobreajuste"
          },
          {
            "Hiperparámetro": "batch × accumulation",
            "Valor recomendado": "2 × 8",
            "Rango típico": "16 efectivo",
            "Efecto": "Baja el tamaño de lote si te quedas sin memoria"
          }
        ],
        "columns": [
          "Hiperparámetro",
          "Valor recomendado",
          "Rango típico",
          "Efecto"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "¿Cómo evalúas los modelos con fine-tuning?",
        "content": [
          "**Pérdida de entrenamiento:** debe disminuir a lo largo de las épocas. Si se mantiene plana, la tasa de aprendizaje puede ser demasiado baja.",
          "**Pérdida de validación:** debe disminuir pero mantenerse por encima de la pérdida de entrenamiento (normal). Si aumenta, hay sobreajuste.",
          "**Pruebas manuales:** ejecuta el modelo con fine-tuning en ejemplos de prueba y compara las salidas con los resultados esperados.",
          "**Tareas de benchmark:** usa benchmarks estándar (MMLU, HumanEval) para medir la mejora."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "¿Cuáles son los errores más comunes en el fine-tuning?",
        "items": [
          "**Entrenar con pocos datos o datos incoherentes.** Añade ejemplos limpios donde el modelo falle en lugar de repetir los mismos.",
          "**Demasiadas épocas.** Según la guía de Unsloth, más de 3 épocas dan rendimientos decrecientes y aumentan el riesgo de sobreajuste en la mayoría de los conjuntos de instrucciones.",
          "**Sin conjunto de evaluación reservado.** La precisión medida con los datos de entrenamiento no dice nada de entradas nuevas.",
          "**Copiar código de API antiguo.** Tutoriales antiguos pasan `tokenizer=` o `max_seq_length` a `SFTTrainer`; el TRL actual usa `processing_class=` y `SFTConfig(max_length=...)`. Revisa primero la tabla de versiones.",
          "**No guardar puntos de control.** Define `output_dir` y `save_steps` en `SFTConfig` para que un fallo no te cueste horas de entrenamiento."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes sobre el fine-tuning con LoRA",
        "faqs": [
          {
            "q": "¿Cuántos datos de entrenamiento se necesitan?",
            "a": "No hay un mínimo universal. Empieza con unos cientos de ejemplos limpios, evalúa con ejemplos reservados y añade datos donde el modelo falle. La calidad importa más que la cantidad."
          },
          {
            "q": "¿Puedo hacer fine-tuning en un portátil?",
            "a": "Solo con una GPU compatible o Apple Silicon. Unsloth enumera GPU NVIDIA con capacidad de cómputo 7.0 o superior, AMD e Intel mediante sus guías y Apple Silicon mediante MLX; su modo solo CPU cubre el chat con modelos GGUF, no el entrenamiento. 6 GB es el mínimo de QLoRA para un modelo de 8B."
          },
          {
            "q": "¿Cómo fusiono los adaptadores LoRA con el modelo base?",
            "a": "Con PEFT: `model = model.merge_and_unload()` y guarda el modelo. Con Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. El modelo fusionado tiene el tamaño completo del modelo base, no el del adaptador."
          },
          {
            "q": "¿Puedo combinar varios adaptadores LoRA?",
            "a": "PEFT puede cargar varios adaptadores y combinarlos, por ejemplo con `add_weighted_adapter`. El resultado depende de los adaptadores y del método; evalúa la combinación antes de usarla."
          },
          {
            "q": "¿Un modelo con fine-tuning es mejor que RAG?",
            "a": "Depende de la tarea. El fine-tuning cambia el comportamiento, el tono y el formato de salida; RAG aporta datos actuales de tus documentos en el momento de la consulta. Muchas configuraciones usan ambos. Prueba los dos con tus propios ejemplos."
          },
          {
            "q": "¿Cuál es la diferencia entre LoRA y QLoRA?",
            "a": "LoRA mantiene el modelo base en 16 bits; QLoRA lo carga en 4 bits. Según Unsloth, un modelo de 8B necesita como mínimo 6 GB de VRAM con QLoRA y 22 GB con LoRA de 16 bits. El artículo de QLoRA indica que en sus experimentos conserva el rendimiento en tareas del fine-tuning de 16 bits. En Unsloth, `load_in_4bit=True` selecciona QLoRA."
          },
          {
            "q": "¿Cómo uso un modelo con fine-tuning LoRA en Ollama?",
            "a": "El código de arriba escribe un archivo GGUF con `save_pretrained_gguf` (Q4_K_M). Crea un Modelfile con la línea `FROM ./gguf_model/<archivo>.gguf` (usa el nombre que escribió Unsloth), ejecuta `ollama create my-model -f Modelfile` y luego `ollama run my-model`. Ollama no cuantiza archivos GGUF al importar, así que cuantiza antes. Si entrenaste con TRL y PEFT, fusiona el adaptador y convierte con llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (documentación de importación de Ollama, guía GGUF de Unsloth). Después prueba un prompt para confirmar que la plantilla de chat funciona."
          },
          {
            "q": "¿Puedo hacer fine-tuning de un modelo de 70B con LoRA en hardware de consumo?",
            "a": "Unsloth indica 41 GB como mínimo para QLoRA de 70B y 164 GB para LoRA de 16 bits, así que una sola GPU de 48 GB o más es el punto de entrada práctico. El artículo de QLoRA hizo fine-tuning de un modelo de 65B en una GPU de 48 GB. Que sirvan dos tarjetas de 24 GB depende del soporte multi-GPU del framework; consulta antes su documentación."
          },
          {
            "q": "¿Qué es LoRA y cómo funciona?",
            "a": "LoRA (Low-Rank Adaptation) congela el modelo base y entrena pequeñas matrices de bajo rango añadidas a capas seleccionadas. El artículo indica hasta 10 000 veces menos parámetros entrenables y 3 veces menos memoria de GPU que el fine-tuning completo de GPT-3 175B."
          },
          {
            "q": "¿Qué herramienta debo usar para el fine-tuning con LoRA?",
            "a": "Depende de tu hardware y de tu flujo de trabajo. Unsloth apunta a poca VRAM e indica hasta 2× más velocidad con un 70 % menos de VRAM (cifras propias). TRL con PEFT es la pila de bibliotecas de Hugging Face. Axolotl dirige el entrenamiento con configuraciones YAML. En Apple Silicon, MLX-LM entrena con `mlx_lm.lora --model <model> --train --data <dir> --iters 600` y fusiona con `mlx_lm.fuse --model <model>`; el directorio de datos necesita un `train.jsonl`, y un modelo cuantizado implica QLoRA."
          },
          {
            "q": "¿Qué formato de archivo usan los pesos de un adaptador LoRA?",
            "a": "PEFT guarda `adapter_model.safetensors` y `adapter_config.json`. El tamaño depende del rango y de las capas adaptadas; la guía de Unsloth describe su adaptador como de unos 100 MB."
          },
          {
            "q": "¿Puedo distribuir un modelo con fine-tuning LoRA?",
            "a": "Puedes compartir los pesos del adaptador sin el modelo base, pero los usuarios necesitan el modelo base y se aplican ambas licencias. Lee primero la licencia del modelo base: los modelos Llama usan la licencia comunitaria propia de Meta, con condiciones, y otras familias difieren. Unsloth indica que su paquete principal usa Apache 2.0 y que algunos componentes opcionales, como la interfaz Unsloth Studio, usan AGPL-3.0; comprueba la licencia de cada componente que uses."
          },
          {
            "q": "¿Cuánto tarda el fine-tuning con LoRA?",
            "a": "Depende del tamaño del modelo, del conjunto de datos, de la longitud de secuencia y de la GPU, así que no vale una cifra única. La guía de Unsloth usa `max_steps = 60` para una prueba rápida; cronométrala y extrapola a tu conjunto de datos y tus épocas."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[RAG local 2026](/es/local-llms/local-rag-2026) -- Combina fine-tuning con RAG.",
          "[Guía de ingeniería de prompts](/es/prompt-engineering) -- Optimiza prompts para modelos con fine-tuning.",
          "[Crear modelos locales personalizados](/es/local-llms/create-custom-local-models) -- Construye modelos desde cero.",
          "[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) -- cómo funcionan los formatos Q4_K_M y GGUF con modelos con fine-tuning.",
          "[Ingeniería de prompts para modelos locales](/es/local-llms/prompt-engineering-for-local-models) -- optimiza prompts antes del fine-tuning para establecer tu línea de base de precisión.",
          "[Guía de hardware para LLM local](/es/local-llms/local-llm-hardware-guide) -- requisitos de VRAM de GPU para entrenamiento LoRA en cada tamaño de modelo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — artículo original de LoRA (hasta 10 000 veces menos parámetros entrenables, 3 veces menos memoria de GPU para GPT-3 175B).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — artículo de QLoRA (modelo de 65B en una GPU de 48 GB).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — VRAM mínima por tamaño de modelo, GPU y sistemas operativos compatibles.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — valores recomendados de r, alpha, tasa de aprendizaje, épocas y tamaño de lote.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer, SFTConfig y formatos de datos.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — entrenamiento LoRA, fusión y formato de datos en Apple Silicon.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — exportación GGUF (save_pretrained_gguf) y conversión con llama.cpp.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — importar modelos GGUF y safetensors en Ollama."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Fine-tuning LoRA para LLM locales en 2026: guía de Unsloth, TRL y MLX",
      "description": "Haz fine-tuning de un LLM local con LoRA o QLoRA: Unsloth indica 6 GB de VRAM como mínimo para 8B. Código de Unsloth y TRL, MLX en Mac, exportación GGUF, LoRA vs RAG.",
      "url": "https://www.promptquorum.com/es/local-llms/fine-tuning-local-llms-lora",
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
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA fine-tuning"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4 bits"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Entrenamiento con Unsloth"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Cómo hacer fine-tuning de un LLM local con LoRA usando Unsloth",
      "description": "El fine-tuning con LoRA entrena pequeñas matrices adaptadoras sobre un modelo base congelado, y QLoRA lo hace sobre una base de 4 bits, lo que baja el mínimo de VRAM de un modelo de 8B a 6 GB según la página de requisitos de Unsloth.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Instalar Unsloth y dependencias",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Cargar el modelo base con configuración LoRA",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Preparar los ejemplos de entrenamiento en JSONL",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Entrenar con SFTTrainer durante 3 épocas",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Fusionar el adaptador y exportar a GGUF para Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cuántos datos de entrenamiento se necesitan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No hay un mínimo universal. Empieza con unos cientos de ejemplos limpios, evalúa con ejemplos reservados y añade datos donde el modelo falle. La calidad importa más que la cantidad."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo hacer fine-tuning en un portátil?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Solo con una GPU compatible o Apple Silicon. Unsloth enumera GPU NVIDIA con capacidad de cómputo 7.0 o superior, AMD e Intel mediante sus guías y Apple Silicon mediante MLX; su modo solo CPU cubre el chat con modelos GGUF, no el entrenamiento. 6 GB es el mínimo de QLoRA para un modelo de 8B."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo fusiono los adaptadores LoRA con el modelo base?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Con PEFT: `model = model.merge_and_unload()` y guarda el modelo. Con Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. El modelo fusionado tiene el tamaño completo del modelo base, no el del adaptador."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo combinar varios adaptadores LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT puede cargar varios adaptadores y combinarlos, por ejemplo con `add_weighted_adapter`. El resultado depende de los adaptadores y del método; evalúa la combinación antes de usarla."
          }
        },
        {
          "@type": "Question",
          "name": "¿Un modelo con fine-tuning es mejor que RAG?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende de la tarea. El fine-tuning cambia el comportamiento, el tono y el formato de salida; RAG aporta datos actuales de tus documentos en el momento de la consulta. Muchas configuraciones usan ambos. Prueba los dos con tus propios ejemplos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia entre LoRA y QLoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA mantiene el modelo base en 16 bits; QLoRA lo carga en 4 bits. Según Unsloth, un modelo de 8B necesita como mínimo 6 GB de VRAM con QLoRA y 22 GB con LoRA de 16 bits. El artículo de QLoRA indica que en sus experimentos conserva el rendimiento en tareas del fine-tuning de 16 bits. En Unsloth, `load_in_4bit=True` selecciona QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo uso un modelo con fine-tuning LoRA en Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El código de arriba escribe un archivo GGUF con `save_pretrained_gguf` (Q4_K_M). Crea un Modelfile con la línea `FROM ./gguf_model/<archivo>.gguf` (usa el nombre que escribió Unsloth), ejecuta `ollama create my-model -f Modelfile` y luego `ollama run my-model`. Ollama no cuantiza archivos GGUF al importar, así que cuantiza antes. Si entrenaste con TRL y PEFT, fusiona el adaptador y convierte con llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (documentación de importación de Ollama, guía GGUF de Unsloth). Después prueba un prompt para confirmar que la plantilla de chat funciona."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo hacer fine-tuning de un modelo de 70B con LoRA en hardware de consumo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unsloth indica 41 GB como mínimo para QLoRA de 70B y 164 GB para LoRA de 16 bits, así que una sola GPU de 48 GB o más es el punto de entrada práctico. El artículo de QLoRA hizo fine-tuning de un modelo de 65B en una GPU de 48 GB. Que sirvan dos tarjetas de 24 GB depende del soporte multi-GPU del framework; consulta antes su documentación."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué es LoRA y cómo funciona?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA (Low-Rank Adaptation) congela el modelo base y entrena pequeñas matrices de bajo rango añadidas a capas seleccionadas. El artículo indica hasta 10 000 veces menos parámetros entrenables y 3 veces menos memoria de GPU que el fine-tuning completo de GPT-3 175B."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué herramienta debo usar para el fine-tuning con LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende de tu hardware y de tu flujo de trabajo. Unsloth apunta a poca VRAM e indica hasta 2× más velocidad con un 70 % menos de VRAM (cifras propias). TRL con PEFT es la pila de bibliotecas de Hugging Face. Axolotl dirige el entrenamiento con configuraciones YAML. En Apple Silicon, MLX-LM entrena con `mlx_lm.lora --model <model> --train --data <dir> --iters 600` y fusiona con `mlx_lm.fuse --model <model>`; el directorio de datos necesita un `train.jsonl`, y un modelo cuantizado implica QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué formato de archivo usan los pesos de un adaptador LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT guarda `adapter_model.safetensors` y `adapter_config.json`. El tamaño depende del rango y de las capas adaptadas; la guía de Unsloth describe su adaptador como de unos 100 MB."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo distribuir un modelo con fine-tuning LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Puedes compartir los pesos del adaptador sin el modelo base, pero los usuarios necesitan el modelo base y se aplican ambas licencias. Lee primero la licencia del modelo base: los modelos Llama usan la licencia comunitaria propia de Meta, con condiciones, y otras familias difieren. Unsloth indica que su paquete principal usa Apache 2.0 y que algunos componentes opcionales, como la interfaz Unsloth Studio, usan AGPL-3.0; comprueba la licencia de cada componente que uses."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto tarda el fine-tuning con LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende del tamaño del modelo, del conjunto de datos, de la longitud de secuencia y de la GPU, así que no vale una cifra única. La guía de Unsloth usa `max_steps = 60` para una prueba rápida; cronométrala y extrapola a tu conjunto de datos y tus épocas."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Flujo de trabajo de fine-tuning con LoRA",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Preparar datos de entrenamiento",
          "description": "La calidad de los datos de entrenamiento decide el resultado. Ejemplos con ruido o incoherentes enseñan al modelo un comportamiento con ruido."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Hacer fine-tuning con unsloth o HuggingFace TRL",
          "description": "VRAM mínima según Unsloth: QLoRA necesita 3.5 GB (3B), 6 GB (8B), 8.5 GB (14B) y 41 GB (70B); LoRA de 16 bits necesita 8, 22, 33 y 164 GB. La necesidad real crece con el tamaño de lote y la longitud de secuencia."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Fusionar adaptadores y desplegar",
          "description": "Exporta el resultado como archivo GGUF para Ollama o llama.cpp y lee la licencia del modelo base antes de compartir nada."
        }
      ]
    }
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "ضبط LoRA للنماذج اللغوية المحلية 2026: دليل Unsloth وTRL وMLX",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-ar.webp",
    "seoTitle": "ضبط LoRA للنماذج المحلية 2026: Unsloth وTRL وMLX",
    "intro": "يضبط LoRA (Low-Rank Adaptation) النموذج بتدريب مصفوفات محوّلة صغيرة مع بقاء الأوزان الأصلية مجمّدة. ويحمّل QLoRA النموذج الأساسي أيضًا بدقة 4 بت. وفق صفحة متطلبات Unsloth يحتاج نموذج 8B إلى 6 GB من VRAM على الأقل مع QLoRA و22 GB مع LoRA بدقة 16 بت. يعرض هذا الدليل إصدارات الأدوات الحالية، ومثال شيفرة لـ Unsloth وTRL، ومسار MLX لأجهزة Apple Silicon، وتصدير GGUF إلى Ollama، ومتى يكون RAG الخيار الأفضل.",
    "metaDescription": "اضبط نموذجًا محليًا بـ LoRA أو QLoRA: تذكر Unsloth حدًا أدنى 6 GB من VRAM لنموذج 8B. شيفرة Unsloth وTRL، وMLX على ماك، وتصدير GGUF، وLoRA مقابل RAG.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**يدرّب LoRA مصفوفات محوّلة صغيرة فوق أوزان أساسية مجمّدة، ويفعل QLoRA الأمر نفسه فوق نموذج أساسي بدقة 4 بت.** وفق صفحة متطلبات Unsloth يحتاج نموذج 8B إلى 6 GB من VRAM على الأقل مع QLoRA و22 GB مع LoRA بدقة 16 بت. تعرض الصفحة التدريب بـ Unsloth وTRL، والتدريب على ماك بـ MLX، والتصدير إلى GGUF لاستخدامه في Ollama، والاختيار بين الضبط الدقيق وRAG.",
    "audience": "المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات",
    "readTime": "13 دقيقة للقراءة",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA fine-tuning",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "ما هو LoRA؟",
        "anchor": "#what-is-lora"
      },
      {
        "label": "ما هو QLoRA؟",
        "anchor": "#qlora"
      },
      {
        "label": "ما إصدارات الأدوات الحالية؟",
        "anchor": "#tool-versions"
      },
      {
        "label": "متى تستخدم الضبط الدقيق مقابل RAG",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "إعداد بيانات التدريب",
        "anchor": "#training-data"
      },
      {
        "label": "إعداد التدريب بـ LoRA",
        "anchor": "#training-setup"
      },
      {
        "label": "ضبط المعاملات الفائقة",
        "anchor": "#hyperparameters"
      },
      {
        "label": "التقييم والاختبار",
        "anchor": "#evaluation"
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
      },
      {
        "label": "المصادر",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يدرّب ضبط LoRA مصفوفات محوّلة صغيرة على نموذج أساسي مجمّد، ويفعل QLoRA ذلك على أساس بدقة 4 بت، فيصبح الحد الأدنى من VRAM لنموذج 8B هو 6 GB وفق صفحة متطلبات Unsloth."
          },
          {
            "type": "plain-terms",
            "text": "إعادة تدريب كل أوزان نموذج كبير تحتاج ذاكرة أكبر بكثير مما تملكه أغلب الحواسيب. يترك LoRA الأوزان الأصلية كما هي ويدرّب إضافة صغيرة بدلًا منها، ويضغط QLoRA النموذج الأصلي أيضًا إلى 4 بت ليناسب وحدة معالجة رسومية أصغر. والنتيجة ملف محوّل صغير يمكنك إبقاؤه منفصلًا أو دمجه في النموذج."
          }
        ],
        "items": [
          "يدرّب LoRA مصفوفات محوّلة صغيرة مع بقاء الأوزان الأساسية مجمّدة. تذكر ورقة LoRA أن عدد المعاملات القابلة للتدريب ينخفض حتى 10,000 مرة وذاكرة GPU حتى 3 مرات مقارنة بالضبط الكامل لـ GPT-3 175B (Hu et al., 2021).",
          "الحد الأدنى من VRAM وفق Unsloth: يحتاج QLoRA إلى 3.5 GB (3B) و6 GB (8B) و8.5 GB (14B) و41 GB (70B)؛ ويحتاج LoRA بدقة 16 بت إلى 8 و22 و33 و164 GB. وتزداد الحاجة الفعلية مع حجم الدفعة وطول التسلسل.",
          "الأدوات: Unsloth (NVIDIA؛ وAMD وIntel وApple Silicon عبر أدلتها)، وHugging Face TRL مع PEFT، وAxolotl (إعدادات YAML)، وMLX-LM (Apple Silicon).",
          "ابدأ بـ r=16 ومعدل تعلّم 2e-4 وحلقة تدريب واحدة إلى ثلاث، وهي القيم التي يقترحها دليل Unsloth، ثم قيّم على أمثلة محجوزة.",
          "صدّر النتيجة بصيغة GGUF لاستخدامها في Ollama أو llama.cpp، واقرأ ترخيص النموذج الأساسي قبل مشاركة أي شيء."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "كيف يعمل LoRA؟",
        "content": [
          "**يضيف LoRA مصفوفات محوّلة صغيرة قابلة للتدريب بجانب الأوزان الأصلية المجمّدة.** تُحدَّث المحوّلات وحدها أثناء التدريب.",
          "يعتمد عدد المعاملات القابلة للتدريب على الرتبة r وعلى الطبقات التي تعدّلها. تذكر ورقة LoRA انخفاضًا يصل إلى 10,000 مرة في المعاملات القابلة للتدريب و3 مرات في ذاكرة GPU مقارنة بالضبط الكامل لـ GPT-3 175B باستخدام Adam ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "بعد التدريب يمكنك إبقاء المحوّل منفصلًا (يصفه دليل Unsloth بأنه ملف صغير بحجم نحو 100 MB) أو دمجه في الأوزان الأساسية للحصول على نموذج مستقل.",
          "يُستخدم LoRA عادةً لتغيير السلوك والنبرة وصيغة الإخراج. أما الحقائق التي تتغير كثيرًا فيناسبها الاسترجاع (RAG) غالبًا أكثر."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "ما هو QLoRA (LoRA مُكمَّم بـ 4 بت)؟",
        "content": [
          "**يحمّل QLoRA النموذج الأساسي المجمّد بدقة 4 بت ويدرّب محوّلات LoRA فوقه.** تذكر ورقة QLoRA ضبط نموذج 65B على بطاقة GPU واحدة بسعة 48 GB مع الحفاظ على أداء المهام الخاص بالضبط بدقة 16 بت ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "يعرض الجدول الحد الأدنى من VRAM الذي [توثقه Unsloth](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) لكل حجم نموذج. وتشير Unsloth إلى أن بعض النماذج تحتاج أكثر، وأن خطأ نفاد الذاكرة يعود غالبًا إلى حجم دفعة مرتفع جدًا.",
          "**في Unsloth يختار `load_in_4bit=True` طريقة QLoRA ويختار `load_in_16bit=True` طريقة LoRA بدقة 16 بت؛** ولا يمكن تفعيل أكثر من طريقة تدريب واحدة في الوقت نفسه.",
          "هذه حدود دنيا من وثائق الجهة المطوّرة، وليست قياسات أجرتها PromptQuorum."
        ],
        "rows": [
          {
            "حجم النموذج": "3B",
            "QLoRA (4 بت)": "3.5 GB",
            "LoRA (16 بت)": "8 GB"
          },
          {
            "حجم النموذج": "8B",
            "QLoRA (4 بت)": "6 GB",
            "LoRA (16 بت)": "22 GB"
          },
          {
            "حجم النموذج": "14B",
            "QLoRA (4 بت)": "8.5 GB",
            "LoRA (16 بت)": "33 GB"
          },
          {
            "حجم النموذج": "70B",
            "QLoRA (4 بت)": "41 GB",
            "LoRA (16 بت)": "164 GB"
          }
        ],
        "columns": [
          "حجم النموذج",
          "QLoRA (4 بت)",
          "LoRA (16 بت)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "ما إصدارات الأدوات الحالية؟",
        "content": "أحدث الإصدارات وفق PyPI وصفحات إصدارات GitHub عند تحديث هذه الصفحة؛ وكان لكل أداة إصدار خلال الأشهر الثلاثة الأخيرة. تستخدم إصدارات Unsloth على GitHub وسمًا تجريبيًا منفصلًا، لذا يعرض الجدول إصدارها على PyPI.",
        "rows": [
          {
            "الأداة": "Unsloth",
            "الاستخدام": "تدريب LoRA/QLoRA",
            "الإصدار": "2026.12.7",
            "تاريخ الإصدار": "2026-12-11"
          },
          {
            "الأداة": "TRL",
            "الاستخدام": "SFTTrainer",
            "الإصدار": "1.20.0",
            "تاريخ الإصدار": "2026-12-09"
          },
          {
            "الأداة": "PEFT",
            "الاستخدام": "محوّلات LoRA",
            "الإصدار": "0.22.0",
            "تاريخ الإصدار": "2026-11-19"
          },
          {
            "الأداة": "Axolotl",
            "الاستخدام": "تدريب عبر YAML",
            "الإصدار": "0.21.1",
            "تاريخ الإصدار": "2026-10-27"
          },
          {
            "الأداة": "MLX-LM",
            "الاستخدام": "تدريب على Apple Silicon",
            "الإصدار": "0.32.2",
            "تاريخ الإصدار": "2026-10-16"
          },
          {
            "الأداة": "llama.cpp",
            "الاستخدام": "تحويل GGUF",
            "الإصدار": "b13171",
            "تاريخ الإصدار": "2026-12-11"
          },
          {
            "الأداة": "Ollama",
            "الاستخدام": "تشغيل النتيجة",
            "الإصدار": "0.40.22",
            "تاريخ الإصدار": "2026-12-05"
          }
        ],
        "columns": [
          "الأداة",
          "الاستخدام",
          "الإصدار",
          "تاريخ الإصدار"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "هل يجب أن تجري الضبط الدقيق أم تستخدم RAG؟",
        "content": [
          "مصفوفة القرار:",
          "قبل الاستثمار في الضبط الدقيق بـ LoRA، تحقق من أن موجّهات أفضل لا يمكنها حل المشكلة أولاً — هندسة الموجّهات أسرع وقابلة للعكس ومستقلة عن النموذج. لإطار القرار الكامل، راجع [هندسة الموجّهات مقابل الضبط الدقيق: كيف تقرر](https://www.promptquorum.com/ar/prompt-engineering/prompt-engineering-vs-fine-tuning).",
          "الضبط الدقيق طريقة للحفاظ على سير عمل برمجة منتج دون اتصال. لأكمل إعداد دون اتصال — النموذج، بيئة التطوير، ذاكرة الحزم المؤقتة، مرآة التوثيق — راجع [LLM برمجة محلي دون إنترنت](/ar/power-local-llm/local-coding-llm-without-internet)."
        ],
        "rows": [
          {
            "المعيار": "تكرار تغيير المستندات",
            "الضبط الدقيق": "سنوياً أو أقل",
            "RAG": "أسبوعياً أو أكثر"
          },
          {
            "المعيار": "متطلبات المعرفة",
            "الضبط الدقيق": "يحتاج النموذج إلى فهم عميق",
            "RAG": "الاسترجاع كافٍ"
          },
          {
            "المعيار": "بيانات التدريب المتاحة",
            "الضبط الدقيق": "أمثلة نظيفة للمخرجات المطلوبة",
            "RAG": "تصلح أي مستندات"
          },
          {
            "المعيار": "التكلفة (المدى الطويل)",
            "الضبط الدقيق": "تدريب لكل تحديث",
            "RAG": "صيانة التضمينات والاسترجاع"
          },
          {
            "المعيار": "زمن الاستجابة",
            "الضبط الدقيق": "أسرع (دون استرجاع)",
            "RAG": "أبطأ (استرجاع + LLM)"
          },
          {
            "المعيار": "مثالي لـ",
            "الضبط الدقيق": "البرمجة، الكتابة الإبداعية، أسلوب المجال",
            "RAG": "قواعد المعرفة، الأسئلة والأجوبة"
          }
        ],
        "columns": [
          "المعيار",
          "الضبط الدقيق",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "كيف تُعِدّ بيانات التدريب؟",
        "content": [
          "**جودة بيانات التدريب تحدد النتيجة.** الأمثلة المشوشة أو غير المتسقة تعلّم النموذج سلوكًا مشوشًا.",
          "**الحجم:** لا يوجد حد أدنى عام. ابدأ بمئات قليلة من الأمثلة النظيفة، ودرّب، ثم قيّم على أمثلة محجوزة، وأضف بيانات حيث يخطئ النموذج.",
          "**الصيغة:** JSONL بمحادثة واحدة في كل سطر بصيغة `messages` التي يقبلها TRL للبيانات الحوارية ([صيغ بيانات TRL](https://huggingface.co/docs/trl/dataset_formats)).",
          "احتفظ ببعض الأمثلة خارج التدريب لتقيّم على بيانات لم يرها النموذج."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "إعداد الضبط الدقيق بـ Unsloth",
        "content": [
          "ثبّت الأداة بـ `pip install unsloth` (أو `uv pip install unsloth --torch-backend=auto` وفق ملف README الخاص بـ Unsloth). تذكر Unsloth أنها تدرّب أسرع حتى مرتين مع استهلاك VRAM أقل بنسبة 70% ([README الخاص بـ Unsloth](https://github.com/unslothai/unsloth))؛ ولم تجرِ PromptQuorum اختبار أداء لذلك.",
          "تستخدم الشيفرة واجهة TRL الحالية (`SFTConfig` و`processing_class` و`max_length`) وإعدادات LoRA من دليل Unsloth. لم تشغّلها PromptQuorum على GPU، فقارنها بدفاتر Unsloth الحالية إذا رُفض أحد المعاملات. تمرّر الدروس القديمة `tokenizer=` أو `max_seq_length` إلى `SFTTrainer`؛ أما TRL الحالية فتستخدم `processing_class=` و`SFTConfig(max_length=...)`.",
          "يفعّل `SFTConfig` الدقة bf16 افتراضيًا عندما لا يُضبط fp16. على وحدات GPU التي لا تدعم bfloat16 مرّر `fp16=True, bf16=False`. يصدّر السطر الأخير ملف GGUF بصيغة Q4_K_M لاستخدامه في Ollama."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "المعاملات الفائقة الرئيسية للضبط الدقيق بـ LoRA",
        "rows": [
          {
            "المعامل الفائق": "learning_rate",
            "القيمة الموصى بها": "2e-4",
            "النطاق النموذجي": "1e-4 – 2e-4",
            "التأثير": "الأقل أكثر استقرارًا لكنه أبطأ في التعلّم"
          },
          {
            "المعامل الفائق": "r (lora_r)",
            "القيمة الموصى بها": "16",
            "النطاق النموذجي": "8 – 128",
            "التأثير": "الأعلى يمنح سعة أكبر ويستهلك ذاكرة أكثر"
          },
          {
            "المعامل الفائق": "lora_alpha",
            "القيمة الموصى بها": "16",
            "النطاق النموذجي": "r – 2×r",
            "التأثير": "تقترح Unsloth أن يساوي alpha القيمة r أو ضعفها"
          },
          {
            "المعامل الفائق": "lora_dropout",
            "القيمة الموصى بها": "0",
            "النطاق النموذجي": "0 – 0.1",
            "التأثير": "0 هو الإعداد المحسَّن"
          },
          {
            "المعامل الفائق": "num_train_epochs",
            "القيمة الموصى بها": "1–3",
            "النطاق النموذجي": "—",
            "التأثير": "المزيد من الحلقات يرفع خطر الإفراط في التكيّف"
          },
          {
            "المعامل الفائق": "batch × accumulation",
            "القيمة الموصى بها": "2 × 8",
            "النطاق النموذجي": "16 فعليًا",
            "التأثير": "خفّض حجم الدفعة إذا نفدت الذاكرة"
          }
        ],
        "columns": [
          "المعامل الفائق",
          "القيمة الموصى بها",
          "النطاق النموذجي",
          "التأثير"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "كيف تقيّم النماذج المضبوطة بدقة؟",
        "content": [
          "**خسارة التدريب:** يجب أن تنخفض عبر الحقب. إذا بقيت مسطّحة، فقد يكون معدل التعلّم منخفضاً جداً.",
          "**خسارة التحقق:** يجب أن تنخفض لكن تبقى فوق خسارة التدريب (طبيعي). إذا ارتفعت، فهناك فرط تخصيص.",
          "**الاختبار اليدوي:** شغّل النموذج المضبوط بدقة على أمثلة اختبار وقارن المخرجات بالنتائج المتوقعة.",
          "**مهام المعايير:** استخدم معايير قياسية (MMLU، HumanEval) لقياس التحسن."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ما الأخطاء الأكثر شيوعاً في الضبط الدقيق؟",
        "items": [
          "**التدريب على بيانات قليلة أو غير متسقة.** أضف أمثلة نظيفة حيث يخطئ النموذج بدل تكرار الأمثلة نفسها.",
          "**حلقات تدريب كثيرة جدًا.** يذكر دليل Unsloth أن أكثر من 3 حلقات يعطي عائدًا متناقصًا ويرفع خطر الإفراط في التكيّف في معظم مجموعات التعليمات.",
          "**غياب مجموعة تقييم محجوزة.** الدقة المقاسة على بيانات التدريب لا تدل على أداء المدخلات الجديدة.",
          "**نسخ شيفرة واجهات قديمة.** تمرّر الدروس القديمة `tokenizer=` أو `max_seq_length` إلى `SFTTrainer`؛ أما TRL الحالية فتستخدم `processing_class=` و`SFTConfig(max_length=...)`. راجع جدول الإصدارات أولًا.",
          "**عدم حفظ نقاط التحقق.** اضبط `output_dir` و`save_steps` في `SFTConfig` حتى لا يكلفك انهيار البرنامج ساعات من التدريب."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة حول الضبط الدقيق بـ LoRA",
        "faqs": [
          {
            "q": "كم من بيانات التدريب أحتاج؟",
            "a": "لا يوجد حد أدنى عام. ابدأ بمئات قليلة من الأمثلة النظيفة، وقيّم على أمثلة محجوزة، وأضف بيانات حيث يخطئ النموذج. الجودة أهم من الكمية."
          },
          {
            "q": "هل يمكنني الضبط على حاسوب محمول؟",
            "a": "فقط مع وحدة GPU مدعومة أو Apple Silicon. تذكر Unsloth وحدات NVIDIA ذات قدرة حوسبة 7.0 أو أعلى، وAMD وIntel عبر أدلتهما، وApple Silicon عبر MLX؛ ويغطي وضع المعالج فقط الدردشة مع نماذج GGUF لا التدريب. 6 GB هو الحد الأدنى لـ QLoRA لنموذج 8B."
          },
          {
            "q": "كيف أدمج محوّلات LoRA في النموذج الأساسي؟",
            "a": "مع PEFT: `model = model.merge_and_unload()` ثم احفظ النموذج. مع Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. للنموذج المدموج حجم النموذج الأساسي الكامل لا حجم المحوّل."
          },
          {
            "q": "هل يمكنني دمج عدة محوّلات LoRA؟",
            "a": "يستطيع PEFT تحميل عدة محوّلات ودمجها، مثلًا عبر `add_weighted_adapter`. تعتمد النتيجة على المحوّلات والطريقة، فقيّم الدمج قبل استخدامه."
          },
          {
            "q": "هل النموذج المضبوط أفضل من RAG؟",
            "a": "يعتمد على المهمة. يغيّر الضبط السلوك والنبرة وصيغة الإخراج، بينما يوفّر RAG حقائق حديثة من مستنداتك وقت الاستعلام. كثير من الإعدادات تستخدم الاثنين. اختبر كليهما على أمثلتك."
          },
          {
            "q": "ما الفرق بين LoRA وQLoRA؟",
            "a": "يُبقي LoRA النموذج الأساسي بدقة 16 بت، بينما يحمّله QLoRA بدقة 4 بت. وفق Unsloth يحتاج نموذج 8B إلى 6 GB من VRAM على الأقل مع QLoRA و22 GB مع LoRA بدقة 16 بت. وتذكر ورقة QLoRA أنه حافظ في تجاربها على أداء المهام الخاص بالضبط بدقة 16 بت. في Unsloth يختار `load_in_4bit=True` طريقة QLoRA."
          },
          {
            "q": "كيف أستخدم نموذجًا مضبوطًا بـ LoRA في Ollama؟",
            "a": "تكتب الشيفرة أعلاه ملف GGUF عبر `save_pretrained_gguf` (Q4_K_M). أنشئ ملف Modelfile يحتوي السطر `FROM ./gguf_model/<الملف>.gguf` (استخدم اسم الملف الذي كتبته Unsloth)، ثم نفّذ `ollama create my-model -f Modelfile` ثم `ollama run my-model`. لا يكمّم Ollama ملفات GGUF عند الاستيراد، لذا كمّمها قبل ذلك. إذا درّبت بـ TRL وPEFT فادمج المحوّل وحوّل بـ llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (وثائق استيراد Ollama ودليل GGUF من Unsloth). ثم جرّب موجّهًا للتأكد من عمل قالب المحادثة."
          },
          {
            "q": "هل يمكن ضبط نموذج 70B بـ LoRA على عتاد استهلاكي؟",
            "a": "تذكر Unsloth أن الحد الأدنى لـ QLoRA مع نموذج 70B هو 41 GB ولـ LoRA بدقة 16 بت هو 164 GB، لذا فنقطة البداية العملية هي بطاقة GPU واحدة بسعة 48 GB أو أكثر. ضبطت ورقة QLoRA نموذج 65B على بطاقة واحدة بسعة 48 GB. أما نجاح بطاقتين بسعة 24 GB فيعتمد على دعم الإطار لعدة بطاقات؛ راجع وثائقه أولًا."
          },
          {
            "q": "ما LoRA وكيف يعمل؟",
            "a": "يجمّد LoRA النموذج الأساسي ويدرّب مصفوفات صغيرة منخفضة الرتبة تُضاف إلى طبقات محددة. تذكر الورقة انخفاضًا يصل إلى 10,000 مرة في المعاملات القابلة للتدريب و3 مرات في ذاكرة GPU مقارنة بالضبط الكامل لـ GPT-3 175B."
          },
          {
            "q": "أي أداة أستخدم لضبط LoRA؟",
            "a": "يعتمد على عتادك وطريقة عملك. تستهدف Unsloth قلة VRAM وتذكر تدريبًا أسرع حتى مرتين مع VRAM أقل بنسبة 70% (أرقامها الخاصة). TRL مع PEFT هو حزمة مكتبات Hugging Face. ويدير Axolotl التدريب عبر إعدادات YAML. وعلى Apple Silicon يدرّب MLX-LM بالأمر `mlx_lm.lora --model <model> --train --data <dir> --iters 600` ويدمج بالأمر `mlx_lm.fuse --model <model>`؛ ويحتاج مجلد البيانات إلى ملف `train.jsonl`، والنموذج المكمَّم يعني QLoRA."
          },
          {
            "q": "ما صيغة ملف أوزان محوّل LoRA؟",
            "a": "يحفظ PEFT الملفين `adapter_model.safetensors` و`adapter_config.json`. يعتمد الحجم على الرتبة والطبقات المعدّلة؛ ويصف دليل Unsloth محوّلها بأنه نحو 100 MB."
          },
          {
            "q": "هل يمكنني توزيع نموذج مضبوط بـ LoRA؟",
            "a": "يمكنك مشاركة أوزان المحوّل دون النموذج الأساسي، لكن المستخدمين يحتاجون النموذج الأساسي وينطبق الترخيصان. اقرأ ترخيص النموذج الأساسي أولًا: تستخدم نماذج Llama ترخيص المجتمع الخاص بـ Meta وله شروط، وتختلف عائلات النماذج الأخرى. وتذكر Unsloth أن حزمتها الأساسية بترخيص Apache 2.0 وأن بعض المكوّنات الاختيارية، مثل واجهة Unsloth Studio، بترخيص AGPL-3.0؛ تحقق من ترخيص كل مكوّن تستخدمه."
          },
          {
            "q": "كم يستغرق ضبط LoRA؟",
            "a": "يعتمد على حجم النموذج وحجم مجموعة البيانات وطول التسلسل ووحدة GPU، لذا لا ينطبق رقم واحد. يستخدم دليل Unsloth القيمة `max_steps = 60` لاختبار سريع؛ قِس زمنها ثم قدّر الزمن لمجموعة بياناتك وعدد حلقاتك."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[RAG محلي 2026](/ar/local-llms/local-rag-2026) -- ادمج الضبط الدقيق مع RAG.",
          "[دليل هندسة الموجّهات](/ar/prompt-engineering) -- حسّن الموجّهات للنماذج المضبوطة بدقة.",
          "[إنشاء نماذج محلية مخصصة](/ar/local-llms/create-custom-local-models) -- ابنِ نماذج من الصفر.",
          "[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) -- كيف تعمل صيغتا Q4_K_M وGGUF مع النماذج المضبوطة بدقة.",
          "[هندسة الموجّهات للنماذج المحلية](/ar/local-llms/prompt-engineering-for-local-models) -- حسّن الموجّهات قبل الضبط الدقيق لتحديد خط أساس الدقة.",
          "[دليل عتاد تشغيل LLM محلياً](/ar/local-llms/local-llm-hardware-guide) -- متطلبات VRAM في GPU لتدريب LoRA في كل حجم نموذج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — ورقة LoRA الأصلية (انخفاض يصل إلى 10,000 مرة في المعاملات القابلة للتدريب و3 مرات في ذاكرة GPU لنموذج GPT-3 175B).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — ورقة QLoRA (نموذج 65B على بطاقة GPU واحدة بسعة 48 GB).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — الحد الأدنى من VRAM لكل حجم نموذج ووحدات GPU وأنظمة التشغيل المدعومة.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — القيم الموصى بها لـ r وalpha ومعدل التعلّم والحلقات وحجم الدفعة.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer وSFTConfig وصيغ البيانات.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — تدريب LoRA والدمج وصيغة البيانات على Apple Silicon.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — تصدير GGUF (save_pretrained_gguf) وتحويل llama.cpp.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — استيراد نماذج GGUF وsafetensors إلى Ollama."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ضبط LoRA للنماذج اللغوية المحلية 2026: دليل Unsloth وTRL وMLX",
      "description": "اضبط نموذجًا محليًا بـ LoRA أو QLoRA: تذكر Unsloth حدًا أدنى 6 GB من VRAM لنموذج 8B. شيفرة Unsloth وTRL، وMLX على ماك، وتصدير GGUF، وLoRA مقابل RAG.",
      "url": "https://www.promptquorum.com/ar/local-llms/fine-tuning-local-llms-lora",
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
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA fine-tuning"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4 بت"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "التدريب بـ Unsloth"
        },
        {
          "@type": "Thing",
          "name": "LoRA مقابل RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "كيفية الضبط الدقيق لـ LLM محلي بـ LoRA باستخدام Unsloth",
      "description": "يدرّب ضبط LoRA مصفوفات محوّلة صغيرة على نموذج أساسي مجمّد، ويفعل QLoRA ذلك على أساس بدقة 4 بت، فيصبح الحد الأدنى من VRAM لنموذج 8B هو 6 GB وفق صفحة متطلبات Unsloth.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "تثبيت Unsloth والاعتماديات",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "تحميل النموذج الأساسي بإعداد LoRA",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "إعداد أمثلة التدريب بصيغة JSONL",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "التدريب بـ SFTTrainer لمدة 3 حقب",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "دمج المُكيِّف والتصدير إلى GGUF لـ Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "كم من بيانات التدريب أحتاج؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا يوجد حد أدنى عام. ابدأ بمئات قليلة من الأمثلة النظيفة، وقيّم على أمثلة محجوزة، وأضف بيانات حيث يخطئ النموذج. الجودة أهم من الكمية."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني الضبط على حاسوب محمول؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "فقط مع وحدة GPU مدعومة أو Apple Silicon. تذكر Unsloth وحدات NVIDIA ذات قدرة حوسبة 7.0 أو أعلى، وAMD وIntel عبر أدلتهما، وApple Silicon عبر MLX؛ ويغطي وضع المعالج فقط الدردشة مع نماذج GGUF لا التدريب. 6 GB هو الحد الأدنى لـ QLoRA لنموذج 8B."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أدمج محوّلات LoRA في النموذج الأساسي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "مع PEFT: `model = model.merge_and_unload()` ثم احفظ النموذج. مع Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. للنموذج المدموج حجم النموذج الأساسي الكامل لا حجم المحوّل."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني دمج عدة محوّلات LoRA؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يستطيع PEFT تحميل عدة محوّلات ودمجها، مثلًا عبر `add_weighted_adapter`. تعتمد النتيجة على المحوّلات والطريقة، فقيّم الدمج قبل استخدامه."
          }
        },
        {
          "@type": "Question",
          "name": "هل النموذج المضبوط أفضل من RAG؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد على المهمة. يغيّر الضبط السلوك والنبرة وصيغة الإخراج، بينما يوفّر RAG حقائق حديثة من مستنداتك وقت الاستعلام. كثير من الإعدادات تستخدم الاثنين. اختبر كليهما على أمثلتك."
          }
        },
        {
          "@type": "Question",
          "name": "ما الفرق بين LoRA وQLoRA؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يُبقي LoRA النموذج الأساسي بدقة 16 بت، بينما يحمّله QLoRA بدقة 4 بت. وفق Unsloth يحتاج نموذج 8B إلى 6 GB من VRAM على الأقل مع QLoRA و22 GB مع LoRA بدقة 16 بت. وتذكر ورقة QLoRA أنه حافظ في تجاربها على أداء المهام الخاص بالضبط بدقة 16 بت. في Unsloth يختار `load_in_4bit=True` طريقة QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أستخدم نموذجًا مضبوطًا بـ LoRA في Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تكتب الشيفرة أعلاه ملف GGUF عبر `save_pretrained_gguf` (Q4_K_M). أنشئ ملف Modelfile يحتوي السطر `FROM ./gguf_model/<الملف>.gguf` (استخدم اسم الملف الذي كتبته Unsloth)، ثم نفّذ `ollama create my-model -f Modelfile` ثم `ollama run my-model`. لا يكمّم Ollama ملفات GGUF عند الاستيراد، لذا كمّمها قبل ذلك. إذا درّبت بـ TRL وPEFT فادمج المحوّل وحوّل بـ llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (وثائق استيراد Ollama ودليل GGUF من Unsloth). ثم جرّب موجّهًا للتأكد من عمل قالب المحادثة."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن ضبط نموذج 70B بـ LoRA على عتاد استهلاكي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تذكر Unsloth أن الحد الأدنى لـ QLoRA مع نموذج 70B هو 41 GB ولـ LoRA بدقة 16 بت هو 164 GB، لذا فنقطة البداية العملية هي بطاقة GPU واحدة بسعة 48 GB أو أكثر. ضبطت ورقة QLoRA نموذج 65B على بطاقة واحدة بسعة 48 GB. أما نجاح بطاقتين بسعة 24 GB فيعتمد على دعم الإطار لعدة بطاقات؛ راجع وثائقه أولًا."
          }
        },
        {
          "@type": "Question",
          "name": "ما LoRA وكيف يعمل؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يجمّد LoRA النموذج الأساسي ويدرّب مصفوفات صغيرة منخفضة الرتبة تُضاف إلى طبقات محددة. تذكر الورقة انخفاضًا يصل إلى 10,000 مرة في المعاملات القابلة للتدريب و3 مرات في ذاكرة GPU مقارنة بالضبط الكامل لـ GPT-3 175B."
          }
        },
        {
          "@type": "Question",
          "name": "أي أداة أستخدم لضبط LoRA؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد على عتادك وطريقة عملك. تستهدف Unsloth قلة VRAM وتذكر تدريبًا أسرع حتى مرتين مع VRAM أقل بنسبة 70% (أرقامها الخاصة). TRL مع PEFT هو حزمة مكتبات Hugging Face. ويدير Axolotl التدريب عبر إعدادات YAML. وعلى Apple Silicon يدرّب MLX-LM بالأمر `mlx_lm.lora --model <model> --train --data <dir> --iters 600` ويدمج بالأمر `mlx_lm.fuse --model <model>`؛ ويحتاج مجلد البيانات إلى ملف `train.jsonl`، والنموذج المكمَّم يعني QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "ما صيغة ملف أوزان محوّل LoRA؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يحفظ PEFT الملفين `adapter_model.safetensors` و`adapter_config.json`. يعتمد الحجم على الرتبة والطبقات المعدّلة؛ ويصف دليل Unsloth محوّلها بأنه نحو 100 MB."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني توزيع نموذج مضبوط بـ LoRA؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يمكنك مشاركة أوزان المحوّل دون النموذج الأساسي، لكن المستخدمين يحتاجون النموذج الأساسي وينطبق الترخيصان. اقرأ ترخيص النموذج الأساسي أولًا: تستخدم نماذج Llama ترخيص المجتمع الخاص بـ Meta وله شروط، وتختلف عائلات النماذج الأخرى. وتذكر Unsloth أن حزمتها الأساسية بترخيص Apache 2.0 وأن بعض المكوّنات الاختيارية، مثل واجهة Unsloth Studio، بترخيص AGPL-3.0؛ تحقق من ترخيص كل مكوّن تستخدمه."
          }
        },
        {
          "@type": "Question",
          "name": "كم يستغرق ضبط LoRA؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد على حجم النموذج وحجم مجموعة البيانات وطول التسلسل ووحدة GPU، لذا لا ينطبق رقم واحد. يستخدم دليل Unsloth القيمة `max_steps = 60` لاختبار سريع؛ قِس زمنها ثم قدّر الزمن لمجموعة بياناتك وعدد حلقاتك."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "سير عمل الضبط الدقيق بـ LoRA",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "إعداد بيانات التدريب",
          "description": "جودة بيانات التدريب تحدد النتيجة. الأمثلة المشوشة أو غير المتسقة تعلّم النموذج سلوكًا مشوشًا."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "الضبط الدقيق بـ unsloth أو HuggingFace TRL",
          "description": "الحد الأدنى من VRAM وفق Unsloth: يحتاج QLoRA إلى 3.5 GB (3B) و6 GB (8B) و8.5 GB (14B) و41 GB (70B)؛ ويحتاج LoRA بدقة 16 بت إلى 8 و22 و33 و164 GB. وتزداد الحاجة الفعلية مع حجم الدفعة وطول التسلسل."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "دمج المُكيِّفات والنشر",
          "description": "صدّر النتيجة بصيغة GGUF لاستخدامها في Ollama أو llama.cpp، واقرأ ترخيص النموذج الأساسي قبل مشاركة أي شيء."
        }
      ]
    }
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "Fine-tuning LoRA para LLMs locais em 2026: guia de Unsloth, TRL e MLX",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-pt.webp",
    "seoTitle": "Fine-tuning LoRA de LLMs locais 2026: Unsloth, TRL, MLX",
    "intro": "LoRA (Low-Rank Adaptation) faz o fine-tuning de um modelo treinando pequenas matrizes adaptadoras enquanto os pesos originais ficam congelados. O QLoRA também carrega o modelo base em 4 bits. Segundo a página de requisitos da Unsloth, um modelo de 8B precisa de no mínimo 6 GB de VRAM com QLoRA e 22 GB com LoRA de 16 bits. Este guia traz as versões atuais das ferramentas, um exemplo de código para Unsloth e TRL, o caminho MLX para Apple Silicon, a exportação GGUF para o Ollama e quando o RAG é a melhor escolha.",
    "metaDescription": "Faça fine-tuning de um LLM local com LoRA ou QLoRA: a Unsloth indica 6 GB de VRAM como mínimo para 8B. Código Unsloth e TRL, MLX no Mac, exportação GGUF, LoRA vs RAG.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**O LoRA treina pequenas matrizes adaptadoras sobre pesos base congelados; o QLoRA faz o mesmo sobre um modelo base de 4 bits.** Segundo a página de requisitos da Unsloth, um modelo de 8B precisa de no mínimo 6 GB de VRAM com QLoRA e 22 GB com LoRA de 16 bits. A página mostra como treinar com Unsloth e TRL, como treinar em um Mac com MLX, como exportar para GGUF no Ollama e como escolher entre fine-tuning e RAG.",
    "audience": "Engenheiros implantando LLMs locais em ambientes de produção ou empresariais",
    "readTime": "13 min de leitura",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA fine-tuning",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "O que é LoRA?",
        "anchor": "#what-is-lora"
      },
      {
        "label": "O que é QLoRA?",
        "anchor": "#qlora"
      },
      {
        "label": "Quais versões das ferramentas são atuais?",
        "anchor": "#tool-versions"
      },
      {
        "label": "Quando fazer fine-tuning vs RAG",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "Como preparar os dados de treinamento?",
        "anchor": "#training-data"
      },
      {
        "label": "Configuração do Unsloth (6 passos)",
        "anchor": "#training-setup"
      },
      {
        "label": "Hiperparâmetros principais do LoRA",
        "anchor": "#hyperparameters"
      },
      {
        "label": "Como avaliar modelos com fine-tuning?",
        "anchor": "#evaluation"
      },
      {
        "label": "Quais são os erros mais comuns?",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "#faq"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O fine-tuning com LoRA treina pequenas matrizes adaptadoras sobre um modelo base congelado, e o QLoRA faz isso sobre uma base de 4 bits, o que reduz o mínimo de VRAM de um modelo de 8B para 6 GB segundo a página de requisitos da Unsloth."
          },
          {
            "type": "plain-terms",
            "text": "Retreinar todos os pesos de um modelo grande exige muito mais memória do que a maioria dos PCs tem. O LoRA deixa os pesos originais intactos e treina um complemento pequeno; o QLoRA também comprime o modelo original para 4 bits para que ele caiba em uma GPU menor. O resultado é um pequeno arquivo adaptador que você pode manter separado ou mesclar ao modelo."
          }
        ],
        "items": [
          "O LoRA treina pequenas matrizes adaptadoras enquanto os pesos base ficam congelados. O artigo do LoRA relata até 10.000 vezes menos parâmetros treináveis e 3 vezes menos memória de GPU que o fine-tuning completo do GPT-3 175B (Hu et al., 2021).",
          "VRAM mínima segundo a Unsloth: o QLoRA precisa de 3.5 GB (3B), 6 GB (8B), 8.5 GB (14B) e 41 GB (70B); o LoRA de 16 bits precisa de 8, 22, 33 e 164 GB. A necessidade real cresce com o tamanho do lote e o comprimento da sequência.",
          "Ferramentas: Unsloth (NVIDIA; AMD, Intel e Apple Silicon por meio de seus guias), Hugging Face TRL com PEFT, Axolotl (configurações YAML) e MLX-LM (Apple Silicon).",
          "Comece com r=16, taxa de aprendizado 2e-4 e 1 a 3 épocas, os valores que o guia da Unsloth sugere, e depois avalie com exemplos separados.",
          "Exporte o resultado como arquivo GGUF para o Ollama ou o llama.cpp e leia a licença do modelo base antes de compartilhar qualquer coisa."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "O que é LoRA (Low-Rank Adaptation)?",
        "content": [
          "**O LoRA adiciona pequenas matrizes adaptadoras treináveis ao lado dos pesos originais congelados.** Durante o treinamento, só os adaptadores são atualizados.",
          "O número de parâmetros treináveis depende do rank r e das camadas que você adapta. O artigo do LoRA relata até 10.000 vezes menos parâmetros treináveis e 3 vezes menos memória de GPU que o fine-tuning completo do GPT-3 175B com Adam ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "Depois do treinamento, você pode manter o adaptador separado (o guia da Unsloth o descreve como um arquivo pequeno de cerca de 100 MB) ou mesclá-lo aos pesos base para obter um modelo independente.",
          "O LoRA costuma ser usado para mudar comportamento, tom e formato de saída. Para fatos que mudam com frequência, a recuperação (RAG) costuma ser mais adequada."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "O que é QLoRA?",
        "content": [
          "**O QLoRA carrega o modelo base congelado em 4 bits e treina adaptadores LoRA por cima.** O artigo do QLoRA relata o fine-tuning de um modelo de 65B em uma única GPU de 48 GB mantendo o desempenho em tarefas do fine-tuning de 16 bits ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "A tabela traz a VRAM mínima que a [Unsloth documenta](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) por tamanho de modelo. A Unsloth observa que alguns modelos precisam de mais e que um erro de falta de memória costuma vir de um tamanho de lote alto demais.",
          "**Na Unsloth, `load_in_4bit=True` seleciona o QLoRA e `load_in_16bit=True` seleciona o LoRA de 16 bits;** só um método de treinamento pode estar ativo por vez.",
          "São mínimos da documentação do fornecedor, não medições da PromptQuorum."
        ],
        "rows": [
          {
            "Tamanho do modelo": "3B",
            "QLoRA (4 bits)": "3.5 GB",
            "LoRA (16 bits)": "8 GB"
          },
          {
            "Tamanho do modelo": "8B",
            "QLoRA (4 bits)": "6 GB",
            "LoRA (16 bits)": "22 GB"
          },
          {
            "Tamanho do modelo": "14B",
            "QLoRA (4 bits)": "8.5 GB",
            "LoRA (16 bits)": "33 GB"
          },
          {
            "Tamanho do modelo": "70B",
            "QLoRA (4 bits)": "41 GB",
            "LoRA (16 bits)": "164 GB"
          }
        ],
        "columns": [
          "Tamanho do modelo",
          "QLoRA (4 bits)",
          "LoRA (16 bits)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "Quais versões das ferramentas são atuais?",
        "content": "Últimas versões segundo o PyPI e as páginas de releases do GitHub na data desta atualização; cada uma teve um lançamento nos últimos três meses. Os releases do GitHub da Unsloth usam uma tag beta separada, por isso a tabela traz a versão do PyPI.",
        "rows": [
          {
            "Ferramenta": "Unsloth",
            "Uso": "Treinamento LoRA/QLoRA",
            "Versão": "2026.12.7",
            "Lançada": "2026-12-11"
          },
          {
            "Ferramenta": "TRL",
            "Uso": "SFTTrainer",
            "Versão": "1.20.0",
            "Lançada": "2026-12-09"
          },
          {
            "Ferramenta": "PEFT",
            "Uso": "Adaptadores LoRA",
            "Versão": "0.22.0",
            "Lançada": "2026-11-19"
          },
          {
            "Ferramenta": "Axolotl",
            "Uso": "Treinamento por YAML",
            "Versão": "0.21.1",
            "Lançada": "2026-10-27"
          },
          {
            "Ferramenta": "MLX-LM",
            "Uso": "Treinamento no Apple Silicon",
            "Versão": "0.32.2",
            "Lançada": "2026-10-16"
          },
          {
            "Ferramenta": "llama.cpp",
            "Uso": "Conversão para GGUF",
            "Versão": "b13171",
            "Lançada": "2026-12-11"
          },
          {
            "Ferramenta": "Ollama",
            "Uso": "Executa o resultado",
            "Versão": "0.40.22",
            "Lançada": "2026-12-05"
          }
        ],
        "columns": [
          "Ferramenta",
          "Uso",
          "Versão",
          "Lançada"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "Quando fazer fine-tuning vs RAG?",
        "content": [
          "Matriz de decisão:",
          "Antes de investir em fine-tuning com LoRA, verifique se um prompt melhor já resolve o problema: engenharia de prompts é mais rápida, reversível e independente do modelo. Para o framework completo de decisão, veja [engenharia de prompts vs fine-tuning](https://www.promptquorum.com/pt/prompt-engineering/prompt-engineering-vs-fine-tuning).",
          "O fine-tuning é um caminho para manter um fluxo de programação produtivo offline. Para a configuração offline completa (modelo, IDE, cache de pacotes, espelho da documentação), veja [LLM de programação local sem internet](/pt/power-local-llm/local-coding-llm-without-internet)."
        ],
        "rows": [
          {
            "Critério": "Frequência de mudança dos documentos",
            "Fine-tuning": "Anual ou menos",
            "RAG": "Semanal ou mais"
          },
          {
            "Critério": "Conhecimento necessário",
            "Fine-tuning": "Compreensão profunda pelo modelo",
            "RAG": "Recuperação basta"
          },
          {
            "Critério": "Dados de treinamento",
            "Fine-tuning": "Exemplos limpos da saída desejada",
            "RAG": "Qualquer documento serve"
          },
          {
            "Critério": "Custo (longo prazo)",
            "Fine-tuning": "Um treinamento por atualização",
            "RAG": "Manutenção de embeddings e recuperação"
          },
          {
            "Critério": "Latência",
            "Fine-tuning": "Menor (sem recuperação)",
            "RAG": "Maior (recuperação + LLM)"
          },
          {
            "Critério": "Melhor para",
            "Fine-tuning": "Código, escrita criativa, estilo",
            "RAG": "Bases de conhecimento, perguntas e respostas"
          }
        ],
        "columns": [
          "Critério",
          "Fine-tuning",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "Como preparar os dados de treinamento?",
        "content": [
          "**A qualidade dos dados de treinamento decide o resultado.** Exemplos ruidosos ou inconsistentes ensinam ao modelo um comportamento ruidoso.",
          "**Tamanho:** não existe um mínimo universal. Comece com algumas centenas de exemplos limpos, treine, avalie com exemplos separados e acrescente dados onde o modelo errar.",
          "**Formato:** JSONL com uma conversa por linha no formato `messages`, que o TRL aceita para dados conversacionais ([formatos de dados do TRL](https://huggingface.co/docs/trl/dataset_formats)).",
          "Separe alguns exemplos fora do treinamento para avaliar com dados que o modelo não viu."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Configuração do Unsloth (6 passos)",
        "content": [
          "Instale com `pip install unsloth` (ou `uv pip install unsloth --torch-backend=auto`, conforme o README da Unsloth). A Unsloth afirma treinar até 2× mais rápido com 70% menos VRAM ([README da Unsloth](https://github.com/unslothai/unsloth)); a PromptQuorum não mediu isso.",
          "O código usa a API atual do TRL (`SFTConfig`, `processing_class`, `max_length`) e as configurações LoRA do guia da Unsloth. A PromptQuorum não o executou em uma GPU; compare com os notebooks atuais da Unsloth se algum argumento for recusado. Tutoriais antigos passam `tokenizer=` ou `max_seq_length` ao `SFTTrainer`; o TRL atual usa `processing_class=` e `SFTConfig(max_length=...)`.",
          "O `SFTConfig` ativa bf16 por padrão quando fp16 não está definido. Em GPUs sem suporte a bfloat16, passe `fp16=True, bf16=False`. A última linha exporta um arquivo GGUF Q4_K_M para o Ollama."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "Hiperparâmetros principais do LoRA",
        "rows": [
          {
            "Hiperparâmetro": "learning_rate",
            "Valor recomendado": "2e-4",
            "Faixa típica": "1e-4 – 2e-4",
            "Efeito": "Mais baixo é mais estável, mas aprende mais devagar"
          },
          {
            "Hiperparâmetro": "r (lora_r)",
            "Valor recomendado": "16",
            "Faixa típica": "8 – 128",
            "Efeito": "Mais alto dá mais capacidade e usa mais memória"
          },
          {
            "Hiperparâmetro": "lora_alpha",
            "Valor recomendado": "16",
            "Faixa típica": "r – 2×r",
            "Efeito": "A Unsloth sugere alpha igual a r ou a 2 vezes r"
          },
          {
            "Hiperparâmetro": "lora_dropout",
            "Valor recomendado": "0",
            "Faixa típica": "0 – 0.1",
            "Efeito": "0 é a configuração otimizada"
          },
          {
            "Hiperparâmetro": "num_train_epochs",
            "Valor recomendado": "1–3",
            "Faixa típica": "—",
            "Efeito": "Mais épocas aumentam o risco de overfitting"
          },
          {
            "Hiperparâmetro": "batch × accumulation",
            "Valor recomendado": "2 × 8",
            "Faixa típica": "16 efetivo",
            "Efeito": "Reduza o tamanho do lote se faltar memória"
          }
        ],
        "columns": [
          "Hiperparâmetro",
          "Valor recomendado",
          "Faixa típica",
          "Efeito"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "Como avaliar modelos com fine-tuning?",
        "content": [
          "**Perda de treinamento:** deve diminuir ao longo das épocas. Se ficar estável, a taxa de aprendizado pode estar baixa demais.",
          "**Perda de validação:** deve diminuir, ficando acima da perda de treinamento. Se subir, há overfitting.",
          "**Teste manual:** execute o modelo em exemplos de teste e compare com os resultados esperados.",
          "**Benchmarks:** use benchmarks padrão (MMLU, HumanEval) para medir a melhora."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quais são os erros mais comuns?",
        "items": [
          "**Treinar com poucos dados ou dados inconsistentes.** Acrescente exemplos limpos onde o modelo errar em vez de repetir os mesmos.",
          "**Épocas demais.** Segundo o guia da Unsloth, mais de 3 épocas dão retornos decrescentes e aumentam o risco de overfitting na maioria dos conjuntos de instruções.",
          "**Sem conjunto de avaliação separado.** A precisão medida nos dados de treinamento não diz nada sobre entradas novas.",
          "**Copiar código de API antigo.** Tutoriais antigos passam `tokenizer=` ou `max_seq_length` ao `SFTTrainer`; o TRL atual usa `processing_class=` e `SFTConfig(max_length=...)`. Confira antes a tabela de versões.",
          "**Não salvar checkpoints.** Defina `output_dir` e `save_steps` no `SFTConfig` para que uma falha não custe horas de treinamento."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes sobre fine-tuning LoRA",
        "faqs": [
          {
            "q": "De quantos dados de treinamento preciso?",
            "a": "Não existe um mínimo universal. Comece com algumas centenas de exemplos limpos, avalie com exemplos separados e acrescente dados onde o modelo errar. Qualidade importa mais que quantidade."
          },
          {
            "q": "Posso fazer fine-tuning em um notebook?",
            "a": "Só com uma GPU compatível ou Apple Silicon. A Unsloth lista GPUs NVIDIA com compute capability 7.0 ou superior, AMD e Intel por meio de seus guias e Apple Silicon por meio do MLX; o modo só com CPU cobre o chat com modelos GGUF, não o treinamento. 6 GB é o mínimo do QLoRA para um modelo de 8B."
          },
          {
            "q": "Como mesclo adaptadores LoRA ao modelo base?",
            "a": "Com PEFT: `model = model.merge_and_unload()` e salve o modelo. Com Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. O modelo mesclado tem o tamanho completo do modelo base, não o do adaptador."
          },
          {
            "q": "Posso combinar vários adaptadores LoRA?",
            "a": "O PEFT consegue carregar vários adaptadores e combiná-los, por exemplo com `add_weighted_adapter`. O resultado depende dos adaptadores e do método; avalie a combinação antes de usá-la."
          },
          {
            "q": "Um modelo com fine-tuning é melhor que RAG?",
            "a": "Depende da tarefa. O fine-tuning muda comportamento, tom e formato de saída; o RAG fornece fatos atuais dos seus documentos na hora da consulta. Muitas configurações usam os dois. Teste ambos com seus próprios exemplos."
          },
          {
            "q": "Qual é a diferença entre LoRA e QLoRA?",
            "a": "O LoRA mantém o modelo base em 16 bits; o QLoRA o carrega em 4 bits. Segundo a Unsloth, um modelo de 8B precisa de no mínimo 6 GB de VRAM com QLoRA e 22 GB com LoRA de 16 bits. O artigo do QLoRA relata que, em seus experimentos, ele mantém o desempenho em tarefas do fine-tuning de 16 bits. Na Unsloth, `load_in_4bit=True` seleciona o QLoRA."
          },
          {
            "q": "Como uso um modelo com fine-tuning LoRA no Ollama?",
            "a": "O código acima grava um arquivo GGUF com `save_pretrained_gguf` (Q4_K_M). Crie um Modelfile com a linha `FROM ./gguf_model/<arquivo>.gguf` (use o nome que a Unsloth gravou), execute `ollama create my-model -f Modelfile` e depois `ollama run my-model`. O Ollama não quantiza arquivos GGUF na importação, então quantize antes. Se você treinou com TRL e PEFT, mescle o adaptador e converta com o llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (documentação de importação do Ollama, guia GGUF da Unsloth). Depois teste um prompt para confirmar que o template de chat funciona."
          },
          {
            "q": "Posso fazer fine-tuning de um modelo de 70B com LoRA em hardware de consumo?",
            "a": "A Unsloth indica 41 GB como mínimo para QLoRA de 70B e 164 GB para LoRA de 16 bits, então uma única GPU de 48 GB ou mais é o ponto de entrada prático. O artigo do QLoRA fez fine-tuning de um modelo de 65B em uma GPU de 48 GB. Se duas placas de 24 GB funcionam depende do suporte multi-GPU do framework; consulte antes a documentação dele."
          },
          {
            "q": "O que é LoRA e como funciona?",
            "a": "O LoRA (Low-Rank Adaptation) congela o modelo base e treina pequenas matrizes de baixo rank adicionadas a camadas selecionadas. O artigo relata até 10.000 vezes menos parâmetros treináveis e 3 vezes menos memória de GPU que o fine-tuning completo do GPT-3 175B."
          },
          {
            "q": "Qual ferramenta devo usar para fine-tuning com LoRA?",
            "a": "Depende do seu hardware e do seu fluxo de trabalho. A Unsloth mira pouca VRAM e afirma treinar até 2× mais rápido com 70% menos VRAM (números dela mesma). TRL com PEFT é a pilha de bibliotecas da Hugging Face. O Axolotl conduz o treinamento por configurações YAML. No Apple Silicon, o MLX-LM treina com `mlx_lm.lora --model <model> --train --data <dir> --iters 600` e mescla com `mlx_lm.fuse --model <model>`; o diretório de dados precisa de um `train.jsonl`, e um modelo quantizado significa QLoRA."
          },
          {
            "q": "Que formato de arquivo os pesos do adaptador LoRA usam?",
            "a": "O PEFT salva `adapter_model.safetensors` e `adapter_config.json`. O tamanho depende do rank e das camadas adaptadas; o guia da Unsloth descreve o adaptador dela como de cerca de 100 MB."
          },
          {
            "q": "Posso distribuir um modelo com fine-tuning LoRA?",
            "a": "Você pode compartilhar os pesos do adaptador sem o modelo base, mas os usuários precisam do modelo base e as duas licenças se aplicam. Leia antes a licença do modelo base: os modelos Llama usam a licença comunitária própria da Meta, com condições, e outras famílias diferem. A Unsloth declara que seu pacote principal usa Apache 2.0 e que alguns componentes opcionais, como a interface Unsloth Studio, usam AGPL-3.0; verifique a licença de cada componente que você usar."
          },
          {
            "q": "Quanto tempo leva o fine-tuning com LoRA?",
            "a": "Depende do tamanho do modelo, do conjunto de dados, do comprimento da sequência e da GPU, então nenhum número único vale. O guia da Unsloth usa `max_steps = 60` para um teste rápido; cronometre-o e extrapole para o seu conjunto de dados e suas épocas."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Criar LLMs locais personalizados](/pt/local-llms/create-custom-local-models) -- Fine-tuning vs pré-treinamento vs RAG.",
          "[Melhores ferramentas RAG locais](/pt/local-llms/best-local-rag-tools) -- Quando usar RAG em vez de fine-tuning.",
          "[Guia de engenharia de prompts](/pt/prompt-engineering) -- Otimize prompts para modelos com fine-tuning.",
          "[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) -- como os formatos Q4_K_M e GGUF funcionam com modelos com fine-tuning.",
          "[Engenharia de prompts para modelos locais](/pt/local-llms/prompt-engineering-for-local-models) -- otimize prompts antes do fine-tuning para estabelecer sua linha de base de precisão.",
          "[Guia de hardware para LLM local](/pt/local-llms/local-llm-hardware-guide) -- requisitos de VRAM de GPU para treinamento LoRA em cada tamanho de modelo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — artigo original do LoRA (até 10.000 vezes menos parâmetros treináveis, 3 vezes menos memória de GPU para o GPT-3 175B).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — artigo do QLoRA (modelo de 65B em uma GPU de 48 GB).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — VRAM mínima por tamanho de modelo, GPUs e sistemas operacionais compatíveis.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — valores recomendados de r, alpha, taxa de aprendizado, épocas e tamanho de lote.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer, SFTConfig e formatos de dados.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — treinamento LoRA, fusão e formato de dados no Apple Silicon.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — exportação GGUF (save_pretrained_gguf) e conversão com o llama.cpp.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — importar modelos GGUF e safetensors no Ollama."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "inLanguage": "pt-BR",
      "url": "https://www.promptquorum.com/pt/local-llms/fine-tuning-local-llms-lora",
      "headline": "Fine-tuning LoRA para LLMs locais em 2026: guia de Unsloth, TRL e MLX",
      "description": "Faça fine-tuning de um LLM local com LoRA ou QLoRA: a Unsloth indica 6 GB de VRAM como mínimo para 8B. Código Unsloth e TRL, MLX no Mac, exportação GGUF, LoRA vs RAG.",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "datePublished": "2026-04-04",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "dateModified": "2026-12-11"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Como fazer fine-tuning de um LLM local com LoRA usando Unsloth",
      "description": "O fine-tuning com LoRA treina pequenas matrizes adaptadoras sobre um modelo base congelado, e o QLoRA faz isso sobre uma base de 4 bits, o que reduz o mínimo de VRAM de um modelo de 8B para 6 GB segundo a página de requisitos da Unsloth.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Instalar Unsloth e dependências",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Carregar o modelo base com configuração LoRA",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Preparar os exemplos de treinamento em JSONL",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Treinar com SFTTrainer por 3 épocas",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Mesclar o adaptador e exportar para GGUF para o Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "De quantos dados de treinamento preciso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não existe um mínimo universal. Comece com algumas centenas de exemplos limpos, avalie com exemplos separados e acrescente dados onde o modelo errar. Qualidade importa mais que quantidade."
          }
        },
        {
          "@type": "Question",
          "name": "Posso fazer fine-tuning em um notebook?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Só com uma GPU compatível ou Apple Silicon. A Unsloth lista GPUs NVIDIA com compute capability 7.0 ou superior, AMD e Intel por meio de seus guias e Apple Silicon por meio do MLX; o modo só com CPU cobre o chat com modelos GGUF, não o treinamento. 6 GB é o mínimo do QLoRA para um modelo de 8B."
          }
        },
        {
          "@type": "Question",
          "name": "Como mesclo adaptadores LoRA ao modelo base?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Com PEFT: `model = model.merge_and_unload()` e salve o modelo. Com Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. O modelo mesclado tem o tamanho completo do modelo base, não o do adaptador."
          }
        },
        {
          "@type": "Question",
          "name": "Posso combinar vários adaptadores LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O PEFT consegue carregar vários adaptadores e combiná-los, por exemplo com `add_weighted_adapter`. O resultado depende dos adaptadores e do método; avalie a combinação antes de usá-la."
          }
        },
        {
          "@type": "Question",
          "name": "Um modelo com fine-tuning é melhor que RAG?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende da tarefa. O fine-tuning muda comportamento, tom e formato de saída; o RAG fornece fatos atuais dos seus documentos na hora da consulta. Muitas configurações usam os dois. Teste ambos com seus próprios exemplos."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é a diferença entre LoRA e QLoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O LoRA mantém o modelo base em 16 bits; o QLoRA o carrega em 4 bits. Segundo a Unsloth, um modelo de 8B precisa de no mínimo 6 GB de VRAM com QLoRA e 22 GB com LoRA de 16 bits. O artigo do QLoRA relata que, em seus experimentos, ele mantém o desempenho em tarefas do fine-tuning de 16 bits. Na Unsloth, `load_in_4bit=True` seleciona o QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "Como uso um modelo com fine-tuning LoRA no Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O código acima grava um arquivo GGUF com `save_pretrained_gguf` (Q4_K_M). Crie um Modelfile com a linha `FROM ./gguf_model/<arquivo>.gguf` (use o nome que a Unsloth gravou), execute `ollama create my-model -f Modelfile` e depois `ollama run my-model`. O Ollama não quantiza arquivos GGUF na importação, então quantize antes. Se você treinou com TRL e PEFT, mescle o adaptador e converta com o llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (documentação de importação do Ollama, guia GGUF da Unsloth). Depois teste um prompt para confirmar que o template de chat funciona."
          }
        },
        {
          "@type": "Question",
          "name": "Posso fazer fine-tuning de um modelo de 70B com LoRA em hardware de consumo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Unsloth indica 41 GB como mínimo para QLoRA de 70B e 164 GB para LoRA de 16 bits, então uma única GPU de 48 GB ou mais é o ponto de entrada prático. O artigo do QLoRA fez fine-tuning de um modelo de 65B em uma GPU de 48 GB. Se duas placas de 24 GB funcionam depende do suporte multi-GPU do framework; consulte antes a documentação dele."
          }
        },
        {
          "@type": "Question",
          "name": "O que é LoRA e como funciona?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O LoRA (Low-Rank Adaptation) congela o modelo base e treina pequenas matrizes de baixo rank adicionadas a camadas selecionadas. O artigo relata até 10.000 vezes menos parâmetros treináveis e 3 vezes menos memória de GPU que o fine-tuning completo do GPT-3 175B."
          }
        },
        {
          "@type": "Question",
          "name": "Qual ferramenta devo usar para fine-tuning com LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende do seu hardware e do seu fluxo de trabalho. A Unsloth mira pouca VRAM e afirma treinar até 2× mais rápido com 70% menos VRAM (números dela mesma). TRL com PEFT é a pilha de bibliotecas da Hugging Face. O Axolotl conduz o treinamento por configurações YAML. No Apple Silicon, o MLX-LM treina com `mlx_lm.lora --model <model> --train --data <dir> --iters 600` e mescla com `mlx_lm.fuse --model <model>`; o diretório de dados precisa de um `train.jsonl`, e um modelo quantizado significa QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "Que formato de arquivo os pesos do adaptador LoRA usam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O PEFT salva `adapter_model.safetensors` e `adapter_config.json`. O tamanho depende do rank e das camadas adaptadas; o guia da Unsloth descreve o adaptador dela como de cerca de 100 MB."
          }
        },
        {
          "@type": "Question",
          "name": "Posso distribuir um modelo com fine-tuning LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Você pode compartilhar os pesos do adaptador sem o modelo base, mas os usuários precisam do modelo base e as duas licenças se aplicam. Leia antes a licença do modelo base: os modelos Llama usam a licença comunitária própria da Meta, com condições, e outras famílias diferem. A Unsloth declara que seu pacote principal usa Apache 2.0 e que alguns componentes opcionais, como a interface Unsloth Studio, usam AGPL-3.0; verifique a licença de cada componente que você usar."
          }
        },
        {
          "@type": "Question",
          "name": "Quanto tempo leva o fine-tuning com LoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende do tamanho do modelo, do conjunto de dados, do comprimento da sequência e da GPU, então nenhum número único vale. O guia da Unsloth usa `max_steps = 60` para um teste rápido; cronometre-o e extrapole para o seu conjunto de dados e suas épocas."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Fluxo de Fine-Tuning com LoRA",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Preparar dados de treinamento",
          "description": "A qualidade dos dados de treinamento decide o resultado. Exemplos ruidosos ou inconsistentes ensinam ao modelo um comportamento ruidoso."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Fazer fine-tuning com unsloth ou HuggingFace TRL",
          "description": "VRAM mínima segundo a Unsloth: o QLoRA precisa de 3.5 GB (3B), 6 GB (8B), 8.5 GB (14B) e 41 GB (70B); o LoRA de 16 bits precisa de 8, 22, 33 e 164 GB. A necessidade real cresce com o tamanho do lote e o comprimento da sequência."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mesclar adaptadores e implantar",
          "description": "Exporte o resultado como arquivo GGUF para o Ollama ou o llama.cpp e leia a licença do modelo base antes de compartilhar qualquer coisa."
        }
      ]
    }
  },
  "de": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Fortgeschrittene Techniken",
    "title": "LoRA-Fine-Tuning für lokale LLMs 2026: Anleitung mit Unsloth, TRL und MLX",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-de.webp",
    "seoTitle": "LoRA-Fine-Tuning lokaler LLMs 2026: Unsloth, TRL, MLX",
    "intro": "LoRA (Low-Rank Adaptation) trainiert ein Modell, indem es kleine Adapter-Matrizen lernt, während die Originalgewichte eingefroren bleiben. QLoRA lädt das Basismodell zusätzlich in 4 Bit. Laut der Unsloth-Anforderungsseite braucht ein 8B-Modell mindestens 6 GB VRAM mit QLoRA und 22 GB mit 16-Bit-LoRA. Diese Anleitung nennt aktuelle Tool-Versionen, ein Codebeispiel für Unsloth und TRL, den MLX-Weg für Apple Silicon, den GGUF-Export für Ollama und wann RAG die bessere Wahl ist.",
    "metaDescription": "Lokales LLM mit LoRA oder QLoRA feintunen: Unsloth nennt 6 GB VRAM als Minimum für 8B. Code für Unsloth und TRL, MLX auf dem Mac, GGUF-Export, LoRA vs. RAG.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRA trainiert kleine Adapter-Matrizen auf eingefrorenen Basisgewichten; QLoRA tut dasselbe auf einem 4-Bit-Basismodell.** Laut der Unsloth-Anforderungsseite braucht ein 8B-Modell mindestens 6 GB VRAM mit QLoRA und 22 GB mit 16-Bit-LoRA. Die Seite zeigt das Training mit Unsloth und TRL, das Training auf dem Mac mit MLX, den GGUF-Export für Ollama und die Wahl zwischen Fine-Tuning und RAG.",
    "audience": "Ingenieure, die lokale LLMs in Produktions- oder Unternehmensumgebungen bereitstellen",
    "readTime": "13 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA Fine-Tuning",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Wie funktioniert LoRA?",
        "anchor": "#what-is-lora"
      },
      {
        "label": "Was ist QLoRA?",
        "anchor": "#qlora"
      },
      {
        "label": "Welche Tool-Versionen sind aktuell?",
        "anchor": "#tool-versions"
      },
      {
        "label": "Fine-Tuning oder RAG?",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "Trainingsdaten vorbereiten",
        "anchor": "#training-data"
      },
      {
        "label": "Fine-Tuning-Setup mit Unsloth",
        "anchor": "#training-setup"
      },
      {
        "label": "Wichtige Hyperparameter",
        "anchor": "#hyperparameters"
      },
      {
        "label": "Evaluation und Tests",
        "anchor": "#evaluation"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "#faq"
      },
      {
        "label": "Weiterführende Ressourcen",
        "anchor": "#related-reading"
      },
      {
        "label": "Quellen",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LoRA-Fine-Tuning trainiert kleine Adapter-Matrizen auf einem eingefrorenen Basismodell, und QLoRA tut das auf einer 4-Bit-Basis, wodurch das VRAM-Minimum für ein 8B-Modell laut Unsloth-Anforderungsseite bei 6 GB liegt."
          },
          {
            "type": "plain-terms",
            "text": "Alle Gewichte eines großen Modells neu zu trainieren braucht weit mehr Speicher, als die meisten PCs haben. LoRA lässt die Originalgewichte unangetastet und trainiert stattdessen eine kleine Ergänzung; QLoRA komprimiert zusätzlich das Originalmodell auf 4 Bit, damit es auf eine kleinere GPU passt. Das Ergebnis ist eine kleine Adapter-Datei, die Sie getrennt halten oder ins Modell einfügen können."
          }
        ],
        "items": [
          "LoRA trainiert kleine Adapter-Matrizen, während die Basisgewichte eingefroren bleiben. Das LoRA-Paper nennt bis zu 10.000-mal weniger trainierbare Parameter und 3-mal weniger GPU-Speicher als volles Fine-Tuning von GPT-3 175B (Hu et al., 2021).",
          "Minimum-VRAM laut Unsloth: QLoRA braucht 3,5 GB (3B), 6 GB (8B), 8,5 GB (14B) und 41 GB (70B); 16-Bit-LoRA braucht 8, 22, 33 und 164 GB. Der reale Bedarf wächst mit Batch-Größe und Sequenzlänge.",
          "Tools: Unsloth (NVIDIA; AMD, Intel und Apple Silicon über seine Anleitungen), Hugging Face TRL mit PEFT, Axolotl (YAML-Konfigurationen) und MLX-LM (Apple Silicon).",
          "Starten Sie mit r=16, Lernrate 2e-4 und 1-3 Epochen, den Werten aus der Unsloth-Anleitung, und evaluieren Sie dann auf zurückgehaltenen Beispielen.",
          "Exportieren Sie das Ergebnis als GGUF-Datei für Ollama oder llama.cpp und lesen Sie die Lizenz des Basismodells, bevor Sie etwas weitergeben."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "Wie funktioniert LoRA?",
        "content": [
          "**LoRA fügt neben den eingefrorenen Originalgewichten kleine trainierbare Adapter-Matrizen hinzu.** Beim Training werden nur die Adapter aktualisiert.",
          "Die Zahl der trainierbaren Parameter hängt vom Rang r ab und davon, welche Schichten Sie anpassen. Das LoRA-Paper nennt bis zu 10.000-mal weniger trainierbare Parameter und 3-mal weniger GPU-Speicher als volles Fine-Tuning von GPT-3 175B mit Adam ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "Nach dem Training können Sie den Adapter getrennt halten (die Unsloth-Anleitung beschreibt ihn als kleine Datei von etwa 100 MB) oder in die Basisgewichte einfügen, um ein eigenständiges Modell zu erhalten.",
          "LoRA wird typischerweise genutzt, um Verhalten, Ton und Ausgabeformat zu ändern. Für Fakten, die sich oft ändern, passt Retrieval (RAG) meist besser."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "Was ist QLoRA (4-Bit quantisiertes LoRA)?",
        "content": [
          "**QLoRA lädt das eingefrorene Basismodell in 4 Bit und trainiert LoRA-Adapter darauf.** Das QLoRA-Paper berichtet vom Fine-Tuning eines 65B-Modells auf einer einzelnen 48-GB-GPU bei gleichbleibender Aufgabenleistung wie 16-Bit-Fine-Tuning ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "Die Tabelle nennt das Minimum-VRAM, das [Unsloth dokumentiert](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements), je Modellgröße. Unsloth weist darauf hin, dass manche Modelle mehr brauchen und dass ein Out-of-Memory-Fehler oft von einer zu hohen Batch-Größe kommt.",
          "**In Unsloth wählt `load_in_4bit=True` QLoRA und `load_in_16bit=True` 16-Bit-LoRA;** es kann immer nur eine Trainingsmethode aktiv sein.",
          "Das sind Mindestwerte aus der Herstellerdokumentation, keine Messungen von PromptQuorum."
        ],
        "rows": [
          {
            "Modellgröße": "3B",
            "QLoRA (4 Bit)": "3,5 GB",
            "LoRA (16 Bit)": "8 GB"
          },
          {
            "Modellgröße": "8B",
            "QLoRA (4 Bit)": "6 GB",
            "LoRA (16 Bit)": "22 GB"
          },
          {
            "Modellgröße": "14B",
            "QLoRA (4 Bit)": "8,5 GB",
            "LoRA (16 Bit)": "33 GB"
          },
          {
            "Modellgröße": "70B",
            "QLoRA (4 Bit)": "41 GB",
            "LoRA (16 Bit)": "164 GB"
          }
        ],
        "columns": [
          "Modellgröße",
          "QLoRA (4 Bit)",
          "LoRA (16 Bit)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "Welche Tool-Versionen sind aktuell?",
        "content": "Neueste Releases laut PyPI und GitHub-Release-Seiten zum Zeitpunkt dieser Aktualisierung; jedes hatte in den letzten drei Monaten ein Release. Die GitHub-Releases von Unsloth nutzen ein separates Beta-Tag, daher nennt die Tabelle die PyPI-Version.",
        "rows": [
          {
            "Tool": "Unsloth",
            "Zweck": "LoRA-/QLoRA-Training",
            "Version": "2026.12.7",
            "Veröffentlicht": "2026-12-11"
          },
          {
            "Tool": "TRL",
            "Zweck": "SFTTrainer",
            "Version": "1.20.0",
            "Veröffentlicht": "2026-12-09"
          },
          {
            "Tool": "PEFT",
            "Zweck": "LoRA-Adapter",
            "Version": "0.22.0",
            "Veröffentlicht": "2026-11-19"
          },
          {
            "Tool": "Axolotl",
            "Zweck": "YAML-gesteuertes Training",
            "Version": "0.21.1",
            "Veröffentlicht": "2026-10-27"
          },
          {
            "Tool": "MLX-LM",
            "Zweck": "Training auf Apple Silicon",
            "Version": "0.32.2",
            "Veröffentlicht": "2026-10-16"
          },
          {
            "Tool": "llama.cpp",
            "Zweck": "GGUF-Konvertierung",
            "Version": "b13171",
            "Veröffentlicht": "2026-12-11"
          },
          {
            "Tool": "Ollama",
            "Zweck": "Führt das Ergebnis aus",
            "Version": "0.40.22",
            "Veröffentlicht": "2026-12-05"
          }
        ],
        "columns": [
          "Tool",
          "Zweck",
          "Version",
          "Veröffentlicht"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "Fine-Tuning oder RAG?",
        "content": [
          "Entscheidungsmatrix:",
          "Stellen Sie vor einer LoRA-Feinabstimmung sicher, dass besseres Prompting das Problem nicht zuerst lösen kann — Prompt Engineering ist schneller, reversibel und modellunabhängig. Das vollständige Entscheidungs-Framework finden Sie unter [Prompt Engineering vs. Fine-Tuning: Wie Sie entscheiden](https://www.promptquorum.com/de/prompt-engineering/prompt-engineering-vs-fine-tuning).",
          "Fine-Tuning ist ein Weg, um einen Coding-Workflow auch offline produktiv zu halten. Für das umfassendere Offline-Setup — Modell, IDE, Paket-Cache, Dokumentations-Mirror — siehe [Lokales Coding-LLM ohne Internet](/de/power-local-llm/local-coding-llm-without-internet)."
        ],
        "rows": [
          {
            "Kriterium": "Dokumentenänderungshäufigkeit",
            "Fine-Tuning": "Jährlich oder seltener",
            "RAG": "Wöchentlich oder häufiger"
          },
          {
            "Kriterium": "Wissenserfordernisse",
            "Fine-Tuning": "Modell braucht tiefes Verständnis",
            "RAG": "Abruf genügt"
          },
          {
            "Kriterium": "Trainingsdaten verfügbar",
            "Fine-Tuning": "Saubere Beispiele der Zielausgabe",
            "RAG": "Beliebige Dokumente genügen"
          },
          {
            "Kriterium": "Kosten (langfristig)",
            "Fine-Tuning": "Trainingslauf pro Aktualisierung",
            "RAG": "Pflege von Embeddings und Retrieval"
          },
          {
            "Kriterium": "Latenz",
            "Fine-Tuning": "Schneller (kein Abruf)",
            "RAG": "Langsamer (Abruf + LLM)"
          },
          {
            "Kriterium": "Best für",
            "Fine-Tuning": "Code, Kreatives Schreiben, Domain-Stil",
            "RAG": "Wissensdatenbanken, Fragen & Antworten"
          }
        ],
        "columns": [
          "Kriterium",
          "Fine-Tuning",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "Wie bereiten Sie Trainingsdaten vor?",
        "content": [
          "**Die Qualität der Trainingsdaten entscheidet über das Ergebnis.** Verrauschte oder widersprüchliche Beispiele bringen dem Modell verrauschtes Verhalten bei.",
          "**Umfang:** Es gibt kein allgemeingültiges Minimum. Beginnen Sie mit einigen hundert sauberen Beispielen, trainieren Sie, evaluieren Sie auf zurückgehaltenen Beispielen und ergänzen Sie Daten dort, wo das Modell scheitert.",
          "**Format:** JSONL mit einer Konversation pro Zeile im `messages`-Format, das TRL für Konversationsdaten akzeptiert ([TRL-Datenformate](https://huggingface.co/docs/trl/dataset_formats)).",
          "Halten Sie einige Beispiele vom Training zurück, um auf Daten zu evaluieren, die das Modell nicht gesehen hat."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Fine-Tuning-Setup mit Unsloth",
        "content": [
          "Installation mit `pip install unsloth` (oder `uv pip install unsloth --torch-backend=auto`, laut Unsloth-README). Unsloth gibt an, bis zu 2× schneller mit 70 % weniger VRAM zu trainieren ([Unsloth-README](https://github.com/unslothai/unsloth)); PromptQuorum hat das nicht gemessen.",
          "Der Code nutzt die aktuelle TRL-API (`SFTConfig`, `processing_class`, `max_length`) und die LoRA-Einstellungen aus der Unsloth-Anleitung. PromptQuorum hat ihn nicht auf einer GPU ausgeführt; vergleichen Sie ihn mit den aktuellen Unsloth-Notebooks, falls ein Argument abgelehnt wird. Ältere Tutorials übergeben `tokenizer=` oder `max_seq_length` an `SFTTrainer`; aktuelles TRL nutzt `processing_class=` und `SFTConfig(max_length=...)`.",
          "`SFTConfig` aktiviert bf16 standardmäßig, wenn fp16 nicht gesetzt ist. Auf GPUs ohne bfloat16-Unterstützung übergeben Sie `fp16=True, bf16=False`. Die letzte Zeile exportiert eine Q4_K_M-GGUF-Datei für Ollama."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "Wichtige Hyperparameter für LoRA Fine-Tuning",
        "rows": [
          {
            "Hyperparameter": "learning_rate",
            "Empfohlener Wert": "2e-4",
            "Typischer Bereich": "1e-4 – 2e-4",
            "Effekt": "Niedriger ist stabiler, lernt aber langsamer"
          },
          {
            "Hyperparameter": "r (lora_r)",
            "Empfohlener Wert": "16",
            "Typischer Bereich": "8 – 128",
            "Effekt": "Höher gibt mehr Kapazität und braucht mehr Speicher"
          },
          {
            "Hyperparameter": "lora_alpha",
            "Empfohlener Wert": "16",
            "Typischer Bereich": "r – 2×r",
            "Effekt": "Unsloth empfiehlt Alpha gleich r oder 2-mal r"
          },
          {
            "Hyperparameter": "lora_dropout",
            "Empfohlener Wert": "0",
            "Typischer Bereich": "0 – 0.1",
            "Effekt": "0 ist die optimierte Einstellung"
          },
          {
            "Hyperparameter": "num_train_epochs",
            "Empfohlener Wert": "1–3",
            "Typischer Bereich": "—",
            "Effekt": "Mehr Epochen erhöhen das Überanpassungsrisiko"
          },
          {
            "Hyperparameter": "batch × accumulation",
            "Empfohlener Wert": "2 × 8",
            "Typischer Bereich": "16 effektiv",
            "Effekt": "Batch-Größe senken, wenn der Speicher ausgeht"
          }
        ],
        "columns": [
          "Hyperparameter",
          "Empfohlener Wert",
          "Typischer Bereich",
          "Effekt"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "Wie bewerten Sie fine-getunete Modelle?",
        "content": [
          "**Trainingsverlust:** Sollte über Epochen abnehmen. Wenn flach, kann die Learning Rate zu niedrig sein.",
          "**Validierungsverlust:** Sollte abnehmen, aber über dem Trainingsverlust bleiben (normal). Wenn steigt, Überanpassung.",
          "**Manuelles Testen:** Führen Sie das fine-getunete Modell auf Test-Beispielen aus und vergleichen Sie Ausgaben mit erwarteten Ergebnissen.",
          "**Benchmark-Aufgaben:** Verwenden Sie Standard-Benchmarks (MMLU, HumanEval), um Verbesserungen zu messen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Welche sind die häufigsten Fine-Tuning-Fehler?",
        "items": [
          "**Zu wenige oder inkonsistente Daten.** Ergänzen Sie saubere Beispiele dort, wo das Modell scheitert, statt dieselben zu wiederholen.",
          "**Zu viele Epochen.** Laut Unsloth-Anleitung bringen mehr als 3 Epochen bei den meisten Instruktionsdatensätzen abnehmenden Nutzen und erhöhen das Überanpassungsrisiko.",
          "**Kein zurückgehaltener Evaluationssatz.** Eine auf den Trainingsdaten gemessene Genauigkeit sagt nichts über neue Eingaben.",
          "**Alten API-Code kopieren.** Ältere Tutorials übergeben `tokenizer=` oder `max_seq_length` an `SFTTrainer`; aktuelles TRL nutzt `processing_class=` und `SFTConfig(max_length=...)`. Prüfen Sie zuerst die Versionstabelle.",
          "**Keine gespeicherten Checkpoints.** Setzen Sie `output_dir` und `save_steps` in `SFTConfig`, damit ein Absturz nicht Stunden an Training kostet."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen zu LoRA Fine-Tuning",
        "faqs": [
          {
            "q": "Wie viele Trainingsdaten werden benötigt?",
            "a": "Es gibt kein allgemeingültiges Minimum. Beginnen Sie mit einigen hundert sauberen Beispielen, evaluieren Sie auf zurückgehaltenen Beispielen und ergänzen Sie Daten dort, wo das Modell scheitert. Qualität zählt mehr als Menge."
          },
          {
            "q": "Kann ich auf einem Laptop feintunen?",
            "a": "Nur mit unterstützter GPU oder Apple Silicon. Unsloth nennt NVIDIA-GPUs mit Compute Capability 7.0 oder höher, AMD und Intel über ihre Anleitungen sowie Apple Silicon über MLX; der reine CPU-Modus deckt den Chat mit GGUF-Modellen ab, nicht das Training. 6 GB sind das QLoRA-Minimum für ein 8B-Modell."
          },
          {
            "q": "Wie füge ich LoRA-Adapter ins Basismodell ein?",
            "a": "Mit PEFT: `model = model.merge_and_unload()` und das Modell speichern. Mit Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. Das zusammengeführte Modell hat die volle Größe des Basismodells, nicht die Adaptergröße."
          },
          {
            "q": "Kann ich mehrere LoRA-Adapter kombinieren?",
            "a": "PEFT kann mehrere Adapter laden und kombinieren, zum Beispiel mit `add_weighted_adapter`. Das Ergebnis hängt von den Adaptern und der Methode ab; evaluieren Sie die Kombination vor dem Einsatz."
          },
          {
            "q": "Ist ein feingetuntes Modell besser als RAG?",
            "a": "Das hängt von der Aufgabe ab. Fine-Tuning ändert Verhalten, Ton und Ausgabeformat; RAG liefert aktuelle Fakten aus Ihren Dokumenten zur Abfragezeit. Viele Setups nutzen beides. Testen Sie beides mit Ihren eigenen Beispielen."
          },
          {
            "q": "Was ist der Unterschied zwischen LoRA und QLoRA?",
            "a": "LoRA hält das Basismodell in 16 Bit; QLoRA lädt es in 4 Bit. Laut Unsloth braucht ein 8B-Modell mindestens 6 GB VRAM mit QLoRA und 22 GB mit 16-Bit-LoRA. Das QLoRA-Paper berichtet, dass es in seinen Experimenten die Aufgabenleistung des 16-Bit-Fine-Tunings erhält. In Unsloth wählt `load_in_4bit=True` QLoRA."
          },
          {
            "q": "Wie nutze ich ein LoRA-feingetuntes Modell in Ollama?",
            "a": "Der Code oben schreibt mit `save_pretrained_gguf` eine GGUF-Datei (Q4_K_M). Legen Sie ein Modelfile mit der Zeile `FROM ./gguf_model/<Datei>.gguf` an (den von Unsloth geschriebenen Dateinamen verwenden), führen Sie `ollama create my-model -f Modelfile` aus und dann `ollama run my-model`. Ollama quantisiert GGUF-Dateien beim Import nicht, quantisieren Sie also vorher. Wenn Sie mit TRL und PEFT trainiert haben, fügen Sie den Adapter zusammen und konvertieren mit llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (Ollama-Importdokumentation, Unsloth-GGUF-Anleitung). Testen Sie danach einen Prompt, um das Chat-Template zu prüfen."
          },
          {
            "q": "Kann ich ein 70B-Modell mit LoRA auf Consumer-Hardware feintunen?",
            "a": "Unsloth nennt 41 GB als Minimum für 70B-QLoRA und 164 GB für 16-Bit-LoRA; praktischer Einstieg ist daher eine einzelne GPU mit 48 GB oder mehr. Das QLoRA-Paper hat ein 65B-Modell auf einer 48-GB-GPU feingetunt. Ob zwei 24-GB-Karten funktionieren, hängt von der Multi-GPU-Unterstützung des Frameworks ab; prüfen Sie dessen Dokumentation zuerst."
          },
          {
            "q": "Was ist LoRA und wie funktioniert es?",
            "a": "LoRA (Low-Rank Adaptation) friert das Basismodell ein und trainiert kleine Low-Rank-Matrizen, die ausgewählten Schichten hinzugefügt werden. Das Paper nennt bis zu 10.000-mal weniger trainierbare Parameter und 3-mal weniger GPU-Speicher als volles Fine-Tuning von GPT-3 175B."
          },
          {
            "q": "Welches Tool sollte ich für LoRA-Fine-Tuning nutzen?",
            "a": "Das hängt von Hardware und Arbeitsweise ab. Unsloth zielt auf wenig VRAM und gibt bis zu 2× schnelleres Training mit 70 % weniger VRAM an (eigene Angaben). TRL mit PEFT ist der Bibliotheksstack von Hugging Face. Axolotl steuert das Training über YAML-Konfigurationen. Auf Apple Silicon trainiert MLX-LM mit `mlx_lm.lora --model <model> --train --data <dir> --iters 600` und führt mit `mlx_lm.fuse --model <model>` zusammen; das Datenverzeichnis braucht eine `train.jsonl`, und ein quantisiertes Modell bedeutet QLoRA."
          },
          {
            "q": "Welches Dateiformat nutzen LoRA-Adaptergewichte?",
            "a": "PEFT speichert `adapter_model.safetensors` und `adapter_config.json`. Die Größe hängt vom Rang und den angepassten Schichten ab; die Unsloth-Anleitung beschreibt ihren Adapter mit etwa 100 MB."
          },
          {
            "q": "Darf ich ein LoRA-feingetuntes Modell weitergeben?",
            "a": "Sie können Adaptergewichte ohne das Basismodell teilen, aber Nutzer brauchen das Basismodell, und beide Lizenzen gelten. Lesen Sie zuerst die Lizenz des Basismodells: Llama-Modelle nutzen die eigene Community-Lizenz von Meta mit Bedingungen, andere Modellfamilien weichen ab. Unsloth gibt an, dass das Kernpaket unter Apache 2.0 steht und einzelne optionale Komponenten wie die Unsloth-Studio-Oberfläche unter AGPL-3.0; prüfen Sie die Lizenz jeder Komponente, die Sie nutzen."
          },
          {
            "q": "Wie lange dauert LoRA-Fine-Tuning?",
            "a": "Das hängt von Modellgröße, Datensatzgröße, Sequenzlänge und GPU ab, daher gilt keine einzelne Zahl. Die Unsloth-Anleitung nutzt `max_steps = 60` für einen schnellen Test; messen Sie dessen Dauer und rechnen Sie auf Ihren Datensatz und die Epochen hoch."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Ressourcen",
        "items": [
          "[Lokales RAG 2026](/de/local-llms/local-rag-2026) -- Kombinieren Sie Fine-Tuning mit RAG.",
          "[Prompt Engineering Leitfaden](/de/prompt-engineering) -- Optimieren Sie Prompts für fine-getunete Modelle.",
          "[Benutzerdefinierte lokale Modelle erstellen](/de/local-llms/create-custom-local-models) -- Erstellen Sie Modelle von Grund auf.",
          "[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) -- Wie Q4_K_M und GGUF-Formate mit fine-getuneeten Modellen funktionieren.",
          "[Prompt Engineering für lokale Modelle](/de/local-llms/prompt-engineering-for-local-models) -- Optimieren Sie Prompts vor Fine-Tuning, um Ihre Accuracy-Baseline zu ermitteln.",
          "[Lokaler LLM Hardware-Leitfaden](/de/local-llms/local-llm-hardware-guide) -- GPU VRAM-Anforderungen für LoRA-Training bei jeder Modellgröße."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — ursprüngliches LoRA-Paper (bis zu 10.000-mal weniger trainierbare Parameter, 3-mal weniger GPU-Speicher für GPT-3 175B).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — QLoRA-Paper (65B-Modell auf einer 48-GB-GPU).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — Minimum-VRAM je Modellgröße, unterstützte GPUs und Betriebssysteme.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — empfohlene Werte für r, Alpha, Lernrate, Epochen und Batch-Größe.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer, SFTConfig und Datenformate.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — LoRA-Training, Zusammenführen und Datenformat auf Apple Silicon.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — GGUF-Export (save_pretrained_gguf) und llama.cpp-Konvertierung.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — GGUF- und Safetensors-Modelle in Ollama importieren."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LoRA-Fine-Tuning für lokale LLMs 2026: Anleitung mit Unsloth, TRL und MLX",
      "description": "Lokales LLM mit LoRA oder QLoRA feintunen: Unsloth nennt 6 GB VRAM als Minimum für 8B. Code für Unsloth und TRL, MLX auf dem Mac, GGUF-Export, LoRA vs. RAG.",
      "url": "https://www.promptquorum.com/de/local-llms/fine-tuning-local-llms-lora",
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
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA Fine-Tuning"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4-Bit"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Unsloth Training"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Wie man ein lokales LLM mit LoRA unter Verwendung von Unsloth fine-tuned",
      "description": "LoRA-Fine-Tuning trainiert kleine Adapter-Matrizen auf einem eingefrorenen Basismodell, und QLoRA tut das auf einer 4-Bit-Basis, wodurch das VRAM-Minimum für ein 8B-Modell laut Unsloth-Anforderungsseite bei 6 GB liegt.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Installieren Sie Unsloth und Abhängigkeiten",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Laden Sie das Basismodell mit LoRA-Konfiguration",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Trainingsbeispiele als JSONL vorbereiten",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Trainieren mit SFTTrainer für 3 Epochen",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Merge Adapter und Export zu GGUF für Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie viele Trainingsdaten werden benötigt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es gibt kein allgemeingültiges Minimum. Beginnen Sie mit einigen hundert sauberen Beispielen, evaluieren Sie auf zurückgehaltenen Beispielen und ergänzen Sie Daten dort, wo das Modell scheitert. Qualität zählt mehr als Menge."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich auf einem Laptop feintunen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nur mit unterstützter GPU oder Apple Silicon. Unsloth nennt NVIDIA-GPUs mit Compute Capability 7.0 oder höher, AMD und Intel über ihre Anleitungen sowie Apple Silicon über MLX; der reine CPU-Modus deckt den Chat mit GGUF-Modellen ab, nicht das Training. 6 GB sind das QLoRA-Minimum für ein 8B-Modell."
          }
        },
        {
          "@type": "Question",
          "name": "Wie füge ich LoRA-Adapter ins Basismodell ein?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Mit PEFT: `model = model.merge_and_unload()` und das Modell speichern. Mit Unsloth: `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. Das zusammengeführte Modell hat die volle Größe des Basismodells, nicht die Adaptergröße."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich mehrere LoRA-Adapter kombinieren?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT kann mehrere Adapter laden und kombinieren, zum Beispiel mit `add_weighted_adapter`. Das Ergebnis hängt von den Adaptern und der Methode ab; evaluieren Sie die Kombination vor dem Einsatz."
          }
        },
        {
          "@type": "Question",
          "name": "Ist ein feingetuntes Modell besser als RAG?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt von der Aufgabe ab. Fine-Tuning ändert Verhalten, Ton und Ausgabeformat; RAG liefert aktuelle Fakten aus Ihren Dokumenten zur Abfragezeit. Viele Setups nutzen beides. Testen Sie beides mit Ihren eigenen Beispielen."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist der Unterschied zwischen LoRA und QLoRA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA hält das Basismodell in 16 Bit; QLoRA lädt es in 4 Bit. Laut Unsloth braucht ein 8B-Modell mindestens 6 GB VRAM mit QLoRA und 22 GB mit 16-Bit-LoRA. Das QLoRA-Paper berichtet, dass es in seinen Experimenten die Aufgabenleistung des 16-Bit-Fine-Tunings erhält. In Unsloth wählt `load_in_4bit=True` QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "Wie nutze ich ein LoRA-feingetuntes Modell in Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Der Code oben schreibt mit `save_pretrained_gguf` eine GGUF-Datei (Q4_K_M). Legen Sie ein Modelfile mit der Zeile `FROM ./gguf_model/<Datei>.gguf` an (den von Unsloth geschriebenen Dateinamen verwenden), führen Sie `ollama create my-model -f Modelfile` aus und dann `ollama run my-model`. Ollama quantisiert GGUF-Dateien beim Import nicht, quantisieren Sie also vorher. Wenn Sie mit TRL und PEFT trainiert haben, fügen Sie den Adapter zusammen und konvertieren mit llama.cpp: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (Ollama-Importdokumentation, Unsloth-GGUF-Anleitung). Testen Sie danach einen Prompt, um das Chat-Template zu prüfen."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich ein 70B-Modell mit LoRA auf Consumer-Hardware feintunen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unsloth nennt 41 GB als Minimum für 70B-QLoRA und 164 GB für 16-Bit-LoRA; praktischer Einstieg ist daher eine einzelne GPU mit 48 GB oder mehr. Das QLoRA-Paper hat ein 65B-Modell auf einer 48-GB-GPU feingetunt. Ob zwei 24-GB-Karten funktionieren, hängt von der Multi-GPU-Unterstützung des Frameworks ab; prüfen Sie dessen Dokumentation zuerst."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist LoRA und wie funktioniert es?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA (Low-Rank Adaptation) friert das Basismodell ein und trainiert kleine Low-Rank-Matrizen, die ausgewählten Schichten hinzugefügt werden. Das Paper nennt bis zu 10.000-mal weniger trainierbare Parameter und 3-mal weniger GPU-Speicher als volles Fine-Tuning von GPT-3 175B."
          }
        },
        {
          "@type": "Question",
          "name": "Welches Tool sollte ich für LoRA-Fine-Tuning nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt von Hardware und Arbeitsweise ab. Unsloth zielt auf wenig VRAM und gibt bis zu 2× schnelleres Training mit 70 % weniger VRAM an (eigene Angaben). TRL mit PEFT ist der Bibliotheksstack von Hugging Face. Axolotl steuert das Training über YAML-Konfigurationen. Auf Apple Silicon trainiert MLX-LM mit `mlx_lm.lora --model <model> --train --data <dir> --iters 600` und führt mit `mlx_lm.fuse --model <model>` zusammen; das Datenverzeichnis braucht eine `train.jsonl`, und ein quantisiertes Modell bedeutet QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "Welches Dateiformat nutzen LoRA-Adaptergewichte?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT speichert `adapter_model.safetensors` und `adapter_config.json`. Die Größe hängt vom Rang und den angepassten Schichten ab; die Unsloth-Anleitung beschreibt ihren Adapter mit etwa 100 MB."
          }
        },
        {
          "@type": "Question",
          "name": "Darf ich ein LoRA-feingetuntes Modell weitergeben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sie können Adaptergewichte ohne das Basismodell teilen, aber Nutzer brauchen das Basismodell, und beide Lizenzen gelten. Lesen Sie zuerst die Lizenz des Basismodells: Llama-Modelle nutzen die eigene Community-Lizenz von Meta mit Bedingungen, andere Modellfamilien weichen ab. Unsloth gibt an, dass das Kernpaket unter Apache 2.0 steht und einzelne optionale Komponenten wie die Unsloth-Studio-Oberfläche unter AGPL-3.0; prüfen Sie die Lizenz jeder Komponente, die Sie nutzen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie lange dauert LoRA-Fine-Tuning?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt von Modellgröße, Datensatzgröße, Sequenzlänge und GPU ab, daher gilt keine einzelne Zahl. Die Unsloth-Anleitung nutzt `max_steps = 60` für einen schnellen Test; messen Sie dessen Dauer und rechnen Sie auf Ihren Datensatz und die Epochen hoch."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "LoRA Fine-Tuning Arbeitsablauf",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Trainingsdaten vorbereiten",
          "description": "Die Qualität der Trainingsdaten entscheidet über das Ergebnis. Verrauschte oder widersprüchliche Beispiele bringen dem Modell verrauschtes Verhalten bei."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Fine-Tune mit Unsloth oder HuggingFace TRL",
          "description": "Minimum-VRAM laut Unsloth: QLoRA braucht 3,5 GB (3B), 6 GB (8B), 8,5 GB (14B) und 41 GB (70B); 16-Bit-LoRA braucht 8, 22, 33 und 164 GB. Der reale Bedarf wächst mit Batch-Größe und Sequenzlänge."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Merge Adapter und bereitstellen",
          "description": "Exportieren Sie das Ergebnis als GGUF-Datei für Ollama oder llama.cpp und lesen Sie die Lizenz des Basismodells, bevor Sie etwas weitergeben."
        }
      ]
    }
  },
  "fr": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Techniques avancées",
    "title": "Fine-tuning LoRA des LLM locaux en 2026 : guide Unsloth, TRL et MLX",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-fr.webp",
    "seoTitle": "Fine-tuning LoRA LLM locaux 2026 : Unsloth, TRL, MLX",
    "intro": "LoRA (Low-Rank Adaptation) affine un modèle en entraînant de petites matrices d'adaptation, les poids d'origine restant gelés. QLoRA charge en plus le modèle de base en 4 bits. Selon la page d'exigences d'Unsloth, un modèle 8B demande au minimum 6 Go de VRAM avec QLoRA et 22 Go avec LoRA 16 bits. Ce guide donne les versions actuelles des outils, un exemple de code pour Unsloth et TRL, la voie MLX pour Apple Silicon, l'export GGUF pour Ollama et les cas où le RAG convient mieux.",
    "metaDescription": "Affinez un LLM local avec LoRA ou QLoRA : Unsloth indique 6 Go de VRAM minimum pour un 8B. Code Unsloth et TRL, MLX sur Mac, export GGUF, LoRA ou RAG.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRA entraîne de petites matrices d'adaptation sur des poids de base gelés ; QLoRA fait de même sur un modèle de base en 4 bits.** Selon la page d'exigences d'Unsloth, un modèle 8B demande au minimum 6 Go de VRAM avec QLoRA et 22 Go avec LoRA 16 bits. Cette page montre l'entraînement avec Unsloth et TRL, l'entraînement sur Mac avec MLX, l'export GGUF pour Ollama et le choix entre fine-tuning et RAG.",
    "audience": "Ingénieurs déployant des LLMs locaux dans des environnements de production ou d'entreprise",
    "readTime": "13 min de lecture",
    "educationalLevel": "Advanced",
    "primaryTerm": "Fine-tuning LoRA",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Comment fonctionne LoRA ?",
        "anchor": "#what-is-lora"
      },
      {
        "label": "Qu'est-ce que QLoRA ?",
        "anchor": "#qlora"
      },
      {
        "label": "Quelles versions des outils sont actuelles ?",
        "anchor": "#tool-versions"
      },
      {
        "label": "Fine-tuning ou RAG ?",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "Préparation des données",
        "anchor": "#training-data"
      },
      {
        "label": "Configuration avec Unsloth",
        "anchor": "#training-setup"
      },
      {
        "label": "Hyperparamètres clés",
        "anchor": "#hyperparameters"
      },
      {
        "label": "Évaluation et tests",
        "anchor": "#evaluation"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "#faq"
      },
      {
        "label": "Lectures supplémentaires",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Le fine-tuning LoRA entraîne de petites matrices d'adaptation sur un modèle de base gelé, et QLoRA le fait sur une base en 4 bits, ce qui ramène le minimum de VRAM d'un modèle 8B à 6 Go selon la page d'exigences d'Unsloth."
          },
          {
            "type": "plain-terms",
            "text": "Réentraîner tous les poids d'un grand modèle demande bien plus de mémoire que n'en ont la plupart des PC. LoRA laisse les poids d'origine intacts et entraîne un petit complément ; QLoRA compresse en plus le modèle d'origine en 4 bits pour qu'il tienne sur un GPU plus modeste. Le résultat est un petit fichier d'adaptation que vous pouvez garder à part ou fusionner dans le modèle."
          }
        ],
        "items": [
          "LoRA entraîne de petites matrices d'adaptation pendant que les poids de base restent gelés. L'article LoRA indique jusqu'à 10 000 fois moins de paramètres entraînables et 3 fois moins de mémoire GPU que le fine-tuning complet de GPT-3 175B (Hu et al., 2021).",
          "VRAM minimale selon Unsloth : QLoRA demande 3,5 Go (3B), 6 Go (8B), 8,5 Go (14B) et 41 Go (70B) ; LoRA 16 bits demande 8, 22, 33 et 164 Go. Les besoins réels augmentent avec la taille de lot et la longueur des séquences.",
          "Outils : Unsloth (NVIDIA ; AMD, Intel et Apple Silicon via ses guides), Hugging Face TRL avec PEFT, Axolotl (configurations YAML) et MLX-LM (Apple Silicon).",
          "Commencez avec r=16, un taux d'apprentissage de 2e-4 et 1 à 3 époques, les valeurs du guide d'Unsloth, puis évaluez sur des exemples mis de côté.",
          "Exportez le résultat en fichier GGUF pour Ollama ou llama.cpp, et lisez la licence du modèle de base avant de partager quoi que ce soit."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "Comment fonctionne LoRA ?",
        "content": [
          "**LoRA ajoute de petites matrices d'adaptation entraînables à côté des poids d'origine gelés.** Seules les matrices d'adaptation sont mises à jour pendant l'entraînement.",
          "Le nombre de paramètres entraînables dépend du rang r et des couches adaptées. L'article LoRA indique jusqu'à 10 000 fois moins de paramètres entraînables et 3 fois moins de mémoire GPU que le fine-tuning complet de GPT-3 175B avec Adam ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "Après l'entraînement, vous pouvez garder l'adaptateur à part (le guide d'Unsloth le décrit comme un petit fichier d'environ 100 Mo) ou le fusionner dans les poids de base pour obtenir un modèle autonome.",
          "LoRA sert en général à modifier le comportement, le ton et le format de sortie. Pour des faits qui changent souvent, la recherche documentaire (RAG) convient généralement mieux."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "Qu'est-ce que QLoRA (LoRA quantisé en 4 bits) ?",
        "content": [
          "**QLoRA charge le modèle de base gelé en 4 bits et entraîne des adaptateurs LoRA par-dessus.** L'article QLoRA décrit le fine-tuning d'un modèle 65B sur un seul GPU de 48 Go, avec la performance sur les tâches du fine-tuning 16 bits ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "Le tableau donne la VRAM minimale que [documente Unsloth](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) par taille de modèle. Unsloth précise que certains modèles demandent plus, et qu'une erreur de mémoire vient souvent d'une taille de lot trop élevée.",
          "**Dans Unsloth, `load_in_4bit=True` sélectionne QLoRA et `load_in_16bit=True` sélectionne LoRA 16 bits ;** une seule méthode d'entraînement peut être active à la fois.",
          "Ce sont des minimums issus de la documentation de l'éditeur, pas des mesures de PromptQuorum."
        ],
        "rows": [
          {
            "Taille du modèle": "3B",
            "QLoRA (4 bits)": "3,5 Go",
            "LoRA (16 bits)": "8 Go"
          },
          {
            "Taille du modèle": "8B",
            "QLoRA (4 bits)": "6 Go",
            "LoRA (16 bits)": "22 Go"
          },
          {
            "Taille du modèle": "14B",
            "QLoRA (4 bits)": "8,5 Go",
            "LoRA (16 bits)": "33 Go"
          },
          {
            "Taille du modèle": "70B",
            "QLoRA (4 bits)": "41 Go",
            "LoRA (16 bits)": "164 Go"
          }
        ],
        "columns": [
          "Taille du modèle",
          "QLoRA (4 bits)",
          "LoRA (16 bits)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "Quelles versions des outils sont actuelles ?",
        "content": "Dernières versions selon PyPI et les pages de releases GitHub lors de cette mise à jour ; chacune a eu une publication au cours des trois derniers mois. Les releases GitHub d'Unsloth utilisent un tag bêta distinct, le tableau donne donc sa version PyPI.",
        "rows": [
          {
            "Outil": "Unsloth",
            "Usage": "Entraînement LoRA/QLoRA",
            "Version": "2026.12.7",
            "Publiée": "2026-12-11"
          },
          {
            "Outil": "TRL",
            "Usage": "SFTTrainer",
            "Version": "1.20.0",
            "Publiée": "2026-12-09"
          },
          {
            "Outil": "PEFT",
            "Usage": "Adaptateurs LoRA",
            "Version": "0.22.0",
            "Publiée": "2026-11-19"
          },
          {
            "Outil": "Axolotl",
            "Usage": "Entraînement piloté par YAML",
            "Version": "0.21.1",
            "Publiée": "2026-10-27"
          },
          {
            "Outil": "MLX-LM",
            "Usage": "Entraînement sur Apple Silicon",
            "Version": "0.32.2",
            "Publiée": "2026-10-16"
          },
          {
            "Outil": "llama.cpp",
            "Usage": "Conversion GGUF",
            "Version": "b13171",
            "Publiée": "2026-12-11"
          },
          {
            "Outil": "Ollama",
            "Usage": "Exécute le résultat",
            "Version": "0.40.22",
            "Publiée": "2026-12-05"
          }
        ],
        "columns": [
          "Outil",
          "Usage",
          "Version",
          "Publiée"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "Fine-tuning ou RAG ?",
        "content": [
          "Matrice de décision :",
          "Avant d'investir dans le fine-tuning LoRA, vérifiez que de meilleurs prompts ne peuvent pas d'abord résoudre le problème — le prompt engineering est plus rapide, réversible et agnostique au modèle. Pour le cadre de décision complet, voir [prompt engineering vs fine-tuning : comment décider](https://www.promptquorum.com/fr/prompt-engineering/prompt-engineering-vs-fine-tuning).",
          "Le fine-tuning est l'une des façons de garder un workflow de code productif hors ligne. Pour l'installation hors ligne plus complète — modèle, IDE, cache de paquets, miroir de docs — voir [LLM de code local sans Internet](/fr/power-local-llm/local-coding-llm-without-internet)."
        ],
        "rows": [
          {
            "Critère": "Fréquence de changement des documents",
            "Fine-tuning": "Annuel ou moins",
            "RAG": "Hebdomadaire ou plus"
          },
          {
            "Critère": "Besoins en connaissances",
            "Fine-tuning": "Compréhension profonde",
            "RAG": "La récupération suffit"
          },
          {
            "Critère": "Données d'entraînement disponibles",
            "Fine-tuning": "Exemples propres de la sortie visée",
            "RAG": "N'importe quels documents"
          },
          {
            "Critère": "Coût (long terme)",
            "Fine-tuning": "Un entraînement par mise à jour",
            "RAG": "Entretien des embeddings et de la recherche"
          },
          {
            "Critère": "Latence",
            "Fine-tuning": "Plus rapide (pas de récupération)",
            "RAG": "Plus lent (récupération + LLM)"
          },
          {
            "Critère": "Meilleur pour",
            "Fine-tuning": "Code, écriture créative, style",
            "RAG": "Bases de connaissances, Q&R"
          }
        ],
        "columns": [
          "Critère",
          "Fine-tuning",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "Comment préparez-vous les données d'entraînement ?",
        "content": [
          "**La qualité des données d'entraînement détermine le résultat.** Des exemples bruités ou incohérents enseignent au modèle un comportement bruité.",
          "**Volume :** il n'existe pas de minimum universel. Commencez avec quelques centaines d'exemples propres, entraînez, évaluez sur des exemples mis de côté et ajoutez des données là où le modèle échoue.",
          "**Format :** JSONL avec une conversation par ligne au format `messages`, que TRL accepte pour les données conversationnelles ([formats de données TRL](https://huggingface.co/docs/trl/dataset_formats)).",
          "Gardez quelques exemples hors de l'entraînement pour évaluer sur des données que le modèle n'a pas vues."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Configuration du fine-tuning avec Unsloth",
        "content": [
          "Installez avec `pip install unsloth` (ou `uv pip install unsloth --torch-backend=auto`, selon le README d'Unsloth). Unsloth affirme entraîner jusqu'à 2× plus vite avec 70 % de VRAM en moins ([README d'Unsloth](https://github.com/unslothai/unsloth)) ; PromptQuorum ne l'a pas mesuré.",
          "Le code utilise l'API TRL actuelle (`SFTConfig`, `processing_class`, `max_length`) et les réglages LoRA du guide d'Unsloth. PromptQuorum ne l'a pas exécuté sur un GPU : comparez-le aux notebooks actuels d'Unsloth si un argument est refusé. D'anciens tutoriels passent `tokenizer=` ou `max_seq_length` à `SFTTrainer` ; le TRL actuel utilise `processing_class=` et `SFTConfig(max_length=...)`.",
          "`SFTConfig` active bf16 par défaut quand fp16 n'est pas défini. Sur les GPU sans bfloat16, passez `fp16=True, bf16=False`. La dernière ligne exporte un fichier GGUF Q4_K_M pour Ollama."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "Hyperparamètres clés pour le fine-tuning LoRA",
        "rows": [
          {
            "Hyperparamètre": "learning_rate",
            "Valeur recommandée": "2e-4",
            "Plage typique": "1e-4 – 2e-4",
            "Effet": "Plus bas : plus stable, apprentissage plus lent"
          },
          {
            "Hyperparamètre": "r (lora_r)",
            "Valeur recommandée": "16",
            "Plage typique": "8 – 128",
            "Effet": "Plus haut : plus de capacité, plus de mémoire"
          },
          {
            "Hyperparamètre": "lora_alpha",
            "Valeur recommandée": "16",
            "Plage typique": "r – 2×r",
            "Effet": "Unsloth suggère alpha égal à r ou à 2 fois r"
          },
          {
            "Hyperparamètre": "lora_dropout",
            "Valeur recommandée": "0",
            "Plage typique": "0 – 0.1",
            "Effet": "0 est le réglage optimisé"
          },
          {
            "Hyperparamètre": "num_train_epochs",
            "Valeur recommandée": "1–3",
            "Plage typique": "—",
            "Effet": "Plus d'époques augmentent le risque de surapprentissage"
          },
          {
            "Hyperparamètre": "batch × accumulation",
            "Valeur recommandée": "2 × 8",
            "Plage typique": "16 effectif",
            "Effet": "Réduisez la taille de lot si la mémoire manque"
          }
        ],
        "columns": [
          "Hyperparamètre",
          "Valeur recommandée",
          "Plage typique",
          "Effet"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "Comment évaluez-vous les modèles fine-tunés ?",
        "content": [
          "**Perte d'entraînement :** Doit diminuer au cours des epochs. Si elle stagne, le learning rate peut être trop bas.",
          "**Perte de validation :** Doit diminuer mais rester au-dessus de la perte d'entraînement (normal). Si elle augmente, surapprentissage.",
          "**Tests manuels :** Exécutez le modèle fine-tuné sur des exemples de test et comparez les sorties aux résultats attendus.",
          "**Tâches de benchmark :** Utilisez des benchmarks standard (MMLU, HumanEval) pour mesurer les améliorations."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quelles sont les erreurs courantes du fine-tuning ?",
        "items": [
          "**Trop peu de données, ou des données incohérentes.** Ajoutez des exemples propres là où le modèle échoue au lieu de répéter les mêmes.",
          "**Trop d'époques.** Selon le guide d'Unsloth, plus de 3 époques apportent des gains décroissants et augmentent le risque de surapprentissage sur la plupart des jeux d'instructions.",
          "**Aucun jeu d'évaluation mis de côté.** Une précision mesurée sur les données d'entraînement ne dit rien des nouvelles entrées.",
          "**Copier du code d'API ancien.** D'anciens tutoriels passent `tokenizer=` ou `max_seq_length` à `SFTTrainer` ; le TRL actuel utilise `processing_class=` et `SFTConfig(max_length=...)`. Consultez d'abord le tableau des versions.",
          "**Aucun point de contrôle enregistré.** Définissez `output_dir` et `save_steps` dans `SFTConfig` pour qu'un plantage ne coûte pas des heures d'entraînement."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquemment posées sur le fine-tuning LoRA",
        "faqs": [
          {
            "q": "De combien de données d'entraînement a-t-on besoin ?",
            "a": "Il n'existe pas de minimum universel. Commencez avec quelques centaines d'exemples propres, évaluez sur des exemples mis de côté et ajoutez des données là où le modèle échoue. La qualité compte plus que la quantité."
          },
          {
            "q": "Puis-je faire du fine-tuning sur un portable ?",
            "a": "Seulement avec un GPU pris en charge ou Apple Silicon. Unsloth cite les GPU NVIDIA de capacité de calcul 7.0 ou plus, AMD et Intel via leurs guides, et Apple Silicon via MLX ; son mode CPU seul couvre le chat avec des modèles GGUF, pas l'entraînement. 6 Go est le minimum QLoRA pour un modèle 8B."
          },
          {
            "q": "Comment fusionner les adaptateurs LoRA dans le modèle de base ?",
            "a": "Avec PEFT : `model = model.merge_and_unload()`, puis enregistrez le modèle. Avec Unsloth : `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. Le modèle fusionné a la taille complète du modèle de base, pas celle de l'adaptateur."
          },
          {
            "q": "Puis-je combiner plusieurs adaptateurs LoRA ?",
            "a": "PEFT peut charger plusieurs adaptateurs et les combiner, par exemple avec `add_weighted_adapter`. Le résultat dépend des adaptateurs et de la méthode ; évaluez la combinaison avant de l'utiliser."
          },
          {
            "q": "Un modèle affiné est-il meilleur que le RAG ?",
            "a": "Cela dépend de la tâche. Le fine-tuning modifie le comportement, le ton et le format de sortie ; le RAG apporte des faits à jour issus de vos documents au moment de la requête. Beaucoup de configurations utilisent les deux. Testez les deux sur vos propres exemples."
          },
          {
            "q": "Quelle est la différence entre LoRA et QLoRA ?",
            "a": "LoRA garde le modèle de base en 16 bits ; QLoRA le charge en 4 bits. Selon Unsloth, un modèle 8B demande au minimum 6 Go de VRAM avec QLoRA et 22 Go avec LoRA 16 bits. L'article QLoRA indique qu'il conserve, dans ses expériences, la performance du fine-tuning 16 bits. Dans Unsloth, `load_in_4bit=True` sélectionne QLoRA."
          },
          {
            "q": "Comment utiliser un modèle affiné par LoRA dans Ollama ?",
            "a": "Le code ci-dessus écrit un fichier GGUF avec `save_pretrained_gguf` (Q4_K_M). Créez un Modelfile avec la ligne `FROM ./gguf_model/<fichier>.gguf` (utilisez le nom écrit par Unsloth), lancez `ollama create my-model -f Modelfile`, puis `ollama run my-model`. Ollama ne quantifie pas les fichiers GGUF à l'import : quantifiez avant. Si vous avez entraîné avec TRL et PEFT, fusionnez l'adaptateur et convertissez avec llama.cpp : `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (documentation d'import d'Ollama, guide GGUF d'Unsloth). Testez ensuite une requête pour vérifier le modèle de chat."
          },
          {
            "q": "Puis-je affiner un modèle 70B avec LoRA sur du matériel grand public ?",
            "a": "Unsloth indique 41 Go au minimum pour QLoRA 70B et 164 Go pour LoRA 16 bits ; un seul GPU de 48 Go ou plus est donc le point d'entrée réaliste. L'article QLoRA a affiné un modèle 65B sur un GPU de 48 Go. Deux cartes de 24 Go fonctionnent selon la prise en charge multi-GPU du framework ; consultez sa documentation d'abord."
          },
          {
            "q": "Qu'est-ce que LoRA et comment fonctionne-t-il ?",
            "a": "LoRA (Low-Rank Adaptation) gèle le modèle de base et entraîne de petites matrices de faible rang ajoutées à certaines couches. L'article indique jusqu'à 10 000 fois moins de paramètres entraînables et 3 fois moins de mémoire GPU que le fine-tuning complet de GPT-3 175B."
          },
          {
            "q": "Quel outil choisir pour le fine-tuning LoRA ?",
            "a": "Cela dépend du matériel et du flux de travail. Unsloth vise une faible VRAM et annonce jusqu'à 2× plus de vitesse avec 70 % de VRAM en moins (ses propres chiffres). TRL avec PEFT est la pile de bibliothèques de Hugging Face. Axolotl pilote l'entraînement par des configurations YAML. Sur Apple Silicon, MLX-LM entraîne avec `mlx_lm.lora --model <model> --train --data <dir> --iters 600` et fusionne avec `mlx_lm.fuse --model <model>` ; le dossier de données doit contenir un `train.jsonl`, et un modèle quantifié signifie QLoRA."
          },
          {
            "q": "Quel format de fichier utilisent les poids d'adaptateur LoRA ?",
            "a": "PEFT enregistre `adapter_model.safetensors` et `adapter_config.json`. La taille dépend du rang et des couches adaptées ; le guide d'Unsloth décrit son adaptateur comme d'environ 100 Mo."
          },
          {
            "q": "Puis-je distribuer un modèle affiné par LoRA ?",
            "a": "Vous pouvez partager les poids d'adaptateur sans le modèle de base, mais les utilisateurs ont besoin du modèle de base et les deux licences s'appliquent. Lisez d'abord la licence du modèle de base : les modèles Llama relèvent de la licence communautaire de Meta, assortie de conditions, et d'autres familles diffèrent. Unsloth indique que son paquet principal est sous Apache 2.0 et que certains composants optionnels, comme l'interface Unsloth Studio, sont sous AGPL-3.0 ; vérifiez la licence de chaque composant que vous utilisez."
          },
          {
            "q": "Combien de temps dure un fine-tuning LoRA ?",
            "a": "Cela dépend de la taille du modèle, du jeu de données, de la longueur des séquences et du GPU : aucun chiffre unique ne tient. Le guide d'Unsloth utilise `max_steps = 60` pour un test rapide ; chronométrez-le, puis extrapolez à votre jeu de données et à vos époques."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures supplémentaires",
        "items": [
          "[RAG local 2026](/fr/local-llms/local-rag-2026) -- Combinez fine-tuning et RAG.",
          "[Guide du prompt engineering](/fr/prompt-engineering) -- Optimisez les prompts pour modèles fine-tunés.",
          "[Créer des modèles locaux personnalisés](/fr/local-llms/create-custom-local-models) -- Construisez des modèles à partir de zéro.",
          "[Quantisation LLM expliquée](/fr/local-llms/llm-quantization-explained) -- Comment Q4_K_M et GGUF fonctionnent avec modèles fine-tunés.",
          "[Prompt engineering pour modèles locaux](/fr/local-llms/prompt-engineering-for-local-models) -- Optimisez avant fine-tuning pour établir une baseline.",
          "[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) -- Besoins VRAM GPU pour LoRA à toute taille."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — article LoRA d'origine (jusqu'à 10 000 fois moins de paramètres entraînables, 3 fois moins de mémoire GPU pour GPT-3 175B).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — article QLoRA (modèle 65B sur un GPU de 48 Go).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — VRAM minimale par taille de modèle, GPU et systèmes pris en charge.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — valeurs recommandées de r, alpha, taux d'apprentissage, époques et taille de lot.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer, SFTConfig et formats de données.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — entraînement LoRA, fusion et format de données sur Apple Silicon.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — export GGUF (save_pretrained_gguf) et conversion llama.cpp.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — importer des modèles GGUF et safetensors dans Ollama."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Fine-tuning LoRA des LLM locaux en 2026 : guide Unsloth, TRL et MLX",
      "description": "Affinez un LLM local avec LoRA ou QLoRA : Unsloth indique 6 Go de VRAM minimum pour un 8B. Code Unsloth et TRL, MLX sur Mac, export GGUF, LoRA ou RAG.",
      "url": "https://www.promptquorum.com/fr/local-llms/fine-tuning-local-llms-lora",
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
      "about": [
        {
          "@type": "Thing",
          "name": "Fine-tuning LoRA"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4 bits"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Entraînement Unsloth"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Comment fine-tuner un LLM local avec LoRA en utilisant Unsloth",
      "description": "Le fine-tuning LoRA entraîne de petites matrices d'adaptation sur un modèle de base gelé, et QLoRA le fait sur une base en 4 bits, ce qui ramène le minimum de VRAM d'un modèle 8B à 6 Go selon la page d'exigences d'Unsloth.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Installer Unsloth et dépendances",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Charger le modèle de base avec config LoRA",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Préparer les exemples d'entraînement en JSONL",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Entraîner avec SFTTrainer pour 3 epochs",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Fusionner adaptateur et exporter en GGUF pour Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "De combien de données d'entraînement a-t-on besoin ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Il n'existe pas de minimum universel. Commencez avec quelques centaines d'exemples propres, évaluez sur des exemples mis de côté et ajoutez des données là où le modèle échoue. La qualité compte plus que la quantité."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je faire du fine-tuning sur un portable ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Seulement avec un GPU pris en charge ou Apple Silicon. Unsloth cite les GPU NVIDIA de capacité de calcul 7.0 ou plus, AMD et Intel via leurs guides, et Apple Silicon via MLX ; son mode CPU seul couvre le chat avec des modèles GGUF, pas l'entraînement. 6 Go est le minimum QLoRA pour un modèle 8B."
          }
        },
        {
          "@type": "Question",
          "name": "Comment fusionner les adaptateurs LoRA dans le modèle de base ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Avec PEFT : `model = model.merge_and_unload()`, puis enregistrez le modèle. Avec Unsloth : `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`. Le modèle fusionné a la taille complète du modèle de base, pas celle de l'adaptateur."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je combiner plusieurs adaptateurs LoRA ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT peut charger plusieurs adaptateurs et les combiner, par exemple avec `add_weighted_adapter`. Le résultat dépend des adaptateurs et de la méthode ; évaluez la combinaison avant de l'utiliser."
          }
        },
        {
          "@type": "Question",
          "name": "Un modèle affiné est-il meilleur que le RAG ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cela dépend de la tâche. Le fine-tuning modifie le comportement, le ton et le format de sortie ; le RAG apporte des faits à jour issus de vos documents au moment de la requête. Beaucoup de configurations utilisent les deux. Testez les deux sur vos propres exemples."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la différence entre LoRA et QLoRA ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA garde le modèle de base en 16 bits ; QLoRA le charge en 4 bits. Selon Unsloth, un modèle 8B demande au minimum 6 Go de VRAM avec QLoRA et 22 Go avec LoRA 16 bits. L'article QLoRA indique qu'il conserve, dans ses expériences, la performance du fine-tuning 16 bits. Dans Unsloth, `load_in_4bit=True` sélectionne QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "Comment utiliser un modèle affiné par LoRA dans Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Le code ci-dessus écrit un fichier GGUF avec `save_pretrained_gguf` (Q4_K_M). Créez un Modelfile avec la ligne `FROM ./gguf_model/<fichier>.gguf` (utilisez le nom écrit par Unsloth), lancez `ollama create my-model -f Modelfile`, puis `ollama run my-model`. Ollama ne quantifie pas les fichiers GGUF à l'import : quantifiez avant. Si vous avez entraîné avec TRL et PEFT, fusionnez l'adaptateur et convertissez avec llama.cpp : `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16` (documentation d'import d'Ollama, guide GGUF d'Unsloth). Testez ensuite une requête pour vérifier le modèle de chat."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je affiner un modèle 70B avec LoRA sur du matériel grand public ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unsloth indique 41 Go au minimum pour QLoRA 70B et 164 Go pour LoRA 16 bits ; un seul GPU de 48 Go ou plus est donc le point d'entrée réaliste. L'article QLoRA a affiné un modèle 65B sur un GPU de 48 Go. Deux cartes de 24 Go fonctionnent selon la prise en charge multi-GPU du framework ; consultez sa documentation d'abord."
          }
        },
        {
          "@type": "Question",
          "name": "Qu'est-ce que LoRA et comment fonctionne-t-il ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA (Low-Rank Adaptation) gèle le modèle de base et entraîne de petites matrices de faible rang ajoutées à certaines couches. L'article indique jusqu'à 10 000 fois moins de paramètres entraînables et 3 fois moins de mémoire GPU que le fine-tuning complet de GPT-3 175B."
          }
        },
        {
          "@type": "Question",
          "name": "Quel outil choisir pour le fine-tuning LoRA ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cela dépend du matériel et du flux de travail. Unsloth vise une faible VRAM et annonce jusqu'à 2× plus de vitesse avec 70 % de VRAM en moins (ses propres chiffres). TRL avec PEFT est la pile de bibliothèques de Hugging Face. Axolotl pilote l'entraînement par des configurations YAML. Sur Apple Silicon, MLX-LM entraîne avec `mlx_lm.lora --model <model> --train --data <dir> --iters 600` et fusionne avec `mlx_lm.fuse --model <model>` ; le dossier de données doit contenir un `train.jsonl`, et un modèle quantifié signifie QLoRA."
          }
        },
        {
          "@type": "Question",
          "name": "Quel format de fichier utilisent les poids d'adaptateur LoRA ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT enregistre `adapter_model.safetensors` et `adapter_config.json`. La taille dépend du rang et des couches adaptées ; le guide d'Unsloth décrit son adaptateur comme d'environ 100 Mo."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je distribuer un modèle affiné par LoRA ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Vous pouvez partager les poids d'adaptateur sans le modèle de base, mais les utilisateurs ont besoin du modèle de base et les deux licences s'appliquent. Lisez d'abord la licence du modèle de base : les modèles Llama relèvent de la licence communautaire de Meta, assortie de conditions, et d'autres familles diffèrent. Unsloth indique que son paquet principal est sous Apache 2.0 et que certains composants optionnels, comme l'interface Unsloth Studio, sont sous AGPL-3.0 ; vérifiez la licence de chaque composant que vous utilisez."
          }
        },
        {
          "@type": "Question",
          "name": "Combien de temps dure un fine-tuning LoRA ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cela dépend de la taille du modèle, du jeu de données, de la longueur des séquences et du GPU : aucun chiffre unique ne tient. Le guide d'Unsloth utilise `max_steps = 60` pour un test rapide ; chronométrez-le, puis extrapolez à votre jeu de données et à vos époques."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Workflow fine-tuning LoRA",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Préparer les données d'entraînement",
          "description": "La qualité des données d'entraînement détermine le résultat. Des exemples bruités ou incohérents enseignent au modèle un comportement bruité."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Fine-tuner avec Unsloth ou HF TRL",
          "description": "VRAM minimale selon Unsloth : QLoRA demande 3,5 Go (3B), 6 Go (8B), 8,5 Go (14B) et 41 Go (70B) ; LoRA 16 bits demande 8, 22, 33 et 164 Go. Les besoins réels augmentent avec la taille de lot et la longueur des séquences."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Fusionner adaptateurs et déployer",
          "description": "Exportez le résultat en fichier GGUF pour Ollama ou llama.cpp, et lisez la licence du modèle de base avant de partager quoi que ce soit."
        }
      ]
    }
  },
  "ja": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "高度な技術",
    "title": "ローカルLLMのLoRAファインチューニング2026：Unsloth・TRL・MLXガイド",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-ja.webp",
    "seoTitle": "ローカルLLMのLoRAファインチューニング2026：Unsloth・TRL・MLX",
    "intro": "LoRA（Low-Rank Adaptation）は、元の重みを凍結したまま小さなアダプター行列だけを学習するファインチューニング手法です。QLoRAはさらにベースモデルを4ビットで読み込みます。Unslothの要件ページによると、8Bモデルの最小VRAMはQLoRAで6GB、16ビットLoRAで22GBです。本ガイドでは、現行ツールのバージョン、UnslothとTRLのコード例、Apple Silicon向けのMLX、Ollama向けのGGUF出力、RAGが向くケースを説明します。",
    "metaDescription": "LoRA/QLoRAでローカルLLMをファインチューニング。Unslothは8Bの最小VRAMを6GBと記載。UnslothとTRLのコード、MacのMLX、GGUF出力、LoRAとRAGの選び方。",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRAは凍結したベース重みの上に小さなアダプター行列を学習し、QLoRAは4ビットのベースモデル上で同じことを行います。**Unslothの要件ページによると、8Bモデルの最小VRAMはQLoRAで6GB、16ビットLoRAで22GBです。このページでは、UnslothとTRLでの学習、MacでのMLX学習、Ollama向けGGUF出力、ファインチューニングとRAGの選び方を示します。",
    "audience": "本番環境またはエンタープライズ環境にローカル LLM をデプロイするエンジニア",
    "readTime": "13分で読める",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA ファインチューニング",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "LoRA の仕組み",
        "anchor": "#what-is-lora"
      },
      {
        "label": "QLoRA とは",
        "anchor": "#qlora"
      },
      {
        "label": "現在のツールバージョンは？",
        "anchor": "#tool-versions"
      },
      {
        "label": "ファインチューニング vs RAG",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "トレーニングデータの準備",
        "anchor": "#training-data"
      },
      {
        "label": "Unsloth でのセットアップ",
        "anchor": "#training-setup"
      },
      {
        "label": "主要ハイパーパラメータ",
        "anchor": "#hyperparameters"
      },
      {
        "label": "評価とテスト",
        "anchor": "#evaluation"
      },
      {
        "label": "よくある間違い",
        "anchor": "#common-mistakes"
      },
      {
        "label": "よくある質問",
        "anchor": "#faq"
      },
      {
        "label": "関連資料",
        "anchor": "#related-reading"
      },
      {
        "label": "出典",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LoRAによるファインチューニングは凍結したベースモデルに小さなアダプター行列を学習し、QLoRAは4ビットのベースで同じ処理を行うため、Unslothの要件ページでは8Bモデルの最小VRAMが6GBとされています。"
          },
          {
            "type": "plain-terms",
            "text": "大規模モデルのすべての重みを再学習するには、一般的なPCにはないほど多くのメモリが必要です。LoRAは元の重みに手を加えず小さな追加部分だけを学習し、QLoRAは元のモデルも4ビットに圧縮して小さなGPUに収めます。結果は小さなアダプターファイルで、別に保管することも、モデルに統合することもできます。"
          }
        ],
        "items": [
          "LoRAはベース重みを凍結したまま小さなアダプター行列を学習します。LoRA論文は、GPT-3 175Bの完全なファインチューニングと比べて学習可能パラメータが最大1万分の1、GPUメモリが3分の1になると報告しています（Hu et al., 2021）。",
          "Unslothによる最小VRAM：QLoRAは3B 3.5GB、8B 6GB、14B 8.5GB、70B 41GB。16ビットLoRAは8GB、22GB、33GB、164GBです。実際の必要量はバッチサイズとシーケンス長で増えます。",
          "ツール：Unsloth（NVIDIA。AMD・Intel・Apple Siliconは各ガイド経由）、PEFTを使うHugging Face TRL、Axolotl（YAML設定）、MLX-LM（Apple Silicon）。",
          "まずUnslothのガイドが示すr=16、学習率2e-4、1〜3エポックで始め、取り分けた例で評価します。",
          "結果はOllamaやllama.cpp向けにGGUFファイルとして出力し、共有する前にベースモデルのライセンスを確認してください。"
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "LoRA の仕組み",
        "content": [
          "**LoRAは、凍結した元の重みの横に学習可能な小さなアダプター行列を追加します。**学習中に更新されるのはアダプターだけです。",
          "学習可能パラメータ数は、ランクrと適用する層によって決まります。LoRA論文は、AdamによるGPT-3 175Bの完全なファインチューニングと比べて、学習可能パラメータが最大1万分の1、GPUメモリが3分の1になると報告しています（[Hu et al., 2021](https://arxiv.org/abs/2106.09685)）。",
          "学習後は、アダプターを別ファイルとして保管する（Unslothのガイドでは約100MBの小さなファイルと説明）か、ベース重みに統合して単体のモデルにできます。",
          "LoRAは主に振る舞い・口調・出力形式の変更に使われます。頻繁に変わる事実にはRAG（検索拡張生成）のほうが向いています。"
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "QLoRA（4ビット量子化 LoRA）とは",
        "content": [
          "**QLoRAは凍結したベースモデルを4ビットで読み込み、その上でLoRAアダプターを学習します。**QLoRA論文は、16ビットのファインチューニングと同等のタスク性能を保ちながら、65Bモデルを48GBのGPU1枚でファインチューニングしたと報告しています（[Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)）。",
          "表は、[Unslothが公開している](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements)モデルサイズ別の最小VRAMです。Unslothは、モデルによってはさらに必要で、メモリ不足エラーの原因はバッチサイズが大きすぎることが多いと注記しています。",
          "**Unslothでは、`load_in_4bit=True`でQLoRA、`load_in_16bit=True`で16ビットLoRAを選びます。**同時に有効にできる学習方法は1つだけです。",
          "これらはベンダー文書の最小値であり、PromptQuorumの測定値ではありません。"
        ],
        "rows": [
          {
            "モデルサイズ": "3B",
            "QLoRA（4ビット）": "3.5 GB",
            "LoRA（16ビット）": "8 GB"
          },
          {
            "モデルサイズ": "8B",
            "QLoRA（4ビット）": "6 GB",
            "LoRA（16ビット）": "22 GB"
          },
          {
            "モデルサイズ": "14B",
            "QLoRA（4ビット）": "8.5 GB",
            "LoRA（16ビット）": "33 GB"
          },
          {
            "モデルサイズ": "70B",
            "QLoRA（4ビット）": "41 GB",
            "LoRA（16ビット）": "164 GB"
          }
        ],
        "columns": [
          "モデルサイズ",
          "QLoRA（4ビット）",
          "LoRA（16ビット）"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "現在のツールバージョンは？",
        "content": "このページの更新時点のPyPIとGitHubリリースページに基づく最新版です。いずれも直近3か月以内にリリースがあります。UnslothのGitHubリリースは別のベータタグを使うため、表にはPyPIのバージョンを記載しています。",
        "rows": [
          {
            "ツール": "Unsloth",
            "用途": "LoRA/QLoRA学習",
            "バージョン": "2026.12.7",
            "リリース日": "2026-12-11"
          },
          {
            "ツール": "TRL",
            "用途": "SFTTrainer",
            "バージョン": "1.20.0",
            "リリース日": "2026-12-09"
          },
          {
            "ツール": "PEFT",
            "用途": "LoRAアダプター",
            "バージョン": "0.22.0",
            "リリース日": "2026-11-19"
          },
          {
            "ツール": "Axolotl",
            "用途": "YAML駆動の学習",
            "バージョン": "0.21.1",
            "リリース日": "2026-10-27"
          },
          {
            "ツール": "MLX-LM",
            "用途": "Apple Siliconでの学習",
            "バージョン": "0.32.2",
            "リリース日": "2026-10-16"
          },
          {
            "ツール": "llama.cpp",
            "用途": "GGUF変換",
            "バージョン": "b13171",
            "リリース日": "2026-12-11"
          },
          {
            "ツール": "Ollama",
            "用途": "結果を実行",
            "バージョン": "0.40.22",
            "リリース日": "2026-12-05"
          }
        ],
        "columns": [
          "ツール",
          "用途",
          "バージョン",
          "リリース日"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "ファインチューニング vs RAG",
        "content": [
          "決定マトリックス：",
          "LoRAファインチューニングに投資する前に、より良いプロンプティングで問題が解決できないか確認してください——プロンプトエンジニアリングはより速く、可逆的で、モデルに依存しません。完全な意思決定フレームワークについては、[プロンプトエンジニアリング vs ファインチューニング：決め方](https://www.promptquorum.com/ja/prompt-engineering/prompt-engineering-vs-fine-tuning)をご覧ください。",
          "ファインチューニングは、オフラインでもコーディングワークフローを生産的に保つ手段の一つです。モデル、IDE、パッケージキャッシュ、ドキュメントミラーを含むより広いオフライン構成については、[インターネットなしのローカルコーディング LLM](/ja/power-local-llm/local-coding-llm-without-internet)を参照してください。"
        ],
        "rows": [
          {
            "基準": "ドキュメント変更頻度",
            "ファインチューニング": "年1回以下",
            "RAG": "週1回以上"
          },
          {
            "基準": "知識要件",
            "ファインチューニング": "モデルが深い理解を必要とする",
            "RAG": "検索で十分"
          },
          {
            "基準": "トレーニングデータ利用可能",
            "ファインチューニング": "目標出力のきれいな例",
            "RAG": "どんな文書でも可"
          },
          {
            "基準": "コスト（長期）",
            "ファインチューニング": "更新ごとに学習が必要",
            "RAG": "埋め込みと検索の保守"
          },
          {
            "基準": "レイテンシ",
            "ファインチューニング": "より高速（検索なし）",
            "RAG": "より遅い（検索 + LLM）"
          },
          {
            "基準": "ベスト用途",
            "ファインチューニング": "コード、創作、ドメインスタイル",
            "RAG": "ナレッジベース、Q&A"
          }
        ],
        "columns": [
          "基準",
          "ファインチューニング",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "トレーニングデータの準備方法",
        "content": [
          "**学習データの品質が結果を左右します。**ノイズの多い、または一貫性のない例は、ノイズの多い振る舞いをモデルに教えてしまいます。",
          "**量：**普遍的な最小数はありません。きれいな例を数百件から始めて学習し、取り分けた例で評価し、モデルが失敗する部分にデータを足します。",
          "**形式：**1行に1会話の`messages`形式のJSONLです。TRLは会話データとしてこの形式を受け付けます（[TRLのデータ形式](https://huggingface.co/docs/trl/dataset_formats)）。",
          "モデルが見ていないデータで評価できるよう、一部の例を学習から外しておきます。"
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Unsloth でのファインチューニング設定",
        "content": [
          "インストールは`pip install unsloth`（またはUnsloth READMEにある`uv pip install unsloth --torch-backend=auto`）です。Unslothは最大2倍高速・VRAM70%減と説明しています（[Unsloth README](https://github.com/unslothai/unsloth)）。PromptQuorumはこれを測定していません。",
          "コードは現行のTRL API（`SFTConfig`、`processing_class`、`max_length`）とUnslothのガイドのLoRA設定を使っています。PromptQuorumはGPUで実行していないため、引数が拒否された場合はUnslothの最新ノートブックと比較してください。古いチュートリアルは`SFTTrainer`に`tokenizer=`や`max_seq_length`を渡しますが、現行のTRLは`processing_class=`と`SFTConfig(max_length=...)`を使います。",
          "`SFTConfig`はfp16未指定の場合、bf16を既定で有効にします。bfloat16に非対応のGPUでは`fp16=True, bf16=False`を渡してください。最後の行はOllama向けのQ4_K_M GGUFファイルを出力します。"
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "LoRA ファインチューニングの主要ハイパーパラメータ",
        "rows": [
          {
            "ハイパーパラメータ": "learning_rate",
            "推奨値": "2e-4",
            "典型的な範囲": "1e-4 – 2e-4",
            "効果": "低いほど安定するが学習は遅い"
          },
          {
            "ハイパーパラメータ": "r (lora_r)",
            "推奨値": "16",
            "典型的な範囲": "8 – 128",
            "効果": "高いほど容量が増え、メモリも増える"
          },
          {
            "ハイパーパラメータ": "lora_alpha",
            "推奨値": "16",
            "典型的な範囲": "r – 2×r",
            "効果": "Unslothはalphaをrまたはrの2倍にすることを提案"
          },
          {
            "ハイパーパラメータ": "lora_dropout",
            "推奨値": "0",
            "典型的な範囲": "0 – 0.1",
            "効果": "0が最適化された設定"
          },
          {
            "ハイパーパラメータ": "num_train_epochs",
            "推奨値": "1–3",
            "典型的な範囲": "—",
            "効果": "エポックが多いと過学習のリスクが上がる"
          },
          {
            "ハイパーパラメータ": "batch × accumulation",
            "推奨値": "2 × 8",
            "典型的な範囲": "実効16",
            "効果": "メモリ不足ならバッチサイズを下げる"
          }
        ],
        "columns": [
          "ハイパーパラメータ",
          "推奨値",
          "典型的な範囲",
          "効果"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "ファインチューニングされたモデルの評価方法",
        "content": [
          "**トレーニングロス：** エポック全体で減少する必要があります。フラットな場合、学習率が低すぎる可能性があります。",
          "**検証ロス：** 減少する必要がありますが、トレーニングロスより上に留まります（正常）。増加した場合、過学習。",
          "**手動テスト：** ファインチューニングされたモデルをテスト例で実行し、出力と期待される結果を比較します。",
          "**ベンチマークタスク：** 標準ベンチマーク（MMLU、HumanEval）を使用してパフォーマンス向上を測定します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるファインチューニング間違い",
        "items": [
          "**データが少ない、または一貫性がない。**同じ例を繰り返すのではなく、モデルが失敗する部分にきれいな例を足します。",
          "**エポックが多すぎる。**Unslothのガイドによると、多くの指示データセットでは3エポックを超えると効果が薄れ、過学習のリスクが上がります。",
          "**取り分けた評価セットがない。**学習データで測った精度は、新しい入力については何も示しません。",
          "**古いAPIのコードをそのまま使う。**古いチュートリアルは`SFTTrainer`に`tokenizer=`や`max_seq_length`を渡しますが、現行のTRLは`processing_class=`と`SFTConfig(max_length=...)`を使います。まずバージョン表を確認してください。",
          "**チェックポイントを保存しない。**`SFTConfig`で`output_dir`と`save_steps`を設定し、クラッシュで何時間もの学習を失わないようにします。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "LoRA ファインチューニングについてよくある質問",
        "faqs": [
          {
            "q": "学習データはどのくらい必要ですか？",
            "a": "普遍的な最小数はありません。きれいな例を数百件から始め、取り分けた例で評価し、モデルが失敗する部分にデータを足します。量より質が重要です。"
          },
          {
            "q": "ノートPCでファインチューニングできますか？",
            "a": "対応GPUまたはApple Siliconが必要です。UnslothはCompute Capability 7.0以上のNVIDIA GPU、AMDとIntel（各ガイド経由）、MLX経由のApple Siliconを挙げています。CPUのみのモードはGGUFモデルとのチャット用で、学習は含みません。8BモデルのQLoRA最小値は6GBです。"
          },
          {
            "q": "LoRAアダプターをベースモデルに統合するには？",
            "a": "PEFTでは`model = model.merge_and_unload()`を実行してモデルを保存します。Unslothでは`model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`を使います。統合後のモデルはアダプターの大きさではなく、ベースモデルと同じ大きさです。"
          },
          {
            "q": "複数のLoRAアダプターを組み合わせられますか？",
            "a": "PEFTは複数のアダプターを読み込み、たとえば`add_weighted_adapter`で組み合わせられます。結果はアダプターと方法によって変わるため、使う前に組み合わせを評価してください。"
          },
          {
            "q": "ファインチューニングしたモデルはRAGより優れていますか？",
            "a": "タスク次第です。ファインチューニングは振る舞い・口調・出力形式を変え、RAGはクエリ時に自分の文書から最新の事実を渡します。両方を使う構成も多くあります。自分の例で両方を試してください。"
          },
          {
            "q": "LoRAとQLoRAの違いは何ですか？",
            "a": "LoRAはベースモデルを16ビットのまま扱い、QLoRAは4ビットで読み込みます。Unslothによると、8Bモデルの最小VRAMはQLoRAで6GB、16ビットLoRAで22GBです。QLoRA論文は、実験では16ビットのファインチューニングと同等のタスク性能を保ったと報告しています。Unslothでは`load_in_4bit=True`でQLoRAを選びます。"
          },
          {
            "q": "LoRAでファインチューニングしたモデルをOllamaで使うには？",
            "a": "上記のコードは`save_pretrained_gguf`でGGUFファイル（Q4_K_M）を出力します。`FROM ./gguf_model/<ファイル名>.gguf`の1行を含むModelfileを作成し（Unslothが書き出したファイル名を使用）、`ollama create my-model -f Modelfile`、続けて`ollama run my-model`を実行します。OllamaはインポートするGGUFを量子化しないため、事前に量子化してください。TRLとPEFTで学習した場合は、アダプターを統合してllama.cppで変換します：`python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16`（Ollamaのインポート文書、UnslothのGGUFガイド）。その後、プロンプトでチャットテンプレートが動作することを確認してください。"
          },
          {
            "q": "一般向けハードウェアで70BモデルをLoRAでファインチューニングできますか？",
            "a": "Unslothは70BのQLoRAの最小値を41GB、16ビットLoRAを164GBとしているため、現実的な入口は48GB以上のGPU1枚です。QLoRA論文は65Bモデルを48GBのGPU1枚でファインチューニングしました。24GBのカード2枚で動くかどうかはフレームワークのマルチGPU対応次第なので、先に文書を確認してください。"
          },
          {
            "q": "LoRAとは何で、どう動作しますか？",
            "a": "LoRA（Low-Rank Adaptation）はベースモデルを凍結し、選んだ層に追加した小さな低ランク行列を学習します。論文は、GPT-3 175Bの完全なファインチューニングと比べて、学習可能パラメータが最大1万分の1、GPUメモリが3分の1になると報告しています。"
          },
          {
            "q": "LoRAのファインチューニングにはどのツールを使うべきですか？",
            "a": "ハードウェアと作業の進め方によります。Unslothは低VRAM向けで、最大2倍高速・VRAM70%減と説明しています（同社の数値）。TRLとPEFTはHugging Faceのライブラリ構成です。AxolotlはYAML設定で学習を制御します。Apple SiliconではMLX-LMが`mlx_lm.lora --model <model> --train --data <dir> --iters 600`で学習し、`mlx_lm.fuse --model <model>`で統合します。データディレクトリには`train.jsonl`が必要で、量子化済みモデルを指定するとQLoRAになります。"
          },
          {
            "q": "LoRAアダプターの重みはどのファイル形式ですか？",
            "a": "PEFTは`adapter_model.safetensors`と`adapter_config.json`を保存します。サイズはランクと適用層によって決まり、Unslothのガイドはそのアダプターを約100MBと説明しています。"
          },
          {
            "q": "LoRAでファインチューニングしたモデルを配布できますか？",
            "a": "アダプターの重みだけを共有することはできますが、利用者にはベースモデルが必要で、両方のライセンスが適用されます。まずベースモデルのライセンスを確認してください。LlamaモデルはMetaの独自のコミュニティライセンス（条件付き）で、他のモデルファミリーは異なります。Unslothは、コアパッケージはApache 2.0、Unsloth Studio UIなど一部のオプション部品はAGPL-3.0と表明しているため、使用する各部品のライセンスを確認してください。"
          },
          {
            "q": "LoRAのファインチューニングにはどのくらい時間がかかりますか？",
            "a": "モデルサイズ、データセットの大きさ、シーケンス長、GPUで変わるため、単一の数字は当てはまりません。Unslothのガイドは簡易確認に`max_steps = 60`を使っています。その所要時間を計測し、データセットとエポック数に合わせて見積もってください。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連資料",
        "items": [
          "[ローカル RAG 2026](/ja/local-llms/local-rag-2026) -- ファインチューニングと RAG を組み合わせます。",
          "[プロンプト エンジニアリング ガイド](/ja/prompt-engineering) -- ファインチューニングされたモデルのプロンプトを最適化します。",
          "[カスタム ローカル モデルの作成](/ja/local-llms/create-custom-local-models) -- ゼロからモデルを構築します。",
          "[LLM 量子化の説明](/ja/local-llms/llm-quantization-explained) -- Q4_K_M と GGUF フォーマットがファインチューニングされたモデルでどのように機能するか。",
          "[ローカルモデルのプロンプト エンジニアリング](/ja/local-llms/prompt-engineering-for-local-models) -- ファインチューニング前にプロンプトを最適化してベースラインを確立します。",
          "[ローカル LLM ハードウェア ガイド](/ja/local-llms/local-llm-hardware-guide) -- すべてのモデル サイズの LoRA トレーニング GPU VRAM 要件。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — 元のLoRA論文（GPT-3 175Bで学習可能パラメータ最大1万分の1、GPUメモリ3分の1）。",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — QLoRA論文（65Bモデルを48GBのGPU1枚で）。",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — モデルサイズ別の最小VRAM、対応GPUとOS。",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — r、alpha、学習率、エポック、バッチサイズの推奨値。",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer、SFTConfig、データ形式。",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — Apple SiliconでのLoRA学習、統合、データ形式。",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — GGUF出力（save_pretrained_gguf）とllama.cppでの変換。",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — GGUFとsafetensorsモデルのOllamaへのインポート。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ローカルLLMのLoRAファインチューニング2026：Unsloth・TRL・MLXガイド",
      "description": "LoRA/QLoRAでローカルLLMをファインチューニング。Unslothは8Bの最小VRAMを6GBと記載。UnslothとTRLのコード、MacのMLX、GGUF出力、LoRAとRAGの選び方。",
      "url": "https://www.promptquorum.com/ja/local-llms/fine-tuning-local-llms-lora",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA ファインチューニング"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4ビット"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Unsloth トレーニング"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Unsloth を使用してローカル LLM を LoRA でファインチューニングする方法",
      "description": "LoRAによるファインチューニングは凍結したベースモデルに小さなアダプター行列を学習し、QLoRAは4ビットのベースで同じ処理を行うため、Unslothの要件ページでは8Bモデルの最小VRAMが6GBとされています。",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Unsloth と依存関係をインストール",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "LoRA 設定でベースモデルをロード",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "学習用の例をJSONLで用意する",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "3エポックで SFTTrainer を使用してトレーニング",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "アダプターをマージし Ollama 用に GGUF にエクスポート",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "学習データはどのくらい必要ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "普遍的な最小数はありません。きれいな例を数百件から始め、取り分けた例で評価し、モデルが失敗する部分にデータを足します。量より質が重要です。"
          }
        },
        {
          "@type": "Question",
          "name": "ノートPCでファインチューニングできますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "対応GPUまたはApple Siliconが必要です。UnslothはCompute Capability 7.0以上のNVIDIA GPU、AMDとIntel（各ガイド経由）、MLX経由のApple Siliconを挙げています。CPUのみのモードはGGUFモデルとのチャット用で、学習は含みません。8BモデルのQLoRA最小値は6GBです。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAアダプターをベースモデルに統合するには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFTでは`model = model.merge_and_unload()`を実行してモデルを保存します。Unslothでは`model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`を使います。統合後のモデルはアダプターの大きさではなく、ベースモデルと同じ大きさです。"
          }
        },
        {
          "@type": "Question",
          "name": "複数のLoRAアダプターを組み合わせられますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFTは複数のアダプターを読み込み、たとえば`add_weighted_adapter`で組み合わせられます。結果はアダプターと方法によって変わるため、使う前に組み合わせを評価してください。"
          }
        },
        {
          "@type": "Question",
          "name": "ファインチューニングしたモデルはRAGより優れていますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "タスク次第です。ファインチューニングは振る舞い・口調・出力形式を変え、RAGはクエリ時に自分の文書から最新の事実を渡します。両方を使う構成も多くあります。自分の例で両方を試してください。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAとQLoRAの違いは何ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRAはベースモデルを16ビットのまま扱い、QLoRAは4ビットで読み込みます。Unslothによると、8Bモデルの最小VRAMはQLoRAで6GB、16ビットLoRAで22GBです。QLoRA論文は、実験では16ビットのファインチューニングと同等のタスク性能を保ったと報告しています。Unslothでは`load_in_4bit=True`でQLoRAを選びます。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAでファインチューニングしたモデルをOllamaで使うには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "上記のコードは`save_pretrained_gguf`でGGUFファイル（Q4_K_M）を出力します。`FROM ./gguf_model/<ファイル名>.gguf`の1行を含むModelfileを作成し（Unslothが書き出したファイル名を使用）、`ollama create my-model -f Modelfile`、続けて`ollama run my-model`を実行します。OllamaはインポートするGGUFを量子化しないため、事前に量子化してください。TRLとPEFTで学習した場合は、アダプターを統合してllama.cppで変換します：`python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16`（Ollamaのインポート文書、UnslothのGGUFガイド）。その後、プロンプトでチャットテンプレートが動作することを確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "一般向けハードウェアで70BモデルをLoRAでファインチューニングできますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unslothは70BのQLoRAの最小値を41GB、16ビットLoRAを164GBとしているため、現実的な入口は48GB以上のGPU1枚です。QLoRA論文は65Bモデルを48GBのGPU1枚でファインチューニングしました。24GBのカード2枚で動くかどうかはフレームワークのマルチGPU対応次第なので、先に文書を確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAとは何で、どう動作しますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA（Low-Rank Adaptation）はベースモデルを凍結し、選んだ層に追加した小さな低ランク行列を学習します。論文は、GPT-3 175Bの完全なファインチューニングと比べて、学習可能パラメータが最大1万分の1、GPUメモリが3分の1になると報告しています。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAのファインチューニングにはどのツールを使うべきですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ハードウェアと作業の進め方によります。Unslothは低VRAM向けで、最大2倍高速・VRAM70%減と説明しています（同社の数値）。TRLとPEFTはHugging Faceのライブラリ構成です。AxolotlはYAML設定で学習を制御します。Apple SiliconではMLX-LMが`mlx_lm.lora --model <model> --train --data <dir> --iters 600`で学習し、`mlx_lm.fuse --model <model>`で統合します。データディレクトリには`train.jsonl`が必要で、量子化済みモデルを指定するとQLoRAになります。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAアダプターの重みはどのファイル形式ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFTは`adapter_model.safetensors`と`adapter_config.json`を保存します。サイズはランクと適用層によって決まり、Unslothのガイドはそのアダプターを約100MBと説明しています。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAでファインチューニングしたモデルを配布できますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "アダプターの重みだけを共有することはできますが、利用者にはベースモデルが必要で、両方のライセンスが適用されます。まずベースモデルのライセンスを確認してください。LlamaモデルはMetaの独自のコミュニティライセンス（条件付き）で、他のモデルファミリーは異なります。Unslothは、コアパッケージはApache 2.0、Unsloth Studio UIなど一部のオプション部品はAGPL-3.0と表明しているため、使用する各部品のライセンスを確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRAのファインチューニングにはどのくらい時間がかかりますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "モデルサイズ、データセットの大きさ、シーケンス長、GPUで変わるため、単一の数字は当てはまりません。Unslothのガイドは簡易確認に`max_steps = 60`を使っています。その所要時間を計測し、データセットとエポック数に合わせて見積もってください。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "LoRA ファインチューニング ワークフロー",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "トレーニングデータを準備",
          "description": "学習データの品質が結果を左右します。ノイズの多い、または一貫性のない例は、ノイズの多い振る舞いをモデルに教えてしまいます。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Unsloth または HF TRL でファインチューン",
          "description": "Unslothによる最小VRAM：QLoRAは3B 3.5GB、8B 6GB、14B 8.5GB、70B 41GB。16ビットLoRAは8GB、22GB、33GB、164GBです。実際の必要量はバッチサイズとシーケンス長で増えます。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "アダプターをマージしてデプロイ",
          "description": "結果はOllamaやllama.cpp向けにGGUFファイルとして出力し、共有する前にベースモデルのライセンスを確認してください。"
        }
      ]
    }
  },
  "zh": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "高级技术",
    "title": "本地大模型LoRA微调2026：Unsloth、TRL与MLX指南",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-zh.webp",
    "seoTitle": "本地大模型LoRA微调2026：Unsloth、TRL、MLX",
    "intro": "LoRA（Low-Rank Adaptation）在原始权重保持冻结的情况下，只训练小型适配器矩阵来微调模型。QLoRA还会把基础模型以4位加载。根据Unsloth的要求页面，8B模型使用QLoRA至少需要6 GB显存，使用16位LoRA至少需要22 GB。本指南列出当前工具版本、Unsloth与TRL的代码示例、适用于Apple Silicon的MLX、面向Ollama的GGUF导出，以及何时RAG更合适。",
    "metaDescription": "用LoRA或QLoRA微调本地大模型：Unsloth列出8B最低6 GB显存。含Unsloth与TRL代码、Mac上的MLX、GGUF导出，以及LoRA与RAG的取舍。",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRA在冻结的基础权重之上训练小型适配器矩阵；QLoRA在4位基础模型上做同样的事。**根据Unsloth的要求页面，8B模型使用QLoRA至少需要6 GB显存，使用16位LoRA至少需要22 GB。本页介绍如何用Unsloth和TRL训练、如何在Mac上用MLX训练、如何导出GGUF供Ollama使用，以及如何在微调与RAG之间做选择。",
    "audience": "在生产环境或企业环境中部署本地 LLM 的工程师",
    "readTime": "阅读约 13 分钟",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA 微调",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "LoRA 的工作原理",
        "anchor": "#what-is-lora"
      },
      {
        "label": "什么是 QLoRA？",
        "anchor": "#qlora"
      },
      {
        "label": "当前工具版本是什么？",
        "anchor": "#tool-versions"
      },
      {
        "label": "微调还是 RAG？",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "如何准备训练数据",
        "anchor": "#training-data"
      },
      {
        "label": "Unsloth 微调设置",
        "anchor": "#training-setup"
      },
      {
        "label": "LoRA 微调的关键超参数",
        "anchor": "#hyperparameters"
      },
      {
        "label": "如何评估微调模型？",
        "anchor": "#evaluation"
      },
      {
        "label": "最常见的微调错误",
        "anchor": "#common-mistakes"
      },
      {
        "label": "常见问题",
        "anchor": "#faq"
      },
      {
        "label": "相关阅读",
        "anchor": "#related-reading"
      },
      {
        "label": "来源",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LoRA微调在冻结的基础模型上训练小型适配器矩阵，QLoRA则在4位基础模型上这样做，因此按Unsloth要求页面，8B模型的最低显存为6 GB。"
          },
          {
            "type": "plain-terms",
            "text": "重新训练大模型的全部权重所需的内存远超大多数电脑。LoRA不动原始权重，只训练一个小的附加部分；QLoRA还把原始模型压缩为4位，使其能放进较小的GPU。结果是一个小型适配器文件，可以单独保存，也可以合并进模型。"
          }
        ],
        "items": [
          "LoRA在基础权重冻结的情况下训练小型适配器矩阵。LoRA论文报告，与完整微调GPT-3 175B相比，可训练参数最多减少到1万分之一，GPU内存减少到三分之一（Hu et al., 2021）。",
          "Unsloth给出的最低显存：QLoRA为3B需3.5 GB、8B需6 GB、14B需8.5 GB、70B需41 GB；16位LoRA分别需8、22、33和164 GB。实际需求会随批大小和序列长度增加。",
          "工具：Unsloth（NVIDIA；AMD、Intel和Apple Silicon见其指南）、搭配PEFT的Hugging Face TRL、Axolotl（YAML配置）和MLX-LM（Apple Silicon）。",
          "先用Unsloth指南建议的r=16、学习率2e-4和1-3个epoch起步，再用留出的样本评估。",
          "把结果导出为GGUF文件供Ollama或llama.cpp使用，分享之前请先阅读基础模型的许可证。"
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "LoRA 如何工作？",
        "content": [
          "**LoRA在冻结的原始权重旁边添加可训练的小型适配器矩阵。**训练时只更新适配器。",
          "可训练参数的数量取决于秩r和所适配的层。LoRA论文报告，与使用Adam完整微调GPT-3 175B相比，可训练参数最多减少到1万分之一，GPU内存减少到三分之一（[Hu et al., 2021](https://arxiv.org/abs/2106.09685)）。",
          "训练后可以把适配器单独保存（Unsloth指南称其为约100 MB的小文件），也可以合并进基础权重，得到一个独立模型。",
          "LoRA通常用于改变行为、语气和输出格式。对于经常变化的事实，检索增强生成（RAG）通常更合适。"
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "什么是 QLoRA（4 位量化 LoRA）？",
        "content": [
          "**QLoRA把冻结的基础模型以4位加载，并在其上训练LoRA适配器。**QLoRA论文报告，在单张48 GB GPU上微调了65B模型，同时保持了16位微调的任务表现（[Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)）。",
          "下表列出[Unsloth文档](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements)中各模型规模的最低显存。Unsloth指出，有些模型需要更多，而内存不足错误往往是批大小过高造成的。",
          "**在Unsloth中，`load_in_4bit=True`选择QLoRA，`load_in_16bit=True`选择16位LoRA；**同一时间只能启用一种训练方法。",
          "这些是厂商文档中的最低值，不是PromptQuorum的实测。"
        ],
        "rows": [
          {
            "模型规模": "3B",
            "QLoRA（4位）": "3.5 GB",
            "LoRA（16位）": "8 GB"
          },
          {
            "模型规模": "8B",
            "QLoRA（4位）": "6 GB",
            "LoRA（16位）": "22 GB"
          },
          {
            "模型规模": "14B",
            "QLoRA（4位）": "8.5 GB",
            "LoRA（16位）": "33 GB"
          },
          {
            "模型规模": "70B",
            "QLoRA（4位）": "41 GB",
            "LoRA（16位）": "164 GB"
          }
        ],
        "columns": [
          "模型规模",
          "QLoRA（4位）",
          "LoRA（16位）"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "当前工具版本是什么？",
        "content": "以下为本页更新时PyPI和GitHub发布页上的最新版本，每个工具在最近三个月内都有发布。Unsloth的GitHub发布使用单独的beta标签，因此表中给出其PyPI版本。",
        "rows": [
          {
            "工具": "Unsloth",
            "用途": "LoRA/QLoRA训练",
            "版本": "2026.12.7",
            "发布日期": "2026-12-11"
          },
          {
            "工具": "TRL",
            "用途": "SFTTrainer",
            "版本": "1.20.0",
            "发布日期": "2026-12-09"
          },
          {
            "工具": "PEFT",
            "用途": "LoRA适配器",
            "版本": "0.22.0",
            "发布日期": "2026-11-19"
          },
          {
            "工具": "Axolotl",
            "用途": "YAML驱动训练",
            "版本": "0.21.1",
            "发布日期": "2026-10-27"
          },
          {
            "工具": "MLX-LM",
            "用途": "Apple Silicon训练",
            "版本": "0.32.2",
            "发布日期": "2026-10-16"
          },
          {
            "工具": "llama.cpp",
            "用途": "GGUF转换",
            "版本": "b13171",
            "发布日期": "2026-12-11"
          },
          {
            "工具": "Ollama",
            "用途": "运行结果",
            "版本": "0.40.22",
            "发布日期": "2026-12-05"
          }
        ],
        "columns": [
          "工具",
          "用途",
          "版本",
          "发布日期"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "微调还是 RAG？",
        "content": [
          "决策矩阵：",
          "在投资LoRA微调之前，请先确认更好的提示词工程是否无法解决问题——提示词工程更快速、可逆且与模型无关。完整的决策框架请参阅[提示词工程 vs 微调：如何决定](https://www.promptquorum.com/zh/prompt-engineering/prompt-engineering-vs-fine-tuning)。",
          "微调是让编码工作流在离线环境下保持生产力的途径之一。要了解涵盖模型、IDE、包缓存、文档镜像的更完整离线方案，请参阅[无需联网的本地编码 LLM](/zh/power-local-llm/local-coding-llm-without-internet)。"
        ],
        "rows": [
          {
            "标准": "文档变化频率",
            "微调": "每年或更少",
            "RAG": "每周或更多"
          },
          {
            "标准": "知识需求",
            "微调": "模型需要深度理解",
            "RAG": "检索即可"
          },
          {
            "标准": "训练数据可用",
            "微调": "目标输出的干净样本",
            "RAG": "任何文档都可以"
          },
          {
            "标准": "成本（长期）",
            "微调": "每次更新需一次训练",
            "RAG": "维护嵌入与检索"
          },
          {
            "标准": "延迟",
            "微调": "更快（无检索）",
            "RAG": "更慢（检索 + LLM）"
          },
          {
            "标准": "最适合",
            "微调": "代码、创意写作、领域风格",
            "RAG": "知识库、问答"
          }
        ],
        "columns": [
          "标准",
          "微调",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "如何准备训练数据？",
        "content": [
          "**训练数据的质量决定结果。**含噪声或不一致的样本会让模型学到含噪声的行为。",
          "**数量：**没有通用的最低值。先用几百条干净样本开始，训练后在留出的样本上评估，并在模型出错的地方补充数据。",
          "**格式：**每行一段对话的JSONL，采用`messages`格式，TRL接受这种对话数据（[TRL数据格式](https://huggingface.co/docs/trl/dataset_formats)）。",
          "留出一部分样本不参与训练，以便用模型没见过的数据评估。"
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Unsloth 微调设置",
        "content": [
          "用`pip install unsloth`安装（或按Unsloth README使用`uv pip install unsloth --torch-backend=auto`）。Unsloth称训练最多快2倍、显存减少70%（[Unsloth README](https://github.com/unslothai/unsloth)）；PromptQuorum未对此做基准测试。",
          "代码使用当前的TRL API（`SFTConfig`、`processing_class`、`max_length`）和Unsloth指南中的LoRA设置。PromptQuorum没有在GPU上运行过它；如果某个参数被拒绝，请对照Unsloth最新的notebook。较旧的教程把`tokenizer=`或`max_seq_length`传给`SFTTrainer`；当前的TRL使用`processing_class=`和`SFTConfig(max_length=...)`。",
          "未设置fp16时，`SFTConfig`默认启用bf16。在不支持bfloat16的GPU上，请传入`fp16=True, bf16=False`。最后一行导出供Ollama使用的Q4_K_M GGUF文件。"
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "LoRA 微调的关键超参数",
        "rows": [
          {
            "超参数": "learning_rate",
            "推荐值": "2e-4",
            "典型范围": "1e-4 – 2e-4",
            "效果": "越低越稳定，但学习越慢"
          },
          {
            "超参数": "r (lora_r)",
            "推荐值": "16",
            "典型范围": "8 – 128",
            "效果": "越高容量越大，占用内存越多"
          },
          {
            "超参数": "lora_alpha",
            "推荐值": "16",
            "典型范围": "r – 2×r",
            "效果": "Unsloth建议alpha等于r或r的2倍"
          },
          {
            "超参数": "lora_dropout",
            "推荐值": "0",
            "典型范围": "0 – 0.1",
            "效果": "0是经过优化的设置"
          },
          {
            "超参数": "num_train_epochs",
            "推荐值": "1–3",
            "典型范围": "—",
            "效果": "epoch越多，过拟合风险越高"
          },
          {
            "超参数": "batch × accumulation",
            "推荐值": "2 × 8",
            "典型范围": "有效值16",
            "效果": "内存不足时降低批大小"
          }
        ],
        "columns": [
          "超参数",
          "推荐值",
          "典型范围",
          "效果"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "如何评估微调模型？",
        "content": [
          "**训练损失：** 应该随着 epochs 下降。如果平坦，学习率可能太低。",
          "**验证损失：** 应该下降但保持在训练损失之上（正常）。如果上升，则过拟合。",
          "**手动测试：** 在测试示例上运行微调模型，将输出与预期结果进行比较。",
          "**基准任务：** 使用标准基准（MMLU、HumanEval）来衡量改进。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "最常见的微调错误有哪些？",
        "items": [
          "**数据太少或不一致。**在模型出错的地方补充干净样本，而不是重复相同的样本。",
          "**epoch过多。**Unsloth指南指出，对大多数指令数据集，超过3个epoch收益递减并增加过拟合风险。",
          "**没有留出评估集。**在训练数据上测得的准确率无法说明模型对新输入的表现。",
          "**照搬旧API代码。**较旧的教程把`tokenizer=`或`max_seq_length`传给`SFTTrainer`；当前的TRL使用`processing_class=`和`SFTConfig(max_length=...)`。请先查看版本表。",
          "**没有保存检查点。**在`SFTConfig`中设置`output_dir`和`save_steps`，避免崩溃后损失数小时的训练。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "LoRA 微调的常见问题",
        "faqs": [
          {
            "q": "需要多少训练数据？",
            "a": "没有通用的最低值。先用几百条干净样本开始，在留出的样本上评估，并在模型出错的地方补充数据。质量比数量更重要。"
          },
          {
            "q": "可以在笔记本电脑上微调吗？",
            "a": "只有配备受支持的GPU或Apple Silicon才行。Unsloth列出计算能力7.0及以上的NVIDIA GPU、通过各自指南支持的AMD和Intel，以及通过MLX支持的Apple Silicon；其仅CPU模式用于与GGUF模型聊天，不包括训练。8B模型的QLoRA最低显存为6 GB。"
          },
          {
            "q": "如何把LoRA适配器合并进基础模型？",
            "a": "使用PEFT：`model = model.merge_and_unload()`，然后保存模型。使用Unsloth：`model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`。合并后的模型大小等于基础模型，而不是适配器的大小。"
          },
          {
            "q": "可以组合多个LoRA适配器吗？",
            "a": "PEFT可以加载多个适配器并将它们组合，例如使用`add_weighted_adapter`。结果取决于适配器和方法，使用前请评估这种组合。"
          },
          {
            "q": "微调后的模型比RAG更好吗？",
            "a": "取决于任务。微调改变行为、语气和输出格式；RAG在查询时从你的文档中提供最新事实。许多方案两者并用。请用自己的样本测试两者。"
          },
          {
            "q": "LoRA和QLoRA有什么区别？",
            "a": "LoRA让基础模型保持16位；QLoRA以4位加载它。按Unsloth，8B模型使用QLoRA至少需要6 GB显存，使用16位LoRA至少需要22 GB。QLoRA论文报告，在其实验中它保持了16位微调的任务表现。在Unsloth中，`load_in_4bit=True`选择QLoRA。"
          },
          {
            "q": "如何在Ollama中使用LoRA微调后的模型？",
            "a": "上面的代码用`save_pretrained_gguf`写出GGUF文件（Q4_K_M）。创建包含`FROM ./gguf_model/<文件名>.gguf`一行的Modelfile（使用Unsloth写出的文件名），运行`ollama create my-model -f Modelfile`，再运行`ollama run my-model`。Ollama导入时不会量化GGUF文件，所以请先量化。如果用TRL和PEFT训练，请先合并适配器，再用llama.cpp转换：`python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16`（Ollama导入文档、Unsloth GGUF指南）。之后用一个提示词测试，确认聊天模板正常。"
          },
          {
            "q": "可以在消费级硬件上用LoRA微调70B模型吗？",
            "a": "Unsloth给出70B的QLoRA最低值为41 GB，16位LoRA为164 GB，因此实际入门条件是单张48 GB或更大的GPU。QLoRA论文在单张48 GB GPU上微调了65B模型。两张24 GB显卡能否使用取决于框架的多GPU支持；请先查阅其文档。"
          },
          {
            "q": "什么是LoRA，它如何工作？",
            "a": "LoRA（Low-Rank Adaptation）冻结基础模型，并训练添加到选定层的小型低秩矩阵。论文报告，与完整微调GPT-3 175B相比，可训练参数最多减少到1万分之一，GPU内存减少到三分之一。"
          },
          {
            "q": "LoRA微调应该用哪个工具？",
            "a": "取决于你的硬件和工作流程。Unsloth面向低显存，称训练最多快2倍、显存减少70%（其自身数据）。TRL搭配PEFT是Hugging Face的库组合。Axolotl通过YAML配置驱动训练。在Apple Silicon上，MLX-LM用`mlx_lm.lora --model <model> --train --data <dir> --iters 600`训练，并用`mlx_lm.fuse --model <model>`合并；数据目录需要`train.jsonl`，使用量化模型即为QLoRA。"
          },
          {
            "q": "LoRA适配器权重使用什么文件格式？",
            "a": "PEFT保存`adapter_model.safetensors`和`adapter_config.json`。大小取决于秩和所适配的层；Unsloth指南称其适配器约为100 MB。"
          },
          {
            "q": "可以分发LoRA微调后的模型吗？",
            "a": "可以单独分享适配器权重而不含基础模型，但用户需要基础模型，且两份许可证都适用。请先阅读基础模型的许可证：Llama模型使用Meta自己的社区许可证并附带条件，其他模型系列各不相同。Unsloth声明其核心包采用Apache 2.0，而Unsloth Studio界面等部分可选组件采用AGPL-3.0；请确认你所使用的每个组件的许可证。"
          },
          {
            "q": "LoRA微调需要多长时间？",
            "a": "取决于模型规模、数据集大小、序列长度和GPU，因此没有适用于所有情况的单一数字。Unsloth指南用`max_steps = 60`做快速检查；先计时，再按你的数据集和epoch数推算。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 RAG 2026](/zh/local-llms/local-rag-2026) -- 结合微调和 RAG。",
          "[提示工程指南](/zh/prompt-engineering) -- 为微调模型优化提示。",
          "[创建自定义本地模型](/zh/local-llms/create-custom-local-models) -- 从零开始构建模型。",
          "[LLM 量化解释](/zh/local-llms/llm-quantization-explained) -- Q4_K_M 和 GGUF 格式如何与微调模型配合。",
          "[本地模型的提示工程](/zh/local-llms/prompt-engineering-for-local-models) -- 在微调前优化提示以建立准确性基线。",
          "[本地 LLM 硬件指南](/zh/local-llms/local-llm-hardware-guide) -- 每个模型大小的 LoRA 训练 GPU VRAM 要求。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — 最初的LoRA论文（GPT-3 175B可训练参数最多减少到1万分之一，GPU内存减少到三分之一）。",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — QLoRA论文（单张48 GB GPU上的65B模型）。",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — 各模型规模的最低显存、支持的GPU和操作系统。",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — r、alpha、学习率、epoch和批大小的推荐值。",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer、SFTConfig和数据格式。",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — Apple Silicon上的LoRA训练、合并与数据格式。",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — GGUF导出（save_pretrained_gguf）与llama.cpp转换。",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — 把GGUF和safetensors模型导入Ollama。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "本地大模型LoRA微调2026：Unsloth、TRL与MLX指南",
      "description": "用LoRA或QLoRA微调本地大模型：Unsloth列出8B最低6 GB显存。含Unsloth与TRL代码、Mac上的MLX、GGUF导出，以及LoRA与RAG的取舍。",
      "url": "https://www.promptquorum.com/zh/local-llms/fine-tuning-local-llms-lora",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA 微调"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4 位"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Unsloth 训练"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "如何使用 Unsloth 用 LoRA 微调本地 LLM",
      "description": "LoRA微调在冻结的基础模型上训练小型适配器矩阵，QLoRA则在4位基础模型上这样做，因此按Unsloth要求页面，8B模型的最低显存为6 GB。",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "安装 Unsloth 和依赖项",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "使用 LoRA 配置加载基础模型",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "用JSONL准备训练样本",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "用 SFTTrainer 训练 3 个 epochs",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "合并适配器并导出为 GGUF 用于 Ollama",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "需要多少训练数据？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "没有通用的最低值。先用几百条干净样本开始，在留出的样本上评估，并在模型出错的地方补充数据。质量比数量更重要。"
          }
        },
        {
          "@type": "Question",
          "name": "可以在笔记本电脑上微调吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "只有配备受支持的GPU或Apple Silicon才行。Unsloth列出计算能力7.0及以上的NVIDIA GPU、通过各自指南支持的AMD和Intel，以及通过MLX支持的Apple Silicon；其仅CPU模式用于与GGUF模型聊天，不包括训练。8B模型的QLoRA最低显存为6 GB。"
          }
        },
        {
          "@type": "Question",
          "name": "如何把LoRA适配器合并进基础模型？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "使用PEFT：`model = model.merge_and_unload()`，然后保存模型。使用Unsloth：`model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`。合并后的模型大小等于基础模型，而不是适配器的大小。"
          }
        },
        {
          "@type": "Question",
          "name": "可以组合多个LoRA适配器吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT可以加载多个适配器并将它们组合，例如使用`add_weighted_adapter`。结果取决于适配器和方法，使用前请评估这种组合。"
          }
        },
        {
          "@type": "Question",
          "name": "微调后的模型比RAG更好吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "取决于任务。微调改变行为、语气和输出格式；RAG在查询时从你的文档中提供最新事实。许多方案两者并用。请用自己的样本测试两者。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRA和QLoRA有什么区别？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA让基础模型保持16位；QLoRA以4位加载它。按Unsloth，8B模型使用QLoRA至少需要6 GB显存，使用16位LoRA至少需要22 GB。QLoRA论文报告，在其实验中它保持了16位微调的任务表现。在Unsloth中，`load_in_4bit=True`选择QLoRA。"
          }
        },
        {
          "@type": "Question",
          "name": "如何在Ollama中使用LoRA微调后的模型？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "上面的代码用`save_pretrained_gguf`写出GGUF文件（Q4_K_M）。创建包含`FROM ./gguf_model/<文件名>.gguf`一行的Modelfile（使用Unsloth写出的文件名），运行`ollama create my-model -f Modelfile`，再运行`ollama run my-model`。Ollama导入时不会量化GGUF文件，所以请先量化。如果用TRL和PEFT训练，请先合并适配器，再用llama.cpp转换：`python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16`（Ollama导入文档、Unsloth GGUF指南）。之后用一个提示词测试，确认聊天模板正常。"
          }
        },
        {
          "@type": "Question",
          "name": "可以在消费级硬件上用LoRA微调70B模型吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unsloth给出70B的QLoRA最低值为41 GB，16位LoRA为164 GB，因此实际入门条件是单张48 GB或更大的GPU。QLoRA论文在单张48 GB GPU上微调了65B模型。两张24 GB显卡能否使用取决于框架的多GPU支持；请先查阅其文档。"
          }
        },
        {
          "@type": "Question",
          "name": "什么是LoRA，它如何工作？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA（Low-Rank Adaptation）冻结基础模型，并训练添加到选定层的小型低秩矩阵。论文报告，与完整微调GPT-3 175B相比，可训练参数最多减少到1万分之一，GPU内存减少到三分之一。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRA微调应该用哪个工具？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "取决于你的硬件和工作流程。Unsloth面向低显存，称训练最多快2倍、显存减少70%（其自身数据）。TRL搭配PEFT是Hugging Face的库组合。Axolotl通过YAML配置驱动训练。在Apple Silicon上，MLX-LM用`mlx_lm.lora --model <model> --train --data <dir> --iters 600`训练，并用`mlx_lm.fuse --model <model>`合并；数据目录需要`train.jsonl`，使用量化模型即为QLoRA。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRA适配器权重使用什么文件格式？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT保存`adapter_model.safetensors`和`adapter_config.json`。大小取决于秩和所适配的层；Unsloth指南称其适配器约为100 MB。"
          }
        },
        {
          "@type": "Question",
          "name": "可以分发LoRA微调后的模型吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以单独分享适配器权重而不含基础模型，但用户需要基础模型，且两份许可证都适用。请先阅读基础模型的许可证：Llama模型使用Meta自己的社区许可证并附带条件，其他模型系列各不相同。Unsloth声明其核心包采用Apache 2.0，而Unsloth Studio界面等部分可选组件采用AGPL-3.0；请确认你所使用的每个组件的许可证。"
          }
        },
        {
          "@type": "Question",
          "name": "LoRA微调需要多长时间？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "取决于模型规模、数据集大小、序列长度和GPU，因此没有适用于所有情况的单一数字。Unsloth指南用`max_steps = 60`做快速检查；先计时，再按你的数据集和epoch数推算。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "LoRA 微调工作流",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "准备训练数据",
          "description": "训练数据的质量决定结果。含噪声或不一致的样本会让模型学到含噪声的行为。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "使用 unsloth 或 HuggingFace TRL 微调",
          "description": "Unsloth给出的最低显存：QLoRA为3B需3.5 GB、8B需6 GB、14B需8.5 GB、70B需41 GB；16位LoRA分别需8、22、33和164 GB。实际需求会随批大小和序列长度增加。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "合并适配器并部署",
          "description": "把结果导出为GGUF文件供Ollama或llama.cpp使用，分享之前请先阅读基础模型的许可证。"
        }
      ]
    }
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "고급 기술",
    "title": "로컬 LLM LoRA 파인튜닝 2026: Unsloth, TRL, MLX 가이드",
    "heroImage": "/images/fine-tuning-local-llms-lora-overview-hero-ko.webp",
    "seoTitle": "로컬 LLM LoRA 파인튜닝 2026: Unsloth, TRL, MLX",
    "intro": "LoRA(Low-Rank Adaptation)는 원래 가중치를 고정한 채 작은 어댑터 행렬만 학습해 모델을 파인튜닝하는 방법입니다. QLoRA는 기본 모델도 4비트로 불러옵니다. Unsloth 요구 사항 페이지에 따르면 8B 모델의 최소 VRAM은 QLoRA 6GB, 16비트 LoRA 22GB입니다. 이 가이드는 현재 도구 버전, Unsloth와 TRL 코드 예시, Apple Silicon용 MLX, Ollama용 GGUF 내보내기, RAG가 더 나은 경우를 다룹니다.",
    "metaDescription": "LoRA/QLoRA로 로컬 LLM을 파인튜닝합니다. Unsloth는 8B 최소 VRAM을 6GB로 안내합니다. Unsloth·TRL 코드, Mac MLX, GGUF 내보내기, LoRA와 RAG 비교.",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LoRA는 고정된 기본 가중치 위에 작은 어댑터 행렬을 학습하고, QLoRA는 4비트 기본 모델 위에서 같은 작업을 합니다.** Unsloth 요구 사항 페이지에 따르면 8B 모델의 최소 VRAM은 QLoRA 6GB, 16비트 LoRA 22GB입니다. 이 페이지는 Unsloth와 TRL로 학습하는 방법, Mac에서 MLX로 학습하는 방법, Ollama용 GGUF로 내보내는 방법, 파인튜닝과 RAG 중 선택하는 방법을 보여 줍니다.",
    "audience": "프로덕션 또는 기업 환경에서 로컬 LLM을 배포하는 엔지니어",
    "readTime": "13분 읽기",
    "educationalLevel": "Advanced",
    "primaryTerm": "LoRA 파인튜닝",
    "toc": [
      {
        "label": "핵심 요약",
        "anchor": "#key-takeaways"
      },
      {
        "label": "LoRA란 무엇입니까?",
        "anchor": "#what-is-lora"
      },
      {
        "label": "QLoRA란 무엇입니까?",
        "anchor": "#qlora"
      },
      {
        "label": "현재 도구 버전은 무엇입니까?",
        "anchor": "#tool-versions"
      },
      {
        "label": "파인튜닝 vs RAG 선택",
        "anchor": "#finetuning-vs-rag"
      },
      {
        "label": "훈련 데이터 준비",
        "anchor": "#training-data"
      },
      {
        "label": "LoRA 학습 설정",
        "anchor": "#training-setup"
      },
      {
        "label": "하이퍼파라미터 조정",
        "anchor": "#hyperparameters"
      },
      {
        "label": "평가 및 테스트",
        "anchor": "#evaluation"
      },
      {
        "label": "일반적인 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#faq"
      },
      {
        "label": "관련 자료",
        "anchor": "#related-reading"
      },
      {
        "label": "출처",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LoRA 파인튜닝은 고정된 기본 모델 위에 작은 어댑터 행렬을 학습하고 QLoRA는 4비트 기본 모델에서 이를 수행하므로, Unsloth 요구 사항 페이지 기준 8B 모델의 최소 VRAM은 6GB입니다."
          },
          {
            "type": "plain-terms",
            "text": "큰 모델의 모든 가중치를 다시 학습하려면 대부분의 PC가 갖춘 것보다 훨씬 많은 메모리가 필요합니다. LoRA는 원래 가중치를 그대로 두고 작은 추가 부분만 학습하며, QLoRA는 원래 모델도 4비트로 압축해 더 작은 GPU에 올립니다. 결과는 작은 어댑터 파일이며, 따로 보관하거나 모델에 병합할 수 있습니다."
          }
        ],
        "items": [
          "LoRA는 기본 가중치를 고정한 채 작은 어댑터 행렬을 학습합니다. LoRA 논문은 GPT-3 175B 전체 파인튜닝과 비교해 학습 가능한 파라미터가 최대 1만 분의 1, GPU 메모리가 3분의 1로 줄어든다고 보고합니다(Hu et al., 2021).",
          "Unsloth 기준 최소 VRAM: QLoRA는 3B 3.5GB, 8B 6GB, 14B 8.5GB, 70B 41GB이고 16비트 LoRA는 8GB, 22GB, 33GB, 164GB입니다. 실제 필요량은 배치 크기와 시퀀스 길이에 따라 늘어납니다.",
          "도구: Unsloth(NVIDIA, AMD·Intel·Apple Silicon은 각 가이드 참조), PEFT를 쓰는 Hugging Face TRL, Axolotl(YAML 설정), MLX-LM(Apple Silicon).",
          "Unsloth 가이드가 권하는 r=16, 학습률 2e-4, 1~3 에폭으로 시작한 뒤 따로 떼어 둔 예시로 평가하십시오.",
          "결과를 Ollama나 llama.cpp용 GGUF 파일로 내보내고, 무엇이든 공유하기 전에 기본 모델의 라이선스를 읽으십시오."
        ]
      },
      "whatIsLora": {
        "id": "what-is-lora",
        "title": "LoRA는 어떻게 작동합니까?",
        "content": [
          "**LoRA는 고정된 원래 가중치 옆에 학습 가능한 작은 어댑터 행렬을 추가합니다.** 학습 중에는 어댑터만 갱신됩니다.",
          "학습 가능한 파라미터 수는 랭크 r과 어댑터를 적용하는 층에 따라 달라집니다. LoRA 논문은 Adam으로 GPT-3 175B를 전체 파인튜닝할 때와 비교해 학습 가능한 파라미터가 최대 1만 분의 1, GPU 메모리가 3분의 1로 줄어든다고 보고합니다([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).",
          "학습 후에는 어댑터를 따로 보관하거나(Unsloth 가이드는 약 100MB의 작은 파일이라고 설명), 기본 가중치에 병합해 독립된 모델로 만들 수 있습니다.",
          "LoRA는 주로 동작, 어조, 출력 형식을 바꾸는 데 쓰입니다. 자주 바뀌는 사실에는 검색 증강 생성(RAG)이 대체로 더 적합합니다."
        ]
      },
      "qloraSection": {
        "id": "qlora",
        "title": "QLoRA(4비트 양자화 LoRA)란 무엇입니까?",
        "content": [
          "**QLoRA는 고정된 기본 모델을 4비트로 불러오고 그 위에서 LoRA 어댑터를 학습합니다.** QLoRA 논문은 16비트 파인튜닝과 같은 작업 성능을 유지하면서 65B 모델을 48GB GPU 한 장에서 파인튜닝했다고 보고합니다([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).",
          "표는 [Unsloth가 문서화한](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) 모델 크기별 최소 VRAM입니다. Unsloth는 일부 모델은 더 필요하며, 메모리 부족 오류는 배치 크기가 너무 클 때 자주 발생한다고 안내합니다.",
          "**Unsloth에서는 `load_in_4bit=True`가 QLoRA, `load_in_16bit=True`가 16비트 LoRA를 선택합니다.** 한 번에 하나의 학습 방식만 켤 수 있습니다.",
          "이 값은 공급업체 문서의 최솟값이며 PromptQuorum의 측정값이 아닙니다."
        ],
        "rows": [
          {
            "모델 크기": "3B",
            "QLoRA(4비트)": "3.5 GB",
            "LoRA(16비트)": "8 GB"
          },
          {
            "모델 크기": "8B",
            "QLoRA(4비트)": "6 GB",
            "LoRA(16비트)": "22 GB"
          },
          {
            "모델 크기": "14B",
            "QLoRA(4비트)": "8.5 GB",
            "LoRA(16비트)": "33 GB"
          },
          {
            "모델 크기": "70B",
            "QLoRA(4비트)": "41 GB",
            "LoRA(16비트)": "164 GB"
          }
        ],
        "columns": [
          "모델 크기",
          "QLoRA(4비트)",
          "LoRA(16비트)"
        ]
      },
      "toolVersions": {
        "id": "tool-versions",
        "title": "현재 도구 버전은 무엇입니까?",
        "content": "이 페이지를 업데이트한 시점의 PyPI와 GitHub 릴리스 페이지 기준 최신 버전입니다. 모두 최근 3개월 이내에 릴리스가 있었습니다. Unsloth의 GitHub 릴리스는 별도의 베타 태그를 쓰므로 표에는 PyPI 버전을 적었습니다.",
        "rows": [
          {
            "도구": "Unsloth",
            "용도": "LoRA/QLoRA 학습",
            "버전": "2026.12.7",
            "릴리스일": "2026-12-11"
          },
          {
            "도구": "TRL",
            "용도": "SFTTrainer",
            "버전": "1.20.0",
            "릴리스일": "2026-12-09"
          },
          {
            "도구": "PEFT",
            "용도": "LoRA 어댑터",
            "버전": "0.22.0",
            "릴리스일": "2026-11-19"
          },
          {
            "도구": "Axolotl",
            "용도": "YAML 기반 학습",
            "버전": "0.21.1",
            "릴리스일": "2026-10-27"
          },
          {
            "도구": "MLX-LM",
            "용도": "Apple Silicon 학습",
            "버전": "0.32.2",
            "릴리스일": "2026-10-16"
          },
          {
            "도구": "llama.cpp",
            "용도": "GGUF 변환",
            "버전": "b13171",
            "릴리스일": "2026-12-11"
          },
          {
            "도구": "Ollama",
            "용도": "결과 실행",
            "버전": "0.40.22",
            "릴리스일": "2026-12-05"
          }
        ],
        "columns": [
          "도구",
          "용도",
          "버전",
          "릴리스일"
        ]
      },
      "finetuningVsRag": {
        "id": "finetuning-vs-rag",
        "title": "파인튜닝을 해야 합니까, RAG를 사용해야 합니까?",
        "content": [
          "의사결정 매트릭스:",
          "LoRA 파인튜닝에 투자하기 전에 먼저 더 나은 프롬프팅으로 문제를 해결할 수 없는지 확인하십시오 — 프롬프트 엔지니어링은 더 빠르고, 되돌릴 수 있으며, 모델에 구애받지 않습니다. 전체 의사결정 프레임워크는 [프롬프트 엔지니어링 vs 파인튜닝: 결정 방법](https://www.promptquorum.com/prompt-engineering/prompt-engineering-vs-fine-tuning)을 참조하십시오.",
          "파인튜닝은 오프라인에서 코딩 워크플로를 생산적으로 유지하는 방법 중 하나입니다. 모델, IDE, 패키지 캐시, 문서 미러 등 더 넓은 오프라인 설정에 대해서는 [인터넷 없이 로컬 코딩 LLM](/ko/power-local-llm/local-coding-llm-without-internet)을 참조하십시오."
        ],
        "rows": [
          {
            "Criteria": "문서 변경 빈도",
            "Fine-Tuning": "연 1회 이하",
            "RAG": "주 1회 이상"
          },
          {
            "Criteria": "지식 요구 사항",
            "Fine-Tuning": "모델이 깊은 이해 필요",
            "RAG": "검색으로 충분"
          },
          {
            "Criteria": "훈련 데이터 가용성",
            "Fine-Tuning": "목표 출력의 깨끗한 예시",
            "RAG": "어떤 문서든 가능"
          },
          {
            "Criteria": "비용(장기)",
            "Fine-Tuning": "업데이트마다 학습 1회",
            "RAG": "임베딩과 검색 유지 관리"
          },
          {
            "Criteria": "지연 시간",
            "Fine-Tuning": "빠름(검색 없음)",
            "RAG": "느림(검색 + LLM)"
          },
          {
            "Criteria": "최적 용도",
            "Fine-Tuning": "코드, 창작, 도메인 스타일",
            "RAG": "지식 베이스, Q&A"
          }
        ],
        "columns": [
          "Criteria",
          "Fine-Tuning",
          "RAG"
        ]
      },
      "trainingData": {
        "id": "training-data",
        "title": "훈련 데이터를 어떻게 준비합니까?",
        "content": [
          "**학습 데이터의 품질이 결과를 좌우합니다.** 잡음이 많거나 일관성 없는 예시는 모델에 잡음이 섞인 동작을 가르칩니다.",
          "**규모:** 보편적인 최솟값은 없습니다. 깨끗한 예시 수백 개로 시작해 학습하고, 따로 떼어 둔 예시로 평가한 뒤 모델이 틀리는 부분에 데이터를 추가하십시오.",
          "**형식:** 한 줄에 대화 하나인 `messages` 형식의 JSONL입니다. TRL은 대화형 데이터로 이 형식을 받습니다([TRL 데이터 형식](https://huggingface.co/docs/trl/dataset_formats)).",
          "모델이 보지 못한 데이터로 평가할 수 있도록 일부 예시는 학습에서 제외해 두십시오."
        ],
        "codeBlock": "{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 1>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 1>\"}]}\n{\"messages\": [{\"role\": \"user\", \"content\": \"Summarize: <input text 2>\"}, {\"role\": \"assistant\", \"content\": \"<ideal summary 2>\"}]}",
        "codeLanguage": "json"
      },
      "trainingSetup": {
        "id": "training-setup",
        "title": "Unsloth를 사용한 파인튜닝 설정",
        "content": [
          "`pip install unsloth`로 설치합니다(또는 Unsloth README에 따라 `uv pip install unsloth --torch-backend=auto`). Unsloth는 최대 2배 빠르고 VRAM을 70% 적게 쓴다고 밝힙니다([Unsloth README](https://github.com/unslothai/unsloth)). PromptQuorum은 이를 벤치마크하지 않았습니다.",
          "코드는 현재 TRL API(`SFTConfig`, `processing_class`, `max_length`)와 Unsloth 가이드의 LoRA 설정을 사용합니다. PromptQuorum은 GPU에서 실행해 보지 않았으므로 인자가 거부되면 Unsloth의 최신 노트북과 비교하십시오. 오래된 튜토리얼은 `SFTTrainer`에 `tokenizer=`나 `max_seq_length`를 전달하지만, 현재 TRL은 `processing_class=`와 `SFTConfig(max_length=...)`를 사용합니다.",
          "`SFTConfig`는 fp16을 지정하지 않으면 bf16을 기본으로 켭니다. bfloat16을 지원하지 않는 GPU에서는 `fp16=True, bf16=False`를 전달하십시오. 마지막 줄은 Ollama용 Q4_K_M GGUF 파일을 내보냅니다."
        ],
        "codeBlock": "from unsloth import FastLanguageModel  # import before trl\nfrom datasets import load_dataset\nfrom trl import SFTConfig, SFTTrainer\n\n# QLoRA: load the base model in 4-bit\nmodel, tokenizer = FastLanguageModel.from_pretrained(\n    model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\",\n    max_seq_length=2048,\n    load_in_4bit=True,\n)\n\n# Attach LoRA adapters (settings from Unsloth's LoRA guide)\nmodel = FastLanguageModel.get_peft_model(\n    model,\n    r=16,\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"],\n    lora_alpha=16,\n    lora_dropout=0,\n    bias=\"none\",\n    use_gradient_checkpointing=\"unsloth\",\n    random_state=3407,\n)\n\n# training.jsonl: one {\"messages\": [...]} conversation per line\ndataset = load_dataset(\"json\", data_files=\"training.jsonl\", split=\"train\")\n\ntrainer = SFTTrainer(\n    model=model,\n    processing_class=tokenizer,\n    train_dataset=dataset,\n    args=SFTConfig(\n        output_dir=\"outputs\",\n        max_length=2048,\n        per_device_train_batch_size=2,\n        gradient_accumulation_steps=8,\n        num_train_epochs=3,\n        learning_rate=2e-4,\n        logging_steps=10,\n        optim=\"adamw_8bit\",\n        seed=3407,\n    ),\n)\ntrainer.train()\n\n# Save the adapter, then export a Q4_K_M GGUF file for Ollama / llama.cpp\nmodel.save_pretrained(\"lora_adapter\")\ntokenizer.save_pretrained(\"lora_adapter\")\nmodel.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\")",
        "codeLanguage": "python"
      },
      "hyperparameters": {
        "id": "hyperparameters",
        "title": "LoRA 파인튜닝의 주요 하이퍼파라미터",
        "rows": [
          {
            "Hyperparameter": "learning_rate",
            "Recommended Value": "2e-4",
            "Typical Range": "1e-4 – 2e-4",
            "Effect": "낮을수록 안정적이지만 학습이 느림"
          },
          {
            "Hyperparameter": "r (lora_r)",
            "Recommended Value": "16",
            "Typical Range": "8 – 128",
            "Effect": "높을수록 용량이 커지고 메모리를 더 씀"
          },
          {
            "Hyperparameter": "lora_alpha",
            "Recommended Value": "16",
            "Typical Range": "r – 2×r",
            "Effect": "Unsloth는 alpha를 r 또는 r의 2배로 권장"
          },
          {
            "Hyperparameter": "lora_dropout",
            "Recommended Value": "0",
            "Typical Range": "0 – 0.1",
            "Effect": "0이 최적화된 설정"
          },
          {
            "Hyperparameter": "num_train_epochs",
            "Recommended Value": "1–3",
            "Typical Range": "—",
            "Effect": "에폭이 많을수록 과적합 위험이 커짐"
          },
          {
            "Hyperparameter": "batch × accumulation",
            "Recommended Value": "2 × 8",
            "Typical Range": "유효 16",
            "Effect": "메모리가 부족하면 배치 크기를 낮춤"
          }
        ],
        "columns": [
          "Hyperparameter",
          "Recommended Value",
          "Typical Range",
          "Effect"
        ]
      },
      "evaluation": {
        "id": "evaluation",
        "title": "파인튜닝된 모델을 어떻게 평가합니까?",
        "content": [
          "**학습 손실:** 에포크가 진행될수록 감소해야 합니다. 평탄하면 학습률이 너무 낮을 수 있습니다.",
          "**검증 손실:** 감소해야 하지만 학습 손실보다 높게 유지되는 것이 정상입니다. 증가하면 과적합입니다.",
          "**수동 테스트:** 파인튜닝된 모델을 테스트 예제로 실행하고 출력을 기대 결과와 비교하십시오.",
          "**벤치마크 작업:** 표준 벤치마크(MMLU, HumanEval)를 사용하여 개선도를 측정하십시오."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "가장 일반적인 파인튜닝 실수는 무엇입니까?",
        "items": [
          "**데이터가 너무 적거나 일관성이 없음.** 같은 예시를 반복하지 말고 모델이 틀리는 부분에 깨끗한 예시를 추가하십시오.",
          "**에폭이 너무 많음.** Unsloth 가이드에 따르면 대부분의 지시 데이터셋에서 3 에폭을 넘기면 효과가 줄고 과적합 위험이 커집니다.",
          "**따로 떼어 둔 평가 세트가 없음.** 학습 데이터로 잰 정확도는 새로운 입력에 대해 아무것도 알려 주지 않습니다.",
          "**오래된 API 코드를 그대로 복사함.** 오래된 튜토리얼은 `SFTTrainer`에 `tokenizer=`나 `max_seq_length`를 전달하지만, 현재 TRL은 `processing_class=`와 `SFTConfig(max_length=...)`를 사용합니다. 먼저 버전 표를 확인하십시오.",
          "**체크포인트를 저장하지 않음.** `SFTConfig`에 `output_dir`와 `save_steps`를 설정해 충돌로 몇 시간의 학습을 잃지 않도록 하십시오."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "LoRA 파인튜닝에 관한 자주 묻는 질문",
        "faqs": [
          {
            "q": "학습 데이터는 얼마나 필요합니까?",
            "a": "보편적인 최솟값은 없습니다. 깨끗한 예시 수백 개로 시작해 따로 떼어 둔 예시로 평가하고, 모델이 틀리는 부분에 데이터를 추가하십시오. 양보다 품질이 중요합니다."
          },
          {
            "q": "노트북에서 파인튜닝할 수 있습니까?",
            "a": "지원되는 GPU 또는 Apple Silicon이 있어야 합니다. Unsloth는 컴퓨트 capability 7.0 이상의 NVIDIA GPU, 각 가이드를 통한 AMD와 Intel, MLX를 통한 Apple Silicon을 안내합니다. CPU 전용 모드는 GGUF 모델과의 채팅용이며 학습은 포함하지 않습니다. 8B 모델의 QLoRA 최소 VRAM은 6GB입니다."
          },
          {
            "q": "LoRA 어댑터를 기본 모델에 병합하려면 어떻게 합니까?",
            "a": "PEFT에서는 `model = model.merge_and_unload()`를 실행한 뒤 모델을 저장합니다. Unsloth에서는 `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`를 사용합니다. 병합된 모델은 어댑터 크기가 아니라 기본 모델과 같은 크기입니다."
          },
          {
            "q": "여러 LoRA 어댑터를 결합할 수 있습니까?",
            "a": "PEFT는 여러 어댑터를 불러와 `add_weighted_adapter` 등으로 결합할 수 있습니다. 결과는 어댑터와 방법에 따라 달라지므로 사용하기 전에 결합 결과를 평가하십시오."
          },
          {
            "q": "파인튜닝한 모델이 RAG보다 낫습니까?",
            "a": "작업에 따라 다릅니다. 파인튜닝은 동작, 어조, 출력 형식을 바꾸고, RAG는 질의 시점에 사용자의 문서에서 최신 사실을 제공합니다. 둘을 함께 쓰는 구성도 많습니다. 자신의 예시로 둘 다 시험해 보십시오."
          },
          {
            "q": "LoRA와 QLoRA의 차이는 무엇입니까?",
            "a": "LoRA는 기본 모델을 16비트로 유지하고 QLoRA는 4비트로 불러옵니다. Unsloth에 따르면 8B 모델의 최소 VRAM은 QLoRA 6GB, 16비트 LoRA 22GB입니다. QLoRA 논문은 실험에서 16비트 파인튜닝과 같은 작업 성능을 유지했다고 보고합니다. Unsloth에서는 `load_in_4bit=True`가 QLoRA를 선택합니다."
          },
          {
            "q": "LoRA로 파인튜닝한 모델을 Ollama에서 어떻게 사용합니까?",
            "a": "위 코드는 `save_pretrained_gguf`로 GGUF 파일(Q4_K_M)을 만듭니다. `FROM ./gguf_model/<파일>.gguf` 한 줄이 든 Modelfile을 만들고(Unsloth가 쓴 파일 이름을 사용), `ollama create my-model -f Modelfile`을 실행한 다음 `ollama run my-model`을 실행합니다. Ollama는 가져올 때 GGUF를 양자화하지 않으므로 먼저 양자화하십시오. TRL과 PEFT로 학습했다면 어댑터를 병합하고 llama.cpp로 변환합니다: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16`(Ollama 가져오기 문서, Unsloth GGUF 가이드). 이후 프롬프트로 채팅 템플릿이 제대로 동작하는지 확인하십시오."
          },
          {
            "q": "일반 소비자용 하드웨어에서 70B 모델을 LoRA로 파인튜닝할 수 있습니까?",
            "a": "Unsloth는 70B QLoRA의 최소 VRAM을 41GB, 16비트 LoRA를 164GB로 안내하므로 현실적인 출발점은 48GB 이상의 GPU 한 장입니다. QLoRA 논문은 65B 모델을 48GB GPU 한 장에서 파인튜닝했습니다. 24GB 카드 두 장이 되는지는 프레임워크의 멀티 GPU 지원에 달려 있으니 먼저 문서를 확인하십시오."
          },
          {
            "q": "LoRA란 무엇이며 어떻게 동작합니까?",
            "a": "LoRA(Low-Rank Adaptation)는 기본 모델을 고정하고 선택한 층에 추가한 작은 저랭크 행렬을 학습합니다. 논문은 GPT-3 175B 전체 파인튜닝과 비교해 학습 가능한 파라미터가 최대 1만 분의 1, GPU 메모리가 3분의 1로 줄어든다고 보고합니다."
          },
          {
            "q": "LoRA 파인튜닝에는 어떤 도구를 써야 합니까?",
            "a": "하드웨어와 작업 방식에 따라 다릅니다. Unsloth는 낮은 VRAM을 겨냥하며 최대 2배 빠르고 VRAM을 70% 적게 쓴다고 밝힙니다(자체 수치). TRL과 PEFT는 Hugging Face의 라이브러리 조합입니다. Axolotl은 YAML 설정으로 학습을 제어합니다. Apple Silicon에서는 MLX-LM이 `mlx_lm.lora --model <model> --train --data <dir> --iters 600`으로 학습하고 `mlx_lm.fuse --model <model>`로 병합합니다. 데이터 디렉터리에는 `train.jsonl`이 필요하며, 양자화된 모델을 지정하면 QLoRA가 됩니다."
          },
          {
            "q": "LoRA 어댑터 가중치는 어떤 파일 형식을 씁니까?",
            "a": "PEFT는 `adapter_model.safetensors`와 `adapter_config.json`을 저장합니다. 크기는 랭크와 적용한 층에 따라 달라지며, Unsloth 가이드는 자사 어댑터를 약 100MB로 설명합니다."
          },
          {
            "q": "LoRA로 파인튜닝한 모델을 배포할 수 있습니까?",
            "a": "어댑터 가중치만 따로 공유할 수 있지만, 사용자에게는 기본 모델이 필요하고 두 라이선스가 모두 적용됩니다. 먼저 기본 모델의 라이선스를 읽으십시오. Llama 모델은 조건이 붙은 Meta의 자체 커뮤니티 라이선스를 쓰며 다른 모델 계열은 다릅니다. Unsloth는 핵심 패키지는 Apache 2.0이고 Unsloth Studio UI 같은 일부 선택 구성 요소는 AGPL-3.0이라고 밝히므로, 사용하는 각 구성 요소의 라이선스를 확인하십시오."
          },
          {
            "q": "LoRA 파인튜닝에는 시간이 얼마나 걸립니까?",
            "a": "모델 크기, 데이터셋 크기, 시퀀스 길이, GPU에 따라 달라 하나의 수치로 말할 수 없습니다. Unsloth 가이드는 빠른 확인용으로 `max_steps = 60`을 사용합니다. 그 시간을 재고 데이터셋과 에폭 수에 맞춰 환산하십시오."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 자료",
        "items": [
          "[로컬 RAG 2026](/ko/local-llms/local-rag-2026) -- 파인튜닝과 RAG를 결합하십시오.",
          "[프롬프트 엔지니어링 가이드](/prompt-engineering) -- 파인튜닝된 모델을 위한 프롬프트를 최적화하십시오.",
          "[커스텀 로컬 모델 만들기](/ko/local-llms/create-custom-local-models) -- 모델을 처음부터 구축하십시오.",
          "[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) -- Q4_K_M 및 GGUF 형식이 파인튜닝된 모델과 어떻게 작동하는지 알아보십시오.",
          "[로컬 모델을 위한 프롬프트 엔지니어링](/ko/local-llms/prompt-engineering-for-local-models) -- 정확도 기준선을 확립하기 위해 파인튜닝 전에 프롬프트를 최적화하십시오.",
          "[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) -- 모든 모델 크기에서 LoRA 학습을 위한 GPU VRAM 요구 사항."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "Hu, E. et al. (2021). \"LoRA: Low-Rank Adaptation of Large Language Models.\" [arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685) — 최초의 LoRA 논문(GPT-3 175B에서 학습 가능 파라미터 최대 1만 분의 1, GPU 메모리 3분의 1).",
          "Dettmers, T. et al. (2023). \"QLoRA: Efficient Finetuning of Quantized LLMs.\" [arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314) — QLoRA 논문(48GB GPU 한 장에서 65B 모델).",
          "Unsloth. \"Unsloth requirements.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/beginner-start-here/unsloth-requirements) — 모델 크기별 최소 VRAM, 지원 GPU와 운영체제.",
          "Unsloth. \"LoRA hyperparameters guide.\" [unsloth.ai/docs](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide) — r, alpha, 학습률, 에폭, 배치 크기 권장값.",
          "Hugging Face. \"TRL: SFT Trainer.\" [huggingface.co/docs/trl](https://huggingface.co/docs/trl/sft_trainer) — SFTTrainer, SFTConfig, 데이터 형식.",
          "Apple. \"mlx-lm: LoRA, QLoRA and full fine-tuning.\" [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md) — Apple Silicon에서의 LoRA 학습, 병합, 데이터 형식.",
          "Unsloth. \"Saving to GGUF.\" [unsloth.ai/docs](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf) — GGUF 내보내기(save_pretrained_gguf)와 llama.cpp 변환.",
          "Ollama. \"Importing a model.\" [docs.ollama.com/import](https://docs.ollama.com/import) — GGUF 및 safetensors 모델을 Ollama로 가져오기."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "로컬 LLM LoRA 파인튜닝 2026: Unsloth, TRL, MLX 가이드",
      "description": "LoRA/QLoRA로 로컬 LLM을 파인튜닝합니다. Unsloth는 8B 최소 VRAM을 6GB로 안내합니다. Unsloth·TRL 코드, Mac MLX, GGUF 내보내기, LoRA와 RAG 비교.",
      "url": "https://www.promptquorum.com/ko/local-llms/fine-tuning-local-llms-lora",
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
      "about": [
        {
          "@type": "Thing",
          "name": "LoRA fine-tuning"
        },
        {
          "@type": "Thing",
          "name": "QLoRA 4-bit"
        },
        {
          "@type": "Thing",
          "name": "Low-Rank Adaptation"
        },
        {
          "@type": "Thing",
          "name": "Unsloth training"
        },
        {
          "@type": "Thing",
          "name": "LoRA vs RAG"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Unsloth를 사용해 LoRA로 로컬 LLM을 파인튜닝하는 방법",
      "description": "LoRA 파인튜닝은 고정된 기본 모델 위에 작은 어댑터 행렬을 학습하고 QLoRA는 4비트 기본 모델에서 이를 수행하므로, Unsloth 요구 사항 페이지 기준 8B 모델의 최소 VRAM은 6GB입니다.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Unsloth와 종속성 설치",
          "text": "pip install unsloth"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "LoRA 설정으로 베이스 모델 로드",
          "text": "FastLanguageModel.from_pretrained(model_name=\"unsloth/Llama-3.1-8B-Instruct-bnb-4bit\", max_seq_length=2048, load_in_4bit=True); FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "JSONL로 학습 예시 준비",
          "text": "training.jsonl: one {\"messages\": [...]} conversation per line"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "SFTTrainer로 3 에포크 학습",
          "text": "SFTTrainer(model=model, processing_class=tokenizer, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))"
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "어댑터를 병합하고 Ollama용 GGUF로 내보내기",
          "text": "model.save_pretrained_gguf(\"gguf_model\", tokenizer, quantization_method=\"q4_k_m\"); ollama create my-model -f Modelfile"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "학습 데이터는 얼마나 필요합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "보편적인 최솟값은 없습니다. 깨끗한 예시 수백 개로 시작해 따로 떼어 둔 예시로 평가하고, 모델이 틀리는 부분에 데이터를 추가하십시오. 양보다 품질이 중요합니다."
          }
        },
        {
          "@type": "Question",
          "name": "노트북에서 파인튜닝할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "지원되는 GPU 또는 Apple Silicon이 있어야 합니다. Unsloth는 컴퓨트 capability 7.0 이상의 NVIDIA GPU, 각 가이드를 통한 AMD와 Intel, MLX를 통한 Apple Silicon을 안내합니다. CPU 전용 모드는 GGUF 모델과의 채팅용이며 학습은 포함하지 않습니다. 8B 모델의 QLoRA 최소 VRAM은 6GB입니다."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA 어댑터를 기본 모델에 병합하려면 어떻게 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT에서는 `model = model.merge_and_unload()`를 실행한 뒤 모델을 저장합니다. Unsloth에서는 `model.save_pretrained_merged(\"merged_model\", tokenizer, save_method=\"merged_16bit\")`를 사용합니다. 병합된 모델은 어댑터 크기가 아니라 기본 모델과 같은 크기입니다."
          }
        },
        {
          "@type": "Question",
          "name": "여러 LoRA 어댑터를 결합할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT는 여러 어댑터를 불러와 `add_weighted_adapter` 등으로 결합할 수 있습니다. 결과는 어댑터와 방법에 따라 달라지므로 사용하기 전에 결합 결과를 평가하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "파인튜닝한 모델이 RAG보다 낫습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "작업에 따라 다릅니다. 파인튜닝은 동작, 어조, 출력 형식을 바꾸고, RAG는 질의 시점에 사용자의 문서에서 최신 사실을 제공합니다. 둘을 함께 쓰는 구성도 많습니다. 자신의 예시로 둘 다 시험해 보십시오."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA와 QLoRA의 차이는 무엇입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA는 기본 모델을 16비트로 유지하고 QLoRA는 4비트로 불러옵니다. Unsloth에 따르면 8B 모델의 최소 VRAM은 QLoRA 6GB, 16비트 LoRA 22GB입니다. QLoRA 논문은 실험에서 16비트 파인튜닝과 같은 작업 성능을 유지했다고 보고합니다. Unsloth에서는 `load_in_4bit=True`가 QLoRA를 선택합니다."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA로 파인튜닝한 모델을 Ollama에서 어떻게 사용합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "위 코드는 `save_pretrained_gguf`로 GGUF 파일(Q4_K_M)을 만듭니다. `FROM ./gguf_model/<파일>.gguf` 한 줄이 든 Modelfile을 만들고(Unsloth가 쓴 파일 이름을 사용), `ollama create my-model -f Modelfile`을 실행한 다음 `ollama run my-model`을 실행합니다. Ollama는 가져올 때 GGUF를 양자화하지 않으므로 먼저 양자화하십시오. TRL과 PEFT로 학습했다면 어댑터를 병합하고 llama.cpp로 변환합니다: `python llama.cpp/convert_hf_to_gguf.py <merged_dir> --outfile model-F16.gguf --outtype f16`(Ollama 가져오기 문서, Unsloth GGUF 가이드). 이후 프롬프트로 채팅 템플릿이 제대로 동작하는지 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "일반 소비자용 하드웨어에서 70B 모델을 LoRA로 파인튜닝할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unsloth는 70B QLoRA의 최소 VRAM을 41GB, 16비트 LoRA를 164GB로 안내하므로 현실적인 출발점은 48GB 이상의 GPU 한 장입니다. QLoRA 논문은 65B 모델을 48GB GPU 한 장에서 파인튜닝했습니다. 24GB 카드 두 장이 되는지는 프레임워크의 멀티 GPU 지원에 달려 있으니 먼저 문서를 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA란 무엇이며 어떻게 동작합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LoRA(Low-Rank Adaptation)는 기본 모델을 고정하고 선택한 층에 추가한 작은 저랭크 행렬을 학습합니다. 논문은 GPT-3 175B 전체 파인튜닝과 비교해 학습 가능한 파라미터가 최대 1만 분의 1, GPU 메모리가 3분의 1로 줄어든다고 보고합니다."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA 파인튜닝에는 어떤 도구를 써야 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "하드웨어와 작업 방식에 따라 다릅니다. Unsloth는 낮은 VRAM을 겨냥하며 최대 2배 빠르고 VRAM을 70% 적게 쓴다고 밝힙니다(자체 수치). TRL과 PEFT는 Hugging Face의 라이브러리 조합입니다. Axolotl은 YAML 설정으로 학습을 제어합니다. Apple Silicon에서는 MLX-LM이 `mlx_lm.lora --model <model> --train --data <dir> --iters 600`으로 학습하고 `mlx_lm.fuse --model <model>`로 병합합니다. 데이터 디렉터리에는 `train.jsonl`이 필요하며, 양자화된 모델을 지정하면 QLoRA가 됩니다."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA 어댑터 가중치는 어떤 파일 형식을 씁니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PEFT는 `adapter_model.safetensors`와 `adapter_config.json`을 저장합니다. 크기는 랭크와 적용한 층에 따라 달라지며, Unsloth 가이드는 자사 어댑터를 약 100MB로 설명합니다."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA로 파인튜닝한 모델을 배포할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "어댑터 가중치만 따로 공유할 수 있지만, 사용자에게는 기본 모델이 필요하고 두 라이선스가 모두 적용됩니다. 먼저 기본 모델의 라이선스를 읽으십시오. Llama 모델은 조건이 붙은 Meta의 자체 커뮤니티 라이선스를 쓰며 다른 모델 계열은 다릅니다. Unsloth는 핵심 패키지는 Apache 2.0이고 Unsloth Studio UI 같은 일부 선택 구성 요소는 AGPL-3.0이라고 밝히므로, 사용하는 각 구성 요소의 라이선스를 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "LoRA 파인튜닝에는 시간이 얼마나 걸립니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "모델 크기, 데이터셋 크기, 시퀀스 길이, GPU에 따라 달라 하나의 수치로 말할 수 없습니다. Unsloth 가이드는 빠른 확인용으로 `max_steps = 60`을 사용합니다. 그 시간을 재고 데이터셋과 에폭 수에 맞춰 환산하십시오."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "LoRA 파인튜닝 워크플로우",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "훈련 데이터 준비",
          "description": "학습 데이터의 품질이 결과를 좌우합니다. 잡음이 많거나 일관성 없는 예시는 모델에 잡음이 섞인 동작을 가르칩니다."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "unsloth 또는 HuggingFace TRL로 파인튜닝",
          "description": "Unsloth 기준 최소 VRAM: QLoRA는 3B 3.5GB, 8B 6GB, 14B 8.5GB, 70B 41GB이고 16비트 LoRA는 8GB, 22GB, 33GB, 164GB입니다. 실제 필요량은 배치 크기와 시퀀스 길이에 따라 늘어납니다."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "어댑터 병합 및 배포",
          "description": "결과를 Ollama나 llama.cpp용 GGUF 파일로 내보내고, 무엇이든 공유하기 전에 기본 모델의 라이선스를 읽으십시오."
        }
      ]
    }
  }
};
