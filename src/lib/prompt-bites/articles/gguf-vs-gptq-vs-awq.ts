import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-en.webp',
    title: 'GGUF vs GPTQ vs AWQ: Differences, Speed and Which to Use',
    seoTitle: 'GGUF vs GPTQ vs AWQ Quantization 2026 | Prompt Bites',
    metaDescription: 'GGUF runs on CPU and GPU via llama.cpp/Ollama; AWQ and GPTQ are GPU formats for vLLM. Compare AWQ vs GPTQ, speed, quality, tools and commands.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing a quantization format for local or served LLM inference',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF is the usual default format for local use</strong> — it runs on CPU and GPU via llama.cpp and Ollama. GPTQ and AWQ are GPU-focused formats for serving frameworks like vLLM.',
    toc: [
      { label: 'Best Pick: GGUF for Local Use, AWQ for Production Serving', anchor: '#best-pick' },
      { label: 'GGUF vs GPTQ vs AWQ at a Glance', anchor: '#comparison' },
      { label: "AWQ vs GPTQ: What Actually Differs", anchor: '#gptq-vs-awq' },
      { label: 'How Each Format Works and Who Maintains It', anchor: '#formats' },
      { label: 'Speed and Quality Depend on the Kernel', anchor: '#speed' },
      { label: 'Which Format to Pick for Your Setup', anchor: '#choose' },
      { label: 'Commands to Run Each Format', anchor: '#commands' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Should I use GGUF, GPTQ, or AWQ quantization?',
        answer: 'Use GGUF for local use via Ollama or llama.cpp — it runs on CPU and GPU with no extra requirements. Use AWQ over GPTQ if serving in production with vLLM, since it generally keeps quality closer to the original at the same bit width, though results vary by model and kernel.',
        bullets: [
          'GGUF: llama.cpp\'s native format — CPU+GPU hybrid inference, the default for Ollama and LM Studio.',
          'GPTQ: GPU-focused, calibration-based post-training quantization — an early standard for efficient 4-bit serving.',
          'AWQ (Activation-aware Weight Quantization): GPU-focused, generally better quality-per-bit than GPTQ, common in vLLM production serving.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: the right default for local use — runs on CPU and GPU via llama.cpp/Ollama, no CUDA-only requirement',
          'GPTQ: GPU-focused, an early standard for 4-bit serving, still supported by ExLlama and vLLM',
          'AWQ: GPU-focused, generally holds quality better than GPTQ at the same bit width — preferred for production serving',
          'If you\'re running Ollama or LM Studio locally, you almost certainly want GGUF, not GPTQ or AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF is a single-file quantized model format for llama.cpp that runs on CPU and GPU, while GPTQ and AWQ are GPU-focused 4-bit formats used mainly for serving with vLLM.' },
          { type: 'plain-terms', text: 'In plain terms: pick GGUF if you run models on your own computer with Ollama or LM Studio, and pick AWQ or GPTQ only if you serve a model from an NVIDIA GPU server.' },
        ],
        title: 'Best Pick: GGUF for Local Use, AWQ for Production Serving',
        content: [
          '<strong>GGUF is the right quantization format for almost anyone running models locally through Ollama, LM Studio, or llama.cpp directly — it supports both CPU and GPU inference from the same file, including partial CPU offload when a model doesn\'t fully fit in VRAM.</strong> This flexibility is exactly why GGUF became the standard format for consumer local LLM tools: it works whether you have a powerful GPU, a modest one, or none at all.',
          'GPTQ was one of the earliest widely-adopted 4-bit quantization methods for efficient GPU inference. It uses a calibration dataset to minimize quality loss during post-training quantization, but it is GPU-focused (CPU kernels exist in some libraries but are not the common path), and in published comparisons it has often been matched or exceeded in quality per bit by newer methods such as AWQ.',
          'AWQ (Activation-aware Weight Quantization) is the more modern GPU-focused alternative to GPTQ. By protecting the weights that matter most for activation magnitude rather than quantizing everything uniformly, AWQ generally preserves more quality at the same bit width. It is a common choice for production serving stacks like vLLM, where GPU serving is already a given.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF vs GPTQ vs AWQ at a Glance',
        content: [
          'Choose GGUF if you\'re running Ollama, LM Studio, or llama.cpp locally — it is the one of the three built for CPU and partial-offload use (GPTQ/AWQ CPU kernels exist, for example in GPTQModel, but are not the common path). Choose GPTQ only if you\'re working with an existing pipeline or tool (like older ExLlama setups) that specifically expects it. Choose AWQ if you\'re deploying to a production GPU-serving stack (vLLM) and want generally more quality per bit among the GPU-focused options.',
          'All three represent the same underlying model at reduced precision — the format determines which tools can load it and how gracefully it handles GPU-memory shortfalls, not the model\'s underlying capability.',
          "The bit number in a name is not the exact file size. llama.cpp's <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">quantize README</a> lists Llama 3.1 8B at Q4_K_M with 4.89 bits per weight (4.58 GiB), and it quantizes the output layer unless you pass <code>--leave-output-tensor</code>. The llm-compressor AWQ and GPTQ examples keep that output layer (<code>lm_head</code>) unquantized, so compare actual file sizes rather than labels.",
        ],
        columns: ['Format', 'Runs on', 'Typical bits', 'Main tools', 'Best for'],
        rows: [
          { 'Format': 'GGUF', 'Runs on': 'CPU, GPU or both', 'Typical bits': '2–8 bit', 'Main tools': 'llama.cpp, Ollama, LM Studio', 'Best for': 'Local use' },
          { 'Format': 'GPTQ', 'Runs on': 'Mainly GPU', 'Typical bits': '4 bit (3–8)', 'Main tools': 'vLLM, ExLlama', 'Best for': 'Existing GPU pipelines' },
          { 'Format': 'AWQ', 'Runs on': 'Mainly GPU', 'Typical bits': '4 bit', 'Main tools': 'vLLM, Transformers', 'Best for': 'GPU serving' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ vs GPTQ: What Actually Differs",
        content: [
          "<strong>AWQ and GPTQ both store weights in 4 bit and both use calibration data; they differ in how they limit the rounding error.</strong> GPTQ works through the model layer by layer and compensates the error as it goes. AWQ first rescales the weights that matter most for activations, then rounds. You can create either with <a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">llm-compressor (GPTQ example)</a> or its <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">AWQ recipe</a>; GPTQModel is another route for GPTQ.",
          "On hardware, the <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM compatibility table</a> shows one clear difference: NVIDIA Volta cards can run GPTQ but not AWQ. vLLM reads the method from the model's own configuration, so the <code>--quantization</code> flag in the commands below is optional.",
        ],
        columns: ["Point", "GPTQ", "AWQ"],
        rows: [
          { "Point": "Method", "GPTQ": "Compensates error per layer", "AWQ": "Rescales salient weights first" },
          { "Point": "Calibration data", "GPTQ": "Yes", "AWQ": "Yes" },
          { "Point": "vLLM on NVIDIA Volta", "GPTQ": "Supported", "AWQ": "Not supported" },
          { "Point": "vLLM on Turing to Hopper", "GPTQ": "Supported", "AWQ": "Supported" },
          { "Point": "vLLM on AMD GPUs", "GPTQ": "Not supported", "AWQ": "Not supported" },
          { "Point": "vLLM on x86 CPUs", "GPTQ": "Supported", "AWQ": "Supported" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'How GGUF, GPTQ and AWQ Work and Who Maintains Them',
        content: [
          '<strong>GGUF is a single-file model format with the tokenizer and metadata built in, designed for llama.cpp.</strong> Its quantization types (Q4_K_M, Q5_K_M, Q8_0 and others) are produced by llama.cpp\'s <code>llama-quantize</code> tool, and the same file runs on CPU, GPU or a mix of both. It replaced the older GGML format.',
          '<strong>GPTQ quantizes a model layer by layer after training, using a small calibration dataset to compensate for rounding error.</strong> The resulting checkpoint is loaded on a GPU through kernels such as Marlin or ExLlama.',
          '<strong>AWQ (Activation-aware Weight Quantization) protects the small share of weights that matter most for activations</strong> by scaling them before rounding to 4 bit. This usually keeps outputs closer to the original model than uniform rounding.',
          'Tooling status matters if you quantize a model yourself. The <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> project is deprecated and no longer maintained, and the <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM documentation</a> points to llm-compressor for AWQ quantization. The <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> repository is archived, and its README recommends GPTQModel. Pre-quantized AWQ and GPTQ checkpoints on Hugging Face keep loading in vLLM regardless; check each repository before starting a new pipeline on it.',
          'The Hugging Face <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference (TGI)</a> repository is archived and read-only, and its README states that TGI is in maintenance mode and points to engines such as vLLM and SGLang. This article therefore names vLLM rather than TGI for serving AWQ and GPTQ checkpoints.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Speed and Quality Depend on the Kernel, Not Only the Format',
        content: [
          '<strong>The same AWQ or GPTQ file can be much slower or faster depending on the GPU kernel that runs it.</strong> One vLLM benchmark attributed to JarvisLabs (Qwen2.5-32B on an NVIDIA H200) reports AWQ on its default kernel running slower than FP16 and AWQ and GPTQ with the Marlin kernel running faster (as reported by <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>); <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> cites matching figures.',
          'Quality loss at 4 bit is small but measurable, and results differ by model and test. One published HumanEval comparison on Qwen2.5-32B put AWQ at 51.8% against 56.1% for FP16, with GPTQ at 46.3% (<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). Treat such numbers as directional and test on your own model and task.',
          'GGUF files can be loaded by vLLM, but the <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM documentation</a> describes that support as highly experimental and under-optimized. For GGUF, use llama.cpp, Ollama or LM Studio.',
          "vLLM has since moved GGUF support into a separate package, <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>, which you install before serving a GGUF file.",
        ],
      },
      choose: {
        id: 'choose',
        title: 'Which Format to Pick for Your Setup',
        items: [
          '<strong>Laptop, Mac or CPU-only machine:</strong> GGUF. It is the one of the three that CPU-first tools such as Ollama and LM Studio use by default; LM Studio also offers MLX models on Apple Silicon.',
          '<strong>One consumer GPU, model fits in VRAM:</strong> GGUF for simplicity, or AWQ/GPTQ if your tooling (ExLlama, a Python pipeline) expects them.',
          '<strong>Model larger than your VRAM:</strong> GGUF, because layers can be offloaded to system RAM.',
          '<strong>Production API on NVIDIA GPUs with vLLM:</strong> AWQ or GPTQ with Marlin kernels. Start with AWQ and benchmark GPTQ against it.',
          '<strong>Fine-tuning:</strong> fine-tune first at full or adapter precision, then quantize the result.',
        ],
      },
      commands: {
        id: 'commands',
        title: 'Commands to Run Each Format',
        content: [
          'Each format has its own loader. Replace the placeholders with your own model:',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I convert a GPTQ or AWQ model to GGUF?',
            a: 'Generally you convert from the original full-precision weights to GGUF directly, rather than converting between two already-quantized formats — going quantized-to-quantized compounds precision loss. If you only have a GPTQ/AWQ checkpoint, look for the original model\'s full-precision release to convert from instead.',
          },
          {
            q: 'Is GGUF slower than GPTQ or AWQ on a GPU?',
            a: 'On a GPU where the model fully fits in VRAM, well-optimized GGUF inference is competitive with GPTQ/AWQ. The gap that matters is when a model doesn\'t fully fit — GGUF gracefully offloads to CPU, while GPTQ/AWQ generally cannot.',
          },
          {
            q: 'Which K-quant level should I use within GGUF?',
            a: 'Q4_K_M is the most common balanced default. See the dedicated Q4_K_M vs Q8_0 comparison for the full tradeoff between file size and quality across GGUF\'s quant levels.',
          },
          {
            q: 'Does Ollama support GPTQ or AWQ models directly?',
            a: 'No — Ollama runs GGUF models (and can import supported safetensors weights) but its documentation does not list GPTQ or AWQ checkpoints as loadable formats. To use a GPTQ or AWQ checkpoint, you need a different serving tool (vLLM or ExLlama) designed for that format.',
          },
          {
            q: 'What is GGUF?',
            a: 'GGUF is the single-file model format of llama.cpp. It stores quantized weights, tokenizer and metadata together and runs on CPU, GPU or both. It replaced the older GGML format.',
          },
          {
            q: 'What is the difference between GPTQ and AWQ?',
            a: 'Both are GPU-focused 4-bit post-training methods. GPTQ compensates rounding error layer by layer using calibration data; AWQ scales the weights that matter most for activations before rounding. In practice AWQ usually keeps slightly more quality, but the GPU kernel used matters as much as the method.',
          },
          {
            q: 'Is AWQ better than GPTQ?',
            a: 'Often slightly, on quality per bit, but not always. Results vary by model, calibration data and kernel, so benchmark both on your own task before committing a production deployment.',
          },
          {
            q: 'What is the difference between GGUF and non-GGUF models?',
            a: 'A non-GGUF model is usually a safetensors checkpoint for PyTorch/Transformers in FP16/BF16, or a GPTQ/AWQ checkpoint, and is usually run with a GPU framework. GGUF packs a quantized model into one file for llama.cpp-based tools, which also run on CPU.',
          },
          {
            q: 'What is the difference between ONNX and GGUF?',
            a: 'ONNX is a hardware-neutral model graph format run by ONNX Runtime, used for deployment across devices such as NPUs. GGUF is specific to llama.cpp and is the simpler route for running chat LLMs on a personal computer.',
          },
          {
            q: 'Can I bring my own quantized GGUF or AWQ model to a hosted provider?',
            a: 'It depends on the provider, so check its documentation for supported formats before uploading. Self-hosting always works: GGUF through llama.cpp or Ollama, AWQ or GPTQ through vLLM on a rented GPU.',
          },
          {
            q: 'Which format has the lowest latency in production?',
            a: 'On NVIDIA GPUs, AWQ or GPTQ served by vLLM with Marlin kernels is the usual low-latency setup. Latency depends on batch size and hardware, so measure with your own traffic.',
          },
          {
            q: "What about EXL2, EXL3, MLX and FP8?",
            a: "They are further options. EXL2 and EXL3 are GPU formats of the ExLlama project; <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> describes EXL3 as based on the QTIP method. MLX is Apple's framework for Apple Silicon, and LM Studio offers MLX models there. FP8 is an 8-bit format that the <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM table</a> lists for NVIDIA Ada and Hopper and for AMD GPUs.",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[What Is Q4_K_M Quantization?](/prompt-bites/what-is-q4-k-m-quantization) — GGUF\'s most common quant level explained',
          '[Q4_K_M vs Q8_0](/prompt-bites/q4-k-m-vs-q8-0) — choosing a GGUF quant level',
          '[Ollama vs vLLM vs TGI](/prompt-bites/ollama-vs-vllm-vs-tgi) — which serving tool pairs with which format',
          '[LLM Quantization Explained (Full Guide)](/local-llms/llm-quantization-explained) — the complete deep dive into how quantization works under the hood',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-ar.webp',
    title: 'GGUF مقابل GPTQ مقابل AWQ: الفروق والسرعة وأيّها تختار',
    seoTitle: 'GGUF مقابل GPTQ مقابل AWQ للتكميم 2026 | Prompt Bites',
    metaDescription: 'يعمل GGUF على CPU وGPU عبر llama.cpp/Ollama، أما GPTQ وAWQ فتنسيقان موجَّهان أساسًا لـ GPU لخدمة vLLM. قارن السرعة والجودة والأدوات والأوامر.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يختارون تنسيق تكميم لاستدلال LLM محلي أو مُقدَّم',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF هو تنسيق التكميم الافتراضي المعتاد للاستخدام المحلي</strong> — يعمل على CPU وGPU عبر llama.cpp وOllama. GPTQ وAWQ تنسيقان موجَّهان أساسًا لـ GPU لأطر التقديم مثل vLLM.',
    toc: [
      { label: 'أفضل اختيار: GGUF للاستخدام المحلي، وAWQ للتقديم الإنتاجي', anchor: '#best-pick' },
      { label: 'GGUF مقابل GPTQ مقابل AWQ بلمحة', anchor: '#comparison' },
      { label: "AWQ مقابل GPTQ: ما الفرق فعلياً", anchor: '#gptq-vs-awq' },
      { label: 'كيف يعمل كل تنسيق ومن يصونه', anchor: '#formats' },
      { label: 'السرعة والجودة تعتمدان على النواة', anchor: '#speed' },
      { label: 'أي تنسيق تختار لإعدادك', anchor: '#choose' },
      { label: 'أوامر تشغيل كل تنسيق', anchor: '#commands' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'هل يجب أن أستخدم تكميم GGUF أم GPTQ أم AWQ؟',
        answer: 'استخدم GGUF للاستخدام المحلي عبر Ollama أو llama.cpp — يعمل على CPU وGPU دون متطلبات إضافية. استخدم AWQ بدلًا من GPTQ إذا كنت تقدّم في بيئة إنتاج بـ vLLM، لأنها تُبقي الجودة عمومًا أقرب إلى النموذج الأصلي عند نفس عمق البت، مع أن النتائج تختلف بحسب النموذج والنواة.',
        bullets: [
          'GGUF: التنسيق الأصلي لـ llama.cpp — استدلال هجين CPU+GPU، الافتراضي لـ Ollama وLM Studio.',
          'GPTQ: موجَّه أساسًا لـ GPU، تكميم بعد التدريب يعتمد على المعايرة — معيار مبكر للتقديم الفعال بـ4-بت.',
          'AWQ (تكميم الأوزان الواعي بالتنشيط): موجَّه أساسًا لـ GPU، جودة أفضل عمومًا لكل بت من GPTQ، شائع في تقديم vLLM الإنتاجي.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: الافتراضي الصحيح للاستخدام المحلي — يعمل على CPU وGPU عبر llama.cpp/Ollama، دون متطلب يقتصر على CUDA',
          'GPTQ: موجَّه أساسًا لـ GPU، معيار مبكر للتقديم بـ4-بت، لا يزال مدعومًا من ExLlama وvLLM',
          'AWQ: موجَّه أساسًا لـ GPU، يحافظ عمومًا على الجودة بشكل أفضل من GPTQ عند نفس عمق البت — مفضّل للتقديم الإنتاجي',
          'إذا كنت تشغّل Ollama أو LM Studio محليًا، فأنت تريد بالتأكيد GGUF، وليس GPTQ أو AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF تنسيق نموذج مكمَّم في ملف واحد لـ llama.cpp يعمل على CPU وGPU، بينما GPTQ وAWQ تنسيقان بدقة 4 بت موجَّهان أساسًا لـ GPU ويُستخدمان أساسًا لتقديم النماذج عبر vLLM.' },
          { type: 'plain-terms', text: 'ببساطة: اختر GGUF إذا شغّلت النماذج على حاسوبك عبر Ollama أو LM Studio، واختر AWQ أو GPTQ فقط إذا كنت تقدّم نموذجًا من خادم GPU من NVIDIA.' },
        ],
        title: 'أفضل اختيار: GGUF للاستخدام المحلي، وAWQ للتقديم الإنتاجي',
        content: [
          '<strong>GGUF هو تنسيق التكميم الصحيح لأي شخص تقريبًا يشغّل نماذج محليًا عبر Ollama أو LM Studio أو llama.cpp مباشرة — يدعم استدلال CPU وGPU من نفس الملف، بما في ذلك التفريغ الجزئي إلى CPU عندما لا يستوعب النموذج بالكامل في VRAM.</strong> هذه المرونة هي بالضبط سبب أن GGUF أصبح التنسيق القياسي لأدوات LLM المحلية الاستهلاكية: يعمل سواء كان لديك بطاقة GPU قوية أو متواضعة أو لا شيء إطلاقًا.',
          'كانت GPTQ من أوائل طرق التكميم بـ4-بت المعتمدة على نطاق واسع لاستدلال GPU الفعّال. تستخدم مجموعة بيانات معايرة لتقليل فقدان الجودة أثناء التكميم بعد التدريب، لكنها موجَّهة أساسًا لـ GPU (توجد نوى CPU في بعض المكتبات لكنها ليست المسار الشائع)، وفي المقارنات المنشورة غالبًا ما تساويها أو تتفوق عليها طرق أحدث مثل AWQ من حيث الجودة لكل بت.',
          'AWQ (تكميم الأوزان الواعي بالتنشيط) هو البديل الأحدث الموجَّه أساسًا لـ GPU لـ GPTQ. عبر حماية الأوزان الأكثر أهمية لمقدار التنشيط بدلًا من تكميم كل شيء بشكل موحد، تحافظ AWQ عمومًا على جودة أكبر عند نفس عمق البت. إنها خيار شائع لمكدسات التقديم الإنتاجي مثل vLLM، حيث يكون التقديم على GPU أمرًا مفروغًا منه أصلًا.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF مقابل GPTQ مقابل AWQ بلمحة',
        content: [
          'اختر GGUF إذا كنت تشغّل Ollama أو LM Studio أو llama.cpp محليًا — إنه الأنسب من الثلاثة للتشغيل على CPU والتفريغ الجزئي (توجد نوى CPU لـ GPTQ/AWQ، مثلًا في GPTQModel، لكنها ليست المسار الشائع). اختر GPTQ فقط إذا كنت تعمل مع خط أنابيب أو أداة موجودة (مثل إعدادات ExLlama القديمة) تتوقعه تحديدًا. اختر AWQ إذا كنت تنشر على مكدس تقديم GPU إنتاجي (vLLM) وتريد جودة أعلى عمومًا لكل بت بين الخيارين الموجَّهين لـ GPU.',
          'تمثل الأنواع الثلاثة نفس النموذج الأساسي بدقة مخفضة — التنسيق يحدد أي الأدوات يمكنها تحميله وكيف يتعامل بسلاسة مع نقص ذاكرة GPU، وليس قدرة النموذج الأساسية.',
          "لا يدل عدد البتات في الاسم على حجم الملف بدقة. يذكر <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ملف README الخاص بالتكميم في llama.cpp</a> أن Llama 3.1 8B بصيغة Q4_K_M يستخدم 4.89 بت لكل وزن (4.58 GiB)، وأن طبقة الإخراج تُكمَّم أيضاً ما لم تمرّر <code>--leave-output-tensor</code>. أما مثالا AWQ وGPTQ في llm-compressor فيتركان طبقة الإخراج (<code>lm_head</code>) دون تكميم، لذا قارن أحجام الملفات الفعلية لا التسميات.",
        ],
        columns: ['التنسيق', 'يعمل على', 'البتات المعتادة', 'الأدوات الرئيسية', 'الأنسب لـ'],
        rows: [
          { 'التنسيق': 'GGUF', 'يعمل على': 'CPU أو GPU أو كلاهما', 'البتات المعتادة': '2–8 بت', 'الأدوات الرئيسية': 'llama.cpp وOllama وLM Studio', 'الأنسب لـ': 'الاستخدام المحلي' },
          { 'التنسيق': 'GPTQ', 'يعمل على': 'غالبًا GPU', 'البتات المعتادة': '4 بت (3–8)', 'الأدوات الرئيسية': 'vLLM وExLlama', 'الأنسب لـ': 'خطوط GPU القائمة' },
          { 'التنسيق': 'AWQ', 'يعمل على': 'غالبًا GPU', 'البتات المعتادة': '4 بت', 'الأدوات الرئيسية': 'vLLM وTransformers', 'الأنسب لـ': 'التقديم على GPU' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ مقابل GPTQ: ما الذي يختلف فعلياً",
        content: [
          "<strong>يخزّن كل من AWQ وGPTQ الأوزان بدقة 4 بت ويستخدمان بيانات معايرة، ويختلفان في طريقة الحد من خطأ التقريب.</strong> يعالج GPTQ النموذج طبقة بعد طبقة ويعوّض الخطأ أثناء ذلك. أما AWQ فيعيد أولاً ضبط مقياس الأوزان الأهم للتنشيطات ثم يقرّب. يمكنك إنشاء أي منهما باستخدام llm-compressor (<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">مثال GPTQ</a>، <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">وصفة AWQ</a>)، وتُعد GPTQModel طريقة أخرى لإنشاء GPTQ.",
          "على مستوى العتاد، يُظهر <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">جدول التوافق في vLLM</a> فرقاً واضحاً: بطاقات NVIDIA Volta تشغّل GPTQ لكنها لا تشغّل AWQ. يقرأ vLLM طريقة التكميم من إعدادات النموذج نفسه، لذا فإن الخيار <code>--quantization</code> في الأوامر أدناه اختياري.",
        ],
        columns: ["الجانب", "GPTQ", "AWQ"],
        rows: [
          { "الجانب": "الطريقة", "GPTQ": "تعويض الخطأ لكل طبقة", "AWQ": "ضبط الأوزان المهمة أولاً" },
          { "الجانب": "بيانات المعايرة", "GPTQ": "نعم", "AWQ": "نعم" },
          { "الجانب": "vLLM على NVIDIA Volta", "GPTQ": "مدعوم", "AWQ": "غير مدعوم" },
          { "الجانب": "vLLM من Turing إلى Hopper", "GPTQ": "مدعوم", "AWQ": "مدعوم" },
          { "الجانب": "vLLM على معالجات AMD الرسومية", "GPTQ": "غير مدعوم", "AWQ": "غير مدعوم" },
          { "الجانب": "vLLM على معالجات x86", "GPTQ": "مدعوم", "AWQ": "مدعوم" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'كيف تعمل GGUF وGPTQ وAWQ ومن يصونها',
        content: [
          '<strong>GGUF تنسيق نموذج في ملف واحد مع المُجزّئ (tokenizer) والبيانات الوصفية مدمجين، صُمّم لـ llama.cpp.</strong> تُنتج أداة <code>llama-quantize</code> في llama.cpp أنواع التكميم (Q4_K_M وQ5_K_M وQ8_0 وغيرها)، ويعمل الملف نفسه على CPU أو GPU أو كليهما. وقد حلّ محل تنسيق GGML القديم.',
          '<strong>تكمّم GPTQ النموذج طبقةً بطبقة بعد التدريب، وتستخدم مجموعة معايرة صغيرة لتعويض خطأ التقريب.</strong> يُحمَّل الـ checkpoint الناتج على GPU عبر نوى مثل Marlin أو ExLlama.',
          '<strong>تحمي AWQ (التكميم الواعي بالتنشيط) النسبة الصغيرة من الأوزان الأهم للتنشيطات</strong> بتحجيمها قبل التقريب إلى 4 بت. وعادةً تبقى المخرجات أقرب إلى النموذج الأصلي مقارنةً بالتقريب المنتظم.',
          'تهمّ حالة الأدوات إذا كنت تكمّم بنفسك. مشروع <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> مهجور ولم تعد صيانته مستمرة، وتحيل <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">وثائق vLLM</a> إلى llm-compressor لتكميم AWQ. مستودع <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> مؤرشف ويوصي ملف README فيه باستخدام GPTQModel. تظل نقاط AWQ وGPTQ المكمَّمة مسبقًا على Hugging Face قابلة للتحميل في vLLM؛ تحقق من كل مستودع قبل بناء خط جديد عليه.',
          'مستودع Hugging Face <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference (TGI)</a> مؤرشف وللقراءة فقط، ويذكر ملف README أن TGI في وضع الصيانة ويشير إلى محركات مثل vLLM وSGLang. لذلك يذكر هذا المقال vLLM لا TGI لتقديم نقاط AWQ وGPTQ.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'السرعة والجودة تعتمدان على النواة وليس التنسيق وحده',
        content: [
          '<strong>قد يكون ملف AWQ أو GPTQ نفسه أبطأ بكثير أو أسرع بحسب نواة GPU التي تشغّله.</strong> يفيد اختبار أداء واحد على vLLM منسوب إلى JarvisLabs (نموذج Qwen2.5-32B على NVIDIA H200) بأن AWQ بالنواة الافتراضية أبطأ من FP16، وبأن AWQ وGPTQ مع نواة Marlin أسرع (كما أوردته <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>)؛ وتفيد <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> أرقامًا مطابقة.',
          'فقدان الجودة عند 4 بت صغير لكنه قابل للقياس، ويختلف باختلاف النموذج والاختبار. في مقارنة HumanEval منشورة على Qwen2.5-32B سجّلت AWQ نسبة 51.8% مقابل 56.1% لـ FP16، وسجّلت GPTQ نسبة 46.3% (<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). تعامل مع هذه الأرقام كمؤشر فقط، واختبر على نموذجك ومهمتك.',
          'يستطيع vLLM تحميل ملفات GGUF، لكن <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">وثائق vLLM</a> تصف هذا الدعم بأنه تجريبي للغاية وغير محسَّن بالكامل. مع GGUF استخدم llama.cpp أو Ollama أو LM Studio.',
          "نقل vLLM لاحقاً دعم GGUF إلى حزمة منفصلة هي <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>، ويجب تثبيتها قبل تقديم ملف GGUF.",
        ],
      },
      choose: {
        id: 'choose',
        title: 'أي تنسيق تختار لإعدادك',
        items: [
          '<strong>حاسوب محمول أو Mac أو جهاز بـ CPU فقط:</strong> GGUF. هو التنسيق من الثلاثة الذي تستخدمه افتراضيًا الأدوات التي تعطي الأولوية لـ CPU مثل Ollama وLM Studio؛ ويتيح LM Studio أيضًا نماذج MLX على Apple Silicon.',
          '<strong>بطاقة GPU استهلاكية واحدة والنموذج يتسع في VRAM:</strong> GGUF للبساطة، أو AWQ/GPTQ إذا كانت أدواتك (ExLlama أو خط Python) تتوقعهما.',
          '<strong>نموذج أكبر من VRAM لديك:</strong> GGUF، لأنه يمكن تفريغ بعض الطبقات إلى ذاكرة النظام.',
          '<strong>واجهة إنتاجية على GPU من NVIDIA مع vLLM:</strong> AWQ أو GPTQ مع نوى Marlin. ابدأ بـ AWQ وقارن GPTQ باختبار أداء.',
          '<strong>الضبط الدقيق:</strong> اضبط أولًا بدقة كاملة أو بدقة المحوّل، ثم كمّم الناتج.',
        ],
      },
      commands: {
        id: 'commands',
        title: 'أوامر تشغيل كل تنسيق',
        content: [
          'لكل تنسيق محمِّله الخاص. استبدل العناصر النائبة بنموذجك:',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني تحويل نموذج GPTQ أو AWQ إلى GGUF؟',
            a: 'عمومًا تحوّل من الأوزان كاملة الدقة الأصلية مباشرة إلى GGUF، بدلًا من التحويل بين تنسيقين مُكمَّمين بالفعل — الانتقال من مُكمَّم إلى مُكمَّم يضاعف فقدان الدقة. إذا كان لديك فقط نقطة تفتيش GPTQ/AWQ، ابحث عن الإصدار كامل الدقة للنموذج الأصلي للتحويل منه بدلًا من ذلك.',
          },
          {
            q: 'هل GGUF أبطأ من GPTQ أو AWQ على بطاقة GPU؟',
            a: 'على بطاقة GPU يستوعب فيها النموذج بالكامل في VRAM، يكون استدلال GGUF المحسّن جيدًا منافسًا لـ GPTQ/AWQ. الفجوة المهمة تظهر عندما لا يستوعب النموذج بالكامل — تفرّغ GGUF بسلاسة إلى CPU، بينما لا يمكن لـ GPTQ/AWQ ذلك عمومًا.',
          },
          {
            q: 'أي مستوى تكميم-K يجب أن أستخدم ضمن GGUF؟',
            a: 'Q4_K_M هو الافتراضي المتوازن الأكثر شيوعًا. راجع المقارنة المخصصة بين Q4_K_M وQ8_0 للمقايضة الكاملة بين حجم الملف والجودة عبر مستويات تكميم GGUF.',
          },
          {
            q: 'هل يدعم Ollama نماذج GPTQ أو AWQ مباشرة؟',
            a: 'لا — يشغّل Ollama نماذج GGUF (ويمكنه استيراد أوزان safetensors المدعومة)، لكن وثائقه لا تدرج نقاط تفتيش GPTQ أو AWQ ضمن التنسيقات القابلة للتحميل. لاستخدام نقطة تفتيش GPTQ أو AWQ، تحتاج أداة تقديم مختلفة (vLLM أو ExLlama) مصممة لذلك التنسيق.',
          },
          {
            q: 'ما هو GGUF؟',
            a: 'GGUF هو تنسيق النموذج في ملف واحد الخاص بـ llama.cpp. يخزّن الأوزان المكمَّمة والمُجزّئ والبيانات الوصفية معًا ويعمل على CPU أو GPU أو كليهما. وقد حلّ محل تنسيق GGML القديم.',
          },
          {
            q: 'ما الفرق بين GPTQ وAWQ؟',
            a: 'كلاهما طريقة تكميم 4 بت بعد التدريب موجَّهة أساسًا لـ GPU. تعوّض GPTQ خطأ التقريب طبقةً بطبقة باستخدام بيانات معايرة؛ أما AWQ فتحجّم الأوزان الأهم للتنشيطات قبل التقريب. عمليًا تحافظ AWQ عادةً على جودة أكبر قليلًا، لكن نواة GPU تهمّ بقدر الطريقة نفسها.',
          },
          {
            q: 'هل AWQ أفضل من GPTQ؟',
            a: 'غالبًا أفضل قليلًا من حيث الجودة لكل بت، لكن ليس دائمًا. تختلف النتائج بحسب النموذج وبيانات المعايرة والنواة؛ قارن الاثنين على مهمتك قبل اعتماد نشر إنتاجي.',
          },
          {
            q: 'ما الفرق بين نماذج GGUF وغير GGUF؟',
            a: 'النموذج غير GGUF عادةً نقطة safetensors لـ PyTorch/Transformers بدقة FP16/BF16، أو نقطة GPTQ/AWQ، ويُشغَّل عادةً بإطار عمل على GPU. يجمع GGUF نموذجًا مكمَّمًا في ملف واحد لأدوات قائمة على llama.cpp، وهي تعمل أيضًا على CPU.',
          },
          {
            q: 'ما الفرق بين ONNX وGGUF؟',
            a: 'ONNX تنسيق رسم بياني للنموذج محايد للعتاد يشغّله ONNX Runtime، ويُستخدم للنشر على أجهزة متنوعة مثل NPU. أما GGUF فخاص بـ llama.cpp وهو طريق أبسط لتشغيل نماذج الدردشة على حاسوب شخصي.',
          },
          {
            q: 'هل أستطيع جلب نموذج GGUF أو AWQ المكمَّم الخاص بي إلى مزوّد مستضاف؟',
            a: 'يعتمد ذلك على المزوّد؛ راجع وثائقه حول التنسيقات المدعومة قبل الرفع. الاستضافة الذاتية ممكنة دائمًا: GGUF عبر llama.cpp أو Ollama، وAWQ أو GPTQ عبر vLLM على GPU مستأجرة.',
          },
          {
            q: 'أي تنسيق يمنح أقل زمن استجابة في الإنتاج؟',
            a: 'على وحدات NVIDIA، يُعدّ AWQ أو GPTQ مع vLLM ونوى Marlin الإعداد المعتاد لزمن الاستجابة المنخفض. يعتمد الزمن على حجم الدفعة والعتاد؛ قِس بحركة المرور الخاصة بك.',
          },
          {
            q: "ماذا عن EXL2 وEXL3 وMLX وFP8؟",
            a: "هذه خيارات إضافية. EXL2 وEXL3 صيغتان للمعالجات الرسومية من مشروع ExLlama، ويصف <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> صيغة EXL3 بأنها مبنية على طريقة QTIP. أما MLX فهو إطار عمل من Apple لشرائح Apple Silicon، ويوفّر LM Studio نماذج MLX عليها. وFP8 صيغة بدقة 8 بت يدرجها <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">جدول vLLM</a> لبطاقات NVIDIA Ada وHopper وكذلك لمعالجات AMD الرسومية.",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[ما هو تكميم Q4_K_M؟](/ar/prompt-bites/what-is-q4-k-m-quantization) — مستوى التكميم الأكثر شيوعًا في GGUF موضّح',
          '[Q4_K_M مقابل Q8_0](/ar/prompt-bites/q4-k-m-vs-q8-0) — اختيار مستوى تكميم GGUF',
          '[Ollama مقابل vLLM مقابل TGI](/ar/prompt-bites/ollama-vs-vllm-vs-tgi) — أداة التقديم التي تقترن بأي تنسيق',
          '[شرح تكميم نماذج LLM (دليل كامل)](/ar/local-llms/llm-quantization-explained) — شرح متعمق وكامل لكيفية عمل التكميم داخليًا',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-de.webp',
    title: 'GGUF vs. GPTQ vs. AWQ: Unterschiede, Geschwindigkeit und Auswahl',
    seoTitle: 'GGUF vs. GPTQ vs. AWQ Quantisierung 2026 | Prompt Bites',
    metaDescription: 'GGUF läuft auf CPU und GPU via llama.cpp/Ollama; GPTQ und AWQ sind GPU-Formate für vLLM. Tempo, Qualität, Tools und Befehle im direkten Vergleich.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die ein Quantisierungsformat für lokale oder servierte LLM-Inferenz wählen',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF ist das gängige Standardformat für lokale Nutzung</strong> — es läuft auf CPU und GPU über llama.cpp und Ollama. GPTQ und AWQ sind GPU-orientierte Formate für vLLM.',
    toc: [
      { label: 'Beste Wahl: GGUF für lokale Nutzung, AWQ für Produktions-Serving', anchor: '#best-pick' },
      { label: 'GGUF vs. GPTQ vs. AWQ auf einen Blick', anchor: '#comparison' },
      { label: "AWQ vs GPTQ: Der eigentliche Unterschied", anchor: '#gptq-vs-awq' },
      { label: 'So funktionieren die Formate und wer sie pflegt', anchor: '#formats' },
      { label: 'Geschwindigkeit und Qualität hängen vom Kernel ab', anchor: '#speed' },
      { label: 'Welches Format zu Ihrem Setup passt', anchor: '#choose' },
      { label: 'Befehle für jedes Format', anchor: '#commands' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Sollte ich GGUF, GPTQ oder AWQ verwenden?',
        answer: 'Nutzen Sie GGUF für lokale Nutzung via Ollama oder llama.cpp — es läuft auf CPU und GPU ohne zusätzliche Anforderungen. Nutzen Sie AWQ statt GPTQ bei Produktions-Serving mit vLLM, da es die Qualität bei gleicher Bitbreite im Allgemeinen näher am Original hält, wobei die Ergebnisse je nach Modell und Kernel variieren.',
        bullets: [
          'GGUF: das native Format von llama.cpp — Hybrid-Inferenz auf CPU+GPU, der Standard für Ollama und LM Studio.',
          'GPTQ: GPU-orientiert, kalibrierungsbasierte Post-Training-Quantisierung — ein früher Standard für effizientes 4-Bit-Serving.',
          'AWQ (Activation-aware Weight Quantization): GPU-orientiert, im Allgemeinen bessere Qualität pro Bit als GPTQ, verbreitet im vLLM-Produktions-Serving.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: Standard für lokale Nutzung — läuft auf CPU und GPU via llama.cpp/Ollama',
          'GPTQ: GPU-orientiert, ein früher Standard für 4-Bit-Serving, weiterhin von ExLlama und vLLM unterstützt',
          'AWQ: GPU-orientiert, hält die Qualität bei gleicher Bitbreite im Allgemeinen besser als GPTQ — bevorzugt für Produktions-Serving',
          'Wer Ollama oder LM Studio lokal betreibt, will fast sicher GGUF, nicht GPTQ oder AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF ist ein quantisiertes Einzeldatei-Modellformat für llama.cpp, das auf CPU und GPU läuft, während GPTQ und AWQ GPU-orientierte 4-Bit-Formate sind, die vor allem für das Serving mit vLLM dienen.' },
          { type: 'plain-terms', text: 'Einfach gesagt: Wählen Sie GGUF, wenn Sie Modelle auf dem eigenen Rechner mit Ollama oder LM Studio betreiben, und AWQ oder GPTQ nur, wenn Sie ein Modell von einem NVIDIA-GPU-Server ausliefern.' },
        ],
        title: 'Beste Wahl: GGUF für lokale Nutzung, AWQ für Produktions-Serving',
        content: [
          '<strong>GGUF ist das richtige Quantisierungsformat für fast jeden, der Modelle lokal über Ollama, LM Studio oder direkt llama.cpp betreibt — es unterstützt sowohl CPU- als auch GPU-Inferenz aus derselben Datei, einschließlich teilweisem CPU-Offload, wenn ein Modell nicht vollständig in den VRAM passt.</strong> Diese Flexibilität ist genau der Grund, warum GGUF zum Standardformat für lokale Consumer-LLM-Tools wurde: Es funktioniert, ob Sie eine leistungsstarke GPU, eine bescheidene oder gar keine haben.',
          'GPTQ war eine der frühesten, weitverbreiteten 4-Bit-Quantisierungsmethoden für effiziente GPU-Inferenz. Es nutzt einen Kalibrierungsdatensatz, um Qualitätsverluste bei der Post-Training-Quantisierung zu minimieren, ist aber GPU-orientiert (CPU-Kernel gibt es in einigen Bibliotheken, sie sind aber nicht der übliche Weg) und wurde in veröffentlichten Vergleichen bei der Qualität pro Bit oft von neueren Methoden wie AWQ erreicht oder übertroffen.',
          'AWQ (Activation-aware Weight Quantization) ist die modernere, GPU-orientierte Alternative zu GPTQ. Indem es die Gewichte schützt, die für die Aktivierungsgröße am wichtigsten sind, statt alles einheitlich zu quantisieren, bewahrt AWQ im Allgemeinen mehr Qualität bei gleicher Bitbreite. Es ist eine verbreitete Wahl für Produktions-Serving-Stacks wie vLLM, wo GPU-Serving ohnehin gegeben ist.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF vs. GPTQ vs. AWQ auf einen Blick',
        content: [
          'Wählen Sie GGUF, wenn Sie Ollama, LM Studio oder llama.cpp lokal betreiben — es ist das Format der drei, das für CPU-Betrieb und flexibles Teil-Offload ausgelegt ist (CPU-Kernel für GPTQ/AWQ gibt es z. B. in GPTQModel, sie sind aber nicht der übliche Weg). Wählen Sie GPTQ nur, wenn Sie mit einer bestehenden Pipeline oder einem Tool arbeiten (wie älteren ExLlama-Setups), das dies speziell erwartet. Wählen Sie AWQ, wenn Sie auf einen Produktions-GPU-Serving-Stack (vLLM) deployen und im Allgemeinen mehr Qualität pro Bit unter den GPU-orientierten Optionen wollen.',
          'Alle drei repräsentieren dasselbe zugrunde liegende Modell bei reduzierter Präzision — das Format bestimmt, welche Tools es laden können und wie elegant es mit GPU-Speicherengpässen umgeht, nicht die zugrunde liegende Fähigkeit des Modells.',
          "Die Bitzahl im Namen verrät nicht die genaue Dateigröße. Das <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">Quantisierungs-README von llama.cpp</a> nennt für Llama 3.1 8B in Q4_K_M 4,89 Bit je Gewicht (4,58 GiB), und die Ausgabeschicht wird mitquantisiert, sofern Sie nicht <code>--leave-output-tensor</code> angeben. Die AWQ- und GPTQ-Beispiele von llm-compressor lassen diese Ausgabeschicht (<code>lm_head</code>) unquantisiert. Vergleichen Sie daher die tatsächlichen Dateigrößen, nicht die Bezeichnungen.",
        ],
        columns: ['Format', 'Läuft auf', 'Typische Bits', 'Haupt-Tools', 'Am besten für'],
        rows: [
          { 'Format': 'GGUF', 'Läuft auf': 'CPU, GPU oder beides', 'Typische Bits': '2–8 Bit', 'Haupt-Tools': 'llama.cpp, Ollama, LM Studio', 'Am besten für': 'Lokale Nutzung' },
          { 'Format': 'GPTQ', 'Läuft auf': 'Hauptsächlich GPU', 'Typische Bits': '4 Bit (3–8)', 'Haupt-Tools': 'vLLM, ExLlama', 'Am besten für': 'Bestehende GPU-Pipelines' },
          { 'Format': 'AWQ', 'Läuft auf': 'Hauptsächlich GPU', 'Typische Bits': '4 Bit', 'Haupt-Tools': 'vLLM, Transformers', 'Am besten für': 'GPU-Serving' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ vs GPTQ: Der eigentliche Unterschied",
        content: [
          "<strong>AWQ und GPTQ speichern die Gewichte beide in 4 Bit und nutzen beide Kalibrierungsdaten; sie unterscheiden sich darin, wie sie den Rundungsfehler begrenzen.</strong> GPTQ arbeitet das Modell Schicht für Schicht ab und gleicht den Fehler dabei aus. AWQ skaliert zuerst die Gewichte neu, die für die Aktivierungen am wichtigsten sind, und rundet dann. Beide lassen sich mit llm-compressor erzeugen (<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">GPTQ-Beispiel</a>, <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">AWQ-Rezept</a>); für GPTQ ist GPTQModel ein weiterer Weg.",
          "Bei der Hardware zeigt die <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">Kompatibilitätstabelle von vLLM</a> einen klaren Unterschied: NVIDIA-Volta-Karten können GPTQ ausführen, AWQ aber nicht. vLLM liest das Verfahren aus der Konfiguration des Modells, die Option <code>--quantization</code> in den Befehlen unten ist also optional.",
        ],
        columns: ["Merkmal", "GPTQ", "AWQ"],
        rows: [
          { "Merkmal": "Verfahren", "GPTQ": "Gleicht Fehler je Schicht aus", "AWQ": "Skaliert wichtige Gewichte vorab" },
          { "Merkmal": "Kalibrierungsdaten", "GPTQ": "Ja", "AWQ": "Ja" },
          { "Merkmal": "vLLM auf NVIDIA Volta", "GPTQ": "Unterstützt", "AWQ": "Nicht unterstützt" },
          { "Merkmal": "vLLM auf Turing bis Hopper", "GPTQ": "Unterstützt", "AWQ": "Unterstützt" },
          { "Merkmal": "vLLM auf AMD-GPUs", "GPTQ": "Nicht unterstützt", "AWQ": "Nicht unterstützt" },
          { "Merkmal": "vLLM auf x86-CPUs", "GPTQ": "Unterstützt", "AWQ": "Unterstützt" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'So funktionieren GGUF, GPTQ und AWQ und wer sie pflegt',
        content: [
          '<strong>GGUF ist ein Einzeldatei-Modellformat mit integriertem Tokenizer und Metadaten, entwickelt für llama.cpp.</strong> Die Quantisierungstypen (Q4_K_M, Q5_K_M, Q8_0 u. a.) erzeugt das Tool <code>llama-quantize</code> von llama.cpp; dieselbe Datei läuft auf CPU, GPU oder gemischt. Es löste das ältere GGML-Format ab.',
          '<strong>GPTQ quantisiert ein Modell nach dem Training Schicht für Schicht und gleicht Rundungsfehler mit einem kleinen Kalibrierungsdatensatz aus.</strong> Der Checkpoint wird über Kernel wie Marlin oder ExLlama auf der GPU geladen.',
          '<strong>AWQ (Activation-aware Weight Quantization) schützt den kleinen Anteil der Gewichte, der für die Aktivierungen am wichtigsten ist,</strong> indem es sie vor dem Runden auf 4 Bit skaliert. Die Ausgaben bleiben so meist näher am Originalmodell als bei gleichmäßigem Runden.',
          'Der Tool-Status zählt, wenn Sie selbst quantisieren. Das Projekt <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> ist veraltet (deprecated) und wird nicht mehr gepflegt; die <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM-Dokumentation</a> verweist für AWQ-Quantisierung auf llm-compressor. Das <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a>-Repository ist archiviert, sein README empfiehlt GPTQModel. Bereits quantisierte AWQ- und GPTQ-Checkpoints auf Hugging Face laden in vLLM weiterhin; prüfen Sie das jeweilige Repository, bevor Sie darauf eine neue Pipeline aufbauen.',
          'Das Hugging-Face-Repository <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference (TGI)</a> ist archiviert und schreibgeschützt; laut README befindet sich TGI im Wartungsmodus und verweist auf Engines wie vLLM und SGLang. Dieser Artikel nennt für das Serving von AWQ- und GPTQ-Checkpoints deshalb vLLM statt TGI.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Geschwindigkeit und Qualität hängen vom Kernel ab, nicht nur vom Format',
        content: [
          '<strong>Dieselbe AWQ- oder GPTQ-Datei kann je nach GPU-Kernel deutlich langsamer oder schneller laufen.</strong> Ein JarvisLabs zugeschriebener vLLM-Benchmark (Qwen2.5-32B auf einer NVIDIA H200) berichtet, dass AWQ mit dem Standard-Kernel langsamer als FP16 läuft, AWQ und GPTQ mit dem Marlin-Kernel dagegen schneller (wiedergegeben von <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>); <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> nennt übereinstimmende Zahlen.',
          'Der Qualitätsverlust bei 4 Bit ist klein, aber messbar und hängt von Modell und Test ab. Ein veröffentlichter HumanEval-Vergleich mit Qwen2.5-32B nannte für AWQ 51,8 % gegenüber 56,1 % für FP16, für GPTQ 46,3 % (<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). Verstehen Sie solche Zahlen als Richtwerte und testen Sie mit Ihrem eigenen Modell und Ihrer Aufgabe.',
          'GGUF-Dateien lassen sich in vLLM laden, doch die <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM-Dokumentation</a> beschreibt diese Unterstützung als hochgradig experimentell und nicht optimiert. Nutzen Sie für GGUF llama.cpp, Ollama oder LM Studio.',
          "Inzwischen hat vLLM die GGUF-Unterstützung in ein eigenes Paket ausgelagert, <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>. Installieren Sie es, bevor Sie eine GGUF-Datei bereitstellen.",
        ],
      },
      choose: {
        id: 'choose',
        title: 'Welches Format zu Ihrem Setup passt',
        items: [
          '<strong>Laptop, Mac oder Rechner nur mit CPU:</strong> GGUF. Es ist das Format der drei, das CPU-orientierte Tools wie Ollama und LM Studio standardmäßig nutzen; LM Studio bietet auf Apple Silicon zusätzlich MLX-Modelle an.',
          '<strong>Eine Consumer-GPU, Modell passt in den VRAM:</strong> GGUF für Einfachheit, oder AWQ/GPTQ, wenn Ihr Tooling (ExLlama, Python-Pipeline) diese erwartet.',
          '<strong>Modell größer als Ihr VRAM:</strong> GGUF, da Schichten in den Arbeitsspeicher ausgelagert werden können.',
          '<strong>Produktions-API auf NVIDIA-GPUs mit vLLM:</strong> AWQ oder GPTQ mit Marlin-Kernels. Beginnen Sie mit AWQ und vergleichen Sie GPTQ per Benchmark.',
          '<strong>Fine-Tuning:</strong> erst mit voller oder Adapter-Präzision feintunen, danach das Ergebnis quantisieren.',
        ],
      },
      commands: {
        id: 'commands',
        title: 'Befehle für jedes Format',
        content: [
          'Jedes Format hat einen eigenen Loader. Ersetzen Sie die Platzhalter durch Ihr Modell:',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich ein GPTQ- oder AWQ-Modell zu GGUF konvertieren?',
            a: 'Im Allgemeinen konvertiert man von den ursprünglichen vollpräzisen Gewichten direkt zu GGUF, statt zwischen zwei bereits quantisierten Formaten zu konvertieren — quantisiert-zu-quantisiert verstärkt den Präzisionsverlust. Haben Sie nur einen GPTQ/AWQ-Checkpoint, suchen Sie stattdessen nach der vollpräzisen Original-Veröffentlichung zum Konvertieren.',
          },
          {
            q: 'Ist GGUF auf einer GPU langsamer als GPTQ oder AWQ?',
            a: 'Auf einer GPU, auf der das Modell vollständig in den VRAM passt, ist gut optimierte GGUF-Inferenz konkurrenzfähig mit GPTQ/AWQ. Die Lücke zählt, wenn ein Modell nicht vollständig passt — GGUF lagert elegant auf die CPU aus, während GPTQ/AWQ das im Allgemeinen nicht können.',
          },
          {
            q: 'Welches K-Quant-Level sollte ich innerhalb von GGUF verwenden?',
            a: 'Q4_K_M ist der gängigste ausgewogene Standard. Siehe den eigenen Vergleich Q4_K_M vs. Q8_0 für den vollständigen Kompromiss zwischen Dateigröße und Qualität über die Quant-Level von GGUF hinweg.',
          },
          {
            q: 'Unterstützt Ollama GPTQ- oder AWQ-Modelle direkt?',
            a: 'Nein — Ollama führt GGUF-Modelle aus (und kann unterstützte Safetensors-Gewichte importieren), listet GPTQ- oder AWQ-Checkpoints in seiner Dokumentation aber nicht als ladbare Formate. Um einen GPTQ- oder AWQ-Checkpoint zu nutzen, brauchen Sie ein anderes Serving-Tool (vLLM oder ExLlama), das für dieses Format ausgelegt ist.',
          },
          {
            q: 'Was ist GGUF?',
            a: 'GGUF ist das Einzeldatei-Modellformat von llama.cpp. Es speichert quantisierte Gewichte, Tokenizer und Metadaten zusammen und läuft auf CPU, GPU oder beidem. Es löste das ältere GGML-Format ab.',
          },
          {
            q: 'Was ist der Unterschied zwischen GPTQ und AWQ?',
            a: 'Beide sind GPU-orientierte Methoden zur 4-Bit-Quantisierung nach dem Training. GPTQ gleicht Rundungsfehler schichtweise mit Kalibrierdaten aus; AWQ skaliert die für die Aktivierungen wichtigsten Gewichte vor dem Runden. In der Praxis hält AWQ meist etwas mehr Qualität, doch der verwendete GPU-Kernel zählt ebenso viel wie die Methode.',
          },
          {
            q: 'Ist AWQ besser als GPTQ?',
            a: 'Bei der Qualität pro Bit oft etwas, aber nicht immer. Ergebnisse hängen von Modell, Kalibrierdaten und Kernel ab; vergleichen Sie beide mit Ihrer eigenen Aufgabe, bevor Sie ein Produktivsystem festlegen.',
          },
          {
            q: 'Was ist der Unterschied zwischen GGUF- und Nicht-GGUF-Modellen?',
            a: 'Ein Nicht-GGUF-Modell ist meist ein safetensors-Checkpoint für PyTorch/Transformers in FP16/BF16 oder ein GPTQ/AWQ-Checkpoint und wird meist mit einem GPU-Framework ausgeführt. GGUF verpackt ein quantisiertes Modell in eine Datei für llama.cpp-basierte Tools, die auch auf der CPU laufen.',
          },
          {
            q: 'Was ist der Unterschied zwischen ONNX und GGUF?',
            a: 'ONNX ist ein hardwareneutrales Modellgraph-Format für ONNX Runtime, etwa für den Einsatz auf verschiedenen Geräten wie NPUs. GGUF ist llama.cpp-spezifisch und der einfachere Weg, Chat-LLMs auf einem PC zu betreiben.',
          },
          {
            q: 'Kann ich ein eigenes quantisiertes GGUF- oder AWQ-Modell bei einem gehosteten Anbieter nutzen?',
            a: 'Das hängt vom Anbieter ab; prüfen Sie vor dem Upload dessen Dokumentation zu unterstützten Formaten. Selbst hosten funktioniert immer: GGUF mit llama.cpp oder Ollama, AWQ oder GPTQ mit vLLM auf einer gemieteten GPU.',
          },
          {
            q: 'Welches Format hat in der Produktion die geringste Latenz?',
            a: 'Auf NVIDIA-GPUs ist AWQ oder GPTQ mit vLLM und Marlin-Kernels das übliche Setup für niedrige Latenz. Die Latenz hängt von Batchgröße und Hardware ab; messen Sie mit Ihrem eigenen Traffic.',
          },
          {
            q: "Was ist mit EXL2, EXL3, MLX und FP8?",
            a: "Das sind weitere Möglichkeiten. EXL2 und EXL3 sind GPU-Formate aus dem ExLlama-Projekt; <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> beschreibt EXL3 als auf dem Verfahren QTIP aufbauend. MLX ist Apples Framework für Apple Silicon, und LM Studio bietet dort MLX-Modelle an. FP8 ist ein 8-Bit-Format, das die <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM-Tabelle</a> für NVIDIA Ada und Hopper sowie für AMD-GPUs aufführt.",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Was ist Q4_K_M-Quantisierung?](/de/prompt-bites/what-is-q4-k-m-quantization) — das gängigste Quant-Level von GGUF erklärt',
          '[Q4_K_M vs. Q8_0](/de/prompt-bites/q4-k-m-vs-q8-0) — ein GGUF-Quant-Level auswählen',
          '[Ollama vs. vLLM vs. TGI](/de/prompt-bites/ollama-vs-vllm-vs-tgi) — welches Serving-Tool zu welchem Format passt',
          '[LLM-Quantisierung erklärt (vollständiger Leitfaden)](/de/local-llms/llm-quantization-explained) — der vollständige Deep Dive, wie Quantisierung unter der Haube funktioniert',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-es.webp',
    title: 'GGUF vs GPTQ vs AWQ: diferencias, velocidad y cuál usar',
    seoTitle: 'GGUF vs GPTQ vs AWQ Cuantización 2026 | Prompt Bites',
    metaDescription: 'GGUF corre en CPU y GPU con llama.cpp/Ollama; GPTQ y AWQ son formatos orientados a GPU para vLLM. Compara velocidad, calidad, herramientas y comandos.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que eligen un formato de cuantización para inferencia local o servida de LLM',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF es el formato por defecto más habitual para uso local</strong> — corre en CPU y GPU con llama.cpp y Ollama. GPTQ y AWQ son formatos orientados a GPU para servicio con vLLM.',
    toc: [
      { label: 'Mejor Opción: GGUF para Uso Local, AWQ para Servicio en Producción', anchor: '#best-pick' },
      { label: 'GGUF vs GPTQ vs AWQ de un Vistazo', anchor: '#comparison' },
      { label: "AWQ vs GPTQ: en qué se diferencian", anchor: '#gptq-vs-awq' },
      { label: 'Cómo funciona cada formato y quién lo mantiene', anchor: '#formats' },
      { label: 'La velocidad y la calidad dependen del kernel', anchor: '#speed' },
      { label: 'Qué formato elegir según tu configuración', anchor: '#choose' },
      { label: 'Comandos para ejecutar cada formato', anchor: '#commands' },
      { label: 'Preguntas Frecuentes', anchor: '#faq' },
      { label: 'Lecturas Relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Debería usar cuantización GGUF, GPTQ o AWQ?',
        answer: 'Usa GGUF para uso local vía Ollama o llama.cpp — corre en CPU y GPU sin requisitos adicionales. Usa AWQ en lugar de GPTQ si sirves en producción con vLLM, ya que en general mantiene la calidad más cerca del original al mismo ancho de bits, aunque los resultados varían según el modelo y el kernel.',
        bullets: [
          'GGUF: el formato nativo de llama.cpp — inferencia híbrida CPU+GPU, el predeterminado para Ollama y LM Studio.',
          'GPTQ: orientado a GPU, cuantización post-entrenamiento basada en calibración — un estándar temprano para servicio eficiente en 4 bits.',
          'AWQ (Cuantización de Pesos Consciente de la Activación): orientado a GPU, generalmente mejor calidad por bit que GPTQ, común en servicio de producción vLLM.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: la opción correcta por defecto para uso local — corre en CPU y GPU vía llama.cpp/Ollama, sin requisito exclusivo de CUDA',
          'GPTQ: orientado a GPU, un estándar temprano para servicio en 4 bits, aún soportado por ExLlama y vLLM',
          'AWQ: orientado a GPU, generalmente mantiene mejor la calidad que GPTQ al mismo ancho de bits — preferido para servicio en producción',
          'Si ejecutas Ollama o LM Studio localmente, casi con certeza quieres GGUF, no GPTQ ni AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF es un formato de modelo cuantizado en un solo archivo para llama.cpp que corre en CPU y GPU, mientras que GPTQ y AWQ son formatos de 4 bits orientados a GPU, usados sobre todo para servir modelos con vLLM.' },
          { type: 'plain-terms', text: 'En términos simples: elige GGUF si ejecutas modelos en tu propio equipo con Ollama o LM Studio, y AWQ o GPTQ solo si sirves un modelo desde un servidor con GPU NVIDIA.' },
        ],
        title: 'Mejor Opción: GGUF para Uso Local, AWQ para Servicio en Producción',
        content: [
          '<strong>GGUF es el formato de cuantización correcto para casi cualquiera que ejecute modelos localmente a través de Ollama, LM Studio o llama.cpp directamente — soporta inferencia tanto en CPU como en GPU desde el mismo archivo, incluida la descarga parcial a CPU cuando un modelo no cabe completamente en VRAM.</strong> Esta flexibilidad es exactamente por qué GGUF se convirtió en el formato estándar para las herramientas de LLM local de consumo: funciona ya sea que tengas una GPU potente, una modesta, o ninguna.',
          'GPTQ fue uno de los primeros métodos de cuantización de 4 bits ampliamente adoptados para inferencia eficiente en GPU. Usa un dataset de calibración para minimizar la pérdida de calidad durante la cuantización post-entrenamiento, pero está orientado a GPU (existen kernels de CPU en algunas bibliotecas, pero no son la vía habitual) y, en comparaciones publicadas, a menudo ha sido igualado o superado en calidad por bit por métodos más nuevos como AWQ.',
          'AWQ (Cuantización de Pesos Consciente de la Activación) es la alternativa más moderna orientada a GPU frente a GPTQ. Al proteger los pesos que más importan para la magnitud de activación en lugar de cuantizar todo uniformemente, AWQ generalmente preserva más calidad al mismo ancho de bits. Es una elección común para pilas de servicio en producción como vLLM, donde servir en GPU ya es un supuesto de partida.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF vs GPTQ vs AWQ de un Vistazo',
        content: [
          'Elige GGUF si ejecutas Ollama, LM Studio o llama.cpp localmente — es el formato de los tres pensado para CPU y descarga parcial (existen kernels de CPU para GPTQ/AWQ, por ejemplo en GPTQModel, pero no son la vía habitual). Elige GPTQ solo si trabajas con una canalización o herramienta existente (como configuraciones de ExLlama más antiguas) que lo espera específicamente. Elige AWQ si despliegas en una pila de servicio de producción en GPU (vLLM) y quieres, en general, más calidad por bit entre las opciones orientadas a GPU.',
          'Los tres representan el mismo modelo subyacente con precisión reducida — el formato determina qué herramientas pueden cargarlo y cuán elegantemente maneja las carencias de memoria de GPU, no la capacidad subyacente del modelo.',
          "El número de bits del nombre no indica el tamaño exacto del archivo. El <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">README de cuantización de llama.cpp</a> da para Llama 3.1 8B en Q4_K_M 4,89 bits por peso (4,58 GiB), y también cuantiza la capa de salida salvo que uses <code>--leave-output-tensor</code>. Los ejemplos de AWQ y GPTQ de llm-compressor dejan esa capa (<code>lm_head</code>) sin cuantizar, así que compara los tamaños reales y no las etiquetas.",
        ],
        columns: ['Formato', 'Corre en', 'Bits típicos', 'Herramientas', 'Ideal para'],
        rows: [
          { 'Formato': 'GGUF', 'Corre en': 'CPU, GPU o ambos', 'Bits típicos': '2–8 bits', 'Herramientas': 'llama.cpp, Ollama, LM Studio', 'Ideal para': 'Uso local' },
          { 'Formato': 'GPTQ', 'Corre en': 'Sobre todo GPU', 'Bits típicos': '4 bits (3–8)', 'Herramientas': 'vLLM, ExLlama', 'Ideal para': 'Pipelines GPU existentes' },
          { 'Formato': 'AWQ', 'Corre en': 'Sobre todo GPU', 'Bits típicos': '4 bits', 'Herramientas': 'vLLM, Transformers', 'Ideal para': 'Serving en GPU' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ vs GPTQ: en qué se diferencian de verdad",
        content: [
          "<strong>AWQ y GPTQ guardan los pesos en 4 bits y ambos usan datos de calibración; se diferencian en cómo limitan el error de redondeo.</strong> GPTQ recorre el modelo capa por capa y compensa el error sobre la marcha. AWQ primero reescala los pesos más importantes para las activaciones y después redondea. Puedes crear cualquiera de los dos con llm-compressor (<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ejemplo de GPTQ</a>, <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">receta de AWQ</a>); GPTQModel es otra vía para GPTQ.",
          "En cuanto al hardware, la <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">tabla de compatibilidad de vLLM</a> muestra una diferencia clara: las tarjetas NVIDIA Volta pueden ejecutar GPTQ, pero no AWQ. vLLM lee el método en la configuración del propio modelo, así que la opción <code>--quantization</code> de los comandos de abajo es opcional.",
        ],
        columns: ["Aspecto", "GPTQ", "AWQ"],
        rows: [
          { "Aspecto": "Método", "GPTQ": "Compensa el error por capa", "AWQ": "Reescala antes los pesos clave" },
          { "Aspecto": "Datos de calibración", "GPTQ": "Sí", "AWQ": "Sí" },
          { "Aspecto": "vLLM en NVIDIA Volta", "GPTQ": "Compatible", "AWQ": "No compatible" },
          { "Aspecto": "vLLM de Turing a Hopper", "GPTQ": "Compatible", "AWQ": "Compatible" },
          { "Aspecto": "vLLM en GPU AMD", "GPTQ": "No compatible", "AWQ": "No compatible" },
          { "Aspecto": "vLLM en CPU x86", "GPTQ": "Compatible", "AWQ": "Compatible" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'Cómo funcionan GGUF, GPTQ y AWQ y quién los mantiene',
        content: [
          '<strong>GGUF es un formato de modelo en un solo archivo, con tokenizador y metadatos integrados, diseñado para llama.cpp.</strong> Sus tipos de cuantización (Q4_K_M, Q5_K_M, Q8_0 y otros) los genera la herramienta <code>llama-quantize</code> de llama.cpp, y el mismo archivo corre en CPU, GPU o una mezcla. Sustituyó al antiguo formato GGML.',
          '<strong>GPTQ cuantiza un modelo capa por capa tras el entrenamiento, usando un pequeño conjunto de calibración para compensar el error de redondeo.</strong> El checkpoint se carga en la GPU mediante kernels como Marlin o ExLlama.',
          '<strong>AWQ (Activation-aware Weight Quantization) protege la pequeña parte de los pesos más importantes para las activaciones</strong> escalándolos antes de redondear a 4 bits. Así las salidas suelen quedar más cerca del modelo original que con un redondeo uniforme.',
          'El estado de las herramientas importa si cuantizas tú mismo. El proyecto <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> está obsoleto y sin mantenimiento, y la <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">documentación de vLLM</a> remite a llm-compressor para cuantizar en AWQ. El repositorio de <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> está archivado y su README recomienda GPTQModel. Los checkpoints AWQ y GPTQ ya cuantizados en Hugging Face siguen cargando en vLLM; revisa cada repositorio antes de montar un pipeline nuevo sobre él.',
          'El repositorio de Hugging Face <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference (TGI)</a> está archivado y es de solo lectura; su README indica que TGI está en modo de mantenimiento y remite a motores como vLLM y SGLang. Por eso este artículo cita vLLM, y no TGI, para servir checkpoints AWQ y GPTQ.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'La velocidad y la calidad dependen del kernel, no solo del formato',
        content: [
          '<strong>El mismo archivo AWQ o GPTQ puede ser mucho más lento o más rápido según el kernel de GPU que lo ejecute.</strong> Un benchmark de vLLM atribuido a JarvisLabs (Qwen2.5-32B en una NVIDIA H200) indica que AWQ con el kernel por defecto va más lento que FP16, y que AWQ y GPTQ con el kernel Marlin van más rápido (según recoge <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>); <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> cita cifras coincidentes.',
          'La pérdida de calidad a 4 bits es pequeña pero medible y varía según el modelo y la prueba. Una comparación HumanEval publicada con Qwen2.5-32B dio 51,8 % a AWQ frente a 56,1 % de FP16, y 46,3 % a GPTQ (<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). Toma estas cifras como orientativas y prueba con tu modelo y tu tarea.',
          'vLLM puede cargar archivos GGUF, pero la <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">documentación de vLLM</a> describe ese soporte como muy experimental y poco optimizado. Para GGUF usa llama.cpp, Ollama o LM Studio.',
          "Desde entonces, vLLM ha trasladado el soporte de GGUF a un paquete aparte, <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>, que debes instalar antes de servir un archivo GGUF.",
        ],
      },
      choose: {
        id: 'choose',
        title: 'Qué formato elegir según tu configuración',
        items: [
          '<strong>Portátil, Mac o equipo solo con CPU:</strong> GGUF. Es el formato de los tres que las herramientas orientadas a CPU, como Ollama y LM Studio, usan por defecto; LM Studio también ofrece modelos MLX en Apple Silicon.',
          '<strong>Una GPU de consumo, el modelo cabe en VRAM:</strong> GGUF por simplicidad, o AWQ/GPTQ si tus herramientas (ExLlama, un pipeline en Python) lo esperan.',
          '<strong>Modelo mayor que tu VRAM:</strong> GGUF, porque puede descargar capas a la RAM del sistema.',
          '<strong>API de producción en GPU NVIDIA con vLLM:</strong> AWQ o GPTQ con kernels Marlin. Empieza con AWQ y compara GPTQ con un benchmark.',
          '<strong>Fine-tuning:</strong> ajusta primero con precisión completa o de adaptador y cuantiza después el resultado.',
        ],
      },
      commands: {
        id: 'commands',
        title: 'Comandos para ejecutar cada formato',
        content: [
          'Cada formato tiene su propio cargador. Sustituye los marcadores por tu modelo:',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Puedo convertir un modelo GPTQ o AWQ a GGUF?',
            a: 'Generalmente conviertes desde los pesos originales de precisión completa directamente a GGUF, en lugar de convertir entre dos formatos ya cuantizados — pasar de cuantizado a cuantizado agrava la pérdida de precisión. Si solo tienes un checkpoint GPTQ/AWQ, busca el lanzamiento de precisión completa del modelo original para convertir desde ahí.',
          },
          {
            q: '¿Es GGUF más lento que GPTQ o AWQ en una GPU?',
            a: 'En una GPU donde el modelo cabe completamente en VRAM, la inferencia GGUF bien optimizada es competitiva con GPTQ/AWQ. La brecha que importa es cuando un modelo no cabe completamente — GGUF descarga elegantemente a CPU, mientras que GPTQ/AWQ generalmente no pueden.',
          },
          {
            q: '¿Qué nivel de K-quant debería usar dentro de GGUF?',
            a: 'Q4_K_M es el predeterminado balanceado más común. Consulta la comparación dedicada Q4_K_M vs Q8_0 para la contrapartida completa entre tamaño de archivo y calidad entre los niveles de cuantización de GGUF.',
          },
          {
            q: '¿Soporta Ollama modelos GPTQ o AWQ directamente?',
            a: 'No — Ollama ejecuta modelos GGUF (y puede importar pesos safetensors compatibles), pero su documentación no incluye los checkpoints GPTQ ni AWQ entre los formatos que puede cargar. Para usar un checkpoint GPTQ o AWQ, necesitas una herramienta de servicio diferente (vLLM o ExLlama) diseñada para ese formato.',
          },
          {
            q: '¿Qué es GGUF?',
            a: 'GGUF es el formato de modelo en un solo archivo de llama.cpp. Guarda pesos cuantizados, tokenizador y metadatos juntos y corre en CPU, GPU o ambos. Sustituyó al antiguo formato GGML.',
          },
          {
            q: '¿Cuál es la diferencia entre GPTQ y AWQ?',
            a: 'Ambos son métodos de 4 bits posteriores al entrenamiento y orientados a GPU. GPTQ compensa el error de redondeo capa por capa con datos de calibración; AWQ escala los pesos más importantes para las activaciones antes de redondear. En la práctica AWQ suele conservar algo más de calidad, pero el kernel de GPU importa tanto como el método.',
          },
          {
            q: '¿Es AWQ mejor que GPTQ?',
            a: 'A menudo un poco, en calidad por bit, pero no siempre. Los resultados varían según el modelo, los datos de calibración y el kernel; compara ambos con tu tarea antes de fijar un despliegue.',
          },
          {
            q: '¿Qué diferencia hay entre modelos GGUF y no GGUF?',
            a: 'Un modelo no GGUF suele ser un checkpoint safetensors para PyTorch/Transformers en FP16/BF16, o un checkpoint GPTQ/AWQ, y suele ejecutarse con un framework de GPU. GGUF empaqueta un modelo cuantizado en un archivo para herramientas basadas en llama.cpp, que también corren en CPU.',
          },
          {
            q: '¿Qué diferencia hay entre ONNX y GGUF?',
            a: 'ONNX es un formato de grafo de modelo neutral al hardware que ejecuta ONNX Runtime, usado para desplegar en dispositivos como NPU. GGUF es específico de llama.cpp y es una vía más sencilla para ejecutar LLM de chat en un ordenador personal.',
          },
          {
            q: '¿Puedo llevar mi propio modelo GGUF o AWQ cuantizado a un proveedor alojado?',
            a: 'Depende del proveedor; revisa su documentación sobre formatos admitidos antes de subirlo. El autoalojamiento siempre funciona: GGUF con llama.cpp u Ollama, AWQ o GPTQ con vLLM en una GPU alquilada.',
          },
          {
            q: '¿Qué formato tiene menor latencia en producción?',
            a: 'En GPU NVIDIA, AWQ o GPTQ servidos con vLLM y kernels Marlin es la configuración habitual de baja latencia. La latencia depende del tamaño de lote y del hardware; mide con tu propio tráfico.',
          },
          {
            q: "¿Y EXL2, EXL3, MLX y FP8?",
            a: "Son otras opciones. EXL2 y EXL3 son formatos para GPU del proyecto ExLlama; <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> describe EXL3 como basado en el método QTIP. MLX es el framework de Apple para Apple Silicon, y LM Studio ofrece ahí modelos MLX. FP8 es un formato de 8 bits que la <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">tabla de vLLM</a> recoge para NVIDIA Ada y Hopper y para GPU AMD.",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas Relacionadas',
        items: [
          '[¿Qué Es la Cuantización Q4_K_M?](/es/prompt-bites/what-is-q4-k-m-quantization) — el nivel de cuantización más común de GGUF explicado',
          '[Q4_K_M vs Q8_0](/es/prompt-bites/q4-k-m-vs-q8-0) — eligiendo un nivel de cuantización GGUF',
          '[Ollama vs vLLM vs TGI](/es/prompt-bites/ollama-vs-vllm-vs-tgi) — qué herramienta de servicio combina con qué formato',
          '[Cuantización de LLM explicada (guía completa)](/es/local-llms/llm-quantization-explained) — la explicación completa y detallada de cómo funciona la cuantización por dentro',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-fr.webp',
    title: 'GGUF vs GPTQ vs AWQ : différences, vitesse et choix',
    seoTitle: 'GGUF vs GPTQ vs AWQ : quantification 2026 | Prompt Bites',
    metaDescription: 'GGUF tourne sur CPU et GPU via llama.cpp/Ollama ; GPTQ et AWQ sont des formats orientés GPU pour vLLM. Comparez vitesse, qualité, outils et commandes.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs qui choisissent un format de quantification pour de l\'inférence LLM locale ou servie',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF est le format par défaut le plus courant en local</strong> — il fonctionne sur CPU et GPU via llama.cpp et Ollama. GPTQ et AWQ sont des formats orientés GPU pour le serving avec vLLM.',
    toc: [
      { label: 'Meilleur choix : GGUF en local, AWQ pour la production', anchor: '#best-pick' },
      { label: 'GGUF vs GPTQ vs AWQ en un coup d\'œil', anchor: '#comparison' },
      { label: "AWQ vs GPTQ : ce qui diffère vraiment", anchor: '#gptq-vs-awq' },
      { label: 'Fonctionnement des formats et suivi des projets', anchor: '#formats' },
      { label: 'Vitesse et qualité dépendent du noyau', anchor: '#speed' },
      { label: 'Quel format choisir selon votre configuration', anchor: '#choose' },
      { label: 'Commandes pour chaque format', anchor: '#commands' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Faut-il utiliser la quantification GGUF, GPTQ ou AWQ ?',
        answer: 'Utilisez GGUF pour un usage local via Ollama ou llama.cpp — il fonctionne sur CPU et GPU sans exigence supplémentaire. Préférez AWQ à GPTQ pour un déploiement en production avec vLLM, car il garde généralement une qualité plus proche de l\'original à largeur de bits égale, même si les résultats varient selon le modèle et le noyau.',
        bullets: [
          'GGUF : le format natif de llama.cpp — inférence hybride CPU+GPU, format par défaut d\'Ollama et LM Studio.',
          'GPTQ : orienté GPU, quantification post-entraînement basée sur un calibrage — un des premiers standards pour un déploiement 4-bit efficace.',
          'AWQ (Activation-aware Weight Quantization) : orienté GPU, généralement meilleur rapport qualité/bit que GPTQ, courant dans les déploiements de production vLLM.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF : le bon choix par défaut pour un usage local — fonctionne sur CPU et GPU via llama.cpp/Ollama, sans exigence CUDA exclusive',
          'GPTQ : orienté GPU, un des premiers standards pour le déploiement 4-bit, toujours pris en charge par ExLlama et vLLM',
          'AWQ : orienté GPU, conserve généralement une meilleure qualité que GPTQ à largeur de bits égale — préféré pour le déploiement en production',
          'Si vous utilisez Ollama ou LM Studio en local, c\'est presque toujours GGUF qu\'il vous faut, pas GPTQ ni AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF est un format de modèle quantifié en un seul fichier pour llama.cpp, qui tourne sur CPU et GPU, tandis que GPTQ et AWQ sont des formats 4 bits orientés GPU, utilisés surtout pour servir des modèles avec vLLM.' },
          { type: 'plain-terms', text: 'En clair : choisissez GGUF pour exécuter des modèles sur votre propre ordinateur avec Ollama ou LM Studio, et AWQ ou GPTQ seulement pour servir un modèle depuis un serveur GPU NVIDIA.' },
        ],
        title: 'Meilleur choix : GGUF en local, AWQ pour la production',
        content: [
          '<strong>GGUF est le format de quantification adapté à presque tous ceux qui exécutent des modèles en local via Ollama, LM Studio ou llama.cpp directement — il prend en charge l\'inférence CPU et GPU à partir du même fichier, y compris le déchargement CPU partiel lorsqu\'un modèle ne tient pas entièrement en VRAM.</strong> Cette flexibilité explique pourquoi GGUF est devenu le format standard des outils grand public pour LLM en local : il fonctionne que vous disposiez d\'un GPU puissant, modeste, ou d\'aucun GPU du tout.',
          'GPTQ a été l\'une des premières méthodes de quantification 4-bit largement adoptées pour une inférence GPU efficace. Elle utilise un jeu de données de calibrage pour minimiser la perte de qualité lors de la quantification post-entraînement, mais elle est orientée GPU (des noyaux CPU existent dans certaines bibliothèques, mais ce n\'est pas la voie courante) et, dans les comparaisons publiées, elle a souvent été égalée ou dépassée en rapport qualité/bit par des méthodes plus récentes comme AWQ.',
          'AWQ (Activation-aware Weight Quantization) est l\'alternative orientée GPU plus moderne à GPTQ. En protégeant les poids les plus importants pour l\'amplitude d\'activation plutôt qu\'en quantifiant tout de manière uniforme, AWQ préserve généralement davantage de qualité à largeur de bits égale. C\'est un choix courant pour les piles de déploiement en production comme vLLM, où le serving sur GPU est déjà acquis.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF vs GPTQ vs AWQ en un coup d\'œil',
        content: [
          'Choisissez GGUF si vous utilisez Ollama, LM Studio ou llama.cpp en local — c\'est celui des trois conçu pour le CPU et le déchargement partiel (des noyaux CPU pour GPTQ/AWQ existent, par exemple dans GPTQModel, mais ce n\'est pas la voie courante). Choisissez GPTQ uniquement si vous travaillez avec un pipeline ou un outil existant (comme d\'anciennes configurations ExLlama) qui l\'exige spécifiquement. Choisissez AWQ si vous déployez sur une pile de production GPU (vLLM) et souhaitez, en général, plus de qualité par bit parmi les options orientées GPU.',
          'Les trois formats représentent le même modèle sous-jacent à précision réduite — le format détermine quels outils peuvent le charger et la manière dont il gère les manques de mémoire GPU, pas les capacités intrinsèques du modèle.',
          "Le nombre de bits du nom ne donne pas la taille exacte du fichier. Le <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">README de quantification de llama.cpp</a> indique pour Llama 3.1 8B en Q4_K_M 4,89 bits par poids (4,58 GiB), et la couche de sortie est aussi quantifiée sauf si vous passez <code>--leave-output-tensor</code>. Les exemples AWQ et GPTQ de llm-compressor laissent cette couche (<code>lm_head</code>) non quantifiée : comparez donc les tailles réelles plutôt que les étiquettes.",
        ],
        columns: ['Format', 'Tourne sur', 'Bits typiques', 'Outils principaux', 'Idéal pour'],
        rows: [
          { 'Format': 'GGUF', 'Tourne sur': 'CPU, GPU ou les deux', 'Bits typiques': '2–8 bits', 'Outils principaux': 'llama.cpp, Ollama, LM Studio', 'Idéal pour': 'Usage local' },
          { 'Format': 'GPTQ', 'Tourne sur': 'Surtout GPU', 'Bits typiques': '4 bits (3–8)', 'Outils principaux': 'vLLM, ExLlama', 'Idéal pour': 'Pipelines GPU existants' },
          { 'Format': 'AWQ', 'Tourne sur': 'Surtout GPU', 'Bits typiques': '4 bits', 'Outils principaux': 'vLLM, Transformers', 'Idéal pour': 'Serving GPU' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ vs GPTQ : ce qui diffère vraiment",
        content: [
          "<strong>AWQ et GPTQ stockent tous deux les poids sur 4 bits et utilisent des données de calibration ; ils diffèrent par la façon de limiter l'erreur d'arrondi.</strong> GPTQ parcourt le modèle couche par couche et compense l'erreur au fur et à mesure. AWQ redimensionne d'abord les poids les plus importants pour les activations, puis arrondit. Vous pouvez créer l'un ou l'autre avec llm-compressor (<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">exemple GPTQ</a>, <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">recette AWQ</a>) ; GPTQModel est une autre voie pour GPTQ.",
          "Côté matériel, le <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">tableau de compatibilité de vLLM</a> montre une différence nette : les cartes NVIDIA Volta exécutent GPTQ, mais pas AWQ. vLLM lit la méthode dans la configuration du modèle, l'option <code>--quantization</code> des commandes ci-dessous est donc facultative.",
        ],
        columns: ["Critère", "GPTQ", "AWQ"],
        rows: [
          { "Critère": "Méthode", "GPTQ": "Compense l'erreur par couche", "AWQ": "Redimensionne les poids clés" },
          { "Critère": "Données de calibration", "GPTQ": "Oui", "AWQ": "Oui" },
          { "Critère": "vLLM sur NVIDIA Volta", "GPTQ": "Pris en charge", "AWQ": "Non pris en charge" },
          { "Critère": "vLLM de Turing à Hopper", "GPTQ": "Pris en charge", "AWQ": "Pris en charge" },
          { "Critère": "vLLM sur GPU AMD", "GPTQ": "Non pris en charge", "AWQ": "Non pris en charge" },
          { "Critère": "vLLM sur CPU x86", "GPTQ": "Pris en charge", "AWQ": "Pris en charge" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'Fonctionnement de GGUF, GPTQ et AWQ et suivi des projets',
        content: [
          '<strong>GGUF est un format de modèle en un seul fichier, avec tokenizer et métadonnées intégrés, conçu pour llama.cpp.</strong> Ses types de quantification (Q4_K_M, Q5_K_M, Q8_0, etc.) sont produits par l\'outil <code>llama-quantize</code> de llama.cpp, et le même fichier tourne sur CPU, GPU ou les deux. Il a remplacé l\'ancien format GGML.',
          '<strong>GPTQ quantifie un modèle couche par couche après l\'entraînement, avec un petit jeu de calibration pour compenser l\'erreur d\'arrondi.</strong> Le checkpoint se charge sur GPU via des noyaux comme Marlin ou ExLlama.',
          '<strong>AWQ (Activation-aware Weight Quantization) protège la petite part des poids les plus importants pour les activations</strong> en les mettant à l\'échelle avant l\'arrondi à 4 bits. Les sorties restent en général plus proches du modèle d\'origine qu\'avec un arrondi uniforme.',
          'L\'état des outils compte si vous quantifiez vous-même. Le projet <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> est déprécié et n\'est plus maintenu ; la <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">documentation vLLM</a> renvoie vers llm-compressor pour la quantification AWQ. Le dépôt <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> est archivé et son README recommande GPTQModel. Les checkpoints AWQ et GPTQ déjà quantifiés sur Hugging Face continuent de se charger dans vLLM ; vérifiez chaque dépôt avant d\'y bâtir un nouveau pipeline.',
          'Le dépôt Hugging Face <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference (TGI)</a> est archivé et en lecture seule ; son README indique que TGI est en mode maintenance et renvoie vers des moteurs comme vLLM et SGLang. Cet article cite donc vLLM, et non TGI, pour servir des checkpoints AWQ et GPTQ.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Vitesse et qualité dépendent du noyau, pas seulement du format',
        content: [
          '<strong>Un même fichier AWQ ou GPTQ peut être bien plus lent ou plus rapide selon le noyau GPU qui l\'exécute.</strong> Un benchmark vLLM attribué à JarvisLabs (Qwen2.5-32B sur un NVIDIA H200) indique qu\'AWQ avec le noyau par défaut est plus lent que FP16, alors qu\'AWQ et GPTQ avec le noyau Marlin sont plus rapides (rapporté par <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>) ; <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> cite des chiffres concordants.',
          'La perte de qualité à 4 bits est faible mais mesurable, et varie selon le modèle et le test. Une comparaison HumanEval publiée sur Qwen2.5-32B donne 51,8 % pour AWQ contre 56,1 % pour FP16, et 46,3 % pour GPTQ (<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). Considérez ces chiffres comme indicatifs et testez sur votre modèle et votre tâche.',
          'vLLM peut charger des fichiers GGUF, mais la <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">documentation de vLLM</a> décrit ce support comme très expérimental et peu optimisé. Pour GGUF, utilisez llama.cpp, Ollama ou LM Studio.',
          "Depuis, vLLM a déplacé la prise en charge de GGUF dans un paquet séparé, <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>, à installer avant de servir un fichier GGUF.",
        ],
      },
      choose: {
        id: 'choose',
        title: 'Quel format choisir selon votre configuration',
        items: [
          '<strong>Portable, Mac ou machine sans GPU :</strong> GGUF. C\'est le format des trois que les outils orientés CPU comme Ollama et LM Studio utilisent par défaut ; LM Studio propose aussi des modèles MLX sur Apple Silicon.',
          '<strong>Un GPU grand public, modèle qui tient en VRAM :</strong> GGUF pour la simplicité, ou AWQ/GPTQ si vos outils (ExLlama, pipeline Python) les attendent.',
          '<strong>Modèle plus grand que votre VRAM :</strong> GGUF, car des couches peuvent être déchargées vers la RAM.',
          '<strong>API de production sur GPU NVIDIA avec vLLM :</strong> AWQ ou GPTQ avec noyaux Marlin. Commencez par AWQ et comparez GPTQ par benchmark.',
          '<strong>Fine-tuning :</strong> ajustez d\'abord en précision complète ou par adaptateur, puis quantifiez le résultat.',
        ],
      },
      commands: {
        id: 'commands',
        title: 'Commandes pour chaque format',
        content: [
          'Chaque format a son propre chargeur. Remplacez les espaces réservés par votre modèle :',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je convertir un modèle GPTQ ou AWQ en GGUF ?',
            a: 'En général, on convertit directement les poids d\'origine en pleine précision vers GGUF, plutôt que de convertir entre deux formats déjà quantifiés — une conversion quantifié-à-quantifié cumule les pertes de précision. Si vous ne disposez que d\'un checkpoint GPTQ/AWQ, cherchez plutôt la version en pleine précision du modèle d\'origine pour effectuer la conversion à partir de celle-ci.',
          },
          {
            q: 'GGUF est-il plus lent que GPTQ ou AWQ sur un GPU ?',
            a: 'Sur un GPU où le modèle tient entièrement en VRAM, une inférence GGUF bien optimisée est compétitive face à GPTQ/AWQ. L\'écart qui compte survient lorsque le modèle ne tient pas entièrement — GGUF décharge alors gracieusement vers le CPU, ce que GPTQ/AWQ ne peuvent généralement pas faire.',
          },
          {
            q: 'Quel niveau de K-quant utiliser au sein de GGUF ?',
            a: 'Q4_K_M est le choix par défaut équilibré le plus courant. Consultez le comparatif dédié Q4_K_M vs Q8_0 pour le détail complet du compromis entre taille de fichier et qualité selon les niveaux de quantification de GGUF.',
          },
          {
            q: 'Ollama prend-il en charge directement les modèles GPTQ ou AWQ ?',
            a: 'Non — Ollama exécute des modèles GGUF (et peut importer des poids safetensors pris en charge), mais sa documentation ne cite pas les checkpoints GPTQ ou AWQ parmi les formats chargeables. Pour utiliser un checkpoint GPTQ ou AWQ, il vous faut un autre outil de déploiement (vLLM ou ExLlama) conçu pour ce format.',
          },
          {
            q: 'Qu\'est-ce que GGUF ?',
            a: 'GGUF est le format de modèle en un seul fichier de llama.cpp. Il regroupe poids quantifiés, tokenizer et métadonnées, et tourne sur CPU, GPU ou les deux. Il a remplacé l\'ancien format GGML.',
          },
          {
            q: 'Quelle différence entre GPTQ et AWQ ?',
            a: 'Les deux sont des méthodes 4 bits post-entraînement orientées GPU. GPTQ compense l\'erreur d\'arrondi couche par couche avec des données de calibration ; AWQ met à l\'échelle les poids les plus importants pour les activations avant l\'arrondi. En pratique AWQ garde souvent un peu plus de qualité, mais le noyau GPU compte autant que la méthode.',
          },
          {
            q: 'AWQ est-il meilleur que GPTQ ?',
            a: 'Souvent un peu, en qualité par bit, mais pas toujours. Les résultats varient selon le modèle, les données de calibration et le noyau ; comparez les deux sur votre tâche avant de figer un déploiement.',
          },
          {
            q: 'Quelle différence entre modèles GGUF et non-GGUF ?',
            a: 'Un modèle non-GGUF est généralement un checkpoint safetensors pour PyTorch/Transformers en FP16/BF16, ou un checkpoint GPTQ/AWQ, et s\'exécute généralement avec un framework GPU. GGUF regroupe un modèle quantifié en un fichier pour les outils basés sur llama.cpp, qui tournent aussi sur CPU.',
          },
          {
            q: 'Quelle différence entre ONNX et GGUF ?',
            a: 'ONNX est un format de graphe de modèle indépendant du matériel, exécuté par ONNX Runtime, utilisé pour déployer sur divers appareils comme les NPU. GGUF est propre à llama.cpp et reste une voie plus simple pour faire tourner des LLM de chat sur un ordinateur personnel.',
          },
          {
            q: 'Puis-je utiliser mon propre modèle GGUF ou AWQ quantifié chez un hébergeur ?',
            a: 'Cela dépend de l\'hébergeur ; consultez sa documentation sur les formats pris en charge avant l\'envoi. L\'auto-hébergement fonctionne toujours : GGUF avec llama.cpp ou Ollama, AWQ ou GPTQ avec vLLM sur un GPU loué.',
          },
          {
            q: 'Quel format offre la latence la plus faible en production ?',
            a: 'Sur GPU NVIDIA, AWQ ou GPTQ servi par vLLM avec noyaux Marlin est la configuration usuelle à faible latence. La latence dépend de la taille de lot et du matériel ; mesurez avec votre propre trafic.',
          },
          {
            q: "Et EXL2, EXL3, MLX et FP8 ?",
            a: "Ce sont d'autres options. EXL2 et EXL3 sont des formats GPU du projet ExLlama ; <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> décrit EXL3 comme fondé sur la méthode QTIP. MLX est le framework d'Apple pour Apple Silicon, et LM Studio y propose des modèles MLX. FP8 est un format 8 bits que le <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">tableau de vLLM</a> indique pour NVIDIA Ada et Hopper ainsi que pour les GPU AMD.",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Qu\'est-ce que la quantification Q4_K_M ?](/fr/prompt-bites/what-is-q4-k-m-quantization) — le niveau de quantification le plus courant de GGUF expliqué',
          '[Q4_K_M vs Q8_0](/fr/prompt-bites/q4-k-m-vs-q8-0) — choisir un niveau de quantification GGUF',
          '[Ollama vs vLLM vs TGI](/fr/prompt-bites/ollama-vs-vllm-vs-tgi) — quel outil de déploiement correspond à quel format',
          '[La quantisation des LLM expliquée (guide complet)](/fr/local-llms/llm-quantization-explained) — l\'analyse complète et détaillée du fonctionnement interne de la quantisation',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-ja.webp',
    title: 'GGUF vs GPTQ vs AWQ: 違い・速度・選び方',
    seoTitle: 'GGUF vs GPTQ vs AWQ 量子化比較',
    metaDescription: 'GGUFはllama.cpp/OllamaでCPUとGPUの両方で動作。GPTQとAWQはvLLM向けのGPU中心の形式です。速度・品質・ツール・コマンドを比較します。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'ローカルまたはサービング用LLM推論の量子化フォーマットを選ぶ開発者',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUFはローカル用途で標準的に使われる量子化フォーマットです</strong> — llama.cppとOllama経由でCPUとGPU両方で動作します。GPTQとAWQは、vLLMのようなサービングフレームワーク向けのGPU中心のフォーマットです。',
    toc: [
      { label: 'ベストピック: ローカル用にGGUF、本番サービング用にAWQ', anchor: '#best-pick' },
      { label: '一目でわかるGGUF vs GPTQ vs AWQ', anchor: '#comparison' },
      { label: "AWQとGPTQの違い", anchor: '#gptq-vs-awq' },
      { label: '各フォーマットの仕組みとメンテナンス状況', anchor: '#formats' },
      { label: '速度と品質はカーネルに左右される', anchor: '#speed' },
      { label: '環境別の選び方', anchor: '#choose' },
      { label: '各フォーマットを動かすコマンド', anchor: '#commands' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'GGUF、GPTQ、AWQのどの量子化を使うべきですか?',
        answer: 'ローカル用途にはOllamaやllama.cpp経由でGGUFを使ってください — 追加要件なしでCPUとGPU両方で動作します。vLLMで本番サービングする場合は、同じビット幅で一般に元の品質に近く保てるため（結果はモデルやカーネルによって異なります）、GPTQよりAWQを使ってください。',
        bullets: [
          'GGUF: llama.cppのネイティブフォーマット — CPU+GPUのハイブリッド推論、OllamaとLM Studioのデフォルト。',
          'GPTQ: GPU中心、キャリブレーションベースのトレーニング後量子化 — 効率的な4ビットサービングの初期標準。',
          'AWQ(Activation-aware Weight Quantization): GPU中心、一般にGPTQよりビットあたりの品質が優れ、vLLMの本番サービングで一般的。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: ローカル用途に正しいデフォルト — llama.cpp/Ollama経由でCPUとGPU両方で動作、CUDA専用要件なし',
          'GPTQ: GPU中心、4ビットサービングの初期標準で、ExLlamaやvLLMで依然サポート',
          'AWQ: GPU中心、一般に同じビット幅でGPTQより品質を保つ — 本番サービングで好まれる',
          'OllamaかLM Studioをローカルで動かしているなら、ほぼ確実にGPTQやAWQではなくGGUFが欲しいもの',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUFはCPUとGPUで動作するllama.cpp向けの単一ファイル量子化モデル形式で、GPTQとAWQはGPU中心の4ビット形式であり、主にvLLMでのサービングに使われます。' },
          { type: 'plain-terms', text: 'わかりやすく言えば、OllamaやLM Studioで自分のPC上でモデルを動かすならGGUF、NVIDIA GPUサーバーからモデルを提供する場合にのみAWQまたはGPTQを選びます。' },
        ],
        title: 'ベストピック: ローカル用にGGUF、本番サービング用にAWQ',
        content: [
          '<strong>GGUFは、Ollama、LM Studio、あるいはllama.cppを直接使ってローカルでモデルを動かすほぼ全ての人にとって正しい量子化フォーマットです — 同じファイルからCPUとGPU両方の推論をサポートし、モデルがVRAMに完全に収まらない場合の部分的なCPUオフロードも含みます。</strong>この柔軟性こそが、GGUFがコンシューマー向けローカルLLMツールの標準フォーマットになった理由です: 強力なGPUがあっても、控えめなGPUでも、GPUが全くなくても機能します。',
          'GPTQは、効率的なGPU推論のために広く採用された最初期の4ビット量子化手法の一つです。キャリブレーションデータセットを使ってトレーニング後量子化中の品質低下を最小化しますが、GPU中心です（一部のライブラリにはCPUカーネルがありますが、一般的な経路ではありません）。公開されている比較では、ビットあたりの品質でAWQなどの新しい手法に並ばれたり上回られたりすることがよくあります。',
          'AWQ(Activation-aware Weight Quantization)は、GPTQに代わるより現代的なGPU中心の選択肢です。すべてを均一に量子化するのではなく、活性化の大きさにとって最も重要な重みを保護することで、AWQは一般に同じビット幅でより多くの品質を保持します。vLLMのような本番サービングスタックでよく選ばれ、そこではGPUでのサービングが既に前提となっています。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '一目でわかるGGUF vs GPTQ vs AWQ',
        content: [
          'Ollama、LM Studio、あるいはllama.cppをローカルで動かしているならGGUFを選んでください — 3つの中でCPUでの利用と部分オフロード向けに作られたフォーマットです（GPTQ/AWQ向けのCPUカーネルは、たとえばGPTQModelに存在しますが、一般的な経路ではありません）。既存のパイプラインやツール(古いExLlamaセットアップなど)がそれを特に想定している場合にのみGPTQを選んでください。本番のGPUサービングスタック(vLLM)にデプロイし、GPU中心のオプションの中で一般にビットあたりの品質が高いものが欲しいならAWQを選んでください。',
          '3つとも同じ元のモデルを低精度で表現しており、フォーマットが決めるのはどのツールがそれを読み込めるか、GPUメモリ不足をどれだけうまく扱うかであって、モデル本来の能力ではありません。',
          "名前のビット数は、ファイルサイズを正確に表すものではありません。<a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">llama.cppの量子化README</a>では、Llama 3.1 8BのQ4_K_Mは重みあたり4.89ビット（4.58 GiB）です。また、<code>--leave-output-tensor</code>を指定しない限り出力層も量子化されます。llm-compressorのAWQとGPTQの例では出力層（<code>lm_head</code>）を量子化しないため、ラベルではなく実際のファイルサイズを比べてください。",
        ],
        columns: ['形式', '動作環境', '一般的なビット数', '主なツール', '向いている用途'],
        rows: [
          { '形式': 'GGUF', '動作環境': 'CPU、GPU、または両方', '一般的なビット数': '2〜8ビット', '主なツール': 'llama.cpp、Ollama、LM Studio', '向いている用途': 'ローカル利用' },
          { '形式': 'GPTQ', '動作環境': 'GPU中心', '一般的なビット数': '4ビット(3〜8)', '主なツール': 'vLLM、ExLlama', '向いている用途': '既存のGPUパイプライン' },
          { '形式': 'AWQ', '動作環境': 'GPU中心', '一般的なビット数': '4ビット', '主なツール': 'vLLM、Transformers', '向いている用途': 'GPUサービング' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQとGPTQは何が違うのか",
        content: [
          "<strong>AWQとGPTQはどちらも重みを4ビットで保存し、キャリブレーションデータを使います。違いは丸め誤差の抑え方です。</strong>GPTQはモデルを層ごとに処理しながら誤差を補正します。AWQは活性化への影響が大きい重みを先にスケーリングしてから丸めます。どちらもllm-compressorで作成できます（<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">GPTQの例</a>、<a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">AWQのレシピ</a>）。GPTQはGPTQModelでも作成できます。",
          "ハードウェアでは、<a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLMの対応表</a>にはっきりした違いがあります。NVIDIAのVolta世代はGPTQを実行できますが、AWQは実行できません。vLLMはモデル自体の設定から量子化方式を読み取るため、下のコマンドの<code>--quantization</code>は省略できます。",
        ],
        columns: ["項目", "GPTQ", "AWQ"],
        rows: [
          { "項目": "方式", "GPTQ": "層ごとに誤差を補正", "AWQ": "重要な重みを先にスケーリング" },
          { "項目": "キャリブレーションデータ", "GPTQ": "必要", "AWQ": "必要" },
          { "項目": "NVIDIA VoltaのvLLM", "GPTQ": "対応", "AWQ": "非対応" },
          { "項目": "Turing〜HopperのvLLM", "GPTQ": "対応", "AWQ": "対応" },
          { "項目": "AMD GPUのvLLM", "GPTQ": "非対応", "AWQ": "非対応" },
          { "項目": "x86 CPUのvLLM", "GPTQ": "対応", "AWQ": "対応" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'GGUF・GPTQ・AWQの仕組みとメンテナンス状況',
        content: [
          '<strong>GGUFは、トークナイザとメタデータを内蔵した単一ファイルのモデル形式で、llama.cpp向けに設計されています。</strong>量子化タイプ(Q4_K_M、Q5_K_M、Q8_0など)はllama.cppの<code>llama-quantize</code>ツールで作成され、同じファイルがCPU、GPU、または両方で動作します。旧GGML形式に代わるものです。',
          '<strong>GPTQは、学習後にモデルを層ごとに量子化し、小さなキャリブレーションデータで丸め誤差を補正します。</strong>得られたチェックポイントは、MarlinやExLlamaなどのカーネルを通じてGPUに読み込まれます。',
          '<strong>AWQ(Activation-aware Weight Quantization)は、活性化にとって最も重要な一部の重みを保護し、</strong>4ビットに丸める前にスケーリングします。均一に丸める場合より、出力が元のモデルに近くなる傾向があります。',
          '自分で量子化する場合は、ツールの状況が重要です。<a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a>プロジェクトは非推奨でメンテナンスが終了しており、<a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLMのドキュメント</a>はAWQ量子化にllm-compressorを案内しています。<a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a>のリポジトリはアーカイブされ、READMEではGPTQModelが推奨されています。Hugging Face上の量子化済みAWQ/GPTQチェックポイントはvLLMで引き続き読み込めますが、新しいパイプラインを組む前に各リポジトリを確認してください。',
          'Hugging Faceの<a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference(TGI)</a>リポジトリはアーカイブされて読み取り専用になっており、READMEにはTGIがメンテナンスモードであること、およびvLLMやSGLangなどのエンジンが記載されています。そのため本記事では、AWQとGPTQのチェックポイントのサービングにはTGIではなくvLLMを挙げています。',
        ],
      },
      speed: {
        id: 'speed',
        title: '速度と品質はフォーマットだけでなくカーネルにも左右される',
        content: [
          '<strong>同じAWQまたはGPTQファイルでも、実行するGPUカーネルによって速度が大きく変わります。</strong>JarvisLabsによるとされるvLLMベンチマークの1件（NVIDIA H200上のQwen2.5-32B）では、デフォルトカーネルのAWQはFP16より遅く、MarlinカーネルのAWQとGPTQは高速だったと報告されています(紹介:<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>)。<a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a>も一致する数値を挙げています。',
          '4ビットでの品質低下は小さいものの測定可能で、モデルやテストによって異なります。Qwen2.5-32Bで公開されているHumanEvalの比較では、AWQが51.8%、FP16が56.1%、GPTQが46.3%でした(<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>)。こうした数値は目安として扱い、自分のモデルとタスクで検証してください。',
          'vLLMはGGUFファイルを読み込めますが、<a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLMのドキュメント</a>ではそのサポートは非常に実験的で最適化が不十分とされています。GGUFにはllama.cpp、Ollama、LM Studioを使ってください。',
          "その後、vLLMのGGUF対応は別パッケージの<a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>に移されました。GGUFファイルを配信する前にインストールしてください。",
        ],
      },
      choose: {
        id: 'choose',
        title: '環境別の選び方',
        items: [
          '<strong>ノートPC、Mac、CPUのみのマシン:</strong>GGUF。3つのうち、OllamaやLM StudioといったCPU寄りのツールが標準で使う形式です。LM StudioはApple SiliconでMLXモデルも提供しています。',
          '<strong>コンシューマー向けGPU1枚、モデルがVRAMに収まる場合:</strong>手軽さならGGUF、ツール(ExLlamaやPythonパイプライン)が求める場合はAWQ/GPTQ。',
          '<strong>モデルがVRAMより大きい場合:</strong>GGUF。レイヤーをシステムRAMにオフロードできます。',
          '<strong>vLLMを使うNVIDIA GPU上の本番API:</strong>Marlinカーネル付きのAWQまたはGPTQ。まずAWQで始め、GPTQをベンチマークで比較します。',
          '<strong>ファインチューニング:</strong>先にフル精度またはアダプタ精度で調整し、その結果を量子化します。',
        ],
      },
      commands: {
        id: 'commands',
        title: '各フォーマットを動かすコマンド',
        content: [
          'フォーマットごとにローダーが異なります。プレースホルダーを自分のモデルに置き換えてください。',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GPTQやAWQモデルをGGUFに変換できますか?',
            a: '一般的には、既に量子化済みの2つのフォーマット間で変換するのではなく、元のフル精度の重みから直接GGUFに変換します — 量子化済みから量子化済みへの変換は精度の低下を複合させます。GPTQ/AWQのチェックポイントしか持っていない場合は、変換元となるモデルのフル精度リリースを探してください。',
          },
          {
            q: 'GPUではGGUFはGPTQやAWQより遅いですか?',
            a: 'モデルがVRAMに完全に収まるGPUでは、よく最適化されたGGUF推論はGPTQ/AWQと競合できます。重要な差が出るのはモデルが完全に収まらない場合です — GGUFはCPUへ優雅にオフロードしますが、GPTQ/AWQは一般にそれができません。',
          },
          {
            q: 'GGUF内ではどのKクオントレベルを使うべきですか?',
            a: 'Q4_K_Mが最も一般的なバランス型のデフォルトです。GGUFのクオントレベル全体でのファイルサイズと品質の完全なトレードオフについては、専用のQ4_K_M vs Q8_0比較を参照してください。',
          },
          {
            q: 'OllamaはGPTQやAWQモデルを直接サポートしていますか?',
            a: 'いいえ — OllamaはGGUFモデルを実行でき（対応するsafetensorsの重みもインポートできます）、GPTQやAWQのチェックポイントを読み込める形式としてはドキュメントに記載していません。GPTQやAWQのチェックポイントを使うには、そのフォーマット向けに設計された別のサービングツール(vLLM、ExLlama)が必要です。',
          },
          {
            q: 'GGUFとは何ですか?',
            a: 'GGUF(GPT-Generated Unified Format)は、llama.cppの単一ファイルモデル形式です。量子化された重み、トークナイザ、メタデータをまとめて格納し、CPU、GPU、または両方で動作します。旧GGML形式に代わるものです。',
          },
          {
            q: 'GPTQとAWQの違いは何ですか?',
            a: 'どちらも学習後に行うGPU中心の4ビット量子化手法です。GPTQはキャリブレーションデータを使って層ごとに丸め誤差を補正し、AWQは活性化にとって重要な重みを丸める前にスケーリングします。実際にはAWQのほうが品質をやや保つことが多いですが、手法と同じくらいGPUカーネルが重要です。',
          },
          {
            q: 'AWQはGPTQより優れていますか?',
            a: 'ビットあたりの品質ではやや優れることが多いですが、常にそうとは限りません。結果はモデル、キャリブレーションデータ、カーネルで変わるため、本番導入を決める前に自分のタスクで両方を比較してください。',
          },
          {
            q: 'GGUFと非GGUFモデルの違いは何ですか?',
            a: '非GGUFモデルは通常、PyTorch/Transformers向けのFP16/BF16のsafetensorsチェックポイント、またはGPTQ/AWQチェックポイントで、通常はGPUフレームワークで実行します。GGUFは量子化モデルを1つのファイルにまとめ、CPUでも動くllama.cppベースのツールで使えます。',
          },
          {
            q: 'ONNXとGGUFの違いは何ですか?',
            a: 'ONNXはONNX Runtimeで実行されるハードウェア非依存のモデルグラフ形式で、NPUなど各種デバイスへの展開に使われます。GGUFはllama.cpp専用で、個人のPCでチャットLLMを動かすより簡単な方法です。',
          },
          {
            q: '自分で量子化したGGUFやAWQモデルをホスティング事業者に持ち込めますか?',
            a: '事業者によって異なるため、アップロード前に対応フォーマットのドキュメントを確認してください。自己ホストなら常に可能です。GGUFはllama.cppやOllama、AWQまたはGPTQはレンタルGPU上のvLLMで動かせます。',
          },
          {
            q: '本番で最も低レイテンシなのはどの形式ですか?',
            a: 'NVIDIA GPUでは、vLLMとMarlinカーネルで提供するAWQまたはGPTQが一般的な低レイテンシ構成です。レイテンシはバッチサイズとハードウェアに依存するため、自分のトラフィックで測定してください。',
          },
          {
            q: "EXL2、EXL3、MLX、FP8はどうですか？",
            a: "これらも選択肢です。EXL2とEXL3はExLlamaプロジェクトのGPU向け形式で、<a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a>はEXL3をQTIPという手法に基づくと説明しています。MLXはApple Silicon向けのAppleのフレームワークで、LM Studioでは同環境でMLXモデルを利用できます。FP8は8ビット形式で、<a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLMの表</a>ではNVIDIAのAdaとHopper、およびAMD GPUが対応とされています。",
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[Q4_K_M量子化とは?](/ja/prompt-bites/what-is-q4-k-m-quantization) — GGUFの最も一般的なクオントレベルの解説',
          '[Q4_K_M vs Q8_0](/ja/prompt-bites/q4-k-m-vs-q8-0) — GGUFのクオントレベルの選び方',
          '[Ollama vs vLLM vs TGI](/ja/prompt-bites/ollama-vs-vllm-vs-tgi) — 各ツールがどのフォーマットと組み合うか',
          '[LLM量子化を徹底解説（完全ガイド）](/ja/local-llms/llm-quantization-explained) — 量子化の仕組みを内部まで掘り下げた完全ガイド',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-ko.webp',
    title: 'GGUF 대 GPTQ 대 AWQ: 차이, 속도, 선택 기준',
    seoTitle: 'GGUF·GPTQ·AWQ 양자화 2026 | Prompt Bites',
    metaDescription: 'GGUF는 llama.cpp/Ollama로 CPU와 GPU에서 실행되고, GPTQ와 AWQ는 vLLM용 GPU 중심 형식입니다. 속도, 품질, 도구, 명령어를 비교합니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '로컬 또는 서빙되는 LLM 추론을 위한 양자화 형식을 선택하는 개발자',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF는 로컬 사용에서 흔히 쓰이는 기본 양자화 형식입니다</strong> — llama.cpp와 Ollama를 통해 CPU와 GPU 모두에서 실행됩니다. GPTQ와 AWQ는 vLLM 같은 서빙 프레임워크를 위한 GPU 중심 형식입니다.',
    toc: [
      { label: '최적의 선택: 로컬 사용에는 GGUF, 프로덕션 서빙에는 AWQ', anchor: '#best-pick' },
      { label: '한눈에 보는 GGUF 대 GPTQ 대 AWQ', anchor: '#comparison' },
      { label: "AWQ와 GPTQ의 차이", anchor: '#gptq-vs-awq' },
      { label: '각 형식의 원리와 유지보수 상태', anchor: '#formats' },
      { label: '속도와 품질은 커널에 좌우된다', anchor: '#speed' },
      { label: '환경별 형식 선택', anchor: '#choose' },
      { label: '각 형식을 실행하는 명령어', anchor: '#commands' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'GGUF, GPTQ, AWQ 중 어떤 양자화를 사용해야 합니까?',
        answer: 'Ollama나 llama.cpp를 통한 로컬 사용에는 GGUF를 사용하십시오 — 추가 요건 없이 CPU와 GPU에서 실행됩니다. vLLM으로 프로덕션에서 서빙한다면 GPTQ보다 AWQ를 사용하십시오. 동일한 비트 폭에서 일반적으로 원본에 더 가까운 품질을 유지하기 때문입니다. 다만 결과는 모델과 커널에 따라 다릅니다.',
        bullets: [
          'GGUF: llama.cpp의 네이티브 형식 — CPU+GPU 하이브리드 추론이며 Ollama와 LM Studio의 기본값입니다.',
          'GPTQ: GPU 중심, 캘리브레이션 기반 사후 훈련 양자화 — 효율적인 4비트 서빙의 초기 표준입니다.',
          'AWQ(활성화 인식 가중치 양자화): GPU 중심으로 일반적으로 GPTQ보다 비트당 품질이 우수하며 vLLM 프로덕션 서빙에서 흔합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: 로컬 사용의 올바른 기본값 — llama.cpp/Ollama를 통해 CPU와 GPU에서 실행되며 CUDA 전용 요건이 없습니다',
          'GPTQ: GPU 중심으로 4비트 서빙의 초기 표준이며 ExLlama와 vLLM에서 여전히 지원됩니다',
          'AWQ: GPU 중심으로 동일한 비트 폭에서 일반적으로 GPTQ보다 품질을 더 잘 유지하며 프로덕션 서빙에 선호됩니다',
          'Ollama나 LM Studio를 로컬로 실행한다면 거의 확실히 GPTQ나 AWQ가 아니라 GGUF가 필요합니다',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF는 CPU와 GPU에서 실행되는 llama.cpp용 단일 파일 양자화 모델 형식이고, GPTQ와 AWQ는 주로 vLLM 서빙에 쓰이는 GPU 중심 4비트 형식입니다.' },
          { type: 'plain-terms', text: '쉽게 말해, Ollama나 LM Studio로 내 컴퓨터에서 모델을 실행한다면 GGUF를, NVIDIA GPU 서버에서 모델을 서빙할 때만 AWQ나 GPTQ를 선택하세요.' },
        ],
        title: '최적의 선택: 로컬 사용에는 GGUF, 프로덕션 서빙에는 AWQ',
        content: [
          '<strong>GGUF는 Ollama, LM Studio, 또는 llama.cpp를 통해 직접 로컬로 모델을 실행하는 거의 모든 사람에게 올바른 양자화 형식입니다 — 동일한 파일에서 CPU와 GPU 추론을 모두 지원하며, 모델이 VRAM에 완전히 맞지 않을 때 부분적인 CPU 오프로드도 포함합니다.</strong> 이러한 유연성이 바로 GGUF가 소비자용 로컬 LLM 도구의 표준 형식이 된 이유입니다. 강력한 GPU가 있든, 적당한 GPU가 있든, 아예 없든 작동합니다.',
          'GPTQ는 효율적인 GPU 추론을 위해 가장 먼저 널리 채택된 4비트 양자화 방법 중 하나였습니다. 캘리브레이션 데이터셋을 사용해 사후 훈련 양자화 중 품질 손실을 최소화하지만, GPU 중심입니다(일부 라이브러리에 CPU 커널이 있지만 일반적인 경로는 아닙니다). 공개된 비교에서는 비트당 품질에서 AWQ 같은 더 새로운 방법과 비슷하거나 그보다 낮은 경우가 많았습니다.',
          'AWQ(활성화 인식 가중치 양자화)는 GPTQ의 더 현대적인 GPU 중심 대안입니다. 모든 것을 균일하게 양자화하는 대신 활성화 크기에 가장 중요한 가중치를 보호함으로써, AWQ는 일반적으로 동일한 비트 폭에서 더 많은 품질을 보존합니다. GPU 서빙이 이미 전제인 vLLM 같은 프로덕션 서빙 스택에서 흔한 선택입니다.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '한눈에 보는 GGUF 대 GPTQ 대 AWQ',
        content: [
          'Ollama, LM Studio, 또는 llama.cpp를 로컬로 실행한다면 GGUF를 선택하십시오 — 세 형식 중 CPU 사용과 부분 오프로드를 염두에 두고 만들어진 형식입니다(GPTQ/AWQ용 CPU 커널은 예를 들어 GPTQModel에 있지만 일반적인 경로는 아닙니다). 특별히 이를 기대하는 기존 파이프라인이나 도구(구형 ExLlama 설정 같은)로 작업하는 경우에만 GPTQ를 선택하십시오. 프로덕션 GPU 서빙 스택(vLLM)에 배포하며 GPU 중심 옵션 중 일반적으로 비트당 품질이 더 높은 쪽을 원한다면 AWQ를 선택하십시오.',
          '세 형식 모두 동일한 기본 모델을 감소된 정밀도로 나타냅니다 — 형식이 결정하는 것은 어떤 도구가 이를 로드할 수 있는지와 GPU 메모리 부족을 얼마나 우아하게 처리하는지이지, 모델의 근본적인 성능이 아닙니다.',
          "이름의 비트 수가 정확한 파일 크기를 뜻하지는 않습니다. <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">llama.cpp 양자화 README</a>에 따르면 Llama 3.1 8B의 Q4_K_M은 가중치당 4.89비트(4.58 GiB)이며, <code>--leave-output-tensor</code>를 지정하지 않으면 출력 레이어도 양자화됩니다. llm-compressor의 AWQ·GPTQ 예제는 이 출력 레이어(<code>lm_head</code>)를 양자화하지 않으므로, 표기 대신 실제 파일 크기를 비교하시기 바랍니다.",
        ],
        columns: ['형식', '실행 환경', '일반 비트', '주요 도구', '적합한 용도'],
        rows: [
          { '형식': 'GGUF', '실행 환경': 'CPU, GPU 또는 둘 다', '일반 비트': '2–8비트', '주요 도구': 'llama.cpp, Ollama, LM Studio', '적합한 용도': '로컬 사용' },
          { '형식': 'GPTQ', '실행 환경': '주로 GPU', '일반 비트': '4비트(3–8)', '주요 도구': 'vLLM, ExLlama', '적합한 용도': '기존 GPU 파이프라인' },
          { '형식': 'AWQ', '실행 환경': '주로 GPU', '일반 비트': '4비트', '주요 도구': 'vLLM, Transformers', '적합한 용도': 'GPU 서빙' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ와 GPTQ는 실제로 무엇이 다른가",
        content: [
          "<strong>AWQ와 GPTQ는 모두 가중치를 4비트로 저장하고 보정(calibration) 데이터를 사용합니다. 차이는 반올림 오차를 줄이는 방식에 있습니다.</strong> GPTQ는 모델을 레이어별로 처리하면서 오차를 보정합니다. AWQ는 활성화에 가장 중요한 가중치를 먼저 스케일링한 다음 반올림합니다. 두 형식 모두 llm-compressor로 만들 수 있습니다(<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">GPTQ 예제</a>, <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">AWQ 레시피</a>). GPTQ는 GPTQModel로도 만들 수 있습니다.",
          "하드웨어 측면에서는 <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM 호환성 표</a>에 분명한 차이가 있습니다. NVIDIA Volta 카드는 GPTQ를 실행할 수 있지만 AWQ는 실행할 수 없습니다. vLLM은 모델 자체 설정에서 양자화 방식을 읽으므로 아래 명령의 <code>--quantization</code> 옵션은 생략할 수 있습니다.",
        ],
        columns: ["항목", "GPTQ", "AWQ"],
        rows: [
          { "항목": "방식", "GPTQ": "레이어별 오차 보정", "AWQ": "중요 가중치를 먼저 스케일링" },
          { "항목": "보정 데이터", "GPTQ": "필요", "AWQ": "필요" },
          { "항목": "NVIDIA Volta의 vLLM", "GPTQ": "지원", "AWQ": "미지원" },
          { "항목": "Turing~Hopper의 vLLM", "GPTQ": "지원", "AWQ": "지원" },
          { "항목": "AMD GPU의 vLLM", "GPTQ": "미지원", "AWQ": "미지원" },
          { "항목": "x86 CPU의 vLLM", "GPTQ": "지원", "AWQ": "지원" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'GGUF, GPTQ, AWQ의 원리와 유지보수 상태',
        content: [
          '<strong>GGUF는 토크나이저와 메타데이터를 내장한 단일 파일 모델 형식으로, llama.cpp용으로 설계되었습니다.</strong> 양자화 유형(Q4_K_M, Q5_K_M, Q8_0 등)은 llama.cpp의 <code>llama-quantize</code> 도구로 만들며, 같은 파일이 CPU, GPU 또는 둘 다에서 실행됩니다. 이전의 GGML 형식을 대체했습니다.',
          '<strong>GPTQ는 학습 후 모델을 레이어별로 양자화하며, 작은 보정 데이터셋으로 반올림 오차를 보정합니다.</strong> 결과 체크포인트는 Marlin이나 ExLlama 같은 커널을 통해 GPU에 로드됩니다.',
          '<strong>AWQ(Activation-aware Weight Quantization)는 활성화에 가장 중요한 소수의 가중치를 보호하여,</strong> 4비트로 반올림하기 전에 이를 스케일링합니다. 균일하게 반올림할 때보다 출력이 원본 모델에 더 가깝게 유지되는 경향이 있습니다.',
          '직접 양자화한다면 도구의 유지보수 상태가 중요합니다. <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> 프로젝트는 지원 중단되어 더 이상 유지보수되지 않으며, <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM 문서</a>는 AWQ 양자화에 llm-compressor를 안내합니다. <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> 저장소는 아카이브되었고 README는 GPTQModel을 권장합니다. Hugging Face의 양자화된 AWQ/GPTQ 체크포인트는 vLLM에서 계속 로드되지만, 새 파이프라인을 만들기 전에 각 저장소를 확인하세요.',
          'Hugging Face의 <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference(TGI)</a> 저장소는 보관(archived)되어 읽기 전용이며, README에는 TGI가 유지보수 모드이고 vLLM, SGLang 같은 엔진을 안내한다고 명시되어 있습니다. 따라서 이 글은 AWQ와 GPTQ 체크포인트를 서빙할 때 TGI 대신 vLLM을 제시합니다.',
        ],
      },
      speed: {
        id: 'speed',
        title: '속도와 품질은 형식뿐 아니라 커널에도 좌우된다',
        content: [
          '<strong>같은 AWQ나 GPTQ 파일도 실행하는 GPU 커널에 따라 속도가 크게 달라질 수 있습니다.</strong> JarvisLabs의 것으로 알려진 vLLM 벤치마크 한 건(NVIDIA H200의 Qwen2.5-32B)에 따르면 기본 커널의 AWQ는 FP16보다 느렸고, Marlin 커널을 쓴 AWQ와 GPTQ는 더 빨랐다고 합니다(인용 출처: <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a>도 일치하는 수치를 제시합니다.',
          '4비트에서의 품질 손실은 작지만 측정 가능하며, 모델과 테스트에 따라 다릅니다. Qwen2.5-32B에 대한 공개된 HumanEval 비교에서는 AWQ가 51.8%, FP16이 56.1%, GPTQ가 46.3%였습니다(<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). 이런 수치는 참고용으로만 보고, 자신의 모델과 작업으로 테스트하세요.',
          'vLLM은 GGUF 파일을 로드할 수 있지만, <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM 문서</a>는 그 지원을 매우 실험적이며 최적화가 덜 되어 있다고 설명합니다. GGUF에는 llama.cpp, Ollama, LM Studio를 사용하세요.',
          "이후 vLLM은 GGUF 지원을 별도 패키지인 <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>으로 옮겼습니다. GGUF 파일을 서빙하기 전에 이 플러그인을 설치해야 합니다.",
        ],
      },
      choose: {
        id: 'choose',
        title: '환경별 형식 선택',
        items: [
          '<strong>노트북, Mac, CPU 전용 머신:</strong> GGUF. 세 가지 중 Ollama와 LM Studio 같은 CPU 중심 도구가 기본으로 사용하는 형식입니다. LM Studio는 Apple Silicon에서 MLX 모델도 제공합니다.',
          '<strong>소비자용 GPU 한 장, 모델이 VRAM에 들어가는 경우:</strong> 간편함을 원하면 GGUF, 도구(ExLlama, Python 파이프라인)가 요구하면 AWQ/GPTQ.',
          '<strong>모델이 VRAM보다 큰 경우:</strong> GGUF. 레이어를 시스템 RAM으로 오프로드할 수 있습니다.',
          '<strong>vLLM을 쓰는 NVIDIA GPU 프로덕션 API:</strong> Marlin 커널을 쓰는 AWQ 또는 GPTQ. AWQ로 시작하고 GPTQ는 벤치마크로 비교하세요.',
          '<strong>파인튜닝:</strong> 먼저 전체 정밀도 또는 어댑터 정밀도로 튜닝한 뒤 결과를 양자화하세요.',
        ],
      },
      commands: {
        id: 'commands',
        title: '각 형식을 실행하는 명령어',
        content: [
          '형식마다 로더가 다릅니다. 자리 표시자를 자신의 모델로 바꾸세요.',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'GPTQ나 AWQ 모델을 GGUF로 변환할 수 있습니까?',
            a: '일반적으로는 이미 양자화된 두 형식 사이를 변환하기보다 원본 전체 정밀도 가중치에서 GGUF로 직접 변환합니다 — 양자화된 것에서 양자화된 것으로 가는 것은 정밀도 손실을 누적시킵니다. GPTQ/AWQ 체크포인트만 있다면 대신 변환할 원본 모델의 전체 정밀도 릴리스를 찾으십시오.',
          },
          {
            q: 'GPU에서 GGUF는 GPTQ나 AWQ보다 느립니까?',
            a: '모델이 VRAM에 완전히 맞는 GPU에서는 잘 최적화된 GGUF 추론이 GPTQ/AWQ와 경쟁력이 있습니다. 중요한 격차는 모델이 완전히 맞지 않을 때입니다 — GGUF는 CPU로 우아하게 오프로드하지만 GPTQ/AWQ는 일반적으로 그럴 수 없습니다.',
          },
          {
            q: 'GGUF 내에서 어떤 K-quant 수준을 사용해야 합니까?',
            a: 'Q4_K_M이 가장 흔한 균형 잡힌 기본값입니다. GGUF의 양자화 수준 전반에 걸친 파일 크기와 품질의 전체 트레이드오프는 전용 Q4_K_M 대 Q8_0 비교를 참고하십시오.',
          },
          {
            q: 'Ollama는 GPTQ나 AWQ 모델을 직접 지원합니까?',
            a: '아닙니다 — Ollama는 GGUF 모델을 실행하며(지원되는 safetensors 가중치는 가져올 수 있습니다), 문서에서 GPTQ나 AWQ 체크포인트를 불러올 수 있는 형식으로 명시하지 않습니다. GPTQ나 AWQ 체크포인트를 사용하려면 해당 형식을 위해 설계된 다른 서빙 도구(vLLM 또는 ExLlama)가 필요합니다.',
          },
          {
            q: 'GGUF란 무엇인가요?',
            a: 'GGUF(GPT-Generated Unified Format)는 llama.cpp의 단일 파일 모델 형식입니다. 양자화된 가중치, 토크나이저, 메타데이터를 함께 저장하며 CPU, GPU 또는 둘 다에서 실행됩니다. 이전의 GGML 형식을 대체했습니다.',
          },
          {
            q: 'GPTQ와 AWQ의 차이는 무엇인가요?',
            a: '둘 다 학습 후 적용하는 GPU 중심 4비트 양자화 방법입니다. GPTQ는 보정 데이터로 레이어별 반올림 오차를 보정하고, AWQ는 활성화에 중요한 가중치를 반올림 전에 스케일링합니다. 실제로는 AWQ가 품질을 조금 더 유지하는 경우가 많지만, 방법만큼 GPU 커널도 중요합니다.',
          },
          {
            q: 'AWQ가 GPTQ보다 더 좋은가요?',
            a: '비트당 품질에서는 약간 나은 경우가 많지만 항상 그런 것은 아닙니다. 결과는 모델, 보정 데이터, 커널에 따라 달라지므로 프로덕션 배포를 확정하기 전에 자신의 작업으로 둘을 비교하세요.',
          },
          {
            q: 'GGUF 모델과 비 GGUF 모델의 차이는 무엇인가요?',
            a: '비 GGUF 모델은 보통 PyTorch/Transformers용 FP16/BF16 safetensors 체크포인트이거나 GPTQ/AWQ 체크포인트이며, 보통 GPU 프레임워크로 실행합니다. GGUF는 양자화된 모델을 하나의 파일로 묶어 CPU에서도 실행되는 llama.cpp 기반 도구에서 사용합니다.',
          },
          {
            q: 'ONNX와 GGUF의 차이는 무엇인가요?',
            a: 'ONNX는 ONNX Runtime이 실행하는 하드웨어 중립적 모델 그래프 형식으로, NPU 같은 다양한 기기에 배포할 때 쓰입니다. GGUF는 llama.cpp 전용이며 개인 컴퓨터에서 채팅 LLM을 실행하는 더 간단한 방법입니다.',
          },
          {
            q: '직접 양자화한 GGUF 또는 AWQ 모델을 호스팅 제공업체에 가져갈 수 있나요?',
            a: '제공업체에 따라 다르므로 업로드 전에 지원 형식 문서를 확인하세요. 자체 호스팅은 항상 가능합니다. GGUF는 llama.cpp나 Ollama로, AWQ 또는 GPTQ는 임대한 GPU에서 vLLM으로 실행하면 됩니다.',
          },
          {
            q: '프로덕션에서 지연 시간이 가장 낮은 형식은 무엇인가요?',
            a: 'NVIDIA GPU에서는 vLLM과 Marlin 커널로 서빙하는 AWQ 또는 GPTQ가 일반적인 저지연 구성입니다. 지연 시간은 배치 크기와 하드웨어에 따라 달라지므로 자신의 트래픽으로 측정하세요.',
          },
          {
            q: "EXL2, EXL3, MLX, FP8은 어떻습니까?",
            a: "이들도 선택지입니다. EXL2와 EXL3는 ExLlama 프로젝트의 GPU용 형식이며, <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a>는 EXL3가 QTIP 방식에 기반한다고 설명합니다. MLX는 Apple Silicon을 위한 Apple의 프레임워크이고, LM Studio는 해당 환경에서 MLX 모델을 제공합니다. FP8은 8비트 형식으로, <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM 표</a>에는 NVIDIA Ada와 Hopper, AMD GPU가 지원 대상으로 올라 있습니다.",
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[Q4_K_M 양자화란 무엇인가?](/ko/prompt-bites/what-is-q4-k-m-quantization) — GGUF의 가장 흔한 양자화 수준 설명',
          '[Q4_K_M 대 Q8_0](/ko/prompt-bites/q4-k-m-vs-q8-0) — GGUF 양자화 수준 선택하기',
          '[Ollama 대 vLLM 대 TGI](/ko/prompt-bites/ollama-vs-vllm-vs-tgi) — 각 도구가 어떤 형식과 짝을 이루는지',
          '[LLM 양자화 완전 해설(전체 가이드)](/ko/local-llms/llm-quantization-explained) — 양자화가 내부적으로 어떻게 작동하는지에 대한 완전한 심층 분석',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-pt.webp',
    title: 'GGUF vs GPTQ vs AWQ: diferenças, velocidade e qual usar',
    seoTitle: 'GGUF vs GPTQ vs AWQ Quantização 2026',
    metaDescription: 'GGUF roda em CPU e GPU via llama.cpp/Ollama; GPTQ e AWQ são formatos voltados a GPU para vLLM. Compare velocidade, qualidade, ferramentas e comandos.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores escolhendo um formato de quantização para inferência local ou servida de LLM',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>O GGUF é o formato padrão habitual para uso local</strong> — roda em CPU e GPU com llama.cpp e Ollama. GPTQ e AWQ são formatos voltados a GPU para produção com o vLLM.',
    toc: [
      { label: 'Melhor Escolha: GGUF para Uso Local, AWQ para Servir em Produção', anchor: '#best-pick' },
      { label: 'GGUF vs GPTQ vs AWQ em Resumo', anchor: '#comparison' },
      { label: "AWQ vs GPTQ: o que realmente muda", anchor: '#gptq-vs-awq' },
      { label: 'Como cada formato funciona e quem o mantém', anchor: '#formats' },
      { label: 'Velocidade e qualidade dependem do kernel', anchor: '#speed' },
      { label: 'Qual formato escolher para o seu setup', anchor: '#choose' },
      { label: 'Comandos para executar cada formato', anchor: '#commands' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'Leitura Relacionada', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Devo usar quantização GGUF, GPTQ ou AWQ?',
        answer: 'Use GGUF para uso local via Ollama ou llama.cpp — ele roda em CPU e GPU sem requisitos extras. Use AWQ em vez de GPTQ se for servir em produção com vLLM, já que em geral mantém a qualidade mais próxima da original na mesma largura de bits, embora os resultados variem conforme o modelo e o kernel.',
        bullets: [
          'GGUF: o formato nativo do llama.cpp — inferência híbrida CPU+GPU, o padrão para Ollama e LM Studio.',
          'GPTQ: voltado a GPU, quantização pós-treinamento baseada em calibração — um padrão inicial para servir eficiente em 4 bits.',
          'AWQ (Quantização de Peso Consciente da Ativação): voltado a GPU, geralmente melhor qualidade-por-bit que o GPTQ, comum em servir em produção com vLLM.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF: o padrão certo para uso local — roda em CPU e GPU via llama.cpp/Ollama, sem requisito exclusivo de CUDA',
          'GPTQ: voltado a GPU, um padrão inicial para servir em 4 bits, ainda suportado pelo ExLlama e pelo vLLM',
          'AWQ: voltado a GPU, geralmente mantém a qualidade melhor que o GPTQ na mesma largura de bits — preferido para servir em produção',
          'Se você está rodando Ollama ou LM Studio localmente, quase certamente quer GGUF, não GPTQ ou AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF é um formato de modelo quantizado em arquivo único para o llama.cpp que roda em CPU e GPU, enquanto GPTQ e AWQ são formatos de 4 bits voltados a GPU, usados principalmente para servir modelos com vLLM.' },
          { type: 'plain-terms', text: 'Em termos simples: escolha GGUF se você roda modelos no próprio computador com Ollama ou LM Studio, e AWQ ou GPTQ apenas se serve um modelo a partir de um servidor com GPU NVIDIA.' },
        ],
        title: 'Melhor Escolha: GGUF para Uso Local, AWQ para Servir em Produção',
        content: [
          '<strong>O GGUF é o formato de quantização certo para praticamente qualquer pessoa rodando modelos localmente via Ollama, LM Studio ou llama.cpp diretamente — ele suporta inferência tanto em CPU quanto em GPU a partir do mesmo arquivo, incluindo offload parcial de CPU quando um modelo não cabe totalmente na VRAM.</strong> Essa flexibilidade é exatamente por que o GGUF se tornou o formato padrão para ferramentas de LLM local de consumo: funciona seja qual for a GPU que você tenha, potente, modesta ou nenhuma.',
          'O GPTQ foi um dos primeiros métodos de quantização em 4 bits amplamente adotados para inferência eficiente em GPU. Ele usa um conjunto de dados de calibração para minimizar perda de qualidade durante a quantização pós-treinamento, mas é voltado a GPU (existem kernels de CPU em algumas bibliotecas, mas não são o caminho comum) e, em comparações publicadas, muitas vezes foi igualado ou superado em qualidade por bit por métodos mais novos, como o AWQ.',
          'O AWQ (Quantização de Peso Consciente da Ativação) é a alternativa mais moderna ao GPTQ, voltada a GPU. Ao proteger os pesos que mais importam para a magnitude da ativação em vez de quantizar tudo uniformemente, o AWQ geralmente preserva mais qualidade na mesma largura de bits. É uma escolha comum para pilhas de servir em produção como o vLLM e, onde servir em GPU já é dado.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF vs GPTQ vs AWQ em Resumo',
        content: [
          'Escolha GGUF se você está rodando Ollama, LM Studio ou llama.cpp localmente — é o formato dos três pensado para CPU e offload parcial (existem kernels de CPU para GPTQ/AWQ, por exemplo no GPTQModel, mas não são o caminho comum). Escolha GPTQ apenas se você estiver trabalhando com um pipeline ou ferramenta existente (como configurações antigas do ExLlama) que especificamente o exige. Escolha AWQ se você está implantando em uma pilha de servir em produção com GPU (vLLM) e quer, em geral, mais qualidade por bit entre as opções voltadas a GPU.',
          'Os três representam o mesmo modelo subjacente em precisão reduzida — o formato determina quais ferramentas conseguem carregá-lo e quão graciosamente ele lida com déficits de memória de GPU, não a capacidade subjacente do modelo.',
          "O número de bits no nome não indica o tamanho exato do arquivo. O <a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">README de quantização do llama.cpp</a> informa para o Llama 3.1 8B em Q4_K_M 4,89 bits por peso (4,58 GiB), e a camada de saída também é quantizada, a menos que você passe <code>--leave-output-tensor</code>. Os exemplos de AWQ e GPTQ do llm-compressor deixam essa camada (<code>lm_head</code>) sem quantização, portanto compare os tamanhos reais, não os rótulos.",
        ],
        columns: ['Formato', 'Roda em', 'Bits típicos', 'Ferramentas', 'Ideal para'],
        rows: [
          { 'Formato': 'GGUF', 'Roda em': 'CPU, GPU ou ambos', 'Bits típicos': '2–8 bits', 'Ferramentas': 'llama.cpp, Ollama, LM Studio', 'Ideal para': 'Uso local' },
          { 'Formato': 'GPTQ', 'Roda em': 'Principalmente GPU', 'Bits típicos': '4 bits (3–8)', 'Ferramentas': 'vLLM, ExLlama', 'Ideal para': 'Pipelines GPU existentes' },
          { 'Formato': 'AWQ', 'Roda em': 'Principalmente GPU', 'Bits típicos': '4 bits', 'Ferramentas': 'vLLM, Transformers', 'Ideal para': 'Serving em GPU' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ vs GPTQ: o que realmente muda",
        content: [
          "<strong>AWQ e GPTQ armazenam os pesos em 4 bits e ambos usam dados de calibração; a diferença está em como limitam o erro de arredondamento.</strong> O GPTQ percorre o modelo camada por camada e compensa o erro ao longo do caminho. O AWQ primeiro reescala os pesos mais importantes para as ativações e depois arredonda. Você pode criar qualquer um dos dois com o llm-compressor (<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">exemplo de GPTQ</a>, <a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">receita de AWQ</a>); o GPTQModel é outro caminho para GPTQ.",
          "Em hardware, a <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">tabela de compatibilidade do vLLM</a> mostra uma diferença clara: placas NVIDIA Volta executam GPTQ, mas não AWQ. O vLLM lê o método na configuração do próprio modelo, então a opção <code>--quantization</code> nos comandos abaixo é opcional.",
        ],
        columns: ["Critério", "GPTQ", "AWQ"],
        rows: [
          { "Critério": "Método", "GPTQ": "Compensa o erro por camada", "AWQ": "Reescala antes os pesos-chave" },
          { "Critério": "Dados de calibração", "GPTQ": "Sim", "AWQ": "Sim" },
          { "Critério": "vLLM em NVIDIA Volta", "GPTQ": "Compatível", "AWQ": "Não compatível" },
          { "Critério": "vLLM de Turing a Hopper", "GPTQ": "Compatível", "AWQ": "Compatível" },
          { "Critério": "vLLM em GPUs AMD", "GPTQ": "Não compatível", "AWQ": "Não compatível" },
          { "Critério": "vLLM em CPUs x86", "GPTQ": "Compatível", "AWQ": "Compatível" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'Como GGUF, GPTQ e AWQ funcionam e quem os mantém',
        content: [
          '<strong>GGUF é um formato de modelo em arquivo único, com tokenizador e metadados embutidos, projetado para o llama.cpp.</strong> Seus tipos de quantização (Q4_K_M, Q5_K_M, Q8_0 e outros) são gerados pela ferramenta <code>llama-quantize</code> do llama.cpp, e o mesmo arquivo roda em CPU, GPU ou ambos. Ele substituiu o antigo formato GGML.',
          '<strong>GPTQ quantiza um modelo camada por camada após o treinamento, usando um pequeno conjunto de calibração para compensar o erro de arredondamento.</strong> O checkpoint é carregado na GPU por kernels como Marlin ou ExLlama.',
          '<strong>AWQ (Activation-aware Weight Quantization) protege a pequena parcela dos pesos mais importantes para as ativações</strong> escalando-os antes de arredondar para 4 bits. Assim, as saídas costumam ficar mais próximas do modelo original do que com arredondamento uniforme.',
          'O status das ferramentas importa se você mesmo quantiza. O projeto <a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> está obsoleto e sem manutenção, e a <a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">documentação do vLLM</a> indica o llm-compressor para quantização AWQ. O repositório do <a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> está arquivado e seu README recomenda o GPTQModel. Checkpoints AWQ e GPTQ já quantizados no Hugging Face continuam carregando no vLLM; verifique cada repositório antes de montar um novo pipeline sobre ele.',
          'O repositório da Hugging Face <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference (TGI)</a> está arquivado e somente leitura; o README informa que o TGI está em modo de manutenção e indica motores como vLLM e SGLang. Por isso, este artigo cita o vLLM, e não o TGI, para servir checkpoints AWQ e GPTQ.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Velocidade e qualidade dependem do kernel, não só do formato',
        content: [
          '<strong>O mesmo arquivo AWQ ou GPTQ pode ser bem mais lento ou mais rápido conforme o kernel de GPU que o executa.</strong> Um benchmark de vLLM atribuído à JarvisLabs (Qwen2.5-32B em uma NVIDIA H200) relata que o AWQ com o kernel padrão roda mais devagar que FP16, e que AWQ e GPTQ com o kernel Marlin rodam mais rápido (conforme relatado pela <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>); a <a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> cita números coincidentes.',
          'A perda de qualidade em 4 bits é pequena, mas mensurável, e varia conforme o modelo e o teste. Uma comparação HumanEval publicada com Qwen2.5-32B deu 51,8% para AWQ contra 56,1% do FP16, e 46,3% para GPTQ (<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>). Trate esses números como indicativos e teste com seu modelo e sua tarefa.',
          'O vLLM consegue carregar arquivos GGUF, mas a <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">documentação do vLLM</a> descreve esse suporte como altamente experimental e pouco otimizado. Para GGUF, use llama.cpp, Ollama ou LM Studio.',
          "Desde então, o vLLM moveu o suporte a GGUF para um pacote separado, o <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>, que você instala antes de servir um arquivo GGUF.",
        ],
      },
      choose: {
        id: 'choose',
        title: 'Qual formato escolher para o seu setup',
        items: [
          '<strong>Notebook, Mac ou máquina só com CPU:</strong> GGUF. É o formato dos três que as ferramentas voltadas a CPU, como Ollama e LM Studio, usam por padrão; o LM Studio também oferece modelos MLX no Apple Silicon.',
          '<strong>Uma GPU de consumo, modelo cabe na VRAM:</strong> GGUF pela simplicidade, ou AWQ/GPTQ se suas ferramentas (ExLlama, um pipeline Python) os esperam.',
          '<strong>Modelo maior que a sua VRAM:</strong> GGUF, pois camadas podem ser descarregadas para a RAM do sistema.',
          '<strong>API de produção em GPUs NVIDIA com vLLM:</strong> AWQ ou GPTQ com kernels Marlin. Comece com AWQ e compare o GPTQ em um benchmark.',
          '<strong>Fine-tuning:</strong> ajuste primeiro em precisão total ou de adaptador e quantize o resultado depois.',
        ],
      },
      commands: {
        id: 'commands',
        title: 'Comandos para executar cada formato',
        content: [
          'Cada formato tem seu próprio carregador. Substitua os marcadores pelo seu modelo:',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'Posso converter um modelo GPTQ ou AWQ para GGUF?',
            a: 'Geralmente você converte a partir dos pesos originais em precisão total para GGUF diretamente, em vez de converter entre dois formatos já quantizados — ir de quantizado para quantizado composta a perda de precisão. Se você só tem um checkpoint GPTQ/AWQ, procure o lançamento em precisão total do modelo original para converter a partir dele.',
          },
          {
            q: 'O GGUF é mais lento que o GPTQ ou AWQ em uma GPU?',
            a: 'Em uma GPU onde o modelo cabe totalmente na VRAM, uma inferência GGUF bem otimizada é competitiva com GPTQ/AWQ. A diferença que importa é quando um modelo não cabe totalmente — o GGUF faz offload gracioso para CPU, enquanto GPTQ/AWQ geralmente não conseguem.',
          },
          {
            q: 'Qual nível K-quant devo usar dentro do GGUF?',
            a: 'O Q4_K_M é o padrão equilibrado mais comum. Veja a comparação dedicada Q4_K_M vs Q8_0 para a troca completa entre tamanho de arquivo e qualidade nos níveis de quantização do GGUF.',
          },
          {
            q: 'O Ollama suporta modelos GPTQ ou AWQ diretamente?',
            a: 'Não — o Ollama executa modelos GGUF (e pode importar pesos safetensors compatíveis), mas sua documentação não lista checkpoints GPTQ ou AWQ entre os formatos que ele carrega. Para usar um checkpoint GPTQ ou AWQ, você precisa de uma ferramenta de serviço diferente (vLLM ou ExLlama) projetada para esse formato.',
          },
          {
            q: 'O que é GGUF?',
            a: 'GGUF é o formato de modelo em arquivo único do llama.cpp. Guarda pesos quantizados, tokenizador e metadados juntos e roda em CPU, GPU ou ambos. Substituiu o antigo formato GGML.',
          },
          {
            q: 'Qual a diferença entre GPTQ e AWQ?',
            a: 'Ambos são métodos de 4 bits pós-treinamento voltados a GPU. O GPTQ compensa o erro de arredondamento camada por camada com dados de calibração; o AWQ escala os pesos mais importantes para as ativações antes de arredondar. Na prática o AWQ costuma manter um pouco mais de qualidade, mas o kernel de GPU importa tanto quanto o método.',
          },
          {
            q: 'AWQ é melhor que GPTQ?',
            a: 'Muitas vezes um pouco, em qualidade por bit, mas nem sempre. Os resultados variam com o modelo, os dados de calibração e o kernel; compare os dois na sua tarefa antes de fixar uma implantação.',
          },
          {
            q: 'Qual a diferença entre modelos GGUF e não GGUF?',
            a: 'Um modelo não GGUF costuma ser um checkpoint safetensors para PyTorch/Transformers em FP16/BF16, ou um checkpoint GPTQ/AWQ, e costuma ser executado com um framework de GPU. O GGUF empacota um modelo quantizado em um arquivo para ferramentas baseadas no llama.cpp, que também rodam em CPU.',
          },
          {
            q: 'Qual a diferença entre ONNX e GGUF?',
            a: 'ONNX é um formato de grafo de modelo neutro em relação ao hardware, executado pelo ONNX Runtime e usado para implantar em dispositivos como NPUs. O GGUF é específico do llama.cpp e é um caminho mais simples para rodar LLMs de chat em um computador pessoal.',
          },
          {
            q: 'Posso levar meu próprio modelo GGUF ou AWQ quantizado a um provedor hospedado?',
            a: 'Depende do provedor; consulte a documentação sobre formatos aceitos antes de enviar. A hospedagem própria sempre funciona: GGUF com llama.cpp ou Ollama, AWQ ou GPTQ com vLLM em uma GPU alugada.',
          },
          {
            q: 'Qual formato tem a menor latência em produção?',
            a: 'Em GPUs NVIDIA, AWQ ou GPTQ servidos pelo vLLM com kernels Marlin é a configuração usual de baixa latência. A latência depende do tamanho do lote e do hardware; meça com o seu próprio tráfego.',
          },
          {
            q: "E quanto a EXL2, EXL3, MLX e FP8?",
            a: "São outras opções. EXL2 e EXL3 são formatos para GPU do projeto ExLlama; o <a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> descreve o EXL3 como baseado no método QTIP. MLX é o framework da Apple para Apple Silicon, e o LM Studio oferece modelos MLX nessa plataforma. FP8 é um formato de 8 bits que a <a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">tabela do vLLM</a> lista para NVIDIA Ada e Hopper e para GPUs AMD.",
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura Relacionada',
        items: [
          '[O Que É a Quantização Q4_K_M?](/pt/prompt-bites/what-is-q4-k-m-quantization) — o nível de quantização mais comum do GGUF explicado',
          '[Q4_K_M vs Q8_0](/pt/prompt-bites/q4-k-m-vs-q8-0) — escolhendo um nível de quantização GGUF',
          '[Ollama vs vLLM vs TGI](/pt/prompt-bites/ollama-vs-vllm-vs-tgi) — qual ferramenta de servir combina com qual formato',
          '[Quantização de LLM explicada (guia completo)](/pt/local-llms/llm-quantization-explained) — o mergulho completo em como a quantização funciona por dentro',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Quantization & VRAM',
    heroImage: '/images/gguf-vs-gptq-vs-awq-overview-hero-zh.webp',
    title: 'GGUF 对比 GPTQ 对比 AWQ：差异、速度与选择',
    seoTitle: 'GGUF vs GPTQ vs AWQ 量化对比',
    metaDescription: 'GGUF 通过 llama.cpp/Ollama 在 CPU 和 GPU 上运行；GPTQ 和 AWQ 是面向 vLLM、以 GPU 为主的格式。对比速度、质量、工具与命令。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-19',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: '为本地或托管 LLM 推理选择量化格式的开发者',
    siblingBites: ['what-is-q4-k-m-quantization', 'ollama-vs-vllm-vs-tgi', 'llama-cpp-gguf-conversion-guide'],
    is_living_page: false,
    leadAnswerBlock: '<strong>GGUF 是本地使用中常见的默认量化格式</strong>——它通过 llama.cpp 和 Ollama 在 CPU 和 GPU 上都能运行。GPTQ 和 AWQ 是为 vLLM 等服务框架打造的以 GPU 为主的格式。',
    toc: [
      { label: '最佳选择：本地使用选 GGUF，生产服务选 AWQ', anchor: '#best-pick' },
      { label: 'GGUF 对比 GPTQ 对比 AWQ 一览', anchor: '#comparison' },
      { label: "AWQ 与 GPTQ 的区别", anchor: '#gptq-vs-awq' },
      { label: '各格式的原理与维护状态', anchor: '#formats' },
      { label: '速度和质量取决于内核', anchor: '#speed' },
      { label: '根据你的环境选择格式', anchor: '#choose' },
      { label: '运行各格式的命令', anchor: '#commands' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: '应该使用 GGUF、GPTQ 还是 AWQ 量化？',
        answer: '本地使用通过 Ollama 或 llama.cpp 选择 GGUF——它在 CPU 和 GPU 上运行，无需额外要求。如果用 vLLM 进行生产服务部署，选择 AWQ 而非 GPTQ，因为它在相同位宽下通常能让质量更接近原模型，但结果因模型和内核而异。',
        bullets: [
          'GGUF：llama.cpp 的原生格式——CPU+GPU 混合推理，是 Ollama 和 LM Studio 的默认格式。',
          'GPTQ：以 GPU 为主、基于校准的训练后量化——高效 4 位服务的早期标准。',
          'AWQ（感知激活的权重量化）：以 GPU 为主，通常每位质量优于 GPTQ，常见于 vLLM 生产服务。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'GGUF：本地使用的正确默认选择——通过 llama.cpp/Ollama 在 CPU 和 GPU 上运行，无需纯 CUDA',
          'GPTQ：以 GPU 为主，4 位服务的早期标准，ExLlama 和 vLLM 仍支持',
          'AWQ：以 GPU 为主，通常在相同位宽下比 GPTQ 更好地保持质量——生产服务的首选',
          '如果你在本地运行 Ollama 或 LM Studio，几乎肯定应该选 GGUF，而非 GPTQ 或 AWQ',
        ],
      },
      bestPick: {
        id: 'best-pick',
        snippetBlocks: [
          { type: 'one-sentence', text: 'GGUF 是面向 llama.cpp 的单文件量化模型格式，可在 CPU 和 GPU 上运行；GPTQ 和 AWQ 是以 GPU 为主的 4 位格式，主要用于 vLLM 的服务部署。' },
          { type: 'plain-terms', text: '简单来说：如果你用 Ollama 或 LM Studio 在自己的电脑上运行模型，选 GGUF；只有在 NVIDIA GPU 服务器上提供模型服务时，才选 AWQ 或 GPTQ。' },
        ],
        title: '最佳选择：本地使用选 GGUF，生产服务选 AWQ',
        content: [
          '<strong>对于几乎任何通过 Ollama、LM Studio 或直接使用 llama.cpp 在本地运行模型的人来说，GGUF 都是正确的量化格式——它支持从同一文件进行 CPU 和 GPU 推理，包括模型无法完全装入显存时的部分 CPU 卸载。</strong>正是这种灵活性让 GGUF 成为消费级本地 LLM 工具的标准格式：无论你拥有强大的 GPU、普通的 GPU，还是完全没有 GPU，它都能运行。',
          'GPTQ 是最早被广泛采用的高效 GPU 推理 4 位量化方法之一。它使用校准数据集在训练后量化过程中最小化质量损失，但它以 GPU 为主（部分库提供 CPU 内核，但不是常见路径），并且在已发表的对比中，每位质量常被 AWQ 等更新的方法追平或超越。',
          'AWQ（感知激活的权重量化）是比 GPTQ 更现代的、以 GPU 为主的替代方案。通过保护对激活幅度最重要的权重,而非统一量化所有权重，AWQ 通常在相同位宽下保留更多质量。它是 vLLM 等生产服务栈的常见选择,这些场景本来就默认在 GPU 上提供服务。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'GGUF 对比 GPTQ 对比 AWQ 一览',
        content: [
          '如果你在本地运行 Ollama、LM Studio 或 llama.cpp，选择 GGUF——它是三者中专为 CPU 运行和部分卸载设计的格式（GPTQ/AWQ 的 CPU 内核例如在 GPTQModel 中存在，但不是常见路径）。只有在使用特别期望 GPTQ 的现有流程或工具（如较旧的 ExLlama 配置）时才选择 GPTQ。如果部署到生产 GPU 服务栈（vLLM）并希望在以 GPU 为主的选项中通常获得更高的每位质量，选择 AWQ。',
          '三者都以降低精度表示同一底层模型——格式决定的是哪些工具能加载它、以及它如何优雅地应对显存不足，而非模型本身的底层能力。',
          "名称中的比特数并不代表确切的文件大小。<a href=\"https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">llama.cpp 的量化 README</a> 列出 Llama 3.1 8B 的 Q4_K_M 为每个权重 4.89 比特（4.58 GiB），并且除非传入 <code>--leave-output-tensor</code>，输出层也会被量化。llm-compressor 的 AWQ 和 GPTQ 示例则保留输出层（<code>lm_head</code>）不量化，因此应比较实际文件大小，而不是标签。",
        ],
        columns: ['格式', '运行于', '常见位宽', '主要工具', '最适合'],
        rows: [
          { '格式': 'GGUF', '运行于': 'CPU、GPU 或两者', '常见位宽': '2–8 位', '主要工具': 'llama.cpp、Ollama、LM Studio', '最适合': '本地使用' },
          { '格式': 'GPTQ', '运行于': '主要 GPU', '常见位宽': '4 位（3–8）', '主要工具': 'vLLM、ExLlama', '最适合': '现有 GPU 流水线' },
          { '格式': 'AWQ', '运行于': '主要 GPU', '常见位宽': '4 位', '主要工具': 'vLLM、Transformers', '最适合': 'GPU 服务部署' },
        ],
      },
      gptqVsAwq: {
        id: 'gptq-vs-awq',
        title: "AWQ 与 GPTQ 到底有什么不同",
        content: [
          "<strong>AWQ 和 GPTQ 都以 4 比特存储权重，也都使用校准数据，区别在于控制舍入误差的方式。</strong>GPTQ 逐层处理模型，并在过程中补偿误差。AWQ 先对影响激活值最大的权重做缩放，再进行舍入。两者都可以用 llm-compressor 生成（<a href=\"https://github.com/vllm-project/llm-compressor/blob/main/examples/quantization_w4a16/llama3_example.py\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">GPTQ 示例</a>、<a href=\"https://github.com/vllm-project/llm-compressor/tree/main/examples/awq\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">AWQ 配方</a>）；GPTQ 也可以用 GPTQModel 生成。",
          "硬件方面，<a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM 兼容性表</a>显示了一个明确的差别：NVIDIA Volta 显卡可以运行 GPTQ，但不能运行 AWQ。vLLM 会从模型自带的配置中读取量化方法，因此下文命令中的 <code>--quantization</code> 参数可以省略。",
        ],
        columns: ["项目", "GPTQ", "AWQ"],
        rows: [
          { "项目": "方法", "GPTQ": "逐层补偿误差", "AWQ": "先缩放关键权重" },
          { "项目": "校准数据", "GPTQ": "需要", "AWQ": "需要" },
          { "项目": "vLLM：NVIDIA Volta", "GPTQ": "支持", "AWQ": "不支持" },
          { "项目": "vLLM：Turing 至 Hopper", "GPTQ": "支持", "AWQ": "支持" },
          { "项目": "vLLM：AMD GPU", "GPTQ": "不支持", "AWQ": "不支持" },
          { "项目": "vLLM：x86 CPU", "GPTQ": "支持", "AWQ": "支持" },
        ],
      },
      formats: {
        id: 'formats',
        title: 'GGUF、GPTQ 与 AWQ 的原理及维护状态',
        content: [
          '<strong>GGUF 是内置分词器和元数据的单文件模型格式，为 llama.cpp 设计。</strong>其量化类型（Q4_K_M、Q5_K_M、Q8_0 等）由 llama.cpp 的 <code>llama-quantize</code> 工具生成，同一文件可在 CPU、GPU 或两者混合上运行。它取代了旧的 GGML 格式。',
          '<strong>GPTQ 在训练后逐层量化模型，并用少量校准数据补偿舍入误差。</strong>生成的检查点通过 Marlin 或 ExLlama 等内核加载到 GPU 上。',
          '<strong>AWQ（Activation-aware Weight Quantization）保护对激活最重要的一小部分权重，</strong>在舍入到 4 位之前先对其缩放。与均匀舍入相比，输出通常更接近原模型。',
          '如果你要自己量化，工具的维护状态很重要。<a href="https://github.com/casper-hansen/AutoAWQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoAWQ</a> 项目已被弃用且不再维护，<a href="https://docs.vllm.ai/en/latest/features/quantization/auto_awq.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM 文档</a>建议使用 llm-compressor 进行 AWQ 量化。<a href="https://github.com/AutoGPTQ/AutoGPTQ" class="text-primary hover:underline" target="_blank" rel="noopener">AutoGPTQ</a> 仓库已归档，其 README 推荐使用 GPTQModel。Hugging Face 上已量化的 AWQ 和 GPTQ 检查点仍可在 vLLM 中加载；在其上构建新流水线之前，请先查看各仓库。',
          'Hugging Face 的 <a href="https://github.com/huggingface/text-generation-inference" class="text-primary hover:underline" target="_blank" rel="noopener">Text Generation Inference（TGI）</a>仓库已归档且为只读；其 README 说明 TGI 处于维护模式，并指向 vLLM、SGLang 等引擎。因此本文在服务 AWQ 和 GPTQ 检查点时只提及 vLLM，而不提 TGI。',
        ],
      },
      speed: {
        id: 'speed',
        title: '速度和质量取决于内核，而不只是格式',
        content: [
          '<strong>同一个 AWQ 或 GPTQ 文件，运行速度可能因 GPU 内核不同而相差很大。</strong>一项据称来自 JarvisLabs 的 vLLM 基准测试（NVIDIA H200 上的 Qwen2.5-32B）报告称，使用默认内核的 AWQ 比 FP16 慢，而使用 Marlin 内核的 AWQ 和 GPTQ 更快（转引自 <a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>）；<a href="https://www.spheron.network/blog/gptq-vs-awq-vs-gguf-4-bit-quantization-comparison-2026/" class="text-primary hover:underline" target="_blank" rel="noopener">Spheron</a> 引用了一致的数据。',
          '4 位量化的质量损失很小但可测量，且因模型和测试而异。一项基于 Qwen2.5-32B 的已发表 HumanEval 对比中，AWQ 为 51.8%，FP16 为 56.1%，GPTQ 为 46.3%（<a href="https://blog.premai.io/llm-quantization-guide-gguf-vs-awq-vs-gptq-vs-bitsandbytes-compared-2026" class="text-primary hover:underline" target="_blank" rel="noopener">Prem AI</a>）。请将这些数字仅作参考，并用自己的模型和任务测试。',
          'vLLM 可以加载 GGUF 文件，但 <a href="https://docs.vllm.ai/en/latest/features/quantization/gguf.html" class="text-primary hover:underline" target="_blank" rel="noopener">vLLM 文档</a>将该支持描述为高度实验性且尚未充分优化。使用 GGUF 时请选择 llama.cpp、Ollama 或 LM Studio。',
          "此后 vLLM 已将 GGUF 支持移至单独的软件包 <a href=\"https://github.com/vllm-project/vllm-gguf-plugin\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vllm-gguf-plugin</a>，提供 GGUF 文件服务前需要先安装它。",
        ],
      },
      choose: {
        id: 'choose',
        title: '根据你的环境选择格式',
        items: [
          '<strong>笔记本、Mac 或仅有 CPU 的机器：</strong>GGUF。它是三者中 Ollama 和 LM Studio 等以 CPU 为先的工具默认使用的格式；LM Studio 在 Apple Silicon 上也提供 MLX 模型。',
          '<strong>一块消费级 GPU，模型能放进显存：</strong>图简单选 GGUF；如果你的工具（ExLlama、Python 流水线）要求，则选 AWQ/GPTQ。',
          '<strong>模型比显存大：</strong>GGUF，因为可以把部分层卸载到系统内存。',
          '<strong>在 NVIDIA GPU 上用 vLLM 提供生产 API：</strong>搭配 Marlin 内核的 AWQ 或 GPTQ。先用 AWQ，再用基准测试对比 GPTQ。',
          '<strong>微调：</strong>先以全精度或适配器精度微调，再对结果进行量化。',
        ],
      },
      commands: {
        id: 'commands',
        title: '运行各格式的命令',
        content: [
          '每种格式有各自的加载器。请把占位符替换为你自己的模型：',
        ],
        codeBlock: '# GGUF: run a Hugging Face GGUF file in Ollama\nollama run hf.co/<user>/<repo>:Q4_K_M\n\n# GGUF: create one from full-precision weights with llama.cpp\npython convert_hf_to_gguf.py ./model --outfile model-f16.gguf\nllama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M\n\n# AWQ or GPTQ: serve with vLLM\nvllm serve <user>/<model-AWQ> --quantization awq\nvllm serve <user>/<model-GPTQ> --quantization gptq',
        codeLanguage: 'bash',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我能把 GPTQ 或 AWQ 模型转换成 GGUF 吗？',
            a: '通常应该直接从原始全精度权重转换为 GGUF，而不是在两种已量化的格式之间转换——从一种量化格式转到另一种量化格式会叠加精度损失。如果你只有 GPTQ/AWQ 的检查点，应寻找原模型的全精度发行版来进行转换。',
          },
          {
            q: 'GGUF 在 GPU 上比 GPTQ 或 AWQ 慢吗？',
            a: '在模型能完全装入显存的 GPU 上，经过良好优化的 GGUF 推理与 GPTQ/AWQ 相当。真正的差距出现在模型无法完全装入时——GGUF 能优雅地卸载到 CPU，而 GPTQ/AWQ 通常不能。',
          },
          {
            q: 'GGUF 内应该使用哪种 K-quant 级别？',
            a: 'Q4_K_M 是最常见的平衡默认选择。参见专门的 Q4_K_M 对比 Q8_0 对比，了解 GGUF 各量化级别在文件大小和质量之间的完整权衡。',
          },
          {
            q: 'Ollama 直接支持 GPTQ 或 AWQ 模型吗？',
            a: '不支持——Ollama 运行 GGUF 模型（也可以导入受支持的 safetensors 权重），但其文档并未将 GPTQ 或 AWQ 检查点列为可加载格式。要使用 GPTQ 或 AWQ 检查点，需要专为该格式设计的其他服务工具（vLLM 或 ExLlama）。',
          },
          {
            q: '什么是 GGUF？',
            a: 'GGUF是 llama.cpp 的单文件模型格式。它把量化权重、分词器和元数据存放在一起，可在 CPU、GPU 或两者上运行。它取代了旧的 GGML 格式。',
          },
          {
            q: 'GPTQ 和 AWQ 有什么区别？',
            a: '两者都是训练后的、以 GPU 为主的 4 位量化方法。GPTQ 用校准数据逐层补偿舍入误差；AWQ 在舍入前缩放对激活最重要的权重。实际中 AWQ 通常保留略多的质量，但 GPU 内核与方法同样重要。',
          },
          {
            q: 'AWQ 比 GPTQ 更好吗？',
            a: '按每位质量计，通常略好，但并非总是如此。结果因模型、校准数据和内核而异；在确定生产部署之前，请用你自己的任务对比两者。',
          },
          {
            q: 'GGUF 与非 GGUF 模型有什么区别？',
            a: '非 GGUF 模型通常是适用于 PyTorch/Transformers 的 FP16/BF16 safetensors 检查点，或 GPTQ/AWQ 检查点，通常使用 GPU 框架运行。GGUF 把量化模型打包成一个文件，供基于 llama.cpp 的工具使用，这些工具也能在 CPU 上运行。',
          },
          {
            q: 'ONNX 和 GGUF 有什么区别？',
            a: 'ONNX 是与硬件无关的模型图格式，由 ONNX Runtime 运行，用于在 NPU 等多种设备上部署。GGUF 专属于 llama.cpp，是在个人电脑上运行聊天 LLM 的更简单途径。',
          },
          {
            q: '我能把自己量化的 GGUF 或 AWQ 模型带到托管服务商吗？',
            a: '这取决于服务商；上传前请查看其文档中支持的格式。自托管总是可行：GGUF 用 llama.cpp 或 Ollama，AWQ 或 GPTQ 在租用的 GPU 上用 vLLM。',
          },
          {
            q: '哪种格式在生产中延迟最低？',
            a: '在 NVIDIA GPU 上，用 vLLM 加 Marlin 内核提供服务的 AWQ 或 GPTQ 是常见的低延迟方案。延迟取决于批大小和硬件，请用你自己的流量测量。',
          },
          {
            q: "EXL2、EXL3、MLX 和 FP8 呢？",
            a: "它们是另外的选择。EXL2 和 EXL3 是 ExLlama 项目的 GPU 格式；<a href=\"https://github.com/turboderp-org/exllamav3\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">ExLlamaV3</a> 说明 EXL3 基于 QTIP 方法。MLX 是 Apple 面向 Apple Silicon 的框架，LM Studio 在该平台上提供 MLX 模型。FP8 是一种 8 比特格式，<a href=\"https://docs.vllm.ai/en/latest/features/quantization/\" class=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener\">vLLM 的表格</a>将 NVIDIA Ada、Hopper 以及 AMD GPU 列为支持对象。",
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[什么是 Q4_K_M 量化？](/zh/prompt-bites/what-is-q4-k-m-quantization) — GGUF 最常见的量化级别详解',
          '[Q4_K_M 对比 Q8_0](/zh/prompt-bites/q4-k-m-vs-q8-0) — 选择 GGUF 量化级别',
          '[Ollama 对比 vLLM 对比 TGI](/zh/prompt-bites/ollama-vs-vllm-vs-tgi) — 哪种服务工具搭配哪种格式',
          '[LLM量化详解（完整指南）](/zh/local-llms/llm-quantization-explained) — 深入剖析量化底层工作原理的完整指南',
        ],
      },
    },
  },
}
