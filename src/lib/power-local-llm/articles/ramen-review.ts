// RAMen Review: Local llama.cpp Session Memory, Plans and Privacy
// Slug: ramen-review
// Companion to: llama-cpp-explained, ollama-review, koboldcpp-review, lm-studio-review
// Sources: getramenai.com (home, how-it-works, pricing, refunds, changelog, security, privacy policy, terms, developers),
// github.com/MatthewLeibel/ramen-releases (Releases v1.0.0 to v1.4.2), github.com/MatthewLeibel/ramen-mcp, ramen-plugins, vimalnakrani08/stillwarm,
// ggml-org/llama.cpp discussion 13606; all checked 2026-12-22 — no hands-on testing.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-en.webp",
    "title": "RAMen Review: Local llama.cpp Session Memory, Plans and Privacy",
    "seoTitle": "RAMen Software Review: Local AI Memory, Pricing and API",
    "intro": "RAMen is a subscription memory suite from NEOTECH Inc. Its local part, RAMen Desktop, runs models on your computer through its own proprietary build of llama.cpp, saves every chat to disk and, the maker says, reopens it in seconds after a restart and keeps long chats fast. It runs on Apple-silicon Macs, Windows 10 and 11 and Linux, offers OpenAI-, Anthropic- and Ollama-style local APIs, and needs a Pro or Lifetime plan or the 14-day trial; the free plan covers only the online memory service. This review covers what you install, what it costs, where your data goes and which claims rest only on the maker's own measurements.",
    "metaDescription": "RAMen review: llama.cpp desktop app that saves local AI chats, plus an online memory service. Install, paid plans, free-plan limits, API, privacy.",
    "twitterDescription": "RAMen review: a local llama.cpp app that saves every chat to disk and, the maker says, speeds up long chats. The free plan excludes the desktop app. Pricing, API, privacy.",
    "audience": "People who run local models for long chats or coding agents and want to know what RAMen Desktop installs, costs and sends over the network, and which speed claims are the maker's own.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RAMen review",
    "targetKeywords": [
      "ramen ai review",
      "ramen software",
      "ramen api",
      "ramen app",
      "ramen llama.cpp",
      "local llm session memory",
      "llama.cpp kv cache save restore",
      "getramenai",
      "ramen pricing"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop is a proprietary llama.cpp build that saves each local chat to disk so it reopens in seconds, per the maker; it needs a Pro or Lifetime plan or trial, not the free plan.** The speed figures are the maker's own and untested here.",
    "quickAnswerTop": {
      "en": {
        "question": "Does RAMen run the model on my own computer?",
        "answer": "Yes for RAMen Desktop, per the maker: it starts a bundled llama.cpp server on your machine, and the privacy policy says chats stay on the computer unless you link it to RAMen Online or add your own cloud-model key. Desktop needs Pro, Lifetime or the 14-day trial; the free plan covers the online memory service only.",
        "bullets": [
          "It speaks the OpenAI, Anthropic and Ollama APIs at `http://127.0.0.1:8090/v1`, and `ramen connect` configures Cline, Continue, Aider, OpenCode and Open WebUI for you.",
          "You can bring any GGUF model, reuse models already downloaded with Ollama or LM Studio, or let `ramen start` pick one that fits your computer.",
          "The maker's speed results cover NVIDIA cards and an Apple-silicon Mac; below about 16K tokens on Macs and 21K to 42K on NVIDIA cards RAMen keeps normal attention."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "What Is RAMen?",
        "anchor": "what-is-ramen"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Get Started",
        "anchor": "getting-started"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Plans and Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen is a proprietary suite whose local part, RAMen Desktop, wraps llama.cpp to save local AI chats to disk and, the maker says, speed up long conversations; Desktop needs a Pro or Lifetime plan or the 14-day trial."
          },
          {
            "type": "plain-terms",
            "text": "You install one command, start it and point your coding agent or chat app at it; RAMen remembers each conversation, according to the maker, so you do not wait for the model to re-read it after a restart."
          }
        ],
        "items": [
          "Maintenance: the maker's changelog was last updated on 17 November 2026 and the newest RAMen Desktop build, 1.4.2, was published on 12 November 2026, so no stale-project warning applies (checked 22 December 2026).",
          "Cost: the free plan ($0) covers the online memory service only; RAMen Desktop is part of Pro ($1.99 per month or $19 per year, with a 14-day trial that takes a card) and Lifetime ($79, or $49 for the first 500 buyers).",
          "Install: a terminal one-liner on every system; there is no double-click installer and no app-store listing.",
          "Data: per the maker's privacy policy, Desktop keeps chats on your computer unless you link it to RAMen Online or a cloud model with your own key; a license check goes to the payment provider Polar at start-up."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on [getramenai.com](https://getramenai.com) (home, how-it-works, changelog, privacy policy, license agreement, refund policy), the install scripts and the GitHub release data, checked on 22 December 2026. PromptQuorum has not installed, run or benchmarked RAMen, so speed, stability and answer quality are not assessed. The founder reviewed this entry as of 6 November 2026 (version 1.0.0). Plans, prices and terms were updated afterwards and were not reviewed again by the founder."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "What Is RAMen?",
        "content": [
          "**RAMen is a memory suite from NEOTECH Inc. with two sides: an online memory service for Claude, ChatGPT and other AI apps, and RAMen Desktop, a local app that runs models through llama.cpp, the open-source engine most local-model tools run on.** This review covers Desktop, the local-AI part. Per the maker's pages it ships its own build of llama.cpp (MIT license) with two additions: it saves the model's working memory (the KV cache) for each conversation to disk and restores it when the conversation continues, and it reads only the parts of a long conversation that matter for each new word.",
          "The maker's how-it-works page notes that llama.cpp can already save a chat by hand, and that RAMen does it for every chat. Desktop is proprietary software under the license agreement, and no public source repository for it was found: the [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) repository hosts download packages and release notes only. The RAMen connector and the Claude Code plugins sit in separate repositories whose listed license is MIT.",
          "Other products use similar names; for example, AIbase lists a different [Ramen AI](https://www.aibase.com/tool/27294) toolkit for content classification. This page is about the RAMen made by NEOTECH Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**RAMen Desktop installs from the terminal with one command per system; the packages are hosted on GitHub Releases, and there is no graphical installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac (Apple silicon)",
            "How to get it": "Terminal: `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "Option": "Linux (x64, ARM64)",
            "How to get it": "Same command; NVIDIA build when `nvidia-smi` works, otherwise CPU"
          },
          {
            "Option": "Windows 10/11 (x64)",
            "How to get it": "PowerShell: `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "Option": "Manual download",
            "How to get it": "[RAMen releases on GitHub](https://github.com/MatthewLeibel/ramen-releases/releases/latest), .tar.gz or .zip with .sha256 checksums"
          },
          {
            "Option": "Phone",
            "How to get it": "No consumer app; developer kits for [Android and iPhone](https://getramenai.com/developers.html)"
          },
          {
            "Option": "Website and plans",
            "How to get it": "[getramenai.com](https://getramenai.com)"
          },
          {
            "Option": "Privacy and terms",
            "How to get it": "[RAMen privacy policy](https://getramenai.com/privacy.html); [License agreement](https://getramenai.com/terms.html); [Refund policy](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "Version reviewed: 1.4.2 (12 November 2026), checked 22 December 2026. A terminal is required: after the install, `ramen start` downloads a model if you have none and starts RAMen in the background. The installer adds `~/.ramen/bin` to your shell PATH and keeps saved chats in `~/.context-engine`; the installer's own note says `rm -rf ~/.ramen` removes the program. Piping a script into your shell runs code from the internet; read the script first."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The maker states no minimum RAM, disk or OS-version figures; its published tests ran on a Mac mini M2 Pro with 16 GB, an RTX A6000, an RTX 4090 and an NVIDIA L4.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Mac",
            "What the sources say": "Apple silicon (M1 or newer) only; the installer refuses Intel Macs"
          },
          {
            "Item": "Windows",
            "What the sources say": "Windows 10 and 11, 64-bit; CPU build, with an NVIDIA (CUDA) build when an NVIDIA GPU is detected"
          },
          {
            "Item": "Linux",
            "What the sources say": "x64 (CPU, NVIDIA, and a Vulkan preview for AMD and Intel Arc cards via `RAMEN_VULKAN=1`) and ARM64 (CPU, plus a CUDA build for DGX Spark and Jetson since 1.4.2)"
          },
          {
            "Item": "CPU-only machines",
            "What the sources say": "CPU builds exist for Windows and Linux; the published speed results cover NVIDIA cards and an Apple-silicon Mac only"
          },
          {
            "Item": "Models",
            "What the sources say": "Any GGUF model, models already downloaded with Ollama or LM Studio, or one RAMen picks and downloads; model licenses are the model makers' own"
          },
          {
            "Item": "Plan",
            "What the sources say": "Desktop needs a Pro or Lifetime license key or the 14-day trial, bought through the Polar store"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the maker's pages; PromptQuorum has not run them.**"
        ],
        "numberedItems": [
          {
            "title": "Run the installer",
            "whyItMatters": "Use the one-liner for your system; the scripts download a package and verify its SHA-256 checksum before installing."
          },
          {
            "title": "Start RAMen",
            "whyItMatters": "`ramen start` finds a model that fits your computer, downloads it from Hugging Face and runs in the background, or you point it at a GGUF file or an Ollama or LM Studio model you already have."
          },
          {
            "title": "Connect your apps",
            "whyItMatters": "`ramen connect cline` (or continue, aider, opencode, openwebui) sets up the tool; `ramen claude` and `ramen connect codex` start Claude Code and Codex on a local model; anything that speaks the OpenAI API can use the local endpoint."
          },
          {
            "title": "Start the trial or activate a plan",
            "whyItMatters": "`ramen activate YOUR-KEY` unlocks Desktop with a Pro or Lifetime key; a free key does not turn Desktop on, and the 14-day trial asks for a card at checkout."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below is the maker's description; the speed and quality figures are the maker's own measurements from November 2026, one run per setting, not independent tests.**"
        ],
        "items": [
          "**Session memory.** RAMen Desktop saves each conversation's KV cache to disk as you go and restores it when the conversation continues, even after a restart; many chats and agents share a few live GPU slots and the rest wait on disk. The maker reports reopening a 69,864-token chat with Qwen3 4B on a Mac mini M2 Pro in 3.7 seconds instead of a 12.7-minute re-read, and a 104,744-token chat on an NVIDIA L4 in 1.8 seconds instead of 220 seconds.",
          "**Selective reading.** Instead of reading the whole memory for every new word, RAMen keeps a summary of each block and reads about 8,000 tokens' worth plus the start and the latest part of the conversation. It switches on only above a length where it is faster on your machine; below about 16K tokens on Macs and 21K to 42K on NVIDIA cards it keeps normal attention. The maker reports the same answers as full attention up to 64K tokens in finding-details tests with one model.",
          "**Vendor benchmarks.** Writing speed in a long conversation rose from 8.4 to 20.4 tokens per second (RTX A6000, Qwen3 32B, 87K tokens), from 31 to 88 (RTX 4090, Qwen3 4B, 224K tokens) and from 7.4 to 22.6 (Mac mini M2 Pro, Qwen3 4B, 81K tokens); on an NVIDIA L4 with Qwen3 4B at 128K tokens the figures were 9.1 and 42.2 at 16-bit.",
          "**Big models on small memory.** In Pro, mixture-of-experts models larger than memory, such as gpt-oss 120B (63 GB) on a 16 GB Mac mini M2 Pro, run with RAMen's own expert cache; the maker measured prompt reading at 62 tokens per second against 14 and writing at 2.8 against 1.9, and says big models suit background and agent work.",
          "**Coding tools on a local model.** `ramen claude` starts Claude Code on a model on your computer and `ramen connect codex` adds a Codex profile; the release notes add that local models are much less capable than Anthropic's or OpenAI's own, so simpler tasks suit them.",
          "**Lean history.** RAMen can re-send earlier answers without formatting and older ones only when your message needs them; on 24-turn chats the maker measured 70% fewer tokens with Claude Sonnet 5.5 and 67% with Qwen3 4B. For local models it is opt-in with `ramen start --lean-history on`.",
          "**Memory across apps (preview).** `ramen online` links the computer to RAMen Memory, and `ramen sleep` has your own model write notes from your conversations; the maker calls Sleep a preview that can get things wrong and says ten chats take about 18 minutes on an M2 Pro.",
          "**Limits the maker states.** Faster long chats speed up writing, not the first read of a new long prompt; they do not stack with draft models (speculative decoding) yet; models that keep a small memory by design gain little; on a graphics card a restored chat's next words can differ slightly from a fresh read; and pointing RAMen at a stock llama-server turns selective reading off."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Plans and Pricing",
        "content": [
          "**RAMen Desktop is part of Pro and Lifetime; the Free plan ($0) covers only the online memory service, per the maker's license agreement and its 1.4.1 release notes.**"
        ],
        "columns": [
          "Plan",
          "Price",
          "What it includes"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Price": "$0",
            "What it includes": "50 notes, 3 must-know facts, 2 connected apps, 3 Endless chat saves a month; no RAMen Desktop"
          },
          {
            "Plan": "Pro",
            "Price": "$1.99 per month or $19 per year",
            "What it includes": "Everything, including RAMen Desktop on up to 3 computers; 14-day trial, card taken at checkout"
          },
          {
            "Plan": "Lifetime",
            "Price": "$79 once, $49 for the first 500 buyers",
            "What it includes": "Everything in Pro for one person; the maker's wording is 'for as long as RAMen runs'"
          },
          {
            "Plan": "RAMen Cloud AI",
            "Price": "From $9.99 per month; extra credits from $2",
            "What it includes": "Optional Claude-based AI for the Bowl planner, billed separately; not needed for Desktop"
          },
          {
            "Plan": "Business",
            "Price": "Not listed",
            "What it includes": "The 1.4.1 notes say team server mode, a key per person, comes with business licenses; no price is listed"
          }
        ],
        "note": "Prices are in US dollars, read on getramenai.com on 22 December 2026; sales tax is handled at checkout by the payment provider Polar. The maker says holders of the earlier launch offer, Pro for life, keep it. Per the license agreement, when a trial or paid plan ends its Pro parts stop, including RAMen Desktop; with a free key from the same email you keep your online memory within the free limits. The refund policy gives 14 days for monthly, yearly and Lifetime plans.",
        "callouts": [
          {
            "type": "note",
            "text": "Prices and terms are the maker's published statements as of 22 December 2026 and can change. This is not financial or legal advice; read the license agreement and refund policy before you buy."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy (effective 17 November 2026) says RAMen Desktop keeps your chats on your computer unless you link it to RAMen Online or pick a cloud model with your own key.** It lists what Desktop sends: with a license key, at start-up, the key, the store identifier and an anonymous machine label (the platform plus a short code derived from the machine, not its name) to the payment provider Polar; and, when `ramen start` downloads a model, a connection to Hugging Face, which sees your internet address and the requested file. The policy states that Desktop has no analytics, crash reporting or tracking.",
          "RAMen Online, the memory service behind the connector, the Chrome add-on and `ramen online`, runs on Cloudflare, which stores data encrypted at rest; the policy says the maker does not read, sell, share or train on what you keep. With a cloud model and your own key, your conversations go to that company under its terms; with RAMen Cloud AI, Bowl's content goes to Anthropic. The On my devices option keeps memory on your own computer. The website uses Cloudflare Web Analytics without cookies and is hosted on GitHub Pages, and purchases go through Polar, which gives the maker your name, email address, country and what you bought."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results, and PromptQuorum has not inspected network traffic. The maker's security page says a full code security review was done on 14 November 2026; that is also the maker's own statement. No public source repository for Desktop was found, so the claims cannot be checked against code. This section is not legal advice: check the privacy policy and your own obligations, for example under GDPR or company rules, before you put client data into any tool."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Coding-agent users** who run Cline, Continue, Aider or OpenCode against a local model and lose time when a long session has to be re-read after a restart.",
          "**Owners of an NVIDIA RTX or Apple-silicon machine** who work with very long conversations, where the maker reports the largest gains.",
          "**People who want one memory across Claude, ChatGPT and local models** and accept a subscription for it.",
          "**Cautious buyers** who want to try a 14-day trial before paying; the trial takes a card, and the maker says you pay nothing if you cancel before it ends."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and quality.** All benchmark numbers and the claim of identical answers come from the maker; PromptQuorum ran no tests and found no independent measurements.",
          "**Maturity.** Seven Desktop releases appeared between 6 and 12 November 2026 (1.0.0 to 1.4.2), and the release notes of 1.4.0 (9 November) and 1.4.1 (11 November) changed the free-plan scope, while prices and privacy terms also changed within six weeks of the first release, so expect further change and no long-term record on stability or support.",
          "**Source and audit.** No public source repository for Desktop and no third-party audit were found; the license agreement forbids reverse engineering except where the law allows it.",
          "**Requirements and disk use.** No minimum RAM, disk or OS versions are published, and the maker gives no figure for the size of saved chats.",
          "**License check.** The start-up license check was described in the privacy policy, but its exact traffic was not examined, and the policy does not say how long Desktop runs without a successful check."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "The open-source engine RAMen is built on; slot save and restore are manual"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source model runner with a model library and local API"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Desktop app with a built-in chat and model browser"
          },
          {
            "App": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Single-file llama.cpp fork with a built-in chat and writing interface"
          },
          {
            "App": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "Platforms": "README: Mac tested; Linux expected; Windows untested",
            "Price / license": "Free / MIT",
            "Key difference": "Python helper that automates llama-server slot save and restore; last push 7 July 2026"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is the RAMen free plan enough to run local models?",
            "a": "No. Per the maker's license agreement and its 1.4.1 release notes of 11 November 2026, RAMen Desktop is part of Pro, Lifetime and the 14-day trial, and a Free key covers only the online memory and chat-saving features in your AI apps. The Free plan includes 50 notes, 3 must-know facts, 2 connected apps and 3 Endless chat saves a month."
          },
          {
            "q": "What happens when my trial or plan ends?",
            "a": "The license agreement says the Pro parts stop when a trial or paid plan ends, including RAMen Desktop, and the 1.4.1 release notes say RAMen then asks for an active plan. A free key from the same email keeps your online memory within the free limits. PromptQuorum found no statement on what happens to chat files already saved on disk, which the installer says live in `~/.context-engine`."
          },
          {
            "q": "Does RAMen have an API?",
            "a": "Yes, a local one. RAMen Desktop serves OpenAI-, Anthropic Messages- and Ollama-style APIs from your computer, by default at `http://127.0.0.1:8090/v1`, and `ramen connect` sets up Cline, Continue, Aider, OpenCode and Open WebUI. The 1.4.1 notes add a team server mode with a key per person, which the maker says comes with RAMen business licenses."
          },
          {
            "q": "Is RAMen open source, and is it on GitHub?",
            "a": "No public source repository for RAMen Desktop was found. The [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) repository on GitHub hosts download packages and release notes only. The RAMen connector, [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp), and the Claude Code plugins, [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins), are separate repositories whose listed license is MIT; Desktop is built on llama.cpp (MIT)."
          },
          {
            "q": "Does selective reading change the answers a model gives?",
            "a": "The maker reports the same answers as full attention up to 64K tokens in its finding-details tests, with one model, and says long reasoning is not measured yet. It also notes that on a graphics card a restored chat's next words can differ slightly from a fresh read. These are the maker's tests and were not independently checked."
          },
          {
            "q": "Does RAMen work offline?",
            "a": "Once a model is on disk, RAMen Desktop runs it on your computer. Per the privacy policy (effective 17 November 2026) it sends data for the license check at start-up with a key and for model downloads from Hugging Face, plus optional links: RAMen Online, a cloud model with your own key, or an app such as Claude Desktop that reads answers through `ramen mcp`. The policy says nothing else is sent (it also states that Desktop has no analytics, crash reporting or tracking); PromptQuorum did not test that. It does not say how long Desktop runs without a successful license check, so test your offline use before relying on it."
          },
          {
            "q": "How much disk space do saved chats need?",
            "a": "The maker publishes no figure. A saved chat holds the model's working memory (the KV cache), which grows with chat length and model size. As a scale only, the README of the open-source tool stillwarm estimates about 4.3 GB for a 32K-token session with an 8B model; RAMen's own files may differ. Saved chats sit in `~/.context-engine`."
          },
          {
            "q": "Can I save and restore chats without RAMen?",
            "a": "Yes, by hand. llama.cpp's llama-server can save and restore a slot's KV cache with `--slot-save-path` and its slots API, as a [community tutorial](https://github.com/ggml-org/llama.cpp/discussions/13606) shows, and stillwarm automates this for llama-server only; its README says Ollama and LM Studio lack the slot endpoints. RAMen's claim is to do it for every chat automatically."
          },
          {
            "q": "Is RAMen the same as Ramen AI?",
            "a": "No. Other products use similar names; for example, AIbase lists a different [Ramen AI](https://www.aibase.com/tool/27294) toolkit for LLM content classification. This page covers RAMen from NEOTECH Inc. at [getramenai.com](https://getramenai.com), the memory suite with the llama.cpp-based Desktop app."
          },
          {
            "q": "Is RAMen made by the llama.cpp team?",
            "a": "No. NEOTECH Inc. makes RAMen and says RAMen Desktop is built on llama.cpp, whose MIT license ships with it; the llama.cpp project itself is a separate open-source project."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RAMen Desktop is a proprietary layer on llama.cpp that saves chats to disk and, by the maker's measurements, resumes agent sessions in seconds and speeds up very long conversations on NVIDIA and Apple-silicon machines. It is part of a subscription: the free plan does not include it, and Pro costs $1.99 per month after a 14-day trial that takes a card. Against that, it has no public source repository for Desktop, its plans and terms changed repeatedly after the first release (release notes 1.4.0 on 9 November and 1.4.1 on 11 November 2026), paid use contacts a license server at start-up, and every performance figure is the maker's own. It suits people who run long local chats or coding agents and accept a subscription after a trial; anyone who needs audited privacy, verified speed claims or a free local tool should compare llama.cpp slot saving, Ollama and KoboldCpp first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[RAMen website and plans](https://getramenai.com) — plans, platforms and FAQ, checked 22 December 2026.",
          "[How RAMen works](https://getramenai.com/how-it-works.html) — Desktop session memory, selective reading, vendor benchmarks and limits, checked 22 December 2026.",
          "[RAMen changelog](https://getramenai.com/changelog.html) — newest entry 17 November 2026, checked 22 December 2026.",
          "[RAMen privacy policy](https://getramenai.com/privacy.html) — data sent and kept, effective 17 November 2026, checked 22 December 2026.",
          "[RAMen license agreement](https://getramenai.com/terms.html) — plans, Free-plan limits and what stops when a plan ends, checked 22 December 2026.",
          "[RAMen refund policy](https://getramenai.com/refunds.html) — refund periods, checked 22 December 2026.",
          "[RAMen security page](https://getramenai.com/security.html) — the maker's security review statement, updated 14 November 2026, checked 22 December 2026.",
          "[RAMen releases on GitHub](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2, published 12 November 2026, with the 1.1.0 to 1.4.1 release notes, checked 22 December 2026.",
          "[llama.cpp slot save and restore tutorial](https://github.com/ggml-org/llama.cpp/discussions/13606) — manual KV-cache reuse with llama-server, checked 22 December 2026.",
          "[stillwarm on GitHub](https://github.com/vimalnakrani08/stillwarm) — MIT-licensed helper for llama-server slot saving, last push 7 July 2026, checked 22 December 2026.",
          "[AIbase: Ramen AI](https://www.aibase.com/tool/27294) — a different product with a similar name, checked 22 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the open-source engine underneath RAMen.",
          "[Ollama Review](/power-local-llm/ollama-review) — an open-source local model runner with a local API.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app for running local models with a chat interface.",
          "[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a single-file llama.cpp fork with a chat interface.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "RAMen Review: Local llama.cpp Session Memory, Plans and Privacy",
      "description": "RAMen review: a proprietary llama.cpp desktop app from NEOTECH Inc. that saves local AI chats to disk and, per the maker, speeds up long conversations, plus an online memory service. Plans, API, privacy and what is untested.",
      "url": "https://www.promptquorum.com/power-local-llm/ramen-review",
      "inLanguage": "en",
      "datePublished": "2026-11-06",
      "dateModified": "2026-12-22",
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
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Local-LLM users evaluating a session-memory and long-chat speedup layer for llama.cpp"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "RAMen"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "KV cache"
        },
        {
          "@type": "Thing",
          "name": "Local LLM inference"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ramen-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "RAMen Review",
          "item": "https://www.promptquorum.com/power-local-llm/ramen-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-de.webp",
    "title": "RAMen im Test: lokaler llama.cpp-Sitzungsspeicher, Tarife und Datenschutz",
    "seoTitle": "RAMen im Test: lokales KI-Gedächtnis, Preise und API",
    "intro": "RAMen ist eine Gedächtnis-Suite auf Abo-Basis von NEOTECH Inc. Der lokale Teil, RAMen Desktop, führt Modelle über einen eigenen, proprietären llama.cpp-Build auf Ihrem Rechner aus, speichert jeden Chat auf der Festplatte und stellt ihn laut Hersteller nach einem Neustart in Sekunden wieder bereit und hält lange Chats schnell. Die Software läuft auf Macs mit Apple Silicon, unter Windows 10 und 11 sowie unter Linux, bietet lokale APIs im Stil von OpenAI, Anthropic und Ollama und erfordert einen Pro- oder Lifetime-Tarif oder die 14-tägige Testphase; der kostenlose Tarif deckt nur den Online-Gedächtnisdienst ab. Dieser Test behandelt, was Sie installieren, was es kostet, wohin Ihre Daten gehen und welche Angaben allein auf den eigenen Messungen des Herstellers beruhen.",
    "metaDescription": "RAMen im Test: llama.cpp-Desktop-App, die lokale KI-Chats speichert, plus Online-Gedächtnisdienst. Bezahltarife, Free-Grenzen, API, Datenschutz.",
    "twitterDescription": "RAMen im Test: lokale llama.cpp-App, die jeden Chat auf der Festplatte speichert und laut Hersteller lange Chats beschleunigt. Der Free-Tarif schließt die Desktop-App aus. Preise, API, Datenschutz.",
    "audience": "Menschen, die lokale Modelle für lange Chats oder Coding-Agenten nutzen und wissen möchten, was RAMen Desktop installiert, kostet und über das Netz sendet und welche Geschwindigkeitsangaben vom Hersteller stammen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RAMen Test",
    "targetKeywords": [
      "ramen ki test",
      "ramen software",
      "ramen api",
      "ramen app",
      "ramen llama.cpp",
      "lokales llm sitzungsgedächtnis",
      "llama.cpp kv cache speichern wiederherstellen",
      "getramenai",
      "ramen preise"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop ist ein proprietärer llama.cpp-Build, der laut Hersteller jeden lokalen Chat auf der Festplatte speichert, damit er in Sekunden wieder offen ist; er erfordert einen Pro- oder Lifetime-Tarif oder die Testphase, nicht den Free-Tarif.** Die Tempoangaben stammen vom Hersteller und wurden hier nicht getestet.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt RAMen das Modell auf meinem eigenen Rechner aus?",
        "answer": "Ja für RAMen Desktop, laut Hersteller: Es startet einen mitgelieferten llama.cpp-Server auf Ihrem Gerät, und laut Datenschutzerklärung bleiben Chats auf dem Rechner, solange Sie ihn nicht mit RAMen Online verknüpfen oder einen eigenen Cloud-Modell-Schlüssel hinterlegen. Desktop erfordert Pro, Lifetime oder die 14-tägige Testphase; der Free-Tarif umfasst nur den Online-Gedächtnisdienst.",
        "bullets": [
          "Es spricht die APIs von OpenAI, Anthropic und Ollama unter `http://127.0.0.1:8090/v1`, und `ramen connect` richtet Cline, Continue, Aider, OpenCode und Open WebUI für Sie ein.",
          "Sie können ein beliebiges GGUF-Modell verwenden, bereits mit Ollama oder LM Studio geladene Modelle weiternutzen oder `ramen start` ein passendes Modell für Ihren Rechner wählen lassen.",
          "Die Messungen des Herstellers betreffen NVIDIA-Karten und einen Mac mit Apple Silicon; unterhalb von etwa 16K Token auf Macs und 21K bis 42K auf NVIDIA-Karten bleibt RAMen bei normaler Attention."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Was ist RAMen?",
        "anchor": "what-is-ramen"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "So gelingt der Einstieg",
        "anchor": "getting-started"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Tarife und Preise",
        "anchor": "pricing"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich RAMen eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen ist eine proprietäre Suite, deren lokaler Teil RAMen Desktop llama.cpp umhüllt, um lokale KI-Chats auf der Festplatte zu speichern und laut Hersteller lange Gespräche zu beschleunigen; Desktop erfordert einen Pro- oder Lifetime-Tarif oder die 14-tägige Testphase."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren per Einzeiler, starten die Software und richten Ihren Coding-Agenten oder Ihre Chat-App darauf aus; RAMen merkt sich laut Hersteller jedes Gespräch, sodass das Modell es nach einem Neustart nicht neu einlesen muss."
          }
        ],
        "items": [
          "Pflege: Das Änderungsprotokoll des Herstellers wurde zuletzt am 17. November 2026 aktualisiert, und der neueste RAMen-Desktop-Build, 1.4.2, erschien am 12. November 2026; eine Warnung vor einem veralteten Projekt entfällt daher (geprüft am 22. Dezember 2026).",
          "Kosten: Der kostenlose Tarif (0 $) deckt nur den Online-Gedächtnisdienst ab; RAMen Desktop gehört zu Pro (1,99 $ pro Monat oder 19 $ pro Jahr, mit 14-tägiger Testphase, für die eine Karte nötig ist) und zu Lifetime (79 $, für die ersten 500 Käufer 49 $).",
          "Installation: ein Terminal-Einzeiler auf jedem System; es gibt weder einen Doppelklick-Installer noch einen App-Store-Eintrag.",
          "Daten: Laut Datenschutzerklärung des Herstellers behält Desktop Chats auf Ihrem Rechner, solange Sie ihn nicht mit RAMen Online oder einem Cloud-Modell mit eigenem Schlüssel verknüpfen; beim Start geht eine Lizenzprüfung an den Zahlungsanbieter Polar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test stützt sich auf [getramenai.com](https://getramenai.com) (Startseite, How-it-works, Änderungsprotokoll, Datenschutzerklärung, Lizenzvereinbarung, Erstattungsrichtlinie), die Installationsskripte und die GitHub-Release-Daten, geprüft am 22. Dezember 2026. PromptQuorum hat RAMen weder installiert noch ausgeführt oder gemessen; Geschwindigkeit, Stabilität und Antwortqualität werden daher nicht bewertet. Der Gründer hat diesen Eintrag zum Stand 6. November 2026 (Version 1.0.0) geprüft. Tarife, Preise und Bedingungen wurden danach aktualisiert und nicht erneut vom Gründer geprüft."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "Was ist RAMen?",
        "content": [
          "**RAMen ist eine Gedächtnis-Suite von NEOTECH Inc. mit zwei Seiten: einem Online-Gedächtnisdienst für Claude, ChatGPT und andere KI-Apps und RAMen Desktop, einer lokalen App, die Modelle über llama.cpp ausführt, die Open-Source-Engine, auf der die meisten Tools für lokale Modelle laufen.** Dieser Test behandelt Desktop, den Teil für lokale KI. Laut den Seiten des Herstellers liefert er einen eigenen llama.cpp-Build (MIT-Lizenz) mit zwei Ergänzungen: Er speichert das Arbeitsgedächtnis des Modells (den KV-Cache) jedes Gesprächs auf der Festplatte und stellt es wieder her, wenn das Gespräch weitergeht, und er liest für jedes neue Wort nur die Teile eines langen Gesprächs, die dafür wichtig sind.",
          "Die How-it-works-Seite des Herstellers merkt an, dass llama.cpp einen Chat bereits von Hand speichern kann und dass RAMen dies für jeden Chat übernimmt. Desktop ist proprietäre Software unter der Lizenzvereinbarung; ein öffentliches Quellcode-Repository dafür wurde nicht gefunden: Das Repository [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) enthält nur Download-Pakete und Release-Hinweise. Der RAMen-Connector und die Claude-Code-Plugins liegen in getrennten Repositories, deren angegebene Lizenz MIT ist.",
          "Andere Produkte tragen ähnliche Namen; so listet AIbase ein anderes Toolkit namens [Ramen AI](https://www.aibase.com/tool/27294) zur Inhaltsklassifizierung. Diese Seite behandelt das RAMen von NEOTECH Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**RAMen Desktop wird im Terminal mit einem Befehl pro System installiert; die Pakete liegen auf GitHub Releases, und es gibt keinen grafischen Installer.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "Bezug": "Terminal: `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "Option": "Linux (x64, ARM64)",
            "Bezug": "Gleicher Befehl; NVIDIA-Build, wenn `nvidia-smi` funktioniert, sonst CPU"
          },
          {
            "Option": "Windows 10/11 (x64)",
            "Bezug": "PowerShell: `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "Option": "Manueller Download",
            "Bezug": "[RAMen-Releases auf GitHub](https://github.com/MatthewLeibel/ramen-releases/releases/latest), .tar.gz oder .zip mit .sha256-Prüfsummen"
          },
          {
            "Option": "Smartphone",
            "Bezug": "Keine Endnutzer-App; Entwickler-Kits für [Android und iPhone](https://getramenai.com/developers.html)"
          },
          {
            "Option": "Website und Tarife",
            "Bezug": "[getramenai.com](https://getramenai.com)"
          },
          {
            "Option": "Datenschutz und Bedingungen",
            "Bezug": "[RAMen-Datenschutzerklärung](https://getramenai.com/privacy.html); [Lizenzvereinbarung](https://getramenai.com/terms.html); [Erstattungsrichtlinie](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "Geprüfte Version: 1.4.2 (12. November 2026), geprüft am 22. Dezember 2026. Ein Terminal ist erforderlich: Nach der Installation lädt `ramen start` ein Modell herunter, falls Sie keines haben, und startet RAMen im Hintergrund. Das Installationsskript fügt `~/.ramen/bin` zum PATH Ihrer Shell hinzu und legt gespeicherte Chats in `~/.context-engine` ab; laut Hinweis des Installers entfernt `rm -rf ~/.ramen` das Programm. Wer ein Skript direkt in die Shell leitet, führt Code aus dem Internet aus; lesen Sie es vorher."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Der Hersteller nennt keine Mindestwerte für RAM, Festplatte oder Betriebssystemversion; seine veröffentlichten Tests liefen auf einem Mac mini M2 Pro mit 16 GB, einer RTX A6000, einer RTX 4090 und einer NVIDIA L4.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Mac",
            "Was die Quellen sagen": "Nur Apple Silicon (M1 oder neuer); der Installer lehnt Intel-Macs ab"
          },
          {
            "Punkt": "Windows",
            "Was die Quellen sagen": "Windows 10 und 11, 64 Bit; CPU-Build, mit NVIDIA-Build (CUDA), wenn eine NVIDIA-GPU erkannt wird"
          },
          {
            "Punkt": "Linux",
            "Was die Quellen sagen": "x64 (CPU, NVIDIA und eine Vulkan-Vorschau für AMD- und Intel-Arc-Karten über `RAMEN_VULKAN=1`) und ARM64 (CPU, plus seit 1.4.2 ein CUDA-Build für DGX Spark und Jetson)"
          },
          {
            "Punkt": "Rechner nur mit CPU",
            "Was die Quellen sagen": "CPU-Builds gibt es für Windows und Linux; die veröffentlichten Tempoergebnisse betreffen nur NVIDIA-Karten und einen Mac mit Apple Silicon"
          },
          {
            "Punkt": "Modelle",
            "Was die Quellen sagen": "Jedes GGUF-Modell, bereits mit Ollama oder LM Studio geladene Modelle oder ein von RAMen gewähltes und heruntergeladenes; die Modelllizenzen stammen von den Modellherstellern"
          },
          {
            "Punkt": "Tarif",
            "Was die Quellen sagen": "Desktop erfordert einen Pro- oder Lifetime-Lizenzschlüssel oder die 14-tägige Testphase, erhältlich über den Polar-Shop"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen den Seiten des Herstellers; PromptQuorum hat sie nicht ausgeführt.**"
        ],
        "numberedItems": [
          {
            "title": "Installer ausführen",
            "whyItMatters": "Nutzen Sie den Einzeiler für Ihr System; die Skripte laden ein Paket herunter und prüfen vor der Installation dessen SHA-256-Prüfsumme."
          },
          {
            "title": "RAMen starten",
            "whyItMatters": "`ramen start` sucht ein Modell, das zu Ihrem Rechner passt, lädt es von Hugging Face herunter und läuft im Hintergrund; alternativ verweisen Sie auf eine GGUF-Datei oder ein bereits vorhandenes Ollama- oder LM-Studio-Modell."
          },
          {
            "title": "Apps verbinden",
            "whyItMatters": "`ramen connect cline` (oder continue, aider, opencode, openwebui) richtet das Werkzeug ein; `ramen claude` und `ramen connect codex` starten Claude Code und Codex mit einem lokalen Modell; alles, was die OpenAI-API spricht, kann den lokalen Endpunkt nutzen."
          },
          {
            "title": "Testphase starten oder Tarif aktivieren",
            "whyItMatters": "`ramen activate YOUR-KEY` schaltet Desktop mit einem Pro- oder Lifetime-Schlüssel frei; ein kostenloser Schlüssel aktiviert Desktop nicht, und die 14-tägige Testphase verlangt beim Checkout eine Karte."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alles Folgende ist die Beschreibung des Herstellers; die Angaben zu Tempo und Qualität sind dessen eigene Messungen vom November 2026, ein Durchlauf pro Einstellung, keine unabhängigen Tests.**"
        ],
        "items": [
          "**Sitzungsgedächtnis.** RAMen Desktop speichert den KV-Cache jedes Gesprächs laufend auf der Festplatte und stellt ihn wieder her, wenn das Gespräch weitergeht, auch nach einem Neustart; viele Chats und Agenten teilen sich wenige aktive GPU-Slots, der Rest wartet auf der Festplatte. Der Hersteller berichtet, einen Chat mit 69.864 Token habe sich mit Qwen3 4B auf einem Mac mini M2 Pro in 3,7 Sekunden statt nach 12,7 Minuten erneutem Einlesen wieder öffnen lassen, und einen Chat mit 104.744 Token auf einer NVIDIA L4 in 1,8 Sekunden statt 220 Sekunden.",
          "**Selektives Lesen.** Statt für jedes neue Wort das gesamte Gedächtnis zu lesen, führt RAMen eine Zusammenfassung jedes Blocks und liest etwa 8.000 Token an Inhalt plus den Anfang und den jüngsten Teil des Gesprächs. Es schaltet sich erst ab einer Länge ein, ab der es auf Ihrem Rechner schneller ist; unterhalb von etwa 16K Token auf Macs und 21K bis 42K auf NVIDIA-Karten bleibt es bei normaler Attention. Der Hersteller berichtet, in Tests zum Auffinden von Details mit einem Modell seien die Antworten bis 64K Token mit denen bei voller Attention identisch gewesen.",
          "**Hersteller-Benchmarks.** Die Schreibgeschwindigkeit in einem langen Gespräch stieg von 8,4 auf 20,4 Token pro Sekunde (RTX A6000, Qwen3 32B, 87K Token), von 31 auf 88 (RTX 4090, Qwen3 4B, 224K Token) und von 7,4 auf 22,6 (Mac mini M2 Pro, Qwen3 4B, 81K Token); auf einer NVIDIA L4 mit Qwen3 4B bei 128K Token lagen die Werte bei 9,1 und 42,2 mit 16 Bit.",
          "**Große Modelle bei wenig Speicher.** In Pro laufen Mixture-of-Experts-Modelle, die größer als der Speicher sind, etwa gpt-oss 120B (63 GB) auf einem 16-GB-Mac-mini-M2-Pro, mit RAMens eigenem Experten-Cache; der Hersteller maß beim Einlesen des Prompts 62 Token pro Sekunde gegenüber 14 und beim Schreiben 2,8 gegenüber 1,9 und sagt, große Modelle eigneten sich für Hintergrund- und Agentenarbeit.",
          "**Coding-Werkzeuge mit lokalem Modell.** `ramen claude` startet Claude Code mit einem Modell auf Ihrem Rechner, und `ramen connect codex` ergänzt ein Codex-Profil; die Release-Hinweise merken an, dass lokale Modelle deutlich weniger leistungsfähig sind als die von Anthropic oder OpenAI selbst, weshalb sich einfachere Aufgaben anbieten.",
          "**Schlanker Verlauf.** RAMen kann frühere Antworten ohne Formatierung erneut senden und ältere nur, wenn Ihre Nachricht sie braucht; bei Chats mit 24 Runden maß der Hersteller 70 % weniger Token mit Claude Sonnet 5.5 und 67 % mit Qwen3 4B. Bei lokalen Modellen ist es optional mit `ramen start --lean-history on`.",
          "**Gedächtnis über Apps hinweg (Vorschau).** `ramen online` verknüpft den Rechner mit RAMen Memory, und `ramen sleep` lässt Ihr eigenes Modell Notizen aus Ihren Gesprächen schreiben; der Hersteller nennt Sleep eine Vorschau, die Fehler machen kann, und gibt für zehn Chats etwa 18 Minuten auf einem M2 Pro an.",
          "**Grenzen, die der Hersteller nennt.** Schnellere lange Chats beschleunigen das Schreiben, nicht das erste Einlesen eines neuen langen Prompts; sie lassen sich noch nicht mit Entwurfsmodellen (Speculative Decoding) kombinieren; Modelle, die von Haus aus einen kleinen Speicher haben, profitieren kaum; auf einer Grafikkarte können die nächsten Wörter eines wiederhergestellten Chats leicht von einem frischen Einlesen abweichen; und wer RAMen auf einen normalen llama-server richtet, schaltet das selektive Lesen ab."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Tarife und Preise",
        "content": [
          "**RAMen Desktop gehört zu Pro und Lifetime; der Free-Tarif (0 $) deckt laut Lizenzvereinbarung des Herstellers und seinen Release-Hinweisen zu 1.4.1 nur den Online-Gedächtnisdienst ab.**"
        ],
        "columns": [
          "Tarif",
          "Preis",
          "Was enthalten ist"
        ],
        "rows": [
          {
            "Tarif": "Free",
            "Preis": "0 $",
            "Was enthalten ist": "50 Notizen, 3 Must-know-Fakten, 2 verbundene Apps, 3 Endless-Chat-Sicherungen pro Monat; kein RAMen Desktop"
          },
          {
            "Tarif": "Pro",
            "Preis": "1,99 $ pro Monat oder 19 $ pro Jahr",
            "Was enthalten ist": "Alles, einschließlich RAMen Desktop auf bis zu 3 Rechnern; 14-tägige Testphase, Karte wird beim Checkout verlangt"
          },
          {
            "Tarif": "Lifetime",
            "Preis": "79 $ einmalig, 49 $ für die ersten 500 Käufer",
            "Was enthalten ist": "Alles aus Pro für eine Person; Wortlaut des Herstellers: „for as long as RAMen runs“ (englisch, sinngemäß: solange RAMen läuft)"
          },
          {
            "Tarif": "RAMen Cloud AI",
            "Preis": "Ab 9,99 $ pro Monat; zusätzliche Credits ab 2 $",
            "Was enthalten ist": "Optionale Claude-basierte KI für den Bowl-Planer, gesondert abgerechnet; für Desktop nicht nötig"
          },
          {
            "Tarif": "Business",
            "Preis": "Nicht aufgeführt",
            "Was enthalten ist": "Laut Hinweisen zu 1.4.1 gehört der Team-Servermodus (ein Schlüssel pro Person) zu Business-Lizenzen; ein Preis ist nicht aufgeführt"
          }
        ],
        "note": "Die Preise gelten in US-Dollar und wurden am 22. Dezember 2026 auf getramenai.com gelesen; die Umsatzsteuer berechnet der Zahlungsanbieter Polar beim Checkout. Laut Hersteller behalten Inhaber des früheren Startangebots Pro for life dieses. Laut Lizenzvereinbarung enden mit Ablauf einer Testphase oder eines bezahlten Tarifs dessen Pro-Teile, einschließlich RAMen Desktop; mit einem kostenlosen Schlüssel von derselben E-Mail-Adresse behalten Sie Ihr Online-Gedächtnis im Rahmen der Free-Grenzen. Die Erstattungsrichtlinie sieht für Monats-, Jahres- und Lifetime-Tarife 14 Tage vor.",
        "callouts": [
          {
            "type": "note",
            "text": "Preise und Bedingungen sind die veröffentlichten Angaben des Herstellers, Stand 22. Dezember 2026, und können sich ändern. Dies ist keine Finanz- oder Rechtsberatung; lesen Sie vor dem Kauf die Lizenzvereinbarung und die Erstattungsrichtlinie."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung (gültig ab 17. November 2026) behält RAMen Desktop Ihre Chats auf Ihrem Rechner, solange Sie es nicht mit RAMen Online verknüpfen oder ein Cloud-Modell mit eigenem Schlüssel wählen.** Sie nennt, was Desktop sendet: mit Lizenzschlüssel beim Start den Schlüssel, die Shop-Kennung und eine anonyme Maschinenbezeichnung (die Plattform plus ein kurzer, aus dem Rechner abgeleiteter Code, nicht sein Name) an den Zahlungsanbieter Polar; und, wenn `ramen start` ein Modell herunterlädt, eine Verbindung zu Hugging Face, das Ihre Internetadresse und die angeforderte Datei sieht. Laut Erklärung hat Desktop keine Analyse-, Absturzberichts- oder Tracking-Funktion.",
          "RAMen Online, der Gedächtnisdienst hinter dem Connector, dem Chrome-Add-on und `ramen online`, läuft bei Cloudflare, das Daten im Ruhezustand verschlüsselt speichert; laut Erklärung liest, verkauft, teilt und trainiert der Hersteller nicht mit dem, was Sie dort ablegen. Mit einem Cloud-Modell und eigenem Schlüssel gehen Ihre Gespräche zu den Bedingungen dieses Unternehmens an dieses; mit RAMen Cloud AI gehen Inhalte aus Bowl an Anthropic. Die Option On my devices behält das Gedächtnis auf Ihrem eigenen Rechner. Die Website nutzt Cloudflare Web Analytics ohne Cookies und wird auf GitHub Pages gehostet; Käufe laufen über Polar, das dem Hersteller Ihren Namen, Ihre E-Mail-Adresse, Ihr Land und das Gekaufte übermittelt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers, keine Prüfergebnisse, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Sicherheitsseite des Herstellers nennt eine vollständige Code-Sicherheitsprüfung am 14. November 2026; auch das ist eine Angabe des Herstellers. Für Desktop wurde kein öffentliches Quellcode-Repository gefunden, die Angaben lassen sich daher nicht am Code überprüfen. Dieser Abschnitt ist keine Rechtsberatung: Prüfen Sie die Datenschutzerklärung und Ihre eigenen Pflichten, etwa nach DSGVO oder internen Regeln, bevor Sie Kundendaten in ein Werkzeug geben."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich RAMen eignet",
        "items": [
          "**Nutzer von Coding-Agenten**, die Cline, Continue, Aider oder OpenCode mit einem lokalen Modell betreiben und Zeit verlieren, wenn eine lange Sitzung nach einem Neustart neu eingelesen werden muss.",
          "**Besitzer eines NVIDIA-RTX- oder Apple-Silicon-Rechners**, die mit sehr langen Gesprächen arbeiten, wo der Hersteller die größten Gewinne angibt.",
          "**Menschen, die ein Gedächtnis über Claude, ChatGPT und lokale Modelle hinweg wollen** und dafür ein Abonnement akzeptieren.",
          "**Vorsichtige Käufer**, die vor dem Bezahlen die 14-tägige Testphase ausprobieren möchten; die Testphase verlangt eine Karte, und laut Hersteller zahlen Sie nichts, wenn Sie vor ihrem Ende kündigen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Geschwindigkeit und Qualität.** Alle Benchmark-Zahlen und die Aussage identischer Antworten stammen vom Hersteller; PromptQuorum führte keine Tests durch und fand keine unabhängigen Messungen.",
          "**Reife.** Zwischen dem 6. und 12. November 2026 erschienen sieben Desktop-Versionen (1.0.0 bis 1.4.2); die Versionshinweise von 1.4.0 (9. November) und 1.4.1 (11. November) änderten den Umfang des Free-Tarifs, und auch Preise und Datenschutzbedingungen änderten sich binnen sechs Wochen nach der ersten Version; rechnen Sie daher mit weiteren Änderungen und ohne langfristige Erfahrung zu Stabilität oder Support.",
          "**Quellcode und Prüfung.** Weder ein öffentliches Quellcode-Repository für Desktop noch ein unabhängiges Audit wurde gefunden; die Lizenzvereinbarung verbietet Reverse Engineering, soweit das Gesetz es nicht erlaubt.",
          "**Anforderungen und Speicherbedarf.** Mindestwerte für RAM, Festplatte oder Betriebssystemversionen werden nicht veröffentlicht, und der Hersteller nennt keinen Wert für die Größe gespeicherter Chats.",
          "**Lizenzprüfung.** Die Lizenzprüfung beim Start wird in der Datenschutzerklärung beschrieben, ihr genauer Datenverkehr wurde aber nicht untersucht, und die Erklärung sagt nicht, wie lange Desktop ohne erfolgreiche Prüfung läuft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Die Open-Source-Engine, auf der RAMen aufbaut; Slot-Speichern und -Wiederherstellen erfolgen von Hand"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Open-Source-Modell-Runner mit Modellbibliothek und lokaler API"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            "Hauptunterschied": "Desktop-App mit integriertem Chat und Modellbrowser"
          },
          {
            "App": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Einzeldatei-Fork von llama.cpp mit integrierter Chat- und Schreiboberfläche"
          },
          {
            "App": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "Plattformen": "README: Mac getestet; Linux erwartet; Windows ungetestet",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Python-Helfer, der das Speichern und Wiederherstellen von llama-server-Slots automatisiert; letzter Push am 7. Juli 2026"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App vor der Wahl auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Reicht der kostenlose RAMen-Tarif, um lokale Modelle zu betreiben?",
            "a": "Nein. Laut Lizenzvereinbarung des Herstellers und seinen Release-Hinweisen zu 1.4.1 vom 11. November 2026 gehört RAMen Desktop zu Pro, Lifetime und der 14-tägigen Testphase, und ein Free-Schlüssel deckt nur die Online-Gedächtnis- und Chat-Sicherungsfunktionen in Ihren KI-Apps ab. Der Free-Tarif umfasst 50 Notizen, 3 Must-know-Fakten, 2 verbundene Apps und 3 Endless-Chat-Sicherungen pro Monat."
          },
          {
            "q": "Was passiert, wenn meine Testphase oder mein Tarif endet?",
            "a": "Laut Lizenzvereinbarung enden die Pro-Teile, einschließlich RAMen Desktop, wenn eine Testphase oder ein bezahlter Tarif endet, und laut Release-Hinweisen zu 1.4.1 verlangt RAMen dann einen aktiven Tarif. Ein kostenloser Schlüssel von derselben E-Mail-Adresse behält Ihr Online-Gedächtnis im Rahmen der Free-Grenzen. PromptQuorum fand keine Angabe dazu, was mit bereits gespeicherten Chat-Dateien auf der Festplatte geschieht, die laut Installer in `~/.context-engine` liegen."
          },
          {
            "q": "Hat RAMen eine API?",
            "a": "Ja, eine lokale. RAMen Desktop stellt von Ihrem Rechner aus APIs im Stil von OpenAI, Anthropic Messages und Ollama bereit, standardmäßig unter `http://127.0.0.1:8090/v1`, und `ramen connect` richtet Cline, Continue, Aider, OpenCode und Open WebUI ein. Die Hinweise zu 1.4.1 ergänzen einen Team-Servermodus mit einem Schlüssel pro Person, der laut Hersteller zu RAMen-Business-Lizenzen gehört."
          },
          {
            "q": "Ist RAMen Open Source, und liegt es auf GitHub?",
            "a": "Für RAMen Desktop wurde kein öffentliches Quellcode-Repository gefunden. Das GitHub-Repository [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) enthält nur Download-Pakete und Release-Hinweise. Der RAMen-Connector, [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp), und die Claude-Code-Plugins, [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins), sind getrennte Repositories, deren angegebene Lizenz MIT ist; Desktop baut auf llama.cpp (MIT) auf."
          },
          {
            "q": "Verändert selektives Lesen die Antworten eines Modells?",
            "a": "Der Hersteller berichtet bei seinen Tests zum Auffinden von Details mit einem Modell bis 64K Token dieselben Antworten wie bei voller Attention und sagt, langes Schlussfolgern sei noch nicht gemessen. Er merkt zudem an, dass auf einer Grafikkarte die nächsten Wörter eines wiederhergestellten Chats leicht von einem frischen Einlesen abweichen können. Dies sind Tests des Herstellers und wurden nicht unabhängig überprüft."
          },
          {
            "q": "Funktioniert RAMen offline?",
            "a": "Sobald ein Modell auf der Festplatte liegt, führt RAMen Desktop es auf Ihrem Rechner aus. Laut Datenschutzerklärung (gültig seit dem 17. November 2026) sendet es Daten für die Lizenzprüfung beim Start mit Schlüssel und für Modell-Downloads von Hugging Face sowie für optionale Verknüpfungen: RAMen Online, ein Cloud-Modell mit eigenem Schlüssel oder eine App wie Claude Desktop, die Gedächtnis-Antworten über `ramen mcp` abruft. Laut Erklärung wird sonst nichts gesendet (und sie gibt an, dass Desktop weder Analyse noch Absturzberichte noch Tracking nutzt); PromptQuorum hat das nicht geprüft. Sie sagt nicht, wie lange Desktop ohne erfolgreiche Lizenzprüfung läuft; testen Sie Ihre Offline-Nutzung daher, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Wie viel Speicherplatz brauchen gespeicherte Chats?",
            "a": "Der Hersteller veröffentlicht keinen Wert. Ein gespeicherter Chat enthält das Arbeitsgedächtnis des Modells (den KV-Cache), das mit Chat-Länge und Modellgröße wächst. Als bloße Größenordnung schätzt die README des Open-Source-Werkzeugs stillwarm rund 4,3 GB für eine Sitzung mit 32K Token und einem 8B-Modell; die eigenen Dateien von RAMen können abweichen. Gespeicherte Chats liegen in `~/.context-engine`."
          },
          {
            "q": "Kann ich Chats auch ohne RAMen speichern und wiederherstellen?",
            "a": "Ja, von Hand. Der llama-server von llama.cpp kann den KV-Cache eines Slots mit `--slot-save-path` und seiner Slots-API speichern und wiederherstellen, wie ein [Community-Tutorial](https://github.com/ggml-org/llama.cpp/discussions/13606) zeigt, und stillwarm automatisiert das nur für llama-server; laut seiner README fehlen Ollama und LM Studio die Slot-Endpunkte. RAMens Anspruch ist, dies für jeden Chat automatisch zu erledigen."
          },
          {
            "q": "Ist RAMen dasselbe wie Ramen AI?",
            "a": "Nein. Andere Produkte tragen ähnliche Namen; so listet AIbase ein anderes Toolkit namens [Ramen AI](https://www.aibase.com/tool/27294) zur Klassifizierung von LLM-Inhalten. Diese Seite behandelt RAMen von NEOTECH Inc. unter [getramenai.com](https://getramenai.com), die Gedächtnis-Suite mit der auf llama.cpp basierenden Desktop-App."
          },
          {
            "q": "Stammt RAMen vom llama.cpp-Team?",
            "a": "Nein. NEOTECH Inc. stellt RAMen her und sagt, RAMen Desktop baue auf llama.cpp auf, dessen MIT-Lizenz mitgeliefert wird; das Projekt llama.cpp selbst ist ein eigenständiges Open-Source-Projekt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "RAMen Desktop ist eine proprietäre Schicht auf llama.cpp, die Chats auf der Festplatte speichert und laut den Messungen des Herstellers Agentensitzungen in Sekunden fortsetzt und sehr lange Gespräche auf NVIDIA- und Apple-Silicon-Rechnern beschleunigt. Es gehört zu einem Abonnement: Der Free-Tarif enthält es nicht, und Pro kostet 1,99 $ pro Monat nach einer 14-tägigen Testphase, die eine Karte verlangt. Dagegen stehen: kein öffentliches Quellcode-Repository für Desktop, mehrfach geänderte Tarife und Bedingungen nach der ersten Version (Versionshinweise 1.4.0 vom 9. November und 1.4.1 vom 11. November 2026), eine Verbindung zu einem Lizenzserver beim Start bei bezahlter Nutzung und ausschließlich Leistungsangaben des Herstellers. Es eignet sich für Menschen, die lange lokale Chats oder Coding-Agenten betreiben und nach einer Testphase ein Abo akzeptieren; wer geprüften Datenschutz, belegte Tempoangaben oder ein kostenloses lokales Werkzeug braucht, sollte zuerst das Slot-Speichern von llama.cpp, Ollama und KoboldCpp vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[RAMen-Website und Tarife](https://getramenai.com) — Tarife, Plattformen und FAQ, geprüft am 22. Dezember 2026.",
          "[So funktioniert RAMen](https://getramenai.com/how-it-works.html) — Sitzungsgedächtnis von Desktop, selektives Lesen, Hersteller-Benchmarks und Grenzen, geprüft am 22. Dezember 2026.",
          "[RAMen-Änderungsprotokoll](https://getramenai.com/changelog.html) — neuester Eintrag vom 17. November 2026, geprüft am 22. Dezember 2026.",
          "[RAMen-Datenschutzerklärung](https://getramenai.com/privacy.html) — gesendete und gespeicherte Daten, gültig ab 17. November 2026, geprüft am 22. Dezember 2026.",
          "[RAMen-Lizenzvereinbarung](https://getramenai.com/terms.html) — Tarife, Grenzen des Free-Tarifs und was bei Ablauf eines Tarifs endet, geprüft am 22. Dezember 2026.",
          "[RAMen-Erstattungsrichtlinie](https://getramenai.com/refunds.html) — Erstattungsfristen, geprüft am 22. Dezember 2026.",
          "[RAMen-Sicherheitsseite](https://getramenai.com/security.html) — die Angabe des Herstellers zur Sicherheitsprüfung, aktualisiert am 14. November 2026, geprüft am 22. Dezember 2026.",
          "[RAMen-Releases auf GitHub](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2, veröffentlicht am 12. November 2026, mit den Release-Hinweisen 1.1.0 bis 1.4.1, geprüft am 22. Dezember 2026.",
          "[Tutorial zum Speichern und Wiederherstellen von llama.cpp-Slots](https://github.com/ggml-org/llama.cpp/discussions/13606) — manuelle KV-Cache-Wiederverwendung mit llama-server, geprüft am 22. Dezember 2026.",
          "[stillwarm auf GitHub](https://github.com/vimalnakrani08/stillwarm) — MIT-lizenzierter Helfer für das Speichern von llama-server-Slots, letzter Push am 7. Juli 2026, geprüft am 22. Dezember 2026.",
          "[AIbase: Ramen AI](https://www.aibase.com/tool/27294) — ein anderes Produkt mit ähnlichem Namen, geprüft am 22. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die Open-Source-Engine unter RAMen.",
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — ein Open-Source-Runner für lokale Modelle mit lokaler API.",
          "[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-App zum Ausführen lokaler Modelle mit Chat-Oberfläche.",
          "[KoboldCpp-Rezension](/de/power-local-llm/koboldcpp-review) — ein Einzeldatei-Fork von llama.cpp mit Chat-Oberfläche.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-es.webp",
    "title": "Reseña de RAMen: memoria de sesión local para llama.cpp, planes y privacidad",
    "seoTitle": "Reseña de RAMen: memoria de IA local, precios y API",
    "intro": "RAMen es una suite de memoria por suscripción de NEOTECH Inc. Su parte local, RAMen Desktop, ejecuta modelos en tu ordenador con su propia compilación propietaria de llama.cpp, guarda cada chat en disco y, según el fabricante, lo reabre en segundos tras reiniciar y mantiene rápidos los chats largos. Funciona en Mac con Apple silicon, en Windows 10 y 11 y en Linux, ofrece API locales al estilo de OpenAI, Anthropic y Ollama, y requiere un plan Pro o Lifetime o la prueba de 14 días; el plan gratuito solo cubre el servicio de memoria en línea. Esta reseña explica qué instalas, cuánto cuesta, adónde van tus datos y qué afirmaciones se apoyan solo en las mediciones del propio fabricante.",
    "metaDescription": "Reseña de RAMen: app de escritorio con llama.cpp que guarda chats de IA locales. Planes de pago, límites del plan gratuito, API y privacidad.",
    "twitterDescription": "Reseña de RAMen: una app local con llama.cpp que guarda cada chat en disco y, según el fabricante, acelera los chats largos. El plan gratuito no incluye la app de escritorio. Precios, API, privacidad.",
    "audience": "Personas que ejecutan modelos locales para chats largos o agentes de programación y quieren saber qué instala RAMen Desktop, cuánto cuesta y qué envía por la red, y qué cifras de velocidad son del propio fabricante.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de RAMen",
    "targetKeywords": [
      "ramen ia reseña",
      "ramen software",
      "ramen api",
      "ramen app",
      "ramen llama.cpp",
      "memoria de sesión llm local",
      "llama.cpp kv cache guardar restaurar",
      "getramenai",
      "ramen precios"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop es una compilación propietaria de llama.cpp que, según el fabricante, guarda cada chat local en disco para reabrirlo en segundos; requiere un plan Pro o Lifetime o la prueba, no el plan gratuito.** Las cifras de velocidad son del fabricante y no se probaron aquí.",
    "quickAnswerTop": {
      "es": {
        "question": "¿RAMen ejecuta el modelo en mi propio ordenador?",
        "answer": "Sí en el caso de RAMen Desktop, según el fabricante: inicia un servidor llama.cpp incluido en tu equipo, y la política de privacidad dice que los chats permanecen en el ordenador salvo que lo vincules a RAMen Online o añadas tu propia clave de un modelo en la nube. Desktop requiere Pro, Lifetime o la prueba de 14 días; el plan gratuito cubre solo el servicio de memoria en línea.",
        "bullets": [
          "Habla las API de OpenAI, Anthropic y Ollama en `http://127.0.0.1:8090/v1`, y `ramen connect` configura Cline, Continue, Aider, OpenCode y Open WebUI por ti.",
          "Puedes usar cualquier modelo GGUF, reutilizar modelos ya descargados con Ollama o LM Studio, o dejar que `ramen start` elija uno que quepa en tu ordenador.",
          "Los resultados de velocidad del fabricante cubren tarjetas NVIDIA y un Mac con Apple silicon; por debajo de unos 16K tokens en Mac y de 21K a 42K en tarjetas NVIDIA, RAMen mantiene la atención normal."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "¿Qué es RAMen?",
        "anchor": "what-is-ramen"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo empezar",
        "anchor": "getting-started"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Planes y precios",
        "anchor": "pricing"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen es una suite propietaria cuya parte local, RAMen Desktop, envuelve llama.cpp para guardar en disco los chats de IA locales y, según el fabricante, acelerar las conversaciones largas; Desktop requiere un plan Pro o Lifetime o la prueba de 14 días."
          },
          {
            "type": "plain-terms",
            "text": "Instalas con una sola línea, lo inicias y apuntas tu agente de programación o tu app de chat hacia él; RAMen recuerda cada conversación, según el fabricante, para que el modelo no tenga que releerla tras reiniciar."
          }
        ],
        "items": [
          "Mantenimiento: el registro de cambios del fabricante se actualizó por última vez el 17 de noviembre de 2026 y la compilación más reciente de RAMen Desktop, la 1.4.2, se publicó el 12 de noviembre de 2026, por lo que no se aplica ninguna advertencia de proyecto inactivo (comprobado el 22 de diciembre de 2026).",
          "Coste: el plan gratuito ($0) cubre solo el servicio de memoria en línea; RAMen Desktop forma parte de Pro ($1.99 al mes o $19 al año, con una prueba de 14 días que pide tarjeta) y de Lifetime ($79, o $49 para los primeros 500 compradores).",
          "Instalación: una línea de comandos en el terminal en cualquier sistema; no hay instalador de doble clic ni ficha en una tienda de aplicaciones.",
          "Datos: según la política de privacidad del fabricante, Desktop guarda los chats en tu ordenador salvo que lo vincules a RAMen Online o a un modelo en la nube con tu propia clave; al iniciar se envía una comprobación de licencia al proveedor de pagos Polar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en [getramenai.com](https://getramenai.com) (inicio, how-it-works, registro de cambios, política de privacidad, acuerdo de licencia, política de reembolso), los scripts de instalación y los datos de versiones de GitHub, comprobados el 22 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido RAMen, por lo que no se evalúan la velocidad, la estabilidad ni la calidad de las respuestas. El fundador revisó esta ficha con fecha del 6 de noviembre de 2026 (versión 1.0.0). Los planes, los precios y las condiciones se actualizaron después y el fundador no los ha vuelto a revisar."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "¿Qué es RAMen?",
        "content": [
          "**RAMen es una suite de memoria de NEOTECH Inc. con dos caras: un servicio de memoria en línea para Claude, ChatGPT y otras apps de IA, y RAMen Desktop, una app local que ejecuta modelos con llama.cpp, el motor de código abierto sobre el que funcionan la mayoría de las herramientas de modelos locales.** Esta reseña trata Desktop, la parte de IA local. Según las páginas del fabricante, incluye su propia compilación de llama.cpp (licencia MIT) con dos añadidos: guarda en disco la memoria de trabajo del modelo (la caché KV) de cada conversación y la restaura cuando la conversación continúa, y para cada palabra nueva lee solo las partes de una conversación larga que importan.",
          "La página how-it-works del fabricante señala que llama.cpp ya puede guardar un chat a mano y que RAMen lo hace con cada chat. Desktop es software propietario bajo el acuerdo de licencia y no se encontró un repositorio público de código fuente: el repositorio [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) solo aloja paquetes de descarga y notas de versión. El conector de RAMen y los plugins de Claude Code están en repositorios aparte cuya licencia indicada es MIT.",
          "Otros productos usan nombres parecidos; por ejemplo, AIbase lista un kit distinto llamado [Ramen AI](https://www.aibase.com/tool/27294) para clasificación de contenido. Esta página trata el RAMen de NEOTECH Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**RAMen Desktop se instala desde el terminal con un comando por sistema; los paquetes se alojan en GitHub Releases y no hay instalador gráfico.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac (Apple silicon)",
            "Cómo conseguirlo": "Terminal: `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "Opción": "Linux (x64, ARM64)",
            "Cómo conseguirlo": "Mismo comando; compilación NVIDIA si `nvidia-smi` funciona, si no, CPU"
          },
          {
            "Opción": "Windows 10/11 (x64)",
            "Cómo conseguirlo": "PowerShell: `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "Opción": "Descarga manual",
            "Cómo conseguirlo": "[RAMen en GitHub Releases](https://github.com/MatthewLeibel/ramen-releases/releases/latest), .tar.gz o .zip con sumas .sha256"
          },
          {
            "Opción": "Móvil",
            "Cómo conseguirlo": "Sin app para el público; kits para desarrolladores de [Android e iPhone](https://getramenai.com/developers.html)"
          },
          {
            "Opción": "Sitio web y planes",
            "Cómo conseguirlo": "[getramenai.com](https://getramenai.com)"
          },
          {
            "Opción": "Privacidad y condiciones",
            "Cómo conseguirlo": "[Política de privacidad de RAMen](https://getramenai.com/privacy.html); [Acuerdo de licencia](https://getramenai.com/terms.html); [Política de reembolso](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "Versión revisada: 1.4.2 (12 de noviembre de 2026), comprobada el 22 de diciembre de 2026. Hace falta un terminal: tras la instalación, `ramen start` descarga un modelo si no tienes ninguno e inicia RAMen en segundo plano. El instalador añade `~/.ramen/bin` al PATH de tu shell y guarda los chats en `~/.context-engine`; la propia nota del instalador dice que `rm -rf ~/.ramen` elimina el programa. Si envías un script directamente a tu shell, ejecutas código de internet; lee el script antes."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El fabricante no indica mínimos de RAM, disco ni versión del sistema; sus pruebas publicadas se hicieron en un Mac mini M2 Pro con 16 GB, una RTX A6000, una RTX 4090 y una NVIDIA L4.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Qué dicen las fuentes": "Solo Apple silicon (M1 o posterior); el instalador rechaza los Mac Intel"
          },
          {
            "Elemento": "Windows",
            "Qué dicen las fuentes": "Windows 10 y 11, de 64 bits; compilación para CPU, con compilación NVIDIA (CUDA) si se detecta una GPU NVIDIA"
          },
          {
            "Elemento": "Linux",
            "Qué dicen las fuentes": "x64 (CPU, NVIDIA y una vista previa de Vulkan para tarjetas AMD e Intel Arc con `RAMEN_VULKAN=1`) y ARM64 (CPU, más una compilación CUDA para DGX Spark y Jetson desde la 1.4.2)"
          },
          {
            "Elemento": "Equipos solo con CPU",
            "Qué dicen las fuentes": "Existen compilaciones para CPU en Windows y Linux; los resultados de velocidad publicados cubren solo tarjetas NVIDIA y un Mac con Apple silicon"
          },
          {
            "Elemento": "Modelos",
            "Qué dicen las fuentes": "Cualquier modelo GGUF, modelos ya descargados con Ollama o LM Studio, o uno que RAMen elige y descarga; las licencias de los modelos son las de sus autores"
          },
          {
            "Elemento": "Plan",
            "Qué dicen las fuentes": "Desktop requiere una clave de licencia Pro o Lifetime o la prueba de 14 días, comprada en la tienda de Polar"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen las páginas del fabricante; PromptQuorum no los ha ejecutado.**"
        ],
        "numberedItems": [
          {
            "title": "Ejecuta el instalador",
            "whyItMatters": "Usa la línea de comandos de tu sistema; los scripts descargan un paquete y verifican su suma SHA-256 antes de instalar."
          },
          {
            "title": "Inicia RAMen",
            "whyItMatters": "`ramen start` busca un modelo que quepa en tu ordenador, lo descarga de Hugging Face y se ejecuta en segundo plano; o bien apuntas a un archivo GGUF o a un modelo de Ollama o LM Studio que ya tengas."
          },
          {
            "title": "Conecta tus apps",
            "whyItMatters": "`ramen connect cline` (o continue, aider, opencode, openwebui) configura la herramienta; `ramen claude` y `ramen connect codex` inician Claude Code y Codex con un modelo local; cualquier programa que hable la API de OpenAI puede usar el endpoint local."
          },
          {
            "title": "Inicia la prueba o activa un plan",
            "whyItMatters": "`ramen activate YOUR-KEY` desbloquea Desktop con una clave Pro o Lifetime; una clave gratuita no activa Desktop, y la prueba de 14 días pide una tarjeta al pagar."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo siguiente es la descripción del fabricante; las cifras de velocidad y calidad son mediciones propias de noviembre de 2026, una ejecución por configuración, no pruebas independientes.**"
        ],
        "items": [
          "**Memoria de sesión.** RAMen Desktop guarda en disco la caché KV de cada conversación sobre la marcha y la restaura cuando la conversación continúa, incluso tras reiniciar; muchos chats y agentes comparten unos pocos slots de GPU activos y el resto espera en disco. El fabricante informa de que reabrir un chat de 69,864 tokens con Qwen3 4B en un Mac mini M2 Pro llevó 3.7 segundos en lugar de 12.7 minutos de relectura, y un chat de 104,744 tokens en una NVIDIA L4, 1.8 segundos en lugar de 220.",
          "**Lectura selectiva.** En lugar de leer toda la memoria para cada palabra nueva, RAMen guarda un resumen de cada bloque y lee el equivalente a unos 8,000 tokens más el comienzo y la parte más reciente de la conversación. Solo se activa a partir de una longitud en la que es más rápido en tu equipo; por debajo de unos 16K tokens en Mac y de 21K a 42K en tarjetas NVIDIA mantiene la atención normal. El fabricante informa de las mismas respuestas que con atención completa hasta 64K tokens en pruebas de localización de detalles con un modelo.",
          "**Benchmarks del fabricante.** La velocidad de escritura en una conversación larga subió de 8.4 a 20.4 tokens por segundo (RTX A6000, Qwen3 32B, 87K tokens), de 31 a 88 (RTX 4090, Qwen3 4B, 224K tokens) y de 7.4 a 22.6 (Mac mini M2 Pro, Qwen3 4B, 81K tokens); en una NVIDIA L4 con Qwen3 4B a 128K tokens las cifras fueron 9.1 y 42.2 a 16 bits.",
          "**Modelos grandes con poca memoria.** En Pro, los modelos de mezcla de expertos más grandes que la memoria, como gpt-oss 120B (63 GB) en un Mac mini M2 Pro de 16 GB, se ejecutan con la caché de expertos propia de RAMen; el fabricante midió la lectura del prompt a 62 tokens por segundo frente a 14 y la escritura a 2.8 frente a 1.9, y dice que los modelos grandes sirven para trabajo en segundo plano y de agentes.",
          "**Herramientas de programación con un modelo local.** `ramen claude` inicia Claude Code con un modelo de tu ordenador y `ramen connect codex` añade un perfil de Codex; las notas de versión añaden que los modelos locales son mucho menos capaces que los propios de Anthropic u OpenAI, por lo que convienen tareas más sencillas.",
          "**Historial ligero.** RAMen puede reenviar respuestas anteriores sin formato y las más antiguas solo cuando tu mensaje las necesita; en chats de 24 turnos el fabricante midió un 70 % menos de tokens con Claude Sonnet 5.5 y un 67 % con Qwen3 4B. Con modelos locales es opcional con `ramen start --lean-history on`.",
          "**Memoria entre apps (vista previa).** `ramen online` vincula el ordenador con RAMen Memory, y `ramen sleep` hace que tu propio modelo escriba notas a partir de tus conversaciones; el fabricante llama a Sleep una vista previa que puede equivocarse y dice que diez chats tardan unos 18 minutos en un M2 Pro.",
          "**Límites que indica el fabricante.** Los chats largos más rápidos aceleran la escritura, no la primera lectura de un prompt largo nuevo; todavía no se combinan con modelos borrador (decodificación especulativa); los modelos que por diseño mantienen una memoria pequeña ganan poco; en una tarjeta gráfica las siguientes palabras de un chat restaurado pueden diferir ligeramente de una lectura nueva; y apuntar RAMen a un llama-server estándar desactiva la lectura selectiva."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Planes y precios",
        "content": [
          "**RAMen Desktop forma parte de Pro y Lifetime; el plan Free ($0) cubre solo el servicio de memoria en línea, según el acuerdo de licencia del fabricante y sus notas de versión de la 1.4.1.**"
        ],
        "columns": [
          "Plan",
          "Precio",
          "Qué incluye"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Precio": "$0",
            "Qué incluye": "50 notas, 3 datos imprescindibles, 2 apps conectadas, 3 copias de chats Endless al mes; sin RAMen Desktop"
          },
          {
            "Plan": "Pro",
            "Precio": "$1.99 al mes o $19 al año",
            "Qué incluye": "Todo, incluido RAMen Desktop en hasta 3 ordenadores; prueba de 14 días, se pide tarjeta al pagar"
          },
          {
            "Plan": "Lifetime",
            "Precio": "$79 una sola vez, $49 para los primeros 500 compradores",
            "Qué incluye": "Todo lo de Pro para una persona; el texto del fabricante es «for as long as RAMen runs» (en inglés; en esencia, mientras RAMen funcione)"
          },
          {
            "Plan": "RAMen Cloud AI",
            "Precio": "Desde $9.99 al mes; créditos adicionales desde $2",
            "Qué incluye": "IA opcional basada en Claude para el planificador Bowl, facturada aparte; no hace falta para Desktop"
          },
          {
            "Plan": "Business",
            "Precio": "No figura",
            "Qué incluye": "Las notas de la 1.4.1 dicen que el modo servidor de equipo, con una clave por persona, viene con las licencias business; no se indica precio"
          }
        ],
        "note": "Los precios están en dólares estadounidenses y se leyeron en getramenai.com el 22 de diciembre de 2026; el impuesto sobre las ventas lo gestiona al pagar el proveedor de pagos Polar. El fabricante dice que quienes tienen la oferta de lanzamiento anterior, Pro for life, la conservan. Según el acuerdo de licencia, cuando termina una prueba o un plan de pago dejan de funcionar sus partes Pro, incluido RAMen Desktop; con una clave gratuita del mismo correo conservas tu memoria en línea dentro de los límites gratuitos. La política de reembolso da 14 días para los planes mensual, anual y Lifetime.",
        "callouts": [
          {
            "type": "note",
            "text": "Los precios y condiciones son las declaraciones publicadas por el fabricante a 22 de diciembre de 2026 y pueden cambiar. Esto no es asesoramiento financiero ni jurídico; lee el acuerdo de licencia y la política de reembolso antes de comprar."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad (vigente desde el 17 de noviembre de 2026) dice que RAMen Desktop guarda tus chats en tu ordenador salvo que lo vincules a RAMen Online o elijas un modelo en la nube con tu propia clave.** Enumera lo que envía Desktop: con una clave de licencia, al iniciar, la clave, el identificador de la tienda y una etiqueta anónima de la máquina (la plataforma más un código corto derivado de la máquina, no su nombre) al proveedor de pagos Polar; y, cuando `ramen start` descarga un modelo, una conexión a Hugging Face, que ve tu dirección de internet y el archivo solicitado. La política indica que Desktop no tiene analítica, informes de fallos ni seguimiento.",
          "RAMen Online, el servicio de memoria detrás del conector, el complemento de Chrome y `ramen online`, funciona sobre Cloudflare, que almacena los datos cifrados en reposo; la política dice que el fabricante no lee, vende, comparte ni entrena con lo que guardas. Con un modelo en la nube y tu propia clave, tus conversaciones van a esa empresa bajo sus condiciones; con RAMen Cloud AI, el contenido de Bowl va a Anthropic. La opción On my devices mantiene la memoria en tu propio ordenador. El sitio web usa Cloudflare Web Analytics sin cookies y está alojado en GitHub Pages, y las compras pasan por Polar, que da al fabricante tu nombre, correo electrónico, país y lo que compraste."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante, no resultados de una auditoría, y PromptQuorum no ha inspeccionado el tráfico de red. La página de seguridad del fabricante dice que el 14 de noviembre de 2026 se hizo una revisión de seguridad completa del código; también es una declaración del propio fabricante. No se encontró un repositorio público de código fuente de Desktop, por lo que las afirmaciones no pueden contrastarse con el código. Esta sección no es asesoramiento jurídico: revisa la política de privacidad y tus propias obligaciones, por ejemplo bajo el RGPD o las normas de tu empresa, antes de introducir datos de clientes en cualquier herramienta."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de agentes de programación** que ejecutan Cline, Continue, Aider u OpenCode con un modelo local y pierden tiempo cuando hay que releer una sesión larga tras reiniciar.",
          "**Quienes tienen un equipo con NVIDIA RTX o Apple silicon** y trabajan con conversaciones muy largas, donde el fabricante informa de las mayores mejoras.",
          "**Personas que quieren una sola memoria entre Claude, ChatGPT y modelos locales** y aceptan pagar una suscripción por ello.",
          "**Compradores prudentes** que quieren probar los 14 días de prueba antes de pagar; la prueba pide tarjeta y, según el fabricante, no pagas nada si cancelas antes de que termine."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** Todas las cifras de los benchmarks y la afirmación de respuestas idénticas proceden del fabricante; PromptQuorum no hizo pruebas y no encontró mediciones independientes.",
          "**Madurez.** Aparecieron siete versiones de Desktop entre el 6 y el 12 de noviembre de 2026 (de la 1.0.0 a la 1.4.2); las notas de la 1.4.0 (9 de noviembre) y de la 1.4.1 (11 de noviembre) cambiaron el alcance del plan gratuito, y los precios y las condiciones de privacidad también cambiaron en menos de seis semanas desde la primera versión, así que cabe esperar más cambios y no hay un historial largo sobre estabilidad o soporte.",
          "**Código y auditoría.** No se encontró un repositorio público de código fuente de Desktop ni una auditoría de terceros; el acuerdo de licencia prohíbe la ingeniería inversa salvo donde la ley lo permita.",
          "**Requisitos y uso de disco.** No se publican mínimos de RAM, disco ni versiones del sistema, y el fabricante no da ninguna cifra del tamaño de los chats guardados.",
          "**Comprobación de licencia.** La comprobación de licencia al iniciar se describe en la política de privacidad, pero no se examinó su tráfico exacto, y la política no dice cuánto tiempo funciona Desktop sin una comprobación correcta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "El motor de código abierto sobre el que se construye RAMen; guardar y restaurar slots es manual"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Ejecutor de modelos de código abierto con biblioteca de modelos y API local"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / propietaria",
            "Diferencia clave": "App de escritorio con chat integrado y explorador de modelos"
          },
          {
            "App": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Fork de llama.cpp en un solo archivo con chat e interfaz de escritura integrados"
          },
          {
            "App": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "Plataformas": "README: probado en Mac; Linux previsto; Windows sin probar",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Ayudante en Python que automatiza guardar y restaurar slots de llama-server; último push el 7 de julio de 2026"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Basta el plan gratuito de RAMen para ejecutar modelos locales?",
            "a": "No. Según el acuerdo de licencia del fabricante y sus notas de la 1.4.1 del 11 de noviembre de 2026, RAMen Desktop forma parte de Pro, Lifetime y la prueba de 14 días, y una clave Free cubre solo las funciones de memoria en línea y de guardado de chats en tus apps de IA. El plan Free incluye 50 notas, 3 datos imprescindibles, 2 apps conectadas y 3 copias de chats Endless al mes."
          },
          {
            "q": "¿Qué pasa cuando termina mi prueba o mi plan?",
            "a": "El acuerdo de licencia dice que las partes Pro dejan de funcionar cuando termina una prueba o un plan de pago, incluido RAMen Desktop, y las notas de la 1.4.1 dicen que RAMen pide entonces un plan activo. Una clave gratuita del mismo correo mantiene tu memoria en línea dentro de los límites gratuitos. PromptQuorum no encontró ninguna declaración sobre qué ocurre con los archivos de chat ya guardados en disco, que según el instalador están en `~/.context-engine`."
          },
          {
            "q": "¿Tiene RAMen una API?",
            "a": "Sí, una local. RAMen Desktop ofrece desde tu ordenador API al estilo de OpenAI, Anthropic Messages y Ollama, por defecto en `http://127.0.0.1:8090/v1`, y `ramen connect` configura Cline, Continue, Aider, OpenCode y Open WebUI. Las notas de la 1.4.1 añaden un modo servidor de equipo con una clave por persona, que según el fabricante viene con las licencias business de RAMen."
          },
          {
            "q": "¿Es RAMen de código abierto y está en GitHub?",
            "a": "No se encontró un repositorio público de código fuente de RAMen Desktop. El repositorio [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) de GitHub solo aloja paquetes de descarga y notas de versión. El conector de RAMen, [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp), y los plugins de Claude Code, [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins), son repositorios aparte cuya licencia indicada es MIT; Desktop se basa en llama.cpp (MIT)."
          },
          {
            "q": "¿La lectura selectiva cambia las respuestas de un modelo?",
            "a": "El fabricante informa de las mismas respuestas que con atención completa hasta 64K tokens en sus pruebas de localización de detalles, con un modelo, y dice que el razonamiento largo aún no está medido. También señala que en una tarjeta gráfica las siguientes palabras de un chat restaurado pueden diferir ligeramente de una lectura nueva. Son pruebas del fabricante y no se comprobaron de forma independiente."
          },
          {
            "q": "¿Funciona RAMen sin conexión?",
            "a": "Una vez que un modelo está en disco, RAMen Desktop lo ejecuta en tu ordenador. Según la política de privacidad (vigente desde el 17 de noviembre de 2026), envía datos para la comprobación de licencia al iniciar con una clave y para las descargas de modelos desde Hugging Face, además de vínculos opcionales: RAMen Online, un modelo en la nube con tu propia clave o una app como Claude Desktop que lee respuestas mediante `ramen mcp`. La política dice que no se envía nada más (y afirma que Desktop no tiene analítica, informes de fallos ni seguimiento); PromptQuorum no lo ha comprobado. No dice cuánto tiempo funciona Desktop sin una comprobación de licencia correcta, así que prueba tu uso sin conexión antes de depender de él."
          },
          {
            "q": "¿Cuánto espacio en disco necesitan los chats guardados?",
            "a": "El fabricante no publica ninguna cifra. Un chat guardado contiene la memoria de trabajo del modelo (la caché KV), que crece con la longitud del chat y el tamaño del modelo. Solo como orden de magnitud, el README de la herramienta de código abierto stillwarm estima unos 4.3 GB para una sesión de 32K tokens con un modelo de 8B; los archivos propios de RAMen pueden diferir. Los chats guardados están en `~/.context-engine`."
          },
          {
            "q": "¿Puedo guardar y restaurar chats sin RAMen?",
            "a": "Sí, a mano. El llama-server de llama.cpp puede guardar y restaurar la caché KV de un slot con `--slot-save-path` y su API de slots, como muestra un [tutorial de la comunidad](https://github.com/ggml-org/llama.cpp/discussions/13606), y stillwarm lo automatiza solo para llama-server; según su README, Ollama y LM Studio carecen de los endpoints de slots. Lo que promete RAMen es hacerlo automáticamente con cada chat."
          },
          {
            "q": "¿RAMen es lo mismo que Ramen AI?",
            "a": "No. Otros productos usan nombres parecidos; por ejemplo, AIbase lista un kit distinto llamado [Ramen AI](https://www.aibase.com/tool/27294) para clasificar contenido de LLM. Esta página trata RAMen de NEOTECH Inc. en [getramenai.com](https://getramenai.com), la suite de memoria con la app Desktop basada en llama.cpp."
          },
          {
            "q": "¿RAMen lo hace el equipo de llama.cpp?",
            "a": "No. NEOTECH Inc. hace RAMen y dice que RAMen Desktop se basa en llama.cpp, cuya licencia MIT se incluye; el proyecto llama.cpp en sí es un proyecto de código abierto independiente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "RAMen Desktop es una capa propietaria sobre llama.cpp que guarda los chats en disco y, según las mediciones del fabricante, reanuda sesiones de agentes en segundos y acelera conversaciones muy largas en equipos NVIDIA y Apple silicon. Forma parte de una suscripción: el plan gratuito no lo incluye, y Pro cuesta $1.99 al mes tras una prueba de 14 días que pide tarjeta. En contra, no hay repositorio público de código fuente de Desktop, sus planes y condiciones cambiaron varias veces tras la primera versión (notas de las versiones 1.4.0 del 9 de noviembre y 1.4.1 del 11 de noviembre de 2026), el uso de pago contacta con un servidor de licencias al iniciar y todas las cifras de rendimiento son del propio fabricante. Conviene a quienes ejecutan chats locales largos o agentes de programación y aceptan una suscripción tras una prueba; quien necesite privacidad auditada, afirmaciones de velocidad verificadas o una herramienta local gratuita debería comparar primero el guardado de slots de llama.cpp, Ollama y KoboldCpp."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web y planes de RAMen](https://getramenai.com) — planes, plataformas y preguntas frecuentes, comprobado el 22 de diciembre de 2026.",
          "[Cómo funciona RAMen](https://getramenai.com/how-it-works.html) — memoria de sesión de Desktop, lectura selectiva, benchmarks del fabricante y límites, comprobado el 22 de diciembre de 2026.",
          "[Registro de cambios de RAMen](https://getramenai.com/changelog.html) — entrada más reciente del 17 de noviembre de 2026, comprobado el 22 de diciembre de 2026.",
          "[Política de privacidad de RAMen](https://getramenai.com/privacy.html) — datos enviados y guardados, vigente desde el 17 de noviembre de 2026, comprobado el 22 de diciembre de 2026.",
          "[Acuerdo de licencia de RAMen](https://getramenai.com/terms.html) — planes, límites del plan gratuito y qué se detiene cuando termina un plan, comprobado el 22 de diciembre de 2026.",
          "[Política de reembolso de RAMen](https://getramenai.com/refunds.html) — plazos de reembolso, comprobado el 22 de diciembre de 2026.",
          "[Página de seguridad de RAMen](https://getramenai.com/security.html) — la declaración del fabricante sobre su revisión de seguridad, actualizada el 14 de noviembre de 2026, comprobado el 22 de diciembre de 2026.",
          "[RAMen en GitHub Releases](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2, publicado el 12 de noviembre de 2026, con las notas de versión de la 1.1.0 a la 1.4.1, comprobado el 22 de diciembre de 2026.",
          "[Tutorial de guardado y restauración de slots de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/13606) — reutilización manual de la caché KV con llama-server, comprobado el 22 de diciembre de 2026.",
          "[stillwarm en GitHub](https://github.com/vimalnakrani08/stillwarm) — ayudante con licencia MIT para guardar slots de llama-server, último push el 7 de julio de 2026, comprobado el 22 de diciembre de 2026.",
          "[AIbase: Ramen AI](https://www.aibase.com/tool/27294) — un producto distinto con un nombre parecido, comprobado el 22 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor de código abierto que hay debajo de RAMen.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un ejecutor de modelos locales de código abierto con API local.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio para ejecutar modelos locales con interfaz de chat.",
          "[Reseña de KoboldCpp](/es/power-local-llm/koboldcpp-review) — un fork de llama.cpp en un solo archivo con interfaz de chat.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-fr.webp",
    "title": "Test de RAMen : mémoire de session locale pour llama.cpp, formules et confidentialité",
    "seoTitle": "Test de RAMen : mémoire IA locale, tarifs et API",
    "intro": "RAMen est une suite de mémoire par abonnement éditée par NEOTECH Inc. Sa partie locale, RAMen Desktop, exécute des modèles sur votre ordinateur grâce à sa propre compilation propriétaire de llama.cpp, enregistre chaque chat sur le disque et, selon le fabricant, le rouvre en quelques secondes après un redémarrage et garde les longs chats rapides. Elle fonctionne sur les Mac Apple silicon, sous Windows 10 et 11 et sous Linux, propose des API locales à la manière d’OpenAI, d’Anthropic et d’Ollama, et exige une formule Pro ou Lifetime ou l’essai de 14 jours ; la formule gratuite ne couvre que le service de mémoire en ligne. Ce test explique ce que vous installez, ce que cela coûte, où vont vos données et quelles affirmations reposent uniquement sur les mesures du fabricant.",
    "metaDescription": "Test de RAMen : appli de bureau llama.cpp qui enregistre les chats IA locaux. Formules payantes, limites de la formule gratuite, API, confidentialité.",
    "twitterDescription": "Test de RAMen : une appli locale llama.cpp qui enregistre chaque chat sur le disque et, selon le fabricant, accélère les longs chats. La formule gratuite exclut l’appli de bureau. Tarifs, API, confidentialité.",
    "audience": "Personnes qui utilisent des modèles locaux pour de longs chats ou des agents de code et veulent savoir ce que RAMen Desktop installe, coûte et envoie sur le réseau, et quelles vitesses annoncées viennent du fabricant.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test de RAMen",
    "targetKeywords": [
      "ramen ia test",
      "ramen logiciel",
      "ramen api",
      "ramen appli",
      "ramen llama.cpp",
      "mémoire de session llm local",
      "llama.cpp kv cache sauvegarder restaurer",
      "getramenai",
      "ramen tarifs"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop est une compilation propriétaire de llama.cpp qui, selon le fabricant, enregistre chaque chat local sur disque pour le rouvrir en quelques secondes ; il exige Pro, Lifetime ou l’essai, pas la formule gratuite.** Les vitesses annoncées sont celles du fabricant, non testées ici.",
    "quickAnswerTop": {
      "fr": {
        "question": "RAMen exécute-t-il le modèle sur mon propre ordinateur ?",
        "answer": "Oui pour RAMen Desktop, selon le fabricant : il lance un serveur llama.cpp fourni sur votre machine, et la politique de confidentialité indique que les chats restent sur l’ordinateur, sauf si vous le liez à RAMen Online ou ajoutez votre propre clé d’un modèle cloud. Desktop exige Pro, Lifetime ou l’essai de 14 jours ; la formule gratuite couvre uniquement le service de mémoire en ligne.",
        "bullets": [
          "Il parle les API d’OpenAI, d’Anthropic et d’Ollama à l’adresse `http://127.0.0.1:8090/v1`, et `ramen connect` configure Cline, Continue, Aider, OpenCode et Open WebUI à votre place.",
          "Vous pouvez utiliser n’importe quel modèle GGUF, réutiliser des modèles déjà téléchargés avec Ollama ou LM Studio, ou laisser `ramen start` en choisir un adapté à votre ordinateur.",
          "Les résultats de vitesse du fabricant portent sur des cartes NVIDIA et un Mac Apple silicon ; en dessous d’environ 16K jetons sur Mac et de 21K à 42K sur les cartes NVIDIA, RAMen garde l’attention normale."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Qu’est-ce que RAMen ?",
        "anchor": "what-is-ramen"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Pour bien démarrer",
        "anchor": "getting-started"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Formules et tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’outil",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen est une suite propriétaire dont la partie locale, RAMen Desktop, enveloppe llama.cpp pour enregistrer les chats IA locaux sur le disque et, selon le fabricant, accélérer les longues conversations ; Desktop exige une formule Pro ou Lifetime ou l’essai de 14 jours."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez avec une seule ligne de commande, vous le lancez et vous y connectez votre agent de code ou votre appli de chat ; RAMen retient chaque conversation, selon le fabricant, pour que le modèle n’ait pas à la relire après un redémarrage."
          }
        ],
        "items": [
          "Maintenance : journal des modifications du fabricant mis à jour le 17 novembre 2026, Desktop 1.4.2 publié le 12 novembre 2026 ; aucun avertissement de projet délaissé ne s’applique (vérifié le 22 décembre 2026).",
          "Coût : la formule gratuite (0 $) couvre uniquement le service de mémoire en ligne ; RAMen Desktop fait partie de Pro (1,99 $ par mois ou 19 $ par an, avec un essai de 14 jours qui demande une carte) et de Lifetime (79 $, ou 49 $ pour les 500 premiers acheteurs).",
          "Installation : une ligne de commande dans le terminal sur chaque système ; il n’y a ni installateur à double-clic ni fiche sur une boutique d’applications.",
          "Données : selon la politique de confidentialité du fabricant, Desktop garde les chats sur votre ordinateur, sauf si vous le liez à RAMen Online ou à un modèle cloud avec votre propre clé ; une vérification de licence part vers le prestataire de paiement Polar au démarrage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce test s’appuie sur [getramenai.com](https://getramenai.com) (accueil, how-it-works, journal des modifications, politique de confidentialité, contrat de licence, politique de remboursement), les scripts d’installation et les données de versions GitHub, vérifiés le 22 décembre 2026. PromptQuorum n’a pas installé, exécuté ni mesuré RAMen ; la vitesse, la stabilité et la qualité des réponses ne sont donc pas évaluées. Le fondateur a relu cette fiche à la date du 6 novembre 2026 (version 1.0.0). Les formules, les prix et les conditions ont été mis à jour ensuite et n’ont pas été relus par le fondateur."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "Qu’est-ce que RAMen ?",
        "content": [
          "**RAMen est une suite de mémoire de NEOTECH Inc. à deux volets : un service de mémoire en ligne pour Claude, ChatGPT et d’autres applis d’IA, et RAMen Desktop, une appli locale qui exécute des modèles via llama.cpp, le moteur open source sur lequel tournent la plupart des outils de modèles locaux.** Ce test porte sur Desktop, la partie IA locale. D’après les pages du fabricant, il fournit sa propre compilation de llama.cpp (licence MIT) avec deux ajouts : il enregistre sur le disque la mémoire de travail du modèle (le cache KV) de chaque conversation et la restaure quand la conversation reprend, et il ne lit, pour chaque nouveau mot, que les parties d’une longue conversation qui comptent.",
          "La page « comment ça marche » du fabricant note que llama.cpp peut déjà enregistrer un chat à la main et que RAMen le fait pour chaque chat. Desktop est un logiciel propriétaire soumis au contrat de licence, et aucun dépôt public de code source n’a été trouvé : le dépôt [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) héberge uniquement des paquets de téléchargement et des notes de version. Le connecteur RAMen et les plugins Claude Code se trouvent dans des dépôts distincts dont la licence indiquée est MIT.",
          "D’autres produits portent des noms proches ; par exemple, AIbase répertorie un autre kit, [Ramen AI](https://www.aibase.com/tool/27294), pour la classification de contenu. Cette page porte sur le RAMen de NEOTECH Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**RAMen Desktop s’installe depuis le terminal avec une commande par système ; les paquets sont hébergés sur GitHub Releases et il n’existe pas d’installateur graphique.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac (Apple silicon)",
            "Comment l’obtenir": "Terminal : `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "Option": "Linux (x64, ARM64)",
            "Comment l’obtenir": "Même commande ; compilation NVIDIA si `nvidia-smi` fonctionne, sinon CPU"
          },
          {
            "Option": "Windows 10/11 (x64)",
            "Comment l’obtenir": "PowerShell : `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "Option": "Téléchargement manuel",
            "Comment l’obtenir": "[RAMen sur GitHub Releases](https://github.com/MatthewLeibel/ramen-releases/releases/latest), .tar.gz ou .zip avec sommes .sha256"
          },
          {
            "Option": "Téléphone",
            "Comment l’obtenir": "Pas d’appli grand public ; kits développeur pour [Android et iPhone](https://getramenai.com/developers.html)"
          },
          {
            "Option": "Site web et formules",
            "Comment l’obtenir": "[getramenai.com](https://getramenai.com)"
          },
          {
            "Option": "Confidentialité et conditions",
            "Comment l’obtenir": "[Politique de confidentialité de RAMen](https://getramenai.com/privacy.html) ; [Contrat de licence](https://getramenai.com/terms.html) ; [Politique de remboursement](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "Version examinée : 1.4.2 (12 novembre 2026), vérifiée le 22 décembre 2026. Un terminal est nécessaire : après l’installation, `ramen start` télécharge un modèle si vous n’en avez aucun et lance RAMen en arrière-plan. L’installateur ajoute `~/.ramen/bin` au PATH de votre shell et conserve les chats enregistrés dans `~/.context-engine` ; la note de l’installateur lui-même indique que `rm -rf ~/.ramen` supprime le programme. Envoyer un script directement dans votre shell exécute du code venu d’internet ; lisez le script au préalable."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Le fabricant n’indique aucun minimum de RAM, de disque ni de version du système ; ses tests publiés ont tourné sur un Mac mini M2 Pro de 16 Go, une RTX A6000, une RTX 4090 et une NVIDIA L4.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple silicon uniquement (M1 ou plus récent) ; l’installateur refuse les Mac Intel"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 10 et 11, 64 bits ; compilation CPU, avec une compilation NVIDIA (CUDA) quand un GPU NVIDIA est détecté"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "x64 (CPU, NVIDIA et un aperçu Vulkan pour les cartes AMD et Intel Arc via `RAMEN_VULKAN=1`) et ARM64 (CPU, plus une compilation CUDA pour DGX Spark et Jetson depuis la 1.4.2)"
          },
          {
            "Élément": "Machines sans GPU",
            "Ce que disent les sources": "Des compilations CPU existent pour Windows et Linux ; les résultats de vitesse publiés portent uniquement sur des cartes NVIDIA et un Mac Apple silicon"
          },
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "Tout modèle GGUF, des modèles déjà téléchargés avec Ollama ou LM Studio, ou un modèle choisi et téléchargé par RAMen ; les licences des modèles sont celles de leurs auteurs"
          },
          {
            "Élément": "Formule",
            "Ce que disent les sources": "Desktop exige une clé de licence Pro ou Lifetime ou l’essai de 14 jours, achetés dans la boutique Polar"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Pour bien démarrer",
        "content": [
          "**Les étapes suivent les pages du fabricant ; PromptQuorum ne les a pas exécutées.**"
        ],
        "numberedItems": [
          {
            "title": "Lancer l’installateur",
            "whyItMatters": "Utilisez la commande de votre système ; les scripts téléchargent un paquet et vérifient sa somme SHA-256 avant d’installer."
          },
          {
            "title": "Démarrer RAMen",
            "whyItMatters": "`ramen start` cherche un modèle adapté à votre ordinateur, le télécharge depuis Hugging Face et tourne en arrière-plan ; vous pouvez aussi pointer vers un fichier GGUF ou un modèle Ollama ou LM Studio que vous avez déjà."
          },
          {
            "title": "Connecter vos applis",
            "whyItMatters": "`ramen connect cline` (ou continue, aider, opencode, openwebui) configure l’outil ; `ramen claude` et `ramen connect codex` lancent Claude Code et Codex sur un modèle local ; tout ce qui parle l’API OpenAI peut utiliser le point d’accès local."
          },
          {
            "title": "Lancer l’essai ou activer une formule",
            "whyItMatters": "`ramen activate YOUR-KEY` débloque Desktop avec une clé Pro ou Lifetime ; une clé gratuite n’active pas Desktop, et l’essai de 14 jours demande une carte au paiement."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tout ce qui suit est la description du fabricant ; les chiffres de vitesse et de qualité sont ses propres mesures de novembre 2026, une exécution par réglage, et non des tests indépendants.**"
        ],
        "items": [
          "**Mémoire de session.** RAMen Desktop enregistre au fil de l’eau le cache KV de chaque conversation sur le disque et le restaure quand la conversation reprend, même après un redémarrage ; de nombreux chats et agents se partagent quelques emplacements GPU actifs et les autres attendent sur le disque. Le fabricant indique avoir rouvert un chat de 69 864 jetons avec Qwen3 4B sur un Mac mini M2 Pro en 3.7 secondes au lieu de 12.7 minutes de relecture, et un chat de 104 744 jetons sur une NVIDIA L4 en 1.8 seconde au lieu de 220 secondes.",
          "**Lecture sélective.** Au lieu de lire toute la mémoire pour chaque nouveau mot, RAMen conserve un résumé de chaque bloc et lit l’équivalent d’environ 8 000 jetons, plus le début et la partie la plus récente de la conversation. Elle ne s’active qu’au-delà d’une longueur où elle est plus rapide sur votre machine ; en dessous d’environ 16K jetons sur Mac et de 21K à 42K sur les cartes NVIDIA, elle garde l’attention normale. Le fabricant indique obtenir les mêmes réponses qu’avec l’attention complète jusqu’à 64K jetons dans des tests de recherche de détails avec un modèle.",
          "**Benchmarks du fabricant.** La vitesse d’écriture dans une longue conversation est passée de 8.4 à 20.4 jetons par seconde (RTX A6000, Qwen3 32B, 87K jetons), de 31 à 88 (RTX 4090, Qwen3 4B, 224K jetons) et de 7.4 à 22.6 (Mac mini M2 Pro, Qwen3 4B, 81K jetons) ; sur une NVIDIA L4 avec Qwen3 4B à 128K jetons, les chiffres étaient de 9.1 et 42.2 en 16 bits.",
          "**Gros modèles, peu de mémoire.** Dans Pro, des modèles à mélange d’experts plus grands que la mémoire, comme gpt-oss 120B (63 Go) sur un Mac mini M2 Pro de 16 Go, tournent avec le cache d’experts propre à RAMen ; le fabricant a mesuré la lecture du prompt à 62 jetons par seconde contre 14 et l’écriture à 2.8 contre 1.9, et dit que les gros modèles conviennent au travail en arrière-plan et aux agents.",
          "**Outils de code sur un modèle local.** `ramen claude` lance Claude Code sur un modèle de votre ordinateur et `ramen connect codex` ajoute un profil Codex ; les notes de version précisent que les modèles locaux sont bien moins capables que ceux d’Anthropic ou d’OpenAI eux-mêmes, de sorte que les tâches plus simples leur conviennent.",
          "**Historique allégé.** RAMen peut renvoyer les réponses précédentes sans mise en forme et les plus anciennes seulement quand votre message en a besoin ; sur des chats de 24 tours, le fabricant a mesuré 70 % de jetons en moins avec Claude Sonnet 5.5 et 67 % avec Qwen3 4B. Pour les modèles locaux, c’est optionnel avec `ramen start --lean-history on`.",
          "**Mémoire entre applis (aperçu).** `ramen online` lie l’ordinateur à RAMen Memory, et `ramen sleep` fait écrire à votre propre modèle des notes à partir de vos conversations ; le fabricant qualifie Sleep d’aperçu pouvant se tromper et indique environ 18 minutes pour dix chats sur un M2 Pro.",
          "**Limites indiquées par le fabricant.** Des longs chats plus rapides accélèrent l’écriture, pas la première lecture d’un nouveau long prompt ; ils ne se cumulent pas encore avec les modèles brouillons (décodage spéculatif) ; les modèles qui gardent par conception une petite mémoire y gagnent peu ; sur une carte graphique, les mots suivants d’un chat restauré peuvent différer légèrement d’une lecture neuve ; et pointer RAMen vers un llama-server standard désactive la lecture sélective."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Formules et tarifs",
        "content": [
          "**RAMen Desktop fait partie de Pro et de Lifetime ; la formule Free (0 $) couvre uniquement le service de mémoire en ligne, selon le contrat de licence du fabricant et ses notes de version 1.4.1.**"
        ],
        "columns": [
          "Formule",
          "Prix",
          "Ce qu’elle inclut"
        ],
        "rows": [
          {
            "Formule": "Free",
            "Prix": "0 $",
            "Ce qu’elle inclut": "50 notes, 3 faits essentiels, 2 applis connectées, 3 sauvegardes de chats Endless par mois ; pas de RAMen Desktop"
          },
          {
            "Formule": "Pro",
            "Prix": "1,99 $ par mois ou 19 $ par an",
            "Ce qu’elle inclut": "Tout, y compris RAMen Desktop sur jusqu’à 3 ordinateurs ; essai de 14 jours, carte demandée au paiement"
          },
          {
            "Formule": "Lifetime",
            "Prix": "79 $ en une fois, 49 $ pour les 500 premiers acheteurs",
            "Ce qu’elle inclut": "Tout Pro pour une personne ; formulation du fabricant : « for as long as RAMen runs » (en anglais ; en substance, tant que RAMen fonctionne)"
          },
          {
            "Formule": "RAMen Cloud AI",
            "Prix": "À partir de 9,99 $ par mois ; crédits supplémentaires dès 2 $",
            "Ce qu’elle inclut": "IA optionnelle basée sur Claude pour le planificateur Bowl, facturée séparément ; inutile pour Desktop"
          },
          {
            "Formule": "Business",
            "Prix": "Non indiqué",
            "Ce qu’elle inclut": "Les notes 1.4.1 disent que le mode serveur d’équipe, une clé par personne, est fourni avec les licences business ; aucun prix n’est indiqué"
          }
        ],
        "note": "Les prix sont en dollars américains, lus sur getramenai.com le 22 décembre 2026 ; la taxe de vente est gérée au paiement par le prestataire de paiement Polar. Le fabricant dit que les détenteurs de l’offre de lancement précédente, Pro for life, la conservent. Selon le contrat de licence, quand un essai ou une formule payante prend fin, ses parties Pro s’arrêtent, y compris RAMen Desktop ; avec une clé gratuite liée au même e-mail, vous gardez votre mémoire en ligne dans les limites gratuites. La politique de remboursement prévoit 14 jours pour les formules mensuelle, annuelle et Lifetime.",
        "callouts": [
          {
            "type": "note",
            "text": "Les prix et conditions sont les déclarations publiées par le fabricant au 22 décembre 2026 et peuvent changer. Ceci n’est pas un conseil financier ou juridique ; lisez le contrat de licence et la politique de remboursement avant d’acheter."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité (en vigueur depuis le 17 novembre 2026) indique que RAMen Desktop garde vos chats sur votre ordinateur, sauf si vous le liez à RAMen Online ou choisissez un modèle cloud avec votre propre clé.** Elle énumère ce que Desktop envoie : avec une clé de licence, au démarrage, la clé, l’identifiant de la boutique et une étiquette de machine anonyme (la plateforme plus un court code dérivé de la machine, pas son nom) au prestataire de paiement Polar ; et, quand `ramen start` télécharge un modèle, une connexion à Hugging Face, qui voit votre adresse internet et le fichier demandé. La politique affirme que Desktop n’a ni analyse d’usage, ni rapport de plantage, ni suivi.",
          "RAMen Online, le service de mémoire derrière le connecteur, l’extension Chrome et `ramen online`, tourne sur Cloudflare, qui stocke les données chiffrées au repos ; la politique indique que le fabricant ne lit, ne vend, ne partage ni n’entraîne de modèle sur ce que vous y conservez. Avec un modèle cloud et votre propre clé, vos conversations vont à cette entreprise selon ses conditions ; avec RAMen Cloud AI, le contenu de Bowl va à Anthropic. L’option On my devices garde la mémoire sur votre propre ordinateur. Le site web utilise Cloudflare Web Analytics sans cookies et est hébergé sur GitHub Pages, et les achats passent par Polar, qui transmet au fabricant votre nom, votre adresse e-mail, votre pays et ce que vous avez acheté."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du fabricant, pas des résultats d’audit, et PromptQuorum n’a pas inspecté le trafic réseau. La page de sécurité du fabricant indique qu’une revue de sécurité complète du code a été faite le 14 novembre 2026 ; il s’agit également d’une déclaration du fabricant. Aucun dépôt public de code source de Desktop n’a été trouvé : les affirmations ne peuvent donc pas être vérifiées dans le code. Cette section n’est pas un conseil juridique : consultez la politique de confidentialité et vos propres obligations, par exemple au titre du RGPD ou des règles de votre entreprise, avant de confier des données de clients à un outil."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’outil",
        "items": [
          "**Les utilisateurs d’agents de code** qui font tourner Cline, Continue, Aider ou OpenCode sur un modèle local et perdent du temps quand une longue session doit être relue après un redémarrage.",
          "**Les propriétaires d’une machine NVIDIA RTX ou Apple silicon** qui travaillent avec de très longues conversations, là où le fabricant annonce les plus gros gains.",
          "**Les personnes qui veulent une seule mémoire pour Claude, ChatGPT et les modèles locaux** et acceptent un abonnement pour cela.",
          "**Les acheteurs prudents** qui veulent tester l’essai de 14 jours avant de payer ; l’essai demande une carte et, selon le fabricant, vous ne payez rien si vous annulez avant sa fin."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Tous les chiffres de benchmark et l’affirmation de réponses identiques viennent du fabricant ; PromptQuorum n’a mené aucun test et n’a trouvé aucune mesure indépendante.",
          "**Maturité.** Sept versions de Desktop sont parues entre le 6 et le 12 novembre 2026 (de la 1.0.0 à la 1.4.2) ; les notes des versions 1.4.0 (9 novembre) et 1.4.1 (11 novembre) ont modifié le périmètre de la formule gratuite, et les prix et les conditions de confidentialité ont aussi changé en moins de six semaines après la première version ; attendez-vous donc à d’autres changements et à l’absence d’historique durable sur la stabilité ou le support.",
          "**Code source et audit.** Aucun dépôt public de code source de Desktop ni audit tiers n’a été trouvé ; le contrat de licence interdit la rétro-ingénierie sauf là où la loi l’autorise.",
          "**Configuration requise et espace disque.** Aucun minimum de RAM, de disque ni de version du système n’est publié, et le fabricant ne donne aucun chiffre sur la taille des chats enregistrés.",
          "**Vérification de licence.** La vérification de licence au démarrage est décrite dans la politique de confidentialité, mais son trafic exact n’a pas été examiné, et la politique n’indique pas combien de temps Desktop tourne sans vérification réussie."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Le moteur open source sur lequel repose RAMen ; l’enregistrement et la restauration des emplacements sont manuels"
          },
          {
            "Appli": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Lanceur de modèles open source avec bibliothèque de modèles et API locale"
          },
          {
            "Appli": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence principale": "Appli de bureau avec chat intégré et navigateur de modèles"
          },
          {
            "Appli": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Fork de llama.cpp en un seul fichier avec chat et interface d’écriture intégrés"
          },
          {
            "Appli": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "Plateformes": "README : testé sur Mac ; Linux attendu ; Windows non testé",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Assistant Python qui automatise l’enregistrement et la restauration des emplacements de llama-server ; dernier push le 7 juillet 2026"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "La formule gratuite de RAMen suffit-elle pour exécuter des modèles locaux ?",
            "a": "Non. Selon le contrat de licence du fabricant et ses notes de version 1.4.1 du 11 novembre 2026, RAMen Desktop fait partie de Pro, de Lifetime et de l’essai de 14 jours, et une clé Free couvre uniquement les fonctions de mémoire en ligne et de sauvegarde de chats dans vos applis d’IA. La formule Free comprend 50 notes, 3 faits essentiels, 2 applis connectées et 3 sauvegardes de chats Endless par mois."
          },
          {
            "q": "Que se passe-t-il quand mon essai ou ma formule se termine ?",
            "a": "Le contrat de licence dit que les parties Pro s’arrêtent à la fin d’un essai ou d’une formule payante, y compris RAMen Desktop, et les notes de version 1.4.1 indiquent que RAMen demande alors une formule active. Une clé gratuite liée au même e-mail garde votre mémoire en ligne dans les limites gratuites. PromptQuorum n’a trouvé aucune déclaration sur le sort des fichiers de chat déjà enregistrés sur le disque, que l’installateur situe dans `~/.context-engine`."
          },
          {
            "q": "RAMen a-t-il une API ?",
            "a": "Oui, une API locale. RAMen Desktop sert depuis votre ordinateur des API à la manière d’OpenAI, d’Anthropic Messages et d’Ollama, par défaut à `http://127.0.0.1:8090/v1`, et `ramen connect` configure Cline, Continue, Aider, OpenCode et Open WebUI. Les notes 1.4.1 ajoutent un mode serveur d’équipe avec une clé par personne, qui, selon le fabricant, est fourni avec les licences business de RAMen."
          },
          {
            "q": "RAMen est-il open source, et est-il sur GitHub ?",
            "a": "Aucun dépôt public de code source de RAMen Desktop n’a été trouvé. Le dépôt GitHub [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) héberge uniquement des paquets de téléchargement et des notes de version. Le connecteur RAMen, [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp), et les plugins Claude Code, [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins), sont des dépôts distincts dont la licence indiquée est MIT ; Desktop repose sur llama.cpp (MIT)."
          },
          {
            "q": "La lecture sélective change-t-elle les réponses d’un modèle ?",
            "a": "Le fabricant indique obtenir les mêmes réponses qu’avec l’attention complète jusqu’à 64K jetons dans ses tests de recherche de détails, avec un modèle, et dit que le raisonnement long n’est pas encore mesuré. Il note aussi que, sur une carte graphique, les mots suivants d’un chat restauré peuvent différer légèrement d’une lecture neuve. Ce sont des tests du fabricant, non vérifiés de façon indépendante."
          },
          {
            "q": "RAMen fonctionne-t-il hors ligne ?",
            "a": "Une fois un modèle sur le disque, RAMen Desktop l’exécute sur votre ordinateur. Selon la politique de confidentialité (en vigueur depuis le 17 novembre 2026), il envoie des données pour la vérification de licence au démarrage avec une clé et pour les téléchargements de modèles depuis Hugging Face, ainsi que pour des liaisons facultatives : RAMen Online, un modèle cloud avec votre propre clé ou une appli comme Claude Desktop qui lit des réponses via `ramen mcp`. La politique indique que rien d’autre n’est envoyé (et affirme que Desktop n’a ni analyse d’usage, ni rapports de plantage, ni suivi) ; PromptQuorum ne l’a pas vérifié. Elle n’indique pas combien de temps Desktop tourne sans vérification de licence réussie ; testez donc votre usage hors ligne avant de vous y fier."
          },
          {
            "q": "Quel espace disque les chats enregistrés demandent-ils ?",
            "a": "Le fabricant ne publie aucun chiffre. Un chat enregistré contient la mémoire de travail du modèle (le cache KV), qui grandit avec la longueur du chat et la taille du modèle. À titre d’ordre de grandeur seulement, le README de l’outil open source stillwarm estime environ 4.3 Go pour une session de 32K jetons avec un modèle 8B ; les fichiers propres à RAMen peuvent différer. Les chats enregistrés se trouvent dans `~/.context-engine`."
          },
          {
            "q": "Puis-je enregistrer et restaurer des chats sans RAMen ?",
            "a": "Oui, à la main. Le llama-server de llama.cpp peut enregistrer et restaurer le cache KV d’un emplacement avec `--slot-save-path` et son API des slots, comme le montre un [tutoriel de la communauté](https://github.com/ggml-org/llama.cpp/discussions/13606), et stillwarm l’automatise pour llama-server uniquement ; d’après son README, Ollama et LM Studio n’ont pas les points d’accès aux slots. La promesse de RAMen est de le faire automatiquement pour chaque chat."
          },
          {
            "q": "RAMen est-il la même chose que Ramen AI ?",
            "a": "Non. D’autres produits portent des noms proches ; par exemple, AIbase répertorie un autre kit, [Ramen AI](https://www.aibase.com/tool/27294), pour la classification de contenu de LLM. Cette page porte sur RAMen de NEOTECH Inc. sur [getramenai.com](https://getramenai.com), la suite de mémoire avec l’appli Desktop fondée sur llama.cpp."
          },
          {
            "q": "RAMen est-il fait par l’équipe de llama.cpp ?",
            "a": "Non. NEOTECH Inc. édite RAMen et dit que RAMen Desktop repose sur llama.cpp, dont la licence MIT est fournie avec lui ; le projet llama.cpp lui-même est un projet open source distinct."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RAMen Desktop est une couche propriétaire sur llama.cpp qui enregistre les chats sur le disque et, d’après les mesures du fabricant, reprend des sessions d’agents en quelques secondes et accélère de très longues conversations sur des machines NVIDIA et Apple silicon. Il fait partie d’un abonnement : la formule gratuite ne l’inclut pas, et Pro coûte 1,99 $ par mois après un essai de 14 jours qui demande une carte. En face, il n’existe pas de dépôt public de code source de Desktop, ses formules et conditions ont changé à plusieurs reprises après la première version (notes des versions 1.4.0 du 9 novembre et 1.4.1 du 11 novembre 2026), l’usage payant contacte un serveur de licences au démarrage et tous les chiffres de performance viennent du fabricant. Il convient à ceux qui font tourner de longs chats locaux ou des agents de code et acceptent un abonnement après un essai ; qui a besoin d’une confidentialité auditée, de vitesses vérifiées ou d’un outil local gratuit devrait d’abord comparer l’enregistrement des slots de llama.cpp, Ollama et KoboldCpp."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web et formules de RAMen](https://getramenai.com) — formules, plateformes et FAQ, vérifié le 22 décembre 2026.",
          "[Comment fonctionne RAMen](https://getramenai.com/how-it-works.html) — mémoire de session de Desktop, lecture sélective, benchmarks du fabricant et limites, vérifié le 22 décembre 2026.",
          "[Journal des modifications de RAMen](https://getramenai.com/changelog.html) — entrée la plus récente du 17 novembre 2026, vérifié le 22 décembre 2026.",
          "[Politique de confidentialité de RAMen](https://getramenai.com/privacy.html) — données envoyées et conservées, en vigueur depuis le 17 novembre 2026, vérifié le 22 décembre 2026.",
          "[Contrat de licence de RAMen](https://getramenai.com/terms.html) — formules, limites de la formule gratuite et ce qui s’arrête à la fin d’une formule, vérifié le 22 décembre 2026.",
          "[Politique de remboursement de RAMen](https://getramenai.com/refunds.html) — délais de remboursement, vérifié le 22 décembre 2026.",
          "[Page de sécurité de RAMen](https://getramenai.com/security.html) — la déclaration du fabricant sur sa revue de sécurité, mise à jour le 14 novembre 2026, vérifié le 22 décembre 2026.",
          "[RAMen sur GitHub Releases](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2, publié le 12 novembre 2026, avec les notes de version 1.1.0 à 1.4.1, vérifié le 22 décembre 2026.",
          "[Tutoriel d’enregistrement et de restauration des slots de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/13606) — réutilisation manuelle du cache KV avec llama-server, vérifié le 22 décembre 2026.",
          "[stillwarm sur GitHub](https://github.com/vimalnakrani08/stillwarm) — assistant sous licence MIT pour l’enregistrement des slots de llama-server, dernier push le 7 juillet 2026, vérifié le 22 décembre 2026.",
          "[AIbase : Ramen AI](https://www.aibase.com/tool/27294) — un autre produit au nom proche, vérifié le 22 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur open source sous RAMen.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un lanceur de modèles locaux open source avec API locale.",
          "[Test de LM Studio](/fr/power-local-llm/lm-studio-review) — une appli de bureau pour exécuter des modèles locaux avec une interface de chat.",
          "[Test de KoboldCpp](/fr/power-local-llm/koboldcpp-review) — un fork de llama.cpp en un seul fichier avec interface de chat.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-ja.webp",
    "title": "RAMenレビュー：llama.cpp向けローカルセッションメモリ、プラン、プライバシー",
    "seoTitle": "RAMenレビュー：ローカルAIメモリ、料金、API",
    "intro": "RAMenは、NEOTECH Inc.が提供するサブスクリプション型のメモリスイートです。ローカル側のRAMen Desktopは、独自のプロプライエタリなllama.cppビルドでモデルをお使いのパソコン上で実行し、すべてのチャットをディスクに保存し、メーカーによると、再起動後も数秒で開き直せて、長いチャットも速いままです。Apple siliconのMac、Windows 10と11、Linuxで動作し、OpenAI、Anthropic、Ollama形式のローカルAPIを備え、ProまたはLifetimeプラン、あるいは14日間のトライアルが必要です。無料プランはオンラインのメモリサービスのみが対象です。本レビューでは、何をインストールするのか、いくらかかるのか、データがどこへ送られるのか、そしてどの主張がメーカー自身の測定だけに基づいているのかを取り上げます。",
    "metaDescription": "RAMenレビュー：ローカルAIのチャットを保存するllama.cpp搭載デスクトップアプリとオンラインのメモリサービス。有料プラン、無料プランの制限、API、プライバシーを解説。",
    "twitterDescription": "RAMenレビュー：すべてのチャットをディスクに保存し、メーカーによると長いチャットを高速化するローカルllama.cppアプリ。無料プランにデスクトップアプリは含まれません。料金、API、プライバシー。",
    "audience": "長いチャットやコーディングエージェントでローカルモデルを動かし、RAMen Desktopが何をインストールし、いくらかかり、ネットワークへ何を送るのか、またどの速度の主張がメーカー自身のものなのかを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RAMenレビュー",
    "targetKeywords": [
      "ramen ai レビュー",
      "ramen ソフトウェア",
      "ramen api",
      "ramen アプリ",
      "ramen llama.cpp",
      "ローカルLLM セッションメモリ",
      "llama.cpp KVキャッシュ 保存 復元",
      "getramenai",
      "ramen 料金"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktopは、メーカーによると各ローカルチャットをディスクに保存して数秒で開き直せるようにするプロプライエタリなllama.cppビルドで、無料プランではなくProまたはLifetimeプラン、もしくはトライアルが必要です。** 速度の数値はメーカー自身のもので、ここでは検証していません。",
    "quickAnswerTop": {
      "ja": {
        "question": "RAMenはモデルを自分のパソコン上で実行しますか？",
        "answer": "RAMen Desktopについては、メーカーによると実行します。同梱のllama.cppサーバーをお使いのマシンで起動し、プライバシーポリシーでは、RAMen Onlineに連携するか自分のクラウドモデルのキーを追加しない限り、チャットはパソコン内にとどまるとされています。DesktopにはProまたはLifetimeプラン、もしくは14日間のトライアルが必要で、無料プランはオンラインのメモリサービスのみが対象です。",
        "bullets": [
          "`http://127.0.0.1:8090/v1`でOpenAI、Anthropic、OllamaのAPIに対応し、`ramen connect`がCline、Continue、Aider、OpenCode、Open WebUIを自動で設定します。",
          "任意のGGUFモデルを使えるほか、OllamaやLM Studioでダウンロード済みのモデルも再利用でき、`ramen start`にお使いのパソコンに合うモデルを選ばせることもできます。",
          "メーカーの速度結果はNVIDIAカードとApple siliconのMacが対象で、Macで約16Kトークン、NVIDIAカードで21Kから42Kトークンを下回る場合、RAMenは通常のアテンションのままです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "RAMenとは",
        "anchor": "what-is-ramen"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "使い始めるには",
        "anchor": "getting-started"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "プランと料金",
        "anchor": "pricing"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "おすすめできる人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合・代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMenはプロプライエタリなスイートで、そのローカル部分であるRAMen Desktopはllama.cppをラップしてローカルAIのチャットをディスクに保存し、メーカーによると長い会話を高速化します。DesktopにはProまたはLifetimeプラン、もしくは14日間のトライアルが必要です。"
          },
          {
            "type": "plain-terms",
            "text": "1行のコマンドでインストールして起動し、コーディングエージェントやチャットアプリをそこへ向けます。メーカーによると、RAMenが各会話を記憶するので、再起動後にモデルが会話を読み直すのを待つ必要がありません。"
          }
        ],
        "items": [
          "メンテナンス：メーカーの変更履歴の最終更新は2026年11月17日で、RAMen Desktopの最新ビルド1.4.2は2026年11月12日に公開されているため、放置プロジェクトの警告は当てはまりません（2026年12月22日確認）。",
          "費用：無料プラン（$0）はオンラインのメモリサービスのみが対象です。RAMen DesktopはPro（月$1.99または年$19、カード登録が必要な14日間のトライアル付き）とLifetime（$79、最初の500人は$49）に含まれます。",
          "インストール：どのシステムでもターミナルの1行コマンドで行います。ダブルクリックのインストーラーも、アプリストアへの掲載もありません。",
          "データ：メーカーのプライバシーポリシーによると、RAMen Onlineや自分のキーを使ったクラウドモデルに連携しない限り、Desktopはチャットをパソコン内に保持します。起動時には決済事業者のPolarへライセンス確認が送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、[getramenai.com](https://getramenai.com)（ホーム、how-it-works、変更履歴、プライバシーポリシー、ライセンス契約、返金ポリシー）、インストールスクリプト、GitHubのリリースデータに基づき、2026年12月22日に確認しました。PromptQuorumはRAMenをインストール、実行、ベンチマークしていないため、速度、安定性、回答品質は評価していません。創業者は2026年11月6日時点（バージョン1.0.0）でこの項目を確認しました。プラン、価格、条件はその後更新されており、創業者による再確認は行われていません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "RAMenとは",
        "content": [
          "**RAMenはNEOTECH Inc.のメモリスイートで、2つの側面があります。ClaudeやChatGPTなどのAIアプリ向けのオンラインメモリサービスと、ローカルモデル系ツールの多くが基盤とするオープンソースのエンジンllama.cppでモデルを動かすローカルアプリ、RAMen Desktopです。** 本レビューでは、ローカルAI側のDesktopを扱います。メーカーのページによると、独自のllama.cppビルド（MITライセンス）を同梱し、2つの機能を加えています。会話ごとにモデルの作業メモリ（KVキャッシュ）をディスクへ保存して会話の再開時に復元すること、そして新しい単語ごとに長い会話の中で重要な部分だけを読むことです。",
          "メーカーのhow-it-worksページには、llama.cppはすでにチャットを手作業で保存でき、RAMenはそれをすべてのチャットに対して行う、と記されています。Desktopはライセンス契約に基づくプロプライエタリなソフトウェアで、公開ソースリポジトリは見つかりませんでした。[ramen-releases](https://github.com/MatthewLeibel/ramen-releases)リポジトリが置いているのは、ダウンロードパッケージとリリースノートだけです。RAMenのコネクターとClaude Codeプラグインは別のリポジトリにあり、記載されているライセンスはMITです。",
          "似た名前の製品は他にもあります。たとえばAIbaseは、コンテンツ分類向けの別の[Ramen AI](https://www.aibase.com/tool/27294)ツールキットを掲載しています。このページが扱うのは、NEOTECH Inc.のRAMenです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**RAMen Desktopはシステムごとに1つのコマンドでターミナルからインストールします。パッケージはGitHub Releasesに置かれており、グラフィカルなインストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac（Apple silicon）",
            "入手方法": "ターミナル：`curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "項目": "Linux（x64、ARM64）",
            "入手方法": "同じコマンド。`nvidia-smi`が動けばNVIDIA向けビルド、そうでなければCPU向け"
          },
          {
            "項目": "Windows 10/11（x64）",
            "入手方法": "PowerShell：`irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "項目": "手動ダウンロード",
            "入手方法": "[GitHubのRAMenリリース](https://github.com/MatthewLeibel/ramen-releases/releases/latest)、.sha256チェックサム付きの.tar.gzまたは.zip"
          },
          {
            "項目": "スマートフォン",
            "入手方法": "一般向けアプリはなし。[AndroidとiPhone](https://getramenai.com/developers.html)向けの開発者キットのみ"
          },
          {
            "項目": "ウェブサイトとプラン",
            "入手方法": "[getramenai.com](https://getramenai.com)"
          },
          {
            "項目": "プライバシーと規約",
            "入手方法": "[RAMenのプライバシーポリシー](https://getramenai.com/privacy.html)、[ライセンス契約](https://getramenai.com/terms.html)、[返金ポリシー](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "確認したバージョン：1.4.2（2026年11月12日）、2026年12月22日確認。ターミナルが必要です。インストール後、`ramen start`はモデルがなければダウンロードし、RAMenをバックグラウンドで起動します。インストーラーはシェルのPATHに`~/.ramen/bin`を追加し、保存したチャットを`~/.context-engine`に置きます。インストーラー自身の案内では、`rm -rf ~/.ramen`でプログラムを削除できます。スクリプトをそのままシェルに渡すと、インターネット上のコードを実行することになるため、事前にスクリプトを読んでください。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**メーカーは最小RAM、ディスク容量、OSバージョンを示しておらず、公開されているテストは16 GBのMac mini M2 Pro、RTX A6000、RTX 4090、NVIDIA L4で実施されています。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Mac",
            "情報源の記載": "Apple silicon（M1以降）のみ。インストーラーはIntel Macを拒否します"
          },
          {
            "項目": "Windows",
            "情報源の記載": "Windows 10と11の64ビット。CPU向けビルドがあり、NVIDIA GPUを検出するとNVIDIA（CUDA）向けビルドも使われます"
          },
          {
            "項目": "Linux",
            "情報源の記載": "x64（CPU、NVIDIA、および`RAMEN_VULKAN=1`によるAMDとIntel Arc向けのVulkanプレビュー）とARM64（CPU、および1.4.2以降はDGX SparkとJetson向けのCUDAビルド）"
          },
          {
            "項目": "CPUのみのマシン",
            "情報源の記載": "WindowsとLinuxにはCPU向けビルドがありますが、公開されている速度結果はNVIDIAカードとApple siliconのMacのみです"
          },
          {
            "項目": "モデル",
            "情報源の記載": "任意のGGUFモデル、OllamaやLM Studioでダウンロード済みのモデル、またはRAMenが選んでダウンロードするモデル。モデルのライセンスは各モデル提供元のものです"
          },
          {
            "項目": "プラン",
            "情報源の記載": "DesktopにはProまたはLifetimeのライセンスキー、または14日間のトライアルが必要で、Polarストアで購入します"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "使い始めるには",
        "content": [
          "**手順はメーカーのページに沿ったもので、PromptQuorumは実行していません。**"
        ],
        "numberedItems": [
          {
            "title": "インストーラーを実行する",
            "whyItMatters": "お使いのシステム向けの1行コマンドを使います。スクリプトはパッケージをダウンロードし、インストール前にSHA-256チェックサムを検証します。"
          },
          {
            "title": "RAMenを起動する",
            "whyItMatters": "`ramen start`がパソコンに合うモデルを探してHugging Faceからダウンロードし、バックグラウンドで動作します。すでにあるGGUFファイルやOllama、LM Studioのモデルを指定することもできます。"
          },
          {
            "title": "アプリを接続する",
            "whyItMatters": "`ramen connect cline`（またはcontinue、aider、opencode、openwebui）でツールを設定します。`ramen claude`と`ramen connect codex`はローカルモデルでClaude CodeとCodexを起動します。OpenAI APIに対応するものなら、ローカルのエンドポイントを使えます。"
          },
          {
            "title": "トライアルを始めるかプランを有効化する",
            "whyItMatters": "`ramen activate YOUR-KEY`でProまたはLifetimeのキーを使ってDesktopを有効にします。無料キーではDesktopは有効になりません。14日間のトライアルは決済時にカードの入力が必要です。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてメーカーの説明です。速度と品質の数値は2026年11月のメーカー自身の測定で、設定ごとに1回の実行であり、独立したテストではありません。**"
        ],
        "items": [
          "**セッションメモリ。**RAMen Desktopは各会話のKVキャッシュを作業中にディスクへ保存し、再起動後も含め会話の再開時に復元します。多くのチャットとエージェントが少数のアクティブなGPUスロットを共有し、残りはディスクで待機します。メーカーによると、Mac mini M2 ProでQwen3 4Bの69,864トークンのチャットを開き直すのに、12.7分の読み直しの代わりに3.7秒、NVIDIA L4で104,744トークンのチャットを220秒の代わりに1.8秒で済んだとのことです。",
          "**選択的な読み取り。**新しい1語ごとにメモリ全体を読む代わりに、RAMenは各ブロックの要約を持ち、約8,000トークン分に加えて会話の冒頭と直近の部分を読みます。お使いのマシンで速くなる長さを超えたときだけ有効になり、Macで約16K、NVIDIAカードで21Kから42Kトークンを下回る場合は通常のアテンションのままです。メーカーによると、1つのモデルでの詳細検索テストでは64Kトークンまで完全なアテンションと同じ回答でした。",
          "**メーカーのベンチマーク。**長い会話での書き込み速度は、RTX A6000（Qwen3 32B、87Kトークン）で毎秒8.4から20.4トークン、RTX 4090（Qwen3 4B、224Kトークン）で31から88、Mac mini M2 Pro（Qwen3 4B、81Kトークン）で7.4から22.6に上がりました。NVIDIA L4でQwen3 4B、128Kトークンでは、16ビットで9.1と42.2でした。",
          "**小さなメモリで大きなモデル。**Proでは、16 GBのMac mini M2 Proでgpt-oss 120B（63 GB）のようなメモリより大きいMixture-of-Expertsモデルが、RAMen独自のエキスパートキャッシュで動きます。メーカーはプロンプトの読み取りが毎秒14から62トークン、書き込みが1.9から2.8トークンになったと測定し、大きなモデルはバックグラウンドやエージェント作業に向くとしています。",
          "**ローカルモデルでのコーディングツール。**`ramen claude`はパソコン上のモデルでClaude Codeを起動し、`ramen connect codex`はCodexプロファイルを追加します。リリースノートには、ローカルモデルはAnthropicやOpenAI自身のモデルよりはるかに能力が低いため、より簡単な作業に向くと記されています。",
          "**軽量な履歴。**RAMenは過去の回答を書式なしで再送でき、古い回答はメッセージが必要とするときだけ送れます。24ターンのチャットで、メーカーはClaude Sonnet 5.5で70％、Qwen3 4Bで67％のトークン削減を測定しました。ローカルモデルでは`ramen start --lean-history on`で任意に有効にします。",
          "**アプリをまたぐメモリ（プレビュー）。**`ramen online`はパソコンをRAMen Memoryに連携し、`ramen sleep`はお使いのモデルに会話からメモを書かせます。メーカーはSleepを誤りを含み得るプレビューとしており、M2 Proで10チャットに約18分かかるとしています。",
          "**メーカーが示す制限。**長いチャットの高速化で速くなるのは書き込みであり、新しい長いプロンプトの最初の読み取りではありません。ドラフトモデル（投機的デコーディング）とはまだ併用できません。設計上メモリが小さいモデルでは効果が小さく、グラフィックスカードでは、復元したチャットの次の単語が新規に読み込んだ場合とわずかに異なることがあります。また、RAMenを通常のllama-serverに向けると選択的な読み取りはオフになります。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "プランと料金",
        "content": [
          "**RAMen DesktopはProとLifetimeに含まれ、Freeプラン（$0）はオンラインのメモリサービスのみが対象です。メーカーのライセンス契約と1.4.1のリリースノートによります。**"
        ],
        "columns": [
          "プラン",
          "価格",
          "内容"
        ],
        "rows": [
          {
            "プラン": "Free",
            "価格": "$0",
            "内容": "ノート50件、必須の事実3件、接続アプリ2つ、Endlessチャット保存は月3回。RAMen Desktopは含まれません"
          },
          {
            "プラン": "Pro",
            "価格": "月$1.99または年$19",
            "内容": "RAMen Desktop（最大3台のパソコン）を含むすべて。14日間のトライアル、決済時にカードが必要"
          },
          {
            "プラン": "Lifetime",
            "価格": "一括$79、最初の500人は$49",
            "内容": "1人分のProの全機能。メーカーの表現は「for as long as RAMen runs」（英語。RAMenが稼働する限り、の意）"
          },
          {
            "プラン": "RAMen Cloud AI",
            "価格": "月$9.99から。追加クレジットは$2から",
            "内容": "BowlプランナーのためのClaudeベースの任意のAIで、別料金。Desktopには不要"
          },
          {
            "プラン": "Business",
            "価格": "記載なし",
            "内容": "1.4.1のノートでは、1人1キーのチーム向けサーバーモードはビジネスライセンスに付属するとされていますが、価格は記載されていません"
          }
        ],
        "note": "価格は米ドルで、2026年12月22日にgetramenai.comで確認したものです。売上税は決済事業者のPolarが決済時に処理します。メーカーによると、以前のローンチ特典であるPro for lifeの保有者はそれを維持できます。ライセンス契約では、トライアルまたは有料プランが終了するとRAMen Desktopを含むProの部分は停止し、同じメールの無料キーがあればオンラインのメモリは無料の範囲内で残ります。返金ポリシーでは、月額、年額、Lifetimeのプランは14日間です。",
        "callouts": [
          {
            "type": "note",
            "text": "価格と条件は、2026年12月22日時点でメーカーが公表している内容で、変更されることがあります。これは金融または法律上の助言ではありません。購入前にライセンス契約と返金ポリシーをお読みください。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシー（2026年11月17日施行）によると、RAMen Onlineに連携するか自分のキーでクラウドモデルを選ばない限り、RAMen Desktopはチャットをパソコン内に保持します。** Desktopが送るものとして、ライセンスキーを使う場合は起動時にキー、ストア識別子、匿名のマシンラベル（プラットフォームとマシンから導いた短いコードで、マシン名ではありません）を決済事業者のPolarへ、`ramen start`がモデルをダウンロードするときはHugging Faceへの接続（インターネットアドレスと要求したファイルが見えます）を挙げています。ポリシーは、Desktopには分析、クラッシュレポート、トラッキングがないとしています。",
          "コネクター、Chromeアドオン、`ramen online`の背後にあるメモリサービスのRAMen OnlineはCloudflare上で動作し、データは保存時に暗号化されます。ポリシーでは、メーカーは保存された内容を読まず、販売、共有、学習に使わないとされています。クラウドモデルと自分のキーを使う場合、会話はその会社の規約に基づいてその会社へ送られます。RAMen Cloud AIではBowlの内容がAnthropicへ送られます。On my devicesオプションはメモリをお使いのパソコン内に保ちます。ウェブサイトはCookieなしのCloudflare Web Analyticsを使い、GitHub Pagesでホストされています。購入はPolar経由で、Polarはメーカーにお名前、メールアドレス、国、購入内容を渡します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはメーカーの主張であり監査結果ではなく、PromptQuorumはネットワークトラフィックを検査していません。メーカーのセキュリティページには、2026年11月14日にコードの完全なセキュリティレビューを行ったとありますが、これもメーカー自身の主張です。Desktopの公開ソースリポジトリは見つからなかったため、主張をコードで確認することはできません。この節は法的助言ではありません。顧客データをツールに入力する前に、プライバシーポリシーと、GDPRや社内規則などご自身の義務を確認してください。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "おすすめできる人",
        "items": [
          "**コーディングエージェントのユーザー**：Cline、Continue、Aider、OpenCodeをローカルモデルで使い、再起動後に長いセッションを読み直す時間が惜しい方。",
          "**NVIDIA RTXまたはApple siliconのマシンをお持ちの方**：メーカーが最大の効果を報告している非常に長い会話を扱う方。",
          "**Claude、ChatGPT、ローカルモデルで1つのメモリを使いたい方**：そのためにサブスクリプションを受け入れられる方。",
          "**慎重に検討したい方**：支払う前に14日間のトライアルを試したい方。トライアルにはカードが必要で、メーカーによると終了前にキャンセルすれば支払いは発生しません。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度と品質。**ベンチマークの数値と回答が同一であるという主張はすべてメーカーによるもので、PromptQuorumはテストを行っておらず、独立した測定も見つけられませんでした。",
          "**成熟度。**2026年11月6日から12日の間にDesktopの7つのリリース（1.0.0から1.4.2）が出ており、1.4.0（11月9日）と1.4.1（11月11日）のリリースノートで無料プランの範囲が変わったほか、価格とプライバシー条件も最初のリリースから6週間以内に変わっています。今後も変更があり得る一方、安定性やサポートの長期的な実績はありません。",
          "**ソースと監査。**Desktopの公開ソースリポジトリも第三者監査も見つかりませんでした。ライセンス契約は、法律が認める場合を除きリバースエンジニアリングを禁じています。",
          "**動作要件とディスク使用量。**最小RAM、ディスク容量、OSバージョンは公表されておらず、保存したチャットのサイズについてもメーカーは数値を示していません。",
          "**ライセンス確認。**起動時のライセンス確認はプライバシーポリシーに記載されていますが、その具体的な通信は検査しておらず、確認に成功しないままDesktopがどれだけ動作し続けるかはポリシーに書かれていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "RAMenの土台となるオープンソースのエンジン。スロットの保存と復元は手動"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "モデルライブラリとローカルAPIを備えたオープンソースのモデル実行ツール"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／プロプライエタリ",
            "主な違い": "チャットとモデルブラウザーを内蔵したデスクトップアプリ"
          },
          {
            "アプリ": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "チャットと執筆用インターフェースを内蔵した単一ファイルのllama.cppフォーク"
          },
          {
            "アプリ": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "対応環境": "README記載：Macで検証、Linuxは想定、Windowsは未検証",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "llama-serverのスロット保存と復元を自動化するPythonヘルパー。最終pushは2026年7月7日"
          }
        ],
        "note": "選ぶ前に、各アプリの現在の価格、ライセンス、対応環境を公式ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "RAMenの無料プランでローカルモデルを動かせますか？",
            "a": "いいえ。メーカーのライセンス契約と2026年11月11日の1.4.1リリースノートによると、RAMen DesktopはPro、Lifetime、14日間のトライアルに含まれ、Freeキーが対象とするのはAIアプリでのオンラインメモリとチャット保存機能のみです。Freeプランには、ノート50件、必須の事実3件、接続アプリ2つ、Endlessチャット保存が月3回含まれます。"
          },
          {
            "q": "トライアルやプランが終了するとどうなりますか？",
            "a": "ライセンス契約では、トライアルまたは有料プランが終了するとRAMen Desktopを含むProの部分が停止するとされ、1.4.1のリリースノートでは、その後RAMenは有効なプランを求めるとされています。同じメールの無料キーがあれば、オンラインのメモリは無料の範囲内で残ります。すでにディスクに保存されたチャットファイル（インストーラーによれば`~/.context-engine`にあります）がどうなるかについての記述は、PromptQuorumでは見つかりませんでした。"
          },
          {
            "q": "RAMenにAPIはありますか？",
            "a": "はい、ローカルAPIがあります。RAMen Desktopはお使いのパソコンから、OpenAI、Anthropic Messages、Ollama形式のAPIを、既定では`http://127.0.0.1:8090/v1`で提供し、`ramen connect`がCline、Continue、Aider、OpenCode、Open WebUIを設定します。1.4.1のノートには、1人1キーのチーム向けサーバーモードが加わり、メーカーによればRAMenのビジネスライセンスに付属します。"
          },
          {
            "q": "RAMenはオープンソースですか？GitHubにありますか？",
            "a": "RAMen Desktopの公開ソースリポジトリは見つかりませんでした。GitHubの[ramen-releases](https://github.com/MatthewLeibel/ramen-releases)リポジトリが置いているのは、ダウンロードパッケージとリリースノートだけです。RAMenのコネクター[ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp)とClaude Codeプラグイン[ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins)は別のリポジトリで、記載されているライセンスはMITです。DesktopはMITライセンスのllama.cppを土台にしています。"
          },
          {
            "q": "選択的な読み取りでモデルの回答は変わりますか？",
            "a": "メーカーは、1つのモデルでの詳細検索テストで64Kトークンまで完全なアテンションと同じ回答だったと報告し、長い推論はまだ測定していないとしています。また、グラフィックスカードでは復元したチャットの次の単語が新規に読み込んだ場合とわずかに異なることがあるとも述べています。これらはメーカーのテストであり、独立した検証は行われていません。"
          },
          {
            "q": "RAMenはオフラインで使えますか？",
            "a": "モデルがディスクにあれば、RAMen Desktopはお使いのパソコン上でそれを実行します。プライバシーポリシー（2026年11月17日施行）によると、データを送るのは、キー使用時の起動時のライセンス確認、Hugging Faceからのモデルのダウンロード、そして任意の連携（RAMen Online、ご自身のキーを使うクラウドモデル、`ramen mcp`経由で回答を読み取るClaude Desktopなどのアプリ）の場合です。ポリシーはこれ以外は送らないとしており（Desktopにはアナリティクス、クラッシュレポート、トラッキングがないとも記載）、PromptQuorumは確認していません。ライセンス確認に成功しないままDesktopがどれだけ動作するかはポリシーに書かれていないため、頼る前にオフラインでの使い方を試してください。"
          },
          {
            "q": "保存したチャットにはどれくらいのディスク容量が必要ですか？",
            "a": "メーカーは数値を公表していません。保存したチャットにはモデルの作業メモリ（KVキャッシュ）が含まれ、チャットの長さとモデルのサイズに応じて増えます。目安としてのみ、オープンソースのツールstillwarmのREADMEは、8Bモデルで32Kトークンのセッションにつき約4.3 GBと見積もっています。RAMen自身のファイルは異なる可能性があります。保存したチャットは`~/.context-engine`にあります。"
          },
          {
            "q": "RAMenなしでチャットを保存・復元できますか？",
            "a": "はい、手作業で可能です。llama.cppのllama-serverは、`--slot-save-path`とスロットAPIでスロットのKVキャッシュを保存・復元でき、[コミュニティのチュートリアル](https://github.com/ggml-org/llama.cpp/discussions/13606)がその方法を示しています。stillwarmはこれをllama-server専用に自動化しており、READMEによればOllamaとLM Studioにはスロットのエンドポイントがありません。RAMenの売りは、これをすべてのチャットで自動的に行うことです。"
          },
          {
            "q": "RAMenはRamen AIと同じですか？",
            "a": "いいえ。似た名前の製品は他にもあります。たとえばAIbaseは、LLMコンテンツの分類向けの別の[Ramen AI](https://www.aibase.com/tool/27294)ツールキットを掲載しています。このページが扱うのは、[getramenai.com](https://getramenai.com)のNEOTECH Inc.のRAMen、つまりllama.cppベースのDesktopアプリを備えたメモリスイートです。"
          },
          {
            "q": "RAMenはllama.cppのチームが作っていますか？",
            "a": "いいえ。RAMenを作っているのはNEOTECH Inc.で、RAMen Desktopはllama.cppを土台にしており、そのMITライセンスが同梱されているとしています。llama.cpp自体は別のオープンソースプロジェクトです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "RAMen Desktopはllama.cppの上に載るプロプライエタリな層で、チャットをディスクに保存し、メーカーの測定ではエージェントのセッションを数秒で再開し、NVIDIAとApple siliconのマシンで非常に長い会話を高速化します。サブスクリプションの一部で、無料プランには含まれず、Proはカードが必要な14日間のトライアルのあと月$1.99です。一方で、Desktopの公開ソースリポジトリはなく、プランと条件は最初のリリース後に何度も変わり（リリースノートの1.4.0は2026年11月9日、1.4.1は11月11日）、有料利用では起動時にライセンスサーバーへ接続し、性能の数値はすべてメーカー自身のものです。長いローカルチャットやコーディングエージェントを動かし、トライアルのあとサブスクリプションを受け入れられる方に向いています。監査済みのプライバシー、検証された速度の主張、無料のローカルツールが必要な方は、まずllama.cppのスロット保存、Ollama、KoboldCppを比較してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[RAMenのウェブサイトとプラン](https://getramenai.com) — プラン、対応環境、FAQ、2026年12月22日確認。",
          "[RAMenのしくみ](https://getramenai.com/how-it-works.html) — Desktopのセッションメモリ、選択的な読み取り、メーカーのベンチマークと制限、2026年12月22日確認。",
          "[RAMenの変更履歴](https://getramenai.com/changelog.html) — 最新のエントリーは2026年11月17日、2026年12月22日確認。",
          "[RAMenのプライバシーポリシー](https://getramenai.com/privacy.html) — 送信・保持されるデータ、2026年11月17日施行、2026年12月22日確認。",
          "[RAMenのライセンス契約](https://getramenai.com/terms.html) — プラン、Freeプランの制限、プラン終了時に停止するもの、2026年12月22日確認。",
          "[RAMenの返金ポリシー](https://getramenai.com/refunds.html) — 返金期間、2026年12月22日確認。",
          "[RAMenのセキュリティページ](https://getramenai.com/security.html) — メーカーのセキュリティレビューに関する記載、2026年11月14日更新、2026年12月22日確認。",
          "[GitHubのRAMenリリース](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2、2026年11月12日公開、1.1.0から1.4.1のリリースノート付き、2026年12月22日確認。",
          "[llama.cppのスロット保存・復元チュートリアル](https://github.com/ggml-org/llama.cpp/discussions/13606) — llama-serverでのKVキャッシュの手動再利用、2026年12月22日確認。",
          "[GitHubのstillwarm](https://github.com/vimalnakrani08/stillwarm) — llama-serverのスロット保存用のMITライセンスのヘルパー、最終pushは2026年7月7日、2026年12月22日確認。",
          "[AIbase：Ramen AI](https://www.aibase.com/tool/27294) — 似た名前の別製品、2026年12月22日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[llama.cpp解説](/ja/power-local-llm/llama-cpp-explained) — RAMenの土台となるオープンソースのエンジン。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカルAPIを備えたオープンソースのローカルモデル実行ツール。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — チャット画面でローカルモデルを動かすデスクトップアプリ。",
          "[KoboldCppレビュー](/ja/power-local-llm/koboldcpp-review) — チャット画面を備えた単一ファイルのllama.cppフォーク。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-pt.webp",
    "title": "Análise do RAMen: memória de sessão local para llama.cpp, planos e privacidade",
    "seoTitle": "Análise do RAMen: memória de IA local, preços e API",
    "intro": "O RAMen é uma suíte de memória por assinatura da NEOTECH Inc. A parte local, o RAMen Desktop, executa modelos no seu computador com um build próprio e proprietário do llama.cpp, salva cada chat no disco e, segundo o fabricante, o reabre em segundos após uma reinicialização e mantém os chats longos rápidos. Funciona em Macs com Apple silicon, no Windows 10 e 11 e no Linux, oferece APIs locais no estilo da OpenAI, da Anthropic e do Ollama e exige um plano Pro ou Lifetime ou o teste de 14 dias; o plano gratuito cobre apenas o serviço de memória online. Esta análise mostra o que você instala, quanto custa, para onde vão seus dados e quais afirmações se apoiam só nas medições do próprio fabricante.",
    "metaDescription": "Análise do RAMen: app desktop com llama.cpp que salva chats de IA locais. Instalação, planos pagos, limites do plano gratuito, API e privacidade.",
    "twitterDescription": "Análise do RAMen: um app local com llama.cpp que salva cada chat no disco e, segundo o fabricante, acelera chats longos. O plano gratuito não inclui o app desktop. Preços, API, privacidade.",
    "audience": "Pessoas que usam modelos locais em chats longos ou agentes de programação e querem saber o que o RAMen Desktop instala, quanto custa e o que envia pela rede, e quais números de velocidade são do próprio fabricante.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do RAMen",
    "targetKeywords": [
      "ramen ia análise",
      "ramen software",
      "ramen api",
      "ramen app",
      "ramen llama.cpp",
      "memória de sessão llm local",
      "llama.cpp kv cache salvar restaurar",
      "getramenai",
      "ramen preços"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O RAMen Desktop é um build proprietário do llama.cpp que, segundo o fabricante, salva cada chat local no disco para reabri-lo em segundos; exige um plano Pro ou Lifetime ou o teste, não o plano gratuito.** Os números de velocidade são do fabricante e não foram testados aqui.",
    "quickAnswerTop": {
      "pt": {
        "question": "O RAMen executa o modelo no meu próprio computador?",
        "answer": "Sim, no caso do RAMen Desktop, segundo o fabricante: ele inicia um servidor llama.cpp embutido na sua máquina, e a política de privacidade diz que os chats ficam no computador, a menos que você o vincule ao RAMen Online ou adicione sua própria chave de um modelo na nuvem. O Desktop exige Pro, Lifetime ou o teste de 14 dias; o plano gratuito cobre só o serviço de memória online.",
        "bullets": [
          "Ele fala as APIs da OpenAI, da Anthropic e do Ollama em `http://127.0.0.1:8090/v1`, e o `ramen connect` configura Cline, Continue, Aider, OpenCode e Open WebUI para você.",
          "Você pode usar qualquer modelo GGUF, reaproveitar modelos já baixados com o Ollama ou o LM Studio, ou deixar o `ramen start` escolher um que caiba no seu computador.",
          "Os resultados de velocidade do fabricante cobrem placas NVIDIA e um Mac com Apple silicon; abaixo de cerca de 16K tokens em Macs e de 21K a 42K em placas NVIDIA, o RAMen mantém a atenção normal."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "O que é o RAMen?",
        "anchor": "what-is-ramen"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como começar",
        "anchor": "getting-started"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Planos e preços",
        "anchor": "pricing"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O RAMen é uma suíte proprietária cuja parte local, o RAMen Desktop, envolve o llama.cpp para salvar no disco os chats de IA locais e, segundo o fabricante, acelerar conversas longas; o Desktop exige um plano Pro ou Lifetime ou o teste de 14 dias."
          },
          {
            "type": "plain-terms",
            "text": "Você instala com um comando de uma linha, inicia o programa e aponta seu agente de programação ou app de chat para ele; o RAMen memoriza cada conversa, segundo o fabricante, para que o modelo não precise relê-la após reiniciar."
          }
        ],
        "items": [
          "Manutenção: o registro de alterações do fabricante foi atualizado pela última vez em 17 de novembro de 2026 e o build mais recente do RAMen Desktop, o 1.4.2, foi publicado em 12 de novembro de 2026; por isso, nenhum aviso de projeto parado se aplica (verificado em 22 de dezembro de 2026).",
          "Custo: o plano gratuito (US$ 0) cobre só o serviço de memória online; o RAMen Desktop faz parte do Pro (US$ 1,99 por mês ou US$ 19 por ano, com teste de 14 dias que pede cartão) e do Lifetime (US$ 79, ou US$ 49 para os primeiros 500 compradores).",
          "Instalação: um comando de uma linha no terminal em qualquer sistema; não há instalador de duplo clique nem página em loja de aplicativos.",
          "Dados: segundo a política de privacidade do fabricante, o Desktop mantém os chats no seu computador, a menos que você o vincule ao RAMen Online ou a um modelo na nuvem com sua própria chave; uma verificação de licença vai ao processador de pagamentos Polar na inicialização."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia em [getramenai.com](https://getramenai.com) (página inicial, how-it-works, registro de alterações, política de privacidade, contrato de licença, política de reembolso), nos scripts de instalação e nos dados de releases do GitHub, verificados em 22 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o RAMen, portanto velocidade, estabilidade e qualidade das respostas não são avaliadas. O fundador revisou esta entrada em 6 de novembro de 2026 (versão 1.0.0). Planos, preços e termos foram atualizados depois e não foram revisados novamente pelo fundador."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "O que é o RAMen?",
        "content": [
          "**O RAMen é uma suíte de memória da NEOTECH Inc. com dois lados: um serviço de memória online para Claude, ChatGPT e outros apps de IA, e o RAMen Desktop, um app local que executa modelos pelo llama.cpp, o motor de código aberto em que a maioria das ferramentas de modelos locais se apoia.** Esta análise trata do Desktop, a parte de IA local. Segundo as páginas do fabricante, ele traz um build próprio do llama.cpp (licença MIT) com duas adições: salva no disco a memória de trabalho do modelo (o cache KV) de cada conversa e a restaura quando a conversa continua, e lê, para cada palavra nova, apenas as partes de uma conversa longa que importam.",
          "A página how-it-works do fabricante observa que o llama.cpp já pode salvar um chat manualmente e que o RAMen faz isso com cada chat. O Desktop é software proprietário sob o contrato de licença, e nenhum repositório público de código-fonte foi encontrado: o repositório [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) hospeda apenas pacotes de download e notas de versão. O conector do RAMen e os plugins do Claude Code ficam em repositórios separados, cuja licença informada é MIT.",
          "Outros produtos usam nomes parecidos; por exemplo, o AIbase lista um kit diferente, o [Ramen AI](https://www.aibase.com/tool/27294), para classificação de conteúdo. Esta página trata do RAMen da NEOTECH Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O RAMen Desktop é instalado pelo terminal, com um comando por sistema; os pacotes ficam no GitHub Releases e não há instalador gráfico.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac (Apple silicon)",
            "Como obter": "Terminal: `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "Opção": "Linux (x64, ARM64)",
            "Como obter": "Mesmo comando; build NVIDIA se o `nvidia-smi` funcionar, senão CPU"
          },
          {
            "Opção": "Windows 10/11 (x64)",
            "Como obter": "PowerShell: `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "Opção": "Download manual",
            "Como obter": "[RAMen no GitHub Releases](https://github.com/MatthewLeibel/ramen-releases/releases/latest), .tar.gz ou .zip com checksums .sha256"
          },
          {
            "Opção": "Celular",
            "Como obter": "Sem app para o público; kits para desenvolvedores de [Android e iPhone](https://getramenai.com/developers.html)"
          },
          {
            "Opção": "Site e planos",
            "Como obter": "[getramenai.com](https://getramenai.com)"
          },
          {
            "Opção": "Privacidade e termos",
            "Como obter": "[Política de privacidade do RAMen](https://getramenai.com/privacy.html); [Contrato de licença](https://getramenai.com/terms.html); [Política de reembolso](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "Versão analisada: 1.4.2 (12 de novembro de 2026), verificada em 22 de dezembro de 2026. É necessário um terminal: após a instalação, o `ramen start` baixa um modelo se você não tiver nenhum e inicia o RAMen em segundo plano. O instalador adiciona `~/.ramen/bin` ao PATH do seu shell e guarda os chats salvos em `~/.context-engine`; a própria nota do instalador diz que `rm -rf ~/.ramen` remove o programa. Passar um script direto para o shell executa código da internet; leia o script antes."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O fabricante não informa mínimos de RAM, disco nem versão do sistema; seus testes publicados rodaram em um Mac mini M2 Pro de 16 GB, uma RTX A6000, uma RTX 4090 e uma NVIDIA L4.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Mac",
            "O que as fontes dizem": "Somente Apple silicon (M1 ou mais novo); o instalador recusa Macs Intel"
          },
          {
            "Item": "Windows",
            "O que as fontes dizem": "Windows 10 e 11, 64 bits; build para CPU, com build NVIDIA (CUDA) quando uma GPU NVIDIA é detectada"
          },
          {
            "Item": "Linux",
            "O que as fontes dizem": "x64 (CPU, NVIDIA e uma prévia de Vulkan para placas AMD e Intel Arc via `RAMEN_VULKAN=1`) e ARM64 (CPU, mais um build CUDA para DGX Spark e Jetson desde a 1.4.2)"
          },
          {
            "Item": "Máquinas só com CPU",
            "O que as fontes dizem": "Existem builds para CPU no Windows e no Linux; os resultados de velocidade publicados cobrem apenas placas NVIDIA e um Mac com Apple silicon"
          },
          {
            "Item": "Modelos",
            "O que as fontes dizem": "Qualquer modelo GGUF, modelos já baixados com o Ollama ou o LM Studio, ou um que o RAMen escolhe e baixa; as licenças dos modelos são as de seus criadores"
          },
          {
            "Item": "Plano",
            "O que as fontes dizem": "O Desktop exige uma chave de licença Pro ou Lifetime ou o teste de 14 dias, comprados na loja da Polar"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem as páginas do fabricante; a PromptQuorum não os executou.**"
        ],
        "numberedItems": [
          {
            "title": "Execute o instalador",
            "whyItMatters": "Use o comando de uma linha do seu sistema; os scripts baixam um pacote e verificam seu checksum SHA-256 antes de instalar."
          },
          {
            "title": "Inicie o RAMen",
            "whyItMatters": "O `ramen start` procura um modelo que caiba no seu computador, baixa-o do Hugging Face e roda em segundo plano; ou você aponta para um arquivo GGUF ou para um modelo do Ollama ou do LM Studio que já tenha."
          },
          {
            "title": "Conecte seus apps",
            "whyItMatters": "O `ramen connect cline` (ou continue, aider, opencode, openwebui) configura a ferramenta; `ramen claude` e `ramen connect codex` iniciam o Claude Code e o Codex com um modelo local; qualquer programa que fale a API da OpenAI pode usar o endpoint local."
          },
          {
            "title": "Inicie o teste ou ative um plano",
            "whyItMatters": "`ramen activate YOUR-KEY` libera o Desktop com uma chave Pro ou Lifetime; uma chave gratuita não ativa o Desktop, e o teste de 14 dias pede um cartão no checkout."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo é a descrição do fabricante; os números de velocidade e qualidade são medições do próprio fabricante de novembro de 2026, uma execução por configuração, e não testes independentes.**"
        ],
        "items": [
          "**Memória de sessão.** O RAMen Desktop salva no disco o cache KV de cada conversa durante o uso e o restaura quando a conversa continua, mesmo após reiniciar; muitos chats e agentes compartilham poucos slots ativos de GPU e os demais esperam no disco. O fabricante relata que reabrir um chat de 69.864 tokens com o Qwen3 4B em um Mac mini M2 Pro levou 3.7 segundos, em vez de 12.7 minutos de releitura, e um chat de 104.744 tokens em uma NVIDIA L4, 1.8 segundo em vez de 220.",
          "**Leitura seletiva.** Em vez de ler toda a memória para cada palavra nova, o RAMen mantém um resumo de cada bloco e lê o equivalente a cerca de 8.000 tokens, mais o início e a parte mais recente da conversa. Ele só se ativa a partir de um comprimento em que fica mais rápido na sua máquina; abaixo de cerca de 16K tokens em Macs e de 21K a 42K em placas NVIDIA, mantém a atenção normal. O fabricante relata as mesmas respostas da atenção completa até 64K tokens em testes de localização de detalhes com um modelo.",
          "**Benchmarks do fabricante.** A velocidade de escrita em uma conversa longa subiu de 8.4 para 20.4 tokens por segundo (RTX A6000, Qwen3 32B, 87K tokens), de 31 para 88 (RTX 4090, Qwen3 4B, 224K tokens) e de 7.4 para 22.6 (Mac mini M2 Pro, Qwen3 4B, 81K tokens); em uma NVIDIA L4 com Qwen3 4B a 128K tokens, os números foram 9.1 e 42.2 em 16 bits.",
          "**Modelos grandes com pouca memória.** No Pro, modelos de mistura de especialistas maiores que a memória, como o gpt-oss 120B (63 GB) em um Mac mini M2 Pro de 16 GB, rodam com o cache de especialistas próprio do RAMen; o fabricante mediu a leitura do prompt a 62 tokens por segundo contra 14 e a escrita a 2.8 contra 1.9, e diz que modelos grandes servem para trabalho em segundo plano e de agentes.",
          "**Ferramentas de programação com um modelo local.** O `ramen claude` inicia o Claude Code com um modelo no seu computador e o `ramen connect codex` adiciona um perfil do Codex; as notas de versão acrescentam que modelos locais são muito menos capazes que os da própria Anthropic ou OpenAI, por isso tarefas mais simples combinam com eles.",
          "**Histórico enxuto.** O RAMen pode reenviar respostas anteriores sem formatação e as mais antigas só quando sua mensagem precisa delas; em chats de 24 turnos, o fabricante mediu 70% menos tokens com o Claude Sonnet 5.5 e 67% com o Qwen3 4B. Para modelos locais, é opcional com `ramen start --lean-history on`.",
          "**Memória entre apps (prévia).** O `ramen online` vincula o computador ao RAMen Memory, e o `ramen sleep` faz seu próprio modelo escrever notas a partir das suas conversas; o fabricante chama o Sleep de prévia que pode errar e diz que dez chats levam cerca de 18 minutos em um M2 Pro.",
          "**Limites que o fabricante informa.** Chats longos mais rápidos aceleram a escrita, não a primeira leitura de um prompt longo novo; ainda não se combinam com modelos rascunho (decodificação especulativa); modelos que por projeto mantêm uma memória pequena ganham pouco; em uma placa de vídeo, as próximas palavras de um chat restaurado podem diferir levemente de uma leitura nova; e apontar o RAMen para um llama-server padrão desativa a leitura seletiva."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Planos e preços",
        "content": [
          "**O RAMen Desktop faz parte do Pro e do Lifetime; o plano Free (US$ 0) cobre só o serviço de memória online, segundo o contrato de licença do fabricante e suas notas de versão da 1.4.1.**"
        ],
        "columns": [
          "Plano",
          "Preço",
          "O que inclui"
        ],
        "rows": [
          {
            "Plano": "Free",
            "Preço": "US$ 0",
            "O que inclui": "50 notas, 3 fatos essenciais, 2 apps conectados, 3 salvamentos de chats Endless por mês; sem RAMen Desktop"
          },
          {
            "Plano": "Pro",
            "Preço": "US$ 1,99 por mês ou US$ 19 por ano",
            "O que inclui": "Tudo, incluindo o RAMen Desktop em até 3 computadores; teste de 14 dias, cartão pedido no checkout"
          },
          {
            "Plano": "Lifetime",
            "Preço": "US$ 79 uma vez, US$ 49 para os primeiros 500 compradores",
            "O que inclui": "Tudo do Pro para uma pessoa; texto do fabricante: “for as long as RAMen runs” (em inglês; em essência, enquanto o RAMen funcionar)"
          },
          {
            "Plano": "RAMen Cloud AI",
            "Preço": "A partir de US$ 9,99 por mês; créditos extras a partir de US$ 2",
            "O que inclui": "IA opcional baseada no Claude para o planejador Bowl, cobrada à parte; desnecessária para o Desktop"
          },
          {
            "Plano": "Business",
            "Preço": "Não informado",
            "O que inclui": "As notas da 1.4.1 dizem que o modo servidor de equipe, uma chave por pessoa, vem com as licenças business; nenhum preço é informado"
          }
        ],
        "note": "Os preços estão em dólares americanos e foram lidos em getramenai.com em 22 de dezembro de 2026; o imposto sobre vendas é tratado no checkout pelo processador de pagamentos Polar. O fabricante diz que quem tem a oferta de lançamento anterior, Pro for life, a mantém. Segundo o contrato de licença, quando um teste ou plano pago termina, suas partes Pro deixam de funcionar, incluindo o RAMen Desktop; com uma chave gratuita do mesmo e-mail, você mantém sua memória online dentro dos limites gratuitos. A política de reembolso dá 14 dias para os planos mensal, anual e Lifetime.",
        "callouts": [
          {
            "type": "note",
            "text": "Preços e termos são as declarações publicadas pelo fabricante em 22 de dezembro de 2026 e podem mudar. Isto não é aconselhamento financeiro nem jurídico; leia o contrato de licença e a política de reembolso antes de comprar."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade (em vigor desde 17 de novembro de 2026) diz que o RAMen Desktop mantém seus chats no seu computador, a menos que você o vincule ao RAMen Online ou escolha um modelo na nuvem com sua própria chave.** Ela lista o que o Desktop envia: com uma chave de licença, na inicialização, a chave, o identificador da loja e um rótulo anônimo da máquina (a plataforma mais um código curto derivado da máquina, não o nome dela) ao processador de pagamentos Polar; e, quando o `ramen start` baixa um modelo, uma conexão com o Hugging Face, que vê seu endereço de internet e o arquivo solicitado. A política afirma que o Desktop não tem análise de uso, relatório de falhas nem rastreamento.",
          "O RAMen Online, o serviço de memória por trás do conector, da extensão do Chrome e do `ramen online`, roda na Cloudflare, que armazena os dados criptografados em repouso; a política diz que o fabricante não lê, vende, compartilha nem treina com o que você guarda. Com um modelo na nuvem e sua própria chave, suas conversas vão para essa empresa sob os termos dela; com o RAMen Cloud AI, o conteúdo do Bowl vai para a Anthropic. A opção On my devices mantém a memória no seu próprio computador. O site usa o Cloudflare Web Analytics sem cookies e é hospedado no GitHub Pages, e as compras passam pela Polar, que repassa ao fabricante seu nome, e-mail, país e o que você comprou."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do fabricante, não resultados de auditoria, e a PromptQuorum não inspecionou o tráfego de rede. A página de segurança do fabricante diz que uma revisão de segurança completa do código foi feita em 14 de novembro de 2026; isso também é uma declaração do próprio fabricante. Nenhum repositório público de código-fonte do Desktop foi encontrado, então as afirmações não podem ser conferidas no código. Esta seção não é aconselhamento jurídico: confira a política de privacidade e suas próprias obrigações, por exemplo sob a LGPD ou as regras da empresa, antes de colocar dados de clientes em qualquer ferramenta."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem usa agentes de programação** com Cline, Continue, Aider ou OpenCode em um modelo local e perde tempo quando uma sessão longa precisa ser relida após reiniciar.",
          "**Quem tem uma máquina com NVIDIA RTX ou Apple silicon** e trabalha com conversas muito longas, onde o fabricante relata os maiores ganhos.",
          "**Quem quer uma só memória entre Claude, ChatGPT e modelos locais** e aceita pagar uma assinatura por isso.",
          "**Compradores cautelosos** que querem experimentar o teste de 14 dias antes de pagar; o teste pede cartão e, segundo o fabricante, você não paga nada se cancelar antes de ele terminar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** Todos os números de benchmark e a afirmação de respostas idênticas vêm do fabricante; a PromptQuorum não fez testes e não encontrou medições independentes.",
          "**Maturidade.** Sete versões do Desktop apareceram entre 6 e 12 de novembro de 2026 (da 1.0.0 à 1.4.2); as notas das versões 1.4.0 (9 de novembro) e 1.4.1 (11 de novembro) mudaram o alcance do plano gratuito, e os preços e os termos de privacidade também mudaram em até seis semanas após a primeira versão; espere novas mudanças e nenhum histórico de longo prazo sobre estabilidade ou suporte.",
          "**Código-fonte e auditoria.** Não foram encontrados nem um repositório público de código-fonte do Desktop nem uma auditoria de terceiros; o contrato de licença proíbe engenharia reversa, exceto onde a lei permitir.",
          "**Requisitos e uso de disco.** Não são publicados mínimos de RAM, disco nem versões do sistema, e o fabricante não informa nenhum número sobre o tamanho dos chats salvos.",
          "**Verificação de licença.** A verificação de licença na inicialização é descrita na política de privacidade, mas seu tráfego exato não foi examinado, e a política não diz por quanto tempo o Desktop roda sem uma verificação bem-sucedida."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "O motor de código aberto em que o RAMen se baseia; salvar e restaurar slots é manual"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Executor de modelos de código aberto com biblioteca de modelos e API local"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / proprietária",
            "Principal diferença": "App desktop com chat integrado e navegador de modelos"
          },
          {
            "App": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Fork do llama.cpp em um único arquivo, com chat e interface de escrita integrados"
          },
          {
            "App": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "Plataformas": "README: testado no Mac; Linux previsto; Windows não testado",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Auxiliar em Python que automatiza salvar e restaurar slots do llama-server; último push em 7 de julho de 2026"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas atuais de cada app na página dele antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O plano gratuito do RAMen basta para rodar modelos locais?",
            "a": "Não. Segundo o contrato de licença do fabricante e suas notas de versão da 1.4.1 de 11 de novembro de 2026, o RAMen Desktop faz parte do Pro, do Lifetime e do teste de 14 dias, e uma chave Free cobre apenas os recursos de memória online e de salvamento de chats nos seus apps de IA. O plano Free inclui 50 notas, 3 fatos essenciais, 2 apps conectados e 3 salvamentos de chats Endless por mês."
          },
          {
            "q": "O que acontece quando meu teste ou plano termina?",
            "a": "O contrato de licença diz que as partes Pro deixam de funcionar quando um teste ou plano pago termina, incluindo o RAMen Desktop, e as notas da 1.4.1 dizem que o RAMen então pede um plano ativo. Uma chave gratuita do mesmo e-mail mantém sua memória online dentro dos limites gratuitos. A PromptQuorum não encontrou nenhuma declaração sobre o que acontece com os arquivos de chat já salvos no disco, que, segundo o instalador, ficam em `~/.context-engine`."
          },
          {
            "q": "O RAMen tem API?",
            "a": "Sim, uma local. O RAMen Desktop oferece, a partir do seu computador, APIs no estilo da OpenAI, da Anthropic Messages e do Ollama, por padrão em `http://127.0.0.1:8090/v1`, e o `ramen connect` configura Cline, Continue, Aider, OpenCode e Open WebUI. As notas da 1.4.1 acrescentam um modo servidor de equipe com uma chave por pessoa, que, segundo o fabricante, vem com as licenças business do RAMen."
          },
          {
            "q": "O RAMen é de código aberto e está no GitHub?",
            "a": "Nenhum repositório público de código-fonte do RAMen Desktop foi encontrado. O repositório [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) no GitHub hospeda apenas pacotes de download e notas de versão. O conector do RAMen, [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp), e os plugins do Claude Code, [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins), são repositórios separados cuja licença informada é MIT; o Desktop é construído sobre o llama.cpp (MIT)."
          },
          {
            "q": "A leitura seletiva muda as respostas do modelo?",
            "a": "O fabricante relata as mesmas respostas da atenção completa até 64K tokens em seus testes de localização de detalhes, com um modelo, e diz que o raciocínio longo ainda não foi medido. Também observa que, em uma placa de vídeo, as próximas palavras de um chat restaurado podem diferir levemente de uma leitura nova. São testes do fabricante e não foram verificados de forma independente."
          },
          {
            "q": "O RAMen funciona offline?",
            "a": "Com um modelo no disco, o RAMen Desktop o executa no seu computador. Segundo a política de privacidade (em vigor desde 17 de novembro de 2026), ele envia dados para a verificação de licença na inicialização com uma chave e para downloads de modelos do Hugging Face, além de vínculos opcionais: RAMen Online, um modelo na nuvem com sua própria chave ou um app como o Claude Desktop que lê respostas por meio do `ramen mcp`. A política diz que nada mais é enviado (e afirma que o Desktop não tem análises, relatórios de falhas nem rastreamento); a PromptQuorum não testou isso. Ela não diz por quanto tempo o Desktop roda sem uma verificação de licença bem-sucedida; por isso, teste seu uso offline antes de depender dele."
          },
          {
            "q": "Quanto espaço em disco os chats salvos ocupam?",
            "a": "O fabricante não publica nenhum número. Um chat salvo contém a memória de trabalho do modelo (o cache KV), que cresce com o tamanho do chat e do modelo. Apenas como ordem de grandeza, o README da ferramenta de código aberto stillwarm estima cerca de 4.3 GB para uma sessão de 32K tokens com um modelo de 8B; os arquivos próprios do RAMen podem diferir. Os chats salvos ficam em `~/.context-engine`."
          },
          {
            "q": "Posso salvar e restaurar chats sem o RAMen?",
            "a": "Sim, manualmente. O llama-server do llama.cpp pode salvar e restaurar o cache KV de um slot com `--slot-save-path` e sua API de slots, como mostra um [tutorial da comunidade](https://github.com/ggml-org/llama.cpp/discussions/13606), e o stillwarm automatiza isso apenas para o llama-server; segundo o README dele, Ollama e LM Studio não têm os endpoints de slots. A proposta do RAMen é fazer isso automaticamente em cada chat."
          },
          {
            "q": "O RAMen é o mesmo que o Ramen AI?",
            "a": "Não. Outros produtos usam nomes parecidos; por exemplo, o AIbase lista um kit diferente, o [Ramen AI](https://www.aibase.com/tool/27294), para classificação de conteúdo de LLM. Esta página trata do RAMen da NEOTECH Inc. em [getramenai.com](https://getramenai.com), a suíte de memória com o app Desktop baseado no llama.cpp."
          },
          {
            "q": "O RAMen é feito pela equipe do llama.cpp?",
            "a": "Não. A NEOTECH Inc. faz o RAMen e diz que o RAMen Desktop é construído sobre o llama.cpp, cuja licença MIT acompanha o programa; o projeto llama.cpp em si é um projeto de código aberto separado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O RAMen Desktop é uma camada proprietária sobre o llama.cpp que salva chats no disco e, pelas medições do fabricante, retoma sessões de agentes em segundos e acelera conversas muito longas em máquinas NVIDIA e Apple silicon. Faz parte de uma assinatura: o plano gratuito não o inclui, e o Pro custa US$ 1,99 por mês após um teste de 14 dias que pede cartão. Em contrapartida, não há repositório público de código-fonte do Desktop, seus planos e termos mudaram várias vezes após a primeira versão (notas das versões 1.4.0, de 9 de novembro, e 1.4.1, de 11 de novembro de 2026), o uso pago contata um servidor de licenças na inicialização e todos os números de desempenho são do próprio fabricante. Serve a quem roda chats locais longos ou agentes de programação e aceita uma assinatura após o teste; quem precisa de privacidade auditada, afirmações de velocidade verificadas ou uma ferramenta local gratuita deve comparar antes o salvamento de slots do llama.cpp, o Ollama e o KoboldCpp."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site e planos do RAMen](https://getramenai.com) — planos, plataformas e perguntas frequentes, verificado em 22 de dezembro de 2026.",
          "[Como o RAMen funciona](https://getramenai.com/how-it-works.html) — memória de sessão do Desktop, leitura seletiva, benchmarks do fabricante e limites, verificado em 22 de dezembro de 2026.",
          "[Registro de alterações do RAMen](https://getramenai.com/changelog.html) — entrada mais recente de 17 de novembro de 2026, verificado em 22 de dezembro de 2026.",
          "[Política de privacidade do RAMen](https://getramenai.com/privacy.html) — dados enviados e guardados, em vigor desde 17 de novembro de 2026, verificado em 22 de dezembro de 2026.",
          "[Contrato de licença do RAMen](https://getramenai.com/terms.html) — planos, limites do plano gratuito e o que para quando um plano termina, verificado em 22 de dezembro de 2026.",
          "[Política de reembolso do RAMen](https://getramenai.com/refunds.html) — prazos de reembolso, verificado em 22 de dezembro de 2026.",
          "[Página de segurança do RAMen](https://getramenai.com/security.html) — a declaração do fabricante sobre sua revisão de segurança, atualizada em 14 de novembro de 2026, verificado em 22 de dezembro de 2026.",
          "[RAMen no GitHub Releases](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2, publicado em 12 de novembro de 2026, com as notas de versão da 1.1.0 à 1.4.1, verificado em 22 de dezembro de 2026.",
          "[Tutorial de salvar e restaurar slots do llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/13606) — reutilização manual do cache KV com o llama-server, verificado em 22 de dezembro de 2026.",
          "[stillwarm no GitHub](https://github.com/vimalnakrani08/stillwarm) — auxiliar com licença MIT para salvar slots do llama-server, último push em 7 de julho de 2026, verificado em 22 de dezembro de 2026.",
          "[AIbase: Ramen AI](https://www.aibase.com/tool/27294) — um produto diferente com nome parecido, verificado em 22 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o motor de código aberto por baixo do RAMen.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um executor de modelos locais de código aberto com API local.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app desktop para rodar modelos locais com interface de chat.",
          "[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — um fork do llama.cpp em um único arquivo com interface de chat.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-ar.webp",
    "title": "مراجعة RAMen: ذاكرة جلسات محلية لـ llama.cpp والخطط والخصوصية",
    "seoTitle": "مراجعة RAMen: ذاكرة ذكاء اصطناعي محلية والأسعار وAPI",
    "intro": "RAMen حزمة ذاكرة بالاشتراك من شركة NEOTECH Inc. جزؤها المحلي، RAMen Desktop، يشغّل النماذج على حاسوبك عبر نسخته الخاصة proprietary (ذات ترخيص مملوك) من llama.cpp، ويحفظ كل محادثة على القرص، وتقول الشركة الصانعة إنه يعيد فتحها خلال ثوانٍ بعد إعادة التشغيل ويُبقي المحادثات الطويلة سريعة. يعمل على أجهزة Mac بمعالجات Apple silicon وعلى Windows 10 و11 وLinux، ويوفّر واجهات API محلية بأسلوب OpenAI وAnthropic وOllama، ويتطلب خطة Pro أو Lifetime أو الفترة التجريبية البالغة 14 يومًا؛ أما الخطة المجانية فتغطي خدمة الذاكرة عبر الإنترنت فقط. تتناول هذه المراجعة ما تثبّته وكم يكلّف وإلى أين تذهب بياناتك وأي الادعاءات تستند إلى قياسات الشركة الصانعة وحدها.",
    "metaDescription": "مراجعة RAMen: تطبيق يعتمد llama.cpp يحفظ محادثات الذكاء الاصطناعي المحلية. الخطط المدفوعة وحدود الخطة المجانية وAPI والخصوصية.",
    "twitterDescription": "مراجعة RAMen: تطبيق محلي يعتمد llama.cpp يحفظ كل محادثة على القرص وتقول الشركة الصانعة إنه يسرّع المحادثات الطويلة. الخطة المجانية لا تشمل تطبيق سطح المكتب. الأسعار وAPI والخصوصية.",
    "audience": "من يشغّلون نماذج محلية لمحادثات طويلة أو وكلاء برمجة ويريدون معرفة ما يثبّته RAMen Desktop وكلفته وما يرسله عبر الشبكة، وأي أرقام السرعة صادرة عن الشركة الصانعة نفسها.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة RAMen",
    "targetKeywords": [
      "مراجعة ramen ai",
      "ramen software",
      "ramen api",
      "تطبيق ramen",
      "ramen llama.cpp",
      "ذاكرة جلسات llm محلية",
      "llama.cpp kv cache حفظ استعادة",
      "getramenai",
      "أسعار ramen"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop نسخة proprietary (ذات ترخيص مملوك) من llama.cpp تحفظ كل محادثة محلية على القرص لتُفتح خلال ثوانٍ، بحسب الشركة الصانعة؛ ويتطلب خطة Pro أو Lifetime أو الفترة التجريبية، لا الخطة المجانية.** أرقام السرعة من الشركة الصانعة ولم تُختبر هنا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل RAMen النموذج على حاسوبي الخاص؟",
        "answer": "نعم بالنسبة إلى RAMen Desktop، بحسب الشركة الصانعة: فهو يشغّل خادم llama.cpp مضمّنًا على جهازك، وتقول سياسة الخصوصية إن المحادثات تبقى على الحاسوب ما لم تربطه بـ RAMen Online أو تضف مفتاحك الخاص لنموذج سحابي. يتطلب Desktop خطة Pro أو Lifetime أو الفترة التجريبية البالغة 14 يومًا؛ وتغطي الخطة المجانية خدمة الذاكرة عبر الإنترنت فقط.",
        "bullets": [
          "يتحدث واجهات API الخاصة بـ OpenAI وAnthropic وOllama على العنوان `http://127.0.0.1:8090/v1`، ويضبط الأمر `ramen connect` تطبيقات Cline وContinue وAider وOpenCode وOpen WebUI نيابةً عنك.",
          "يمكنك استخدام أي نموذج GGUF، أو إعادة استخدام نماذج نزّلتها سابقًا بواسطة Ollama أو LM Studio، أو ترك `ramen start` يختار نموذجًا يناسب حاسوبك.",
          "تغطي نتائج السرعة التي نشرتها الشركة الصانعة بطاقات NVIDIA وجهاز Mac بمعالج Apple silicon؛ وتحت نحو 16K رمز على أجهزة Mac وبين 21K و42K على بطاقات NVIDIA يُبقي RAMen الانتباه العادي."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "ما هو RAMen؟",
        "anchor": "what-is-ramen"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "getting-started"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "الباقات والأسعار",
        "anchor": "pricing"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen حزمة proprietary (ذات ترخيص مملوك) جزؤها المحلي RAMen Desktop يغلّف llama.cpp ليحفظ محادثات الذكاء الاصطناعي المحلية على القرص وتقول الشركة الصانعة إنه يسرّع المحادثات الطويلة؛ ويتطلب Desktop خطة Pro أو Lifetime أو الفترة التجريبية البالغة 14 يومًا."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته بأمر واحد وتشغّله ثم توجّه إليه وكيل البرمجة أو تطبيق المحادثة؛ يتذكر RAMen كل محادثة بحسب الشركة الصانعة فلا ينتظر النموذج إعادة قراءتها بعد إعادة التشغيل."
          }
        ],
        "items": [
          "الصيانة: آخر تحديث لسجل التغييرات لدى الشركة الصانعة كان في 17 نوفمبر 2026، ونُشر أحدث إصدار من RAMen Desktop، وهو 1.4.2، في 12 نوفمبر 2026، فلا ينطبق تحذير المشروع المتوقف (تم التحقق في 22 ديسمبر 2026).",
          "الكلفة: تغطي الخطة المجانية ($0) خدمة الذاكرة عبر الإنترنت فقط؛ أما RAMen Desktop فجزء من Pro ($1.99 شهريًا أو $19 سنويًا، مع فترة تجريبية 14 يومًا تطلب بطاقة) ومن Lifetime ($79، أو $49 لأول 500 مشترٍ).",
          "التثبيت: أمر واحد في الطرفية على كل نظام؛ لا يوجد مثبّت بالنقر المزدوج ولا صفحة في متجر تطبيقات.",
          "البيانات: بحسب سياسة الخصوصية لدى الشركة الصانعة، يُبقي Desktop المحادثات على حاسوبك ما لم تربطه بـ RAMen Online أو بنموذج سحابي بمفتاحك الخاص؛ ويُرسَل فحص ترخيص إلى مزوّد الدفع Polar عند بدء التشغيل."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع [getramenai.com](https://getramenai.com) (الصفحة الرئيسية وhow-it-works وسجل التغييرات وسياسة الخصوصية واتفاقية الترخيص وسياسة الاسترداد) ونصوص التثبيت وبيانات إصدارات GitHub، وقد جرى التحقق منها في 22 ديسمبر 2026. لم تثبّت PromptQuorum برنامج RAMen ولم تشغّله ولم تقِس أداءه، لذا لا تُقيَّم السرعة ولا الاستقرار ولا جودة الإجابات. راجع المؤسس هذا الإدخال بحسب الوضع في 6 نوفمبر 2026 (الإصدار 1.0.0). حُدّثت الخطط والأسعار والشروط بعد ذلك ولم يراجعها المؤسس مرة أخرى."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "ما هو RAMen؟",
        "content": [
          "**RAMen حزمة ذاكرة من NEOTECH Inc. لها جانبان: خدمة ذاكرة عبر الإنترنت لـ Claude وChatGPT وتطبيقات ذكاء اصطناعي أخرى، وRAMen Desktop، وهو تطبيق محلي يشغّل النماذج عبر llama.cpp، المحرك مفتوح المصدر الذي تعتمد عليه معظم أدوات النماذج المحلية.** تتناول هذه المراجعة Desktop، أي جزء الذكاء الاصطناعي المحلي. بحسب صفحات الشركة الصانعة، يأتي بنسخته الخاصة من llama.cpp (ترخيص MIT) مع إضافتين: يحفظ على القرص ذاكرة عمل النموذج (KV cache) لكل محادثة ويستعيدها عند استمرار المحادثة، ويقرأ لكل كلمة جديدة الأجزاء المهمة فقط من المحادثة الطويلة.",
          "تشير صفحة how-it-works لدى الشركة الصانعة إلى أن llama.cpp يستطيع أصلًا حفظ محادثة يدويًا وأن RAMen يفعل ذلك لكل محادثة. Desktop برنامج proprietary (ذو ترخيص مملوك) بموجب اتفاقية الترخيص، ولم يُعثر على مستودع مصدر عام له: فمستودع [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) يستضيف حزم التنزيل وملاحظات الإصدار فقط. أما موصّل RAMen وإضافات Claude Code فتوجد في مستودعات منفصلة يُدرج لها ترخيص MIT.",
          "تستخدم منتجات أخرى أسماءً مشابهة؛ فعلى سبيل المثال يُدرج AIbase مجموعة أدوات مختلفة باسم [Ramen AI](https://www.aibase.com/tool/27294) لتصنيف المحتوى. تتناول هذه الصفحة RAMen من NEOTECH Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت RAMen Desktop من الطرفية بأمر واحد لكل نظام؛ وتُستضاف الحزم على GitHub Releases ولا يوجد مثبّت رسومي.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac (Apple silicon)",
            "كيف تحصل عليه": "الطرفية: `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "الخيار": "Linux (x64 وARM64)",
            "كيف تحصل عليه": "الأمر نفسه؛ إصدار NVIDIA إذا عمل `nvidia-smi`، وإلا إصدار CPU"
          },
          {
            "الخيار": "Windows 10/11 (x64)",
            "كيف تحصل عليه": "PowerShell: `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "الخيار": "تنزيل يدوي",
            "كيف تحصل عليه": "[إصدارات RAMen على GitHub](https://github.com/MatthewLeibel/ramen-releases/releases/latest)، ملف .tar.gz أو .zip مع مجاميع .sha256"
          },
          {
            "الخيار": "الهاتف",
            "كيف تحصل عليه": "لا يوجد تطبيق للمستهلكين؛ حزم للمطورين لنظامي [Android وiPhone](https://getramenai.com/developers.html)"
          },
          {
            "الخيار": "الموقع والخطط",
            "كيف تحصل عليه": "[getramenai.com](https://getramenai.com)"
          },
          {
            "الخيار": "الخصوصية والشروط",
            "كيف تحصل عليه": "[سياسة خصوصية RAMen](https://getramenai.com/privacy.html)؛ [اتفاقية الترخيص](https://getramenai.com/terms.html)؛ [سياسة الاسترداد](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "الإصدار الذي رُوجع: 1.4.2 (12 نوفمبر 2026)، وتم التحقق في 22 ديسمبر 2026. الطرفية مطلوبة: بعد التثبيت ينزّل `ramen start` نموذجًا إن لم يكن لديك أي نموذج ويشغّل RAMen في الخلفية. يضيف المثبّت `~/.ramen/bin` إلى PATH في الصدفة لديك ويحفظ المحادثات المحفوظة في `~/.context-engine`؛ وتقول ملاحظة المثبّت نفسه إن `rm -rf ~/.ramen` يزيل البرنامج. تمرير برنامج نصي مباشرةً إلى الصدفة ينفّذ شيفرة من الإنترنت؛ فاقرأ البرنامج النصي أولًا."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**لا تذكر الشركة الصانعة حدودًا دنيا للذاكرة العشوائية أو القرص أو إصدار النظام؛ وقد أُجريت اختباراتها المنشورة على Mac mini M2 Pro بذاكرة 16 GB وRTX A6000 وRTX 4090 وNVIDIA L4.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple silicon فقط (M1 أو أحدث)؛ يرفض المثبّت أجهزة Mac بمعالجات Intel"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 و11، 64 بت؛ إصدار CPU، مع إصدار NVIDIA (CUDA) عند اكتشاف معالج رسوميات NVIDIA"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "x64 (CPU وNVIDIA ومعاينة Vulkan لبطاقات AMD وIntel Arc عبر `RAMEN_VULKAN=1`) وARM64 (CPU، مع إصدار CUDA لـ DGX Spark وJetson منذ 1.4.2)"
          },
          {
            "البند": "أجهزة بمعالج CPU فقط",
            "ما تقوله المصادر": "تتوفر إصدارات CPU لنظامي Windows وLinux؛ وتغطي نتائج السرعة المنشورة بطاقات NVIDIA وجهاز Mac بمعالج Apple silicon فقط"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "أي نموذج GGUF، أو نماذج نزّلتها سابقًا بواسطة Ollama أو LM Studio، أو نموذج يختاره RAMen وينزّله؛ وتراخيص النماذج هي تراخيص صانعيها"
          },
          {
            "البند": "الخطة",
            "ما تقوله المصادر": "يتطلب Desktop مفتاح ترخيص Pro أو Lifetime أو الفترة التجريبية البالغة 14 يومًا، ويُشترى عبر متجر Polar"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات صفحات الشركة الصانعة؛ ولم تنفّذها PromptQuorum.**"
        ],
        "numberedItems": [
          {
            "title": "شغّل المثبّت",
            "whyItMatters": "استخدم الأمر الخاص بنظامك؛ تنزّل النصوص حزمة وتتحقق من مجموعها SHA-256 قبل التثبيت."
          },
          {
            "title": "شغّل RAMen",
            "whyItMatters": "يبحث `ramen start` عن نموذج يناسب حاسوبك وينزّله من Hugging Face ويعمل في الخلفية، أو يمكنك توجيهه إلى ملف GGUF أو إلى نموذج من Ollama أو LM Studio لديك أصلًا."
          },
          {
            "title": "اربط تطبيقاتك",
            "whyItMatters": "يضبط `ramen connect cline` (أو continue أو aider أو opencode أو openwebui) الأداة؛ ويشغّل `ramen claude` و`ramen connect codex` الأداتين Claude Code وCodex على نموذج محلي؛ ويمكن لأي برنامج يتحدث واجهة OpenAI استخدام النقطة المحلية."
          },
          {
            "title": "ابدأ الفترة التجريبية أو فعّل خطة",
            "whyItMatters": "يفتح `ramen activate YOUR-KEY` ميزة Desktop بمفتاح Pro أو Lifetime؛ ولا يفعّل المفتاح المجاني Desktop، وتطلب الفترة التجريبية البالغة 14 يومًا بطاقة عند الدفع."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل ما يلي وصف الشركة الصانعة؛ وأرقام السرعة والجودة قياسات الشركة نفسها من نوفمبر 2026، بتشغيل واحد لكل إعداد، وليست اختبارات مستقلة.**"
        ],
        "items": [
          "**ذاكرة الجلسات.** يحفظ RAMen Desktop الـ KV cache لكل محادثة على القرص أثناء العمل ويستعيده عند استمرار المحادثة، حتى بعد إعادة التشغيل؛ وتتشارك محادثات ووكلاء كثيرون بضع فتحات GPU حية وينتظر الباقي على القرص. تذكر الشركة الصانعة أن إعادة فتح محادثة من 69,864 رمزًا مع Qwen3 4B على Mac mini M2 Pro استغرقت 3.7 ثانية بدل 12.7 دقيقة من إعادة القراءة، وأن محادثة من 104,744 رمزًا على NVIDIA L4 استغرقت 1.8 ثانية بدل 220 ثانية.",
          "**القراءة الانتقائية.** بدل قراءة الذاكرة كلها لكل كلمة جديدة، يحتفظ RAMen بملخص لكل كتلة ويقرأ ما يعادل نحو 8,000 رمز إضافة إلى بداية المحادثة وأحدث أجزائها. ولا يعمل إلا فوق طول يكون عنده أسرع على جهازك؛ وتحت نحو 16K رمز على أجهزة Mac وبين 21K و42K على بطاقات NVIDIA يُبقي الانتباه العادي. وتذكر الشركة الصانعة أن الإجابات كانت نفسها كما مع الانتباه الكامل حتى 64K رمز في اختبارات العثور على التفاصيل مع نموذج واحد.",
          "**قياسات الشركة الصانعة.** ارتفعت سرعة الكتابة في محادثة طويلة من 8.4 إلى 20.4 رمزًا في الثانية (RTX A6000 وQwen3 32B و87K رمز)، ومن 31 إلى 88 (RTX 4090 وQwen3 4B و224K رمز)، ومن 7.4 إلى 22.6 (Mac mini M2 Pro وQwen3 4B و81K رمز)؛ وعلى NVIDIA L4 مع Qwen3 4B عند 128K رمز كانت الأرقام 9.1 و42.2 بدقة 16 بت.",
          "**نماذج كبيرة بذاكرة صغيرة.** في Pro تعمل نماذج مزيج الخبراء الأكبر من الذاكرة، مثل gpt-oss 120B (63 GB) على Mac mini M2 Pro بذاكرة 16 GB، بذاكرة الخبراء المؤقتة الخاصة بـ RAMen؛ وقاست الشركة الصانعة قراءة الموجّه بسرعة 62 رمزًا في الثانية مقابل 14، والكتابة بسرعة 2.8 مقابل 1.9، وتقول إن النماذج الكبيرة تناسب أعمال الخلفية والوكلاء.",
          "**أدوات البرمجة على نموذج محلي.** يشغّل `ramen claude` الأداة Claude Code على نموذج في حاسوبك ويضيف `ramen connect codex` ملفًا شخصيًا لـ Codex؛ وتضيف ملاحظات الإصدار أن النماذج المحلية أقل قدرة بكثير من نماذج Anthropic أو OpenAI نفسها، لذلك تناسبها المهام الأبسط.",
          "**سجل مختصر.** يستطيع RAMen إعادة إرسال الإجابات السابقة بلا تنسيق، والأقدم منها فقط عندما تحتاجها رسالتك؛ وفي محادثات من 24 دورة قاست الشركة الصانعة انخفاضًا بنسبة 70% في الرموز مع Claude Sonnet 5.5 و67% مع Qwen3 4B. وللنماذج المحلية هو اختياري بالأمر `ramen start --lean-history on`.",
          "**ذاكرة عبر التطبيقات (معاينة).** يربط `ramen online` الحاسوب بـ RAMen Memory، ويجعل `ramen sleep` نموذجك الخاص يكتب ملاحظات من محادثاتك؛ وتصف الشركة الصانعة Sleep بأنه معاينة قد تخطئ، وتقول إن عشر محادثات تستغرق نحو 18 دقيقة على M2 Pro.",
          "**الحدود التي تذكرها الشركة الصانعة.** تسريع المحادثات الطويلة يسرّع الكتابة لا القراءة الأولى لموجّه طويل جديد؛ ولا يجتمع بعد مع نماذج المسودة (فك الترميز التخميني)؛ والنماذج التي تحتفظ بذاكرة صغيرة بحكم تصميمها تستفيد قليلًا؛ وعلى بطاقة الرسوميات قد تختلف الكلمات التالية في محادثة مستعادة قليلًا عن قراءة جديدة؛ وتوجيه RAMen إلى llama-server عادي يوقف القراءة الانتقائية."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "الباقات والأسعار",
        "content": [
          "**RAMen Desktop جزء من Pro وLifetime؛ والخطة المجانية ($0) تغطي خدمة الذاكرة عبر الإنترنت فقط، بحسب اتفاقية ترخيص الشركة الصانعة وملاحظات الإصدار 1.4.1.**"
        ],
        "columns": [
          "الباقة",
          "السعر",
          "ما تتضمنه"
        ],
        "rows": [
          {
            "الباقة": "Free",
            "السعر": "$0",
            "ما تتضمنه": "50 ملاحظة و3 حقائق أساسية وتطبيقان متصلان و3 عمليات حفظ لمحادثات Endless شهريًا؛ بلا RAMen Desktop"
          },
          {
            "الباقة": "Pro",
            "السعر": "$1.99 شهريًا أو $19 سنويًا",
            "ما تتضمنه": "كل شيء، بما فيه RAMen Desktop على حتى 3 حواسيب؛ فترة تجريبية 14 يومًا وتُطلب بطاقة عند الدفع"
          },
          {
            "الباقة": "Lifetime",
            "السعر": "$79 مرة واحدة، و$49 لأول 500 مشترٍ",
            "ما تتضمنه": "كل ما في Pro لشخص واحد؛ صياغة الشركة الصانعة: «for as long as RAMen runs» (بالإنجليزية؛ ومعناها: ما دام RAMen يعمل)"
          },
          {
            "الباقة": "RAMen Cloud AI",
            "السعر": "من $9.99 شهريًا؛ ورصيد إضافي من $2",
            "ما تتضمنه": "ذكاء اصطناعي اختياري مبني على Claude لمخطِّط Bowl، يُحاسَب عليه بشكل منفصل؛ وغير لازم لـ Desktop"
          },
          {
            "الباقة": "Business",
            "السعر": "غير مدرج",
            "ما تتضمنه": "تقول ملاحظات 1.4.1 إن وضع خادم الفريق، بمفتاح لكل شخص، يأتي مع تراخيص business؛ ولا يُدرج سعر"
          }
        ],
        "note": "الأسعار بالدولار الأمريكي وقد قُرئت على getramenai.com في 22 ديسمبر 2026؛ ويتولى مزوّد الدفع Polar معالجة ضريبة المبيعات عند الدفع. تقول الشركة الصانعة إن أصحاب عرض الإطلاق السابق، Pro for life، يحتفظون به. بحسب اتفاقية الترخيص، عندما تنتهي فترة تجريبية أو خطة مدفوعة تتوقف أجزاؤها الخاصة بـ Pro، ومنها RAMen Desktop؛ ومع مفتاح مجاني من البريد الإلكتروني نفسه تحتفظ بذاكرتك عبر الإنترنت ضمن الحدود المجانية. وتمنح سياسة الاسترداد 14 يومًا للخطط الشهرية والسنوية وLifetime.",
        "callouts": [
          {
            "type": "note",
            "text": "الأسعار والشروط هي تصريحات الشركة الصانعة المنشورة حتى 22 ديسمبر 2026 وقد تتغير. هذا ليس استشارة مالية أو قانونية؛ اقرأ اتفاقية الترخيص وسياسة الاسترداد قبل الشراء."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية (سارية من 17 نوفمبر 2026) إن RAMen Desktop يُبقي محادثاتك على حاسوبك ما لم تربطه بـ RAMen Online أو تختر نموذجًا سحابيًا بمفتاحك الخاص.** وتسرد ما يرسله Desktop: مع مفتاح ترخيص، عند بدء التشغيل، المفتاح ومعرّف المتجر وتسمية مجهولة للجهاز (المنصة مع رمز قصير مشتق من الجهاز، لا اسمه) إلى مزوّد الدفع Polar؛ وعندما ينزّل `ramen start` نموذجًا، اتصالٌ بـ Hugging Face الذي يرى عنوانك على الإنترنت والملف المطلوب. وتنص السياسة على أن Desktop لا يتضمن تحليلات ولا تقارير أعطال ولا تتبعًا.",
          "يعمل RAMen Online، خدمة الذاكرة وراء الموصّل وإضافة Chrome والأمر `ramen online`، على Cloudflare التي تخزّن البيانات مشفّرة أثناء السكون؛ وتقول السياسة إن الشركة الصانعة لا تقرأ ما تحفظه ولا تبيعه ولا تشاركه ولا تدرّب عليه. ومع نموذج سحابي ومفتاحك الخاص تذهب محادثاتك إلى تلك الشركة بموجب شروطها؛ ومع RAMen Cloud AI يذهب محتوى Bowl إلى Anthropic. ويُبقي خيار On my devices الذاكرة على حاسوبك. ويستخدم الموقع Cloudflare Web Analytics بلا ملفات تعريف ارتباط ويُستضاف على GitHub Pages، وتتم المشتريات عبر Polar الذي يمنح الشركة الصانعة اسمك وبريدك الإلكتروني وبلدك وما اشتريته."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة الصانعة وليست نتائج تدقيق، ولم تفحص PromptQuorum حركة الشبكة. تقول صفحة الأمان لدى الشركة الصانعة إن مراجعة أمنية كاملة للشيفرة أُجريت في 14 نوفمبر 2026؛ وهذا أيضًا تصريح من الشركة نفسها. ولم يُعثر على مستودع مصدر عام لـ Desktop، لذا لا يمكن التحقق من الادعاءات في الشيفرة. هذا القسم ليس استشارة قانونية: راجع سياسة الخصوصية والتزاماتك الخاصة، مثل اللائحة العامة لحماية البيانات (GDPR) أو قواعد شركتك، قبل إدخال بيانات العملاء في أي أداة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو وكلاء البرمجة** الذين يشغّلون Cline أو Continue أو Aider أو OpenCode على نموذج محلي ويخسرون وقتًا حين تُعاد قراءة جلسة طويلة بعد إعادة التشغيل.",
          "**أصحاب أجهزة NVIDIA RTX أو Apple silicon** الذين يعملون بمحادثات طويلة جدًا، حيث تذكر الشركة الصانعة أكبر المكاسب.",
          "**من يريدون ذاكرة واحدة عبر Claude وChatGPT والنماذج المحلية** ويقبلون دفع اشتراك مقابل ذلك.",
          "**المشترون الحذرون** الذين يريدون تجربة الفترة التجريبية البالغة 14 يومًا قبل الدفع؛ وتطلب التجربة بطاقة، وتقول الشركة الصانعة إنك لا تدفع شيئًا إذا ألغيت قبل انتهائها."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة والجودة.** كل أرقام القياس والادعاء بتطابق الإجابات صادرة عن الشركة الصانعة؛ ولم تُجرِ PromptQuorum اختبارات ولم تجد قياسات مستقلة.",
          "**النضج.** ظهرت سبعة إصدارات من Desktop بين 6 و12 نوفمبر 2026 (من 1.0.0 إلى 1.4.2)؛ وغيّرت ملاحظات الإصدارين 1.4.0 (9 نوفمبر) و1.4.1 (11 نوفمبر) نطاق الخطة المجانية، كما تغيّرت الأسعار وشروط الخصوصية خلال ستة أسابيع من الإصدار الأول؛ فتوقّع مزيدًا من التغيير وغيابًا لسجل طويل الأمد عن الاستقرار أو الدعم.",
          "**الشيفرة والتدقيق.** لم يُعثر على مستودع مصدر عام لـ Desktop ولا على تدقيق من جهة ثالثة؛ وتمنع اتفاقية الترخيص الهندسة العكسية إلا حيث يسمح القانون.",
          "**المتطلبات واستهلاك القرص.** لا تُنشر حدود دنيا للذاكرة العشوائية أو القرص أو إصدارات النظام، ولا تذكر الشركة الصانعة رقمًا لحجم المحادثات المحفوظة.",
          "**فحص الترخيص.** يُوصف فحص الترخيص عند بدء التشغيل في سياسة الخصوصية، لكن حركته الدقيقة لم تُفحص، ولا تذكر السياسة المدة التي يعمل فيها Desktop دون نجاح الفحص."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "المحرك مفتوح المصدر الذي يُبنى عليه RAMen؛ حفظ الفتحات واستعادتها يدويان"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مشغّل نماذج مفتوح المصدر مع مكتبة نماذج وAPI محلية"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / proprietary",
            "الفرق الرئيسي": "تطبيق سطح مكتب بمحادثة مدمجة ومتصفح نماذج"
          },
          {
            "التطبيق": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "نسخة متفرعة من llama.cpp في ملف واحد مع محادثة وواجهة كتابة مدمجتين"
          },
          {
            "التطبيق": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "المنصات": "README: جُرّب على Mac؛ Linux متوقع؛ Windows لم يُجرَّب",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "أداة مساعدة بلغة Python تؤتمت حفظ فتحات llama-server واستعادتها؛ آخر push في 7 يوليو 2026"
          }
        ],
        "note": "تأكد من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تكفي الخطة المجانية في RAMen لتشغيل النماذج المحلية؟",
            "a": "لا. بحسب اتفاقية ترخيص الشركة الصانعة وملاحظات الإصدار 1.4.1 المؤرخة في 11 نوفمبر 2026، فإن RAMen Desktop جزء من Pro وLifetime والفترة التجريبية البالغة 14 يومًا، ويغطي المفتاح المجاني ميزات الذاكرة عبر الإنترنت وحفظ المحادثات في تطبيقات الذكاء الاصطناعي لديك فقط. وتتضمن الخطة المجانية 50 ملاحظة و3 حقائق أساسية وتطبيقين متصلين و3 عمليات حفظ لمحادثات Endless شهريًا."
          },
          {
            "q": "ماذا يحدث عندما تنتهي فترتي التجريبية أو خطتي؟",
            "a": "تقول اتفاقية الترخيص إن أجزاء Pro تتوقف عند انتهاء فترة تجريبية أو خطة مدفوعة، ومنها RAMen Desktop، وتقول ملاحظات الإصدار 1.4.1 إن RAMen يطلب حينئذٍ خطة نشطة. ويحتفظ مفتاح مجاني من البريد الإلكتروني نفسه بذاكرتك عبر الإنترنت ضمن الحدود المجانية. لم تجد PromptQuorum أي تصريح عمّا يحدث لملفات المحادثات المحفوظة أصلًا على القرص، والتي يقول المثبّت إنها توجد في `~/.context-engine`."
          },
          {
            "q": "هل لدى RAMen واجهة API؟",
            "a": "نعم، محلية. يقدّم RAMen Desktop من حاسوبك واجهات بأسلوب OpenAI وAnthropic Messages وOllama، افتراضيًا على `http://127.0.0.1:8090/v1`، ويضبط `ramen connect` تطبيقات Cline وContinue وAider وOpenCode وOpen WebUI. وتضيف ملاحظات 1.4.1 وضع خادم للفريق بمفتاح لكل شخص، وتقول الشركة الصانعة إنه يأتي مع تراخيص RAMen business."
          },
          {
            "q": "هل RAMen مفتوح المصدر وهل هو على GitHub؟",
            "a": "لم يُعثر على مستودع مصدر عام لـ RAMen Desktop. يستضيف مستودع [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) على GitHub حزم التنزيل وملاحظات الإصدار فقط. أما موصّل RAMen، [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp)، وإضافات Claude Code، [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins)، فمستودعات منفصلة يُدرج لها ترخيص MIT؛ ويُبنى Desktop على llama.cpp (MIT)."
          },
          {
            "q": "هل تغيّر القراءة الانتقائية الإجابات التي يعطيها النموذج؟",
            "a": "تذكر الشركة الصانعة أن الإجابات كانت نفسها كما مع الانتباه الكامل حتى 64K رمز في اختبارات العثور على التفاصيل لديها، مع نموذج واحد، وتقول إن الاستدلال الطويل لم يُقَس بعد. وتشير أيضًا إلى أنه على بطاقة الرسوميات قد تختلف الكلمات التالية في محادثة مستعادة قليلًا عن قراءة جديدة. هذه اختبارات الشركة الصانعة ولم يُتحقق منها بشكل مستقل."
          },
          {
            "q": "هل يعمل RAMen دون اتصال بالإنترنت؟",
            "a": "بمجرد وجود نموذج على القرص، يشغّله RAMen Desktop على حاسوبك. وبحسب سياسة الخصوصية (سارية منذ 17 نوفمبر 2026)، يرسل بيانات لفحص الترخيص عند بدء التشغيل بمفتاح ولتنزيلات النماذج من Hugging Face، إضافةً إلى عمليات الربط الاختيارية: RAMen Online أو نموذج سحابي بمفتاحك الخاص أو تطبيق مثل Claude Desktop يقرأ الإجابات عبر `ramen mcp`. وتقول السياسة إنه لا يُرسل شيء آخر (وتذكر أن Desktop بلا تحليلات ولا تقارير أعطال ولا تتبّع)، ولم تختبر PromptQuorum ذلك. ولا تذكر السياسة المدة التي يعمل فيها Desktop دون نجاح فحص الترخيص، لذا اختبر استخدامك دون اتصال قبل الاعتماد عليه."
          },
          {
            "q": "كم مساحة قرص تحتاجها المحادثات المحفوظة؟",
            "a": "لا تنشر الشركة الصانعة أي رقم. تحتوي المحادثة المحفوظة على ذاكرة عمل النموذج (KV cache) التي تكبر مع طول المحادثة وحجم النموذج. وكمقياس تقريبي فقط، يقدّر ملف README لأداة stillwarm مفتوحة المصدر نحو 4.3 GB لجلسة من 32K رمز مع نموذج 8B؛ وقد تختلف ملفات RAMen نفسها. تُحفظ المحادثات المحفوظة في `~/.context-engine`."
          },
          {
            "q": "هل أستطيع حفظ المحادثات واستعادتها دون RAMen؟",
            "a": "نعم، يدويًا. يستطيع llama-server في llama.cpp حفظ KV cache لفتحة واستعادته بالخيار `--slot-save-path` وواجهة الفتحات (slots)، كما يبيّن [شرح من المجتمع](https://github.com/ggml-org/llama.cpp/discussions/13606)، وتؤتمت stillwarm ذلك لـ llama-server فقط؛ وبحسب README الخاص بها تفتقر Ollama وLM Studio إلى نقاط الفتحات. وما يعد به RAMen هو فعل ذلك تلقائيًا لكل محادثة."
          },
          {
            "q": "هل RAMen هو نفسه Ramen AI؟",
            "a": "لا. تستخدم منتجات أخرى أسماءً مشابهة؛ فعلى سبيل المثال يُدرج AIbase مجموعة أدوات مختلفة باسم [Ramen AI](https://www.aibase.com/tool/27294) لتصنيف محتوى LLM. تتناول هذه الصفحة RAMen من NEOTECH Inc. على [getramenai.com](https://getramenai.com)، حزمة الذاكرة التي يأتي معها تطبيق Desktop المبني على llama.cpp."
          },
          {
            "q": "هل يصنع فريق llama.cpp برنامج RAMen؟",
            "a": "لا. تصنع NEOTECH Inc. برنامج RAMen وتقول إن RAMen Desktop مبني على llama.cpp الذي يُرفق ترخيصه MIT معه؛ أما مشروع llama.cpp نفسه فمشروع مفتوح المصدر مستقل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "RAMen Desktop طبقة proprietary فوق llama.cpp تحفظ المحادثات على القرص، وبحسب قياسات الشركة الصانعة تستأنف جلسات الوكلاء خلال ثوانٍ وتسرّع المحادثات الطويلة جدًا على أجهزة NVIDIA وApple silicon. وهو جزء من اشتراك: فالخطة المجانية لا تتضمنه، وتكلّف Pro مبلغ $1.99 شهريًا بعد فترة تجريبية مدتها 14 يومًا تطلب بطاقة. في المقابل لا يوجد مستودع مصدر عام لـ Desktop، وتغيّرت خططه وشروطه أكثر من مرة بعد الإصدار الأول (ملاحظات الإصدار 1.4.0 بتاريخ 9 نوفمبر و1.4.1 بتاريخ 11 نوفمبر 2026)، ويتصل الاستخدام المدفوع بخادم ترخيص عند بدء التشغيل، وكل أرقام الأداء من الشركة الصانعة نفسها. يناسب من يشغّلون محادثات محلية طويلة أو وكلاء برمجة ويقبلون الاشتراك بعد التجربة؛ ومن يحتاج إلى خصوصية مدقَّقة أو ادعاءات سرعة موثَّقة أو أداة محلية مجانية فعليه أن يقارن أولًا حفظ الفتحات في llama.cpp وOllama وKoboldCpp."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع RAMen وخططه](https://getramenai.com) — الخطط والمنصات والأسئلة الشائعة، تم التحقق في 22 ديسمبر 2026.",
          "[كيف يعمل RAMen](https://getramenai.com/how-it-works.html) — ذاكرة جلسات Desktop والقراءة الانتقائية وقياسات الشركة الصانعة وحدودها، تم التحقق في 22 ديسمبر 2026.",
          "[سجل تغييرات RAMen](https://getramenai.com/changelog.html) — أحدث إدخال في 17 نوفمبر 2026، تم التحقق في 22 ديسمبر 2026.",
          "[سياسة خصوصية RAMen](https://getramenai.com/privacy.html) — البيانات المرسلة والمحفوظة، سارية من 17 نوفمبر 2026، تم التحقق في 22 ديسمبر 2026.",
          "[اتفاقية ترخيص RAMen](https://getramenai.com/terms.html) — الخطط وحدود الخطة المجانية وما يتوقف عند انتهاء الخطة، تم التحقق في 22 ديسمبر 2026.",
          "[سياسة استرداد RAMen](https://getramenai.com/refunds.html) — مدد الاسترداد، تم التحقق في 22 ديسمبر 2026.",
          "[صفحة أمان RAMen](https://getramenai.com/security.html) — تصريح الشركة الصانعة عن مراجعتها الأمنية، حُدّثت في 14 نوفمبر 2026، تم التحقق في 22 ديسمبر 2026.",
          "[إصدارات RAMen على GitHub](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2، نُشر في 12 نوفمبر 2026، مع ملاحظات الإصدارات من 1.1.0 إلى 1.4.1، تم التحقق في 22 ديسمبر 2026.",
          "[شرح حفظ فتحات llama.cpp واستعادتها](https://github.com/ggml-org/llama.cpp/discussions/13606) — إعادة استخدام KV cache يدويًا مع llama-server، تم التحقق في 22 ديسمبر 2026.",
          "[stillwarm على GitHub](https://github.com/vimalnakrani08/stillwarm) — أداة مساعدة بترخيص MIT لحفظ فتحات llama-server، آخر push في 7 يوليو 2026، تم التحقق في 22 ديسمبر 2026.",
          "[AIbase: Ramen AI](https://www.aibase.com/tool/27294) — منتج مختلف باسم مشابه، تم التحقق في 22 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — المحرك مفتوح المصدر الذي يقوم عليه RAMen.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — مشغّل نماذج محلية مفتوح المصدر مع API محلية.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب لتشغيل النماذج المحلية بواجهة محادثة.",
          "[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — نسخة متفرعة من llama.cpp في ملف واحد بواجهة محادثة.",
          "[دليل برمجيات النماذج المحلية](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-zh.webp",
    "title": "RAMen 评测：面向 llama.cpp 的本地会话记忆、方案与隐私",
    "seoTitle": "RAMen 评测：本地 AI 记忆、价格、隐私与 API",
    "intro": "RAMen 是 NEOTECH Inc. 推出的订阅制记忆套件。它的本地部分 RAMen Desktop 通过自带的专有 llama.cpp 构建在你的电脑上运行模型，把每次聊天保存到磁盘，并且据厂商称，重启后几秒内即可重新打开，长聊天也能保持流畅。它支持 Apple silicon 的 Mac、Windows 10 和 11 以及 Linux，提供 OpenAI、Anthropic 和 Ollama 风格的本地 API，需要 Pro 或 Lifetime 方案，或 14 天试用；免费方案只覆盖在线记忆服务。本评测说明你要安装什么、要花多少钱、数据去向何处，以及哪些说法仅依据厂商自己的测量。",
    "metaDescription": "RAMen 评测：基于 llama.cpp 的桌面应用，保存本地 AI 聊天，另有在线记忆服务。涵盖安装、付费方案、免费方案限制、API 与隐私。",
    "twitterDescription": "RAMen 评测：基于 llama.cpp 的本地应用，把每次聊天保存到磁盘，据厂商称可加快长聊天。免费方案不含桌面应用。价格、API、隐私。",
    "audience": "用本地模型进行长对话或运行编码智能体，想了解 RAMen Desktop 会安装什么、花多少钱、通过网络发送什么，以及哪些速度说法来自厂商自己的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RAMen 评测",
    "targetKeywords": [
      "ramen ai 评测",
      "ramen 软件",
      "ramen api",
      "ramen 应用",
      "ramen llama.cpp",
      "本地 llm 会话记忆",
      "llama.cpp kv cache 保存 恢复",
      "getramenai",
      "ramen 价格"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop 是专有的 llama.cpp 构建，据厂商称会把每次本地聊天保存到磁盘，几秒内即可重新打开；它需要 Pro 或 Lifetime 方案或试用，免费方案不含。** 速度数字均来自厂商，本站未测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "RAMen 会在我自己的电脑上运行模型吗？",
        "answer": "就 RAMen Desktop 而言，据厂商称是的：它在你的机器上启动随附的 llama.cpp 服务器，隐私政策称聊天会留在电脑上，除非你把它关联到 RAMen Online 或添加自己的云模型密钥。Desktop 需要 Pro、Lifetime 或 14 天试用；免费方案只覆盖在线记忆服务。",
        "bullets": [
          "它在 `http://127.0.0.1:8090/v1` 提供 OpenAI、Anthropic 和 Ollama 的 API，`ramen connect` 会替你配置 Cline、Continue、Aider、OpenCode 和 Open WebUI。",
          "你可以使用任意 GGUF 模型，复用已用 Ollama 或 LM Studio 下载的模型，或让 `ramen start` 挑一个适合你电脑的模型。",
          "厂商的速度结果涵盖 NVIDIA 显卡和一台 Apple silicon Mac；在 Mac 上低于约 16K token、在 NVIDIA 显卡上低于 21K 到 42K 时，RAMen 保持常规注意力。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "RAMen 是什么？",
        "anchor": "what-is-ramen"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "如何上手",
        "anchor": "getting-started"
      },
      {
        "label": "资料证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "方案与价格",
        "anchor": "pricing"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen 是专有套件，其本地部分 RAMen Desktop 封装 llama.cpp，把本地 AI 聊天保存到磁盘，据厂商称可加快长对话；Desktop 需要 Pro 或 Lifetime 方案，或 14 天试用。"
          },
          {
            "type": "plain-terms",
            "text": "你用一行命令安装、启动，再把编码智能体或聊天应用指向它；据厂商称，RAMen 会记住每次对话，重启后模型无需重新读取。"
          }
        ],
        "items": [
          "维护情况：厂商的更新日志最后更新于 2026 年 11 月 17 日，RAMen Desktop 的最新构建 1.4.2 发布于 2026 年 11 月 12 日，因此不适用项目停滞警告（2026 年 12 月 22 日核查）。",
          "费用：免费方案（$0）只覆盖在线记忆服务；RAMen Desktop 包含在 Pro（每月 $1.99 或每年 $19，附需要绑卡的 14 天试用）和 Lifetime（$79，前 500 位买家 $49）中。",
          "安装：所有系统都通过终端一行命令安装；没有双击安装包，也没有应用商店页面。",
          "数据：据厂商的隐私政策，除非你把 Desktop 关联到 RAMen Online 或使用自己密钥的云模型，否则它会把聊天保留在你的电脑上；启动时会向支付服务商 Polar 发送一次许可证检查。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 [getramenai.com](https://getramenai.com)（首页、how-it-works、更新日志、隐私政策、许可协议、退款政策）、安装脚本和 GitHub 发布数据，核查于 2026 年 12 月 22 日。PromptQuorum 没有安装、运行或测试 RAMen，因此不评估速度、稳定性和回答质量。创始人于 2026 年 11 月 6 日（版本 1.0.0）审核了本条目。方案、价格和条款此后有更新，创始人未再次审核。"
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "RAMen 是什么？",
        "content": [
          "**RAMen 是 NEOTECH Inc. 的记忆套件，分为两部分：面向 Claude、ChatGPT 等 AI 应用的在线记忆服务，以及 RAMen Desktop——一个通过 llama.cpp 运行模型的本地应用，llama.cpp 是大多数本地模型工具所基于的开源引擎。** 本评测讨论 Desktop，即本地 AI 部分。据厂商页面，它自带一个 llama.cpp 构建（MIT 许可），并增加两项功能：把每次对话的模型工作记忆（KV cache）保存到磁盘，并在对话继续时恢复；以及为每个新词只读取长对话中重要的部分。",
          "厂商的 how-it-works 页面指出，llama.cpp 本来就可以手动保存聊天，而 RAMen 对每次聊天都这样做。Desktop 是受许可协议约束的专有软件，未找到其公开源代码仓库：[ramen-releases](https://github.com/MatthewLeibel/ramen-releases) 仓库只托管下载包和发布说明。RAMen 连接器和 Claude Code 插件位于单独的仓库，所列许可证为 MIT。",
          "其他产品使用相近的名字；例如，AIbase 列出了另一个用于内容分类的 [Ramen AI](https://www.aibase.com/tool/27294) 工具包。本页讨论的是 NEOTECH Inc. 的 RAMen。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**RAMen Desktop 在终端中用每个系统一条命令安装；安装包托管在 GitHub Releases，没有图形安装程序。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac（Apple silicon）",
            "获取方式": "终端：`curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "选项": "Linux（x64、ARM64）",
            "获取方式": "同一条命令；`nvidia-smi` 可用时安装 NVIDIA 版，否则为 CPU 版"
          },
          {
            "选项": "Windows 10/11（x64）",
            "获取方式": "PowerShell：`irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "选项": "手动下载",
            "获取方式": "[GitHub 上的 RAMen 发布页](https://github.com/MatthewLeibel/ramen-releases/releases/latest)，.tar.gz 或 .zip，附 .sha256 校验和"
          },
          {
            "选项": "手机",
            "获取方式": "没有面向普通用户的应用；仅提供 [Android 和 iPhone](https://getramenai.com/developers.html) 开发者套件"
          },
          {
            "选项": "网站与方案",
            "获取方式": "[getramenai.com](https://getramenai.com)"
          },
          {
            "选项": "隐私与条款",
            "获取方式": "[RAMen 隐私政策](https://getramenai.com/privacy.html)；[许可协议](https://getramenai.com/terms.html)；[退款政策](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "核查的版本：1.4.2（2026 年 11 月 12 日），核查于 2026 年 12 月 22 日。需要终端：安装后，如果你没有模型，`ramen start` 会下载一个并让 RAMen 在后台运行。安装程序会把 `~/.ramen/bin` 加入 shell 的 PATH，并把保存的聊天放在 `~/.context-engine`；安装程序自己的说明称，`rm -rf ~/.ramen` 可删除该程序。把脚本直接通过管道交给 shell 会执行来自互联网的代码，请先阅读该脚本。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**厂商没有给出最低内存、磁盘或系统版本；其公布的测试运行在 16 GB 的 Mac mini M2 Pro、RTX A6000、RTX 4090 和 NVIDIA L4 上。**"
        ],
        "columns": [
          "项目",
          "资料所述"
        ],
        "rows": [
          {
            "项目": "Mac",
            "资料所述": "仅支持 Apple silicon（M1 或更新）；安装程序会拒绝 Intel Mac"
          },
          {
            "项目": "Windows",
            "资料所述": "Windows 10 和 11，64 位；有 CPU 版，检测到 NVIDIA GPU 时使用 NVIDIA（CUDA）版"
          },
          {
            "项目": "Linux",
            "资料所述": "x64（CPU、NVIDIA，以及通过 `RAMEN_VULKAN=1` 面向 AMD 和 Intel Arc 显卡的 Vulkan 预览版）和 ARM64（CPU，自 1.4.2 起另有面向 DGX Spark 和 Jetson 的 CUDA 版）"
          },
          {
            "项目": "仅 CPU 的机器",
            "资料所述": "Windows 和 Linux 有 CPU 版；已公布的速度结果只涵盖 NVIDIA 显卡和 Apple silicon Mac"
          },
          {
            "项目": "模型",
            "资料所述": "任意 GGUF 模型、已用 Ollama 或 LM Studio 下载的模型，或由 RAMen 挑选并下载的模型；模型许可证由各模型作者自己规定"
          },
          {
            "项目": "方案",
            "资料所述": "Desktop 需要 Pro 或 Lifetime 许可证密钥或 14 天试用，通过 Polar 商店购买"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "如何上手",
        "content": [
          "**这些步骤依据厂商页面；PromptQuorum 没有执行过。**"
        ],
        "numberedItems": [
          {
            "title": "运行安装程序",
            "whyItMatters": "使用适合你系统的一行命令；脚本会下载安装包，并在安装前验证其 SHA-256 校验和。"
          },
          {
            "title": "启动 RAMen",
            "whyItMatters": "`ramen start` 会找到适合你电脑的模型，从 Hugging Face 下载并在后台运行；你也可以指向已有的 GGUF 文件，或 Ollama、LM Studio 模型。"
          },
          {
            "title": "连接你的应用",
            "whyItMatters": "`ramen connect cline`（或 continue、aider、opencode、openwebui）会配置该工具；`ramen claude` 和 `ramen connect codex` 在本地模型上启动 Claude Code 和 Codex；任何支持 OpenAI API 的程序都可使用本地端点。"
          },
          {
            "title": "开始试用或激活方案",
            "whyItMatters": "`ramen activate YOUR-KEY` 用 Pro 或 Lifetime 密钥解锁 Desktop；免费密钥不会启用 Desktop，14 天试用在结账时需要绑定银行卡。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料证实的功能",
        "content": [
          "**以下都是厂商的描述；速度和质量数字是厂商 2026 年 11 月的自测，每种设置只运行一次，不是独立测试。**"
        ],
        "items": [
          "**会话记忆。**RAMen Desktop 在使用过程中把每次对话的 KV cache 保存到磁盘，并在对话继续时恢复，即使重启之后也可以；许多聊天和智能体共用少数几个活跃的 GPU 槽位，其余的在磁盘上等待。厂商称，在 Mac mini M2 Pro 上用 Qwen3 4B 重新打开一个 69,864 个 token 的聊天只需 3.7 秒，而不是 12.7 分钟的重新读取；在 NVIDIA L4 上重新打开一个 104,744 个 token 的聊天只需 1.8 秒，而不是 220 秒。",
          "**选择性读取。**RAMen 不会为每个新词读取全部记忆，而是为每个数据块保留摘要，读取约 8,000 个 token 的内容，外加对话的开头和最新部分。只有长度超过在你的机器上更快的临界点时才会启用；在 Mac 上低于约 16K token、在 NVIDIA 显卡上低于 21K 到 42K 时保持常规注意力。厂商称，在一个模型的细节查找测试中，直到 64K token 的回答都与完整注意力相同。",
          "**厂商基准测试。**长对话中的写入速度从每秒 8.4 个 token 升到 20.4（RTX A6000，Qwen3 32B，87K token），从 31 升到 88（RTX 4090，Qwen3 4B，224K token），从 7.4 升到 22.6（Mac mini M2 Pro，Qwen3 4B，81K token）；在 NVIDIA L4 上用 Qwen3 4B 处理 128K token 时，16 位精度下的数字分别为 9.1 和 42.2。",
          "**小内存跑大模型。**在 Pro 中，比内存还大的混合专家模型，例如 16 GB Mac mini M2 Pro 上的 gpt-oss 120B（63 GB），借助 RAMen 自己的专家缓存运行；厂商测得提示读取为每秒 62 个 token（对比 14），写入为 2.8（对比 1.9），并称大模型适合后台和智能体工作。",
          "**在本地模型上使用编码工具。**`ramen claude` 在你电脑上的模型上启动 Claude Code，`ramen connect codex` 添加 Codex 配置；发布说明补充道，本地模型的能力远不及 Anthropic 或 OpenAI 自己的模型，因此更适合较简单的任务。",
          "**精简历史。**RAMen 可以不带格式地重发较早的回答，更早的回答只在你的消息需要时才重发；在 24 轮的聊天中，厂商测得使用 Claude Sonnet 5.5 时 token 减少 70%，使用 Qwen3 4B 时减少 67%。对本地模型是可选项，用 `ramen start --lean-history on` 开启。",
          "**跨应用记忆（预览）。**`ramen online` 把电脑关联到 RAMen Memory，`ramen sleep` 让你自己的模型根据对话写笔记；厂商称 Sleep 是可能出错的预览功能，并称在 M2 Pro 上处理十个聊天约需 18 分钟。",
          "**厂商自己说明的限制。**长聊天加速加快的是写入，而不是新的长提示的首次读取；目前还不能与草稿模型（推测解码）叠加；按设计只保留小记忆的模型收益很小；在显卡上，恢复后聊天的后续词可能与重新读取略有不同；而把 RAMen 指向普通的 llama-server 会关闭选择性读取。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "方案与价格",
        "content": [
          "**RAMen Desktop 包含在 Pro 和 Lifetime 中；据厂商的许可协议及其 1.4.1 发布说明，Free 方案（$0）只覆盖在线记忆服务。**"
        ],
        "columns": [
          "方案",
          "价格",
          "包含内容"
        ],
        "rows": [
          {
            "方案": "Free",
            "价格": "$0",
            "包含内容": "50 条笔记、3 条必知事实、2 个已连接应用、每月 3 次 Endless 聊天保存；不含 RAMen Desktop"
          },
          {
            "方案": "Pro",
            "价格": "每月 $1.99 或每年 $19",
            "包含内容": "全部功能，包括最多 3 台电脑上的 RAMen Desktop；14 天试用，结账时需要绑卡"
          },
          {
            "方案": "Lifetime",
            "价格": "一次性 $79，前 500 位买家 $49",
            "包含内容": "一人使用的全部 Pro 功能；厂商的措辞是「for as long as RAMen runs」（英文，大意为只要 RAMen 还在运行）"
          },
          {
            "方案": "RAMen Cloud AI",
            "价格": "每月 $9.99 起；额外额度 $2 起",
            "包含内容": "为 Bowl 规划器提供的可选 Claude 驱动 AI，单独计费；Desktop 不需要"
          },
          {
            "方案": "Business",
            "价格": "未列出",
            "包含内容": "1.4.1 说明称团队服务器模式（每人一个密钥）随商业许可提供；未列出价格"
          }
        ],
        "note": "价格以美元计，于 2026 年 12 月 22 日在 getramenai.com 读取；销售税由支付服务商 Polar 在结账时处理。厂商称，早先上线优惠 Pro for life 的持有者可继续保留。据许可协议，试用或付费方案结束时，其 Pro 部分（包括 RAMen Desktop）会停止；使用同一邮箱的免费密钥，你可以在免费限额内保留在线记忆。退款政策对月付、年付和 Lifetime 方案给予 14 天。",
        "callouts": [
          {
            "type": "note",
            "text": "价格和条款是厂商截至 2026 年 12 月 22 日公布的说法，可能会变化。这不是财务或法律建议；购买前请阅读许可协议和退款政策。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**隐私政策（2026 年 11 月 17 日起生效）称，除非你把 RAMen Desktop 关联到 RAMen Online 或用自己的密钥选择云模型，否则它会把聊天保留在你的电脑上。**政策列出了 Desktop 会发送的内容：使用许可证密钥时，启动时向支付服务商 Polar 发送密钥、商店标识符和匿名的机器标签（平台加一段由机器派生的短代码，而非机器名）；当 `ramen start` 下载模型时，连接 Hugging Face，后者能看到你的互联网地址和所请求的文件。政策称 Desktop 没有统计分析、崩溃报告或跟踪。",
          "RAMen Online 是连接器、Chrome 扩展和 `ramen online` 背后的记忆服务，运行在 Cloudflare 上，数据静态加密存储；政策称厂商不会读取、出售、共享你保存的内容，也不会用它来训练。使用云模型和你自己的密钥时，你的对话会按该公司的条款发送给它；使用 RAMen Cloud AI 时，Bowl 的内容会发送给 Anthropic。On my devices 选项把记忆保留在你自己的电脑上。网站使用不带 Cookie 的 Cloudflare Web Analytics，托管在 GitHub Pages 上；购买通过 Polar 完成，Polar 会把你的姓名、邮箱、国家和所购内容提供给厂商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是厂商的说法，不是审计结果，PromptQuorum 也没有检查网络流量。厂商的安全页面称其在 2026 年 11 月 14 日完成了一次完整的代码安全审查；这同样是厂商自己的说法。没有找到 Desktop 的公开源代码仓库，因此这些说法无法对照代码核实。本节不构成法律建议：在把客户数据放入任何工具之前，请查看隐私政策以及你自己的义务，例如 GDPR 或公司规定。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**编码智能体用户：**在本地模型上运行 Cline、Continue、Aider 或 OpenCode，并且每次重启后长会话要重新读取而浪费时间的人。",
          "**拥有 NVIDIA RTX 或 Apple silicon 设备的用户：**需要处理很长的对话，厂商称这种情况下收益最大。",
          "**希望在 Claude、ChatGPT 和本地模型之间共用一份记忆的人：**并且愿意为此订阅。",
          "**谨慎的买家：**想在付费之前先试用 14 天；试用需要绑卡，厂商称在结束前取消不会扣费。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与质量。**所有基准测试数据以及回答完全一致的说法都来自厂商；PromptQuorum 没有做任何测试，也没有找到独立测量。",
          "**成熟度。**2026 年 11 月 6 日至 12 日间发布了七个 Desktop 版本（1.0.0 到 1.4.2），1.4.0（11 月 9 日）和 1.4.1（11 月 11 日）的发布说明改变了免费方案的范围，价格和隐私条款也在首个版本发布后六周内有变动，因此预计还会有变化，也没有关于稳定性或支持的长期记录。",
          "**源代码与审计。**没有找到 Desktop 的公开源代码仓库，也没有找到第三方审计；许可协议禁止逆向工程，法律允许的情形除外。",
          "**系统要求与磁盘占用。**没有公布最低内存、磁盘或系统版本，厂商也没有给出保存的聊天占用多大空间。",
          "**许可证检查。**隐私政策描述了启动时的许可证检查，但其具体流量未经检查，政策也没有说明 Desktop 在检查未成功时能运行多久。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "RAMen 所基于的开源引擎；槽位的保存与恢复需手动完成"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带模型库和本地 API 的开源模型运行器"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "内置聊天和模型浏览器的桌面应用"
          },
          {
            "应用": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "单文件的 llama.cpp 分支，内置聊天和写作界面"
          },
          {
            "应用": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "平台": "README：已在 Mac 上测试；预计支持 Linux；Windows 未测试",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "自动化 llama-server 槽位保存与恢复的 Python 辅助工具；最后一次 push 在 2026 年 7 月 7 日"
          }
        ],
        "note": "选择之前，请在各应用自己的页面上确认其当前的价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "RAMen 的免费方案足以运行本地模型吗？",
            "a": "不够。据厂商的许可协议及其 2026 年 11 月 11 日的 1.4.1 发布说明，RAMen Desktop 包含在 Pro、Lifetime 和 14 天试用中，Free 密钥只覆盖你的 AI 应用里的在线记忆和聊天保存功能。Free 方案包含 50 条笔记、3 条必知事实、2 个已连接应用，以及每月 3 次 Endless 聊天保存。"
          },
          {
            "q": "试用或方案结束后会怎样？",
            "a": "许可协议称，试用或付费方案结束时，Pro 部分（包括 RAMen Desktop）会停止，1.4.1 发布说明称 RAMen 此时会要求有效的方案。使用同一邮箱的免费密钥，你可以在免费限额内保留在线记忆。PromptQuorum 没有找到关于磁盘上已保存聊天文件会怎样的说明，安装程序称这些文件位于 `~/.context-engine`。"
          },
          {
            "q": "RAMen 有 API 吗？",
            "a": "有，是本地 API。RAMen Desktop 在你的电脑上提供 OpenAI、Anthropic Messages 和 Ollama 风格的 API，默认地址为 `http://127.0.0.1:8090/v1`，`ramen connect` 会配置 Cline、Continue、Aider、OpenCode 和 Open WebUI。1.4.1 说明补充了每人一个密钥的团队服务器模式，厂商称它随 RAMen 商业许可提供。"
          },
          {
            "q": "RAMen 开源吗？在 GitHub 上吗？",
            "a": "没有找到 RAMen Desktop 的公开源代码仓库。GitHub 上的 [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) 仓库只托管下载包和发布说明。RAMen 连接器 [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp) 和 Claude Code 插件 [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins) 是单独的仓库，所列许可证为 MIT；Desktop 基于 llama.cpp（MIT）。"
          },
          {
            "q": "选择性读取会改变模型给出的回答吗？",
            "a": "厂商称，在其一个模型的细节查找测试中，直到 64K token 的回答都与完整注意力相同，并称长推理尚未测量。它还指出，在显卡上，恢复后聊天的后续词可能与重新读取略有不同。这些是厂商的测试，未经独立核实。"
          },
          {
            "q": "RAMen 可以离线使用吗？",
            "a": "模型一旦在磁盘上，RAMen Desktop 就在你的电脑上运行它。据隐私政策（2026 年 11 月 17 日生效），它会为使用密钥时启动时的许可证检查和从 Hugging Face 下载模型发送数据，另外还有可选的关联：RAMen Online、使用你自己密钥的云模型，或像 Claude Desktop 这样通过 `ramen mcp` 读取答案的应用。政策称不会发送其他内容（并称 Desktop 没有分析、崩溃报告或跟踪），PromptQuorum 未对此做过测试。政策没有说明 Desktop 在许可证检查未成功时能运行多久，因此在依赖离线使用之前请先自己测试。"
          },
          {
            "q": "保存的聊天需要多少磁盘空间？",
            "a": "厂商没有公布任何数字。保存的聊天包含模型的工作记忆（KV cache），它随聊天长度和模型大小增长。仅作量级参考，开源工具 stillwarm 的 README 估计，8B 模型处理一次 32K token 的会话约需 4.3 GB；RAMen 自己的文件可能不同。保存的聊天位于 `~/.context-engine`。"
          },
          {
            "q": "没有 RAMen 我能保存和恢复聊天吗？",
            "a": "可以，手动完成。llama.cpp 的 llama-server 可以用 `--slot-save-path` 和它的 slots API 保存并恢复某个槽位的 KV cache，正如一篇[社区教程](https://github.com/ggml-org/llama.cpp/discussions/13606)所示；stillwarm 仅为 llama-server 自动化了这一过程，其 README 称 Ollama 和 LM Studio 没有槽位端点。RAMen 的卖点是对每次聊天自动完成这件事。"
          },
          {
            "q": "RAMen 和 Ramen AI 是同一个东西吗？",
            "a": "不是。其他产品使用相近的名字；例如，AIbase 列出了另一个用于 LLM 内容分类的 [Ramen AI](https://www.aibase.com/tool/27294) 工具包。本页讨论的是 [getramenai.com](https://getramenai.com) 上 NEOTECH Inc. 的 RAMen，即带有基于 llama.cpp 的 Desktop 应用的记忆套件。"
          },
          {
            "q": "RAMen 是 llama.cpp 团队做的吗？",
            "a": "不是。RAMen 由 NEOTECH Inc. 制作，该公司称 RAMen Desktop 基于 llama.cpp，并随附其 MIT 许可证；llama.cpp 项目本身是一个独立的开源项目。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "RAMen Desktop 是 llama.cpp 之上的专有层，把聊天保存到磁盘，并且据厂商的测量，几秒内即可恢复智能体会话，还能加快 NVIDIA 和 Apple silicon 机器上的超长对话。它属于订阅制：免费方案不含它，Pro 在需要绑卡的 14 天试用后为每月 $1.99。另一方面，Desktop 没有公开源代码仓库，其方案和条款在首个版本发布后多次变动（发布说明：1.4.0 为 2026 年 11 月 9 日，1.4.1 为 11 月 11 日），付费使用会在启动时联系许可证服务器，而且所有性能数字都来自厂商自己。它适合运行长本地聊天或编码智能体、并愿意在试用后订阅的人；需要经过审计的隐私保障、经过验证的速度说法或免费本地工具的人，应先比较 llama.cpp 的槽位保存、Ollama 和 KoboldCpp。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[RAMen 网站与方案](https://getramenai.com) — 方案、平台和常见问题，核查于 2026 年 12 月 22 日。",
          "[RAMen 的工作原理](https://getramenai.com/how-it-works.html) — Desktop 会话记忆、选择性读取、厂商基准测试与限制，核查于 2026 年 12 月 22 日。",
          "[RAMen 更新日志](https://getramenai.com/changelog.html) — 最新条目为 2026 年 11 月 17 日，核查于 2026 年 12 月 22 日。",
          "[RAMen 隐私政策](https://getramenai.com/privacy.html) — 发送与保留的数据，2026 年 11 月 17 日起生效，核查于 2026 年 12 月 22 日。",
          "[RAMen 许可协议](https://getramenai.com/terms.html) — 方案、Free 方案限制，以及方案结束时会停止的内容，核查于 2026 年 12 月 22 日。",
          "[RAMen 退款政策](https://getramenai.com/refunds.html) — 退款期限，核查于 2026 年 12 月 22 日。",
          "[RAMen 安全页面](https://getramenai.com/security.html) — 厂商关于其安全审查的说明，更新于 2026 年 11 月 14 日，核查于 2026 年 12 月 22 日。",
          "[GitHub 上的 RAMen 发布页](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2，发布于 2026 年 11 月 12 日，另有 1.1.0 到 1.4.1 的发布说明，核查于 2026 年 12 月 22 日。",
          "[llama.cpp 槽位保存与恢复教程](https://github.com/ggml-org/llama.cpp/discussions/13606) — 用 llama-server 手动复用 KV cache，核查于 2026 年 12 月 22 日。",
          "[GitHub 上的 stillwarm](https://github.com/vimalnakrani08/stillwarm) — 用于 llama-server 槽位保存的 MIT 许可辅助工具，最后一次 push 在 2026 年 7 月 7 日，核查于 2026 年 12 月 22 日。",
          "[AIbase：Ramen AI](https://www.aibase.com/tool/27294) — 名字相近的另一个产品，核查于 2026 年 12 月 22 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained) — RAMen 底层的开源引擎。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 带本地 API 的开源本地模型运行器。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 带聊天界面、用于运行本地模型的桌面应用。",
          "[KoboldCpp 评测](/zh/power-local-llm/koboldcpp-review) — 带聊天界面的单文件 llama.cpp 分支。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-06",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/ramen-review-hero-ko.webp",
    "title": "RAMen 리뷰: llama.cpp용 로컬 세션 메모리, 플랜, 개인정보",
    "seoTitle": "RAMen 리뷰: 로컬 AI 메모리, 가격, 개인정보, API",
    "intro": "RAMen은 NEOTECH Inc.가 내놓은 구독형 메모리 제품군입니다. 로컬 부분인 RAMen Desktop은 자체 독점 llama.cpp 빌드로 내 컴퓨터에서 모델을 실행하고, 모든 채팅을 디스크에 저장하며, 개발사에 따르면 재시작 후에도 몇 초 만에 다시 열고 긴 채팅도 빠르게 유지합니다. Apple silicon Mac, Windows 10과 11, Linux에서 동작하고, OpenAI, Anthropic, Ollama 방식의 로컬 API를 제공하며, Pro 또는 Lifetime 플랜이나 14일 체험이 필요합니다. 무료 플랜은 온라인 메모리 서비스만 해당합니다. 이 리뷰는 무엇을 설치하는지, 비용이 얼마인지, 데이터가 어디로 가는지, 그리고 어떤 주장이 개발사 자체 측정에만 근거하는지를 다룹니다.",
    "metaDescription": "RAMen 리뷰: 로컬 AI 채팅을 저장하는 llama.cpp 기반 데스크톱 앱과 온라인 메모리 서비스. 유료 플랜, 무료 플랜 제한, API, 개인정보를 정리했습니다.",
    "twitterDescription": "RAMen 리뷰: 모든 채팅을 디스크에 저장하고 개발사에 따르면 긴 채팅을 빠르게 하는 로컬 llama.cpp 앱. 무료 플랜에는 데스크톱 앱이 없습니다. 가격, API, 개인정보.",
    "audience": "긴 대화나 코딩 에이전트에 로컬 모델을 쓰면서 RAMen Desktop이 무엇을 설치하고, 비용이 얼마이며, 네트워크로 무엇을 보내는지, 그리고 어떤 속도 주장이 개발사 자체의 것인지 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RAMen 리뷰",
    "targetKeywords": [
      "ramen ai 리뷰",
      "ramen 소프트웨어",
      "ramen api",
      "ramen 앱",
      "ramen llama.cpp",
      "로컬 llm 세션 메모리",
      "llama.cpp kv 캐시 저장 복원",
      "getramenai",
      "ramen 가격"
    ],
    "current_models_mentioned": [
      "Qwen3",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "NVIDIA RTX GPU",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**RAMen Desktop은 개발사에 따르면 각 로컬 채팅을 디스크에 저장해 몇 초 만에 다시 여는 독점 llama.cpp 빌드로, 무료 플랜이 아니라 Pro 또는 Lifetime 플랜이나 체험이 필요합니다.** 속도 수치는 개발사 자체 것이며 여기서는 검증하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "RAMen은 모델을 내 컴퓨터에서 실행하나요?",
        "answer": "RAMen Desktop은 개발사에 따르면 그렇습니다. 내 컴퓨터에서 함께 제공되는 llama.cpp 서버를 시작하며, 개인정보 처리방침에는 RAMen Online에 연결하거나 자신의 클라우드 모델 키를 추가하지 않는 한 채팅이 컴퓨터에 머문다고 되어 있습니다. Desktop에는 Pro, Lifetime 또는 14일 체험이 필요하고, 무료 플랜은 온라인 메모리 서비스만 해당합니다.",
        "bullets": [
          "`http://127.0.0.1:8090/v1`에서 OpenAI, Anthropic, Ollama API를 지원하며, `ramen connect`가 Cline, Continue, Aider, OpenCode, Open WebUI를 대신 설정해 줍니다.",
          "어떤 GGUF 모델이든 쓸 수 있고, Ollama나 LM Studio로 이미 내려받은 모델을 재사용하거나, `ramen start`가 컴퓨터에 맞는 모델을 고르게 할 수도 있습니다.",
          "개발사의 속도 결과는 NVIDIA 카드와 Apple silicon Mac을 대상으로 하며, Mac에서 약 16K 토큰, NVIDIA 카드에서 21K~42K 토큰 아래에서는 RAMen이 일반 어텐션을 유지합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "RAMen이란?",
        "anchor": "what-is-ramen"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "시작하는 방법",
        "anchor": "getting-started"
      },
      {
        "label": "출처가 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "플랜과 가격",
        "anchor": "pricing"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 앱과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RAMen은 독점 제품군이며, 로컬 부분인 RAMen Desktop은 llama.cpp를 감싸 로컬 AI 채팅을 디스크에 저장하고 개발사에 따르면 긴 대화를 빠르게 합니다. Desktop에는 Pro 또는 Lifetime 플랜이나 14일 체험이 필요합니다."
          },
          {
            "type": "plain-terms",
            "text": "한 줄 명령으로 설치해 실행한 뒤 코딩 에이전트나 채팅 앱을 연결합니다. 개발사에 따르면 RAMen이 각 대화를 기억하므로 재시작 후 모델이 대화를 다시 읽을 때까지 기다릴 필요가 없습니다."
          }
        ],
        "items": [
          "유지보수: 개발사의 변경 기록은 2026년 11월 17일에 마지막으로 업데이트되었고, RAMen Desktop의 최신 빌드 1.4.2는 2026년 11월 12일에 공개되어 방치된 프로젝트 경고는 해당하지 않습니다(2026년 12월 22일 확인).",
          "비용: 무료 플랜($0)은 온라인 메모리 서비스만 해당합니다. RAMen Desktop은 Pro(월 $1.99 또는 연 $19, 카드가 필요한 14일 체험 포함)와 Lifetime($79, 처음 500명은 $49)에 포함됩니다.",
          "설치: 모든 시스템에서 터미널 한 줄 명령어를 사용합니다. 더블클릭 설치 프로그램도, 앱 스토어 등록도 없습니다.",
          "데이터: 개발사의 개인정보 처리방침에 따르면 RAMen Online이나 자신의 키를 쓰는 클라우드 모델에 연결하지 않는 한 Desktop은 채팅을 내 컴퓨터에 보관합니다. 시작할 때 결제 업체 Polar로 라이선스 확인이 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 [getramenai.com](https://getramenai.com)(홈, how-it-works, 변경 기록, 개인정보 처리방침, 라이선스 계약, 환불 정책), 설치 스크립트, GitHub 릴리스 데이터를 바탕으로 하며 2026년 12월 22일에 확인했습니다. PromptQuorum은 RAMen을 설치, 실행, 벤치마크하지 않았으므로 속도, 안정성, 답변 품질은 평가하지 않습니다. 창립자는 2026년 11월 6일 기준(버전 1.0.0)으로 이 항목을 검토했습니다. 플랜, 가격, 약관은 그 이후 갱신되었으며 창립자가 다시 검토하지는 않았습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-ramen",
        "title": "RAMen이란?",
        "content": [
          "**RAMen은 NEOTECH Inc.의 메모리 제품군으로 두 가지 면이 있습니다. Claude, ChatGPT 등 AI 앱을 위한 온라인 메모리 서비스, 그리고 대부분의 로컬 모델 도구가 기반으로 삼는 오픈소스 엔진 llama.cpp로 모델을 실행하는 로컬 앱 RAMen Desktop입니다.** 이 리뷰는 로컬 AI 쪽인 Desktop을 다룹니다. 개발사 페이지에 따르면 자체 llama.cpp 빌드(MIT 라이선스)를 제공하며 두 가지를 더합니다. 대화마다 모델의 작업 메모리(KV 캐시)를 디스크에 저장해 대화가 이어질 때 복원하는 것, 그리고 새 단어마다 긴 대화에서 중요한 부분만 읽는 것입니다.",
          "개발사의 how-it-works 페이지는 llama.cpp가 이미 채팅을 수동으로 저장할 수 있고 RAMen은 모든 채팅에 대해 그 일을 한다고 설명합니다. Desktop은 라이선스 계약에 따른 독점 소프트웨어이며 공개 소스 저장소는 찾지 못했습니다. [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) 저장소에는 다운로드 패키지와 릴리스 노트만 있습니다. RAMen 커넥터와 Claude Code 플러그인은 별도 저장소에 있으며 표시된 라이선스는 MIT입니다.",
          "비슷한 이름의 제품도 있습니다. 예를 들어 AIbase는 콘텐츠 분류용의 다른 [Ramen AI](https://www.aibase.com/tool/27294) 툴킷을 소개합니다. 이 페이지는 NEOTECH Inc.의 RAMen을 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**RAMen Desktop은 시스템마다 명령어 하나로 터미널에서 설치하며, 패키지는 GitHub Releases에 있고 그래픽 설치 프로그램은 없습니다.**"
        ],
        "columns": [
          "옵션",
          "입수 방법"
        ],
        "rows": [
          {
            "옵션": "Mac(Apple silicon)",
            "입수 방법": "터미널: `curl -fsSL https://getramenai.com/install.sh | bash`"
          },
          {
            "옵션": "Linux(x64, ARM64)",
            "입수 방법": "같은 명령어. `nvidia-smi`가 동작하면 NVIDIA 빌드, 아니면 CPU 빌드"
          },
          {
            "옵션": "Windows 10/11(x64)",
            "입수 방법": "PowerShell: `irm https://getramenai.com/install.ps1 | iex`"
          },
          {
            "옵션": "수동 다운로드",
            "입수 방법": "[GitHub의 RAMen 릴리스](https://github.com/MatthewLeibel/ramen-releases/releases/latest), .sha256 체크섬이 있는 .tar.gz 또는 .zip"
          },
          {
            "옵션": "휴대폰",
            "입수 방법": "일반 사용자용 앱은 없음. [Android와 iPhone](https://getramenai.com/developers.html)용 개발자 키트만 제공"
          },
          {
            "옵션": "웹사이트와 플랜",
            "입수 방법": "[getramenai.com](https://getramenai.com)"
          },
          {
            "옵션": "개인정보와 약관",
            "입수 방법": "[RAMen 개인정보 처리방침](https://getramenai.com/privacy.html), [라이선스 계약](https://getramenai.com/terms.html), [환불 정책](https://getramenai.com/refunds.html)"
          }
        ],
        "note": "확인한 버전: 1.4.2(2026년 11월 12일), 2026년 12월 22일 확인. 터미널이 필요합니다. 설치 후 `ramen start`는 모델이 없으면 내려받고 RAMen을 백그라운드에서 실행합니다. 설치 프로그램은 셸 PATH에 `~/.ramen/bin`을 추가하고 저장된 채팅을 `~/.context-engine`에 보관하며, 설치 프로그램 자체 안내에 따르면 `rm -rf ~/.ramen`으로 프로그램을 제거할 수 있습니다. 스크립트를 셸에 바로 파이프로 넘기면 인터넷의 코드를 실행하게 되므로, 먼저 스크립트를 읽어 보세요."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**개발사는 최소 RAM, 디스크, OS 버전을 밝히지 않았으며, 공개된 테스트는 16 GB Mac mini M2 Pro, RTX A6000, RTX 4090, NVIDIA L4에서 실행되었습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 기재 내용"
        ],
        "rows": [
          {
            "항목": "Mac",
            "출처의 기재 내용": "Apple silicon(M1 이상)만 지원하며 설치 프로그램은 Intel Mac을 거부합니다"
          },
          {
            "항목": "Windows",
            "출처의 기재 내용": "Windows 10과 11 64비트. CPU 빌드가 있고 NVIDIA GPU가 감지되면 NVIDIA(CUDA) 빌드를 사용합니다"
          },
          {
            "항목": "Linux",
            "출처의 기재 내용": "x64(CPU, NVIDIA, 그리고 `RAMEN_VULKAN=1`로 쓰는 AMD와 Intel Arc용 Vulkan 프리뷰)와 ARM64(CPU, 그리고 1.4.2부터 DGX Spark와 Jetson용 CUDA 빌드)"
          },
          {
            "항목": "CPU만 있는 기기",
            "출처의 기재 내용": "Windows와 Linux용 CPU 빌드가 있지만, 공개된 속도 결과는 NVIDIA 카드와 Apple silicon Mac만 대상으로 합니다"
          },
          {
            "항목": "모델",
            "출처의 기재 내용": "어떤 GGUF 모델이든, Ollama나 LM Studio로 이미 내려받은 모델, 또는 RAMen이 골라 내려받는 모델. 모델 라이선스는 각 모델 제작사의 것입니다"
          },
          {
            "항목": "플랜",
            "출처의 기재 내용": "Desktop에는 Pro 또는 Lifetime 라이선스 키나 14일 체험이 필요하며 Polar 스토어에서 구매합니다"
          }
        ]
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**아래 단계는 개발사 페이지를 따른 것이며 PromptQuorum이 실행해 본 것은 아닙니다.**"
        ],
        "numberedItems": [
          {
            "title": "설치 프로그램 실행",
            "whyItMatters": "내 시스템용 한 줄 명령어를 사용합니다. 스크립트는 패키지를 내려받아 설치 전에 SHA-256 체크섬을 검증합니다."
          },
          {
            "title": "RAMen 시작",
            "whyItMatters": "`ramen start`는 컴퓨터에 맞는 모델을 찾아 Hugging Face에서 내려받고 백그라운드에서 실행합니다. 이미 있는 GGUF 파일이나 Ollama, LM Studio 모델을 지정할 수도 있습니다."
          },
          {
            "title": "앱 연결",
            "whyItMatters": "`ramen connect cline`(또는 continue, aider, opencode, openwebui)이 도구를 설정합니다. `ramen claude`와 `ramen connect codex`는 로컬 모델로 Claude Code와 Codex를 시작하며, OpenAI API를 지원하는 어떤 프로그램도 로컬 엔드포인트를 쓸 수 있습니다."
          },
          {
            "title": "체험 시작 또는 플랜 활성화",
            "whyItMatters": "`ramen activate YOUR-KEY`로 Pro 또는 Lifetime 키를 써서 Desktop을 활성화합니다. 무료 키로는 Desktop이 켜지지 않으며, 14일 체험은 결제 시 카드가 필요합니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처가 확인한 기능",
        "content": [
          "**아래는 모두 개발사의 설명입니다. 속도와 품질 수치는 설정당 한 번 실행한 2026년 11월 개발사 자체 측정이며 독립적인 테스트가 아닙니다.**"
        ],
        "items": [
          "**세션 메모리.** RAMen Desktop은 각 대화의 KV 캐시를 진행하는 동안 디스크에 저장하고 대화가 이어질 때, 재시작 후에도, 복원합니다. 많은 채팅과 에이전트가 소수의 활성 GPU 슬롯을 공유하고 나머지는 디스크에서 대기합니다. 개발사에 따르면 Mac mini M2 Pro에서 Qwen3 4B로 69,864토큰 채팅을 다시 여는 데 12.7분의 재독해 대신 3.7초, NVIDIA L4에서 104,744토큰 채팅은 220초 대신 1.8초가 걸렸습니다.",
          "**선택적 읽기.** 새 단어마다 전체 메모리를 읽는 대신, RAMen은 각 블록의 요약을 보관하고 약 8,000토큰 분량에 대화의 시작 부분과 최근 부분을 더해 읽습니다. 내 기기에서 더 빨라지는 길이를 넘을 때만 켜지며, Mac에서 약 16K, NVIDIA 카드에서 21K~42K 토큰 아래에서는 일반 어텐션을 유지합니다. 개발사에 따르면 한 모델로 한 세부 정보 찾기 테스트에서 64K 토큰까지는 완전한 어텐션과 같은 답변이 나왔습니다.",
          "**개발사 벤치마크.** 긴 대화에서 글쓰기 속도는 RTX A6000(Qwen3 32B, 87K 토큰)에서 초당 8.4에서 20.4토큰, RTX 4090(Qwen3 4B, 224K 토큰)에서 31에서 88, Mac mini M2 Pro(Qwen3 4B, 81K 토큰)에서 7.4에서 22.6으로 올랐습니다. NVIDIA L4에서 Qwen3 4B, 128K 토큰의 16비트 수치는 9.1과 42.2였습니다.",
          "**작은 메모리에서 큰 모델.** Pro에서는 메모리보다 큰 전문가 혼합 모델, 예를 들어 16 GB Mac mini M2 Pro의 gpt-oss 120B(63 GB)가 RAMen 자체 전문가 캐시로 실행됩니다. 개발사는 프롬프트 읽기를 초당 14토큰 대비 62토큰, 쓰기를 1.9 대비 2.8로 측정했으며 큰 모델은 백그라운드와 에이전트 작업에 어울린다고 말합니다.",
          "**로컬 모델로 쓰는 코딩 도구.** `ramen claude`는 내 컴퓨터의 모델로 Claude Code를 시작하고 `ramen connect codex`는 Codex 프로필을 추가합니다. 릴리스 노트는 로컬 모델이 Anthropic이나 OpenAI 자체 모델보다 훨씬 능력이 낮아 더 단순한 작업에 맞는다고 덧붙입니다.",
          "**가벼운 기록.** RAMen은 이전 답변을 서식 없이 다시 보낼 수 있고, 더 오래된 답변은 메시지가 필요로 할 때만 보냅니다. 24턴 채팅에서 개발사는 Claude Sonnet 5.5로 토큰 70%, Qwen3 4B로 67% 감소를 측정했습니다. 로컬 모델에서는 `ramen start --lean-history on`으로 선택해 켭니다.",
          "**앱 간 메모리(프리뷰).** `ramen online`은 컴퓨터를 RAMen Memory에 연결하고, `ramen sleep`은 내 모델이 대화에서 메모를 쓰게 합니다. 개발사는 Sleep을 오류가 있을 수 있는 프리뷰라고 하며 M2 Pro에서 채팅 열 개에 약 18분이 걸린다고 밝힙니다.",
          "**개발사가 밝힌 한계.** 긴 채팅이 빨라지는 것은 글쓰기이며 새로운 긴 프롬프트의 첫 읽기는 아닙니다. 아직 초안 모델(추측 디코딩)과 함께 쓸 수 없고, 설계상 작은 메모리를 유지하는 모델은 효과가 적으며, 그래픽 카드에서는 복원한 채팅의 다음 단어가 새로 읽을 때와 약간 다를 수 있습니다. 또한 RAMen을 일반 llama-server로 지정하면 선택적 읽기가 꺼집니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "플랜과 가격",
        "content": [
          "**RAMen Desktop은 Pro와 Lifetime에 포함되며, 개발사의 라이선스 계약과 1.4.1 릴리스 노트에 따르면 무료 플랜($0)은 온라인 메모리 서비스만 해당합니다.**"
        ],
        "columns": [
          "플랜",
          "가격",
          "포함 내용"
        ],
        "rows": [
          {
            "플랜": "Free",
            "가격": "$0",
            "포함 내용": "노트 50개, 필수 사실 3개, 연결 앱 2개, 월 3회 Endless 채팅 저장. RAMen Desktop 미포함"
          },
          {
            "플랜": "Pro",
            "가격": "월 $1.99 또는 연 $19",
            "포함 내용": "RAMen Desktop(최대 컴퓨터 3대)을 포함한 모든 기능. 14일 체험, 결제 시 카드 필요"
          },
          {
            "플랜": "Lifetime",
            "가격": "일시불 $79, 처음 500명은 $49",
            "포함 내용": "1인용 Pro의 모든 기능. 개발사의 표현은 “for as long as RAMen runs”(영어, RAMen이 운영되는 동안이라는 뜻)"
          },
          {
            "플랜": "RAMen Cloud AI",
            "가격": "월 $9.99부터, 추가 크레딧은 $2부터",
            "포함 내용": "Bowl 플래너를 위한 Claude 기반 선택형 AI로 별도 청구. Desktop에는 불필요"
          },
          {
            "플랜": "Business",
            "가격": "표시 없음",
            "포함 내용": "1.4.1 노트에 따르면 1인 1키 팀 서버 모드는 비즈니스 라이선스에 포함되며 가격은 표시되어 있지 않음"
          }
        ],
        "note": "가격은 미국 달러 기준이며 2026년 12월 22일에 getramenai.com에서 확인했습니다. 판매세는 결제 업체 Polar가 결제 시 처리합니다. 개발사에 따르면 이전 출시 혜택인 Pro for life 보유자는 그대로 유지합니다. 라이선스 계약에 따르면 체험이나 유료 플랜이 끝나면 RAMen Desktop을 포함한 Pro 부분이 멈추며, 같은 이메일의 무료 키가 있으면 무료 한도 안에서 온라인 메모리를 유지합니다. 환불 정책은 월간, 연간, Lifetime 플랜에 14일을 줍니다.",
        "callouts": [
          {
            "type": "note",
            "text": "가격과 조건은 2026년 12월 22일 기준 개발사가 공개한 내용이며 바뀔 수 있습니다. 금융 또는 법률 자문이 아닙니다. 구매 전에 라이선스 계약과 환불 정책을 읽어 보세요."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보 처리방침(2026년 11월 17일 시행)에 따르면 RAMen Online에 연결하거나 자신의 키로 클라우드 모델을 고르지 않는 한 RAMen Desktop은 채팅을 내 컴퓨터에 보관합니다.** 처리방침은 Desktop이 보내는 것을 열거합니다. 라이선스 키를 쓸 때는 시작 시 키, 스토어 식별자, 익명 기기 라벨(플랫폼과 기기에서 파생한 짧은 코드이며 기기 이름이 아님)을 결제 업체 Polar로 보내고, `ramen start`가 모델을 내려받을 때는 Hugging Face에 연결하며 Hugging Face는 인터넷 주소와 요청한 파일을 봅니다. 처리방침은 Desktop에 분석, 충돌 보고, 추적이 없다고 밝힙니다.",
          "커넥터, Chrome 애드온, `ramen online` 뒤의 메모리 서비스인 RAMen Online은 Cloudflare에서 실행되며 데이터를 저장 시 암호화해 보관합니다. 처리방침에 따르면 개발사는 보관된 내용을 읽거나 판매, 공유하거나 학습에 쓰지 않습니다. 클라우드 모델과 자신의 키를 쓰면 대화가 그 회사의 약관에 따라 그 회사로 전송되고, RAMen Cloud AI를 쓰면 Bowl의 내용이 Anthropic으로 갑니다. On my devices 옵션은 메모리를 내 컴퓨터에 둡니다. 웹사이트는 쿠키 없는 Cloudflare Web Analytics를 쓰고 GitHub Pages에서 호스팅되며, 구매는 Polar를 거쳐 Polar가 개발사에 이름, 이메일 주소, 국가, 구매 내용을 전달합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 주장이며 감사 결과가 아니고, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 개발사 보안 페이지에는 2026년 11월 14일에 전체 코드 보안 검토를 했다고 나와 있으나 이 또한 개발사 자체의 주장입니다. Desktop의 공개 소스 저장소는 찾지 못했으므로 주장을 코드로 확인할 수 없습니다. 이 항목은 법률 자문이 아닙니다. 어떤 도구에든 고객 데이터를 넣기 전에 개인정보 처리방침과 GDPR이나 회사 규정 등 본인의 의무를 확인하세요."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**코딩 에이전트 사용자**: 로컬 모델에 Cline, Continue, Aider, OpenCode를 쓰며 재시작 후 긴 세션을 다시 읽느라 시간을 잃는 분.",
          "**NVIDIA RTX 또는 Apple silicon 기기 사용자**: 개발사가 가장 큰 향상을 보고하는 아주 긴 대화를 다루는 분.",
          "**Claude, ChatGPT, 로컬 모델에 걸쳐 하나의 메모리를 원하는 분**: 그것을 위해 구독을 받아들일 수 있는 분.",
          "**신중한 구매자**: 결제 전에 14일 체험을 써 보고 싶은 분. 체험에는 카드가 필요하며 개발사에 따르면 끝나기 전에 취소하면 아무것도 내지 않습니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**속도와 품질.** 모든 벤치마크 수치와 동일한 답변이라는 주장은 개발사에서 나온 것이며, PromptQuorum은 테스트를 하지 않았고 독립적인 측정도 찾지 못했습니다.",
          "**성숙도.** 2026년 11월 6일부터 12일 사이에 Desktop 릴리스가 일곱 번(1.0.0~1.4.2) 나왔고, 1.4.0(11월 9일)과 1.4.1(11월 11일)의 릴리스 노트가 무료 플랜 범위를 바꿨으며 가격과 개인정보 약관도 첫 릴리스 후 6주 안에 바뀌었으므로 앞으로도 변경을 예상해야 하며 안정성이나 지원에 대한 장기 기록은 없습니다.",
          "**소스와 감사.** Desktop의 공개 소스 저장소도 제3자 감사도 찾지 못했습니다. 라이선스 계약은 법이 허용하는 경우를 제외하고 리버스 엔지니어링을 금지합니다.",
          "**요구 사항과 디스크 사용량.** 최소 RAM, 디스크, OS 버전은 공개되지 않았고, 저장된 채팅의 크기에 대해서도 개발사는 수치를 제시하지 않습니다.",
          "**라이선스 확인.** 시작 시 라이선스 확인은 개인정보 처리방침에 설명되어 있지만 정확한 트래픽은 검사하지 않았고, 확인에 성공하지 못한 채 Desktop이 얼마나 오래 동작하는지는 처리방침에 나와 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "RAMen이 기반으로 삼는 오픈소스 엔진. 슬롯 저장과 복원은 수동"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "모델 라이브러리와 로컬 API를 갖춘 오픈소스 모델 실행기"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "핵심 차이": "채팅과 모델 브라우저가 내장된 데스크톱 앱"
          },
          {
            "앱": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "채팅과 글쓰기 인터페이스가 내장된 단일 파일 llama.cpp 포크"
          },
          {
            "앱": "[stillwarm](https://github.com/vimalnakrani08/stillwarm)",
            "플랫폼": "README: Mac에서 테스트, Linux 예상, Windows 미테스트",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "llama-server 슬롯 저장과 복원을 자동화하는 Python 도우미. 마지막 push는 2026년 7월 7일"
          }
        ],
        "note": "선택하기 전에 각 앱의 현재 가격, 라이선스, 플랫폼을 해당 앱 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "RAMen 무료 플랜으로 로컬 모델을 실행할 수 있나요?",
            "a": "아니요. 개발사의 라이선스 계약과 2026년 11월 11일 1.4.1 릴리스 노트에 따르면 RAMen Desktop은 Pro, Lifetime, 14일 체험에 포함되며, Free 키는 AI 앱의 온라인 메모리와 채팅 저장 기능만 해당합니다. Free 플랜에는 노트 50개, 필수 사실 3개, 연결 앱 2개, 월 3회 Endless 채팅 저장이 포함됩니다."
          },
          {
            "q": "체험이나 플랜이 끝나면 어떻게 되나요?",
            "a": "라이선스 계약에 따르면 체험이나 유료 플랜이 끝나면 RAMen Desktop을 포함한 Pro 부분이 멈추고, 1.4.1 릴리스 노트에 따르면 RAMen은 그때 활성 플랜을 요구합니다. 같은 이메일의 무료 키가 있으면 무료 한도 안에서 온라인 메모리를 유지합니다. 설치 프로그램에 따르면 `~/.context-engine`에 있는, 이미 디스크에 저장된 채팅 파일이 어떻게 되는지에 대한 설명은 PromptQuorum이 찾지 못했습니다."
          },
          {
            "q": "RAMen에 API가 있나요?",
            "a": "예, 로컬 API입니다. RAMen Desktop은 내 컴퓨터에서 OpenAI, Anthropic Messages, Ollama 방식의 API를 기본적으로 `http://127.0.0.1:8090/v1`에서 제공하며, `ramen connect`가 Cline, Continue, Aider, OpenCode, Open WebUI를 설정합니다. 1.4.1 노트에는 1인 1키 팀 서버 모드가 추가되었고, 개발사에 따르면 RAMen 비즈니스 라이선스에 포함됩니다."
          },
          {
            "q": "RAMen은 오픈소스인가요? GitHub에 있나요?",
            "a": "RAMen Desktop의 공개 소스 저장소는 찾지 못했습니다. GitHub의 [ramen-releases](https://github.com/MatthewLeibel/ramen-releases) 저장소에는 다운로드 패키지와 릴리스 노트만 있습니다. RAMen 커넥터 [ramen-mcp](https://github.com/MatthewLeibel/ramen-mcp)와 Claude Code 플러그인 [ramen-plugins](https://github.com/MatthewLeibel/ramen-plugins)는 별도 저장소이며 표시된 라이선스는 MIT입니다. Desktop은 llama.cpp(MIT)를 기반으로 합니다."
          },
          {
            "q": "선택적 읽기가 모델의 답변을 바꾸나요?",
            "a": "개발사는 한 모델로 한 세부 정보 찾기 테스트에서 64K 토큰까지 완전한 어텐션과 같은 답변이 나왔다고 보고하며, 긴 추론은 아직 측정하지 않았다고 말합니다. 또한 그래픽 카드에서는 복원한 채팅의 다음 단어가 새로 읽을 때와 약간 다를 수 있다고 밝힙니다. 이는 개발사의 테스트이며 독립적으로 확인되지 않았습니다."
          },
          {
            "q": "RAMen은 오프라인에서 동작하나요?",
            "a": "모델이 디스크에 있으면 RAMen Desktop은 내 컴퓨터에서 그것을 실행합니다. 개인정보 처리방침(2026년 11월 17일 시행)에 따르면 키를 쓸 때 시작 시 라이선스 확인과 Hugging Face에서 모델 다운로드를 위해 데이터를 보내며, 선택적 연결로는 RAMen Online, 내 키를 쓰는 클라우드 모델, `ramen mcp`로 답변을 읽는 Claude Desktop 같은 앱이 있습니다. 처리방침은 그 밖에는 보내지 않으며 Desktop에 분석, 충돌 보고, 추적도 없다고 밝히지만, PromptQuorum은 이를 시험하지 않았습니다. 라이선스 확인에 성공하지 못한 채 Desktop이 얼마나 오래 동작하는지는 처리방침에 나와 있지 않으므로, 의존하기 전에 오프라인 사용을 직접 시험해 보세요."
          },
          {
            "q": "저장된 채팅에는 디스크 공간이 얼마나 필요한가요?",
            "a": "개발사는 수치를 공개하지 않습니다. 저장된 채팅에는 채팅 길이와 모델 크기에 따라 커지는 모델의 작업 메모리(KV 캐시)가 들어 있습니다. 규모를 가늠하는 용도로만, 오픈소스 도구 stillwarm의 README는 8B 모델로 32K 토큰 세션에 약 4.3 GB를 예상합니다. RAMen 자체 파일은 다를 수 있습니다. 저장된 채팅은 `~/.context-engine`에 있습니다."
          },
          {
            "q": "RAMen 없이 채팅을 저장하고 복원할 수 있나요?",
            "a": "예, 수동으로 가능합니다. llama.cpp의 llama-server는 `--slot-save-path`와 슬롯 API로 슬롯의 KV 캐시를 저장하고 복원할 수 있으며, [커뮤니티 튜토리얼](https://github.com/ggml-org/llama.cpp/discussions/13606)이 이를 보여 줍니다. stillwarm은 llama-server에 한해 이를 자동화하며, README에 따르면 Ollama와 LM Studio에는 슬롯 엔드포인트가 없습니다. RAMen의 강점은 이를 모든 채팅에 자동으로 해 준다는 점입니다."
          },
          {
            "q": "RAMen은 Ramen AI와 같은 건가요?",
            "a": "아니요. 비슷한 이름의 제품도 있습니다. 예를 들어 AIbase는 LLM 콘텐츠 분류용의 다른 [Ramen AI](https://www.aibase.com/tool/27294) 툴킷을 소개합니다. 이 페이지는 [getramenai.com](https://getramenai.com)의 NEOTECH Inc. RAMen, 즉 llama.cpp 기반 Desktop 앱이 있는 메모리 제품군을 다룹니다."
          },
          {
            "q": "RAMen은 llama.cpp 팀이 만들었나요?",
            "a": "아니요. RAMen은 NEOTECH Inc.가 만들며, RAMen Desktop이 llama.cpp를 기반으로 하고 llama.cpp의 MIT 라이선스가 함께 제공된다고 밝힙니다. llama.cpp 프로젝트 자체는 별개의 오픈소스 프로젝트입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "RAMen Desktop은 llama.cpp 위에 얹은 독점 계층으로, 채팅을 디스크에 저장하고, 개발사의 측정에 따르면 에이전트 세션을 몇 초 만에 재개하며 NVIDIA와 Apple silicon 기기에서 아주 긴 대화를 빠르게 합니다. 구독의 일부로, 무료 플랜에는 포함되지 않고 Pro는 카드가 필요한 14일 체험 뒤 월 $1.99입니다. 반면 Desktop의 공개 소스 저장소가 없고, 플랜과 약관이 첫 릴리스 후 여러 차례 바뀌었으며(릴리스 노트 1.4.0은 2026년 11월 9일, 1.4.1은 11월 11일), 유료 사용 시 시작할 때 라이선스 서버에 접속하고, 모든 성능 수치가 개발사 자체의 것입니다. 긴 로컬 채팅이나 코딩 에이전트를 돌리며 체험 후 구독을 받아들일 수 있는 분에게 맞습니다. 감사된 개인정보 보호, 검증된 속도 주장, 무료 로컬 도구가 필요하다면 먼저 llama.cpp 슬롯 저장, Ollama, KoboldCpp를 비교해 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[RAMen 웹사이트와 플랜](https://getramenai.com) — 플랜, 플랫폼, FAQ, 2026년 12월 22일 확인.",
          "[RAMen 작동 방식](https://getramenai.com/how-it-works.html) — Desktop 세션 메모리, 선택적 읽기, 개발사 벤치마크와 한계, 2026년 12월 22일 확인.",
          "[RAMen 변경 기록](https://getramenai.com/changelog.html) — 최신 항목은 2026년 11월 17일, 2026년 12월 22일 확인.",
          "[RAMen 개인정보 처리방침](https://getramenai.com/privacy.html) — 전송 및 보관되는 데이터, 2026년 11월 17일 시행, 2026년 12월 22일 확인.",
          "[RAMen 라이선스 계약](https://getramenai.com/terms.html) — 플랜, Free 플랜 한도, 플랜 종료 시 멈추는 것, 2026년 12월 22일 확인.",
          "[RAMen 환불 정책](https://getramenai.com/refunds.html) — 환불 기간, 2026년 12월 22일 확인.",
          "[RAMen 보안 페이지](https://getramenai.com/security.html) — 개발사의 보안 검토 관련 설명, 2026년 11월 14일 업데이트, 2026년 12월 22일 확인.",
          "[GitHub의 RAMen 릴리스](https://github.com/MatthewLeibel/ramen-releases/releases/tag/v1.4.2) — Desktop 1.4.2, 2026년 11월 12일 공개, 1.1.0~1.4.1 릴리스 노트 포함, 2026년 12월 22일 확인.",
          "[llama.cpp 슬롯 저장·복원 튜토리얼](https://github.com/ggml-org/llama.cpp/discussions/13606) — llama-server로 하는 KV 캐시 수동 재사용, 2026년 12월 22일 확인.",
          "[GitHub의 stillwarm](https://github.com/vimalnakrani08/stillwarm) — llama-server 슬롯 저장용 MIT 라이선스 도우미, 마지막 push는 2026년 7월 7일, 2026년 12월 22일 확인.",
          "[AIbase: Ramen AI](https://www.aibase.com/tool/27294) — 이름이 비슷한 다른 제품, 2026년 12월 22일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained) — RAMen 밑바탕의 오픈소스 엔진.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 API를 갖춘 오픈소스 로컬 모델 실행기.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 채팅 화면으로 로컬 모델을 실행하는 데스크톱 앱.",
          "[KoboldCpp 리뷰](/ko/power-local-llm/koboldcpp-review) — 채팅 화면이 있는 단일 파일 llama.cpp 포크.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
