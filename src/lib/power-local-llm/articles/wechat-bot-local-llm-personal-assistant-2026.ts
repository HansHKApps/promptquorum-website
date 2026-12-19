import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    last_full_refresh: '2026-12-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-en.webp',
    title: 'WeChat Bot with Local LLM: Build a Private AI Personal Assistant (2026)',
    seoTitle: 'WeChat Bot with Local LLM: Personal Assistant Guide 2026',
    metaDescription: 'Run a WeChat assistant on a local LLM: Tencent\'s official ClawBot with Ollama, or the archived WeChatFerry hook. Setup, account risks, hardware prices.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliatePage: true,
    leadAnswerBlock: '**Yes. Ollama and Qwen3 can run a WeChat assistant on your own PC, with no cloud LLM API.** Use Tencent\'s official ClawBot plugin (one-to-one chats) or the older WeChatFerry hook on Windows, which is archived and carries more account risk.',
    quickAnswerTop: {
      en: {
        question: 'How do I build a WeChat bot with a local LLM?',
        answer: 'Try Tencent\'s ClawBot plugin first; WeChatFerry is archived and carries more account risk. For the WeChatFerry route: use WeChatFerry (Windows-only) to hook into the WeChat PC client, connect it to Ollama over its local HTTP API, and route incoming messages to a Qwen3 model. Total setup time is roughly 30–60 minutes for someone comfortable with Python. The hardware decision matters more than the software: a budget N150 mini PC is enough for a lightweight assistant; a Ryzen-class box is the right call if you want this to grow into a real always-on local AI server.',
        bullets: [
          'WeChatFerry: a Windows hook library for WeChat. Its repository is archived (last update July 10, 2026); the last GitHub release pairs with WeChat client 3.9.12.51',
          'Ollama: local LLM backend (Qwen3 8B is the recommended starting model for Chinese)',
          'Python bridge: handles message routing, the trigger keyword, and response formatting',
          'Conversation memory: store recent message history per contact for multi-turn chat',
          'Privacy scope: message content is not sent to a cloud LLM provider — WeChat itself still runs on Tencent\'s infrastructure, which this setup does not change',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Try Tencent\'s ClawBot plugin first; WeChatFerry is archived and carries more account risk. Build a WeChat personal assistant with WeChatFerry and Ollama on Windows — the LLM runs locally, message content never reaches a cloud AI API.',
      },
      {
        type: 'plain-terms',
        text: 'This guide shows how to connect WeChat to a local AI model so it automatically replies to messages, answers questions, and acts as your personal assistant inside the WeChat app, using a model that runs on your own computer instead of a company\'s cloud servers.',
      },
    ],
    affiliateLinks: [
      {
        productName: 'Minisforum UM890 Pro (recommended local AI server)',
        url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc',
        productCategory: 'hardware',
        priceRange: '$479 barebones / $1,039 with 32GB + 1TB',
      },
      {
        productName: 'GMKtec G3 Plus (budget option)',
        url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor',
        productCategory: 'hardware',
        priceRange: '$329.99 / €329.99 (16GB)',
      },
    ],
    sections: {
      disclosure: {
        heading: 'Disclosure',
        body: 'This page contains product links, not affiliate links — PromptQuorum is not enrolled in any affiliate program and the links on this page carry no affiliate tags; they earn no commission from clicks or purchases. We link to the manufacturer store and to major retailers because they are the actual purchase channels for this hardware. WeChatFerry, Ollama, and Qwen are free, open-source software — nothing on this page is a paid placement. Nothing below describes hands-on testing of this exact setup by PromptQuorum — hardware performance figures are unverified rough estimates, not measured by PromptQuorum.',
      },
      tldr: {
        isTldr: true,
        items: [
          'Two routes work with a local model: Tencent\'s official ClawBot plugin with OpenClaw and Ollama (one-to-one chats), or WeChatFerry + Ollama + Qwen3 on Windows, whose repository is now archived',
          'Buy hardware for the job you actually want: a budget N150 box (GMKtec G3 Plus, $329.99 with 16 GB, checked December 19, 2026) is enough for a light Qwen3 4B assistant',
          'For an always-on local AI server that can grow past a simple bot, the Minisforum UM890 Pro ($1,039 with 32 GB and 1 TB, checked December 19, 2026) is the better spend: about 3x the price, a different class of headroom',
          'Qwen3 8B is the recommended starting model for Chinese-language quality; setup takes about 30–60 minutes for someone comfortable with Python',
          'Real risk: WeChat\'s Terms of Service prohibit automated bots — this is personal-productivity territory, not a mass-messaging tool',
          'Privacy claim, stated precisely: message content does not go to a cloud LLM API — WeChat itself still runs through Tencent\'s infrastructure regardless',
        ],
      },
      buyIfSkipIf: {
        heading: 'Buy If / Skip If — Which Hardware Path Fits You',
        body: 'Match your actual goal to a hardware tier before you buy anything — this is the single most consequential decision on this page, not the Python code.',
        items: [
          '**Get a budget N150 mini PC (GMKtec G3 Plus or Beelink EQ14) if:** the WeChat assistant is your only serious local-AI workload, you\'re fine with a Qwen3 4B model, and low power draw for 24/7 operation matters more than speed.',
          '**Get a Ryzen-class box (Minisforum UM890 Pro) if:** you want Qwen3 8B or 14B to feel responsive, you plan to add RAG, a document search, or other local services later, or you want real headroom instead of buying twice.',
          '**Skip building this at all if:** you need this to run on macOS/Linux natively (WeChatFerry is Windows-only; the official ClawBot route below does not use it), you\'re not comfortable accepting some account risk from an unofficial integration, or you need message volume higher than personal-assistant scale.',
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerry is no longer maintained: its [GitHub repository](https://github.com/lich0821/WeChatFerry) is archived (read-only), with the last update on July 10, 2026, more than three months ago. A user [reported](https://github.com/Hello-Mr-Crab/pywechat/issues/112) in October 2025 that WeChat 3.9.12 refused to log in as too old. Test before you build or buy around it.' },
        ],
      },
      overview: {
        heading: 'What This Guide Builds',
        body: 'This guide walks through building a personal AI assistant inside WeChat that:\n\n1. Monitors your WeChat messages in real time\n2. Passes incoming messages to a local Ollama model\n3. Returns AI-generated replies within roughly 3–15 seconds depending on hardware\n4. Maintains conversation context across multiple turns\n5. Responds only when triggered by a keyword (e.g., "@ai") to avoid answering every message, especially in group chats\n\nThe setup runs on a Windows PC or a Windows virtual machine — WeChatFerry hooks into the Windows WeChat client specifically, so macOS is not supported natively. The local LLM runs via Ollama; no cloud API keys are required, and the stack itself (WeChatFerry, Ollama, Qwen) is free and open source. The only real cost is the computer.\n\nThese speeds are unmeasured estimates; long replies can take a minute or more on CPU.',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: 'WeChat bot architecture: a WeChat message triggers WeChatFerry (Windows DLL injection), routed through a Python bridge to Ollama running Qwen3:8b, with a reply in roughly 3–15 seconds depending on hardware — every stage runs locally, with no cloud API call. These speeds are unmeasured estimates; long replies can take a minute or more on CPU.',
      },
      officialRoute: {
        heading: 'The official route: WeChat ClawBot with a local model',
        body: '**Tencent launched an official ClawBot plugin for personal WeChat on March 22, 2026** ([IT之家 report, in Chinese](https://www.ithome.com/0/931/431.htm)). Its [openclaw-weixin plugin](https://github.com/Tencent/openclaw-weixin) connects WeChat to OpenClaw, and OpenClaw can use a model served by [Ollama](https://docs.ollama.com/integrations/openclaw) on your own computer, so no cloud LLM API is needed. The rollout was gradual and at launch required WeChat 8.0.70 or later on iOS. You need a current Node.js and OpenClaw; the plugin\'s README lists the supported versions. The commands:',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**One-to-one chats only:** the [OpenClaw WeChat page](https://docs.openclaw.ai/channels/wechat) advertises direct chats, not group chats.',
          '**Lock down who can message it:** the same page warns that plugin 2.4.8 does not register OpenClaw\'s pairing adapter, so the pairing commands cannot control who sends direct messages. Check this for your version and test from a second account. The latest release is 2.4.10; the OpenClaw warning names 2.4.8, so test your own version.',
          '**Memory:** [Ollama recommends at least 64k tokens of context](https://docs.ollama.com/integrations/openclaw) for OpenClaw with local models, which needs far more memory than plain chat. Test this before relying on a 16 GB machine.',
          '**Ollama URL:** use the native address without `/v1`; [OpenClaw warns](https://docs.openclaw.ai/providers/ollama) that the OpenAI-compatible path breaks tool calling.',
          '**Alternative agent:** [CowAgent](https://docs.cowagent.ai/channels/weixin) also connects through the official WeChat channel (WeChat 8.0.69 or later, one-to-one). It can send proactive messages only within 24 hours of your last message, and it supports local Ollama models.',
        ],
        callouts: [
          { type: 'warning', text: 'An official channel is not a guarantee against restrictions, and messages still pass through Tencent. According to [PANews\' summary of the ClawBot terms (in Chinese)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a), Tencent provides the message channel, runs security checks, logs IP address, device and operations, and may limit or end the service.' },
        ],
      },
      hardwareTiers: {
        heading: 'How Much Hardware Do You Actually Need?',
        body: '**You do not need an expensive AI machine just to run a WeChat bot.** Buy based on the model size and the number of concurrent services you actually want, not because the words "local AI" suggest you need the biggest box available.',
        columns: ['Tier', 'RAM', 'Model it fits', 'Best for'],
        rows: [
          { Tier: 'Budget', RAM: '16 GB', 'Model it fits': 'Qwen3 4B', 'Best for': 'Experimenting with the concept, low-volume personal use, simple Chinese-language replies' },
          { Tier: 'Recommended', RAM: '32 GB', 'Model it fits': 'Qwen3 8B', 'Best for': 'Most serious installs — longer history, 24/7 use, faster replies' },
          { Tier: 'Heavy local-AI', RAM: '64 GB+', 'Model it fits': 'Qwen3 14B and larger', 'Best for': 'Multiple concurrent users, RAG, document search, agent workflows, additional local AI services' },
        ],
        items: [
          'A budget setup (16 GB RAM, any modern CPU) is genuinely sufficient for a small, low-volume assistant — don\'t over-buy for this use case.',
          'The recommended tier (32 GB, Ryzen-class CPU) is where most people building a real personal assistant should land — it gives Qwen3 8B room to run comfortably alongside the WeChat bridge and Ollama itself.',
          'The heavy tier is for readers whose actual goal is a general local AI server, with the WeChat bot as one interface among several — RAG, document search, and multiple services need the extra headroom, not the bot itself.',
        ],
      },
      hardwareRecommendation: {
        heading: 'Our Hardware Recommendation: Minisforum UM890 Pro',
        body: '**The Minisforum UM890 Pro is the right fit specifically if this project is going to grow past a small experiment.** It pairs an AMD Ryzen 9 8945HS (8 cores/16 threads) with Radeon 780M graphics, two DDR5 SO-DIMM slots supporting up to 96 GB, two PCIe 4.0 M.2 SSD slots, and dual 2.5GbE networking. Checked on December 19, 2026, [Minisforum\'s US store](https://store.minisforum.com/products/minisforum-um890pro-mini-pc) lists it at $479 barebones and $1,039 with 32 GB and 1 TB (prices move, so check the live page); the [EU store](https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc) lists €489 barebones and €1,079 with 32 GB and 512 GB.',
        items: [
          '**RAM headroom is the actual reason to choose it, not raw CPU speed.** A local AI server needs memory for the OS, Ollama, the model itself, conversation history, and — if you add it later — embeddings and a database. 96 GB of ceiling gives real room to grow; a budget N150 box tops out far lower.',
          '**Two SSD slots** let you dedicate one to the OS and applications and a second to models and data, which matters once you\'re running more than one local AI service.',
          '**Dual 2.5GbE** is unnecessary for a simple WeChat bot but genuinely useful if the machine eventually becomes a broader local server on your network.',
          '**The honest downside:** you do not need this much machine for Qwen3 4B or light 8B usage. If "I want a cheap WeChat bot" is the whole goal, this is overkill — see the budget option below instead. If the goal is "an always-on local AI server that starts with WeChat and can grow," the UM890 Pro is the more defensible spend.',
        ],
        affiliateLinks: [
          { label: 'Check Minisforum UM890 Pro price — official store', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '$479–1,039' },
          { label: 'Check Minisforum UM890 Pro price — Amazon', url: 'https://www.amazon.com/MINISFORUM-UM890-Pro-Computers-5600MHz/dp/B0D9YJLZP6', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: 'Budget Alternative: N150 Mini PC',
        body: '**If the WeChat assistant is genuinely the only serious workload, an N150 mini PC is much cheaper and still gets the job done.** Two real options: the GMKtec G3 Plus ($329.99 with 16 GB and 512 GB on GMKtec\'s US store, €329.99 on the [EU store](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150), checked December 19, 2026; its RAM is a replaceable DDR4 SO-DIMM up to 32 GB, a real advantage over soldered-RAM rivals) and the Beelink EQ14 ($359 with 16 GB and 500 GB on [Beelink\'s store](https://www.bee-link.com/products/beelink-eq14-n150), checked December 19, 2026; dual 2.5GbE networking but capped at a soldered 16 GB). Both use the same Intel N150 CPU as each other, so neither meaningfully outruns the other on this specific workload.',
        items: [
          'Choose an N150 machine if: price matters most, a Qwen3 4B model is genuinely enough for your use case, you want very low power consumption, and the box might also run Home Assistant or other light services alongside the bot.',
          'Choose the UM890 Pro instead if: local AI is the primary workload, you want Qwen3 8B+ to feel responsive, you want 32 GB+ RAM, or you plan to run RAG or multiple local AI services on the same box.',
          'See the [full GMKtec G3 Plus review](/smart-home/gmktec-g3-plus-local-ai-review) and [Beelink EQ14 review](/smart-home/beelink-eq14-local-ai-review) for the complete spec breakdowns, or the [best mini PCs for local AI roundup](/smart-home/best-mini-pc-home-assistant-local-ai) to compare more options.',
        ],
      },
      requirements: {
        heading: 'Requirements',
        body: 'Hardware and software needed before starting:\n\n- **Windows 10/11** (WeChatFerry requirement — this architecture is fundamentally Windows-based)\n- **WeChat PC client**, for the WeChatFerry route only: the last GitHub release (v39.5.2) pairs with WeChat 3.9.12.51, and the archived repository will not follow newer versions\n- **Python 3.10+**\n- **Ollama** installed on the same machine\n- **16 GB RAM recommended** for smooth Qwen3 8B performance on CPU (8 GB is a hard floor for a smaller 3B model only)\n- **6–8 GB disk space** for the Qwen3 8B model weights\n\nRecommended starting model: **Qwen3:8b** — strong Chinese-language quality, and the roughly 5.2 GB (Q4) download fits comfortably in 8 GB of VRAM or runs at an acceptable pace on CPU with 16 GB of system RAM. Treat model size and speed figures throughout this guide as estimates based on typical 2026 quantization practice, not a PromptQuorum-measured benchmark.',
      },
      installation: {
        heading: 'Step-by-Step Installation',
        numberedItems: [
          {
            title: 'Install Ollama and pull Qwen3 8B',
            whyItMatters: 'Download Ollama from ollama.com and run: `ollama pull qwen3:8b`',
          },
          {
            title: 'Log in to WeChat PC',
            whyItMatters: 'Open WeChat on Windows and scan the QR code to log in. Keep it logged in and running in the background.',
          },
          {
            title: 'Install WeChatFerry',
            whyItMatters: 'Install the pinned version: `pip install wcferry==39.5.2.0`, and use it with WeChat PC 3.9.12.51. PyPI also has a newer 39.6.0.0 with no matching GitHub release; the version strings inside its DLL files suggest it targets WeChat 3.9.12.56. Without the version pin, pip installs that one.',
          },
          {
            title: 'Create the Python message handler',
            whyItMatters: 'Create `wechat_bot.py` with a WeChatFerry client, Ollama HTTP API calls, and message routing logic, including the trigger-keyword check.',
          },
          {
            title: 'Test with a self-message',
            whyItMatters: 'Send a WeChat message to yourself starting with "@ai" and verify the bot responds within roughly 10–15 seconds on CPU. These speeds are unmeasured estimates; long replies can take a minute or more on CPU.',
          },
          {
            title: 'Add conversation history',
            whyItMatters: 'Store the last 10–20 messages per contact to enable multi-turn conversation context.',
          },
          {
            title: 'Run as a background service',
            whyItMatters: 'Use NSSM (Non-Sucking Service Manager) to run the Python script as a Windows service that starts automatically, so the bot survives reboots.',
          },
        ],
      },
      codeExample: {
        heading: 'Core Python Code',
        body: 'The minimal working bot code uses WeChatFerry to receive messages and Ollama\'s HTTP API to generate responses, with basic multi-turn memory and a trigger keyword so the bot does not answer every message:\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # keep roughly the last 10 turns\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nThis is deliberately a minimal example. A production-quality assistant should add message filtering, error handling, rate limiting, timeouts, logging, group-chat controls, a model fallback, and automatic restart if the service crashes.',
        callouts: [
          { type: 'warning', text: 'Allow only your own IDs. Before connecting scripts, files or smart-home control, restrict who can message the bot: anyone who reaches it can trigger those actions.' },
        ],
      },
      modelChoice: {
        heading: 'Which Qwen Model Should You Use?',
        body: 'For Chinese-language WeChat conversations, the Qwen family is the obvious starting point. Model choice significantly affects response quality and speed — these figures are estimates based on typical hardware and quantization, not a PromptQuorum-measured benchmark on a physical unit. These speeds are unmeasured estimates; long replies can take a minute or more on CPU.',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: 'Estimated CPU speed by model for Chinese WeChat replies: Qwen3:4b is the lightest option, Qwen3:8b balances quality and speed at roughly 3–5 tok/s, Llama3.1:8b runs at a similar speed with weaker Chinese support, and Qwen3:14b is highest quality at roughly 1–2 tok/s on CPU. These speeds are unmeasured estimates; long replies can take a minute or more on CPU.',
        columns: ['Model', 'Approx. size (Q4)', 'Chinese quality', 'Speed (CPU)', 'Speed (8GB VRAM)'],
        rows: [
          { Model: 'Qwen3:4b', 'Approx. size (Q4)': '~2.5 GB', 'Chinese quality': 'Varies by device', 'Speed (CPU)': 'Varies by device', 'Speed (8GB VRAM)': 'Varies by device' },
          { Model: 'Qwen3:8b', 'Approx. size (Q4)': '~5.2 GB', 'Chinese quality': 'Excellent — best starting point', 'Speed (CPU)': '3–5 tok/s', 'Speed (8GB VRAM)': '30–45 tok/s' },
          { Model: 'Qwen3:14b', 'Approx. size (Q4)': '~9 GB', 'Chinese quality': 'Best', 'Speed (CPU)': '1–2 tok/s', 'Speed (8GB VRAM)': '15–20 tok/s' },
          { Model: 'Llama3.1:8b', 'Approx. size (Q4)': '~4.9 GB', 'Chinese quality': 'Moderate', 'Speed (CPU)': '3–5 tok/s', 'Speed (8GB VRAM)': '30–45 tok/s' },
        ],
        items: [
          '**Qwen3:8b is the sensible first model for most users** — enough capability for Chinese conversation, summarization, rewriting, question answering, and simple personal-productivity automations.',
          '**Don\'t choose a model purely because the file "fits" in RAM — fit does not mean fast.** For a conversational assistant, response latency matters; a model that technically loads but replies in 20+ seconds feels broken in a chat app.',
          'On CPU-only hardware (an N150 box), expect noticeably slower generation than the figures above suggest for an 8B+ model — this is exactly the gap the Minisforum UM890 Pro closes.',
        ],
      },
      whatElse: {
        heading: 'What Else Can the Server Do?',
        body: '**This is where the Minisforum UM890 Pro (or any Ryzen-class box) becomes more interesting than a single-purpose WeChat bot.** Once you have an always-on local AI machine, the WeChat assistant can become the interface to more than just chat.',
        items: [
          '**Local RAG:** ask questions about your own documents without them leaving your network.',
          '**Personal knowledge base:** search notes, PDFs, and saved information through the same WeChat interface.',
          '**Automation:** trigger scripts and local services from a WeChat message.',
          '**Home Assistant:** send commands to your smart home — see [Connect Ollama to Home Assistant](/smart-home/home-assistant-ollama-integration).',
          '**Scheduled tasks:** generate daily summaries or reports.',
          'This reframes the project from "a WeChat bot" to a private local AI server with WeChat as one interface into it — see [Local AI Agents with MCP](/power-local-llm/local-ai-agents-with-mcp) for the next step.',
        ],
      },
      privacy: {
        heading: 'Privacy: What Is Actually Local?',
        body: '**This distinction matters and is easy to overstate.** Ollama, the Qwen model, prompt processing, model inference, conversation history, and any RAG database you add can all run entirely on your own machine. What does not change: WeChat itself still operates through Tencent\'s infrastructure, and this setup does not make WeChat a private messaging platform.',
        items: [
          'The precise, defensible claim: **local LLM inference means the content you send to your assistant is not forwarded to a third-party cloud LLM provider for processing.** That is a real, specific privacy benefit.',
          'The claim this setup does NOT support: that your WeChat communications generally are private or that Tencent cannot see message metadata or content through its own platform — that is a separate question this project does not change.',
        ],
      },
      limitations: {
        heading: 'Limitations and Risks',
        body: '**WeChat\'s Terms of Service prohibit automated bots, scrapers, and third-party clients.** WeChatFerry is an unofficial integration, not an official WeChat bot API — using it risks account restriction or suspension if detected by WeChat\'s anti-automation systems. Use this for personal productivity at low message volume only; do not use it for spam, mass messaging, automated advertising, or unsolicited outreach.',
        items: [
          '**Windows-only:** WeChatFerry uses Windows DLL injection to hook into the WeChat process. It does not work natively on macOS or Linux; running Windows in a VM (Parallels, VMware Fusion) is a possible workaround with added complexity.',
          '**WeChat client version dependency:** WeChatFerry works only with specific WeChat PC client versions (3.9.12.51 for the last GitHub release, v39.5.2). The repository is archived, so do not expect support for newer clients.',
          '**What the terms say:** the [Weixin software license for mainland China accounts](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN) bans logging in or automating through software or plugins Tencent has not authorized (clause 8.2.1.6) and allows warnings, feature limits or account bans (8.5.1). The [WeChat Acceptable Use Policy](https://www.wechat.com/en/acceptable_use_policy.html) for international accounts also bans automated bots and unauthorized third-party software.',
          '**Latency:** CPU-only inference on an 8B model takes roughly 5–15 seconds per response, which can feel slow in a chat context. An 8 GB-class GPU or a Ryzen-class iGPU brings this down meaningfully. These speeds are unmeasured estimates; long replies can take a minute or more on CPU.',
          '**Account risk is real, not theoretical.** Keep message volume low and personal, and understand you are accepting some risk by using an unofficial automation approach — this is not an official, sanctioned integration.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: 'Report on the official ClawBot launch, in Chinese.' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'Tencent\'s MIT-licensed plugin, requirements and install commands.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'Direct-chat scope and the access-control warning.' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Setup with Ollama and the context recommendation.' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'Native Ollama URL and tool calling.' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: 'WeChat channel, 24-hour proactive window, supported clients.' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'Secondary summary of the ClawBot terms, in Chinese.' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: 'Tencent\'s license for mainland China accounts, in Chinese.' },
          { url: 'https://www.wechat.com/en/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: 'Rules on bots and third-party software for international accounts.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'Repository status (archived).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'Last GitHub release and paired WeChat version.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Python package and latest version.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: 'User report about the old client being refused login.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: 'US prices, checked December 19, 2026.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'EU prices, checked December 19, 2026.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'EU price of the G3 Plus, checked December 19, 2026.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'US price of the EQ14, checked December 19, 2026.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Qwen3 download sizes.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: 'Does this WeChat bot work on Mac?', a: 'Not natively. WeChatFerry requires Windows and hooks into the WeChat Windows PC client via DLL injection. macOS users can run Windows in a virtual machine (Parallels or VMware Fusion) to use this setup, at the cost of added complexity. The official ClawBot route runs through OpenClaw instead, which also installs on macOS and Linux.' },
            { q: 'Will my WeChat account get banned for using a bot?', a: 'WeChat\'s Terms of Service prohibit automated bots. Accounts detected using automation tools risk temporary suspension or a permanent ban. Use this only for personal productivity at low message volumes — the account risk is real, and this is not an officially sanctioned integration. Tencent\'s license for mainland accounts allows warnings, feature limits or bans for unauthorized software.' },
            { q: 'What is the best Ollama model for Chinese WeChat messages?', a: 'Qwen3 8B is the best balance of quality and speed for Chinese-language WeChat responses for most users — strong Chinese comprehension, and the roughly 5.2 GB (Q4) model fits in 8 GB of VRAM or runs at an acceptable pace on 16 GB of CPU RAM.' },
            { q: 'Can the bot handle group chats?', a: 'Yes. WeChatFerry exposes group messages with a room ID. Filter which groups the bot responds in via `msg.roomid`, and require an explicit trigger keyword (e.g. "@ai") so the bot doesn\'t reply to every message in a group. The official ClawBot plugin advertises one-to-one chats only.' },
            { q: 'What hardware do I actually need for this?', a: 'For a light Qwen3 4B assistant, any modern 16 GB Windows PC is enough — a budget N150 mini PC like the GMKtec G3 Plus ($329.99 with 16 GB, checked December 19, 2026) covers this. For Qwen3 8B to feel responsive and for 24/7 always-on operation, 32 GB RAM and a Ryzen-class CPU is the better spend — the Minisforum UM890 Pro ($1,039 with 32 GB and 1 TB, checked December 19, 2026) is our pick for that tier.' },
            { q: 'Is the Minisforum UM890 Pro overkill for a WeChat bot?', a: 'For a simple WeChat bot running Qwen3 4B, yes — a budget N150 box is enough and roughly a third of the price. For a general-purpose local AI server with 32–96 GB RAM, multiple models, RAG, and other services running alongside the bot, the UM890 Pro is much easier to justify.' },
            { q: 'Does running the LLM locally make WeChat private?', a: 'No, and this is an important distinction. Local inference means your message content is not sent to a third-party cloud LLM provider for processing. It does not make WeChat itself a private communications platform — WeChat still operates through Tencent\'s own infrastructure regardless of where the AI model runs.' },
            { q: 'Is this an official WeChat integration?', a: 'No. WeChatFerry is an unofficial automation/integration approach, not an official WeChat bot API. Use it cautiously, keep message volume low and personal, and understand the account risk that comes with any unofficial automation tool. Tencent\'s official option is the ClawBot plugin, described above.' },
            { q: 'How do I build a WeChat bot with a local LLM?', a: 'Try Tencent\'s ClawBot plugin first; WeChatFerry is archived and carries more account risk. For the WeChatFerry route: use WeChatFerry (Windows) to hook into the WeChat PC client, connect to Ollama via its local HTTP API, and route incoming messages to a Qwen3 model. Total setup time is roughly 30–60 minutes for someone comfortable with Python.' },
            { q: 'Can I connect WeChat to a local model without WeChatFerry?', a: 'Yes, where Tencent\'s ClawBot plugin is available on your account. It connects WeChat to OpenClaw, which can run a model in Ollama on your own computer. It covers one-to-one chats, and messages still pass through Tencent\'s servers.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'Does this WeChat bot work on Mac?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Not natively. WeChatFerry requires Windows and hooks into the WeChat Windows PC client via DLL injection. macOS users can run Windows in a virtual machine (Parallels or VMware Fusion) to use this setup, at the cost of added complexity. The official ClawBot route runs through OpenClaw instead, which also installs on macOS and Linux.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Will my WeChat account get banned for using a bot?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'WeChat\'s Terms of Service prohibit automated bots. Accounts detected using automation tools risk temporary suspension or a permanent ban. Use this only for personal productivity at low message volumes — the account risk is real, and this is not an officially sanctioned integration. Tencent\'s license for mainland accounts allows warnings, feature limits or bans for unauthorized software.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What is the best Ollama model for Chinese WeChat messages?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Qwen3 8B is the best balance of quality and speed for Chinese-language WeChat responses for most users — strong Chinese comprehension, and the roughly 5.2 GB (Q4) model fits in 8 GB of VRAM or runs at an acceptable pace on 16 GB of CPU RAM.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can the bot handle group chats?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. WeChatFerry exposes group messages with a room ID. Filter which groups the bot responds in via `msg.roomid`, and require an explicit trigger keyword (e.g. "@ai") so the bot doesn\'t reply to every message in a group. The official ClawBot plugin advertises one-to-one chats only.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What hardware do I actually need for this?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'For a light Qwen3 4B assistant, any modern 16 GB Windows PC is enough — a budget N150 mini PC like the GMKtec G3 Plus ($329.99 with 16 GB, checked December 19, 2026) covers this. For Qwen3 8B to feel responsive and for 24/7 always-on operation, 32 GB RAM and a Ryzen-class CPU is the better spend — the Minisforum UM890 Pro ($1,039 with 32 GB and 1 TB, checked December 19, 2026) is our pick for that tier.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Is the Minisforum UM890 Pro overkill for a WeChat bot?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'For a simple WeChat bot running Qwen3 4B, yes — a budget N150 box is enough and roughly a third of the price. For a general-purpose local AI server with 32–96 GB RAM, multiple models, RAG, and other services running alongside the bot, the UM890 Pro is much easier to justify.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Does running the LLM locally make WeChat private?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No, and this is an important distinction. Local inference means your message content is not sent to a third-party cloud LLM provider for processing. It does not make WeChat itself a private communications platform — WeChat still operates through Tencent\'s own infrastructure regardless of where the AI model runs.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Is this an official WeChat integration?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. WeChatFerry is an unofficial automation/integration approach, not an official WeChat bot API. Use it cautiously, keep message volume low and personal, and understand the account risk that comes with any unofficial automation tool. Tencent\'s official option is the ClawBot plugin, described above.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How do I build a WeChat bot with a local LLM?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Try Tencent\'s ClawBot plugin first; WeChatFerry is archived and carries more account risk. For the WeChatFerry route: use WeChatFerry (Windows) to hook into the WeChat PC client, connect to Ollama via its local HTTP API, and route incoming messages to a Qwen3 model. Total setup time is roughly 30–60 minutes for someone comfortable with Python.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can I connect WeChat to a local model without WeChatFerry?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, where Tencent\'s ClawBot plugin is available on your account. It connects WeChat to OpenClaw, which can run a model in Ollama on your own computer. It covers one-to-one chats, and messages still pass through Tencent\'s servers.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Build a WeChat Bot with Local LLM',
      step: [
        { '@type': 'HowToStep', name: 'Install Ollama and pull Qwen3 8B', text: 'Download Ollama and run: ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'Log in to WeChat PC', text: 'Open WeChat on Windows and keep it logged in' },
        { '@type': 'HowToStep', name: 'Install WeChatFerry', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Create Python message handler', text: 'Write bot code to route WeChat messages to the Ollama API, with a trigger keyword and conversation history' },
        { '@type': 'HowToStep', name: 'Test and run as service', text: 'Test with a self-message, then run as a Windows background service via NSSM' },
      ],
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'WeChat Bot with Local LLM: Build a Private AI Personal Assistant (2026)',
      description: 'Run a WeChat assistant on a local LLM: Tencent\'s official ClawBot with Ollama, or the archived WeChatFerry hook. Setup, account risks, hardware prices.',
      url: 'https://www.promptquorum.com/power-local-llm/wechat-bot-local-llm-personal-assistant-2026',
      inLanguage: 'en',
      author: authorPerson(),
      datePublished: '2026-05-26',
      dateModified: '2026-12-19',
      'proficiencyLevel': 'Intermediate',
    },
    relatedReading: {
      items: [
        '[WeChat Local LLM Integration Guide — 3 Integration Patterns](/power-local-llm/wechat-local-llm-integration-2026) — webhook, WeChatFerry, and mini-PC server patterns for developers',
        '[Local AI Agents with MCP 2026](/power-local-llm/local-ai-agents-with-mcp) — extend your local LLM with tool-calling and automation beyond WeChat',
        '[GMKtec G3 Plus Review](/smart-home/gmktec-g3-plus-local-ai-review) — the budget hardware option, full spec breakdown',
        '[Minisforum UM890 Pro Review](/smart-home/minisforum-um890-pro-local-ai-review) — the recommended hardware option, full spec breakdown',
        '[Best Mini PC for Always-On Ollama Server](/prompt-bites/best-mini-pc-for-ollama-server-always-on) — hardware options for running a 24/7 WeChat bot server',
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-de.webp',
    title: 'WeChat-Bot mit lokalem LLM: Ein privater KI-Assistent (2026)',
    seoTitle: 'WeChat-Bot mit lokalem LLM: Persönlicher Assistent 2026',
    metaDescription: 'WeChat-Assistent mit lokalem LLM: Tencents offizieller ClawBot mit Ollama oder das archivierte WeChatFerry. Einrichtung, Kontorisiken, Hardwarepreise.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**Ja. Mit Ollama und Qwen3 läuft ein WeChat-Assistent auf Ihrem eigenen PC, ohne Cloud-LLM-API.** Nutzen Sie Tencents offizielles ClawBot-Plugin (Einzelchats) oder unter Windows das ältere WeChatFerry, dessen Repository archiviert ist und das mehr Kontorisiko birgt.',
    quickAnswerTop: {
      de: {
        question: 'Wie baue ich einen WeChat-Bot mit einem lokalen LLM?',
        answer: 'Probieren Sie zuerst Tencents ClawBot-Plugin; WeChatFerry ist archiviert und birgt mehr Kontorisiko. Für den WeChatFerry-Weg: WeChatFerry (nur Windows) nutzen, um in den WeChat-PC-Client einzuhaken, über die lokale HTTP-API mit Ollama verbinden und eingehende Nachrichten an ein Qwen3-Modell weiterleiten. Die Einrichtung dauert für jemanden mit Python-Kenntnissen etwa 30–60 Minuten. Wichtiger als der Code ist die Hardware-Entscheidung: Ein günstiger N150-Mini-PC reicht für einen leichten Assistenten; eine Ryzen-Box lohnt sich, wenn daraus ein echter, dauerhaft laufender lokaler KI-Server werden soll.',
        bullets: [
          'WeChatFerry: eine Hook-Bibliothek für WeChat unter Windows. Das Repository ist archiviert (letzte Aktualisierung 10. Juli 2026); das letzte GitHub-Release passt zum WeChat-Client 3.9.12.51',
          'Ollama: lokales LLM-Backend (Qwen3 8B ist das empfohlene Startmodell für Chinesisch)',
          'Python-Brücke: übernimmt Nachrichtenrouting, das Auslöse-Schlüsselwort und die Antwortformatierung',
          'Gesprächsspeicher: jüngste Nachrichten pro Kontakt speichern, um mehrstufige Gespräche zu ermöglichen',
          'Datenschutz-Umfang: Nachrichteninhalte werden nicht an einen Cloud-LLM-Anbieter gesendet — WeChat selbst läuft weiterhin über die Infrastruktur von Tencent, das ändert dieses Setup nicht',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: 'Probieren Sie zuerst Tencents ClawBot-Plugin; WeChatFerry ist archiviert und birgt mehr Kontorisiko. WeChat-Persönlichkeitsassistent mit WeChatFerry und Ollama unter Windows bauen — das LLM läuft lokal, Nachrichteninhalte erreichen keine Cloud-KI-API.' },
      { type: 'plain-terms', text: 'Diese Anleitung zeigt, wie WeChat mit einem lokalen KI-Modell verbunden wird, das automatisch auf Nachrichten antwortet, Fragen beantwortet und als persönlicher Assistent innerhalb der WeChat-App agiert — mit einem Modell, das auf Ihrem eigenen Rechner läuft statt auf den Cloud-Servern eines Unternehmens.' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro (empfohlener lokaler KI-Server)', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '489 € Barebone / 1.079 € mit 32 GB + 512 GB' },
      { productName: 'GMKtec G3 Plus (Budget-Option)', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '329,99 € (16 GB)' },
    ],
    sections: {
      disclosure: {
        heading: 'Offenlegung',
        body: 'Diese Seite enthält Produktlinks, keine Affiliate-Links — PromptQuorum ist in keinem Affiliate-Programm angemeldet, und die Links auf dieser Seite tragen keine Affiliate-Kennzeichnung; sie erzielen keine Provision aus Klicks oder Käufen. Wir verlinken auf den Hersteller-Store und große Händler, weil dies die tatsächlichen Kaufkanäle für diese Hardware sind. WeChatFerry, Ollama und Qwen sind kostenlose Open-Source-Software — nichts auf dieser Seite ist eine bezahlte Platzierung. Nichts weiter unten beschreibt einen praktischen Test dieses konkreten Aufbaus durch PromptQuorum — die Angaben zur Hardwareleistung sind ungeprüfte grobe Schätzungen und wurden nicht von PromptQuorum gemessen.',
      },
      tldr: {
        isTldr: true,
        items: [
          'Lokales Modell, zwei Wege: Tencents offizieller ClawBot (Einzelchats) oder WeChatFerry unter Windows (archiviert)',
          'Kaufen Sie Hardware für die Aufgabe, die Sie wirklich haben: Ein günstiger N150-Rechner (GMKtec G3 Plus, 329,99 € mit 16 GB, geprüft am 19. Dezember 2026) reicht für einen leichten Qwen3-4B-Assistenten',
          'Für einen dauerhaft laufenden lokalen KI-Server, der über einen einfachen Bot hinauswächst, ist der Minisforum UM890 Pro (1.079 € mit 32 GB und 512 GB, geprüft am 19. Dezember 2026) die bessere Wahl: etwa das Dreifache des Preises, aber eine andere Klasse an Spielraum',
          'Qwen3 8B ist das empfohlene Startmodell für chinesischsprachige Qualität; die Einrichtung dauert für jemanden mit Python-Kenntnissen etwa 30–60 Minuten',
          'Echtes Risiko: Die WeChat-Nutzungsbedingungen verbieten automatisierte Bots — dies ist persönliche Produktivität, kein Massenversand-Werkzeug',
          'Datenschutz-Anspruch, präzise formuliert: Nachrichteninhalte gehen nicht an eine Cloud-LLM-API — WeChat selbst läuft weiterhin über die Infrastruktur von Tencent',
        ],
      },
      buyIfSkipIf: {
        heading: 'Kaufen, wenn / Überspringen, wenn — welcher Hardware-Weg passt',
        body: 'Ordnen Sie Ihr tatsächliches Ziel einer Hardware-Stufe zu, bevor Sie irgendetwas kaufen — das ist die wichtigste Entscheidung auf dieser Seite, nicht der Python-Code.',
        items: [
          '**Günstigen N150-Mini-PC (GMKtec G3 Plus oder Beelink EQ14) kaufen, wenn:** der WeChat-Assistent Ihre einzige ernsthafte lokale KI-Aufgabe ist, ein Qwen3-4B-Modell für Sie ausreicht und niedriger Stromverbrauch im 24/7-Betrieb wichtiger ist als Geschwindigkeit.',
          '**Ryzen-Box (Minisforum UM890 Pro) kaufen, wenn:** Qwen3 8B oder 14B sich reaktionsschnell anfühlen soll, Sie später RAG, eine Dokumentensuche oder andere lokale Dienste hinzufügen wollen, oder Sie echten Spielraum statt eines zweiten Kaufs wollen.',
          '**Dieses Projekt ganz überspringen, wenn:** Sie es nativ unter macOS/Linux betreiben müssen (WeChatFerry ist reines Windows), Sie das Kontenrisiko einer inoffiziellen Integration nicht akzeptieren möchten, oder Sie ein Nachrichtenvolumen jenseits persönlicher Nutzung brauchen.',
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerry wird nicht mehr gepflegt: Das [GitHub-Repository](https://github.com/lich0821/WeChatFerry) ist archiviert (schreibgeschützt), die letzte Aktualisierung war am 10. Juli 2026 und liegt damit mehr als drei Monate zurück. Ein Nutzer [berichtete](https://github.com/Hello-Mr-Crab/pywechat/issues/112) im Oktober 2025, WeChat 3.9.12 habe die Anmeldung als veraltet abgelehnt. Testen Sie, bevor Sie darauf aufbauen oder Hardware kaufen.' },
        ],
      },
      overview: {
        heading: 'Was diese Anleitung baut',
        body: 'Diese Anleitung zeigt Schritt für Schritt, wie ein persönlicher KI-Assistent innerhalb von WeChat entsteht, der:\n\n1. WeChat-Nachrichten in Echtzeit überwacht\n2. eingehende Nachrichten an ein lokales Ollama-Modell weiterleitet\n3. KI-generierte Antworten je nach Hardware in etwa 3–15 Sekunden zurückgibt\n4. den Gesprächskontext über mehrere Runden hinweg beibehält\n5. nur bei einem Auslöse-Schlüsselwort (z. B. „@ai") antwortet, um nicht auf jede Nachricht zu reagieren, insbesondere in Gruppenchats\n\nDas Setup läuft auf einem Windows-PC oder einer Windows-VM — WeChatFerry hakt sich speziell in den Windows-WeChat-Client ein, macOS wird also nicht nativ unterstützt. Das lokale LLM läuft über Ollama; keine Cloud-API-Schlüssel erforderlich, und der Stack selbst (WeChatFerry, Ollama, Qwen) ist kostenlos und quelloffen. Die einzigen echten Kosten sind der Rechner.\n\nDiese Geschwindigkeiten sind nicht gemessene Schätzungen; lange Antworten können auf der CPU eine Minute oder länger dauern.',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: 'WeChat-Bot-Architektur: Eine WeChat-Nachricht löst WeChatFerry (Windows-DLL-Injektion) aus, geleitet über eine Python-Brücke an Ollama mit Qwen3:8b, mit einer Antwort in etwa 3–15 Sekunden je nach Hardware — jede Stufe läuft lokal, ohne Cloud-API-Aufruf. Diese Geschwindigkeiten sind nicht gemessene Schätzungen; lange Antworten können auf der CPU eine Minute oder länger dauern.',
      },
      officialRoute: {
        heading: 'Der offizielle Weg: WeChat ClawBot mit lokalem Modell',
        body: '**Tencent hat am 22. März 2026 ein offizielles ClawBot-Plugin für private WeChat-Konten gestartet** ([Bericht von IT之家, auf Chinesisch](https://www.ithome.com/0/931/431.htm)). Das [Plugin openclaw-weixin](https://github.com/Tencent/openclaw-weixin) verbindet WeChat mit OpenClaw, und OpenClaw kann ein Modell nutzen, das [Ollama](https://docs.ollama.com/integrations/openclaw) auf Ihrem eigenen Rechner bereitstellt. Eine Cloud-LLM-API ist dafür nicht nötig. Die Freischaltung erfolgte schrittweise und setzte zum Start WeChat 8.0.70 oder neuer unter iOS voraus. Sie brauchen ein aktuelles Node.js und OpenClaw; die unterstützten Versionen stehen in der README des Plugins. Die Befehle:',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**Nur Einzelchats:** Die [OpenClaw-Seite zu WeChat](https://docs.openclaw.ai/channels/wechat) (Englisch) nennt Direktchats, keine Gruppenchats.',
          '**Zugriff absichern:** Dieselbe Seite warnt, dass Plugin 2.4.8 keinen Pairing-Adapter von OpenClaw registriert. Die Pairing-Befehle steuern also nicht, wer Direktnachrichten senden darf. Prüfen Sie das für Ihre Version und testen Sie mit einem Zweitkonto. Die neueste Version ist 2.4.10; die Warnung von OpenClaw nennt 2.4.8, testen Sie daher Ihre eigene Version.',
          '**Speicher:** [Ollama empfiehlt für OpenClaw mit lokalen Modellen mindestens 64k Token Kontext](https://docs.ollama.com/integrations/openclaw). Das braucht deutlich mehr Arbeitsspeicher als ein einfacher Chat. Testen Sie das, bevor Sie sich auf einen 16-GB-Rechner verlassen.',
          '**Ollama-Adresse:** Verwenden Sie die native URL ohne `/v1`; [OpenClaw warnt](https://docs.openclaw.ai/providers/ollama), dass der OpenAI-kompatible Pfad Tool-Aufrufe stört.',
          '**Alternativer Agent:** [CowAgent](https://docs.cowagent.ai/channels/weixin) nutzt ebenfalls den offiziellen WeChat-Kanal (WeChat ab 8.0.69, Einzelchats). Von sich aus kann er nur innerhalb von 24 Stunden nach Ihrer letzten Nachricht schreiben und unterstützt lokale Ollama-Modelle.',
        ],
        callouts: [
          { type: 'warning', text: 'Ein offizieller Kanal schützt nicht sicher vor Einschränkungen, und die Nachrichten laufen weiterhin über Tencent. Laut der [Zusammenfassung der ClawBot-Bedingungen bei PANews (Chinesisch)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a) stellt Tencent den Nachrichtenkanal bereit, führt Sicherheitsprüfungen durch, protokolliert IP-Adresse, Gerät und Vorgänge und kann den Dienst einschränken oder beenden.' },
        ],
      },
      hardwareTiers: {
        heading: 'Wie viel Hardware brauchen Sie wirklich?',
        body: '**Für einen WeChat-Bot brauchen Sie keine teure KI-Maschine.** Kaufen Sie nach der tatsächlichen Modellgröße und der Anzahl gleichzeitiger Dienste, die Sie wollen — nicht, weil die Worte „lokale KI" die größte verfügbare Box nahelegen.',
        columns: ['Stufe', 'RAM', 'Passendes Modell', 'Am besten für'],
        rows: [
          { Stufe: 'Budget', RAM: '16 GB', 'Passendes Modell': 'Qwen3 4B', 'Am besten für': 'Zum Ausprobieren des Konzepts, geringes Nachrichtenvolumen, einfache chinesischsprachige Antworten' },
          { Stufe: 'Empfohlen', RAM: '32 GB', 'Passendes Modell': 'Qwen3 8B', 'Am besten für': 'Die meisten ernsthaften Installationen — mehr Verlauf, 24/7-Betrieb, schnellere Antworten' },
          { Stufe: 'Umfangreiche lokale KI', RAM: '64 GB+', 'Passendes Modell': 'Qwen3 14B und größer', 'Am besten für': 'Mehrere gleichzeitige Nutzer, RAG, Dokumentensuche, Agenten-Workflows, weitere lokale KI-Dienste' },
        ],
        items: [
          'Eine Budget-Konfiguration (16 GB RAM, jede moderne CPU) reicht für einen kleinen Assistenten mit geringem Volumen wirklich aus — kaufen Sie dafür nicht über.',
          'Die empfohlene Stufe (32 GB, Ryzen-Klasse) ist der richtige Punkt für die meisten, die einen echten persönlichen Assistenten bauen wollen — Qwen3 8B läuft dort komfortabel neben der WeChat-Brücke und Ollama selbst.',
          'Die umfangreiche Stufe ist für Leser gedacht, deren eigentliches Ziel ein allgemeiner lokaler KI-Server ist, bei dem der WeChat-Bot nur eine Schnittstelle unter mehreren ist — RAG, Dokumentensuche und mehrere Dienste brauchen den zusätzlichen Spielraum, nicht der Bot selbst.',
        ],
      },
      hardwareRecommendation: {
        heading: 'Unsere Hardware-Empfehlung: Minisforum UM890 Pro',
        body: '**Der Minisforum UM890 Pro passt speziell dann, wenn dieses Projekt über ein kleines Experiment hinauswachsen soll.** Er kombiniert einen AMD Ryzen 9 8945HS (8 Kerne/16 Threads) mit Radeon-780M-Grafik, zwei DDR5-SO-DIMM-Steckplätzen mit bis zu 96 GB, zwei PCIe-4.0-M.2-SSD-Steckplätzen und Dual-2,5GbE-Netzwerk. Am 19. Dezember 2026 listet der [EU-Store von Minisforum](https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc) das Gerät mit 489 € als Barebone und 1.079 € mit 32 GB und 512 GB (Preise schwanken, bitte aktuell prüfen).',
        items: [
          '**Der RAM-Spielraum ist der eigentliche Grund für die Wahl, nicht die reine CPU-Geschwindigkeit.** Ein lokaler KI-Server braucht Speicher für das Betriebssystem, Ollama, das Modell selbst, den Gesprächsverlauf und — falls Sie es später hinzufügen — Embeddings und eine Datenbank. Eine Obergrenze von 96 GB gibt echten Raum zum Wachsen; eine günstige N150-Box endet weit darunter.',
          '**Zwei SSD-Steckplätze** erlauben, einen für Betriebssystem und Anwendungen zu nutzen und den zweiten für Modelle und Daten zu reservieren — relevant, sobald mehr als ein lokaler KI-Dienst läuft.',
          '**Dual-2,5GbE** ist für einen einfachen WeChat-Bot unnötig, aber nützlich, falls die Maschine später zu einem breiteren lokalen Server im Netzwerk wird.',
          '**Der ehrliche Nachteil:** Für Qwen3 4B oder leichte 8B-Nutzung brauchen Sie nicht so viel Maschine. Wenn „ich will einen günstigen WeChat-Bot" das ganze Ziel ist, ist dies überdimensioniert — siehe die Budget-Option unten. Wenn das Ziel „ein dauerhaft laufender lokaler KI-Server, der mit WeChat beginnt und wachsen kann" ist, ist der UM890 Pro die vertretbarere Ausgabe.',
        ],
        affiliateLinks: [
          { label: 'Minisforum-UM890-Pro-Preis prüfen — offizieller Store', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '489–1.079 €' },
          { label: 'Minisforum-UM890-Pro-Preis prüfen — Amazon.de', url: 'https://www.amazon.de/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: 'Budget-Alternative: N150-Mini-PC',
        body: '**Wenn der WeChat-Assistent wirklich die einzige ernsthafte Aufgabe ist, ist ein N150-Mini-PC deutlich günstiger und erledigt die Aufgabe trotzdem.** Zwei echte Optionen: der GMKtec G3 Plus (329,99 € mit 16 GB und 512 GB im [EU-Store von GMKtec](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150), geprüft am 19. Dezember 2026; sein RAM ist ein austauschbares DDR4-SO-DIMM bis 32 GB, ein echter Vorteil gegenüber verlöteten Konkurrenten) und der Beelink EQ14 (359 US-Dollar mit 16 GB und 500 GB im [Beelink-Store](https://www.bee-link.com/products/beelink-eq14-n150), geprüft am 19. Dezember 2026; Dual-2,5GbE-Netzwerk, aber auf verlötete 16 GB begrenzt). Beide nutzen denselben Intel N150, sodass keiner den anderen bei dieser konkreten Aufgabe deutlich übertrifft.',
        items: [
          'Wählen Sie eine N150-Maschine, wenn: der Preis am wichtigsten ist, ein Qwen3-4B-Modell für Ihren Anwendungsfall wirklich ausreicht, Sie sehr niedrigen Stromverbrauch wollen und die Box daneben eventuell auch Home Assistant oder andere leichte Dienste betreiben soll.',
          'Wählen Sie stattdessen den UM890 Pro, wenn: lokale KI die Hauptaufgabe ist, Qwen3 8B+ sich reaktionsschnell anfühlen soll, Sie 32 GB+ RAM wollen, oder Sie RAG oder mehrere lokale KI-Dienste auf derselben Box betreiben wollen.',
          'Siehe den [vollständigen GMKtec-G3-Plus-Test](/de/smart-home/gmktec-g3-plus-local-ai-review) und [Beelink-EQ14-Test](/de/smart-home/beelink-eq14-local-ai-review) für die kompletten Spezifikationen, oder die [Übersicht der besten Mini-PCs für lokale KI](/de/smart-home/best-mini-pc-home-assistant-local-ai) für weitere Optionen.',
        ],
      },
      requirements: {
        heading: 'Voraussetzungen',
        body: 'Benötigte Hardware und Software vor dem Start:\n\n- **Windows 10/11** (Voraussetzung für WeChatFerry — diese Architektur ist grundsätzlich Windows-basiert)\n- **WeChat-PC-Client**, nur für den WeChatFerry-Weg: Das letzte GitHub-Release (v39.5.2) passt zu WeChat 3.9.12.51, und das archivierte Repository wird neuere Versionen nicht mehr unterstützen\n- **Python 3.10+**\n- **Ollama** auf demselben Rechner installiert\n- **16 GB RAM empfohlen** für flüssige Qwen3-8B-Performance auf der CPU (8 GB sind eine harte Untergrenze nur für ein kleineres 3B-Modell)\n- **6–8 GB Speicherplatz** für die Qwen3-8B-Modellgewichte\n\nEmpfohlenes Startmodell: **Qwen3:8b** — starke Chinesisch-Qualität, und der etwa 5,2 GB große (Q4) Download passt komfortabel in 8 GB VRAM oder läuft mit 16 GB System-RAM auf der CPU in akzeptablem Tempo. Behandeln Sie Größen- und Geschwindigkeitsangaben in dieser Anleitung als Schätzungen basierend auf typischer Quantisierungspraxis 2026, nicht als von PromptQuorum gemessenen Benchmark.',
      },
      installation: {
        heading: 'Schritt-für-Schritt-Installation',
        numberedItems: [
          { title: 'Ollama installieren und Qwen3 8B laden', whyItMatters: 'Ollama von ollama.com herunterladen und ausführen: `ollama pull qwen3:8b`' },
          { title: 'Bei WeChat PC anmelden', whyItMatters: 'WeChat unter Windows öffnen und den QR-Code zum Anmelden scannen. Im Hintergrund angemeldet und laufend halten.' },
          { title: 'WeChatFerry installieren', whyItMatters: 'Installieren Sie die festgelegte Version: `pip install wcferry==39.5.2.0`, und nutzen Sie sie mit WeChat PC 3.9.12.51. Auf PyPI gibt es außerdem eine neuere 39.6.0.0 ohne passendes GitHub-Release; die Versionsangaben in ihren DLL-Dateien deuten auf WeChat 3.9.12.56 hin. Ohne Versionsangabe installiert pip diese.' },
          { title: 'Python-Nachrichtenhandler erstellen', whyItMatters: '`wechat_bot.py` mit WeChatFerry-Client, Ollama-HTTP-API-Aufrufen und Nachrichtenrouting-Logik inklusive Prüfung des Auslöse-Schlüsselworts anlegen.' },
          { title: 'Mit einer Selbstnachricht testen', whyItMatters: 'Eine WeChat-Nachricht beginnend mit „@ai" an sich selbst senden und prüfen, ob der Bot innerhalb von etwa 10–15 Sekunden auf der CPU antwortet. Diese Geschwindigkeiten sind nicht gemessene Schätzungen; lange Antworten können auf der CPU eine Minute oder länger dauern.' },
          { title: 'Gesprächsverlauf hinzufügen', whyItMatters: 'Die letzten 10–20 Nachrichten pro Kontakt speichern, um mehrstufigen Gesprächskontext zu ermöglichen.' },
          { title: 'Als Hintergrunddienst ausführen', whyItMatters: 'NSSM (Non-Sucking Service Manager) nutzen, um das Python-Skript als Windows-Dienst mit automatischem Start auszuführen, damit der Bot Neustarts übersteht.' },
        ],
      },
      codeExample: {
        heading: 'Zentraler Python-Code',
        body: 'Der minimal funktionsfähige Bot-Code nutzt WeChatFerry zum Empfangen von Nachrichten und die Ollama-HTTP-API zur Antwortgenerierung, mit einfachem Mehrschritt-Gedächtnis und einem Auslöse-Schlüsselwort, damit der Bot nicht auf jede Nachricht antwortet:\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # etwa die letzten 10 Runden behalten\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nDies ist bewusst ein minimales Beispiel. Ein produktionsreifer Assistent sollte Nachrichtenfilterung, Fehlerbehandlung, Ratenbegrenzung, Timeouts, Logging, Gruppenchat-Kontrollen, ein Modell-Fallback und automatischen Neustart bei Absturz ergänzen.',
        callouts: [
          { type: 'warning', text: 'Lassen Sie nur Ihre eigenen IDs zu. Bevor Sie Skripte, Dateien oder die Smart-Home-Steuerung anbinden, beschränken Sie, wer dem Bot schreiben kann: Jeder, der ihn erreicht, kann diese Aktionen auslösen.' },
        ],
      },
      modelChoice: {
        heading: 'Welches Qwen-Modell sollten Sie verwenden?',
        body: 'Für chinesischsprachige WeChat-Gespräche ist die Qwen-Familie der naheliegende Startpunkt. Die Modellwahl beeinflusst Antwortqualität und -geschwindigkeit erheblich — diese Angaben sind Schätzungen basierend auf typischer Hardware und Quantisierung, kein von PromptQuorum gemessener Benchmark auf einem physischen Gerät. Diese Geschwindigkeiten sind nicht gemessene Schätzungen; lange Antworten können auf der CPU eine Minute oder länger dauern.',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: 'Geschätzte CPU-Geschwindigkeit je Modell für chinesische WeChat-Antworten: Qwen3:4b ist die leichteste Option, Qwen3:8b balanciert Qualität und Geschwindigkeit mit etwa 3–5 Tok/s, Llama3.1:8b läuft ähnlich schnell mit schwächerem Chinesisch, und Qwen3:14b liefert die beste Qualität mit etwa 1–2 Tok/s auf der CPU. Diese Geschwindigkeiten sind nicht gemessene Schätzungen; lange Antworten können auf der CPU eine Minute oder länger dauern.',
        columns: ['Modell', 'Ca. Größe (Q4)', 'Chinesisch-Qualität', 'Geschwindigkeit (CPU)', 'Geschwindigkeit (8 GB VRAM)'],
        rows: [
          { Modell: 'Qwen3:4b', 'Ca. Größe (Q4)': '~2,5 GB', 'Chinesisch-Qualität': 'Je nach Gerät unterschiedlich', 'Geschwindigkeit (CPU)': 'Je nach Gerät unterschiedlich', 'Geschwindigkeit (8 GB VRAM)': 'Je nach Gerät unterschiedlich' },
          { Modell: 'Qwen3:8b', 'Ca. Größe (Q4)': '~5,2 GB', 'Chinesisch-Qualität': 'Ausgezeichnet — bester Startpunkt', 'Geschwindigkeit (CPU)': '3–5 Tok/s', 'Geschwindigkeit (8 GB VRAM)': '30–45 Tok/s' },
          { Modell: 'Qwen3:14b', 'Ca. Größe (Q4)': '~9 GB', 'Chinesisch-Qualität': 'Beste', 'Geschwindigkeit (CPU)': '1–2 Tok/s', 'Geschwindigkeit (8 GB VRAM)': '15–20 Tok/s' },
          { Modell: 'Llama3.1:8b', 'Ca. Größe (Q4)': '~4,9 GB', 'Chinesisch-Qualität': 'Mäßig', 'Geschwindigkeit (CPU)': '3–5 Tok/s', 'Geschwindigkeit (8 GB VRAM)': '30–45 Tok/s' },
        ],
        items: [
          '**Qwen3:8b ist das sinnvolle erste Modell für die meisten Nutzer** — genug Leistung für chinesische Konversation, Zusammenfassungen, Umformulierung, Fragenbeantwortung und einfache Automatisierungen.',
          '**Wählen Sie kein Modell nur, weil die Datei „passt" — passen bedeutet nicht schnell.** Bei einem Konversationsassistenten zählt die Antwortlatenz; ein Modell, das technisch lädt, aber 20+ Sekunden für eine Antwort braucht, wirkt in einer Chat-App kaputt.',
          'Auf reiner CPU-Hardware (einer N150-Box) ist bei einem 8B+-Modell mit spürbar langsamerer Generierung zu rechnen, als die obigen Zahlen nahelegen — genau diese Lücke schließt der Minisforum UM890 Pro.',
        ],
      },
      whatElse: {
        heading: 'Was kann der Server noch?',
        body: '**Hier wird der Minisforum UM890 Pro (oder jede Ryzen-Box) interessanter als ein reiner WeChat-Bot.** Sobald Sie eine dauerhaft laufende lokale KI-Maschine haben, kann der WeChat-Assistent zur Schnittstelle für mehr als nur Chat werden.',
        items: [
          '**Lokales RAG:** Fragen zu eigenen Dokumenten stellen, ohne dass sie Ihr Netzwerk verlassen.',
          '**Persönliche Wissensdatenbank:** Notizen, PDFs und gespeicherte Informationen über dieselbe WeChat-Schnittstelle durchsuchen.',
          '**Automatisierung:** Skripte und lokale Dienste per WeChat-Nachricht auslösen.',
          '**Home Assistant:** Befehle an Ihr Smart Home senden — siehe [Ollama mit Home Assistant verbinden](/de/smart-home/home-assistant-ollama-integration).',
          '**Geplante Aufgaben:** tägliche Zusammenfassungen oder Berichte erstellen.',
          'Das verwandelt das Projekt von „ein WeChat-Bot" in einen privaten lokalen KI-Server mit WeChat als eine Schnittstelle hinein — siehe [Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp) für den nächsten Schritt.',
        ],
      },
      privacy: {
        heading: 'Datenschutz: Was ist tatsächlich lokal?',
        body: '**Diese Unterscheidung ist wichtig und wird leicht überzeichnet.** Ollama, das Qwen-Modell, die Prompt-Verarbeitung, die Modellinferenz, der Gesprächsverlauf und eine eventuell hinzugefügte RAG-Datenbank können vollständig auf Ihrem eigenen Rechner laufen. Was sich nicht ändert: WeChat selbst läuft weiterhin über die Infrastruktur von Tencent, und dieses Setup macht WeChat nicht zu einer privaten Messaging-Plattform.',
        items: [
          'Der präzise, vertretbare Anspruch: **Lokale LLM-Inferenz bedeutet, dass die Inhalte, die Sie an Ihren Assistenten senden, nicht zur Verarbeitung an einen Cloud-LLM-Anbieter weitergeleitet werden.** Das ist ein echter, konkreter Datenschutzvorteil.',
          'Was dieses Setup NICHT belegt: dass Ihre WeChat-Kommunikation allgemein privat ist oder dass Tencent Nachrichtenmetadaten oder -inhalte über die eigene Plattform nicht einsehen kann — das ist eine separate Frage, die dieses Projekt nicht ändert.',
        ],
      },
      limitations: {
        heading: 'Einschränkungen und Risiken',
        body: '**Die WeChat-Nutzungsbedingungen verbieten automatisierte Bots, Scraper und Drittanbieter-Clients.** WeChatFerry ist eine inoffizielle Integration, keine offizielle WeChat-Bot-API — die Nutzung riskiert eine Kontosperrung, wenn WeChats Anti-Automatisierungssysteme dies erkennen. Nutzen Sie dies nur für persönliche Produktivität bei geringem Nachrichtenvolumen; nicht für Spam, Massennachrichten, automatisierte Werbung oder unerwünschte Kontaktaufnahme.',
        items: [
          '**Nur Windows:** WeChatFerry nutzt Windows-DLL-Injection, um sich in den WeChat-Prozess einzuklinken. Es funktioniert nicht nativ unter macOS oder Linux; Windows in einer VM (Parallels, VMware Fusion) ist ein möglicher Workaround mit zusätzlicher Komplexität.',
          '**Abhängigkeit von der WeChat-Client-Version:** WeChatFerry funktioniert nur mit bestimmten WeChat-PC-Client-Versionen (3.9.12.51 beim letzten GitHub-Release v39.5.2). Das Repository ist archiviert, mit Unterstützung neuerer Clients ist nicht zu rechnen.',
          '**Was die Bedingungen sagen:** Die [Weixin-Softwarelizenz für Konten aus Festlandchina](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN) untersagt Anmeldung oder Automatisierung über nicht von Tencent autorisierte Software oder Plugins (Ziffer 8.2.1.6) und erlaubt Verwarnungen, Funktionsbeschränkungen oder Sperren (8.5.1). Die [Richtlinie zur zulässigen Nutzung von WeChat](https://www.wechat.com/de/acceptable_use_policy.html) für internationale Konten verbietet ebenfalls automatisierte Bots und nicht autorisierte Drittsoftware.',
          '**Latenz:** Reine CPU-Inferenz mit einem 8B-Modell dauert etwa 5–15 Sekunden pro Antwort, was im Chat-Kontext langsam wirken kann. Eine GPU der 8-GB-Klasse oder eine Ryzen-iGPU senkt dies spürbar. Diese Geschwindigkeiten sind nicht gemessene Schätzungen; lange Antworten können auf der CPU eine Minute oder länger dauern.',
          '**Das Kontenrisiko ist real, nicht theoretisch.** Halten Sie das Nachrichtenvolumen niedrig und persönlich, und seien Sie sich bewusst, dass Sie mit einer inoffiziellen Automatisierung ein gewisses Risiko eingehen — dies ist keine offizielle, sanktionierte Integration.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: 'Bericht zum Start des offiziellen ClawBot, auf Chinesisch.' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'Tencents Plugin unter MIT-Lizenz, Voraussetzungen und Installationsbefehle.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'Beschränkung auf Direktchats und Warnung zur Zugriffskontrolle (Englisch).' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Einrichtung mit Ollama und Empfehlung zur Kontextgröße (Englisch).' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'Native Ollama-URL und Tool-Aufrufe (Englisch).' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: 'WeChat-Kanal, 24-Stunden-Fenster, unterstützte Clients (Englisch).' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'Sekundäre Zusammenfassung der ClawBot-Bedingungen, auf Chinesisch.' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: 'Tencents Lizenz für Konten aus Festlandchina, auf Chinesisch.' },
          { url: 'https://www.wechat.com/de/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: 'Regeln zu Bots und Drittsoftware für internationale Konten.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'Status des Repositorys (archiviert).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'Letztes GitHub-Release und passende WeChat-Version.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Python-Paket und neueste Version.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: 'Nutzerbericht über die abgelehnte Anmeldung mit altem Client.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: 'US-Preise, geprüft am 19. Dezember 2026.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'EU-Preise, geprüft am 19. Dezember 2026.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'EU-Preis des G3 Plus, geprüft am 19. Dezember 2026.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'US-Preis des EQ14, geprüft am 19. Dezember 2026.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Downloadgrößen der Qwen3-Modelle.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: 'Funktioniert der WeChat-Bot auch auf macOS?', a: 'Nicht nativ. WeChatFerry benötigt Windows und hakt sich via DLL-Injektion in den WeChat-Windows-PC-Client ein. macOS-Nutzer können Windows in einer virtuellen Maschine (Parallels oder VMware Fusion) verwenden, mit zusätzlicher Komplexität. Der offizielle ClawBot-Weg läuft stattdessen über OpenClaw, das sich auch unter macOS und Linux installieren lässt.' },
            { q: 'Riskiert mein WeChat-Konto eine Sperre durch die Nutzung eines Bots?', a: 'Die WeChat-Nutzungsbedingungen verbieten automatisierte Bots. Konten, bei denen Automatisierungstools erkannt werden, riskieren eine vorübergehende Sperre oder einen dauerhaften Bann. Nutzen Sie dies nur bei geringem Nachrichtenvolumen für persönliche Produktivität — das Kontenrisiko ist real, und dies ist keine offiziell sanktionierte Integration. Tencents Lizenz für Konten aus Festlandchina erlaubt bei nicht autorisierter Software Verwarnungen, Funktionsbeschränkungen oder Sperren.' },
            { q: 'Welches Ollama-Modell eignet sich am besten für chinesische WeChat-Nachrichten?', a: 'Qwen3 8B bietet für die meisten Nutzer die beste Balance aus Qualität und Geschwindigkeit — starkes Chinesisch-Verständnis, und das etwa 5,2 GB große (Q4) Modell passt in 8 GB VRAM oder läuft mit 16 GB CPU-RAM in akzeptablem Tempo.' },
            { q: 'Kann der Bot Gruppenchats verarbeiten?', a: 'Ja. WeChatFerry liefert Gruppennachrichten inklusive Raum-ID. Filtern Sie über `msg.roomid`, in welchen Gruppen der Bot antworten soll, und verlangen Sie ein explizites Auslöse-Schlüsselwort (z. B. „@ai"), damit der Bot nicht auf jede Gruppennachricht reagiert. Das offizielle ClawBot-Plugin nennt nur Einzelchats.' },
            { q: 'Welche Hardware brauche ich für dieses Projekt wirklich?', a: 'Für einen leichten Qwen3-4B-Assistenten reicht jeder moderne Windows-PC mit 16 GB RAM — ein günstiger N150-Mini-PC wie der GMKtec G3 Plus (329,99 € mit 16 GB, geprüft am 19. Dezember 2026) deckt das ab. Damit sich Qwen3 8B reaktionsschnell anfühlt und für dauerhaften 24/7-Betrieb ist 32 GB RAM und eine Ryzen-Klasse-CPU die bessere Ausgabe — unsere Wahl dafür ist der Minisforum UM890 Pro (489 € als Barebone, 1.079 € mit 32 GB und 512 GB, geprüft am 19. Dezember 2026).' },
            { q: 'Ist der Minisforum UM890 Pro für einen WeChat-Bot überdimensioniert?', a: 'Für einen einfachen WeChat-Bot mit Qwen3 4B ja — eine günstige N150-Box reicht und kostet etwa ein Drittel. Für einen universellen lokalen KI-Server mit 32–96 GB RAM, mehreren Modellen, RAG und weiteren Diensten neben dem Bot ist der UM890 Pro deutlich leichter zu rechtfertigen.' },
            { q: 'Macht lokale LLM-Inferenz WeChat privat?', a: 'Nein, und diese Unterscheidung ist wichtig. Lokale Inferenz bedeutet, dass Ihre Nachrichteninhalte nicht zur Verarbeitung an einen Cloud-LLM-Anbieter gesendet werden. Sie macht WeChat selbst nicht zu einer privaten Kommunikationsplattform — WeChat läuft weiterhin über die eigene Infrastruktur von Tencent, unabhängig davon, wo das KI-Modell läuft.' },
            { q: 'Ist dies eine offizielle WeChat-Integration?', a: 'Nein. WeChatFerry ist ein inoffizieller Automatisierungs-/Integrationsansatz, keine offizielle WeChat-Bot-API. Nutzen Sie es vorsichtig, halten Sie das Nachrichtenvolumen niedrig und persönlich, und seien Sie sich des Kontenrisikos jeder inoffiziellen Automatisierung bewusst. Tencents offizieller Weg ist das oben beschriebene ClawBot-Plugin.' },
            { q: 'Muss ich bei diesem Setup die DSGVO beachten?', a: 'Ja, sobald Sie das Setup nicht rein privat oder familiär nutzen. Die lokale Verarbeitung mit Ollama und Qwen hat einen Vorteil: Nachrichteninhalte werden zur KI-Verarbeitung nicht an einen Cloud-LLM-Anbieter übermittelt. Damit allein ist die Verarbeitung aber nicht DSGVO-konform; unter anderem brauchen Sie eine Rechtsgrundlage, Informationen für die Betroffenen und geeignete technische und organisatorische Maßnahmen. WeChat selbst läuft weiterhin über die Infrastruktur von Tencent. Dies ist keine Rechtsberatung; klären Sie eine dienstliche Nutzung mit Ihrer Datenschutzbeauftragten oder Ihrem Datenschutzbeauftragten.' },
            { q: 'Ist dieses Setup für den deutschen Mittelstand geeignet?', a: 'Als produktiver Geschäftsprozess eher nicht: WeChatFerry ist eine inoffizielle, inzwischen archivierte Integration mit echtem Kontenrisiko. IT-Verantwortliche können den Aufbau als technischen Proof-of-Concept nutzen und sich bei Netzsegmentierung und Zugriffskontrolle am IT-Grundschutz-Kompendium des BSI orientieren. Vom produktiven WeChat-Einsatz mit WeChatFerry raten wir ab.' },
            { q: 'Wie baue ich einen WeChat-Bot mit einem lokalen LLM?', a: 'Probieren Sie zuerst Tencents ClawBot-Plugin; WeChatFerry ist archiviert und birgt mehr Kontorisiko. Für den WeChatFerry-Weg: WeChatFerry (Windows) zum Einhaken in den WeChat-PC-Client nutzen, über die lokale HTTP-API mit Ollama verbinden und Nachrichten an ein Qwen3-Modell weiterleiten. Einrichtungszeit: etwa 30–60 Minuten mit Python-Kenntnissen.' },
            { q: 'Kann ich WeChat auch ohne WeChatFerry mit einem lokalen Modell verbinden?', a: 'Ja, sofern Tencents ClawBot-Plugin für Ihr Konto verfügbar ist. Es verbindet WeChat mit OpenClaw, das ein Modell in Ollama auf Ihrem eigenen Rechner nutzen kann. Es deckt Einzelchats ab, und die Nachrichten laufen weiterhin über die Server von Tencent.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'Funktioniert der WeChat-Bot auch auf macOS?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nicht nativ. WeChatFerry benötigt Windows und hakt sich via DLL-Injektion in den WeChat-Windows-PC-Client ein. macOS-Nutzer können Windows in einer virtuellen Maschine (Parallels oder VMware Fusion) verwenden, mit zusätzlicher Komplexität. Der offizielle ClawBot-Weg läuft stattdessen über OpenClaw, das sich auch unter macOS und Linux installieren lässt.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Riskiert mein WeChat-Konto eine Sperre durch die Nutzung eines Bots?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die WeChat-Nutzungsbedingungen verbieten automatisierte Bots. Konten, bei denen Automatisierungstools erkannt werden, riskieren eine vorübergehende Sperre oder einen dauerhaften Bann. Nutzen Sie dies nur bei geringem Nachrichtenvolumen für persönliche Produktivität — das Kontenrisiko ist real, und dies ist keine offiziell sanktionierte Integration. Tencents Lizenz für Konten aus Festlandchina erlaubt bei nicht autorisierter Software Verwarnungen, Funktionsbeschränkungen oder Sperren.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Welches Ollama-Modell eignet sich am besten für chinesische WeChat-Nachrichten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Qwen3 8B bietet für die meisten Nutzer die beste Balance aus Qualität und Geschwindigkeit — starkes Chinesisch-Verständnis, und das etwa 5,2 GB große (Q4) Modell passt in 8 GB VRAM oder läuft mit 16 GB CPU-RAM in akzeptablem Tempo.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann der Bot Gruppenchats verarbeiten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. WeChatFerry liefert Gruppennachrichten inklusive Raum-ID. Filtern Sie über `msg.roomid`, in welchen Gruppen der Bot antworten soll, und verlangen Sie ein explizites Auslöse-Schlüsselwort (z. B. „@ai"), damit der Bot nicht auf jede Gruppennachricht reagiert. Das offizielle ClawBot-Plugin nennt nur Einzelchats.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Welche Hardware brauche ich für dieses Projekt wirklich?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für einen leichten Qwen3-4B-Assistenten reicht jeder moderne Windows-PC mit 16 GB RAM — ein günstiger N150-Mini-PC wie der GMKtec G3 Plus (329,99 € mit 16 GB, geprüft am 19. Dezember 2026) deckt das ab. Damit sich Qwen3 8B reaktionsschnell anfühlt und für dauerhaften 24/7-Betrieb ist 32 GB RAM und eine Ryzen-Klasse-CPU die bessere Ausgabe — unsere Wahl dafür ist der Minisforum UM890 Pro (489 € als Barebone, 1.079 € mit 32 GB und 512 GB, geprüft am 19. Dezember 2026).',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ist der Minisforum UM890 Pro für einen WeChat-Bot überdimensioniert?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für einen einfachen WeChat-Bot mit Qwen3 4B ja — eine günstige N150-Box reicht und kostet etwa ein Drittel. Für einen universellen lokalen KI-Server mit 32–96 GB RAM, mehreren Modellen, RAG und weiteren Diensten neben dem Bot ist der UM890 Pro deutlich leichter zu rechtfertigen.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Macht lokale LLM-Inferenz WeChat privat?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein, und diese Unterscheidung ist wichtig. Lokale Inferenz bedeutet, dass Ihre Nachrichteninhalte nicht zur Verarbeitung an einen Cloud-LLM-Anbieter gesendet werden. Sie macht WeChat selbst nicht zu einer privaten Kommunikationsplattform — WeChat läuft weiterhin über die eigene Infrastruktur von Tencent, unabhängig davon, wo das KI-Modell läuft.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ist dies eine offizielle WeChat-Integration?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein. WeChatFerry ist ein inoffizieller Automatisierungs-/Integrationsansatz, keine offizielle WeChat-Bot-API. Nutzen Sie es vorsichtig, halten Sie das Nachrichtenvolumen niedrig und persönlich, und seien Sie sich des Kontenrisikos jeder inoffiziellen Automatisierung bewusst. Tencents offizieller Weg ist das oben beschriebene ClawBot-Plugin.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Muss ich bei diesem Setup die DSGVO beachten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, sobald Sie das Setup nicht rein privat oder familiär nutzen. Die lokale Verarbeitung mit Ollama und Qwen hat einen Vorteil: Nachrichteninhalte werden zur KI-Verarbeitung nicht an einen Cloud-LLM-Anbieter übermittelt. Damit allein ist die Verarbeitung aber nicht DSGVO-konform; unter anderem brauchen Sie eine Rechtsgrundlage, Informationen für die Betroffenen und geeignete technische und organisatorische Maßnahmen. WeChat selbst läuft weiterhin über die Infrastruktur von Tencent. Dies ist keine Rechtsberatung; klären Sie eine dienstliche Nutzung mit Ihrer Datenschutzbeauftragten oder Ihrem Datenschutzbeauftragten.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ist dieses Setup für den deutschen Mittelstand geeignet?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Als produktiver Geschäftsprozess eher nicht: WeChatFerry ist eine inoffizielle, inzwischen archivierte Integration mit echtem Kontenrisiko. IT-Verantwortliche können den Aufbau als technischen Proof-of-Concept nutzen und sich bei Netzsegmentierung und Zugriffskontrolle am IT-Grundschutz-Kompendium des BSI orientieren. Vom produktiven WeChat-Einsatz mit WeChatFerry raten wir ab.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wie baue ich einen WeChat-Bot mit einem lokalen LLM?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Probieren Sie zuerst Tencents ClawBot-Plugin; WeChatFerry ist archiviert und birgt mehr Kontorisiko. Für den WeChatFerry-Weg: WeChatFerry (Windows) zum Einhaken in den WeChat-PC-Client nutzen, über die lokale HTTP-API mit Ollama verbinden und Nachrichten an ein Qwen3-Modell weiterleiten. Einrichtungszeit: etwa 30–60 Minuten mit Python-Kenntnissen.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann ich WeChat auch ohne WeChatFerry mit einem lokalen Modell verbinden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, sofern Tencents ClawBot-Plugin für Ihr Konto verfügbar ist. Es verbindet WeChat mit OpenClaw, das ein Modell in Ollama auf Ihrem eigenen Rechner nutzen kann. Es deckt Einzelchats ab, und die Nachrichten laufen weiterhin über die Server von Tencent.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'de',
      name: 'Einen WeChat-Bot mit lokalem LLM bauen',
      step: [
        { '@type': 'HowToStep', name: 'Ollama installieren und Qwen3 8B laden', text: 'Ollama herunterladen und ausführen: ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'Bei WeChat PC anmelden', text: 'WeChat unter Windows öffnen und angemeldet halten' },
        { '@type': 'HowToStep', name: 'WeChatFerry installieren', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Python-Nachrichtenhandler erstellen', text: 'Bot-Code schreiben, der WeChat-Nachrichten mit Auslöse-Schlüsselwort und Gesprächsverlauf an die Ollama-API weiterleitet' },
        { '@type': 'HowToStep', name: 'Testen und als Dienst ausführen', text: 'Mit einer Selbstnachricht testen, dann per NSSM als Windows-Hintergrunddienst ausführen' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'WeChat-Bot mit lokalem LLM: Ein privater KI-Assistent (2026)', description: 'WeChat-Assistent mit lokalem LLM: Tencents offizieller ClawBot mit Ollama oder das archivierte WeChatFerry. Einrichtung, Kontorisiken, Hardwarepreise.', url: 'https://www.promptquorum.com/de/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'de', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[WeChat Lokale LLM Integration — 3 Integrationsmuster](/de/power-local-llm/wechat-local-llm-integration-2026) — Webhook-, WeChatFerry- und Mini-PC-Server-Muster für Entwickler',
        '[Lokale KI-Agenten mit MCP 2026](/de/power-local-llm/local-ai-agents-with-mcp) — lokales LLM mit Tool-Calling und Automatisierung erweitern',
        '[GMKtec G3 Plus Test](/de/smart-home/gmktec-g3-plus-local-ai-review) — die Budget-Hardware-Option, vollständige Spezifikationen',
        '[Minisforum UM890 Pro Test](/de/smart-home/minisforum-um890-pro-local-ai-review) — die empfohlene Hardware-Option, vollständige Spezifikationen',
        '[Bester Mini-PC für Always-On-Ollama-Server](/de/prompt-bites/best-mini-pc-for-ollama-server-always-on) — Hardware für einen 24/7-WeChat-Bot-Server',
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-fr.webp',
    title: 'Bot WeChat avec LLM local : un assistant IA privé (2026)',
    seoTitle: 'Bot WeChat avec LLM local : guide assistant personnel 2026',
    metaDescription: 'Assistant WeChat avec un LLM local : le ClawBot officiel de Tencent avec Ollama, ou WeChatFerry archivé. Installation, risques du compte, prix matériel.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**Oui. Ollama et Qwen3 peuvent faire tourner un assistant WeChat sur votre propre PC, sans API LLM cloud.** Utilisez le plugin officiel ClawBot de Tencent (conversations individuelles) ou, sous Windows, l\'ancien WeChatFerry, archivé et plus risqué pour le compte.',
    quickAnswerTop: {
      fr: {
        question: 'Comment créer un bot WeChat avec un LLM local ?',
        answer: "Essayez d\'abord le plugin ClawBot de Tencent ; WeChatFerry est archivé et plus risqué pour le compte. Pour la voie WeChatFerry : utilisez WeChatFerry (Windows uniquement) pour vous accrocher au client PC WeChat, connectez-le à Ollama via son API HTTP locale, et acheminez les messages entrants vers un modèle Qwen3. L'installation prend environ 30 à 60 minutes pour quelqu'un à l'aise avec Python. La décision matérielle compte plus que le code : un mini-PC N150 économique suffit pour un assistant léger ; un boîtier Ryzen se justifie si vous voulez un vrai serveur IA local permanent.",
        bullets: [
          'WeChatFerry : une bibliothèque d\'accroche à WeChat sous Windows. Son dépôt est archivé (dernière mise à jour le 10 juillet 2026) ; la dernière version GitHub correspond au client WeChat 3.9.12.51',
          'Ollama : moteur LLM local (Qwen3 8B est le modèle de départ recommandé pour le chinois)',
          "Pont Python : gère le routage des messages, le mot-clé déclencheur et le formatage des réponses",
          "Mémoire de conversation : conserver l'historique récent par contact pour un dialogue multi-tours",
          "Portée de la confidentialité : le contenu des messages n'est pas envoyé à un fournisseur LLM cloud — WeChat lui-même continue de fonctionner via l'infrastructure de Tencent, ce que cette configuration ne change pas",
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: 'Essayez d\'abord le plugin ClawBot de Tencent ; WeChatFerry est archivé et plus risqué pour le compte. Créez un assistant personnel WeChat avec WeChatFerry et Ollama sous Windows — le LLM tourne localement, le contenu des messages n\'atteint jamais une API IA cloud.' },
      { type: 'plain-terms', text: "Ce guide montre comment connecter WeChat à un modèle d'IA local pour qu'il réponde automatiquement aux messages, réponde aux questions et agisse comme assistant personnel dans l'application WeChat, avec un modèle qui tourne sur votre propre ordinateur plutôt que sur les serveurs cloud d'une entreprise." },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro (serveur IA local recommandé)', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '489 € barebone / 1 079 € avec 32 Go + 512 Go' },
      { productName: 'GMKtec G3 Plus (option économique)', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '329,99 € (16 Go)' },
    ],
    sections: {
      disclosure: {
        heading: 'Divulgation',
        body: "Cette page contient des liens produit, pas des liens d'affiliation — PromptQuorum n'est inscrit à aucun programme d'affiliation et les liens de cette page ne portent aucune balise d'affiliation ; ils ne génèrent aucune commission sur les clics ou les achats. Nous renvoyons vers la boutique du fabricant et les grands revendeurs parce que ce sont les canaux d'achat réels pour ce matériel. WeChatFerry, Ollama et Qwen sont des logiciels libres et gratuits — rien sur cette page n'est un placement rémunéré. Rien ci-dessous ne décrit un test pratique de cette configuration précise par PromptQuorum — les chiffres de performance matérielle sont des estimations approximatives non vérifiées, non mesurées par PromptQuorum.",
      },
      tldr: {
        isTldr: true,
        items: [
          'Deux voies fonctionnent avec un modèle local : le plugin officiel ClawBot de Tencent avec OpenClaw et Ollama (conversations individuelles), ou WeChatFerry + Ollama + Qwen3 sous Windows, dont le dépôt est désormais archivé',
          'Achetez le matériel pour l\'usage réel visé : un boîtier N150 économique (GMKtec G3 Plus, 329,99 € avec 16 Go, vérifié le 19 décembre 2026) suffit pour un assistant léger Qwen3 4B',
          'Pour un serveur IA local permanent qui dépasse un simple bot, le Minisforum UM890 Pro (1 079 € avec 32 Go et 512 Go, vérifié le 19 décembre 2026) est le meilleur investissement : environ 3 fois le prix, mais une autre classe de marge',
          "Qwen3 8B est le modèle de départ recommandé pour la qualité en chinois ; l'installation prend environ 30 à 60 minutes pour quelqu'un à l'aise avec Python",
          "Risque réel : les conditions d'utilisation de WeChat interdisent les bots automatisés — ceci relève de la productivité personnelle, pas d'un outil d'envoi massif",
          "Argument de confidentialité, formulé précisément : le contenu des messages ne va pas vers une API LLM cloud — WeChat lui-même continue de fonctionner via l'infrastructure de Tencent",
        ],
      },
      buyIfSkipIf: {
        heading: 'Acheter si / Passer si — quelle voie matérielle vous correspond',
        body: "Faites correspondre votre objectif réel à un niveau de matériel avant d'acheter quoi que ce soit — c'est la décision la plus importante de cette page, pas le code Python.",
        items: [
          "**Prenez un mini-PC N150 économique (GMKtec G3 Plus ou Beelink EQ14) si :** l'assistant WeChat est votre seule charge d'IA locale sérieuse, un modèle Qwen3 4B vous suffit, et une faible consommation en fonctionnement 24/7 compte plus que la vitesse.",
          "**Prenez un boîtier Ryzen (Minisforum UM890 Pro) si :** vous voulez que Qwen3 8B ou 14B soit réactif, vous prévoyez d'ajouter du RAG, une recherche documentaire ou d'autres services locaux plus tard, ou vous voulez une vraie marge plutôt qu'un second achat.",
          "**Ne montez pas ce projet si :** vous devez le faire tourner nativement sous macOS/Linux (WeChatFerry est exclusivement Windows), vous n'acceptez pas le risque de compte d'une intégration non officielle, ou vous avez besoin d'un volume de messages dépassant l'usage personnel.",
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerry n\'est plus maintenu : son [dépôt GitHub](https://github.com/lich0821/WeChatFerry) est archivé (lecture seule), avec une dernière mise à jour le 10 juillet 2026, il y a plus de trois mois. Un utilisateur a [signalé](https://github.com/Hello-Mr-Crab/pywechat/issues/112) en octobre 2025 que WeChat 3.9.12 refusait la connexion comme trop ancien. Testez avant de construire ou d\'acheter en fonction de lui.' },
        ],
      },
      overview: {
        heading: 'Ce que ce guide construit',
        body: "Ce guide explique étape par étape comment créer un assistant IA personnel dans WeChat qui :\n\n1. surveille vos messages WeChat en temps réel\n2. transmet les messages entrants à un modèle Ollama local\n3. renvoie des réponses générées par IA en environ 3 à 15 secondes selon le matériel\n4. conserve le contexte de conversation sur plusieurs échanges\n5. ne répond que sur un mot-clé déclencheur (ex. « @ai ») pour éviter de répondre à chaque message, en particulier dans les groupes\n\nLa configuration tourne sur un PC Windows ou une VM Windows — WeChatFerry s'accroche spécifiquement au client WeChat Windows, macOS n'est donc pas pris en charge nativement. Le LLM local tourne via Ollama ; aucune clé d'API cloud n'est nécessaire, et la pile elle-même (WeChatFerry, Ollama, Qwen) est gratuite et open source. Le seul coût réel est l'ordinateur.\n\nCes vitesses sont des estimations non mesurées ; une réponse longue peut prendre une minute ou plus sur CPU.",
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: "Architecture du bot WeChat : un message WeChat déclenche WeChatFerry (injection DLL Windows), acheminé via un pont Python vers Ollama exécutant Qwen3:8b, avec une réponse en environ 3 à 15 secondes selon le matériel — chaque étape tourne localement, sans appel API cloud. Ces vitesses sont des estimations non mesurées ; une réponse longue peut prendre une minute ou plus sur CPU.",
      },
      officialRoute: {
        heading: 'La voie officielle : WeChat ClawBot avec un modèle local',
        body: '**Tencent a lancé le 22 mars 2026 un plugin ClawBot officiel pour le WeChat personnel** ([article d\'IT之家, en chinois](https://www.ithome.com/0/931/431.htm)). Son [plugin openclaw-weixin](https://github.com/Tencent/openclaw-weixin) relie WeChat à OpenClaw, et OpenClaw peut utiliser un modèle servi par [Ollama](https://docs.ollama.com/integrations/openclaw) sur votre ordinateur, sans API LLM cloud. Le déploiement a été progressif et exigeait au lancement WeChat 8.0.70 ou plus récent sur iOS. Il faut un Node.js et un OpenClaw à jour ; le README du plugin liste les versions prises en charge. Les commandes :',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**Conversations individuelles uniquement :** la [page WeChat d\'OpenClaw](https://docs.openclaw.ai/channels/wechat) (en anglais) annonce les messages directs, pas les groupes.',
          '**Contrôlez qui peut écrire :** la même page avertit que le plugin 2.4.8 n\'enregistre pas d\'adaptateur d\'appairage OpenClaw, si bien que les commandes d\'appairage ne contrôlent pas l\'envoi de messages directs. Vérifiez votre version et testez depuis un second compte. La dernière version est la 2.4.10 ; l\'avertissement d\'OpenClaw cite la 2.4.8, testez donc votre propre version.',
          '**Mémoire :** [Ollama recommande au moins 64k tokens de contexte](https://docs.ollama.com/integrations/openclaw) pour OpenClaw avec des modèles locaux, ce qui demande bien plus de mémoire qu\'un simple chat. Testez avant de compter sur une machine de 16 Go.',
          '**Adresse d\'Ollama :** utilisez l\'URL native sans `/v1` ; [OpenClaw prévient](https://docs.openclaw.ai/providers/ollama) que le chemin compatible OpenAI casse l\'appel d\'outils.',
          '**Autre agent :** [CowAgent](https://docs.cowagent.ai/channels/weixin) passe aussi par le canal WeChat officiel (WeChat 8.0.69 ou plus, conversations individuelles). Il ne peut écrire de lui-même que dans les 24 heures suivant votre dernier message et prend en charge les modèles Ollama locaux.',
        ],
        callouts: [
          { type: 'warning', text: 'Un canal officiel ne garantit pas l\'absence de restrictions, et les messages passent toujours par Tencent. Selon le [résumé des conditions ClawBot publié par PANews (en chinois)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a), Tencent fournit le canal de messages, effectue des contrôles de sécurité, journalise adresse IP, appareil et opérations, et peut limiter ou arrêter le service.' },
        ],
      },
      hardwareTiers: {
        heading: "De combien de matériel avez-vous vraiment besoin ?",
        body: "**Une machine IA coûteuse n'est pas nécessaire pour un bot WeChat.** Achetez en fonction de la taille de modèle et du nombre de services simultanés que vous voulez réellement, pas parce que les mots « IA locale » suggèrent la plus grosse machine disponible.",
        columns: ['Niveau', 'RAM', 'Modèle adapté', 'Idéal pour'],
        rows: [
          { Niveau: 'Économique', RAM: '16 Go', 'Modèle adapté': 'Qwen3 4B', 'Idéal pour': "Tester le concept, faible volume d'usage personnel, réponses simples en chinois" },
          { Niveau: 'Recommandé', RAM: '32 Go', 'Modèle adapté': 'Qwen3 8B', 'Idéal pour': "La plupart des installations sérieuses — historique plus long, 24/7, réponses plus rapides" },
          { Niveau: 'IA locale poussée', RAM: '64 Go+', 'Modèle adapté': 'Qwen3 14B et plus', 'Idéal pour': 'Plusieurs utilisateurs, RAG, recherche documentaire, agents IA' },
        ],
        items: [
          "Une configuration économique (16 Go de RAM, tout CPU moderne) suffit vraiment pour un assistant léger à faible volume — ne surinvestissez pas pour cet usage.",
          "Le niveau recommandé (32 Go, CPU classe Ryzen) est le bon choix pour la plupart de ceux qui veulent un vrai assistant personnel — Qwen3 8B y tourne confortablement à côté du pont WeChat et d'Ollama lui-même.",
          "Le niveau poussé s'adresse aux lecteurs dont l'objectif réel est un serveur IA local généraliste, où le bot WeChat n'est qu'une interface parmi d'autres — RAG, recherche documentaire et services multiples ont besoin de la marge supplémentaire, pas le bot lui-même.",
        ],
      },
      hardwareRecommendation: {
        heading: 'Notre recommandation matérielle : Minisforum UM890 Pro',
        body: "**Le Minisforum UM890 Pro convient spécifiquement si ce projet doit dépasser une petite expérimentation.** Il associe un AMD Ryzen 9 8945HS (8 cœurs/16 threads) à une puce graphique Radeon 780M, deux emplacements SO-DIMM DDR5 supportant jusqu'à 96 Go, deux emplacements SSD M.2 PCIe 4.0 et un réseau double 2,5GbE. Le 19 décembre 2026, la [boutique UE de Minisforum](https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc) l\'affiche à 489 € en barebone et 1 079 € avec 32 Go et 512 Go (prix volatils, à vérifier).",
        items: [
          "**La marge de RAM est la vraie raison de ce choix, pas seulement la vitesse du CPU.** Un serveur IA local a besoin de mémoire pour le système d'exploitation, Ollama, le modèle lui-même, l'historique de conversation et — si vous l'ajoutez plus tard — les embeddings et une base de données. Un plafond de 96 Go laisse une vraie marge de croissance ; un boîtier N150 économique plafonne bien plus bas.",
          "**Deux emplacements SSD** permettent de dédier l'un au système et aux applications, et le second aux modèles et aux données — utile dès que plus d'un service IA local tourne.",
          "**Le double 2,5GbE** est inutile pour un simple bot WeChat, mais utile si la machine devient plus tard un serveur local plus large sur votre réseau.",
          "**L'inconvénient honnête :** vous n'avez pas besoin d'une machine aussi puissante pour Qwen3 4B ou un usage léger en 8B. Si « je veux un bot WeChat pas cher » est tout l'objectif, c'est surdimensionné — voir l'option économique ci-dessous. Si l'objectif est « un serveur IA local permanent qui commence par WeChat et peut grandir », le UM890 Pro est la dépense la plus défendable.",
        ],
        affiliateLinks: [
          { label: 'Vérifier le prix du Minisforum UM890 Pro — boutique officielle', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '489–1 079 €' },
          { label: 'Vérifier le prix du Minisforum UM890 Pro — Amazon.fr', url: 'https://www.amazon.fr/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: 'Alternative économique : mini-PC N150',
        body: "**Si l'assistant WeChat est vraiment votre seule charge sérieuse, un mini-PC N150 est bien moins cher et fait le travail.** Deux options réelles : le GMKtec G3 Plus (329,99 € avec 16 Go et 512 Go sur la [boutique UE de GMKtec](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150), vérifié le 19 décembre 2026 ; sa RAM est un SO-DIMM DDR4 remplaçable jusqu'à 32 Go, un vrai atout face aux rivaux à RAM soudée) et le Beelink EQ14 (359 $ avec 16 Go et 500 Go sur la [boutique Beelink](https://www.bee-link.com/products/beelink-eq14-n150), vérifié le 19 décembre 2026 ; réseau double 2,5GbE mais limité à 16 Go soudés). Les deux utilisent le même Intel N150, donc aucun ne surpasse vraiment l'autre sur cet usage précis.",
        items: [
          "Choisissez une machine N150 si : le prix compte le plus, un modèle Qwen3 4B suffit vraiment pour votre usage, vous voulez une très faible consommation, et la machine doit aussi faire tourner Home Assistant ou d'autres services légers.",
          "Choisissez plutôt le UM890 Pro si : l'IA locale est la charge principale, vous voulez que Qwen3 8B+ soit réactif, vous voulez 32 Go+ de RAM, ou vous prévoyez de faire tourner du RAG ou plusieurs services IA locaux sur la même machine.",
          "Voir le [test complet du GMKtec G3 Plus](/fr/smart-home/gmktec-g3-plus-local-ai-review) et le [test du Beelink EQ14](/fr/smart-home/beelink-eq14-local-ai-review) pour les spécifications complètes, ou le [comparatif des meilleurs mini-PC pour l'IA locale](/fr/smart-home/best-mini-pc-home-assistant-local-ai) pour d'autres options.",
        ],
      },
      requirements: {
        heading: 'Prérequis',
        body: "Matériel et logiciels nécessaires avant de commencer :\n\n- **Windows 10/11** (requis par WeChatFerry — cette architecture est fondamentalement basée sur Windows)\n- **Client PC WeChat**, pour la voie WeChatFerry uniquement : la dernière version GitHub (v39.5.2) correspond à WeChat 3.9.12.51, et le dépôt archivé ne suivra pas les versions plus récentes\n- **Python 3.10+**\n- **Ollama** installé sur la même machine\n- **16 Go de RAM recommandés** pour des performances fluides de Qwen3 8B sur CPU (8 Go est un minimum absolu, uniquement pour un modèle 3B plus petit)\n- **6 à 8 Go d'espace disque** pour les poids du modèle Qwen3 8B\n\nModèle de départ recommandé : **Qwen3:8b** — bonne qualité en chinois, et le téléchargement d'environ 5,2 Go (Q4) tient confortablement dans 8 Go de VRAM ou tourne à un rythme acceptable sur CPU avec 16 Go de RAM système. Considérez les chiffres de taille et de vitesse de ce guide comme des estimations basées sur les pratiques de quantification typiques de 2026, pas un benchmark mesuré par PromptQuorum.",
      },
      installation: {
        heading: 'Installation étape par étape',
        numberedItems: [
          { title: 'Installer Ollama et télécharger Qwen3 8B', whyItMatters: 'Téléchargez Ollama depuis ollama.com et exécutez : `ollama pull qwen3:8b`' },
          { title: 'Se connecter à WeChat PC', whyItMatters: "Ouvrez WeChat sous Windows et scannez le QR code pour vous connecter. Gardez-le connecté et actif en arrière-plan." },
          { title: 'Installer WeChatFerry', whyItMatters: "Installez la version figée : `pip install wcferry==39.5.2.0`, et utilisez-la avec WeChat PC 3.9.12.51. PyPI propose aussi une version 39.6.0.0 plus récente sans publication GitHub correspondante ; les chaînes de version dans ses fichiers DLL laissent penser qu\'elle vise WeChat 3.9.12.56. Sans version précisée, pip installe celle-là." },
          { title: 'Créer le pont de messages Python', whyItMatters: "Créez `wechat_bot.py` avec un client WeChatFerry, des appels à l'API HTTP d'Ollama et la logique de routage, y compris la vérification du mot-clé déclencheur." },
          { title: 'Tester avec un message à soi-même', whyItMatters: "Envoyez-vous un message WeChat commençant par « @ai » et vérifiez que le bot répond en environ 10 à 15 secondes sur CPU. Ces vitesses sont des estimations non mesurées ; une réponse longue peut prendre une minute ou plus sur CPU." },
          { title: "Ajouter la mémoire de conversation", whyItMatters: "Stockez les 10 à 20 derniers messages par contact pour permettre un contexte de conversation multi-tours." },
          { title: 'Exécuter en tant que service en arrière-plan', whyItMatters: "Utilisez NSSM (Non-Sucking Service Manager) pour exécuter le script Python comme service Windows démarrant automatiquement, afin que le bot survive aux redémarrages." },
        ],
      },
      codeExample: {
        heading: 'Code Python principal',
        body: "Le code minimal fonctionnel utilise WeChatFerry pour recevoir les messages et l'API HTTP d'Ollama pour générer les réponses, avec une mémoire multi-tours simple et un mot-clé déclencheur pour que le bot ne réponde pas à chaque message :\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = \"http://localhost:11434/api/chat\"\nMODEL = \"qwen3:8b\"\nTRIGGER = \"@ai\"\nALLOWED = {\"wxid_your_own_id\"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({\"role\": \"user\", \"content\": user_message})\n    if len(history) > 20:  # garder environ les 10 derniers échanges\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        \"model\": MODEL,\n        \"messages\": history,\n        \"stream\": False,\n        \"think\": False\n    }, timeout=300)\n    reply = response.json()[\"message\"][\"content\"]\n    history.append({\"role\": \"assistant\", \"content\": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nCeci est délibérément un exemple minimal. Un assistant de qualité production devrait ajouter le filtrage des messages, la gestion des erreurs, la limitation de débit, des délais d'expiration, des journaux, un contrôle des groupes, un modèle de repli et un redémarrage automatique en cas de plantage.",
        callouts: [
          { type: 'warning', text: 'N\'autorisez que vos propres identifiants. Avant de brancher des scripts, des fichiers ou la domotique, limitez qui peut écrire au bot : toute personne qui l\'atteint peut déclencher ces actions.' },
        ],
      },
      modelChoice: {
        heading: 'Quel modèle Qwen choisir ?',
        body: "Pour les conversations WeChat en chinois, la famille Qwen est le point de départ évident. Le choix du modèle affecte fortement la qualité et la vitesse des réponses — ces chiffres sont des estimations basées sur du matériel et une quantification typiques, pas un benchmark mesuré par PromptQuorum sur un appareil physique. Ces vitesses sont des estimations non mesurées ; une réponse longue peut prendre une minute ou plus sur CPU.",
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: "Vitesse CPU estimée par modèle pour les réponses WeChat en chinois : Qwen3:4b est l'option la plus légère, Qwen3:8b équilibre qualité et vitesse à environ 3–5 tok/s, Llama3.1:8b tourne à une vitesse similaire avec un chinois plus faible, et Qwen3:14b offre la meilleure qualité à environ 1–2 tok/s sur CPU. Ces vitesses sont des estimations non mesurées ; une réponse longue peut prendre une minute ou plus sur CPU.",
        columns: ['Modèle', 'Taille approx. (Q4)', 'Qualité en chinois', 'Vitesse (CPU)', 'Vitesse (8 Go VRAM)'],
        rows: [
          { Modèle: 'Qwen3:4b', 'Taille approx. (Q4)': '~2.5 Go', 'Qualité en chinois': 'Variable selon l\'appareil', 'Vitesse (CPU)': 'Variable selon l\'appareil', 'Vitesse (8 Go VRAM)': 'Variable selon l\'appareil' },
          { Modèle: 'Qwen3:8b', 'Taille approx. (Q4)': '~5,2 Go', 'Qualité en chinois': 'Excellente — meilleur point de départ', 'Vitesse (CPU)': '3–5 tok/s', 'Vitesse (8 Go VRAM)': '30–45 tok/s' },
          { Modèle: 'Qwen3:14b', 'Taille approx. (Q4)': '~9 Go', 'Qualité en chinois': 'Meilleure', 'Vitesse (CPU)': '1–2 tok/s', 'Vitesse (8 Go VRAM)': '15–20 tok/s' },
          { Modèle: 'Llama3.1:8b', 'Taille approx. (Q4)': '~4,9 Go', 'Qualité en chinois': 'Moyenne', 'Vitesse (CPU)': '3–5 tok/s', 'Vitesse (8 Go VRAM)': '30–45 tok/s' },
        ],
        items: [
          "**Qwen3:8b est le premier modèle sensé pour la plupart des utilisateurs** — assez de capacité pour la conversation en chinois, le résumé, la reformulation, les questions-réponses et des automatisations personnelles simples.",
          "**Ne choisissez pas un modèle uniquement parce que le fichier « tient » en RAM — tenir ne veut pas dire rapide.** Pour un assistant conversationnel, la latence compte ; un modèle qui charge techniquement mais répond en 20 secondes et plus donne une impression cassée dans une appli de chat.",
          "Sur du matériel CPU uniquement (une machine N150), attendez-vous à une génération nettement plus lente que ces chiffres pour un modèle 8B+ — c'est exactement l'écart que comble le Minisforum UM890 Pro.",
        ],
      },
      whatElse: {
        heading: 'Que peut faire le serveur en plus ?',
        body: "**C'est ici que le Minisforum UM890 Pro (ou tout boîtier Ryzen) devient plus intéressant qu'un simple bot WeChat.** Une fois que vous avez une machine IA locale permanente, l'assistant WeChat peut devenir l'interface vers bien plus que du chat.",
        items: [
          "**RAG local :** poser des questions sur vos propres documents sans qu'ils quittent votre réseau.",
          "**Base de connaissances personnelle :** rechercher dans vos notes, PDF et informations enregistrées via la même interface WeChat.",
          "**Automatisation :** déclencher des scripts et des services locaux depuis un message WeChat.",
          "**Home Assistant :** envoyer des commandes à votre maison connectée — voir [Connecter Ollama à Home Assistant](/fr/smart-home/home-assistant-ollama-integration).",
          "**Tâches planifiées :** générer des résumés ou rapports quotidiens.",
          "Cela transforme le projet de « un bot WeChat » en un serveur IA local privé avec WeChat comme une des interfaces — voir [Agents IA locaux avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp) pour la suite.",
        ],
      },
      privacy: {
        heading: "Confidentialité : qu'est-ce qui est vraiment local ?",
        body: "**Cette distinction compte et est facile à surestimer.** Ollama, le modèle Qwen, le traitement des prompts, l'inférence du modèle, l'historique de conversation et une éventuelle base RAG ajoutée peuvent tous tourner entièrement sur votre propre machine. Ce qui ne change pas : WeChat lui-même continue de fonctionner via l'infrastructure de Tencent, et cette configuration ne fait pas de WeChat une plateforme de messagerie privée.",
        items: [
          "L'affirmation précise et défendable : **l'inférence LLM locale signifie que le contenu que vous envoyez à votre assistant n'est pas transmis à un fournisseur LLM cloud tiers pour traitement.** C'est un vrai bénéfice de confidentialité, concret.",
          "Ce que cette configuration NE garantit PAS : que vos communications WeChat en général sont privées, ou que Tencent ne peut pas voir les métadonnées ou le contenu des messages via sa propre plateforme — c'est une question distincte que ce projet ne change pas.",
        ],
      },
      limitations: {
        heading: 'Limites et risques',
        body: "**Les conditions d'utilisation de WeChat interdisent les bots automatisés, les scrapers et les clients tiers.** WeChatFerry est une intégration non officielle, pas une API bot WeChat officielle — son usage risque une restriction ou suspension de compte si les systèmes anti-automatisation de WeChat le détectent. Réservez ceci à la productivité personnelle à faible volume ; pas au spam, à l'envoi massif, à la publicité automatisée ou au démarchage non sollicité.",
        items: [
          "**Windows uniquement :** WeChatFerry utilise l'injection DLL Windows pour s'accrocher au processus WeChat. Cela ne fonctionne pas nativement sous macOS ou Linux ; faire tourner Windows dans une VM (Parallels, VMware Fusion) est un contournement possible, avec une complexité supplémentaire.",
          '**Dépendance à la version du client WeChat :** WeChatFerry ne fonctionne qu\'avec des versions précises du client PC WeChat (3.9.12.51 pour la dernière version GitHub, v39.5.2). Le dépôt est archivé : n\'attendez pas de prise en charge des clients plus récents.',
          '**Ce que disent les conditions :** la [licence logicielle Weixin pour les comptes de Chine continentale](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN) interdit de se connecter ou d\'automatiser via des logiciels ou plugins non autorisés par Tencent (clause 8.2.1.6) et permet avertissements, limitations ou bannissement (8.5.1). La [politique d\'utilisation acceptable de WeChat](https://www.wechat.com/fr/acceptable_use_policy.html) pour les comptes internationaux interdit aussi les bots automatisés et les logiciels tiers non autorisés.',
          "**Latence :** l'inférence CPU seule sur un modèle 8B prend environ 5 à 15 secondes par réponse, ce qui peut sembler lent dans un contexte de chat. Un GPU classe 8 Go ou un iGPU Ryzen réduit cela nettement. Ces vitesses sont des estimations non mesurées ; une réponse longue peut prendre une minute ou plus sur CPU.",
          "**Le risque sur le compte est réel, pas théorique.** Gardez le volume de messages faible et personnel, et sachez que vous acceptez un certain risque en utilisant une automatisation non officielle — ce n'est pas une intégration officielle sanctionnée.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: 'Article sur le lancement du ClawBot officiel, en chinois.' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'Plugin de Tencent sous licence MIT, prérequis et commandes.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'Portée limitée aux messages directs et alerte sur le contrôle d\'accès (en anglais).' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Installation avec Ollama et contexte recommandé (en anglais).' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'URL native d\'Ollama et appel d\'outils (en anglais).' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: 'Canal WeChat, fenêtre de 24 heures, clients pris en charge (en anglais).' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'Résumé secondaire des conditions ClawBot, en chinois.' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: 'Licence de Tencent pour les comptes de Chine continentale, en chinois.' },
          { url: 'https://www.wechat.com/fr/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: 'Règles sur les bots et logiciels tiers pour les comptes internationaux.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'État du dépôt (archivé).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'Dernière version GitHub et version WeChat associée.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Paquet Python et dernière version.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: 'Témoignage sur l\'ancien client refusé à la connexion.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: 'Prix américains, vérifiés le 19 décembre 2026.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'Prix UE, vérifiés le 19 décembre 2026.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'Prix UE du G3 Plus, vérifié le 19 décembre 2026.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'Prix américain de l\'EQ14, vérifié le 19 décembre 2026.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Tailles de téléchargement des modèles Qwen3.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: 'Ce bot WeChat fonctionne-t-il sur Mac ?', a: "Pas nativement. WeChatFerry nécessite Windows et s'accroche au client PC WeChat Windows via injection DLL. Les utilisateurs macOS peuvent faire tourner Windows dans une machine virtuelle (Parallels ou VMware Fusion) pour utiliser cette configuration, avec une complexité supplémentaire. La voie officielle ClawBot passe par OpenClaw, qui s\'installe aussi sous macOS et Linux." },
            { q: 'Mon compte WeChat risque-t-il d\'être banni en utilisant un bot ?', a: "Les conditions d'utilisation de WeChat interdisent les bots automatisés. Les comptes détectés utilisant des outils d'automatisation risquent une suspension temporaire ou un bannissement permanent. Réservez ceci à la productivité personnelle à faible volume de messages — le risque sur le compte est réel, et ceci n'est pas une intégration officiellement sanctionnée. La licence de Tencent pour les comptes de Chine continentale permet avertissements, limitations ou bannissement en cas de logiciel non autorisé." },
            { q: 'Quel est le meilleur modèle Ollama pour les messages WeChat en chinois ?', a: "Qwen3 8B offre le meilleur équilibre qualité/vitesse pour la plupart des utilisateurs — bonne compréhension du chinois, et le modèle d'environ 5,2 Go (Q4) tient dans 8 Go de VRAM ou tourne à un rythme acceptable avec 16 Go de RAM CPU." },
            { q: 'Le bot peut-il gérer les discussions de groupe ?', a: "Oui. WeChatFerry expose les messages de groupe avec un identifiant de salon. Filtrez via `msg.roomid` les groupes où le bot doit répondre, et exigez un mot-clé déclencheur explicite (ex. « @ai ») pour qu'il ne réponde pas à chaque message de groupe. Le plugin officiel ClawBot n\'annonce que les conversations individuelles." },
            { q: 'De quel matériel ai-je vraiment besoin pour ce projet ?', a: "Pour un assistant léger Qwen3 4B, tout PC Windows moderne avec 16 Go de RAM suffit — un mini-PC N150 économique comme le GMKtec G3 Plus (329,99 € avec 16 Go, vérifié le 19 décembre 2026) couvre ce besoin. Pour que Qwen3 8B soit réactif et pour un fonctionnement 24/7 permanent, 32 Go de RAM et un CPU classe Ryzen sont le meilleur investissement — notre choix pour ce niveau est le Minisforum UM890 Pro (489 € en barebone, 1 079 € avec 32 Go et 512 Go, vérifié le 19 décembre 2026)." },
            { q: 'Le Minisforum UM890 Pro est-il surdimensionné pour un bot WeChat ?', a: "Pour un simple bot WeChat avec Qwen3 4B, oui — un boîtier N150 économique suffit et coûte environ un tiers du prix. Pour un serveur IA local généraliste avec 32 à 96 Go de RAM, plusieurs modèles, du RAG et d'autres services en parallèle du bot, le UM890 Pro est bien plus facile à justifier." },
            { q: "L'inférence LLM locale rend-elle WeChat privé ?", a: "Non, et cette distinction est importante. L'inférence locale signifie que le contenu de vos messages n'est pas envoyé à un fournisseur LLM cloud tiers pour traitement. Elle ne fait pas de WeChat lui-même une plateforme de communication privée — WeChat continue de fonctionner via sa propre infrastructure Tencent, quel que soit l'endroit où tourne le modèle d'IA." },
            { q: "Est-ce une intégration WeChat officielle ?", a: "Non. WeChatFerry est une approche d'automatisation/intégration non officielle, pas une API bot WeChat officielle. Utilisez-la avec prudence, gardez un volume de messages faible et personnel, et soyez conscient du risque de compte lié à toute automatisation non officielle. L\'option officielle de Tencent est le plugin ClawBot décrit plus haut." },
            { q: 'Comment créer un bot WeChat avec un LLM local ?', a: "Essayez d\'abord le plugin ClawBot de Tencent ; WeChatFerry est archivé et plus risqué pour le compte. Pour la voie WeChatFerry : utilisez WeChatFerry (Windows) pour vous accrocher au client PC WeChat, connectez-le à Ollama via son API HTTP locale, et acheminez les messages vers un modèle Qwen3. Installation : environ 30 à 60 minutes avec Python." },
            { q: 'Puis-je relier WeChat à un modèle local sans WeChatFerry ?', a: 'Oui, si le plugin ClawBot de Tencent est disponible sur votre compte. Il relie WeChat à OpenClaw, qui peut exécuter un modèle dans Ollama sur votre ordinateur. Il couvre les conversations individuelles, et les messages passent toujours par les serveurs de Tencent.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'Ce bot WeChat fonctionne-t-il sur Mac ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Pas nativement. WeChatFerry nécessite Windows et s'accroche au client PC WeChat Windows via injection DLL. Les utilisateurs macOS peuvent faire tourner Windows dans une machine virtuelle (Parallels ou VMware Fusion) pour utiliser cette configuration, avec une complexité supplémentaire. La voie officielle ClawBot passe par OpenClaw, qui s\'installe aussi sous macOS et Linux.",
            },
          },
          {
            '@type': 'Question',
            'name': 'Mon compte WeChat risque-t-il d\'être banni en utilisant un bot ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Les conditions d'utilisation de WeChat interdisent les bots automatisés. Les comptes détectés utilisant des outils d'automatisation risquent une suspension temporaire ou un bannissement permanent. Réservez ceci à la productivité personnelle à faible volume de messages — le risque sur le compte est réel, et ceci n'est pas une intégration officiellement sanctionnée. La licence de Tencent pour les comptes de Chine continentale permet avertissements, limitations ou bannissement en cas de logiciel non autorisé.",
            },
          },
          {
            '@type': 'Question',
            'name': 'Quel est le meilleur modèle Ollama pour les messages WeChat en chinois ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Qwen3 8B offre le meilleur équilibre qualité/vitesse pour la plupart des utilisateurs — bonne compréhension du chinois, et le modèle d'environ 5,2 Go (Q4) tient dans 8 Go de VRAM ou tourne à un rythme acceptable avec 16 Go de RAM CPU.",
            },
          },
          {
            '@type': 'Question',
            'name': 'Le bot peut-il gérer les discussions de groupe ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Oui. WeChatFerry expose les messages de groupe avec un identifiant de salon. Filtrez via `msg.roomid` les groupes où le bot doit répondre, et exigez un mot-clé déclencheur explicite (ex. « @ai ») pour qu'il ne réponde pas à chaque message de groupe. Le plugin officiel ClawBot n\'annonce que les conversations individuelles.",
            },
          },
          {
            '@type': 'Question',
            'name': 'De quel matériel ai-je vraiment besoin pour ce projet ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Pour un assistant léger Qwen3 4B, tout PC Windows moderne avec 16 Go de RAM suffit — un mini-PC N150 économique comme le GMKtec G3 Plus (329,99 € avec 16 Go, vérifié le 19 décembre 2026) couvre ce besoin. Pour que Qwen3 8B soit réactif et pour un fonctionnement 24/7 permanent, 32 Go de RAM et un CPU classe Ryzen sont le meilleur investissement — notre choix pour ce niveau est le Minisforum UM890 Pro (489 € en barebone, 1 079 € avec 32 Go et 512 Go, vérifié le 19 décembre 2026).",
            },
          },
          {
            '@type': 'Question',
            'name': 'Le Minisforum UM890 Pro est-il surdimensionné pour un bot WeChat ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Pour un simple bot WeChat avec Qwen3 4B, oui — un boîtier N150 économique suffit et coûte environ un tiers du prix. Pour un serveur IA local généraliste avec 32 à 96 Go de RAM, plusieurs modèles, du RAG et d'autres services en parallèle du bot, le UM890 Pro est bien plus facile à justifier.",
            },
          },
          {
            '@type': 'Question',
            'name': "L'inférence LLM locale rend-elle WeChat privé ?",
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Non, et cette distinction est importante. L'inférence locale signifie que le contenu de vos messages n'est pas envoyé à un fournisseur LLM cloud tiers pour traitement. Elle ne fait pas de WeChat lui-même une plateforme de communication privée — WeChat continue de fonctionner via sa propre infrastructure Tencent, quel que soit l'endroit où tourne le modèle d'IA.",
            },
          },
          {
            '@type': 'Question',
            'name': "Est-ce une intégration WeChat officielle ?",
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Non. WeChatFerry est une approche d'automatisation/intégration non officielle, pas une API bot WeChat officielle. Utilisez-la avec prudence, gardez un volume de messages faible et personnel, et soyez conscient du risque de compte lié à toute automatisation non officielle. L\'option officielle de Tencent est le plugin ClawBot décrit plus haut.",
            },
          },
          {
            '@type': 'Question',
            'name': 'Comment créer un bot WeChat avec un LLM local ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': "Essayez d\'abord le plugin ClawBot de Tencent ; WeChatFerry est archivé et plus risqué pour le compte. Pour la voie WeChatFerry : utilisez WeChatFerry (Windows) pour vous accrocher au client PC WeChat, connectez-le à Ollama via son API HTTP locale, et acheminez les messages vers un modèle Qwen3. Installation : environ 30 à 60 minutes avec Python.",
            },
          },
          {
            '@type': 'Question',
            'name': 'Puis-je relier WeChat à un modèle local sans WeChatFerry ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui, si le plugin ClawBot de Tencent est disponible sur votre compte. Il relie WeChat à OpenClaw, qui peut exécuter un modèle dans Ollama sur votre ordinateur. Il couvre les conversations individuelles, et les messages passent toujours par les serveurs de Tencent.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'fr',
      name: 'Créer un bot WeChat avec un LLM local',
      step: [
        { '@type': 'HowToStep', name: 'Installer Ollama et télécharger Qwen3 8B', text: 'Téléchargez Ollama et exécutez : ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'Se connecter à WeChat PC', text: 'Ouvrez WeChat sous Windows et restez connecté' },
        { '@type': 'HowToStep', name: 'Installer WeChatFerry', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Créer le gestionnaire de messages Python', text: "Écrivez le code du bot pour acheminer les messages WeChat vers l'API Ollama, avec mot-clé déclencheur et historique" },
        { '@type': 'HowToStep', name: 'Tester et exécuter en service', text: "Tester avec un message à soi-même, puis exécuter comme service Windows en arrière-plan via NSSM" },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'Bot WeChat avec LLM local : un assistant IA privé (2026)', description: 'Assistant WeChat avec un LLM local : le ClawBot officiel de Tencent avec Ollama, ou WeChatFerry archivé. Installation, risques du compte, prix matériel.', url: 'https://www.promptquorum.com/fr/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'fr', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[Intégration WeChat LLM local — 3 modèles d\'intégration](/fr/power-local-llm/wechat-local-llm-integration-2026) — modèles webhook, WeChatFerry et serveur mini-PC pour développeurs',
        '[Agents IA locaux avec MCP 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — étendre votre LLM local avec appel d\'outils et automatisation au-delà de WeChat',
        '[Test du GMKtec G3 Plus](/fr/smart-home/gmktec-g3-plus-local-ai-review) — l\'option matérielle économique, spécifications complètes',
        '[Test du Minisforum UM890 Pro](/fr/smart-home/minisforum-um890-pro-local-ai-review) — l\'option matérielle recommandée, spécifications complètes',
        '[Meilleur mini-PC pour un serveur Ollama permanent](/fr/prompt-bites/best-mini-pc-for-ollama-server-always-on) — options matérielles pour un serveur bot WeChat 24/7',
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-ja.webp',
    title: 'ローカルLLMでWeChatボットを構築：プライベートAIパーソナルアシスタント（2026）',
    seoTitle: 'ローカルLLMでWeChatボット：パーソナルアシスタント構築ガイド2026',
    metaDescription: 'ローカルLLMでWeChatアシスタント：テンセント公式ClawBotとOllama、またはアーカイブ済みのWeChatFerry。導入手順、アカウントのリスク、ハードウェア価格を解説します。',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**はい。OllamaとQwen3を使えば、クラウドLLM APIなしで自分のPC上でWeChatアシスタントを動かせます。**テンセント公式のClawBotプラグイン（1対1のみ）か、Windows用の旧来のWeChatFerry（アーカイブ済みでアカウントのリスクが高め）を使います。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMでWeChatボットを構築するには？',
        answer: 'まずテンセントのClawBotプラグインを試してください。WeChatFerryはアーカイブ済みで、アカウントのリスクが高めです。WeChatFerryを使う場合：WeChatFerry（Windows専用）でWeChat PCクライアントにフックし、ローカルのHTTP API経由でOllamaに接続し、受信メッセージをQwen3モデルに転送します。Pythonに慣れている人であれば、セットアップは約30〜60分です。コードよりもハードウェアの選択の方が重要です——軽量なアシスタントには安価なN150ボックスで十分ですが、常時稼働のローカルAIサーバーを本気で目指すならRyzen級マシンの価値があります。',
        bullets: [
          'WeChatFerry：Windows版WeChatにフックするライブラリです。リポジトリはアーカイブ済み（最終更新2026年7月10日）で、GitHubの最新リリースはWeChatクライアント3.9.12.51に対応します',
          'Ollama：ローカルLLMバックエンド（中国語にはQwen3 8Bが推奨される出発点）',
          'Pythonブリッジ：メッセージのルーティング、トリガーキーワード、応答フォーマットを処理',
          '会話メモリ：連絡先ごとに直近のメッセージ履歴を保存し、複数ターンの会話を可能にする',
          'プライバシーの範囲：メッセージ内容はクラウドLLMプロバイダーに送信されない——ただしWeChat自体はTencentのインフラ上で動作し続けており、この構成はそれを変えるものではない',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: 'まずテンセントのClawBotプラグインを試してください。WeChatFerryはアーカイブ済みで、アカウントのリスクが高めです。WeChatFerryとOllamaでWindows上にWeChatパーソナルアシスタントを構築——LLMはローカルで動作し、メッセージ内容がクラウドAI APIに届くことはありません。' },
      { type: 'plain-terms', text: 'このガイドでは、WeChatをローカルAIモデルに接続し、メッセージへの自動返信、質問への回答、WeChatアプリ内でのパーソナルアシスタントとしての動作を可能にする方法を、企業のクラウドサーバーではなく自分自身のコンピューター上で動くモデルを使って解説します。' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro（推奨ローカルAIサーバー）', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '1,039米ドル（32GB＋1TB）' },
      { productName: 'GMKtec G3 Plus（予算重視オプション）', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '329.99米ドル（16GB）' },
    ],
    sections: {
      disclosure: {
        heading: '開示事項',
        body: 'このページに掲載されているのは製品リンクであり、アフィリエイトリンクではありません——PromptQuorumはどのアフィリエイトプログラムにも登録しておらず、このページのリンクにアフィリエイトタグは付与されていません。クリックや購入から得る手数料はありません。メーカー公式ストアや大手販売店へのリンクは、それが実際の購入チャネルだからであり、有料の提携によるものではありません。WeChatFerry、Ollama、Qwenはいずれも無料のオープンソースソフトウェアであり、このページに有料掲載は一切ありません。以下の内容は、この具体的な構成についてPromptQuorumが実機で検証した結果ではありません——ハードウェア性能の数値は未検証の大まかな推定であり、PromptQuorumが測定したものではありません。',
      },
      tldr: {
        isTldr: true,
        items: [
          'ローカルモデルで使える方法は2つです。OpenClawとOllamaを使うテンセント公式のClawBotプラグイン（1対1チャット）か、Windows上のWeChatFerry＋Ollama＋Qwen3（リポジトリはアーカイブ済み）です',
          '実際の用途に合わせてハードウェアを選びます。軽量なQwen3 4BアシスタントならN150ミニPC（GMKtec G3 Plus、16GB構成で329.99米ドル、2026年12月19日確認）で十分です',
          '単純なボットを超えて常時稼働のローカルAIサーバーを目指すなら、Minisforum UM890 Pro（32GB＋1TB構成で1,039米ドル、2026年12月19日確認）がより良い投資です。価格は約3倍ですが、拡張性のクラスが異なります',
          '中国語の品質にはQwen3 8Bが推奨される出発点。Pythonに慣れた人であればセットアップは約30〜60分',
          '実在するリスク：WeChatの利用規約は自動化ボットを禁止しており、これは個人的な生産性向上のための用途であって、大量送信ツールではない',
          '正確に言えばプライバシー面での利点：メッセージ内容はクラウドLLM APIに送られない——ただしWeChat自体はTencentのインフラ上で動作し続ける',
        ],
      },
      buyIfSkipIf: {
        heading: '買うべきか／見送るべきか——自分に合ったハードウェアの選び方',
        body: '何かを購入する前に、実際の目的をハードウェアのティアに当てはめてください——これはPythonコードよりもこのページで最も重要な判断です。',
        items: [
          '**次の場合は安価なN150ミニPC（GMKtec G3 PlusまたはBeelink EQ14）を：** WeChatアシスタントが唯一の本格的なローカルAI用途で、Qwen3 4Bモデルで十分、24時間稼働時の低消費電力が速度より重要な場合。',
          '**次の場合はRyzen級マシン（Minisforum UM890 Pro）を：** Qwen3 8Bや14Bを快適に応答させたい、後でRAGやドキュメント検索など他のローカルサービスを追加したい、あるいは買い直しではなく本当の余裕が欲しい場合。',
          '**次の場合はこのプロジェクト自体を見送る：** macOS/Linuxでネイティブに動かす必要がある（WeChatFerryはWindows専用）、非公式インテグレーションのアカウントリスクを受け入れられない、または個人利用を超えるメッセージ量が必要な場合。',
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerryは開発が止まっています。[GitHubリポジトリ](https://github.com/lich0821/WeChatFerry)はアーカイブ（読み取り専用）で、最終更新は2026年7月10日と3か月以上前です。2025年10月には、WeChat 3.9.12が「バージョンが古い」としてログインできないという[利用者の報告](https://github.com/Hello-Mr-Crab/pywechat/issues/112)もあります。構築や機器購入の前に動作を確認してください。' },
        ],
      },
      overview: {
        heading: 'このガイドで構築するもの',
        body: 'このガイドでは、WeChat内にパーソナルAIアシスタントを構築する手順を、ステップごとに解説します：\n\n1. WeChatメッセージをリアルタイムで監視\n2. 受信メッセージをローカルのOllamaモデルに転送\n3. ハードウェアに応じて約3〜15秒でAI生成の返信を返す\n4. 複数ターンにわたる会話コンテキストを維持\n5. すべてのメッセージに反応しないよう、トリガーキーワード（例：「@ai」）でのみ応答——特にグループチャットで重要\n\nこの構成はWindows PCまたはWindows仮想マシン上で動作します——WeChatFerryはWindows版WeChatクライアントに特化してフックするため、macOSはネイティブ非対応です。ローカルLLMはOllama経由で動作し、クラウドAPIキーは不要です。スタック自体（WeChatFerry、Ollama、Qwen）は無料でオープンソースであり、実質的なコストはコンピューター本体のみです。\n\nこれらの速度は実測していない推定値です。長い返信はCPUでは1分以上かかることがあります。',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: 'WeChatボットのアーキテクチャ：WeChatメッセージがWeChatFerry（Windows DLLインジェクション）をトリガーし、Pythonブリッジ経由でQwen3:8bを実行するOllamaにルーティングされ、ハードウェアに応じて約3〜15秒で応答を返す——全段階がローカルで完結し、クラウドAPI呼び出しは発生しない。これらの速度は実測していない推定値です。長い返信はCPUでは1分以上かかることがあります。',
      },
      officialRoute: {
        heading: '公式ルート：WeChat ClawBotとローカルモデル',
        body: '**テンセントは2026年3月22日、個人向けWeChat用の公式ClawBotプラグインを公開しました**（[IT之家の記事、中国語](https://www.ithome.com/0/931/431.htm)）。[openclaw-weixinプラグイン](https://github.com/Tencent/openclaw-weixin)がWeChatをOpenClawに接続し、OpenClawは自分のPCで[Ollama](https://docs.ollama.com/integrations/openclaw)が提供するモデルを利用できるため、クラウドLLM APIは不要です。展開は段階的で、公開時点ではiOSのWeChat 8.0.70以降が必要でした。最新のNode.jsとOpenClawが必要で、対応バージョンはプラグインのREADMEに記載されています。コマンドは次のとおりです。',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**1対1チャットのみ：**[OpenClawのWeChatページ](https://docs.openclaw.ai/channels/wechat)（英語）が案内しているのはダイレクトチャットで、グループチャットは含まれません。',
          '**送信できる相手を制限する：**同ページは、プラグイン2.4.8がOpenClawのペアリングアダプターを登録しないため、ペアリングコマンドではDMの送信者を制御できないと警告しています。使用するバージョンで確認し、別アカウントからテストしてください。最新リリースは2.4.10です。OpenClawの警告は2.4.8を対象としているため、お使いのバージョンで確認してください。',
          '**メモリ：**[OllamaはOpenClawでローカルモデルを使う場合、64kトークン以上のコンテキストを推奨](https://docs.ollama.com/integrations/openclaw)しています。通常のチャットよりはるかに多くのメモリが必要です。16GBのPCに頼る前に確認してください。',
          '**OllamaのURL：**`/v1`を付けないネイティブのアドレスを使います。[OpenClawによると](https://docs.openclaw.ai/providers/ollama)、OpenAI互換パスではツール呼び出しが壊れます。',
          '**別の選択肢：**[CowAgent](https://docs.cowagent.ai/ja/channels/weixin)も公式のWeChatチャネル（WeChat 8.0.69以降、1対1）を使います。自発的な送信は最後のメッセージから24時間以内に限られ、ローカルのOllamaモデルに対応します。',
        ],
        callouts: [
          { type: 'warning', text: '公式チャネルでも制限されない保証はなく、メッセージはテンセントのサーバーを経由します。[PANewsによるClawBot規約の要約（中国語）](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a)によると、テンセントはメッセージ経路を提供し、安全審査を行い、IPアドレス・端末・操作を記録し、サービスを制限または終了できます。' },
        ],
      },
      hardwareTiers: {
        heading: '実際にどれだけのハードウェアが必要か',
        body: '**WeChatボットを動かすだけなら高価なAIマシンは不要です。** 「ローカルAI」という言葉から連想される最大級のマシンではなく、実際に使いたいモデルサイズと同時実行サービス数に基づいて購入してください。',
        columns: ['ティア', 'RAM', '対応モデル', '最適な用途'],
        rows: [
          { ティア: '予算重視', RAM: '16GB', '対応モデル': 'Qwen3 4B', '最適な用途': 'コンセプトの試用、低頻度の個人利用、シンプルな中国語応答' },
          { ティア: '推奨', RAM: '32GB', '対応モデル': 'Qwen3 8B', '最適な用途': 'ほとんどの本格的なアシスタント導入——長めの会話履歴、24時間稼働、より応答性の高い返信' },
          { ティア: '本格的なローカルAI', RAM: '64GB以上', '対応モデル': 'Qwen3 14B以上', '最適な用途': '複数同時ユーザー、RAG、ドキュメント検索、エージェントワークフロー、追加のローカルAIサービス' },
        ],
        items: [
          '予算重視構成（16GB RAM、任意の現行CPU）は、低頻度・小規模なアシスタントには実際に十分です——この用途にオーバースペックな投資は不要です。',
          '推奨ティア（32GB、Ryzen級CPU）は、本格的なパーソナルアシスタントを構築したいほとんどの人にとって適切な落としどころです——WeChatブリッジとOllama自体と並行してQwen3 8Bが快適に動作します。',
          '本格ティアは、WeChatボットが数あるインターフェースの一つに過ぎない汎用ローカルAIサーバーが実際の目標である読者向けです——RAG、ドキュメント検索、複数サービスにはボット自体ではなく追加の余裕が必要です。',
        ],
      },
      hardwareRecommendation: {
        heading: 'ハードウェアの推奨：Minisforum UM890 Pro',
        body: '**Minisforum UM890 Proは、このプロジェクトが小さな実験を超えて発展する場合に特に適しています。** AMD Ryzen 9 8945HS（8コア/16スレッド）にRadeon 780Mグラフィックス、最大96GBに対応するDDR5 SO-DIMMスロット2基、PCIe 4.0 M.2 SSDスロット2基、デュアル2.5GbEネットワークを組み合わせています。2026年8月時点で、Amazon.co.jpでは32GB/2TB構成が約17万8千円で確認できました（価格は変動するため購入前に必ず確認してください）——32GB/1TBなどのより標準的な構成ではおおよそ15万〜18万円台が目安です。Minisforum公式ストアとAmazon.co.jpの両方で取り扱いがあります。2026年12月19日時点の[Minisforum米国ストア](https://store.minisforum.com/products/minisforum-um890pro-mini-pc)の価格は、ベアボーンが479米ドル、32GB＋1TB構成が1,039米ドルです（日本での価格は購入前に確認してください）。',
        items: [
          '**選ぶ理由は純粋なCPU速度ではなく、RAMの余裕です。** ローカルAIサーバーには、OS、Ollama、モデル本体、会話履歴、そして後で追加する場合はエンベディングやデータベース用のメモリが必要です。96GBという上限は本当の成長余地を与えてくれます——予算重視のN150ボックスははるかに低い上限で頭打ちになります。',
          '**2つのSSDスロット**により、一方をOSとアプリケーション用に、もう一方をモデルとデータ用に割り当てられます——複数のローカルAIサービスを動かすようになると重要になります。',
          '**デュアル2.5GbE**はシンプルなWeChatボットには不要ですが、後にこのマシンがネットワーク上のより広範なローカルサーバーになる場合には本当に役立ちます。',
          '**正直な欠点：** Qwen3 4Bや軽量な8B利用のためだけならここまでのマシンは不要です。「安価なWeChatボットが欲しいだけ」が目的のすべてなら、これはオーバースペックです——下記の予算オプションを参照してください。「WeChatから始めて成長できる常時稼働のローカルAIサーバーが欲しい」が目的なら、UM890 Proの方が正当化しやすい投資です。',
        ],
        affiliateLinks: [
          { label: 'Minisforum UM890 Proの価格を確認——公式ストア', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '479〜1,039米ドル' },
          { label: 'Minisforum UM890 Proの価格を確認——Amazon.co.jp', url: 'https://www.amazon.co.jp/MINISFORUM-8945HS%E3%80%81DDR5-5600MHz-SSD%E3%80%81Windows-%E3%80%814%E7%94%BB%E9%9D%A2%E5%87%BA%E5%8A%9B%E3%80%812-5Gbps-5-3%E3%80%81%E5%B0%8F%E5%9E%8B%E3%83%87%E3%82%B9%E3%82%AF%E3%83%88%E3%83%83%E3%83%97%E3%83%91%E3%82%BD%E3%82%B3%E3%83%B3/dp/B0D866QGTD', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: '予算重視の代替案：N150ミニPC',
        body: '**WeChatアシスタントが本当に唯一の本格的な用途であれば、N150ミニPCの方がはるかに安く、それでも十分に役目を果たします。** 現実的な選択肢は2つ：GMKtec G3 Plus（RAMは32GBまで交換可能なDDR4 SO-DIMMで、はんだ付けされたライバル製品に対する実質的な強みがあります）とBeelink EQ14（デュアル2.5GbEネットワークを備えるが、はんだ付けされた16GBが上限）です。2026年12月19日時点の米ドル価格は、G3 Plus（16GB／512GB）が[GMKtec](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150)の欧州ストアで329.99ユーロ、EQ14（16GB／500GB）が[Beelink公式ストア](https://www.bee-link.com/products/beelink-eq14-n150)で359米ドルです。どちらも同じIntel N150を使用しているため、この用途に関してはどちらか一方が明確に優れているわけではありません。日本国内での正確な販売価格は変動するため、購入前にAmazon.co.jpや価格.comで最新価格を確認してください。',
        items: [
          '価格が最優先、Qwen3 4Bモデルで本当に十分、非常に低い消費電力が欲しい、そしてこのボックスがHome Assistantなど他の軽量サービスも兼ねる場合はN150マシンを選んでください。',
          'ローカルAIが主目的、Qwen3 8B以上を快適に動かしたい、32GB以上のRAMが欲しい、あるいは同じボックスでRAGや複数のローカルAIサービスを動かす予定があるなら、代わりにUM890 Proを選んでください。',
          '完全な仕様比較は[GMKtec G3 Plusレビュー](/ja/smart-home/gmktec-g3-plus-local-ai-review)と[Beelink EQ14レビュー](/ja/smart-home/beelink-eq14-local-ai-review)を、他の選択肢は[ローカルAI向けベストミニPC総まとめ](/ja/smart-home/best-mini-pc-home-assistant-local-ai)を参照してください。',
        ],
      },
      requirements: {
        heading: '必要条件',
        body: '開始前に必要なハードウェアとソフトウェア：\n\n- **Windows 10/11**（WeChatFerryの必須要件——このアーキテクチャは根本的にWindowsベースです）\n- **WeChat PCクライアント**（WeChatFerryを使う場合のみ）——GitHubの最新リリース（v39.5.2）はWeChat 3.9.12.51に対応し、アーカイブ済みのため新しいバージョンには追従しません\n- **Python 3.10以上**\n- **Ollama** を同じマシンにインストール\n- **CPU上でQwen3 8Bを快適に動かすには16GB RAMを推奨**（8GBは、より小さな3Bモデル限定の絶対的な下限です）\n- **Qwen3 8Bのモデル重みには6〜8GBのディスク容量**が必要\n\n推奨の初期モデル：**Qwen3:8b**——中国語品質が高く、約5.2GB（Q4）のダウンロードサイズは8GBのVRAMに余裕を持って収まるか、16GBのシステムRAMでCPU上でも許容できる速度で動作します。このガイド全体の速度・サイズの数値は、2026年時点の典型的な量子化手法に基づく推定であり、PromptQuorumが実測したベンチマークではないものとして扱ってください。',
      },
      installation: {
        heading: 'ステップバイステップのインストール手順',
        numberedItems: [
          { title: 'Ollamaをインストールし、Qwen3 8Bを取得', whyItMatters: 'ollama.comからOllamaをダウンロードし、`ollama pull qwen3:8b`を実行します。' },
          { title: 'WeChat PCにログイン', whyItMatters: 'Windows版WeChatを開き、QRコードをスキャンしてログインします。バックグラウンドでログインし続けた状態を維持してください。' },
          { title: 'WeChatFerryをインストール', whyItMatters: 'バージョンを固定してインストールします：`pip install wcferry==39.5.2.0`。WeChat PC 3.9.12.51と組み合わせて使います。PyPIにはより新しい39.6.0.0もありますが、対応するGitHubリリースはありません。DLL内のバージョン文字列から、WeChat 3.9.12.56向けと推測されます。バージョンを指定しないと、pipはこちらをインストールします。' },
          { title: 'Pythonメッセージハンドラーを作成', whyItMatters: 'WeChatFerryクライアント、OllamaのHTTP APIコール、トリガーキーワードのチェックを含むメッセージルーティングロジックを備えた`wechat_bot.py`を作成します。' },
          { title: '自分宛のメッセージでテスト', whyItMatters: '「@ai」で始まるWeChatメッセージを自分自身に送信し、CPU上で約10〜15秒以内にボットが応答することを確認します。これらの速度は実測していない推定値です。長い返信はCPUでは1分以上かかることがあります。' },
          { title: '会話履歴を追加', whyItMatters: '連絡先ごとに直近10〜20件のメッセージを保存し、複数ターンの会話コンテキストを可能にします。' },
          { title: 'バックグラウンドサービスとして実行', whyItMatters: 'NSSM（Non-Sucking Service Manager）を使ってPythonスクリプトをWindowsサービスとして自動起動させ、再起動後もボットが動作し続けるようにします。' },
        ],
      },
      codeExample: {
        heading: '中核となるPythonコード',
        body: 'この最小限の動作するボットコードは、WeChatFerryでメッセージを受信し、OllamaのHTTP APIで応答を生成します。すべてのメッセージに応答しないよう、シンプルな複数ターンのメモリとトリガーキーワードを備えています：\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # おおよそ直近10ターン分を保持\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nこれは意図的に最小限の例です。本番品質のアシスタントには、メッセージフィルタリング、エラーハンドリング、レート制限、タイムアウト、ログ記録、グループチャット制御、モデルのフォールバック、クラッシュ時の自動再起動を追加すべきです。',
        callouts: [
          { type: 'warning', text: '許可するのは自分のIDだけにしてください。スクリプト、ファイル、スマートホーム操作を接続する前に、ボットにメッセージを送れる相手を制限してください。ボットに到達できる人は誰でもそれらの操作を実行できます。' },
        ],
      },
      modelChoice: {
        heading: 'どのQwenモデルを使うべきか',
        body: '中国語のWeChat会話には、Qwenファミリーが自然な出発点です。モデル選びは応答品質と速度に大きく影響します——以下の数値は典型的なハードウェアと量子化に基づく推定であり、PromptQuorumが実機で測定したベンチマークではありません。これらの速度は実測していない推定値です。長い返信はCPUでは1分以上かかることがあります。',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: '中国語WeChat応答のモデル別推定CPU速度：Qwen3:4bは最も軽量で、Qwen3:8bは品質と速度のバランスで約3〜5トークン/秒、Llama3.1:8bは同程度の速度だが中国語対応は弱く、Qwen3:14bはCPU上で約1〜2トークン/秒ながら最高品質。これらの速度は実測していない推定値です。長い返信はCPUでは1分以上かかることがあります。',
        columns: ['モデル', '概算サイズ（Q4）', '中国語品質', '速度（CPU）', '速度（8GB VRAM）'],
        rows: [
          { モデル: 'Qwen3:4b', '概算サイズ（Q4）': '約2.5GB', '中国語品質': 'デバイスにより異なる', '速度（CPU）': 'デバイスにより異なる', '速度（8GB VRAM）': 'デバイスにより異なる' },
          { モデル: 'Qwen3:8b', '概算サイズ（Q4）': '約5.2GB', '中国語品質': '優秀——最良の出発点', '速度（CPU）': '3〜5トークン/秒', '速度（8GB VRAM）': '30〜45トークン/秒' },
          { モデル: 'Qwen3:14b', '概算サイズ（Q4）': '約9GB', '中国語品質': '最良', '速度（CPU）': '1〜2トークン/秒', '速度（8GB VRAM）': '15〜20トークン/秒' },
          { モデル: 'Llama3.1:8b', '概算サイズ（Q4）': '約4.9GB', '中国語品質': '普通', '速度（CPU）': '3〜5トークン/秒', '速度（8GB VRAM）': '30〜45トークン/秒' },
        ],
        items: [
          '**ほとんどのユーザーにとってQwen3:8bが合理的な最初のモデルです**——中国語での会話、要約、リライト、質問応答、シンプルな個人生産性向上の自動化には十分な能力があります。',
          '**ファイルが「メモリに収まる」という理由だけでモデルを選ばないでください——収まることは速いことを意味しません。** 会話型アシスタントでは応答レイテンシが重要です。技術的には読み込めても20秒以上かかるモデルは、チャットアプリでは壊れているように感じられます。',
          'CPUのみのハードウェア（N150ボックス）では、8B以上のモデルは上記の数値よりも明らかに遅い生成速度になると想定してください——これはまさにMinisforum UM890 Proが埋めてくれるギャップです。',
        ],
      },
      whatElse: {
        heading: 'サーバーで他に何ができるか',
        body: '**ここでMinisforum UM890 Pro（あるいは任意のRyzen級マシン）が単なるWeChatボット以上に興味深いものになります。** 常時稼働のローカルAIマシンを手に入れれば、WeChatアシスタントはチャット以上のもののインターフェースになれます。',
        items: [
          '**ローカルRAG：**自分自身のドキュメントについて、ネットワークの外に出すことなく質問できます。',
          '**個人用ナレッジベース：**同じWeChatインターフェースからメモ、PDF、保存済み情報を検索します。',
          '**自動化：**WeChatメッセージからスクリプトやローカルサービスをトリガーします。',
          '**Home Assistant：**スマートホームにコマンドを送信します——[OllamaをHome Assistantに接続する](/ja/smart-home/home-assistant-ollama-integration)を参照してください。',
          '**スケジュールされたタスク：**日次のサマリーやレポートを生成します。',
          'これにより、プロジェクトは「WeChatボット」から、WeChatをインターフェースの一つとする private なローカルAIサーバーへと再定義されます——次のステップは[MCPを使ったローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp)を参照してください。',
        ],
      },
      privacy: {
        heading: 'プライバシー：実際にローカルなのは何か',
        body: '**この区別は重要であり、誇張されがちです。** Ollama、Qwenモデル、プロンプト処理、モデル推論、会話履歴、そして追加した場合のRAGデータベースは、すべて自分自身のマシン上で完結して動作できます。変わらないのは、WeChat自体が引き続きTencentのインフラ上で動作しているという事実であり、この構成によってWeChatがプライベートなメッセージングプラットフォームになるわけではありません。',
        items: [
          '正確で擁護可能な主張：**ローカルLLM推論とは、アシスタントに送信する内容がサードパーティのクラウドLLMプロバイダーに処理のため転送されないことを意味します。**これは実在する、具体的なプライバシー上の利点です。',
          'この構成が裏付けないもの：WeChatでのコミュニケーション全般がプライベートであること、あるいはTencentが自社プラットフォーム経由でメッセージのメタデータや内容を確認できないこと——これはこのプロジェクトが変えることのない別の問題です。',
        ],
      },
      limitations: {
        heading: '制限事項とリスク',
        body: '**WeChatの利用規約は、自動化ボット、スクレイパー、サードパーティクライアントを禁止しています。** WeChatFerryは非公式なインテグレーションであり、公式のWeChatボットAPIではありません——WeChatの自動化検知システムに検出された場合、アカウントの制限や停止のリスクがあります。これは低頻度の個人的な生産性向上目的にのみ使用してください。スパム、大量送信、自動化された広告、望まれない勧誘には使用しないでください。',
        items: [
          '**Windows専用：** WeChatFerryはWindowsのDLLインジェクションを使ってWeChatプロセスにフックします。macOSやLinuxではネイティブに動作しません。VM（Parallels、VMware Fusion）でWindowsを動かすことは可能な回避策ですが、複雑さが増します。',
          '**WeChatクライアントのバージョン依存性：**WeChatFerryは特定のWeChat PCクライアントでのみ動作します（GitHubの最新リリースv39.5.2は3.9.12.51）。リポジトリはアーカイブ済みのため、新しいクライアントへの対応は期待できません。',
          '**規約の内容：**[中国本土アカウント向けのWeixinソフトウェア使用許諾](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN)は、テンセントが許可していないソフトウェアやプラグインによるログイン・自動化を禁じ（8.2.1.6）、警告、機能制限、アカウント停止を認めています（8.5.1）。国際アカウント向けの[WeChat利用規定](https://www.wechat.com/ja/acceptable_use_policy.html)も、自動化ボットと無許可の第三者ソフトウェアを禁じています。',
          '**レイテンシ：**8BモデルでのCPUのみの推論は1回の応答に約5〜15秒かかり、チャットとしては遅く感じられることがあります。8GBクラスのGPUやRyzenのiGPUはこれを大幅に短縮します。これらの速度は実測していない推定値です。長い返信はCPUでは1分以上かかることがあります。',
          '**アカウントリスクは理論上のものではなく実在します。**メッセージ量を低く個人的な範囲に抑え、非公式な自動化を使用することである程度のリスクを受け入れていることを理解してください——これは公式に承認されたインテグレーションではありません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: '公式ClawBot公開の記事（中国語）。' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'MITライセンスのテンセント製プラグイン、要件と導入コマンド。' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'ダイレクトチャット限定とアクセス制御の注意（英語）。' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Ollamaでの設定と推奨コンテキスト（英語）。' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'OllamaのネイティブURLとツール呼び出し（英語）。' },
          { url: 'https://docs.cowagent.ai/ja/channels/weixin', title: 'CowAgent docs: WeChat', description: 'WeChatチャネル、24時間の制限、対応クライアント。' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'ClawBot規約の二次的な要約（中国語）。' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: '中国本土アカウント向けの使用許諾（中国語）。' },
          { url: 'https://www.wechat.com/ja/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: '国際アカウント向けのボット・第三者ソフトに関する規定。' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'リポジトリの状態（アーカイブ済み）。' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'GitHubの最新リリースと対応WeChatバージョン。' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Pythonパッケージと最新版。' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: '旧クライアントでログインできないという利用者の報告。' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: '米国価格（2026年12月19日確認）。' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: '欧州価格（2026年12月19日確認）。' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'G3 Plusの欧州価格（2026年12月19日確認）。' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'EQ14の米国価格（2026年12月19日確認）。' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Qwen3のダウンロードサイズ。' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: 'このWeChatボットはMacでも動きますか？', a: 'ネイティブには動きません。WeChatFerryはWindowsを必要とし、DLLインジェクションを介してWindows版WeChat PCクライアントにフックします。macOSユーザーは仮想マシン（ParallelsやVMware Fusion）でWindowsを動かすことでこの構成を利用できますが、複雑さが増します。公式のClawBotルートはOpenClaw経由で、macOSやLinuxにもインストールできます。' },
            { q: 'ボットを使うとWeChatアカウントが停止されますか？', a: 'WeChatの利用規約は自動化ボットを禁止しています。自動化ツールの使用が検出されたアカウントは、一時停止または永久停止のリスクがあります。低頻度の個人的な生産性向上目的にのみ使用してください——アカウントリスクは実在し、これは公式に承認されたインテグレーションではありません。中国本土アカウント向けの使用許諾では、無許可ソフトウェアに対して警告、機能制限、停止が認められています。' },
            { q: '中国語のWeChatメッセージに最適なOllamaモデルは？', a: 'ほとんどのユーザーにとって、Qwen3 8Bが品質と速度の最良のバランスです——中国語の理解力が高く、約5.2GB（Q4）のモデルは8GBのVRAMに収まるか、16GBのCPU RAMで許容できる速度で動作します。' },
            { q: 'ボットはグループチャットに対応できますか？', a: 'はい。WeChatFerryはルームIDとともにグループメッセージを公開します。`msg.roomid`でボットが応答すべきグループをフィルタリングし、すべてのグループメッセージに反応しないよう「@ai」などの明示的なトリガーキーワードを設定してください。公式のClawBotプラグインが案内しているのは1対1チャットのみです。' },
            { q: 'このプロジェクトに実際に必要なハードウェアは？', a: '軽量なQwen3 4Bアシスタントであれば、16GB RAMを備えた現行のWindows PCで十分です——GMKtec G3 Plusのような安価なN150ミニPCがこれをカバーします。Qwen3 8Bを快適に応答させ、24時間常時稼働させるには、32GB RAMとRyzen級CPUがより良い投資です——このティアで推奨するのはMinisforum UM890 Pro（32GB＋1TB構成で1,039米ドル、2026年12月19日確認）です。' },
            { q: 'Minisforum UM890 ProはWeChatボットにはオーバースペックですか？', a: 'Qwen3 4BによるシンプルなWeChatボットには、その通りオーバースペックです——安価なN150ボックスで十分で、価格もおよそ3分の1です。32〜96GBのRAM、複数のモデル、RAG、そしてボットと並行する他のサービスを備えた汎用ローカルAIサーバーとしては、UM890 Proの方がはるかに正当化しやすくなります。' },
            { q: 'ローカルLLM推論を使えばWeChatはプライベートになりますか？', a: 'いいえ、この区別は重要です。ローカル推論とは、メッセージ内容がサードパーティのクラウドLLMプロバイダーに処理のため送信されないことを意味します。それによってWeChat自体がプライベートな通信プラットフォームになるわけではありません——AIモデルがどこで動作していても、WeChatは引き続き自社のTencentインフラ上で動作します。' },
            { q: 'これは公式のWeChatインテグレーションですか？', a: 'いいえ。WeChatFerryは非公式な自動化・インテグレーション手法であり、公式のWeChatボットAPIではありません。慎重に使用し、メッセージ量を低く個人的な範囲に抑え、あらゆる非公式自動化に伴うアカウントリスクを理解した上で利用してください。テンセント公式の方法は、上で説明したClawBotプラグインです。' },
            { q: 'ローカルLLMでWeChatボットを構築するには？', a: 'まずテンセントのClawBotプラグインを試してください。WeChatFerryはアーカイブ済みで、アカウントのリスクが高めです。WeChatFerryを使う場合：WeChatFerry（Windows）でWeChat PCクライアントにフックし、ローカルのHTTP API経由でOllamaに接続し、メッセージをQwen3モデルに転送します。セットアップ時間はPythonの知識があれば約30〜60分です。' },
            { q: 'WeChatFerryを使わずにWeChatをローカルモデルに接続できますか？', a: 'はい、テンセントのClawBotプラグインがお使いのアカウントで利用できる場合は可能です。WeChatをOpenClawに接続し、OpenClawは自分のPCのOllamaでモデルを実行できます。対象は1対1チャットで、メッセージはテンセントのサーバーを経由します。' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'このWeChatボットはMacでも動きますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'ネイティブには動きません。WeChatFerryはWindowsを必要とし、DLLインジェクションを介してWindows版WeChat PCクライアントにフックします。macOSユーザーは仮想マシン（ParallelsやVMware Fusion）でWindowsを動かすことでこの構成を利用できますが、複雑さが増します。公式のClawBotルートはOpenClaw経由で、macOSやLinuxにもインストールできます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'ボットを使うとWeChatアカウントが停止されますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'WeChatの利用規約は自動化ボットを禁止しています。自動化ツールの使用が検出されたアカウントは、一時停止または永久停止のリスクがあります。低頻度の個人的な生産性向上目的にのみ使用してください——アカウントリスクは実在し、これは公式に承認されたインテグレーションではありません。中国本土アカウント向けの使用許諾では、無許可ソフトウェアに対して警告、機能制限、停止が認められています。',
            },
          },
          {
            '@type': 'Question',
            'name': '中国語のWeChatメッセージに最適なOllamaモデルは？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'ほとんどのユーザーにとって、Qwen3 8Bが品質と速度の最良のバランスです——中国語の理解力が高く、約5.2GB（Q4）のモデルは8GBのVRAMに収まるか、16GBのCPU RAMで許容できる速度で動作します。',
            },
          },
          {
            '@type': 'Question',
            'name': 'ボットはグループチャットに対応できますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。WeChatFerryはルームIDとともにグループメッセージを公開します。`msg.roomid`でボットが応答すべきグループをフィルタリングし、すべてのグループメッセージに反応しないよう「@ai」などの明示的なトリガーキーワードを設定してください。公式のClawBotプラグインが案内しているのは1対1チャットのみです。',
            },
          },
          {
            '@type': 'Question',
            'name': 'このプロジェクトに実際に必要なハードウェアは？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '軽量なQwen3 4Bアシスタントであれば、16GB RAMを備えた現行のWindows PCで十分です——GMKtec G3 Plusのような安価なN150ミニPCがこれをカバーします。Qwen3 8Bを快適に応答させ、24時間常時稼働させるには、32GB RAMとRyzen級CPUがより良い投資です——このティアで推奨するのはMinisforum UM890 Pro（32GB＋1TB構成で1,039米ドル、2026年12月19日確認）です。',
            },
          },
          {
            '@type': 'Question',
            'name': 'Minisforum UM890 ProはWeChatボットにはオーバースペックですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Qwen3 4BによるシンプルなWeChatボットには、その通りオーバースペックです——安価なN150ボックスで十分で、価格もおよそ3分の1です。32〜96GBのRAM、複数のモデル、RAG、そしてボットと並行する他のサービスを備えた汎用ローカルAIサーバーとしては、UM890 Proの方がはるかに正当化しやすくなります。',
            },
          },
          {
            '@type': 'Question',
            'name': 'ローカルLLM推論を使えばWeChatはプライベートになりますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ、この区別は重要です。ローカル推論とは、メッセージ内容がサードパーティのクラウドLLMプロバイダーに処理のため送信されないことを意味します。それによってWeChat自体がプライベートな通信プラットフォームになるわけではありません——AIモデルがどこで動作していても、WeChatは引き続き自社のTencentインフラ上で動作します。',
            },
          },
          {
            '@type': 'Question',
            'name': 'これは公式のWeChatインテグレーションですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ。WeChatFerryは非公式な自動化・インテグレーション手法であり、公式のWeChatボットAPIではありません。慎重に使用し、メッセージ量を低く個人的な範囲に抑え、あらゆる非公式自動化に伴うアカウントリスクを理解した上で利用してください。テンセント公式の方法は、上で説明したClawBotプラグインです。',
            },
          },
          {
            '@type': 'Question',
            'name': 'ローカルLLMでWeChatボットを構築するには？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'まずテンセントのClawBotプラグインを試してください。WeChatFerryはアーカイブ済みで、アカウントのリスクが高めです。WeChatFerryを使う場合：WeChatFerry（Windows）でWeChat PCクライアントにフックし、ローカルのHTTP API経由でOllamaに接続し、メッセージをQwen3モデルに転送します。セットアップ時間はPythonの知識があれば約30〜60分です。',
            },
          },
          {
            '@type': 'Question',
            'name': 'WeChatFerryを使わずにWeChatをローカルモデルに接続できますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい、テンセントのClawBotプラグインがお使いのアカウントで利用できる場合は可能です。WeChatをOpenClawに接続し、OpenClawは自分のPCのOllamaでモデルを実行できます。対象は1対1チャットで、メッセージはテンセントのサーバーを経由します。',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'ja',
      name: 'ローカルLLMでWeChatボットを構築する',
      step: [
        { '@type': 'HowToStep', name: 'Ollamaをインストールし、Qwen3 8Bを取得', text: 'Ollamaをダウンロードして実行：ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'WeChat PCにログイン', text: 'Windows版WeChatを開き、ログイン状態を維持' },
        { '@type': 'HowToStep', name: 'WeChatFerryをインストール', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Pythonメッセージハンドラーを作成', text: 'トリガーキーワードと会話履歴を備えたWeChatメッセージをOllama APIにルーティングするボットコードを作成' },
        { '@type': 'HowToStep', name: 'テストしてサービスとして実行', text: '自分宛のメッセージでテストし、NSSM経由でWindowsバックグラウンドサービスとして実行' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'ローカルLLMでWeChatボットを構築：プライベートAIパーソナルアシスタント（2026）', description: 'ローカルLLMでWeChatアシスタント：テンセント公式ClawBotとOllama、またはアーカイブ済みのWeChatFerry。導入手順、アカウントのリスク、ハードウェア価格を解説します。', url: 'https://www.promptquorum.com/ja/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'ja', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[WeChatローカルLLM統合ガイド——3つの統合パターン](/ja/power-local-llm/wechat-local-llm-integration-2026) — 開発者向けのWebhook、WeChatFerry、ミニPCサーバーパターン',
        '[MCPによるローカルAIエージェント2026](/ja/power-local-llm/local-ai-agents-with-mcp) — WeChatを超えてツール呼び出しと自動化でローカルLLMを拡張',
        '[GMKtec G3 Plusレビュー](/ja/smart-home/gmktec-g3-plus-local-ai-review) — 予算重視のハードウェア選択肢、完全な仕様一覧',
        '[Minisforum UM890 Proレビュー](/ja/smart-home/minisforum-um890-pro-local-ai-review) — 推奨ハードウェア選択肢、完全な仕様一覧',
        '[常時稼働Ollamaサーバー向けベストミニPC](/ja/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 24時間WeChatボットサーバー向けハードウェア選択肢',
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-zh.webp',
    title: '用本地LLM打造微信机器人：2026年私人AI助手构建指南',
    seoTitle: '本地LLM微信机器人：2026年个人助手搭建指南',
    metaDescription: '用本地LLM搭建微信助手：腾讯官方ClawBot插件配合Ollama，或已归档的WeChatFerry。包含配置步骤、账号风险、服务条款要点与最新硬件价格参考。',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**可以。用Ollama和Qwen3，能在自己的电脑上运行微信助手，无需云端LLM API。**可选腾讯官方ClawBot插件（仅私聊），或Windows上较早的WeChatFerry（已归档，账号风险更高）。',
    quickAnswerTop: {
      zh: {
        question: '如何用本地LLM搭建微信机器人？',
        answer: '建议先试腾讯的ClawBot插件；WeChatFerry已归档，账号风险更高。如走WeChatFerry路线：使用WeChatFerry（仅支持Windows）挂接微信PC客户端，通过本地HTTP API连接Ollama，并将收到的消息转发给Qwen3模型。对熟悉Python的人来说，整个搭建过程大约需要30–60分钟。硬件选择比代码本身更重要——预算款N150主机足以支撑一个轻量助手；如果你想要一台真正常驻运行的本地AI服务器，Ryzen级主机则更值得投入。',
        bullets: [
          'WeChatFerry：Windows下挂接微信的开源库——仓库已归档（最后更新2026年7月10日），GitHub最新发行版对应微信客户端3.9.12.51',
          'Ollama：本地LLM后端（中文场景推荐从Qwen3 8B开始）',
          'Python桥接程序：负责消息路由、触发关键词和回复格式化',
          '对话记忆：为每个联系人保存近期消息记录，实现多轮对话',
          '隐私范围：消息内容不会发送给云端LLM提供商——但微信本身仍运行在腾讯的基础设施上，这套方案并不会改变这一点',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: '建议先试腾讯的ClawBot插件；WeChatFerry已归档，账号风险更高。用WeChatFerry和Ollama在Windows上搭建微信个人助手——LLM完全本地运行，消息内容不会流向任何云端AI API。' },
      { type: 'plain-terms', text: '本指南介绍如何将微信连接到本地AI模型，实现自动回复消息、回答问题，并在微信应用内充当个人助手——使用运行在你自己电脑上的模型，而不是某家公司的云服务器。' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro（推荐的本地AI服务器）', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '裸机$479 / 32GB+1TB $1,039' },
      { productName: 'GMKtec G3 Plus（预算之选）', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '$329.99（16GB）' },
    ],
    sections: {
      disclosure: {
        heading: '披露声明',
        body: '本页包含的是产品链接，而非联盟营销链接——PromptQuorum未加入任何联盟营销计划，本页链接不带任何联盟标签，不会从点击或购买中获得任何佣金。我们链接到厂商官方商店和主流零售商，是因为它们是这类硬件的实际购买渠道，而非任何付费合作关系。WeChatFerry、Ollama和Qwen均为免费开源软件——本页没有任何付费推广内容。以下内容并非PromptQuorum对这套具体方案进行实机测试的结果——硬件性能数据是未经核实的粗略估算，并非PromptQuorum实测所得。',
      },
      tldr: {
        isTldr: true,
        items: [
          '本地模型有两条可行路线：腾讯官方ClawBot插件配合OpenClaw和Ollama（仅私聊），或Windows上的WeChatFerry + Ollama + Qwen3（其仓库现已归档）',
          '按实际需求购买硬件：一台预算款N150主机（GMKtec G3 Plus，16GB版$329.99，2026年12月19日核对）足以支撑一个轻量的Qwen3 4B助手',
          '如果目标是一台能超越简单机器人的常驻本地AI服务器，Minisforum UM890 Pro（32GB+1TB配置$1,039，2026年12月19日核对）是更值得的投入——价格约为前者的3倍，但拓展空间完全不是一个量级',
          '中文质量方面推荐从Qwen3 8B开始；对熟悉Python的人来说搭建大约需要30–60分钟',
          '真实存在的风险：微信服务条款禁止自动化机器人——这属于个人生产力工具的范畴，不是群发工具',
          '关于隐私的准确表述：消息内容不会发往云端LLM API——但微信本身依然运行在腾讯的基础设施之上',
        ],
      },
      buyIfSkipIf: {
        heading: '该买什么／该跳过什么——找到适合你的硬件路线',
        body: '在购买任何设备之前，先把你的实际目标对应到某个硬件档位——这是本页最重要的决定，比Python代码更重要。',
        items: [
          '**以下情况选购预算款N150迷你主机（GMKtec G3 Plus或Beelink EQ14）：** 微信助手是你唯一认真对待的本地AI任务，Qwen3 4B模型对你来说已经够用，且24小时运行时的低功耗比速度更重要。',
          '**以下情况选购Ryzen级主机（Minisforum UM890 Pro）：** 你希望Qwen3 8B或14B运行得更流畅，计划后续加入RAG、文档检索或其他本地服务，或者你想要真正的余量而不是买了一台又买一台。',
          '**以下情况直接跳过这个项目：** 你必须原生在macOS/Linux上运行（WeChatFerry仅支持Windows）、你无法接受非官方集成带来的账号风险，或你的消息量已经超出个人使用规模。',
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerry已停止维护：其[GitHub仓库](https://github.com/lich0821/WeChatFerry)已归档（只读），最后更新是2026年7月10日，已超过三个月。2025年10月有[用户反馈](https://github.com/Hello-Mr-Crab/pywechat/issues/112)称微信3.9.12因版本过低无法登录。动手搭建或购买硬件前请先实测。' },
        ],
      },
      overview: {
        heading: '这份指南要构建什么',
        body: '本指南将逐步介绍如何在微信内搭建一个个人AI助手，它能够：\n\n1. 实时监控你的微信消息\n2. 将收到的消息转发给本地Ollama模型\n3. 根据硬件不同，在大约3–15秒内返回AI生成的回复\n4. 在多轮对话中保持上下文\n5. 只在触发关键词（如"@ai"）出现时才回复，避免对每条消息都做出响应——这在群聊中尤为重要\n\n该方案运行在Windows电脑或Windows虚拟机上——WeChatFerry专门挂接Windows版微信客户端，因此macOS没有原生支持。本地LLM通过Ollama运行，不需要任何云端API密钥；整个技术栈（WeChatFerry、Ollama、Qwen）都是免费开源的，真正的成本只有这台电脑本身。\n\n这些速度是未经实测的估算；较长的回复在CPU上可能需要一分钟甚至更久。',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: '微信机器人架构：一条微信消息触发WeChatFerry（Windows DLL注入），通过Python桥接程序路由到运行Qwen3:8b的Ollama，根据硬件不同在大约3–15秒内返回回复——每个环节都在本地完成，没有任何云端API调用。这些速度是未经实测的估算；较长的回复在CPU上可能需要一分钟甚至更久。',
      },
      officialRoute: {
        heading: '官方路线：微信ClawBot配合本地模型',
        body: '**2026年3月22日，腾讯为个人微信推出官方ClawBot插件**（[IT之家报道](https://www.ithome.com/0/931/431.htm)）。[openclaw-weixin插件](https://github.com/Tencent/openclaw-weixin)把微信接入OpenClaw，而OpenClaw可以调用你自己电脑上由[Ollama](https://docs.ollama.com/integrations/openclaw)提供的模型，因此不需要云端LLM API。该功能灰度推送，发布时要求iOS微信8.0.70及以上。需要较新的Node.js和OpenClaw，插件README列出了支持的版本。命令如下：',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**仅支持私聊：**[OpenClaw的微信文档](https://docs.openclaw.ai/channels/wechat)（英文）只说明支持私聊，不包括群聊。',
          '**限制谁能发消息：**该页面提醒，插件2.4.8没有注册OpenClaw配对适配器，因此配对命令无法控制谁能私聊机器人。请按你的版本核实，并用第二个账号测试。最新版本是2.4.10；OpenClaw的提醒针对的是2.4.8，请用你的版本实测。',
          '**内存：**[Ollama建议OpenClaw搭配本地模型时至少使用64k上下文](https://docs.ollama.com/integrations/openclaw)，内存需求远高于普通聊天。不要未经测试就依赖16GB机器。',
          '**Ollama地址：**使用不带`/v1`的原生地址；[OpenClaw提示](https://docs.openclaw.ai/providers/ollama)，OpenAI兼容路径会导致工具调用失效。',
          '**另一种代理：**[CowAgent](https://docs.cowagent.ai/zh/channels/weixin)同样走官方微信通道（微信8.0.69及以上，仅私聊）。主动发送消息仅限于你最后一条消息后的24小时内，并支持本地Ollama模型。',
        ],
        callouts: [
          { type: 'warning', text: '官方通道也不保证账号不受限制，消息仍经过腾讯服务器。据[PANews对ClawBot使用条款的梳理](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a)，腾讯只提供消息通道，会做安全审核，记录IP地址、设备和操作信息，并可限制或终止服务。' },
        ],
      },
      hardwareTiers: {
        heading: '你到底需要多少硬件？',
        body: '**搭建一个微信机器人并不需要昂贵的AI主机。** 请根据你实际想运行的模型大小和并发服务数量来购买，而不是因为"本地AI"这个词听起来就该买最大的那台机器。',
        columns: ['档位', '内存', '适配模型', '最适合'],
        rows: [
          { 档位: '预算款', 内存: '16GB', '适配模型': 'Qwen3 4B', '最适合': '体验这个概念、低频个人使用、简单的中文回复' },
          { 档位: '推荐配置', 内存: '32GB', '适配模型': 'Qwen3 8B', '最适合': '大多数认真的个人助手部署——更长的对话历史、24/7运行、更流畅的回复' },
          { 档位: '重度本地AI', 内存: '64GB以上', '适配模型': 'Qwen3 14B及更大模型', '最适合': '多用户并发、RAG、文档检索、智能体工作流、其他本地AI服务' },
        ],
        items: [
          '预算配置（16GB内存，任意现代CPU）对于低频、小型助手来说确实够用——这类需求不必超额投资。',
          '推荐档位（32GB，Ryzen级CPU）是大多数想认真搭建个人助手的用户应该选择的位置——Qwen3 8B能与微信桥接程序和Ollama本身并行流畅运行。',
          '重度档位面向那些实际目标是搭建通用本地AI服务器、微信机器人只是众多接口之一的读者——需要额外余量的是RAG、文档检索和多服务并行，而不是机器人本身。',
        ],
      },
      hardwareRecommendation: {
        heading: '我们的硬件推荐：Minisforum UM890 Pro',
        body: '**当这个项目有可能发展成不止一次小实验时，Minisforum UM890 Pro尤其适合。** 它搭载AMD Ryzen 9 8945HS（8核/16线程）、Radeon 780M显卡、两个支持最高96GB的DDR5 SO-DIMM插槽、两个PCIe 4.0 M.2 SSD插槽，以及双2.5GbE网络。2026年12月19日核对，[Minisforum美国官方商店](https://store.minisforum.com/products/minisforum-um890pro-mini-pc)标价为裸机版$479、32GB+1TB配置$1,039（价格会波动，请以页面为准）。',
        items: [
          '**选择它的真正原因是内存余量，而不是单纯的CPU速度。** 一台本地AI服务器需要为操作系统、Ollama、模型本身、对话历史，以及后续可能添加的嵌入向量和数据库预留内存。96GB的上限带来真正的成长空间；预算款N150主机的上限要低得多。',
          '**两个SSD插槽**可以让你专门用一个存放系统和应用，另一个存放模型和数据——一旦你运行不止一个本地AI服务，这一点就很重要。',
          '**双2.5GbE网络**对简单的微信机器人来说并非必需，但如果这台主机以后要成为你网络中更广泛的本地服务器，这个功能会真正派上用场。',
          '**诚实的缺点：** 如果只运行Qwen3 4B或轻度使用8B，你并不需要这么强的主机。如果"我只想要一个便宜的微信机器人"是全部目标，这台主机就是过度配置——请看下方的预算选项。如果目标是"一台从微信开始、并能持续成长的常驻本地AI服务器"，UM890 Pro就是更站得住脚的投入。',
        ],
        affiliateLinks: [
          { label: '查看Minisforum UM890 Pro价格——官方商店', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '$479–1,039' },
          { label: '查看Minisforum UM890 Pro价格——Amazon', url: 'https://www.amazon.com/MINISFORUM-UM890-Pro-Computers-5600MHz/dp/B0D9YJLZP6', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: '预算替代方案：N150迷你主机',
        body: '**如果微信助手确实是你唯一认真对待的任务，N150迷你主机会便宜得多，而且照样能完成任务。** 两个真实的选择：GMKtec G3 Plus（2026年12月19日核对，[GMKtec欧洲商店](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150)16GB+512GB版€329.99，美国商店$329.99；其内存是可更换的DDR4 SO-DIMM，最高可升至32GB，相比焊死内存的竞品是真实优势）和Beelink EQ14（2026年12月19日核对，[Beelink官方商店](https://www.bee-link.com/products/beelink-eq14-n150)16GB+500GB版$359；双2.5GbE网络，但内存焊死上限为16GB）。两者使用相同的Intel N150处理器，因此在这项具体任务上谁也不会明显压倒对方。',
        items: [
          '如果价格最重要、Qwen3 4B模型对你的用途确实足够、你想要极低的功耗，且这台主机可能还要顺带运行Home Assistant等轻量服务，请选择N150主机。',
          '如果本地AI是主要任务、你希望Qwen3 8B以上运行流畅、你想要32GB以上内存，或计划在同一台主机上运行RAG或多个本地AI服务，请改选UM890 Pro。',
          '完整规格对比请见[GMKtec G3 Plus评测](/zh/smart-home/gmktec-g3-plus-local-ai-review)和[Beelink EQ14评测](/zh/smart-home/beelink-eq14-local-ai-review)，更多选项参见[家庭助理+本地AI最佳迷你主机汇总](/zh/smart-home/best-mini-pc-home-assistant-local-ai)。',
        ],
      },
      requirements: {
        heading: '前置条件',
        body: '开始之前需要准备的硬件和软件：\n\n- **Windows 10/11**（WeChatFerry的必需条件——这套架构本质上基于Windows）\n- **微信PC客户端**（仅WeChatFerry路线需要）——GitHub最新发行版（v39.5.2）对应微信3.9.12.51，仓库已归档，不会再跟进新版本\n- **Python 3.10及以上**\n- 与之同一台机器上安装 **Ollama**\n- **推荐16GB内存**，以在CPU上流畅运行Qwen3 8B（8GB是硬性下限，仅适用于更小的3B模型）\n- Qwen3 8B模型权重需要 **6–8GB磁盘空间**\n\n推荐的起步模型：**Qwen3:8b**——中文质量较强，约5.2GB（Q4）的下载体积可以轻松装入8GB显存，或在16GB系统内存的CPU上以尚可接受的速度运行。本指南中所有的大小和速度数据都应视为基于2026年典型量化实践的估算，而非PromptQuorum实测的基准测试结果。',
      },
      installation: {
        heading: '分步安装指南',
        numberedItems: [
          { title: '安装Ollama并拉取Qwen3 8B', whyItMatters: '从ollama.com下载Ollama，然后运行：`ollama pull qwen3:8b`' },
          { title: '登录微信PC版', whyItMatters: '在Windows上打开微信，扫码登录，并保持后台登录运行状态。' },
          { title: '安装WeChatFerry', whyItMatters: '请安装固定版本：`pip install wcferry==39.5.2.0`，并搭配微信PC版3.9.12.51使用。PyPI上还有更新的39.6.0.0，但没有对应的GitHub发行版；从其DLL文件中的版本字符串推测，它面向微信3.9.12.56。如果不指定版本，pip会安装这个版本。' },
          { title: '创建Python消息处理程序', whyItMatters: '创建`wechat_bot.py`，包含WeChatFerry客户端、Ollama HTTP API调用，以及包括触发关键词检查在内的消息路由逻辑。' },
          { title: '发送自测消息', whyItMatters: '给自己发送一条以"@ai"开头的微信消息，确认机器人在CPU上大约10–15秒内做出回复。这些速度是未经实测的估算；较长的回复在CPU上可能需要一分钟甚至更久。' },
          { title: '添加对话记忆', whyItMatters: '为每个联系人保存最近10–20条消息，以实现多轮对话上下文。' },
          { title: '作为后台服务运行', whyItMatters: '使用NSSM（Non-Sucking Service Manager）将Python脚本作为Windows服务运行并设置为自动启动，让机器人在重启后依然存活。' },
        ],
      },
      codeExample: {
        heading: '核心Python代码',
        body: '这段最小可运行的机器人代码使用WeChatFerry接收消息，并调用Ollama的HTTP API生成回复，同时具备简单的多轮记忆和触发关键词，避免机器人回复每一条消息：\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # 大致保留最近10轮对话\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\n这是一个刻意保持最小化的示例。生产级助手还应加入消息过滤、错误处理、限速、超时、日志记录、群聊控制、模型降级方案，以及崩溃后的自动重启。',
        callouts: [
          { type: 'warning', text: '只允许你自己的ID。在接入脚本、文件或智能家居控制之前，请限制谁能给机器人发消息：任何能联系到它的人都可以触发这些操作。' },
        ],
      },
      modelChoice: {
        heading: '应该使用哪个Qwen模型？',
        body: '对于中文微信对话，Qwen系列是显而易见的起点。模型选择对回复质量和速度影响很大——以下数据是基于典型硬件和量化方式的估算，不是PromptQuorum在实体设备上测得的基准测试。这些速度是未经实测的估算；较长的回复在CPU上可能需要一分钟甚至更久。',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: '中文微信回复各模型的估计CPU速度：Qwen3:4b最轻量；Qwen3:8b在质量和速度之间取得平衡，约3–5 tok/s；Llama3.1:8b速度相近但中文能力较弱；Qwen3:14b质量最高，但CPU上约为1–2 tok/s。这些速度是未经实测的估算；较长的回复在CPU上可能需要一分钟甚至更久。',
        columns: ['模型', '大致体积（Q4）', '中文质量', '速度（CPU）', '速度（8GB显存）'],
        rows: [
          { 模型: 'Qwen3:4b', '大致体积（Q4）': '约2.5GB', '中文质量': '因设备而异', '速度（CPU）': '因设备而异', '速度（8GB显存）': '因设备而异' },
          { 模型: 'Qwen3:8b', '大致体积（Q4）': '约5.2GB', '中文质量': '优秀——最佳起点', '速度（CPU）': '3–5 tok/s', '速度（8GB显存）': '30–45 tok/s' },
          { 模型: 'Qwen3:14b', '大致体积（Q4）': '约9GB', '中文质量': '最佳', '速度（CPU）': '1–2 tok/s', '速度（8GB显存）': '15–20 tok/s' },
          { 模型: 'Llama3.1:8b', '大致体积（Q4）': '约4.9GB', '中文质量': '一般', '速度（CPU）': '3–5 tok/s', '速度（8GB显存）': '30–45 tok/s' },
        ],
        items: [
          '**对大多数用户来说，Qwen3:8b是合理的第一个模型**——足以支撑中文对话、摘要、改写、问答以及简单的个人生产力自动化任务。',
          '**不要仅仅因为模型文件"能装进"内存就选择它——能装进不代表快。** 对话式助手最重要的是响应延迟；一个技术上能加载但需要20秒以上才能回复的模型，在聊天应用里会给人一种"坏掉了"的感觉。',
          '在纯CPU硬件（N150主机）上，8B以上模型的生成速度会明显慢于上表数字——而这正是Minisforum UM890 Pro能够弥补的差距。',
        ],
      },
      whatElse: {
        heading: '这台服务器还能做什么？',
        body: '**这正是Minisforum UM890 Pro（或任何Ryzen级主机）比单纯的微信机器人更有价值的地方。** 一旦你拥有一台常驻运行的本地AI主机，微信助手就能成为不止于聊天的多种功能入口。',
        items: [
          '**本地RAG：**对自己的文档提问，内容不会离开你的网络。',
          '**个人知识库：**通过同一个微信界面搜索笔记、PDF和保存的信息。',
          '**自动化：**通过一条微信消息触发脚本和本地服务。',
          '**Home Assistant：**向智能家居发送指令——参见[将Ollama连接到Home Assistant](/zh/smart-home/home-assistant-ollama-integration)。',
          '**定时任务：**生成每日摘要或报告。',
          '这会把这个项目从"一个微信机器人"重新定义为一个以微信为入口之一的私人本地AI服务器——下一步可参见[基于MCP的本地AI智能体](/zh/power-local-llm/local-ai-agents-with-mcp)。',
        ],
      },
      privacy: {
        heading: '隐私：到底哪些部分是本地的？',
        body: '**这个区分很重要，也很容易被夸大。** Ollama、Qwen模型、提示词处理、模型推理、对话历史，以及后续可能添加的RAG数据库，都可以完全在你自己的机器上运行。不会改变的是：微信本身仍然运行在腾讯的基础设施之上，这套方案并不会让微信变成一个私密的通信平台。',
        items: [
          '准确、站得住脚的表述是：**本地LLM推理意味着你发给助手的内容不会被转发给第三方云LLM提供商进行处理。**这是一个真实、具体的隐私优势。',
          '这套方案不能支撑的说法：你的微信通信整体上是私密的，或腾讯无法通过自家平台看到消息元数据或内容——这是一个独立的问题，本项目并不会改变它。',
        ],
      },
      limitations: {
        heading: '限制与风险',
        body: '**微信的服务条款禁止自动化机器人、爬虫和第三方客户端。** WeChatFerry是一种非官方集成方式，不是官方的微信机器人API——如果被微信的反自动化系统检测到，使用它有账号受限或封禁的风险。请仅将其用于低频量的个人生产力用途；不要用于垃圾信息、群发、自动化广告或未经请求的推销。',
        items: [
          '**仅限Windows：** WeChatFerry使用Windows DLL注入来挂接微信进程，无法在macOS或Linux上原生运行；在虚拟机（Parallels、VMware Fusion）中运行Windows是一种可行的变通方案，但会增加复杂度。',
          '**依赖微信客户端版本：**WeChatFerry只能配合特定版本的微信PC客户端（GitHub最新发行版v39.5.2对应3.9.12.51）。仓库已归档，不要指望支持更新的客户端。',
          '**条款怎么说：**[《腾讯微信软件许可及服务协议》](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN)禁止通过非腾讯授权的第三方软件、插件登录或自动化操作微信（8.2.1.6），违规可被警告、限制功能或封号（8.5.1）。面向国际账号的[WeChat可接受使用政策](https://www.wechat.com/zh_CN/acceptable_use_policy.html)同样禁止自动化机器人和未经授权的第三方软件。',
          '**延迟：**在8B模型上纯CPU推理每次回复大约需要5–15秒，在聊天场景中可能显得较慢。8GB级别的GPU或Ryzen的核显能显著缩短这一时间。这些速度是未经实测的估算；较长的回复在CPU上可能需要一分钟甚至更久。',
          '**账号风险是真实存在的，不是理论上的。**请将消息量控制在较低且个人化的范围内，并意识到使用非官方自动化方案时你正在承担一定风险——这不是一项官方认可的集成。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: '官方ClawBot上线报道。' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: '腾讯MIT许可插件、环境要求与安装命令。' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: '仅私聊及访问控制提示（英文）。' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Ollama配置方法与上下文建议（英文）。' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'Ollama原生地址与工具调用（英文）。' },
          { url: 'https://docs.cowagent.ai/zh/channels/weixin', title: 'CowAgent docs: WeChat', description: '微信通道、24小时限制与支持的客户端。' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'ClawBot使用条款的二手梳理。' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: '面向中国大陆账号的微信软件许可协议。' },
          { url: 'https://www.wechat.com/zh_CN/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: '国际账号关于机器人与第三方软件的规定。' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: '仓库状态（已归档）。' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'GitHub最新发行版及对应微信版本。' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Python包及最新版本。' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: '用户反馈旧客户端无法登录。' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: '美国价格，2026年12月19日核对。' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: '欧洲价格，2026年12月19日核对。' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'G3 Plus欧洲价格，2026年12月19日核对。' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'EQ14美国价格，2026年12月19日核对。' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Qwen3模型下载体积。' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: '这个微信机器人能在Mac上运行吗？', a: '无法原生运行。WeChatFerry需要Windows环境，通过DLL注入挂接Windows版微信PC客户端。macOS用户可以在虚拟机（Parallels或VMware Fusion）中运行Windows来使用这套方案，但会增加复杂度。官方ClawBot路线通过OpenClaw运行，也可安装在macOS和Linux上。' },
            { q: '使用机器人会导致我的微信账号被封吗？', a: '微信服务条款禁止自动化机器人。被检测到使用自动化工具的账号存在临时限制或永久封禁的风险。请仅在低消息量的个人生产力场景下使用——账号风险是真实存在的，这不是一项官方认可的集成。腾讯的软件许可协议允许对使用未授权软件的账号进行警告、功能限制或封禁。' },
            { q: '中文微信消息最适合用哪个Ollama模型？', a: '对大多数用户而言，Qwen3 8B在质量和速度之间取得了最佳平衡——中文理解能力强，约5.2GB（Q4）的模型能装入8GB显存，或在16GB CPU内存上以尚可接受的速度运行。' },
            { q: '机器人能处理群聊吗？', a: '可以。WeChatFerry会连同房间ID一起暴露群消息。通过`msg.roomid`过滤机器人应该在哪些群回复，并设置一个明确的触发关键词（如"@ai"），避免它回复群里的每一条消息。官方ClawBot插件仅说明支持私聊。' },
            { q: '这个项目实际需要什么硬件？', a: '如果只是轻量的Qwen3 4B助手，任何配备16GB内存的现代Windows电脑就足够——GMKtec G3 Plus这类预算款N150迷你主机（16GB版$329.99，2026年12月19日核对）就能满足。要让Qwen3 8B运行流畅并实现24/7常驻运行，32GB内存加Ryzen级CPU是更好的投入——这个档位我们推荐Minisforum UM890 Pro（32GB+1TB配置$1,039，2026年12月19日核对）。' },
            { q: 'Minisforum UM890 Pro对一个微信机器人来说是不是配置过高？', a: '如果只是运行Qwen3 4B的简单微信机器人，确实如此——预算款N150主机就够用，价格大约只是它的三分之一。但如果目标是一台配备32–96GB内存、运行多个模型、支持RAG，并在机器人之外运行其他服务的通用本地AI服务器，UM890 Pro就容易站得住脚得多。' },
            { q: '本地LLM推理能让微信变得私密吗？', a: '不能，这个区别很重要。本地推理意味着你的消息内容不会被发送给第三方云LLM提供商进行处理。它并不会让微信本身变成一个私密的通信平台——无论AI模型运行在哪里，微信依然运行在腾讯自己的基础设施之上。' },
            { q: '这是官方的微信集成方式吗？', a: '不是。WeChatFerry是一种非官方的自动化/集成方案，不是官方的微信机器人API。请谨慎使用，将消息量控制在较低且个人化的范围内，并了解任何非官方自动化方案都伴随着账号风险。腾讯的官方方案是上文介绍的ClawBot插件。' },
            { q: '如何用本地LLM搭建微信机器人？', a: '建议先试腾讯的ClawBot插件；WeChatFerry已归档，账号风险更高。如走WeChatFerry路线：使用WeChatFerry（Windows）挂接微信PC客户端，通过本地HTTP API连接Ollama，并将消息转发给Qwen3模型。使用Python的话，搭建时间大约30–60分钟。' },
            { q: '不用WeChatFerry，能把微信接到本地模型吗？', a: '可以，前提是你的账号已开放腾讯ClawBot插件。它把微信接入OpenClaw，OpenClaw可在你自己的电脑上用Ollama运行模型。该方式仅支持私聊，消息仍经过腾讯服务器。' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': '这个微信机器人能在Mac上运行吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '无法原生运行。WeChatFerry需要Windows环境，通过DLL注入挂接Windows版微信PC客户端。macOS用户可以在虚拟机（Parallels或VMware Fusion）中运行Windows来使用这套方案，但会增加复杂度。官方ClawBot路线通过OpenClaw运行，也可安装在macOS和Linux上。',
            },
          },
          {
            '@type': 'Question',
            'name': '使用机器人会导致我的微信账号被封吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '微信服务条款禁止自动化机器人。被检测到使用自动化工具的账号存在临时限制或永久封禁的风险。请仅在低消息量的个人生产力场景下使用——账号风险是真实存在的，这不是一项官方认可的集成。腾讯的软件许可协议允许对使用未授权软件的账号进行警告、功能限制或封禁。',
            },
          },
          {
            '@type': 'Question',
            'name': '中文微信消息最适合用哪个Ollama模型？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '对大多数用户而言，Qwen3 8B在质量和速度之间取得了最佳平衡——中文理解能力强，约5.2GB（Q4）的模型能装入8GB显存，或在16GB CPU内存上以尚可接受的速度运行。',
            },
          },
          {
            '@type': 'Question',
            'name': '机器人能处理群聊吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '可以。WeChatFerry会连同房间ID一起暴露群消息。通过`msg.roomid`过滤机器人应该在哪些群回复，并设置一个明确的触发关键词（如"@ai"），避免它回复群里的每一条消息。官方ClawBot插件仅说明支持私聊。',
            },
          },
          {
            '@type': 'Question',
            'name': '这个项目实际需要什么硬件？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '如果只是轻量的Qwen3 4B助手，任何配备16GB内存的现代Windows电脑就足够——GMKtec G3 Plus这类预算款N150迷你主机（16GB版$329.99，2026年12月19日核对）就能满足。要让Qwen3 8B运行流畅并实现24/7常驻运行，32GB内存加Ryzen级CPU是更好的投入——这个档位我们推荐Minisforum UM890 Pro（32GB+1TB配置$1,039，2026年12月19日核对）。',
            },
          },
          {
            '@type': 'Question',
            'name': 'Minisforum UM890 Pro对一个微信机器人来说是不是配置过高？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '如果只是运行Qwen3 4B的简单微信机器人，确实如此——预算款N150主机就够用，价格大约只是它的三分之一。但如果目标是一台配备32–96GB内存、运行多个模型、支持RAG，并在机器人之外运行其他服务的通用本地AI服务器，UM890 Pro就容易站得住脚得多。',
            },
          },
          {
            '@type': 'Question',
            'name': '本地LLM推理能让微信变得私密吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '不能，这个区别很重要。本地推理意味着你的消息内容不会被发送给第三方云LLM提供商进行处理。它并不会让微信本身变成一个私密的通信平台——无论AI模型运行在哪里，微信依然运行在腾讯自己的基础设施之上。',
            },
          },
          {
            '@type': 'Question',
            'name': '这是官方的微信集成方式吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '不是。WeChatFerry是一种非官方的自动化/集成方案，不是官方的微信机器人API。请谨慎使用，将消息量控制在较低且个人化的范围内，并了解任何非官方自动化方案都伴随着账号风险。腾讯的官方方案是上文介绍的ClawBot插件。',
            },
          },
          {
            '@type': 'Question',
            'name': '如何用本地LLM搭建微信机器人？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '建议先试腾讯的ClawBot插件；WeChatFerry已归档，账号风险更高。如走WeChatFerry路线：使用WeChatFerry（Windows）挂接微信PC客户端，通过本地HTTP API连接Ollama，并将消息转发给Qwen3模型。使用Python的话，搭建时间大约30–60分钟。',
            },
          },
          {
            '@type': 'Question',
            'name': '不用WeChatFerry，能把微信接到本地模型吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '可以，前提是你的账号已开放腾讯ClawBot插件。它把微信接入OpenClaw，OpenClaw可在你自己的电脑上用Ollama运行模型。该方式仅支持私聊，消息仍经过腾讯服务器。',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'zh',
      name: '用本地LLM搭建微信机器人',
      step: [
        { '@type': 'HowToStep', name: '安装Ollama并拉取Qwen3 8B', text: '下载Ollama并运行：ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: '登录微信PC版', text: '在Windows上打开微信并保持登录状态' },
        { '@type': 'HowToStep', name: '安装WeChatFerry', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: '创建Python消息处理程序', text: '编写机器人代码，将带触发关键词和对话历史的微信消息路由到Ollama API' },
        { '@type': 'HowToStep', name: '测试并作为服务运行', text: '发送自测消息进行测试，然后通过NSSM作为Windows后台服务运行' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: '用本地LLM打造微信机器人：2026年私人AI助手构建指南', description: '用本地LLM搭建微信助手：腾讯官方ClawBot插件配合Ollama，或已归档的WeChatFerry。包含配置步骤、账号风险、服务条款要点与最新硬件价格参考。', url: 'https://www.promptquorum.com/zh/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'zh', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[微信本地LLM集成指南——3种集成模式](/zh/power-local-llm/wechat-local-llm-integration-2026) — 面向开发者的webhook、WeChatFerry和迷你主机服务器模式',
        '[基于MCP的本地AI智能体2026](/zh/power-local-llm/local-ai-agents-with-mcp) — 用工具调用和自动化拓展你的本地LLM，超越微信本身',
        '[GMKtec G3 Plus评测](/zh/smart-home/gmktec-g3-plus-local-ai-review) — 预算硬件选项，完整规格解析',
        '[Minisforum UM890 Pro评测](/zh/smart-home/minisforum-um890-pro-local-ai-review) — 推荐硬件选项，完整规格解析',
        '[常驻Ollama服务器最佳迷你主机](/zh/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 24/7微信机器人服务器的硬件选择',
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-es.webp',
    title: 'Bot de WeChat con LLM local: crea un asistente de IA privado (2026)',
    seoTitle: 'Bot de WeChat con LLM local: guía de asistente personal 2026',
    metaDescription: 'Asistente de WeChat con un LLM local: el ClawBot oficial de Tencent con Ollama o el archivado WeChatFerry. Instalación, riesgos de cuenta y precios.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**Sí. Con Ollama y Qwen3 puedes ejecutar un asistente de WeChat en tu propio PC, sin API de LLM en la nube.** Usa el plugin oficial ClawBot de Tencent (chats individuales) o, en Windows, el antiguo WeChatFerry, archivado y con más riesgo para la cuenta.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo creo un bot de WeChat con un LLM local?',
        answer: 'Prueba primero el plugin ClawBot de Tencent; WeChatFerry está archivado y supone más riesgo para la cuenta. Para la vía WeChatFerry: usa WeChatFerry (solo Windows) para conectarte al cliente de WeChat, conéctalo a Ollama mediante su API HTTP local y enruta los mensajes entrantes a un modelo Qwen3. La configuración toma entre 30 y 60 minutos para alguien cómodo con Python. La decisión de hardware importa más que el código: un mini PC N150 económico basta para un asistente ligero; un equipo de clase Ryzen se justifica si quieres un verdadero servidor de IA local siempre activo.',
        bullets: [
          'WeChatFerry: una biblioteca para engancharse a WeChat en Windows. Su repositorio está archivado (última actualización el 10 de julio de 2026); la última versión de GitHub corresponde al cliente de WeChat 3.9.12.51',
          'Ollama: motor de LLM local (Qwen3 8B es el modelo de partida recomendado para chino)',
          'Puente en Python: gestiona el enrutamiento de mensajes, la palabra clave de activación y el formato de respuesta',
          'Memoria de conversación: guarda el historial reciente por contacto para permitir diálogos de varios turnos',
          'Alcance de la privacidad: el contenido de los mensajes no se envía a un proveedor de LLM en la nube — WeChat sigue funcionando sobre la infraestructura de Tencent, y esta configuración no cambia eso',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: 'Prueba primero el plugin ClawBot de Tencent; WeChatFerry está archivado y supone más riesgo para la cuenta. Crea un asistente personal de WeChat con WeChatFerry y Ollama en Windows — el LLM funciona en local, el contenido de los mensajes nunca llega a una API de IA en la nube.' },
      { type: 'plain-terms', text: 'Esta guía muestra cómo conectar WeChat a un modelo de IA local para que responda automáticamente a mensajes, conteste preguntas y actúe como asistente personal dentro de la app de WeChat, usando un modelo que se ejecuta en tu propio ordenador en lugar de en los servidores en la nube de una empresa.' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro (servidor de IA local recomendado)', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '489–1.079 € / $479–1.039 USD' },
      { productName: 'GMKtec G3 Plus (opción económica)', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '329,99 € / $329,99 USD (16 GB)' },
    ],
    sections: {
      disclosure: {
        heading: 'Divulgación',
        body: 'Esta página contiene enlaces de producto, no enlaces de afiliado — PromptQuorum no está inscrito en ningún programa de afiliados y los enlaces de esta página no llevan etiqueta de afiliado; no generan ninguna comisión por clics o compras. Enlazamos a la tienda del fabricante y a grandes minoristas porque son los canales de compra reales para este hardware. WeChatFerry, Ollama y Qwen son software gratuito y de código abierto — nada en esta página es contenido pagado. Nada de lo que sigue describe una prueba práctica de esta configuración concreta por parte de PromptQuorum — las cifras de rendimiento del hardware son estimaciones aproximadas sin verificar, no medidas por PromptQuorum.',
      },
      tldr: {
        isTldr: true,
        items: [
          'Hay dos vías con un modelo local: el plugin oficial ClawBot de Tencent con OpenClaw y Ollama (chats individuales) o WeChatFerry + Ollama + Qwen3 en Windows, cuyo repositorio ya está archivado',
          'Compra el hardware según la tarea real: un equipo N150 económico (GMKtec G3 Plus, 329,99 € con 16 GB, comprobado el 19 de diciembre de 2026) basta para un asistente ligero con Qwen3 4B',
          'Para un servidor de IA local siempre activo que crezca más allá de un bot simple, el Minisforum UM890 Pro (1.079 € con 32 GB y 512 GB, comprobado el 19 de diciembre de 2026) es mejor inversión: unas 3 veces el precio, pero otra clase de margen',
          'Qwen3 8B es el modelo de partida recomendado para calidad en chino; la instalación toma entre 30 y 60 minutos para alguien cómodo con Python',
          'Riesgo real: los términos de servicio de WeChat prohíben los bots automatizados — esto es un uso de productividad personal, no una herramienta de envío masivo',
          'Afirmación de privacidad, formulada con precisión: el contenido de los mensajes no va a una API de LLM en la nube — WeChat en sí sigue funcionando a través de la infraestructura de Tencent',
        ],
      },
      buyIfSkipIf: {
        heading: 'Comprar si / Saltar si — qué ruta de hardware te conviene',
        body: 'Antes de comprar nada, haz coincidir tu objetivo real con un nivel de hardware — es la decisión más importante de esta página, más que el código en Python.',
        items: [
          '**Compra un mini PC N150 económico (GMKtec G3 Plus o Beelink EQ14) si:** el asistente de WeChat es tu única carga seria de IA local, un modelo Qwen3 4B te resulta suficiente, y el bajo consumo en funcionamiento 24/7 importa más que la velocidad.',
          '**Compra un equipo de clase Ryzen (Minisforum UM890 Pro) si:** quieres que Qwen3 8B o 14B se sienta ágil, planeas añadir RAG, búsqueda de documentos u otros servicios locales más adelante, o quieres margen real en vez de comprar dos veces.',
          '**Salta este proyecto por completo si:** necesitas ejecutarlo de forma nativa en macOS/Linux (WeChatFerry es solo para Windows), no estás dispuesto a aceptar el riesgo de cuenta de una integración no oficial, o necesitas un volumen de mensajes que supere el uso personal.',
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerry ya no se mantiene: su [repositorio de GitHub](https://github.com/lich0821/WeChatFerry) está archivado (solo lectura), con la última actualización el 10 de julio de 2026, hace más de tres meses. Un usuario [informó](https://github.com/Hello-Mr-Crab/pywechat/issues/112) en octubre de 2025 de que WeChat 3.9.12 rechazaba el inicio de sesión por antiguo. Pruébalo antes de construir o comprar en torno a él.' },
        ],
      },
      overview: {
        heading: 'Qué construye esta guía',
        body: 'Esta guía explica paso a paso cómo crear un asistente de IA personal dentro de WeChat que:\n\n1. supervisa tus mensajes de WeChat en tiempo real\n2. transmite los mensajes entrantes a un modelo local de Ollama\n3. devuelve respuestas generadas por IA en aproximadamente 3 a 15 segundos según el hardware\n4. mantiene el contexto de la conversación a lo largo de varios turnos\n5. solo responde cuando se activa con una palabra clave (p. ej. "@ai"), para evitar contestar cada mensaje, especialmente en chats grupales\n\nLa configuración funciona en un PC con Windows o una máquina virtual Windows — WeChatFerry se conecta específicamente al cliente de WeChat para Windows, por lo que macOS no tiene soporte nativo. El LLM local funciona a través de Ollama; no se necesitan claves de API en la nube, y toda la pila (WeChatFerry, Ollama, Qwen) es gratuita y de código abierto. El único coste real es el ordenador.\n\nEstas velocidades son estimaciones no medidas; las respuestas largas pueden tardar un minuto o más en CPU.',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: 'Arquitectura del bot de WeChat: un mensaje de WeChat activa WeChatFerry (inyección de DLL en Windows), enrutado a través de un puente en Python hacia Ollama ejecutando Qwen3:8b, con una respuesta en aproximadamente 3 a 15 segundos según el hardware — cada etapa funciona en local, sin ninguna llamada a una API en la nube. Estas velocidades son estimaciones no medidas; las respuestas largas pueden tardar un minuto o más en CPU.',
      },
      officialRoute: {
        heading: 'La vía oficial: WeChat ClawBot con un modelo local',
        body: '**Tencent lanzó el 22 de marzo de 2026 un plugin ClawBot oficial para el WeChat personal** ([noticia de IT之家, en chino](https://www.ithome.com/0/931/431.htm)). Su [plugin openclaw-weixin](https://github.com/Tencent/openclaw-weixin) conecta WeChat con OpenClaw, y OpenClaw puede usar un modelo servido por [Ollama](https://docs.ollama.com/integrations/openclaw) en tu ordenador, sin API de LLM en la nube. El despliegue fue gradual y al lanzarse exigía WeChat 8.0.70 o posterior en iOS. Necesitas Node.js y OpenClaw actuales; el README del plugin indica las versiones compatibles. Los comandos:',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**Solo chats individuales:** la [página de WeChat de OpenClaw](https://docs.openclaw.ai/channels/wechat) (en inglés) anuncia mensajes directos, no grupos.',
          '**Limita quién puede escribir:** la misma página avisa de que el plugin 2.4.8 no registra un adaptador de emparejamiento de OpenClaw, así que esos comandos no controlan quién envía mensajes directos. Compruébalo en tu versión y prueba desde una segunda cuenta. La última versión es la 2.4.10; el aviso de OpenClaw menciona la 2.4.8, así que prueba tu propia versión.',
          '**Memoria:** [Ollama recomienda al menos 64k tokens de contexto](https://docs.ollama.com/integrations/openclaw) para OpenClaw con modelos locales, lo que exige mucha más memoria que un chat simple. Pruébalo antes de fiarte de un equipo de 16 GB.',
          '**URL de Ollama:** usa la dirección nativa sin `/v1`; [OpenClaw advierte](https://docs.openclaw.ai/providers/ollama) de que la ruta compatible con OpenAI rompe las llamadas a herramientas.',
          '**Agente alternativo:** [CowAgent](https://docs.cowagent.ai/channels/weixin) también usa el canal oficial de WeChat (8.0.69 o posterior, chats individuales). Solo puede escribir por iniciativa propia en las 24 horas siguientes a tu último mensaje y admite modelos locales de Ollama.',
        ],
        callouts: [
          { type: 'warning', text: 'Un canal oficial no garantiza que no haya restricciones, y los mensajes siguen pasando por Tencent. Según el [resumen de las condiciones de ClawBot de PANews (en chino)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a), Tencent aporta el canal de mensajes, hace controles de seguridad, registra IP, dispositivo y operaciones, y puede limitar o terminar el servicio.' },
        ],
      },
      hardwareTiers: {
        heading: '¿Cuánto hardware necesitas realmente?',
        body: '**No necesitas una máquina de IA cara solo para ejecutar un bot de WeChat.** Compra según el tamaño de modelo y el número de servicios simultáneos que realmente quieras, no porque las palabras "IA local" sugieran la máquina más grande disponible.',
        columns: ['Nivel', 'RAM', 'Modelo que soporta', 'Ideal para'],
        rows: [
          { Nivel: 'Económico', RAM: '16 GB', 'Modelo que soporta': 'Qwen3 4B', 'Ideal para': 'Probar el concepto, uso personal de bajo volumen, respuestas sencillas en chino' },
          { Nivel: 'Recomendado', RAM: '32 GB', 'Modelo que soporta': 'Qwen3 8B', 'Ideal para': 'La mayoría de instalaciones serias — más historial, uso 24/7, respuestas más ágiles' },
          { Nivel: 'IA local intensiva', RAM: '64 GB+', 'Modelo que soporta': 'Qwen3 14B y mayores', 'Ideal para': 'Varios usuarios simultáneos, RAG, búsqueda de documentos, flujos de agentes, servicios de IA local adicionales' },
        ],
        items: [
          'Una configuración económica (16 GB de RAM, cualquier CPU moderna) es realmente suficiente para un asistente pequeño de bajo volumen — no gastes de más para este uso.',
          'El nivel recomendado (32 GB, CPU de clase Ryzen) es donde debería situarse la mayoría de quienes quieren construir un asistente personal real — Qwen3 8B funciona cómodamente ahí junto al puente de WeChat y al propio Ollama.',
          'El nivel intensivo es para lectores cuyo objetivo real es un servidor de IA local de propósito general, donde el bot de WeChat es solo una interfaz entre varias — RAG, búsqueda de documentos y múltiples servicios necesitan ese margen extra, no el bot en sí.',
        ],
      },
      hardwareRecommendation: {
        heading: 'Nuestra recomendación de hardware: Minisforum UM890 Pro',
        body: '**El Minisforum UM890 Pro encaja especialmente si este proyecto va a crecer más allá de un pequeño experimento.** Combina un AMD Ryzen 9 8945HS (8 núcleos/16 hilos) con gráficos Radeon 780M, dos ranuras SO-DIMM DDR5 que admiten hasta 96 GB, dos ranuras SSD M.2 PCIe 4.0 y red doble de 2,5GbE. El 19 de diciembre de 2026, la [tienda de EE. UU. de Minisforum](https://store.minisforum.com/products/minisforum-um890pro-mini-pc) lo lista a 479 USD en versión barebone y 1.039 USD con 32 GB y 1 TB; la [tienda de la UE](https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc), a 489 € en barebone y 1.079 € con 32 GB y 512 GB (precios variables, compruébalos).',
        items: [
          '**El margen de RAM es la razón real para elegirlo, no solo la velocidad de la CPU.** Un servidor de IA local necesita memoria para el sistema operativo, Ollama, el modelo en sí, el historial de conversación y — si lo añades más adelante — embeddings y una base de datos. Un techo de 96 GB da margen real para crecer; un equipo N150 económico se queda muy por debajo.',
          '**Dos ranuras SSD** permiten dedicar una al sistema y las aplicaciones, y la segunda a modelos y datos — algo relevante en cuanto ejecutas más de un servicio de IA local.',
          '**La red doble de 2,5GbE** es innecesaria para un bot de WeChat sencillo, pero útil si la máquina acaba convirtiéndose en un servidor local más amplio en tu red.',
          '**La desventaja honesta:** no necesitas tanta máquina para Qwen3 4B o un uso ligero de 8B. Si "quiero un bot de WeChat barato" es todo el objetivo, esto es excesivo — mira la opción económica más abajo. Si el objetivo es "un servidor de IA local siempre activo que empieza con WeChat y puede crecer", el UM890 Pro es el gasto más defendible.',
        ],
        affiliateLinks: [
          { label: 'Ver precio del Minisforum UM890 Pro — tienda oficial', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '$479–1.039 / 489–1.079 €' },
          { label: 'Ver precio del Minisforum UM890 Pro — Amazon', url: 'https://www.amazon.com/MINISFORUM-UM890-Pro-Computers-5600MHz/dp/B0D9YJLZP6', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: 'Alternativa económica: mini PC N150',
        body: '**Si el asistente de WeChat es realmente tu única carga seria, un mini PC N150 es mucho más barato y aun así cumple.** Dos opciones reales: el GMKtec G3 Plus (329,99 € con 16 GB y 512 GB en la [tienda de la UE de GMKtec](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150) y 329,99 USD en la de EE. UU., comprobado el 19 de diciembre de 2026; su RAM es un SO-DIMM DDR4 reemplazable hasta 32 GB, una ventaja real frente a rivales con RAM soldada) y el Beelink EQ14 (359 USD con 16 GB y 500 GB en la [tienda de Beelink](https://www.bee-link.com/products/beelink-eq14-n150), comprobado el 19 de diciembre de 2026; red doble de 2,5GbE pero limitado a 16 GB soldados). Ambos usan el mismo Intel N150, así que ninguno supera claramente al otro en esta tarea concreta.',
        items: [
          'Elige una máquina N150 si: el precio es lo más importante, un modelo Qwen3 4B te resulta realmente suficiente, quieres un consumo muy bajo, y la máquina también va a ejecutar Home Assistant u otros servicios ligeros.',
          'Elige en su lugar el UM890 Pro si: la IA local es la carga principal, quieres que Qwen3 8B o superior se sienta ágil, quieres 32 GB+ de RAM, o planeas ejecutar RAG o varios servicios de IA local en la misma máquina.',
          'Consulta la [reseña completa del GMKtec G3 Plus](/es/smart-home/gmktec-g3-plus-local-ai-review) y la [reseña del Beelink EQ14](/es/smart-home/beelink-eq14-local-ai-review) para las especificaciones completas, o el [comparativo de los mejores mini PC para IA local](/es/smart-home/best-mini-pc-home-assistant-local-ai) para más opciones.',
        ],
      },
      requirements: {
        heading: 'Requisitos',
        body: 'Hardware y software necesarios antes de empezar:\n\n- **Windows 10/11** (requisito de WeChatFerry — esta arquitectura es fundamentalmente de Windows)\n- **Cliente de WeChat para PC**, solo para la vía WeChatFerry: la última versión de GitHub (v39.5.2) corresponde a WeChat 3.9.12.51 y el repositorio archivado no seguirá versiones más nuevas\n- **Python 3.10 o superior**\n- **Ollama** instalado en la misma máquina\n- **16 GB de RAM recomendados** para un rendimiento fluido de Qwen3 8B en CPU (8 GB es un mínimo estricto, solo para un modelo 3B más pequeño)\n- **6–8 GB de espacio en disco** para los pesos del modelo Qwen3 8B\n\nModelo de partida recomendado: **Qwen3:8b** — buena calidad en chino, y la descarga de unos 5,2 GB (Q4) cabe con holgura en 8 GB de VRAM o funciona a un ritmo aceptable en CPU con 16 GB de RAM del sistema. Trata las cifras de tamaño y velocidad de esta guía como estimaciones basadas en la práctica de cuantización típica de 2026, no como un benchmark medido por PromptQuorum.',
      },
      installation: {
        heading: 'Instalación paso a paso',
        numberedItems: [
          { title: 'Instalar Ollama y descargar Qwen3 8B', whyItMatters: 'Descarga Ollama desde ollama.com y ejecuta: `ollama pull qwen3:8b`' },
          { title: 'Iniciar sesión en WeChat para PC', whyItMatters: 'Abre WeChat en Windows y escanea el código QR para iniciar sesión. Mantenlo conectado y en ejecución en segundo plano.' },
          { title: 'Instalar WeChatFerry', whyItMatters: 'Instala la versión fijada: `pip install wcferry==39.5.2.0`, y úsala con WeChat para PC 3.9.12.51. PyPI tiene además una 39.6.0.0 más nueva sin versión correspondiente en GitHub; las cadenas de versión de sus archivos DLL sugieren que apunta a WeChat 3.9.12.56. Sin fijar la versión, pip instala esa.' },
          { title: 'Crear el gestor de mensajes en Python', whyItMatters: 'Crea `wechat_bot.py` con un cliente de WeChatFerry, llamadas a la API HTTP de Ollama y la lógica de enrutamiento, incluida la comprobación de la palabra clave de activación.' },
          { title: 'Probar con un mensaje a ti mismo', whyItMatters: 'Envíate un mensaje de WeChat que empiece por "@ai" y comprueba que el bot responde en unos 10–15 segundos en CPU. Estas velocidades son estimaciones no medidas; las respuestas largas pueden tardar un minuto o más en CPU.' },
          { title: 'Añadir memoria de conversación', whyItMatters: 'Guarda los últimos 10–20 mensajes por contacto para permitir contexto de conversación de varios turnos.' },
          { title: 'Ejecutarlo como servicio en segundo plano', whyItMatters: 'Usa NSSM (Non-Sucking Service Manager) para ejecutar el script de Python como un servicio de Windows que se inicia automáticamente, de modo que el bot sobreviva a los reinicios.' },
        ],
      },
      codeExample: {
        heading: 'Código Python principal',
        body: 'El código mínimo funcional usa WeChatFerry para recibir mensajes y la API HTTP de Ollama para generar respuestas, con memoria básica de varios turnos y una palabra clave de activación para que el bot no responda a cada mensaje:\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # conservar aproximadamente los últimos 10 turnos\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nEste es deliberadamente un ejemplo mínimo. Un asistente de calidad de producción debería añadir filtrado de mensajes, manejo de errores, limitación de velocidad, tiempos de espera, registro, controles de chat grupal, un modelo de reserva y reinicio automático si el servicio falla.',
        callouts: [
          { type: 'warning', text: 'Permite solo tus propios ID. Antes de conectar scripts, archivos o el control domótico, limita quién puede escribir al bot: cualquiera que llegue a él puede activar esas acciones.' },
        ],
      },
      modelChoice: {
        heading: '¿Qué modelo Qwen deberías usar?',
        body: 'Para conversaciones de WeChat en chino, la familia Qwen es el punto de partida evidente. La elección del modelo afecta mucho a la calidad y velocidad de las respuestas — estas cifras son estimaciones basadas en hardware y cuantización típicos, no un benchmark medido por PromptQuorum en un equipo físico. Estas velocidades son estimaciones no medidas; las respuestas largas pueden tardar un minuto o más en CPU.',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: 'Velocidad estimada en CPU por modelo para respuestas de WeChat en chino: Qwen3:4b es la opción más ligera; Qwen3:8b equilibra calidad y velocidad con unos 3–5 tok/s; Llama3.1:8b funciona a una velocidad similar con peor soporte de chino; y Qwen3:14b ofrece la mejor calidad con unos 1–2 tok/s en CPU. Estas velocidades son estimaciones no medidas; las respuestas largas pueden tardar un minuto o más en CPU.',
        columns: ['Modelo', 'Tamaño aprox. (Q4)', 'Calidad en chino', 'Velocidad (CPU)', 'Velocidad (8 GB VRAM)'],
        rows: [
          { Modelo: 'Qwen3:4b', 'Tamaño aprox. (Q4)': '~2.5 GB', 'Calidad en chino': 'Varía según el dispositivo', 'Velocidad (CPU)': 'Varía según el dispositivo', 'Velocidad (8 GB VRAM)': 'Varía según el dispositivo' },
          { Modelo: 'Qwen3:8b', 'Tamaño aprox. (Q4)': '~5,2 GB', 'Calidad en chino': 'Excelente — mejor punto de partida', 'Velocidad (CPU)': '3–5 tok/s', 'Velocidad (8 GB VRAM)': '30–45 tok/s' },
          { Modelo: 'Qwen3:14b', 'Tamaño aprox. (Q4)': '~9 GB', 'Calidad en chino': 'La mejor', 'Velocidad (CPU)': '1–2 tok/s', 'Velocidad (8 GB VRAM)': '15–20 tok/s' },
          { Modelo: 'Llama3.1:8b', 'Tamaño aprox. (Q4)': '~4,9 GB', 'Calidad en chino': 'Moderada', 'Velocidad (CPU)': '3–5 tok/s', 'Velocidad (8 GB VRAM)': '30–45 tok/s' },
        ],
        items: [
          '**Qwen3:8b es el primer modelo sensato para la mayoría de usuarios** — suficiente capacidad para conversación en chino, resúmenes, reescritura, preguntas y respuestas, y automatizaciones sencillas de productividad personal.',
          '**No elijas un modelo solo porque el archivo "cabe" en la RAM — caber no significa rápido.** En un asistente conversacional, la latencia de respuesta importa; un modelo que técnicamente carga pero responde en 20 segundos o más se siente roto en una app de chat.',
          'En hardware solo con CPU (un equipo N150), espera una generación notablemente más lenta que estas cifras para un modelo de 8B o más — exactamente el hueco que cubre el Minisforum UM890 Pro.',
        ],
      },
      whatElse: {
        heading: '¿Qué más puede hacer el servidor?',
        body: '**Aquí es donde el Minisforum UM890 Pro (o cualquier equipo de clase Ryzen) se vuelve más interesante que un simple bot de WeChat.** Una vez tienes una máquina de IA local siempre activa, el asistente de WeChat puede convertirse en la interfaz hacia mucho más que el chat.',
        items: [
          '**RAG local:** haz preguntas sobre tus propios documentos sin que salgan de tu red.',
          '**Base de conocimiento personal:** busca en notas, PDF e información guardada a través de la misma interfaz de WeChat.',
          '**Automatización:** activa scripts y servicios locales desde un mensaje de WeChat.',
          '**Home Assistant:** envía comandos a tu hogar inteligente — consulta [Conectar Ollama con Home Assistant](/es/smart-home/home-assistant-ollama-integration).',
          '**Tareas programadas:** genera resúmenes o informes diarios.',
          'Esto convierte el proyecto de "un bot de WeChat" en un servidor de IA local privado con WeChat como una de sus interfaces — consulta [Agentes de IA locales con MCP](/es/power-local-llm/local-ai-agents-with-mcp) para el siguiente paso.',
        ],
      },
      privacy: {
        heading: 'Privacidad: ¿qué es realmente local?',
        body: '**Esta distinción importa y es fácil de exagerar.** Ollama, el modelo Qwen, el procesamiento de prompts, la inferencia del modelo, el historial de conversación y una eventual base de datos RAG pueden funcionar por completo en tu propia máquina. Lo que no cambia: WeChat en sí sigue funcionando a través de la infraestructura de Tencent, y esta configuración no convierte a WeChat en una plataforma de mensajería privada.',
        items: [
          'La afirmación precisa y defendible: **la inferencia de LLM local significa que el contenido que envías a tu asistente no se reenvía a un proveedor de LLM en la nube de terceros para su procesamiento.** Ese es un beneficio de privacidad real y concreto.',
          'Lo que esta configuración NO respalda: que tus comunicaciones de WeChat en general sean privadas, o que Tencent no pueda ver los metadatos o el contenido de los mensajes a través de su propia plataforma — esa es una cuestión aparte que este proyecto no cambia.',
        ],
      },
      limitations: {
        heading: 'Limitaciones y riesgos',
        body: '**Los términos de servicio de WeChat prohíben los bots automatizados, los scrapers y los clientes de terceros.** WeChatFerry es una integración no oficial, no una API oficial de bots de WeChat — usarlo conlleva el riesgo de restricción o suspensión de la cuenta si los sistemas antiautomatización de WeChat lo detectan. Úsalo solo para productividad personal con bajo volumen de mensajes; no para spam, envíos masivos, publicidad automatizada o contacto no solicitado.',
        items: [
          '**Solo Windows:** WeChatFerry usa inyección de DLL en Windows para conectarse al proceso de WeChat. No funciona de forma nativa en macOS ni Linux; ejecutar Windows en una máquina virtual (Parallels, VMware Fusion) es una alternativa posible, con complejidad añadida.',
          '**Dependencia de la versión del cliente de WeChat:** WeChatFerry solo funciona con versiones concretas del cliente para PC (3.9.12.51 en la última versión de GitHub, v39.5.2). El repositorio está archivado, así que no esperes compatibilidad con clientes más nuevos.',
          '**Qué dicen las condiciones:** la [licencia de software de Weixin para cuentas de China continental](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN) prohíbe iniciar sesión o automatizar mediante software o plugins no autorizados por Tencent (cláusula 8.2.1.6) y permite avisos, limitaciones o bloqueo de la cuenta (8.5.1). La [política de uso aceptable de WeChat](https://www.wechat.com/es/acceptable_use_policy.html) para cuentas internacionales también prohíbe los bots automatizados y el software de terceros no autorizado.',
          '**Latencia:** la inferencia solo con CPU en un modelo de 8B tarda entre 5 y 15 segundos por respuesta, lo que puede sentirse lento en un contexto de chat. Una GPU de clase 8 GB o una iGPU de Ryzen reduce esto de forma notable. Estas velocidades son estimaciones no medidas; las respuestas largas pueden tardar un minuto o más en CPU.',
          '**El riesgo de cuenta es real, no teórico.** Mantén el volumen de mensajes bajo y personal, y ten en cuenta que estás asumiendo cierto riesgo al usar una automatización no oficial — no es una integración oficial ni sancionada.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: 'Noticia del lanzamiento del ClawBot oficial, en chino.' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'Plugin de Tencent con licencia MIT, requisitos y comandos.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'Alcance de mensajes directos y aviso de control de acceso (en inglés).' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Configuración con Ollama y contexto recomendado (en inglés).' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'URL nativa de Ollama y llamadas a herramientas (en inglés).' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: 'Canal WeChat, ventana de 24 horas y clientes compatibles (en inglés).' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'Resumen secundario de las condiciones de ClawBot, en chino.' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: 'Licencia de Tencent para cuentas de China continental, en chino.' },
          { url: 'https://www.wechat.com/es/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: 'Normas sobre bots y software de terceros para cuentas internacionales.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'Estado del repositorio (archivado).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'Última versión en GitHub y versión de WeChat asociada.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Paquete de Python y última versión.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: 'Testimonio sobre el cliente antiguo rechazado.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: 'Precios de EE. UU., comprobados el 19 de diciembre de 2026.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'Precios de la UE, comprobados el 19 de diciembre de 2026.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'Precio UE del G3 Plus, comprobado el 19 de diciembre de 2026.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'Precio en EE. UU. del EQ14, comprobado el 19 de diciembre de 2026.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Tamaños de descarga de Qwen3.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: '¿Este bot de WeChat funciona en Mac?', a: 'No de forma nativa. WeChatFerry requiere Windows y se conecta al cliente de WeChat para Windows mediante inyección de DLL. Los usuarios de macOS pueden ejecutar Windows en una máquina virtual (Parallels o VMware Fusion) para usar esta configuración, con complejidad añadida. La vía oficial ClawBot funciona a través de OpenClaw, que también se instala en macOS y Linux.' },
            { q: '¿Puede mi cuenta de WeChat ser bloqueada por usar un bot?', a: 'Los términos de servicio de WeChat prohíben los bots automatizados. Las cuentas detectadas usando herramientas de automatización corren el riesgo de suspensión temporal o bloqueo permanente. Úsalo solo con bajo volumen de mensajes para productividad personal — el riesgo de cuenta es real, y esto no es una integración oficialmente sancionada. La licencia de Tencent para cuentas de China continental permite avisos, limitaciones o bloqueos por software no autorizado.' },
            { q: '¿Cuál es el mejor modelo de Ollama para mensajes de WeChat en chino?', a: 'Para la mayoría de usuarios, Qwen3 8B ofrece el mejor equilibrio entre calidad y velocidad — buena comprensión del chino, y el modelo de unos 5,2 GB (Q4) cabe en 8 GB de VRAM o funciona a un ritmo aceptable con 16 GB de RAM en CPU.' },
            { q: '¿Puede el bot gestionar chats grupales?', a: 'Sí. WeChatFerry expone los mensajes de grupo junto con el ID de la sala. Filtra mediante `msg.roomid` en qué grupos debe responder el bot, y exige una palabra clave de activación explícita (p. ej. "@ai") para que no responda a cada mensaje del grupo. El plugin oficial ClawBot solo anuncia chats individuales.' },
            { q: '¿Qué hardware necesito realmente para este proyecto?', a: 'Para un asistente ligero con Qwen3 4B, cualquier PC Windows moderno con 16 GB de RAM es suficiente — un mini PC N150 económico como el GMKtec G3 Plus (329,99 € con 16 GB, comprobado el 19 de diciembre de 2026) cubre esto. Para que Qwen3 8B se sienta ágil y para funcionamiento 24/7 permanente, 32 GB de RAM y una CPU de clase Ryzen son mejor inversión — nuestra elección para ese nivel es el Minisforum UM890 Pro (1.079 € con 32 GB y 512 GB, comprobado el 19 de diciembre de 2026).' },
            { q: '¿Es excesivo el Minisforum UM890 Pro para un bot de WeChat?', a: 'Para un bot de WeChat sencillo con Qwen3 4B, sí — un equipo N150 económico basta y cuesta aproximadamente un tercio. Para un servidor de IA local de propósito general con 32–96 GB de RAM, varios modelos, RAG y otros servicios además del bot, el UM890 Pro es mucho más fácil de justificar.' },
            { q: '¿La inferencia de LLM local hace que WeChat sea privado?', a: 'No, y esta distinción es importante. La inferencia local significa que el contenido de tus mensajes no se envía a un proveedor de LLM en la nube de terceros para su procesamiento. No convierte a WeChat en sí en una plataforma de comunicación privada — WeChat sigue funcionando a través de su propia infraestructura de Tencent, sin importar dónde se ejecute el modelo de IA.' },
            { q: '¿Es esta una integración oficial de WeChat?', a: 'No. WeChatFerry es un enfoque de automatización/integración no oficial, no una API oficial de bots de WeChat. Úsalo con precaución, mantén el volumen de mensajes bajo y personal, y sé consciente del riesgo de cuenta que conlleva cualquier automatización no oficial. La opción oficial de Tencent es el plugin ClawBot descrito arriba.' },
            { q: '¿Cómo creo un bot de WeChat con un LLM local?', a: 'Prueba primero el plugin ClawBot de Tencent; WeChatFerry está archivado y supone más riesgo para la cuenta. Para la vía WeChatFerry: usa WeChatFerry (Windows) para conectarte al cliente de WeChat, conéctalo a Ollama mediante su API HTTP local y enruta los mensajes a un modelo Qwen3. La configuración toma entre 30 y 60 minutos con Python.' },
            { q: '¿Puedo conectar WeChat a un modelo local sin WeChatFerry?', a: 'Sí, si el plugin ClawBot de Tencent está disponible en tu cuenta. Conecta WeChat con OpenClaw, que puede ejecutar un modelo en Ollama en tu propio ordenador. Cubre chats individuales y los mensajes siguen pasando por los servidores de Tencent.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': '¿Este bot de WeChat funciona en Mac?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No de forma nativa. WeChatFerry requiere Windows y se conecta al cliente de WeChat para Windows mediante inyección de DLL. Los usuarios de macOS pueden ejecutar Windows en una máquina virtual (Parallels o VMware Fusion) para usar esta configuración, con complejidad añadida. La vía oficial ClawBot funciona a través de OpenClaw, que también se instala en macOS y Linux.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puede mi cuenta de WeChat ser bloqueada por usar un bot?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Los términos de servicio de WeChat prohíben los bots automatizados. Las cuentas detectadas usando herramientas de automatización corren el riesgo de suspensión temporal o bloqueo permanente. Úsalo solo con bajo volumen de mensajes para productividad personal — el riesgo de cuenta es real, y esto no es una integración oficialmente sancionada. La licencia de Tencent para cuentas de China continental permite avisos, limitaciones o bloqueos por software no autorizado.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuál es el mejor modelo de Ollama para mensajes de WeChat en chino?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para la mayoría de usuarios, Qwen3 8B ofrece el mejor equilibrio entre calidad y velocidad — buena comprensión del chino, y el modelo de unos 5,2 GB (Q4) cabe en 8 GB de VRAM o funciona a un ritmo aceptable con 16 GB de RAM en CPU.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puede el bot gestionar chats grupales?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. WeChatFerry expone los mensajes de grupo junto con el ID de la sala. Filtra mediante `msg.roomid` en qué grupos debe responder el bot, y exige una palabra clave de activación explícita (p. ej. "@ai") para que no responda a cada mensaje del grupo. El plugin oficial ClawBot solo anuncia chats individuales.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Qué hardware necesito realmente para este proyecto?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para un asistente ligero con Qwen3 4B, cualquier PC Windows moderno con 16 GB de RAM es suficiente — un mini PC N150 económico como el GMKtec G3 Plus (329,99 € con 16 GB, comprobado el 19 de diciembre de 2026) cubre esto. Para que Qwen3 8B se sienta ágil y para funcionamiento 24/7 permanente, 32 GB de RAM y una CPU de clase Ryzen son mejor inversión — nuestra elección para ese nivel es el Minisforum UM890 Pro (1.079 € con 32 GB y 512 GB, comprobado el 19 de diciembre de 2026).',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Es excesivo el Minisforum UM890 Pro para un bot de WeChat?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para un bot de WeChat sencillo con Qwen3 4B, sí — un equipo N150 económico basta y cuesta aproximadamente un tercio. Para un servidor de IA local de propósito general con 32–96 GB de RAM, varios modelos, RAG y otros servicios además del bot, el UM890 Pro es mucho más fácil de justificar.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿La inferencia de LLM local hace que WeChat sea privado?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No, y esta distinción es importante. La inferencia local significa que el contenido de tus mensajes no se envía a un proveedor de LLM en la nube de terceros para su procesamiento. No convierte a WeChat en sí en una plataforma de comunicación privada — WeChat sigue funcionando a través de su propia infraestructura de Tencent, sin importar dónde se ejecute el modelo de IA.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Es esta una integración oficial de WeChat?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. WeChatFerry es un enfoque de automatización/integración no oficial, no una API oficial de bots de WeChat. Úsalo con precaución, mantén el volumen de mensajes bajo y personal, y sé consciente del riesgo de cuenta que conlleva cualquier automatización no oficial. La opción oficial de Tencent es el plugin ClawBot descrito arriba.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cómo creo un bot de WeChat con un LLM local?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Prueba primero el plugin ClawBot de Tencent; WeChatFerry está archivado y supone más riesgo para la cuenta. Para la vía WeChatFerry: usa WeChatFerry (Windows) para conectarte al cliente de WeChat, conéctalo a Ollama mediante su API HTTP local y enruta los mensajes a un modelo Qwen3. La configuración toma entre 30 y 60 minutos con Python.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo conectar WeChat a un modelo local sin WeChatFerry?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí, si el plugin ClawBot de Tencent está disponible en tu cuenta. Conecta WeChat con OpenClaw, que puede ejecutar un modelo en Ollama en tu propio ordenador. Cubre chats individuales y los mensajes siguen pasando por los servidores de Tencent.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'es',
      name: 'Crear un bot de WeChat con un LLM local',
      step: [
        { '@type': 'HowToStep', name: 'Instalar Ollama y descargar Qwen3 8B', text: 'Descarga Ollama y ejecuta: ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'Iniciar sesión en WeChat para PC', text: 'Abre WeChat en Windows y mantén la sesión iniciada' },
        { '@type': 'HowToStep', name: 'Instalar WeChatFerry', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Crear el gestor de mensajes en Python', text: 'Escribe el código del bot para enrutar mensajes de WeChat a la API de Ollama, con palabra clave de activación e historial' },
        { '@type': 'HowToStep', name: 'Probar y ejecutar como servicio', text: 'Prueba con un mensaje a ti mismo, luego ejecútalo como servicio de Windows en segundo plano mediante NSSM' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'Bot de WeChat con LLM local: crea un asistente de IA privado (2026)', description: 'Asistente de WeChat con un LLM local: el ClawBot oficial de Tencent con Ollama o el archivado WeChatFerry. Instalación, riesgos de cuenta y precios.', url: 'https://www.promptquorum.com/es/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'es', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[Guía de integración de WeChat con LLM local — 3 patrones de integración](/es/power-local-llm/wechat-local-llm-integration-2026) — patrones de webhook, WeChatFerry y servidor mini PC para desarrolladores',
        '[Agentes de IA locales con MCP 2026](/es/power-local-llm/local-ai-agents-with-mcp) — amplía tu LLM local con llamadas a herramientas y automatización más allá de WeChat',
        '[Reseña del GMKtec G3 Plus](/es/smart-home/gmktec-g3-plus-local-ai-review) — la opción de hardware económica, especificaciones completas',
        '[Reseña del Minisforum UM890 Pro](/es/smart-home/minisforum-um890-pro-local-ai-review) — la opción de hardware recomendada, especificaciones completas',
        '[Mejor mini PC para un servidor Ollama siempre activo](/es/prompt-bites/best-mini-pc-for-ollama-server-always-on) — opciones de hardware para un servidor de bot de WeChat 24/7',
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-ko.webp',
    title: '로컬 LLM으로 위챗 봇 만들기: 프라이빗 AI 개인 비서 구축 (2026)',
    seoTitle: '로컬 LLM 위챗 봇: 개인 비서 구축 가이드 2026',
    metaDescription: '로컬 LLM 위챗 비서: 텐센트 공식 ClawBot과 Ollama, 또는 보관 처리된 WeChatFerry. 설정 방법, 계정 위험, 하드웨어 가격을 정리했습니다.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**네. Ollama와 Qwen3로 클라우드 LLM API 없이 내 PC에서 위챗 비서를 돌릴 수 있습니다.** 텐센트 공식 ClawBot 플러그인(1:1 전용) 또는 Windows용 기존 WeChatFerry(보관 처리되어 계정 위험이 더 큼)를 사용합니다.',
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM으로 위챗 봇을 만들려면 어떻게 해야 하나요?',
        answer: '먼저 텐센트의 ClawBot 플러그인을 사용해 보세요. WeChatFerry는 보관 처리되었고 계정 위험이 더 큽니다. WeChatFerry 방식의 경우: WeChatFerry(Windows 전용)로 위챗 PC 클라이언트에 연결하고, 로컬 HTTP API를 통해 Ollama에 연결한 뒤, 수신 메시지를 Qwen3 모델로 전달합니다. Python에 익숙한 사람이라면 설정에 약 30~60분이 걸립니다. 코드보다 중요한 것은 하드웨어 선택입니다 — 가벼운 비서라면 저가형 N150 박스로 충분하지만, 진짜 상시 가동되는 로컬 AI 서버를 원한다면 Ryzen급 기기에 투자할 가치가 있습니다.',
        bullets: [
          'WeChatFerry: Windows 위챗에 연결하는 라이브러리. 저장소는 보관 처리되었으며(마지막 업데이트 2026년 7월 10일), GitHub 최신 릴리스는 위챗 클라이언트 3.9.12.51에 맞춰져 있습니다',
          'Ollama: 로컬 LLM 백엔드 (중국어에는 Qwen3 8B가 추천되는 시작 모델)',
          'Python 브리지: 메시지 라우팅, 트리거 키워드, 응답 형식을 처리',
          '대화 메모리: 연락처별로 최근 메시지 기록을 저장하여 다중 턴 대화를 가능하게 함',
          '프라이버시 범위: 메시지 내용은 클라우드 LLM 제공업체로 전송되지 않음 — 다만 위챗 자체는 여전히 텐센트의 인프라에서 동작하며, 이 구성이 그것을 바꾸지는 않음',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: '먼저 텐센트의 ClawBot 플러그인을 사용해 보세요. WeChatFerry는 보관 처리되었고 계정 위험이 더 큽니다. Windows에서 WeChatFerry와 Ollama로 위챗 개인 비서를 구축하세요 — LLM은 로컬에서 동작하며, 메시지 내용이 클라우드 AI API에 도달하는 일은 없습니다.' },
      { type: 'plain-terms', text: '이 가이드는 회사의 클라우드 서버가 아닌 자신의 컴퓨터에서 동작하는 모델을 사용하여, 위챗을 로컬 AI 모델에 연결해 메시지에 자동으로 응답하고 질문에 답하며 위챗 앱 내에서 개인 비서로 동작하게 만드는 방법을 보여줍니다.' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro (추천 로컬 AI 서버)', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '$479(베어본)–$1,039(32GB+1TB)' },
      { productName: 'GMKtec G3 Plus (예산형 옵션)', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '$329.99(16GB)' },
    ],
    sections: {
      disclosure: {
        heading: '공개 사항',
        body: '이 페이지에는 제휴 링크가 아닌 제품 링크가 포함되어 있습니다 — PromptQuorum은 어떤 제휴 프로그램에도 가입되어 있지 않으며, 이 페이지의 링크에는 제휴 태그가 없습니다. 클릭이나 구매로부터 어떤 수수료도 발생하지 않습니다. 제조사 공식 스토어와 주요 소매업체로 연결하는 이유는 그것이 이 하드웨어의 실제 구매 채널이기 때문이며, 유료 제휴 때문이 아닙니다. WeChatFerry, Ollama, Qwen은 모두 무료 오픈소스 소프트웨어입니다 — 이 페이지에 유료 게재 항목은 없습니다. 아래 내용은 PromptQuorum이 이 구체적인 구성을 직접 테스트한 결과를 설명하는 것이 아닙니다 — 하드웨어 성능 수치는 검증되지 않은 대략적인 추정치이며 PromptQuorum이 측정한 것이 아닙니다.',
      },
      tldr: {
        isTldr: true,
        items: [
          '로컬 모델로 가능한 방법은 두 가지입니다. OpenClaw와 Ollama를 쓰는 텐센트 공식 ClawBot 플러그인(1:1 채팅) 또는 Windows의 WeChatFerry + Ollama + Qwen3(저장소는 현재 보관 처리됨)입니다',
          '실제 필요에 맞게 하드웨어를 구매하세요: 저가형 N150 기기(GMKtec G3 Plus, 16GB 구성 $329.99, 2026년 12월 19일 확인)면 가벼운 Qwen3 4B 비서에 충분합니다',
          '단순한 봇을 넘어서는 상시 가동 로컬 AI 서버를 원한다면 Minisforum UM890 Pro(32GB+1TB 구성 $1,039, 2026년 12월 19일 확인)가 더 나은 투자입니다. 가격은 약 3배지만 여유 공간의 수준 자체가 다릅니다',
          '중국어 품질에는 Qwen3 8B가 추천되는 시작 모델이며, Python에 익숙한 사람이라면 설정에 약 30~60분이 걸립니다',
          '실재하는 위험: 위챗 이용약관은 자동화된 봇을 금지합니다 — 이는 대량 발송 도구가 아니라 개인 생산성 향상을 위한 용도입니다',
          '정확하게 표현한 프라이버시 주장: 메시지 내용은 클라우드 LLM API로 전송되지 않지만, 위챗 자체는 여전히 텐센트의 인프라를 통해 동작합니다',
        ],
      },
      buyIfSkipIf: {
        heading: '살 것인가 / 건너뛸 것인가 — 나에게 맞는 하드웨어 경로',
        body: '무엇이든 구매하기 전에 실제 목표를 하드웨어 등급에 맞춰보세요 — Python 코드보다 이 페이지에서 가장 중요한 결정입니다.',
        items: [
          '**다음 경우 저가형 N150 미니PC(GMKtec G3 Plus 또는 Beelink EQ14)를 구매하세요:** 위챗 비서가 유일한 진지한 로컬 AI 작업이고, Qwen3 4B 모델로 충분하며, 24/7 가동 시 낮은 전력 소비가 속도보다 중요한 경우.',
          '**다음 경우 Ryzen급 기기(Minisforum UM890 Pro)를 구매하세요:** Qwen3 8B나 14B가 반응성 있게 느껴지길 원하고, 나중에 RAG나 문서 검색 등 다른 로컬 서비스를 추가할 계획이 있거나, 재구매 대신 진짜 여유 공간을 원하는 경우.',
          '**다음 경우 이 프로젝트 자체를 건너뛰세요:** macOS/Linux에서 네이티브로 실행해야 하는 경우(WeChatFerry는 Windows 전용), 비공식 통합에 따르는 계정 위험을 감수할 수 없는 경우, 개인 사용 범위를 넘어서는 메시지 양이 필요한 경우.',
        ],
        callouts: [
          { type: 'warning', text: 'WeChatFerry는 더 이상 유지 관리되지 않습니다. [GitHub 저장소](https://github.com/lich0821/WeChatFerry)는 보관 처리(읽기 전용)되었고 마지막 업데이트는 2026년 7월 10일로 3개월이 넘었습니다. 2025년 10월에는 WeChat 3.9.12가 버전이 낮다며 로그인되지 않는다는 [사용자 보고](https://github.com/Hello-Mr-Crab/pywechat/issues/112)도 있었습니다. 구축하거나 장비를 사기 전에 직접 확인하세요.' },
        ],
      },
      overview: {
        heading: '이 가이드로 무엇을 만드는가',
        body: '이 가이드는 위챗 내에서 개인 AI 비서를 구축하는 과정을 단계별로 설명합니다. 이 비서는:\n\n1. 위챗 메시지를 실시간으로 모니터링하고\n2. 수신 메시지를 로컬 Ollama 모델로 전달하며\n3. 하드웨어에 따라 약 3~15초 내에 AI가 생성한 답변을 반환하고\n4. 여러 턴에 걸쳐 대화 맥락을 유지하며\n5. 모든 메시지에 응답하지 않도록 트리거 키워드(예: "@ai")로만 응답합니다 — 특히 그룹 채팅에서 중요합니다\n\n이 구성은 Windows PC 또는 Windows 가상머신에서 동작합니다 — WeChatFerry는 Windows용 위챗 클라이언트에 특화되어 연결되므로 macOS는 네이티브로 지원되지 않습니다. 로컬 LLM은 Ollama를 통해 동작하며 클라우드 API 키가 필요 없습니다. 스택 자체(WeChatFerry, Ollama, Qwen)는 무료이며 오픈소스이므로, 실질적인 비용은 컴퓨터 자체뿐입니다.\n\n이 속도는 실측하지 않은 추정치이며, 긴 답변은 CPU에서 1분 이상 걸릴 수 있습니다.',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: '위챗 봇 아키텍처: 위챗 메시지가 WeChatFerry(Windows DLL 인젝션)를 트리거하고, Python 브리지를 거쳐 Qwen3:8b를 실행하는 Ollama로 라우팅되어, 하드웨어에 따라 약 3~15초 내에 응답합니다 — 모든 단계가 로컬에서 실행되며 클라우드 API 호출은 없습니다. 이 속도는 실측하지 않은 추정치이며, 긴 답변은 CPU에서 1분 이상 걸릴 수 있습니다.',
      },
      officialRoute: {
        heading: '공식 방법: WeChat ClawBot과 로컬 모델',
        body: '**텐센트는 2026년 3월 22일 개인 위챗용 공식 ClawBot 플러그인을 출시했습니다**([IT之家 기사, 중국어](https://www.ithome.com/0/931/431.htm)). [openclaw-weixin 플러그인](https://github.com/Tencent/openclaw-weixin)이 위챗을 OpenClaw에 연결하고, OpenClaw는 내 컴퓨터에서 [Ollama](https://docs.ollama.com/integrations/openclaw)가 제공하는 모델을 사용할 수 있어 클라우드 LLM API가 필요 없습니다. 단계적으로 배포되었으며 출시 당시 iOS 위챗 8.0.70 이상이 필요했습니다. 최신 Node.js와 OpenClaw가 필요하고 지원 버전은 플러그인 README에 있습니다. 명령은 다음과 같습니다.',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**1:1 채팅 전용:** [OpenClaw의 위챗 문서](https://docs.openclaw.ai/channels/wechat)(영어)는 다이렉트 채팅만 안내하며 그룹 채팅은 포함되지 않습니다.',
          '**메시지를 보낼 수 있는 사람 제한:** 같은 문서는 플러그인 2.4.8이 OpenClaw 페어링 어댑터를 등록하지 않아 페어링 명령으로 DM 발신자를 통제할 수 없다고 경고합니다. 사용 중인 버전에서 확인하고 두 번째 계정으로 테스트하세요. 최신 릴리스는 2.4.10이며 OpenClaw의 경고는 2.4.8을 가리키므로 사용 중인 버전에서 직접 확인하세요.',
          '**메모리:** [Ollama는 로컬 모델로 OpenClaw를 쓸 때 컨텍스트 64k 토큰 이상을 권장](https://docs.ollama.com/integrations/openclaw)합니다. 일반 채팅보다 훨씬 많은 메모리가 필요하므로 16GB 기기를 믿기 전에 시험하세요.',
          '**Ollama URL:** `/v1` 없는 기본 주소를 사용하세요. [OpenClaw에 따르면](https://docs.openclaw.ai/providers/ollama) OpenAI 호환 경로는 도구 호출을 깨뜨립니다.',
          '**다른 에이전트:** [CowAgent](https://docs.cowagent.ai/channels/weixin)도 공식 위챗 채널(8.0.69 이상, 1:1)을 사용합니다. 먼저 메시지를 보내는 것은 사용자의 마지막 메시지 후 24시간 이내로 제한되며 로컬 Ollama 모델을 지원합니다.',
        ],
        callouts: [
          { type: 'warning', text: '공식 채널이라도 제한이 없다는 보장은 없으며 메시지는 여전히 텐센트를 거칩니다. [PANews의 ClawBot 약관 요약(중국어)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a)에 따르면 텐센트는 메시지 통로를 제공하고 보안 검사를 하며 IP 주소, 기기, 작업 기록을 남기고 서비스를 제한하거나 종료할 수 있습니다.' },
        ],
      },
      hardwareTiers: {
        heading: '실제로 얼마나 많은 하드웨어가 필요한가',
        body: '**위챗 봇을 실행하는 데 값비싼 AI 머신은 필요 없습니다.** "로컬 AI"라는 단어가 가장 큰 기기를 연상시킨다고 해서가 아니라, 실제로 원하는 모델 크기와 동시 실행 서비스 수에 맞춰 구매하세요.',
        columns: ['등급', 'RAM', '적합한 모델', '최적 용도'],
        rows: [
          { 등급: '예산형', RAM: '16GB', '적합한 모델': 'Qwen3 4B', '최적 용도': '개념 실험, 낮은 사용량의 개인 용도, 간단한 중국어 응답' },
          { 등급: '추천', RAM: '32GB', '적합한 모델': 'Qwen3 8B', '최적 용도': '대부분의 진지한 개인 비서 구축 — 더 긴 대화 기록, 24/7 가동, 더 반응성 있는 응답' },
          { 등급: '고성능 로컬 AI', RAM: '64GB 이상', '적합한 모델': 'Qwen3 14B 이상', '최적 용도': '다중 동시 사용자, RAG, 문서 검색, 에이전트 워크플로, 추가 로컬 AI 서비스' },
        ],
        items: [
          '예산형 구성(16GB RAM, 현행 CPU)은 낮은 사용량의 소규모 비서에는 실제로 충분합니다 — 이 용도에 과잉 투자하지 마세요.',
          '추천 등급(32GB, Ryzen급 CPU)은 진짜 개인 비서를 구축하려는 대부분의 사람에게 적절한 지점입니다 — Qwen3 8B가 위챗 브리지와 Ollama 자체와 함께 편안하게 동작합니다.',
          '고성능 등급은 위챗 봇이 여러 인터페이스 중 하나에 불과한 범용 로컬 AI 서버가 실제 목표인 독자를 위한 것입니다 — 추가 여유가 필요한 것은 RAG, 문서 검색, 다중 서비스이지 봇 자체가 아닙니다.',
        ],
      },
      hardwareRecommendation: {
        heading: '하드웨어 추천: Minisforum UM890 Pro',
        body: '**Minisforum UM890 Pro는 이 프로젝트가 소규모 실험을 넘어 발전할 경우 특히 적합합니다.** AMD Ryzen 9 8945HS(8코어/16스레드)에 Radeon 780M 그래픽, 최대 96GB를 지원하는 DDR5 SO-DIMM 슬롯 2개, PCIe 4.0 M.2 SSD 슬롯 2개, 듀얼 2.5GbE 네트워킹을 결합했습니다. 2026년 12월 19일 확인 기준 [Minisforum 미국 스토어](https://store.minisforum.com/products/minisforum-um890pro-mini-pc)의 가격은 베어본 $479, 32GB+1TB 구성 $1,039입니다(가격은 변동하므로 현재가를 확인하세요).',
        items: [
          '**선택 이유는 순수한 CPU 속도가 아니라 RAM 여유 공간입니다.** 로컬 AI 서버는 운영체제, Ollama, 모델 자체, 대화 기록, 그리고 나중에 추가한다면 임베딩과 데이터베이스를 위한 메모리가 필요합니다. 96GB의 상한은 진짜 성장 여지를 줍니다 — 저가형 N150 기기는 훨씬 낮은 지점에서 한계에 도달합니다.',
          '**SSD 슬롯 2개**로 하나는 운영체제와 애플리케이션 전용, 다른 하나는 모델과 데이터 전용으로 사용할 수 있습니다 — 로컬 AI 서비스를 하나 이상 실행하게 되면 중요해지는 부분입니다.',
          '**듀얼 2.5GbE**는 단순한 위챗 봇에는 불필요하지만, 이 기기가 나중에 네트워크상의 더 넓은 로컬 서버가 된다면 실제로 유용합니다.',
          '**솔직한 단점:** Qwen3 4B나 가벼운 8B 사용에는 이만큼 강력한 기기가 필요하지 않습니다. "저렴한 위챗 봇을 원한다"가 전부라면 이는 과잉 사양입니다 — 아래 예산형 옵션을 참고하세요. "위챗으로 시작해 성장할 수 있는 상시 가동 로컬 AI 서버"가 목표라면, UM890 Pro가 더 정당화하기 쉬운 지출입니다.',
        ],
        affiliateLinks: [
          { label: 'Minisforum UM890 Pro 가격 확인 — 공식 스토어', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '$479–1,039' },
          { label: 'Minisforum UM890 Pro 가격 확인 — Amazon', url: 'https://www.amazon.com/MINISFORUM-UM890-Pro-Computers-5600MHz/dp/B0D9YJLZP6', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: '예산형 대안: N150 미니PC',
        body: '**위챗 비서가 정말로 유일한 진지한 작업이라면, N150 미니PC가 훨씬 저렴하면서도 제 역할을 합니다.** 현실적인 선택지는 두 가지입니다: GMKtec G3 Plus(2026년 12월 19일 확인, [GMKtec EU 스토어](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150) 16GB+512GB €329.99, 미국 스토어 $329.99; RAM은 32GB까지 교체 가능한 DDR4 SO-DIMM으로, 납땜형 경쟁 제품 대비 실질적인 장점입니다)와 Beelink EQ14(2026년 12월 19일 확인, [Beelink 스토어](https://www.bee-link.com/products/beelink-eq14-n150) 16GB+500GB $359; 듀얼 2.5GbE 네트워킹이지만 납땜된 16GB로 제한). 둘 다 동일한 Intel N150을 사용하므로 이 특정 작업에서 어느 한쪽이 다른 쪽을 확실히 앞서지는 않습니다.',
        items: [
          '가격이 가장 중요하고, Qwen3 4B 모델로 충분하며, 매우 낮은 전력 소비를 원하고, 이 기기가 Home Assistant 등 다른 가벼운 서비스도 함께 실행할 예정이라면 N150 기기를 선택하세요.',
          '로컬 AI가 주된 작업이고, Qwen3 8B 이상이 반응성 있게 느껴지길 원하며, 32GB 이상의 RAM을 원하거나, 같은 기기에서 RAG나 여러 로컬 AI 서비스를 실행할 계획이라면 대신 UM890 Pro를 선택하세요.',
          '전체 사양 비교는 [GMKtec G3 Plus 리뷰](/ko/smart-home/gmktec-g3-plus-local-ai-review)와 [Beelink EQ14 리뷰](/ko/smart-home/beelink-eq14-local-ai-review)를, 다른 옵션은 [로컬 AI를 위한 최고의 미니PC 정리](/ko/smart-home/best-mini-pc-home-assistant-local-ai)를 참고하세요.',
        ],
      },
      requirements: {
        heading: '필요 사항',
        body: '시작하기 전에 필요한 하드웨어와 소프트웨어:\n\n- **Windows 10/11** (WeChatFerry 필수 요건 — 이 아키텍처는 근본적으로 Windows 기반입니다)\n- **위챗 PC 클라이언트**(WeChatFerry 방식에만 필요) — GitHub 최신 릴리스(v39.5.2)는 위챗 3.9.12.51에 맞춰져 있으며, 보관 처리된 저장소는 이후 버전을 따라가지 않습니다\n- **Python 3.10 이상**\n- 같은 기기에 **Ollama** 설치\n- CPU에서 Qwen3 8B를 원활하게 실행하려면 **16GB RAM 권장** (8GB는 더 작은 3B 모델에만 해당하는 절대적인 하한선)\n- Qwen3 8B 모델 가중치를 위한 **6~8GB 디스크 공간**\n\n추천하는 시작 모델: **Qwen3:8b** — 중국어 품질이 우수하며, 약 5.2GB(Q4)의 다운로드는 8GB VRAM에 여유롭게 들어가거나 16GB 시스템 RAM으로 CPU에서 그런대로 받아들일 만한 속도로 동작합니다. 이 가이드 전반의 크기 및 속도 수치는 2026년 기준 일반적인 양자화 방식에 근거한 추정치로 취급하고, PromptQuorum이 측정한 벤치마크로 여기지 마세요.',
      },
      installation: {
        heading: '단계별 설치',
        numberedItems: [
          { title: 'Ollama 설치 및 Qwen3 8B 다운로드', whyItMatters: 'ollama.com에서 Ollama를 다운로드하고 실행: `ollama pull qwen3:8b`' },
          { title: '위챗 PC에 로그인', whyItMatters: 'Windows에서 위챗을 열고 QR 코드를 스캔해 로그인합니다. 백그라운드에서 로그인 상태와 실행 상태를 유지하세요.' },
          { title: 'WeChatFerry 설치', whyItMatters: '버전을 고정해 설치하세요: `pip install wcferry==39.5.2.0`. 위챗 PC 3.9.12.51과 함께 사용합니다. PyPI에는 대응하는 GitHub 릴리스가 없는 더 새로운 39.6.0.0도 있으며, DLL 파일 안의 버전 문자열로 볼 때 위챗 3.9.12.56용으로 추정됩니다. 버전을 지정하지 않으면 pip은 이 버전을 설치합니다.' },
          { title: 'Python 메시지 핸들러 생성', whyItMatters: 'WeChatFerry 클라이언트, Ollama HTTP API 호출, 트리거 키워드 확인을 포함한 메시지 라우팅 로직을 갖춘 `wechat_bot.py`를 작성합니다.' },
          { title: '자신에게 보내는 메시지로 테스트', whyItMatters: '"@ai"로 시작하는 위챗 메시지를 자신에게 보내고, CPU에서 약 10~15초 이내에 봇이 응답하는지 확인합니다. 이 속도는 실측하지 않은 추정치이며, 긴 답변은 CPU에서 1분 이상 걸릴 수 있습니다.' },
          { title: '대화 기록 추가', whyItMatters: '연락처별로 최근 10~20개 메시지를 저장하여 다중 턴 대화 맥락을 가능하게 합니다.' },
          { title: '백그라운드 서비스로 실행', whyItMatters: 'NSSM(Non-Sucking Service Manager)을 사용해 Python 스크립트를 자동 시작되는 Windows 서비스로 실행하여, 재부팅 후에도 봇이 계속 동작하게 합니다.' },
        ],
      },
      codeExample: {
        heading: '핵심 Python 코드',
        body: '이 최소한의 동작하는 봇 코드는 WeChatFerry로 메시지를 수신하고 Ollama의 HTTP API로 응답을 생성하며, 모든 메시지에 응답하지 않도록 간단한 다중 턴 메모리와 트리거 키워드를 갖추고 있습니다:\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # 대략 최근 10턴만 유지\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\n이는 의도적으로 최소화한 예제입니다. 프로덕션 수준의 비서라면 메시지 필터링, 오류 처리, 속도 제한, 타임아웃, 로깅, 그룹 채팅 제어, 모델 대체(fallback), 서비스 충돌 시 자동 재시작을 추가해야 합니다.',
        callouts: [
          { type: 'warning', text: '본인의 ID만 허용하세요. 스크립트, 파일, 스마트홈 제어를 연결하기 전에 봇에게 메시지를 보낼 수 있는 사람을 제한하세요. 봇에 접근할 수 있는 사람은 누구나 해당 동작을 실행할 수 있습니다.' },
        ],
      },
      modelChoice: {
        heading: '어떤 Qwen 모델을 사용해야 하는가',
        body: '중국어 위챗 대화에는 Qwen 계열이 자연스러운 출발점입니다. 모델 선택은 응답 품질과 속도에 큰 영향을 미칩니다 — 아래 수치는 일반적인 하드웨어와 양자화에 기반한 추정치이며, PromptQuorum이 실제 기기에서 측정한 벤치마크가 아닙니다. 이 속도는 실측하지 않은 추정치이며, 긴 답변은 CPU에서 1분 이상 걸릴 수 있습니다.',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: '중국어 위챗 응답의 모델별 추정 CPU 속도: Qwen3:4b는 가장 가볍고, Qwen3:8b는 품질과 속도의 균형으로 약 3~5 tok/s, Llama3.1:8b는 비슷한 속도지만 중국어는 더 약하고, Qwen3:14b는 CPU에서 약 1~2 tok/s로 가장 높은 품질을 보입니다. 이 속도는 실측하지 않은 추정치이며, 긴 답변은 CPU에서 1분 이상 걸릴 수 있습니다.',
        columns: ['모델', '대략적 크기 (Q4)', '중국어 품질', '속도 (CPU)', '속도 (8GB VRAM)'],
        rows: [
          { 모델: 'Qwen3:4b', '대략적 크기 (Q4)': '~2.5GB', '중국어 품질': '기기에 따라 다름', '속도 (CPU)': '기기에 따라 다름', '속도 (8GB VRAM)': '기기에 따라 다름' },
          { 모델: 'Qwen3:8b', '대략적 크기 (Q4)': '~5.2GB', '중국어 품질': '우수 — 최적의 시작점', '속도 (CPU)': '3–5 tok/s', '속도 (8GB VRAM)': '30–45 tok/s' },
          { 모델: 'Qwen3:14b', '대략적 크기 (Q4)': '~9GB', '중국어 품질': '최고', '속도 (CPU)': '1–2 tok/s', '속도 (8GB VRAM)': '15–20 tok/s' },
          { 모델: 'Llama3.1:8b', '대략적 크기 (Q4)': '~4.9GB', '중국어 품질': '보통', '속도 (CPU)': '3–5 tok/s', '속도 (8GB VRAM)': '30–45 tok/s' },
        ],
        items: [
          '**대부분의 사용자에게 Qwen3:8b가 합리적인 첫 모델입니다** — 중국어 대화, 요약, 재작성, 질의응답, 간단한 개인 생산성 자동화에 충분한 성능을 제공합니다.',
          '**파일이 RAM에 "들어간다"는 이유만으로 모델을 선택하지 마세요 — 들어간다고 빠른 것은 아닙니다.** 대화형 비서에서는 응답 지연이 중요합니다. 기술적으로는 로드되지만 20초 이상 걸려 응답하는 모델은 채팅 앱에서 고장 난 것처럼 느껴집니다.',
          'CPU 전용 하드웨어(N150 기기)에서는 8B 이상 모델의 경우 위 수치보다 눈에 띄게 느린 생성 속도를 예상해야 합니다 — 이것이 바로 Minisforum UM890 Pro가 메워주는 격차입니다.',
        ],
      },
      whatElse: {
        heading: '서버로 그 외에 무엇을 할 수 있는가',
        body: '**바로 이 지점에서 Minisforum UM890 Pro(또는 어떤 Ryzen급 기기든)가 단순한 위챗 봇보다 더 흥미로워집니다.** 상시 가동되는 로컬 AI 기기를 갖추면, 위챗 비서는 채팅 이상의 것에 대한 인터페이스가 될 수 있습니다.',
        items: [
          '**로컬 RAG:** 자신의 문서에 대해 네트워크 밖으로 나가지 않고 질문할 수 있습니다.',
          '**개인 지식 베이스:** 같은 위챗 인터페이스를 통해 노트, PDF, 저장된 정보를 검색합니다.',
          '**자동화:** 위챗 메시지로 스크립트와 로컬 서비스를 트리거합니다.',
          '**Home Assistant:** 스마트홈에 명령을 전송합니다 — [Ollama를 Home Assistant에 연결하기](/ko/smart-home/home-assistant-ollama-integration)를 참고하세요.',
          '**예약 작업:** 일일 요약이나 보고서를 생성합니다.',
          '이는 프로젝트를 "위챗 봇"에서 위챗을 하나의 인터페이스로 삼는 프라이빗 로컬 AI 서버로 재정의합니다 — 다음 단계는 [MCP를 활용한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp)를 참고하세요.',
        ],
      },
      privacy: {
        heading: '프라이버시: 실제로 로컬인 것은 무엇인가',
        body: '**이 구분은 중요하며 과장되기 쉽습니다.** Ollama, Qwen 모델, 프롬프트 처리, 모델 추론, 대화 기록, 그리고 나중에 추가할 수 있는 RAG 데이터베이스는 모두 자신의 기기에서 완전히 동작할 수 있습니다. 변하지 않는 것: 위챗 자체는 여전히 텐센트의 인프라를 통해 동작하며, 이 구성이 위챗을 프라이빗 메시징 플랫폼으로 만들어주지는 않습니다.',
        items: [
          '정확하고 방어 가능한 주장: **로컬 LLM 추론은 비서에게 보내는 내용이 처리를 위해 제3자 클라우드 LLM 제공업체로 전달되지 않는다는 것을 의미합니다.** 이는 실재하는 구체적인 프라이버시 이점입니다.',
          '이 구성이 뒷받침하지 않는 주장: 위챗 커뮤니케이션 전반이 프라이빗하다거나, 텐센트가 자사 플랫폼을 통해 메시지 메타데이터나 내용을 볼 수 없다는 것 — 이는 이 프로젝트가 바꾸지 않는 별개의 문제입니다.',
        ],
      },
      limitations: {
        heading: '제약 사항과 위험',
        body: '**위챗 이용약관은 자동화된 봇, 스크레이퍼, 서드파티 클라이언트를 금지합니다.** WeChatFerry는 비공식 통합이지 공식 위챗 봇 API가 아닙니다 — 위챗의 안티 자동화 시스템에 탐지될 경우 계정 제한이나 정지 위험이 있습니다. 이는 낮은 메시지량의 개인 생산성 향상 용도로만 사용하세요. 스팸, 대량 발송, 자동화된 광고, 원치 않는 접촉에는 사용하지 마세요.',
        items: [
          '**Windows 전용:** WeChatFerry는 Windows DLL 인젝션을 사용해 위챗 프로세스에 연결합니다. macOS나 Linux에서는 네이티브로 동작하지 않습니다. VM(Parallels, VMware Fusion)에서 Windows를 실행하는 것은 가능한 우회 방법이지만 복잡성이 추가됩니다.',
          '**위챗 클라이언트 버전 의존성:** WeChatFerry는 특정 위챗 PC 클라이언트 버전에서만 동작합니다(GitHub 최신 릴리스 v39.5.2 기준 3.9.12.51). 저장소가 보관 처리되었으므로 새 클라이언트 지원은 기대하기 어렵습니다.',
          '**약관 내용:** [중국 본토 계정용 Weixin 소프트웨어 라이선스](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN)는 텐센트가 승인하지 않은 소프트웨어나 플러그인으로 로그인·자동화하는 것을 금지하고(8.2.1.6), 경고, 기능 제한, 계정 정지를 허용합니다(8.5.1). 국제 계정용 [WeChat 이용 제한 정책](https://www.wechat.com/ko/acceptable_use_policy.html)도 자동화 봇과 무단 서드파티 소프트웨어를 금지합니다.',
          '**지연 시간:** 8B 모델의 CPU 전용 추론은 응답당 약 5~15초가 걸리며, 채팅 맥락에서는 느리게 느껴질 수 있습니다. 8GB급 GPU나 Ryzen의 iGPU는 이를 상당히 줄여줍니다. 이 속도는 실측하지 않은 추정치이며, 긴 답변은 CPU에서 1분 이상 걸릴 수 있습니다.',
          '**계정 위험은 이론이 아니라 실재합니다.** 메시지량을 낮고 개인적인 수준으로 유지하고, 비공식 자동화를 사용함으로써 어느 정도의 위험을 감수하고 있다는 점을 이해하세요 — 이는 공식적으로 승인된 통합이 아닙니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: '공식 ClawBot 출시 기사(중국어).' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'MIT 라이선스 텐센트 플러그인, 요구 사항과 설치 명령.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: '1:1 채팅 범위와 접근 제어 경고(영어).' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Ollama 설정과 권장 컨텍스트(영어).' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'Ollama 기본 URL과 도구 호출(영어).' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: '위챗 채널, 24시간 제한, 지원 클라이언트(영어).' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'ClawBot 약관의 2차 요약(중국어).' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: '중국 본토 계정용 라이선스(중국어).' },
          { url: 'https://www.wechat.com/ko/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: '국제 계정의 봇·서드파티 소프트웨어 규정.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: '저장소 상태(보관 처리).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'GitHub 최신 릴리스와 대응 위챗 버전.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Python 패키지와 최신 버전.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: '구버전 클라이언트 로그인 거부에 관한 사용자 보고.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: '미국 가격, 2026년 12월 19일 확인.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'EU 가격, 2026년 12월 19일 확인.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'G3 Plus EU 가격, 2026년 12월 19일 확인.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'EQ14 미국 가격, 2026년 12월 19일 확인.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Qwen3 다운로드 크기.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: '이 위챗 봇은 Mac에서도 동작하나요?', a: '네이티브로는 동작하지 않습니다. WeChatFerry는 Windows가 필요하며 DLL 인젝션을 통해 Windows용 위챗 PC 클라이언트에 연결합니다. macOS 사용자는 가상머신(Parallels 또는 VMware Fusion)에서 Windows를 실행하여 이 구성을 사용할 수 있지만 복잡성이 추가됩니다. 공식 ClawBot 방식은 OpenClaw를 통해 동작하며 OpenClaw는 macOS와 Linux에도 설치할 수 있습니다.' },
            { q: '봇을 사용하면 위챗 계정이 정지될 수 있나요?', a: '위챗 이용약관은 자동화된 봇을 금지합니다. 자동화 도구 사용이 탐지된 계정은 일시 정지나 영구 차단의 위험이 있습니다. 낮은 메시지량의 개인 생산성 향상 용도로만 사용하세요 — 계정 위험은 실재하며, 이는 공식적으로 승인된 통합이 아닙니다. 중국 본토 계정용 라이선스는 무단 소프트웨어 사용에 대해 경고, 기능 제한, 정지를 허용합니다.' },
            { q: '중국어 위챗 메시지에 가장 적합한 Ollama 모델은?', a: '대부분의 사용자에게는 Qwen3 8B가 품질과 속도의 최적 균형을 제공합니다 — 중국어 이해력이 뛰어나며, 약 5.2GB(Q4)의 모델은 8GB VRAM에 들어가거나 16GB CPU RAM에서 받아들일 만한 속도로 동작합니다.' },
            { q: '봇이 그룹 채팅을 처리할 수 있나요?', a: '네. WeChatFerry는 방 ID와 함께 그룹 메시지를 노출합니다. `msg.roomid`로 봇이 응답해야 할 그룹을 필터링하고, 모든 그룹 메시지에 반응하지 않도록 명시적인 트리거 키워드(예: "@ai")를 요구하세요. 공식 ClawBot 플러그인은 1:1 채팅만 안내합니다.' },
            { q: '이 프로젝트에 실제로 필요한 하드웨어는 무엇인가요?', a: '가벼운 Qwen3 4B 비서라면 16GB RAM을 갖춘 현행 Windows PC로 충분합니다 — GMKtec G3 Plus 같은 저가형 N150 미니PC(16GB 구성 $329.99, 2026년 12월 19일 확인)가 이를 충족합니다. Qwen3 8B가 반응성 있게 느껴지고 24/7 상시 가동을 원한다면, 32GB RAM과 Ryzen급 CPU가 더 나은 투자입니다 — 이 등급에서 저희의 선택은 Minisforum UM890 Pro(32GB+1TB 구성 $1,039, 2026년 12월 19일 확인)입니다.' },
            { q: 'Minisforum UM890 Pro는 위챗 봇에 과잉 사양인가요?', a: 'Qwen3 4B로 동작하는 단순한 위챗 봇이라면 그렇습니다 — 저가형 N150 기기로 충분하며 가격도 약 3분의 1입니다. 32~96GB RAM, 여러 모델, RAG, 봇 외 다른 서비스를 갖춘 범용 로컬 AI 서버로는 UM890 Pro가 훨씬 정당화하기 쉽습니다.' },
            { q: '로컬 LLM 추론이 위챗을 프라이빗하게 만들어주나요?', a: '아닙니다. 그리고 이 구분은 중요합니다. 로컬 추론은 메시지 내용이 처리를 위해 제3자 클라우드 LLM 제공업체로 전송되지 않는다는 것을 의미합니다. 이것이 위챗 자체를 프라이빗 통신 플랫폼으로 만들어주지는 않습니다 — AI 모델이 어디서 동작하든 위챗은 여전히 텐센트 자체 인프라를 통해 동작합니다.' },
            { q: '이것은 공식 위챗 통합인가요?', a: '아닙니다. WeChatFerry는 비공식 자동화/통합 방식이며 공식 위챗 봇 API가 아닙니다. 신중하게 사용하고, 메시지량을 낮고 개인적인 수준으로 유지하며, 모든 비공식 자동화에 따르는 계정 위험을 이해하세요. 텐센트의 공식 방법은 위에서 설명한 ClawBot 플러그인입니다.' },
            { q: '로컬 LLM으로 위챗 봇을 만들려면 어떻게 해야 하나요?', a: '먼저 텐센트의 ClawBot 플러그인을 사용해 보세요. WeChatFerry는 보관 처리되었고 계정 위험이 더 큽니다. WeChatFerry 방식의 경우: WeChatFerry(Windows)로 위챗 PC 클라이언트에 연결하고, 로컬 HTTP API를 통해 Ollama에 연결한 뒤, 메시지를 Qwen3 모델로 전달합니다. Python 사용 시 설정에 약 30~60분이 걸립니다.' },
            { q: 'WeChatFerry 없이 위챗을 로컬 모델에 연결할 수 있나요?', a: '네, 계정에서 텐센트 ClawBot 플러그인을 사용할 수 있다면 가능합니다. 위챗을 OpenClaw에 연결하고 OpenClaw는 내 컴퓨터의 Ollama에서 모델을 실행할 수 있습니다. 1:1 채팅이 대상이며 메시지는 여전히 텐센트 서버를 거칩니다.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': '이 위챗 봇은 Mac에서도 동작하나요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '네이티브로는 동작하지 않습니다. WeChatFerry는 Windows가 필요하며 DLL 인젝션을 통해 Windows용 위챗 PC 클라이언트에 연결합니다. macOS 사용자는 가상머신(Parallels 또는 VMware Fusion)에서 Windows를 실행하여 이 구성을 사용할 수 있지만 복잡성이 추가됩니다. 공식 ClawBot 방식은 OpenClaw를 통해 동작하며 OpenClaw는 macOS와 Linux에도 설치할 수 있습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '봇을 사용하면 위챗 계정이 정지될 수 있나요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '위챗 이용약관은 자동화된 봇을 금지합니다. 자동화 도구 사용이 탐지된 계정은 일시 정지나 영구 차단의 위험이 있습니다. 낮은 메시지량의 개인 생산성 향상 용도로만 사용하세요 — 계정 위험은 실재하며, 이는 공식적으로 승인된 통합이 아닙니다. 중국 본토 계정용 라이선스는 무단 소프트웨어 사용에 대해 경고, 기능 제한, 정지를 허용합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '중국어 위챗 메시지에 가장 적합한 Ollama 모델은?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '대부분의 사용자에게는 Qwen3 8B가 품질과 속도의 최적 균형을 제공합니다 — 중국어 이해력이 뛰어나며, 약 5.2GB(Q4)의 모델은 8GB VRAM에 들어가거나 16GB CPU RAM에서 받아들일 만한 속도로 동작합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '봇이 그룹 채팅을 처리할 수 있나요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '네. WeChatFerry는 방 ID와 함께 그룹 메시지를 노출합니다. `msg.roomid`로 봇이 응답해야 할 그룹을 필터링하고, 모든 그룹 메시지에 반응하지 않도록 명시적인 트리거 키워드(예: "@ai")를 요구하세요. 공식 ClawBot 플러그인은 1:1 채팅만 안내합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '이 프로젝트에 실제로 필요한 하드웨어는 무엇인가요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '가벼운 Qwen3 4B 비서라면 16GB RAM을 갖춘 현행 Windows PC로 충분합니다 — GMKtec G3 Plus 같은 저가형 N150 미니PC(16GB 구성 $329.99, 2026년 12월 19일 확인)가 이를 충족합니다. Qwen3 8B가 반응성 있게 느껴지고 24/7 상시 가동을 원한다면, 32GB RAM과 Ryzen급 CPU가 더 나은 투자입니다 — 이 등급에서 저희의 선택은 Minisforum UM890 Pro(32GB+1TB 구성 $1,039, 2026년 12월 19일 확인)입니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Minisforum UM890 Pro는 위챗 봇에 과잉 사양인가요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Qwen3 4B로 동작하는 단순한 위챗 봇이라면 그렇습니다 — 저가형 N150 기기로 충분하며 가격도 약 3분의 1입니다. 32~96GB RAM, 여러 모델, RAG, 봇 외 다른 서비스를 갖춘 범용 로컬 AI 서버로는 UM890 Pro가 훨씬 정당화하기 쉽습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '로컬 LLM 추론이 위챗을 프라이빗하게 만들어주나요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '아닙니다. 그리고 이 구분은 중요합니다. 로컬 추론은 메시지 내용이 처리를 위해 제3자 클라우드 LLM 제공업체로 전송되지 않는다는 것을 의미합니다. 이것이 위챗 자체를 프라이빗 통신 플랫폼으로 만들어주지는 않습니다 — AI 모델이 어디서 동작하든 위챗은 여전히 텐센트 자체 인프라를 통해 동작합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '이것은 공식 위챗 통합인가요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '아닙니다. WeChatFerry는 비공식 자동화/통합 방식이며 공식 위챗 봇 API가 아닙니다. 신중하게 사용하고, 메시지량을 낮고 개인적인 수준으로 유지하며, 모든 비공식 자동화에 따르는 계정 위험을 이해하세요. 텐센트의 공식 방법은 위에서 설명한 ClawBot 플러그인입니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '로컬 LLM으로 위챗 봇을 만들려면 어떻게 해야 하나요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '먼저 텐센트의 ClawBot 플러그인을 사용해 보세요. WeChatFerry는 보관 처리되었고 계정 위험이 더 큽니다. WeChatFerry 방식의 경우: WeChatFerry(Windows)로 위챗 PC 클라이언트에 연결하고, 로컬 HTTP API를 통해 Ollama에 연결한 뒤, 메시지를 Qwen3 모델로 전달합니다. Python 사용 시 설정에 약 30~60분이 걸립니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'WeChatFerry 없이 위챗을 로컬 모델에 연결할 수 있나요?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '네, 계정에서 텐센트 ClawBot 플러그인을 사용할 수 있다면 가능합니다. 위챗을 OpenClaw에 연결하고 OpenClaw는 내 컴퓨터의 Ollama에서 모델을 실행할 수 있습니다. 1:1 채팅이 대상이며 메시지는 여전히 텐센트 서버를 거칩니다.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'ko',
      name: '로컬 LLM으로 위챗 봇 만들기',
      step: [
        { '@type': 'HowToStep', name: 'Ollama 설치 및 Qwen3 8B 다운로드', text: 'Ollama를 다운로드하고 실행: ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: '위챗 PC에 로그인', text: 'Windows에서 위챗을 열고 로그인 상태를 유지' },
        { '@type': 'HowToStep', name: 'WeChatFerry 설치', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Python 메시지 핸들러 생성', text: '트리거 키워드와 대화 기록을 갖춘 위챗 메시지를 Ollama API로 라우팅하는 봇 코드 작성' },
        { '@type': 'HowToStep', name: '테스트 및 서비스로 실행', text: '자신에게 보내는 메시지로 테스트한 뒤 NSSM으로 Windows 백그라운드 서비스로 실행' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: '로컬 LLM으로 위챗 봇 만들기: 프라이빗 AI 개인 비서 구축 (2026)', description: '로컬 LLM 위챗 비서: 텐센트 공식 ClawBot과 Ollama, 또는 보관 처리된 WeChatFerry. 설정 방법, 계정 위험, 하드웨어 가격을 정리했습니다.', url: 'https://www.promptquorum.com/ko/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'ko', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[위챗 로컬 LLM 통합 가이드 — 3가지 통합 패턴](/ko/power-local-llm/wechat-local-llm-integration-2026) — 개발자를 위한 웹훅, WeChatFerry, 미니PC 서버 패턴',
        '[MCP를 활용한 로컬 AI 에이전트 2026](/ko/power-local-llm/local-ai-agents-with-mcp) — 위챗을 넘어 도구 호출과 자동화로 로컬 LLM을 확장',
        '[GMKtec G3 Plus 리뷰](/ko/smart-home/gmktec-g3-plus-local-ai-review) — 예산형 하드웨어 옵션, 전체 사양',
        '[Minisforum UM890 Pro 리뷰](/ko/smart-home/minisforum-um890-pro-local-ai-review) — 추천 하드웨어 옵션, 전체 사양',
        '[상시 가동 Ollama 서버를 위한 최고의 미니PC](/ko/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 24/7 위챗 봇 서버를 위한 하드웨어 옵션',
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-pt.webp',
    title: 'Bot do WeChat com LLM local: crie um assistente de IA privado (2026)',
    seoTitle: 'Bot do WeChat com LLM local: guia de assistente pessoal 2026',
    metaDescription: 'Assistente do WeChat com LLM local: o ClawBot oficial da Tencent com Ollama ou o WeChatFerry arquivado. Instalação, riscos da conta e preços atuais.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**Sim. Com Ollama e Qwen3 você roda um assistente do WeChat no seu próprio PC, sem API de LLM na nuvem.** Use o plugin oficial ClawBot da Tencent (conversas individuais) ou, no Windows, o antigo WeChatFerry, arquivado e com mais risco para a conta.',
    quickAnswerTop: {
      pt: {
        question: 'Como eu crio um bot do WeChat com um LLM local?',
        answer: 'Experimente primeiro o plugin ClawBot da Tencent; o WeChatFerry está arquivado e traz mais risco para a conta. No caminho WeChatFerry: use o WeChatFerry (somente Windows) para se conectar ao cliente do WeChat no PC, conecte-o ao Ollama via API HTTP local e encaminhe as mensagens recebidas para um modelo Qwen3. A configuração leva de 30 a 60 minutos para quem tem familiaridade com Python. A decisão de hardware importa mais que o código: um mini PC N150 econômico basta para um assistente leve; uma máquina classe Ryzen vale a pena se você quer um verdadeiro servidor de IA local sempre ativo.',
        bullets: [
          'WeChatFerry: uma biblioteca que se conecta ao WeChat no Windows. O repositório está arquivado (última atualização em 10 de julho de 2026); a última versão no GitHub corresponde ao cliente WeChat 3.9.12.51',
          'Ollama: mecanismo de LLM local (o Qwen3 8B é o modelo inicial recomendado para chinês)',
          'Ponte em Python: cuida do roteamento de mensagens, da palavra-chave de gatilho e da formatação das respostas',
          'Memória de conversa: guarda o histórico recente por contato para permitir diálogos de múltiplas interações',
          'Escopo de privacidade: o conteúdo das mensagens não é enviado a um provedor de LLM na nuvem — o WeChat em si continua rodando na infraestrutura da Tencent, e essa configuração não muda isso',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: 'Experimente primeiro o plugin ClawBot da Tencent; o WeChatFerry está arquivado e traz mais risco para a conta. Crie um assistente pessoal do WeChat com WeChatFerry e Ollama no Windows — o LLM roda localmente, e o conteúdo das mensagens nunca chega a uma API de IA na nuvem.' },
      { type: 'plain-terms', text: 'Este guia mostra como conectar o WeChat a um modelo de IA local para que ele responda automaticamente a mensagens, responda perguntas e atue como assistente pessoal dentro do aplicativo do WeChat, usando um modelo que roda no seu próprio computador em vez dos servidores em nuvem de uma empresa.' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro (servidor de IA local recomendado)', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: 'US$ 479–1.039 (loja dos EUA; no Brasil há impostos)' },
      { productName: 'GMKtec G3 Plus (opção econômica)', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: 'US$ 329,99 (16 GB, loja dos EUA)' },
    ],
    sections: {
      disclosure: {
        heading: 'Divulgação',
        body: 'Esta página contém links de produtos, não links de afiliados — a PromptQuorum não está inscrita em nenhum programa de afiliados, e os links desta página não carregam nenhuma tag de afiliado; eles não geram nenhuma comissão sobre cliques ou compras. Linkamos para a loja do fabricante e para grandes varejistas porque são os canais de compra reais para este hardware. WeChatFerry, Ollama e Qwen são softwares gratuitos e de código aberto — nada nesta página é conteúdo pago. Nada abaixo descreve um teste prático desta configuração específica pela PromptQuorum — os números de desempenho de hardware são estimativas aproximadas não verificadas, não medidas pela PromptQuorum.',
      },
      tldr: {
        isTldr: true,
        items: [
          'Há dois caminhos com um modelo local: o plugin oficial ClawBot da Tencent com OpenClaw e Ollama (conversas individuais) ou WeChatFerry + Ollama + Qwen3 no Windows, cujo repositório já está arquivado',
          'Compre o hardware pela tarefa real: uma máquina N150 econômica (GMKtec G3 Plus, US$ 329,99 com 16 GB na loja dos EUA, verificado em 19 de dezembro de 2026) já basta para um assistente leve com Qwen3 4B',
          'Para um servidor de IA local sempre ativo que cresça além de um bot simples, o Minisforum UM890 Pro (US$ 1.039 com 32 GB e 1 TB na loja dos EUA, verificado em 19 de dezembro de 2026) é o melhor investimento: cerca de 3 vezes o preço, mas outra classe de capacidade',
          'O Qwen3 8B é o modelo inicial recomendado para qualidade em chinês; a configuração leva de 30 a 60 minutos para quem tem familiaridade com Python',
          'Risco real: os termos de uso do WeChat proíbem bots automatizados — isso é uso de produtividade pessoal, não uma ferramenta de envio em massa',
          'Alegação de privacidade, formulada com precisão: o conteúdo das mensagens não vai para uma API de LLM na nuvem — o WeChat em si continua rodando pela infraestrutura da Tencent',
        ],
      },
      buyIfSkipIf: {
        heading: 'Compre se / Pule se — qual caminho de hardware combina com você',
        body: 'Combine seu objetivo real com um nível de hardware antes de comprar qualquer coisa — essa é a decisão mais importante desta página, mais do que o código em Python.',
        items: [
          '**Compre um mini PC N150 econômico (GMKtec G3 Plus ou Beelink EQ14) se:** o assistente do WeChat é sua única carga séria de IA local, um modelo Qwen3 4B já é suficiente para você, e o baixo consumo de energia em operação 24/7 importa mais que a velocidade.',
          '**Compre uma máquina classe Ryzen (Minisforum UM890 Pro) se:** você quer que o Qwen3 8B ou 14B pareça responsivo, planeja adicionar RAG, busca em documentos ou outros serviços locais depois, ou quer folga de verdade em vez de comprar duas vezes.',
          '**Pule este projeto por completo se:** precisa rodá-lo nativamente em macOS/Linux (o WeChatFerry é exclusivo do Windows), não está disposto a aceitar o risco de conta de uma integração não oficial, ou precisa de um volume de mensagens além do uso pessoal.',
        ],
        callouts: [
          { type: 'warning', text: 'O WeChatFerry não é mais mantido: o [repositório no GitHub](https://github.com/lich0821/WeChatFerry) está arquivado (somente leitura), com a última atualização em 10 de julho de 2026, há mais de três meses. Um usuário [relatou](https://github.com/Hello-Mr-Crab/pywechat/issues/112) em outubro de 2025 que o WeChat 3.9.12 recusava o login por ser antigo. Teste antes de construir ou comprar em função dele.' },
        ],
      },
      overview: {
        heading: 'O que este guia constrói',
        body: 'Este guia explica passo a passo como construir um assistente pessoal de IA dentro do WeChat que:\n\n1. monitora suas mensagens do WeChat em tempo real\n2. encaminha as mensagens recebidas para um modelo local do Ollama\n3. devolve respostas geradas por IA em cerca de 3 a 15 segundos, dependendo do hardware\n4. mantém o contexto da conversa ao longo de múltiplas interações\n5. só responde quando ativado por uma palavra-chave (ex.: "@ai"), para evitar responder a toda mensagem, especialmente em grupos\n\nA configuração roda em um PC com Windows ou em uma máquina virtual Windows — o WeChatFerry se conecta especificamente ao cliente do WeChat para Windows, então o macOS não tem suporte nativo. O LLM local roda via Ollama; nenhuma chave de API na nuvem é necessária, e o stack em si (WeChatFerry, Ollama, Qwen) é gratuito e de código aberto. O único custo real é o computador.\n\nEssas velocidades são estimativas não medidas; respostas longas podem levar um minuto ou mais na CPU.',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: 'Arquitetura do bot do WeChat: uma mensagem do WeChat aciona o WeChatFerry (injeção de DLL no Windows), roteada por uma ponte em Python até o Ollama executando o Qwen3:8b, com resposta em cerca de 3 a 15 segundos dependendo do hardware — cada etapa roda localmente, sem nenhuma chamada de API na nuvem. Essas velocidades são estimativas não medidas; respostas longas podem levar um minuto ou mais na CPU.',
      },
      officialRoute: {
        heading: 'O caminho oficial: WeChat ClawBot com um modelo local',
        body: '**Em 22 de março de 2026, a Tencent lançou um plugin ClawBot oficial para o WeChat pessoal** ([reportagem do IT之家, em chinês](https://www.ithome.com/0/931/431.htm)). O [plugin openclaw-weixin](https://github.com/Tencent/openclaw-weixin) conecta o WeChat ao OpenClaw, que pode usar um modelo servido pelo [Ollama](https://docs.ollama.com/integrations/openclaw) no seu computador, sem API de LLM na nuvem. A liberação foi gradual e exigia no lançamento o WeChat 8.0.70 ou superior no iOS. Você precisa de Node.js e OpenClaw atualizados; o README do plugin lista as versões aceitas. Os comandos:',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**Só conversas individuais:** a [página do WeChat no OpenClaw](https://docs.openclaw.ai/channels/wechat) (em inglês) anuncia mensagens diretas, não grupos.',
          '**Limite quem pode escrever:** a mesma página avisa que o plugin 2.4.8 não registra um adaptador de pareamento do OpenClaw, então esses comandos não controlam quem envia mensagens diretas. Confira na sua versão e teste de uma segunda conta. A versão mais recente é a 2.4.10; o aviso do OpenClaw cita a 2.4.8, então teste a sua versão.',
          '**Memória:** o [Ollama recomenda pelo menos 64k tokens de contexto](https://docs.ollama.com/integrations/openclaw) para o OpenClaw com modelos locais, o que exige bem mais memória que um chat simples. Teste antes de contar com uma máquina de 16 GB.',
          '**URL do Ollama:** use o endereço nativo sem `/v1`; o [OpenClaw avisa](https://docs.openclaw.ai/providers/ollama) que o caminho compatível com OpenAI quebra a chamada de ferramentas.',
          '**Agente alternativo:** o [CowAgent](https://docs.cowagent.ai/channels/weixin) também usa o canal oficial do WeChat (8.0.69 ou superior, conversas individuais). Só envia mensagens por conta própria nas 24 horas após a sua última mensagem e aceita modelos locais do Ollama.',
        ],
        callouts: [
          { type: 'warning', text: 'Um canal oficial não garante que não haverá restrições, e as mensagens continuam passando pela Tencent. Segundo o [resumo dos termos do ClawBot feito pelo PANews (em chinês)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a), a Tencent fornece o canal de mensagens, faz verificações de segurança, registra IP, dispositivo e operações e pode limitar ou encerrar o serviço.' },
        ],
      },
      hardwareTiers: {
        heading: 'De quanto hardware você realmente precisa?',
        body: '**Você não precisa de uma máquina de IA cara só para rodar um bot do WeChat.** Compre com base no tamanho de modelo e no número de serviços simultâneos que você realmente quer, não porque as palavras "IA local" sugerem a maior máquina disponível.',
        columns: ['Nível', 'RAM', 'Modelo que cabe', 'Melhor para'],
        rows: [
          { Nível: 'Econômico', RAM: '16 GB', 'Modelo que cabe': 'Qwen3 4B', 'Melhor para': 'Testar o conceito, uso pessoal de baixo volume, respostas simples em chinês' },
          { Nível: 'Recomendado', RAM: '32 GB', 'Modelo que cabe': 'Qwen3 8B', 'Melhor para': 'A maioria das instalações sérias — mais histórico, operação 24/7, respostas mais rápidas' },
          { Nível: 'IA local pesada', RAM: '64 GB+', 'Modelo que cabe': 'Qwen3 14B e maiores', 'Melhor para': 'Vários usuários simultâneos, RAG, busca em documentos, fluxos de agentes, serviços adicionais de IA local' },
        ],
        items: [
          'Uma configuração econômica (16 GB de RAM, qualquer CPU moderna) é realmente suficiente para um assistente pequeno de baixo volume — não invista além disso para esse uso.',
          'O nível recomendado (32 GB, CPU classe Ryzen) é o ponto certo para a maioria de quem quer construir um assistente pessoal de verdade — o Qwen3 8B roda confortavelmente ali, junto com a ponte do WeChat e o próprio Ollama.',
          'O nível pesado é para leitores cujo objetivo real é um servidor de IA local de uso geral, no qual o bot do WeChat é apenas uma interface entre várias — RAG, busca em documentos e múltiplos serviços é que precisam dessa folga extra, não o bot em si.',
        ],
      },
      hardwareRecommendation: {
        heading: 'Nossa recomendação de hardware: Minisforum UM890 Pro',
        body: '**O Minisforum UM890 Pro é especialmente adequado se este projeto for crescer além de um pequeno experimento.** Ele combina um AMD Ryzen 9 8945HS (8 núcleos/16 threads) com gráficos Radeon 780M, dois slots SO-DIMM DDR5 com suporte a até 96 GB, dois slots SSD M.2 PCIe 4.0 e rede dupla de 2,5GbE. Em 19 de dezembro de 2026, a [loja da Minisforum nos EUA](https://store.minisforum.com/products/minisforum-um890pro-mini-pc) lista US$ 479 (barebone) e US$ 1.039 com 32 GB e 1 TB (preços voláteis). No Brasil, impostos de importação e câmbio mudam o total; confira o preço antes de comprar.',
        items: [
          '**A folga de RAM é o motivo real para escolhê-lo, não apenas a velocidade da CPU.** Um servidor de IA local precisa de memória para o sistema operacional, o Ollama, o modelo em si, o histórico de conversa e — se você adicionar depois — embeddings e um banco de dados. Um teto de 96 GB dá espaço real para crescer; uma máquina N150 econômica estanca bem abaixo disso.',
          '**Dois slots de SSD** permitem dedicar um ao sistema operacional e aplicativos, e o segundo a modelos e dados — relevante assim que você roda mais de um serviço de IA local.',
          '**A rede dupla 2,5GbE** é desnecessária para um bot simples do WeChat, mas útil se a máquina virar depois um servidor local mais amplo na sua rede.',
          '**A desvantagem honesta:** você não precisa de tanta máquina para o Qwen3 4B ou uso leve do 8B. Se "eu quero um bot do WeChat barato" é todo o objetivo, isso é superdimensionado — veja a opção econômica abaixo. Se o objetivo é "um servidor de IA local sempre ativo que começa com o WeChat e pode crescer", o UM890 Pro é o gasto mais defensável.',
        ],
        affiliateLinks: [
          { label: 'Ver preço do Minisforum UM890 Pro — loja oficial', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: 'US$ 479–1.039' },
          { label: 'Ver preço do Minisforum UM890 Pro — Amazon', url: 'https://www.amazon.com/MINISFORUM-UM890-Pro-Computers-5600MHz/dp/B0D9YJLZP6', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: 'Alternativa econômica: mini PC N150',
        body: '**Se o assistente do WeChat é realmente sua única carga séria, um mini PC N150 é bem mais barato e ainda dá conta do recado.** Duas opções reais: o GMKtec G3 Plus (a RAM é um SO-DIMM DDR4 substituível até 32 GB, uma vantagem real sobre rivais com RAM soldada) e o Beelink EQ14 (rede dupla 2,5GbE, mas limitado a 16 GB soldados). Ambos usam o mesmo Intel N150, então nenhum supera claramente o outro nessa tarefa específica. Em 19 de dezembro de 2026, o G3 Plus 16 GB/512 GB custava US$ 329,99 na loja da GMKtec nos EUA ([loja europeia](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150): €329,99) e o EQ14 16 GB/500 GB, US$ 359 na [loja da Beelink](https://www.bee-link.com/products/beelink-eq14-n150). Os preços no Brasil são bastante voláteis por causa de impostos de importação e câmbio — confira o preço atual em lojas brasileiras antes de comprar.',
        items: [
          'Escolha uma máquina N150 se: o preço é o mais importante, um modelo Qwen3 4B já é suficiente para o seu uso, você quer consumo bem baixo, e a máquina também vai rodar o Home Assistant ou outros serviços leves.',
          'Escolha o UM890 Pro em vez disso se: a IA local é a carga principal, você quer que o Qwen3 8B ou maior pareça responsivo, quer 32 GB+ de RAM, ou planeja rodar RAG ou vários serviços de IA local na mesma máquina.',
          'Veja a [análise completa do GMKtec G3 Plus](/pt/smart-home/gmktec-g3-plus-local-ai-review) e a [análise do Beelink EQ14](/pt/smart-home/beelink-eq14-local-ai-review) para as especificações completas, ou o [comparativo dos melhores mini PCs para IA local](/pt/smart-home/best-mini-pc-home-assistant-local-ai) para mais opções.',
        ],
      },
      requirements: {
        heading: 'Requisitos',
        body: 'Hardware e software necessários antes de começar:\n\n- **Windows 10/11** (exigência do WeChatFerry — essa arquitetura é fundamentalmente baseada em Windows)\n- **Cliente do WeChat para PC**, só para o caminho WeChatFerry: a última versão no GitHub (v39.5.2) corresponde ao WeChat 3.9.12.51, e o repositório arquivado não acompanhará versões mais novas\n- **Python 3.10 ou superior**\n- **Ollama** instalado na mesma máquina\n- **16 GB de RAM recomendados** para desempenho fluido do Qwen3 8B na CPU (8 GB é um mínimo rígido, só para um modelo 3B menor)\n- **6 a 8 GB de espaço em disco** para os pesos do modelo Qwen3 8B\n\nModelo inicial recomendado: **Qwen3:8b** — boa qualidade em chinês, e o download de cerca de 5,2 GB (Q4) cabe confortavelmente em 8 GB de VRAM ou roda em ritmo aceitável na CPU com 16 GB de RAM do sistema. Trate os números de tamanho e velocidade deste guia como estimativas baseadas na prática típica de quantização de 2026, não como um benchmark medido pela PromptQuorum.',
      },
      installation: {
        heading: 'Instalação passo a passo',
        numberedItems: [
          { title: 'Instalar o Ollama e baixar o Qwen3 8B', whyItMatters: 'Baixe o Ollama em ollama.com e execute: `ollama pull qwen3:8b`' },
          { title: 'Fazer login no WeChat PC', whyItMatters: 'Abra o WeChat no Windows e escaneie o código QR para fazer login. Mantenha-o logado e rodando em segundo plano.' },
          { title: 'Instalar o WeChatFerry', whyItMatters: 'Instale a versão fixada: `pip install wcferry==39.5.2.0`, e use-a com o WeChat para PC 3.9.12.51. O PyPI também tem uma 39.6.0.0 mais nova sem versão correspondente no GitHub; as strings de versão nos arquivos DLL sugerem que ela se destina ao WeChat 3.9.12.56. Sem fixar a versão, o pip instala essa.' },
          { title: 'Criar o manipulador de mensagens em Python', whyItMatters: 'Crie `wechat_bot.py` com um cliente WeChatFerry, chamadas à API HTTP do Ollama e a lógica de roteamento, incluindo a verificação da palavra-chave de gatilho.' },
          { title: 'Testar com uma mensagem para si mesmo', whyItMatters: 'Envie uma mensagem do WeChat começando com "@ai" para você mesmo e verifique se o bot responde em cerca de 10 a 15 segundos na CPU. Essas velocidades são estimativas não medidas; respostas longas podem levar um minuto ou mais na CPU.' },
          { title: 'Adicionar memória de conversa', whyItMatters: 'Armazene as últimas 10 a 20 mensagens por contato para permitir contexto de conversa em múltiplas interações.' },
          { title: 'Rodar como serviço em segundo plano', whyItMatters: 'Use o NSSM (Non-Sucking Service Manager) para rodar o script em Python como um serviço do Windows que inicia automaticamente, para que o bot sobreviva a reinicializações.' },
        ],
      },
      codeExample: {
        heading: 'Código Python principal',
        body: 'O código mínimo funcional usa o WeChatFerry para receber mensagens e a API HTTP do Ollama para gerar respostas, com memória básica de múltiplas interações e uma palavra-chave de gatilho para que o bot não responda a toda mensagem:\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # mantém aproximadamente as últimas 10 interações\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nEste é deliberadamente um exemplo mínimo. Um assistente de qualidade de produção deveria adicionar filtragem de mensagens, tratamento de erros, limitação de taxa, timeouts, registro de logs, controles de grupo, um modelo de fallback e reinício automático em caso de falha.',
        callouts: [
          { type: 'warning', text: 'Permita apenas os seus próprios IDs. Antes de conectar scripts, arquivos ou o controle da casa inteligente, limite quem pode escrever ao bot: qualquer pessoa que chegue até ele pode acionar essas ações.' },
        ],
      },
      modelChoice: {
        heading: 'Qual modelo Qwen você deve usar?',
        body: 'Para conversas em chinês no WeChat, a família Qwen é o ponto de partida óbvio. A escolha do modelo afeta bastante a qualidade e a velocidade das respostas — esses números são estimativas baseadas em hardware e quantização típicos, não um benchmark medido pela PromptQuorum em um aparelho físico. Essas velocidades são estimativas não medidas; respostas longas podem levar um minuto ou mais na CPU.',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: 'Velocidade estimada em CPU por modelo para respostas em chinês no WeChat: o Qwen3:4b é a opção mais leve; o Qwen3:8b equilibra qualidade e velocidade com cerca de 3–5 tok/s; o Llama3.1:8b roda em velocidade parecida com chinês mais fraco; e o Qwen3:14b tem a melhor qualidade, com cerca de 1–2 tok/s na CPU. Essas velocidades são estimativas não medidas; respostas longas podem levar um minuto ou mais na CPU.',
        columns: ['Modelo', 'Tamanho aprox. (Q4)', 'Qualidade em chinês', 'Velocidade (CPU)', 'Velocidade (8 GB VRAM)'],
        rows: [
          { Modelo: 'Qwen3:4b', 'Tamanho aprox. (Q4)': '~2.5 GB', 'Qualidade em chinês': 'Varia conforme o dispositivo', 'Velocidade (CPU)': 'Varia conforme o dispositivo', 'Velocidade (8 GB VRAM)': 'Varia conforme o dispositivo' },
          { Modelo: 'Qwen3:8b', 'Tamanho aprox. (Q4)': '~5,2 GB', 'Qualidade em chinês': 'Excelente — melhor ponto de partida', 'Velocidade (CPU)': '3–5 tok/s', 'Velocidade (8 GB VRAM)': '30–45 tok/s' },
          { Modelo: 'Qwen3:14b', 'Tamanho aprox. (Q4)': '~9 GB', 'Qualidade em chinês': 'Melhor', 'Velocidade (CPU)': '1–2 tok/s', 'Velocidade (8 GB VRAM)': '15–20 tok/s' },
          { Modelo: 'Llama3.1:8b', 'Tamanho aprox. (Q4)': '~4,9 GB', 'Qualidade em chinês': 'Moderada', 'Velocidade (CPU)': '3–5 tok/s', 'Velocidade (8 GB VRAM)': '30–45 tok/s' },
        ],
        items: [
          '**O Qwen3:8b é o primeiro modelo sensato para a maioria dos usuários** — capacidade suficiente para conversa em chinês, resumo, reescrita, perguntas e respostas, e automações simples de produtividade pessoal.',
          '**Não escolha um modelo só porque o arquivo "cabe" na RAM — caber não significa rápido.** Para um assistente de conversa, a latência de resposta importa; um modelo que tecnicamente carrega mas responde em 20 segundos ou mais parece quebrado em um app de chat.',
          'Em hardware só com CPU (uma máquina N150), espere uma geração visivelmente mais lenta que esses números para um modelo de 8B ou maior — exatamente a lacuna que o Minisforum UM890 Pro preenche.',
        ],
      },
      whatElse: {
        heading: 'O que mais o servidor pode fazer?',
        body: '**É aqui que o Minisforum UM890 Pro (ou qualquer máquina classe Ryzen) fica mais interessante que um simples bot do WeChat.** Uma vez que você tem uma máquina de IA local sempre ativa, o assistente do WeChat pode virar a interface para muito mais que bate-papo.',
        items: [
          '**RAG local:** faça perguntas sobre seus próprios documentos sem que eles saiam da sua rede.',
          '**Base de conhecimento pessoal:** pesquise notas, PDFs e informações salvas pela mesma interface do WeChat.',
          '**Automação:** dispare scripts e serviços locais a partir de uma mensagem do WeChat.',
          '**Home Assistant:** envie comandos para sua casa inteligente — veja [Conectar o Ollama ao Home Assistant](/pt/smart-home/home-assistant-ollama-integration).',
          '**Tarefas agendadas:** gere resumos ou relatórios diários.',
          'Isso transforma o projeto de "um bot do WeChat" em um servidor de IA local privado com o WeChat como uma das interfaces — veja [Agentes de IA locais com MCP](/pt/power-local-llm/local-ai-agents-with-mcp) para o próximo passo.',
        ],
      },
      privacy: {
        heading: 'Privacidade: o que é realmente local?',
        body: '**Essa distinção importa e é fácil de exagerar.** O Ollama, o modelo Qwen, o processamento de prompts, a inferência do modelo, o histórico de conversa e um eventual banco de dados RAG podem rodar inteiramente na sua própria máquina. O que não muda: o WeChat em si continua rodando pela infraestrutura da Tencent, e essa configuração não transforma o WeChat em uma plataforma de mensagens privada.',
        items: [
          'A alegação precisa e defensável: **inferência de LLM local significa que o conteúdo que você envia ao seu assistente não é encaminhado a um provedor de LLM na nuvem de terceiros para processamento.** Isso é um benefício real e concreto de privacidade.',
          'O que essa configuração NÃO sustenta: que suas comunicações no WeChat em geral são privadas, ou que a Tencent não consegue ver metadados ou conteúdo de mensagens pela própria plataforma — essa é uma questão separada que este projeto não muda.',
        ],
      },
      limitations: {
        heading: 'Limitações e riscos',
        body: '**Os termos de uso do WeChat proíbem bots automatizados, scrapers e clientes de terceiros.** O WeChatFerry é uma integração não oficial, não uma API oficial de bots do WeChat — usá-lo traz risco de restrição ou suspensão da conta se detectado pelos sistemas antiautomação do WeChat. Use isso apenas para produtividade pessoal em baixo volume; não para spam, envio em massa, publicidade automatizada ou contato não solicitado.',
        items: [
          '**Somente Windows:** o WeChatFerry usa injeção de DLL no Windows para se conectar ao processo do WeChat. Não funciona nativamente em macOS ou Linux; rodar o Windows em uma VM (Parallels, VMware Fusion) é uma alternativa possível, com complexidade adicional.',
          '**Dependência da versão do cliente do WeChat:** o WeChatFerry só funciona com versões específicas do cliente para PC (3.9.12.51 na última versão no GitHub, v39.5.2). O repositório está arquivado, então não espere suporte a clientes mais novos.',
          '**O que dizem os termos:** a [licença de software do Weixin para contas da China continental](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN) proíbe entrar ou automatizar por software ou plugins não autorizados pela Tencent (cláusula 8.2.1.6) e permite advertência, limitação ou banimento (8.5.1). A [política de uso aceitável do WeChat](https://www.wechat.com/pt_BR/acceptable_use_policy.html) para contas internacionais também proíbe bots automatizados e software de terceiros não autorizado.',
          '**Latência:** a inferência somente em CPU em um modelo de 8B leva cerca de 5 a 15 segundos por resposta, o que pode parecer lento em um contexto de chat. Uma GPU classe 8 GB ou uma iGPU Ryzen reduz isso de forma significativa. Essas velocidades são estimativas não medidas; respostas longas podem levar um minuto ou mais na CPU.',
          '**O risco de conta é real, não teórico.** Mantenha o volume de mensagens baixo e pessoal, e saiba que você está aceitando algum risco ao usar uma automação não oficial — isso não é uma integração oficialmente sancionada.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: 'Reportagem sobre o lançamento do ClawBot oficial, em chinês.' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'Plugin da Tencent com licença MIT, requisitos e comandos.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'Escopo de mensagens diretas e aviso de controle de acesso (em inglês).' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'Configuração com Ollama e contexto recomendado (em inglês).' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'URL nativa do Ollama e chamada de ferramentas (em inglês).' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: 'Canal WeChat, janela de 24 horas e clientes aceitos (em inglês).' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'Resumo secundário dos termos do ClawBot, em chinês.' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: 'Licença da Tencent para contas da China continental, em chinês.' },
          { url: 'https://www.wechat.com/pt_BR/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: 'Regras sobre bots e software de terceiros para contas internacionais.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'Situação do repositório (arquivado).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'Última versão no GitHub e versão correspondente do WeChat.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'Pacote Python e versão mais recente.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: 'Relato sobre o cliente antigo recusado no login.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: 'Preços nos EUA, verificados em 19 de dezembro de 2026.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'Preços na UE, verificados em 19 de dezembro de 2026.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'Preço na UE do G3 Plus, verificado em 19 de dezembro de 2026.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'Preço nos EUA do EQ14, verificado em 19 de dezembro de 2026.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'Tamanhos de download do Qwen3.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: 'Esse bot do WeChat funciona no Mac?', a: 'Não nativamente. O WeChatFerry exige Windows e se conecta ao cliente WeChat para Windows via injeção de DLL. Usuários de macOS podem rodar o Windows em uma máquina virtual (Parallels ou VMware Fusion) para usar essa configuração, com complexidade adicional. O caminho oficial ClawBot roda pelo OpenClaw, que também pode ser instalado no macOS e no Linux.' },
            { q: 'Minha conta do WeChat pode ser banida por usar um bot?', a: 'Os termos de uso do WeChat proíbem bots automatizados. Contas detectadas usando ferramentas de automação correm o risco de suspensão temporária ou banimento permanente. Use isso apenas em baixo volume de mensagens para produtividade pessoal — o risco de conta é real, e isso não é uma integração oficialmente sancionada. A licença da Tencent para contas da China continental permite advertência, limitação ou banimento por software não autorizado.' },
            { q: 'Qual é o melhor modelo do Ollama para mensagens do WeChat em chinês?', a: 'Para a maioria dos usuários, o Qwen3 8B oferece o melhor equilíbrio entre qualidade e velocidade — boa compreensão do chinês, e o modelo de cerca de 5,2 GB (Q4) cabe em 8 GB de VRAM ou roda em ritmo aceitável com 16 GB de RAM na CPU.' },
            { q: 'O bot consegue lidar com chats em grupo?', a: 'Sim. O WeChatFerry expõe mensagens de grupo junto com um ID de sala. Filtre via `msg.roomid` em quais grupos o bot deve responder, e exija uma palavra-chave de gatilho explícita (ex.: "@ai") para que ele não responda a toda mensagem do grupo. O plugin oficial ClawBot anuncia apenas conversas individuais.' },
            { q: 'De que hardware eu realmente preciso para este projeto?', a: 'Para um assistente leve com Qwen3 4B, qualquer PC Windows moderno com 16 GB de RAM já basta — um mini PC N150 econômico como o GMKtec G3 Plus cobre isso. Para o Qwen3 8B parecer responsivo e para operação 24/7 permanente, 32 GB de RAM e uma CPU classe Ryzen são o melhor investimento — nossa escolha para esse nível é o Minisforum UM890 Pro (US$ 1.039 com 32 GB e 1 TB na loja dos EUA, verificado em 19 de dezembro de 2026).' },
            { q: 'O Minisforum UM890 Pro é superdimensionado para um bot do WeChat?', a: 'Para um bot simples do WeChat com Qwen3 4B, sim — uma máquina N150 econômica basta e custa uma fração do preço. Para um servidor de IA local de uso geral com 32–96 GB de RAM, vários modelos, RAG e outros serviços além do bot, o UM890 Pro fica muito mais fácil de justificar.' },
            { q: 'A inferência de LLM local torna o WeChat privado?', a: 'Não, e essa distinção é importante. A inferência local significa que o conteúdo das suas mensagens não é enviado a um provedor de LLM na nuvem de terceiros para processamento. Ela não transforma o WeChat em si em uma plataforma de comunicação privada — o WeChat continua rodando pela própria infraestrutura da Tencent, não importa onde o modelo de IA rode.' },
            { q: 'Essa é uma integração oficial do WeChat?', a: 'Não. O WeChatFerry é uma abordagem de automação/integração não oficial, não uma API oficial de bots do WeChat. Use com cautela, mantenha o volume de mensagens baixo e pessoal, e esteja ciente do risco de conta que acompanha qualquer automação não oficial. A opção oficial da Tencent é o plugin ClawBot descrito acima.' },
            { q: 'Como eu crio um bot do WeChat com um LLM local?', a: 'Experimente primeiro o plugin ClawBot da Tencent; o WeChatFerry está arquivado e traz mais risco para a conta. No caminho WeChatFerry: use o WeChatFerry (Windows) para se conectar ao cliente do WeChat no PC, conecte-o ao Ollama via API HTTP local e encaminhe as mensagens para um modelo Qwen3. A configuração leva de 30 a 60 minutos com Python.' },
            { q: 'Posso conectar o WeChat a um modelo local sem o WeChatFerry?', a: 'Sim, se o plugin ClawBot da Tencent estiver disponível na sua conta. Ele conecta o WeChat ao OpenClaw, que pode rodar um modelo no Ollama do seu próprio computador. Cobre conversas individuais, e as mensagens continuam passando pelos servidores da Tencent.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'Esse bot do WeChat funciona no Mac?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não nativamente. O WeChatFerry exige Windows e se conecta ao cliente WeChat para Windows via injeção de DLL. Usuários de macOS podem rodar o Windows em uma máquina virtual (Parallels ou VMware Fusion) para usar essa configuração, com complexidade adicional. O caminho oficial ClawBot roda pelo OpenClaw, que também pode ser instalado no macOS e no Linux.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Minha conta do WeChat pode ser banida por usar um bot?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Os termos de uso do WeChat proíbem bots automatizados. Contas detectadas usando ferramentas de automação correm o risco de suspensão temporária ou banimento permanente. Use isso apenas em baixo volume de mensagens para produtividade pessoal — o risco de conta é real, e isso não é uma integração oficialmente sancionada. A licença da Tencent para contas da China continental permite advertência, limitação ou banimento por software não autorizado.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Qual é o melhor modelo do Ollama para mensagens do WeChat em chinês?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para a maioria dos usuários, o Qwen3 8B oferece o melhor equilíbrio entre qualidade e velocidade — boa compreensão do chinês, e o modelo de cerca de 5,2 GB (Q4) cabe em 8 GB de VRAM ou roda em ritmo aceitável com 16 GB de RAM na CPU.',
            },
          },
          {
            '@type': 'Question',
            'name': 'O bot consegue lidar com chats em grupo?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim. O WeChatFerry expõe mensagens de grupo junto com um ID de sala. Filtre via `msg.roomid` em quais grupos o bot deve responder, e exija uma palavra-chave de gatilho explícita (ex.: "@ai") para que ele não responda a toda mensagem do grupo. O plugin oficial ClawBot anuncia apenas conversas individuais.',
            },
          },
          {
            '@type': 'Question',
            'name': 'De que hardware eu realmente preciso para este projeto?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para um assistente leve com Qwen3 4B, qualquer PC Windows moderno com 16 GB de RAM já basta — um mini PC N150 econômico como o GMKtec G3 Plus cobre isso. Para o Qwen3 8B parecer responsivo e para operação 24/7 permanente, 32 GB de RAM e uma CPU classe Ryzen são o melhor investimento — nossa escolha para esse nível é o Minisforum UM890 Pro (US$ 1.039 com 32 GB e 1 TB na loja dos EUA, verificado em 19 de dezembro de 2026).',
            },
          },
          {
            '@type': 'Question',
            'name': 'O Minisforum UM890 Pro é superdimensionado para um bot do WeChat?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para um bot simples do WeChat com Qwen3 4B, sim — uma máquina N150 econômica basta e custa uma fração do preço. Para um servidor de IA local de uso geral com 32–96 GB de RAM, vários modelos, RAG e outros serviços além do bot, o UM890 Pro fica muito mais fácil de justificar.',
            },
          },
          {
            '@type': 'Question',
            'name': 'A inferência de LLM local torna o WeChat privado?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não, e essa distinção é importante. A inferência local significa que o conteúdo das suas mensagens não é enviado a um provedor de LLM na nuvem de terceiros para processamento. Ela não transforma o WeChat em si em uma plataforma de comunicação privada — o WeChat continua rodando pela própria infraestrutura da Tencent, não importa onde o modelo de IA rode.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Essa é uma integração oficial do WeChat?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não. O WeChatFerry é uma abordagem de automação/integração não oficial, não uma API oficial de bots do WeChat. Use com cautela, mantenha o volume de mensagens baixo e pessoal, e esteja ciente do risco de conta que acompanha qualquer automação não oficial. A opção oficial da Tencent é o plugin ClawBot descrito acima.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Como eu crio um bot do WeChat com um LLM local?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Experimente primeiro o plugin ClawBot da Tencent; o WeChatFerry está arquivado e traz mais risco para a conta. No caminho WeChatFerry: use o WeChatFerry (Windows) para se conectar ao cliente do WeChat no PC, conecte-o ao Ollama via API HTTP local e encaminhe as mensagens para um modelo Qwen3. A configuração leva de 30 a 60 minutos com Python.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Posso conectar o WeChat a um modelo local sem o WeChatFerry?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim, se o plugin ClawBot da Tencent estiver disponível na sua conta. Ele conecta o WeChat ao OpenClaw, que pode rodar um modelo no Ollama do seu próprio computador. Cobre conversas individuais, e as mensagens continuam passando pelos servidores da Tencent.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'pt-BR',
      name: 'Criar um bot do WeChat com um LLM local',
      step: [
        { '@type': 'HowToStep', name: 'Instalar o Ollama e baixar o Qwen3 8B', text: 'Baixe o Ollama e execute: ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'Fazer login no WeChat PC', text: 'Abra o WeChat no Windows e mantenha-se logado' },
        { '@type': 'HowToStep', name: 'Instalar o WeChatFerry', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'Criar o manipulador de mensagens em Python', text: 'Escreva o código do bot para rotear mensagens do WeChat para a API do Ollama, com palavra-chave de gatilho e histórico' },
        { '@type': 'HowToStep', name: 'Testar e rodar como serviço', text: 'Teste com uma mensagem para si mesmo, depois rode como serviço do Windows em segundo plano via NSSM' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'Bot do WeChat com LLM local: crie um assistente de IA privado (2026)', description: 'Assistente do WeChat com LLM local: o ClawBot oficial da Tencent com Ollama ou o WeChatFerry arquivado. Instalação, riscos da conta e preços atuais.', url: 'https://www.promptquorum.com/pt/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'pt-BR', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[Guia de integração do WeChat com LLM local — 3 padrões de integração](/pt/power-local-llm/wechat-local-llm-integration-2026) — padrões de webhook, WeChatFerry e servidor mini PC para desenvolvedores',
        '[Agentes de IA locais com MCP 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — amplie seu LLM local com chamadas de ferramentas e automação além do WeChat',
        '[Análise do GMKtec G3 Plus](/pt/smart-home/gmktec-g3-plus-local-ai-review) — a opção de hardware econômica, especificações completas',
        '[Análise do Minisforum UM890 Pro](/pt/smart-home/minisforum-um890-pro-local-ai-review) — a opção de hardware recomendada, especificações completas',
        '[Melhor mini PC para um servidor Ollama sempre ativo](/pt/prompt-bites/best-mini-pc-for-ollama-server-always-on) — opções de hardware para um servidor de bot do WeChat 24/7',
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/wechat-bot-local-llm-personal-assistant-2026-overview-hero-ar.webp',
    title: 'بوت WeChat بنموذج LLM محلي: بناء مساعد ذكاء اصطناعي شخصي خاص (2026)',
    seoTitle: 'بوت WeChat بنموذج LLM محلي: دليل المساعد الشخصي 2026',
    metaDescription: 'مساعد WeChat بنموذج LLM محلي: إضافة ClawBot الرسمية من Tencent مع Ollama، أو WeChatFerry المؤرشف. طريقة الإعداد ومخاطر الحساب وأسعار الأجهزة.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    leadAnswerBlock: '**نعم. يمكن تشغيل مساعد WeChat على جهازك باستخدام Ollama وQwen3 دون أي API سحابي للنماذج.** استخدم إضافة ClawBot الرسمية من Tencent (محادثات فردية فقط) أو WeChatFerry الأقدم على Windows، وهو مؤرشف ومخاطره على الحساب أعلى.',
    quickAnswerTop: {
      ar: {
        question: 'كيف أبني بوت WeChat بنموذج LLM محلي؟',
        answer: 'جرّب أولًا إضافة ClawBot من Tencent؛ فمشروع WeChatFerry مؤرشف ومخاطره على الحساب أعلى. لطريق WeChatFerry: استخدم WeChatFerry (يعمل على Windows فقط) للاتصال بعميل WeChat لسطح المكتب، ثم اربطه بـ Ollama عبر واجهة HTTP محلية، ووجّه الرسائل الواردة إلى نموذج Qwen3. يستغرق الإعداد نحو 30 إلى 60 دقيقة لمن لديه إلمام بلغة Python. قرار الأجهزة أهم من الكود نفسه: جهاز N150 اقتصادي يكفي لمساعد خفيف؛ أما جهاز من فئة Ryzen فيستحق الاستثمار إذا أردت خادم ذكاء اصطناعي محلي يعمل باستمرار فعلًا.',
        bullets: [
          'WeChatFerry: مكتبة للربط بعميل WeChat على Windows. مستودعها مؤرشف (آخر تحديث 10 يوليو 2026)، وآخر إصدار على GitHub يطابق عميل WeChat رقم 3.9.12.51',
          'Ollama: محرّك LLM محلي (يُنصح بالبدء بـ Qwen3 8B للغة الصينية)',
          'جسر بايثون: يتولى توجيه الرسائل، كلمة التفعيل المحفّزة، وتنسيق الردود',
          'ذاكرة المحادثة: حفظ سجل الرسائل الأخيرة لكل جهة اتصال لتمكين حوار متعدد الأدوار',
          'نطاق الخصوصية: لا يُرسل محتوى الرسائل إلى مزوّد LLM سحابي — لكن WeChat نفسه يظل يعمل عبر بنية Tencent التحتية، وهذا الإعداد لا يغيّر ذلك',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      { type: 'one-sentence', text: 'جرّب أولًا إضافة ClawBot من Tencent؛ فمشروع WeChatFerry مؤرشف ومخاطره على الحساب أعلى. ابنِ مساعدًا شخصيًا على WeChat باستخدام WeChatFerry وOllama على Windows — يعمل النموذج محليًا، ولا يصل محتوى الرسائل أبدًا إلى أي واجهة برمجة تطبيقات ذكاء اصطناعي سحابية.' },
      { type: 'plain-terms', text: 'يوضح هذا الدليل كيفية ربط WeChat بنموذج ذكاء اصطناعي محلي بحيث يرد تلقائيًا على الرسائل، ويجيب عن الأسئلة، ويعمل كمساعد شخصي داخل تطبيق WeChat، باستخدام نموذج يعمل على جهازك الخاص بدلًا من خوادم شركة في السحابة.' },
    ],
    affiliateLinks: [
      { productName: 'Minisforum UM890 Pro (خادم ذكاء اصطناعي محلي موصى به)', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productCategory: 'hardware', priceRange: '$479 (بدون ذاكرة) – $1,039 (مع 32GB و1TB)' },
      { productName: 'GMKtec G3 Plus (خيار اقتصادي)', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor', productCategory: 'hardware', priceRange: '$329.99 (16GB)' },
    ],
    sections: {
      disclosure: {
        heading: 'إفصاح',
        body: 'تحتوي هذه الصفحة على روابط منتجات، وليست روابط تسويق بالعمولة — PromptQuorum غير مسجّلة في أي برنامج تسويق بالعمولة، والروابط في هذه الصفحة لا تحمل أي علامة عمولة؛ ولا تُحقق أي عمولة من النقرات أو المشتريات. نربط بمتجر الشركة المصنّعة وكبار تجار التجزئة لأنها قنوات الشراء الفعلية لهذه الأجهزة. WeChatFerry وOllama وQwen جميعها برمجيات مجانية ومفتوحة المصدر — لا يوجد على هذه الصفحة أي محتوى مدفوع. لا شيء أدناه يصف اختبارًا عمليًا لهذا الإعداد بالتحديد من قِبل PromptQuorum — أرقام أداء الأجهزة تقديرات تقريبية غير متحقق منها، ولم تقِسها PromptQuorum.',
      },
      tldr: {
        isTldr: true,
        items: [
          'هناك طريقان مع نموذج محلي: إضافة ClawBot الرسمية من Tencent مع OpenClaw وOllama (محادثات فردية)، أو WeChatFerry مع Ollama وQwen3 على Windows، ومستودعه الآن مؤرشف',
          'اشترِ الجهاز وفق الاستخدام الفعلي: جهاز N150 اقتصادي (GMKtec G3 Plus، ‏$329.99 بذاكرة 16GB، تم التحقق في 19 ديسمبر 2026) يكفي لمساعد خفيف بنموذج Qwen3 4B',
          'لخادم ذكاء اصطناعي محلي يعمل باستمرار ويتجاوز مجرد بوت بسيط، يُعد Minisforum UM890 Pro (‏$1,039 مع 32GB و1TB، تم التحقق في 19 ديسمبر 2026) الاستثمار الأفضل: بسعر يقارب 3 أضعاف، لكن بمستوى مختلف تمامًا من السعة',
          'يُنصح بالبدء بـ Qwen3 8B لجودة اللغة الصينية؛ يستغرق الإعداد نحو 30 إلى 60 دقيقة لمن لديه إلمام بلغة Python',
          'خطر حقيقي: تحظر شروط استخدام WeChat البوتات الآلية — هذا استخدام لزيادة الإنتاجية الشخصية، وليس أداة إرسال جماعي',
          'ادعاء الخصوصية، بصياغة دقيقة: لا يذهب محتوى الرسائل إلى واجهة برمجة تطبيقات LLM سحابية — لكن WeChat نفسه يظل يعمل عبر بنية Tencent التحتية',
        ],
      },
      buyIfSkipIf: {
        heading: 'اشترِ إذا / تجاوز إذا — أي مسار للأجهزة يناسبك',
        body: 'قبل شراء أي شيء، طابق هدفك الفعلي مع مستوى أجهزة معيّن — هذا هو القرار الأهم في هذه الصفحة، أهم من كود بايثون نفسه.',
        items: [
          '**اختر جهاز N150 المصغّر الاقتصادي (GMKtec G3 Plus أو Beelink EQ14) إذا:** كان مساعد WeChat هو مهمتك الجادة الوحيدة في الذكاء الاصطناعي المحلي، ونموذج Qwen3 4B كافٍ لك، وكان استهلاك الطاقة المنخفض عند التشغيل على مدار الساعة أهم من السرعة.',
          '**اختر جهازًا من فئة Ryzen (Minisforum UM890 Pro) إذا:** أردت أن يشعر Qwen3 8B أو 14B بالاستجابة السريعة، أو تخطط لإضافة RAG أو بحث في المستندات أو خدمات محلية أخرى لاحقًا، أو أردت هامشًا حقيقيًا بدلًا من الشراء مرتين.',
          '**تجاوز هذا المشروع بالكامل إذا:** احتجت تشغيله أصليًا على macOS/Linux (WeChatFerry حصري لـ Windows)، أو لم تكن مستعدًا لقبول مخاطر الحساب المرتبطة بتكامل غير رسمي، أو احتجت حجم رسائل يتجاوز الاستخدام الشخصي.',
        ],
        callouts: [
          { type: 'warning', text: 'لم يعد WeChatFerry يُصان: [مستودعه على GitHub](https://github.com/lich0821/WeChatFerry) مؤرشف (للقراءة فقط)، وآخر تحديث له في 10 يوليو 2026، أي منذ أكثر من ثلاثة أشهر. وأبلغ [أحد المستخدمين](https://github.com/Hello-Mr-Crab/pywechat/issues/112) في أكتوبر 2025 أن WeChat 3.9.12 رفض تسجيل الدخول لأنه قديم. اختبر قبل البناء أو شراء أجهزة اعتمادًا عليه.' },
        ],
      },
      overview: {
        heading: 'ما الذي يبنيه هذا الدليل',
        body: 'يشرح هذا الدليل خطوة بخطوة كيفية بناء مساعد ذكاء اصطناعي شخصي داخل WeChat يقوم بما يلي:\n\n1. مراقبة رسائل WeChat الخاصة بك في الوقت الفعلي\n2. تمرير الرسائل الواردة إلى نموذج Ollama المحلي\n3. إرجاع ردود مولّدة بالذكاء الاصطناعي خلال نحو 3 إلى 15 ثانية حسب الجهاز\n4. الحفاظ على سياق المحادثة عبر عدة أدوار\n5. الرد فقط عند تفعيل كلمة محفّزة (مثل "@ai") لتجنّب الرد على كل رسالة، خصوصًا في الدردشات الجماعية\n\nيعمل هذا الإعداد على جهاز Windows أو جهاز افتراضي بنظام Windows — يتصل WeChatFerry تحديدًا بعميل WeChat لنظام Windows، لذا لا يوجد دعم أصلي لنظام macOS. يعمل نموذج LLM المحلي عبر Ollama؛ ولا حاجة لأي مفاتيح واجهة برمجة تطبيقات سحابية، والحزمة نفسها (WeChatFerry وOllama وQwen) مجانية ومفتوحة المصدر. التكلفة الحقيقية الوحيدة هي الجهاز نفسه.\n\nهذه السرعات تقديرات غير مقيسة، وقد تستغرق الردود الطويلة دقيقة أو أكثر على المعالج.',
        image: '/images/wechat-bot-architecture-flow-en.svg',
        imageCaption: 'بنية بوت WeChat: تُطلق رسالة WeChat عملية WeChatFerry (حقن DLL في Windows)، تُوجَّه عبر جسر بايثون إلى Ollama الذي يشغّل Qwen3:8b، مع رد خلال نحو 3 إلى 15 ثانية حسب الجهاز — كل مرحلة تعمل محليًا، دون أي استدعاء لواجهة برمجة تطبيقات سحابية. هذه السرعات تقديرات غير مقيسة، وقد تستغرق الردود الطويلة دقيقة أو أكثر على المعالج.',
      },
      officialRoute: {
        heading: 'الطريق الرسمي: WeChat ClawBot مع نموذج محلي',
        body: '**أطلقت Tencent في 22 مارس 2026 إضافة ClawBot الرسمية لحسابات WeChat الشخصية** ([تقرير IT之家 بالصينية](https://www.ithome.com/0/931/431.htm)). تربط [إضافة openclaw-weixin](https://github.com/Tencent/openclaw-weixin) بين WeChat وOpenClaw، ويستطيع OpenClaw استخدام نموذج يقدّمه [Ollama](https://docs.ollama.com/integrations/openclaw) على جهازك، فلا حاجة إلى API سحابي. كان الطرح تدريجيًا واشترط عند الإطلاق WeChat 8.0.70 أو أحدث على iOS. تحتاج إلى إصدارين حديثين من Node.js وOpenClaw، وتذكر README الإضافة الإصدارات المدعومة. الأوامر:',
        codeBlock: 'ollama pull qwen3:8b\nollama launch openclaw\nopenclaw plugins install "@tencent-weixin/openclaw-weixin"\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart',
        items: [
          '**محادثات فردية فقط:** تذكر [صفحة WeChat في OpenClaw](https://docs.openclaw.ai/channels/wechat) (بالإنجليزية) المحادثات المباشرة لا المجموعات.',
          '**قيّد من يستطيع المراسلة:** تحذّر الصفحة نفسها من أن الإضافة 2.4.8 لا تسجّل مُهايئ الإقران في OpenClaw، فلا تتحكم أوامر الإقران فيمن يرسل رسائل مباشرة. تحقق من إصدارك واختبر من حساب ثانٍ. أحدث إصدار هو 2.4.10، وتحذير OpenClaw يذكر 2.4.8، لذا اختبر إصدارك.',
          '**الذاكرة:** [يوصي Ollama بسياق لا يقل عن 64k رمز](https://docs.ollama.com/integrations/openclaw) لـ OpenClaw مع النماذج المحلية، وهذا يتطلب ذاكرة أكبر بكثير من الدردشة العادية. اختبر قبل الاعتماد على جهاز بذاكرة 16GB.',
          '**عنوان Ollama:** استخدم العنوان الأصلي دون `/v1`؛ [تحذّر OpenClaw](https://docs.openclaw.ai/providers/ollama) من أن المسار المتوافق مع OpenAI يعطّل استدعاء الأدوات.',
          '**وكيل بديل:** يستخدم [CowAgent](https://docs.cowagent.ai/channels/weixin) أيضًا قناة WeChat الرسمية (8.0.69 أو أحدث، محادثات فردية). لا يرسل من تلقاء نفسه إلا خلال 24 ساعة من آخر رسالة منك، ويدعم نماذج Ollama المحلية.',
        ],
        callouts: [
          { type: 'warning', text: 'القناة الرسمية لا تضمن عدم التقييد، والرسائل تمر عبر Tencent. وفقًا [لملخص PANews لشروط ClawBot (بالصينية)](https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a)، توفّر Tencent قناة الرسائل وتجري فحوص أمان وتسجّل عنوان IP والجهاز والعمليات، ولها أن تقيّد الخدمة أو تنهيها.' },
        ],
      },
      hardwareTiers: {
        heading: 'كم من الأجهزة تحتاج فعليًا؟',
        body: '**لا تحتاج إلى جهاز ذكاء اصطناعي باهظ الثمن لمجرد تشغيل بوت WeChat.** اشترِ بناءً على حجم النموذج الذي تريده فعليًا وعدد الخدمات المتزامنة، لا لأن عبارة "ذكاء اصطناعي محلي" توحي بأكبر جهاز متاح.',
        columns: ['المستوى', 'الذاكرة', 'النموذج المناسب', 'الأفضل لـ'],
        rows: [
          { المستوى: 'اقتصادي', الذاكرة: '16GB', 'النموذج المناسب': 'Qwen3 4B', 'الأفضل لـ': 'تجربة الفكرة، استخدام شخصي منخفض الحجم، ردود بسيطة بالصينية' },
          { المستوى: 'موصى به', الذاكرة: '32GB', 'النموذج المناسب': 'Qwen3 8B', 'الأفضل لـ': 'معظم عمليات إعداد المساعد الشخصي الجادة — سجل محادثة أطول، تشغيل على مدار الساعة، ردود أكثر استجابة' },
          { المستوى: 'ذكاء اصطناعي محلي مكثّف', الذاكرة: '64GB فأكثر', 'النموذج المناسب': 'Qwen3 14B وأكبر', 'الأفضل لـ': 'مستخدمون متزامنون متعددون، RAG، بحث في المستندات، سير عمل الوكلاء، خدمات ذكاء اصطناعي محلية إضافية' },
        ],
        items: [
          'الإعداد الاقتصادي (16GB ذاكرة، أي معالج حديث) كافٍ فعليًا لمساعد صغير منخفض الحجم — لا داعي للمبالغة في الاستثمار لهذا الاستخدام.',
          'المستوى الموصى به (32GB، معالج من فئة Ryzen) هو النقطة المناسبة لمعظم من يريد بناء مساعد شخصي حقيقي — يعمل Qwen3 8B بسلاسة هناك إلى جانب جسر WeChat وOllama نفسه.',
          'المستوى المكثّف موجّه للقرّاء الذين هدفهم الفعلي هو خادم ذكاء اصطناعي محلي عام، يكون فيه بوت WeChat مجرد واجهة واحدة من عدة واجهات — RAG والبحث في المستندات وتعدد الخدمات هي التي تحتاج ذلك الهامش الإضافي، وليس البوت نفسه.',
        ],
      },
      hardwareRecommendation: {
        heading: 'توصيتنا للأجهزة: Minisforum UM890 Pro',
        body: '**يناسب Minisforum UM890 Pro بشكل خاص إذا كان هذا المشروع سينمو إلى ما هو أبعد من تجربة صغيرة.** يجمع بين معالج AMD Ryzen 9 8945HS (8 أنوية/16 خيطًا) ورسومات Radeon 780M، وفتحتَي SO-DIMM من نوع DDR5 تدعمان حتى 96GB، وفتحتَي SSD من نوع M.2 بمعيار PCIe 4.0، وشبكة مزدوجة بسرعة 2.5GbE. في 19 ديسمبر 2026 يعرضه [متجر Minisforum الأمريكي](https://store.minisforum.com/products/minisforum-um890pro-mini-pc) بسعر $479 دون ذاكرة و$1,039 مع 32GB و1TB (الأسعار متقلبة، تحقق من الصفحة).',
        items: [
          '**السبب الحقيقي لاختياره هو هامش الذاكرة، لا سرعة المعالج وحدها.** يحتاج خادم الذكاء الاصطناعي المحلي إلى ذاكرة لنظام التشغيل وOllama والنموذج نفسه وسجل المحادثة — وإذا أضفتها لاحقًا، للتضمينات (embeddings) وقاعدة بيانات. سقف 96GB يمنح مساحة حقيقية للنمو؛ بينما يتوقف جهاز N150 الاقتصادي عند حد أقل بكثير.',
          '**فتحتا SSD** تتيحان تخصيص واحدة لنظام التشغيل والتطبيقات، والثانية للنماذج والبيانات — وهذا مهم بمجرد تشغيل أكثر من خدمة ذكاء اصطناعي محلية واحدة.',
          '**الشبكة المزدوجة بسرعة 2.5GbE** غير ضرورية لبوت WeChat بسيط، لكنها مفيدة إذا تحوّل الجهاز لاحقًا إلى خادم محلي أوسع على شبكتك.',
          '**العيب الصريح:** لا تحتاج جهازًا بهذه القوة لتشغيل Qwen3 4B أو استخدام خفيف لـ 8B. إذا كان هدفك الوحيد "أريد بوت WeChat رخيصًا"، فهذا مبالغ فيه — راجع الخيار الاقتصادي أدناه. أما إذا كان الهدف "خادم ذكاء اصطناعي محلي يعمل باستمرار يبدأ بـ WeChat ويمكن أن ينمو"، فإن UM890 Pro هو الإنفاق الأكثر منطقية.',
        ],
        affiliateLinks: [
          { label: 'تحقق من سعر Minisforum UM890 Pro — المتجر الرسمي', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', productName: 'Minisforum UM890 Pro', productCategory: 'hardware', priceRange: '$479–1,039' },
          { label: 'تحقق من سعر Minisforum UM890 Pro — أمازون', url: 'https://www.amazon.com/MINISFORUM-UM890-Pro-Computers-5600MHz/dp/B0D9YJLZP6', productName: 'Minisforum UM890 Pro', productCategory: 'hardware' },
        ],
      },
      budgetAlternative: {
        heading: 'البديل الاقتصادي: جهاز N150 المصغّر',
        body: '**إذا كان مساعد WeChat فعليًا هو مهمتك الجادة الوحيدة، فإن جهاز N150 المصغّر أرخص بكثير ويكفي للمهمة.** هناك خياران حقيقيان: GMKtec G3 Plus (ذاكرته من نوع DDR4 SO-DIMM قابلة للاستبدال حتى 32GB، وهي ميزة حقيقية مقارنةً بالمنافسين ذوي الذاكرة الملحومة) وBeelink EQ14 (شبكة مزدوجة بسرعة 2.5GbE لكن بحد أقصى 16GB ملحومة). في 19 ديسمبر 2026 كان سعر G3 Plus بسعة 16GB و512GB هو $329.99 في متجر GMKtec الأمريكي (و€329.99 في [متجرها الأوروبي](https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150))، وسعر EQ14 بسعة 16GB و500GB هو $359 في [متجر Beelink](https://www.bee-link.com/products/beelink-eq14-n150). يستخدم كلاهما نفس معالج Intel N150، لذا لا يتفوق أحدهما بوضوح على الآخر في هذه المهمة تحديدًا.',
        items: [
          'اختر جهاز N150 إذا كان السعر هو الأهم، وكان نموذج Qwen3 4B كافيًا فعليًا لاستخدامك، وأردت استهلاك طاقة منخفضًا جدًا، وكان الجهاز سيشغّل أيضًا Home Assistant أو خدمات خفيفة أخرى.',
          'اختر UM890 Pro بدلًا من ذلك إذا كان الذكاء الاصطناعي المحلي هو المهمة الرئيسية، وأردت أن يشعر Qwen3 8B فأعلى بالاستجابة السريعة، أو أردت 32GB+ من الذاكرة، أو تخطط لتشغيل RAG أو عدة خدمات ذكاء اصطناعي محلية على نفس الجهاز.',
          'راجع [مراجعة GMKtec G3 Plus الكاملة](/ar/smart-home/gmktec-g3-plus-local-ai-review) و[مراجعة Beelink EQ14](/ar/smart-home/beelink-eq14-local-ai-review) للمواصفات الكاملة، أو [ملخص أفضل الأجهزة المصغّرة للذكاء الاصطناعي المحلي](/ar/smart-home/best-mini-pc-home-assistant-local-ai) لمزيد من الخيارات.',
        ],
      },
      requirements: {
        heading: 'المتطلبات',
        body: 'الأجهزة والبرمجيات المطلوبة قبل البدء:\n\n- **Windows 10/11** (شرط أساسي لـ WeChatFerry — هذه البنية تعتمد بشكل جوهري على Windows)\n- **عميل WeChat لسطح المكتب**، لطريق WeChatFerry فقط: آخر إصدار على GitHub (v39.5.2) يطابق WeChat 3.9.12.51، والمستودع المؤرشف لن يتابع الإصدارات الأحدث\n- **بايثون 3.10 أو أحدث**\n- تثبيت **Ollama** على نفس الجهاز\n- **يُنصح بـ 16GB من الذاكرة** لأداء سلس لنموذج Qwen3 8B على المعالج (8GB هو الحد الأدنى الصارم، فقط لنموذج 3B الأصغر)\n- **6 إلى 8GB من مساحة التخزين** لأوزان نموذج Qwen3 8B\n\nالنموذج الموصى به للبدء: **Qwen3:8b** — جودة قوية باللغة الصينية، وحجم التنزيل البالغ نحو 5.2GB (بصيغة Q4) يتسع بسهولة في 8GB من ذاكرة VRAM أو يعمل بوتيرة مقبولة على المعالج مع 16GB من ذاكرة النظام. اعتبر أرقام الحجم والسرعة في هذا الدليل تقديرات مبنية على ممارسات التكميم النموذجية لعام 2026، وليست اختبارًا معياريًا قاسته PromptQuorum.',
      },
      installation: {
        heading: 'التثبيت خطوة بخطوة',
        numberedItems: [
          { title: 'تثبيت Ollama وسحب Qwen3 8B', whyItMatters: 'نزّل Ollama من ollama.com وشغّل: `ollama pull qwen3:8b`' },
          { title: 'تسجيل الدخول إلى WeChat لسطح المكتب', whyItMatters: 'افتح WeChat على Windows وامسح رمز QR لتسجيل الدخول. أبقِه مسجّلًا الدخول ويعمل في الخلفية.' },
          { title: 'تثبيت WeChatFerry', whyItMatters: 'ثبّت الإصدار المحدد: `pip install wcferry==39.5.2.0` واستخدمه مع WeChat لسطح المكتب 3.9.12.51. يوجد على PyPI أيضًا إصدار أحدث 39.6.0.0 دون إصدار مطابق على GitHub، وتشير سلاسل الإصدار داخل ملفات DLL فيه إلى أنه يستهدف WeChat 3.9.12.56. دون تحديد الإصدار يثبّت pip ذلك الإصدار.' },
          { title: 'إنشاء معالج الرسائل بلغة Python', whyItMatters: 'أنشئ ملف `wechat_bot.py` يحتوي على عميل WeChatFerry، واستدعاءات واجهة برمجة تطبيقات HTTP الخاصة بـ Ollama، ومنطق توجيه الرسائل بما في ذلك التحقق من كلمة التفعيل المحفّزة.' },
          { title: 'الاختبار برسالة موجّهة لنفسك', whyItMatters: 'أرسل رسالة WeChat تبدأ بـ "@ai" إلى نفسك وتحقق من أن البوت يستجيب خلال نحو 10 إلى 15 ثانية على المعالج. هذه السرعات تقديرات غير مقيسة، وقد تستغرق الردود الطويلة دقيقة أو أكثر على المعالج.' },
          { title: 'إضافة ذاكرة المحادثة', whyItMatters: 'احفظ آخر 10 إلى 20 رسالة لكل جهة اتصال لتمكين سياق محادثة متعدد الأدوار.' },
          { title: 'التشغيل كخدمة في الخلفية', whyItMatters: 'استخدم NSSM (‏Non-Sucking Service Manager) لتشغيل نص بايثون كخدمة Windows تبدأ تلقائيًا، لكي يستمر عمل البوت بعد إعادة التشغيل.' },
        ],
      },
      codeExample: {
        heading: 'كود بايثون الأساسي',
        body: 'يستخدم هذا الكود الأدنى العامل WeChatFerry لاستقبال الرسائل وواجهة برمجة تطبيقات HTTP الخاصة بـ Ollama لتوليد الردود، مع ذاكرة بسيطة متعددة الأدوار وكلمة تفعيل محفّزة كي لا يرد البوت على كل رسالة:\n\n```python\nimport requests\nfrom queue import Empty\nfrom wcferry import Wcf, WxMsg\n\nOLLAMA_URL = "http://localhost:11434/api/chat"\nMODEL = "qwen3:8b"\nTRIGGER = "@ai"\nALLOWED = {"wxid_your_own_id"}\n\nconversation_history: dict[str, list] = {}\n\ndef ask_ollama(contact_id: str, user_message: str) -> str:\n    history = conversation_history.setdefault(contact_id, [])\n    history.append({"role": "user", "content": user_message})\n    if len(history) > 20:  # الاحتفاظ بآخر 10 أدوار تقريبًا\n        history[:] = history[-20:]\n    response = requests.post(OLLAMA_URL, json={\n        "model": MODEL,\n        "messages": history,\n        "stream": False,\n        "think": False\n    }, timeout=300)\n    reply = response.json()["message"]["content"]\n    history.append({"role": "assistant", "content": reply})\n    return reply\n\ndef on_message(msg: WxMsg):\n    if msg.type == 1 and msg.sender in ALLOWED and msg.content.startswith(TRIGGER):\n        user_text = msg.content[len(TRIGGER):].strip()\n        reply = ask_ollama(msg.roomid or msg.sender, user_text)\n        wcf.send_text(reply, msg.roomid or msg.sender)\n\nwcf = Wcf()\nwcf.enable_receiving_msg()\nwhile wcf.is_receiving_msg():\n    try:\n        on_message(wcf.get_msg())\n    except Empty:\n        continue\n```\n\nهذا مثال مبسّط عن قصد. يجب أن يضيف أي مساعد بجودة إنتاجية تصفية الرسائل، ومعالجة الأخطاء، وتحديد المعدل، ومهل الانتظار، وتسجيل السجلات، وضوابط الدردشة الجماعية، ونموذجًا احتياطيًا، وإعادة تشغيل تلقائية عند التعطل.',
        callouts: [
          { type: 'warning', text: 'اسمح بمعرّفاتك أنت فقط. قبل ربط النصوص البرمجية أو الملفات أو التحكم بالمنزل الذكي، قيّد من يمكنه مراسلة البوت: كل من يصل إليه يمكنه تشغيل تلك الإجراءات.' },
        ],
      },
      modelChoice: {
        heading: 'أي نموذج Qwen يجب أن تستخدم؟',
        body: 'بالنسبة لمحادثات WeChat باللغة الصينية، تُعد عائلة Qwen نقطة البداية الواضحة. يؤثر اختيار النموذج كثيرًا على جودة الردود وسرعتها — الأرقام التالية تقديرات مبنية على أجهزة وتكميم نموذجيين، وليست اختبارًا معياريًا قاسته PromptQuorum على جهاز فعلي. هذه السرعات تقديرات غير مقيسة، وقد تستغرق الردود الطويلة دقيقة أو أكثر على المعالج.',
        image: '/images/wechat-bot-model-speed-chinese-en.svg',
        imageCaption: 'سرعة المعالج التقديرية لكل نموذج في ردود WeChat بالصينية: Qwen3:4b هو الأخف، وQwen3:8b يوازن بين الجودة والسرعة بنحو 3–5 رموز/ثانية، وLlama3.1:8b بسرعة مماثلة لكن بدعم أضعف للصينية، وQwen3:14b يقدّم أفضل جودة بنحو 1–2 رمز/ثانية على المعالج. هذه السرعات تقديرات غير مقيسة، وقد تستغرق الردود الطويلة دقيقة أو أكثر على المعالج.',
        columns: ['النموذج', 'الحجم التقريبي (Q4)', 'جودة اللغة الصينية', 'السرعة (المعالج)', 'السرعة (8GB VRAM)'],
        rows: [
          { النموذج: 'Qwen3:4b', 'الحجم التقريبي (Q4)': '~2.5GB', 'جودة اللغة الصينية': 'تختلف حسب الجهاز', 'السرعة (المعالج)': 'تختلف حسب الجهاز', 'السرعة (8GB VRAM)': 'تختلف حسب الجهاز' },
          { النموذج: 'Qwen3:8b', 'الحجم التقريبي (Q4)': '~5.2GB', 'جودة اللغة الصينية': 'ممتازة — أفضل نقطة بداية', 'السرعة (المعالج)': '3–5 رموز/ثانية', 'السرعة (8GB VRAM)': '30–45 رمزًا/ثانية' },
          { النموذج: 'Qwen3:14b', 'الحجم التقريبي (Q4)': '~9GB', 'جودة اللغة الصينية': 'الأفضل', 'السرعة (المعالج)': '1–2 رمز/ثانية', 'السرعة (8GB VRAM)': '15–20 رمزًا/ثانية' },
          { النموذج: 'Llama3.1:8b', 'الحجم التقريبي (Q4)': '~4.9GB', 'جودة اللغة الصينية': 'متوسطة', 'السرعة (المعالج)': '3–5 رموز/ثانية', 'السرعة (8GB VRAM)': '30–45 رمزًا/ثانية' },
        ],
        items: [
          '**يُعد Qwen3:8b النموذج الأول المنطقي لمعظم المستخدمين** — قدرات كافية للمحادثة بالصينية، والتلخيص، وإعادة الصياغة، والإجابة عن الأسئلة، وأتمتة بسيطة للإنتاجية الشخصية.',
          '**لا تختر نموذجًا لمجرد أن الملف "يتّسع" في الذاكرة — الاتّساع لا يعني السرعة.** بالنسبة لمساعد محادثة، يهم زمن استجابة الرد؛ فنموذج يُحمَّل تقنيًا لكنه يستغرق 20 ثانية أو أكثر للرد يبدو معطلًا في تطبيق دردشة.',
          'على أجهزة تعتمد على المعالج فقط (جهاز N150)، توقع توليدًا أبطأ بوضوح من هذه الأرقام لنموذج بحجم 8B فأكبر — وهذا بالضبط الفارق الذي يسدّه Minisforum UM890 Pro.',
        ],
      },
      whatElse: {
        heading: 'ماذا يستطيع الخادم أن يفعل أيضًا؟',
        body: '**هنا يصبح Minisforum UM890 Pro (أو أي جهاز من فئة Ryzen) أكثر إثارة للاهتمام من مجرد بوت WeChat.** بمجرد امتلاكك جهاز ذكاء اصطناعي محلي يعمل باستمرار، يمكن أن يتحوّل مساعد WeChat إلى واجهة لأكثر بكثير من الدردشة.',
        items: [
          '**RAG محلي:** اطرح أسئلة حول مستنداتك الخاصة دون أن تغادر شبكتك.',
          '**قاعدة معرفة شخصية:** ابحث في الملاحظات وملفات PDF والمعلومات المحفوظة عبر نفس واجهة WeChat.',
          '**الأتمتة:** شغّل نصوصًا وخدمات محلية من خلال رسالة WeChat.',
          '**Home Assistant:** أرسل أوامر إلى منزلك الذكي — راجع [ربط Ollama بـ Home Assistant](/ar/smart-home/home-assistant-ollama-integration).',
          '**المهام المجدولة:** أنشئ ملخصات أو تقارير يومية.',
          'هذا يعيد صياغة المشروع من "بوت WeChat" إلى خادم ذكاء اصطناعي محلي خاص يكون WeChat فيه إحدى الواجهات — راجع [وكلاء الذكاء الاصطناعي المحليون باستخدام MCP](/ar/power-local-llm/local-ai-agents-with-mcp) للخطوة التالية.',
        ],
      },
      privacy: {
        heading: 'الخصوصية: ما هو المحلي فعليًا؟',
        body: '**هذا التمييز مهم ومن السهل المبالغة فيه.** يمكن لكل من Ollama ونموذج Qwen ومعالجة المُحفّزات (prompts) واستدلال النموذج وسجل المحادثة، وقاعدة بيانات RAG إن أُضيفت لاحقًا، أن تعمل بالكامل على جهازك الخاص. ما لا يتغيّر: يظل WeChat نفسه يعمل عبر بنية Tencent التحتية، ولا يجعل هذا الإعداد WeChat منصة مراسلة خاصة.',
        items: [
          'الادعاء الدقيق والقابل للدفاع عنه: **يعني الاستدلال المحلي لنموذج LLM أن المحتوى الذي ترسله إلى مساعدك لا يُعاد توجيهه إلى مزوّد LLM سحابي تابع لجهة خارجية لمعالجته.** هذه ميزة خصوصية حقيقية وملموسة.',
          'ما لا يدعمه هذا الإعداد: أن اتصالاتك عبر WeChat بشكل عام خاصة، أو أن Tencent لا تستطيع رؤية بيانات وصفية أو محتوى الرسائل عبر منصتها الخاصة — هذه مسألة منفصلة لا يغيّرها هذا المشروع.',
        ],
      },
      limitations: {
        heading: 'القيود والمخاطر',
        body: '**تحظر شروط استخدام WeChat البوتات الآلية وأدوات الاستخلاص (scrapers) والعملاء التابعين لجهات خارجية.** WeChatFerry تكامل غير رسمي، وليس واجهة برمجة تطبيقات رسمية لبوتات WeChat — استخدامه يحمل خطر تقييد الحساب أو تعليقه إذا اكتشفته أنظمة WeChat المضادة للأتمتة. استخدم هذا فقط للإنتاجية الشخصية بحجم رسائل منخفض؛ وليس للبريد المزعج أو الإرسال الجماعي أو الإعلانات الآلية أو التواصل غير المرغوب فيه.',
        items: [
          '**Windows فقط:** يستخدم WeChatFerry حقن DLL في Windows للاتصال بعملية WeChat. لا يعمل بشكل أصلي على macOS أو Linux؛ يُعد تشغيل Windows داخل جهاز افتراضي (Parallels أو VMware Fusion) حلًا بديلًا ممكنًا، لكنه يضيف تعقيدًا.',
          '**الاعتماد على إصدار عميل WeChat:** لا يعمل WeChatFerry إلا مع إصدارات محددة من عميل سطح المكتب (3.9.12.51 لآخر إصدار على GitHub ‏v39.5.2). المستودع مؤرشف، فلا تتوقع دعم الإصدارات الأحدث.',
          '**ما تنص عليه الشروط:** يحظر [ترخيص برنامج Weixin لحسابات البر الرئيسي الصيني](https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN) تسجيل الدخول أو الأتمتة عبر برامج أو إضافات لم تصرّح بها Tencent (البند 8.2.1.6)، ويجيز التحذير أو تقييد الوظائف أو حظر الحساب (8.5.1). كما تحظر [سياسة الاستخدام المقبول في WeChat](https://www.wechat.com/ar/acceptable_use_policy.html) للحسابات الدولية البوتات الآلية وبرامج الجهات الخارجية غير المصرّح بها.',
          '**زمن الاستجابة:** يستغرق الاستدلال على المعالج فقط لنموذج 8B نحو 5 إلى 15 ثانية لكل رد، وهو ما قد يبدو بطيئًا في سياق الدردشة. تقلّص وحدة معالجة رسومات من فئة 8GB أو رسومات Ryzen المدمجة هذا الوقت بشكل ملحوظ. هذه السرعات تقديرات غير مقيسة، وقد تستغرق الردود الطويلة دقيقة أو أكثر على المعالج.',
          '**خطر الحساب حقيقي، وليس نظريًا.** حافظ على حجم رسائل منخفض وشخصي، وأدرك أنك تقبل بعض المخاطر باستخدام أتمتة غير رسمية — هذا ليس تكاملًا معتمدًا رسميًا.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          { url: 'https://www.ithome.com/0/931/431.htm', title: 'IT之家: WeChat ClawBot (2026-03-22)', description: 'تقرير عن إطلاق ClawBot الرسمي، بالصينية.' },
          { url: 'https://github.com/Tencent/openclaw-weixin', title: 'Tencent/openclaw-weixin (GitHub)', description: 'إضافة Tencent برخصة MIT، والمتطلبات وأوامر التثبيت.' },
          { url: 'https://docs.openclaw.ai/channels/wechat', title: 'OpenClaw docs: WeChat', description: 'نطاق المحادثات المباشرة وتحذير التحكم في الوصول (بالإنجليزية).' },
          { url: 'https://docs.ollama.com/integrations/openclaw', title: 'Ollama docs: OpenClaw', description: 'الإعداد مع Ollama والسياق الموصى به (بالإنجليزية).' },
          { url: 'https://docs.openclaw.ai/providers/ollama', title: 'OpenClaw docs: Ollama', description: 'عنوان Ollama الأصلي واستدعاء الأدوات (بالإنجليزية).' },
          { url: 'https://docs.cowagent.ai/channels/weixin', title: 'CowAgent docs: WeChat', description: 'قناة WeChat ونافذة 24 ساعة والعملاء المدعومون (بالإنجليزية).' },
          { url: 'https://www.panewslab.com/zh/articles/019d1f4f-eea4-7242-b54d-1e1e53bc147a', title: 'PANews: WeChat ClawBot', description: 'ملخص ثانوي لشروط ClawBot، بالصينية.' },
          { url: 'https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=default&cc=CN', title: '腾讯微信软件许可及服务协议', description: 'ترخيص Tencent لحسابات البر الرئيسي، بالصينية.' },
          { url: 'https://www.wechat.com/ar/acceptable_use_policy.html', title: 'WeChat Acceptable Use Policy', description: 'قواعد البوتات وبرامج الجهات الخارجية للحسابات الدولية.' },
          { url: 'https://github.com/lich0821/WeChatFerry', title: 'lich0821/WeChatFerry (GitHub)', description: 'حالة المستودع (مؤرشف).' },
          { url: 'https://github.com/lich0821/WeChatFerry/releases/tag/v39.5.2', title: 'WeChatFerry v39.5.2', description: 'آخر إصدار على GitHub وإصدار WeChat المطابق.' },
          { url: 'https://pypi.org/project/wcferry/', title: 'wcferry (PyPI)', description: 'حزمة Python وأحدث إصدار.' },
          { url: 'https://github.com/Hello-Mr-Crab/pywechat/issues/112', title: 'pywechat issue #112', description: 'بلاغ مستخدم عن رفض تسجيل الدخول بالعميل القديم.' },
          { url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc', title: 'Minisforum Store: UM890 Pro', description: 'أسعار أمريكية، تم التحقق في 19 ديسمبر 2026.' },
          { url: 'https://minisforumpc.eu/products/minisforum-um890-pro-mini-pc', title: 'Minisforum EU: UM890 Pro', description: 'أسعار أوروبية، تم التحقق في 19 ديسمبر 2026.' },
          { url: 'https://de.gmktec.com/products/gmktec-nucbox-g3-plus-intel%C2%AE-twin-lake-n150', title: 'GMKtec DE: NucBox G3 Plus', description: 'سعر G3 Plus الأوروبي، تم التحقق في 19 ديسمبر 2026.' },
          { url: 'https://www.bee-link.com/products/beelink-eq14-n150', title: 'Beelink: EQ14', description: 'سعر EQ14 الأمريكي، تم التحقق في 19 ديسمبر 2026.' },
          { url: 'https://ollama.com/library/qwen3/tags', title: 'Ollama Library: qwen3', description: 'أحجام تنزيل Qwen3.' },
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
            { q: 'هل يعمل بوت WeChat هذا على Mac؟', a: 'لا يعمل بشكل أصلي. يتطلب WeChatFerry نظام Windows ويتصل بعميل WeChat لنظام Windows عبر حقن DLL. يمكن لمستخدمي macOS تشغيل Windows داخل جهاز افتراضي (Parallels أو VMware Fusion) لاستخدام هذا الإعداد، مع تعقيد إضافي. أما الطريق الرسمي ClawBot فيعمل عبر OpenClaw الذي يمكن تثبيته على macOS وLinux أيضًا.' },
            { q: 'هل يمكن أن يُحظر حسابي على WeChat بسبب استخدام البوت؟', a: 'تحظر شروط استخدام WeChat البوتات الآلية. الحسابات التي يُكتشف استخدامها لأدوات أتمتة تواجه خطر التعليق المؤقت أو الحظر الدائم. استخدمه فقط بحجم رسائل منخفض للإنتاجية الشخصية — خطر الحساب حقيقي، وهذا ليس تكاملًا معتمدًا رسميًا. ويجيز ترخيص Tencent لحسابات البر الرئيسي التحذير أو التقييد أو الحظر بسبب البرامج غير المصرّح بها.' },
            { q: 'ما أفضل نموذج Ollama لرسائل WeChat بالصينية؟', a: 'بالنسبة لمعظم المستخدمين، يقدّم Qwen3 8B أفضل توازن بين الجودة والسرعة — فهم قوي للغة الصينية، والنموذج بحجم نحو 5.2GB (بصيغة Q4) يتسع في 8GB من VRAM أو يعمل بوتيرة مقبولة مع 16GB من ذاكرة المعالج.' },
            { q: 'هل يمكن للبوت التعامل مع الدردشات الجماعية؟', a: 'نعم. يكشف WeChatFerry عن رسائل المجموعات مع معرّف الغرفة. صفِّ عبر `msg.roomid` المجموعات التي يجب أن يرد فيها البوت، واشترط كلمة تفعيل محفّزة صريحة (مثل "@ai") كي لا يرد على كل رسالة في المجموعة. وتذكر إضافة ClawBot الرسمية المحادثات الفردية فقط.' },
            { q: 'ما الأجهزة التي أحتاجها فعليًا لهذا المشروع؟', a: 'بالنسبة لمساعد خفيف بنموذج Qwen3 4B، يكفي أي جهاز Windows حديث بذاكرة 16GB — يغطي هذا الاحتياج جهاز N150 المصغّر الاقتصادي مثل GMKtec G3 Plus ($329.99 بذاكرة 16GB، تم التحقق في 19 ديسمبر 2026). ليشعر Qwen3 8B بالاستجابة السريعة وللتشغيل المستمر على مدار الساعة، تُعد ذاكرة 32GB مع معالج من فئة Ryzen الاستثمار الأفضل — اختيارنا لهذا المستوى هو Minisforum UM890 Pro (بسعر $1,039 مع 32GB و1TB، تم التحقق في 19 ديسمبر 2026).' },
            { q: 'هل Minisforum UM890 Pro مبالغ فيه لبوت WeChat؟', a: 'بالنسبة لبوت WeChat بسيط يعمل بنموذج Qwen3 4B، نعم — يكفي جهاز N150 اقتصادي بسعر يقارب ثلث السعر. أما بالنسبة لخادم ذكاء اصطناعي محلي عام بذاكرة 32–96GB وعدة نماذج وRAG وخدمات أخرى إلى جانب البوت، فيصبح تبرير UM890 Pro أسهل بكثير.' },
            { q: 'هل يجعل الاستدلال المحلي لنموذج LLM WeChat خاصًا؟', a: 'لا، وهذا التمييز مهم. يعني الاستدلال المحلي أن محتوى رسائلك لا يُرسل إلى مزوّد LLM سحابي تابع لجهة خارجية لمعالجته. لكنه لا يجعل WeChat نفسه منصة اتصال خاصة — يظل WeChat يعمل عبر بنية Tencent التحتية الخاصة به، بصرف النظر عن مكان تشغيل نموذج الذكاء الاصطناعي.' },
            { q: 'هل هذا تكامل رسمي مع WeChat؟', a: 'لا. WeChatFerry نهج أتمتة/تكامل غير رسمي، وليس واجهة برمجة تطبيقات رسمية لبوتات WeChat. استخدمه بحذر، وحافظ على حجم رسائل منخفض وشخصي، وكن على دراية بمخاطر الحساب المصاحبة لأي أتمتة غير رسمية. أما خيار Tencent الرسمي فهو إضافة ClawBot الموصوفة أعلاه.' },
            { q: 'كيف أبني بوت WeChat بنموذج LLM محلي؟', a: 'جرّب أولًا إضافة ClawBot من Tencent؛ فمشروع WeChatFerry مؤرشف ومخاطره على الحساب أعلى. لطريق WeChatFerry: استخدم WeChatFerry (Windows) للاتصال بعميل WeChat لسطح المكتب، واربطه بـ Ollama عبر واجهة HTTP محلية، ووجّه الرسائل إلى نموذج Qwen3. يستغرق الإعداد نحو 30 إلى 60 دقيقة باستخدام بايثون.' },
            { q: 'هل يمكنني ربط WeChat بنموذج محلي دون WeChatFerry؟', a: 'نعم، إذا كانت إضافة ClawBot من Tencent متاحة لحسابك. فهي تربط WeChat بـ OpenClaw الذي يمكنه تشغيل نموذج في Ollama على جهازك. تغطي المحادثات الفردية، وتظل الرسائل تمر عبر خوادم Tencent.' },
          ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'هل يعمل بوت WeChat هذا على Mac؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا يعمل بشكل أصلي. يتطلب WeChatFerry نظام Windows ويتصل بعميل WeChat لنظام Windows عبر حقن DLL. يمكن لمستخدمي macOS تشغيل Windows داخل جهاز افتراضي (Parallels أو VMware Fusion) لاستخدام هذا الإعداد، مع تعقيد إضافي. أما الطريق الرسمي ClawBot فيعمل عبر OpenClaw الذي يمكن تثبيته على macOS وLinux أيضًا.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكن أن يُحظر حسابي على WeChat بسبب استخدام البوت؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'تحظر شروط استخدام WeChat البوتات الآلية. الحسابات التي يُكتشف استخدامها لأدوات أتمتة تواجه خطر التعليق المؤقت أو الحظر الدائم. استخدمه فقط بحجم رسائل منخفض للإنتاجية الشخصية — خطر الحساب حقيقي، وهذا ليس تكاملًا معتمدًا رسميًا. ويجيز ترخيص Tencent لحسابات البر الرئيسي التحذير أو التقييد أو الحظر بسبب البرامج غير المصرّح بها.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما أفضل نموذج Ollama لرسائل WeChat بالصينية؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'بالنسبة لمعظم المستخدمين، يقدّم Qwen3 8B أفضل توازن بين الجودة والسرعة — فهم قوي للغة الصينية، والنموذج بحجم نحو 5.2GB (بصيغة Q4) يتسع في 8GB من VRAM أو يعمل بوتيرة مقبولة مع 16GB من ذاكرة المعالج.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكن للبوت التعامل مع الدردشات الجماعية؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. يكشف WeChatFerry عن رسائل المجموعات مع معرّف الغرفة. صفِّ عبر `msg.roomid` المجموعات التي يجب أن يرد فيها البوت، واشترط كلمة تفعيل محفّزة صريحة (مثل "@ai") كي لا يرد على كل رسالة في المجموعة. وتذكر إضافة ClawBot الرسمية المحادثات الفردية فقط.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما الأجهزة التي أحتاجها فعليًا لهذا المشروع؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'بالنسبة لمساعد خفيف بنموذج Qwen3 4B، يكفي أي جهاز Windows حديث بذاكرة 16GB — يغطي هذا الاحتياج جهاز N150 المصغّر الاقتصادي مثل GMKtec G3 Plus ($329.99 بذاكرة 16GB، تم التحقق في 19 ديسمبر 2026). ليشعر Qwen3 8B بالاستجابة السريعة وللتشغيل المستمر على مدار الساعة، تُعد ذاكرة 32GB مع معالج من فئة Ryzen الاستثمار الأفضل — اختيارنا لهذا المستوى هو Minisforum UM890 Pro (بسعر $1,039 مع 32GB و1TB، تم التحقق في 19 ديسمبر 2026).',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل Minisforum UM890 Pro مبالغ فيه لبوت WeChat؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'بالنسبة لبوت WeChat بسيط يعمل بنموذج Qwen3 4B، نعم — يكفي جهاز N150 اقتصادي بسعر يقارب ثلث السعر. أما بالنسبة لخادم ذكاء اصطناعي محلي عام بذاكرة 32–96GB وعدة نماذج وRAG وخدمات أخرى إلى جانب البوت، فيصبح تبرير UM890 Pro أسهل بكثير.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يجعل الاستدلال المحلي لنموذج LLM WeChat خاصًا؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا، وهذا التمييز مهم. يعني الاستدلال المحلي أن محتوى رسائلك لا يُرسل إلى مزوّد LLM سحابي تابع لجهة خارجية لمعالجته. لكنه لا يجعل WeChat نفسه منصة اتصال خاصة — يظل WeChat يعمل عبر بنية Tencent التحتية الخاصة به، بصرف النظر عن مكان تشغيل نموذج الذكاء الاصطناعي.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل هذا تكامل رسمي مع WeChat؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا. WeChatFerry نهج أتمتة/تكامل غير رسمي، وليس واجهة برمجة تطبيقات رسمية لبوتات WeChat. استخدمه بحذر، وحافظ على حجم رسائل منخفض وشخصي، وكن على دراية بمخاطر الحساب المصاحبة لأي أتمتة غير رسمية. أما خيار Tencent الرسمي فهو إضافة ClawBot الموصوفة أعلاه.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كيف أبني بوت WeChat بنموذج LLM محلي؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'جرّب أولًا إضافة ClawBot من Tencent؛ فمشروع WeChatFerry مؤرشف ومخاطره على الحساب أعلى. لطريق WeChatFerry: استخدم WeChatFerry (Windows) للاتصال بعميل WeChat لسطح المكتب، واربطه بـ Ollama عبر واجهة HTTP محلية، ووجّه الرسائل إلى نموذج Qwen3. يستغرق الإعداد نحو 30 إلى 60 دقيقة باستخدام بايثون.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني ربط WeChat بنموذج محلي دون WeChatFerry؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم، إذا كانت إضافة ClawBot من Tencent متاحة لحسابك. فهي تربط WeChat بـ OpenClaw الذي يمكنه تشغيل نموذج في Ollama على جهازك. تغطي المحادثات الفردية، وتظل الرسائل تمر عبر خوادم Tencent.',
            },
          },
        ],
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      inLanguage: 'ar',
      name: 'بناء بوت WeChat بنموذج LLM محلي',
      step: [
        { '@type': 'HowToStep', name: 'تثبيت Ollama وسحب Qwen3 8B', text: 'نزّل Ollama وشغّل: ollama pull qwen3:8b' },
        { '@type': 'HowToStep', name: 'تسجيل الدخول إلى WeChat لسطح المكتب', text: 'افتح WeChat على Windows وحافظ على تسجيل الدخول' },
        { '@type': 'HowToStep', name: 'تثبيت WeChatFerry', text: 'pip install wcferry==39.5.2.0' },
        { '@type': 'HowToStep', name: 'إنشاء معالج الرسائل بلغة Python', text: 'اكتب كود البوت لتوجيه رسائل WeChat إلى واجهة برمجة تطبيقات Ollama، مع كلمة تفعيل محفّزة وسجل محادثة' },
        { '@type': 'HowToStep', name: 'الاختبار والتشغيل كخدمة', text: 'اختبر برسالة موجّهة لنفسك، ثم شغّله كخدمة Windows في الخلفية عبر NSSM' },
      ],
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'بوت WeChat بنموذج LLM محلي: بناء مساعد ذكاء اصطناعي شخصي خاص (2026)', description: 'مساعد WeChat بنموذج LLM محلي: إضافة ClawBot الرسمية من Tencent مع Ollama، أو WeChatFerry المؤرشف. طريقة الإعداد ومخاطر الحساب وأسعار الأجهزة.', url: 'https://www.promptquorum.com/ar/power-local-llm/wechat-bot-local-llm-personal-assistant-2026', inLanguage: 'ar', author: authorPerson(), datePublished: '2026-05-26', dateModified: '2026-12-19' },
    relatedReading: {
      items: [
        '[دليل تكامل WeChat مع LLM محلي — 3 أنماط تكامل](/ar/power-local-llm/wechat-local-llm-integration-2026) — أنماط webhook وWeChatFerry وخادم الجهاز المصغّر للمطورين',
        '[وكلاء الذكاء الاصطناعي المحليون باستخدام MCP 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — وسّع نموذج LLM المحلي الخاص بك باستدعاء الأدوات والأتمتة بما يتجاوز WeChat',
        '[مراجعة GMKtec G3 Plus](/ar/smart-home/gmktec-g3-plus-local-ai-review) — خيار الأجهزة الاقتصادي، المواصفات الكاملة',
        '[مراجعة Minisforum UM890 Pro](/ar/smart-home/minisforum-um890-pro-local-ai-review) — خيار الأجهزة الموصى به، المواصفات الكاملة',
        '[أفضل جهاز مصغّر لخادم Ollama يعمل باستمرار](/ar/prompt-bites/best-mini-pc-for-ollama-server-always-on) — خيارات الأجهزة لخادم بوت WeChat على مدار الساعة',
      ],
    },
  },
}
