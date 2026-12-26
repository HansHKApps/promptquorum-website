// Auto-generated from src/lib/local-llms/content.ts
// Slug: local-llm-limitations
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      "freshness_tier": "semi_annual",
      "next_refresh_due": "2027-06-12",
      "last_full_refresh": "2026-12-12",
      "next_seo_review_due": "2027-01-01",
      "last_seo_review": "2026-12-12",
      "designSkin": "hub",
      "theme": "Getting Started",
      "title": "Local LLM vs Cloud API: When to Use Each (2026 Trade-offs)",
      "seoTitle": "Local LLM Trade-Offs 2026: Privacy vs Speed vs Quality",
      "intro": "A local LLM is a model such as Llama, Qwen or Mistral that runs on your own computer through Ollama, LM Studio or llama.cpp. It has six practical limits compared with cloud APIs: quality on hard tasks, speed, memory, live data, setup effort and context length. This page shows where each limit matters and when local inference is still the better choice.",
      "metaDescription": "Local LLM limits vs cloud APIs: quality, speed, memory, context length, live data and setup. Trade-off table on which tasks stay local and which go cloud.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-en.webp",
      "twitterDescription": "Local LLM limits vs cloud APIs: quality, speed, memory, context length, live data and setup. Trade-off table on which tasks stay local and which go cloud.",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**Local LLMs trail large cloud models in reasoning quality, context length and speed on ordinary hardware, and cannot look up live information on their own.** They suit private, offline and high-volume routine work; use a cloud API when accuracy, very long documents or current data matter.",
      "audience": "Beginners running their first local LLM on consumer hardware",
      "readTime": "8 min read",
      "educationalLevel": "Beginner",
      "primaryTerm": "local LLM limitations",
      "toc": [
        {
          "label": "In One Sentence",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "In Plain Terms",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "Key Takeaways",
          "anchor": "#key-takeaways"
        },
        {
          "label": "Quick Decision: Local vs Cloud",
          "anchor": "#quick-decision"
        },
        {
          "label": "When NOT to Use Local LLMs",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "Best Local LLM by Use Case",
          "anchor": "#best-choice"
        },
        {
          "label": "Quick Facts",
          "anchor": "#quick-facts"
        },
        {
          "label": "Common Questions About Local LLM Limitations",
          "anchor": "#faq"
        }
      ],
      "quickAnswerTop": {
        "en": {
          "question": "What are the main limitations of a local LLM compared with a cloud API?",
          "answer": "Six practical limits: lower quality on hard reasoning, slower output on ordinary hardware, high memory needs for large models, no built-in web access, more setup work and usually a shorter context window. Use local for private, offline and routine tasks; use cloud for hard reasoning and current data.",
          "bullets": [
            "Quality: in Meta's model card, Llama 3.1 8B scores 69.4 on MMLU and the 70B model 83.6",
            "Speed: a laptop CPU is several times slower than a cloud API (estimate)",
            "Context: Ollama defaults to 4k tokens below 24 GiB of VRAM",
            "Live data: a local model knows nothing after its training cutoff unless you add search",
            "Use local for privacy, offline work and routine volume; use cloud for hard tasks"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "Interactive 14-slide presentation on local vs cloud LLM limits: quality (Meta's 8B vs 70B figures), speed, memory needs, live data, setup and when to use which. Speeds, memory sizes and setup times are estimates. It can be printed to PDF.",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "In One Sentence",
          "content": [
            "Local LLMs trade some quality, speed and live data access for privacy and cost control."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "In Plain Terms",
          "content": [
            "<strong>Local LLMs:</strong> You download a model to your computer (with Ollama or LM Studio). Prompts are processed on your machine. Downsides: hardware limits, slower output on modest machines and more setup.",
            "<strong>Cloud APIs (OpenAI GPT, Anthropic Claude):</strong> You send text to a remote server. You get larger models and long context, and you pay per token.",
            "<strong>Decision:</strong> Local for private and offline work. Cloud for the hardest tasks and current information."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "Local LLMs give you privacy, offline use and no per-token fee; in exchange you accept lower quality on hard tasks, slower output on ordinary hardware and no built-in web access."
            },
            {
              "type": "plain-terms",
              "text": "With local AI your prompts are processed on your own machine instead of at a cloud provider. The price is hardware, setup work and a model that is usually weaker than the largest cloud models."
            }
          ],
          "items": [
            "Quality gap: smaller local models score clearly lower than larger ones. Meta reports 69.4 (8B) vs 83.6 (70B) on MMLU for Llama 3.1.",
            "Speed: roughly 10–25 tokens/sec for a 7B model on a laptop CPU, 80–150 tokens/sec for a cloud API (estimates).",
            "No web access by default: a local model only knows what was in its training data unless you connect a search or document tool.",
            "Memory: a 70B model needs about 40–48 GB; 7B–8B models run on 8–16 GB.",
            "Context: Ollama starts with 4k tokens below 24 GiB of VRAM; current Claude and OpenAI flagship models offer about 1M."
          ]
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "Should You Use a Local LLM or a Cloud Model?",
          "content": [
            "**Use a local LLM if:**",
            "- Prompts must not go to an outside provider",
            "- You want no per-token fees",
            "- Your tasks are routine (summaries, classification, drafting)",
            "",
            "**Use a cloud model if:**",
            "- You need the strongest reasoning or coding",
            "- You need current information",
            "- You need very long context without buying hardware",
            "",
            "**Fast decision rule:**",
            "- Sensitive data: start local",
            "- Hardest tasks: start cloud",
            "- Unsure: test both with [PromptQuorum](/) first"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "Quick Decision Matrix: Local LLM vs Cloud API",
          "columns": [
            "Task",
            "Local LLM",
            "Cloud API",
            "Better fit"
          ],
          "rows": [
            {
              "Task": "Sensitive data",
              "Local LLM": "Processed on your machine",
              "Cloud API": "Sent to the provider (check the contract)",
              "Better fit": "Local"
            },
            {
              "Task": "Fast chat",
              "Local LLM": "Depends on your hardware",
              "Cloud API": "Consistently fast in normal operation",
              "Better fit": "Cloud"
            },
            {
              "Task": "Hard coding and reasoning",
              "Local LLM": "Weaker, especially small models",
              "Cloud API": "Strongest models available",
              "Better fit": "Cloud"
            },
            {
              "Task": "Document summaries",
              "Local LLM": "A 7B–14B model is often enough",
              "Cloud API": "Also works well",
              "Better fit": "Either"
            },
            {
              "Task": "Per-token cost",
              "Local LLM": "None; you pay hardware and power",
              "Cloud API": "Billed per token",
              "Better fit": "Local at high volume"
            },
            {
              "Task": "Offline use",
              "Local LLM": "Works without internet",
              "Cloud API": "Requires internet",
              "Better fit": "Local"
            },
            {
              "Task": "Very long documents",
              "Local LLM": "Limited by memory",
              "Cloud API": "About 1M tokens on flagship models",
              "Better fit": "Cloud"
            },
            {
              "Task": "Uptime guarantee",
              "Local LLM": "Your own responsibility",
              "Cloud API": "Depends on the provider's terms",
              "Better fit": "Cloud"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "30-Second Decision Tree",
          "content": [
            "**Q1: Must the data stay with you (legal, medical, confidential)?**",
            "- Yes: **use local.** Keeping prompts on your machine is the main advantage.",
            "- No: next question.",
            "",
            "**Q2: Do you need current information (news, prices, events)?**",
            "- Yes: **use cloud** or add a search tool.",
            "- No: next question.",
            "",
            "**Q3: Do you have 40 GB or more of memory for a large model?**",
            "- Yes: **try a local 70B** and compare the results on your own tasks.",
            "- No: for hard tasks, **use cloud.**",
            "",
            "**Q4: Still unsure?** [Test both with PromptQuorum](/)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "Still Deciding? Test Before Committing",
          "content": [
            "If you are torn between local and cloud for a specific task, use [PromptQuorum free](/) to:"
          ],
          "items": [
            "Send one prompt to your local Ollama and 25+ cloud models",
            "Compare output quality side by side",
            "See speed, cost and quality differences on your own data",
            "Decide from results, not theory"
          ]
        },
        "qualityGap": {
          "title": "Why Are Local LLMs Weaker Than Cloud Models on Complex Tasks?",
          "content": [
            "**Quality on hard tasks is usually the biggest limit.** Flagship cloud models such as the OpenAI GPT-6 series and Anthropic Claude Opus 5.6 run on data-center hardware and are far larger than what fits on a desktop.",
            "Model size matters within local models too. Meta's model card lists Llama 3.1 8B Instruct at 69.4 on MMLU, 72.6 on HumanEval and 51.9 on MATH. The 70B version scores 83.6, 80.5 and 68.0. These are developer-reported figures for a 2024 model family; newer open-weight models score differently.",
            "The gap depends on the task. Summaries, simple questions and translation often work well locally. Multi-step reasoning, advanced math and large coding jobs show the difference. General limits such as hallucinations apply to both, see [AI limitations: what LLMs can't do](/prompt-engineering/ai-limitations-what-llms-cant-do)."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-en.webp",
          "imageCaption": "Local vs cloud quality by task (editorial estimate, not a benchmark)",
          "columns": [
            "Task type",
            "Local 7B",
            "Local 70B",
            "Cloud flagship"
          ],
          "rows": [
            {
              "Task type": "Simple Q&A",
              "Local 7B": "Adequate",
              "Local 70B": "Good",
              "Cloud flagship": "Excellent"
            },
            {
              "Task type": "Code explanation",
              "Local 7B": "Adequate",
              "Local 70B": "Good",
              "Cloud flagship": "Excellent"
            },
            {
              "Task type": "Multi-step reasoning",
              "Local 7B": "Weak",
              "Local 70B": "Adequate",
              "Cloud flagship": "Excellent"
            },
            {
              "Task type": "Advanced math",
              "Local 7B": "Weak",
              "Local 70B": "Adequate",
              "Cloud flagship": "Good"
            },
            {
              "Task type": "Long-form writing",
              "Local 7B": "Adequate",
              "Local 70B": "Good",
              "Cloud flagship": "Excellent"
            },
            {
              "Task type": "Current events",
              "Local 7B": "None without search",
              "Local 70B": "None without search",
              "Cloud flagship": "Good with web search"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "When Does Output Quality Matter?",
          "decisionBlock": {
            "title": "When Does Output Quality Matter?",
            "localIf": [
              "Summaries, simple questions or explaining existing code",
              "Small quality differences have no real consequences"
            ],
            "cloudIf": [
              "Complex analysis such as legal or financial work",
              "Output quality affects customers or revenue"
            ],
            "quick": [
              "High-stakes work: use the strongest model and review it",
              "Simple tasks: try local first"
            ]
          }
        },
        "speed": {
          "title": "How Fast Are Local LLMs Compared to Cloud APIs?",
          "content": [
            "**On ordinary hardware, local output is slower.** As rough estimates, a 7B model produces 10–25 tokens/sec on a laptop CPU, while a cloud API typically delivers 80–150 tokens/sec. A fast GPU such as the NVIDIA RTX 4090 can reach about 130–160 tokens/sec with the same small model. PromptQuorum has not measured these figures.",
            "At 20 tokens/sec or more, chat feels usable. Batch jobs over hundreds of documents are where the gap hurts. A model that does not fit in GPU memory and spills to the CPU slows down sharply."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-en.webp",
          "imageCaption": "Estimated output speed: local CPU, local GPU and cloud API"
        },
        "whenSpeedMatters": {
          "title": "When Does Speed Matter?",
          "decisionBlock": {
            "title": "When Does Speed Matter?",
            "localIf": [
              "Interactive chat where 10–25 tokens/sec is fine",
              "Privacy matters more than speed"
            ],
            "cloudIf": [
              "Large batches of documents",
              "Many users need fast answers at once"
            ],
            "quick": [
              "Chat: local is fine",
              "High throughput: cloud"
            ]
          }
        },
        "hardware": {
          "title": "What Hardware Do You Need to Run Local LLMs?",
          "content": [
            "**Memory is the main hardware limit of local AI.** The model and its context must fit in VRAM (or unified memory on Apple Silicon) to run fast. A longer context needs more memory. See the [Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide).",
            "A 70B model at Q4 quantization needs about 40–48 GB. Apple's Mac Studio from August 2026 offers up to 128 GB with M5 Max (from $2,499 for the base model) and up to 512 GB with M5 Ultra.",
            "Without a suitable GPU, stay with small models of about 3B–8B. Laptops also throttle under long loads, and the model competes with your other programs for memory."
          ],
          "columns": [
            "Hardware",
            "Practical model size (Q4)",
            "What to expect"
          ],
          "rows": [
            {
              "Hardware": "Laptop, 8 GB RAM",
              "Practical model size (Q4)": "3B–8B",
              "What to expect": "Simple tasks; little room for other programs"
            },
            {
              "Hardware": "Laptop, 16 GB RAM",
              "Practical model size (Q4)": "Up to about 14B",
              "What to expect": "Good for routine writing and summaries"
            },
            {
              "Hardware": "Apple Silicon, 18–36 GB",
              "Practical model size (Q4)": "14B to about 30B",
              "What to expect": "Comfortable for daily use"
            },
            {
              "Hardware": "GPU with 24 GB VRAM",
              "Practical model size (Q4)": "About 30B class",
              "What to expect": "Fast output; 70B does not fit fully"
            },
            {
              "Hardware": "48 GB or more",
              "Practical model size (Q4)": "70B",
              "What to expect": "Closer to cloud quality, but not equal"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-en.svg",
          "imageCaption": "Hardware needs by model size, 7B to 70B at Q4 (estimates)."
        },
        "whenHardwareMatters": {
          "title": "When Does Hardware Matter?",
          "decisionBlock": {
            "title": "When Does Hardware Matter?",
            "localIf": [
              "You have 16 GB of memory or more",
              "You are willing to buy a GPU or a Mac with more memory"
            ],
            "cloudIf": [
              "Your machine has 8 GB or less and cannot be upgraded",
              "You do not want to maintain hardware"
            ],
            "quick": [
              "8 GB: small local models or cloud",
              "40 GB or more: a local 70B becomes possible"
            ]
          }
        },
        "noInternet": {
          "title": "Why Can't Local LLMs Access Real-Time Information?",
          "content": [
            "**A local model has a training cutoff.** Meta lists December 2023 for Llama 3.1, for example. By itself the model cannot open URLs or check news or prices.",
            "You can add this with tools: document retrieval (RAG) for your own files, or a web search plugin in some local interfaces. That sends your search queries over the internet.",
            "Cloud assistants often include web search. For news summaries or current product comparisons, that is usually the simpler route. See [Local LLMs vs Cloud APIs](/local-llms/local-llms-vs-cloud-apis)."
          ]
        },
        "whenRealtimeMatters": {
          "title": "When Does Real-Time Information Matter?",
          "decisionBlock": {
            "title": "When Does Real-Time Information Matter?",
            "localIf": [
              "You work with your own documents, code or archives",
              "Older knowledge is acceptable"
            ],
            "cloudIf": [
              "You need current prices, news or market data",
              "You need recent articles or live web pages"
            ],
            "quick": [
              "Live data: cloud or a search tool",
              "Own data only: local is fine"
            ]
          }
        },
        "setup": {
          "title": "How Hard Is It to Set Up and Maintain a Local LLM?",
          "content": [
            "**A cloud API needs an account, a key and one request.** A local LLM needs an inference engine such as [Ollama](/local-llms/run-first-local-llm) or LM Studio, a model download of several gigabytes and sometimes driver fixes. Plan roughly 10–40 minutes for a first setup (estimate).",
            "You also maintain it: update the software, fetch new models and check compatibility after system updates. Follow [how to install Ollama](/local-llms/run-first-local-llm) and, if something fails, [Troubleshooting Local LLM Setup](/local-llms/troubleshooting-local-llm-setup)."
          ],
          "image": "/images/local-llm-limitations-setup-time-en.svg",
          "imageCaption": "Setup time: local about 10–40 minutes, cloud API about 5 (estimates)."
        },
        "whenSetupMatters": {
          "title": "When Does Setup Complexity Matter?",
          "decisionBlock": {
            "title": "When Does Setup Complexity Matter?",
            "localIf": [
              "You are comfortable troubleshooting software",
              "You have time for setup and updates"
            ],
            "cloudIf": [
              "You want no infrastructure to manage",
              "Non-technical users need it to just work"
            ],
            "quick": [
              "Tinkerers: local is fine",
              "Products for others: cloud is less work"
            ]
          }
        },
        "contextWindow": {
          "title": "How Large Is the Context Window of Local LLMs?",
          "content": [
            "**The limit you hit first is often the app setting, not the model.** Ollama's default context is 4k tokens below 24 GiB of VRAM, 32k from 24 to 48 GiB and 256k at 48 GiB or more.",
            "You can raise it with the context slider in the Ollama app or with `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. A longer context uses more memory. Llama 3.1 supports up to 128k tokens.",
            "Current Claude models and OpenAI flagship models offer about 1M tokens. For whole books or large codebases, cloud or splitting the text is more practical."
          ]
        },
        "whenContextMatters": {
          "title": "When Does Context Window Matter?",
          "decisionBlock": {
            "title": "When Does Context Window Matter?",
            "localIf": [
              "Your requests are only a few thousand tokens",
              "You can split long documents into parts"
            ],
            "cloudIf": [
              "You process whole books or large codebases",
              "You analyze hours of transcripts at once"
            ],
            "quick": [
              "Short inputs: local is fine",
              "Very long inputs: cloud or splitting"
            ]
          }
        },
        "regionalContext": {
          "title": "Regional Considerations: Local vs Cloud LLMs by Geography",
          "content": [
            "**EU (GDPR):** Local inference avoids sending prompts to a cloud provider, which can simplify data transfer questions. It does not by itself make processing compliant: you still need a legal basis and security measures.",
            "**Japan:** Check the government's AI Guidelines for Business (METI and MIC) when you deploy AI in a company, whether it runs locally or in the cloud.",
            "**China:** The Data Security Law and the Personal Information Protection Law set conditions for moving data abroad. Local inference keeps prompts on your own systems, but other duties remain.",
            "This is general information, not legal advice."
          ]
        },
        "whenCloud": {
          "title": "When Should You Use a Cloud API Instead of a Local LLM?",
          "items": [
            "**Highest quality is required:** complex code, deep analysis or important documents. See [Local LLMs vs Cloud APIs](/local-llms/local-llms-vs-cloud-apis).",
            "**Current information is needed:** news, live data or web pages.",
            "**Setup time is tight:** for a quick prototype an API key is faster than a local install.",
            "**Your hardware is limited:** with 4–8 GB of RAM only small models run well.",
            "**Documents are very long:** large context is easier in the cloud.",
            "**You want to compare first:** [PromptQuorum](/) sends one prompt to your local Ollama model and 25+ cloud models."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "When NOT to Use Local LLMs",
          "content": [
            "Local LLMs are a poor choice in these cases:",
            "",
            "**Complex multi-step reasoning:** small local models often lose track across several steps.",
            "",
            "**Current information:** without a search tool the model cannot know recent events.",
            "",
            "**Legal or medical decisions:** errors are costly; any model output needs expert review.",
            "",
            "**Public products with uptime promises:** you would run and monitor the servers yourself.",
            "",
            "**Large batches under time pressure:** a single desktop can take hours."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "Best Local LLM Setup by Use Case",
          "content": [
            "- **Privacy:** local (Ollama with a model that fits your memory)",
            "- **Hardest reasoning and coding:** cloud flagship model",
            "- **Low cost per simple request:** small cloud model or local, depending on volume",
            "- **High steady volume:** local, if you already own suitable hardware",
            "- **Deciding:** [PromptQuorum](/) to compare local and cloud on your own prompts"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "Quick Facts: Local vs Cloud Metrics",
          "columns": [
            "Metric",
            "Local LLM (CPU)",
            "Local LLM (GPU)",
            "Cloud API"
          ],
          "rows": [
            {
              "Metric": "Speed (estimate)",
              "Local LLM (CPU)": "10–25 tokens/sec",
              "Local LLM (GPU)": "50–160 tokens/sec",
              "Cloud API": "80–150 tokens/sec"
            },
            {
              "Metric": "Model size",
              "Local LLM (CPU)": "Small models",
              "Local LLM (GPU)": "Limited by VRAM",
              "Cloud API": "Provider's largest models"
            },
            {
              "Metric": "Memory",
              "Local LLM (CPU)": "8–16 GB RAM",
              "Local LLM (GPU)": "8–24 GB VRAM",
              "Cloud API": "None on your side"
            },
            {
              "Metric": "Setup (estimate)",
              "Local LLM (CPU)": "10–40 minutes",
              "Local LLM (GPU)": "10–60 minutes",
              "Cloud API": "About 5 minutes"
            },
            {
              "Metric": "Default context",
              "Local LLM (CPU)": "4k in Ollama",
              "Local LLM (GPU)": "4k–32k in Ollama",
              "Cloud API": "About 1M on flagships"
            },
            {
              "Metric": "Cost",
              "Local LLM (CPU)": "Power and existing PC",
              "Local LLM (GPU)": "$800–2,000+ hardware",
              "Cloud API": "$5–50/month (light use)"
            },
            {
              "Metric": "Live web data",
              "Local LLM (CPU)": "Only with tools",
              "Local LLM (GPU)": "Only with tools",
              "Cloud API": "Often built in"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "Common Questions About Local LLM Limitations",
          "faqs": [
            {
              "q": "Should I use a local LLM or cloud API?",
              "a": "Local if your prompts should stay on your own machine. Cloud if you need the best quality or current information. Unsure? Test both with PromptQuorum: send one prompt to your local Ollama and 25+ cloud models and compare."
            },
            {
              "q": "Is a local LLM faster than a cloud API?",
              "a": "Usually not on ordinary hardware. As estimates, a 7B model runs at 10–25 tokens/sec on a CPU and a cloud API at 80–150 tokens/sec. A fast GPU such as an RTX 4090 (about $2,575–3,010 used) can match it with small models."
            },
            {
              "q": "Is running a local LLM cheaper than paying for an API?",
              "a": "It depends on volume. Divide the hardware price (often $800–2,000) by your monthly API bill minus electricity to get the months to break even. For light use at $5–50 per month, cloud is often cheaper."
            },
            {
              "q": "When should you use a local LLM instead of cloud?",
              "a": "When data should stay on your device, you work offline, tasks are routine and you have enough memory. Choose cloud for hard reasoning, current information, very long documents or weak hardware."
            },
            {
              "q": "What are the main limitations of local LLMs?",
              "a": "Six: lower quality on hard reasoning, slower output on ordinary hardware, memory needs for large models, no built-in live data, setup and maintenance work, and shorter context on most personal machines."
            },
            {
              "q": "Do local AI models have restrictions or usage limits?",
              "a": "There are no provider rate limits or per-token quotas. Restrictions still exist: each model has a license (Llama has its own community license and use policy), and safety training built into the weights can make a model refuse requests."
            },
            {
              "q": "Why is my local LLM limited by tokens?",
              "a": "Usually because of the app's context setting. Ollama starts at 4k tokens below 24 GiB of VRAM. Raise the slider or set OLLAMA_CONTEXT_LENGTH. The ceiling is set by the model and your memory."
            },
            {
              "q": "How do 7B models compare with 70B models?",
              "a": "Larger is clearly stronger but costs more memory. Meta reports Llama 3.1 8B vs 70B at 69.4 vs 83.6 on MMLU and 51.9 vs 68.0 on MATH. The 70B needs about 40–48 GB at Q4, the 8B about 8 GB."
            },
            {
              "q": "How does a local LLM differ from the OpenAI API?",
              "a": "With the API your prompt goes to the provider, which runs the model and bills per token. Locally the model runs on your hardware: no token bill and offline use, but smaller models and your own maintenance."
            },
            {
              "q": "What is a private or self-hosted LLM?",
              "a": "A model you run on your own computer or server instead of a public API. It gives you control over where data goes. Hosting it for a team adds work: access control, updates, monitoring and enough GPU memory for several users."
            },
            {
              "q": "Can I run a 70B model on my laptop?",
              "a": "Usually not. A 70B model needs about 40–48 GB at Q4 (estimate), so a 16 GB laptop is too small. Laptops with 64 GB or more of unified memory can load it, but speed depends on the chip. A 7–8B or 13B model is the practical choice on most laptops."
            },
            {
              "q": "Which local LLMs are best?",
              "a": "There is no single best model. Open-weight families include Llama, Qwen, Mistral, Gemma and gpt-oss. Pick a size that fits your memory, then test it on your own tasks. See our [overview of local LLMs](/local-llms/best-local-llms)."
            },
            {
              "q": "Can I use a local LLM offline?",
              "a": "Yes. After you have downloaded the app and the model, inference runs on your machine without an internet connection. Web search, cloud models and updates still need a connection."
            },
            {
              "q": "What is the maximum context window of a local LLM?",
              "a": "It depends on the model and your memory. Llama 3.1 supports up to 128K tokens, but Ollama starts at 4k below 24 GiB of VRAM, 32k at 24–48 GiB and 256k from 48 GiB. Current flagship cloud models offer about 1 million tokens."
            },
            {
              "q": "Do I need a GPU for local LLMs?",
              "a": "No, small models run on a CPU, but slowly: about 10–25 tokens/sec for a 7B model (estimate). A GPU or Apple Silicon makes chat much more comfortable."
            },
            {
              "q": "What does running a local LLM cost?",
              "a": "The software and many open-weight models are free to download, subject to their licenses. The cost is hardware, often $800–2,000, plus electricity. For comparison, Claude list prices run $0.10–$8 per million input tokens and $0.50–$40 per million output tokens."
            },
            {
              "q": "Should I use Ollama or LM Studio?",
              "a": "Ollama suits command-line use, scripting and serving an API. LM Studio suits people who prefer a graphical interface; it also offers a local server. Both run open-weight models. See [Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio)."
            },
            {
              "q": "Can I run GPT models locally?",
              "a": "Not the flagship GPT models: OpenAI offers them through its API and apps. OpenAI does publish the open-weight gpt-oss models under Apache 2.0; according to OpenAI, gpt-oss-20b runs within 16 GB of memory and gpt-oss-120b on a single 80 GB GPU."
            },
            {
              "q": "How long does it take to set up a local LLM?",
              "a": "About 10–40 minutes as an estimate: a few minutes to install Ollama or LM Studio, then the model download, which depends on size and connection speed. GPU driver problems can add time."
            },
            {
              "q": "Do data protection laws still apply to a local LLM?",
              "a": "Yes. The GDPR applies to processing personal data wherever the model runs. Running locally avoids sending prompts to a model provider, but you still need a legal basis, security measures and documentation. Ask your data protection officer."
            },
            {
              "q": "Is a local LLM suitable for a small business?",
              "a": "It can be, for internal drafting and summaries where data should stay in-house. Plan for hardware, maintenance, access control and checking of outputs. For customer-facing or demanding work, compare a cloud service with a data processing agreement."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "Sources",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- Context length defaults and settings",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- Benchmark scores, context length and knowledge cutoff (developer-reported)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- Current Claude models, context window and list prices",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- Current OpenAI models and context windows",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- License terms for Llama 3.1",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Mac Studio memory options",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- Open-weight gpt-oss license and memory needs (developer-reported)"
          ]
        },
        "commonMistakes": {
          "title": "Common Mistakes Regarding LLM Limitations",
          "items": [
            "**Expecting a 7B model to match a flagship cloud model:** test it on your real tasks first.",
            "**Ignoring memory:** check [hardware requirements](/local-llms/local-llm-hardware-guide) before downloading.",
            "**Leaving the context setting at default:** long documents get cut off.",
            "**Forgetting maintenance:** updates and drivers are part of the cost."
          ]
        },
        "relatedReading": {
          "id": "related-reading",
          "title": "Related Reading",
          "items": [
            "[Understand what local LLMs are and how they run on your hardware](/local-llms/what-are-local-llms) -- Core concepts, architecture, and key differences from cloud models",
            "[Compare local LLMs vs cloud APIs: when to use each approach](/local-llms/local-llms-vs-cloud-apis) -- Trade-off analysis, cost comparison, and decision guidance",
            "[Find the best beginner-friendly local LLM models for limited hardware](/local-llms/best-beginner-local-llm-models) -- Model recommendations, VRAM requirements, and setup options",
            "[Explore the best local LLMs available in 2026](/local-llms/best-local-llms) -- Top models, benchmark scores, and performance comparisons"
          ]
        }
      }
    },
    es: {
      "freshness_tier": "semi_annual",
      "designSkin": "hub",
      "theme": "Getting Started",
      "title": "LLM Local vs API en la Nube: Cuándo Usar Cada Uno (Comparativa 2026)",
      "seoTitle": "LLM Local vs Nube 2026: Privacidad vs Velocidad vs Calidad",
      "intro": "Un LLM local es un modelo como Llama, Qwen o Mistral que se ejecuta en tu propio equipo con Ollama, LM Studio o llama.cpp. Frente a las API en la nube tiene seis límites prácticos: calidad en tareas difíciles, velocidad, memoria, datos en vivo, configuración y longitud de contexto. Aquí verás cuándo pesa cada uno y cuándo la IA local sigue siendo mejor opción.",
      "metaDescription": "Límites de un LLM local frente a las API en la nube: calidad, velocidad, memoria, contexto y datos en vivo. Tabla de qué tareas dejar en local y cuáles no.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-es.webp",
      "twitterDescription": "Límites de un LLM local frente a las API en la nube: calidad, velocidad, memoria, contexto y datos en vivo. Tabla de qué tareas dejar en local y cuáles no.",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**Los LLM locales quedan por detrás de los grandes modelos en la nube en razonamiento, longitud de contexto y velocidad en hardware corriente, y no consultan por sí solos información actual.** Sirven para tareas privadas, sin conexión y repetitivas; si importan la precisión máxima, los documentos muy largos o los datos actuales, usa una API en la nube.",
      "audience": "Principiantes que ejecutan su primer LLM local en hardware de consumo",
      "readTime": "8 min de lectura",
      "educationalLevel": "Beginner",
      "primaryTerm": "limitaciones de LLM local",
      "toc": [
        {
          "label": "En una frase",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "En términos simples",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "Puntos clave",
          "anchor": "#key-takeaways"
        },
        {
          "label": "Decisión rápida: Local vs Nube",
          "anchor": "#quick-decision"
        },
        {
          "label": "Cuándo NO usar LLMs locales",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "Mejor LLM local por caso de uso",
          "anchor": "#best-choice"
        },
        {
          "label": "Datos rápidos",
          "anchor": "#quick-facts"
        },
        {
          "label": "Preguntas frecuentes sobre LLMs locales",
          "anchor": "#faq"
        }
      ],
      "quickAnswerTop": {
        "es": {
          "question": "¿Cuáles son las limitaciones de un LLM local frente a una API en la nube?",
          "answer": "Seis límites prácticos: peor razonamiento, respuesta más lenta en hardware corriente, mucha memoria para modelos grandes, sin acceso web integrado, más trabajo de configuración y, normalmente, menos contexto. Local para lo privado, sin conexión y rutinario; nube para razonamiento difícil y datos actuales.",
          "bullets": [
            "Calidad: según la ficha de Meta, Llama 3.1 8B obtiene 69,4 en MMLU y el 70B 83,6",
            "Velocidad: una CPU de portátil es varias veces más lenta que una API en la nube (estimación)",
            "Contexto: Ollama empieza con 4k tokens con menos de 24 GiB de VRAM",
            "Datos en vivo: sin herramienta de búsqueda no sabe nada posterior a su entrenamiento",
            "Local para privacidad y rutina; nube para tareas difíciles"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "Presentación interactiva de 14 diapositivas (en inglés) sobre los límites de los LLM locales: calidad (cifras de Meta, 8B frente a 70B), velocidad, memoria, datos actuales, instalación y cuándo usar cada opción. Velocidades, memoria y tiempos son estimaciones. Se puede imprimir en PDF.",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "En una frase",
          "content": [
            "Los LLM locales cambian algo de calidad, velocidad y datos en vivo por privacidad y control de costes."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "En términos simples",
          "content": [
            "<strong>LLM locales:</strong> descargas un modelo en tu equipo (con Ollama o LM Studio) y las peticiones se procesan ahí. Desventajas: límites de hardware, lentitud en equipos modestos y más configuración.",
            "<strong>API en la nube (OpenAI GPT, Anthropic Claude):</strong> envías texto a un servidor remoto. Obtienes modelos más grandes y contexto largo, y pagas por token.",
            "<strong>Decisión:</strong> local para lo privado y sin conexión. Nube para las tareas más difíciles y la información actual."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "Los LLM locales ofrecen privacidad, uso sin conexión y ninguna tarifa por token; a cambio rinden peor en tareas difíciles, son más lentos en hardware corriente y no tienen acceso web integrado."
            },
            {
              "type": "plain-terms",
              "text": "Con la IA local, tus peticiones se procesan en tu equipo y no en un proveedor de nube. El precio es el hardware, la configuración y un modelo que suele ser más débil que los mayores modelos en la nube."
            }
          ],
          "items": [
            "Brecha de calidad: los modelos locales pequeños puntúan claramente por debajo de los grandes. Meta indica 69,4 (8B) frente a 83,6 (70B) en MMLU para Llama 3.1.",
            "Velocidad: unos 10–25 tokens/s para un 7B en CPU de portátil y 80–150 tokens/s en una API en la nube (estimaciones).",
            "Sin acceso web de serie: un modelo local solo conoce sus datos de entrenamiento mientras no conectes búsqueda o documentos.",
            "Memoria: un modelo 70B necesita unos 40–48 GB; los de 7B–8B funcionan con 8–16 GB.",
            "Contexto: Ollama empieza con 4k tokens con menos de 24 GiB de VRAM; los modelos principales actuales de Claude y OpenAI ofrecen alrededor de 1 M."
          ]
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "¿LLM local o modelo en la nube?",
          "content": [
            "**Usa un LLM local si:**",
            "- Las peticiones no deben salir a un proveedor externo",
            "- No quieres pagar por token",
            "- Tus tareas son rutinarias (resumir, clasificar, redactar borradores)",
            "",
            "**Usa un modelo en la nube si:**",
            "- Necesitas el mejor razonamiento o código",
            "- Necesitas información actual",
            "- Necesitas contexto muy largo sin comprar hardware",
            "",
            "**Regla rápida:**",
            "- Datos sensibles: empieza en local",
            "- Tareas más difíciles: empieza en la nube",
            "- Si dudas: prueba ambos con [PromptQuorum](/es)"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "Matriz de decisión: LLM local vs API en la nube",
          "columns": [
            "Tarea",
            "LLM local",
            "API en la nube",
            "Mejor opción"
          ],
          "rows": [
            {
              "Tarea": "Datos sensibles",
              "LLM local": "Se procesan en tu equipo",
              "API en la nube": "Van al proveedor (revisa el contrato)",
              "Mejor opción": "Local"
            },
            {
              "Tarea": "Chat rápido",
              "LLM local": "Depende del hardware",
              "API en la nube": "Rápido en funcionamiento normal",
              "Mejor opción": "Nube"
            },
            {
              "Tarea": "Código y razonamiento difícil",
              "LLM local": "Más débil, sobre todo los pequeños",
              "API en la nube": "Los modelos más potentes",
              "Mejor opción": "Nube"
            },
            {
              "Tarea": "Resumir documentos",
              "LLM local": "Un 7B–14B suele bastar",
              "API en la nube": "También funciona bien",
              "Mejor opción": "Ambos"
            },
            {
              "Tarea": "Coste por token",
              "LLM local": "Ninguno; hardware y electricidad",
              "API en la nube": "Se factura por token",
              "Mejor opción": "Local con mucho volumen"
            },
            {
              "Tarea": "Sin conexión",
              "LLM local": "Funciona sin internet",
              "API en la nube": "Requiere internet",
              "Mejor opción": "Local"
            },
            {
              "Tarea": "Documentos muy largos",
              "LLM local": "Limitado por la memoria",
              "API en la nube": "Cerca de 1 M de tokens",
              "Mejor opción": "Nube"
            },
            {
              "Tarea": "Garantía de disponibilidad",
              "LLM local": "Es cosa tuya",
              "API en la nube": "Según las condiciones del proveedor",
              "Mejor opción": "Nube"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "Árbol de decisión en 30 segundos",
          "content": [
            "**P1: ¿Los datos deben quedarse contigo (legal, médico, confidencial)?**",
            "- Sí: **usa local.** Que las peticiones no salgan de tu equipo es la principal ventaja.",
            "- No: siguiente pregunta.",
            "",
            "**P2: ¿Necesitas información actual (noticias, precios)?**",
            "- Sí: **usa la nube** o conecta una herramienta de búsqueda.",
            "- No: siguiente pregunta.",
            "",
            "**P3: ¿Tienes 40 GB de memoria o más para un modelo grande?**",
            "- Sí: **prueba un 70B local** y compáralo con tus tareas.",
            "- No: para tareas difíciles, **usa la nube.**",
            "",
            "**P4: ¿Sigues con dudas?** [Prueba ambos con PromptQuorum](/es)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "¿Aún dudas? Prueba antes de decidir",
          "content": [
            "Si dudas entre local y nube para una tarea concreta, con [PromptQuorum gratis](/es) puedes:"
          ],
          "items": [
            "enviar un prompt a tu Ollama local y a 25+ modelos en la nube",
            "comparar la calidad de las respuestas lado a lado",
            "ver diferencias de velocidad, coste y calidad con tus datos",
            "decidir con resultados y no con teoría"
          ]
        },
        "qualityGap": {
          "title": "¿Por qué los LLM locales rinden peor en tareas complejas?",
          "content": [
            "**La calidad en tareas difíciles suele ser el mayor límite.** Modelos como la serie GPT-6 de OpenAI y Claude Opus 5.6 de Anthropic funcionan en centros de datos y son mucho mayores que lo que cabe en un equipo de sobremesa.",
            "El tamaño también pesa entre los modelos locales. La ficha de Meta da a Llama 3.1 8B Instruct 69,4 en MMLU, 72,6 en HumanEval y 51,9 en MATH. La versión 70B obtiene 83,6, 80,5 y 68,0. Son cifras del desarrollador para una familia de 2024; los modelos abiertos más nuevos difieren.",
            "La brecha depende de la tarea. Resúmenes, preguntas sencillas y traducción suelen ir bien en local. El razonamiento en varios pasos, las matemáticas avanzadas y los grandes trabajos de código muestran la diferencia. Las alucinaciones afectan a ambos, mira [Limitaciones de la IA: lo que los LLM no pueden hacer](/es/prompt-engineering/ai-limitations-what-llms-cant-do)."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-es.webp",
          "imageCaption": "Calidad local vs nube por tarea (valoración editorial, no un benchmark)",
          "columns": [
            "Tipo de tarea",
            "Local 7B",
            "Local 70B",
            "Nube principal"
          ],
          "rows": [
            {
              "Tipo de tarea": "Preguntas sencillas",
              "Local 7B": "Suficiente",
              "Local 70B": "Buena",
              "Nube principal": "Excelente"
            },
            {
              "Tipo de tarea": "Explicar código",
              "Local 7B": "Suficiente",
              "Local 70B": "Buena",
              "Nube principal": "Excelente"
            },
            {
              "Tipo de tarea": "Razonamiento por pasos",
              "Local 7B": "Débil",
              "Local 70B": "Suficiente",
              "Nube principal": "Excelente"
            },
            {
              "Tipo de tarea": "Matemáticas avanzadas",
              "Local 7B": "Débil",
              "Local 70B": "Suficiente",
              "Nube principal": "Buena"
            },
            {
              "Tipo de tarea": "Textos largos",
              "Local 7B": "Suficiente",
              "Local 70B": "Buena",
              "Nube principal": "Excelente"
            },
            {
              "Tipo de tarea": "Actualidad",
              "Local 7B": "Nada sin búsqueda",
              "Local 70B": "Nada sin búsqueda",
              "Nube principal": "Buena con búsqueda web"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "¿Cuándo importa la calidad?",
          "decisionBlock": {
            "title": "¿Cuándo importa la calidad?",
            "localIf": [
              "Resúmenes, preguntas sencillas o explicar código",
              "Las pequeñas diferencias no tienen consecuencias"
            ],
            "cloudIf": [
              "Análisis complejos, legales o financieros",
              "La calidad afecta a clientes o ingresos"
            ],
            "quick": [
              "Trabajo crítico: el mejor modelo y revisión",
              "Tareas sencillas: prueba primero en local"
            ]
          }
        },
        "speed": {
          "title": "¿Qué velocidad tiene un LLM local frente a las API en la nube?",
          "content": [
            "**En hardware corriente, la generación local es más lenta.** Como estimación, un 7B produce 10–25 tokens/s en la CPU de un portátil, frente a 80–150 tokens/s de una API en la nube. Una GPU rápida como la NVIDIA RTX 4090 puede llegar a unos 130–160 tokens/s con ese modelo pequeño. PromptQuorum no ha medido estas cifras.",
            "A partir de 20 tokens/s el chat se usa bien. La diferencia pesa al procesar cientos de documentos. Si el modelo no cabe en la memoria de la GPU y pasa a la CPU, se vuelve mucho más lento."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-es.webp",
          "imageCaption": "Velocidad estimada: CPU local, GPU local y API en la nube"
        },
        "whenSpeedMatters": {
          "title": "¿Cuándo importa la velocidad?",
          "decisionBlock": {
            "title": "¿Cuándo importa la velocidad?",
            "localIf": [
              "Chat donde bastan 10–25 tokens/s",
              "La privacidad pesa más que la velocidad"
            ],
            "cloudIf": [
              "Grandes lotes de documentos",
              "Muchos usuarios necesitan respuestas rápidas"
            ],
            "quick": [
              "Chat: local vale",
              "Mucho volumen: nube"
            ]
          }
        },
        "hardware": {
          "title": "¿Qué hardware necesitas para un LLM local?",
          "content": [
            "**La memoria es el principal límite de hardware de la IA local.** El modelo y su contexto deben caber en la VRAM (memoria unificada en Apple Silicon) para ir rápido. Más contexto exige más memoria. Mira la [guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide).",
            "Un modelo 70B cuantizado en Q4 necesita unos 40–48 GB. El Mac Studio de agosto de 2026 ofrece hasta 128 GB con M5 Max (desde $2,499 el modelo base) y hasta 512 GB con M5 Ultra. Precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.",
            "Sin una GPU adecuada, quédate en modelos pequeños de unos 3B–8B. Los portátiles se frenan con cargas largas y el modelo compite por la memoria con otros programas."
          ],
          "columns": [
            "Hardware",
            "Tamaño de modelo práctico (Q4)",
            "Qué esperar"
          ],
          "rows": [
            {
              "Hardware": "Portátil, 8 GB de RAM",
              "Tamaño de modelo práctico (Q4)": "3B–8B",
              "Qué esperar": "Tareas simples; poco margen para otros programas"
            },
            {
              "Hardware": "Portátil, 16 GB de RAM",
              "Tamaño de modelo práctico (Q4)": "Hasta unos 14B",
              "Qué esperar": "Bien para textos y resúmenes habituales"
            },
            {
              "Hardware": "Apple Silicon, 18–36 GB",
              "Tamaño de modelo práctico (Q4)": "14B a unos 30B",
              "Qué esperar": "Cómodo para el día a día"
            },
            {
              "Hardware": "GPU con 24 GB de VRAM",
              "Tamaño de modelo práctico (Q4)": "Clase 30B aprox.",
              "Qué esperar": "Rápido; un 70B no cabe entero"
            },
            {
              "Hardware": "48 GB o más",
              "Tamaño de modelo práctico (Q4)": "70B",
              "Qué esperar": "Más cerca de la nube, sin igualarla"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-es.svg",
          "imageCaption": "Hardware necesario según el tamaño del modelo, de 7B a 70B en Q4 (estimaciones)."
        },
        "whenHardwareMatters": {
          "title": "¿Cuándo importa el hardware?",
          "decisionBlock": {
            "title": "¿Cuándo importa el hardware?",
            "localIf": [
              "Tienes 16 GB de memoria o más",
              "Puedes comprar una GPU o un Mac con más memoria"
            ],
            "cloudIf": [
              "Tu equipo tiene 8 GB o menos y no se puede ampliar",
              "No quieres mantener hardware"
            ],
            "quick": [
              "8 GB: modelos locales pequeños o nube",
              "40 GB o más: un 70B local es posible"
            ]
          }
        },
        "noInternet": {
          "title": "¿Por qué un LLM local no accede a información en tiempo real?",
          "content": [
            "**Un modelo local tiene una fecha de corte.** Meta indica, por ejemplo, diciembre de 2023 para Llama 3.1. Por sí solo no puede abrir páginas ni consultar noticias o precios.",
            "Se puede añadir con herramientas: búsqueda en documentos (RAG) sobre tus archivos o un complemento de búsqueda web en algunas interfaces. Entonces las búsquedas salen a internet.",
            "Los asistentes en la nube suelen traer búsqueda web, lo más sencillo para noticias o comparativas recientes. Mira [LLM locales vs API en la nube](/es/local-llms/local-llms-vs-cloud-apis)."
          ]
        },
        "whenRealtimeMatters": {
          "title": "¿Cuándo importa la información en tiempo real?",
          "decisionBlock": {
            "title": "¿Cuándo importa la información en tiempo real?",
            "localIf": [
              "Trabajas con tus documentos, código o archivos",
              "Te vale un conocimiento anterior"
            ],
            "cloudIf": [
              "Necesitas precios, noticias o datos de mercado",
              "Necesitas artículos recientes o páginas en vivo"
            ],
            "quick": [
              "Datos en vivo: nube o búsqueda",
              "Solo datos propios: local vale"
            ]
          }
        },
        "setup": {
          "title": "¿Cuesta configurar y mantener un LLM local?",
          "content": [
            "**Una API en la nube pide una cuenta, una clave y una petición.** Un LLM local pide un motor como [Ollama](/es/local-llms/run-first-local-llm) o LM Studio, descargar varios gigabytes y a veces arreglar controladores. Calcula unos 10–40 minutos la primera vez (estimación).",
            "Luego hay que mantenerlo: actualizar, bajar modelos nuevos y revisar la compatibilidad tras actualizar el sistema. Mira [cómo instalar Ollama](/es/local-llms/run-first-local-llm) y, si falla algo, [solución de problemas](/es/local-llms/troubleshooting-local-llm-setup)."
          ],
          "image": "/images/local-llm-limitations-setup-time-es.svg",
          "imageCaption": "Tiempo de instalación: unos 10–40 minutos en local, unos 5 con API en la nube (estimaciones)."
        },
        "whenSetupMatters": {
          "title": "¿Cuándo importa la configuración?",
          "decisionBlock": {
            "title": "¿Cuándo importa la configuración?",
            "localIf": [
              "Sabes resolver problemas de software",
              "Tienes tiempo para instalar y actualizar"
            ],
            "cloudIf": [
              "No quieres gestionar infraestructura",
              "Usuarios sin perfil técnico deben usarlo sin más"
            ],
            "quick": [
              "Te gusta trastear: local vale",
              "Producto para otros: la nube da menos trabajo"
            ]
          }
        },
        "contextWindow": {
          "title": "¿Qué ventana de contexto tienen los LLM locales?",
          "content": [
            "**El primer límite suele ser el ajuste de la aplicación, no el modelo.** El contexto por defecto de Ollama es de 4k tokens con menos de 24 GiB de VRAM, 32k entre 24 y 48 GiB y 256k desde 48 GiB.",
            "Puedes subirlo con el control de la aplicación de Ollama o con `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. Un contexto largo usa más memoria. Llama 3.1 admite hasta 128k tokens.",
            "Los modelos actuales de Claude y los principales de OpenAI ofrecen cerca de 1 M de tokens. Para libros o bases de código grandes, es más práctico usar la nube o dividir el texto."
          ]
        },
        "whenContextMatters": {
          "title": "¿Cuándo importa el contexto?",
          "decisionBlock": {
            "title": "¿Cuándo importa el contexto?",
            "localIf": [
              "Tus peticiones son de pocos miles de tokens",
              "Puedes dividir los documentos largos"
            ],
            "cloudIf": [
              "Procesas libros enteros o grandes bases de código",
              "Analizas horas de transcripciones de una vez"
            ],
            "quick": [
              "Entradas cortas: local",
              "Entradas muy largas: nube o dividir"
            ]
          }
        },
        "regionalContext": {
          "title": "Consideraciones regionales: LLM locales vs en la nube",
          "content": [
            "**UE (RGPD):** la inferencia local evita enviar las peticiones a un proveedor de nube, lo que puede simplificar las transferencias de datos. No basta para cumplir la norma: siguen haciendo falta base jurídica y medidas de seguridad.",
            "**Japón:** en empresas, revisa las AI Guidelines for Business (METI y MIC), tanto en local como en la nube.",
            "**China:** la Ley de Seguridad de Datos y la Ley de Protección de Información Personal condicionan las transferencias al extranjero. En local las peticiones se quedan en tus sistemas, pero hay otras obligaciones.",
            "Es información general, no asesoramiento legal."
          ]
        },
        "whenCloud": {
          "title": "¿Cuándo usar una API en la nube en vez de un LLM local?",
          "items": [
            "**Se necesita la máxima calidad:** código complejo, análisis profundo o documentos importantes. Mira [LLM locales vs API en la nube](/es/local-llms/local-llms-vs-cloud-apis).",
            "**Se necesita información actual:** noticias, datos en vivo o páginas web.",
            "**Hay poco tiempo:** para un prototipo, una clave de API es más rápida que instalar en local.",
            "**El hardware es limitado:** con 4–8 GB de RAM solo van bien los modelos pequeños.",
            "**Los documentos son muy largos:** el contexto grande es más fácil en la nube.",
            "**Quieres comparar antes:** [PromptQuorum](/es) envía un prompt a tu modelo de Ollama y a 25+ modelos en la nube."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "Cuándo NO usar LLM locales",
          "content": [
            "Un LLM local es mala elección en estos casos:",
            "",
            "**Razonamiento complejo en varios pasos:** los modelos pequeños suelen perder el hilo.",
            "",
            "**Información actual:** sin búsqueda, el modelo no conoce hechos recientes.",
            "",
            "**Decisiones legales o médicas:** los errores salen caros; toda respuesta necesita revisión experta.",
            "",
            "**Productos públicos con disponibilidad prometida:** tendrías que operar y vigilar los servidores.",
            "",
            "**Grandes lotes con prisa:** un solo equipo puede tardar horas."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "Mejor opción según el caso de uso",
          "content": [
            "- **Privacidad:** local (Ollama con un modelo que quepa en tu memoria)",
            "- **Razonamiento y código más difíciles:** modelo principal en la nube",
            "- **Peticiones simples baratas:** modelo pequeño en la nube o local, según el volumen",
            "- **Volumen alto y constante:** local, si ya tienes el hardware",
            "- **Para decidir:** [PromptQuorum](/es) compara local y nube con tus prompts"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "Datos rápidos: local vs nube",
          "columns": [
            "Métrica",
            "LLM local (CPU)",
            "LLM local (GPU)",
            "API en la nube"
          ],
          "rows": [
            {
              "Métrica": "Velocidad (estimación)",
              "LLM local (CPU)": "10–25 tokens/s",
              "LLM local (GPU)": "50–160 tokens/s",
              "API en la nube": "80–150 tokens/s"
            },
            {
              "Métrica": "Tamaño de modelo",
              "LLM local (CPU)": "Modelos pequeños",
              "LLM local (GPU)": "Limitado por la VRAM",
              "API en la nube": "Los mayores del proveedor"
            },
            {
              "Métrica": "Memoria",
              "LLM local (CPU)": "8–16 GB de RAM",
              "LLM local (GPU)": "8–24 GB de VRAM",
              "API en la nube": "Ninguna por tu parte"
            },
            {
              "Métrica": "Instalación (estimación)",
              "LLM local (CPU)": "10–40 minutos",
              "LLM local (GPU)": "10–60 minutos",
              "API en la nube": "Unos 5 minutos"
            },
            {
              "Métrica": "Contexto por defecto",
              "LLM local (CPU)": "4k en Ollama",
              "LLM local (GPU)": "4k–32k en Ollama",
              "API en la nube": "Cerca de 1 M"
            },
            {
              "Métrica": "Coste",
              "LLM local (CPU)": "Electricidad y PC actual",
              "LLM local (GPU)": "$800–2,000+ en hardware",
              "API en la nube": "$5–50/mes (uso ligero)"
            },
            {
              "Métrica": "Web en vivo",
              "LLM local (CPU)": "Con herramientas",
              "LLM local (GPU)": "Con herramientas",
              "API en la nube": "A menudo integrada"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "Preguntas frecuentes sobre las limitaciones de los LLM locales",
          "faqs": [
            {
              "q": "¿Debo usar un LLM local o una API en la nube?",
              "a": "Local si las peticiones deben quedarse en tu equipo. Nube si necesitas la mejor calidad o información actual. Si dudas, envía con PromptQuorum un prompt a tu Ollama local y a 25+ modelos en la nube y compara."
            },
            {
              "q": "¿Un LLM local es más rápido que una API en la nube?",
              "a": "En hardware corriente normalmente no. Como estimación, 10–25 tokens/s para un 7B en CPU y 80–150 tokens/s en la nube. Una GPU rápida como la RTX 4090 (unos $2,575–3,010 de segunda mano) puede igualarla con modelos pequeños."
            },
            {
              "q": "¿Sale más barato un LLM local que pagar una API?",
              "a": "Depende del volumen. Divide el precio del hardware (a menudo $800–2,000) entre tu factura mensual de API menos la electricidad y tendrás los meses de amortización. Con $5–50 al mes suele ganar la nube."
            },
            {
              "q": "¿Cuándo usar un LLM local en lugar de la nube?",
              "a": "Cuando los datos deben quedarse en el dispositivo, trabajas sin conexión, las tareas son rutinarias y tienes memoria suficiente. Nube para razonamiento difícil, información actual, documentos muy largos o hardware flojo."
            },
            {
              "q": "¿Cuáles son las principales limitaciones de los LLM locales?",
              "a": "Seis: peor razonamiento, lentitud en hardware corriente, memoria para modelos grandes, sin datos en vivo integrados, instalación y mantenimiento, y contexto más corto en la mayoría de equipos personales."
            },
            {
              "q": "¿Tienen restricciones los modelos de IA locales?",
              "a": "No hay límites de peticiones ni cuotas de tokens de un proveedor. Sí hay restricciones: cada modelo tiene licencia (Llama tiene su licencia comunitaria y su política de uso) y el entrenamiento de seguridad puede hacer que rechace peticiones."
            },
            {
              "q": "¿Por qué mi LLM local está limitado en tokens?",
              "a": "Casi siempre por el ajuste de contexto. Ollama empieza con 4k tokens con menos de 24 GiB de VRAM. Sube el control o define OLLAMA_CONTEXT_LENGTH. El tope lo marcan el modelo y tu memoria."
            },
            {
              "q": "¿Qué diferencia hay entre un modelo 7B y uno 70B?",
              "a": "El grande es claramente mejor pero pide más memoria. Meta da para Llama 3.1 8B y 70B 69,4 frente a 83,6 en MMLU y 51,9 frente a 68,0 en MATH. El 70B necesita unos 40–48 GB en Q4 y el 8B unos 8 GB."
            },
            {
              "q": "¿En qué se diferencia un LLM local de la API de OpenAI?",
              "a": "Con la API tu prompt va al proveedor, que ejecuta el modelo y factura por token. En local no hay factura por token y funciona sin conexión, pero con modelos más pequeños y mantenimiento propio."
            },
            {
              "q": "¿Qué es un LLM privado o autoalojado?",
              "a": "Un modelo que ejecutas en tu equipo o servidor en vez de una API pública, de modo que controlas a dónde van los datos. Para un equipo se suman control de acceso, actualizaciones, monitorización y memoria de GPU suficiente."
            },
            {
              "q": "¿Puedo ejecutar un modelo 70B en mi portátil?",
              "a": "Normalmente no. Un 70B necesita unos 40–48 GB en Q4 (estimación), así que un portátil de 16 GB se queda corto. Los portátiles con 64 GB o más de memoria unificada pueden cargarlo, aunque la velocidad depende del chip. En la mayoría, un modelo 7–8B o 13B es la opción práctica."
            },
            {
              "q": "¿Cuáles son los mejores LLM locales?",
              "a": "No hay un único mejor modelo. Entre las familias de pesos abiertos están Llama, Qwen, Mistral, Gemma y gpt-oss. Elige un tamaño que quepa en tu memoria y pruébalo con tus tareas. Consulta nuestro [resumen de LLM locales](/es/local-llms/best-local-llms)."
            },
            {
              "q": "¿Puedo usar un LLM local sin conexión?",
              "a": "Sí. Una vez descargados la aplicación y el modelo, la inferencia funciona en tu equipo sin internet. La búsqueda web, los modelos en la nube y las actualizaciones siguen necesitando conexión."
            },
            {
              "q": "¿Cuál es la ventana de contexto máxima en local?",
              "a": "Depende del modelo y de tu memoria. Llama 3.1 admite hasta 128K tokens, pero Ollama empieza con 4k por debajo de 24 GiB de VRAM, 32k entre 24 y 48 GiB y 256k a partir de 48 GiB. Los modelos insignia actuales en la nube ofrecen cerca de 1 millón de tokens."
            },
            {
              "q": "¿Necesito una GPU para LLM locales?",
              "a": "No, los modelos pequeños funcionan en CPU, pero despacio: unos 10–25 tokens/s con un 7B (estimación). Una GPU o Apple Silicon hace el chat mucho más cómodo."
            },
            {
              "q": "¿Cuánto cuesta un LLM local?",
              "a": "El software y muchos modelos de pesos abiertos se descargan gratis, según sus licencias. El coste está en el hardware, a menudo $800–2,000, y la electricidad. Como referencia, los precios de lista de Claude van de $0.10 a $8 por millón de tokens de entrada y de $0.50 a $40 por millón de salida."
            },
            {
              "q": "¿Ollama o LM Studio?",
              "a": "Ollama encaja con la línea de comandos, los scripts y servir una API. LM Studio encaja si prefieres una interfaz gráfica y también ofrece un servidor local. Ambos ejecutan modelos de pesos abiertos. Consulta [Ollama frente a LM Studio](/es/local-llms/ollama-vs-lm-studio)."
            },
            {
              "q": "¿Puedo ejecutar modelos GPT en local?",
              "a": "No los modelos GPT insignia: OpenAI los ofrece mediante su API y sus aplicaciones. Sí publica los modelos de pesos abiertos gpt-oss con licencia Apache 2.0; según OpenAI, gpt-oss-20b funciona con 16 GB de memoria y gpt-oss-120b en una sola GPU de 80 GB."
            },
            {
              "q": "¿Cuánto se tarda en instalar un LLM local?",
              "a": "Unos 10–40 minutos como estimación: pocos minutos para instalar Ollama o LM Studio y después la descarga del modelo, según su tamaño y tu conexión. Los problemas con controladores de GPU pueden alargarlo."
            },
            {
              "q": "¿Se aplica el RGPD a un LLM local?",
              "a": "Sí. El RGPD se aplica al tratamiento de datos personales, se ejecute donde se ejecute el modelo. En local los prompts no van a un proveedor de modelos, pero sigues necesitando base jurídica, medidas de seguridad y documentación. Consulta a tu delegado de protección de datos."
            },
            {
              "q": "¿Es adecuado un LLM local para una pequeña empresa?",
              "a": "Puede serlo para borradores y resúmenes internos cuando los datos deben quedarse en casa. Cuenta con hardware, mantenimiento, control de acceso y revisión de resultados. Para atención a clientes o tareas exigentes, compara con un servicio en la nube con acuerdo de encargo del tratamiento."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "Fuentes",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- Valores por defecto y ajuste de la longitud de contexto",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- Benchmarks, contexto y fecha de corte (datos del desarrollador)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- Modelos Claude actuales, contexto y precios de lista",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- Modelos actuales de OpenAI y ventanas de contexto",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Condiciones de la licencia de Llama 3.1",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Opciones de memoria del Mac Studio",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- Licencia y memoria necesaria de los modelos abiertos gpt-oss (datos del desarrollador)"
          ]
        },
        "commonMistakes": {
          "title": "Errores comunes sobre los LLM locales",
          "items": [
            "**Esperar que un 7B iguale a un modelo principal:** pruébalo antes con tus tareas reales.",
            "**Ignorar la memoria:** revisa los [requisitos de hardware](/es/local-llms/local-llm-hardware-guide) antes de descargar.",
            "**Dejar el contexto por defecto:** los documentos largos se recortan.",
            "**Olvidar el mantenimiento:** actualizaciones y controladores forman parte del coste."
          ]
        },
        "relatedReading": {
          "id": "related-reading",
          "title": "Lecturas relacionadas",
          "items": [
            "[Entender qué son los LLMs locales y cómo funcionan en tu hardware](/es/local-llms/what-are-local-llms) — Conceptos básicos, arquitectura y diferencias clave con los modelos en la nube",
            "[Comparar LLMs locales vs APIs en la nube: cuándo usar cada enfoque](/es/local-llms/local-llms-vs-cloud-apis) — Análisis de compensaciones, comparación de costos y guía de decisión",
            "[Encontrar los mejores modelos de LLM local para principiantes con hardware limitado](/es/local-llms/best-beginner-local-llm-models) — Recomendaciones de modelos, requisitos de VRAM y opciones de configuración",
            "[Explorar los mejores LLMs locales disponibles en 2026](/es/local-llms/best-local-llms) — Los mejores modelos, puntuaciones de benchmarks y comparaciones de rendimiento"
          ]
        }
      }
    },
    ar: {
      "freshness_tier": "semi_annual",
      "designSkin": "hub",
      "theme": "Getting Started",
      "title": "⁨LLM⁩ المحلي مقابل واجهة ⁨API⁩ السحابية: متى تستخدم كلًا منهما (مقارنة ⁨2026⁩)",
      "seoTitle": "قيود ⁨LLM⁩ المحلي مقابل السحابة: متى تختار كلًا منهما",
      "intro": "نموذج LLM المحلي هو نموذج مثل Llama أو Qwen أو Mistral يعمل على حاسوبك عبر Ollama أو LM Studio أو llama.cpp. ومقارنةً بالواجهات السحابية له ستة قيود عملية: الجودة في المهام الصعبة، والسرعة، والذاكرة، والبيانات الآنية، وجهد الإعداد، وطول السياق. توضح هذه الصفحة متى يهم كل قيد ومتى يظل الذكاء الاصطناعي المحلي هو الخيار الأفضل.",
      "metaDescription": "قيود نموذج LLM المحلي مقارنة بواجهات API السحابية: الجودة والسرعة والذاكرة وطول السياق والبيانات الآنية، مع جدول يوضح المهام المناسبة لكل منهما.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-ar.webp",
      "twitterDescription": "قيود نموذج LLM المحلي مقارنة بواجهات API السحابية: الجودة والسرعة والذاكرة وطول السياق والبيانات الآنية، مع جدول يوضح المهام المناسبة لكل منهما.",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**تتأخر نماذج LLM المحلية عن النماذج السحابية الكبيرة في جودة الاستدلال وطول السياق والسرعة على العتاد العادي، ولا تصل وحدها إلى المعلومات الحديثة.** وهي مناسبة للمهام الخاصة والمنفصلة عن الإنترنت والمتكررة؛ أما حين تهم الدقة القصوى أو المستندات الطويلة جدًا أو البيانات الحديثة فالأفضل واجهة API سحابية.",
      "audience": "المبتدئون الذين يُشغِّلون أول نموذج LLM محلي على أجهزة المستهلك",
      "readTime": "8 دقائق للقراءة",
      "educationalLevel": "Beginner",
      "primaryTerm": "قيود LLM المحلي",
      "toc": [
        {
          "label": "في جملة واحدة",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "بكلمات بسيطة",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "النقاط الرئيسية",
          "anchor": "#key-takeaways"
        },
        {
          "label": "قرار سريع: محلي مقابل سحابة",
          "anchor": "#quick-decision"
        },
        {
          "label": "متى لا تستخدم نماذج LLM المحلية",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "أفضل LLM محلي حسب حالة الاستخدام",
          "anchor": "#best-choice"
        },
        {
          "label": "حقائق سريعة",
          "anchor": "#quick-facts"
        },
        {
          "label": "الأسئلة الشائعة حول نماذج LLM المحلية",
          "anchor": "#faq"
        }
      ],
      "quickAnswerTop": {
        "ar": {
          "question": "ما قيود نموذج LLM المحلي مقارنة بواجهة API السحابية؟",
          "answer": "ستة قيود عملية: استدلال أضعف، وإخراج أبطأ على العتاد العادي، وذاكرة كبيرة للنماذج الضخمة، ولا وصول مدمج للويب، وإعداد أكثر، وسياق أقصر غالبًا. استخدم المحلي للمهام الخاصة والمنفصلة والروتينية، والسحابة للاستدلال الصعب والمعلومات الحديثة.",
          "bullets": [
            "الجودة: وفق بطاقة Meta يسجل Llama 3.1 8B نتيجة 69.4 في MMLU ونموذج 70B نتيجة 83.6",
            "السرعة: معالج الحاسوب المحمول أبطأ عدة مرات من الواجهة السحابية (تقدير)",
            "السياق: يبدأ Ollama بـ 4k رمز عند ذاكرة رسومية أقل من 24 GiB",
            "البيانات الآنية: دون أداة بحث لا يعرف النموذج شيئًا بعد تاريخ تدريبه",
            "المحلي للخصوصية والروتين، والسحابة للمهام الصعبة"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "عرض تفاعلي من 14 شريحة (بالإنجليزية) عن قيود النماذج المحلية: الجودة (أرقام Meta للنموذجين 8B و70B)، والسرعة، ومتطلبات الذاكرة، والبيانات الحديثة، والإعداد، ومتى تختار المحلي أو السحابة. السرعات وأحجام الذاكرة والأزمنة تقديرية. ويمكن طباعته بصيغة PDF.",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "في جملة واحدة",
          "content": [
            "تتخلى نماذج LLM المحلية عن بعض الجودة والسرعة والبيانات الآنية مقابل الخصوصية والتحكم في التكلفة."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "بكلمات بسيطة",
          "content": [
            "<strong>النماذج المحلية:</strong> تنزّل نموذجًا على حاسوبك (عبر Ollama أو LM Studio) وتُعالج الطلبات عليه. العيوب: حدود العتاد، والبطء على الأجهزة المتواضعة، وجهد الإعداد.",
            "<strong>الواجهات السحابية (OpenAI GPT وAnthropic Claude):</strong> ترسل النص إلى خادم بعيد، فتحصل على نماذج أكبر وسياق طويل وتدفع لكل رمز.",
            "<strong>القرار:</strong> المحلي للمهام الخاصة وللعمل دون اتصال، والسحابة لأصعب المهام وللمعلومات الحديثة."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "تمنحك نماذج LLM المحلية الخصوصية والعمل دون اتصال وبلا رسوم لكل رمز؛ والمقابل أداء أضعف في المهام الصعبة، وبطء على العتاد العادي، وغياب الوصول المدمج إلى الويب."
            },
            {
              "type": "plain-terms",
              "text": "مع الذكاء الاصطناعي المحلي تُعالج طلباتك على جهازك لا لدى مزود سحابي. والثمن هو العتاد وجهد الإعداد ونموذج أضعف عادةً من أكبر النماذج السحابية."
            }
          ],
          "items": [
            "فجوة الجودة: النماذج المحلية الصغيرة أدنى بوضوح من الكبيرة. تذكر Meta أن Llama 3.1 يسجل في MMLU ‏69.4 (8B) مقابل 83.6 (70B).",
            "السرعة: نحو 10–25 رمزًا/ثانية لنموذج 7B على معالج حاسوب محمول، و80–150 رمزًا/ثانية لواجهة سحابية (تقديرات).",
            "لا ويب افتراضيًا: لا يعرف النموذج المحلي إلا بيانات تدريبه ما لم تربطه بأداة بحث أو مستندات.",
            "الذاكرة: يحتاج نموذج 70B إلى نحو 40–48 GB، وتعمل نماذج 7B–8B على 8–16 GB.",
            "السياق: يبدأ Ollama بـ 4k رمز دون 24 GiB من الذاكرة الرسومية، بينما تقدم النماذج الرئيسية الحالية من Claude وOpenAI نحو مليون رمز."
          ]
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "نموذج محلي أم سحابي: أيهما تستخدم؟",
          "content": [
            "**استخدم نموذجًا محليًا إذا:**",
            "- كان لا يجوز إرسال الطلبات إلى مزود خارجي",
            "- لم ترغب في الدفع لكل رمز",
            "- كانت مهامك روتينية (تلخيص وتصنيف وصياغة أولية)",
            "",
            "**استخدم نموذجًا سحابيًا إذا:**",
            "- احتجت إلى أقوى استدلال أو برمجة",
            "- احتجت إلى معلومات حديثة",
            "- احتجت إلى سياق طويل جدًا دون شراء عتاد",
            "",
            "**قاعدة سريعة:**",
            "- البيانات الحساسة: ابدأ محليًا",
            "- أصعب المهام: ابدأ بالسحابة",
            "- عند التردد: جرّب الاثنين عبر [PromptQuorum](/ar)"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "مصفوفة القرار: المحلي مقابل السحابي",
          "columns": [
            "المهمة",
            "LLM المحلي",
            "API السحابية",
            "الأنسب"
          ],
          "rows": [
            {
              "المهمة": "بيانات حساسة",
              "LLM المحلي": "تُعالج على جهازك",
              "API السحابية": "تُرسل إلى المزود (راجع العقد)",
              "الأنسب": "المحلي"
            },
            {
              "المهمة": "محادثة سريعة",
              "LLM المحلي": "حسب العتاد",
              "API السحابية": "سريعة في التشغيل العادي",
              "الأنسب": "السحابة"
            },
            {
              "المهمة": "برمجة واستدلال صعب",
              "LLM المحلي": "أضعف خصوصًا الصغيرة",
              "API السحابية": "أقوى النماذج المتاحة",
              "الأنسب": "السحابة"
            },
            {
              "المهمة": "تلخيص المستندات",
              "LLM المحلي": "يكفي غالبًا 7B–14B",
              "API السحابية": "تعمل جيدًا أيضًا",
              "الأنسب": "كلاهما"
            },
            {
              "المهمة": "تكلفة الرموز",
              "LLM المحلي": "لا توجد؛ عتاد وكهرباء",
              "API السحابية": "الدفع لكل رمز",
              "الأنسب": "المحلي عند الحجم الكبير"
            },
            {
              "المهمة": "دون اتصال",
              "LLM المحلي": "يعمل بلا إنترنت",
              "API السحابية": "يتطلب الإنترنت",
              "الأنسب": "المحلي"
            },
            {
              "المهمة": "مستندات طويلة جدًا",
              "LLM المحلي": "محدود بالذاكرة",
              "API السحابية": "نحو مليون رمز للنماذج الرئيسية",
              "الأنسب": "السحابة"
            },
            {
              "المهمة": "ضمان التوفر",
              "LLM المحلي": "مسؤوليتك",
              "API السحابية": "حسب شروط المزود",
              "الأنسب": "السحابة"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "شجرة قرار في 30 ثانية",
          "content": [
            "**س1: هل يجب أن تبقى البيانات لديك (قانونية أو طبية أو سرية)؟**",
            "- نعم: **استخدم المحلي.** بقاء الطلبات على جهازك هو الميزة الأهم.",
            "- لا: السؤال التالي.",
            "",
            "**س2: هل تحتاج معلومات حديثة (أخبار وأسعار)؟**",
            "- نعم: **استخدم السحابة** أو أضف أداة بحث.",
            "- لا: السؤال التالي.",
            "",
            "**س3: هل لديك 40 GB من الذاكرة أو أكثر لنموذج كبير؟**",
            "- نعم: **جرّب 70B محليًا** وقارن على مهامك.",
            "- لا: للمهام الصعبة **استخدم السحابة.**",
            "",
            "**س4: ما زلت مترددًا؟** [جرّب الاثنين عبر PromptQuorum](/ar)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "ما زلت مترددًا؟ جرّب قبل الالتزام",
          "content": [
            "إذا ترددت بين المحلي والسحابي في مهمة معينة، يمكنك عبر [PromptQuorum المجاني](/ar):"
          ],
          "items": [
            "إرسال موجّه واحد إلى Ollama المحلي وأكثر من 25 نموذجًا سحابيًا",
            "مقارنة جودة الإجابات جنبًا إلى جنب",
            "معاينة فروق السرعة والتكلفة والجودة على بياناتك",
            "اتخاذ القرار بناءً على النتائج لا النظرية"
          ]
        },
        "qualityGap": {
          "title": "لماذا تضعف النماذج المحلية في المهام المعقدة؟",
          "content": [
            "**الجودة في المهام الصعبة هي غالبًا أكبر قيد.** تعمل نماذج مثل سلسلة GPT-6 من OpenAI وClaude Opus 5.6 من Anthropic في مراكز البيانات، وهي أكبر بكثير مما يتسع له حاسوب مكتبي.",
            "الحجم مهم بين النماذج المحلية أيضًا. تذكر بطاقة Meta أن Llama 3.1 8B Instruct يسجل 69.4 في MMLU و72.6 في HumanEval و51.9 في MATH، ونسخة 70B تسجل 83.6 و80.5 و68.0. هذه أرقام المطوّر لعائلة نماذج من 2024، والنماذج المفتوحة الأحدث تختلف.",
            "تعتمد الفجوة على المهمة. التلخيص والأسئلة البسيطة والترجمة تنجح محليًا في الغالب، بينما يظهر الفرق في الاستدلال متعدد الخطوات والرياضيات المتقدمة وأعمال البرمجة الكبيرة. والهلوسة تصيب الاثنين، راجع [حدود الذكاء الاصطناعي: ما لا تستطيع LLM فعله](/ar/prompt-engineering/ai-limitations-what-llms-cant-do)."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-ar.webp",
          "imageCaption": "الجودة محليًا وسحابيًا حسب المهمة (تقييم تحريري لا معيار قياسي)",
          "columns": [
            "نوع المهمة",
            "محلي 7B",
            "محلي 70B",
            "سحابي رئيسي"
          ],
          "rows": [
            {
              "نوع المهمة": "أسئلة بسيطة",
              "محلي 7B": "مقبول",
              "محلي 70B": "جيد",
              "سحابي رئيسي": "ممتاز"
            },
            {
              "نوع المهمة": "شرح الشيفرة",
              "محلي 7B": "مقبول",
              "محلي 70B": "جيد",
              "سحابي رئيسي": "ممتاز"
            },
            {
              "نوع المهمة": "استدلال متعدد الخطوات",
              "محلي 7B": "ضعيف",
              "محلي 70B": "مقبول",
              "سحابي رئيسي": "ممتاز"
            },
            {
              "نوع المهمة": "رياضيات متقدمة",
              "محلي 7B": "ضعيف",
              "محلي 70B": "مقبول",
              "سحابي رئيسي": "جيد"
            },
            {
              "نوع المهمة": "كتابة طويلة",
              "محلي 7B": "مقبول",
              "محلي 70B": "جيد",
              "سحابي رئيسي": "ممتاز"
            },
            {
              "نوع المهمة": "أحداث جارية",
              "محلي 7B": "لا شيء دون بحث",
              "محلي 70B": "لا شيء دون بحث",
              "سحابي رئيسي": "جيد مع بحث الويب"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "متى تهم جودة المخرجات؟",
          "decisionBlock": {
            "title": "متى تهم جودة المخرجات؟",
            "localIf": [
              "التلخيص أو الأسئلة البسيطة أو شرح شيفرة موجودة",
              "الفروق الصغيرة في الجودة بلا أثر"
            ],
            "cloudIf": [
              "تحليلات معقدة قانونية أو مالية",
              "الجودة تؤثر في العملاء أو الإيرادات"
            ],
            "quick": [
              "عمل عالي المخاطر: أقوى نموذج مع مراجعة",
              "مهام بسيطة: جرّب المحلي أولًا"
            ]
          }
        },
        "speed": {
          "title": "ما سرعة النماذج المحلية مقارنة بالواجهات السحابية؟",
          "content": [
            "**على العتاد العادي يكون التوليد المحلي أبطأ.** تقديريًا ينتج نموذج 7B من 10 إلى 25 رمزًا/ثانية على معالج حاسوب محمول، مقابل 80–150 رمزًا/ثانية لواجهة سحابية. وقد تبلغ بطاقة سريعة مثل NVIDIA RTX 4090 نحو 130–160 رمزًا/ثانية مع النموذج الصغير نفسه. لم يقِس PromptQuorum هذه القيم.",
            "عند 20 رمزًا/ثانية فأكثر تكون المحادثة مقبولة. تظهر الفجوة في معالجة مئات المستندات دفعة واحدة. وإذا لم يتسع النموذج لذاكرة البطاقة وانتقل جزء منه إلى المعالج تباطأ كثيرًا."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-ar.webp",
          "imageCaption": "السرعة التقديرية: معالج محلي وبطاقة محلية وواجهة سحابية"
        },
        "whenSpeedMatters": {
          "title": "متى تهم السرعة؟",
          "decisionBlock": {
            "title": "متى تهم السرعة؟",
            "localIf": [
              "محادثة تكفيها 10–25 رمزًا/ثانية",
              "الخصوصية أهم من السرعة"
            ],
            "cloudIf": [
              "دفعات كبيرة من المستندات",
              "مستخدمون كثيرون يحتاجون ردودًا سريعة"
            ],
            "quick": [
              "المحادثة: المحلي كافٍ",
              "الإنتاجية العالية: السحابة"
            ]
          }
        },
        "hardware": {
          "title": "ما العتاد اللازم لتشغيل نموذج LLM محلي؟",
          "content": [
            "**الذاكرة هي القيد العتادي الأول للذكاء الاصطناعي المحلي.** يجب أن يتسع النموذج وسياقه للذاكرة الرسومية (أو الموحدة في Apple Silicon) ليعمل بسرعة، وكلما طال السياق زادت الحاجة للذاكرة. راجع [دليل عتاد النماذج المحلية](/ar/local-llms/local-llm-hardware-guide).",
            "يحتاج نموذج 70B بتكميم Q4 إلى نحو 40–48 GB. ويوفر Mac Studio الصادر في أغسطس 2026 حتى 128 GB مع M5 Max (يبدأ الطراز الأساسي من $2,499) وحتى 512 GB مع M5 Ultra.",
            "دون بطاقة رسومية مناسبة اكتف بنماذج صغيرة نحو 3B–8B. وتخفض الحواسيب المحمولة أداءها تحت الحمل الطويل، ويتنافس النموذج مع البرامج الأخرى على الذاكرة."
          ],
          "columns": [
            "العتاد",
            "حجم النموذج العملي (Q4)",
            "المتوقع"
          ],
          "rows": [
            {
              "العتاد": "محمول، 8 GB RAM",
              "حجم النموذج العملي (Q4)": "3B–8B",
              "المتوقع": "مهام بسيطة وهامش ضيق للبرامج الأخرى"
            },
            {
              "العتاد": "محمول، 16 GB RAM",
              "حجم النموذج العملي (Q4)": "حتى نحو 14B",
              "المتوقع": "جيد للكتابة والتلخيص اليومي"
            },
            {
              "العتاد": "Apple Silicon ‏18–36 GB",
              "حجم النموذج العملي (Q4)": "من 14B إلى نحو 30B",
              "المتوقع": "مريح للاستخدام اليومي"
            },
            {
              "العتاد": "بطاقة بذاكرة 24 GB",
              "حجم النموذج العملي (Q4)": "فئة 30B تقريبًا",
              "المتوقع": "سريع؛ لا يتسع 70B كاملًا"
            },
            {
              "العتاد": "48 GB أو أكثر",
              "حجم النموذج العملي (Q4)": "70B",
              "المتوقع": "أقرب إلى السحابة دون أن يساويها"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-es.svg",
          "imageCaption": "متطلبات العتاد حسب حجم النموذج من 7B إلى 70B بتكميم Q4 (تقديرات، الرسم بالإسبانية)."
        },
        "whenHardwareMatters": {
          "title": "متى يهم العتاد؟",
          "decisionBlock": {
            "title": "متى يهم العتاد؟",
            "localIf": [
              "لديك 16 GB من الذاكرة أو أكثر",
              "يمكنك شراء بطاقة رسومية أو Mac بذاكرة أكبر"
            ],
            "cloudIf": [
              "جهازك 8 GB أو أقل ولا يمكن ترقيته",
              "لا تريد صيانة العتاد"
            ],
            "quick": [
              "8 GB: نماذج محلية صغيرة أو السحابة",
              "40 GB فأكثر: يصبح 70B المحلي ممكنًا"
            ]
          }
        },
        "noInternet": {
          "title": "لماذا لا تصل النماذج المحلية إلى المعلومات الآنية؟",
          "content": [
            "**للنموذج المحلي تاريخ توقف للتدريب.** تذكر Meta مثلًا ديسمبر 2023 لـ Llama 3.1. والنموذج وحده لا يفتح الصفحات ولا يتحقق من الأخبار أو الأسعار.",
            "يمكن إضافة ذلك بأدوات: البحث في مستنداتك (RAG) أو إضافة بحث ويب في بعض الواجهات، وعندها تُرسل عبارات البحث إلى الإنترنت.",
            "غالبًا ما تتضمن المساعدات السحابية بحث الويب، وهو أبسط للأخبار ومقارنات المنتجات الحديثة. راجع [النماذج المحلية مقابل الواجهات السحابية](/ar/local-llms/local-llms-vs-cloud-apis)."
          ]
        },
        "whenRealtimeMatters": {
          "title": "متى تهم المعلومات الآنية؟",
          "decisionBlock": {
            "title": "متى تهم المعلومات الآنية؟",
            "localIf": [
              "تعمل على مستنداتك أو شيفرتك أو أرشيفك",
              "تكفيك معرفة أقدم"
            ],
            "cloudIf": [
              "تحتاج أسعارًا أو أخبارًا أو بيانات سوق حديثة",
              "تحتاج مقالات حديثة أو صفحات حية"
            ],
            "quick": [
              "البيانات الحية: السحابة أو أداة بحث",
              "بياناتك فقط: المحلي كافٍ"
            ]
          }
        },
        "setup": {
          "title": "ما مدى صعوبة إعداد نموذج محلي وصيانته؟",
          "content": [
            "**تتطلب الواجهة السحابية حسابًا ومفتاحًا وطلبًا واحدًا.** أما النموذج المحلي فيحتاج محرك تشغيل مثل [Ollama](/ar/local-llms/run-first-local-llm) أو LM Studio وتنزيل عدة غيغابايتات وأحيانًا معالجة مشكلات التعريفات. خصص نحو 10–40 دقيقة للإعداد الأول (تقدير).",
            "ثم تأتي الصيانة: تحديث البرنامج وتنزيل نماذج جديدة والتحقق من التوافق بعد تحديث النظام. راجع [طريقة تثبيت Ollama](/ar/local-llms/run-first-local-llm) وعند الأعطال [حل مشكلات النماذج المحلية](/ar/local-llms/troubleshooting-local-llm-setup)."
          ],
          "image": "/images/local-llm-limitations-setup-time-es.svg",
          "imageCaption": "زمن الإعداد: نحو 10–40 دقيقة محليًا ونحو 5 دقائق لواجهة سحابية (تقديرات، الرسم بالإسبانية)."
        },
        "whenSetupMatters": {
          "title": "متى يهم تعقيد الإعداد؟",
          "decisionBlock": {
            "title": "متى يهم تعقيد الإعداد؟",
            "localIf": [
              "تستطيع معالجة مشكلات البرامج",
              "لديك وقت للتثبيت والتحديث"
            ],
            "cloudIf": [
              "لا تريد إدارة بنية تحتية",
              "مستخدمون غير تقنيين يحتاجون حلًا جاهزًا"
            ],
            "quick": [
              "تحب التجربة: المحلي مناسب",
              "منتج للآخرين: السحابة أقل جهدًا"
            ]
          }
        },
        "contextWindow": {
          "title": "ما حجم نافذة السياق في النماذج المحلية؟",
          "content": [
            "**أول حد تصطدم به هو غالبًا إعداد التطبيق لا النموذج.** السياق الافتراضي في Ollama هو 4k رمز دون 24 GiB من الذاكرة الرسومية، و32k بين 24 و48 GiB، و256k من 48 GiB فأعلى.",
            "يمكنك رفعه من شريط التمرير في تطبيق Ollama أو عبر `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. ويستهلك السياق الأطول ذاكرة أكثر. يدعم Llama 3.1 حتى 128k رمز.",
            "تقدم نماذج Claude الحالية ونماذج OpenAI الرئيسية نحو مليون رمز. للكتب الكاملة أو قواعد الشيفرة الكبيرة تكون السحابة أو تقسيم النص أكثر عملية."
          ]
        },
        "whenContextMatters": {
          "title": "متى تهم نافذة السياق؟",
          "decisionBlock": {
            "title": "متى تهم نافذة السياق؟",
            "localIf": [
              "طلباتك بضعة آلاف من الرموز",
              "يمكنك تقسيم المستندات الطويلة"
            ],
            "cloudIf": [
              "تعالج كتبًا كاملة أو قواعد شيفرة كبيرة",
              "تحلل ساعات من النصوص دفعة واحدة"
            ],
            "quick": [
              "مدخلات قصيرة: المحلي",
              "مدخلات طويلة جدًا: السحابة أو التقسيم"
            ]
          }
        },
        "regionalContext": {
          "title": "اعتبارات إقليمية: المحلي مقابل السحابي",
          "content": [
            "**دول الخليج:** لا يرسل الاستدلال المحلي الطلبات إلى مزود سحابي، ما قد يبسط مسائل نقل البيانات خارج الحدود. لكنه لا يحقق الامتثال وحده، فقانون حماية البيانات الشخصية السعودي (PDPL) وقانون الإمارات يبقيان ساريين.",
            "**الاتحاد الأوروبي (GDPR):** المنطق نفسه؛ يلزم أساس قانوني وتدابير أمنية مهما كان مكان التشغيل.",
            "**الصين:** يضع قانون أمن البيانات وقانون حماية المعلومات الشخصية شروطًا لنقل البيانات إلى الخارج.",
            "هذه معلومات عامة وليست استشارة قانونية."
          ]
        },
        "whenCloud": {
          "title": "متى تستخدم واجهة سحابية بدل نموذج محلي؟",
          "items": [
            "**الحاجة إلى أعلى جودة:** شيفرة معقدة أو تحليل عميق أو مستندات مهمة. راجع [المحلي مقابل السحابي](/ar/local-llms/local-llms-vs-cloud-apis).",
            "**الحاجة إلى معلومات حديثة:** أخبار أو بيانات حية أو صفحات ويب.",
            "**ضيق الوقت:** للنموذج الأولي يكون مفتاح API أسرع من التثبيت المحلي.",
            "**عتاد محدود:** مع 4–8 GB لا تعمل جيدًا إلا النماذج الصغيرة.",
            "**مستندات طويلة جدًا:** السياق الكبير أسهل في السحابة.",
            "**تريد المقارنة أولًا:** يرسل [PromptQuorum](/ar) موجّهًا واحدًا إلى نموذج Ollama وأكثر من 25 نموذجًا سحابيًا."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "متى لا تستخدم النماذج المحلية",
          "content": [
            "النموذج المحلي خيار ضعيف في هذه الحالات:",
            "",
            "**استدلال معقد متعدد الخطوات:** تفقد النماذج الصغيرة الخيط غالبًا.",
            "",
            "**معلومات حديثة:** دون أداة بحث لا يعرف النموذج الأحداث الأخيرة.",
            "",
            "**قرارات قانونية أو طبية:** الأخطاء مكلفة، وكل ناتج يحتاج مراجعة مختص.",
            "",
            "**منتج عام يتعهد بالتوفر:** ستشغّل الخوادم وتراقبها بنفسك.",
            "",
            "**دفعات كبيرة تحت ضغط الوقت:** قد يستغرق حاسوب واحد ساعات."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "الخيار الأنسب حسب الاستخدام",
          "content": [
            "- **الخصوصية:** المحلي (Ollama مع نموذج يتسع لذاكرتك)",
            "- **أصعب الاستدلال والبرمجة:** نموذج سحابي رئيسي",
            "- **طلبات بسيطة بتكلفة منخفضة:** نموذج سحابي صغير أو محلي حسب الحجم",
            "- **حجم كبير ومستمر:** المحلي إن كان لديك العتاد",
            "- **للحسم:** قارن المحلي والسحابي بموجّهاتك عبر [PromptQuorum](/ar)"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "حقائق سريعة: المحلي مقابل السحابي",
          "columns": [
            "المقياس",
            "محلي (CPU)",
            "محلي (GPU)",
            "API السحابية"
          ],
          "rows": [
            {
              "المقياس": "السرعة (تقدير)",
              "محلي (CPU)": "10–25 رمزًا/ثانية",
              "محلي (GPU)": "50–160 رمزًا/ثانية",
              "API السحابية": "80–150 رمزًا/ثانية"
            },
            {
              "المقياس": "حجم النموذج",
              "محلي (CPU)": "نماذج صغيرة",
              "محلي (GPU)": "محدود بالذاكرة الرسومية",
              "API السحابية": "أكبر نماذج المزود"
            },
            {
              "المقياس": "الذاكرة",
              "محلي (CPU)": "8–16 GB RAM",
              "محلي (GPU)": "8–24 GB VRAM",
              "API السحابية": "لا شيء لديك"
            },
            {
              "المقياس": "الإعداد (تقدير)",
              "محلي (CPU)": "10–40 دقيقة",
              "محلي (GPU)": "10–60 دقيقة",
              "API السحابية": "نحو 5 دقائق"
            },
            {
              "المقياس": "السياق الافتراضي",
              "محلي (CPU)": "4k في Ollama",
              "محلي (GPU)": "4k–32k في Ollama",
              "API السحابية": "نحو مليون"
            },
            {
              "المقياس": "التكلفة",
              "محلي (CPU)": "كهرباء وحاسوبك",
              "محلي (GPU)": "عتاد $800–2,000+",
              "API السحابية": "$5–50 شهريًا (استخدام خفيف)"
            },
            {
              "المقياس": "ويب آني",
              "محلي (CPU)": "بأدوات",
              "محلي (GPU)": "بأدوات",
              "API السحابية": "مدمج غالبًا"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "الأسئلة الشائعة حول قيود نماذج LLM المحلية",
          "faqs": [
            {
              "q": "هل أستخدم نموذجًا محليًا أم واجهة سحابية؟",
              "a": "المحلي إن أردت بقاء الطلبات على جهازك، والسحابة إن احتجت أفضل جودة أو معلومات حديثة. عند التردد أرسل عبر PromptQuorum موجّهًا إلى Ollama المحلي وأكثر من 25 نموذجًا سحابيًا وقارن."
            },
            {
              "q": "هل النموذج المحلي أسرع من الواجهة السحابية؟",
              "a": "ليس عادةً على العتاد العادي. تقديريًا 10–25 رمزًا/ثانية لنموذج 7B على المعالج و80–150 في السحابة. وقد تجاريها بطاقة سريعة مثل RTX 4090 (نحو $2,575–3,010 مستعملة) مع النماذج الصغيرة."
            },
            {
              "q": "هل النموذج المحلي أرخص من الدفع لواجهة API؟",
              "a": "يعتمد على الحجم. اقسم ثمن العتاد (غالبًا $800–2,000) على فاتورة API الشهرية ناقص الكهرباء لتعرف أشهر استرداد التكلفة. عند إنفاق $5–50 شهريًا تكون السحابة أرخص غالبًا."
            },
            {
              "q": "متى أستخدم النموذج المحلي بدل السحابة؟",
              "a": "حين يجب أن تبقى البيانات على الجهاز، أو تعمل دون اتصال، والمهام روتينية والذاكرة كافية. السحابة للاستدلال الصعب والمعلومات الحديثة والمستندات الطويلة أو العتاد الضعيف."
            },
            {
              "q": "ما أهم قيود النماذج المحلية؟",
              "a": "ستة: استدلال أضعف، وبطء على العتاد العادي، وذاكرة للنماذج الكبيرة، ولا بيانات آنية مدمجة، وجهد الإعداد والصيانة، وسياق أقصر على معظم الأجهزة الشخصية."
            },
            {
              "q": "هل لنماذج الذكاء الاصطناعي المحلية قيود استخدام؟",
              "a": "لا توجد حدود معدل أو حصص رموز من مزود. لكن توجد قيود: لكل نموذج ترخيص (لدى Llama ترخيص مجتمعي وسياسة استخدام)، وقد يجعل تدريب السلامة المدمج النموذج يرفض بعض الطلبات."
            },
            {
              "q": "لماذا يقيّد نموذجي المحلي عدد الرموز؟",
              "a": "غالبًا بسبب إعداد السياق. يبدأ Ollama بـ 4k رمز دون 24 GiB. ارفع شريط التمرير أو اضبط OLLAMA_CONTEXT_LENGTH، والسقف يحدده النموذج وذاكرتك."
            },
            {
              "q": "ما الفرق بين نموذج 7B و70B؟",
              "a": "الأكبر أقوى بوضوح لكنه يحتاج ذاكرة أكثر. تذكر Meta أن Llama 3.1 بحجمي 8B و70B يسجل 69.4 مقابل 83.6 في MMLU و51.9 مقابل 68.0 في MATH. يحتاج 70B بتكميم Q4 نحو 40–48 GB، و8B نحو 8 GB."
            },
            {
              "q": "ما الفرق بين النموذج المحلي وواجهة OpenAI؟",
              "a": "في الواجهة يذهب موجّهك إلى المزود الذي يشغّل النموذج ويحاسبك لكل رمز. محليًا لا فاتورة رموز ويعمل دون اتصال، لكن النماذج أصغر والصيانة عليك."
            },
            {
              "q": "ما المقصود بنموذج LLM خاص أو مستضاف ذاتيًا؟",
              "a": "نموذج تشغّله على حاسوبك أو خادمك بدل واجهة عامة فتتحكم في وجهة البيانات. ولفريق عمل تُضاف إدارة الوصول والتحديثات والمراقبة وذاكرة رسومية كافية."
            },
            {
              "q": "هل يمكنني تشغيل نموذج 70B على حاسوبي المحمول؟",
              "a": "غالبًا لا. يحتاج نموذج 70B إلى نحو 40–48 GB بتكميم Q4 (تقدير)، لذا لا يكفي حاسوب بذاكرة 16 GB. يمكن لأجهزة بذاكرة موحّدة 64 GB أو أكثر تحميله، لكن السرعة تعتمد على المعالج. والخيار العملي على معظم الأجهزة هو نموذج 7–8B أو 13B."
            },
            {
              "q": "ما أفضل النماذج المحلية؟",
              "a": "لا يوجد نموذج واحد هو الأفضل. من عائلات النماذج المفتوحة الأوزان Llama وQwen وMistral وGemma وgpt-oss. اختر حجمًا تتسع له ذاكرتك ثم جرّبه على مهامك. راجع [نظرة على النماذج المحلية](/ar/local-llms/best-local-llms)."
            },
            {
              "q": "هل يمكنني استخدام نموذج محلي دون إنترنت؟",
              "a": "نعم. بعد تنزيل التطبيق والنموذج يجري الاستدلال على جهازك دون اتصال. أما البحث في الويب والنماذج السحابية والتحديثات فتحتاج إلى اتصال."
            },
            {
              "q": "ما أقصى نافذة سياق محليًا؟",
              "a": "يعتمد ذلك على النموذج والذاكرة. يدعم Llama 3.1 حتى 128K رمز، لكن Ollama يبدأ بـ4k عند ذاكرة رسومية أقل من 24 GiB و32k بين 24 و48 GiB و256k من 48 GiB. وتوفر النماذج السحابية الرائدة الحالية نحو مليون رمز."
            },
            {
              "q": "هل أحتاج إلى GPU للنماذج المحلية؟",
              "a": "لا، تعمل النماذج الصغيرة على المعالج لكن ببطء: نحو 10–25 رمزًا/ثانية لنموذج 7B (تقدير). وتجعل بطاقة GPU أو Apple Silicon المحادثة أكثر راحة بكثير."
            },
            {
              "q": "كم تكلفة تشغيل نموذج محلي؟",
              "a": "يمكن تنزيل البرنامج وكثير من النماذج المفتوحة مجانًا ضمن تراخيصها. التكلفة في العتاد، غالبًا $800–2,000، والكهرباء. وللمقارنة تتراوح أسعار Claude المعلنة بين $0.10 و$8 لكل مليون رمز إدخال وبين $0.50 و$40 لكل مليون رمز إخراج."
            },
            {
              "q": "Ollama أم LM Studio؟",
              "a": "يناسب Ollama سطر الأوامر والبرمجة النصية وتقديم واجهة API. ويناسب LM Studio من يفضّل واجهة رسومية، وهو يوفر خادمًا محليًا أيضًا. وكلاهما يشغّل نماذج مفتوحة الأوزان. راجع [مقارنة Ollama وLM Studio](/ar/local-llms/ollama-vs-lm-studio)."
            },
            {
              "q": "هل يمكنني تشغيل نماذج GPT محليًا؟",
              "a": "ليس نماذج GPT الرائدة: تقدمها OpenAI عبر واجهتها وتطبيقاتها. لكنها تنشر نماذج gpt-oss المفتوحة الأوزان برخصة Apache 2.0؛ ووفقًا لـOpenAI يعمل gpt-oss-20b ضمن 16 GB من الذاكرة وgpt-oss-120b على بطاقة GPU واحدة بسعة 80 GB."
            },
            {
              "q": "كم يستغرق إعداد نموذج محلي؟",
              "a": "نحو 10–40 دقيقة على سبيل التقدير: دقائق لتثبيت Ollama أو LM Studio ثم تنزيل النموذج بحسب حجمه وسرعة الاتصال. وقد تزيد مشكلات تعريفات GPU المدة."
            },
            {
              "q": "هل تنطبق قوانين حماية البيانات على النموذج المحلي؟",
              "a": "نعم. تنطبق قوانين مثل GDPR أو قانون حماية البيانات في بلدك على معالجة البيانات الشخصية أينما عمل النموذج. التشغيل المحلي يتجنب إرسال المدخلات إلى مزوّد النموذج، لكنك تظل بحاجة إلى أساس قانوني وتدابير أمنية وتوثيق. استشر مسؤول حماية البيانات."
            },
            {
              "q": "هل يناسب النموذج المحلي شركة صغيرة؟",
              "a": "قد يناسب المسودات والملخصات الداخلية حين يجب أن تبقى البيانات داخل الشركة. احسب العتاد والصيانة والتحكم في الوصول ومراجعة المخرجات. وللأعمال الموجهة للعملاء أو المعقدة قارن بخدمة سحابية باتفاقية معالجة بيانات."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "المصادر",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- القيم الافتراضية لطول السياق وإعداده",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- نتائج المعايير وطول السياق وتاريخ التدريب (أرقام المطوّر)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- نماذج Claude الحالية ونافذة السياق والأسعار المعلنة",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- نماذج OpenAI الحالية ونوافذ السياق",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- شروط ترخيص Llama 3.1",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- خيارات ذاكرة Mac Studio",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- رخصة نماذج gpt-oss المفتوحة الأوزان ومتطلبات ذاكرتها (بيانات المطوّر)"
          ]
        },
        "commonMistakes": {
          "title": "أخطاء شائعة حول النماذج المحلية",
          "items": [
            "**توقع أن يساوي نموذج 7B نموذجًا سحابيًا رئيسيًا:** اختبره أولًا على مهامك.",
            "**تجاهل الذاكرة:** راجع [متطلبات العتاد](/ar/local-llms/local-llm-hardware-guide) قبل التنزيل.",
            "**ترك السياق على الوضع الافتراضي:** تُقتطع المستندات الطويلة.",
            "**نسيان الصيانة:** التحديثات والتعريفات جزء من التكلفة."
          ]
        },
        "relatedReading": {
          "id": "related-reading",
          "title": "قراءات ذات صلة",
          "items": [
            "[فهم ماهية نماذج LLM المحلية وكيف تعمل على أجهزتك](/ar/local-llms/what-are-local-llms) — المفاهيم الأساسية والبنية والاختلافات الرئيسية عن نماذج السحابة",
            "[مقارنة نماذج LLM المحلية مقابل واجهات API السحابية: متى تستخدم كل نهج](/ar/local-llms/local-llms-vs-cloud-apis) — تحليل المقايضات، ومقارنة التكلفة، ودليل القرار",
            "[إيجاد أفضل نماذج LLM المحلية للمبتدئين بأجهزة محدودة](/ar/local-llms/best-beginner-local-llm-models) — توصيات النماذج، ومتطلبات VRAM، وخيارات الإعداد",
            "[استكشاف أفضل نماذج LLM المحلية المتاحة في 2026](/ar/local-llms/best-local-llms) — أفضل النماذج، والدرجات القياسية، ومقارنات الأداء"
          ]
        }
      }
    },
    pt: {
      "freshness_tier": "semi_annual",
      "designSkin": "hub",
      "theme": "Getting Started",
      "title": "LLM Local vs API na Nuvem: Quando Usar Cada Um (Comparativo 2026)",
      "seoTitle": "LLM Local vs Nuvem 2026: Privacidade e Velocidade",
      "intro": "Um LLM local é um modelo como Llama, Qwen ou Mistral que roda no seu próprio computador com Ollama, LM Studio ou llama.cpp. Em relação às APIs na nuvem, ele tem seis limites práticos: qualidade em tarefas difíceis, velocidade, memória, dados ao vivo, configuração e tamanho de contexto. Esta página mostra quando cada limite pesa e quando a IA local ainda é a melhor escolha.",
      "metaDescription": "Limites de um LLM local frente às APIs na nuvem: qualidade, velocidade, memória, contexto e dados ao vivo. Tabela do que fica local ou vai à nuvem.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-pt.webp",
      "publishDate": "2026-04-04",
      "leadAnswerBlock": "**LLMs locais ficam atrás dos grandes modelos na nuvem em raciocínio, tamanho de contexto e velocidade em hardware comum, e não buscam informações atuais sozinhos.** Servem para tarefas privadas, offline e repetitivas; quando importam precisão máxima, documentos muito longos ou dados atuais, use uma API na nuvem.",
      "audience": "Desenvolvedores e usuários avaliando LLMs locais vs APIs na nuvem",
      "readTime": "10 min de leitura",
      "educationalLevel": "Beginner",
      "primaryTerm": "limitações de LLM local",
      "toc": [
        {
          "label": "Em uma frase",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "Em termos simples",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "Pontos principais",
          "anchor": "#key-takeaways"
        },
        {
          "label": "Decisão rápida: local ou nuvem",
          "anchor": "#quick-decision"
        },
        {
          "label": "Quando NÃO usar LLMs locais",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "Melhor opção por uso",
          "anchor": "#best-choice"
        },
        {
          "label": "Dados rápidos",
          "anchor": "#quick-facts"
        },
        {
          "label": "Perguntas frequentes",
          "anchor": "#faq"
        }
      ],
      "twitterDescription": "Limites de um LLM local frente às APIs na nuvem: qualidade, velocidade, memória, contexto e dados ao vivo. Tabela do que fica local ou vai à nuvem.",
      "dateModified": "2026-12-13",
      "quickAnswerTop": {
        "pt": {
          "question": "Quais são as limitações de um LLM local em comparação com uma API na nuvem?",
          "answer": "Seis limites práticos: raciocínio mais fraco, respostas mais lentas em hardware comum, muita memória para modelos grandes, sem acesso à web embutido, mais trabalho de configuração e, em geral, menos contexto. Local para o que é privado, offline e rotineiro; nuvem para raciocínio difícil e dados atuais.",
          "bullets": [
            "Qualidade: segundo a ficha da Meta, o Llama 3.1 8B marca 69,4 no MMLU e o 70B, 83,6",
            "Velocidade: uma CPU de notebook é várias vezes mais lenta que uma API na nuvem (estimativa)",
            "Contexto: o Ollama começa com 4k tokens abaixo de 24 GiB de VRAM",
            "Dados ao vivo: sem ferramenta de busca, nada depois da data de treinamento",
            "Local para privacidade e rotina; nuvem para tarefas difíceis"
          ]
        }
      },
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "Em uma frase",
          "content": [
            "LLMs locais trocam um pouco de qualidade, velocidade e dados ao vivo por privacidade e controle de custos."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "Em termos simples",
          "content": [
            "<strong>LLMs locais:</strong> você baixa um modelo no computador (com Ollama ou LM Studio) e os pedidos são processados ali. Desvantagens: limites de hardware, lentidão em máquinas modestas e mais configuração.",
            "<strong>APIs na nuvem (OpenAI GPT, Anthropic Claude):</strong> você envia texto a um servidor remoto. Ganha modelos maiores e contexto longo, e paga por token.",
            "<strong>Decisão:</strong> local para o que é privado e offline. Nuvem para as tarefas mais difíceis e informações atuais."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "LLMs locais oferecem privacidade, uso offline e nenhuma cobrança por token; em troca, rendem menos em tarefas difíceis, são mais lentos em hardware comum e não têm acesso à web embutido."
            },
            {
              "type": "plain-terms",
              "text": "Com IA local, seus pedidos são processados no seu computador, e não em um provedor de nuvem. O preço é o hardware, a configuração e um modelo geralmente mais fraco que os maiores modelos na nuvem."
            }
          ],
          "items": [
            "Diferença de qualidade: modelos locais pequenos pontuam bem abaixo dos grandes. A Meta informa 69,4 (8B) contra 83,6 (70B) no MMLU para o Llama 3.1.",
            "Velocidade: cerca de 10–25 tokens/s para um 7B em CPU de notebook e 80–150 tokens/s em uma API na nuvem (estimativas).",
            "Sem acesso à web por padrão: um modelo local só conhece seus dados de treinamento até você conectar busca ou documentos.",
            "Memória: um modelo 70B precisa de cerca de 40–48 GB; os de 7B–8B rodam com 8–16 GB.",
            "Contexto: o Ollama começa com 4k tokens abaixo de 24 GiB de VRAM; os principais modelos atuais da Claude e da OpenAI oferecem cerca de 1 milhão."
          ]
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "LLM local ou modelo na nuvem: qual usar?",
          "content": [
            "**Use um LLM local se:**",
            "- Os pedidos não podem ir para um provedor externo",
            "- Você não quer pagar por token",
            "- Suas tarefas são rotineiras (resumir, classificar, rascunhar)",
            "",
            "**Use um modelo na nuvem se:**",
            "- Precisa do melhor raciocínio ou código",
            "- Precisa de informações atuais",
            "- Precisa de contexto muito longo sem comprar hardware",
            "",
            "**Regra rápida:**",
            "- Dados sensíveis: comece local",
            "- Tarefas mais difíceis: comece na nuvem",
            "- Na dúvida: teste os dois com o [PromptQuorum](/pt)"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "Matriz de decisão: LLM local vs API na nuvem",
          "columns": [
            "Tarefa",
            "LLM local",
            "API na nuvem",
            "Mais indicado"
          ],
          "rows": [
            {
              "Tarefa": "Dados sensíveis",
              "LLM local": "Processados no seu computador",
              "API na nuvem": "Vão ao provedor (confira o contrato)",
              "Mais indicado": "Local"
            },
            {
              "Tarefa": "Chat rápido",
              "LLM local": "Depende do hardware",
              "API na nuvem": "Rápida em operação normal",
              "Mais indicado": "Nuvem"
            },
            {
              "Tarefa": "Código e raciocínio difícil",
              "LLM local": "Mais fraco, sobretudo os pequenos",
              "API na nuvem": "Os modelos mais fortes",
              "Mais indicado": "Nuvem"
            },
            {
              "Tarefa": "Resumo de documentos",
              "LLM local": "Um 7B–14B costuma bastar",
              "API na nuvem": "Também funciona bem",
              "Mais indicado": "Os dois"
            },
            {
              "Tarefa": "Custo por token",
              "LLM local": "Nenhum; hardware e energia",
              "API na nuvem": "Cobrado por token",
              "Mais indicado": "Local com alto volume"
            },
            {
              "Tarefa": "Offline",
              "LLM local": "Funciona sem internet",
              "API na nuvem": "Exige internet",
              "Mais indicado": "Local"
            },
            {
              "Tarefa": "Documentos muito longos",
              "LLM local": "Limitado pela memória",
              "API na nuvem": "Cerca de 1 milhão de tokens",
              "Mais indicado": "Nuvem"
            },
            {
              "Tarefa": "Garantia de disponibilidade",
              "LLM local": "Responsabilidade sua",
              "API na nuvem": "Conforme os termos do provedor",
              "Mais indicado": "Nuvem"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "Árvore de decisão em 30 segundos",
          "content": [
            "**P1: Os dados precisam ficar com você (jurídico, médico, confidencial)?**",
            "- Sim: **use local.** Manter os pedidos no seu computador é a principal vantagem.",
            "- Não: próxima pergunta.",
            "",
            "**P2: Você precisa de informações atuais (notícias, preços)?**",
            "- Sim: **use a nuvem** ou conecte uma ferramenta de busca.",
            "- Não: próxima pergunta.",
            "",
            "**P3: Você tem 40 GB de memória ou mais para um modelo grande?**",
            "- Sim: **teste um 70B local** e compare nas suas tarefas.",
            "- Não: para tarefas difíceis, **use a nuvem.**",
            "",
            "**P4: Ainda na dúvida?** [Teste os dois com o PromptQuorum](/pt)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "Ainda decidindo? Teste antes",
          "content": [
            "Se você está em dúvida entre local e nuvem para uma tarefa, com o [PromptQuorum grátis](/pt) você pode:"
          ],
          "items": [
            "enviar um prompt ao seu Ollama local e a 25+ modelos na nuvem",
            "comparar a qualidade das respostas lado a lado",
            "ver diferenças de velocidade, custo e qualidade nos seus dados",
            "decidir com resultados, não com teoria"
          ]
        },
        "qualityGap": {
          "title": "Por que LLMs locais são mais fracos em tarefas complexas?",
          "content": [
            "**A qualidade em tarefas difíceis costuma ser o maior limite.** Modelos como a série GPT-6 da OpenAI e o Claude Opus 5.6 da Anthropic rodam em data centers e são muito maiores do que cabe em um computador de mesa.",
            "O tamanho também pesa entre os modelos locais. A ficha da Meta dá ao Llama 3.1 8B Instruct 69,4 no MMLU, 72,6 no HumanEval e 51,9 no MATH. A versão 70B marca 83,6, 80,5 e 68,0. São números do desenvolvedor para uma família de 2024; modelos abertos mais novos diferem.",
            "A diferença depende da tarefa. Resumos, perguntas simples e tradução costumam ir bem localmente. Raciocínio em várias etapas, matemática avançada e grandes trabalhos de código mostram a distância. Alucinações afetam os dois, veja [Limitações da IA: o que os LLMs não conseguem fazer](/pt/prompt-engineering/ai-limitations-what-llms-cant-do)."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-pt.webp",
          "imageCaption": "Qualidade local vs nuvem por tarefa (avaliação editorial, não é benchmark)",
          "columns": [
            "Tipo de tarefa",
            "Local 7B",
            "Local 70B",
            "Nuvem principal"
          ],
          "rows": [
            {
              "Tipo de tarefa": "Perguntas simples",
              "Local 7B": "Suficiente",
              "Local 70B": "Boa",
              "Nuvem principal": "Excelente"
            },
            {
              "Tipo de tarefa": "Explicar código",
              "Local 7B": "Suficiente",
              "Local 70B": "Boa",
              "Nuvem principal": "Excelente"
            },
            {
              "Tipo de tarefa": "Raciocínio em etapas",
              "Local 7B": "Fraco",
              "Local 70B": "Suficiente",
              "Nuvem principal": "Excelente"
            },
            {
              "Tipo de tarefa": "Matemática avançada",
              "Local 7B": "Fraco",
              "Local 70B": "Suficiente",
              "Nuvem principal": "Boa"
            },
            {
              "Tipo de tarefa": "Textos longos",
              "Local 7B": "Suficiente",
              "Local 70B": "Boa",
              "Nuvem principal": "Excelente"
            },
            {
              "Tipo de tarefa": "Atualidades",
              "Local 7B": "Nada sem busca",
              "Local 70B": "Nada sem busca",
              "Nuvem principal": "Boa com busca na web"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "Quando a qualidade importa?",
          "decisionBlock": {
            "title": "Quando a qualidade importa?",
            "localIf": [
              "Resumos, perguntas simples ou explicar código",
              "Pequenas diferenças não têm consequências"
            ],
            "cloudIf": [
              "Análises complexas, jurídicas ou financeiras",
              "A qualidade afeta clientes ou receita"
            ],
            "quick": [
              "Trabalho crítico: melhor modelo e revisão",
              "Tarefas simples: teste local primeiro"
            ]
          }
        },
        "speed": {
          "title": "Qual a velocidade de um LLM local frente às APIs na nuvem?",
          "content": [
            "**Em hardware comum, a geração local é mais lenta.** Como estimativa, um 7B gera 10–25 tokens/s na CPU de um notebook, contra 80–150 tokens/s de uma API na nuvem. Uma GPU rápida como a NVIDIA RTX 4090 pode chegar a cerca de 130–160 tokens/s com esse modelo pequeno. O PromptQuorum não mediu esses valores.",
            "A partir de 20 tokens/s o chat é utilizável. A diferença pesa em lotes de centenas de documentos. Se o modelo não cabe na memória da GPU e passa para a CPU, fica bem mais lento."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-pt.webp",
          "imageCaption": "Velocidade estimada: CPU local, GPU local e API na nuvem"
        },
        "whenSpeedMatters": {
          "title": "Quando a velocidade importa?",
          "decisionBlock": {
            "title": "Quando a velocidade importa?",
            "localIf": [
              "Chat em que 10–25 tokens/s bastam",
              "Privacidade pesa mais que velocidade"
            ],
            "cloudIf": [
              "Grandes lotes de documentos",
              "Muitos usuários precisam de respostas rápidas"
            ],
            "quick": [
              "Chat: local serve",
              "Alto volume: nuvem"
            ]
          }
        },
        "hardware": {
          "title": "Que hardware você precisa para rodar um LLM local?",
          "content": [
            "**A memória é o principal limite de hardware da IA local.** O modelo e o contexto precisam caber na VRAM (memória unificada no Apple Silicon) para rodar rápido. Mais contexto exige mais memória. Veja o [guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide).",
            "Um modelo 70B quantizado em Q4 precisa de cerca de 40–48 GB. O Mac Studio de agosto de 2026 oferece até 128 GB com M5 Max (a partir de $2,499 no modelo básico) e até 512 GB com M5 Ultra. Preços em dólares; os preços no Brasil podem variar.",
            "Sem uma GPU adequada, fique em modelos pequenos de cerca de 3B–8B. Notebooks reduzem o desempenho sob carga longa, e o modelo disputa memória com outros programas."
          ],
          "columns": [
            "Hardware",
            "Tamanho de modelo prático (Q4)",
            "O que esperar"
          ],
          "rows": [
            {
              "Hardware": "Notebook, 8 GB de RAM",
              "Tamanho de modelo prático (Q4)": "3B–8B",
              "O que esperar": "Tarefas simples; pouca folga para outros programas"
            },
            {
              "Hardware": "Notebook, 16 GB de RAM",
              "Tamanho de modelo prático (Q4)": "Até cerca de 14B",
              "O que esperar": "Bom para textos e resumos do dia a dia"
            },
            {
              "Hardware": "Apple Silicon, 18–36 GB",
              "Tamanho de modelo prático (Q4)": "14B a cerca de 30B",
              "O que esperar": "Confortável no uso diário"
            },
            {
              "Hardware": "GPU com 24 GB de VRAM",
              "Tamanho de modelo prático (Q4)": "Classe 30B",
              "O que esperar": "Rápido; um 70B não cabe inteiro"
            },
            {
              "Hardware": "48 GB ou mais",
              "Tamanho de modelo prático (Q4)": "70B",
              "O que esperar": "Mais perto da nuvem, sem igualar"
            }
          ]
        },
        "whenHardwareMatters": {
          "title": "Quando o hardware importa?",
          "decisionBlock": {
            "title": "Quando o hardware importa?",
            "localIf": [
              "Você tem 16 GB de memória ou mais",
              "Pode comprar uma GPU ou um Mac com mais memória"
            ],
            "cloudIf": [
              "Sua máquina tem 8 GB ou menos e não permite upgrade",
              "Você não quer manter hardware"
            ],
            "quick": [
              "8 GB: modelos locais pequenos ou nuvem",
              "40 GB ou mais: um 70B local é possível"
            ]
          }
        },
        "noInternet": {
          "title": "Por que um LLM local não acessa informações em tempo real?",
          "content": [
            "**Um modelo local tem uma data de corte.** A Meta informa, por exemplo, dezembro de 2023 para o Llama 3.1. Sozinho, ele não abre páginas nem consulta notícias ou preços.",
            "Dá para adicionar isso com ferramentas: busca em documentos (RAG) nos seus arquivos ou um plugin de busca na web em algumas interfaces. Nesse caso, as buscas vão para a internet.",
            "Assistentes na nuvem costumam ter busca na web, o caminho mais simples para notícias ou comparativos recentes. Veja [LLMs locais vs APIs na nuvem](/pt/local-llms/local-llms-vs-cloud-apis)."
          ]
        },
        "whenRealtimeMatters": {
          "title": "Quando a informação em tempo real importa?",
          "decisionBlock": {
            "title": "Quando a informação em tempo real importa?",
            "localIf": [
              "Você usa seus documentos, código ou arquivos",
              "Conhecimento mais antigo é suficiente"
            ],
            "cloudIf": [
              "Precisa de preços, notícias ou dados de mercado",
              "Precisa de artigos recentes ou páginas ao vivo"
            ],
            "quick": [
              "Dados ao vivo: nuvem ou busca",
              "Só dados próprios: local serve"
            ]
          }
        },
        "setup": {
          "title": "É difícil configurar e manter um LLM local?",
          "content": [
            "**Uma API na nuvem pede uma conta, uma chave e uma requisição.** Um LLM local pede um motor como [Ollama](/pt/local-llms/run-first-local-llm) ou LM Studio, o download de vários gigabytes e, às vezes, ajustes de driver. Reserve cerca de 10–40 minutos na primeira vez (estimativa).",
            "Depois vem a manutenção: atualizar, baixar modelos novos e conferir a compatibilidade após atualizar o sistema. Veja [como instalar o Ollama](/pt/local-llms/run-first-local-llm) e, se algo falhar, a [solução de problemas](/pt/local-llms/troubleshooting-local-llm-setup)."
          ]
        },
        "whenSetupMatters": {
          "title": "Quando a configuração importa?",
          "decisionBlock": {
            "title": "Quando a configuração importa?",
            "localIf": [
              "Você sabe resolver problemas de software",
              "Tem tempo para instalar e atualizar"
            ],
            "cloudIf": [
              "Não quer administrar infraestrutura",
              "Usuários sem perfil técnico precisam usar sem esforço"
            ],
            "quick": [
              "Gosta de experimentar: local serve",
              "Produto para outros: a nuvem dá menos trabalho"
            ]
          }
        },
        "contextWindow": {
          "title": "Qual é a janela de contexto dos LLMs locais?",
          "content": [
            "**O primeiro limite costuma ser o ajuste do aplicativo, não o modelo.** O contexto padrão do Ollama é de 4k tokens abaixo de 24 GiB de VRAM, 32k de 24 a 48 GiB e 256k a partir de 48 GiB.",
            "Dá para aumentar no controle do app Ollama ou com `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. Contexto longo usa mais memória. O Llama 3.1 aceita até 128k tokens.",
            "Os modelos atuais da Claude e os principais da OpenAI oferecem cerca de 1 milhão de tokens. Para livros ou grandes bases de código, a nuvem ou a divisão do texto é mais prática."
          ]
        },
        "whenContextMatters": {
          "title": "Quando o contexto importa?",
          "decisionBlock": {
            "title": "Quando o contexto importa?",
            "localIf": [
              "Seus pedidos têm poucos milhares de tokens",
              "Dá para dividir documentos longos"
            ],
            "cloudIf": [
              "Você processa livros inteiros ou grandes bases de código",
              "Analisa horas de transcrições de uma vez"
            ],
            "quick": [
              "Entradas curtas: local",
              "Entradas muito longas: nuvem ou divisão"
            ]
          }
        },
        "regionalContext": {
          "title": "Considerações regionais: LLMs locais vs na nuvem",
          "content": [
            "**Brasil (LGPD):** a inferência local evita enviar os pedidos a um provedor de nuvem, o que pode simplificar a transferência internacional de dados. Só isso não garante conformidade: base legal e segurança continuam necessárias. A ANPD é a autoridade responsável.",
            "**UE (GDPR):** vale a mesma lógica para dados de pessoas na União Europeia.",
            "**China:** a Lei de Segurança de Dados e a Lei de Proteção de Informações Pessoais condicionam a saída de dados do país.",
            "Informação geral, não é aconselhamento jurídico."
          ]
        },
        "whenCloud": {
          "title": "Quando usar uma API na nuvem em vez de um LLM local?",
          "items": [
            "**É preciso a melhor qualidade:** código complexo, análise profunda ou documentos importantes. Veja [LLMs locais vs APIs na nuvem](/pt/local-llms/local-llms-vs-cloud-apis).",
            "**É preciso informação atual:** notícias, dados ao vivo ou páginas web.",
            "**O tempo é curto:** para um protótipo, uma chave de API é mais rápida que instalar localmente.",
            "**O hardware é limitado:** com 4–8 GB de RAM só os modelos pequenos rodam bem.",
            "**Os documentos são muito longos:** contexto grande é mais fácil na nuvem.",
            "**Você quer comparar antes:** o [PromptQuorum](/pt) envia um prompt ao seu modelo no Ollama e a 25+ modelos na nuvem."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "Quando NÃO usar LLMs locais",
          "content": [
            "Um LLM local é má escolha nestes casos:",
            "",
            "**Raciocínio complexo em várias etapas:** modelos pequenos costumam perder o fio.",
            "",
            "**Informação atual:** sem busca, o modelo não sabe de fatos recentes.",
            "",
            "**Decisões jurídicas ou médicas:** erros custam caro; toda resposta precisa de revisão especializada.",
            "",
            "**Produto público com promessa de disponibilidade:** você teria de operar e monitorar os servidores.",
            "",
            "**Grandes lotes com pressa:** um único computador pode levar horas."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "Melhor opção por caso de uso",
          "content": [
            "- **Privacidade:** local (Ollama com um modelo que caiba na memória)",
            "- **Raciocínio e código mais difíceis:** modelo principal na nuvem",
            "- **Pedidos simples baratos:** modelo pequeno na nuvem ou local, conforme o volume",
            "- **Volume alto e constante:** local, se você já tem o hardware",
            "- **Para decidir:** o [PromptQuorum](/pt) compara local e nuvem com seus prompts"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "Dados rápidos: local vs nuvem",
          "columns": [
            "Métrica",
            "LLM local (CPU)",
            "LLM local (GPU)",
            "API na nuvem"
          ],
          "rows": [
            {
              "Métrica": "Velocidade (estimativa)",
              "LLM local (CPU)": "10–25 tokens/s",
              "LLM local (GPU)": "50–160 tokens/s",
              "API na nuvem": "80–150 tokens/s"
            },
            {
              "Métrica": "Tamanho do modelo",
              "LLM local (CPU)": "Modelos pequenos",
              "LLM local (GPU)": "Limitado pela VRAM",
              "API na nuvem": "Os maiores do provedor"
            },
            {
              "Métrica": "Memória",
              "LLM local (CPU)": "8–16 GB de RAM",
              "LLM local (GPU)": "8–24 GB de VRAM",
              "API na nuvem": "Nenhuma do seu lado"
            },
            {
              "Métrica": "Instalação (estimativa)",
              "LLM local (CPU)": "10–40 minutos",
              "LLM local (GPU)": "10–60 minutos",
              "API na nuvem": "Cerca de 5 minutos"
            },
            {
              "Métrica": "Contexto padrão",
              "LLM local (CPU)": "4k no Ollama",
              "LLM local (GPU)": "4k–32k no Ollama",
              "API na nuvem": "Cerca de 1 milhão"
            },
            {
              "Métrica": "Custo",
              "LLM local (CPU)": "Energia e PC atual",
              "LLM local (GPU)": "$800–2,000+ em hardware",
              "API na nuvem": "$5–50/mês (uso leve)"
            },
            {
              "Métrica": "Web ao vivo",
              "LLM local (CPU)": "Com ferramentas",
              "LLM local (GPU)": "Com ferramentas",
              "API na nuvem": "Muitas vezes embutida"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "Perguntas frequentes sobre limitações de LLMs locais",
          "faqs": [
            {
              "q": "Devo usar um LLM local ou uma API na nuvem?",
              "a": "Local se os pedidos devem ficar no seu computador. Nuvem se precisa da melhor qualidade ou de informação atual. Na dúvida, envie com o PromptQuorum um prompt ao seu Ollama local e a 25+ modelos na nuvem e compare."
            },
            {
              "q": "Um LLM local é mais rápido que uma API na nuvem?",
              "a": "Em hardware comum, normalmente não. Como estimativa, 10–25 tokens/s para um 7B em CPU e 80–150 tokens/s na nuvem. Uma GPU rápida como a RTX 4090 (cerca de $2,575–3,010 usada) pode empatar com modelos pequenos."
            },
            {
              "q": "Rodar um LLM local é mais barato que pagar uma API?",
              "a": "Depende do volume. Divida o preço do hardware (muitas vezes $800–2,000) pela sua conta mensal de API menos a energia para saber em quantos meses se paga. Com $5–50 por mês, a nuvem costuma ser mais barata."
            },
            {
              "q": "Quando usar um LLM local em vez da nuvem?",
              "a": "Quando os dados devem ficar no dispositivo, você trabalha offline, as tarefas são rotineiras e há memória suficiente. Nuvem para raciocínio difícil, informação atual, documentos muito longos ou hardware fraco."
            },
            {
              "q": "Quais são as principais limitações dos LLMs locais?",
              "a": "Seis: raciocínio mais fraco, lentidão em hardware comum, memória para modelos grandes, sem dados ao vivo embutidos, instalação e manutenção, e contexto mais curto na maioria dos computadores pessoais."
            },
            {
              "q": "Modelos de IA locais têm restrições?",
              "a": "Não há limites de requisição nem cotas de tokens de um provedor. Mas há restrições: cada modelo tem licença (o Llama tem licença comunitária e política de uso própria) e o treinamento de segurança pode fazer o modelo recusar pedidos."
            },
            {
              "q": "Por que meu LLM local é limitado em tokens?",
              "a": "Quase sempre pelo ajuste de contexto. O Ollama começa com 4k tokens abaixo de 24 GiB de VRAM. Aumente o controle ou defina OLLAMA_CONTEXT_LENGTH. O teto depende do modelo e da memória."
            },
            {
              "q": "Qual a diferença entre um modelo 7B e um 70B?",
              "a": "O maior é bem melhor, mas exige mais memória. A Meta informa para o Llama 3.1 8B e 70B 69,4 contra 83,6 no MMLU e 51,9 contra 68,0 no MATH. O 70B precisa de cerca de 40–48 GB em Q4 e o 8B de cerca de 8 GB."
            },
            {
              "q": "Qual a diferença entre um LLM local e a API da OpenAI?",
              "a": "Na API, seu prompt vai ao provedor, que roda o modelo e cobra por token. Localmente não há cobrança por token e funciona offline, mas com modelos menores e manutenção por sua conta."
            },
            {
              "q": "O que é um LLM privado ou auto-hospedado?",
              "a": "Um modelo que você roda no seu computador ou servidor em vez de uma API pública, controlando para onde os dados vão. Para uma equipe somam-se controle de acesso, atualizações, monitoramento e memória de GPU suficiente."
            },
            {
              "q": "Posso rodar um modelo 70B no meu notebook?",
              "a": "Em geral, não. Um 70B precisa de cerca de 40–48 GB em Q4 (estimativa), então um notebook de 16 GB não basta. Notebooks com 64 GB ou mais de memória unificada conseguem carregá-lo, mas a velocidade depende do chip. Na maioria, um modelo 7–8B ou 13B é a escolha prática."
            },
            {
              "q": "Quais são os melhores LLMs locais?",
              "a": "Não existe um único melhor modelo. Entre as famílias de pesos abertos estão Llama, Qwen, Mistral, Gemma e gpt-oss. Escolha um tamanho que caiba na sua memória e teste nas suas tarefas. Veja nosso [panorama de LLMs locais](/pt/local-llms/best-local-llms)."
            },
            {
              "q": "Posso usar um LLM local offline?",
              "a": "Sim. Depois de baixar o aplicativo e o modelo, a inferência roda na sua máquina sem internet. Busca na web, modelos na nuvem e atualizações continuam exigindo conexão."
            },
            {
              "q": "Qual é a janela de contexto máxima local?",
              "a": "Depende do modelo e da memória. O Llama 3.1 aceita até 128K tokens, mas o Ollama começa com 4k abaixo de 24 GiB de VRAM, 32k entre 24 e 48 GiB e 256k a partir de 48 GiB. Os principais modelos atuais na nuvem oferecem cerca de 1 milhão de tokens."
            },
            {
              "q": "Preciso de GPU para LLMs locais?",
              "a": "Não, modelos pequenos rodam na CPU, mas devagar: cerca de 10–25 tokens/s em um 7B (estimativa). Uma GPU ou Apple Silicon deixa o chat bem mais confortável."
            },
            {
              "q": "Quanto custa um LLM local?",
              "a": "O software e muitos modelos de pesos abertos são baixados de graça, conforme suas licenças. O custo está no hardware, muitas vezes $800–2,000, e na energia. Para comparar, os preços de tabela do Claude vão de $0.10 a $8 por milhão de tokens de entrada e de $0.50 a $40 por milhão de saída."
            },
            {
              "q": "Ollama ou LM Studio?",
              "a": "O Ollama combina com linha de comando, scripts e servir uma API. O LM Studio combina com quem prefere interface gráfica e também oferece servidor local. Ambos rodam modelos de pesos abertos. Veja [Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio)."
            },
            {
              "q": "Posso rodar modelos GPT localmente?",
              "a": "Não os principais modelos GPT: a OpenAI os oferece pela API e pelos aplicativos. Ela publica, porém, os modelos de pesos abertos gpt-oss sob Apache 2.0; segundo a OpenAI, o gpt-oss-20b roda com 16 GB de memória e o gpt-oss-120b em uma única GPU de 80 GB."
            },
            {
              "q": "Quanto tempo leva para configurar um LLM local?",
              "a": "Cerca de 10–40 minutos, como estimativa: alguns minutos para instalar o Ollama ou o LM Studio e depois o download do modelo, conforme o tamanho e a conexão. Problemas com drivers de GPU podem aumentar o tempo."
            },
            {
              "q": "A LGPD vale para um LLM local?",
              "a": "Sim. A LGPD se aplica ao tratamento de dados pessoais, onde quer que o modelo rode. Localmente, os prompts não vão para um fornecedor de modelo, mas continuam necessários base legal, medidas de segurança e documentação. Consulte seu encarregado de dados."
            },
            {
              "q": "Um LLM local serve para uma pequena empresa?",
              "a": "Pode servir para rascunhos e resumos internos quando os dados devem ficar na empresa. Planeje hardware, manutenção, controle de acesso e revisão das respostas. Para atendimento a clientes ou tarefas exigentes, compare com um serviço em nuvem com contrato de tratamento de dados."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "Fontes",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- Padrões e ajuste do tamanho de contexto",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- Benchmarks, contexto e data de corte (dados do desenvolvedor)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- Modelos Claude atuais, contexto e preços de tabela",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- Modelos atuais da OpenAI e janelas de contexto",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Termos de licença do Llama 3.1",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Opções de memória do Mac Studio",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- Licença e memória necessária dos modelos abertos gpt-oss (dados do desenvolvedor)"
          ]
        },
        "commonMistakes": {
          "title": "Erros comuns",
          "items": [
            "**Esperar que um 7B iguale um modelo principal:** teste antes nas suas tarefas reais.",
            "**Ignorar a memória:** confira os [requisitos de hardware](/pt/local-llms/local-llm-hardware-guide) antes de baixar.",
            "**Deixar o contexto no padrão:** documentos longos são cortados.",
            "**Esquecer a manutenção:** atualizações e drivers fazem parte do custo."
          ]
        },
        "relatedReading": {
          "id": "related-reading",
          "title": "Leitura relacionada",
          "items": [
            "[Entender o que são LLMs locais e como funcionam no seu hardware](/pt/local-llms/what-are-local-llms) — Conceitos básicos, arquitetura e diferenças em relação a modelos na nuvem",
            "[Comparar LLMs locais vs APIs na nuvem: quando usar cada abordagem](/pt/local-llms/local-llms-vs-cloud-apis) — Análise de trade-offs, comparação de custos e guia de decisão",
            "[Explorar os melhores LLMs locais disponíveis em 2026](/pt/local-llms/best-local-llms) — Melhores modelos, pontuações de benchmark e comparações de desempenho"
          ]
        }
      }
    },
    de: {
      "designSkin": "hub",
      "theme": "Erste Schritte",
      "title": "Lokales LLM vs Cloud API: Wann welches verwenden (2026 Vergleich)",
      "seoTitle": "Lokales LLM vs Cloud: Datenschutz vs Geschwindigkeit 2026",
      "intro": "Ein lokales LLM ist ein Modell wie Llama, Qwen oder Mistral, das über Ollama, LM Studio oder llama.cpp auf Ihrem eigenen Rechner läuft. Gegenüber Cloud-APIs hat es sechs praktische Grenzen: Qualität bei schweren Aufgaben, Tempo, Speicher, Live-Daten, Einrichtungsaufwand und Kontextlänge. Diese Seite zeigt, wann jede Grenze zählt und wann lokale KI trotzdem die bessere Wahl ist.",
      "metaDescription": "Grenzen lokaler LLMs gegenüber Cloud-APIs: Qualität, Tempo, Speicher, Kontextlänge und Live-Daten. Tabelle: was lokal bleibt und was in die Cloud gehört.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-de.webp",
      "twitterDescription": "Grenzen lokaler LLMs gegenüber Cloud-APIs: Qualität, Tempo, Speicher, Kontextlänge und Live-Daten. Tabelle: was lokal bleibt und was in die Cloud gehört.",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**Lokale LLMs liegen bei Reasoning, Kontextlänge und Tempo auf normaler Hardware hinter großen Cloud-Modellen und können von sich aus keine aktuellen Informationen abrufen.** Sie eignen sich für vertrauliche, offline zu erledigende und wiederkehrende Aufgaben; für höchste Genauigkeit, sehr lange Dokumente oder aktuelle Daten ist eine Cloud-API sinnvoller.",
      "audience": "Entwickler und Mittelstands-IT-Leiter, die zwischen lokalen und Cloud-LLMs entscheiden müssen",
      "readTime": "8 Min. Lesezeit",
      "educationalLevel": "Anfänger",
      "primaryTerm": "Grenzen von lokalen LLMs",
      "toc": [
        {
          "label": "In einem Satz",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "In einfachen Worten",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "Wichtigste Erkenntnisse",
          "anchor": "#key-takeaways"
        },
        {
          "label": "Schnelle Entscheidung",
          "anchor": "#quick-decision"
        },
        {
          "label": "Grenze 5: Kontextfenster",
          "anchor": "#context-window"
        },
        {
          "label": "Wann Sie KEINE lokalen Modelle verwenden sollten",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "Beste lokale LLMs nach Anwendungsfall",
          "anchor": "#best-choice"
        },
        {
          "label": "Schnellübersicht",
          "anchor": "#quick-facts"
        },
        {
          "label": "Häufig gestellte Fragen",
          "anchor": "#faq"
        },
        {
          "label": "Quellen und Links",
          "anchor": "#sources"
        }
      ],
      "quickAnswerTop": {
        "de": {
          "question": "Welche Grenzen hat ein lokales LLM im Vergleich zu einer Cloud-API?",
          "answer": "Sechs praktische Grenzen: schwächeres Reasoning, langsamere Ausgabe auf normaler Hardware, hoher Speicherbedarf für große Modelle, kein eingebauter Webzugriff, mehr Einrichtungsaufwand und meist ein kürzeres Kontextfenster. Lokal für vertrauliche, offline und Routine-Aufgaben; Cloud für schweres Reasoning und aktuelle Daten.",
          "bullets": [
            "Qualität: Laut Metas Modellkarte erreicht Llama 3.1 8B 69,4 bei MMLU, das 70B-Modell 83,6",
            "Tempo: Eine Laptop-CPU ist um ein Mehrfaches langsamer als eine Cloud-API (Schätzung)",
            "Kontext: Ollama startet unter 24 GiB VRAM mit 4k Token",
            "Live-Daten: Ohne Suchwerkzeug kennt das Modell nichts nach seinem Trainingsstand",
            "Lokal für Datenschutz, Offline-Arbeit und Routine; Cloud für schwere Aufgaben"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "Interaktive Präsentation mit 14 Folien zu den Grenzen lokaler LLMs: Qualität (Meta-Angaben 8B vs. 70B), Geschwindigkeit, Speicherbedarf, aktuelle Daten, Einrichtung und Wahl zwischen lokal und Cloud. Tempo, Speicher und Zeiten sind Schätzwerte. Als PDF druckbar.",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "In einem Satz",
          "content": [
            "Lokale LLMs tauschen etwas Qualität, Tempo und Live-Daten gegen Datenschutz und Kostenkontrolle."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "In einfachen Worten",
          "content": [
            "<strong>Lokale LLMs:</strong> Sie laden ein Modell auf Ihren Rechner (mit Ollama oder LM Studio). Die Eingaben werden dort verarbeitet. Nachteile: Hardwaregrenzen, langsamere Ausgabe auf schwachen Geräten und mehr Einrichtung.",
            "<strong>Cloud-APIs (OpenAI GPT, Anthropic Claude):</strong> Sie senden Text an einen entfernten Server. Sie erhalten größere Modelle und langen Kontext und zahlen pro Token.",
            "<strong>Entscheidung:</strong> Lokal für vertrauliche Arbeit und offline. Cloud für die schwersten Aufgaben und aktuelle Informationen."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "Lokale LLMs bieten Datenschutz, Offline-Betrieb und keine Token-Gebühren; dafür sind sie bei schweren Aufgaben schwächer, auf normaler Hardware langsamer und ohne eingebauten Webzugriff."
            },
            {
              "type": "plain-terms",
              "text": "Bei lokaler KI werden Ihre Eingaben auf Ihrem Rechner verarbeitet statt bei einem Cloud-Anbieter. Der Preis sind Hardware, Einrichtungsaufwand und ein Modell, das meist schwächer ist als die größten Cloud-Modelle."
            }
          ],
          "items": [
            "Qualitätsabstand: Kleine lokale Modelle schneiden deutlich schwächer ab als große. Meta nennt für Llama 3.1 bei MMLU 69,4 (8B) gegenüber 83,6 (70B).",
            "Tempo: grob 10–25 Token/s für ein 7B-Modell auf einer Laptop-CPU, 80–150 Token/s bei einer Cloud-API (Schätzungen).",
            "Kein Webzugriff ab Werk: Ein lokales Modell kennt nur seine Trainingsdaten, solange Sie keine Such- oder Dokumentenwerkzeuge anbinden.",
            "Speicher: Ein 70B-Modell braucht etwa 40–48 GB; 7B- bis 8B-Modelle laufen mit 8–16 GB.",
            "Kontext: Ollama startet unter 24 GiB VRAM mit 4k Token; aktuelle Flaggschiffe von Claude und OpenAI bieten rund 1 Mio."
          ],
          "title": "Wichtigste Erkenntnisse"
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "Lokales LLM oder Cloud-Modell: Was sollten Sie nutzen?",
          "content": [
            "**Nutzen Sie ein lokales LLM, wenn:**",
            "- Eingaben nicht an einen externen Anbieter gehen dürfen",
            "- Sie keine Token-Gebühren zahlen wollen",
            "- Ihre Aufgaben Routine sind (Zusammenfassen, Einordnen, Entwerfen)",
            "",
            "**Nutzen Sie ein Cloud-Modell, wenn:**",
            "- Sie das stärkste Reasoning oder Coding brauchen",
            "- Sie aktuelle Informationen benötigen",
            "- Sie sehr langen Kontext ohne Hardwarekauf brauchen",
            "",
            "**Kurzregel:**",
            "- Sensible Daten: zuerst lokal",
            "- Schwerste Aufgaben: zuerst Cloud",
            "- Unsicher: vorher beides mit [PromptQuorum](/de) testen"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "Entscheidungsmatrix: Lokales LLM vs. Cloud-API",
          "columns": [
            "Aufgabe",
            "Lokales LLM",
            "Cloud-API",
            "Besser geeignet"
          ],
          "rows": [
            {
              "Aufgabe": "Sensible Daten",
              "Lokales LLM": "Verarbeitung auf Ihrem Rechner",
              "Cloud-API": "Geht an den Anbieter (Vertrag prüfen)",
              "Besser geeignet": "Lokal"
            },
            {
              "Aufgabe": "Schneller Chat",
              "Lokales LLM": "Hängt von der Hardware ab",
              "Cloud-API": "Im Normalbetrieb durchgehend schnell",
              "Besser geeignet": "Cloud"
            },
            {
              "Aufgabe": "Schweres Coding und Reasoning",
              "Lokales LLM": "Schwächer, vor allem kleine Modelle",
              "Cloud-API": "Stärkste verfügbare Modelle",
              "Besser geeignet": "Cloud"
            },
            {
              "Aufgabe": "Dokumente zusammenfassen",
              "Lokales LLM": "7B–14B reicht oft",
              "Cloud-API": "Funktioniert ebenfalls gut",
              "Besser geeignet": "Beides"
            },
            {
              "Aufgabe": "Kosten pro Token",
              "Lokales LLM": "Keine; Hardware und Strom",
              "Cloud-API": "Abrechnung pro Token",
              "Besser geeignet": "Lokal bei hohem Volumen"
            },
            {
              "Aufgabe": "Offline",
              "Lokales LLM": "Läuft ohne Internet",
              "Cloud-API": "Internet erforderlich",
              "Besser geeignet": "Lokal"
            },
            {
              "Aufgabe": "Sehr lange Dokumente",
              "Lokales LLM": "Durch Speicher begrenzt",
              "Cloud-API": "Rund 1 Mio. Token bei Flaggschiffen",
              "Besser geeignet": "Cloud"
            },
            {
              "Aufgabe": "Verfügbarkeitszusage",
              "Lokales LLM": "Ihre eigene Verantwortung",
              "Cloud-API": "Je nach Vertrag des Anbieters",
              "Besser geeignet": "Cloud"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "Entscheidungsbaum in 30 Sekunden",
          "content": [
            "**Frage 1: Müssen die Daten bei Ihnen bleiben (Recht, Medizin, vertraulich)?**",
            "- Ja: **lokal nutzen.** Dass Eingaben auf Ihrem Rechner bleiben, ist der Hauptvorteil.",
            "- Nein: nächste Frage.",
            "",
            "**Frage 2: Brauchen Sie aktuelle Informationen (Nachrichten, Preise, Ereignisse)?**",
            "- Ja: **Cloud nutzen** oder ein Suchwerkzeug anbinden.",
            "- Nein: nächste Frage.",
            "",
            "**Frage 3: Haben Sie mindestens 40 GB Speicher für ein großes Modell?**",
            "- Ja: **ein lokales 70B testen** und mit Ihren eigenen Aufgaben vergleichen.",
            "- Nein: für schwere Aufgaben **Cloud nutzen.**",
            "",
            "**Frage 4: Noch unsicher?** [Beides mit PromptQuorum testen](/de)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "Noch unentschieden? Erst testen, dann festlegen",
          "content": [
            "Wenn Sie bei einer Aufgabe zwischen lokal und Cloud schwanken, können Sie mit [PromptQuorum kostenlos](/de):"
          ],
          "items": [
            "einen Prompt an Ihr lokales Ollama und 25+ Cloud-Modelle senden",
            "die Antwortqualität nebeneinander vergleichen",
            "Unterschiede bei Tempo, Kosten und Qualität an eigenen Daten sehen",
            "anhand von Ergebnissen statt Theorie entscheiden"
          ]
        },
        "qualityGap": {
          "title": "Warum sind lokale LLMs bei komplexen Aufgaben schwächer als Cloud-Modelle?",
          "content": [
            "**Die Qualität bei schweren Aufgaben ist meist die größte Grenze.** Flaggschiffe wie die GPT-6-Reihe von OpenAI und Claude Opus 5.6 von Anthropic laufen auf Rechenzentrums-Hardware und sind weit größer als alles, was auf einen Desktop passt.",
            "Auch unter lokalen Modellen zählt die Größe. Metas Modellkarte nennt für Llama 3.1 8B Instruct 69,4 bei MMLU, 72,6 bei HumanEval und 51,9 bei MATH. Die 70B-Version erreicht 83,6, 80,5 und 68,0. Das sind Herstellerangaben zu einer Modellfamilie von 2024; neuere offene Modelle schneiden anders ab.",
            "Der Abstand hängt von der Aufgabe ab. Zusammenfassungen, einfache Fragen und Übersetzungen gelingen lokal oft gut. Mehrstufiges Schließen, anspruchsvolle Mathematik und große Coding-Aufgaben zeigen den Unterschied. Allgemeine Grenzen wie Halluzinationen betreffen beide, siehe [Grenzen von KI: was LLMs nicht können](/de/prompt-engineering/ai-limitations-what-llms-cant-do)."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-de.webp",
          "imageCaption": "Qualität lokal vs. Cloud nach Aufgabe (redaktionelle Einschätzung, kein Benchmark)",
          "columns": [
            "Aufgabentyp",
            "Lokal 7B",
            "Lokal 70B",
            "Cloud-Flaggschiff"
          ],
          "rows": [
            {
              "Aufgabentyp": "Einfache Fragen",
              "Lokal 7B": "Ausreichend",
              "Lokal 70B": "Gut",
              "Cloud-Flaggschiff": "Sehr gut"
            },
            {
              "Aufgabentyp": "Code erklären",
              "Lokal 7B": "Ausreichend",
              "Lokal 70B": "Gut",
              "Cloud-Flaggschiff": "Sehr gut"
            },
            {
              "Aufgabentyp": "Mehrstufiges Schließen",
              "Lokal 7B": "Schwach",
              "Lokal 70B": "Ausreichend",
              "Cloud-Flaggschiff": "Sehr gut"
            },
            {
              "Aufgabentyp": "Höhere Mathematik",
              "Lokal 7B": "Schwach",
              "Lokal 70B": "Ausreichend",
              "Cloud-Flaggschiff": "Gut"
            },
            {
              "Aufgabentyp": "Lange Texte",
              "Lokal 7B": "Ausreichend",
              "Lokal 70B": "Gut",
              "Cloud-Flaggschiff": "Sehr gut"
            },
            {
              "Aufgabentyp": "Aktuelles",
              "Lokal 7B": "Ohne Suche nichts",
              "Lokal 70B": "Ohne Suche nichts",
              "Cloud-Flaggschiff": "Gut mit Websuche"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "Wann zählt die Ausgabequalität?",
          "decisionBlock": {
            "title": "Wann zählt die Ausgabequalität?",
            "localIf": [
              "Zusammenfassungen, einfache Fragen oder Code erklären",
              "Kleine Qualitätsunterschiede haben keine Folgen"
            ],
            "cloudIf": [
              "Komplexe Analysen, etwa rechtlich oder finanziell",
              "Die Qualität wirkt sich auf Kunden oder Umsatz aus"
            ],
            "quick": [
              "Folgenreiche Arbeit: stärkstes Modell nutzen und prüfen",
              "Einfache Aufgaben: erst lokal testen"
            ]
          }
        },
        "speed": {
          "title": "Wie schnell sind lokale LLMs im Vergleich zu Cloud-APIs?",
          "content": [
            "**Auf normaler Hardware ist die lokale Ausgabe langsamer.** Grob geschätzt erzeugt ein 7B-Modell auf einer Laptop-CPU 10–25 Token/s, eine Cloud-API liefert meist 80–150 Token/s. Eine schnelle GPU wie die NVIDIA RTX 4090 kann mit demselben kleinen Modell etwa 130–160 Token/s erreichen. PromptQuorum hat diese Werte nicht gemessen.",
            "Ab etwa 20 Token/s fühlt sich Chatten brauchbar an. Bei Stapelverarbeitung hunderter Dokumente schmerzt der Abstand. Passt ein Modell nicht in den GPU-Speicher und weicht auf die CPU aus, wird es deutlich langsamer."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-de.webp",
          "imageCaption": "Geschätztes Ausgabetempo: lokale CPU, lokale GPU und Cloud-API"
        },
        "whenSpeedMatters": {
          "title": "Wann zählt das Tempo?",
          "decisionBlock": {
            "title": "Wann zählt das Tempo?",
            "localIf": [
              "Interaktiver Chat, bei dem 10–25 Token/s genügen",
              "Datenschutz ist wichtiger als Tempo"
            ],
            "cloudIf": [
              "Große Dokumentenstapel",
              "Viele Nutzer brauchen gleichzeitig schnelle Antworten"
            ],
            "quick": [
              "Chat: lokal ist in Ordnung",
              "Hoher Durchsatz: Cloud"
            ]
          }
        },
        "hardware": {
          "title": "Welche Hardware brauchen Sie für lokale LLMs?",
          "content": [
            "**Der Speicher ist die wichtigste Hardwaregrenze lokaler KI.** Modell und Kontext müssen in den VRAM (bei Apple Silicon in den gemeinsamen Speicher) passen, damit es schnell läuft. Mehr Kontext braucht mehr Speicher. Mehr dazu im [Hardware-Ratgeber für lokale LLMs](/de/local-llms/local-llm-hardware-guide).",
            "Ein 70B-Modell in Q4-Quantisierung braucht etwa 40–48 GB. Apples Mac Studio vom August 2026 bietet bis zu 128 GB mit M5 Max (Basismodell ab 2.999 €, Stand August 2026) und bis zu 512 GB mit M5 Ultra.",
            "Ohne passende GPU bleiben Sie bei kleinen Modellen von etwa 3B–8B. Laptops drosseln bei Dauerlast, und das Modell konkurriert mit anderen Programmen um Speicher."
          ],
          "columns": [
            "Hardware",
            "Sinnvolle Modellgröße (Q4)",
            "Was zu erwarten ist"
          ],
          "rows": [
            {
              "Hardware": "Laptop, 8 GB RAM",
              "Sinnvolle Modellgröße (Q4)": "3B–8B",
              "Was zu erwarten ist": "Einfache Aufgaben; wenig Platz für andere Programme"
            },
            {
              "Hardware": "Laptop, 16 GB RAM",
              "Sinnvolle Modellgröße (Q4)": "Bis etwa 14B",
              "Was zu erwarten ist": "Gut für Alltagstexte und Zusammenfassungen"
            },
            {
              "Hardware": "Apple Silicon, 18–36 GB",
              "Sinnvolle Modellgröße (Q4)": "14B bis etwa 30B",
              "Was zu erwarten ist": "Bequem für den täglichen Einsatz"
            },
            {
              "Hardware": "GPU mit 24 GB VRAM",
              "Sinnvolle Modellgröße (Q4)": "Etwa 30B-Klasse",
              "Was zu erwarten ist": "Schnelle Ausgabe; 70B passt nicht ganz"
            },
            {
              "Hardware": "48 GB oder mehr",
              "Sinnvolle Modellgröße (Q4)": "70B",
              "Was zu erwarten ist": "Näher an Cloud-Qualität, aber nicht gleich"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-de.svg",
          "imageCaption": "Hardwarebedarf nach Modellgröße, 7B bis 70B bei Q4 (Schätzwerte)."
        },
        "whenHardwareMatters": {
          "title": "Wann zählt die Hardware?",
          "decisionBlock": {
            "title": "Wann zählt die Hardware?",
            "localIf": [
              "Sie haben mindestens 16 GB Speicher",
              "Sie kaufen bei Bedarf eine GPU oder einen Mac mit mehr Speicher"
            ],
            "cloudIf": [
              "Ihr Rechner hat höchstens 8 GB und ist nicht aufrüstbar",
              "Sie wollen keine Hardware pflegen"
            ],
            "quick": [
              "8 GB: kleine lokale Modelle oder Cloud",
              "Ab 40 GB: ein lokales 70B wird möglich"
            ]
          }
        },
        "noInternet": {
          "title": "Warum haben lokale LLMs keinen Zugriff auf aktuelle Informationen?",
          "content": [
            "**Ein lokales Modell hat einen Trainingsstand.** Für Llama 3.1 nennt Meta zum Beispiel Dezember 2023. Von sich aus kann das Modell keine Seiten öffnen und keine Nachrichten oder Preise prüfen.",
            "Das lässt sich mit Werkzeugen ergänzen: Dokumentensuche (RAG) für eigene Dateien oder ein Websuche-Plugin in manchen Oberflächen. Dabei gehen die Suchanfragen ins Internet.",
            "Cloud-Assistenten haben Websuche oft eingebaut. Für Nachrichtenüberblicke oder aktuelle Produktvergleiche ist das meist der einfachere Weg. Siehe [Lokale LLMs vs. Cloud-APIs](/de/local-llms/local-llms-vs-cloud-apis)."
          ]
        },
        "whenRealtimeMatters": {
          "title": "Wann zählen aktuelle Informationen?",
          "decisionBlock": {
            "title": "Wann zählen aktuelle Informationen?",
            "localIf": [
              "Sie arbeiten mit eigenen Dokumenten, Code oder Archiven",
              "Älteres Wissen reicht aus"
            ],
            "cloudIf": [
              "Sie brauchen aktuelle Preise, Nachrichten oder Marktdaten",
              "Sie brauchen neue Artikel oder Live-Webseiten"
            ],
            "quick": [
              "Live-Daten: Cloud oder Suchwerkzeug",
              "Nur eigene Daten: lokal ist in Ordnung"
            ]
          }
        },
        "setup": {
          "title": "Wie aufwendig sind Einrichtung und Pflege eines lokalen LLM?",
          "content": [
            "**Eine Cloud-API braucht ein Konto, einen Schlüssel und eine Anfrage.** Ein lokales LLM braucht eine Inferenz-Software wie [Ollama](/de/local-llms/run-first-local-llm) oder LM Studio, einen Modelldownload von mehreren Gigabyte und manchmal Treiberkorrekturen. Rechnen Sie für die erste Einrichtung grob mit 10–40 Minuten (Schätzung).",
            "Dazu kommt die Pflege: Software aktualisieren, neue Modelle laden und nach Systemupdates die Kompatibilität prüfen. Siehe [Ollama installieren](/de/local-llms/run-first-local-llm) und bei Fehlern die [Fehlerbehebung für lokale LLMs](/de/local-llms/troubleshooting-local-llm-setup)."
          ],
          "image": "/images/local-llm-limitations-setup-time-de.svg",
          "imageCaption": "Einrichtungszeit: lokal etwa 10–40 Minuten, Cloud-API etwa 5 (Schätzwerte)."
        },
        "whenSetupMatters": {
          "title": "Wann zählt der Einrichtungsaufwand?",
          "decisionBlock": {
            "title": "Wann zählt der Einrichtungsaufwand?",
            "localIf": [
              "Sie können Softwareprobleme selbst lösen",
              "Sie haben Zeit für Einrichtung und Updates"
            ],
            "cloudIf": [
              "Sie wollen keine Infrastruktur betreiben",
              "Nicht-technische Nutzer brauchen eine Lösung ohne Aufwand"
            ],
            "quick": [
              "Bastler: lokal ist in Ordnung",
              "Produkte für andere: Cloud macht weniger Arbeit"
            ]
          }
        },
        "contextWindow": {
          "id": "context-window",
          "title": "Wie groß ist das Kontextfenster lokaler LLMs?",
          "content": [
            "**Oft begrenzt zuerst die App-Einstellung, nicht das Modell.** Ollamas Standardkontext beträgt 4k Token unter 24 GiB VRAM, 32k von 24 bis 48 GiB und 256k ab 48 GiB.",
            "Sie können ihn mit dem Regler in der Ollama-App oder mit `OLLAMA_CONTEXT_LENGTH=64000 ollama serve` erhöhen. Längerer Kontext belegt mehr Speicher. Llama 3.1 unterstützt bis zu 128k Token.",
            "Aktuelle Claude-Modelle und OpenAI-Flaggschiffe bieten rund 1 Mio. Token. Für ganze Bücher oder große Codebasen ist die Cloud oder das Aufteilen des Textes praktischer."
          ]
        },
        "whenContextMatters": {
          "title": "Wann zählt das Kontextfenster?",
          "decisionBlock": {
            "title": "Wann zählt das Kontextfenster?",
            "localIf": [
              "Ihre Anfragen haben nur einige tausend Token",
              "Sie können lange Dokumente aufteilen"
            ],
            "cloudIf": [
              "Sie verarbeiten ganze Bücher oder große Codebasen",
              "Sie analysieren stundenlange Transkripte am Stück"
            ],
            "quick": [
              "Kurze Eingaben: lokal ist in Ordnung",
              "Sehr lange Eingaben: Cloud oder Aufteilen"
            ]
          }
        },
        "regionalContext": {
          "title": "Regionale Aspekte: lokale vs. Cloud-LLMs",
          "content": [
            "**EU (DSGVO):** Lokale Inferenz vermeidet, dass Eingaben an einen Cloud-Anbieter gehen, was Fragen zur Datenübermittlung vereinfachen kann. Allein dadurch ist die Verarbeitung nicht rechtskonform: Rechtsgrundlage und Schutzmaßnahmen bleiben nötig.",
            "**Japan:** Prüfen Sie beim Einsatz im Unternehmen die staatlichen AI Guidelines for Business (METI und MIC), ob lokal oder in der Cloud.",
            "**China:** Das Datensicherheitsgesetz und das Gesetz zum Schutz persönlicher Informationen knüpfen Datenexporte an Bedingungen. Lokale Inferenz hält Eingaben in eigenen Systemen, weitere Pflichten bleiben.",
            "Dies ist eine allgemeine Information, keine Rechtsberatung."
          ]
        },
        "whenCloud": {
          "title": "Wann sollten Sie statt eines lokalen LLM eine Cloud-API nutzen?",
          "items": [
            "**Höchste Qualität ist nötig:** komplexer Code, tiefe Analysen oder wichtige Dokumente. Siehe [Lokale LLMs vs. Cloud-APIs](/de/local-llms/local-llms-vs-cloud-apis).",
            "**Aktuelle Informationen sind nötig:** Nachrichten, Live-Daten oder Webseiten.",
            "**Die Zeit ist knapp:** Für einen schnellen Prototyp ist ein API-Schlüssel schneller als eine lokale Installation.",
            "**Die Hardware ist begrenzt:** Mit 4–8 GB RAM laufen nur kleine Modelle gut.",
            "**Die Dokumente sind sehr lang:** Großer Kontext ist in der Cloud einfacher.",
            "**Sie wollen zuerst vergleichen:** [PromptQuorum](/de) sendet einen Prompt an Ihr lokales Ollama-Modell und 25+ Cloud-Modelle."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "Wann Sie KEINE lokalen LLMs nutzen sollten",
          "content": [
            "In diesen Fällen sind lokale LLMs eine schlechte Wahl:",
            "",
            "**Komplexes mehrstufiges Schließen:** Kleine lokale Modelle verlieren oft über mehrere Schritte den Faden.",
            "",
            "**Aktuelle Informationen:** Ohne Suchwerkzeug kennt das Modell keine neuen Ereignisse.",
            "",
            "**Rechtliche oder medizinische Entscheidungen:** Fehler sind teuer; jede Modellausgabe braucht fachliche Prüfung.",
            "",
            "**Öffentliche Produkte mit Verfügbarkeitszusage:** Sie müssten die Server selbst betreiben und überwachen.",
            "",
            "**Große Stapel unter Zeitdruck:** Ein einzelner Desktop kann Stunden brauchen."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "Beste lokale oder Cloud-Lösung nach Anwendungsfall",
          "content": [
            "- **Datenschutz:** lokal (Ollama mit einem Modell, das in Ihren Speicher passt)",
            "- **Schwerstes Reasoning und Coding:** Cloud-Flaggschiff",
            "- **Günstige einfache Anfragen:** kleines Cloud-Modell oder lokal, je nach Volumen",
            "- **Dauerhaft hohes Volumen:** lokal, wenn passende Hardware vorhanden ist",
            "- **Entscheidungshilfe:** [PromptQuorum](/de), um lokal und Cloud mit eigenen Prompts zu vergleichen"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "Schnellübersicht: lokal vs. Cloud",
          "columns": [
            "Kennzahl",
            "Lokales LLM (CPU)",
            "Lokales LLM (GPU)",
            "Cloud-API"
          ],
          "rows": [
            {
              "Kennzahl": "Tempo (Schätzung)",
              "Lokales LLM (CPU)": "10–25 Token/s",
              "Lokales LLM (GPU)": "50–160 Token/s",
              "Cloud-API": "80–150 Token/s"
            },
            {
              "Kennzahl": "Modellgröße",
              "Lokales LLM (CPU)": "Kleine Modelle",
              "Lokales LLM (GPU)": "Durch VRAM begrenzt",
              "Cloud-API": "Größte Modelle des Anbieters"
            },
            {
              "Kennzahl": "Speicher",
              "Lokales LLM (CPU)": "8–16 GB RAM",
              "Lokales LLM (GPU)": "8–24 GB VRAM",
              "Cloud-API": "Keiner auf Ihrer Seite"
            },
            {
              "Kennzahl": "Einrichtung (Schätzung)",
              "Lokales LLM (CPU)": "10–40 Minuten",
              "Lokales LLM (GPU)": "10–60 Minuten",
              "Cloud-API": "Etwa 5 Minuten"
            },
            {
              "Kennzahl": "Standardkontext",
              "Lokales LLM (CPU)": "4k in Ollama",
              "Lokales LLM (GPU)": "4k–32k in Ollama",
              "Cloud-API": "Rund 1 Mio. bei Flaggschiffen"
            },
            {
              "Kennzahl": "Kosten",
              "Lokales LLM (CPU)": "Strom und vorhandener PC",
              "Lokales LLM (GPU)": "900–2.200 €+ Hardware",
              "Cloud-API": "$5–50/Monat (wenig Nutzung)"
            },
            {
              "Kennzahl": "Live-Webdaten",
              "Lokales LLM (CPU)": "Nur mit Werkzeugen",
              "Lokales LLM (GPU)": "Nur mit Werkzeugen",
              "Cloud-API": "Oft eingebaut"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "Häufig gestellte Fragen",
          "faqs": [
            {
              "q": "Lokales LLM oder Cloud-API: Was soll ich nutzen?",
              "a": "Lokal, wenn Eingaben auf Ihrem Rechner bleiben sollen. Cloud, wenn Sie beste Qualität oder aktuelle Informationen brauchen. Unsicher? Senden Sie mit PromptQuorum einen Prompt an Ihr lokales Ollama und 25+ Cloud-Modelle und vergleichen Sie."
            },
            {
              "q": "Ist ein lokales LLM schneller als eine Cloud-API?",
              "a": "Auf normaler Hardware meist nicht. Geschätzt läuft ein 7B-Modell auf der CPU mit 10–25 Token/s, eine Cloud-API mit 80–150 Token/s. Eine schnelle GPU wie die RTX 4090 (gebraucht etwa 2.900–3.800 €) kann bei kleinen Modellen mithalten."
            },
            {
              "q": "Ist ein lokales LLM günstiger als eine API?",
              "a": "Das hängt vom Volumen ab. Teilen Sie den Hardwarepreis (oft 900–2.200 €) durch Ihre monatliche API-Rechnung minus Strom, dann erhalten Sie die Monate bis zur Amortisation. Bei $5–50 im Monat ist die Cloud oft günstiger."
            },
            {
              "q": "Wann lokales LLM statt Cloud?",
              "a": "Wenn Daten auf dem Gerät bleiben sollen, Sie offline arbeiten, die Aufgaben Routine sind und genug Speicher da ist. Cloud bei schwerem Reasoning, aktuellen Informationen, sehr langen Dokumenten oder schwacher Hardware."
            },
            {
              "q": "Was sind die wichtigsten Grenzen lokaler LLMs?",
              "a": "Sechs: schwächeres Reasoning, langsamere Ausgabe auf normaler Hardware, Speicherbedarf großer Modelle, keine eingebauten Live-Daten, Einrichtungs- und Pflegeaufwand sowie kürzerer Kontext auf den meisten Privatrechnern."
            },
            {
              "q": "Haben lokale KI-Modelle Einschränkungen oder Nutzungslimits?",
              "a": "Es gibt keine Ratenlimits oder Token-Kontingente eines Anbieters. Einschränkungen bestehen trotzdem: Jedes Modell hat eine Lizenz (Llama eine eigene Community-Lizenz mit Nutzungsrichtlinie), und das eingebaute Sicherheitstraining kann Anfragen ablehnen."
            },
            {
              "q": "Warum ist mein lokales LLM durch Token begrenzt?",
              "a": "Meist wegen der Kontext-Einstellung der App. Ollama startet unter 24 GiB VRAM mit 4k Token. Erhöhen Sie den Regler oder setzen Sie OLLAMA_CONTEXT_LENGTH. Die Obergrenze setzen Modell und Speicher."
            },
            {
              "q": "Wie schneiden 7B- gegenüber 70B-Modellen ab?",
              "a": "Größer ist deutlich stärker, braucht aber mehr Speicher. Meta nennt für Llama 3.1 8B und 70B 69,4 zu 83,6 bei MMLU und 51,9 zu 68,0 bei MATH. Das 70B braucht in Q4 etwa 40–48 GB, das 8B etwa 8 GB."
            },
            {
              "q": "Wie unterscheidet sich ein lokales LLM von der OpenAI-API?",
              "a": "Bei der API geht Ihr Prompt an den Anbieter, der das Modell betreibt und pro Token abrechnet. Lokal läuft das Modell auf Ihrer Hardware: keine Token-Rechnung und offline nutzbar, aber kleinere Modelle und eigene Pflege."
            },
            {
              "q": "Was bedeutet lokales LLM-Hosting?",
              "a": "Sie betreiben das Modell auf eigenem Rechner oder Server statt über eine öffentliche API und bestimmen, wohin Daten fließen. Für ein Team kommen Zugriffskontrolle, Updates, Überwachung und genug GPU-Speicher für mehrere Nutzer hinzu."
            },
            {
              "q": "Kann ich ein 70B-Modell auf meinem Laptop ausführen?",
              "a": "Meist nicht. Ein 70B-Modell braucht bei Q4 etwa 40–48 GB (Schätzwert), ein Laptop mit 16 GB ist also zu klein. Laptops mit 64 GB oder mehr gemeinsamem Speicher können es laden, das Tempo hängt aber vom Chip ab. Auf den meisten Laptops sind 7–8B- oder 13B-Modelle die praktische Wahl."
            },
            {
              "q": "Welche lokalen LLMs sind am besten?",
              "a": "Ein bestes Modell gibt es nicht. Zu den Open-Weight-Familien zählen Llama, Qwen, Mistral, Gemma und gpt-oss. Wählen Sie eine Größe, die in Ihren Speicher passt, und testen Sie mit eigenen Aufgaben. Siehe unsere [Übersicht lokaler LLMs](/de/local-llms/best-local-llms)."
            },
            {
              "q": "Kann ich ein lokales LLM offline nutzen?",
              "a": "Ja. Nach dem Download von App und Modell läuft die Inferenz auf Ihrem Rechner ohne Internet. Websuche, Cloud-Modelle und Updates brauchen weiterhin eine Verbindung."
            },
            {
              "q": "Wie groß ist das maximale Kontextfenster lokal?",
              "a": "Das hängt von Modell und Speicher ab. Llama 3.1 unterstützt bis zu 128K Token, Ollama startet aber mit 4k unter 24 GiB VRAM, 32k bei 24–48 GiB und 256k ab 48 GiB. Aktuelle Spitzenmodelle in der Cloud bieten etwa 1 Million Token."
            },
            {
              "q": "Brauche ich eine GPU für lokale LLMs?",
              "a": "Nein, kleine Modelle laufen auf der CPU, aber langsam: etwa 10–25 Token/s bei einem 7B-Modell (Schätzwert). Eine GPU oder Apple Silicon macht den Chat deutlich angenehmer."
            },
            {
              "q": "Was kostet ein lokales LLM?",
              "a": "Software und viele Open-Weight-Modelle sind im Rahmen ihrer Lizenzen kostenlos herunterladbar. Kosten entstehen durch Hardware, oft 900–2.200 €, und Strom. Zum Vergleich: Die Listenpreise für Claude liegen bei $0,10–8 je Million Eingabe-Token und $0,50–40 je Million Ausgabe-Token."
            },
            {
              "q": "Ollama oder LM Studio?",
              "a": "Ollama passt für Kommandozeile, Skripte und das Bereitstellen einer API. LM Studio passt, wenn Sie eine grafische Oberfläche bevorzugen, und bietet ebenfalls einen lokalen Server. Beide führen Open-Weight-Modelle aus. Siehe [Ollama vs. LM Studio](/de/local-llms/ollama-vs-lm-studio)."
            },
            {
              "q": "Kann ich GPT-Modelle lokal ausführen?",
              "a": "Nicht die GPT-Spitzenmodelle: OpenAI bietet sie über API und Apps an. Unter Apache 2.0 veröffentlicht OpenAI aber die Open-Weight-Modelle gpt-oss; laut OpenAI läuft gpt-oss-20b mit 16 GB Speicher und gpt-oss-120b auf einer einzelnen 80-GB-GPU."
            },
            {
              "q": "Wie lange dauert die Einrichtung eines lokalen LLM?",
              "a": "Geschätzt etwa 10–40 Minuten: wenige Minuten für die Installation von Ollama oder LM Studio, dann der Modell-Download, abhängig von Größe und Leitung. Probleme mit GPU-Treibern können zusätzlich Zeit kosten."
            },
            {
              "q": "Gilt die DSGVO auch für lokale LLMs?",
              "a": "Ja. Die DSGVO gilt für die Verarbeitung personenbezogener Daten, egal wo das Modell läuft. Lokaler Betrieb vermeidet, dass Prompts an einen Modellanbieter gehen, Sie brauchen aber weiterhin eine Rechtsgrundlage, Schutzmaßnahmen und Dokumentation. Fragen Sie Ihren Datenschutzbeauftragten."
            },
            {
              "q": "Ist ein lokales LLM für den Mittelstand geeignet?",
              "a": "Es kann passen, etwa für interne Entwürfe und Zusammenfassungen, bei denen Daten im Haus bleiben sollen. Planen Sie Hardware, Wartung, Zugriffskontrolle und die Prüfung der Ergebnisse ein. Für Kundenanwendungen oder anspruchsvolle Aufgaben vergleichen Sie einen Cloud-Dienst mit Auftragsverarbeitungsvertrag."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "Quellen",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- Standardwerte und Einstellung der Kontextlänge",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- Benchmarkwerte, Kontextlänge und Trainingsstand (Herstellerangaben)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- Aktuelle Claude-Modelle, Kontextfenster und Listenpreise",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- Aktuelle OpenAI-Modelle und Kontextfenster",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Lizenzbedingungen für Llama 3.1",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Speicheroptionen des Mac Studio",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- Lizenz und Speicherbedarf der Open-Weight-Modelle gpt-oss (Herstellerangaben)"
          ]
        },
        "commonMistakes": {
          "title": "Häufige Fehler bei lokalen LLMs",
          "items": [
            "**Von einem 7B-Modell Flaggschiff-Niveau erwarten:** Testen Sie es zuerst mit echten Aufgaben.",
            "**Den Speicher unterschätzen:** Prüfen Sie vor dem Download die [Hardwareanforderungen](/de/local-llms/local-llm-hardware-guide).",
            "**Die Kontext-Einstellung auf Standard lassen:** Lange Dokumente werden abgeschnitten.",
            "**Die Pflege vergessen:** Updates und Treiber gehören zu den Kosten."
          ]
        },
        "relatedReading": {
          "title": "Verwandte Artikel",
          "items": [
            "[Wie viel VRAM brauche ich für lokale LLMs? (Hardware-Guide)](/de/local-llms/how-much-vram-local-llm)",
            "[Ollama installieren: Schritt-für-Schritt-Anleitung](/de/local-llms/how-to-install-ollama)",
            "[LM Studio vs. Ollama: Welches ist besser?](/de/local-llms/ollama-vs-lm-studio)",
            "Die besten lokalen Modelle 2026 im Vergleich",
            "[Prompt Engineering für lokale LLMs (Techniken & Tricks)](/de/local-llms/prompt-engineering-for-local-models)"
          ]
        }
      }
    },
    fr: {
      "designSkin": "hub",
      "theme": "Débuter",
      "title": "LLM Local vs API Cloud : Quand utiliser lequel (Comparatif 2026)",
      "seoTitle": "LLM local vs cloud 2026 : confidentialité ou vitesse ?",
      "intro": "Un LLM local est un modèle comme Llama, Qwen ou Mistral exécuté sur votre propre ordinateur via Ollama, LM Studio ou llama.cpp. Face aux API cloud, il a six limites pratiques : qualité sur les tâches difficiles, vitesse, mémoire, données en direct, installation et longueur de contexte. Cette page montre quand chaque limite compte et quand l'IA locale reste le meilleur choix.",
      "metaDescription": "Limites d'un LLM local face aux API cloud : qualité, vitesse, mémoire, contexte et actualité. Tableau : quoi garder en local ou dans le cloud.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-fr.webp",
      "twitterDescription": "Limites d'un LLM local face aux API cloud : qualité, vitesse, mémoire, contexte et actualité. Tableau : quoi garder en local ou dans le cloud.",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**Les LLM locaux restent derrière les grands modèles cloud pour le raisonnement, la longueur de contexte et la vitesse sur du matériel courant, et ne consultent pas seuls des informations à jour.** Ils conviennent aux tâches confidentielles, hors ligne et répétitives ; pour la précision maximale, les très longs documents ou l'actualité, préférez une API cloud.",
      "audience": "Développeurs et directeurs IT de PME devant choisir entre LLMs locaux et Cloud APIs",
      "readTime": "7 min de lecture",
      "educationalLevel": "Débutant",
      "primaryTerm": "limitations des LLMs locaux",
      "toc": [
        {
          "label": "En une phrase",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "En termes simples",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "Points clés",
          "anchor": "#key-takeaways"
        },
        {
          "label": "Décision rapide : local vs cloud",
          "anchor": "#quick-decision"
        },
        {
          "label": "Limitation 5 : fenêtre de contexte",
          "anchor": "#context-window"
        },
        {
          "label": "Quand NE PAS utiliser les LLMs locaux",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "Meilleur LLM local par cas d'usage",
          "anchor": "#best-choice"
        },
        {
          "label": "Synthèse rapide",
          "anchor": "#quick-facts"
        },
        {
          "label": "Questions fréquemment posées",
          "anchor": "#faq"
        },
        {
          "label": "Sources et références",
          "anchor": "#sources"
        }
      ],
      "quickAnswerTop": {
        "fr": {
          "question": "Quelles sont les limites d'un LLM local face à une API cloud ?",
          "answer": "Six limites pratiques : raisonnement plus faible, génération plus lente sur du matériel courant, mémoire importante pour les grands modèles, pas d'accès web intégré, installation plus lourde et fenêtre de contexte souvent plus courte. Local pour le confidentiel, le hors ligne et la routine ; cloud pour le raisonnement difficile et l'actualité.",
          "bullets": [
            "Qualité : selon la fiche de Meta, Llama 3.1 8B obtient 69,4 sur MMLU et le 70B 83,6",
            "Vitesse : un CPU de portable est plusieurs fois plus lent qu'une API cloud (estimation)",
            "Contexte : Ollama démarre à 4k tokens sous 24 Gio de VRAM",
            "Données en direct : sans outil de recherche, rien après la date d'entraînement",
            "Local pour la confidentialité et la routine ; cloud pour les tâches difficiles"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "Présentation interactive de 14 diapositives sur les limites des LLM locaux : qualité (chiffres Meta 8B contre 70B), vitesse, mémoire, données en direct, installation et choix entre local et cloud. Vitesses, mémoire et durées sont des estimations. Imprimable en PDF.",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "En une phrase",
          "content": [
            "Les LLM locaux échangent un peu de qualité, de vitesse et de données en direct contre la confidentialité et la maîtrise des coûts."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "En termes simples",
          "content": [
            "<strong>LLM locaux :</strong> vous téléchargez un modèle sur votre ordinateur (avec Ollama ou LM Studio). Les requêtes y sont traitées. Inconvénients : limites matérielles, lenteur sur les petites machines et installation.",
            "<strong>API cloud (OpenAI GPT, Anthropic Claude) :</strong> vous envoyez du texte à un serveur distant. Vous obtenez de plus grands modèles et un long contexte, et vous payez au token.",
            "<strong>Décision :</strong> local pour le confidentiel et le hors ligne. Cloud pour les tâches les plus difficiles et l'actualité."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "Les LLM locaux apportent confidentialité, usage hors ligne et aucun coût par token ; en échange, ils sont plus faibles sur les tâches difficiles, plus lents sur du matériel courant et sans accès web intégré."
            },
            {
              "type": "plain-terms",
              "text": "Avec l'IA locale, vos requêtes sont traitées sur votre machine et non chez un fournisseur cloud. En contrepartie, il faut du matériel, de l'installation et accepter un modèle généralement plus faible que les plus grands modèles cloud."
            }
          ],
          "items": [
            "Écart de qualité : les petits modèles locaux obtiennent des scores nettement inférieurs aux grands. Meta indique 69,4 (8B) contre 83,6 (70B) sur MMLU pour Llama 3.1.",
            "Vitesse : environ 10–25 tokens/s pour un 7B sur CPU de portable, 80–150 tokens/s pour une API cloud (estimations).",
            "Pas d'accès web par défaut : un modèle local ne connaît que ses données d'entraînement tant qu'aucun outil de recherche ou de documents n'est branché.",
            "Mémoire : un modèle 70B demande environ 40–48 Go ; les 7B–8B tournent avec 8–16 Go.",
            "Contexte : Ollama démarre à 4k tokens sous 24 Gio de VRAM ; les modèles phares actuels de Claude et d'OpenAI offrent environ 1 M."
          ],
          "title": "Points clés"
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "LLM local ou modèle cloud : que choisir ?",
          "content": [
            "**Choisissez un LLM local si :**",
            "- Les requêtes ne doivent pas partir chez un tiers",
            "- Vous ne voulez pas payer au token",
            "- Vos tâches sont courantes (résumés, classement, brouillons)",
            "",
            "**Choisissez un modèle cloud si :**",
            "- Il vous faut le meilleur raisonnement ou code",
            "- Il vous faut des informations à jour",
            "- Il vous faut un très long contexte sans acheter de matériel",
            "",
            "**Règle rapide :**",
            "- Données sensibles : commencez en local",
            "- Tâches les plus dures : commencez dans le cloud",
            "- Doute : testez les deux avec [PromptQuorum](/fr)"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "Matrice de décision : LLM local vs API cloud",
          "columns": [
            "Tâche",
            "LLM local",
            "API cloud",
            "Mieux adapté"
          ],
          "rows": [
            {
              "Tâche": "Données sensibles",
              "LLM local": "Traitées sur votre machine",
              "API cloud": "Envoyées au fournisseur (voir contrat)",
              "Mieux adapté": "Local"
            },
            {
              "Tâche": "Chat rapide",
              "LLM local": "Dépend du matériel",
              "API cloud": "Rapide en fonctionnement normal",
              "Mieux adapté": "Cloud"
            },
            {
              "Tâche": "Code et raisonnement durs",
              "LLM local": "Plus faible, surtout petits modèles",
              "API cloud": "Modèles les plus puissants",
              "Mieux adapté": "Cloud"
            },
            {
              "Tâche": "Résumés de documents",
              "LLM local": "Un 7B–14B suffit souvent",
              "API cloud": "Fonctionne bien aussi",
              "Mieux adapté": "Les deux"
            },
            {
              "Tâche": "Coût par token",
              "LLM local": "Aucun ; matériel et électricité",
              "API cloud": "Facturé au token",
              "Mieux adapté": "Local à gros volume"
            },
            {
              "Tâche": "Hors ligne",
              "LLM local": "Fonctionne sans internet",
              "API cloud": "Internet requis",
              "Mieux adapté": "Local"
            },
            {
              "Tâche": "Très longs documents",
              "LLM local": "Limité par la mémoire",
              "API cloud": "Environ 1 M de tokens (modèles phares)",
              "Mieux adapté": "Cloud"
            },
            {
              "Tâche": "Garantie de disponibilité",
              "LLM local": "Votre responsabilité",
              "API cloud": "Selon les conditions du fournisseur",
              "Mieux adapté": "Cloud"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "Arbre de décision en 30 secondes",
          "content": [
            "**Q1 : les données doivent-elles rester chez vous (juridique, médical, confidentiel) ?**",
            "- Oui : **local.** Garder les requêtes sur votre machine est le principal avantage.",
            "- Non : question suivante.",
            "",
            "**Q2 : avez-vous besoin d'informations à jour (actualité, prix) ?**",
            "- Oui : **cloud**, ou branchez un outil de recherche.",
            "- Non : question suivante.",
            "",
            "**Q3 : disposez-vous d'au moins 40 Go de mémoire pour un grand modèle ?**",
            "- Oui : **essayez un 70B local** et comparez sur vos propres tâches.",
            "- Non : pour les tâches dures, **cloud.**",
            "",
            "**Q4 : toujours un doute ?** [Testez les deux avec PromptQuorum](/fr)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "Toujours indécis ? Testez avant de vous engager",
          "content": [
            "Si vous hésitez entre local et cloud pour une tâche précise, [PromptQuorum gratuit](/fr) permet de :"
          ],
          "items": [
            "envoyer un prompt à votre Ollama local et à 25+ modèles cloud",
            "comparer la qualité des réponses côte à côte",
            "voir les écarts de vitesse, coût et qualité sur vos données",
            "décider sur des résultats plutôt que sur la théorie"
          ]
        },
        "qualityGap": {
          "title": "Pourquoi les LLM locaux sont-ils plus faibles sur les tâches complexes ?",
          "content": [
            "**La qualité sur les tâches difficiles est souvent la première limite.** Les modèles phares comme la série GPT-6 d'OpenAI et Claude Opus 5.6 d'Anthropic tournent en centre de données et sont bien plus grands que ce qui tient sur un ordinateur de bureau.",
            "La taille compte aussi parmi les modèles locaux. La fiche de Meta donne à Llama 3.1 8B Instruct 69,4 sur MMLU, 72,6 sur HumanEval et 51,9 sur MATH. La version 70B obtient 83,6, 80,5 et 68,0. Ce sont des chiffres de l'éditeur pour une famille de 2024 ; les modèles ouverts plus récents diffèrent.",
            "L'écart dépend de la tâche. Résumés, questions simples et traduction marchent souvent bien en local. Le raisonnement en plusieurs étapes, les maths avancées et les gros travaux de code montrent la différence. Les hallucinations touchent les deux, voir [Les limites de l'IA : ce que les LLM ne savent pas faire](/fr/prompt-engineering/ai-limitations-what-llms-cant-do)."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-fr.webp",
          "imageCaption": "Qualité local vs cloud par tâche (appréciation de la rédaction, pas un benchmark)",
          "columns": [
            "Type de tâche",
            "Local 7B",
            "Local 70B",
            "Cloud phare"
          ],
          "rows": [
            {
              "Type de tâche": "Questions simples",
              "Local 7B": "Correct",
              "Local 70B": "Bon",
              "Cloud phare": "Excellent"
            },
            {
              "Type de tâche": "Explication de code",
              "Local 7B": "Correct",
              "Local 70B": "Bon",
              "Cloud phare": "Excellent"
            },
            {
              "Type de tâche": "Raisonnement en étapes",
              "Local 7B": "Faible",
              "Local 70B": "Correct",
              "Cloud phare": "Excellent"
            },
            {
              "Type de tâche": "Maths avancées",
              "Local 7B": "Faible",
              "Local 70B": "Correct",
              "Cloud phare": "Bon"
            },
            {
              "Type de tâche": "Textes longs",
              "Local 7B": "Correct",
              "Local 70B": "Bon",
              "Cloud phare": "Excellent"
            },
            {
              "Type de tâche": "Actualité",
              "Local 7B": "Rien sans recherche",
              "Local 70B": "Rien sans recherche",
              "Cloud phare": "Bon avec recherche web"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "Quand la qualité compte-t-elle ?",
          "decisionBlock": {
            "title": "Quand la qualité compte-t-elle ?",
            "localIf": [
              "Résumés, questions simples ou explication de code existant",
              "De petits écarts de qualité sont sans conséquence"
            ],
            "cloudIf": [
              "Analyses complexes, juridiques ou financières",
              "La qualité touche les clients ou le chiffre d'affaires"
            ],
            "quick": [
              "Travail à fort enjeu : meilleur modèle et relecture",
              "Tâches simples : essayez d'abord en local"
            ]
          }
        },
        "speed": {
          "title": "Quelle est la vitesse d'un LLM local face aux API cloud ?",
          "content": [
            "**Sur du matériel courant, la génération locale est plus lente.** À titre d'estimation, un 7B produit 10–25 tokens/s sur un CPU de portable, contre 80–150 tokens/s pour une API cloud. Un GPU rapide comme la NVIDIA RTX 4090 peut atteindre environ 130–160 tokens/s avec ce petit modèle. PromptQuorum n'a pas mesuré ces valeurs.",
            "Dès 20 tokens/s, le chat reste confortable. L'écart pèse sur les lots de centaines de documents. Un modèle qui déborde de la mémoire GPU vers le CPU ralentit fortement."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-fr.webp",
          "imageCaption": "Vitesse estimée : CPU local, GPU local et API cloud"
        },
        "whenSpeedMatters": {
          "title": "Quand la vitesse compte-t-elle ?",
          "decisionBlock": {
            "title": "Quand la vitesse compte-t-elle ?",
            "localIf": [
              "Chat interactif où 10–25 tokens/s suffisent",
              "La confidentialité passe avant la vitesse"
            ],
            "cloudIf": [
              "Gros lots de documents",
              "Beaucoup d'utilisateurs attendent des réponses rapides"
            ],
            "quick": [
              "Chat : le local convient",
              "Gros débit : cloud"
            ]
          }
        },
        "hardware": {
          "title": "Quel matériel faut-il pour un LLM local ?",
          "content": [
            "**La mémoire est la principale limite matérielle de l'IA locale.** Le modèle et son contexte doivent tenir en VRAM (mémoire unifiée sur Apple Silicon) pour être rapides. Plus de contexte demande plus de mémoire. Voir le [guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide).",
            "Un modèle 70B quantifié en Q4 demande environ 40–48 Go. Le Mac Studio d'août 2026 propose jusqu'à 128 Go avec M5 Max (à partir de 2 999 € en version de base, situation en août 2026) et jusqu'à 512 Go avec M5 Ultra.",
            "Sans GPU adapté, restez sur de petits modèles d'environ 3B–8B. Les portables se brident sous charge prolongée et le modèle dispute la mémoire aux autres programmes."
          ],
          "columns": [
            "Matériel",
            "Taille de modèle réaliste (Q4)",
            "À quoi s'attendre"
          ],
          "rows": [
            {
              "Matériel": "Portable, 8 Go de RAM",
              "Taille de modèle réaliste (Q4)": "3B–8B",
              "À quoi s'attendre": "Tâches simples ; peu de place pour le reste"
            },
            {
              "Matériel": "Portable, 16 Go de RAM",
              "Taille de modèle réaliste (Q4)": "Jusqu'à environ 14B",
              "À quoi s'attendre": "Bon pour rédaction et résumés courants"
            },
            {
              "Matériel": "Apple Silicon, 18–36 Go",
              "Taille de modèle réaliste (Q4)": "14B à environ 30B",
              "À quoi s'attendre": "Confortable au quotidien"
            },
            {
              "Matériel": "GPU avec 24 Go de VRAM",
              "Taille de modèle réaliste (Q4)": "Classe 30B environ",
              "À quoi s'attendre": "Rapide ; un 70B ne tient pas entièrement"
            },
            {
              "Matériel": "48 Go ou plus",
              "Taille de modèle réaliste (Q4)": "70B",
              "À quoi s'attendre": "Plus proche du cloud, sans l'égaler"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-fr.svg",
          "imageCaption": "Matériel nécessaire selon la taille du modèle, de 7B à 70B en Q4 (estimations)."
        },
        "whenHardwareMatters": {
          "title": "Quand le matériel compte-t-il ?",
          "decisionBlock": {
            "title": "Quand le matériel compte-t-il ?",
            "localIf": [
              "Vous avez au moins 16 Go de mémoire",
              "Vous pouvez acheter un GPU ou un Mac avec plus de mémoire"
            ],
            "cloudIf": [
              "Votre machine a 8 Go ou moins, sans évolution possible",
              "Vous ne voulez pas entretenir de matériel"
            ],
            "quick": [
              "8 Go : petits modèles locaux ou cloud",
              "40 Go ou plus : un 70B local devient possible"
            ]
          }
        },
        "noInternet": {
          "title": "Pourquoi un LLM local n'a-t-il pas accès aux informations en direct ?",
          "content": [
            "**Un modèle local a une date limite d'entraînement.** Meta indique par exemple décembre 2023 pour Llama 3.1. Seul, il ne peut ni ouvrir une page ni vérifier l'actualité ou des prix.",
            "On peut l'ajouter avec des outils : recherche documentaire (RAG) sur vos fichiers ou extension de recherche web dans certaines interfaces. Les requêtes de recherche passent alors par internet.",
            "Les assistants cloud intègrent souvent la recherche web, plus simple pour les revues d'actualité ou les comparatifs récents. Voir [LLM locaux vs API cloud](/fr/local-llms/local-llms-vs-cloud-apis)."
          ]
        },
        "whenRealtimeMatters": {
          "title": "Quand l'actualité compte-t-elle ?",
          "decisionBlock": {
            "title": "Quand l'actualité compte-t-elle ?",
            "localIf": [
              "Vous travaillez sur vos documents, code ou archives",
              "Des connaissances anciennes suffisent"
            ],
            "cloudIf": [
              "Il vous faut prix, actualités ou données de marché",
              "Il vous faut des articles récents ou des pages en direct"
            ],
            "quick": [
              "Données en direct : cloud ou outil de recherche",
              "Vos données seulement : local"
            ]
          }
        },
        "setup": {
          "title": "Est-il difficile d'installer et d'entretenir un LLM local ?",
          "content": [
            "**Une API cloud demande un compte, une clé et une requête.** Un LLM local demande un moteur comme [Ollama](/fr/local-llms/run-first-local-llm) ou LM Studio, un téléchargement de plusieurs gigaoctets et parfois des correctifs de pilotes. Comptez environ 10–40 minutes la première fois (estimation).",
            "Il faut ensuite l'entretenir : mises à jour, nouveaux modèles, compatibilité après les mises à jour système. Voir [installer Ollama](/fr/local-llms/run-first-local-llm) et, en cas de panne, le [dépannage des LLM locaux](/fr/local-llms/troubleshooting-local-llm-setup)."
          ],
          "image": "/images/local-llm-limitations-setup-time-fr.svg",
          "imageCaption": "Durée d'installation : environ 10–40 minutes en local, environ 5 pour une API cloud (estimations)."
        },
        "whenSetupMatters": {
          "title": "Quand l'installation compte-t-elle ?",
          "decisionBlock": {
            "title": "Quand l'installation compte-t-elle ?",
            "localIf": [
              "Vous savez dépanner un logiciel",
              "Vous avez du temps pour installer et mettre à jour"
            ],
            "cloudIf": [
              "Vous ne voulez gérer aucune infrastructure",
              "Des utilisateurs non techniques doivent s'en servir"
            ],
            "quick": [
              "Bricoleurs : le local convient",
              "Produit pour d'autres : le cloud demande moins de travail"
            ]
          }
        },
        "contextWindow": {
          "id": "context-window",
          "title": "Quelle est la fenêtre de contexte d'un LLM local ?",
          "content": [
            "**La première limite vient souvent du réglage de l'application, pas du modèle.** Le contexte par défaut d'Ollama est de 4k tokens sous 24 Gio de VRAM, 32k de 24 à 48 Gio et 256k à partir de 48 Gio.",
            "Vous pouvez l'augmenter avec le curseur de l'application Ollama ou avec `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. Un contexte long utilise plus de mémoire. Llama 3.1 gère jusqu'à 128k tokens.",
            "Les modèles Claude actuels et les modèles phares d'OpenAI offrent environ 1 M de tokens. Pour des livres ou de gros dépôts de code, le cloud ou le découpage est plus pratique."
          ]
        },
        "whenContextMatters": {
          "title": "Quand le contexte compte-t-il ?",
          "decisionBlock": {
            "title": "Quand le contexte compte-t-il ?",
            "localIf": [
              "Vos requêtes font quelques milliers de tokens",
              "Vous pouvez découper les longs documents"
            ],
            "cloudIf": [
              "Vous traitez des livres entiers ou de gros dépôts",
              "Vous analysez des heures de transcription d'un coup"
            ],
            "quick": [
              "Entrées courtes : local",
              "Entrées très longues : cloud ou découpage"
            ]
          }
        },
        "regionalContext": {
          "title": "Considérations régionales : LLM locaux vs cloud",
          "content": [
            "**UE (RGPD) :** l'inférence locale évite d'envoyer les requêtes à un fournisseur cloud, ce qui peut simplifier les transferts de données. Elle ne rend pas à elle seule le traitement conforme : base légale et mesures de sécurité restent nécessaires. La CNIL publie des recommandations sur l'IA.",
            "**Japon :** en entreprise, consultez les AI Guidelines for Business (METI et MIC), en local comme dans le cloud.",
            "**Chine :** la loi sur la sécurité des données et la loi sur la protection des informations personnelles encadrent les transferts à l'étranger. Le local garde les requêtes chez vous, d'autres obligations demeurent.",
            "Information générale, pas un conseil juridique."
          ]
        },
        "whenCloud": {
          "title": "Quand préférer une API cloud à un LLM local ?",
          "items": [
            "**Il faut la meilleure qualité :** code complexe, analyse poussée ou documents importants. Voir [LLM locaux vs API cloud](/fr/local-llms/local-llms-vs-cloud-apis).",
            "**Il faut des informations à jour :** actualités, données en direct ou pages web.",
            "**Le temps manque :** pour un prototype, une clé API va plus vite qu'une installation.",
            "**Le matériel est limité :** avec 4–8 Go de RAM, seuls les petits modèles tournent bien.",
            "**Les documents sont très longs :** le grand contexte est plus simple dans le cloud.",
            "**Vous voulez comparer d'abord :** [PromptQuorum](/fr) envoie un prompt à votre modèle Ollama et à 25+ modèles cloud."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "Quand NE PAS utiliser un LLM local",
          "content": [
            "Un LLM local est un mauvais choix dans ces cas :",
            "",
            "**Raisonnement complexe en plusieurs étapes :** les petits modèles perdent souvent le fil.",
            "",
            "**Informations à jour :** sans outil de recherche, le modèle ignore les faits récents.",
            "",
            "**Décisions juridiques ou médicales :** les erreurs coûtent cher ; toute sortie doit être vérifiée par un spécialiste.",
            "",
            "**Produit public avec engagement de disponibilité :** vous devriez exploiter et surveiller les serveurs.",
            "",
            "**Gros lots dans l'urgence :** un seul ordinateur peut y passer des heures."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "Quelle solution selon le cas d'usage ?",
          "content": [
            "- **Confidentialité :** local (Ollama avec un modèle qui tient en mémoire)",
            "- **Raisonnement et code les plus durs :** modèle phare cloud",
            "- **Requêtes simples à bas coût :** petit modèle cloud ou local, selon le volume",
            "- **Gros volume régulier :** local, si vous avez déjà le matériel",
            "- **Pour décider :** [PromptQuorum](/fr) pour comparer local et cloud sur vos prompts"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "Synthèse rapide : local vs cloud",
          "columns": [
            "Mesure",
            "LLM local (CPU)",
            "LLM local (GPU)",
            "API cloud"
          ],
          "rows": [
            {
              "Mesure": "Vitesse (estimation)",
              "LLM local (CPU)": "10–25 tokens/s",
              "LLM local (GPU)": "50–160 tokens/s",
              "API cloud": "80–150 tokens/s"
            },
            {
              "Mesure": "Taille du modèle",
              "LLM local (CPU)": "Petits modèles",
              "LLM local (GPU)": "Limitée par la VRAM",
              "API cloud": "Plus grands modèles du fournisseur"
            },
            {
              "Mesure": "Mémoire",
              "LLM local (CPU)": "8–16 Go de RAM",
              "LLM local (GPU)": "8–24 Go de VRAM",
              "API cloud": "Aucune de votre côté"
            },
            {
              "Mesure": "Installation (estimation)",
              "LLM local (CPU)": "10–40 minutes",
              "LLM local (GPU)": "10–60 minutes",
              "API cloud": "Environ 5 minutes"
            },
            {
              "Mesure": "Contexte par défaut",
              "LLM local (CPU)": "4k dans Ollama",
              "LLM local (GPU)": "4k–32k dans Ollama",
              "API cloud": "Environ 1 M (modèles phares)"
            },
            {
              "Mesure": "Coût",
              "LLM local (CPU)": "Électricité et PC existant",
              "LLM local (GPU)": "900–2 200 €+ de matériel",
              "API cloud": "$5–50/mois (usage léger)"
            },
            {
              "Mesure": "Web en direct",
              "LLM local (CPU)": "Avec des outils",
              "LLM local (GPU)": "Avec des outils",
              "API cloud": "Souvent intégré"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "Questions fréquemment posées",
          "faqs": [
            {
              "q": "Faut-il utiliser un LLM local ou une API cloud ?",
              "a": "Local si les requêtes doivent rester sur votre machine. Cloud s'il faut la meilleure qualité ou l'actualité. Un doute ? Avec PromptQuorum, envoyez un prompt à votre Ollama local et à 25+ modèles cloud puis comparez."
            },
            {
              "q": "Un LLM local est-il plus rapide qu'une API cloud ?",
              "a": "En général non sur du matériel courant. Estimation : 10–25 tokens/s pour un 7B sur CPU, 80–150 tokens/s dans le cloud. Un GPU rapide comme la RTX 4090 (environ 2 900–3 800 € d'occasion) peut rivaliser avec de petits modèles."
            },
            {
              "q": "Un LLM local coûte-t-il moins cher qu'une API ?",
              "a": "Cela dépend du volume. Divisez le prix du matériel (souvent 900–2 200 €) par votre facture API mensuelle moins l'électricité pour obtenir le nombre de mois d'amortissement. À $5–50 par mois, le cloud est souvent moins cher."
            },
            {
              "q": "Quand choisir le local plutôt que le cloud ?",
              "a": "Quand les données doivent rester sur l'appareil, hors ligne, pour des tâches courantes et avec assez de mémoire. Cloud pour le raisonnement difficile, l'actualité, les très longs documents ou un matériel faible."
            },
            {
              "q": "Quelles sont les principales limites des LLM locaux ?",
              "a": "Six : raisonnement plus faible, lenteur sur du matériel courant, mémoire des grands modèles, pas de données en direct intégrées, installation et entretien, contexte plus court sur la plupart des ordinateurs."
            },
            {
              "q": "Les modèles d'IA locaux ont-ils des restrictions ?",
              "a": "Aucune limite de débit ni quota de tokens d'un fournisseur. Des restrictions existent pourtant : chaque modèle a une licence (Llama a sa licence communautaire et sa politique d'usage) et l'entraînement de sécurité intégré peut faire refuser une demande."
            },
            {
              "q": "Pourquoi mon LLM local est-il limité en tokens ?",
              "a": "Le plus souvent à cause du réglage de contexte. Ollama démarre à 4k tokens sous 24 Gio de VRAM. Montez le curseur ou définissez OLLAMA_CONTEXT_LENGTH. Le plafond dépend du modèle et de la mémoire."
            },
            {
              "q": "Que vaut un modèle 7B face à un 70B ?",
              "a": "Le grand est nettement plus fort mais plus gourmand. Meta donne pour Llama 3.1 8B et 70B 69,4 contre 83,6 sur MMLU et 51,9 contre 68,0 sur MATH. Le 70B demande environ 40–48 Go en Q4, le 8B environ 8 Go."
            },
            {
              "q": "Quelle différence entre un LLM local et l'API d'OpenAI ?",
              "a": "Avec l'API, votre prompt part chez le fournisseur qui exécute le modèle et facture au token. En local, pas de facture au token et usage hors ligne, mais des modèles plus petits et un entretien à votre charge."
            },
            {
              "q": "Qu'est-ce qu'un LLM privé ou auto-hébergé ?",
              "a": "Un modèle exécuté sur votre ordinateur ou serveur plutôt que via une API publique : vous maîtrisez la destination des données. Pour une équipe s'ajoutent droits d'accès, mises à jour, supervision et assez de mémoire GPU."
            },
            {
              "q": "Puis-je exécuter un modèle 70B sur mon portable ?",
              "a": "En général non. Un 70B demande environ 40–48 Go en Q4 (estimation) : un portable de 16 Go est trop juste. Les portables avec 64 Go ou plus de mémoire unifiée peuvent le charger, mais la vitesse dépend de la puce. Sur la plupart des portables, un modèle 7–8B ou 13B est le choix pratique."
            },
            {
              "q": "Quels sont les meilleurs LLM locaux ?",
              "a": "Il n'y a pas de meilleur modèle unique. Parmi les familles open weight : Llama, Qwen, Mistral, Gemma et gpt-oss. Choisissez une taille adaptée à votre mémoire, puis testez sur vos tâches. Voir notre [panorama des LLM locaux](/fr/local-llms/best-local-llms)."
            },
            {
              "q": "Puis-je utiliser un LLM local hors ligne ?",
              "a": "Oui. Une fois l'application et le modèle téléchargés, l'inférence tourne sur votre machine sans Internet. La recherche web, les modèles cloud et les mises à jour demandent toujours une connexion."
            },
            {
              "q": "Quelle est la fenêtre de contexte maximale en local ?",
              "a": "Cela dépend du modèle et de la mémoire. Llama 3.1 gère jusqu'à 128K tokens, mais Ollama démarre à 4k sous 24 Gio de VRAM, 32k entre 24 et 48 Gio et 256k à partir de 48 Gio. Les modèles cloud phares actuels offrent environ 1 million de tokens."
            },
            {
              "q": "Faut-il un GPU pour les LLM locaux ?",
              "a": "Non, les petits modèles tournent sur CPU, mais lentement : environ 10–25 tokens/s pour un 7B (estimation). Un GPU ou Apple Silicon rend le chat bien plus confortable."
            },
            {
              "q": "Combien coûte un LLM local ?",
              "a": "Le logiciel et de nombreux modèles open weight se téléchargent gratuitement, selon leurs licences. Le coût, c'est le matériel, souvent 900–2 200 €, et l'électricité. À titre de comparaison, les tarifs publics de Claude vont de $0,10 à 8 par million de tokens en entrée et de $0,50 à 40 en sortie."
            },
            {
              "q": "Ollama ou LM Studio ?",
              "a": "Ollama convient à la ligne de commande, aux scripts et à l'exposition d'une API. LM Studio convient si vous préférez une interface graphique et propose aussi un serveur local. Les deux exécutent des modèles open weight. Voir [Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio)."
            },
            {
              "q": "Puis-je exécuter des modèles GPT en local ?",
              "a": "Pas les modèles GPT phares : OpenAI les propose via son API et ses applications. OpenAI publie en revanche les modèles open weight gpt-oss sous Apache 2.0 ; selon OpenAI, gpt-oss-20b fonctionne avec 16 Go de mémoire et gpt-oss-120b sur un seul GPU de 80 Go."
            },
            {
              "q": "Combien de temps faut-il pour installer un LLM local ?",
              "a": "Environ 10–40 minutes, à titre d'estimation : quelques minutes pour installer Ollama ou LM Studio, puis le téléchargement du modèle, selon sa taille et votre connexion. Des soucis de pilotes GPU peuvent rallonger."
            },
            {
              "q": "Le RGPD s'applique-t-il à un LLM local ?",
              "a": "Oui. Le RGPD s'applique au traitement de données personnelles, où que tourne le modèle. En local, les prompts ne partent pas chez un fournisseur de modèle, mais il faut toujours une base légale, des mesures de sécurité et de la documentation. Consultez votre délégué à la protection des données."
            },
            {
              "q": "Un LLM local convient-il à une PME ?",
              "a": "Il peut convenir pour des brouillons et résumés internes quand les données doivent rester dans l'entreprise. Prévoyez matériel, maintenance, contrôle des accès et vérification des résultats. Pour un usage client ou exigeant, comparez avec un service cloud assorti d'un accord de traitement des données."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "Sources",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- Valeurs par défaut et réglage de la longueur de contexte",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- Benchmarks, contexte et date d'entraînement (données de l'éditeur)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- Modèles Claude actuels, contexte et tarifs publics",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- Modèles OpenAI actuels et fenêtres de contexte",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Conditions de licence de Llama 3.1",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Options de mémoire du Mac Studio",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- Licence et mémoire requise des modèles open weight gpt-oss (données du développeur)"
          ]
        },
        "commonMistakes": {
          "title": "Erreurs courantes avec les LLM locaux",
          "items": [
            "**Attendre d'un 7B le niveau d'un modèle phare :** testez-le d'abord sur vos vraies tâches.",
            "**Négliger la mémoire :** vérifiez les [exigences matérielles](/fr/local-llms/local-llm-hardware-guide) avant de télécharger.",
            "**Garder le contexte par défaut :** les longs documents sont tronqués.",
            "**Oublier l'entretien :** mises à jour et pilotes font partie du coût."
          ]
        },
        "relatedReading": {
          "title": "Articles connexes",
          "items": [
            "[Combien VRAM pour LLMs locaux ? (Guide matériel)](/fr/local-llms/how-much-vram-local-llm)",
            "[Installer Ollama : guide étape par étape](/fr/local-llms/how-to-install-ollama)",
            "[LM Studio vs. Ollama : lequel choisir ?](/fr/local-llms/ollama-vs-lm-studio)",
            "Meilleurs modèles locaux 2026 comparés",
            "[Prompt Engineering pour LLMs locaux (techniques & astuces)](/fr/local-llms/prompt-engineering-for-local-models)"
          ]
        }
      }
    },
    ja: {
      "designSkin": "hub",
      "theme": "始める",
      "title": "ローカルLLM vs クラウドAPI：いつどちらを使うべきか（2026年比較）",
      "seoTitle": "ローカルLLM vs クラウド：6つの限界と使い分け（2026）",
      "intro": "ローカルLLMとは、Ollama、LM Studio、llama.cppを使って自分のパソコンで動かすLlama、Qwen、Mistralなどのモデルです。クラウドAPIと比べて、難しい作業の品質、速度、メモリ、最新情報、導入の手間、コンテキスト長の6つの制限があります。このページでは、それぞれが問題になる場面と、ローカルAIが適している場面を説明します。",
      "metaDescription": "ローカルLLMとクラウドAPIを比較。品質、速度、メモリ、コンテキスト長、最新情報の限界と、どの作業をローカルに残しクラウドに任せるかを表で整理します。",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-ja.webp",
      "twitterDescription": "ローカルLLMとクラウドAPIを比較。品質、速度、メモリ、コンテキスト長、最新情報の限界と、どの作業をローカルに残しクラウドに任せるかを表で整理します。",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**ローカルLLMは、推論の質、コンテキスト長、一般的なハードウェアでの速度で大規模なクラウドモデルに及ばず、単体では最新情報を取得できません。** 機密性の高い作業、オフライン作業、定型作業に向いています。最高の精度、非常に長い文書、最新データが必要な場合はクラウドAPIが適しています。",
      "audience": "ローカルLLMとCloud APIのどちらを選ぶか決める必要があるエンジニアと IT リーダー",
      "readTime": "7分で読める",
      "educationalLevel": "初級",
      "primaryTerm": "ローカルLLMの限界",
      "toc": [
        {
          "label": "1文で",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "簡潔に説明",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "重要ポイント",
          "anchor": "#key-takeaways"
        },
        {
          "label": "素早い判断：ローカル vs クラウド",
          "anchor": "#quick-decision"
        },
        {
          "label": "限界5：コンテキストウィンドウ",
          "anchor": "#context-window"
        },
        {
          "label": "ローカルLLMを使ってはいけない場合",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "用途別ベストローカルLLM",
          "anchor": "#best-choice"
        },
        {
          "label": "クイックファクト",
          "anchor": "#quick-facts"
        },
        {
          "label": "よくある質問",
          "anchor": "#faq"
        },
        {
          "label": "リファレンス＆出典",
          "anchor": "#sources"
        }
      ],
      "quickAnswerTop": {
        "ja": {
          "question": "ローカルLLMにはクラウドAPIと比べてどんな限界がありますか？",
          "answer": "主な限界は6つです。難しい推論の弱さ、一般的な機器での遅さ、大型モデルに必要な大容量メモリ、標準ではウェブに接続できないこと、導入の手間、そして多くの場合コンテキストが短いことです。機密・オフライン・定型作業はローカル、難しい推論と最新情報はクラウドが向いています。",
          "bullets": [
            "品質：Metaのモデルカードでは、Llama 3.1 8BのMMLUは69.4、70Bは83.6",
            "速度：ノートPCのCPUはクラウドAPIより数倍遅い（推定）",
            "コンテキスト：OllamaはVRAM 24 GiB未満では4kトークンが初期値",
            "最新情報：検索ツールがなければ学習時点以降は分からない",
            "機密と定型作業はローカル、難しい作業はクラウド"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "ローカルLLMの制限を解説する14枚のスライドです。品質（Meta公表の8Bと70Bの比較）、速度、必要メモリ、最新データ、セットアップ、ローカルとクラウドの使い分けを扱います。速度・メモリ・所要時間は目安です。PDFに印刷できます。",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "1文で",
          "content": [
            "ローカルLLMは、品質・速度・最新情報を一部手放す代わりに、プライバシーとコスト管理を得る選択です。"
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "簡潔に説明",
          "content": [
            "<strong>ローカルLLM：</strong>モデルをパソコンにダウンロードし（OllamaやLM Studio）、入力は手元で処理されます。欠点はハードウェアの制約、非力な機器での遅さ、導入の手間です。",
            "<strong>クラウドAPI（OpenAI GPT、Anthropic Claude）：</strong>テキストを遠隔サーバーに送ります。大型モデルと長いコンテキストが使え、トークン単位で支払います。",
            "<strong>判断：</strong>機密作業とオフラインはローカル。最難関の作業と最新情報はクラウドです。"
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "ローカルLLMはプライバシー、オフライン利用、トークン課金なしが利点です。一方で難しい作業に弱く、一般的な機器では遅く、標準ではウェブに接続できません。"
            },
            {
              "type": "plain-terms",
              "text": "ローカルAIでは、入力はクラウド事業者ではなく自分のパソコンで処理されます。代わりにハードウェアと導入の手間がかかり、モデルは最大級のクラウドモデルより弱いのが一般的です。"
            }
          ],
          "items": [
            "品質差：小型のローカルモデルは大型より明らかに低い点数です。MetaはLlama 3.1のMMLUを8Bで69.4、70Bで83.6としています。",
            "速度：7BモデルはノートPCのCPUで毎秒約10〜25トークン、クラウドAPIは約80〜150トークンです（推定）。",
            "標準ではウェブ非接続：検索や文書ツールをつながない限り、学習データの範囲しか分かりません。",
            "メモリ：70Bモデルには約40〜48 GB必要で、7B〜8Bは8〜16 GBで動きます。",
            "コンテキスト：OllamaはVRAM 24 GiB未満で4kトークンが初期値です。ClaudeとOpenAIの現行上位モデルは約100万トークンです。"
          ],
          "title": "重要ポイント"
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "ローカルLLMとクラウドモデル、どちらを使うべきか",
          "content": [
            "**ローカルLLMが向く場合：**",
            "- 入力を外部事業者に送れない",
            "- トークン課金を避けたい",
            "- 要約・分類・下書きなどの定型作業が中心",
            "",
            "**クラウドモデルが向く場合：**",
            "- 最高水準の推論やコーディングが必要",
            "- 最新情報が必要",
            "- 機器を買わずに非常に長いコンテキストを使いたい",
            "",
            "**すぐ決めるルール：**",
            "- 機密データ：まずローカル",
            "- 最難関の作業：まずクラウド",
            "- 迷う場合：[PromptQuorum](/ja)で両方を試す"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "判断マトリックス：ローカルLLM vs クラウドAPI",
          "columns": [
            "作業",
            "ローカルLLM",
            "クラウドAPI",
            "向いている方"
          ],
          "rows": [
            {
              "作業": "機密データ",
              "ローカルLLM": "手元の機器で処理",
              "クラウドAPI": "事業者に送信（契約を確認）",
              "向いている方": "ローカル"
            },
            {
              "作業": "速いチャット",
              "ローカルLLM": "機器の性能次第",
              "クラウドAPI": "通常は安定して速い",
              "向いている方": "クラウド"
            },
            {
              "作業": "難しいコード・推論",
              "ローカルLLM": "弱い（特に小型モデル）",
              "クラウドAPI": "利用できる最も強いモデル",
              "向いている方": "クラウド"
            },
            {
              "作業": "文書の要約",
              "ローカルLLM": "7B〜14Bで足りることが多い",
              "クラウドAPI": "同様に良好",
              "向いている方": "どちらも可"
            },
            {
              "作業": "トークン費用",
              "ローカルLLM": "なし（機器と電気代）",
              "クラウドAPI": "トークン課金",
              "向いている方": "大量利用はローカル"
            },
            {
              "作業": "オフライン",
              "ローカルLLM": "ネット不要",
              "クラウドAPI": "ネットが必要",
              "向いている方": "ローカル"
            },
            {
              "作業": "非常に長い文書",
              "ローカルLLM": "メモリが上限",
              "クラウドAPI": "上位モデルは約100万トークン",
              "向いている方": "クラウド"
            },
            {
              "作業": "稼働の保証",
              "ローカルLLM": "自分で管理",
              "クラウドAPI": "事業者の規約による",
              "向いている方": "クラウド"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "30秒の判断ツリー",
          "content": [
            "**Q1：データを手元に置く必要がありますか（法務・医療・機密）？**",
            "- はい：**ローカル。** 入力が手元に残ることが最大の利点です。",
            "- いいえ：次の質問へ。",
            "",
            "**Q2：最新情報（ニュースや価格）が必要ですか？**",
            "- はい：**クラウド**、または検索ツールを追加。",
            "- いいえ：次の質問へ。",
            "",
            "**Q3：大型モデル用に40 GB以上のメモリがありますか？**",
            "- はい：**ローカルの70Bを試し**、自分の作業で比べます。",
            "- いいえ：難しい作業は**クラウド。**",
            "",
            "**Q4：まだ迷いますか？** [PromptQuorumで両方を試す](/ja)。"
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "決めかねる場合は、先にテストを",
          "content": [
            "ローカルかクラウドか迷う作業では、[PromptQuorum（無料）](/ja)で次のことができます。"
          ],
          "items": [
            "1つのプロンプトをローカルのOllamaと25以上のクラウドモデルに送る",
            "回答の質を並べて比較する",
            "自分のデータで速度・費用・品質の違いを確認する",
            "理論ではなく結果で決める"
          ]
        },
        "qualityGap": {
          "title": "ローカルLLMが複雑な作業に弱いのはなぜか",
          "content": [
            "**難しい作業での品質が、多くの場合いちばんの限界です。** OpenAIのGPT-6シリーズやAnthropicのClaude Opus 5.6はデータセンターで動き、デスクトップに載るモデルよりはるかに大型です。",
            "ローカルモデル同士でも大きさが効きます。Metaのモデルカードでは、Llama 3.1 8B InstructはMMLU 69.4、HumanEval 72.6、MATH 51.9です。70B版は83.6、80.5、68.0です。これは2024年のモデル群に関する開発元の公表値で、新しいオープンモデルは異なります。",
            "差は作業によります。要約、簡単な質問、翻訳はローカルでも良好なことが多い一方、多段階の推論、高度な数学、大規模なコーディングでは差が出ます。ハルシネーションは両方に起こります。詳しくは[AIの限界：LLMにできないこと](/ja/prompt-engineering/ai-limitations-what-llms-cant-do)。"
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-ja.webp",
          "imageCaption": "作業別のローカルとクラウドの品質（編集部の評価でベンチマークではありません）",
          "columns": [
            "作業の種類",
            "ローカル7B",
            "ローカル70B",
            "クラウド上位"
          ],
          "rows": [
            {
              "作業の種類": "簡単な質問",
              "ローカル7B": "実用的",
              "ローカル70B": "良い",
              "クラウド上位": "非常に良い"
            },
            {
              "作業の種類": "コードの説明",
              "ローカル7B": "実用的",
              "ローカル70B": "良い",
              "クラウド上位": "非常に良い"
            },
            {
              "作業の種類": "多段階の推論",
              "ローカル7B": "弱い",
              "ローカル70B": "実用的",
              "クラウド上位": "非常に良い"
            },
            {
              "作業の種類": "高度な数学",
              "ローカル7B": "弱い",
              "ローカル70B": "実用的",
              "クラウド上位": "良い"
            },
            {
              "作業の種類": "長文作成",
              "ローカル7B": "実用的",
              "ローカル70B": "良い",
              "クラウド上位": "非常に良い"
            },
            {
              "作業の種類": "最新の出来事",
              "ローカル7B": "検索なしでは不可",
              "ローカル70B": "検索なしでは不可",
              "クラウド上位": "ウェブ検索で良好"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "出力の質が重要なのはいつか",
          "decisionBlock": {
            "title": "出力の質が重要なのはいつか",
            "localIf": [
              "要約、簡単な質問、既存コードの説明",
              "多少の品質差が影響しない"
            ],
            "cloudIf": [
              "法務や財務などの複雑な分析",
              "品質が顧客や収益に影響する"
            ],
            "quick": [
              "重要な作業：最も強いモデルを使い確認する",
              "簡単な作業：まずローカルで試す"
            ]
          }
        },
        "speed": {
          "title": "ローカルLLMの速度はクラウドAPIと比べてどうか",
          "content": [
            "**一般的な機器では、ローカルの生成は遅くなります。** 目安として、7BモデルはノートPCのCPUで毎秒10〜25トークン、クラウドAPIは毎秒80〜150トークン程度です。NVIDIA RTX 4090のような高速GPUでは、同じ小型モデルで約130〜160トークンに達することがあります。これらはPromptQuorumの実測値ではありません。",
            "毎秒20トークン以上あればチャットは使えます。数百件の文書を一括処理すると差が響きます。モデルがGPUメモリに収まらずCPUに回ると大幅に遅くなります。"
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-ja.webp",
          "imageCaption": "推定生成速度：ローカルCPU、ローカルGPU、クラウドAPI"
        },
        "whenSpeedMatters": {
          "title": "速度が重要なのはいつか",
          "decisionBlock": {
            "title": "速度が重要なのはいつか",
            "localIf": [
              "毎秒10〜25トークンで足りるチャット",
              "速度よりプライバシーを重視する"
            ],
            "cloudIf": [
              "大量の文書をまとめて処理する",
              "多くの利用者が同時に速い応答を求める"
            ],
            "quick": [
              "チャット：ローカルで可",
              "大量処理：クラウド"
            ]
          }
        },
        "hardware": {
          "title": "ローカルLLMに必要なハードウェア",
          "content": [
            "**ローカルAIの最大の制約はメモリです。** 高速に動かすには、モデルとコンテキストがVRAM（Apple Siliconではユニファイドメモリ）に収まる必要があります。コンテキストが長いほどメモリを使います。[ローカルLLMのハードウェアガイド](/ja/local-llms/local-llm-hardware-guide)も参照してください。",
            "Q4量子化の70Bモデルには約40〜48 GB必要です。2026年8月のMac Studioは、M5 Maxで最大128 GB（基本モデルは¥419,800から、2026年8月時点）、M5 Ultraで最大512 GBを選べます。",
            "適したGPUがなければ、3B〜8B程度の小型モデルにとどめます。ノートPCは長時間の負荷で性能が落ち、他のアプリとメモリを取り合います。"
          ],
          "columns": [
            "ハードウェア",
            "現実的なモデル規模（Q4）",
            "期待できること"
          ],
          "rows": [
            {
              "ハードウェア": "ノートPC、RAM 8 GB",
              "現実的なモデル規模（Q4）": "3B〜8B",
              "期待できること": "簡単な作業向け。他のアプリの余裕は小さい"
            },
            {
              "ハードウェア": "ノートPC、RAM 16 GB",
              "現実的なモデル規模（Q4）": "約14Bまで",
              "期待できること": "日常の文章作成や要約に十分"
            },
            {
              "ハードウェア": "Apple Silicon 18〜36 GB",
              "現実的なモデル規模（Q4）": "14B〜約30B",
              "期待できること": "毎日の利用に快適"
            },
            {
              "ハードウェア": "VRAM 24 GBのGPU",
              "現実的なモデル規模（Q4）": "約30Bクラス",
              "期待できること": "高速。70Bは全体が収まらない"
            },
            {
              "ハードウェア": "48 GB以上",
              "現実的なモデル規模（Q4）": "70B",
              "期待できること": "クラウドに近づくが同等ではない"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-ja.svg",
          "imageCaption": "モデルサイズ別の必要ハードウェア（Q4の7B〜70B、目安）。"
        },
        "whenHardwareMatters": {
          "title": "ハードウェアが重要なのはいつか",
          "decisionBlock": {
            "title": "ハードウェアが重要なのはいつか",
            "localIf": [
              "16 GB以上のメモリがある",
              "GPUやメモリの多いMacを購入できる"
            ],
            "cloudIf": [
              "8 GB以下で増設できない",
              "機器の保守をしたくない"
            ],
            "quick": [
              "8 GB：小型ローカルかクラウド",
              "40 GB以上：ローカル70Bが可能に"
            ]
          }
        },
        "noInternet": {
          "title": "ローカルLLMが最新情報にアクセスできない理由",
          "content": [
            "**ローカルモデルには学習データの締め切りがあります。** たとえばMetaはLlama 3.1を2023年12月としています。モデル単体ではページを開くことも、ニュースや価格を確認することもできません。",
            "ツールで補えます。自分のファイル向けの文書検索（RAG）や、一部の画面で使えるウェブ検索プラグインです。その場合、検索語はインターネットに送られます。",
            "クラウドのアシスタントはウェブ検索を備えていることが多く、ニュースや最近の製品比較には手軽です。[ローカルLLM vs クラウドAPI](/ja/local-llms/local-llms-vs-cloud-apis)も参照してください。"
          ]
        },
        "whenRealtimeMatters": {
          "title": "最新情報が重要なのはいつか",
          "decisionBlock": {
            "title": "最新情報が重要なのはいつか",
            "localIf": [
              "自分の文書・コード・記録を扱う",
              "古めの知識で足りる"
            ],
            "cloudIf": [
              "最新の価格・ニュース・市場データが必要",
              "最近の記事やウェブページが必要"
            ],
            "quick": [
              "最新データ：クラウドか検索ツール",
              "自分のデータのみ：ローカルで可"
            ]
          }
        },
        "setup": {
          "title": "ローカルLLMの導入と保守はどれほど大変か",
          "content": [
            "**クラウドAPIはアカウント、キー、1回のリクエストで始められます。** ローカルLLMには[Ollama](/ja/local-llms/run-first-local-llm)やLM Studioなどの推論ソフト、数GBのモデル取得、時にはドライバーの調整が必要です。初回は10〜40分程度を見込んでください（推定）。",
            "その後の保守も必要です。ソフトの更新、新しいモデルの取得、OS更新後の互換性確認です。[Ollamaの導入方法](/ja/local-llms/run-first-local-llm)と、不具合時は[トラブルシューティング](/ja/local-llms/troubleshooting-local-llm-setup)をご覧ください。"
          ],
          "image": "/images/local-llm-limitations-setup-time-ja.svg",
          "imageCaption": "セットアップ時間：ローカルは約10〜40分、クラウドAPIは約5分（目安）。"
        },
        "whenSetupMatters": {
          "title": "導入の手間が重要なのはいつか",
          "decisionBlock": {
            "title": "導入の手間が重要なのはいつか",
            "localIf": [
              "ソフトの不具合を自分で解決できる",
              "導入と更新の時間がある"
            ],
            "cloudIf": [
              "インフラ管理をしたくない",
              "技術に詳しくない人がすぐ使う必要がある"
            ],
            "quick": [
              "試行が好き：ローカルで可",
              "他者向け製品：クラウドが手間少"
            ]
          }
        },
        "contextWindow": {
          "id": "context-window",
          "title": "ローカルLLMのコンテキスト長はどのくらいか",
          "content": [
            "**最初にぶつかる上限は、モデルではなくアプリの設定であることが多いです。** Ollamaの初期値はVRAM 24 GiB未満で4kトークン、24〜48 GiBで32k、48 GiB以上で256kです。",
            "Ollamaアプリのスライダー、または`OLLAMA_CONTEXT_LENGTH=64000 ollama serve`で増やせます。長くするほどメモリを使います。Llama 3.1は最大128kトークンに対応します。",
            "現行のClaudeやOpenAIの上位モデルは約100万トークンです。本1冊や大きなコードベースは、クラウドか分割処理が現実的です。"
          ]
        },
        "whenContextMatters": {
          "title": "コンテキスト長が重要なのはいつか",
          "decisionBlock": {
            "title": "コンテキスト長が重要なのはいつか",
            "localIf": [
              "入力は数千トークン程度",
              "長い文書を分割できる"
            ],
            "cloudIf": [
              "本1冊や大規模コードを処理する",
              "何時間分もの書き起こしを一度に分析する"
            ],
            "quick": [
              "短い入力：ローカルで可",
              "非常に長い入力：クラウドか分割"
            ]
          }
        },
        "regionalContext": {
          "title": "地域別の考慮点：ローカルとクラウド",
          "content": [
            "**日本：** 企業で利用する場合は、ローカルでもクラウドでも、経済産業省と総務省の「AI事業者ガイドライン」を確認してください。個人情報保護法の義務も引き続き適用されます。",
            "**EU（GDPR）：** ローカル推論は入力をクラウド事業者に送らないため、データ移転の問題を単純にできる場合があります。それだけで法令順守になるわけではありません。",
            "**中国：** データ安全法と個人情報保護法は、国外へのデータ移転に条件を定めています。",
            "これは一般的な情報で、法的助言ではありません。"
          ]
        },
        "whenCloud": {
          "title": "ローカルLLMではなくクラウドAPIを使うべき場面",
          "items": [
            "**最高の品質が必要：**複雑なコード、深い分析、重要な文書。[ローカルLLM vs クラウドAPI](/ja/local-llms/local-llms-vs-cloud-apis)を参照。",
            "**最新情報が必要：**ニュース、リアルタイムのデータ、ウェブページ。",
            "**時間がない：**試作ならAPIキーの方がローカル導入より速いです。",
            "**機器が非力：**RAM 4〜8 GBでは小型モデルしか快適に動きません。",
            "**文書が非常に長い：**大きなコンテキストはクラウドが簡単です。",
            "**先に比べたい：**[PromptQuorum](/ja)は1つのプロンプトをOllamaと25以上のクラウドモデルに送ります。"
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "ローカルLLMを使わない方がよい場合",
          "content": [
            "次の場合、ローカルLLMは適していません。",
            "",
            "**複雑な多段階推論：**小型モデルは途中で筋を見失いがちです。",
            "",
            "**最新情報：**検索ツールがなければ最近の出来事は分かりません。",
            "",
            "**法律や医療の判断：**誤りの代償が大きく、どのモデルの出力も専門家の確認が必要です。",
            "",
            "**稼働を約束する公開サービス：**サーバーの運用と監視を自分で行う必要があります。",
            "",
            "**急ぎの大量処理：**1台のPCでは何時間もかかることがあります。"
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "用途別のおすすめ構成",
          "content": [
            "- **プライバシー：**ローカル（メモリに収まるモデルをOllamaで）",
            "- **最難関の推論とコード：**クラウドの上位モデル",
            "- **簡単な依頼を安く：**量に応じて小型クラウドモデルかローカル",
            "- **継続的な大量利用：**適した機器があればローカル",
            "- **判断に迷う：**[PromptQuorum](/ja)で自分のプロンプトを比較"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "早見表：ローカルとクラウド",
          "columns": [
            "項目",
            "ローカルLLM（CPU）",
            "ローカルLLM（GPU）",
            "クラウドAPI"
          ],
          "rows": [
            {
              "項目": "速度（推定）",
              "ローカルLLM（CPU）": "10〜25トークン/秒",
              "ローカルLLM（GPU）": "50〜160トークン/秒",
              "クラウドAPI": "80〜150トークン/秒"
            },
            {
              "項目": "モデル規模",
              "ローカルLLM（CPU）": "小型モデル",
              "ローカルLLM（GPU）": "VRAMが上限",
              "クラウドAPI": "事業者の大型モデル"
            },
            {
              "項目": "メモリ",
              "ローカルLLM（CPU）": "RAM 8〜16 GB",
              "ローカルLLM（GPU）": "VRAM 8〜24 GB",
              "クラウドAPI": "手元は不要"
            },
            {
              "項目": "導入（推定）",
              "ローカルLLM（CPU）": "10〜40分",
              "ローカルLLM（GPU）": "10〜60分",
              "クラウドAPI": "約5分"
            },
            {
              "項目": "初期コンテキスト",
              "ローカルLLM（CPU）": "Ollamaで4k",
              "ローカルLLM（GPU）": "Ollamaで4k〜32k",
              "クラウドAPI": "上位モデルは約100万"
            },
            {
              "項目": "費用",
              "ローカルLLM（CPU）": "電気代と手持ちPC",
              "ローカルLLM（GPU）": "機器 ¥120,000〜300,000以上",
              "クラウドAPI": "$5〜50/月（軽い利用）"
            },
            {
              "項目": "最新ウェブ情報",
              "ローカルLLM（CPU）": "ツールが必要",
              "ローカルLLM（GPU）": "ツールが必要",
              "クラウドAPI": "標準対応が多い"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "よくある質問",
          "faqs": [
            {
              "q": "ローカルLLMとクラウドAPIはどちらを使うべきですか？",
              "a": "入力を手元に残したいならローカル、最高の品質や最新情報が必要ならクラウドです。迷う場合はPromptQuorumで1つのプロンプトをローカルのOllamaと25以上のクラウドモデルに送って比べてください。"
            },
            {
              "q": "ローカルLLMの速度はクラウドAPIより速いですか？",
              "a": "一般的な機器ではたいてい遅いです。目安は7BでCPU毎秒10〜25トークン、クラウドは80〜150トークンです。RTX 4090（中古の掲載価格は2026年12月時点で約¥400,000以上）のような高速GPUなら小型モデルで並ぶことがあります。"
            },
            {
              "q": "ローカルLLMはAPIより安いですか？",
              "a": "利用量次第です。機器代（多くは¥120,000〜300,000）を、毎月のAPI料金から電気代を引いた額で割ると回収までの月数になります。月$5〜50の利用ならクラウドが安いことが多いです。"
            },
            {
              "q": "ローカルLLMが向いているのはどんなときですか？",
              "a": "データを端末に残したい、オフラインで使う、定型作業で、メモリが足りる場合です。難しい推論、最新情報、非常に長い文書、非力な機器ではクラウドが向いています。"
            },
            {
              "q": "ローカルLLMの主な限界は何ですか？",
              "a": "難しい推論の弱さ、一般的な機器での遅さ、大型モデルのメモリ、標準で最新情報がないこと、導入と保守の手間、多くの個人用PCでの短いコンテキストの6つです。"
            },
            {
              "q": "ローカルAIモデルに制限はありますか？",
              "a": "事業者の利用回数制限やトークン枠はありません。ただしライセンス（Llamaは独自のコミュニティライセンスと利用方針）があり、重みに組み込まれた安全学習により回答を拒否することがあります。"
            },
            {
              "q": "ローカルLLMにトークン制限があるのはなぜですか？",
              "a": "多くはアプリのコンテキスト設定が原因です。OllamaはVRAM 24 GiB未満で4kトークンから始まります。スライダーを上げるかOLLAMA_CONTEXT_LENGTHを設定してください。上限はモデルとメモリで決まります。"
            },
            {
              "q": "7Bと70Bではどのくらい違いますか？",
              "a": "大きいほど明らかに強い一方、メモリが必要です。MetaはLlama 3.1の8Bと70BをMMLUで69.4と83.6、MATHで51.9と68.0としています。Q4の70Bは約40〜48 GB、8Bは約8 GBです。"
            },
            {
              "q": "ローカルLLMとOpenAI APIは何が違いますか？",
              "a": "APIでは入力が事業者に送られ、事業者がモデルを動かしてトークン課金します。ローカルは課金がなくオフラインで使えますが、モデルは小さく、保守は自分で行います。"
            },
            {
              "q": "プライベートLLM（自己ホスト型）とは何ですか？",
              "a": "公開APIではなく自分のPCやサーバーで動かすモデルで、データの行き先を自分で管理できます。チームで使う場合は、アクセス管理、更新、監視、十分なGPUメモリが必要です。"
            },
            {
              "q": "ノートパソコンで70Bモデルは実行できますか？",
              "a": "通常は難しいです。70BモデルはQ4で約40〜48 GB必要なため（目安）、16 GBのノートでは足りません。ユニファイドメモリ64 GB以上のノートなら読み込めますが、速度はチップ次第です。多くのノートでは7〜8Bや13Bが現実的です。"
            },
            {
              "q": "おすすめのローカルLLMはどれですか？",
              "a": "唯一の最適なモデルはありません。オープンウェイトにはLlama、Qwen、Mistral、Gemma、gpt-ossなどがあります。メモリに収まるサイズを選び、自分の作業で試してください。[ローカルLLMの一覧](/ja/local-llms/best-local-llms)も参照してください。"
            },
            {
              "q": "ローカルLLMはオフラインで使えますか？",
              "a": "はい。アプリとモデルをダウンロードした後は、インターネットなしで推論できます。Web検索、クラウドモデル、更新には接続が必要です。"
            },
            {
              "q": "ローカルLLMの最大コンテキストはどのくらいですか？",
              "a": "モデルとメモリによります。Llama 3.1は最大128Kトークンに対応しますが、Ollamaの初期値はVRAM 24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256kです。現行のクラウド最上位モデルは約100万トークンです。"
            },
            {
              "q": "ローカルLLMにGPUは必要ですか？",
              "a": "いいえ。小型モデルはCPUでも動きますが遅く、7Bで毎秒約10〜25トークンです（目安）。GPUやApple Siliconがあるとチャットがかなり快適になります。"
            },
            {
              "q": "ローカルLLMの費用はいくらですか？",
              "a": "ソフトと多くのオープンウェイトモデルは、ライセンスの範囲で無料でダウンロードできます。かかるのは機器代（多くは¥120,000〜300,000）と電気代です。参考までに、Claudeの定価は100万トークンあたり入力$0.10〜8、出力$0.50〜40です。"
            },
            {
              "q": "OllamaとLM Studioのどちらを使うべきですか？",
              "a": "コマンドライン、スクリプト、API提供にはOllamaが向いています。画面操作を好むならLM Studioで、こちらもローカルサーバーを使えます。どちらもオープンウェイトモデルを実行できます。[OllamaとLM Studioの比較](/ja/local-llms/ollama-vs-lm-studio)もご覧ください。"
            },
            {
              "q": "GPTモデルをローカルで実行できますか？",
              "a": "最上位のGPTモデルはできません。OpenAIはAPIとアプリで提供しています。一方、OpenAIはオープンウェイトのgpt-ossをApache 2.0で公開しており、同社によるとgpt-oss-20bは16 GBのメモリ、gpt-oss-120bは80 GBのGPU 1枚で動きます。"
            },
            {
              "q": "ローカルLLMのセットアップにはどのくらい時間がかかりますか？",
              "a": "目安として約10〜40分です。OllamaやLM Studioの導入は数分で、その後のモデルのダウンロードはサイズと回線速度によります。GPUドライバーの不具合で長引くこともあります。"
            },
            {
              "q": "ローカルLLMでも個人情報保護法は適用されますか？",
              "a": "はい。個人情報保護法は、モデルがどこで動くかに関係なく個人データの取り扱いに適用されます。ローカル実行ならプロンプトをモデル提供者に送らずに済みますが、利用目的の管理や安全管理措置は引き続き必要です。社内の担当者に確認してください。"
            },
            {
              "q": "ローカルLLMは中小企業に向いていますか？",
              "a": "データを社内に置きたい下書きや要約には向く場合があります。機器、保守、アクセス管理、出力の確認を見込んでください。顧客向けや高度な作業では、データ処理契約のあるクラウドサービスと比較しましょう。"
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "出典",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- コンテキスト長の初期値と設定",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- ベンチマーク、コンテキスト長、学習締め切り（開発元の公表値）",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- 現行のClaudeモデル、コンテキスト長、定価",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- 現行のOpenAIモデルとコンテキスト長",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Llama 3.1のライセンス条件",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Mac Studioのメモリ構成",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- オープンウェイトモデルgpt-ossのライセンスと必要メモリ（開発元の公表値）"
          ]
        },
        "commonMistakes": {
          "title": "ローカルLLMでよくある間違い",
          "items": [
            "**7Bに上位クラウド並みを期待する：**まず実際の作業で試してください。",
            "**メモリを軽視する：**ダウンロード前に[必要なハードウェア](/ja/local-llms/local-llm-hardware-guide)を確認してください。",
            "**コンテキストを初期値のままにする：**長い文書が途中で切れます。",
            "**保守を忘れる：**更新やドライバーも費用の一部です。"
          ]
        },
        "relatedReading": {
          "title": "関連記事",
          "items": [
            "[ローカルLLMに何VRAM必要？（ハードウェアガイド）](/ja/local-llms/how-much-vram-local-llm)",
            "[Ollama インストール ： ステップバイステップガイド](/ja/local-llms/how-to-install-ollama)",
            "[LM Studio vs. Ollama ： どちらを選ぶ？](/ja/local-llms/ollama-vs-lm-studio)",
            "2026最高ローカルモデル比較",
            "[ローカルLLM用プロンプトエンジニアリング（技法＆コツ）](/ja/local-llms/prompt-engineering-for-local-models)"
          ]
        }
      }
    },
    zh: {
      "designSkin": "hub",
      "theme": "入门",
      "title": "本地LLM vs 云API：何时使用哪个（2026年权衡分析）",
      "seoTitle": "本地LLM vs 云API：数据安全与速度权衡（2026）",
      "intro": "本地LLM是指通过Ollama、LM Studio或llama.cpp在您自己电脑上运行的Llama、Qwen、Mistral等模型。与云端API相比，它有六项实际限制：难题质量、速度、内存、实时数据、部署工作量和上下文长度。本页说明每项限制何时重要，以及何时本地AI仍是更好的选择。",
      "metaDescription": "本地LLM与云端API对比：质量、速度、内存、上下文长度和实时信息的限制一次讲清。附表格说明哪些任务适合留在本地，哪些更适合交给云端处理，并解答常见问题。",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-zh.webp",
      "twitterDescription": "本地LLM与云端API对比：质量、速度、内存、上下文长度和实时信息的限制一次讲清。附表格说明哪些任务适合留在本地，哪些更适合交给云端处理，并解答常见问题。",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**在推理质量、上下文长度和普通硬件上的速度方面，本地LLM不及大型云端模型，而且本身无法获取最新信息。** 它适合涉密、离线和重复性的任务；如果需要最高准确度、超长文档或实时数据，请使用云端API。",
      "audience": "需要在本地LLM和Cloud API之间做出选择的开发人员和IT负责人",
      "readTime": "阅读约7分钟",
      "educationalLevel": "初级",
      "primaryTerm": "本地LLM的限制",
      "toc": [
        {
          "label": "一句话说明",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "简单来说",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "要点总结",
          "anchor": "#key-takeaways"
        },
        {
          "label": "快速判断：本地vs云",
          "anchor": "#quick-decision"
        },
        {
          "label": "限制5：上下文窗口",
          "anchor": "#context-window"
        },
        {
          "label": "不应该使用本地LLM的情况",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "按用途选择最佳本地LLM",
          "anchor": "#best-choice"
        },
        {
          "label": "快速对比",
          "anchor": "#quick-facts"
        },
        {
          "label": "常见问题",
          "anchor": "#faq"
        },
        {
          "label": "参考和资源",
          "anchor": "#sources"
        }
      ],
      "quickAnswerTop": {
        "zh": {
          "question": "本地LLM与云端API相比有哪些限制？",
          "answer": "主要有六项：复杂推理较弱、普通硬件上输出较慢、大模型需要大量内存、默认不能联网、部署工作更多、上下文通常更短。涉密、离线和常规任务用本地；复杂推理和实时信息用云端。",
          "bullets": [
            "质量：Meta模型卡显示，Llama 3.1 8B的MMLU为69.4，70B为83.6",
            "速度：笔记本CPU比云端API慢数倍（估计值）",
            "上下文：显存低于24 GiB时，Ollama默认4k token",
            "实时信息：没有搜索工具时，不了解训练截止之后的内容",
            "涉密和常规任务用本地，复杂任务用云端"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "14页交互式幻灯片，介绍本地LLM的局限：质量（Meta公布的8B与70B对比）、速度、内存需求、实时数据、部署，以及本地与云端的取舍。速度、内存和时间均为估算。可打印为PDF。",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "一句话说明",
          "content": [
            "本地LLM用一部分质量、速度和实时信息，换取隐私和成本控制。"
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "简单来说",
          "content": [
            "<strong>本地LLM：</strong>把模型下载到电脑上（使用Ollama或LM Studio），输入在本机处理。缺点：受硬件限制、低配设备速度慢、需要更多部署工作。",
            "<strong>云端API（OpenAI GPT、Anthropic Claude）：</strong>把文本发送到远程服务器。可使用更大的模型和长上下文，按token付费。",
            "<strong>结论：</strong>涉密和离线用本地；最难的任务和最新信息用云端。"
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "本地LLM带来隐私、离线可用和无token费用；代价是难题表现较弱、普通硬件上速度较慢，且默认不能联网。"
            },
            {
              "type": "plain-terms",
              "text": "使用本地AI时，您的输入在自己的电脑上处理，而不是发给云服务商。代价是硬件投入、部署工作，以及通常弱于最大型云端模型的模型。"
            }
          ],
          "items": [
            "质量差距：小型本地模型得分明显低于大型模型。Meta公布Llama 3.1的MMLU：8B为69.4，70B为83.6。",
            "速度：7B模型在笔记本CPU上约每秒10–25个token，云端API约80–150个（估计值）。",
            "默认不能联网：不接入搜索或文档工具时，本地模型只知道训练数据中的内容。",
            "内存：70B模型约需40–48 GB；7B–8B模型在8–16 GB上即可运行。",
            "上下文：显存低于24 GiB时Ollama默认4k token；目前Claude和OpenAI的旗舰模型约为100万。"
          ],
          "title": "要点总结"
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "应该用本地LLM还是云端模型？",
          "content": [
            "**适合本地LLM的情况：**",
            "- 输入不能交给外部服务商",
            "- 不想按token付费",
            "- 任务较常规（摘要、分类、起草）",
            "",
            "**适合云端模型的情况：**",
            "- 需要最强的推理或编程能力",
            "- 需要最新信息",
            "- 需要超长上下文但不想购买硬件",
            "",
            "**快速判断：**",
            "- 敏感数据：先用本地",
            "- 最难的任务：先用云端",
            "- 不确定：用[PromptQuorum](/zh)两者都试"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "快速判断矩阵：本地LLM vs 云端API",
          "columns": [
            "任务",
            "本地LLM",
            "云端API",
            "更适合"
          ],
          "rows": [
            {
              "任务": "敏感数据",
              "本地LLM": "在本机处理",
              "云端API": "发送给服务商（请查看合同）",
              "更适合": "本地"
            },
            {
              "任务": "快速对话",
              "本地LLM": "取决于硬件",
              "云端API": "正常情况下稳定快速",
              "更适合": "云端"
            },
            {
              "任务": "复杂编程与推理",
              "本地LLM": "较弱，小模型尤其明显",
              "云端API": "可用的最强模型",
              "更适合": "云端"
            },
            {
              "任务": "文档摘要",
              "本地LLM": "7B–14B通常够用",
              "云端API": "同样表现良好",
              "更适合": "均可"
            },
            {
              "任务": "token费用",
              "本地LLM": "无；需硬件和电费",
              "云端API": "按token计费",
              "更适合": "大量使用选本地"
            },
            {
              "任务": "离线使用",
              "本地LLM": "无需网络",
              "云端API": "必须联网",
              "更适合": "本地"
            },
            {
              "任务": "超长文档",
              "本地LLM": "受内存限制",
              "云端API": "旗舰模型约100万token",
              "更适合": "云端"
            },
            {
              "任务": "可用性保证",
              "本地LLM": "自行负责",
              "云端API": "取决于服务商条款",
              "更适合": "云端"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "30秒决策树",
          "content": [
            "**问题1：数据必须留在自己手里吗（法律、医疗、机密）？**",
            "- 是：**用本地。** 输入留在本机是最主要的优势。",
            "- 否：下一题。",
            "",
            "**问题2：需要最新信息（新闻、价格）吗？**",
            "- 是：**用云端**，或接入搜索工具。",
            "- 否：下一题。",
            "",
            "**问题3：有40 GB以上内存运行大模型吗？**",
            "- 是：**试试本地70B**，用自己的任务比较。",
            "- 否：难题请**用云端。**",
            "",
            "**问题4：仍不确定？** [用PromptQuorum两者都试](/zh)。"
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "还在犹豫？先测试再决定",
          "content": [
            "如果某项任务在本地和云端之间难以取舍，可以用[免费的PromptQuorum](/zh)："
          ],
          "items": [
            "把一个提示词同时发给本地Ollama和25个以上云端模型",
            "并排比较回答质量",
            "用自己的数据查看速度、成本和质量差异",
            "根据结果而不是理论做决定"
          ]
        },
        "qualityGap": {
          "title": "为什么本地LLM在复杂任务上更弱？",
          "content": [
            "**难题上的质量通常是最大的限制。** OpenAI的GPT-6系列和Anthropic的Claude Opus 5.6运行在数据中心，规模远大于台式机能装下的模型。",
            "本地模型之间，大小同样重要。Meta模型卡中，Llama 3.1 8B Instruct的MMLU为69.4、HumanEval为72.6、MATH为51.9；70B版本为83.6、80.5和68.0。这是开发方公布的2024年模型系列数据，更新的开源模型会有所不同。",
            "差距因任务而异。摘要、简单问答和翻译在本地往往表现不错；多步推理、高等数学和大型编程任务差距明显。幻觉问题两者都有，参见[AI的局限：LLM做不到什么](/zh/prompt-engineering/ai-limitations-what-llms-cant-do)。"
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-zh.webp",
          "imageCaption": "按任务看本地与云端质量（编辑部评估，非基准测试）",
          "columns": [
            "任务类型",
            "本地7B",
            "本地70B",
            "云端旗舰"
          ],
          "rows": [
            {
              "任务类型": "简单问答",
              "本地7B": "够用",
              "本地70B": "良好",
              "云端旗舰": "优秀"
            },
            {
              "任务类型": "代码解释",
              "本地7B": "够用",
              "本地70B": "良好",
              "云端旗舰": "优秀"
            },
            {
              "任务类型": "多步推理",
              "本地7B": "较弱",
              "本地70B": "够用",
              "云端旗舰": "优秀"
            },
            {
              "任务类型": "高等数学",
              "本地7B": "较弱",
              "本地70B": "够用",
              "云端旗舰": "良好"
            },
            {
              "任务类型": "长文写作",
              "本地7B": "够用",
              "本地70B": "良好",
              "云端旗舰": "优秀"
            },
            {
              "任务类型": "时事",
              "本地7B": "无搜索则不知",
              "本地70B": "无搜索则不知",
              "云端旗舰": "联网搜索后良好"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "什么时候输出质量很重要？",
          "decisionBlock": {
            "title": "什么时候输出质量很重要？",
            "localIf": [
              "摘要、简单问答或解释现有代码",
              "小的质量差异没有实际影响"
            ],
            "cloudIf": [
              "法律、财务等复杂分析",
              "质量影响客户或收入"
            ],
            "quick": [
              "高风险工作：用最强模型并复核",
              "简单任务：先试本地"
            ]
          }
        },
        "speed": {
          "title": "本地LLM的速度与云端API相比如何？",
          "content": [
            "**在普通硬件上，本地生成更慢。** 粗略估计，7B模型在笔记本CPU上每秒生成10–25个token，云端API通常为80–150个。NVIDIA RTX 4090这样的高速GPU运行同一小模型可达约130–160个。这些数值并非PromptQuorum实测。",
            "每秒20个token以上，对话就比较顺畅。批量处理数百份文档时差距才明显。模型装不进显存、部分转到CPU时会大幅变慢。"
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-zh.webp",
          "imageCaption": "估计生成速度：本地CPU、本地GPU与云端API"
        },
        "whenSpeedMatters": {
          "title": "什么时候速度很重要？",
          "decisionBlock": {
            "title": "什么时候速度很重要？",
            "localIf": [
              "每秒10–25个token即可的对话",
              "隐私比速度更重要"
            ],
            "cloudIf": [
              "批量处理大量文档",
              "很多用户同时需要快速回复"
            ],
            "quick": [
              "对话：本地即可",
              "高吞吐：云端"
            ]
          }
        },
        "hardware": {
          "title": "运行本地LLM需要什么硬件？",
          "content": [
            "**内存是本地AI最主要的硬件限制。** 模型和上下文必须装进显存（Apple Silicon为统一内存）才能跑得快。上下文越长，占用内存越多。参见[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide)。",
            "Q4量化的70B模型约需40–48 GB。2026年8月的Mac Studio中，M5 Max最高128 GB（基础款$2,499起），M5 Ultra最高512 GB。",
            "没有合适的GPU时，请使用约3B–8B的小模型。笔记本长时间高负载会降频，模型还会与其他程序争用内存。"
          ],
          "columns": [
            "硬件",
            "实用模型规模（Q4）",
            "预期表现"
          ],
          "rows": [
            {
              "硬件": "笔记本，8 GB内存",
              "实用模型规模（Q4）": "3B–8B",
              "预期表现": "适合简单任务，余量很小"
            },
            {
              "硬件": "笔记本，16 GB内存",
              "实用模型规模（Q4）": "约14B以内",
              "预期表现": "日常写作和摘要表现不错"
            },
            {
              "硬件": "Apple Silicon 18–36 GB",
              "实用模型规模（Q4）": "14B至约30B",
              "预期表现": "日常使用舒适"
            },
            {
              "硬件": "24 GB显存GPU",
              "实用模型规模（Q4）": "约30B级",
              "预期表现": "速度快；70B无法完全装入"
            },
            {
              "硬件": "48 GB以上",
              "实用模型规模（Q4）": "70B",
              "预期表现": "接近云端，但并不等同"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-zh.svg",
          "imageCaption": "按模型大小划分的硬件需求（Q4下7B至70B，估算）。"
        },
        "whenHardwareMatters": {
          "title": "什么时候硬件很重要？",
          "decisionBlock": {
            "title": "什么时候硬件很重要？",
            "localIf": [
              "您有16 GB以上内存",
              "愿意购买GPU或更大内存的Mac"
            ],
            "cloudIf": [
              "设备只有8 GB以下且无法升级",
              "不想维护硬件"
            ],
            "quick": [
              "8 GB：本地小模型或云端",
              "40 GB以上：可运行本地70B"
            ]
          }
        },
        "noInternet": {
          "title": "为什么本地LLM无法获取实时信息？",
          "content": [
            "**本地模型有训练截止时间。** 例如Meta标明Llama 3.1为2023年12月。模型本身无法打开网页，也无法查询新闻或价格。",
            "可以借助工具补充：用文档检索（RAG）处理自己的文件，或在部分界面中使用网页搜索插件，此时搜索词会发送到互联网。",
            "云端助手常内置网页搜索，做新闻摘要或最新产品比较更省事。参见[本地LLM vs 云端API](/zh/local-llms/local-llms-vs-cloud-apis)。"
          ]
        },
        "whenRealtimeMatters": {
          "title": "什么时候实时信息很重要？",
          "decisionBlock": {
            "title": "什么时候实时信息很重要？",
            "localIf": [
              "处理自己的文档、代码或档案",
              "较早的知识即可"
            ],
            "cloudIf": [
              "需要最新价格、新闻或行情",
              "需要近期文章或实时网页"
            ],
            "quick": [
              "实时数据：云端或搜索工具",
              "只用自有数据：本地即可"
            ]
          }
        },
        "setup": {
          "title": "部署和维护本地LLM难不难？",
          "content": [
            "**云端API只需账号、密钥和一次请求。** 本地LLM需要[Ollama](/zh/local-llms/run-first-local-llm)或LM Studio等推理软件、数GB的模型下载，有时还要处理驱动问题。首次部署大约需要10–40分钟（估计值）。",
            "之后还要维护：更新软件、下载新模型、系统升级后检查兼容性。参见[如何安装Ollama](/zh/local-llms/run-first-local-llm)，出错时查看[本地LLM故障排查](/zh/local-llms/troubleshooting-local-llm-setup)。"
          ],
          "image": "/images/local-llm-limitations-setup-time-zh.svg",
          "imageCaption": "部署时间：本地约10–40分钟，云API约5分钟（估算）。"
        },
        "whenSetupMatters": {
          "title": "什么时候部署难度很重要？",
          "decisionBlock": {
            "title": "什么时候部署难度很重要？",
            "localIf": [
              "能自己排查软件问题",
              "有时间部署和更新"
            ],
            "cloudIf": [
              "不想管理基础设施",
              "非技术用户需要开箱即用"
            ],
            "quick": [
              "喜欢折腾：本地即可",
              "面向他人的产品：云端更省事"
            ]
          }
        },
        "contextWindow": {
          "id": "context-window",
          "title": "本地LLM的上下文窗口有多大？",
          "content": [
            "**最先碰到的限制往往是应用设置，而不是模型。** Ollama默认上下文：显存低于24 GiB为4k token，24–48 GiB为32k，48 GiB及以上为256k。",
            "可在Ollama应用中拖动滑块，或使用`OLLAMA_CONTEXT_LENGTH=64000 ollama serve`提高。上下文越长占用内存越多。Llama 3.1最多支持128k token。",
            "目前的Claude模型和OpenAI旗舰模型约为100万token。处理整本书或大型代码库时，使用云端或分段处理更实际。"
          ]
        },
        "whenContextMatters": {
          "title": "什么时候上下文窗口很重要？",
          "decisionBlock": {
            "title": "什么时候上下文窗口很重要？",
            "localIf": [
              "请求只有几千token",
              "可以把长文档分段"
            ],
            "cloudIf": [
              "要处理整本书或大型代码库",
              "要一次分析数小时的转录"
            ],
            "quick": [
              "短输入：本地即可",
              "超长输入：云端或分段"
            ]
          }
        },
        "regionalContext": {
          "title": "地区因素：本地与云端LLM",
          "content": [
            "**中国：** 《数据安全法》和《个人信息保护法》对数据出境设有条件。本地推理让输入留在自有系统中，但其他合规义务依然存在。",
            "**欧盟（GDPR）：** 本地推理不向云服务商发送输入，可能简化数据传输问题，但这本身并不等于合规。",
            "**日本：** 企业使用时，无论本地还是云端，都应查阅经济产业省和总务省的《AI事业者指南》。",
            "以上为一般信息，不构成法律意见。"
          ]
        },
        "whenCloud": {
          "title": "什么时候应该用云端API而不是本地LLM？",
          "items": [
            "**需要最高质量：**复杂代码、深度分析或重要文档。参见[本地LLM vs 云端API](/zh/local-llms/local-llms-vs-cloud-apis)。",
            "**需要最新信息：**新闻、实时数据或网页。",
            "**时间紧：**做原型时，API密钥比本地安装更快。",
            "**硬件有限：**4–8 GB内存只能流畅运行小模型。",
            "**文档很长：**大上下文在云端更容易实现。",
            "**想先比较：**[PromptQuorum](/zh)可把一个提示词发给本地Ollama模型和25个以上云端模型。"
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "什么情况下不应使用本地LLM",
          "content": [
            "以下情况不适合本地LLM：",
            "",
            "**复杂的多步推理：**小型本地模型常在中途跑偏。",
            "",
            "**需要最新信息：**没有搜索工具时，模型不知道近期事件。",
            "",
            "**法律或医疗决策：**出错代价高，任何模型输出都需专家复核。",
            "",
            "**承诺可用性的公开产品：**您需要自己运维和监控服务器。",
            "",
            "**赶时间的大批量任务：**单台电脑可能要数小时。"
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "按用途选择方案",
          "content": [
            "- **隐私：**本地（用Ollama运行能装进内存的模型）",
            "- **最难的推理和编程：**云端旗舰模型",
            "- **低成本简单请求：**按用量选小型云端模型或本地",
            "- **长期大量使用：**已有合适硬件时选本地",
            "- **难以决定：**用[PromptQuorum](/zh)以自己的提示词比较"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "快速对比：本地 vs 云端",
          "columns": [
            "指标",
            "本地LLM（CPU）",
            "本地LLM（GPU）",
            "云端API"
          ],
          "rows": [
            {
              "指标": "速度（估计）",
              "本地LLM（CPU）": "10–25 token/秒",
              "本地LLM（GPU）": "50–160 token/秒",
              "云端API": "80–150 token/秒"
            },
            {
              "指标": "模型规模",
              "本地LLM（CPU）": "小模型",
              "本地LLM（GPU）": "受显存限制",
              "云端API": "服务商的大模型"
            },
            {
              "指标": "内存",
              "本地LLM（CPU）": "8–16 GB内存",
              "本地LLM（GPU）": "8–24 GB显存",
              "云端API": "本地无需"
            },
            {
              "指标": "部署（估计）",
              "本地LLM（CPU）": "10–40分钟",
              "本地LLM（GPU）": "10–60分钟",
              "云端API": "约5分钟"
            },
            {
              "指标": "默认上下文",
              "本地LLM（CPU）": "Ollama中4k",
              "本地LLM（GPU）": "Ollama中4k–32k",
              "云端API": "旗舰约100万"
            },
            {
              "指标": "费用",
              "本地LLM（CPU）": "电费和现有电脑",
              "本地LLM（GPU）": "硬件$800–2,000以上",
              "云端API": "$5–50/月（轻度使用）"
            },
            {
              "指标": "实时网页信息",
              "本地LLM（CPU）": "需工具",
              "本地LLM（GPU）": "需工具",
              "云端API": "常内置"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "常见问题",
          "faqs": [
            {
              "q": "该用本地LLM还是云端API？",
              "a": "希望输入留在自己电脑上就用本地；需要最佳质量或最新信息就用云端。不确定时，可用PromptQuorum把同一提示词发给本地Ollama和25个以上云端模型进行比较。"
            },
            {
              "q": "本地LLM比云端API快吗？",
              "a": "普通硬件上通常不快。估计值：7B模型在CPU上每秒10–25个token，云端80–150个。RTX 4090（二手约$2,575–3,010）这类高速GPU运行小模型时可以持平。"
            },
            {
              "q": "运行本地LLM比付API费用便宜吗？",
              "a": "取决于用量。用硬件价格（常为$800–2,000）除以每月API账单减电费，即为回本月数。每月只花$5–50时，云端往往更便宜。"
            },
            {
              "q": "什么时候应该用本地LLM？",
              "a": "当数据应留在设备上、需要离线、任务常规且内存足够时。复杂推理、最新信息、超长文档或硬件较弱时选云端。"
            },
            {
              "q": "本地LLM的主要限制是什么？",
              "a": "六项：复杂推理较弱、普通硬件速度慢、大模型吃内存、默认没有实时数据、部署与维护工作，以及多数个人电脑上下文较短。"
            },
            {
              "q": "本地AI模型有使用限制吗？",
              "a": "没有服务商的速率限制或token配额。但限制仍然存在：每个模型都有许可证（Llama有自己的社区许可证和使用政策），权重中的安全训练也可能使模型拒绝请求。"
            },
            {
              "q": "为什么我的本地LLM有token限制？",
              "a": "多半是应用的上下文设置所致。显存低于24 GiB时Ollama默认4k token。调高滑块或设置OLLAMA_CONTEXT_LENGTH即可，上限取决于模型和内存。"
            },
            {
              "q": "7B模型与70B模型差多少？",
              "a": "大模型明显更强但更吃内存。Meta公布Llama 3.1 8B与70B：MMLU为69.4对83.6，MATH为51.9对68.0。Q4的70B约需40–48 GB，8B约需8 GB。"
            },
            {
              "q": "本地LLM与OpenAI API有什么区别？",
              "a": "使用API时，提示词发给服务商，由其运行模型并按token计费。本地运行没有token账单、可离线，但模型更小，且需自行维护。"
            },
            {
              "q": "什么是私有化或自托管LLM？",
              "a": "在自己的电脑或服务器上运行模型而不是调用公共API，数据去向由您掌控。供团队使用时还需访问控制、更新、监控以及足够的显存。"
            },
            {
              "q": "笔记本能运行70B模型吗？",
              "a": "通常不行。70B模型在Q4下约需40–48 GB（估算），16 GB笔记本不够。统一内存64 GB及以上的笔记本可以加载，但速度取决于芯片。多数笔记本更适合7–8B或13B模型。"
            },
            {
              "q": "哪些本地LLM最好？",
              "a": "没有唯一的最佳模型。开放权重系列包括Llama、Qwen、Mistral、Gemma和gpt-oss。选择内存装得下的大小，再用自己的任务测试。可参阅[本地LLM概览](/zh/local-llms/best-local-llms)。"
            },
            {
              "q": "本地LLM可以离线使用吗？",
              "a": "可以。应用和模型下载完成后，推理在本机运行，无需联网。网页搜索、云端模型和更新仍需连接。"
            },
            {
              "q": "本地LLM的最大上下文窗口是多少？",
              "a": "取决于模型和内存。Llama 3.1最高支持128K token，但Ollama默认值为：显存低于24 GiB时4k，24–48 GiB时32k，48 GiB及以上256k。当前云端旗舰模型约为100万token。"
            },
            {
              "q": "运行本地LLM需要GPU吗？",
              "a": "不需要。小模型可在CPU上运行，但较慢：7B模型约每秒10–25个token（估算）。GPU或Apple Silicon会让对话流畅得多。"
            },
            {
              "q": "运行本地LLM要花多少钱？",
              "a": "软件和许多开放权重模型可按其许可证免费下载。成本在硬件（通常$800–2,000）和电费。作为对比，Claude的标价为每百万输入token $0.10–8、每百万输出token $0.50–40。"
            },
            {
              "q": "该用Ollama还是LM Studio？",
              "a": "Ollama适合命令行、脚本和提供API。偏好图形界面可选LM Studio，它也提供本地服务器。两者都能运行开放权重模型。参见[Ollama与LM Studio对比](/zh/local-llms/ollama-vs-lm-studio)。"
            },
            {
              "q": "能在本地运行GPT模型吗？",
              "a": "旗舰GPT模型不行：OpenAI通过API和应用提供。但OpenAI以Apache 2.0发布了开放权重的gpt-oss模型；据OpenAI称，gpt-oss-20b可在16 GB内存内运行，gpt-oss-120b可在单张80 GB GPU上运行。"
            },
            {
              "q": "部署本地LLM需要多长时间？",
              "a": "估算约10–40分钟：安装Ollama或LM Studio只需几分钟，之后下载模型，时间取决于大小和网速。GPU驱动问题可能让时间变长。"
            },
            {
              "q": "使用本地LLM还需要遵守《个人信息保护法》吗？",
              "a": "需要。无论模型在哪里运行，处理个人信息都受该法约束。本地运行可避免把提示词发给模型服务商，但仍需合法依据、安全措施和记录。请咨询合规负责人。"
            },
            {
              "q": "本地LLM适合小企业吗？",
              "a": "对需要数据留在内部的起草和摘要工作可能合适。要考虑硬件、维护、访问控制和结果复核。面向客户或要求高的工作，应与签有数据处理协议的云服务进行比较。"
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "来源",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- 上下文长度默认值与设置",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- 基准分数、上下文长度和训练截止时间（开发方公布）",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- 现行Claude模型、上下文窗口和标价",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- 现行OpenAI模型与上下文窗口",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Llama 3.1许可条款",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Mac Studio内存配置",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- 开放权重模型gpt-oss的许可证与内存需求（开发方数据）"
          ]
        },
        "commonMistakes": {
          "title": "关于本地LLM的常见误区",
          "items": [
            "**指望7B达到旗舰云端水平：**请先用实际任务测试。",
            "**忽视内存：**下载前先查看[硬件要求](/zh/local-llms/local-llm-hardware-guide)。",
            "**上下文保持默认：**长文档会被截断。",
            "**忘记维护：**更新和驱动也是成本的一部分。"
          ]
        },
        "relatedReading": {
          "title": "相关文章",
          "items": [
            "[本地LLM需多少VRAM？（硬件指南）](/zh/local-llms/how-much-vram-local-llm)",
            "[Ollama安装：分步指南](/zh/local-llms/how-to-install-ollama)",
            "[LM Studio vs. Ollama：选哪个？](/zh/local-llms/ollama-vs-lm-studio)",
            "2026最佳本地模型对比",
            "[本地LLM提示工程（技巧和诀窍）](/zh/local-llms/prompt-engineering-for-local-models)"
          ]
        }
      }
    },
    ko: {
      "freshness_tier": "semi_annual",
      "designSkin": "hub",
      "theme": "시작하기",
      "title": "로컬 LLM vs 클라우드 API: 각각의 적합한 사용 시기 (2026년 트레이드오프)",
      "seoTitle": "로컬 LLM 트레이드오프 2026: 개인정보 vs 속도 vs 품질",
      "intro": "로컬 LLM은 Ollama, LM Studio, llama.cpp를 통해 자신의 컴퓨터에서 실행하는 Llama, Qwen, Mistral 같은 모델입니다. 클라우드 API와 비교해 어려운 작업의 품질, 속도, 메모리, 실시간 데이터, 설치 부담, 컨텍스트 길이라는 여섯 가지 실질적 한계가 있습니다. 이 페이지는 각 한계가 중요한 상황과 로컬 AI가 더 나은 상황을 설명합니다.",
      "metaDescription": "로컬 LLM과 클라우드 API를 비교합니다. 품질, 속도, 메모리, 컨텍스트 길이, 실시간 정보의 한계와 어떤 작업을 로컬에 두고 클라우드에 맡길지 표로 정리했습니다.",
      "heroImage": "/images/local-llm-limitations-quality-benchmarks-hero-ko.webp",
      "twitterDescription": "로컬 LLM과 클라우드 API를 비교합니다. 품질, 속도, 메모리, 컨텍스트 길이, 실시간 정보의 한계와 어떤 작업을 로컬에 두고 클라우드에 맡길지 표로 정리했습니다.",
      "publishDate": "2026-04-04",
      "dateModified": "2026-12-13",
      "leadAnswerBlock": "**로컬 LLM은 추론 품질, 컨텍스트 길이, 일반 하드웨어에서의 속도 면에서 대형 클라우드 모델에 뒤지며, 스스로 최신 정보를 가져오지 못합니다.** 기밀 작업, 오프라인 작업, 반복 작업에 적합합니다. 최고의 정확도, 매우 긴 문서, 최신 데이터가 필요하면 클라우드 API를 사용하는 것이 좋습니다.",
      "audience": "소비자용 하드웨어에서 처음으로 로컬 LLM을 실행하는 입문자",
      "readTime": "8분 읽기",
      "educationalLevel": "Beginner",
      "primaryTerm": "로컬 LLM 한계",
      "toc": [
        {
          "label": "한 문장 요약",
          "anchor": "#in-one-sentence"
        },
        {
          "label": "쉬운 설명",
          "anchor": "#in-plain-terms"
        },
        {
          "label": "핵심 요점",
          "anchor": "#key-takeaways"
        },
        {
          "label": "빠른 결정: 로컬 vs 클라우드",
          "anchor": "#quick-decision"
        },
        {
          "label": "로컬 LLM을 사용하지 말아야 할 때",
          "anchor": "#when-not-to-use"
        },
        {
          "label": "사용 사례별 최적 로컬 LLM",
          "anchor": "#best-choice"
        },
        {
          "label": "빠른 사실 확인",
          "anchor": "#quick-facts"
        },
        {
          "label": "로컬 LLM 한계에 관한 자주 묻는 질문",
          "anchor": "#faq"
        }
      ],
      "quickAnswerTop": {
        "ko": {
          "question": "로컬 LLM은 클라우드 API와 비교해 어떤 한계가 있습니까?",
          "answer": "주요 한계는 여섯 가지입니다. 약한 추론, 일반 하드웨어에서의 느린 출력, 대형 모델의 큰 메모리 요구, 기본 웹 접속 없음, 더 많은 설치 작업, 대체로 짧은 컨텍스트입니다. 기밀·오프라인·일상 작업은 로컬, 어려운 추론과 최신 정보는 클라우드가 적합합니다.",
          "bullets": [
            "품질: Meta 모델 카드 기준 Llama 3.1 8B의 MMLU는 69.4, 70B는 83.6입니다",
            "속도: 노트북 CPU는 클라우드 API보다 몇 배 느립니다(추정)",
            "컨텍스트: VRAM 24 GiB 미만에서 Ollama 기본값은 4k 토큰입니다",
            "실시간 정보: 검색 도구가 없으면 학습 시점 이후는 알 수 없습니다",
            "기밀과 일상 작업은 로컬, 어려운 작업은 클라우드"
          ]
        }
      },
      "gammaEmbedUrl": "/presentations/local-llm-limitations-static.html",
      "gammaDescription": "로컬 LLM의 한계를 다루는 14장짜리 인터랙티브 슬라이드(영어)입니다. 품질(Meta가 공개한 8B와 70B 수치), 속도, 메모리, 최신 데이터, 설치, 로컬과 클라우드의 선택 기준을 설명합니다. 속도·메모리·시간은 추정치이며 PDF로 인쇄할 수 있습니다.",
      "sections": {
        "inOneSentence": {
          "id": "in-one-sentence",
          "title": "한 문장 요약",
          "content": [
            "로컬 LLM은 품질, 속도, 실시간 정보의 일부를 내주고 개인정보 보호와 비용 통제를 얻는 선택입니다."
          ]
        },
        "inPlainTerms": {
          "id": "in-plain-terms",
          "title": "쉬운 설명",
          "content": [
            "<strong>로컬 LLM:</strong> 모델을 컴퓨터에 내려받아(Ollama 또는 LM Studio) 입력을 그 안에서 처리합니다. 단점은 하드웨어 제약, 저사양에서의 느린 속도, 설치 작업입니다.",
            "<strong>클라우드 API(OpenAI GPT, Anthropic Claude):</strong> 텍스트를 원격 서버로 보냅니다. 더 큰 모델과 긴 컨텍스트를 쓰고 토큰 단위로 지불합니다.",
            "<strong>결정:</strong> 기밀과 오프라인은 로컬, 가장 어려운 작업과 최신 정보는 클라우드입니다."
          ]
        },
        "tldr": {
          "id": "key-takeaways",
          "isTldr": true,
          "snippetBlocks": [
            {
              "type": "one-sentence",
              "text": "로컬 LLM은 개인정보 보호, 오프라인 사용, 토큰 요금 없음이 장점이지만, 어려운 작업에 약하고 일반 하드웨어에서 느리며 기본 웹 접속이 없습니다."
            },
            {
              "type": "plain-terms",
              "text": "로컬 AI에서는 입력이 클라우드 업체가 아닌 내 컴퓨터에서 처리됩니다. 대신 하드웨어와 설치 작업이 필요하고, 모델은 대체로 최대급 클라우드 모델보다 약합니다."
            }
          ],
          "items": [
            "품질 격차: 소형 로컬 모델은 대형보다 점수가 뚜렷하게 낮습니다. Meta는 Llama 3.1의 MMLU를 8B 69.4, 70B 83.6으로 공개했습니다.",
            "속도: 7B 모델은 노트북 CPU에서 초당 약 10–25토큰, 클라우드 API는 약 80–150토큰입니다(추정).",
            "기본 웹 접속 없음: 검색이나 문서 도구를 연결하지 않으면 학습 데이터만 압니다.",
            "메모리: 70B 모델은 약 40–48 GB가 필요하고, 7B–8B는 8–16 GB에서 실행됩니다.",
            "컨텍스트: VRAM 24 GiB 미만에서 Ollama는 4k 토큰으로 시작합니다. 현재 Claude와 OpenAI의 주력 모델은 약 100만 토큰입니다."
          ]
        },
        "quickDecision": {
          "id": "quick-decision",
          "title": "로컬 LLM과 클라우드 모델 중 무엇을 써야 합니까?",
          "content": [
            "**로컬 LLM이 적합한 경우:**",
            "- 입력을 외부 업체에 보낼 수 없을 때",
            "- 토큰 요금을 내고 싶지 않을 때",
            "- 요약, 분류, 초안 작성 같은 일상 작업일 때",
            "",
            "**클라우드 모델이 적합한 경우:**",
            "- 가장 강한 추론이나 코딩이 필요할 때",
            "- 최신 정보가 필요할 때",
            "- 장비 구매 없이 매우 긴 컨텍스트가 필요할 때",
            "",
            "**빠른 판단 규칙:**",
            "- 민감한 데이터: 먼저 로컬",
            "- 가장 어려운 작업: 먼저 클라우드",
            "- 확신이 없으면: [PromptQuorum](/ko)으로 둘 다 시험"
          ]
        },
        "quickDecisionMatrix": {
          "id": "decision-matrix",
          "title": "빠른 결정 매트릭스: 로컬 LLM vs 클라우드 API",
          "columns": [
            "작업",
            "로컬 LLM",
            "클라우드 API",
            "더 적합"
          ],
          "rows": [
            {
              "작업": "민감한 데이터",
              "로컬 LLM": "내 컴퓨터에서 처리",
              "클라우드 API": "업체로 전송(계약 확인)",
              "더 적합": "로컬"
            },
            {
              "작업": "빠른 채팅",
              "로컬 LLM": "하드웨어에 따라 다름",
              "클라우드 API": "정상 운영 시 꾸준히 빠름",
              "더 적합": "클라우드"
            },
            {
              "작업": "어려운 코딩·추론",
              "로컬 LLM": "약함, 특히 소형 모델",
              "클라우드 API": "가장 강한 모델 사용",
              "더 적합": "클라우드"
            },
            {
              "작업": "문서 요약",
              "로컬 LLM": "7B–14B로 충분한 경우 많음",
              "클라우드 API": "마찬가지로 잘 작동",
              "더 적합": "둘 다"
            },
            {
              "작업": "토큰 비용",
              "로컬 LLM": "없음(장비와 전기)",
              "클라우드 API": "토큰당 과금",
              "더 적합": "대량 사용 시 로컬"
            },
            {
              "작업": "오프라인",
              "로컬 LLM": "인터넷 없이 작동",
              "클라우드 API": "인터넷 필요",
              "더 적합": "로컬"
            },
            {
              "작업": "매우 긴 문서",
              "로컬 LLM": "메모리에 제한",
              "클라우드 API": "주력 모델 약 100만 토큰",
              "더 적합": "클라우드"
            },
            {
              "작업": "가용성 보장",
              "로컬 LLM": "본인 책임",
              "클라우드 API": "업체 약관에 따름",
              "더 적합": "클라우드"
            }
          ]
        },
        "decisionFlowchart": {
          "id": "decision-flowchart",
          "title": "30초 결정 트리",
          "content": [
            "**Q1: 데이터를 직접 보관해야 합니까(법률, 의료, 기밀)?**",
            "- 예: **로컬을 사용하십시오.** 입력이 내 컴퓨터에 남는 것이 가장 큰 장점입니다.",
            "- 아니오: 다음 질문.",
            "",
            "**Q2: 최신 정보(뉴스, 가격)가 필요합니까?**",
            "- 예: **클라우드**를 쓰거나 검색 도구를 추가하십시오.",
            "- 아니오: 다음 질문.",
            "",
            "**Q3: 대형 모델을 위한 40 GB 이상의 메모리가 있습니까?**",
            "- 예: **로컬 70B를 시험**하고 자신의 작업으로 비교하십시오.",
            "- 아니오: 어려운 작업은 **클라우드.**",
            "",
            "**Q4: 아직 고민됩니까?** [PromptQuorum으로 둘 다 시험](/ko)."
          ]
        },
        "promptquorumCta": {
          "id": "test-both",
          "title": "결정이 어렵다면 먼저 시험해 보십시오",
          "content": [
            "특정 작업에서 로컬과 클라우드 사이에서 고민된다면 [PromptQuorum 무료](/ko)로 다음을 할 수 있습니다."
          ],
          "items": [
            "하나의 프롬프트를 로컬 Ollama와 25개 이상의 클라우드 모델에 보내기",
            "답변 품질을 나란히 비교하기",
            "내 데이터로 속도, 비용, 품질 차이 확인하기",
            "이론이 아니라 결과로 결정하기"
          ]
        },
        "qualityGap": {
          "title": "로컬 LLM이 복잡한 작업에서 더 약한 이유는?",
          "content": [
            "**어려운 작업의 품질이 대개 가장 큰 한계입니다.** OpenAI의 GPT-6 시리즈와 Anthropic의 Claude Opus 5.6는 데이터센터에서 실행되며, 데스크톱에 담을 수 있는 모델보다 훨씬 큽니다.",
            "로컬 모델 사이에서도 크기가 중요합니다. Meta 모델 카드에서 Llama 3.1 8B Instruct는 MMLU 69.4, HumanEval 72.6, MATH 51.9이며, 70B는 83.6, 80.5, 68.0입니다. 이는 2024년 모델군에 대한 개발사 발표 수치이며 최신 오픈 모델은 다릅니다.",
            "격차는 작업에 따라 다릅니다. 요약, 간단한 질문, 번역은 로컬에서도 잘 되는 경우가 많지만 다단계 추론, 고급 수학, 대규모 코딩에서는 차이가 납니다. 환각은 양쪽 모두에 발생합니다. [AI의 한계: LLM이 할 수 없는 것](/ko/prompt-engineering/ai-limitations-what-llms-cant-do)을 참고하십시오."
          ],
          "image": "/images/local-llm-limitations-quality-benchmarks-hero-ko.webp",
          "imageCaption": "작업별 로컬·클라우드 품질(편집부 평가이며 벤치마크가 아님)",
          "columns": [
            "작업 유형",
            "로컬 7B",
            "로컬 70B",
            "클라우드 주력"
          ],
          "rows": [
            {
              "작업 유형": "간단한 질문",
              "로컬 7B": "충분",
              "로컬 70B": "좋음",
              "클라우드 주력": "매우 좋음"
            },
            {
              "작업 유형": "코드 설명",
              "로컬 7B": "충분",
              "로컬 70B": "좋음",
              "클라우드 주력": "매우 좋음"
            },
            {
              "작업 유형": "다단계 추론",
              "로컬 7B": "약함",
              "로컬 70B": "충분",
              "클라우드 주력": "매우 좋음"
            },
            {
              "작업 유형": "고급 수학",
              "로컬 7B": "약함",
              "로컬 70B": "충분",
              "클라우드 주력": "좋음"
            },
            {
              "작업 유형": "긴 글 작성",
              "로컬 7B": "충분",
              "로컬 70B": "좋음",
              "클라우드 주력": "매우 좋음"
            },
            {
              "작업 유형": "시사 정보",
              "로컬 7B": "검색 없이는 불가",
              "로컬 70B": "검색 없이는 불가",
              "클라우드 주력": "웹 검색 시 좋음"
            }
          ]
        },
        "whenQualityMatters": {
          "title": "출력 품질이 중요한 경우는?",
          "decisionBlock": {
            "title": "출력 품질이 중요한 경우는?",
            "localIf": [
              "요약, 간단한 질문, 기존 코드 설명",
              "작은 품질 차이가 영향이 없음"
            ],
            "cloudIf": [
              "법률·재무 등 복잡한 분석",
              "품질이 고객이나 매출에 영향"
            ],
            "quick": [
              "중요 업무: 가장 강한 모델과 검토",
              "간단한 작업: 먼저 로컬"
            ]
          }
        },
        "speed": {
          "title": "로컬 LLM은 클라우드 API와 비교해 얼마나 빠릅니까?",
          "content": [
            "**일반 하드웨어에서는 로컬 생성이 더 느립니다.** 추정하면 7B 모델은 노트북 CPU에서 초당 10–25토큰, 클라우드 API는 80–150토큰 정도입니다. NVIDIA RTX 4090 같은 빠른 GPU는 같은 소형 모델에서 약 130–160토큰에 이를 수 있습니다. PromptQuorum이 측정한 값은 아닙니다.",
            "초당 20토큰 이상이면 채팅에 무리가 없습니다. 수백 개 문서를 일괄 처리할 때 격차가 크게 느껴집니다. 모델이 GPU 메모리에 들어가지 않아 CPU로 넘어가면 크게 느려집니다."
          ],
          "image": "/images/local-llm-limitations-speed-comparison-hero-ko.webp",
          "imageCaption": "추정 생성 속도: 로컬 CPU, 로컬 GPU, 클라우드 API"
        },
        "whenSpeedMatters": {
          "title": "속도가 중요한 경우는?",
          "decisionBlock": {
            "title": "속도가 중요한 경우는?",
            "localIf": [
              "초당 10–25토큰이면 충분한 채팅",
              "속도보다 개인정보 보호가 중요"
            ],
            "cloudIf": [
              "대량 문서 일괄 처리",
              "많은 사용자가 동시에 빠른 응답 필요"
            ],
            "quick": [
              "채팅: 로컬로 충분",
              "대량 처리: 클라우드"
            ]
          }
        },
        "hardware": {
          "title": "로컬 LLM에는 어떤 하드웨어가 필요합니까?",
          "content": [
            "**로컬 AI의 가장 큰 하드웨어 한계는 메모리입니다.** 모델과 컨텍스트가 VRAM(Apple Silicon은 통합 메모리)에 들어가야 빠릅니다. 컨텍스트가 길수록 메모리가 더 필요합니다. [로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide)를 참고하십시오.",
            "Q4 양자화 70B 모델은 약 40–48 GB가 필요합니다. 2026년 8월 Mac Studio는 M5 Max에서 최대 128 GB(기본 모델 $2,499부터), M5 Ultra에서 최대 512 GB를 제공합니다. 가격은 미국 달러 기준이며 한국에서의 가격은 다를 수 있습니다.",
            "적합한 GPU가 없다면 약 3B–8B의 소형 모델을 사용하십시오. 노트북은 장시간 부하에서 성능이 떨어지고, 모델은 다른 프로그램과 메모리를 나눠 씁니다."
          ],
          "columns": [
            "하드웨어",
            "현실적인 모델 크기(Q4)",
            "예상 성능"
          ],
          "rows": [
            {
              "하드웨어": "노트북, RAM 8 GB",
              "현실적인 모델 크기(Q4)": "3B–8B",
              "예상 성능": "간단한 작업, 다른 프로그램 여유가 적음"
            },
            {
              "하드웨어": "노트북, RAM 16 GB",
              "현실적인 모델 크기(Q4)": "약 14B까지",
              "예상 성능": "일상 글쓰기와 요약에 적합"
            },
            {
              "하드웨어": "Apple Silicon 18–36 GB",
              "현실적인 모델 크기(Q4)": "14B–약 30B",
              "예상 성능": "매일 쓰기에 편안함"
            },
            {
              "하드웨어": "VRAM 24 GB GPU",
              "현실적인 모델 크기(Q4)": "약 30B급",
              "예상 성능": "빠르지만 70B는 전부 들어가지 않음"
            },
            {
              "하드웨어": "48 GB 이상",
              "현실적인 모델 크기(Q4)": "70B",
              "예상 성능": "클라우드에 가까워지나 같지는 않음"
            }
          ],
          "image": "/images/local-llm-limitations-hardware-requirements-en.svg",
          "imageCaption": "모델 크기별 하드웨어 요구사항(Q4 기준 7B~70B, 추정치, 영어 도표)."
        },
        "whenHardwareMatters": {
          "title": "하드웨어가 중요한 경우는?",
          "decisionBlock": {
            "title": "하드웨어가 중요한 경우는?",
            "localIf": [
              "16 GB 이상의 메모리가 있음",
              "GPU나 메모리가 큰 Mac을 구입할 수 있음"
            ],
            "cloudIf": [
              "8 GB 이하이며 업그레이드 불가",
              "장비 관리를 원하지 않음"
            ],
            "quick": [
              "8 GB: 소형 로컬 모델 또는 클라우드",
              "40 GB 이상: 로컬 70B 가능"
            ]
          }
        },
        "noInternet": {
          "title": "로컬 LLM이 실시간 정보에 접근할 수 없는 이유는?",
          "content": [
            "**로컬 모델에는 학습 마감 시점이 있습니다.** 예를 들어 Meta는 Llama 3.1을 2023년 12월로 밝혔습니다. 모델 혼자서는 페이지를 열거나 뉴스·가격을 확인할 수 없습니다.",
            "도구로 보완할 수 있습니다. 자신의 파일에는 문서 검색(RAG), 일부 인터페이스에는 웹 검색 플러그인을 씁니다. 이때 검색어는 인터넷으로 전송됩니다.",
            "클라우드 어시스턴트는 웹 검색이 기본인 경우가 많아 뉴스 요약이나 최신 제품 비교에 편리합니다. [로컬 LLM vs 클라우드 API](/ko/local-llms/local-llms-vs-cloud-apis)를 참고하십시오."
          ]
        },
        "whenRealtimeMatters": {
          "title": "실시간 정보가 중요한 경우는?",
          "decisionBlock": {
            "title": "실시간 정보가 중요한 경우는?",
            "localIf": [
              "자신의 문서, 코드, 기록을 다룸",
              "이전 지식으로 충분함"
            ],
            "cloudIf": [
              "최신 가격, 뉴스, 시장 데이터 필요",
              "최근 기사나 실시간 웹페이지 필요"
            ],
            "quick": [
              "실시간 데이터: 클라우드나 검색 도구",
              "자체 데이터만: 로컬로 충분"
            ]
          }
        },
        "setup": {
          "title": "로컬 LLM의 설치와 유지관리는 얼마나 어렵습니까?",
          "content": [
            "**클라우드 API는 계정, 키, 요청 한 번이면 됩니다.** 로컬 LLM은 [Ollama](/ko/local-llms/run-first-local-llm)나 LM Studio 같은 추론 소프트웨어, 수 GB의 모델 다운로드, 때로는 드라이버 조치가 필요합니다. 첫 설치에는 대략 10–40분이 걸립니다(추정).",
            "이후에도 소프트웨어 업데이트, 새 모델 다운로드, 시스템 업데이트 후 호환성 확인이 필요합니다. [Ollama 설치 방법](/ko/local-llms/run-first-local-llm)과 문제 발생 시 [문제 해결](/ko/local-llms/troubleshooting-local-llm-setup)을 참고하십시오."
          ],
          "image": "/images/local-llm-limitations-setup-time-en.svg",
          "imageCaption": "설치 시간: 로컬 약 10~40분, 클라우드 API 약 5분(추정치, 영어 도표)."
        },
        "whenSetupMatters": {
          "title": "설치 복잡성이 중요한 경우는?",
          "decisionBlock": {
            "title": "설치 복잡성이 중요한 경우는?",
            "localIf": [
              "소프트웨어 문제를 직접 해결할 수 있음",
              "설치와 업데이트 시간이 있음"
            ],
            "cloudIf": [
              "인프라를 관리하고 싶지 않음",
              "비기술 사용자가 바로 써야 함"
            ],
            "quick": [
              "직접 만지기 좋아함: 로컬",
              "타인용 제품: 클라우드가 수월"
            ]
          }
        },
        "contextWindow": {
          "title": "로컬 LLM의 컨텍스트 윈도우는 얼마나 큽니까?",
          "content": [
            "**가장 먼저 부딪히는 제한은 모델이 아니라 앱 설정인 경우가 많습니다.** Ollama 기본 컨텍스트는 VRAM 24 GiB 미만에서 4k 토큰, 24–48 GiB에서 32k, 48 GiB 이상에서 256k입니다.",
            "Ollama 앱의 슬라이더나 `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`로 늘릴 수 있습니다. 컨텍스트가 길수록 메모리를 더 씁니다. Llama 3.1은 최대 128k 토큰을 지원합니다.",
            "현재 Claude 모델과 OpenAI 주력 모델은 약 100만 토큰입니다. 책 전체나 대형 코드베이스는 클라우드나 분할 처리가 현실적입니다."
          ]
        },
        "whenContextMatters": {
          "title": "컨텍스트 윈도우가 중요한 경우는?",
          "decisionBlock": {
            "title": "컨텍스트 윈도우가 중요한 경우는?",
            "localIf": [
              "요청이 수천 토큰 정도",
              "긴 문서를 나눌 수 있음"
            ],
            "cloudIf": [
              "책 전체나 대형 코드베이스 처리",
              "몇 시간 분량의 녹취록을 한 번에 분석"
            ],
            "quick": [
              "짧은 입력: 로컬",
              "매우 긴 입력: 클라우드 또는 분할"
            ]
          }
        },
        "regionalContext": {
          "title": "지역별 고려사항: 로컬과 클라우드",
          "content": [
            "**한국:** 로컬 추론은 입력을 클라우드 업체에 보내지 않아 국외 이전 문제를 단순화할 수 있습니다. 그것만으로 개인정보 보호법 준수가 되지는 않으며, 개인정보보호위원회의 안내를 확인하십시오.",
            "**EU(GDPR):** 어디에서 실행하든 처리의 법적 근거와 보안 조치가 필요합니다.",
            "**중국:** 데이터 보안법과 개인정보 보호법은 데이터 국외 이전에 조건을 둡니다.",
            "일반 정보이며 법률 자문이 아닙니다."
          ]
        },
        "whenCloud": {
          "title": "로컬 LLM 대신 클라우드 API를 써야 할 때는?",
          "items": [
            "**최고 품질이 필요할 때:** 복잡한 코드, 심층 분석, 중요한 문서. [로컬 LLM vs 클라우드 API](/ko/local-llms/local-llms-vs-cloud-apis)를 참고하십시오.",
            "**최신 정보가 필요할 때:** 뉴스, 실시간 데이터, 웹페이지.",
            "**시간이 부족할 때:** 프로토타입은 API 키가 로컬 설치보다 빠릅니다.",
            "**하드웨어가 제한적일 때:** RAM 4–8 GB에서는 소형 모델만 원활합니다.",
            "**문서가 매우 길 때:** 큰 컨텍스트는 클라우드가 간편합니다.",
            "**먼저 비교하고 싶을 때:** [PromptQuorum](/ko)은 프롬프트 하나를 Ollama 모델과 25개 이상의 클라우드 모델에 보냅니다."
          ]
        },
        "whenNotToUse": {
          "id": "when-not-to-use",
          "title": "로컬 LLM을 사용하지 말아야 할 때",
          "content": [
            "다음 경우에는 로컬 LLM이 적합하지 않습니다.",
            "",
            "**복잡한 다단계 추론:** 소형 모델은 중간에 흐름을 놓치기 쉽습니다.",
            "",
            "**최신 정보:** 검색 도구가 없으면 최근 사건을 알 수 없습니다.",
            "",
            "**법률·의료 판단:** 오류 비용이 크며 모든 모델 출력은 전문가 검토가 필요합니다.",
            "",
            "**가용성을 약속하는 공개 서비스:** 서버를 직접 운영하고 감시해야 합니다.",
            "",
            "**급한 대량 작업:** 컴퓨터 한 대로는 몇 시간이 걸릴 수 있습니다."
          ]
        },
        "bestChoice": {
          "id": "best-choice",
          "title": "사용 사례별 추천 구성",
          "content": [
            "- **개인정보 보호:** 로컬(메모리에 맞는 모델을 Ollama로)",
            "- **가장 어려운 추론과 코딩:** 클라우드 주력 모델",
            "- **저렴한 간단 요청:** 사용량에 따라 소형 클라우드 모델 또는 로컬",
            "- **꾸준한 대량 사용:** 적합한 장비가 있으면 로컬",
            "- **결정이 어려울 때:** [PromptQuorum](/ko)으로 자신의 프롬프트 비교"
          ]
        },
        "quickFacts": {
          "id": "quick-facts",
          "title": "빠른 비교: 로컬 vs 클라우드",
          "columns": [
            "항목",
            "로컬 LLM(CPU)",
            "로컬 LLM(GPU)",
            "클라우드 API"
          ],
          "rows": [
            {
              "항목": "속도(추정)",
              "로컬 LLM(CPU)": "초당 10–25토큰",
              "로컬 LLM(GPU)": "초당 50–160토큰",
              "클라우드 API": "초당 80–150토큰"
            },
            {
              "항목": "모델 크기",
              "로컬 LLM(CPU)": "소형 모델",
              "로컬 LLM(GPU)": "VRAM에 제한",
              "클라우드 API": "업체의 대형 모델"
            },
            {
              "항목": "메모리",
              "로컬 LLM(CPU)": "RAM 8–16 GB",
              "로컬 LLM(GPU)": "VRAM 8–24 GB",
              "클라우드 API": "내 장비 불필요"
            },
            {
              "항목": "설치(추정)",
              "로컬 LLM(CPU)": "10–40분",
              "로컬 LLM(GPU)": "10–60분",
              "클라우드 API": "약 5분"
            },
            {
              "항목": "기본 컨텍스트",
              "로컬 LLM(CPU)": "Ollama 4k",
              "로컬 LLM(GPU)": "Ollama 4k–32k",
              "클라우드 API": "주력 모델 약 100만"
            },
            {
              "항목": "비용",
              "로컬 LLM(CPU)": "전기와 기존 PC",
              "로컬 LLM(GPU)": "장비 $800–2,000 이상",
              "클라우드 API": "$5–50/월(가벼운 사용)"
            },
            {
              "항목": "실시간 웹",
              "로컬 LLM(CPU)": "도구 필요",
              "로컬 LLM(GPU)": "도구 필요",
              "클라우드 API": "기본 제공 많음"
            }
          ]
        },
        "faqSection": {
          "id": "faq",
          "title": "로컬 LLM 한계에 관한 자주 묻는 질문",
          "faqs": [
            {
              "q": "로컬 LLM과 클라우드 API 중 무엇을 써야 합니까?",
              "a": "입력을 내 컴퓨터에 두려면 로컬, 최고 품질이나 최신 정보가 필요하면 클라우드입니다. 확신이 없으면 PromptQuorum으로 하나의 프롬프트를 로컬 Ollama와 25개 이상의 클라우드 모델에 보내 비교하십시오."
            },
            {
              "q": "로컬 LLM이 클라우드 API보다 빠릅니까?",
              "a": "일반 하드웨어에서는 대개 그렇지 않습니다. 추정치로 7B 모델은 CPU에서 초당 10–25토큰, 클라우드는 80–150토큰입니다. RTX 4090(중고 약 $2,575–3,010) 같은 빠른 GPU는 소형 모델에서 비슷해질 수 있습니다."
            },
            {
              "q": "로컬 LLM이 API 요금보다 저렴합니까?",
              "a": "사용량에 따라 다릅니다. 장비 가격(보통 $800–2,000)을 월 API 요금에서 전기료를 뺀 금액으로 나누면 회수 개월 수가 나옵니다. 월 $5–50 수준이면 클라우드가 저렴한 경우가 많습니다."
            },
            {
              "q": "언제 로컬 LLM을 써야 합니까?",
              "a": "데이터를 기기에 두어야 하고, 오프라인이며, 일상 작업이고, 메모리가 충분할 때입니다. 어려운 추론, 최신 정보, 매우 긴 문서, 약한 하드웨어에는 클라우드가 적합합니다."
            },
            {
              "q": "로컬 LLM의 주요 한계는 무엇입니까?",
              "a": "여섯 가지입니다. 약한 추론, 일반 하드웨어의 느린 속도, 대형 모델의 메모리, 기본 실시간 데이터 없음, 설치와 유지관리, 대부분의 개인 PC에서 짧은 컨텍스트입니다."
            },
            {
              "q": "로컬 AI 모델에도 제한이 있습니까?",
              "a": "업체의 호출 제한이나 토큰 할당량은 없습니다. 다만 모델마다 라이선스가 있고(Llama는 자체 커뮤니티 라이선스와 사용 정책), 가중치에 포함된 안전 학습 때문에 요청을 거절할 수 있습니다."
            },
            {
              "q": "로컬 LLM에 토큰 제한이 있는 이유는?",
              "a": "대부분 앱의 컨텍스트 설정 때문입니다. VRAM 24 GiB 미만에서 Ollama는 4k 토큰으로 시작합니다. 슬라이더를 올리거나 OLLAMA_CONTEXT_LENGTH를 설정하십시오. 상한은 모델과 메모리가 정합니다."
            },
            {
              "q": "7B와 70B 모델은 얼마나 다릅니까?",
              "a": "큰 모델이 뚜렷하게 강하지만 메모리가 더 필요합니다. Meta는 Llama 3.1 8B와 70B를 MMLU 69.4 대 83.6, MATH 51.9 대 68.0으로 공개했습니다. Q4 70B는 약 40–48 GB, 8B는 약 8 GB가 필요합니다."
            },
            {
              "q": "로컬 LLM과 OpenAI API는 어떻게 다릅니까?",
              "a": "API는 프롬프트가 업체로 전송되고 업체가 모델을 실행해 토큰당 과금합니다. 로컬은 토큰 요금이 없고 오프라인으로 쓸 수 있지만 모델이 작고 직접 관리해야 합니다."
            },
            {
              "q": "프라이빗 LLM(자체 호스팅)이란 무엇입니까?",
              "a": "공개 API 대신 내 컴퓨터나 서버에서 모델을 실행해 데이터 흐름을 직접 통제하는 방식입니다. 팀에서 쓰려면 접근 제어, 업데이트, 모니터링, 충분한 GPU 메모리가 필요합니다."
            },
            {
              "q": "노트북에서 70B 모델을 실행할 수 있습니까?",
              "a": "대개는 어렵습니다. 70B 모델은 Q4에서 약 40~48GB가 필요하므로(추정) 16GB 노트북으로는 부족합니다. 통합 메모리 64GB 이상인 노트북은 불러올 수 있지만 속도는 칩에 따라 다릅니다. 대부분의 노트북에서는 7~8B 또는 13B 모델이 현실적입니다."
            },
            {
              "q": "어떤 로컬 LLM이 가장 좋습니까?",
              "a": "하나뿐인 최고의 모델은 없습니다. 오픈 웨이트 계열로는 Llama, Qwen, Mistral, Gemma, gpt-oss 등이 있습니다. 메모리에 맞는 크기를 골라 직접 작업으로 시험해 보십시오. [로컬 LLM 개요](/ko/local-llms/best-local-llms)도 참고하십시오."
            },
            {
              "q": "로컬 LLM을 오프라인에서 쓸 수 있습니까?",
              "a": "네. 앱과 모델을 내려받은 뒤에는 인터넷 없이 내 컴퓨터에서 추론합니다. 웹 검색, 클라우드 모델, 업데이트에는 연결이 필요합니다."
            },
            {
              "q": "로컬 LLM의 최대 컨텍스트 윈도우는 얼마입니까?",
              "a": "모델과 메모리에 따라 다릅니다. Llama 3.1은 최대 128K 토큰을 지원하지만 Ollama 기본값은 VRAM 24GiB 미만에서 4k, 24~48GiB에서 32k, 48GiB 이상에서 256k입니다. 현재 클라우드 주력 모델은 약 100만 토큰을 제공합니다."
            },
            {
              "q": "로컬 LLM에 GPU가 필요합니까?",
              "a": "아닙니다. 소형 모델은 CPU에서도 돌지만 느립니다. 7B 모델 기준 초당 약 10~25토큰입니다(추정). GPU나 Apple Silicon이 있으면 대화가 훨씬 편해집니다."
            },
            {
              "q": "로컬 LLM을 운영하는 비용은 얼마입니까?",
              "a": "소프트웨어와 많은 오픈 웨이트 모델은 라이선스 범위에서 무료로 내려받습니다. 비용은 하드웨어(흔히 $800~2,000)와 전기료입니다. 참고로 Claude 정가는 입력 100만 토큰당 $0.10~8, 출력 100만 토큰당 $0.50~40입니다."
            },
            {
              "q": "Ollama와 LM Studio 중 무엇을 써야 합니까?",
              "a": "명령줄, 스크립트, API 제공에는 Ollama가 맞습니다. 그래픽 화면을 선호하면 LM Studio가 맞으며 로컬 서버도 제공합니다. 둘 다 오픈 웨이트 모델을 실행합니다. [Ollama와 LM Studio 비교](/ko/local-llms/ollama-vs-lm-studio)를 참고하십시오."
            },
            {
              "q": "GPT 모델을 로컬에서 실행할 수 있습니까?",
              "a": "주력 GPT 모델은 안 됩니다. OpenAI가 API와 앱으로 제공합니다. 다만 OpenAI는 오픈 웨이트 gpt-oss 모델을 Apache 2.0으로 공개했으며, OpenAI에 따르면 gpt-oss-20b는 16GB 메모리에서, gpt-oss-120b는 80GB GPU 한 장에서 실행됩니다."
            },
            {
              "q": "로컬 LLM 설치에는 얼마나 걸립니까?",
              "a": "추정치로 약 10~40분입니다. Ollama나 LM Studio 설치는 몇 분이며 모델 다운로드 시간은 크기와 회선 속도에 따라 다릅니다. GPU 드라이버 문제로 더 걸릴 수 있습니다."
            },
            {
              "q": "로컬 LLM에도 개인정보 보호법이 적용됩니까?",
              "a": "네. 모델이 어디에서 실행되든 개인정보 처리에는 개인정보 보호법이 적용됩니다. 로컬 실행은 프롬프트를 모델 제공업체에 보내지 않지만, 적법한 근거와 안전 조치, 기록은 여전히 필요합니다. 개인정보 보호책임자에게 확인하십시오."
            },
            {
              "q": "로컬 LLM은 중소기업에 적합합니까?",
              "a": "데이터를 사내에 두어야 하는 초안 작성과 요약에는 적합할 수 있습니다. 하드웨어, 유지보수, 접근 통제, 결과 검토를 계획해야 합니다. 고객 대상이나 어려운 작업은 데이터 처리 계약이 있는 클라우드 서비스와 비교하십시오."
            }
          ]
        },
        "sources": {
          "id": "sources",
          "title": "출처",
          "items": [
            "[Ollama: Context length](https://docs.ollama.com/context-length) -- 컨텍스트 길이 기본값과 설정",
            "[Meta Llama 3.1 70B Instruct model card](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) -- 벤치마크, 컨텍스트 길이, 학습 마감(개발사 발표)",
            "[Anthropic: Claude models overview](https://platform.claude.com/docs/en/models/overview) -- 현재 Claude 모델, 컨텍스트, 정가",
            "[OpenAI: Models](https://developers.openai.com/api/docs/models) -- 현재 OpenAI 모델과 컨텍스트 윈도우",
            "[Llama 3.1 Community License](https://www.llama.com/llama3_1/license/) -- Llama 3.1 라이선스 조건",
            "[Apple: Mac Studio specs](https://www.apple.com/mac-studio/specs/) -- Mac Studio 메모리 구성",
            "[OpenAI: gpt-oss-20b model card](https://huggingface.co/openai/gpt-oss-20b) -- 오픈 웨이트 모델 gpt-oss의 라이선스와 메모리 요구량(개발사 발표)"
          ]
        },
        "commonMistakes": {
          "title": "로컬 LLM에 관한 흔한 실수",
          "items": [
            "**7B가 주력 클라우드 모델과 같기를 기대:** 먼저 실제 작업으로 시험하십시오.",
            "**메모리를 간과:** 다운로드 전에 [하드웨어 요구사항](/ko/local-llms/local-llm-hardware-guide)을 확인하십시오.",
            "**컨텍스트를 기본값으로 방치:** 긴 문서가 잘립니다.",
            "**유지관리를 잊음:** 업데이트와 드라이버도 비용입니다."
          ]
        },
        "relatedReading": {
          "id": "related-reading",
          "title": "관련 읽기 자료",
          "items": [
            "[로컬 LLM이 무엇이며 하드웨어에서 어떻게 실행되는지 이해하기](/ko/local-llms/what-are-local-llms) -- 핵심 개념, 아키텍처 및 클라우드 모델과의 주요 차이점",
            "[로컬 LLM vs 클라우드 API 비교: 각 방식의 사용 시기](/ko/local-llms/local-llms-vs-cloud-apis) -- 트레이드오프 분석, 비용 비교 및 결정 안내",
            "[제한된 하드웨어를 위한 입문자 친화적 최고의 로컬 LLM 모델 찾기](/ko/local-llms/best-beginner-local-llm-models) -- 모델 추천, VRAM 요구사항 및 설정 옵션",
            "[2026년 사용 가능한 최고의 로컬 LLM 탐색하기](/ko/local-llms/best-local-llms) -- 상위 모델, 벤치마크 점수 및 성능 비교"
          ]
        }
      }
    },
};
