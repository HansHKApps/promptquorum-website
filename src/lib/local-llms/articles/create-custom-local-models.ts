import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-01',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-en.webp',
    title: 'Create Custom Local LLMs 2026: Fine-Tune, Convert to GGUF, Run in Ollama',
    seoTitle: 'Custom Local LLMs 2026: Fine-Tune, GGUF, Ollama Modelfile',
    intro: 'A custom local LLM comes from one of three things: a Modelfile that changes how an existing model behaves, fine-tuning that changes its weights, or pre-training that builds a new model from scratch. This guide covers the practical path: fine-tune with LoRA, merge, convert to GGUF with llama.cpp, quantize, and run the result in [Ollama](https://ollama.com/) with a Modelfile.',
    metaDescription: 'Create a custom local LLM: fine-tune with LoRA, convert to GGUF with llama.cpp, quantize and run it in Ollama via a Modelfile. Commands from official docs.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'A custom local LLM comes from one of three things: a Modelfile that changes how an existing model behaves, fine-tuning that changes its weights, or pre-training that builds a new model from scratch. For most projects the practical path is LoRA fine-tuning, merging the adapter, converting to GGUF with llama.cpp, quantizing with llama-quantize, and running the file in Ollama through a Modelfile.',
    audience: 'Engineers building custom local LLMs for production or internal use',
    readTime: '12 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Customization Approaches',
        anchor: '#approaches',
      },
      {
        label: 'Fine-Tuning Path',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA vs Full Fine-Tuning',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'Convert to GGUF',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'Quantize the GGUF',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Write the Modelfile',
        anchor: '#write-modelfile',
      },
      {
        label: 'Create and Run',
        anchor: '#create-and-run',
      },
      {
        label: 'Import Safetensors',
        anchor: '#import-safetensors',
      },
      {
        label: 'Adapter Route',
        anchor: '#adapter-route',
      },
      {
        label: 'Modelfile Instructions',
        anchor: '#modelfile-reference',
      },
      {
        label: 'Parameter Defaults',
        anchor: '#parameter-defaults',
      },
      {
        label: 'Pre-Training Basics',
        anchor: '#pretraining-basics',
      },
      {
        label: 'Evaluation',
        anchor: '#evaluation',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Data and Licences',
        anchor: '#data-and-licences',
      },
      {
        label: 'Tool Versions',
        anchor: '#tool-versions',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A Modelfile packages an existing model with a system prompt, parameters and a template, fine-tuning with LoRA changes its weights, and pre-training builds a new model from scratch; for most projects the practical path is LoRA fine-tuning, GGUF conversion with llama.cpp, quantization with llama-quantize, and ollama create.',
          },
          {
            type: 'plain-terms',
            text: 'You do not need to train anything to get a custom Ollama model: a Modelfile can set a system prompt and parameters on a model you already have. Train only when the model must learn your data, style or output format. After training, the model has to be converted to GGUF and quantized before Ollama can run it as a single file.',
          },
        ],
        items: [
          '**Modelfile:** `ollama create` builds a named model from a `FROM` line plus optional `PARAMETER`, `TEMPLATE` and `SYSTEM` lines. It does not train the model.',
          '**Fine-tuning:** LoRA trains small adapter weights on your examples; Unsloth documents fine-tuning with as little as 3 GB VRAM using its notebooks.',
          '**Export:** `convert_hf_to_gguf.py` writes f32, f16, bf16 or q8_0 files; for Q4_K_M, run `llama-quantize` afterwards. Ollama does not quantize GGUF files during import.',
          '**Context:** set `num_ctx` explicitly. Ollama documents defaults of 4k below 24 GiB VRAM, 32k from 24 GiB and 256k from 48 GiB, while the Modelfile reference lists 2048.',
          '**Pre-training:** needs a very large corpus and a GPU cluster; try prompting, RAG and LoRA first.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'Customization Approaches: Modelfile, RAG, LoRA, Pre-Training',
        content: [
          'Start with the cheapest approach that can solve the problem. Each step down the table changes more of the system and needs more data and compute.',
        ],
        columns: [
          'Approach',
          'What changes',
          'Needs',
          'Best for',
        ],
        rows: [
          {
            Approach: 'Modelfile (SYSTEM, PARAMETER)',
            "What changes": 'Instructions and settings',
            Needs: 'A base model',
            "Best for": 'Tone, format, fixed rules',
          },
          {
            Approach: 'RAG',
            "What changes": 'Documents added to the prompt',
            Needs: 'Embedding model, search index',
            "Best for": 'Facts that change often',
          },
          {
            Approach: 'LoRA / QLoRA fine-tuning',
            "What changes": 'Small adapter weights',
            Needs: 'Labeled examples, one GPU',
            "Best for": 'Style, format, domain wording',
          },
          {
            Approach: 'Full fine-tuning',
            "What changes": 'All model weights',
            Needs: 'Much more GPU memory',
            "Best for": 'When LoRA falls short',
          },
          {
            Approach: 'Pre-training',
            "What changes": 'A new base model',
            Needs: 'Huge corpus, GPU cluster',
            "Best for": 'New base models',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'Fine-Tuning Path With LoRA',
        numberedItems: [
          'Collect examples in the format your model expects (input plus the answer you want), and clean them: data quality largely shapes the result.',
          'Choose an instruction-tuned base model whose licence allows your use, and note its exact name and chat template.',
          'Hold out about 20% of the examples as a test set (the split Unsloth suggests for testing).',
          'Train a LoRA adapter, for example with [Unsloth](https://unsloth.ai/), Axolotl or Hugging Face Transformers and PEFT. Unsloth lists a default learning rate of 2e-4 and recommends 1-3 epochs to limit overfitting.',
          'Evaluate the adapter on the held-out set and compare it with the unchanged base model on the same prompts.',
          'Merge the adapter into the base model and save 16-bit safetensors weights (for example with PEFT\'s `merge_and_unload()`), or use your framework\'s merged-save option.',
          'Convert the merged model to GGUF, quantize it, and import it into Ollama (next sections).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA vs Full Fine-Tuning',
        content: [
          'LoRA freezes the original weights and trains small low-rank matrices instead. The LoRA paper reports that, compared with fine-tuning GPT-3 175B with Adam, it reduces trainable parameters by 10,000 times and GPU memory by 3 times; savings for small models differ.',
          'QLoRA adds 4-bit quantization of the frozen base weights. Unsloth states that 4-bit quantization saves 75% memory and that its notebooks can fine-tune with just 3 GB VRAM.',
          'Full fine-tuning updates every weight and needs far more memory. Use it only if LoRA adapters trained on your data do not reach your target on a held-out test.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'Convert the Merged Model to GGUF',
        content: [
          'Run these commands in a shell. Preconditions: git, Python 3 and pip are installed, and a folder named merged-model next to where you run them holds the merged safetensors weights and tokenizer files.',
          '`convert_hf_to_gguf.py` accepts the `--outtype` values f32, f16, bf16, q8_0, tq1_0, tq2_0 and auto. It cannot write Q4_K_M, so convert to bf16 first and quantize in the next step.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'Quantize the GGUF With llama-quantize',
        content: [
          'Run these commands from the llama.cpp folder created in the previous step. Preconditions: CMake and a C++ compiler are installed.',
          'llama.cpp\'s quantize tool takes a high-precision GGUF such as F32 or BF16 and writes a smaller quantized file. Its README notes that quantization may cause some accuracy loss, so test the quantized file, not only the bf16 one.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Write the Modelfile',
        content: [
          'Save this text as a file named Modelfile in the folder that contains the .gguf files (the parent of the llama.cpp folder). It is Modelfile syntax, not a shell script.',
          '`FROM` accepts a model name, a .gguf path (absolute or relative to the Modelfile) or a safetensors directory. If answers look broken, add a `TEMPLATE` that matches the chat template used during training: Unsloth says poor or endless output on Ollama usually comes from an incorrect chat template.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Create and Run the Model in Ollama',
        content: [
          'Run these commands in a shell from the folder that contains the Modelfile. `cd ..` assumes you are still inside the llama.cpp folder from the previous steps.',
          'Ollama serves its API on 127.0.0.1 port 11434 by default. If you change `OLLAMA_HOST` to 0.0.0.0 to reach it from other machines, anyone who can reach that port can use the API: the Ollama FAQ describes no authentication, so restrict the port with a firewall or VPN.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'Import Safetensors Weights Directly',
        content: [
          'You can skip GGUF conversion for supported architectures: put a Modelfile with this single line in the directory that holds the safetensors weights (use `FROM .` there), then run `ollama create my-model` from that directory.',
          'The Ollama docs say the directory must contain weights for a supported architecture and list no further compatibility details, so check the Ollama import page for your model family.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'Adapter Route: ADAPTER and convert_lora_to_gguf.py',
        content: [
          'Ollama\'s Modelfile parser accepts an `ADAPTER` instruction, but the current Modelfile reference table does not list it and the import page does not describe adapter imports, so verify it against your Ollama version before relying on it. We did not test this route.',
          'llama.cpp ships `convert_lora_to_gguf.py` (converts a LoRA adapter to GGUF, with `--base` pointing to the base model) and `llama-export-lora` (applies adapters to a base model and exports the result). An adapter only works with the exact base model it was trained on.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Modelfile Instructions at a Glance',
        content: [
          'Instructions are not case sensitive and can appear in any order, according to the Ollama Modelfile reference. `FROM` is the only required one.',
        ],
        columns: [
          'Instruction',
          'What it does',
        ],
        rows: [
          {
            Instruction: 'FROM',
            "What it does": 'Base model, .gguf file or safetensors folder',
          },
          {
            Instruction: 'PARAMETER',
            "What it does": 'Sets a runtime parameter',
          },
          {
            Instruction: 'TEMPLATE',
            "What it does": 'Full prompt template (Go template syntax)',
          },
          {
            Instruction: 'SYSTEM',
            "What it does": 'System message used in the template',
          },
          {
            Instruction: 'ADAPTER',
            "What it does": 'LoRA adapter path (parser only, see above)',
          },
          {
            Instruction: 'LICENSE',
            "What it does": 'Licence text for the shared model',
          },
          {
            Instruction: 'MESSAGE',
            "What it does": 'Preset conversation history',
          },
          {
            Instruction: 'REQUIRES',
            "What it does": 'Minimum Ollama version',
          },
          {
            Instruction: 'CAPABILITY',
            "What it does": 'Declares an extra model capability',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'Parameter Defaults and the Context Length Conflict',
        content: [
          'The values below are the defaults listed in the Ollama Modelfile reference. Set any value you depend on explicitly.',
          'Context length is documented twice with different values. The Ollama context-length page gives defaults by VRAM: 4k below 24 GiB, 32k from 24 to 48 GiB and 256k from 48 GiB. The Modelfile reference lists `num_ctx` as 2048. Do not assume either: set `PARAMETER num_ctx` and check `ollama ps` after loading.',
        ],
        columns: [
          'Parameter',
          'Documented default',
        ],
        rows: [
          {
            Parameter: 'num_ctx',
            "Documented default": 'Depends on VRAM (see text); 2048 on the Modelfile page',
          },
          {
            Parameter: 'temperature',
            "Documented default": '0.8',
          },
          {
            Parameter: 'top_k',
            "Documented default": '40',
          },
          {
            Parameter: 'top_p',
            "Documented default": '0.9',
          },
          {
            Parameter: 'min_p',
            "Documented default": '0.0',
          },
          {
            Parameter: 'repeat_penalty',
            "Documented default": '1.0 (disabled)',
          },
          {
            Parameter: 'repeat_last_n',
            "Documented default": '64',
          },
          {
            Parameter: 'num_predict',
            "Documented default": '-1 (no limit)',
          },
          {
            Parameter: 'seed',
            "Documented default": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: 'Pre-Training: When It Is Justified',
        content: [
          'Pre-training learns a model from raw text and needs a very large corpus plus a GPU cluster. The Chinchilla paper studies how model size and training tokens should scale together for a given compute budget.',
          'Consider it only if you own a large corpus that existing models do not cover, LoRA fine-tuning tested on held-out data does not reach your target, and you can fund the compute. Otherwise start with prompting, a Modelfile, RAG or LoRA.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: 'Evaluate Before You Ship',
        content: [
          'Measure the file you will actually run, not only the training run.',
        ],
        items: [
          '**Held-out test set:** examples the model never saw in training (Unsloth suggests about 20%).',
          '**Task metrics:** accuracy, F1 or a checklist that matches your use case.',
          '**Base-model comparison:** run the same prompts on the unchanged base model.',
          '**Quantized file:** re-test after quantization, because llama.cpp notes it may cost accuracy.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Passing q4_k_m to the converter.** `convert_hf_to_gguf.py --outtype` does not accept it; convert to bf16 or q8_0, then run `llama-quantize`.',
          '**Expecting ollama create to quantize a GGUF.** The Ollama import page says it does not.',
          '**Wrong chat template.** A template that differs from training can produce gibberish or endless output.',
          '**Relying on the default context.** Defaults differ by source and VRAM; set `num_ctx` and check `ollama ps`.',
          '**Testing on training data.** Loss on training examples says little about new inputs.',
          '**Using an adapter with a different base model.** An adapter only matches the model it was trained on.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is a Modelfile the same as fine-tuning?',
            a: 'No. A Modelfile packages an existing model with a system prompt, parameters and optionally a template; it does not train anything. Fine-tuning changes weights through training, and the resulting model is then imported into Ollama through a Modelfile.',
          },
          {
            q: 'How do I import a GGUF or safetensors model into Ollama?',
            a: 'For a GGUF file, write a Modelfile with FROM /path/to/file.gguf and run ollama create my-model. For a safetensors directory of a supported architecture, use FROM with the directory path. Ollama does not quantize GGUF files during import, so quantize them first with llama.cpp\'s llama-quantize.',
          },
          {
            q: 'How many training examples do I need?',
            a: 'The Unsloth guide gives no fixed number: it says the quality and amount of data largely shape the result. Start with a small, clean set, hold out about 20% for testing, and add data where the test shows gaps.',
          },
          {
            q: 'What is the difference between LoRA and full fine-tuning?',
            a: 'LoRA freezes the base weights and trains small low-rank matrices. The LoRA paper reports 10,000 times fewer trainable parameters and 3 times less GPU memory than full fine-tuning of GPT-3 175B with Adam. Full fine-tuning updates all weights and needs far more memory.',
          },
          {
            q: 'Which context length will my custom model use?',
            a: 'The one you set. Ollama documents VRAM-based defaults of 4k below 24 GiB, 32k from 24 GiB and 256k from 48 GiB, while the Modelfile reference lists num_ctx as 2048. Add PARAMETER num_ctx to the Modelfile and confirm with ollama ps.',
          },
          {
            q: 'When is pre-training worth considering?',
            a: 'Only when you own a very large corpus that existing models do not cover, LoRA fine-tuning measured on held-out data does not reach your target, and you can fund a GPU cluster. For most projects, prompting, RAG or LoRA comes first.',
          },
          {
            q: 'Which framework should I use for fine-tuning?',
            a: 'Unsloth, Axolotl and Hugging Face Transformers with PEFT can all train LoRA adapters. Choose the one whose documentation and hardware support match your setup, and check the release dates in the tool versions table before you start.',
          },
          {
            q: 'Can I share or sell my custom model?',
            a: 'Check the licence of the base model first. The Qwen3-8B model card lists Apache 2.0; Meta\'s Llama models use Meta\'s own community licence, whose text sets conditions for redistributing derivatives. Read the licence text in the base model\'s repository and describe it accurately in the Modelfile LICENSE line.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: 'Training Data and Model Licences',
        content: [
          'This section is general information, not legal advice. Rules differ by country and by data type.',
        ],
        items: [
          '**Personal data:** examples that contain personal data are processed personal data under laws such as the GDPR, whose Article 5(1)(c) sets data minimisation. Remove or anonymise what the model does not need.',
          '**Licences:** the base model\'s licence text governs sharing a fine-tuned or quantized derivative; read it before you publish a model.',
          '**Sensitive fields:** ask your legal or compliance contact before training on health, finance or employee data.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: 'Tool Versions Referenced',
        content: [
          'Latest GitHub release tag and its date for each tool named in this guide.',
          'llama.cpp publishes build tags (b13171, 2026-12-11) alongside the GitHub \'Latest\' release v1.1.1 (2026-12-04); Unsloth\'s GitHub tag is a beta tag, its PyPI version is 2026.12.7.',
        ],
        columns: [
          'Tool',
          'Latest release',
          'Released',
        ],
        rows: [
          {
            Tool: '[Ollama](https://github.com/ollama/ollama/releases)',
            "Latest release": 'v0.40.22',
            Released: 'Dec 5, 2026',
          },
          {
            Tool: '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "Latest release": 'v1.1.1',
            Released: 'Dec 4, 2026',
          },
          {
            Tool: '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "Latest release": 'v0.1.933-beta',
            Released: 'Dec 11, 2026',
          },
          {
            Tool: '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "Latest release": 'v0.21.1',
            Released: 'Oct 27, 2026',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Fine-Tuning Local LLMs with LoRA](/local-llms/fine-tuning-local-llms-lora) -- Step-by-step LoRA training.',
          '[Best LLM Fine-Tuning Frameworks](/local-llms/best-llm-fine-tuning-framework-2026) -- Compare Unsloth, Axolotl and others.',
          '[Quantization for Local Models](/local-llms/llm-quantization-explained) -- What Q4_K_M and other formats mean.',
          '[Ollama Command Guide](/local-llms/ollama-command-guide) -- Every Ollama command in one place.',
          '[Best Local RAG Tools](/local-llms/best-local-rag-tools) -- Add documents without retraining.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) -- GPU, Apple Silicon and CPU requirements.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- Instructions, parameters, defaults and FROM forms.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- Safetensors and GGUF import; no quantization on GGUF import.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- Default context length by VRAM.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- Source showing the ADAPTER instruction is parsed.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- Converter arguments and --outtype values.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- llama-quantize usage and accuracy note.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- LoRA adapter to GGUF converter.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- Learning rate, epochs, 3 GB VRAM, 75% memory and 20% test split.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- GGUF export and chat-template caveats.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- Original LoRA paper (10,000x and 3x figures for GPT-3 175B).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- Scaling of model size and training tokens.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- Default bind address 127.0.0.1:11434 and OLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- Licence field lists Apache 2.0.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-es.webp',
    title: 'Crear LLM locales personalizados 2026: fine-tuning, GGUF y Ollama',
    seoTitle: 'LLM local personalizado 2026: fine-tuning, GGUF, Modelfile',
    intro: 'Un LLM local personalizado surge de una de tres vías: un Modelfile que cambia el comportamiento de un modelo existente, un fine-tuning que cambia sus pesos, o un preentrenamiento que construye un modelo nuevo desde cero. Esta guía cubre la vía práctica: ajustar con LoRA, fusionar, convertir a GGUF con llama.cpp, cuantizar y ejecutar el resultado en [Ollama](https://ollama.com/) con un Modelfile.',
    metaDescription: 'Crea un LLM local: fine-tuning con LoRA, conversión a GGUF con llama.cpp, cuantización y ejecución en Ollama con Modelfile. Comandos de la doc oficial.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'Un LLM local personalizado surge de una de tres vías: un Modelfile que cambia el comportamiento de un modelo existente, un fine-tuning que cambia sus pesos, o un preentrenamiento que construye un modelo nuevo desde cero. Para la mayoría de los proyectos, la vía práctica es el fine-tuning con LoRA, fusionar el adaptador, convertir a GGUF con llama.cpp, cuantizar con llama-quantize y ejecutar el archivo en Ollama mediante un Modelfile.',
    audience: 'Ingenieros que crean LLM locales personalizados para producción o uso interno',
    readTime: '12 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Enfoques de personalización',
        anchor: '#approaches',
      },
      {
        label: 'Ruta de fine-tuning',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA frente a fine-tuning completo',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'Convertir a GGUF',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'Cuantizar el GGUF',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Escribir el Modelfile',
        anchor: '#write-modelfile',
      },
      {
        label: 'Crear y ejecutar',
        anchor: '#create-and-run',
      },
      {
        label: 'Importar safetensors',
        anchor: '#import-safetensors',
      },
      {
        label: 'Vía del adaptador',
        anchor: '#adapter-route',
      },
      {
        label: 'Instrucciones del Modelfile',
        anchor: '#modelfile-reference',
      },
      {
        label: 'Valores por defecto',
        anchor: '#parameter-defaults',
      },
      {
        label: 'Bases del preentrenamiento',
        anchor: '#pretraining-basics',
      },
      {
        label: 'Evaluación',
        anchor: '#evaluation',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Datos y licencias',
        anchor: '#data-and-licences',
      },
      {
        label: 'Versiones de las herramientas',
        anchor: '#tool-versions',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un Modelfile empaqueta un modelo existente con un prompt de sistema, parámetros y una plantilla, el fine-tuning con LoRA cambia sus pesos y el preentrenamiento construye un modelo nuevo desde cero; para la mayoría de los proyectos la vía práctica es el fine-tuning con LoRA, la conversión a GGUF con llama.cpp, la cuantización con llama-quantize y ollama create.',
          },
          {
            type: 'plain-terms',
            text: 'Para tener un modelo personalizado en Ollama no hace falta entrenar nada: un Modelfile puede fijar un prompt de sistema y parámetros sobre un modelo que ya tienes. Entrena solo cuando el modelo deba aprender tus datos, tu estilo o tu formato de salida. Tras el entrenamiento, hay que convertir el modelo a GGUF y cuantizarlo para que Ollama lo ejecute como un único archivo.',
          },
        ],
        items: [
          '**Modelfile:** `ollama create` construye un modelo con nombre a partir de una línea `FROM` y líneas opcionales `PARAMETER`, `TEMPLATE` y `SYSTEM`. No entrena el modelo.',
          '**Fine-tuning:** LoRA entrena pequeños pesos de adaptador con tus ejemplos; Unsloth documenta fine-tuning con solo 3 GB de VRAM mediante sus notebooks.',
          '**Exportación:** `convert_hf_to_gguf.py` escribe archivos f32, f16, bf16 o q8_0; para Q4_K_M, ejecuta después `llama-quantize`. Ollama no cuantiza archivos GGUF al importarlos.',
          '**Contexto:** define `num_ctx` de forma explícita. Ollama documenta 4k por debajo de 24 GiB de VRAM, 32k desde 24 GiB y 256k desde 48 GiB, mientras que la referencia del Modelfile indica 2048.',
          '**Preentrenamiento:** requiere un corpus muy grande y un clúster de GPU; prueba antes prompting, RAG y LoRA.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'Enfoques de personalización: Modelfile, RAG, LoRA, preentrenamiento',
        content: [
          'Empieza por el enfoque más barato que pueda resolver el problema. Cada fila siguiente de la tabla cambia más del sistema y exige más datos y cómputo.',
        ],
        columns: [
          'Enfoque',
          'Qué cambia',
          'Requisitos',
          'Ideal para',
        ],
        rows: [
          {
            Enfoque: 'Modelfile (SYSTEM, PARAMETER)',
            "Qué cambia": 'Instrucciones y ajustes',
            Requisitos: 'Un modelo base',
            "Ideal para": 'Tono, formato, reglas fijas',
          },
          {
            Enfoque: 'RAG',
            "Qué cambia": 'Documentos añadidos al prompt',
            Requisitos: 'Modelo de embeddings, índice',
            "Ideal para": 'Datos que cambian a menudo',
          },
          {
            Enfoque: 'Fine-tuning LoRA / QLoRA',
            "Qué cambia": 'Pequeños pesos de adaptador',
            Requisitos: 'Ejemplos, una GPU',
            "Ideal para": 'Estilo, formato, jerga',
          },
          {
            Enfoque: 'Fine-tuning completo',
            "Qué cambia": 'Todos los pesos',
            Requisitos: 'Mucha más memoria GPU',
            "Ideal para": 'Cuando LoRA no basta',
          },
          {
            Enfoque: 'Preentrenamiento',
            "Qué cambia": 'Un nuevo modelo base',
            Requisitos: 'Corpus enorme, clúster',
            "Ideal para": 'Nuevos modelos base',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'Ruta de fine-tuning con LoRA',
        numberedItems: [
          'Reúne ejemplos en el formato que espera tu modelo (entrada más la respuesta deseada) y límpialos: la calidad de los datos determina en gran medida el resultado.',
          'Elige un modelo base de tipo instruct cuya licencia permita tu uso y anota su nombre exacto y su plantilla de chat.',
          'Reserva alrededor del 20 % de los ejemplos como conjunto de prueba (la división que Unsloth sugiere para pruebas).',
          'Entrena un adaptador LoRA, por ejemplo con [Unsloth](https://unsloth.ai/), Axolotl o Hugging Face Transformers con PEFT. Unsloth indica una tasa de aprendizaje por defecto de 2e-4 y recomienda de 1 a 3 épocas para limitar el sobreajuste.',
          'Evalúa el adaptador con el conjunto reservado y compáralo con el modelo base sin cambios usando los mismos prompts.',
          'Fusiona el adaptador en el modelo base y guarda pesos safetensors de 16 bits (por ejemplo con `merge_and_unload()` de PEFT), o usa la opción de guardado fusionado de tu framework.',
          'Convierte el modelo fusionado a GGUF, cuantízalo e impórtalo en Ollama (secciones siguientes).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA frente a fine-tuning completo',
        content: [
          'LoRA congela los pesos originales y entrena en su lugar pequeñas matrices de bajo rango. El artículo de LoRA indica que, frente al fine-tuning de GPT-3 175B con Adam, reduce los parámetros entrenables 10.000 veces y la memoria de GPU 3 veces; en modelos pequeños los ahorros difieren.',
          'QLoRA añade cuantización de 4 bits de los pesos base congelados. Unsloth afirma que la cuantización de 4 bits ahorra un 75 % de memoria y que sus notebooks permiten hacer fine-tuning con solo 3 GB de VRAM.',
          'El fine-tuning completo actualiza todos los pesos y necesita mucha más memoria. Úsalo solo si los adaptadores LoRA entrenados con tus datos no alcanzan tu objetivo en una prueba con datos reservados.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'Convertir el modelo fusionado a GGUF',
        content: [
          'Ejecuta estos comandos en una shell. Requisitos previos: git, Python 3 y pip están instalados, y una carpeta llamada merged-model junto al lugar donde los ejecutas contiene los pesos safetensors fusionados y los archivos del tokenizer.',
          '`convert_hf_to_gguf.py` acepta para `--outtype` los valores f32, f16, bf16, q8_0, tq1_0, tq2_0 y auto. No puede escribir Q4_K_M: convierte primero a bf16 y cuantiza en el paso siguiente.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'Cuantizar el GGUF con llama-quantize',
        content: [
          'Ejecuta estos comandos desde la carpeta llama.cpp creada en el paso anterior. Requisitos previos: CMake y un compilador de C++ están instalados.',
          'La herramienta de cuantización de llama.cpp toma un GGUF de alta precisión como F32 o BF16 y escribe un archivo cuantizado más pequeño. Su README señala que la cuantización puede causar cierta pérdida de precisión, así que prueba el archivo cuantizado y no solo la versión bf16.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Escribir el Modelfile',
        content: [
          'Guarda este texto en un archivo llamado Modelfile, dentro de la carpeta que contiene los archivos .gguf (la carpeta superior de llama.cpp). Es sintaxis de Modelfile, no un script de shell.',
          '`FROM` acepta un nombre de modelo, una ruta .gguf (absoluta o relativa al Modelfile) o un directorio safetensors. Si las respuestas parecen rotas, añade un `TEMPLATE` que coincida con la plantilla de chat usada en el entrenamiento: según Unsloth, las salidas malas o interminables en Ollama suelen venir de una plantilla de chat incorrecta.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Crear y ejecutar el modelo en Ollama',
        content: [
          'Ejecuta estos comandos en una shell desde la carpeta que contiene el Modelfile. `cd ..` supone que sigues dentro de la carpeta llama.cpp de los pasos anteriores.',
          'Ollama sirve su API por defecto en 127.0.0.1, puerto 11434. Si cambias `OLLAMA_HOST` a 0.0.0.0 para acceder desde otras máquinas, cualquiera que alcance ese puerto puede usar la API: la FAQ de Ollama no describe autenticación, así que restringe el puerto con un cortafuegos o una VPN.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'Importar pesos safetensors directamente',
        content: [
          'En arquitecturas compatibles puedes omitir la conversión a GGUF: coloca un Modelfile con esta única línea en el directorio de los pesos safetensors (allí usa `FROM .`) y ejecuta `ollama create my-model` desde ese directorio.',
          'La documentación de Ollama indica que el directorio debe contener pesos de una arquitectura compatible y no da más detalles de compatibilidad, así que consulta la página de importación de Ollama para tu familia de modelos.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'Vía del adaptador: ADAPTER y convert_lora_to_gguf.py',
        content: [
          'El analizador de Modelfile de Ollama acepta una instrucción `ADAPTER`, pero la tabla actual de la referencia del Modelfile no la lista y la página de importación no describe la importación de adaptadores, así que verifícala con tu versión de Ollama antes de depender de ella. No hemos probado esta vía.',
          'llama.cpp incluye `convert_lora_to_gguf.py` (convierte un adaptador LoRA a GGUF, con `--base` apuntando al modelo base) y `llama-export-lora` (aplica adaptadores a un modelo base y exporta el resultado). Un adaptador solo funciona con el modelo base exacto con el que se entrenó.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Las instrucciones del Modelfile de un vistazo',
        content: [
          'Según la referencia del Modelfile de Ollama, las instrucciones no distinguen mayúsculas de minúsculas y pueden aparecer en cualquier orden. Solo `FROM` es obligatoria.',
        ],
        columns: [
          'Instrucción',
          'Qué hace',
        ],
        rows: [
          {
            "Instrucción": 'FROM',
            "Qué hace": 'Modelo base, archivo .gguf o carpeta safetensors',
          },
          {
            "Instrucción": 'PARAMETER',
            "Qué hace": 'Fija un parámetro de ejecución',
          },
          {
            "Instrucción": 'TEMPLATE',
            "Qué hace": 'Plantilla de prompt completa (sintaxis Go)',
          },
          {
            "Instrucción": 'SYSTEM',
            "Qué hace": 'Mensaje de sistema usado en la plantilla',
          },
          {
            "Instrucción": 'ADAPTER',
            "Qué hace": 'Ruta de adaptador LoRA (solo analizador, ver arriba)',
          },
          {
            "Instrucción": 'LICENSE',
            "Qué hace": 'Texto de licencia del modelo compartido',
          },
          {
            "Instrucción": 'MESSAGE',
            "Qué hace": 'Historial de conversación predefinido',
          },
          {
            "Instrucción": 'REQUIRES',
            "Qué hace": 'Versión mínima de Ollama',
          },
          {
            "Instrucción": 'CAPABILITY',
            "Qué hace": 'Declara una capacidad adicional',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'Valores por defecto y el conflicto de la longitud de contexto',
        content: [
          'Los valores siguientes son los que lista por defecto la referencia del Modelfile de Ollama. Fija de forma explícita cualquier valor del que dependas.',
          'La longitud de contexto está documentada dos veces con valores distintos. La página de Ollama sobre longitud de contexto da valores por VRAM: 4k por debajo de 24 GiB, 32k de 24 a 48 GiB y 256k desde 48 GiB. La referencia del Modelfile indica 2048 para `num_ctx`. No des por bueno ninguno: fija `PARAMETER num_ctx` y comprueba con `ollama ps` tras la carga.',
        ],
        columns: [
          'Parámetro',
          'Valor por defecto documentado',
        ],
        rows: [
          {
            "Parámetro": 'num_ctx',
            "Valor por defecto documentado": 'Según la VRAM (ver texto); 2048 en la página Modelfile',
          },
          {
            "Parámetro": 'temperature',
            "Valor por defecto documentado": '0.8',
          },
          {
            "Parámetro": 'top_k',
            "Valor por defecto documentado": '40',
          },
          {
            "Parámetro": 'top_p',
            "Valor por defecto documentado": '0.9',
          },
          {
            "Parámetro": 'min_p',
            "Valor por defecto documentado": '0.0',
          },
          {
            "Parámetro": 'repeat_penalty',
            "Valor por defecto documentado": '1.0 (desactivado)',
          },
          {
            "Parámetro": 'repeat_last_n',
            "Valor por defecto documentado": '64',
          },
          {
            "Parámetro": 'num_predict',
            "Valor por defecto documentado": '-1 (sin límite)',
          },
          {
            "Parámetro": 'seed',
            "Valor por defecto documentado": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: 'Preentrenamiento: cuándo está justificado',
        content: [
          'El preentrenamiento aprende un modelo a partir de texto en bruto y requiere un corpus muy grande y un clúster de GPU. El artículo de Chinchilla estudia cómo deben escalar juntos el tamaño del modelo y los tokens de entrenamiento para un presupuesto de cómputo dado.',
          'Considéralo solo si posees un corpus grande que los modelos existentes no cubren, el fine-tuning con LoRA probado con datos reservados no alcanza tu objetivo y puedes financiar el cómputo. De lo contrario, empieza por prompting, un Modelfile, RAG o LoRA.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: 'Evaluar antes de entregar',
        content: [
          'Mide el archivo que de verdad vas a ejecutar, no solo la ejecución de entrenamiento.',
        ],
        items: [
          '**Conjunto de prueba reservado:** ejemplos que el modelo nunca vio al entrenar (Unsloth sugiere alrededor del 20 %).',
          '**Métricas de la tarea:** exactitud, F1 o una lista de comprobación acorde con tu caso de uso.',
          '**Comparación con el modelo base:** los mismos prompts sobre el modelo base sin cambios.',
          '**Archivo cuantizado:** vuelve a probar tras la cuantización, porque llama.cpp señala que puede costar precisión.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Pasar q4_k_m al conversor.** `convert_hf_to_gguf.py --outtype` no lo acepta; convierte a bf16 o q8_0 y luego ejecuta `llama-quantize`.',
          '**Esperar que ollama create cuantice un GGUF.** La página de importación de Ollama dice que no lo hace.',
          '**Plantilla de chat equivocada.** Una plantilla distinta de la del entrenamiento puede producir texto sin sentido o salidas interminables.',
          '**Confiar en el contexto por defecto.** Los valores por defecto difieren según la fuente y la VRAM; fija `num_ctx` y comprueba con `ollama ps`.',
          '**Probar con los datos de entrenamiento.** La pérdida sobre los ejemplos de entrenamiento dice poco sobre entradas nuevas.',
          '**Usar un adaptador con otro modelo base.** Un adaptador solo encaja con el modelo con el que se entrenó.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Un Modelfile es lo mismo que el fine-tuning?',
            a: 'No. Un Modelfile empaqueta un modelo existente con un prompt de sistema, parámetros y, opcionalmente, una plantilla; no entrena nada. El fine-tuning cambia los pesos mediante entrenamiento, y el modelo resultante se importa después en Ollama mediante un Modelfile.',
          },
          {
            q: '¿Cómo importo un modelo GGUF o safetensors en Ollama?',
            a: 'Para un archivo GGUF, escribe un Modelfile con FROM /ruta/al/archivo.gguf y ejecuta ollama create my-model. Para un directorio safetensors de una arquitectura compatible, usa FROM con la ruta del directorio. Ollama no cuantiza archivos GGUF al importarlos; cuantízalos antes con llama-quantize de llama.cpp.',
          },
          {
            q: '¿Cuántos ejemplos de entrenamiento necesito?',
            a: 'La guía de Unsloth no da una cifra fija: la calidad y la cantidad de los datos determinan en gran medida el resultado. Empieza con un conjunto pequeño y limpio, reserva alrededor del 20 % para pruebas y añade datos donde la prueba muestre carencias.',
          },
          {
            q: '¿Cuál es la diferencia entre LoRA y el fine-tuning completo?',
            a: 'LoRA congela los pesos base y entrena pequeñas matrices de bajo rango. El artículo de LoRA indica 10.000 veces menos parámetros entrenables y 3 veces menos memoria de GPU que el fine-tuning completo de GPT-3 175B con Adam. El fine-tuning completo actualiza todos los pesos y necesita mucha más memoria.',
          },
          {
            q: '¿Qué longitud de contexto usará mi modelo personalizado?',
            a: 'La que fijes. Ollama documenta valores por defecto según la VRAM: 4k por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB, mientras que la referencia del Modelfile indica 2048 para num_ctx. Añade PARAMETER num_ctx al Modelfile y comprueba con ollama ps.',
          },
          {
            q: '¿Cuándo vale la pena considerar el preentrenamiento?',
            a: 'Solo si posees un corpus muy grande que los modelos existentes no cubren, el fine-tuning con LoRA medido con datos reservados no alcanza tu objetivo y puedes financiar un clúster de GPU. En la mayoría de los proyectos, primero van el prompting, RAG o LoRA.',
          },
          {
            q: '¿Qué framework debo usar para el fine-tuning?',
            a: 'Unsloth, Axolotl y Hugging Face Transformers con PEFT pueden entrenar adaptadores LoRA. Elige el que tenga documentación y soporte de hardware acordes con tu configuración, y revisa las fechas de lanzamiento de la tabla de versiones antes de empezar.',
          },
          {
            q: '¿Puedo compartir o vender mi modelo personalizado?',
            a: 'Comprueba primero la licencia del modelo base. La ficha de Qwen3-8B indica Apache 2.0; los modelos Llama de Meta usan la licencia comunitaria propia de Meta, cuyo texto fija condiciones para redistribuir derivados. Lee el texto de la licencia en el repositorio del modelo base y refléjalo con exactitud en la línea LICENSE del Modelfile.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: 'Datos de entrenamiento y licencias de modelos',
        content: [
          'Esta sección es información general, no asesoramiento jurídico. Las normas varían según el país y el tipo de datos.',
        ],
        items: [
          '**Datos personales:** los ejemplos que contienen datos personales son tratamiento de datos personales según leyes como el RGPD, cuyo artículo 5, apartado 1, letra c, establece la minimización de datos. Elimina o anonimiza lo que el modelo no necesite.',
          '**Licencias:** el texto de licencia del modelo base rige la distribución de un derivado ajustado o cuantizado; léelo antes de publicar un modelo.',
          '**Datos sensibles:** consulta a tu contacto jurídico o de cumplimiento antes de entrenar con datos de salud, financieros o de empleados.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: 'Versiones de las herramientas citadas',
        content: [
          'Última etiqueta de release de GitHub y su fecha para cada herramienta citada en esta guía.',
          'llama.cpp publica etiquetas de compilación (b13171, 11/12/2026) además de la release «Latest» de GitHub v1.1.1 (04/12/2026); la etiqueta de GitHub de Unsloth es una etiqueta beta, su versión en PyPI es 2026.12.7.',
        ],
        columns: [
          'Herramienta',
          'Última release',
          'Publicada',
        ],
        rows: [
          {
            Herramienta: '[Ollama](https://github.com/ollama/ollama/releases)',
            "Última release": 'v0.40.22',
            Publicada: '5 dic 2026',
          },
          {
            Herramienta: '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "Última release": 'v1.1.1',
            Publicada: '4 dic 2026',
          },
          {
            Herramienta: '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "Última release": 'v0.1.933-beta',
            Publicada: '11 dic 2026',
          },
          {
            Herramienta: '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "Última release": 'v0.21.1',
            Publicada: '27 oct 2026',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Fine-tuning de LLM locales con LoRA](/es/local-llms/fine-tuning-local-llms-lora) -- Entrenamiento LoRA paso a paso.',
          '[Mejores frameworks de fine-tuning](/es/local-llms/best-llm-fine-tuning-framework-2026) -- Comparativa de Unsloth, Axolotl y otros.',
          '[Cuantización de modelos locales](/es/local-llms/llm-quantization-explained) -- Qué significan Q4_K_M y otros formatos.',
          '[Guía de comandos de Ollama](/es/local-llms/ollama-command-guide) -- Todos los comandos de Ollama en un lugar.',
          '[Mejores herramientas RAG locales](/es/local-llms/best-local-rag-tools) -- Añadir documentos sin reentrenar.',
          '[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) -- Requisitos de GPU, Apple Silicon y CPU.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- Instrucciones, parámetros, valores por defecto y formas de FROM.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- Importación de safetensors y GGUF; sin cuantización al importar GGUF.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- Longitud de contexto por defecto según la VRAM.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- Código fuente que muestra que ADAPTER se analiza.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- Argumentos del conversor y valores de --outtype.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- Uso de llama-quantize y nota sobre la precisión.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- Conversor de adaptador LoRA a GGUF.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- Tasa de aprendizaje, épocas, 3 GB de VRAM, 75 % de memoria y 20 % de prueba.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- Exportación a GGUF y advertencias sobre la plantilla de chat.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- Artículo original de LoRA (factores 10.000 y 3 para GPT-3 175B).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- Escalado del tamaño del modelo y de los tokens de entrenamiento.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- Dirección de enlace por defecto 127.0.0.1:11434 y OLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- El campo de licencia indica Apache 2.0.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-ar.webp',
    title: 'إنشاء نماذج LLM محلية مخصصة 2026: الضبط الدقيق وGGUF وOllama',
    seoTitle: 'نموذج LLM محلي مخصص: ضبط دقيق وGGUF وModelfile',
    intro: 'يُنشأ نموذج LLM محلي مخصص بإحدى ثلاث طرق: ملف Modelfile يغيّر سلوك نموذج موجود، أو ضبط دقيق (fine-tuning) يغيّر أوزانه، أو تدريب مسبق (pre-training) يبني نموذجًا جديدًا من الصفر. يغطي هذا الدليل المسار العملي: الضبط الدقيق بتقنية LoRA، ثم الدمج، ثم التحويل إلى GGUF باستخدام llama.cpp، ثم التكميم، وتشغيل النتيجة في [Ollama](https://ollama.com/) عبر Modelfile.',
    metaDescription: 'أنشئ نموذج LLM محليًا: ضبط دقيق بـ LoRA وتحويل إلى GGUF عبر llama.cpp وتكميم وتشغيل في Ollama عبر Modelfile. الأوامر وفق الوثائق الرسمية.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'يُنشأ نموذج LLM محلي مخصص بإحدى ثلاث طرق: ملف Modelfile يغيّر سلوك نموذج موجود، أو ضبط دقيق يغيّر أوزانه، أو تدريب مسبق يبني نموذجًا جديدًا من الصفر. في معظم المشاريع يكون المسار العملي هو الضبط الدقيق بتقنية LoRA، ثم دمج المحوّل، ثم التحويل إلى GGUF عبر llama.cpp، ثم التكميم بأداة llama-quantize، ثم تشغيل الملف في Ollama عبر Modelfile.',
    audience: 'مهندسون يبنون نماذج LLM محلية مخصصة للإنتاج أو للاستخدام الداخلي',
    readTime: '12 دقائق للقراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'أساليب التخصيص',
        anchor: '#approaches',
      },
      {
        label: 'مسار الضبط الدقيق',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA مقابل الضبط الكامل',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'التحويل إلى GGUF',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'تكميم GGUF',
        anchor: '#quantize-gguf',
      },
      {
        label: 'كتابة Modelfile',
        anchor: '#write-modelfile',
      },
      {
        label: 'الإنشاء والتشغيل',
        anchor: '#create-and-run',
      },
      {
        label: 'استيراد Safetensors',
        anchor: '#import-safetensors',
      },
      {
        label: 'مسار المحوّل',
        anchor: '#adapter-route',
      },
      {
        label: 'تعليمات Modelfile',
        anchor: '#modelfile-reference',
      },
      {
        label: 'القيم الافتراضية للمعاملات',
        anchor: '#parameter-defaults',
      },
      {
        label: 'أساسيات التدريب المسبق',
        anchor: '#pretraining-basics',
      },
      {
        label: 'التقييم',
        anchor: '#evaluation',
      },
      {
        label: 'أخطاء شائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'البيانات والتراخيص',
        anchor: '#data-and-licences',
      },
      {
        label: 'إصدارات الأدوات',
        anchor: '#tool-versions',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يغلّف ملف Modelfile نموذجًا موجودًا مع موجّه نظام ومعاملات وقالب، ويغيّر الضبط الدقيق بتقنية LoRA أوزانه، ويبني التدريب المسبق نموذجًا جديدًا من الصفر؛ وفي معظم المشاريع يكون المسار العملي: ضبط LoRA، ثم تحويل GGUF بواسطة llama.cpp، ثم التكميم بـ llama-quantize، ثم ollama create.',
          },
          {
            type: 'plain-terms',
            text: 'لا تحتاج إلى تدريب أي شيء للحصول على نموذج Ollama مخصص: يستطيع Modelfile ضبط موجّه نظام ومعاملات على نموذج لديك أصلًا. لا تدرّب إلا إذا كان على النموذج أن يتعلم بياناتك أو أسلوبك أو صيغة إخراجك. بعد التدريب يجب تحويل النموذج إلى GGUF وتكميمه كي يشغّله Ollama كملف واحد.',
          },
        ],
        items: [
          '**Modelfile:** يبني الأمر `ollama create` نموذجًا مسمّى من سطر `FROM` وأسطر اختيارية `PARAMETER` و`TEMPLATE` و`SYSTEM`. ولا يدرّب النموذج.',
          '**الضبط الدقيق:** تدرّب LoRA أوزان محوّل صغيرة على أمثلتك؛ وتوثّق Unsloth إمكانية الضبط الدقيق بذاكرة VRAM لا تتجاوز 3 GB عبر دفاترها.',
          '**التصدير:** يكتب `convert_hf_to_gguf.py` ملفات f32 أو f16 أو bf16 أو q8_0؛ وللحصول على Q4_K_M شغّل `llama-quantize` بعد ذلك. لا يكمّم Ollama ملفات GGUF أثناء الاستيراد.',
          '**السياق:** اضبط `num_ctx` صراحةً. توثّق Ollama القيمة 4k تحت 24 GiB من VRAM و32k من 24 GiB و256k من 48 GiB، بينما يذكر مرجع Modelfile القيمة 2048.',
          '**التدريب المسبق:** يتطلب مجموعة بيانات ضخمة جدًا وعنقود GPU؛ جرّب أولًا الموجّهات وRAG وLoRA.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'أساليب التخصيص: Modelfile وRAG وLoRA والتدريب المسبق',
        content: [
          'ابدأ بأرخص أسلوب يستطيع حل المشكلة. كل صف يلي في الجدول يغيّر جزءًا أكبر من النظام ويتطلب بيانات وقدرة حوسبة أكثر.',
        ],
        columns: [
          'الأسلوب',
          'ما الذي يتغير',
          'المتطلبات',
          'الأنسب لـ',
        ],
        rows: [
          {
            "الأسلوب": 'Modelfile (SYSTEM، PARAMETER)',
            "ما الذي يتغير": 'التعليمات والإعدادات',
            "المتطلبات": 'نموذج أساسي',
            "الأنسب لـ": 'النبرة والصيغة والقواعد الثابتة',
          },
          {
            "الأسلوب": 'RAG',
            "ما الذي يتغير": 'مستندات تُضاف إلى الموجّه',
            "المتطلبات": 'نموذج تضمين، فهرس بحث',
            "الأنسب لـ": 'حقائق كثيرة التغيّر',
          },
          {
            "الأسلوب": 'ضبط LoRA / QLoRA',
            "ما الذي يتغير": 'أوزان محوّل صغيرة',
            "المتطلبات": 'أمثلة، وحدة GPU واحدة',
            "الأنسب لـ": 'الأسلوب والصيغة ومصطلحات المجال',
          },
          {
            "الأسلوب": 'ضبط دقيق كامل',
            "ما الذي يتغير": 'جميع أوزان النموذج',
            "المتطلبات": 'ذاكرة GPU أكبر بكثير',
            "الأنسب لـ": 'حين لا تكفي LoRA',
          },
          {
            "الأسلوب": 'تدريب مسبق',
            "ما الذي يتغير": 'نموذج أساسي جديد',
            "المتطلبات": 'بيانات ضخمة، عنقود GPU',
            "الأنسب لـ": 'بناء نماذج أساسية جديدة',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'مسار الضبط الدقيق باستخدام LoRA',
        numberedItems: [
          'اجمع أمثلة بالصيغة التي يتوقعها نموذجك (المدخل مع الإجابة المطلوبة) ونظّفها: جودة البيانات تشكّل النتيجة إلى حد كبير.',
          'اختر نموذجًا أساسيًا من نوع instruct يسمح ترخيصه باستخدامك، ودوّن اسمه الدقيق وقالب المحادثة الخاص به.',
          'احتفظ بنحو 20% من الأمثلة كمجموعة اختبار (النسبة التي تقترحها Unsloth للاختبار).',
          'درّب محوّل LoRA، مثلًا باستخدام [Unsloth](https://unsloth.ai/) أو Axolotl أو Hugging Face Transformers مع PEFT. تذكر Unsloth معدل تعلّم افتراضيًا هو 2e-4 وتوصي بـ 1-3 حقب (epochs) للحد من فرط التخصيص.',
          'قيّم المحوّل على مجموعة الاختبار المحجوزة وقارنه بالنموذج الأساسي غير المعدّل بالموجّهات نفسها.',
          'ادمج المحوّل في النموذج الأساسي واحفظ أوزان safetensors بدقة 16 بت (مثلًا باستخدام `merge_and_unload()` في PEFT أو خيار الحفظ المدمج في إطار العمل لديك).',
          'حوّل النموذج المدمج إلى GGUF وكمّمه ثم استورده في Ollama (الأقسام التالية).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA مقابل الضبط الدقيق الكامل',
        content: [
          'تجمّد LoRA الأوزان الأصلية وتدرّب بدلًا منها مصفوفات صغيرة منخفضة الرتبة. تفيد ورقة LoRA بأنها، مقارنة بالضبط الدقيق لنموذج GPT-3 175B باستخدام Adam، تخفض المعاملات القابلة للتدريب بمقدار 10,000 مرة وذاكرة GPU بمقدار 3 مرات؛ وتختلف الوفورات في النماذج الصغيرة.',
          'تضيف QLoRA تكميمًا بدقة 4 بت للأوزان الأساسية المجمّدة. تذكر Unsloth أن التكميم بـ 4 بت يوفر 75% من الذاكرة وأن دفاترها تتيح الضبط الدقيق بذاكرة VRAM لا تتجاوز 3 GB.',
          'يحدّث الضبط الدقيق الكامل كل وزن ويحتاج إلى ذاكرة أكبر بكثير. استخدمه فقط إذا لم تبلغ محوّلات LoRA المدرَّبة على بياناتك هدفك في اختبار على بيانات محجوزة.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'تحويل النموذج المدمج إلى GGUF',
        content: [
          'شغّل هذه الأوامر في الطرفية (shell). الشروط المسبقة: تثبيت git وPython 3 وpip، ووجود مجلد باسم merged-model بجوار مكان التشغيل يحوي أوزان safetensors المدمجة وملفات المحلّل اللغوي (tokenizer).',
          'يقبل `convert_hf_to_gguf.py` للخيار `--outtype` القيم f32 وf16 وbf16 وq8_0 وtq1_0 وtq2_0 وauto. ولا يستطيع كتابة Q4_K_M: حوّل أولًا إلى bf16 ثم كمّم في الخطوة التالية.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'تكميم GGUF باستخدام llama-quantize',
        content: [
          'شغّل هذه الأوامر من مجلد llama.cpp الذي أُنشئ في الخطوة السابقة. الشروط المسبقة: تثبيت CMake ومترجم C++.',
          'تأخذ أداة التكميم في llama.cpp ملف GGUF عالي الدقة مثل F32 أو BF16 وتكتب ملفًا مكمَّمًا أصغر. يذكر ملف README أن التكميم قد يسبب بعض فقدان الدقة، لذا اختبر الملف المكمَّم وليس نسخة bf16 فقط.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'كتابة Modelfile',
        content: [
          'احفظ هذا النص في ملف باسم Modelfile داخل المجلد الذي يحوي ملفات .gguf (المجلد الأب لمجلد llama.cpp). هذه صياغة Modelfile وليست سكربت shell.',
          'يقبل `FROM` اسم نموذج أو مسار .gguf (مطلقًا أو نسبةً إلى Modelfile) أو مجلد safetensors. إذا بدت الإجابات معطوبة فأضف `TEMPLATE` يطابق قالب المحادثة المستخدم في التدريب: تقول Unsloth إن المخرجات الرديئة أو اللانهائية في Ollama تنشأ عادةً من قالب محادثة غير صحيح.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'إنشاء النموذج وتشغيله في Ollama',
        content: [
          'شغّل هذه الأوامر في الطرفية من المجلد الذي يحوي Modelfile. يفترض `cd ..` أنك ما زلت داخل مجلد llama.cpp من الخطوات السابقة.',
          'يقدّم Ollama واجهة API افتراضيًا على 127.0.0.1 والمنفذ 11434. إذا غيّرت `OLLAMA_HOST` إلى 0.0.0.0 للوصول من أجهزة أخرى، فبإمكان أي شخص يصل إلى هذا المنفذ استخدام الواجهة: لا تصف الأسئلة الشائعة في Ollama أي مصادقة، لذا قيّد المنفذ بجدار حماية أو VPN.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'استيراد أوزان Safetensors مباشرة',
        content: [
          'يمكنك تخطي تحويل GGUF للبنى المدعومة: ضع ملف Modelfile بهذا السطر الوحيد في المجلد الذي يحوي أوزان safetensors (استخدم هناك `FROM .`) ثم شغّل `ollama create my-model` من ذلك المجلد.',
          'تذكر وثائق Ollama أن المجلد يجب أن يحوي أوزان بنية مدعومة ولا تقدّم تفاصيل توافق إضافية، لذا راجع صفحة الاستيراد في Ollama لعائلة النموذج التي تستخدمها.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'مسار المحوّل: ADAPTER وconvert_lora_to_gguf.py',
        content: [
          'يقبل محلّل Modelfile في Ollama التعليمة `ADAPTER`، لكن جدول مرجع Modelfile الحالي لا يدرجها وصفحة الاستيراد لا تصف استيراد المحوّلات، فتحقق منها على إصدار Ollama لديك قبل الاعتماد عليها. لم نختبر هذا المسار.',
          'يتضمن llama.cpp الأداة `convert_lora_to_gguf.py` (تحوّل محوّل LoRA إلى GGUF، ويشير `--base` إلى النموذج الأساسي) والأداة `llama-export-lora` (تطبّق المحوّلات على نموذج أساسي وتصدّر النتيجة). لا يعمل المحوّل إلا مع النموذج الأساسي نفسه الذي دُرّب عليه.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'تعليمات Modelfile بنظرة سريعة',
        content: [
          'وفق مرجع Modelfile في Ollama، لا تتأثر التعليمات بحالة الأحرف ويمكن أن ترد بأي ترتيب. التعليمة `FROM` وحدها إلزامية.',
        ],
        columns: [
          'التعليمة',
          'وظيفتها',
        ],
        rows: [
          {
            "التعليمة": 'FROM',
            "وظيفتها": 'نموذج أساسي أو ملف .gguf أو مجلد safetensors',
          },
          {
            "التعليمة": 'PARAMETER',
            "وظيفتها": 'يضبط معاملًا وقت التشغيل',
          },
          {
            "التعليمة": 'TEMPLATE',
            "وظيفتها": 'قالب الموجّه الكامل (صياغة Go)',
          },
          {
            "التعليمة": 'SYSTEM',
            "وظيفتها": 'رسالة النظام المستخدمة في القالب',
          },
          {
            "التعليمة": 'ADAPTER',
            "وظيفتها": 'مسار محوّل LoRA (المحلّل فقط، انظر أعلاه)',
          },
          {
            "التعليمة": 'LICENSE',
            "وظيفتها": 'نص ترخيص النموذج المشارَك',
          },
          {
            "التعليمة": 'MESSAGE',
            "وظيفتها": 'سجل محادثة مُعدّ مسبقًا',
          },
          {
            "التعليمة": 'REQUIRES',
            "وظيفتها": 'الحد الأدنى لإصدار Ollama',
          },
          {
            "التعليمة": 'CAPABILITY',
            "وظيفتها": 'يعلن قدرة إضافية للنموذج',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'القيم الافتراضية للمعاملات وتعارض طول السياق',
        content: [
          'القيم أدناه هي القيم الافتراضية المدرجة في مرجع Modelfile في Ollama. اضبط صراحةً أي قيمة تعتمد عليها.',
          'طول السياق موثّق مرتين بقيم مختلفة. تعطي صفحة طول السياق في Ollama قيمًا افتراضية بحسب VRAM: 4k تحت 24 GiB و32k من 24 إلى 48 GiB و256k من 48 GiB. أما مرجع Modelfile فيذكر `num_ctx` بقيمة 2048. لا تفترض أيًّا منهما: اضبط `PARAMETER num_ctx` وتحقق بالأمر `ollama ps` بعد التحميل.',
        ],
        columns: [
          'المعامل',
          'القيمة الافتراضية الموثّقة',
        ],
        rows: [
          {
            "المعامل": 'num_ctx',
            "القيمة الافتراضية الموثّقة": 'بحسب VRAM (انظر النص)؛ 2048 في صفحة Modelfile',
          },
          {
            "المعامل": 'temperature',
            "القيمة الافتراضية الموثّقة": '0.8',
          },
          {
            "المعامل": 'top_k',
            "القيمة الافتراضية الموثّقة": '40',
          },
          {
            "المعامل": 'top_p',
            "القيمة الافتراضية الموثّقة": '0.9',
          },
          {
            "المعامل": 'min_p',
            "القيمة الافتراضية الموثّقة": '0.0',
          },
          {
            "المعامل": 'repeat_penalty',
            "القيمة الافتراضية الموثّقة": '1.0 (معطّل)',
          },
          {
            "المعامل": 'repeat_last_n',
            "القيمة الافتراضية الموثّقة": '64',
          },
          {
            "المعامل": 'num_predict',
            "القيمة الافتراضية الموثّقة": '-1 (بلا حد)',
          },
          {
            "المعامل": 'seed',
            "القيمة الافتراضية الموثّقة": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: 'التدريب المسبق: متى يكون له ما يبرره',
        content: [
          'يتعلم التدريب المسبق نموذجًا من نص خام ويتطلب مجموعة بيانات ضخمة جدًا وعنقود GPU. تدرس ورقة Chinchilla كيف ينبغي أن يتناسب حجم النموذج مع عدد رموز التدريب (tokens) لميزانية حوسبة معيّنة.',
          'فكّر فيه فقط إذا كنت تملك مجموعة بيانات كبيرة لا تغطيها النماذج الموجودة، ولم يبلغ الضبط الدقيق بـ LoRA هدفك عند اختباره على بيانات محجوزة، وكنت قادرًا على تمويل الحوسبة. وإلا فابدأ بالموجّهات أو Modelfile أو RAG أو LoRA.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: 'قيّم قبل الإطلاق',
        content: [
          'قِس الملف الذي ستشغّله فعلًا، وليس جولة التدريب فقط.',
        ],
        items: [
          '**مجموعة اختبار محجوزة:** أمثلة لم يرَها النموذج أثناء التدريب (تقترح Unsloth نحو 20%).',
          '**مقاييس المهمة:** الدقة أو F1 أو قائمة تحقق تناسب حالة استخدامك.',
          '**المقارنة بالنموذج الأساسي:** شغّل الموجّهات نفسها على النموذج الأساسي غير المعدّل.',
          '**الملف المكمَّم:** أعد الاختبار بعد التكميم لأن llama.cpp يذكر أنه قد يكلّف دقة.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة',
        items: [
          '**تمرير q4_k_m إلى أداة التحويل.** لا يقبلها `convert_hf_to_gguf.py --outtype`؛ حوّل إلى bf16 أو q8_0 ثم شغّل `llama-quantize`.',
          '**توقّع أن يكمّم ollama create ملف GGUF.** تذكر صفحة الاستيراد في Ollama أنه لا يفعل.',
          '**قالب محادثة خاطئ.** قد يؤدي قالب يختلف عن قالب التدريب إلى مخرجات غير مفهومة أو لا تنتهي.',
          '**الاعتماد على السياق الافتراضي.** تختلف القيم الافتراضية بحسب المصدر وVRAM؛ اضبط `num_ctx` وتحقق بالأمر `ollama ps`.',
          '**الاختبار على بيانات التدريب.** الخسارة على أمثلة التدريب لا تكشف إلا القليل عن المدخلات الجديدة.',
          '**استخدام محوّل مع نموذج أساسي مختلف.** يطابق المحوّل النموذج الذي دُرّب عليه فقط.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Modelfile هو نفسه الضبط الدقيق؟',
            a: 'لا. يغلّف Modelfile نموذجًا موجودًا مع موجّه نظام ومعاملات وقالب اختياري، ولا يدرّب شيئًا. أما الضبط الدقيق فيغيّر الأوزان عبر التدريب، ثم يُستورد النموذج الناتج في Ollama عبر Modelfile.',
          },
          {
            q: 'كيف أستورد نموذج GGUF أو safetensors إلى Ollama؟',
            a: 'لملف GGUF اكتب Modelfile يحوي FROM /path/to/file.gguf ثم شغّل ollama create my-model. ولمجلد safetensors لبنية مدعومة استخدم FROM مع مسار المجلد. لا يكمّم Ollama ملفات GGUF أثناء الاستيراد، فكمّمها أولًا بأداة llama-quantize من llama.cpp.',
          },
          {
            q: 'كم مثال تدريب أحتاج؟',
            a: 'لا يذكر دليل Unsloth رقمًا ثابتًا: فهو يقول إن جودة البيانات وكميتها تشكّلان النتيجة إلى حد كبير. ابدأ بمجموعة صغيرة نظيفة، واحتفظ بنحو 20% للاختبار، وأضف بيانات حيث يُظهر الاختبار ثغرات.',
          },
          {
            q: 'ما الفرق بين LoRA والضبط الدقيق الكامل؟',
            a: 'تجمّد LoRA الأوزان الأساسية وتدرّب مصفوفات صغيرة منخفضة الرتبة. تفيد ورقة LoRA بتقليل المعاملات القابلة للتدريب بمقدار 10,000 مرة وذاكرة GPU بمقدار 3 مرات مقارنة بالضبط الكامل لنموذج GPT-3 175B باستخدام Adam. أما الضبط الكامل فيحدّث كل الأوزان ويحتاج ذاكرة أكبر بكثير.',
          },
          {
            q: 'ما طول السياق الذي سيستخدمه نموذجي المخصص؟',
            a: 'الذي تضبطه أنت. توثّق Ollama قيمًا افتراضية بحسب VRAM: 4k تحت 24 GiB و32k من 24 GiB و256k من 48 GiB، بينما يذكر مرجع Modelfile القيمة 2048 لـ num_ctx. أضف PARAMETER num_ctx إلى Modelfile وتحقق بالأمر ollama ps.',
          },
          {
            q: 'متى يستحق التدريب المسبق النظر فيه؟',
            a: 'فقط إذا كنت تملك مجموعة بيانات ضخمة جدًا لا تغطيها النماذج الموجودة، ولم يبلغ الضبط الدقيق بـ LoRA المقيس على بيانات محجوزة هدفك، وكنت قادرًا على تمويل عنقود GPU. في معظم المشاريع تأتي الموجّهات أو RAG أو LoRA أولًا.',
          },
          {
            q: 'أي إطار عمل أستخدم للضبط الدقيق؟',
            a: 'يستطيع كل من Unsloth وAxolotl وHugging Face Transformers مع PEFT تدريب محوّلات LoRA. اختر ما تناسب وثائقه ودعمه للعتاد إعدادك، وراجع تواريخ الإصدار في جدول إصدارات الأدوات قبل البدء.',
          },
          {
            q: 'هل يمكنني مشاركة نموذجي المخصص أو بيعه؟',
            a: 'تحقق أولًا من ترخيص النموذج الأساسي. تذكر بطاقة نموذج Qwen3-8B الترخيص Apache 2.0؛ أما نماذج Llama من Meta فتستخدم ترخيص المجتمع الخاص بـ Meta الذي يضع نصه شروطًا لإعادة توزيع الأعمال المشتقة. اقرأ نص الترخيص في مستودع النموذج الأساسي وأدرجه بدقة في سطر LICENSE في Modelfile.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: 'بيانات التدريب وتراخيص النماذج',
        content: [
          'هذا القسم معلومات عامة وليس استشارة قانونية. تختلف القواعد بحسب البلد ونوع البيانات.',
        ],
        items: [
          '**البيانات الشخصية:** الأمثلة التي تحوي بيانات شخصية تُعد معالجة لبيانات شخصية بموجب قوانين مثل GDPR، وتنص المادة 5(1)(c) منه على تقليل البيانات. احذف أو أخفِ هوية ما لا يحتاجه النموذج.',
          '**التراخيص:** يحدد نص ترخيص النموذج الأساسي إمكانية مشاركة نسخة مشتقة مضبوطة أو مكمَّمة؛ اقرأه قبل نشر أي نموذج.',
          '**الحقول الحساسة:** استشر جهة الشؤون القانونية أو الامتثال لديك قبل التدريب على بيانات صحية أو مالية أو بيانات موظفين.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: 'إصدارات الأدوات المذكورة',
        content: [
          'أحدث وسم إصدار على GitHub وتاريخه لكل أداة مذكورة في هذا الدليل.',
          'ينشر llama.cpp وسوم بناء (b13171، 11 ديسمبر 2026) إلى جانب إصدار GitHub الموسوم Latest وهو v1.1.1 (4 ديسمبر 2026)؛ ووسم Unsloth على GitHub هو وسم تجريبي (beta)، أما إصدارها على PyPI فهو 2026.12.7.',
        ],
        columns: [
          'الأداة',
          'أحدث إصدار',
          'تاريخ الإصدار',
        ],
        rows: [
          {
            "الأداة": '[Ollama](https://github.com/ollama/ollama/releases)',
            "أحدث إصدار": 'v0.40.22',
            "تاريخ الإصدار": '5 ديسمبر 2026',
          },
          {
            "الأداة": '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "أحدث إصدار": 'v1.1.1',
            "تاريخ الإصدار": '4 ديسمبر 2026',
          },
          {
            "الأداة": '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "أحدث إصدار": 'v0.1.933-beta',
            "تاريخ الإصدار": '11 ديسمبر 2026',
          },
          {
            "الأداة": '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "أحدث إصدار": 'v0.21.1',
            "تاريخ الإصدار": '27 أكتوبر 2026',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[الضبط الدقيق لنماذج LLM المحلية باستخدام LoRA](/ar/local-llms/fine-tuning-local-llms-lora) -- تدريب LoRA خطوة بخطوة.',
          '[أفضل أطر الضبط الدقيق لـ LLM](/ar/local-llms/best-llm-fine-tuning-framework-2026) -- مقارنة Unsloth وAxolotl وغيرهما.',
          '[تكميم النماذج المحلية](/ar/local-llms/llm-quantization-explained) -- معنى Q4_K_M وصيغ أخرى.',
          '[دليل أوامر Ollama](/ar/local-llms/ollama-command-guide) -- كل أوامر Ollama في مكان واحد.',
          '[أفضل أدوات RAG المحلية](/ar/local-llms/best-local-rag-tools) -- إضافة مستندات دون إعادة تدريب.',
          '[دليل عتاد LLM المحلية](/ar/local-llms/local-llm-hardware-guide) -- متطلبات GPU وApple Silicon وCPU.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- التعليمات والمعاملات والقيم الافتراضية وصيغ FROM.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- استيراد safetensors وGGUF؛ بلا تكميم عند استيراد GGUF.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- طول السياق الافتراضي بحسب VRAM.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- شيفرة مصدرية تُظهر أن ADAPTER تُحلَّل.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- وسائط أداة التحويل وقيم --outtype.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- استخدام llama-quantize وملاحظة الدقة.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- أداة تحويل محوّل LoRA إلى GGUF.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- معدل التعلّم والحقب و3 GB من VRAM و75% من الذاكرة وتقسيم اختبار 20%.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- تصدير GGUF وتنبيهات قالب المحادثة.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- ورقة LoRA الأصلية (عاملا 10,000 و3 لنموذج GPT-3 175B).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- تناسب حجم النموذج مع رموز التدريب.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- عنوان الربط الافتراضي 127.0.0.1:11434 وOLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- حقل الترخيص يذكر Apache 2.0.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-pt.webp',
    title: 'Criar LLMs locais personalizados 2026: fine-tuning, GGUF e Ollama',
    seoTitle: 'LLM local personalizado 2026: fine-tuning, GGUF, Modelfile',
    intro: 'Um LLM local personalizado surge de um destes três caminhos: um Modelfile que muda o comportamento de um modelo existente, um fine-tuning que muda seus pesos, ou um pré-treinamento que constrói um modelo novo do zero. Este guia cobre o caminho prático: ajustar com LoRA, mesclar, converter para GGUF com o llama.cpp, quantizar e executar o resultado no [Ollama](https://ollama.com/) com um Modelfile.',
    metaDescription: 'Crie um LLM local: fine-tuning com LoRA, conversão para GGUF com llama.cpp, quantização e execução no Ollama com Modelfile. Comandos da doc oficial.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'Um LLM local personalizado surge de um destes três caminhos: um Modelfile que muda o comportamento de um modelo existente, um fine-tuning que muda seus pesos, ou um pré-treinamento que constrói um modelo novo do zero. Para a maioria dos projetos, o caminho prático é o fine-tuning com LoRA, mesclar o adaptador, converter para GGUF com o llama.cpp, quantizar com o llama-quantize e executar o arquivo no Ollama por meio de um Modelfile.',
    audience: 'Engenheiros que criam LLMs locais personalizados para produção ou uso interno',
    readTime: '12 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Abordagens de personalização',
        anchor: '#approaches',
      },
      {
        label: 'Caminho do fine-tuning',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA vs fine-tuning completo',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'Converter para GGUF',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'Quantizar o GGUF',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Escrever o Modelfile',
        anchor: '#write-modelfile',
      },
      {
        label: 'Criar e executar',
        anchor: '#create-and-run',
      },
      {
        label: 'Importar safetensors',
        anchor: '#import-safetensors',
      },
      {
        label: 'Caminho por adaptador',
        anchor: '#adapter-route',
      },
      {
        label: 'Instruções do Modelfile',
        anchor: '#modelfile-reference',
      },
      {
        label: 'Valores padrão',
        anchor: '#parameter-defaults',
      },
      {
        label: 'Noções de pré-treinamento',
        anchor: '#pretraining-basics',
      },
      {
        label: 'Avaliação',
        anchor: '#evaluation',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Dados e licenças',
        anchor: '#data-and-licences',
      },
      {
        label: 'Versões das ferramentas',
        anchor: '#tool-versions',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um Modelfile empacota um modelo existente com prompt de sistema, parâmetros e template, o fine-tuning com LoRA muda seus pesos e o pré-treinamento constrói um modelo novo do zero; para a maioria dos projetos, o caminho prático é fine-tuning com LoRA, conversão para GGUF com o llama.cpp, quantização com o llama-quantize e ollama create.',
          },
          {
            type: 'plain-terms',
            text: 'Para ter um modelo personalizado no Ollama você não precisa treinar nada: um Modelfile pode definir um prompt de sistema e parâmetros em um modelo que você já tem. Treine apenas quando o modelo precisar aprender seus dados, seu estilo ou seu formato de saída. Depois do treino, o modelo precisa ser convertido para GGUF e quantizado para o Ollama executá-lo como um único arquivo.',
          },
        ],
        items: [
          '**Modelfile:** `ollama create` monta um modelo com nome a partir de uma linha `FROM` e linhas opcionais `PARAMETER`, `TEMPLATE` e `SYSTEM`. Ele não treina o modelo.',
          '**Fine-tuning:** o LoRA treina pequenos pesos de adaptador com seus exemplos; a Unsloth documenta fine-tuning com apenas 3 GB de VRAM em seus notebooks.',
          '**Exportação:** `convert_hf_to_gguf.py` grava arquivos f32, f16, bf16 ou q8_0; para Q4_K_M, execute `llama-quantize` depois. O Ollama não quantiza arquivos GGUF na importação.',
          '**Contexto:** defina `num_ctx` explicitamente. O Ollama documenta 4k abaixo de 24 GiB de VRAM, 32k a partir de 24 GiB e 256k a partir de 48 GiB, enquanto a referência do Modelfile informa 2048.',
          '**Pré-treinamento:** exige um corpus muito grande e um cluster de GPUs; tente antes prompting, RAG e LoRA.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'Abordagens de personalização: Modelfile, RAG, LoRA, pré-treinamento',
        content: [
          'Comece pela abordagem mais barata que resolva o problema. Cada linha seguinte da tabela muda mais do sistema e exige mais dados e computação.',
        ],
        columns: [
          'Abordagem',
          'O que muda',
          'Requisitos',
          'Melhor para',
        ],
        rows: [
          {
            Abordagem: 'Modelfile (SYSTEM, PARAMETER)',
            "O que muda": 'Instruções e ajustes',
            Requisitos: 'Um modelo base',
            "Melhor para": 'Tom, formato, regras fixas',
          },
          {
            Abordagem: 'RAG',
            "O que muda": 'Documentos no prompt',
            Requisitos: 'Modelo de embeddings, índice',
            "Melhor para": 'Fatos que mudam muito',
          },
          {
            Abordagem: 'Fine-tuning LoRA / QLoRA',
            "O que muda": 'Pequenos pesos de adaptador',
            Requisitos: 'Exemplos, uma GPU',
            "Melhor para": 'Estilo, formato, jargão',
          },
          {
            Abordagem: 'Fine-tuning completo',
            "O que muda": 'Todos os pesos',
            Requisitos: 'Muito mais memória de GPU',
            "Melhor para": 'Quando o LoRA não basta',
          },
          {
            Abordagem: 'Pré-treinamento',
            "O que muda": 'Um novo modelo base',
            Requisitos: 'Corpus enorme, cluster',
            "Melhor para": 'Novos modelos base',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'Caminho do fine-tuning com LoRA',
        numberedItems: [
          'Reúna exemplos no formato que o modelo espera (entrada mais a resposta desejada) e limpe-os: a qualidade dos dados molda em grande parte o resultado.',
          'Escolha um modelo base do tipo instruct cuja licença permita seu uso e anote o nome exato e o template de chat.',
          'Separe cerca de 20 % dos exemplos como conjunto de teste (a divisão que a Unsloth sugere para testes).',
          'Treine um adaptador LoRA, por exemplo com a [Unsloth](https://unsloth.ai/), o Axolotl ou o Hugging Face Transformers com PEFT. A Unsloth lista uma taxa de aprendizado padrão de 2e-4 e recomenda de 1 a 3 épocas para limitar o overfitting.',
          'Avalie o adaptador no conjunto separado e compare-o com o modelo base sem alterações usando os mesmos prompts.',
          'Mescle o adaptador no modelo base e salve pesos safetensors de 16 bits (por exemplo com `merge_and_unload()` do PEFT) ou use a opção de salvar mesclado do seu framework.',
          'Converta o modelo mesclado para GGUF, quantize-o e importe-o no Ollama (próximas seções).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA vs fine-tuning completo',
        content: [
          'O LoRA congela os pesos originais e treina pequenas matrizes de baixo posto no lugar. O artigo do LoRA informa que, em comparação com o fine-tuning do GPT-3 175B com Adam, ele reduz os parâmetros treináveis em 10.000 vezes e a memória de GPU em 3 vezes; em modelos pequenos a economia é diferente.',
          'O QLoRA acrescenta quantização de 4 bits dos pesos base congelados. A Unsloth afirma que a quantização de 4 bits economiza 75 % de memória e que seus notebooks permitem fazer fine-tuning com apenas 3 GB de VRAM.',
          'O fine-tuning completo atualiza todos os pesos e exige muito mais memória. Use-o somente se adaptadores LoRA treinados com seus dados não atingirem sua meta em um teste com dados separados.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'Converter o modelo mesclado para GGUF',
        content: [
          'Execute estes comandos em um shell. Pré-requisitos: git, Python 3 e pip estão instalados, e uma pasta chamada merged-model ao lado de onde você os executa contém os pesos safetensors mesclados e os arquivos do tokenizer.',
          '`convert_hf_to_gguf.py` aceita em `--outtype` os valores f32, f16, bf16, q8_0, tq1_0, tq2_0 e auto. Ele não grava Q4_K_M: converta primeiro para bf16 e quantize na próxima etapa.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'Quantizar o GGUF com o llama-quantize',
        content: [
          'Execute estes comandos a partir da pasta llama.cpp criada na etapa anterior. Pré-requisitos: CMake e um compilador C++ estão instalados.',
          'A ferramenta de quantização do llama.cpp recebe um GGUF de alta precisão, como F32 ou BF16, e grava um arquivo quantizado menor. O README informa que a quantização pode causar alguma perda de precisão; por isso teste o arquivo quantizado, não apenas a versão bf16.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Escrever o Modelfile',
        content: [
          'Salve este texto em um arquivo chamado Modelfile, na pasta que contém os arquivos .gguf (a pasta pai do llama.cpp). É sintaxe de Modelfile, não um script de shell.',
          '`FROM` aceita um nome de modelo, um caminho .gguf (absoluto ou relativo ao Modelfile) ou um diretório safetensors. Se as respostas parecerem quebradas, adicione um `TEMPLATE` que corresponda ao template de chat usado no treinamento: segundo a Unsloth, saídas ruins ou sem fim no Ollama costumam vir de um template de chat incorreto.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Criar e executar o modelo no Ollama',
        content: [
          'Execute estes comandos em um shell, a partir da pasta que contém o Modelfile. `cd ..` pressupõe que você ainda está na pasta llama.cpp das etapas anteriores.',
          'O Ollama serve sua API por padrão em 127.0.0.1, porta 11434. Se você mudar `OLLAMA_HOST` para 0.0.0.0 para acessá-lo de outras máquinas, qualquer pessoa que alcance essa porta pode usar a API: a FAQ do Ollama não descreve autenticação, então restrinja a porta com firewall ou VPN.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'Importar pesos safetensors diretamente',
        content: [
          'Em arquiteturas compatíveis, você pode pular a conversão para GGUF: coloque um Modelfile com esta única linha no diretório dos pesos safetensors (ali use `FROM .`) e execute `ollama create my-model` nesse diretório.',
          'A documentação do Ollama diz que o diretório deve conter pesos de uma arquitetura compatível e não traz mais detalhes de compatibilidade; consulte a página de importação do Ollama para a sua família de modelos.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'Caminho por adaptador: ADAPTER e convert_lora_to_gguf.py',
        content: [
          'O analisador de Modelfile do Ollama aceita uma instrução `ADAPTER`, mas a tabela atual da referência do Modelfile não a lista e a página de importação não descreve a importação de adaptadores; verifique-a na sua versão do Ollama antes de depender dela. Não testamos este caminho.',
          'O llama.cpp inclui `convert_lora_to_gguf.py` (converte um adaptador LoRA para GGUF, com `--base` apontando para o modelo base) e `llama-export-lora` (aplica adaptadores a um modelo base e exporta o resultado). Um adaptador só funciona com o modelo base exato em que foi treinado.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'As instruções do Modelfile em resumo',
        content: [
          'Segundo a referência do Modelfile do Ollama, as instruções não diferenciam maiúsculas de minúsculas e podem aparecer em qualquer ordem. Somente `FROM` é obrigatória.',
        ],
        columns: [
          'Instrução',
          'O que faz',
        ],
        rows: [
          {
            "Instrução": 'FROM',
            "O que faz": 'Modelo base, arquivo .gguf ou pasta safetensors',
          },
          {
            "Instrução": 'PARAMETER',
            "O que faz": 'Define um parâmetro de execução',
          },
          {
            "Instrução": 'TEMPLATE',
            "O que faz": 'Template de prompt completo (sintaxe Go)',
          },
          {
            "Instrução": 'SYSTEM',
            "O que faz": 'Mensagem de sistema usada no template',
          },
          {
            "Instrução": 'ADAPTER',
            "O que faz": 'Caminho do adaptador LoRA (só analisador, ver acima)',
          },
          {
            "Instrução": 'LICENSE',
            "O que faz": 'Texto de licença do modelo compartilhado',
          },
          {
            "Instrução": 'MESSAGE',
            "O que faz": 'Histórico de conversa predefinido',
          },
          {
            "Instrução": 'REQUIRES',
            "O que faz": 'Versão mínima do Ollama',
          },
          {
            "Instrução": 'CAPABILITY',
            "O que faz": 'Declara uma capacidade extra',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'Valores padrão e o conflito do tamanho de contexto',
        content: [
          'Os valores abaixo são os padrões listados na referência do Modelfile do Ollama. Defina explicitamente qualquer valor do qual você dependa.',
          'O tamanho de contexto está documentado duas vezes com valores diferentes. A página do Ollama sobre tamanho de contexto dá padrões por VRAM: 4k abaixo de 24 GiB, 32k de 24 a 48 GiB e 256k a partir de 48 GiB. A referência do Modelfile lista `num_ctx` como 2048. Não presuma nenhum dos dois: defina `PARAMETER num_ctx` e confira com `ollama ps` após o carregamento.',
        ],
        columns: [
          'Parâmetro',
          'Padrão documentado',
        ],
        rows: [
          {
            "Parâmetro": 'num_ctx',
            "Padrão documentado": 'Depende da VRAM (ver texto); 2048 na página Modelfile',
          },
          {
            "Parâmetro": 'temperature',
            "Padrão documentado": '0.8',
          },
          {
            "Parâmetro": 'top_k',
            "Padrão documentado": '40',
          },
          {
            "Parâmetro": 'top_p',
            "Padrão documentado": '0.9',
          },
          {
            "Parâmetro": 'min_p',
            "Padrão documentado": '0.0',
          },
          {
            "Parâmetro": 'repeat_penalty',
            "Padrão documentado": '1.0 (desativado)',
          },
          {
            "Parâmetro": 'repeat_last_n',
            "Padrão documentado": '64',
          },
          {
            "Parâmetro": 'num_predict',
            "Padrão documentado": '-1 (sem limite)',
          },
          {
            "Parâmetro": 'seed',
            "Padrão documentado": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: 'Pré-treinamento: quando se justifica',
        content: [
          'O pré-treinamento aprende um modelo a partir de texto bruto e exige um corpus muito grande e um cluster de GPUs. O artigo Chinchilla estuda como o tamanho do modelo e os tokens de treinamento devem crescer juntos para um dado orçamento de computação.',
          'Considere-o somente se você possui um corpus grande que os modelos existentes não cobrem, o fine-tuning com LoRA testado em dados separados não atinge sua meta e você consegue financiar a computação. Caso contrário, comece por prompting, Modelfile, RAG ou LoRA.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: 'Avaliar antes de entregar',
        content: [
          'Meça o arquivo que você de fato vai executar, não apenas a execução do treinamento.',
        ],
        items: [
          '**Conjunto de teste separado:** exemplos que o modelo nunca viu no treinamento (a Unsloth sugere cerca de 20 %).',
          '**Métricas da tarefa:** acurácia, F1 ou uma lista de verificação que reflita seu caso de uso.',
          '**Comparação com o modelo base:** os mesmos prompts no modelo base sem alterações.',
          '**Arquivo quantizado:** teste de novo após a quantização, pois o llama.cpp informa que ela pode custar precisão.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Passar q4_k_m ao conversor.** `convert_hf_to_gguf.py --outtype` não o aceita; converta para bf16 ou q8_0 e depois execute `llama-quantize`.',
          '**Esperar que o ollama create quantize um GGUF.** A página de importação do Ollama diz que ele não faz isso.',
          '**Template de chat errado.** Um template diferente do usado no treinamento pode gerar texto sem sentido ou saídas sem fim.',
          '**Confiar no contexto padrão.** Os padrões diferem conforme a fonte e a VRAM; defina `num_ctx` e confira com `ollama ps`.',
          '**Testar com os dados de treinamento.** A perda nos exemplos de treinamento diz pouco sobre entradas novas.',
          '**Usar um adaptador com outro modelo base.** Um adaptador só combina com o modelo em que foi treinado.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um Modelfile é o mesmo que fine-tuning?',
            a: 'Não. Um Modelfile empacota um modelo existente com prompt de sistema, parâmetros e, opcionalmente, um template; ele não treina nada. O fine-tuning muda os pesos por meio de treinamento, e o modelo resultante é depois importado no Ollama por um Modelfile.',
          },
          {
            q: 'Como importo um modelo GGUF ou safetensors no Ollama?',
            a: 'Para um arquivo GGUF, escreva um Modelfile com FROM /caminho/para/arquivo.gguf e execute ollama create my-model. Para um diretório safetensors de uma arquitetura compatível, use FROM com o caminho do diretório. O Ollama não quantiza arquivos GGUF na importação; quantize-os antes com o llama-quantize do llama.cpp.',
          },
          {
            q: 'De quantos exemplos de treinamento eu preciso?',
            a: 'O guia da Unsloth não dá um número fixo: a qualidade e a quantidade dos dados moldam em grande parte o resultado. Comece com um conjunto pequeno e limpo, separe cerca de 20 % para testes e adicione dados onde o teste mostrar lacunas.',
          },
          {
            q: 'Qual é a diferença entre LoRA e fine-tuning completo?',
            a: 'O LoRA congela os pesos base e treina pequenas matrizes de baixo posto. O artigo do LoRA informa 10.000 vezes menos parâmetros treináveis e 3 vezes menos memória de GPU do que o fine-tuning completo do GPT-3 175B com Adam. O fine-tuning completo atualiza todos os pesos e exige muito mais memória.',
          },
          {
            q: 'Qual tamanho de contexto meu modelo personalizado usará?',
            a: 'O que você definir. O Ollama documenta padrões por VRAM: 4k abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB, enquanto a referência do Modelfile lista num_ctx como 2048. Adicione PARAMETER num_ctx ao Modelfile e confira com ollama ps.',
          },
          {
            q: 'Quando vale a pena considerar o pré-treinamento?',
            a: 'Somente se você possui um corpus muito grande que os modelos existentes não cobrem, o fine-tuning com LoRA medido em dados separados não atinge sua meta e você consegue financiar um cluster de GPUs. Na maioria dos projetos, prompting, RAG ou LoRA vêm primeiro.',
          },
          {
            q: 'Qual framework devo usar para o fine-tuning?',
            a: 'Unsloth, Axolotl e Hugging Face Transformers com PEFT conseguem treinar adaptadores LoRA. Escolha aquele cuja documentação e suporte de hardware combinem com a sua configuração e confira as datas de lançamento na tabela de versões antes de começar.',
          },
          {
            q: 'Posso compartilhar ou vender meu modelo personalizado?',
            a: 'Verifique primeiro a licença do modelo base. O model card do Qwen3-8B lista Apache 2.0; os modelos Llama da Meta usam a licença comunitária própria da Meta, cujo texto define condições para redistribuir derivados. Leia o texto da licença no repositório do modelo base e descreva-o com exatidão na linha LICENSE do Modelfile.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: 'Dados de treinamento e licenças de modelos',
        content: [
          'Esta seção traz informações gerais e não constitui aconselhamento jurídico. As regras variam conforme o país e o tipo de dado.',
        ],
        items: [
          '**Dados pessoais:** exemplos com dados pessoais são tratamento de dados pessoais segundo leis como a LGPD e o GDPR; o artigo 5(1)(c) do GDPR trata da minimização de dados. Remova ou anonimize o que o modelo não precisa.',
          '**Licenças:** o texto de licença do modelo base rege o compartilhamento de um derivado ajustado ou quantizado; leia-o antes de publicar um modelo.',
          '**Dados sensíveis:** consulte seu contato jurídico ou de conformidade antes de treinar com dados de saúde, financeiros ou de funcionários.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: 'Versões das ferramentas citadas',
        content: [
          'Última tag de release no GitHub e sua data para cada ferramenta citada neste guia.',
          'O llama.cpp publica tags de build (b13171, 11/12/2026) além da release «Latest» do GitHub v1.1.1 (04/12/2026); a tag do GitHub da Unsloth é uma tag beta, e a versão no PyPI é 2026.12.7.',
        ],
        columns: [
          'Ferramenta',
          'Última release',
          'Publicada em',
        ],
        rows: [
          {
            Ferramenta: '[Ollama](https://github.com/ollama/ollama/releases)',
            "Última release": 'v0.40.22',
            "Publicada em": '5 dez. 2026',
          },
          {
            Ferramenta: '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "Última release": 'v1.1.1',
            "Publicada em": '4 dez. 2026',
          },
          {
            Ferramenta: '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "Última release": 'v0.1.933-beta',
            "Publicada em": '11 dez. 2026',
          },
          {
            Ferramenta: '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "Última release": 'v0.21.1',
            "Publicada em": '27 out. 2026',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Fine-tuning de LLMs locais com LoRA](/pt/local-llms/fine-tuning-local-llms-lora) -- Treinamento LoRA passo a passo.',
          '[Melhores frameworks de fine-tuning](/pt/local-llms/best-llm-fine-tuning-framework-2026) -- Comparativo de Unsloth, Axolotl e outros.',
          '[Quantização de modelos locais](/pt/local-llms/llm-quantization-explained) -- O que significam Q4_K_M e outros formatos.',
          '[Guia de comandos do Ollama](/pt/local-llms/ollama-command-guide) -- Todos os comandos do Ollama em um lugar.',
          '[Melhores ferramentas RAG locais](/pt/local-llms/best-local-rag-tools) -- Adicionar documentos sem retreinar.',
          '[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) -- Requisitos de GPU, Apple Silicon e CPU.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- Instruções, parâmetros, padrões e formas de FROM.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- Importação de safetensors e GGUF; sem quantização na importação de GGUF.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- Tamanho de contexto padrão por VRAM.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- Código-fonte que mostra que ADAPTER é analisada.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- Argumentos do conversor e valores de --outtype.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- Uso do llama-quantize e nota sobre precisão.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- Conversor de adaptador LoRA para GGUF.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- Taxa de aprendizado, épocas, 3 GB de VRAM, 75 % de memória e 20 % de teste.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- Exportação para GGUF e alertas sobre o template de chat.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- Artigo original do LoRA (fatores 10.000 e 3 para o GPT-3 175B).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- Escala do tamanho do modelo e dos tokens de treinamento.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- Endereço de escuta padrão 127.0.0.1:11434 e OLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- O campo de licença lista Apache 2.0.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-de.webp',
    title: 'Eigene lokale LLMs erstellen 2026: Fine-Tuning, GGUF-Konvertierung, Ollama',
    seoTitle: 'Eigenes lokales LLM 2026: Fine-Tuning, GGUF, Modelfile',
    intro: 'Ein eigenes lokales LLM entsteht auf einem von drei Wegen: ein Modelfile, das das Verhalten eines vorhandenen Modells ändert, Fine-Tuning, das seine Gewichte ändert, oder Pre-Training, das ein neues Modell von Grund auf baut. Dieser Leitfaden beschreibt den praktischen Weg: mit LoRA feinabstimmen, zusammenführen, mit llama.cpp in GGUF konvertieren, quantisieren und das Ergebnis in [Ollama](https://ollama.com/) mit einem Modelfile ausführen.',
    metaDescription: 'Eigenes lokales LLM erstellen: LoRA-Fine-Tuning, GGUF-Konvertierung mit llama.cpp, Quantisierung und Start in Ollama per Modelfile. Befehle aus der Doku.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'Ein eigenes lokales LLM entsteht auf einem von drei Wegen: ein Modelfile, das das Verhalten eines vorhandenen Modells ändert, Fine-Tuning, das seine Gewichte ändert, oder Pre-Training, das ein neues Modell von Grund auf baut. Für die meisten Projekte ist der praktische Weg: LoRA-Fine-Tuning, Adapter zusammenführen, mit llama.cpp in GGUF konvertieren, mit llama-quantize quantisieren und die Datei über ein Modelfile in Ollama ausführen.',
    audience: 'Entwickler, die eigene lokale LLMs für Produktion oder interne Nutzung bauen',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Anpassungsansätze',
        anchor: '#approaches',
      },
      {
        label: 'Fine-Tuning-Ablauf',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA vs. Full Fine-Tuning',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'In GGUF konvertieren',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'GGUF quantisieren',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Modelfile schreiben',
        anchor: '#write-modelfile',
      },
      {
        label: 'Erstellen und starten',
        anchor: '#create-and-run',
      },
      {
        label: 'Safetensors importieren',
        anchor: '#import-safetensors',
      },
      {
        label: 'Adapter-Weg',
        anchor: '#adapter-route',
      },
      {
        label: 'Modelfile-Anweisungen',
        anchor: '#modelfile-reference',
      },
      {
        label: 'Parameter-Standardwerte',
        anchor: '#parameter-defaults',
      },
      {
        label: 'Pre-Training Grundlagen',
        anchor: '#pretraining-basics',
      },
      {
        label: 'Evaluation',
        anchor: '#evaluation',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Daten und Lizenzen',
        anchor: '#data-and-licences',
      },
      {
        label: 'Tool-Versionen',
        anchor: '#tool-versions',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein Modelfile verpackt ein vorhandenes Modell mit Systemprompt, Parametern und Template, LoRA-Fine-Tuning ändert seine Gewichte, und Pre-Training baut ein neues Modell von Grund auf; für die meisten Projekte ist der praktische Weg LoRA-Fine-Tuning, GGUF-Konvertierung mit llama.cpp, Quantisierung mit llama-quantize und ollama create.',
          },
          {
            type: 'plain-terms',
            text: 'Für ein eigenes Ollama-Modell müssen Sie nichts trainieren: Ein Modelfile kann auf einem vorhandenen Modell einen Systemprompt und Parameter setzen. Trainieren Sie nur, wenn das Modell Ihre Daten, Ihren Stil oder Ihr Ausgabeformat lernen soll. Nach dem Training muss das Modell in GGUF konvertiert und quantisiert werden, damit Ollama es als einzelne Datei ausführen kann.',
          },
        ],
        items: [
          '**Modelfile:** `ollama create` baut aus einer `FROM`-Zeile plus optionalen Zeilen `PARAMETER`, `TEMPLATE` und `SYSTEM` ein benanntes Modell. Es trainiert das Modell nicht.',
          '**Fine-Tuning:** LoRA trainiert kleine Adapter-Gewichte auf Ihren Beispielen; Unsloth dokumentiert Fine-Tuning mit nur 3 GB VRAM über seine Notebooks.',
          '**Export:** `convert_hf_to_gguf.py` schreibt f32-, f16-, bf16- oder q8_0-Dateien; für Q4_K_M folgt anschließend `llama-quantize`. Ollama quantisiert GGUF-Dateien beim Import nicht.',
          '**Kontext:** Setzen Sie `num_ctx` ausdrücklich. Ollama dokumentiert Standardwerte von 4k unter 24 GiB VRAM, 32k ab 24 GiB und 256k ab 48 GiB, die Modelfile-Referenz nennt 2048.',
          '**Pre-Training:** braucht einen sehr großen Datenbestand und einen GPU-Cluster; probieren Sie zuerst Prompting, RAG und LoRA.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'Anpassungsansätze: Modelfile, RAG, LoRA, Pre-Training',
        content: [
          'Beginnen Sie mit dem günstigsten Ansatz, der das Problem lösen kann. Jede weitere Zeile der Tabelle verändert mehr am System und braucht mehr Daten und Rechenleistung.',
        ],
        columns: [
          'Ansatz',
          'Was sich ändert',
          'Benötigt',
          'Geeignet für',
        ],
        rows: [
          {
            Ansatz: 'Modelfile (SYSTEM, PARAMETER)',
            "Was sich ändert": 'Anweisungen und Einstellungen',
            "Benötigt": 'Ein Basismodell',
            "Geeignet für": 'Ton, Format, feste Regeln',
          },
          {
            Ansatz: 'RAG',
            "Was sich ändert": 'Dokumente im Prompt',
            "Benötigt": 'Embedding-Modell, Suchindex',
            "Geeignet für": 'Sich oft ändernde Fakten',
          },
          {
            Ansatz: 'LoRA / QLoRA Fine-Tuning',
            "Was sich ändert": 'Kleine Adapter-Gewichte',
            "Benötigt": 'Beispiele, eine GPU',
            "Geeignet für": 'Stil, Format, Fachsprache',
          },
          {
            Ansatz: 'Full Fine-Tuning',
            "Was sich ändert": 'Alle Modellgewichte',
            "Benötigt": 'Deutlich mehr GPU-Speicher',
            "Geeignet für": 'Wenn LoRA nicht reicht',
          },
          {
            Ansatz: 'Pre-Training',
            "Was sich ändert": 'Ein neues Basismodell',
            "Benötigt": 'Riesiger Datensatz, Cluster',
            "Geeignet für": 'Neue Basismodelle',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'Fine-Tuning-Ablauf mit LoRA',
        numberedItems: [
          'Sammeln Sie Beispiele im Format, das Ihr Modell erwartet (Eingabe plus gewünschte Antwort) und bereinigen Sie sie: Die Datenqualität prägt das Ergebnis maßgeblich.',
          'Wählen Sie ein instruktionsfeinabgestimmtes Basismodell, dessen Lizenz Ihre Nutzung erlaubt, und notieren Sie den genauen Namen und das Chat-Template.',
          'Halten Sie etwa 20 % der Beispiele als Testset zurück (die Aufteilung, die Unsloth für Tests vorschlägt).',
          'Trainieren Sie einen LoRA-Adapter, zum Beispiel mit [Unsloth](https://unsloth.ai/), Axolotl oder Hugging Face Transformers mit PEFT. Unsloth nennt eine Standard-Lernrate von 2e-4 und empfiehlt 1-3 Epochen, um Überanpassung zu begrenzen.',
          'Bewerten Sie den Adapter auf dem zurückgehaltenen Testset und vergleichen Sie ihn mit dem unveränderten Basismodell bei denselben Prompts.',
          'Führen Sie den Adapter mit dem Basismodell zusammen und speichern Sie 16-Bit-Safetensors-Gewichte (zum Beispiel mit `merge_and_unload()` aus PEFT) oder nutzen Sie die Merge-Speicherfunktion Ihres Frameworks.',
          'Konvertieren Sie das zusammengeführte Modell in GGUF, quantisieren Sie es und importieren Sie es in Ollama (nächste Abschnitte).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA vs. Full Fine-Tuning',
        content: [
          'LoRA friert die ursprünglichen Gewichte ein und trainiert stattdessen kleine Low-Rank-Matrizen. Das LoRA-Paper berichtet, dass es im Vergleich zum Fine-Tuning von GPT-3 175B mit Adam die trainierbaren Parameter um das 10.000-Fache und den GPU-Speicher um das 3-Fache senkt; bei kleinen Modellen fallen die Einsparungen anders aus.',
          'QLoRA ergänzt eine 4-Bit-Quantisierung der eingefrorenen Basisgewichte. Unsloth gibt an, dass 4-Bit-Quantisierung 75 % Speicher spart und dass seine Notebooks mit nur 3 GB VRAM feinabstimmen können.',
          'Full Fine-Tuning aktualisiert jedes Gewicht und braucht weit mehr Speicher. Nutzen Sie es nur, wenn mit Ihren Daten trainierte LoRA-Adapter Ihr Ziel auf einem zurückgehaltenen Test nicht erreichen.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'Das zusammengeführte Modell in GGUF konvertieren',
        content: [
          'Führen Sie diese Befehle in einer Shell aus. Voraussetzungen: git, Python 3 und pip sind installiert, und ein Ordner namens merged-model neben dem Ausführungsort enthält die zusammengeführten Safetensors-Gewichte und die Tokenizer-Dateien.',
          '`convert_hf_to_gguf.py` akzeptiert für `--outtype` die Werte f32, f16, bf16, q8_0, tq1_0, tq2_0 und auto. Q4_K_M kann es nicht schreiben: konvertieren Sie zuerst nach bf16 und quantisieren Sie im nächsten Schritt.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'GGUF mit llama-quantize quantisieren',
        content: [
          'Führen Sie diese Befehle im llama.cpp-Ordner aus dem vorigen Schritt aus. Voraussetzungen: CMake und ein C++-Compiler sind installiert.',
          'Das Quantize-Tool von llama.cpp nimmt eine hochpräzise GGUF-Datei wie F32 oder BF16 und schreibt eine kleinere quantisierte Datei. Laut README kann Quantisierung Genauigkeit kosten, testen Sie daher die quantisierte Datei und nicht nur die bf16-Version.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Das Modelfile schreiben',
        content: [
          'Speichern Sie diesen Text als Datei namens Modelfile in dem Ordner, der die .gguf-Dateien enthält (dem übergeordneten Ordner von llama.cpp). Es ist Modelfile-Syntax, kein Shell-Skript.',
          '`FROM` akzeptiert einen Modellnamen, einen .gguf-Pfad (absolut oder relativ zum Modelfile) oder ein Safetensors-Verzeichnis. Wirken Antworten fehlerhaft, ergänzen Sie ein `TEMPLATE`, das zum Chat-Template des Trainings passt: Laut Unsloth stammen schlechte oder endlose Ausgaben in Ollama meist von einem falschen Chat-Template.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Das Modell in Ollama erstellen und starten',
        content: [
          'Führen Sie diese Befehle in einer Shell im Ordner mit dem Modelfile aus. `cd ..` setzt voraus, dass Sie sich noch im llama.cpp-Ordner der vorigen Schritte befinden.',
          'Ollama stellt seine API standardmäßig auf 127.0.0.1 Port 11434 bereit. Setzen Sie `OLLAMA_HOST` auf 0.0.0.0, um von anderen Rechnern zuzugreifen, kann jeder, der diesen Port erreicht, die API nutzen: Die Ollama-FAQ beschreibt keine Authentifizierung, beschränken Sie den Port daher per Firewall oder VPN.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'Safetensors-Gewichte direkt importieren',
        content: [
          'Bei unterstützten Architekturen können Sie die GGUF-Konvertierung überspringen: Legen Sie ein Modelfile mit dieser einen Zeile in das Verzeichnis mit den Safetensors-Gewichten (dort gilt `FROM .`) und führen Sie in diesem Verzeichnis `ollama create my-model` aus.',
          'Laut Ollama-Doku muss das Verzeichnis Gewichte einer unterstützten Architektur enthalten; weitere Kompatibilitätsangaben fehlen, prüfen Sie daher die Ollama-Importseite für Ihre Modellfamilie.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'Adapter-Weg: ADAPTER und convert_lora_to_gguf.py',
        content: [
          'Der Modelfile-Parser von Ollama akzeptiert eine `ADAPTER`-Anweisung, doch die aktuelle Modelfile-Referenz führt sie nicht auf, und die Importseite beschreibt keine Adapter-Importe. Prüfen Sie sie daher gegen Ihre Ollama-Version. Diesen Weg haben wir nicht getestet.',
          'llama.cpp enthält `convert_lora_to_gguf.py` (wandelt einen LoRA-Adapter in GGUF um, `--base` zeigt auf das Basismodell) und `llama-export-lora` (wendet Adapter auf ein Basismodell an und exportiert das Ergebnis). Ein Adapter funktioniert nur mit genau dem Basismodell, auf dem er trainiert wurde.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Modelfile-Anweisungen im Überblick',
        content: [
          'Laut Ollama-Modelfile-Referenz sind Anweisungen nicht groß-/kleinschreibungsabhängig und in beliebiger Reihenfolge möglich. Nur `FROM` ist Pflicht.',
        ],
        columns: [
          'Anweisung',
          'Funktion',
        ],
        rows: [
          {
            Anweisung: 'FROM',
            Funktion: 'Basismodell, .gguf-Datei oder Safetensors-Ordner',
          },
          {
            Anweisung: 'PARAMETER',
            Funktion: 'Setzt einen Laufzeitparameter',
          },
          {
            Anweisung: 'TEMPLATE',
            Funktion: 'Vollständiges Prompt-Template (Go-Syntax)',
          },
          {
            Anweisung: 'SYSTEM',
            Funktion: 'Systemnachricht im Template',
          },
          {
            Anweisung: 'ADAPTER',
            Funktion: 'LoRA-Adapter-Pfad (nur Parser, siehe oben)',
          },
          {
            Anweisung: 'LICENSE',
            Funktion: 'Lizenztext des geteilten Modells',
          },
          {
            Anweisung: 'MESSAGE',
            Funktion: 'Vorgegebener Gesprächsverlauf',
          },
          {
            Anweisung: 'REQUIRES',
            Funktion: 'Mindestversion von Ollama',
          },
          {
            Anweisung: 'CAPABILITY',
            Funktion: 'Deklariert eine zusätzliche Fähigkeit',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'Parameter-Standardwerte und der Konflikt bei der Kontextlänge',
        content: [
          'Die folgenden Werte sind die in der Ollama-Modelfile-Referenz genannten Standardwerte. Setzen Sie jeden Wert, auf den Sie sich verlassen, ausdrücklich.',
          'Die Kontextlänge ist zweimal mit unterschiedlichen Werten dokumentiert. Die Ollama-Seite zur Kontextlänge nennt Standardwerte nach VRAM: 4k unter 24 GiB, 32k von 24 bis 48 GiB und 256k ab 48 GiB. Die Modelfile-Referenz nennt für `num_ctx` 2048. Verlassen Sie sich auf keinen der beiden: Setzen Sie `PARAMETER num_ctx` und prüfen Sie nach dem Laden mit `ollama ps`.',
        ],
        columns: [
          'Parameter',
          'Dokumentierter Standard',
        ],
        rows: [
          {
            Parameter: 'num_ctx',
            "Dokumentierter Standard": 'Je nach VRAM (siehe Text); 2048 laut Modelfile-Seite',
          },
          {
            Parameter: 'temperature',
            "Dokumentierter Standard": '0,8',
          },
          {
            Parameter: 'top_k',
            "Dokumentierter Standard": '40',
          },
          {
            Parameter: 'top_p',
            "Dokumentierter Standard": '0,9',
          },
          {
            Parameter: 'min_p',
            "Dokumentierter Standard": '0,0',
          },
          {
            Parameter: 'repeat_penalty',
            "Dokumentierter Standard": '1,0 (deaktiviert)',
          },
          {
            Parameter: 'repeat_last_n',
            "Dokumentierter Standard": '64',
          },
          {
            Parameter: 'num_predict',
            "Dokumentierter Standard": '-1 (unbegrenzt)',
          },
          {
            Parameter: 'seed',
            "Dokumentierter Standard": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: 'Pre-Training: wann es gerechtfertigt ist',
        content: [
          'Pre-Training lernt ein Modell aus Rohtext und braucht einen sehr großen Datenbestand sowie einen GPU-Cluster. Das Chinchilla-Paper untersucht, wie Modellgröße und Trainings-Tokens bei gegebenem Rechenbudget gemeinsam skalieren sollten.',
          'Erwägen Sie es nur, wenn Sie einen großen Datenbestand besitzen, den vorhandene Modelle nicht abdecken, LoRA-Fine-Tuning auf zurückgehaltenen Daten Ihr Ziel nicht erreicht und Sie die Rechenleistung finanzieren können. Beginnen Sie sonst mit Prompting, Modelfile, RAG oder LoRA.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: 'Vor dem Einsatz evaluieren',
        content: [
          'Messen Sie die Datei, die Sie tatsächlich ausführen, nicht nur den Trainingslauf.',
        ],
        items: [
          '**Zurückgehaltenes Testset:** Beispiele, die das Modell im Training nie gesehen hat (Unsloth schlägt etwa 20 % vor).',
          '**Aufgabenmetriken:** Genauigkeit, F1 oder eine Checkliste passend zu Ihrem Anwendungsfall.',
          '**Vergleich mit dem Basismodell:** dieselben Prompts auf dem unveränderten Basismodell.',
          '**Quantisierte Datei:** nach der Quantisierung erneut testen, denn laut llama.cpp kann sie Genauigkeit kosten.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**q4_k_m an den Konverter übergeben.** `convert_hf_to_gguf.py --outtype` akzeptiert das nicht; nach bf16 oder q8_0 konvertieren, dann `llama-quantize` ausführen.',
          '**Erwarten, dass ollama create eine GGUF-Datei quantisiert.** Laut Ollama-Importseite tut es das nicht.',
          '**Falsches Chat-Template.** Ein vom Training abweichendes Template kann unsinnige oder endlose Ausgaben erzeugen.',
          '**Auf den Standard-Kontext vertrauen.** Standardwerte unterscheiden sich nach Quelle und VRAM; `num_ctx` setzen und mit `ollama ps` prüfen.',
          '**Auf Trainingsdaten testen.** Der Verlust auf Trainingsbeispielen sagt wenig über neue Eingaben.',
          '**Adapter mit anderem Basismodell nutzen.** Ein Adapter passt nur zu dem Modell, auf dem er trainiert wurde.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist ein Modelfile dasselbe wie Fine-Tuning?',
            a: 'Nein. Ein Modelfile verpackt ein vorhandenes Modell mit Systemprompt, Parametern und optional einem Template; es trainiert nichts. Fine-Tuning verändert Gewichte durch Training, und das Ergebnis wird anschließend über ein Modelfile in Ollama importiert.',
          },
          {
            q: 'Wie importiere ich ein GGUF- oder Safetensors-Modell in Ollama?',
            a: 'Für eine GGUF-Datei schreiben Sie ein Modelfile mit FROM /pfad/zur/datei.gguf und führen ollama create my-model aus. Für ein Safetensors-Verzeichnis einer unterstützten Architektur verwenden Sie FROM mit dem Verzeichnispfad. Ollama quantisiert GGUF-Dateien beim Import nicht; quantisieren Sie sie vorher mit llama-quantize von llama.cpp.',
          },
          {
            q: 'Wie viele Trainingsbeispiele brauche ich?',
            a: 'Die Unsloth-Anleitung nennt keine feste Zahl: Qualität und Menge der Daten prägen das Ergebnis maßgeblich. Beginnen Sie mit einem kleinen, sauberen Satz, halten Sie etwa 20 % für Tests zurück und ergänzen Sie Daten dort, wo der Test Lücken zeigt.',
          },
          {
            q: 'Was ist der Unterschied zwischen LoRA und Full Fine-Tuning?',
            a: 'LoRA friert die Basisgewichte ein und trainiert kleine Low-Rank-Matrizen. Das LoRA-Paper berichtet 10.000-mal weniger trainierbare Parameter und 3-mal weniger GPU-Speicher als beim vollständigen Fine-Tuning von GPT-3 175B mit Adam. Full Fine-Tuning aktualisiert alle Gewichte und braucht weit mehr Speicher.',
          },
          {
            q: 'Welche Kontextlänge nutzt mein eigenes Modell?',
            a: 'Die, die Sie setzen. Ollama dokumentiert VRAM-abhängige Standardwerte von 4k unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB, die Modelfile-Referenz nennt für num_ctx 2048. Ergänzen Sie PARAMETER num_ctx im Modelfile und prüfen Sie mit ollama ps.',
          },
          {
            q: 'Wann lohnt sich Pre-Training?',
            a: 'Nur wenn Sie einen sehr großen Datenbestand besitzen, den vorhandene Modelle nicht abdecken, LoRA-Fine-Tuning auf zurückgehaltenen Daten Ihr Ziel nicht erreicht und Sie einen GPU-Cluster finanzieren können. Bei den meisten Projekten kommen Prompting, RAG oder LoRA zuerst.',
          },
          {
            q: 'Welches Framework sollte ich für das Fine-Tuning nutzen?',
            a: 'Unsloth, Axolotl und Hugging Face Transformers mit PEFT können alle LoRA-Adapter trainieren. Wählen Sie das Framework, dessen Dokumentation und Hardware-Unterstützung zu Ihrem Setup passen, und prüfen Sie vorher die Veröffentlichungsdaten in der Tabelle der Tool-Versionen.',
          },
          {
            q: 'Darf ich mein eigenes Modell weitergeben oder verkaufen?',
            a: 'Prüfen Sie zuerst die Lizenz des Basismodells. Die Modellkarte von Qwen3-8B nennt Apache 2.0; Metas Llama-Modelle stehen unter Metas eigener Community-Lizenz, deren Text Bedingungen für die Weitergabe von Ableitungen enthält. Lesen Sie den Lizenztext im Repository des Basismodells und geben Sie ihn in der LICENSE-Zeile des Modelfiles korrekt an.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: 'Trainingsdaten und Modelllizenzen',
        content: [
          'Dieser Abschnitt ist eine allgemeine Information und keine Rechtsberatung. Die Regeln unterscheiden sich nach Land und Datenart.',
        ],
        items: [
          '**Personenbezogene Daten:** Beispiele mit personenbezogenen Daten sind verarbeitete personenbezogene Daten im Sinne von Gesetzen wie der DSGVO, deren Artikel 5 Absatz 1 Buchstabe c die Datenminimierung regelt. Entfernen oder anonymisieren Sie, was das Modell nicht braucht.',
          '**Lizenzen:** Der Lizenztext des Basismodells bestimmt, ob und wie eine feinabgestimmte oder quantisierte Ableitung weitergegeben werden darf; lesen Sie ihn vor der Veröffentlichung.',
          '**Sensible Felder:** Fragen Sie Ihre Rechts- oder Compliance-Stelle, bevor Sie mit Gesundheits-, Finanz- oder Mitarbeiterdaten trainieren.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: 'Referenzierte Tool-Versionen',
        content: [
          'Aktuelles GitHub-Release-Tag und sein Datum für jedes in diesem Leitfaden genannte Tool.',
          'llama.cpp veröffentlicht Build-Tags (b13171, 11.12.2026) neben dem GitHub-Release \'Latest\' v1.1.1 (04.12.2026); der GitHub-Tag von Unsloth ist ein Beta-Tag, die PyPI-Version ist 2026.12.7.',
        ],
        columns: [
          'Tool',
          'Aktuelles Release',
          'Veröffentlicht',
        ],
        rows: [
          {
            Tool: '[Ollama](https://github.com/ollama/ollama/releases)',
            "Aktuelles Release": 'v0.40.22',
            "Veröffentlicht": '5. Dez. 2026',
          },
          {
            Tool: '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "Aktuelles Release": 'v1.1.1',
            "Veröffentlicht": '4. Dez. 2026',
          },
          {
            Tool: '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "Aktuelles Release": 'v0.1.933-beta',
            "Veröffentlicht": '11. Dez. 2026',
          },
          {
            Tool: '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "Aktuelles Release": 'v0.21.1',
            "Veröffentlicht": '27. Okt. 2026',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Lokale LLMs mit LoRA feinabstimmen](/de/local-llms/fine-tuning-local-llms-lora) -- LoRA-Training Schritt für Schritt.',
          '[Beste Frameworks für LLM-Fine-Tuning](/de/local-llms/best-llm-fine-tuning-framework-2026) -- Unsloth, Axolotl und weitere im Vergleich.',
          '[Quantisierung für lokale Modelle](/de/local-llms/llm-quantization-explained) -- Was Q4_K_M und andere Formate bedeuten.',
          '[Ollama-Befehlsübersicht](/de/local-llms/ollama-command-guide) -- Alle Ollama-Befehle an einem Ort.',
          '[Beste lokale RAG-Tools](/de/local-llms/best-local-rag-tools) -- Dokumente ohne erneutes Training einbinden.',
          '[Hardware-Guide für lokale LLMs](/de/local-llms/local-llm-hardware-guide) -- Anforderungen an GPU, Apple Silicon und CPU.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- Anweisungen, Parameter, Standardwerte und FROM-Formen.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- Import von Safetensors und GGUF; keine Quantisierung beim GGUF-Import.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- Standard-Kontextlänge nach VRAM.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- Quelltext, der zeigt, dass ADAPTER geparst wird.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- Konverter-Argumente und --outtype-Werte.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- Nutzung von llama-quantize und Hinweis zur Genauigkeit.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- Konverter von LoRA-Adapter zu GGUF.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- Lernrate, Epochen, 3 GB VRAM, 75 % Speicher und 20 % Testsplit.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- GGUF-Export und Hinweise zum Chat-Template.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- Original-LoRA-Paper (Faktoren 10.000 und 3 für GPT-3 175B).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- Skalierung von Modellgröße und Trainings-Tokens.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- Standard-Bindeadresse 127.0.0.1:11434 und OLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- Lizenzfeld nennt Apache 2.0.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-fr.webp',
    title: 'Créer des LLM locaux personnalisés 2026 : fine-tuning, GGUF, Ollama',
    seoTitle: 'LLM local personnalisé 2026 : fine-tuning, GGUF, Modelfile',
    intro: 'Un LLM local personnalisé naît de l\'une de ces trois voies : un Modelfile qui change le comportement d\'un modèle existant, un fine-tuning qui modifie ses poids, ou un pré-entraînement qui construit un nouveau modèle de zéro. Ce guide décrit la voie pratique : affiner avec LoRA, fusionner, convertir en GGUF avec llama.cpp, quantifier, puis exécuter le résultat dans [Ollama](https://ollama.com/) avec un Modelfile.',
    metaDescription: 'Créer un LLM local : fine-tuning LoRA, conversion GGUF avec llama.cpp, quantification et exécution dans Ollama via Modelfile. Commandes de la doc.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'Un LLM local personnalisé naît de l\'une de ces trois voies : un Modelfile qui change le comportement d\'un modèle existant, un fine-tuning qui modifie ses poids, ou un pré-entraînement qui construit un nouveau modèle de zéro. Pour la plupart des projets, la voie pratique est le fine-tuning LoRA, la fusion de l\'adaptateur, la conversion en GGUF avec llama.cpp, la quantification avec llama-quantize et l\'exécution du fichier dans Ollama via un Modelfile.',
    audience: 'Ingénieurs qui créent des LLM locaux personnalisés pour la production ou un usage interne',
    readTime: '12 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Approches de personnalisation',
        anchor: '#approaches',
      },
      {
        label: 'Parcours de fine-tuning',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA ou fine-tuning complet',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'Convertir en GGUF',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'Quantifier le GGUF',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Écrire le Modelfile',
        anchor: '#write-modelfile',
      },
      {
        label: 'Créer et lancer',
        anchor: '#create-and-run',
      },
      {
        label: 'Importer des safetensors',
        anchor: '#import-safetensors',
      },
      {
        label: 'Voie par adaptateur',
        anchor: '#adapter-route',
      },
      {
        label: 'Instructions du Modelfile',
        anchor: '#modelfile-reference',
      },
      {
        label: 'Valeurs par défaut',
        anchor: '#parameter-defaults',
      },
      {
        label: 'Bases du pré-entraînement',
        anchor: '#pretraining-basics',
      },
      {
        label: 'Évaluation',
        anchor: '#evaluation',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Données et licences',
        anchor: '#data-and-licences',
      },
      {
        label: 'Versions des outils',
        anchor: '#tool-versions',
      },
      {
        label: 'Lectures associées',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un Modelfile empaquette un modèle existant avec un prompt système, des paramètres et un template, le fine-tuning LoRA modifie ses poids et le pré-entraînement construit un nouveau modèle de zéro ; pour la plupart des projets, la voie pratique est le fine-tuning LoRA, la conversion GGUF avec llama.cpp, la quantification avec llama-quantize puis ollama create.',
          },
          {
            type: 'plain-terms',
            text: 'Pour obtenir un modèle Ollama personnalisé, il n\'est pas nécessaire d\'entraîner quoi que ce soit : un Modelfile peut définir un prompt système et des paramètres sur un modèle déjà présent. N\'entraînez que si le modèle doit apprendre vos données, votre style ou votre format de sortie. Après l\'entraînement, il faut convertir le modèle en GGUF et le quantifier pour qu\'Ollama l\'exécute comme un fichier unique.',
          },
        ],
        items: [
          '**Modelfile :** `ollama create` construit un modèle nommé à partir d\'une ligne `FROM` et de lignes `PARAMETER`, `TEMPLATE` et `SYSTEM` facultatives. Il n\'entraîne pas le modèle.',
          '**Fine-tuning :** LoRA entraîne de petits poids d\'adaptateur sur vos exemples ; Unsloth documente un fine-tuning avec seulement 3 Go de VRAM via ses notebooks.',
          '**Export :** `convert_hf_to_gguf.py` écrit des fichiers f32, f16, bf16 ou q8_0 ; pour Q4_K_M, lancez ensuite `llama-quantize`. Ollama ne quantifie pas les fichiers GGUF à l\'import.',
          '**Contexte :** définissez `num_ctx` explicitement. Ollama documente 4k sous 24 GiB de VRAM, 32k à partir de 24 GiB et 256k à partir de 48 GiB, alors que la référence du Modelfile indique 2048.',
          '**Pré-entraînement :** exige un très grand corpus et un cluster de GPU ; essayez d\'abord le prompting, le RAG et LoRA.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'Approches de personnalisation : Modelfile, RAG, LoRA, pré-entraînement',
        content: [
          'Commencez par l\'approche la moins coûteuse capable de résoudre le problème. Chaque ligne suivante du tableau modifie davantage le système et exige plus de données et de calcul.',
        ],
        columns: [
          'Approche',
          'Ce qui change',
          'Prérequis',
          'Idéal pour',
        ],
        rows: [
          {
            Approche: 'Modelfile (SYSTEM, PARAMETER)',
            "Ce qui change": 'Consignes et réglages',
            "Prérequis": 'Un modèle de base',
            "Idéal pour": 'Ton, format, règles fixes',
          },
          {
            Approche: 'RAG',
            "Ce qui change": 'Documents ajoutés au prompt',
            "Prérequis": 'Modèle d\'embedding, index',
            "Idéal pour": 'Faits qui changent souvent',
          },
          {
            Approche: 'Fine-tuning LoRA / QLoRA',
            "Ce qui change": 'Petits poids d\'adaptateur',
            "Prérequis": 'Exemples, un GPU',
            "Idéal pour": 'Style, format, jargon métier',
          },
          {
            Approche: 'Fine-tuning complet',
            "Ce qui change": 'Tous les poids',
            "Prérequis": 'Bien plus de mémoire GPU',
            "Idéal pour": 'Quand LoRA ne suffit pas',
          },
          {
            Approche: 'Pré-entraînement',
            "Ce qui change": 'Un nouveau modèle de base',
            "Prérequis": 'Énorme corpus, cluster',
            "Idéal pour": 'Nouveaux modèles de base',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'Parcours de fine-tuning avec LoRA',
        numberedItems: [
          'Rassemblez des exemples au format attendu par votre modèle (entrée plus réponse souhaitée) et nettoyez-les : la qualité des données façonne en grande partie le résultat.',
          'Choisissez un modèle de base de type instruct dont la licence autorise votre usage, et notez son nom exact et son template de chat.',
          'Gardez environ 20 % des exemples comme jeu de test (la répartition que suggère Unsloth pour les tests).',
          'Entraînez un adaptateur LoRA, par exemple avec [Unsloth](https://unsloth.ai/), Axolotl ou Hugging Face Transformers avec PEFT. Unsloth indique un taux d\'apprentissage par défaut de 2e-4 et recommande 1 à 3 époques pour limiter le surapprentissage.',
          'Évaluez l\'adaptateur sur le jeu de test mis de côté et comparez-le au modèle de base inchangé avec les mêmes prompts.',
          'Fusionnez l\'adaptateur dans le modèle de base et enregistrez des poids safetensors en 16 bits (par exemple avec `merge_and_unload()` de PEFT), ou utilisez l\'option de sauvegarde fusionnée de votre framework.',
          'Convertissez le modèle fusionné en GGUF, quantifiez-le et importez-le dans Ollama (sections suivantes).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA ou fine-tuning complet',
        content: [
          'LoRA gèle les poids d\'origine et entraîne à la place de petites matrices de faible rang. L\'article LoRA indique que, par rapport au fine-tuning de GPT-3 175B avec Adam, il réduit les paramètres entraînables d\'un facteur 10 000 et la mémoire GPU d\'un facteur 3 ; pour de petits modèles, les gains diffèrent.',
          'QLoRA ajoute une quantification 4 bits des poids de base gelés. Unsloth indique que la quantification 4 bits économise 75 % de mémoire et que ses notebooks permettent de fine-tuner avec seulement 3 Go de VRAM.',
          'Le fine-tuning complet met à jour chaque poids et exige beaucoup plus de mémoire. Ne l\'utilisez que si des adaptateurs LoRA entraînés sur vos données n\'atteignent pas votre objectif sur un test mis de côté.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'Convertir le modèle fusionné en GGUF',
        content: [
          'Exécutez ces commandes dans un shell. Prérequis : git, Python 3 et pip sont installés, et un dossier nommé merged-model, à côté de l\'endroit où vous les lancez, contient les poids safetensors fusionnés et les fichiers du tokenizer.',
          '`convert_hf_to_gguf.py` accepte pour `--outtype` les valeurs f32, f16, bf16, q8_0, tq1_0, tq2_0 et auto. Il ne sait pas écrire du Q4_K_M : convertissez d\'abord en bf16, puis quantifiez à l\'étape suivante.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'Quantifier le GGUF avec llama-quantize',
        content: [
          'Exécutez ces commandes depuis le dossier llama.cpp créé à l\'étape précédente. Prérequis : CMake et un compilateur C++ sont installés.',
          'L\'outil de quantification de llama.cpp prend un GGUF haute précision (F32 ou BF16) et écrit un fichier quantifié plus petit. Son README précise que la quantification peut entraîner une perte de précision : testez donc le fichier quantifié, pas seulement la version bf16.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Écrire le Modelfile',
        content: [
          'Enregistrez ce texte dans un fichier nommé Modelfile, dans le dossier qui contient les fichiers .gguf (le parent du dossier llama.cpp). C\'est de la syntaxe Modelfile, pas un script shell.',
          '`FROM` accepte un nom de modèle, un chemin .gguf (absolu ou relatif au Modelfile) ou un dossier safetensors. Si les réponses semblent défaillantes, ajoutez un `TEMPLATE` correspondant au template de chat utilisé à l\'entraînement : selon Unsloth, des sorties médiocres ou sans fin sur Ollama viennent généralement d\'un template de chat incorrect.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Créer et lancer le modèle dans Ollama',
        content: [
          'Exécutez ces commandes dans un shell, depuis le dossier qui contient le Modelfile. `cd ..` suppose que vous êtes encore dans le dossier llama.cpp des étapes précédentes.',
          'Ollama expose son API par défaut sur 127.0.0.1, port 11434. Si vous remplacez `OLLAMA_HOST` par 0.0.0.0 pour y accéder depuis d\'autres machines, toute personne pouvant atteindre ce port peut utiliser l\'API : la FAQ d\'Ollama ne décrit aucune authentification, restreignez donc le port avec un pare-feu ou un VPN.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'Importer directement des poids safetensors',
        content: [
          'Pour les architectures prises en charge, vous pouvez sauter la conversion GGUF : placez un Modelfile contenant cette seule ligne dans le dossier des poids safetensors (utilisez-y `FROM .`), puis lancez `ollama create my-model` depuis ce dossier.',
          'La documentation d\'Ollama précise que le dossier doit contenir des poids d\'une architecture prise en charge sans donner d\'autres détails de compatibilité : consultez la page d\'import d\'Ollama pour votre famille de modèles.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'Voie par adaptateur : ADAPTER et convert_lora_to_gguf.py',
        content: [
          'L\'analyseur de Modelfile d\'Ollama accepte une instruction `ADAPTER`, mais le tableau actuel de la référence du Modelfile ne la liste pas et la page d\'import ne décrit pas l\'import d\'adaptateurs : vérifiez-la sur votre version d\'Ollama avant de vous y fier. Nous n\'avons pas testé cette voie.',
          'llama.cpp fournit `convert_lora_to_gguf.py` (convertit un adaptateur LoRA en GGUF, `--base` désigne le modèle de base) et `llama-export-lora` (applique des adaptateurs à un modèle de base et exporte le résultat). Un adaptateur ne fonctionne qu\'avec le modèle de base exact sur lequel il a été entraîné.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Les instructions du Modelfile en un coup d\'œil',
        content: [
          'Selon la référence du Modelfile d\'Ollama, les instructions ne sont pas sensibles à la casse et peuvent apparaître dans n\'importe quel ordre. Seule `FROM` est obligatoire.',
        ],
        columns: [
          'Instruction',
          'Rôle',
        ],
        rows: [
          {
            Instruction: 'FROM',
            "Rôle": 'Modèle de base, fichier .gguf ou dossier safetensors',
          },
          {
            Instruction: 'PARAMETER',
            "Rôle": 'Définit un paramètre d\'exécution',
          },
          {
            Instruction: 'TEMPLATE',
            "Rôle": 'Template de prompt complet (syntaxe Go)',
          },
          {
            Instruction: 'SYSTEM',
            "Rôle": 'Message système utilisé dans le template',
          },
          {
            Instruction: 'ADAPTER',
            "Rôle": 'Chemin d\'adaptateur LoRA (analyseur, voir ci-dessus)',
          },
          {
            Instruction: 'LICENSE',
            "Rôle": 'Texte de licence du modèle partagé',
          },
          {
            Instruction: 'MESSAGE',
            "Rôle": 'Historique de conversation prédéfini',
          },
          {
            Instruction: 'REQUIRES',
            "Rôle": 'Version minimale d\'Ollama',
          },
          {
            Instruction: 'CAPABILITY',
            "Rôle": 'Déclare une capacité supplémentaire',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'Valeurs par défaut et conflit sur la longueur de contexte',
        content: [
          'Les valeurs ci-dessous sont les valeurs par défaut indiquées dans la référence du Modelfile d\'Ollama. Définissez explicitement toute valeur dont vous dépendez.',
          'La longueur de contexte est documentée deux fois avec des valeurs différentes. La page d\'Ollama sur la longueur de contexte donne des valeurs par VRAM : 4k sous 24 GiB, 32k de 24 à 48 GiB et 256k à partir de 48 GiB. La référence du Modelfile indique 2048 pour `num_ctx`. Ne vous fiez à aucune des deux : définissez `PARAMETER num_ctx` et vérifiez avec `ollama ps` après le chargement.',
        ],
        columns: [
          'Paramètre',
          'Valeur par défaut documentée',
        ],
        rows: [
          {
            "Paramètre": 'num_ctx',
            "Valeur par défaut documentée": 'Selon la VRAM (voir texte) ; 2048 sur la page Modelfile',
          },
          {
            "Paramètre": 'temperature',
            "Valeur par défaut documentée": '0.8',
          },
          {
            "Paramètre": 'top_k',
            "Valeur par défaut documentée": '40',
          },
          {
            "Paramètre": 'top_p',
            "Valeur par défaut documentée": '0.9',
          },
          {
            "Paramètre": 'min_p',
            "Valeur par défaut documentée": '0.0',
          },
          {
            "Paramètre": 'repeat_penalty',
            "Valeur par défaut documentée": '1.0 (désactivé)',
          },
          {
            "Paramètre": 'repeat_last_n',
            "Valeur par défaut documentée": '64',
          },
          {
            "Paramètre": 'num_predict',
            "Valeur par défaut documentée": '-1 (illimité)',
          },
          {
            "Paramètre": 'seed',
            "Valeur par défaut documentée": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: 'Pré-entraînement : quand est-il justifié ?',
        content: [
          'Le pré-entraînement apprend un modèle à partir de texte brut et exige un très grand corpus ainsi qu\'un cluster de GPU. L\'article Chinchilla étudie comment la taille du modèle et le nombre de tokens d\'entraînement doivent évoluer ensemble pour un budget de calcul donné.',
          'Ne l\'envisagez que si vous possédez un grand corpus que les modèles existants ne couvrent pas, si le fine-tuning LoRA testé sur des données mises de côté n\'atteint pas votre objectif et si vous pouvez financer le calcul. Sinon, commencez par le prompting, un Modelfile, le RAG ou LoRA.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: 'Évaluer avant de livrer',
        content: [
          'Mesurez le fichier que vous exécuterez réellement, pas seulement l\'entraînement.',
        ],
        items: [
          '**Jeu de test mis de côté :** des exemples que le modèle n\'a jamais vus à l\'entraînement (Unsloth suggère environ 20 %).',
          '**Métriques de la tâche :** exactitude, F1 ou une liste de contrôle adaptée à votre cas d\'usage.',
          '**Comparaison avec le modèle de base :** les mêmes prompts sur le modèle de base inchangé.',
          '**Fichier quantifié :** retestez après la quantification, car llama.cpp indique qu\'elle peut coûter de la précision.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Passer q4_k_m au convertisseur.** `convert_hf_to_gguf.py --outtype` ne l\'accepte pas ; convertissez en bf16 ou q8_0, puis lancez `llama-quantize`.',
          '**Attendre d\'ollama create qu\'il quantifie un GGUF.** La page d\'import d\'Ollama indique que ce n\'est pas le cas.',
          '**Mauvais template de chat.** Un template différent de celui de l\'entraînement peut produire du charabia ou des sorties sans fin.',
          '**Se fier au contexte par défaut.** Les valeurs par défaut diffèrent selon la source et la VRAM ; définissez `num_ctx` et vérifiez avec `ollama ps`.',
          '**Tester sur les données d\'entraînement.** La perte sur les exemples d\'entraînement dit peu de choses sur de nouvelles entrées.',
          '**Utiliser un adaptateur avec un autre modèle de base.** Un adaptateur ne correspond qu\'au modèle sur lequel il a été entraîné.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Un Modelfile, est-ce la même chose que le fine-tuning ?',
            a: 'Non. Un Modelfile empaquette un modèle existant avec un prompt système, des paramètres et éventuellement un template ; il n\'entraîne rien. Le fine-tuning modifie les poids par l\'entraînement, et le modèle obtenu est ensuite importé dans Ollama via un Modelfile.',
          },
          {
            q: 'Comment importer un modèle GGUF ou safetensors dans Ollama ?',
            a: 'Pour un fichier GGUF, écrivez un Modelfile avec FROM /chemin/vers/fichier.gguf puis lancez ollama create my-model. Pour un dossier safetensors d\'une architecture prise en charge, utilisez FROM avec le chemin du dossier. Ollama ne quantifie pas les GGUF à l\'import ; quantifiez-les d\'abord avec llama-quantize de llama.cpp.',
          },
          {
            q: 'De combien d\'exemples d\'entraînement ai-je besoin ?',
            a: 'Le guide d\'Unsloth ne donne aucun nombre fixe : la qualité et la quantité des données façonnent en grande partie le résultat. Commencez par un petit jeu propre, gardez environ 20 % pour les tests et ajoutez des données là où le test révèle des lacunes.',
          },
          {
            q: 'Quelle différence entre LoRA et le fine-tuning complet ?',
            a: 'LoRA gèle les poids de base et entraîne de petites matrices de faible rang. L\'article LoRA indique 10 000 fois moins de paramètres entraînables et 3 fois moins de mémoire GPU que le fine-tuning complet de GPT-3 175B avec Adam. Le fine-tuning complet met à jour tous les poids et exige bien plus de mémoire.',
          },
          {
            q: 'Quelle longueur de contexte mon modèle personnalisé utilisera-t-il ?',
            a: 'Celle que vous définissez. Ollama documente des valeurs par défaut selon la VRAM : 4k sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB, alors que la référence du Modelfile indique 2048 pour num_ctx. Ajoutez PARAMETER num_ctx au Modelfile et vérifiez avec ollama ps.',
          },
          {
            q: 'Quand envisager le pré-entraînement ?',
            a: 'Seulement si vous possédez un très grand corpus que les modèles existants ne couvrent pas, si le fine-tuning LoRA mesuré sur des données mises de côté n\'atteint pas votre objectif et si vous pouvez financer un cluster de GPU. Pour la plupart des projets, le prompting, le RAG ou LoRA passent d\'abord.',
          },
          {
            q: 'Quel framework utiliser pour le fine-tuning ?',
            a: 'Unsloth, Axolotl et Hugging Face Transformers avec PEFT savent tous entraîner des adaptateurs LoRA. Choisissez celui dont la documentation et la prise en charge matérielle correspondent à votre configuration, et consultez les dates de publication du tableau des versions avant de commencer.',
          },
          {
            q: 'Puis-je partager ou vendre mon modèle personnalisé ?',
            a: 'Vérifiez d\'abord la licence du modèle de base. La fiche de Qwen3-8B indique Apache 2.0 ; les modèles Llama de Meta relèvent de la licence communautaire propre à Meta, dont le texte fixe des conditions pour redistribuer les dérivés. Lisez le texte de la licence dans le dépôt du modèle de base et reprenez-le fidèlement dans la ligne LICENSE du Modelfile.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: 'Données d\'entraînement et licences de modèles',
        content: [
          'Cette section donne des informations générales et ne constitue pas un conseil juridique. Les règles varient selon le pays et le type de données.',
        ],
        items: [
          '**Données personnelles :** des exemples contenant des données personnelles constituent un traitement de données personnelles au sens de lois comme le RGPD, dont l\'article 5, paragraphe 1, point c, prévoit la minimisation des données. Supprimez ou anonymisez ce dont le modèle n\'a pas besoin.',
          '**Licences :** le texte de licence du modèle de base régit le partage d\'un dérivé affiné ou quantifié ; lisez-le avant de publier un modèle.',
          '**Données sensibles :** demandez à votre interlocuteur juridique ou conformité avant d\'entraîner sur des données de santé, financières ou de salariés.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: 'Versions des outils citées',
        content: [
          'Dernier tag de release GitHub et sa date pour chaque outil cité dans ce guide.',
          'llama.cpp publie des tags de build (b13171, 11/12/2026) en plus de la release GitHub « Latest » v1.1.1 (04/12/2026) ; le tag GitHub d\'Unsloth est un tag bêta, sa version PyPI est 2026.12.7.',
        ],
        columns: [
          'Outil',
          'Dernière release',
          'Publiée le',
        ],
        rows: [
          {
            Outil: '[Ollama](https://github.com/ollama/ollama/releases)',
            "Dernière release": 'v0.40.22',
            "Publiée le": '5 déc. 2026',
          },
          {
            Outil: '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "Dernière release": 'v1.1.1',
            "Publiée le": '4 déc. 2026',
          },
          {
            Outil: '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "Dernière release": 'v0.1.933-beta',
            "Publiée le": '11 déc. 2026',
          },
          {
            Outil: '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "Dernière release": 'v0.21.1',
            "Publiée le": '27 oct. 2026',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Fine-tuning de LLM locaux avec LoRA](/fr/local-llms/fine-tuning-local-llms-lora) -- Entraînement LoRA pas à pas.',
          '[Meilleurs frameworks de fine-tuning](/fr/local-llms/best-llm-fine-tuning-framework-2026) -- Comparatif Unsloth, Axolotl et autres.',
          '[Quantification des modèles locaux](/fr/local-llms/llm-quantization-explained) -- Ce que signifient Q4_K_M et les autres formats.',
          '[Guide des commandes Ollama](/fr/local-llms/ollama-command-guide) -- Toutes les commandes Ollama au même endroit.',
          '[Meilleurs outils RAG locaux](/fr/local-llms/best-local-rag-tools) -- Ajouter des documents sans réentraîner.',
          '[Guide matériel pour LLM locaux](/fr/local-llms/local-llm-hardware-guide) -- Besoins en GPU, Apple Silicon et CPU.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- Instructions, paramètres, valeurs par défaut et formes de FROM.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- Import safetensors et GGUF ; pas de quantification à l\'import GGUF.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- Longueur de contexte par défaut selon la VRAM.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- Code source montrant que ADAPTER est analysée.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- Arguments du convertisseur et valeurs de --outtype.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- Usage de llama-quantize et remarque sur la précision.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- Convertisseur d\'adaptateur LoRA vers GGUF.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- Taux d\'apprentissage, époques, 3 Go de VRAM, 75 % de mémoire et 20 % de test.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- Export GGUF et mises en garde sur le template de chat.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- Article LoRA d\'origine (facteurs 10 000 et 3 pour GPT-3 175B).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- Mise à l\'échelle de la taille du modèle et des tokens d\'entraînement.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- Adresse d\'écoute par défaut 127.0.0.1:11434 et OLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- Le champ de licence indique Apache 2.0.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-ja.webp',
    title: 'カスタムローカルLLMの作り方2026：ファインチューニング、GGUF変換、Ollama',
    seoTitle: 'カスタムローカルLLM：LoRA・GGUF・Ollama',
    intro: 'カスタムローカルLLMは、既存モデルの動作を変えるModelfile、重みを変えるファインチューニング、ゼロからモデルを作る事前学習の3つのいずれかで作れます。このガイドでは実用的な手順を説明します。LoRAでファインチューニングし、マージし、llama.cppでGGUFに変換して量子化し、結果を[Ollama](https://ollama.com/)でModelfileから実行します。',
    metaDescription: 'カスタムローカルLLMの作り方。LoRAでファインチューニングし、llama.cppでGGUFに変換、量子化して、OllamaのModelfileで実行します。コマンドは公式ドキュメントに準拠。',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: 'カスタムローカルLLMは、既存モデルの動作を変えるModelfile、重みを変えるファインチューニング、ゼロからモデルを作る事前学習の3つのいずれかで作れます。多くのプロジェクトでは、LoRAでファインチューニングし、アダプターをマージし、llama.cppでGGUFに変換し、llama-quantizeで量子化して、Modelfile経由でOllamaで実行するのが実用的な手順です。',
    audience: '本番または社内利用向けにカスタムローカルLLMを構築するエンジニア',
    readTime: '12分で読める',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: 'カスタマイズの選択肢',
        anchor: '#approaches',
      },
      {
        label: 'ファインチューニングの手順',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRAとフルファインチューニング',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'GGUFへ変換',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'GGUFを量子化',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Modelfileを書く',
        anchor: '#write-modelfile',
      },
      {
        label: '作成して実行',
        anchor: '#create-and-run',
      },
      {
        label: 'safetensorsをインポート',
        anchor: '#import-safetensors',
      },
      {
        label: 'アダプター経由',
        anchor: '#adapter-route',
      },
      {
        label: 'Modelfileの命令',
        anchor: '#modelfile-reference',
      },
      {
        label: 'パラメーターの既定値',
        anchor: '#parameter-defaults',
      },
      {
        label: '事前学習の基礎',
        anchor: '#pretraining-basics',
      },
      {
        label: '評価',
        anchor: '#evaluation',
      },
      {
        label: 'よくある間違い',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'データとライセンス',
        anchor: '#data-and-licences',
      },
      {
        label: 'ツールのバージョン',
        anchor: '#tool-versions',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Modelfileは既存モデルにシステムプロンプト、パラメーター、テンプレートを加えてまとめ、LoRAファインチューニングは重みを変え、事前学習は新しいモデルをゼロから作ります。多くのプロジェクトでは、LoRAファインチューニング、llama.cppによるGGUF変換、llama-quantizeによる量子化、ollama createが実用的な流れです。',
          },
          {
            type: 'plain-terms',
            text: 'Ollamaのカスタムモデルを作るために、必ずしも学習は要りません。Modelfileで手元のモデルにシステムプロンプトとパラメーターを設定できます。学習が必要なのは、モデルに自分のデータ、文体、出力形式を覚えさせたいときだけです。学習後は、Ollamaが単一ファイルとして実行できるように、GGUFへ変換して量子化する必要があります。',
          },
        ],
        items: [
          '**Modelfile：** `ollama create`は`FROM`行と、任意の`PARAMETER`、`TEMPLATE`、`SYSTEM`行から名前付きモデルを作ります。モデルは学習しません。',
          '**ファインチューニング：** LoRAは小さなアダプターの重みをあなたの例で学習します。Unslothはノートブックを使えば3 GBのVRAMでも可能と記載しています。',
          '**エクスポート：** `convert_hf_to_gguf.py`はf32、f16、bf16、q8_0のファイルを出力します。Q4_K_Mにするには続けて`llama-quantize`を実行します。OllamaはインポートでGGUFを量子化しません。',
          '**コンテキスト：** `num_ctx`は明示的に設定してください。Ollamaのドキュメントは24 GiB未満のVRAMで4k、24 GiB以上で32k、48 GiB以上で256kとしていますが、Modelfileリファレンスは2048です。',
          '**事前学習：** 非常に大規模なコーパスとGPUクラスターが必要です。先にプロンプト、RAG、LoRAを試してください。',
        ],
      },
      approaches: {
        id: 'approaches',
        title: 'カスタマイズの選択肢：Modelfile、RAG、LoRA、事前学習',
        content: [
          '問題を解決できる最も手軽な方法から始めてください。表の下に進むほど、変更範囲が広がり、データと計算資源も多く必要になります。',
        ],
        columns: [
          '方法',
          '変わるもの',
          '必要なもの',
          '向いている用途',
        ],
        rows: [
          {
            "方法": 'Modelfile（SYSTEM、PARAMETER）',
            "変わるもの": '指示と設定',
            "必要なもの": 'ベースモデル',
            "向いている用途": '口調、形式、固定ルール',
          },
          {
            "方法": 'RAG',
            "変わるもの": 'プロンプトに追加する文書',
            "必要なもの": '埋め込みモデル、検索索引',
            "向いている用途": '頻繁に変わる事実',
          },
          {
            "方法": 'LoRA / QLoRAファインチューニング',
            "変わるもの": '小さなアダプターの重み',
            "必要なもの": '学習例、GPU 1枚',
            "向いている用途": '文体、形式、専門用語',
          },
          {
            "方法": 'フルファインチューニング',
            "変わるもの": 'すべての重み',
            "必要なもの": 'はるかに多いGPUメモリ',
            "向いている用途": 'LoRAで足りないとき',
          },
          {
            "方法": '事前学習',
            "変わるもの": '新しいベースモデル',
            "必要なもの": '巨大なコーパス、クラスター',
            "向いている用途": '新しいベースモデル作成',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'LoRAによるファインチューニングの手順',
        numberedItems: [
          'モデルが期待する形式（入力と望ましい回答）で学習例を集め、整えます。データの質が結果を大きく左右します。',
          '利用目的がライセンスで許可されている、instruct系のベースモデルを選び、正確な名前とチャットテンプレートを控えます。',
          '学習例の約20%をテスト用に取り分けます（Unslothがテスト用に提案している割合です）。',
          '[Unsloth](https://unsloth.ai/)、Axolotl、またはHugging Face TransformersとPEFTなどでLoRAアダプターを学習します。Unslothは既定の学習率を2e-4とし、過学習を抑えるため1〜3エポックを推奨しています。',
          '取り分けたテストセットでアダプターを評価し、同じプロンプトで変更なしのベースモデルと比較します。',
          'アダプターをベースモデルにマージし、16ビットのsafetensors重みとして保存します（例：PEFTの`merge_and_unload()`、またはフレームワークのマージ保存機能）。',
          'マージしたモデルをGGUFに変換して量子化し、Ollamaにインポートします（次のセクション）。',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRAとフルファインチューニング',
        content: [
          'LoRAは元の重みを固定し、代わりに小さな低ランク行列を学習します。LoRA論文は、Adamを使ったGPT-3 175Bのファインチューニングと比べ、学習可能パラメーターを1万分の1、GPUメモリを3分の1に減らせると報告しています。小さなモデルでは削減幅が異なります。',
          'QLoRAは固定したベース重みを4ビットに量子化します。Unslothは、4ビット量子化でメモリを75%節約でき、ノートブックなら3 GBのVRAMでファインチューニングできると述べています。',
          'フルファインチューニングはすべての重みを更新し、はるかに多くのメモリを必要とします。自分のデータで学習したLoRAアダプターが、取り分けたテストで目標に届かない場合にだけ使ってください。',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: 'マージしたモデルをGGUFに変換する',
        content: [
          'これらのコマンドはシェルで実行します。前提：git、Python 3、pipがインストール済みで、実行する場所の隣にmerged-modelフォルダーがあり、マージ済みのsafetensors重みとトークナイザーファイルが入っていること。',
          '`convert_hf_to_gguf.py`の`--outtype`はf32、f16、bf16、q8_0、tq1_0、tq2_0、autoを受け付けます。Q4_K_Mは書き出せないため、まずbf16に変換し、次の手順で量子化します。',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'llama-quantizeでGGUFを量子化する',
        content: [
          'これらのコマンドは、前の手順で作成したllama.cppフォルダーから実行します。前提：CMakeとC++コンパイラーがインストール済みであること。',
          'llama.cppのquantizeツールは、F32やBF16などの高精度なGGUFを受け取り、より小さい量子化ファイルを書き出します。READMEには、量子化で精度が多少落ちる場合があると書かれているため、bf16版だけでなく量子化後のファイルもテストしてください。',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Modelfileを書く',
        content: [
          'このテキストを、.ggufファイルがあるフォルダー（llama.cppフォルダーの親）にModelfileという名前で保存します。シェルスクリプトではなく、Modelfileの構文です。',
          '`FROM`にはモデル名、.ggufのパス（絶対パス、またはModelfileからの相対パス）、safetensorsのディレクトリを指定できます。応答がおかしい場合は、学習時のチャットテンプレートに合う`TEMPLATE`を追加してください。Unslothによると、Ollamaでの低品質な出力や終わらない出力は、たいていチャットテンプレートの誤りが原因です。',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Ollamaでモデルを作成して実行する',
        content: [
          'これらのコマンドは、Modelfileがあるフォルダーからシェルで実行します。`cd ..`は、前の手順のllama.cppフォルダー内にいることを前提にしています。',
          'OllamaのAPIは既定で127.0.0.1のポート11434で待ち受けます。他のマシンから使うために`OLLAMA_HOST`を0.0.0.0に変更すると、そのポートに到達できる誰もがAPIを使えます。OllamaのFAQには認証の記載がないため、ファイアウォールやVPNでポートを制限してください。',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'safetensorsの重みを直接インポートする',
        content: [
          'サポートされているアーキテクチャなら、GGUF変換を省略できます。safetensorsの重みがあるディレクトリにこの1行だけのModelfileを置き（そこでは`FROM .`を使えます）、そのディレクトリで`ollama create my-model`を実行します。',
          'Ollamaのドキュメントには、ディレクトリにはサポート対象アーキテクチャの重みが必要とあるだけで、互換性の詳細はありません。お使いのモデルファミリーについてはOllamaのインポートページを確認してください。',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: 'アダプター経由：ADAPTERとconvert_lora_to_gguf.py',
        content: [
          'OllamaのModelfileパーサーは`ADAPTER`命令を受け付けますが、現在のModelfileリファレンスの表には載っておらず、インポートのページにもアダプターのインポート説明はありません。使う前にお使いのOllamaのバージョンで確認してください。この経路は当社では検証していません。',
          'llama.cppには、`convert_lora_to_gguf.py`（LoRAアダプターをGGUFに変換。`--base`でベースモデルを指定）と、`llama-export-lora`（アダプターをベースモデルに適用して書き出す）が含まれます。アダプターは、学習に使ったベースモデルとまったく同じモデルでのみ動作します。',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Modelfileの命令一覧',
        content: [
          'OllamaのModelfileリファレンスによると、命令は大文字小文字を区別せず、任意の順序で書けます。必須なのは`FROM`だけです。',
        ],
        columns: [
          '命令',
          '役割',
        ],
        rows: [
          {
            "命令": 'FROM',
            "役割": 'ベースモデル、.ggufファイル、safetensorsフォルダー',
          },
          {
            "命令": 'PARAMETER',
            "役割": '実行時パラメーターを設定',
          },
          {
            "命令": 'TEMPLATE',
            "役割": '完全なプロンプトテンプレート（Go構文）',
          },
          {
            "命令": 'SYSTEM',
            "役割": 'テンプレートで使うシステムメッセージ',
          },
          {
            "命令": 'ADAPTER',
            "役割": 'LoRAアダプターのパス（パーサーのみ。上記参照）',
          },
          {
            "命令": 'LICENSE',
            "役割": '共有するモデルのライセンス文',
          },
          {
            "命令": 'MESSAGE',
            "役割": '会話履歴の事前設定',
          },
          {
            "命令": 'REQUIRES',
            "役割": '必要な最小Ollamaバージョン',
          },
          {
            "命令": 'CAPABILITY',
            "役割": '追加の機能を宣言',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: 'パラメーターの既定値とコンテキスト長の食い違い',
        content: [
          '以下は、OllamaのModelfileリファレンスに記載されている既定値です。頼りにする値は明示的に設定してください。',
          'コンテキスト長は、異なる値で2か所に記載されています。Ollamaのコンテキスト長のページはVRAM別の既定値を示しており、24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256kです。Modelfileリファレンスは`num_ctx`を2048としています。どちらも前提にせず、`PARAMETER num_ctx`を設定し、読み込み後に`ollama ps`で確認してください。',
        ],
        columns: [
          'パラメーター',
          '文書上の既定値',
        ],
        rows: [
          {
            "パラメーター": 'num_ctx',
            "文書上の既定値": 'VRAMにより異なる（本文参照）。Modelfileページでは2048',
          },
          {
            "パラメーター": 'temperature',
            "文書上の既定値": '0.8',
          },
          {
            "パラメーター": 'top_k',
            "文書上の既定値": '40',
          },
          {
            "パラメーター": 'top_p',
            "文書上の既定値": '0.9',
          },
          {
            "パラメーター": 'min_p',
            "文書上の既定値": '0.0',
          },
          {
            "パラメーター": 'repeat_penalty',
            "文書上の既定値": '1.0（無効）',
          },
          {
            "パラメーター": 'repeat_last_n',
            "文書上の既定値": '64',
          },
          {
            "パラメーター": 'num_predict',
            "文書上の既定値": '-1（無制限）',
          },
          {
            "パラメーター": 'seed',
            "文書上の既定値": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: '事前学習が正当化されるのはどんなときか',
        content: [
          '事前学習は生のテキストからモデルを学習する方法で、非常に大規模なコーパスとGPUクラスターが必要です。Chinchilla論文は、与えられた計算予算に対して、モデルサイズと学習トークン数をどう一緒に増やすべきかを検討しています。',
          '検討するのは、既存モデルがカバーしない大規模なコーパスを持ち、取り分けたデータで試したLoRAファインチューニングが目標に届かず、計算資源の費用を賄える場合だけです。そうでなければ、プロンプト、Modelfile、RAG、LoRAから始めてください。',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: '公開前に評価する',
        content: [
          '学習の実行結果だけでなく、実際に動かすファイルを測定してください。',
        ],
        items: [
          '**取り分けたテストセット：** 学習で一度も見せていない例（Unslothは約20%を提案）。',
          '**タスク指標：** 正解率、F1、または用途に合ったチェックリスト。',
          '**ベースモデルとの比較：** 変更なしのベースモデルで同じプロンプトを実行。',
          '**量子化後のファイル：** llama.cppが精度低下の可能性を挙げているため、量子化後に再テスト。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '**q4_k_mをコンバーターに渡す。** `convert_hf_to_gguf.py --outtype`は受け付けません。bf16かq8_0に変換してから`llama-quantize`を実行します。',
          '**ollama createがGGUFを量子化すると期待する。** Ollamaのインポートページには、量子化しないと書かれています。',
          '**チャットテンプレートの誤り。** 学習時と異なるテンプレートは、意味不明な出力や終わらない出力の原因になります。',
          '**既定のコンテキストに頼る。** 既定値は情報源やVRAMで異なります。`num_ctx`を設定し、`ollama ps`で確認します。',
          '**学習データでテストする。** 学習例での損失は、新しい入力での性能をほとんど示しません。',
          '**別のベースモデルでアダプターを使う。** アダプターは学習に使ったモデルにしか合いません。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Modelfileはファインチューニングと同じですか？',
            a: 'いいえ。Modelfileは既存モデルにシステムプロンプト、パラメーター、任意でテンプレートを加えてまとめるもので、学習は行いません。ファインチューニングは学習で重みを変え、できたモデルをModelfile経由でOllamaにインポートします。',
          },
          {
            q: 'GGUFやsafetensorsのモデルをOllamaにインポートするには？',
            a: 'GGUFファイルなら、FROM /path/to/file.ggufと書いたModelfileを作り、ollama create my-modelを実行します。サポート対象アーキテクチャのsafetensorsディレクトリなら、FROMにディレクトリのパスを指定します。OllamaはインポートでGGUFを量子化しないため、先にllama.cppのllama-quantizeで量子化してください。',
          },
          {
            q: '学習例は何件必要ですか？',
            a: 'Unslothのガイドは固定の件数を示しておらず、データの質と量が結果を大きく左右するとしています。小さくきれいなセットから始め、約20%をテスト用に取り分け、テストで不足が見えた部分にデータを足してください。',
          },
          {
            q: 'LoRAとフルファインチューニングの違いは？',
            a: 'LoRAはベースの重みを固定し、小さな低ランク行列を学習します。LoRA論文は、Adamを使ったGPT-3 175Bのフルファインチューニングと比べ、学習可能パラメーターが1万分の1、GPUメモリが3分の1と報告しています。フルファインチューニングは全重みを更新し、はるかに多くのメモリが必要です。',
          },
          {
            q: 'カスタムモデルのコンテキスト長はどうなりますか？',
            a: '設定した値になります。Ollamaは24 GiB未満のVRAMで4k、24 GiB以上で32k、48 GiB以上で256kという既定値を示していますが、Modelfileリファレンスはnum_ctxを2048としています。ModelfileにPARAMETER num_ctxを追加し、ollama psで確認してください。',
          },
          {
            q: '事前学習を検討すべきなのはどんなときですか？',
            a: '既存モデルがカバーしない非常に大規模なコーパスがあり、取り分けたデータで測ったLoRAファインチューニングが目標に届かず、GPUクラスターの費用を賄える場合だけです。多くのプロジェクトでは、プロンプト、RAG、LoRAが先です。',
          },
          {
            q: 'ファインチューニングにはどのフレームワークを使うべきですか？',
            a: 'Unsloth、Axolotl、PEFTを組み合わせたHugging Face Transformersは、いずれもLoRAアダプターを学習できます。ドキュメントとハードウェア対応が自分の環境に合うものを選び、始める前にツールのバージョン表でリリース日を確認してください。',
          },
          {
            q: 'カスタムモデルを共有したり販売したりできますか？',
            a: 'まずベースモデルのライセンスを確認してください。Qwen3-8Bのモデルカードの表記はApache 2.0です。MetaのLlamaモデルはMeta独自のコミュニティライセンスで、その本文に派生モデルを再配布する際の条件が定められています。ベースモデルのリポジトリにあるライセンス本文を読み、ModelfileのLICENSE行にも正確に記載してください。',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: '学習データとモデルのライセンス',
        content: [
          'このセクションは一般的な情報であり、法的助言ではありません。ルールは国やデータの種類によって異なります。',
        ],
        items: [
          '**個人データ：** 個人データを含む学習例は、GDPRなどの法律の下では個人データの処理にあたります。GDPR第5条1項(c)はデータ最小化を定めています。モデルに不要なものは削除または匿名化してください。',
          '**ライセンス：** ファインチューニングや量子化をした派生モデルを共有できるかどうかは、ベースモデルのライセンス本文に従います。公開前に読んでください。',
          '**機微な項目：** 健康、金融、従業員のデータで学習する前に、法務またはコンプライアンスの担当者に確認してください。',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: '本文で言及したツールのバージョン',
        content: [
          'このガイドで挙げた各ツールの、GitHubの最新リリースタグとその日付です。',
          'llama.cppはGitHubの「Latest」リリースv1.1.1（2026年12月4日）とは別に、ビルドタグ（b13171、2026年12月11日）を公開しています。UnslothのGitHubタグはベータタグで、PyPIのバージョンは2026.12.7です。',
        ],
        columns: [
          'ツール',
          '最新リリース',
          '公開日',
        ],
        rows: [
          {
            "ツール": '[Ollama](https://github.com/ollama/ollama/releases)',
            "最新リリース": 'v0.40.22',
            "公開日": '2026年12月5日',
          },
          {
            "ツール": '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "最新リリース": 'v1.1.1',
            "公開日": '2026年12月4日',
          },
          {
            "ツール": '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "最新リリース": 'v0.1.933-beta',
            "公開日": '2026年12月11日',
          },
          {
            "ツール": '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "最新リリース": 'v0.21.1',
            "公開日": '2026年10月27日',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LoRAでローカルLLMをファインチューニング](/ja/local-llms/fine-tuning-local-llms-lora) -- LoRA学習をステップごとに解説。',
          '[LLMファインチューニングフレームワーク比較](/ja/local-llms/best-llm-fine-tuning-framework-2026) -- Unsloth、Axolotlなどを比較。',
          '[ローカルモデルの量子化](/ja/local-llms/llm-quantization-explained) -- Q4_K_Mなどの形式の意味。',
          '[Ollamaコマンドガイド](/ja/local-llms/ollama-command-guide) -- Ollamaのコマンドを一覧で。',
          '[ローカルRAGツール比較](/ja/local-llms/best-local-rag-tools) -- 再学習なしで文書を追加。',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) -- GPU、Apple Silicon、CPUの要件。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- 命令、パラメーター、既定値、FROMの書式。',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- safetensorsとGGUFのインポート。GGUFのインポート時は量子化なし。',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- VRAM別の既定コンテキスト長。',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- ADAPTERが解析されることを示すソースコード。',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- コンバーターの引数と--outtypeの値。',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- llama-quantizeの使い方と精度に関する注記。',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- LoRAアダプターをGGUFに変換するコンバーター。',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- 学習率、エポック数、3 GBのVRAM、75%のメモリ、20%のテスト分割。',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- GGUFエクスポートとチャットテンプレートの注意点。',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- LoRA原論文（GPT-3 175Bでの1万分の1と3分の1）。',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- モデルサイズと学習トークン数のスケーリング。',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- 既定のバインドアドレス127.0.0.1:11434とOLLAMA_HOST。',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- ライセンス欄はApache 2.0と記載。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-zh.webp',
    title: '创建自定义本地 LLM（2026）：微调、转换为 GGUF、在 Ollama 中运行',
    seoTitle: '自定义本地LLM：LoRA、GGUF与Ollama',
    intro: '自定义本地 LLM 有三种做法：用 Modelfile 改变现有模型的行为，用微调改变其权重，或用预训练从零构建新模型。本指南介绍实用路径：用 LoRA 微调、合并、用 llama.cpp 转换为 GGUF、量化，再通过 Modelfile 在 [Ollama](https://ollama.com/) 中运行结果。',
    metaDescription: '创建自定义本地 LLM：用 LoRA 微调，用 llama.cpp 转换为 GGUF 并量化，再通过 Modelfile 在 Ollama 中运行。命令均依据官方文档。',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: '自定义本地 LLM 有三种做法：用 Modelfile 改变现有模型的行为，用微调改变其权重，或用预训练从零构建新模型。对大多数项目而言，实用路径是：LoRA 微调、合并适配器、用 llama.cpp 转换为 GGUF、用 llama-quantize 量化，再通过 Modelfile 在 Ollama 中运行该文件。',
    audience: '为生产或内部使用构建自定义本地 LLM 的工程师',
    readTime: '阅读约12分钟',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '定制方式对比',
        anchor: '#approaches',
      },
      {
        label: '微调流程',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA 与全量微调',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: '转换为 GGUF',
        anchor: '#convert-to-gguf',
      },
      {
        label: '量化 GGUF',
        anchor: '#quantize-gguf',
      },
      {
        label: '编写 Modelfile',
        anchor: '#write-modelfile',
      },
      {
        label: '创建并运行',
        anchor: '#create-and-run',
      },
      {
        label: '导入 Safetensors',
        anchor: '#import-safetensors',
      },
      {
        label: '适配器路线',
        anchor: '#adapter-route',
      },
      {
        label: 'Modelfile 指令',
        anchor: '#modelfile-reference',
      },
      {
        label: '参数默认值',
        anchor: '#parameter-defaults',
      },
      {
        label: '预训练基础',
        anchor: '#pretraining-basics',
      },
      {
        label: '评估',
        anchor: '#evaluation',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '数据与许可证',
        anchor: '#data-and-licences',
      },
      {
        label: '工具版本',
        anchor: '#tool-versions',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Modelfile 把现有模型与系统提示词、参数和模板打包在一起，LoRA 微调会改变其权重，预训练则从零构建新模型；对大多数项目而言，实用路径是 LoRA 微调、用 llama.cpp 转换为 GGUF、用 llama-quantize 量化，再执行 ollama create。',
          },
          {
            type: 'plain-terms',
            text: '要得到自定义的 Ollama 模型，不一定要训练：Modelfile 可以为你已有的模型设置系统提示词和参数。只有当模型需要学会你的数据、风格或输出格式时才需要训练。训练之后，必须先把模型转换为 GGUF 并量化，Ollama 才能把它当作单个文件运行。',
          },
        ],
        items: [
          '**Modelfile：** `ollama create` 根据一行 `FROM` 以及可选的 `PARAMETER`、`TEMPLATE`、`SYSTEM` 行构建命名模型，不会训练模型。',
          '**微调：** LoRA 用你的样本训练小型适配器权重；Unsloth 的文档称使用其 notebook 仅需 3 GB 显存即可微调。',
          '**导出：** `convert_hf_to_gguf.py` 可输出 f32、f16、bf16 或 q8_0 文件；要得到 Q4_K_M，需再运行 `llama-quantize`。Ollama 在导入时不会量化 GGUF 文件。',
          '**上下文：** 请显式设置 `num_ctx`。Ollama 文档给出的默认值为：显存低于 24 GiB 时 4k，24 GiB 起 32k，48 GiB 起 256k；而 Modelfile 参考页写的是 2048。',
          '**预训练：** 需要非常庞大的语料和 GPU 集群；请先尝试提示词、RAG 和 LoRA。',
        ],
      },
      approaches: {
        id: 'approaches',
        title: '定制方式对比：Modelfile、RAG、LoRA、预训练',
        content: [
          '先从能解决问题的最低成本方式入手。表格越往下，改动的系统部分越多，所需数据和算力也越多。',
        ],
        columns: [
          '方式',
          '改变什么',
          '需要什么',
          '适合场景',
        ],
        rows: [
          {
            "方式": 'Modelfile（SYSTEM、PARAMETER）',
            "改变什么": '指令与设置',
            "需要什么": '一个基础模型',
            "适合场景": '语气、格式、固定规则',
          },
          {
            "方式": 'RAG',
            "改变什么": '加入提示词的文档',
            "需要什么": '嵌入模型、检索索引',
            "适合场景": '经常变化的事实',
          },
          {
            "方式": 'LoRA / QLoRA 微调',
            "改变什么": '小型适配器权重',
            "需要什么": '标注样本、一块 GPU',
            "适合场景": '风格、格式、领域用语',
          },
          {
            "方式": '全量微调',
            "改变什么": '全部模型权重',
            "需要什么": '多得多的 GPU 显存',
            "适合场景": 'LoRA 不够用时',
          },
          {
            "方式": '预训练',
            "改变什么": '全新的基础模型',
            "需要什么": '海量语料、GPU 集群',
            "适合场景": '构建新的基础模型',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: '使用 LoRA 的微调流程',
        numberedItems: [
          '按模型期望的格式（输入加上期望的回答）收集样本并清洗：数据质量在很大程度上决定结果。',
          '选择一个许可证允许你用途的 instruct 基础模型，并记下它的准确名称和聊天模板。',
          '留出约 20% 的样本作为测试集（Unsloth 建议用于测试的比例）。',
          '训练 LoRA 适配器，例如使用 [Unsloth](https://unsloth.ai/)、Axolotl，或 Hugging Face Transformers 加 PEFT。Unsloth 给出的默认学习率为 2e-4，并建议训练 1-3 个 epoch 以限制过拟合。',
          '在留出的测试集上评估适配器，并用相同提示词与未改动的基础模型对比。',
          '把适配器合并进基础模型，并保存 16 位 safetensors 权重（例如使用 PEFT 的 `merge_and_unload()`，或框架自带的合并保存选项）。',
          '把合并后的模型转换为 GGUF、量化，并导入 Ollama（见后续章节）。',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA 与全量微调',
        content: [
          'LoRA 冻结原始权重，转而训练小型低秩矩阵。LoRA 论文报告称，与使用 Adam 微调 GPT-3 175B 相比，它可将可训练参数减少到万分之一，将 GPU 显存需求降至三分之一；对小模型，节省幅度会不同。',
          'QLoRA 在此基础上对冻结的基础权重做 4 位量化。Unsloth 表示，4 位量化可节省 75% 的显存，其 notebook 仅需 3 GB 显存即可微调。',
          '全量微调会更新每个权重，需要多得多的显存。只有当用你的数据训练的 LoRA 适配器在留出测试中达不到目标时才使用它。',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: '把合并后的模型转换为 GGUF',
        content: [
          '在 shell 中运行这些命令。前提：已安装 git、Python 3 和 pip，并且在运行命令的位置旁有一个名为 merged-model 的文件夹，里面是合并后的 safetensors 权重和分词器文件。',
          '`convert_hf_to_gguf.py` 的 `--outtype` 接受 f32、f16、bf16、q8_0、tq1_0、tq2_0 和 auto。它不能直接写出 Q4_K_M：请先转换为 bf16，再在下一步量化。',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: '用 llama-quantize 量化 GGUF',
        content: [
          '在上一步创建的 llama.cpp 文件夹中运行这些命令。前提：已安装 CMake 和 C++ 编译器。',
          'llama.cpp 的 quantize 工具读取 F32 或 BF16 等高精度 GGUF，并写出更小的量化文件。其 README 指出量化可能带来一定的精度损失，因此请测试量化后的文件，而不只是 bf16 版本。',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: '编写 Modelfile',
        content: [
          '把这段文字保存为名为 Modelfile 的文件，放在包含 .gguf 文件的文件夹中（llama.cpp 文件夹的上一级）。这是 Modelfile 语法，不是 shell 脚本。',
          '`FROM` 接受模型名称、.gguf 路径（绝对路径或相对 Modelfile 的路径）或 safetensors 目录。如果回答看起来不正常，请添加与训练时聊天模板一致的 `TEMPLATE`：Unsloth 指出，在 Ollama 中输出质量差或无休止生成，通常源于聊天模板不正确。',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: '在 Ollama 中创建并运行模型',
        content: [
          '在包含 Modelfile 的文件夹中，用 shell 运行这些命令。`cd ..` 假设你仍位于前面步骤的 llama.cpp 文件夹内。',
          'Ollama 默认在 127.0.0.1 的 11434 端口提供 API。如果为了从其他机器访问而把 `OLLAMA_HOST` 改成 0.0.0.0，任何能访问该端口的人都可以使用该 API：Ollama 的 FAQ 没有描述任何身份验证，请用防火墙或 VPN 限制该端口。',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: '直接导入 Safetensors 权重',
        content: [
          '对受支持的架构，可以跳过 GGUF 转换：在存放 safetensors 权重的目录中放一个只含这一行的 Modelfile（在该目录里使用 `FROM .`），然后在该目录运行 `ollama create my-model`。',
          'Ollama 文档只说明目录中必须包含受支持架构的权重，没有更多兼容性细节，请针对你的模型系列查看 Ollama 的导入页面。',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: '适配器路线：ADAPTER 与 convert_lora_to_gguf.py',
        content: [
          'Ollama 的 Modelfile 解析器接受 `ADAPTER` 指令，但当前的 Modelfile 参考表没有列出它，导入页面也没有描述适配器导入，因此使用前请在你的 Ollama 版本上验证。我们没有测试过这条路线。',
          'llama.cpp 提供 `convert_lora_to_gguf.py`（把 LoRA 适配器转换为 GGUF，`--base` 指向基础模型）和 `llama-export-lora`（把适配器应用到基础模型并导出结果）。适配器只能配合训练它时所用的那个基础模型。',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Modelfile 指令速览',
        content: [
          '根据 Ollama 的 Modelfile 参考页，指令不区分大小写，可以按任意顺序出现。只有 `FROM` 是必需的。',
        ],
        columns: [
          '指令',
          '作用',
        ],
        rows: [
          {
            "指令": 'FROM',
            "作用": '基础模型、.gguf 文件或 safetensors 文件夹',
          },
          {
            "指令": 'PARAMETER',
            "作用": '设置运行时参数',
          },
          {
            "指令": 'TEMPLATE',
            "作用": '完整的提示词模板（Go 模板语法）',
          },
          {
            "指令": 'SYSTEM',
            "作用": '模板中使用的系统消息',
          },
          {
            "指令": 'ADAPTER',
            "作用": 'LoRA 适配器路径（仅解析器支持，见上文）',
          },
          {
            "指令": 'LICENSE',
            "作用": '所分享模型的许可证文本',
          },
          {
            "指令": 'MESSAGE',
            "作用": '预设的对话历史',
          },
          {
            "指令": 'REQUIRES',
            "作用": '所需的最低 Ollama 版本',
          },
          {
            "指令": 'CAPABILITY',
            "作用": '声明额外的模型能力',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: '参数默认值与上下文长度的冲突',
        content: [
          '下表是 Ollama 的 Modelfile 参考页列出的默认值。凡是你依赖的值，请显式设置。',
          '上下文长度在文档中出现了两次，数值不同。Ollama 的上下文长度页面按显存给出默认值：低于 24 GiB 为 4k，24 到 48 GiB 为 32k，48 GiB 起为 256k。Modelfile 参考页则把 `num_ctx` 写作 2048。不要想当然地采用任何一个：请设置 `PARAMETER num_ctx`，加载后用 `ollama ps` 核对。',
        ],
        columns: [
          '参数',
          '文档中的默认值',
        ],
        rows: [
          {
            "参数": 'num_ctx',
            "文档中的默认值": '取决于显存（见正文）；Modelfile 页为 2048',
          },
          {
            "参数": 'temperature',
            "文档中的默认值": '0.8',
          },
          {
            "参数": 'top_k',
            "文档中的默认值": '40',
          },
          {
            "参数": 'top_p',
            "文档中的默认值": '0.9',
          },
          {
            "参数": 'min_p',
            "文档中的默认值": '0.0',
          },
          {
            "参数": 'repeat_penalty',
            "文档中的默认值": '1.0（关闭）',
          },
          {
            "参数": 'repeat_last_n',
            "文档中的默认值": '64',
          },
          {
            "参数": 'num_predict',
            "文档中的默认值": '-1（不限制）',
          },
          {
            "参数": 'seed',
            "文档中的默认值": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: '预训练：何时才有必要',
        content: [
          '预训练从原始文本中学习出一个模型，需要非常庞大的语料和 GPU 集群。Chinchilla 论文研究了在给定算力预算下，模型规模与训练 token 数应如何同步增长。',
          '只有在你拥有现有模型未覆盖的大规模语料、在留出数据上测试的 LoRA 微调达不到目标、并且能承担算力成本时才考虑它。否则请先从提示词、Modelfile、RAG 或 LoRA 开始。',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: '上线前先评估',
        content: [
          '要测量你实际运行的那个文件，而不仅是训练过程。',
        ],
        items: [
          '**留出的测试集：** 模型训练时从未见过的样本（Unsloth 建议约 20%）。',
          '**任务指标：** 准确率、F1，或与你的用例相符的检查清单。',
          '**与基础模型对比：** 用同样的提示词运行未改动的基础模型。',
          '**量化后的文件：** 量化后重新测试，因为 llama.cpp 指出量化可能损失精度。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**把 q4_k_m 传给转换脚本。** `convert_hf_to_gguf.py --outtype` 不接受它；请转换为 bf16 或 q8_0，再运行 `llama-quantize`。',
          '**以为 ollama create 会量化 GGUF。** Ollama 导入页面说明它不会。',
          '**聊天模板错误。** 与训练时不一致的模板可能产生乱码或无休止的输出。',
          '**依赖默认上下文。** 默认值因来源和显存而异；请设置 `num_ctx` 并用 `ollama ps` 核对。',
          '**用训练数据做测试。** 训练样本上的损失很难说明模型对新输入的表现。',
          '**把适配器用在另一个基础模型上。** 适配器只匹配训练它时所用的模型。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Modelfile 和微调是一回事吗？',
            a: '不是。Modelfile 把现有模型与系统提示词、参数以及可选的模板打包在一起，不会训练任何东西。微调通过训练改变权重，得到的模型随后通过 Modelfile 导入 Ollama。',
          },
          {
            q: '如何把 GGUF 或 safetensors 模型导入 Ollama？',
            a: '对于 GGUF 文件，写一个包含 FROM /path/to/file.gguf 的 Modelfile，然后运行 ollama create my-model。对于受支持架构的 safetensors 目录，则在 FROM 中填写目录路径。Ollama 在导入时不会量化 GGUF 文件，请先用 llama.cpp 的 llama-quantize 量化。',
          },
          {
            q: '我需要多少训练样本？',
            a: 'Unsloth 的指南没有给出固定数字：它指出数据的质量和数量在很大程度上决定结果。先从一小批干净的数据开始，留出约 20% 用于测试，并在测试暴露不足的地方补充数据。',
          },
          {
            q: 'LoRA 与全量微调有什么区别？',
            a: 'LoRA 冻结基础权重，训练小型低秩矩阵。LoRA 论文报告称，与使用 Adam 对 GPT-3 175B 做全量微调相比，可训练参数减少到万分之一，GPU 显存减少到三分之一。全量微调更新全部权重，需要多得多的显存。',
          },
          {
            q: '我的自定义模型会使用多长的上下文？',
            a: '取决于你设置的值。Ollama 文档给出按显存划分的默认值：低于 24 GiB 为 4k，24 GiB 起 32k，48 GiB 起 256k；Modelfile 参考页则把 num_ctx 写作 2048。请在 Modelfile 中添加 PARAMETER num_ctx，并用 ollama ps 核对。',
          },
          {
            q: '什么时候值得考虑预训练？',
            a: '只有当你拥有现有模型未覆盖的超大语料、在留出数据上测得的 LoRA 微调达不到目标、并且能承担 GPU 集群费用时。对大多数项目来说，应先用提示词、RAG 或 LoRA。',
          },
          {
            q: '微调应该选哪个框架？',
            a: 'Unsloth、Axolotl 以及搭配 PEFT 的 Hugging Face Transformers 都能训练 LoRA 适配器。请选择文档和硬件支持与你的环境相符的那个，并在开始前查看工具版本表中的发布日期。',
          },
          {
            q: '我可以分享或出售自己的自定义模型吗？',
            a: '先查看基础模型的许可证。Qwen3-8B 的模型卡标注为 Apache 2.0；Meta 的 Llama 模型使用 Meta 自己的社区许可证，其文本对再分发衍生模型设定了条件。请阅读基础模型仓库中的许可证全文，并在 Modelfile 的 LICENSE 行中准确标注。',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: '训练数据与模型许可证',
        content: [
          '本节为一般性信息，不构成法律意见。规则因国家和数据类型而异。',
        ],
        items: [
          '**个人数据：** 含有个人数据的训练样本，在 GDPR 等法律下属于对个人数据的处理，其中第 5 条第 1 款(c)项规定了数据最小化。请删除或匿名化模型不需要的内容。',
          '**许可证：** 基础模型的许可证文本决定能否分享微调或量化后的衍生模型；发布模型前请先阅读。',
          '**敏感字段：** 在使用健康、金融或员工数据训练之前，请先咨询法务或合规人员。',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: '文中提到的工具版本',
        content: [
          '本指南提到的每个工具在 GitHub 上的最新发布标签及其日期。',
          'llama.cpp 除 GitHub 的“Latest”版本 v1.1.1（2026年12月4日）外，还发布构建标签（b13171，2026年12月11日）；Unsloth 的 GitHub 标签是 beta 标签，其 PyPI 版本为 2026.12.7。',
        ],
        columns: [
          '工具',
          '最新发布',
          '发布日期',
        ],
        rows: [
          {
            "工具": '[Ollama](https://github.com/ollama/ollama/releases)',
            "最新发布": 'v0.40.22',
            "发布日期": '2026年12月5日',
          },
          {
            "工具": '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "最新发布": 'v1.1.1',
            "发布日期": '2026年12月4日',
          },
          {
            "工具": '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "最新发布": 'v0.1.933-beta',
            "发布日期": '2026年12月11日',
          },
          {
            "工具": '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "最新发布": 'v0.21.1',
            "发布日期": '2026年10月27日',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[用 LoRA 微调本地 LLM](/zh/local-llms/fine-tuning-local-llms-lora) -- LoRA 训练分步说明。',
          '[最佳 LLM 微调框架](/zh/local-llms/best-llm-fine-tuning-framework-2026) -- Unsloth、Axolotl 等对比。',
          '[本地模型的量化](/zh/local-llms/llm-quantization-explained) -- Q4_K_M 等格式的含义。',
          '[Ollama 命令指南](/zh/local-llms/ollama-command-guide) -- 所有 Ollama 命令集中查看。',
          '[最佳本地 RAG 工具](/zh/local-llms/best-local-rag-tools) -- 无需重新训练即可加入文档。',
          '[本地 LLM 硬件指南](/zh/local-llms/local-llm-hardware-guide) -- GPU、Apple Silicon 和 CPU 的要求。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- 指令、参数、默认值和 FROM 的写法。',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- safetensors 与 GGUF 导入；GGUF 导入时不做量化。',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- 按显存划分的默认上下文长度。',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- 显示 ADAPTER 会被解析的源代码。',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- 转换脚本的参数与 --outtype 取值。',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- llama-quantize 的用法与精度说明。',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- LoRA 适配器转 GGUF 的转换脚本。',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- 学习率、epoch、3 GB 显存、75% 显存节省和 20% 测试划分。',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- GGUF 导出与聊天模板注意事项。',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- LoRA 原始论文（针对 GPT-3 175B 的万分之一和三分之一）。',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- 模型规模与训练 token 数的缩放关系。',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- 默认绑定地址 127.0.0.1:11434 与 OLLAMA_HOST。',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- 许可证字段标注为 Apache 2.0。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Advanced Techniques',
    heroImage: '/images/create-custom-local-models-overview-hero-ko.webp',
    title: '로컬 LLM 커스터마이징 2026: 파인튜닝, GGUF 변환, Ollama 실행',
    seoTitle: '로컬 LLM 커스터마이징: 파인튜닝·GGUF·Ollama',
    intro: '로컬 LLM 커스터마이징은 세 가지 방법으로 이루어집니다. 기존 모델의 동작을 바꾸는 Modelfile, 가중치를 바꾸는 파인튜닝, 처음부터 새 모델을 만드는 사전학습입니다. 이 가이드는 실용적인 경로를 다룹니다. LoRA로 파인튜닝하고, 병합하고, llama.cpp로 GGUF로 변환해 양자화한 뒤, 결과를 [Ollama](https://ollama.com/)에서 Modelfile로 실행합니다.',
    metaDescription: '로컬 LLM 커스터마이징 방법. LoRA 파인튜닝, llama.cpp로 GGUF 변환과 양자화, Ollama Modelfile 실행까지 공식 문서 기준 명령어로 설명합니다.',
    publishDate: '2026-04-04',
    dateModified: '2026-12-11',
    leadAnswerBlock: '로컬 LLM 커스터마이징은 세 가지 방법으로 이루어집니다. 기존 모델의 동작을 바꾸는 Modelfile, 가중치를 바꾸는 파인튜닝, 처음부터 새 모델을 만드는 사전학습입니다. 대부분의 프로젝트에서는 LoRA 파인튜닝, 어댑터 병합, llama.cpp로 GGUF 변환, llama-quantize로 양자화, 그리고 Modelfile을 통한 Ollama 실행이 실용적인 경로입니다.',
    audience: '프로덕션 또는 내부용 커스텀 로컬 LLM을 구축하는 엔지니어',
    readTime: '12분 읽기',
    educationalLevel: 'Advanced',
    primaryTerm: 'model creation',
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '커스터마이징 방식 비교',
        anchor: '#approaches',
      },
      {
        label: '파인튜닝 경로',
        anchor: '#finetuning-path',
      },
      {
        label: 'LoRA와 전체 파인튜닝',
        anchor: '#lora-vs-full-finetuning',
      },
      {
        label: 'GGUF로 변환',
        anchor: '#convert-to-gguf',
      },
      {
        label: 'GGUF 양자화',
        anchor: '#quantize-gguf',
      },
      {
        label: 'Modelfile 작성',
        anchor: '#write-modelfile',
      },
      {
        label: '생성 및 실행',
        anchor: '#create-and-run',
      },
      {
        label: 'Safetensors 가져오기',
        anchor: '#import-safetensors',
      },
      {
        label: '어댑터 경로',
        anchor: '#adapter-route',
      },
      {
        label: 'Modelfile 명령어',
        anchor: '#modelfile-reference',
      },
      {
        label: '파라미터 기본값',
        anchor: '#parameter-defaults',
      },
      {
        label: '사전학습 기초',
        anchor: '#pretraining-basics',
      },
      {
        label: '평가',
        anchor: '#evaluation',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '데이터와 라이선스',
        anchor: '#data-and-licences',
      },
      {
        label: '도구 버전',
        anchor: '#tool-versions',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Modelfile은 기존 모델에 시스템 프롬프트, 파라미터, 템플릿을 묶어 주고, LoRA 파인튜닝은 가중치를 바꾸며, 사전학습은 새 모델을 처음부터 만듭니다. 대부분의 프로젝트에서는 LoRA 파인튜닝, llama.cpp GGUF 변환, llama-quantize 양자화, ollama create가 실용적인 경로입니다.',
          },
          {
            type: 'plain-terms',
            text: '커스텀 Ollama 모델을 얻기 위해 반드시 학습해야 하는 것은 아닙니다. Modelfile로 이미 가진 모델에 시스템 프롬프트와 파라미터를 설정할 수 있습니다. 모델이 내 데이터, 문체, 출력 형식을 배워야 할 때만 학습하십시오. 학습 후에는 Ollama가 단일 파일로 실행할 수 있도록 모델을 GGUF로 변환하고 양자화해야 합니다.',
          },
        ],
        items: [
          '**Modelfile:** `ollama create`는 `FROM` 줄과 선택적인 `PARAMETER`, `TEMPLATE`, `SYSTEM` 줄로 이름 있는 모델을 만듭니다. 모델을 학습하지는 않습니다.',
          '**파인튜닝:** LoRA는 작은 어댑터 가중치를 내 예제로 학습합니다. Unsloth는 노트북을 사용하면 3 GB VRAM만으로도 파인튜닝할 수 있다고 안내합니다.',
          '**내보내기:** `convert_hf_to_gguf.py`는 f32, f16, bf16, q8_0 파일을 만듭니다. Q4_K_M이 필요하면 이후에 `llama-quantize`를 실행합니다. Ollama는 가져오기 시 GGUF 파일을 양자화하지 않습니다.',
          '**컨텍스트:** `num_ctx`를 명시적으로 설정하십시오. Ollama 문서는 VRAM 24 GiB 미만에서 4k, 24 GiB부터 32k, 48 GiB부터 256k를 안내하지만 Modelfile 레퍼런스는 2048로 표기합니다.',
          '**사전학습:** 매우 큰 코퍼스와 GPU 클러스터가 필요합니다. 먼저 프롬프트, RAG, LoRA를 시도하십시오.',
        ],
      },
      approaches: {
        id: 'approaches',
        title: '커스터마이징 방식 비교: Modelfile, RAG, LoRA, 사전학습',
        content: [
          '문제를 해결할 수 있는 가장 저렴한 방식부터 시작하십시오. 표에서 아래로 갈수록 시스템을 더 많이 바꾸고 더 많은 데이터와 연산이 필요합니다.',
        ],
        columns: [
          '방식',
          '바뀌는 것',
          '필요한 것',
          '적합한 용도',
        ],
        rows: [
          {
            "방식": 'Modelfile (SYSTEM, PARAMETER)',
            "바뀌는 것": '지시문과 설정',
            "필요한 것": '기본 모델',
            "적합한 용도": '어투, 형식, 고정 규칙',
          },
          {
            "방식": 'RAG',
            "바뀌는 것": '프롬프트에 추가되는 문서',
            "필요한 것": '임베딩 모델, 검색 인덱스',
            "적합한 용도": '자주 바뀌는 사실',
          },
          {
            "방식": 'LoRA / QLoRA 파인튜닝',
            "바뀌는 것": '작은 어댑터 가중치',
            "필요한 것": '학습 예제, GPU 1장',
            "적합한 용도": '문체, 형식, 도메인 용어',
          },
          {
            "방식": '전체 파인튜닝',
            "바뀌는 것": '모든 가중치',
            "필요한 것": '훨씬 많은 GPU 메모리',
            "적합한 용도": 'LoRA로 부족할 때',
          },
          {
            "방식": '사전학습',
            "바뀌는 것": '새로운 기본 모델',
            "필요한 것": '방대한 코퍼스, 클러스터',
            "적합한 용도": '새 기본 모델 제작',
          },
        ],
      },
      finetuningPath: {
        id: 'finetuning-path',
        title: 'LoRA 파인튜닝 경로',
        numberedItems: [
          '모델이 기대하는 형식(입력과 원하는 답변)으로 예제를 모으고 정제하십시오. 데이터 품질이 결과를 크게 좌우합니다.',
          '라이선스가 내 용도를 허용하는 instruct 계열 기본 모델을 고르고, 정확한 이름과 채팅 템플릿을 기록하십시오.',
          '예제의 약 20%를 테스트용으로 따로 보관하십시오(Unsloth가 테스트용으로 제안하는 비율입니다).',
          '[Unsloth](https://unsloth.ai/), Axolotl 또는 PEFT를 사용한 Hugging Face Transformers 등으로 LoRA 어댑터를 학습합니다. Unsloth는 기본 학습률을 2e-4로 안내하고, 과적합을 줄이기 위해 1~3 에폭을 권장합니다.',
          '보관해 둔 테스트 세트로 어댑터를 평가하고, 같은 프롬프트로 변경하지 않은 기본 모델과 비교하십시오.',
          '어댑터를 기본 모델에 병합하고 16비트 safetensors 가중치로 저장합니다(예: PEFT의 `merge_and_unload()` 또는 프레임워크의 병합 저장 옵션).',
          '병합한 모델을 GGUF로 변환하고 양자화한 뒤 Ollama로 가져옵니다(다음 섹션).',
        ],
      },
      loraVsFull: {
        id: 'lora-vs-full-finetuning',
        title: 'LoRA와 전체 파인튜닝',
        content: [
          'LoRA는 원래 가중치를 고정하고 대신 작은 저랭크 행렬을 학습합니다. LoRA 논문은 Adam으로 GPT-3 175B를 파인튜닝하는 것과 비교해 학습 가능한 파라미터를 1만 배, GPU 메모리를 3배 줄일 수 있다고 보고합니다. 작은 모델에서는 절감 폭이 다릅니다.',
          'QLoRA는 고정된 기본 가중치를 4비트로 양자화합니다. Unsloth는 4비트 양자화가 메모리를 75% 절약하며, 노트북으로 3 GB VRAM만으로 파인튜닝할 수 있다고 설명합니다.',
          '전체 파인튜닝은 모든 가중치를 갱신하며 훨씬 많은 메모리가 필요합니다. 내 데이터로 학습한 LoRA 어댑터가 보관한 테스트에서 목표에 미치지 못할 때만 사용하십시오.',
        ],
      },
      convert: {
        id: 'convert-to-gguf',
        title: '병합한 모델을 GGUF로 변환',
        content: [
          '이 명령은 셸에서 실행합니다. 사전 조건: git, Python 3, pip가 설치되어 있고, 명령을 실행하는 위치 옆에 병합된 safetensors 가중치와 토크나이저 파일이 든 merged-model 폴더가 있어야 합니다.',
          '`convert_hf_to_gguf.py`의 `--outtype`은 f32, f16, bf16, q8_0, tq1_0, tq2_0, auto를 받습니다. Q4_K_M은 직접 만들 수 없으므로 먼저 bf16으로 변환하고 다음 단계에서 양자화합니다.',
        ],
        codeBlock: 'git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\npip install -r requirements.txt\npython convert_hf_to_gguf.py ../merged-model --outfile ../my-custom-model-bf16.gguf --outtype bf16',
        codeLanguage: 'bash',
      },
      quantize: {
        id: 'quantize-gguf',
        title: 'llama-quantize로 GGUF 양자화',
        content: [
          '이 명령은 이전 단계에서 만든 llama.cpp 폴더에서 실행합니다. 사전 조건: CMake와 C++ 컴파일러가 설치되어 있어야 합니다.',
          'llama.cpp의 quantize 도구는 F32나 BF16 같은 고정밀 GGUF를 받아 더 작은 양자화 파일을 만듭니다. README는 양자화로 정확도가 다소 떨어질 수 있다고 밝히므로, bf16 버전만이 아니라 양자화된 파일도 테스트하십시오.',
        ],
        codeBlock: 'cmake -B build\ncmake --build build --config Release --target llama-quantize\n./build/bin/llama-quantize ../my-custom-model-bf16.gguf ../my-custom-model-Q4_K_M.gguf Q4_K_M',
        codeLanguage: 'bash',
      },
      modelfile: {
        id: 'write-modelfile',
        title: 'Modelfile 작성',
        content: [
          '이 텍스트를 .gguf 파일이 있는 폴더(llama.cpp 폴더의 상위 폴더)에 Modelfile이라는 이름으로 저장하십시오. 셸 스크립트가 아니라 Modelfile 문법입니다.',
          '`FROM`에는 모델 이름, .gguf 경로(절대 경로 또는 Modelfile 기준 상대 경로), safetensors 디렉터리를 쓸 수 있습니다. 답변이 이상하면 학습 때 쓴 채팅 템플릿과 일치하는 `TEMPLATE`을 추가하십시오. Unsloth는 Ollama에서 품질이 낮거나 끝없이 이어지는 출력이 대개 잘못된 채팅 템플릿에서 비롯된다고 설명합니다.',
        ],
        codeBlock: 'FROM ./my-custom-model-Q4_K_M.gguf\nPARAMETER num_ctx 8192\nPARAMETER temperature 0.4\nSYSTEM """You are a support assistant for ACME billing questions. Answer briefly."""',
        codeLanguage: 'dockerfile',
      },
      createRun: {
        id: 'create-and-run',
        title: 'Ollama에서 모델 생성 및 실행',
        content: [
          '이 명령은 Modelfile이 있는 폴더에서 셸로 실행합니다. `cd ..`는 이전 단계의 llama.cpp 폴더 안에 있다고 가정합니다.',
          'Ollama는 기본적으로 127.0.0.1의 11434 포트에서 API를 제공합니다. 다른 컴퓨터에서 접근하려고 `OLLAMA_HOST`를 0.0.0.0으로 바꾸면 그 포트에 닿는 누구나 API를 사용할 수 있습니다. Ollama FAQ에는 인증에 관한 설명이 없으므로 방화벽이나 VPN으로 포트를 제한하십시오.',
        ],
        codeBlock: 'cd ..\nollama create my-custom-model -f Modelfile\nollama run my-custom-model',
        codeLanguage: 'bash',
      },
      safetensors: {
        id: 'import-safetensors',
        title: 'Safetensors 가중치 직접 가져오기',
        content: [
          '지원되는 아키텍처라면 GGUF 변환을 건너뛸 수 있습니다. safetensors 가중치가 있는 디렉터리에 이 한 줄짜리 Modelfile을 두고(그 안에서는 `FROM .`을 사용), 해당 디렉터리에서 `ollama create my-model`을 실행합니다.',
          'Ollama 문서는 디렉터리에 지원되는 아키텍처의 가중치가 있어야 한다고만 하고 호환성 세부 정보는 제공하지 않으므로, 사용하려는 모델 계열은 Ollama 가져오기 페이지에서 확인하십시오.',
        ],
        codeBlock: 'FROM /path/to/safetensors/directory',
        codeLanguage: 'dockerfile',
      },
      adapter: {
        id: 'adapter-route',
        title: '어댑터 경로: ADAPTER와 convert_lora_to_gguf.py',
        content: [
          'Ollama의 Modelfile 파서는 `ADAPTER` 명령을 받아들이지만, 현재 Modelfile 레퍼런스 표에는 나와 있지 않고 가져오기 페이지도 어댑터 가져오기를 설명하지 않습니다. 사용 전에 본인의 Ollama 버전에서 확인하십시오. 이 경로는 저희가 테스트하지 않았습니다.',
          'llama.cpp에는 `convert_lora_to_gguf.py`(LoRA 어댑터를 GGUF로 변환, `--base`로 기본 모델 지정)와 `llama-export-lora`(어댑터를 기본 모델에 적용해 내보내기)가 들어 있습니다. 어댑터는 학습에 쓴 바로 그 기본 모델에서만 동작합니다.',
        ],
      },
      modelfileRef: {
        id: 'modelfile-reference',
        title: 'Modelfile 명령어 한눈에 보기',
        content: [
          'Ollama Modelfile 레퍼런스에 따르면 명령어는 대소문자를 구분하지 않으며 순서에 상관없이 쓸 수 있습니다. 필수는 `FROM`뿐입니다.',
        ],
        columns: [
          '명령어',
          '역할',
        ],
        rows: [
          {
            "명령어": 'FROM',
            "역할": '기본 모델, .gguf 파일, safetensors 폴더',
          },
          {
            "명령어": 'PARAMETER',
            "역할": '실행 파라미터 설정',
          },
          {
            "명령어": 'TEMPLATE',
            "역할": '전체 프롬프트 템플릿(Go 문법)',
          },
          {
            "명령어": 'SYSTEM',
            "역할": '템플릿에 쓰이는 시스템 메시지',
          },
          {
            "명령어": 'ADAPTER',
            "역할": 'LoRA 어댑터 경로(파서만 지원, 위 참고)',
          },
          {
            "명령어": 'LICENSE',
            "역할": '공유하는 모델의 라이선스 문구',
          },
          {
            "명령어": 'MESSAGE',
            "역할": '미리 지정한 대화 기록',
          },
          {
            "명령어": 'REQUIRES',
            "역할": '필요한 최소 Ollama 버전',
          },
          {
            "명령어": 'CAPABILITY',
            "역할": '추가 모델 기능 선언',
          },
        ],
      },
      params: {
        id: 'parameter-defaults',
        title: '파라미터 기본값과 컨텍스트 길이 불일치',
        content: [
          '아래 값은 Ollama Modelfile 레퍼런스에 적힌 기본값입니다. 의존하는 값은 명시적으로 설정하십시오.',
          '컨텍스트 길이는 서로 다른 값으로 두 번 문서화되어 있습니다. Ollama 컨텍스트 길이 페이지는 VRAM별 기본값을 제시합니다. 24 GiB 미만은 4k, 24~48 GiB는 32k, 48 GiB부터는 256k입니다. Modelfile 레퍼런스는 `num_ctx`를 2048로 표기합니다. 어느 쪽도 가정하지 말고 `PARAMETER num_ctx`를 설정한 뒤, 로드한 후 `ollama ps`로 확인하십시오.',
        ],
        columns: [
          '파라미터',
          '문서상 기본값',
        ],
        rows: [
          {
            "파라미터": 'num_ctx',
            "문서상 기본값": 'VRAM에 따름(본문 참고), Modelfile 페이지는 2048',
          },
          {
            "파라미터": 'temperature',
            "문서상 기본값": '0.8',
          },
          {
            "파라미터": 'top_k',
            "문서상 기본값": '40',
          },
          {
            "파라미터": 'top_p',
            "문서상 기본값": '0.9',
          },
          {
            "파라미터": 'min_p',
            "문서상 기본값": '0.0',
          },
          {
            "파라미터": 'repeat_penalty',
            "문서상 기본값": '1.0(비활성)',
          },
          {
            "파라미터": 'repeat_last_n',
            "문서상 기본값": '64',
          },
          {
            "파라미터": 'num_predict',
            "문서상 기본값": '-1(제한 없음)',
          },
          {
            "파라미터": 'seed',
            "문서상 기본값": '0',
          },
        ],
      },
      pretraining: {
        id: 'pretraining-basics',
        title: '사전학습이 타당한 경우',
        content: [
          '사전학습은 원시 텍스트에서 모델을 학습하는 방식이며 매우 큰 코퍼스와 GPU 클러스터가 필요합니다. Chinchilla 논문은 주어진 연산 예산에서 모델 크기와 학습 토큰 수를 함께 어떻게 늘려야 하는지를 다룹니다.',
          '기존 모델이 다루지 못하는 대규모 코퍼스를 보유하고 있고, 보관한 데이터로 테스트한 LoRA 파인튜닝이 목표에 미치지 못하며, 연산 비용을 감당할 수 있을 때만 고려하십시오. 그렇지 않다면 프롬프트, Modelfile, RAG, LoRA부터 시작하십시오.',
        ],
      },
      evaluation: {
        id: 'evaluation',
        title: '배포 전 평가',
        content: [
          '학습 실행만이 아니라 실제로 구동할 파일을 측정하십시오.',
        ],
        items: [
          '**보관한 테스트 세트:** 학습 중 모델이 본 적 없는 예제입니다(Unsloth는 약 20%를 제안).',
          '**작업 지표:** 정확도, F1 또는 사용 사례에 맞는 체크리스트.',
          '**기본 모델과 비교:** 변경하지 않은 기본 모델에 같은 프롬프트를 실행합니다.',
          '**양자화된 파일:** llama.cpp가 정확도 저하 가능성을 밝히므로 양자화 후 다시 테스트하십시오.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**q4_k_m을 변환기에 전달.** `convert_hf_to_gguf.py --outtype`은 이를 받지 않습니다. bf16 또는 q8_0으로 변환한 뒤 `llama-quantize`를 실행하십시오.',
          '**ollama create가 GGUF를 양자화한다고 기대.** Ollama 가져오기 페이지는 양자화하지 않는다고 설명합니다.',
          '**잘못된 채팅 템플릿.** 학습 때와 다른 템플릿은 알아볼 수 없는 출력이나 끝없는 출력을 만들 수 있습니다.',
          '**기본 컨텍스트에 의존.** 기본값은 출처와 VRAM에 따라 다릅니다. `num_ctx`를 설정하고 `ollama ps`로 확인하십시오.',
          '**학습 데이터로 테스트.** 학습 예제의 손실은 새로운 입력에 대한 성능을 거의 알려 주지 않습니다.',
          '**다른 기본 모델에 어댑터 사용.** 어댑터는 학습에 쓴 모델에만 맞습니다.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Modelfile은 파인튜닝과 같은 것인가요?',
            a: '아닙니다. Modelfile은 기존 모델에 시스템 프롬프트, 파라미터, 선택적으로 템플릿을 묶어 주며 아무것도 학습하지 않습니다. 파인튜닝은 학습으로 가중치를 바꾸고, 그 결과 모델을 Modelfile을 통해 Ollama로 가져옵니다.',
          },
          {
            q: 'GGUF나 safetensors 모델을 Ollama로 가져오려면 어떻게 하나요?',
            a: 'GGUF 파일은 FROM /path/to/file.gguf가 들어간 Modelfile을 만들고 ollama create my-model을 실행합니다. 지원되는 아키텍처의 safetensors 디렉터리는 FROM에 디렉터리 경로를 지정합니다. Ollama는 가져오기 시 GGUF를 양자화하지 않으므로, 먼저 llama.cpp의 llama-quantize로 양자화하십시오.',
          },
          {
            q: '학습 예제는 몇 개나 필요한가요?',
            a: 'Unsloth 가이드는 고정된 숫자를 제시하지 않고, 데이터의 품질과 양이 결과를 크게 좌우한다고만 설명합니다. 작고 깨끗한 세트로 시작해 약 20%를 테스트용으로 보관하고, 테스트에서 부족한 부분에 데이터를 추가하십시오.',
          },
          {
            q: 'LoRA와 전체 파인튜닝의 차이는 무엇인가요?',
            a: 'LoRA는 기본 가중치를 고정하고 작은 저랭크 행렬을 학습합니다. LoRA 논문은 Adam으로 GPT-3 175B를 전체 파인튜닝하는 것과 비교해 학습 가능한 파라미터가 1만 분의 1, GPU 메모리가 3분의 1이라고 보고합니다. 전체 파인튜닝은 모든 가중치를 갱신하며 훨씬 많은 메모리가 필요합니다.',
          },
          {
            q: '커스텀 모델은 어떤 컨텍스트 길이를 사용하나요?',
            a: '직접 설정한 값을 사용합니다. Ollama는 VRAM 24 GiB 미만 4k, 24 GiB부터 32k, 48 GiB부터 256k의 기본값을 안내하지만 Modelfile 레퍼런스는 num_ctx를 2048로 표기합니다. Modelfile에 PARAMETER num_ctx를 추가하고 ollama ps로 확인하십시오.',
          },
          {
            q: '사전학습은 언제 고려할 만한가요?',
            a: '기존 모델이 다루지 못하는 매우 큰 코퍼스가 있고, 보관한 데이터로 측정한 LoRA 파인튜닝이 목표에 미치지 못하며, GPU 클러스터 비용을 감당할 수 있을 때만입니다. 대부분의 프로젝트에서는 프롬프트, RAG, LoRA가 먼저입니다.',
          },
          {
            q: '파인튜닝에는 어떤 프레임워크를 써야 하나요?',
            a: 'Unsloth, Axolotl, PEFT를 함께 쓰는 Hugging Face Transformers는 모두 LoRA 어댑터를 학습할 수 있습니다. 문서와 하드웨어 지원이 내 환경에 맞는 것을 고르고, 시작 전에 도구 버전 표에서 릴리스 날짜를 확인하십시오.',
          },
          {
            q: '커스텀 모델을 공유하거나 판매해도 되나요?',
            a: '먼저 기본 모델의 라이선스를 확인하십시오. Qwen3-8B 모델 카드에는 Apache 2.0으로 표기되어 있습니다. Meta의 Llama 모델은 Meta 자체 커뮤니티 라이선스를 사용하며, 그 본문에 파생 모델 재배포 조건이 정해져 있습니다. 기본 모델 저장소의 라이선스 본문을 읽고 Modelfile의 LICENSE 줄에도 정확하게 기재하십시오.',
          },
        ],
      },
      dataAndLicences: {
        id: 'data-and-licences',
        title: '학습 데이터와 모델 라이선스',
        content: [
          '이 섹션은 일반적인 정보이며 법률 자문이 아닙니다. 규정은 국가와 데이터 유형에 따라 다릅니다.',
        ],
        items: [
          '**개인정보:** 개인정보가 포함된 예제는 GDPR 같은 법률에서 개인정보 처리에 해당하며, GDPR 제5조 제1항 (c)호는 데이터 최소화를 규정합니다. 모델에 필요하지 않은 정보는 삭제하거나 익명화하십시오.',
          '**라이선스:** 파인튜닝하거나 양자화한 파생 모델을 공유할 수 있는지는 기본 모델의 라이선스 본문에 따릅니다. 모델을 공개하기 전에 읽어 보십시오.',
          '**민감한 항목:** 건강, 금융, 직원 데이터로 학습하기 전에 법무 또는 컴플라이언스 담당자에게 문의하십시오.',
        ],
      },
      versions: {
        id: 'tool-versions',
        title: '본문에서 언급한 도구 버전',
        content: [
          '이 가이드에서 언급한 각 도구의 최신 GitHub 릴리스 태그와 날짜입니다.',
          'llama.cpp는 GitHub의 \'Latest\' 릴리스 v1.1.1(2026년 12월 4일)과 별도로 빌드 태그(b13171, 2026년 12월 11일)를 게시합니다. Unsloth의 GitHub 태그는 베타 태그이며 PyPI 버전은 2026.12.7입니다.',
        ],
        columns: [
          '도구',
          '최신 릴리스',
          '공개일',
        ],
        rows: [
          {
            "도구": '[Ollama](https://github.com/ollama/ollama/releases)',
            "최신 릴리스": 'v0.40.22',
            "공개일": '2026년 12월 5일',
          },
          {
            "도구": '[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
            "최신 릴리스": 'v1.1.1',
            "공개일": '2026년 12월 4일',
          },
          {
            "도구": '[Unsloth](https://github.com/unslothai/unsloth/releases)',
            "최신 릴리스": 'v0.1.933-beta',
            "공개일": '2026년 12월 11일',
          },
          {
            "도구": '[Axolotl](https://github.com/axolotl-ai-cloud/axolotl/releases)',
            "최신 릴리스": 'v0.21.1',
            "공개일": '2026년 10월 27일',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LoRA로 로컬 LLM 파인튜닝](/ko/local-llms/fine-tuning-local-llms-lora) -- LoRA 학습 단계별 안내.',
          '[최고의 LLM 파인튜닝 프레임워크](/ko/local-llms/best-llm-fine-tuning-framework-2026) -- Unsloth, Axolotl 등 비교.',
          '[로컬 모델 양자화](/ko/local-llms/llm-quantization-explained) -- Q4_K_M 등 형식의 의미.',
          '[Ollama 명령어 가이드](/ko/local-llms/ollama-command-guide) -- Ollama 명령어 모음.',
          '[최고의 로컬 RAG 도구](/ko/local-llms/best-local-rag-tools) -- 재학습 없이 문서 추가.',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) -- GPU, Apple Silicon, CPU 요구 사항.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ollama Modelfile reference](https://docs.ollama.com/modelfile) -- 명령어, 파라미터, 기본값, FROM 형식.',
          '[Ollama: Importing a model](https://docs.ollama.com/import) -- safetensors와 GGUF 가져오기. GGUF 가져오기 시 양자화 없음.',
          '[Ollama: Context length](https://docs.ollama.com/context-length) -- VRAM별 기본 컨텍스트 길이.',
          '[Ollama Modelfile parser (parser.go)](https://github.com/ollama/ollama/blob/main/parser/parser.go) -- ADAPTER가 파싱됨을 보여 주는 소스 코드.',
          '[llama.cpp convert_hf_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_hf_to_gguf.py) -- 변환기 인자와 --outtype 값.',
          '[llama.cpp quantize tool](https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize) -- llama-quantize 사용법과 정확도 관련 주석.',
          '[llama.cpp convert_lora_to_gguf.py](https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py) -- LoRA 어댑터를 GGUF로 바꾸는 변환기.',
          '[Unsloth fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide) -- 학습률, 에폭, 3 GB VRAM, 75% 메모리, 20% 테스트 분할.',
          '[Unsloth: saving to Ollama](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-ollama) -- GGUF 내보내기와 채팅 템플릿 주의 사항.',
          '[LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) -- LoRA 원 논문(GPT-3 175B 기준 1만 배, 3배).',
          '[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) -- 모델 크기와 학습 토큰 수의 스케일링.',
          '[Ollama FAQ](https://docs.ollama.com/faq) -- 기본 바인드 주소 127.0.0.1:11434와 OLLAMA_HOST.',
          '[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) -- 라이선스 항목에 Apache 2.0 표기.',
        ],
      },
    },
  },
}
