// Maps URL slugs to article keys used in content.ts
// slug === key for all local-llms articles (no legacy redirects needed)
export const LLM_SLUG_TO_KEY: Record<string, string> = {

  // Getting Started
  'what-are-local-llms':                  'what-are-local-llms',
  'local-llms-vs-cloud-apis':             'local-llms-vs-cloud-apis',
  'how-to-install-ollama':                'how-to-install-ollama',
  'how-to-install-lm-studio':             'how-to-install-lm-studio',
  'run-first-local-llm':                  'run-first-local-llm',
  'best-beginner-local-llm-models':       'best-beginner-local-llm-models',
  'local-llm-one-click-installers':       'local-llm-one-click-installers',
  'troubleshooting-local-llm-setup':      'troubleshooting-local-llm-setup',
  'local-llm-on-laptop':                  'local-llm-on-laptop',
  'local-llm-security-privacy-checklist': 'local-llm-security-privacy-checklist',
  'is-lm-studio-safe': 'is-lm-studio-safe',
  'local-llm-limitations':               'local-llm-limitations',
  'moe-vs-small-models-low-memory': 'moe-vs-small-models-low-memory',

  // Best Local LLM Models 2026
  'best-local-llms':                 'best-local-llms-2026',
  'qwen-vs-llama-vs-mistral':             'qwen-vs-llama-vs-mistral',
  'best-cpu-only-llm':                    'best-cpu-only-llm',
  'best-local-llms-for-coding':           'best-local-llms-for-coding',
  'best-local-llms-for-creative-writing': 'best-local-llms-for-creative-writing',
  'small-local-llm-models':              'small-local-llm-models',
  '70b-models-consumer-hardware':         '70b-models-consumer-hardware',
  'llm-quantization-explained':           'llm-quantization-explained',
  'multilingual-local-llms':              'multilingual-local-llms',
  'long-context-local-llms':              'long-context-local-llms',
  'top-open-source-models-ollama':        'top-open-source-models-ollama',
  'local-llm-model-updates':         'local-llm-model-updates-2026',
  'glm-5-2-open-weights-frontier':   'glm-5-2-open-weights-frontier-2026',
  'open-weight-vs-open-source-ai-models': 'open-weight-vs-open-source-ai-models',

  // Tools & Interfaces
  'ollama-vs-lm-studio':                  'ollama-vs-lm-studio',
  'best-local-llm-frontends':             'best-local-llm-frontends',
  'cherry-studio-ai-desktop-client': 'cherry-studio-ai-desktop-client-2026',
  'open-webui-review':                     'open-webui-review',
  'lobechat-review':                        'lobechat-review',
  'big-agi-review':                         'big-agi-review',
  'nextchat-review':                        'nextchat-review',
  'page-assist-review':                     'page-assist-review',
  'chatbox-review':                         'chatbox-review',
  'text-generation-webui-review':           'text-generation-webui-review',
  'sillytavern-review':                     'sillytavern-review',
  'lobechat-bigagi-nextchat-pageassist-chatbox-compared': 'lobechat-bigagi-nextchat-pageassist-chatbox-compared',
  'text-generation-webui-vs-vllm-vs-llamacpp': 'text-generation-webui-vs-vllm-vs-llamacpp',
  'local-llm-openai-compatible-api':      'local-llm-openai-compatible-api',
  'mcp-vs-api-explained':                 'mcp-vs-api-explained',
  'lm-studio-advanced-features':          'lm-studio-advanced-features',
  'ollama-command-guide':                 'ollama-command-guide',
  'best-local-rag-tools':                 'best-local-rag-tools',
  'desktop-vs-webui-local-llm':           'desktop-vs-webui-local-llm',
  'local-llms-with-vscode-cursor':        'local-llms-with-vscode-cursor',
  'headless-local-llms':                  'headless-local-llms',

  // Hardware & Performance
  'local-llm-hardware-guide':        'local-llm-hardware-guide',
  'vram-calculator-local-llm':            'vram-calculator-local-llm',
  'gpu-vs-cpu-vs-apple-silicon':          'gpu-vs-cpu-vs-apple-silicon',
  'apple-silicon-vs-nvidia-gpu-local-llm': 'apple-silicon-vs-nvidia-gpu-local-llm',
  'double-local-llm-speed':              'double-local-llm-speed',
  'best-gpus-for-local-llms':             'best-gpus-for-local-llms',
  'run-70b-models-24gb-vram':             'run-70b-models-24gb-vram',
  'local-llm-power-consumption':          'local-llm-power-consumption',
  'multi-gpu-local-llms':                 'multi-gpu-local-llms',
  'laptop-vs-desktop-local-llm':          'laptop-vs-desktop-local-llm',
  'mobile-local-llms':                    'mobile-local-llms',

  // Advanced Techniques & Applications
  'local-rag':                       'local-rag-2026',
  'fine-tuning-local-llms-lora':          'fine-tuning-local-llms-lora',
  'local-ai-agents-langgraph-ollama':     'local-ai-agents-langgraph-ollama',
  'prompt-engineering-for-local-models':  'prompt-engineering-for-local-models',
  'private-local-ai-for-business':        'private-local-ai-for-business',
  'local-llms-for-coding-workflows':      'local-llms-for-coding-workflows',
  'multimodal-local-llms':               'multimodal-local-llms',
  'local-vs-cloud-agents':               'local-vs-cloud-agents',
  'create-custom-local-models':           'create-custom-local-models',
  'future-of-local-llms':                'future-of-local-llms',

  // Enterprise
  'why-enterprises-use-local-llms':       'why-enterprises-use-local-llms',
  'on-prem-air-gapped-local-llm':         'on-prem-air-gapped-local-llm',
  'enterprise-compliance-local-llms':     'enterprise-compliance-local-llms',
  'scaling-local-llms-enterprise':        'scaling-local-llms-enterprise',
  'corporate-rag-local-llms':             'corporate-rag-local-llms',
  'uae-pdpl-data-sovereignty-local-ai': 'uae-pdpl-data-sovereignty-local-ai-2026',
  'best-arabic-local-llms':          'best-arabic-local-llms-2026',

  // GPU Buying Guides (NEW THEME)
  'best-budget-gpus-local-llm':           'best-budget-gpus-local-llm',
  'rtx-5090-vs-rtx-4090-local-llm':       'rtx-5090-vs-rtx-4090-local-llm',
  'used-gpus-for-local-llms':             'used-gpus-for-local-llms',
  'how-much-vram-local-llm':              'how-much-vram-local-llm',
  'best-amd-gpus-local-llm':              'best-amd-gpus-local-llm',

  // Hardware Setups (NEW THEME)
  'local-llm-pc-build-1000':              'local-llm-pc-build-1000',
  'local-llm-pc-build-2000':              'local-llm-pc-build-2000',
  'local-llm-workstation-build':          'local-llm-workstation-build',
  'best-mini-pcs-local-llm':              'best-mini-pcs-local-llm',
  'best-amd-mini-pc-local-llm':      'best-amd-mini-pc-local-llm-2026',
  'best-laptops-local-llm':               'best-laptops-local-llm',

  // Tools & Interfaces (EXPANDED)
  'best-ai-coding-assistant-local-llm':   'best-ai-coding-assistant-local-llm',
  'best-local-llm-stack-use-case':        'best-local-llm-stack-use-case',
  'lm-studio-vs-jan-ai':                  'lm-studio-vs-jan-ai',
  'open-webui-vs-sillytavern':            'open-webui-vs-sillytavern',
  'llamacpp-vs-ollama-vs-vllm':           'llamacpp-vs-ollama-vs-vllm',
  'local-ai-engines-compared':            'local-ai-engines-compared',
  'local-llm-developer-stack':            'local-llm-developer-stack',

  // Models by Use Case (EXPANDED from Best Models)
  'best-local-llms-code-review':          'best-local-llms-code-review',
  'best-local-llms-business-writing':     'best-local-llms-business-writing',
  'best-7b-models-consumer-hardware':     'best-7b-models-consumer-hardware',
  'fastest-local-llms-low-end-pcs':       'fastest-local-llms-low-end-pcs',
  'quantization-levels-comparison':       'quantization-levels-comparison',

  // Privacy & Business (NEW THEME)
  'private-local-llm-sensitive-data':     'private-local-llm-sensitive-data',
  'local-llm-setup-for-teams':            'local-llm-setup-for-teams',
  'best-nas-storage-local-llm':           'best-nas-storage-local-llm',
  'vpn-for-local-llm-users':              'vpn-for-local-llm-users',
  'secure-offline-local-llm-workflow':    'secure-offline-local-llm-workflow',

  // Cost & Comparisons (NEW THEME)
  'local-llms-vs-chatgpt-plus':           'local-llms-vs-chatgpt-plus',
  'local-llms-vs-claude-pro':             'local-llms-vs-claude-pro',
  'cloud-gpu-rental-comparison':     'cloud-gpu-rental-comparison-2026',
  'eu-cloud-gpu-gdpr':               'eu-cloud-gpu-gdpr-2026',
  'local-llm-vs-cloud-gpu-cost':          'local-llm-vs-cloud-gpu-cost',
  'mac-vs-windows-vs-linux-local-llm':    'mac-vs-windows-vs-linux-local-llm',
  'gpu-vs-ai-subscription-roi':           'gpu-vs-ai-subscription-roi',

  // Apple Silicon for Local LLMs (NEW)
  'apple-silicon-m5-local-llm':                 'apple-silicon-m5-local-llm',
  'apple-silicon-local-llm-guide':         'apple-silicon-local-llm-guide-2026',
  'm5-pro-max-llm-benchmarks':             'm5-pro-max-llm-benchmarks-2026',
  'how-much-unified-memory-for-local-llm':      'how-much-unified-memory-for-local-llm',
  'mlx-vs-ollama-vs-llama-cpp-mac':             'mlx-vs-ollama-vs-llama-cpp-mac',
  'ollama-on-mac-apple-silicon-setup':     'ollama-on-mac-apple-silicon-setup-2026',
  'best-models-apple-silicon':             'best-models-apple-silicon-2026',
  'mac-mini-m5-local-ai-server':                'mac-mini-m5-local-ai-server',
  'apple-silicon-whisper-metal-benchmark':      'apple-silicon-whisper-metal-benchmark',
  'running-70b-models-apple-silicon-m5-max':    'running-70b-models-apple-silicon-m5-max',

  // Qwen Ambassador Push
  'qwen-vs-claude-vs-deepseek-local':      'qwen-vs-claude-vs-deepseek-local-2026',
  'run-qwen-locally-guide':                'run-qwen-locally-guide-2026',
  'qwen-coder-vs-deepseek-mistral-local':  'qwen-coder-vs-deepseek-mistral-local-2026',
  'qwen-gdpr-privacy-manifesto':           'qwen-gdpr-privacy-manifesto-2026',

  // Qwen × GDPR Privacy Series
  'qwen-local-gdpr-setup-guide':           'qwen-local-gdpr-setup-guide-2026',
  'gdpr-llm-risk-comparison':              'gdpr-llm-risk-comparison-2026',

  // Qwen Vision
  'run-qwen-vl-locally':                   'run-qwen-vl-locally-2026',

  // Qwen China Sprint
  'qwen-local-deployment-guide':            'qwen-local-deployment-guide-2026',

  // Inference Frameworks
  'xinference-llama-qwen-chatglm-mistral':       'xinference-llama-qwen-chatglm-mistral',

  // Commercial Sprint 2026-05-26 — 3 new revenue pages
  'alibaba-cloud-vs-tencent-cloud-gpu-ai':  'alibaba-cloud-vs-tencent-cloud-gpu-ai',
  'best-gpu-for-llm-inference-under-500':   'best-gpu-for-llm-inference-under-500-2026',
  'local-llm-cost-calculator-build-vs-rent': 'local-llm-cost-calculator-build-vs-rent-2026',

  // WWDC 2026 Apple on-device AI
  'apple-on-device-ai-vs-local-llms':             'apple-on-device-ai-vs-local-llms',

  // Saudi Arabia local-AI sprint 2026-06-14
  'saudi-pdpl-data-sovereignty-local-ai':    'saudi-pdpl-data-sovereignty-local-ai-2026',
  'best-saudi-arabic-local-llms-allam':      'best-saudi-arabic-local-llms-allam-2026',

  // Emerging memory tech 2026-06-15
  'mram-in-memory-computing-local-ai':            'mram-in-memory-computing-local-ai-2026',

  // Korea Hardware 2026-06-15
  'galaxy-vs-iphone-on-device-ai':           'galaxy-vs-iphone-on-device-ai-2026',
  'galaxy-s26-local-ai-on-device':           'galaxy-s26-local-ai-on-device-2026',
  'hbm-memory-on-device-ai-samsung-sk-hynix': 'hbm-memory-on-device-ai-samsung-sk-hynix-2026',
  // Brazil Sprint 2026-06-14 — LGPD + Brazilian Portuguese
  'local-llm-lgpd-compliance-brazil':        'local-llm-lgpd-compliance-brazil-2026',
  'best-local-llms-portuguese-language':     'best-local-llms-portuguese-language-2026',
  // DeepSeek Series 2026-06-19
  'best-local-reasoning-model-deepseek-r1':  'best-local-reasoning-model-deepseek-r1',
  'deepseek-local-china-data-privacy':       'deepseek-local-china-data-privacy-2026',
  // Dev-tool comparison sprint 2026-08-27
  'best-llm-api-gateway':                    'best-llm-api-gateway-2026',
  'best-ai-code-review-tools':               'best-ai-code-review-tools-2026',
  'local-ai-code-review-vs-coderabbit':      'local-ai-code-review-vs-coderabbit-2026',
  'best-llm-fine-tuning-framework':          'best-llm-fine-tuning-framework-2026',
  'best-ai-agent-framework':                 'best-ai-agent-framework-2026',
  'best-llm-evaluation-tools':               'best-llm-evaluation-tools-2026',
  'best-llm-observability-tools':            'best-llm-observability-tools-2026',
  'best-vector-database':                    'best-vector-database-2026',
  // Enterprise/B2B sprint 2026-09-02
  'enterprise-gpu-server-buying-guide':      'enterprise-gpu-server-buying-guide-2026',
  'soc2-iso27001-self-hosted-llm-compliance':     'soc2-iso27001-self-hosted-llm-compliance',
  'data-residency-sovereign-ai-eu-gdpr-enterprise': 'data-residency-sovereign-ai-eu-gdpr-enterprise',
  'local-llm-commercial-license-guide-business':  'local-llm-commercial-license-guide-business',
  'renting-gpu-cloud-vs-buying-on-prem-enterprise-ai': 'renting-gpu-cloud-vs-buying-on-prem-enterprise-ai',
  // Local AI workstations (moved from power-local-llm 2026-11-01)
  'local-ai-workstations-strix-halo-vs-dgx-spark': 'local-ai-workstations-strix-halo-vs-dgx-spark',
  'nvidia-dgx-spark-local-ai-workstation': 'nvidia-dgx-spark-local-ai-workstation',
  'amd-ryzen-ai-halo-local-ai-workstation': 'amd-ryzen-ai-halo-local-ai-workstation',
  'framework-desktop-local-ai-workstation': 'framework-desktop-local-ai-workstation',
  'hp-z2-mini-g1a-local-ai-workstation': 'hp-z2-mini-g1a-local-ai-workstation',
  'gmktec-evo-x2-local-ai-workstation': 'gmktec-evo-x2-local-ai-workstation',
  'gmktec-evo-x5-pro-local-ai-workstation': 'gmktec-evo-x5-pro-local-ai-workstation',
  'minisforum-ms-s1-max-local-ai-workstation': 'minisforum-ms-s1-max-local-ai-workstation',
  'apple-mac-studio-local-ai-workstation': 'apple-mac-studio-local-ai-workstation',
  'beelink-gtr9-pro-local-ai-workstation': 'beelink-gtr9-pro-local-ai-workstation',
  'asus-ascent-gx10-local-ai-workstation': 'asus-ascent-gx10-local-ai-workstation',
}
