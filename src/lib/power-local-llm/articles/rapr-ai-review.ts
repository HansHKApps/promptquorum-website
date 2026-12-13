// RAPR AI Review: Local Desktop Command Center for Ollama, Claude, Gemini, Codex and Cursor
// Slug: rapr-ai-review
// Companion to: local-ai-agents-with-mcp, autonomous-local-agents-actually-work

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { TOTAL_TOOL_COUNT } from '../apps-barrel'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-en.webp',
    title: 'RAPR AI Review: Local Desktop Command Center for Ollama, Claude and Gemini',
    seoTitle: 'RAPR AI Review: Desktop AI Agent Command Center',
    intro: 'RAPR AI, available at [raprai.com](https://raprai.com/), is a free, open-source (MIT) workspace that runs the AI tools you already have, such as Claude Code, Codex, Antigravity, Cursor and Ollama, side by side and from one place. It runs on Windows, macOS or your own Linux server, and you can also reach it from a browser, Telegram, WhatsApp, Discord or Slack. It is local and offline only when you use it with a local model; with a cloud AI, your conversation goes to that provider. PromptQuorum has not tested RAPR AI; this review is based on the project\'s website, source repository and policies.',
    metaDescription: 'RAPR AI review: a free, open-source (MIT) app for Windows, macOS and Linux servers that runs Claude Code, Codex, Ollama and other AIs together, with approvals.',
    twitterDescription: 'RAPR AI review: free MIT-licensed workspace that runs Claude Code, Codex, Gemini tools and Ollama side by side on Windows, macOS or your own Linux server.',
    audience: 'People who already use one or more coding AIs or Ollama and want them in one workspace with approvals, comparisons and phone access.',
    readTime: '11 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI is a free, open-source (MIT) app that coordinates Claude Code, Codex, Antigravity, Cursor, Ollama and other AIs from one workspace on Windows 10/11, macOS 12+ or a Linux server.** It asks before an AI sends, posts, merges, pays or deletes in a connected app (with limits for Codex and Gemini), and it stays offline only when you use a local model such as one served by Ollama.',
    quickAnswerTop: {
      en: {
        question: 'Is RAPR AI a local AI app or a cloud tool?',
        answer: 'Both. RAPR AI runs on your own computer or server and stores chats, settings and keys there. Whether a prompt leaves your machine depends on the AI you pick: a local model through Ollama or LM Studio keeps it local, while Claude, Codex, Gemini tools, Cursor, Groq or OpenRouter send it to that provider.',
        bullets: [
          'Free and open source under the MIT license; you still pay for any AI subscription or API usage.',
          'Runs on Windows 10/11, macOS 12+ and Linux servers (Ubuntu/Debian, x86 or ARM).',
          'Offline use requires a local model, for example through Ollama.',
          'Group chats, bake-offs, a morning brief, approval prompts, MCP connectors and phone control.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'What Is RAPR AI?',
        anchor: 'what-is-rapr',
      },
      {
        label: 'What Can You Do With RAPR AI?',
        anchor: 'core-features',
      },
      {
        label: 'How Do You Install It?',
        anchor: 'install',
      },
      {
        label: 'Is RAPR AI Actually Local?',
        anchor: 'is-rapr-local',
      },
      {
        label: 'Platforms and Pricing',
        anchor: 'platforms-pricing',
      },
      {
        label: 'RAPR AI Alternatives',
        anchor: 'alternatives',
      },
      {
        label: 'Who Should Use RAPR AI',
        anchor: 'who-should-use',
      },
      {
        label: 'Who Should Not Use RAPR AI',
        anchor: 'who-should-not-use',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'RAPR AI ([raprai.com](https://raprai.com/)) is a free, MIT-licensed workspace that runs coding agents and chat models side by side: Claude Code, Codex, Cursor, Antigravity, Grok, Copilot CLI, OpenCode, Aider, Goose, Ollama and more.',
          'It runs on Windows 10/11, macOS 12+ and Linux servers; the source is on [GitHub](https://github.com/rawalrahul/raprai).',
          'Version 2.1.0 is the current version in the repository and on the website; the last code update we found was December 12, 2026.',
          'Main functions: group chats, bake-offs, a morning brief, approval prompts with an audit log, shared memory, pipelines, AI Council, phone control and use inside other editors via MCP.',
          'It is offline only with a local model. Cloud AIs receive your prompt, and Telegram or WhatsApp control sends messages through those services.',
          'The project is young (public repository since October 2026), and PromptQuorum has not tested it.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'What Is RAPR AI?',
        content: [
          '**RAPR AI is a self-hosted workspace that starts other AIs\' own command-line tools and lets them work in one place.** It does not ship a model of its own: it uses your existing sign-ins, API keys or a local model server.',
          'The project\'s pitch is that the subscriptions you already have can cooperate like a single team. Its source is published under the MIT license on [GitHub](https://github.com/rawalrahul/raprai), and no RAPR AI account is needed.',
          'The current version is 2.1.0. The last code update in the repository was on December 12, 2026, and the latest tagged GitHub release is 2.0.5 from October 23, 2026.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'What Can You Actually Do With RAPR AI?',
        content: [
          'RAPR AI\'s feature set is about coordinating AIs rather than being one:',
        ],
        items: [
          '**Group chats and crews.** Several AIs answer in one conversation and read each other\'s replies; ready-made crews cover code review, research, launch and debate.',
          '**Bake-offs.** Two to four AIs do the same task, each in its own copy of your project, so you can compare diffs, test results and time before you merge one.',
          '**Morning brief and Needs you.** A scheduled list of approvals, unfinished sessions, task results and what each chosen AI finds in its own connected apps.',
          '**Approval prompts.** Before an AI sends, posts, comments, merges, pays or deletes in a connected app, RAPR AI asks you. This covers Claude Code and tool calls made through RAPR AI; Codex and Gemini calls to apps in their own settings follow their own approval rules.',
          '**Shared memory, playbooks and pipelines.** Facts learned in one session are available to others, and multi-step flows can chain different AIs.',
          '**AI Council.** The same question is debated by several AIs with a moderator, instead of relying on one answer.',
          '**Phone and editor access.** Telegram, WhatsApp, Discord and Slack control; an MCP server lets Claude Code, Codex, Cursor or Windsurf ask another AI for a second opinion.',
          '**Connectors and voice.** Any [MCP](https://modelcontextprotocol.io) server, including Zapier and Composio; voice replies with the local Kokoro voice, or ElevenLabs if you add a key.',
          '**Computer use.** Desktop mouse and keyboard control exists, but it is switched off until you enable it.',
        ],
      },
      install: {
        id: 'install',
        title: 'How Do You Install RAPR AI?',
        content: [
          '**RAPR AI installs with one command per platform, and the same command updates it.** The download page recommends 8 GB of RAM and 2 GB of free disk on Windows and macOS; a Linux server needs at least 1 GB of RAM (2 GB or more recommended) and 4 GB of disk.',
        ],
        items: [
          '**Windows 10/11 (PowerShell):** run the install script from the [download page](https://raprai.com/download). Python 3.12 is installed if it is missing. The older .exe installer has been replaced.',
          '**macOS 12+ (Terminal):** run the macOS install command on the same page; Apple silicon and Intel are listed.',
          '**Linux server (SSH):** the server script sets up Docker and prints a public web address.',
          '**First start:** set a PIN, connect a Telegram bot if you like, and open a session with the AI you choose. Install the AI command-line tools you want to use; RAPR AI detects them.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'Is RAPR AI Actually a Local AI Tool?',
        content: [
          '**RAPR AI is local and offline only when you use a local model, for example through [Ollama](https://ollama.com) or LM Studio.** The app itself runs on your machine or your server, but cloud AIs receive the prompts you send them.',
          'According to the project, chats, settings and keys stay in its data folder on your machine, and keys are encrypted. Its [privacy policy](https://raprai.com/privacy) says the app has no telemetry and installing it sends nothing; the same policy also mentions anonymous analytics of feature use without saying which data source it covers.',
          'The app checks GitHub every hour for updates, which you can turn off (UPDATE_CHECK=0). The usage ribbon asks each AI\'s own service for your plan usage. Because it runs AI command-line tools and shell commands, treat it like any tool with access to your files.',
        ],
        note: 'If privacy is your main reason, use a local model only, switch off the phone channels you do not need and turn off the update check. Adding a cloud AI to a chat, bake-off or pipeline sends that step to its provider.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI Platform Support and Pricing',
        columns: [
          'Platform / Plan',
          'Status',
          'What to expect',
        ],
        rows: [
          {
            'Platform / Plan': 'Windows',
            Status: 'Supported',
            'What to expect': 'Windows 10 or 11; one PowerShell command.',
          },
          {
            'Platform / Plan': 'macOS',
            Status: 'Supported',
            'What to expect': 'macOS 12 or later, Apple silicon or Intel.',
          },
          {
            'Platform / Plan': 'Linux server',
            Status: 'Supported',
            'What to expect': 'Ubuntu or Debian, x86 or ARM, runs in Docker.',
          },
          {
            'Platform / Plan': 'Pricing',
            Status: 'Free (MIT)',
            'What to expect': 'No RAPR AI fee or account; your AI subscriptions and API usage still cost money.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'What Are the Alternatives to RAPR AI?',
        content: [
          '**The closest alternatives are other free tools that run several coding agents at once.** License and platform details come from each project\'s repository; PromptQuorum has not compared them hands-on with RAPR AI.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)** (MIT): desktop app for macOS, Windows and Linux plus mobile access, with your own agent subscriptions. See our [Orca review](/power-local-llm/orca-review).',
          '**[Paseo](https://github.com/getpaseo/paseo)** (Apache-2.0): a local daemon that manages coding agents from desktop, web, mobile and the command line.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)** (Apache-2.0): desktop app for macOS, Windows and Linux that runs agents in separate Git worktrees.',
          '**[Goose](/power-local-llm/goose-review):** an open-source agent to use when you want one agent rather than a coordinator; RAPR AI can also drive it.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use RAPR AI',
        items: [
          '**You pay for more than one AI.** Claude Code, Codex, Cursor and others can share one chat, one memory and one approval queue.',
          '**You want to compare results.** Bake-offs give each AI its own project copy before you merge anything.',
          '**You want to approve actions from your phone.** Telegram and WhatsApp let you answer prompts away from the desk.',
          '**You want to self-host.** The Linux server install keeps it running while your laptop is off.',
          '**You already run Ollama.** Local models handle easy tasks, and cloud AIs can be saved for harder ones.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use RAPR AI',
        items: [
          '**You want only an offline chat app.** A simpler local client is enough; RAPR AI is built around coordinating agents and connected apps.',
          '**You cannot install command-line tools.** Most AIs run through their own CLIs, which must be installed and signed in.',
          '**You need a long track record.** The public repository dates from October 2026, and no independent long-term reliability data is available.',
          '**You cannot accept an app that runs shell commands.** AI agents can read and change files; review the approval settings before using it on important work.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is RAPR AI free?',
            a: 'Yes. It is free and open source under the MIT license, with no RAPR AI account. You still pay for any AI subscription or API usage that you connect.',
          },
          {
            q: 'Does RAPR AI work offline?',
            a: 'Only with a local model, for example one served by Ollama or LM Studio. Claude, Codex, Gemini tools, Cursor, Groq or OpenRouter need internet and receive your prompt.',
          },
          {
            q: 'Is RAPR AI available for Mac or Linux?',
            a: 'Yes. The repository and website list macOS 12 or later and Linux servers (Ubuntu or Debian, x86 or ARM), alongside Windows 10 and 11.',
          },
          {
            q: 'What is the AI Council feature in RAPR AI?',
            a: 'Several AIs discuss the same question with a moderator, so you can weigh different answers instead of relying on one model.',
          },
          {
            q: 'Does RAPR AI store my data or API keys in the cloud?',
            a: 'The project says chats, settings and encrypted keys stay on your computer or your own server. Prompts still go to whichever cloud AI you use. PromptQuorum has not audited these claims. This is not legal advice.',
          },
          {
            q: 'What is the "computer use" or desktop automation feature in RAPR AI?',
            a: 'It lets an AI use the mouse, keyboard and windows on your desktop. It is off until you enable it.',
          },
          {
            q: 'What is MCP, and what do RAPR AI\'s MCP connectors do?',
            a: '[Model Context Protocol (MCP)](https://modelcontextprotocol.io) is a standard for connecting AI to tools. RAPR AI can add any MCP server, plus Zapier and Composio, and can itself act as an MCP server inside Claude Code, Codex or Cursor.',
          },
          {
            q: 'Can RAPR AI replace Ollama, Claude, or Cursor?',
            a: 'No. It coordinates them. You need the tools, sign-ins or local models you want it to use.',
          },
          {
            q: 'Does RAPR AI support voice responses?',
            a: 'Yes. Replies can be read by the local Kokoro voice, or by ElevenLabs if you add a key. Live voice conversation needs an OpenAI or Gemini API key.',
          },
          {
            q: 'Is RAPR AI worth it?',
            a: 'It is worth a try if you use several AIs and want shared chats, comparisons and approvals in one place. For a single local chat model, a simpler app is enough.',
          },
          {
            q: 'What are good alternatives to RAPR AI?',
            a: 'Orca, Paseo and Emdash Classic also run coding agents side by side. Goose is an option if you want one open-source agent instead of a coordinator.',
          },
          {
            q: 'Do the website terms match the open-source license?',
            a: 'Not fully. The repository uses the MIT license, while the Terms of Service on raprai.com (last updated March 21, 2026) still restrict redistribution and derivative works. Ask the maker if this matters for your use.',
          },
          {
            q: 'How is RAPR AI different from using Claude Code or Codex directly?',
            a: 'A single agent works with its own model and connections. RAPR AI puts several of them in one workspace with group chats, bake-offs, a shared memory and one place to approve actions.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RAPR AI is worth evaluating if you already use two or more AI tools and want them in one workspace with approvals, comparisons and phone access, on Windows, macOS or your own Linux server. It is free and MIT-licensed, but offline only with a local model, and it is a young project that PromptQuorum has not tested. Start with a non-critical folder and check the approval settings first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RAPR AI official site](https://raprai.com): product description and version.',
          '[RAPR AI download page](https://raprai.com/download): platforms, requirements and price.',
          '[RAPR AI repository on GitHub](https://github.com/rawalrahul/raprai): README, guide, release notes, license and last code update.',
          '[RAPR AI privacy policy](https://raprai.com/privacy) and [terms](https://raprai.com/terms): data handling and usage rules.',
          '[Ollama official site](https://ollama.com): the local model server.',
          '[Model Context Protocol](https://modelcontextprotocol.io): the open standard behind the connectors.',
          '[OpenRouter](https://openrouter.ai): an optional cloud routing service.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Connect Ollama to Databases and APIs With MCP: Local Agent Setup 2026](/power-local-llm/local-ai-agents-with-mcp) — a hands-on MCP setup guide for local agents, useful background for RAPR AI\'s MCP connectors.',
          '[Local AI Agents in 2026: What Actually Works (And What Still Fails)](/power-local-llm/autonomous-local-agents-actually-work) — a broader look at the current state of local agent tooling RAPR AI competes in.',
          '[Replace Zapier With Local AI Agents: 5 Workflows That Save $30/Month (2026)](/power-local-llm/replace-zapier-with-local-ai-agents) — useful if you are weighing RAPR AI\'s Zapier MCP connector against a fully local alternative.',
          '[The Complete Local LLM Software Directory: ' + TOTAL_TOOL_COUNT + ' Tools to Run AI on Your Own Hardware (2026)](/directory) — see where RAPR AI fits among other local and hybrid AI tools.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-ar.webp',
    title: 'مراجعة ⁨RAPR AI⁩: مركز تحكم سطح مكتب محلي لـ ⁨Ollama⁩ و⁨Claude⁩ و⁨Gemini⁩',
    seoTitle: 'مراجعة ⁨RAPR AI⁩: مركز تحكم لوكلاء الذكاء الاصطناعي',
    intro: 'RAPR AI، المتاح على [raprai.com](https://raprai.com/)، مساحة عمل مجانية مفتوحة المصدر (MIT) تشغّل أدوات الذكاء الاصطناعي التي لديك بالفعل، مثل Claude Code وCodex وAntigravity وCursor وOllama، جنباً إلى جنب من مكان واحد. يعمل على Windows أو macOS أو خادم Linux خاص بك، ويمكن التحكم فيه أيضاً من المتصفح أو Telegram أو WhatsApp أو Discord أو Slack. لا يكون محلياً ودون اتصال إلا مع نموذج محلي؛ أما مع ذكاء اصطناعي سحابي فتنتقل محادثتك إلى مزوده. لم تختبر PromptQuorum تطبيق RAPR AI؛ وتستند هذه المراجعة إلى موقع المشروع ومستودع الشيفرة وسياساته.',
    metaDescription: 'مراجعة RAPR AI: تطبيق مجاني مفتوح المصدر (MIT) لنظامي Windows وmacOS وخوادم Linux يشغّل Claude Code وCodex وOllama معاً مع طلب الموافقة.',
    twitterDescription: 'مراجعة RAPR AI: مساحة عمل مجانية برخصة MIT تشغّل Claude Code وCodex وأدوات Gemini وOllama جنباً إلى جنب على Windows أو macOS أو خادم Linux خاص بك.',
    audience: 'من يستخدم بالفعل أداة أو أكثر من أدوات البرمجة بالذكاء الاصطناعي أو Ollama ويريدها في مساحة واحدة مع الموافقات والمقارنات والتحكم من الهاتف.',
    readTime: '11 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI تطبيق مجاني مفتوح المصدر (MIT) ينسّق Claude Code وCodex وAntigravity وCursor وOllama وغيرها من مساحة عمل واحدة على Windows 10/11 أو macOS 12+ أو خادم Linux.** يطلب موافقتك قبل أن يرسل الذكاء الاصطناعي أو ينشر أو يدمج أو يدفع أو يحذف في تطبيق متصل (مع قيود على Codex وGemini)، ولا يعمل دون اتصال إلا مع نموذج محلي مثل ما يقدمه Ollama.',
    quickAnswerTop: {
      ar: {
        question: 'هل RAPR AI تطبيق ذكاء اصطناعي محلي أم أداة سحابية؟',
        answer: 'الاثنان معاً. يعمل RAPR AI على حاسوبك أو خادمك ويحفظ المحادثات والإعدادات والمفاتيح هناك. خروج الطلب من جهازك يعتمد على الأداة التي تختارها: النموذج المحلي عبر Ollama أو LM Studio يبقيه لديك، بينما يستلمه Claude وCodex وأدوات Gemini وCursor وGroq وOpenRouter.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة MIT؛ وتبقى رسوم اشتراكاتك واستخدام API على حسابك.',
          'يعمل على Windows 10/11 وmacOS 12+ وخوادم Linux (Ubuntu/Debian بمعالجات x86 أو ARM).',
          'العمل دون اتصال يتطلب نموذجاً محلياً، مثلاً عبر Ollama.',
          'محادثات جماعية ومنافسات bake-off وملخص صباحي وطلبات موافقة وموصلات MCP وتحكم من الهاتف.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'ما هو RAPR AI؟',
        anchor: 'what-is-rapr',
      },
      {
        label: 'ماذا يمكنك أن تفعل بـ RAPR AI؟',
        anchor: 'core-features',
      },
      {
        label: 'كيف تثبّته؟',
        anchor: 'install',
      },
      {
        label: 'هل RAPR AI محلي فعلاً؟',
        anchor: 'is-rapr-local',
      },
      {
        label: 'المنصات والسعر',
        anchor: 'platforms-pricing',
      },
      {
        label: 'بدائل RAPR AI',
        anchor: 'alternatives',
      },
      {
        label: 'لمن يناسب RAPR AI',
        anchor: 'who-should-use',
      },
      {
        label: 'لمن لا يناسب RAPR AI',
        anchor: 'who-should-not-use',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'RAPR AI ([raprai.com](https://raprai.com/)) مساحة عمل مجانية برخصة MIT تشغّل وكلاء البرمجة ونماذج المحادثة جنباً إلى جنب: Claude Code وCodex وCursor وAntigravity وGrok وCopilot CLI وOpenCode وAider وGoose وOllama وغيرها.',
          'يعمل على Windows 10/11 وmacOS 12+ وخوادم Linux، والشيفرة منشورة على [GitHub](https://github.com/rawalrahul/raprai).',
          'الإصدار 2.1.0 هو الحالي في المستودع والموقع، وآخر تحديث للشيفرة وجدناه بتاريخ 12 ديسمبر 2026.',
          'أبرز الوظائف: محادثات جماعية، ومنافسات bake-off، وملخص صباحي، وطلبات موافقة مع سجل تدقيق، وذاكرة مشتركة، وخطوط عمل، وAI Council، وتحكم من الهاتف، واستخدامه داخل محررات أخرى عبر MCP.',
          'لا يعمل دون اتصال إلا مع نموذج محلي. تستلم الأدوات السحابية طلبك، ويمر التحكم عبر Telegram أو WhatsApp من خلال هاتين الخدمتين.',
          'المشروع حديث (مستودع عام منذ أكتوبر 2026) ولم تختبره PromptQuorum.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'ما هو RAPR AI؟',
        content: [
          '**RAPR AI مساحة عمل ذاتية الاستضافة تشغّل أدوات سطر الأوامر الخاصة بالأدوات الأخرى وتجعلها تعمل في مكان واحد.** لا يأتي بنموذج خاص به، بل يستخدم تسجيلات دخولك أو مفاتيح API أو خادم نماذج محلياً.',
          'يصفه المشروع بأنه كل أدوات الذكاء الاصطناعي التي تدفع مقابلها تعمل كفريق واحد. تُنشر الشيفرة برخصة MIT على [GitHub](https://github.com/rawalrahul/raprai) ولا يلزم حساب RAPR AI.',
          'الإصدار الحالي 2.1.0. آخر تحديث للشيفرة في المستودع كان في 12 ديسمبر 2026، وأحدث إصدار موسوم على GitHub هو 2.0.5 بتاريخ 23 أكتوبر 2026.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'ماذا يمكنك أن تفعل فعلياً بـ RAPR AI؟',
        content: [
          'وظائفه تدور حول تنسيق أدوات الذكاء الاصطناعي لا أن يكون واحدة منها:',
        ],
        items: [
          '**المحادثات الجماعية والفرق.** تجيب عدة أدوات في محادثة واحدة وتقرأ ردود بعضها، مع فرق جاهزة لمراجعة الشيفرة والبحث والإطلاق والمناظرة.',
          '**Bake-off.** تنفذ أداتان إلى أربع المهمة نفسها، كل منها في نسخة من مشروعك، فتقارن التغييرات ونتائج الاختبارات والوقت قبل الدمج.',
          '**الملخص الصباحي و"Needs you".** قائمة مجدولة بالموافقات المعلقة والجلسات غير المكتملة والنتائج وما تجده كل أداة في تطبيقاتها المتصلة.',
          '**طلبات الموافقة.** يسألك RAPR AI قبل أن ترسل أداة أو تنشر أو تعلّق أو تدمج أو تدفع أو تحذف في تطبيق متصل. يشمل ذلك Claude Code والاستدعاءات عبر RAPR AI، أما استدعاءات Codex وGemini لتطبيقات ضمن إعداداتهما فتتبع قواعدهما.',
          '**ذاكرة مشتركة وأدلة عمل وخطوط عمل.** ما تتعلمه جلسة يتاح للأخرى، وتربط الخطوات المتعددة أدوات مختلفة.',
          '**AI Council.** تناقش عدة أدوات السؤال نفسه مع مدير للحوار بدلاً من الاعتماد على إجابة واحدة.',
          '**الوصول من الهاتف والمحرر.** تحكم عبر Telegram وWhatsApp وDiscord وSlack، ويتيح خادم MCP لـ Claude Code أو Codex أو Cursor أو Windsurf طلب رأي ثانٍ من أداة أخرى.',
          '**الموصلات والصوت.** أي خادم [MCP](https://modelcontextprotocol.io) بما فيه Zapier وComposio، وقراءة صوتية بصوت Kokoro المحلي أو عبر ElevenLabs بإضافة مفتاح.',
          '**Computer use.** يوجد تحكم بالفأرة ولوحة المفاتيح، لكنه مغلق حتى تفعّله.',
        ],
      },
      install: {
        id: 'install',
        title: 'كيف تثبّت RAPR AI؟',
        content: [
          '**يُثبّت RAPR AI بأمر واحد لكل منصة، والأمر نفسه يحدّثه.** توصي صفحة التنزيل بذاكرة 8 GB ومساحة خالية 2 GB على Windows وmacOS، ويحتاج خادم Linux إلى 1 GB على الأقل (ويُوصى بـ 2 GB أو أكثر) و4 GB من القرص.',
        ],
        items: [
          '**Windows 10/11 (PowerShell):** شغّل سكربت التثبيت من [صفحة التنزيل](https://raprai.com/download). يُثبّت Python 3.12 إن لم يكن موجوداً. وقد استُبدل مثبّت .exe القديم.',
          '**macOS 12+ (الطرفية):** شغّل أمر macOS من الصفحة نفسها؛ ويذكر Apple Silicon وIntel.',
          '**خادم Linux (SSH):** يعدّ سكربت الخادم Docker ويعرض عنوان ويب عاماً.',
          '**التشغيل الأول:** عيّن رمز PIN، وأضف بوت Telegram إن شئت، ثم اختر أداة وابدأ جلسة. ثبّت أدوات سطر الأوامر التي تريدها فيكتشفها RAPR AI.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'هل RAPR AI أداة ذكاء اصطناعي محلية فعلاً؟',
        content: [
          '**لا يكون RAPR AI محلياً ودون اتصال إلا مع نموذج محلي، مثلاً عبر [Ollama](https://ollama.com) أو LM Studio.** يعمل التطبيق على جهازك أو خادمك، لكن الأدوات السحابية تستلم الطلبات التي ترسلها إليها.',
          'بحسب المشروع، تبقى المحادثات والإعدادات والمفاتيح المشفرة في مجلد البيانات على جهازك. وتقول [سياسة الخصوصية](https://raprai.com/privacy) إن التطبيق بلا قياس عن بُعد وإن تثبيته لا يرسل شيئاً؛ غير أن السياسة نفسها تذكر أيضاً تحليلات مجهولة لاستخدام الميزات دون تحديد مصدر تلك البيانات.',
          'يتحقق التطبيق من GitHub كل ساعة بحثاً عن تحديثات ويمكن إيقاف ذلك (UPDATE_CHECK=0). ويستعلم شريط الاستخدام من خدمة كل أداة عن حصتك. ولأنه يشغّل أدوات سطر الأوامر وأوامر shell، تعامل معه كأي أداة تصل إلى ملفاتك.',
        ],
        note: 'إذا كانت الخصوصية سببك الرئيسي، فاستخدم نموذجاً محلياً فقط وأوقف قنوات الهاتف غير الضرورية والتحقق من التحديثات. إضافة أداة سحابية إلى محادثة أو bake-off أو خط عمل ترسل تلك الخطوة إلى مزودها.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI: المنصات المدعومة والسعر',
        columns: [
          'المنصة / الخطة',
          'الحالة',
          'ما يمكن توقعه',
        ],
        rows: [
          {
            'المنصة / الخطة': 'Windows',
            'الحالة': 'مدعوم',
            'ما يمكن توقعه': 'Windows 10 أو 11؛ أمر PowerShell واحد.',
          },
          {
            'المنصة / الخطة': 'macOS',
            'الحالة': 'مدعوم',
            'ما يمكن توقعه': 'macOS 12 أو أحدث، Apple Silicon أو Intel.',
          },
          {
            'المنصة / الخطة': 'خادم Linux',
            'الحالة': 'مدعوم',
            'ما يمكن توقعه': 'Ubuntu أو Debian، x86 أو ARM، عبر Docker.',
          },
          {
            'المنصة / الخطة': 'السعر',
            'الحالة': 'مجاني (MIT)',
            'ما يمكن توقعه': 'بلا رسوم أو حساب RAPR AI؛ وتبقى الاشتراكات واستخدام API مدفوعة.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'ما بدائل RAPR AI؟',
        content: [
          '**أقرب البدائل أدوات مجانية أخرى تشغّل عدة وكلاء برمجة معاً.** معلومات الرخص والمنصات مأخوذة من مستودع كل مشروع، ولم تقارنها PromptQuorum عملياً بـ RAPR AI.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)** (MIT): تطبيق سطح مكتب لـ macOS وWindows وLinux مع وصول من الهاتف، باشتراكاتك الخاصة. راجع [مراجعتنا لـ Orca](/ar/power-local-llm/orca-review).',
          '**[Paseo](https://github.com/getpaseo/paseo)** (Apache-2.0): خدمة محلية تدير الوكلاء من سطح المكتب والويب والهاتف وسطر الأوامر.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)** (Apache-2.0): تطبيق سطح مكتب لـ macOS وWindows وLinux يشغّل الوكلاء في أشجار عمل Git منفصلة.',
          '**[Goose](/ar/power-local-llm/goose-review):** وكيل مفتوح المصدر إن أردت وكيلاً واحداً بدل منسّق، ويستطيع RAPR AI تشغيله أيضاً.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب RAPR AI',
        items: [
          '**تدفع لأكثر من أداة.** يشترك Claude Code وCodex وCursor وغيرها في المحادثة والذاكرة وقائمة الموافقات.',
          '**تريد مقارنة النتائج.** تمنح منافسات bake-off كل أداة نسخة من المشروع قبل الدمج.',
          '**تريد الموافقة من هاتفك.** يتيح Telegram وWhatsApp الرد بعيداً عن المكتب.',
          '**تريد الاستضافة الذاتية.** يستمر التثبيت على خادم Linux في العمل وحاسوبك مغلق.',
          '**تستخدم Ollama بالفعل.** تتولى النماذج المحلية المهام السهلة والأدوات السحابية الأصعب.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب RAPR AI',
        items: [
          '**تريد تطبيق محادثة دون اتصال فقط.** يكفي عميل محلي أبسط؛ فـ RAPR AI مصمم لتنسيق الوكلاء والتطبيقات المتصلة.',
          '**لا يمكنك تثبيت أدوات سطر الأوامر.** تعمل معظم الأدوات عبر واجهاتها الخاصة التي تتطلب التثبيت وتسجيل الدخول.',
          '**تحتاج إلى سجل طويل.** يعود المستودع العام إلى أكتوبر 2026 ولا توجد بيانات مستقلة عن الموثوقية طويلة المدى.',
          '**لا تقبل تطبيقاً ينفذ أوامر shell.** يمكن للوكلاء قراءة الملفات وتغييرها؛ راجع إعدادات الموافقة قبل العمل المهم.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل RAPR AI مجاني؟',
            a: 'نعم. هو مجاني ومفتوح المصدر برخصة MIT دون حساب RAPR AI. وتبقى رسوم اشتراكاتك أو استخدام API المتصلة.',
          },
          {
            q: 'هل يعمل RAPR AI دون اتصال؟',
            a: 'فقط مع نموذج محلي، مثل ما يقدمه Ollama أو LM Studio. أما Claude وCodex وأدوات Gemini وCursor وGroq وOpenRouter فتحتاج إلى الإنترنت وتستلم طلبك.',
          },
          {
            q: 'هل يتوفر RAPR AI لنظام Mac أو Linux؟',
            a: 'نعم. يذكر المستودع والموقع macOS 12 أو أحدث وخوادم Linux (Ubuntu أو Debian بمعالجات x86 أو ARM) إلى جانب Windows 10 و11.',
          },
          {
            q: 'ما ميزة AI Council في RAPR AI؟',
            a: 'تناقش عدة أدوات السؤال نفسه مع مدير للحوار، فتوازن بين الإجابات بدلاً من الاعتماد على نموذج واحد.',
          },
          {
            q: 'هل يخزّن RAPR AI بياناتي أو مفاتيح API في السحابة؟',
            a: 'بحسب المشروع تبقى المحادثات والإعدادات والمفاتيح المشفرة على حاسوبك أو خادمك. ومع ذلك تذهب الطلبات إلى الأداة السحابية التي تستخدمها. لم تدقق PromptQuorum هذه الادعاءات. وهذا ليس مشورة قانونية.',
          },
          {
            q: 'ما وظيفة "computer use" أو أتمتة سطح المكتب في RAPR AI؟',
            a: 'تتيح للأداة استخدام الفأرة ولوحة المفاتيح والنوافذ على سطح مكتبك. وهي مغلقة حتى تفعّلها.',
          },
          {
            q: 'ما هو MCP وماذا تفعل موصلات MCP في RAPR AI؟',
            a: '[بروتوكول سياق النموذج (MCP)](https://modelcontextprotocol.io) معيار لربط الذكاء الاصطناعي بالأدوات. يضيف RAPR AI أي خادم MCP إضافة إلى Zapier وComposio، ويعمل هو نفسه خادم MCP داخل Claude Code أو Codex أو Cursor.',
          },
          {
            q: 'هل يحل RAPR AI محل Ollama أو Claude أو Cursor؟',
            a: 'لا. هو ينسّق بينها. تظل بحاجة إلى الأدوات أو تسجيلات الدخول أو النماذج المحلية التي تريدها.',
          },
          {
            q: 'هل يدعم RAPR AI الردود الصوتية؟',
            a: 'نعم. يقرأ صوت Kokoro المحلي الردود، أو ElevenLabs بإضافة مفتاح. وتتطلب المحادثة الصوتية الحية مفتاح API من OpenAI أو Gemini.',
          },
          {
            q: 'هل يستحق RAPR AI التجربة؟',
            a: 'يستحق التجربة إن كنت تستخدم عدة أدوات وتريد المحادثات والمقارنات والموافقات في مكان واحد. أما لنموذج محادثة محلي واحد فيكفي تطبيق أبسط.',
          },
          {
            q: 'ما البدائل الجيدة لـ RAPR AI؟',
            a: 'تشغّل Orca وPaseo وEmdash Classic أيضاً وكلاء البرمجة جنباً إلى جنب. وGoose خيار إن أردت وكيلاً مفتوح المصدر واحداً بدل منسّق.',
          },
          {
            q: 'هل تتوافق شروط الموقع مع رخصة المصدر المفتوح؟',
            a: 'ليس تماماً. المستودع برخصة MIT، لكن شروط الخدمة على raprai.com (آخر تحديث 21 مارس 2026) ما زالت تقيّد إعادة التوزيع والأعمال المشتقة. اسأل المطوّر إن كان ذلك مهماً لك.',
          },
          {
            q: 'بم يختلف RAPR AI عن استخدام Claude Code أو Codex مباشرة؟',
            a: 'يعمل الوكيل المنفرد بنموذجه واتصالاته فقط. أما RAPR AI فيجمع عدة وكلاء مع محادثات جماعية وbake-off وذاكرة مشتركة ومكان واحد للموافقة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق RAPR AI التقييم إن كنت تستخدم أداتي ذكاء اصطناعي أو أكثر وتريدها في مساحة واحدة مع الموافقات والمقارنات والوصول من الهاتف، على Windows أو macOS أو خادم Linux خاص بك. هو مجاني برخصة MIT، لكنه لا يعمل دون اتصال إلا مع نموذج محلي، وهو مشروع حديث لم تختبره PromptQuorum. ابدأ بمجلد غير حساس وتحقق من إعدادات الموافقة أولاً.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع RAPR AI الرسمي](https://raprai.com): وصف المنتج والإصدار.',
          '[صفحة تنزيل RAPR AI](https://raprai.com/download): المنصات والمتطلبات والسعر.',
          '[مستودع RAPR AI على GitHub](https://github.com/rawalrahul/raprai): ملف README والدليل وملاحظات الإصدار والرخصة وآخر تحديث للشيفرة.',
          '[سياسة خصوصية](https://raprai.com/privacy) و[شروط](https://raprai.com/terms) RAPR AI: التعامل مع البيانات وقواعد الاستخدام.',
          '[موقع Ollama الرسمي](https://ollama.com): خادم النماذج المحلي.',
          '[بروتوكول سياق النموذج](https://modelcontextprotocol.io): المعيار المفتوح وراء الموصلات.',
          '[OpenRouter](https://openrouter.ai): خدمة توجيه سحابية اختيارية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[ربط Ollama بقواعد البيانات وواجهات API عبر MCP: إعداد وكيل محلي 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — دليل عملي لإعداد ⁨MCP⁩ للوكلاء المحليين، خلفية مفيدة لموصلات ⁨RAPR AI⁩ لـ ⁨MCP⁩.',
          '[وكلاء الذكاء الاصطناعي المحليون في 2026: ما ينجح فعلًا (وما لا يزال يفشل)](/ar/power-local-llm/autonomous-local-agents-actually-work) — نظرة أوسع على الوضع الحالي لأدوات الوكلاء المحليين التي تنافس فيها ⁨RAPR AI⁩.',
          '[استبدل Zapier بوكلاء ذكاء اصطناعي محليين: 5 مهام سير عمل توفّر 30 دولارًا شهريًا (2026)](/ar/power-local-llm/replace-zapier-with-local-ai-agents) — مفيد إذا كنت تقارن موصل ⁨Zapier⁩ في ⁨RAPR AI⁩ ببديل محلي بالكامل.',
          '[الدليل الكامل لبرمجيات LLM المحلية: ' + TOTAL_TOOL_COUNT + ' أداة لتشغيل الذكاء الاصطناعي على عتادك الخاص (2026)](/ar/directory) — تعرّف على موقع ⁨RAPR AI⁩ بين أدوات الذكاء الاصطناعي المحلية والهجينة الأخرى.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-de.webp',
    title: 'RAPR-AI-Rezension: Lokale Desktop-Kommandozentrale für Ollama, Claude und Gemini',
    seoTitle: 'RAPR-AI-Rezension: Kommandozentrale für KI-Agenten',
    intro: 'RAPR AI, erhältlich unter [raprai.com](https://raprai.com/), ist ein kostenloser Open-Source-Arbeitsbereich (MIT), der die KI-Werkzeuge, die Sie bereits nutzen, etwa Claude Code, Codex, Antigravity, Cursor und Ollama, nebeneinander an einem Ort ausführt. Er läuft unter Windows, macOS oder auf Ihrem eigenen Linux-Server und ist auch per Browser, Telegram, WhatsApp, Discord oder Slack erreichbar. Lokal und offline arbeitet er nur mit einem lokalen Modell; bei einer Cloud-KI geht Ihre Unterhaltung an deren Anbieter. PromptQuorum hat RAPR AI nicht getestet; diese Rezension stützt sich auf Website, Quellcode-Repository und Richtlinien des Projekts.',
    metaDescription: 'RAPR AI im Test: kostenlose Open-Source-App (MIT) für Windows, macOS und Linux-Server, die Claude Code, Codex, Ollama und mehr gemeinsam steuert, mit Freigaben.',
    twitterDescription: 'RAPR AI Rezension: kostenloser MIT-Arbeitsbereich für Claude Code, Codex, Gemini-Werkzeuge und Ollama nebeneinander, unter Windows, macOS oder auf eigenem Linux-Server.',
    audience: 'Personen, die bereits eine oder mehrere Coding-KIs oder Ollama nutzen und sie in einem Arbeitsbereich mit Freigaben, Vergleichen und Handyzugriff wollen.',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI ist eine kostenlose Open-Source-App (MIT), die Claude Code, Codex, Antigravity, Cursor, Ollama und weitere KIs aus einem Arbeitsbereich unter Windows 10/11, macOS 12+ oder auf einem Linux-Server koordiniert.** Bevor eine KI in einer verbundenen App etwas sendet, postet, zusammenführt, bezahlt oder löscht, fragt sie nach (mit Einschränkungen bei Codex und Gemini), und offline bleibt sie nur mit einem lokalen Modell, etwa über Ollama.',
    quickAnswerTop: {
      de: {
        question: 'Ist RAPR AI eine lokale KI-App oder ein Cloud-Tool?',
        answer: 'Beides. RAPR AI läuft auf Ihrem eigenen Computer oder Server und speichert Chats, Einstellungen und Schlüssel dort. Ob ein Prompt Ihren Rechner verlässt, hängt von der gewählten KI ab: Ein lokales Modell über Ollama oder LM Studio hält ihn lokal, Claude, Codex, Gemini-Werkzeuge, Cursor, Groq oder OpenRouter erhalten ihn.',
        bullets: [
          'Kostenlos und quelloffen unter der MIT-Lizenz; KI-Abos und API-Nutzung bezahlen Sie weiterhin.',
          'Läuft unter Windows 10/11, macOS 12+ und auf Linux-Servern (Ubuntu/Debian, x86 oder ARM).',
          'Offline-Betrieb erfordert ein lokales Modell, zum Beispiel über Ollama.',
          'Gruppenchats, Bake-offs, Tagesbriefing, Freigabeabfragen, MCP-Konnektoren und Steuerung per Handy.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Was ist RAPR AI?',
        anchor: 'what-is-rapr',
      },
      {
        label: 'Was können Sie mit RAPR AI tun?',
        anchor: 'core-features',
      },
      {
        label: 'Wie installieren Sie es?',
        anchor: 'install',
      },
      {
        label: 'Ist RAPR AI wirklich lokal?',
        anchor: 'is-rapr-local',
      },
      {
        label: 'Plattformen und Preise',
        anchor: 'platforms-pricing',
      },
      {
        label: 'Alternativen zu RAPR AI',
        anchor: 'alternatives',
      },
      {
        label: 'Für wen sich RAPR AI eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Für wen sich RAPR AI nicht eignet',
        anchor: 'who-should-not-use',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'RAPR AI ([raprai.com](https://raprai.com/)) ist ein kostenloser Arbeitsbereich unter MIT-Lizenz, der Coding-Agenten und Chat-Modelle nebeneinander ausführt: Claude Code, Codex, Cursor, Antigravity, Grok, Copilot CLI, OpenCode, Aider, Goose, Ollama und mehr.',
          'Er läuft unter Windows 10/11, macOS 12+ und auf Linux-Servern; der Quellcode liegt auf [GitHub](https://github.com/rawalrahul/raprai).',
          'Version 2.1.0 ist der aktuelle Stand in Repository und Website; die letzte von uns gefundene Code-Aktualisierung war am 12. Dezember 2026.',
          'Hauptfunktionen: Gruppenchats, Bake-offs, Tagesbriefing, Freigaben mit Audit-Log, gemeinsames Gedächtnis, Pipelines, AI Council, Handysteuerung und Nutzung in anderen Editoren über MCP.',
          'Offline ist er nur mit einem lokalen Modell. Cloud-KIs erhalten Ihren Prompt, und die Steuerung per Telegram oder WhatsApp läuft über diese Dienste.',
          'Das Projekt ist jung (öffentliches Repository seit Oktober 2026), und PromptQuorum hat es nicht getestet.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'Was ist RAPR AI?',
        content: [
          '**RAPR AI ist ein selbst gehosteter Arbeitsbereich, der die Kommandozeilenwerkzeuge anderer KIs startet und sie an einem Ort zusammenarbeiten lässt.** Ein eigenes Modell liefert er nicht mit: Er nutzt Ihre vorhandenen Anmeldungen, API-Schlüssel oder einen lokalen Modellserver.',
          'Das Projekt beschreibt es als jede KI, für die Sie bereits bezahlen, die als ein Team arbeitet. Der Quellcode steht unter MIT-Lizenz auf [GitHub](https://github.com/rawalrahul/raprai), ein RAPR-AI-Konto ist nicht nötig.',
          'Die aktuelle Version ist 2.1.0. Die letzte Code-Aktualisierung im Repository war am 12. Dezember 2026, das neueste GitHub-Release ist 2.0.5 vom 23. Oktober 2026.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'Was können Sie mit RAPR AI tatsächlich tun?',
        content: [
          'Bei den Funktionen geht es darum, KIs zu koordinieren, nicht selbst eine zu sein:',
        ],
        items: [
          '**Gruppenchats und Crews.** Mehrere KIs antworten in einer Unterhaltung und lesen die Antworten der anderen; fertige Crews decken Code-Review, Recherche, Launch und Debatte ab.',
          '**Bake-offs.** Zwei bis vier KIs erledigen dieselbe Aufgabe, jede in einer eigenen Projektkopie, damit Sie Diffs, Testergebnisse und Zeit vergleichen, bevor Sie zusammenführen.',
          '**Tagesbriefing und „Needs you“.** Eine geplante Liste mit Freigaben, offenen Sitzungen, Ergebnissen und dem, was jede gewählte KI in ihren verbundenen Apps findet.',
          '**Freigabeabfragen.** Bevor eine KI in einer verbundenen App sendet, postet, kommentiert, zusammenführt, bezahlt oder löscht, fragt RAPR AI nach. Das gilt für Claude Code und für Aufrufe über RAPR AI; Aufrufe von Codex und Gemini an Apps in deren eigenen Einstellungen folgen deren Regeln.',
          '**Gemeinsames Gedächtnis, Playbooks und Pipelines.** In einer Sitzung Gelerntes steht anderen zur Verfügung, und mehrstufige Abläufe verketten verschiedene KIs.',
          '**AI Council.** Mehrere KIs diskutieren dieselbe Frage mit Moderator, statt sich auf eine Antwort zu verlassen.',
          '**Zugriff per Handy und Editor.** Steuerung per Telegram, WhatsApp, Discord und Slack; ein MCP-Server lässt Claude Code, Codex, Cursor oder Windsurf eine andere KI um eine zweite Meinung bitten.',
          '**Konnektoren und Sprache.** Beliebige [MCP](https://modelcontextprotocol.io)-Server, auch Zapier und Composio; Sprachausgabe mit der lokalen Kokoro-Stimme oder mit ElevenLabs, wenn Sie einen Schlüssel hinterlegen.',
          '**Computer Use.** Steuerung von Maus und Tastatur ist vorhanden, aber ausgeschaltet, bis Sie sie aktivieren.',
        ],
      },
      install: {
        id: 'install',
        title: 'Wie installieren Sie RAPR AI?',
        content: [
          '**RAPR AI wird mit einem Befehl pro Plattform installiert, und derselbe Befehl aktualisiert es.** Die Download-Seite empfiehlt für Windows und macOS 8 GB RAM und 2 GB freien Speicher; ein Linux-Server braucht mindestens 1 GB RAM (2 GB oder mehr empfohlen) und 4 GB Speicher.',
        ],
        items: [
          '**Windows 10/11 (PowerShell):** Führen Sie das Installationsskript von der [Download-Seite](https://raprai.com/download) aus. Python 3.12 wird bei Bedarf installiert. Der frühere .exe-Installer wurde ersetzt.',
          '**macOS 12+ (Terminal):** Nutzen Sie den macOS-Befehl auf derselben Seite; Apple Silicon und Intel sind aufgeführt.',
          '**Linux-Server (SSH):** Das Serverskript richtet Docker ein und zeigt eine öffentliche Webadresse an.',
          '**Erster Start:** PIN festlegen, optional einen Telegram-Bot hinzufügen, dann eine KI wählen und eine Sitzung starten. Installieren Sie die gewünschten KI-Kommandozeilenwerkzeuge; RAPR AI erkennt sie.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'Ist RAPR AI wirklich ein lokales KI-Werkzeug?',
        content: [
          '**RAPR AI arbeitet nur mit einem lokalen Modell lokal und offline, etwa über [Ollama](https://ollama.com) oder LM Studio.** Die App läuft auf Ihrem Rechner oder Server, Cloud-KIs erhalten jedoch die Prompts, die Sie ihnen senden.',
          'Laut Projekt bleiben Chats, Einstellungen und Schlüssel im Datenordner auf Ihrem Rechner, die Schlüssel verschlüsselt. Die [Datenschutzerklärung](https://raprai.com/privacy) sagt, die App habe keine Telemetrie und die Installation sende nichts; dieselbe Erklärung nennt aber auch anonyme Analysen der Funktionsnutzung, ohne die Datenquelle zu benennen.',
          'Die App fragt stündlich bei GitHub nach Updates, was sich abschalten lässt (UPDATE_CHECK=0). Die Nutzungsleiste fragt den Dienst jeder KI nach Ihrem Kontingent. Da sie KI-Kommandozeilenwerkzeuge und Shell-Befehle ausführt, behandeln Sie sie wie jedes Werkzeug mit Zugriff auf Ihre Dateien.',
        ],
        note: 'Wenn Datenschutz Ihr Hauptgrund ist, nutzen Sie nur ein lokales Modell, schalten Sie nicht benötigte Handykanäle und die Update-Prüfung aus. Eine Cloud-KI in einem Chat, Bake-off oder einer Pipeline schickt diesen Schritt an deren Anbieter.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI: Plattform-Support und Preise',
        columns: [
          'Plattform / Tarif',
          'Status',
          'Was Sie erwarten können',
        ],
        rows: [
          {
            'Plattform / Tarif': 'Windows',
            Status: 'Unterstützt',
            'Was Sie erwarten können': 'Windows 10 oder 11; ein PowerShell-Befehl.',
          },
          {
            'Plattform / Tarif': 'macOS',
            Status: 'Unterstützt',
            'Was Sie erwarten können': 'macOS 12 oder neuer, Apple Silicon oder Intel.',
          },
          {
            'Plattform / Tarif': 'Linux-Server',
            Status: 'Unterstützt',
            'Was Sie erwarten können': 'Ubuntu oder Debian, x86 oder ARM, läuft in Docker.',
          },
          {
            'Plattform / Tarif': 'Preise',
            Status: 'Kostenlos (MIT)',
            'Was Sie erwarten können': 'Keine Gebühr und kein Konto für RAPR AI; KI-Abos und API-Nutzung kosten weiterhin Geld.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Welche Alternativen zu RAPR AI gibt es?',
        content: [
          '**Die nächsten Alternativen sind andere kostenlose Werkzeuge, die mehrere Coding-Agenten gleichzeitig ausführen.** Lizenz und Plattformen stammen aus den jeweiligen Repositories; PromptQuorum hat sie nicht praktisch mit RAPR AI verglichen.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)** (MIT): Desktop-App für macOS, Windows und Linux plus Handyzugriff, mit Ihren eigenen Agenten-Abos. Siehe unsere [Orca-Rezension](/de/power-local-llm/orca-review).',
          '**[Paseo](https://github.com/getpaseo/paseo)** (Apache-2.0): lokaler Daemon, der Coding-Agenten von Desktop, Web, Handy und Kommandozeile aus verwaltet.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)** (Apache-2.0): Desktop-App für macOS, Windows und Linux, die Agenten in getrennten Git-Worktrees ausführt.',
          '**[Goose](/de/power-local-llm/goose-review):** quelloffener Agent, wenn Sie einen Agenten statt eines Koordinators wollen; RAPR AI kann ihn auch steuern.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich RAPR AI eignet',
        items: [
          '**Sie bezahlen für mehr als eine KI.** Claude Code, Codex, Cursor und andere teilen sich Chat, Gedächtnis und eine Freigabeliste.',
          '**Sie wollen Ergebnisse vergleichen.** Bake-offs geben jeder KI eine eigene Projektkopie, bevor Sie zusammenführen.',
          '**Sie wollen Aktionen per Handy freigeben.** Telegram und WhatsApp beantworten Abfragen abseits des Schreibtischs.',
          '**Sie wollen selbst hosten.** Die Linux-Serverinstallation läuft weiter, wenn Ihr Laptop aus ist.',
          '**Sie nutzen schon Ollama.** Lokale Modelle übernehmen einfache Aufgaben, Cloud-KIs bleiben für schwierige.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen sich RAPR AI nicht eignet',
        items: [
          '**Sie wollen nur eine Offline-Chat-App.** Ein einfacherer lokaler Client reicht; RAPR AI ist auf Agenten und verbundene Apps ausgelegt.',
          '**Sie können keine Kommandozeilenwerkzeuge installieren.** Die meisten KIs laufen über eigene CLIs, die installiert und angemeldet sein müssen.',
          '**Sie brauchen eine lange Erfolgsbilanz.** Das öffentliche Repository besteht seit Oktober 2026, unabhängige Langzeitdaten zur Zuverlässigkeit fehlen.',
          '**Sie akzeptieren keine App, die Shell-Befehle ausführt.** KI-Agenten können Dateien lesen und ändern; prüfen Sie die Freigabeeinstellungen vor wichtiger Arbeit.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist RAPR AI kostenlos?',
            a: 'Ja. Es ist kostenlos und quelloffen unter der MIT-Lizenz, ohne RAPR-AI-Konto. Verbundene KI-Abos oder API-Nutzung bezahlen Sie weiterhin.',
          },
          {
            q: 'Funktioniert RAPR AI offline?',
            a: 'Nur mit einem lokalen Modell, zum Beispiel über Ollama oder LM Studio. Claude, Codex, Gemini-Werkzeuge, Cursor, Groq oder OpenRouter brauchen Internet und erhalten Ihren Prompt.',
          },
          {
            q: 'Gibt es RAPR AI für Mac oder Linux?',
            a: 'Ja. Repository und Website nennen neben Windows 10 und 11 auch macOS 12 oder neuer und Linux-Server (Ubuntu oder Debian, x86 oder ARM).',
          },
          {
            q: 'Was ist die AI-Council-Funktion in RAPR AI?',
            a: 'Mehrere KIs diskutieren dieselbe Frage mit einem Moderator, damit Sie Antworten abwägen können, statt sich auf ein Modell zu verlassen.',
          },
          {
            q: 'Speichert RAPR AI meine Daten oder API-Schlüssel in der Cloud?',
            a: 'Laut Projekt bleiben Chats, Einstellungen und verschlüsselte Schlüssel auf Ihrem Rechner oder Server. Prompts gehen dennoch an die genutzte Cloud-KI. PromptQuorum hat diese Angaben nicht geprüft. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Was ist die Funktion „Computer Use“ bzw. Desktop-Automatisierung in RAPR AI?',
            a: 'Sie erlaubt einer KI, Maus, Tastatur und Fenster auf Ihrem Desktop zu bedienen. Sie ist ausgeschaltet, bis Sie sie aktivieren.',
          },
          {
            q: 'Was ist MCP, und was tun die MCP-Konnektoren von RAPR AI?',
            a: 'Das [Model Context Protocol (MCP)](https://modelcontextprotocol.io) ist ein Standard zur Anbindung von KI an Werkzeuge. RAPR AI kann jeden MCP-Server sowie Zapier und Composio einbinden und selbst als MCP-Server in Claude Code, Codex oder Cursor arbeiten.',
          },
          {
            q: 'Kann RAPR AI Ollama, Claude oder Cursor ersetzen?',
            a: 'Nein. Es koordiniert sie. Die gewünschten Werkzeuge, Anmeldungen oder lokalen Modelle brauchen Sie weiterhin.',
          },
          {
            q: 'Unterstützt RAPR AI Sprachantworten?',
            a: 'Ja. Antworten kann die lokale Kokoro-Stimme vorlesen, mit hinterlegtem Schlüssel auch ElevenLabs. Live-Gespräche brauchen einen OpenAI- oder Gemini-API-Schlüssel.',
          },
          {
            q: 'Lohnt sich RAPR AI?',
            a: 'Ein Versuch lohnt, wenn Sie mehrere KIs nutzen und Chats, Vergleiche und Freigaben an einem Ort wollen. Für ein einzelnes lokales Chat-Modell genügt eine einfachere App.',
          },
          {
            q: 'Was sind gute Alternativen zu RAPR AI?',
            a: 'Orca, Paseo und Emdash Classic führen Coding-Agenten ebenfalls nebeneinander aus. Goose ist eine Option, wenn Sie einen einzelnen Open-Source-Agenten statt eines Koordinators wollen.',
          },
          {
            q: 'Passen die Nutzungsbedingungen der Website zur Open-Source-Lizenz?',
            a: 'Nicht vollständig. Das Repository steht unter MIT-Lizenz, die Nutzungsbedingungen auf raprai.com (zuletzt geändert am 21. März 2026) beschränken aber noch Weitergabe und abgeleitete Werke. Fragen Sie den Anbieter, falls das für Sie wichtig ist.',
          },
          {
            q: 'Was unterscheidet RAPR AI von der direkten Nutzung von Claude Code oder Codex?',
            a: 'Ein einzelner Agent arbeitet mit eigenem Modell und eigenen Verbindungen. RAPR AI bringt mehrere davon in einen Arbeitsbereich mit Gruppenchats, Bake-offs, gemeinsamem Gedächtnis und einer zentralen Freigabestelle.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'RAPR AI lohnt eine Prüfung, wenn Sie bereits zwei oder mehr KI-Werkzeuge nutzen und sie in einem Arbeitsbereich mit Freigaben, Vergleichen und Handyzugriff wollen, unter Windows, macOS oder auf eigenem Linux-Server. Es ist kostenlos und MIT-lizenziert, aber nur mit lokalem Modell offline, und ein junges Projekt, das PromptQuorum nicht getestet hat. Beginnen Sie mit einem unkritischen Ordner und prüfen Sie zuerst die Freigabeeinstellungen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle RAPR-AI-Website](https://raprai.com): Produktbeschreibung und Version.',
          '[RAPR-AI-Download-Seite](https://raprai.com/download): Plattformen, Anforderungen und Preis.',
          '[RAPR-AI-Repository auf GitHub](https://github.com/rawalrahul/raprai): README, Anleitung, Release-Notizen, Lizenz und letzte Code-Änderung.',
          '[Datenschutzerklärung](https://raprai.com/privacy) und [Nutzungsbedingungen](https://raprai.com/terms) von RAPR AI: Datenverarbeitung und Nutzungsregeln.',
          '[Offizielle Ollama-Website](https://ollama.com): der lokale Modellserver.',
          '[Model Context Protocol](https://modelcontextprotocol.io): der offene Standard hinter den Konnektoren.',
          '[OpenRouter](https://openrouter.ai): optionaler Cloud-Routing-Dienst.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Ollama über MCP mit Datenbanken und APIs verbinden: Lokales Agenten-Setup 2026](/de/power-local-llm/local-ai-agents-with-mcp) — eine praxisnahe MCP-Setup-Anleitung für lokale Agenten, nützlicher Hintergrund zu den MCP-Konnektoren von RAPR AI.',
          '[Lokale KI-Agenten 2026: Was wirklich funktioniert (und was noch scheitert)](/de/power-local-llm/autonomous-local-agents-actually-work) — ein breiterer Blick auf den aktuellen Stand lokaler Agenten-Werkzeuge, in dem RAPR AI antritt.',
          '[Zapier durch lokale KI-Agenten ersetzen: 5 Workflows, die 30 $/Monat sparen (2026)](/de/power-local-llm/replace-zapier-with-local-ai-agents) — nützlich, wenn Sie den Zapier-MCP-Konnektor von RAPR AI gegen eine vollständig lokale Alternative abwägen.',
          '[Das vollständige lokale LLM-Software-Verzeichnis: ' + TOTAL_TOOL_COUNT + ' Tools für KI auf eigener Hardware (2026)](/de/directory) — sehen Sie, wo sich RAPR AI unter anderen lokalen und hybriden KI-Werkzeugen einordnet.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-es.webp',
    title: 'Reseña de RAPR AI: Centro de Control de Escritorio Local para Ollama, Claude y Gemini',
    seoTitle: 'Reseña RAPR AI: Centro de Control de Agentes IA',
    intro: 'RAPR AI, disponible en [raprai.com](https://raprai.com/), es un espacio de trabajo gratuito y de código abierto (MIT) que ejecuta en paralelo las herramientas de IA que ya tienes, como Claude Code, Codex, Antigravity, Cursor y Ollama. Funciona en Windows, macOS o en tu propio servidor Linux, y también se maneja desde el navegador, Telegram, WhatsApp, Discord o Slack. Solo es local y sin conexión con un modelo local; con una IA en la nube, tu conversación llega a su proveedor. PromptQuorum no ha probado RAPR AI; esta reseña se basa en la web, el repositorio de código y las políticas del proyecto.',
    metaDescription: 'Reseña de RAPR AI: app gratuita de código abierto (MIT) para Windows, macOS y servidores Linux que usa Claude Code, Codex y Ollama juntos, con aprobaciones.',
    twitterDescription: 'Reseña de RAPR AI: espacio de trabajo MIT gratuito que ejecuta Claude Code, Codex, herramientas Gemini y Ollama en paralelo, en Windows, macOS o tu servidor Linux.',
    audience: 'Quienes ya usan una o varias IA de programación u Ollama y las quieren en un solo espacio con aprobaciones, comparaciones y acceso desde el móvil.',
    readTime: '11 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI es una app gratuita de código abierto (MIT) que coordina Claude Code, Codex, Antigravity, Cursor, Ollama y otras IA desde un solo espacio, en Windows 10/11, macOS 12+ o un servidor Linux.** Antes de que una IA envíe, publique, fusione, pague o borre en una app conectada, te pide permiso (con límites para Codex y Gemini), y solo trabaja sin conexión con un modelo local, por ejemplo a través de Ollama.',
    quickAnswerTop: {
      es: {
        question: '¿RAPR AI es una app de IA local o una herramienta en la nube?',
        answer: 'Ambas. RAPR AI se ejecuta en tu equipo o servidor y guarda allí chats, ajustes y claves. Que un prompt salga de tu máquina depende de la IA elegida: un modelo local con Ollama o LM Studio lo mantiene en ella, mientras que Claude, Codex, las herramientas Gemini, Cursor, Groq u OpenRouter lo reciben.',
        bullets: [
          'Gratis y de código abierto con licencia MIT; sigues pagando tus suscripciones de IA y el uso de API.',
          'Funciona en Windows 10/11, macOS 12+ y servidores Linux (Ubuntu/Debian, x86 o ARM).',
          'Trabajar sin conexión requiere un modelo local, por ejemplo con Ollama.',
          'Chats grupales, bake-offs, resumen matinal, peticiones de permiso, conectores MCP y control desde el móvil.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: '¿Qué es RAPR AI?',
        anchor: 'what-is-rapr',
      },
      {
        label: '¿Qué puedes hacer con RAPR AI?',
        anchor: 'core-features',
      },
      {
        label: '¿Cómo se instala?',
        anchor: 'install',
      },
      {
        label: '¿RAPR AI es realmente local?',
        anchor: 'is-rapr-local',
      },
      {
        label: 'Plataformas y precio',
        anchor: 'platforms-pricing',
      },
      {
        label: 'Alternativas a RAPR AI',
        anchor: 'alternatives',
      },
      {
        label: 'Para quién es RAPR AI',
        anchor: 'who-should-use',
      },
      {
        label: 'Para quién no es RAPR AI',
        anchor: 'who-should-not-use',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'RAPR AI ([raprai.com](https://raprai.com/)) es un espacio de trabajo gratuito con licencia MIT que ejecuta en paralelo agentes de código y modelos de chat: Claude Code, Codex, Cursor, Antigravity, Grok, Copilot CLI, OpenCode, Aider, Goose, Ollama y más.',
          'Funciona en Windows 10/11, macOS 12+ y servidores Linux; el código está en [GitHub](https://github.com/rawalrahul/raprai).',
          'La versión 2.1.0 es la actual en el repositorio y la web; la última actualización de código que encontramos es del 12 de diciembre de 2026.',
          'Funciones principales: chats grupales, bake-offs, resumen matinal, permisos con registro de auditoría, memoria compartida, pipelines, AI Council, control desde el móvil y uso en otros editores vía MCP.',
          'Solo trabaja sin conexión con un modelo local. Las IA en la nube reciben tu prompt, y el control por Telegram o WhatsApp pasa por esos servicios.',
          'El proyecto es joven (repositorio público desde octubre de 2026) y PromptQuorum no lo ha probado.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: '¿Qué es RAPR AI?',
        content: [
          '**RAPR AI es un espacio de trabajo autoalojado que inicia las herramientas de línea de comandos de otras IA y las hace trabajar en un mismo lugar.** No trae modelo propio: usa tus sesiones iniciadas, claves de API o un servidor de modelos local.',
          'El proyecto lo describe como todas las IA que ya pagas, trabajando como un equipo. El código se publica con licencia MIT en [GitHub](https://github.com/rawalrahul/raprai) y no hace falta una cuenta de RAPR AI.',
          'La versión actual es la 2.1.0. La última actualización de código del repositorio es del 12 de diciembre de 2026 y la última versión etiquetada en GitHub es la 2.0.5 del 23 de octubre de 2026.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: '¿Qué puedes hacer realmente con RAPR AI?',
        content: [
          'Sus funciones consisten en coordinar IA, no en ser una:',
        ],
        items: [
          '**Chats grupales y equipos.** Varias IA responden en la misma conversación y leen las respuestas de las demás; hay equipos preparados para revisión de código, investigación, lanzamiento y debate.',
          '**Bake-offs.** De dos a cuatro IA hacen la misma tarea, cada una en su copia del proyecto, para comparar cambios, pruebas y tiempo antes de fusionar.',
          '**Resumen matinal y «Needs you».** Una lista programada de permisos pendientes, sesiones sin terminar, resultados y lo que cada IA encuentra en sus apps conectadas.',
          '**Peticiones de permiso.** Antes de que una IA envíe, publique, comente, fusione, pague o borre en una app conectada, RAPR AI te pregunta. Cubre Claude Code y las llamadas hechas a través de RAPR AI; las de Codex y Gemini a apps de sus propios ajustes siguen sus reglas.',
          '**Memoria compartida, playbooks y pipelines.** Lo aprendido en una sesión está disponible para las demás y los flujos encadenan varias IA.',
          '**AI Council.** Varias IA debaten la misma pregunta con un moderador, en vez de fiarse de una sola respuesta.',
          '**Acceso desde el móvil y el editor.** Control por Telegram, WhatsApp, Discord y Slack; un servidor MCP permite a Claude Code, Codex, Cursor o Windsurf pedir una segunda opinión a otra IA.',
          '**Conectores y voz.** Cualquier servidor [MCP](https://modelcontextprotocol.io), incluidos Zapier y Composio; respuestas leídas con la voz local Kokoro, o con ElevenLabs si añades una clave.',
          '**Computer use.** Existe control de ratón y teclado, pero está desactivado hasta que lo actives.',
        ],
      },
      install: {
        id: 'install',
        title: '¿Cómo se instala RAPR AI?',
        content: [
          '**RAPR AI se instala con un comando por plataforma y el mismo comando lo actualiza.** La página de descarga recomienda 8 GB de RAM y 2 GB libres en Windows y macOS; un servidor Linux necesita al menos 1 GB de RAM (se recomiendan 2 GB o más) y 4 GB de disco.',
        ],
        items: [
          '**Windows 10/11 (PowerShell):** ejecuta el script de la [página de descarga](https://raprai.com/download). Si falta Python 3.12, se instala. El antiguo instalador .exe se ha sustituido.',
          '**macOS 12+ (Terminal):** usa el comando de macOS de la misma página; figuran Apple Silicon e Intel.',
          '**Servidor Linux (SSH):** el script de servidor instala Docker y muestra una dirección web pública.',
          '**Primer arranque:** define un PIN, añade opcionalmente un bot de Telegram, elige una IA e inicia una sesión. Instala las herramientas de IA que quieras usar; RAPR AI las detecta.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: '¿RAPR AI es realmente una herramienta de IA local?',
        content: [
          '**RAPR AI solo es local y sin conexión con un modelo local, por ejemplo con [Ollama](https://ollama.com) o LM Studio.** La app se ejecuta en tu equipo o servidor, pero las IA en la nube reciben los prompts que les envías.',
          'Según el proyecto, chats, ajustes y claves quedan en su carpeta de datos en tu equipo, con las claves cifradas. Su [política de privacidad](https://raprai.com/privacy) afirma que la app no tiene telemetría y que instalarla no envía nada; la misma política menciona además analítica anónima del uso de funciones sin indicar la fuente de esos datos.',
          'La app consulta GitHub cada hora en busca de actualizaciones, algo que puedes desactivar (UPDATE_CHECK=0). La barra de uso pregunta a cada servicio de IA por tu cuota. Como ejecuta herramientas de IA y comandos de shell, trátala como cualquier herramienta con acceso a tus archivos.',
        ],
        note: 'Si la privacidad es tu motivo principal, usa solo un modelo local, desactiva los canales móviles que no necesites y la comprobación de actualizaciones. Añadir una IA en la nube a un chat, bake-off o pipeline envía ese paso a su proveedor.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI: plataformas compatibles y precio',
        columns: [
          'Plataforma / Plan',
          'Estado',
          'Qué esperar',
        ],
        rows: [
          {
            'Plataforma / Plan': 'Windows',
            Estado: 'Compatible',
            'Qué esperar': 'Windows 10 u 11; un comando de PowerShell.',
          },
          {
            'Plataforma / Plan': 'macOS',
            Estado: 'Compatible',
            'Qué esperar': 'macOS 12 o posterior, Apple Silicon o Intel.',
          },
          {
            'Plataforma / Plan': 'Servidor Linux',
            Estado: 'Compatible',
            'Qué esperar': 'Ubuntu o Debian, x86 o ARM, con Docker.',
          },
          {
            'Plataforma / Plan': 'Precio',
            Estado: 'Gratis (MIT)',
            'Qué esperar': 'Sin cuota ni cuenta de RAPR AI; las suscripciones de IA y el uso de API siguen costando.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '¿Qué alternativas hay a RAPR AI?',
        content: [
          '**Las alternativas más cercanas son otras herramientas gratuitas que ejecutan varios agentes de código a la vez.** Licencias y plataformas salen de cada repositorio; PromptQuorum no las ha comparado en la práctica con RAPR AI.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)** (MIT): app de escritorio para macOS, Windows y Linux con acceso móvil y tus propias suscripciones. Consulta nuestra [reseña de Orca](/es/power-local-llm/orca-review).',
          '**[Paseo](https://github.com/getpaseo/paseo)** (Apache-2.0): demonio local que gestiona agentes desde escritorio, web, móvil y línea de comandos.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)** (Apache-2.0): app de escritorio para macOS, Windows y Linux que ejecuta agentes en worktrees de Git separados.',
          '**[Goose](/es/power-local-llm/goose-review):** agente de código abierto si quieres un solo agente en vez de un coordinador; RAPR AI también puede manejarlo.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es RAPR AI',
        items: [
          '**Pagas más de una IA.** Claude Code, Codex, Cursor y otras comparten chat, memoria y cola de permisos.',
          '**Quieres comparar resultados.** Los bake-offs dan a cada IA su copia del proyecto antes de fusionar.',
          '**Quieres aprobar desde el móvil.** Telegram y WhatsApp permiten responder lejos del escritorio.',
          '**Quieres autoalojar.** La instalación en servidor Linux sigue activa con tu portátil apagado.',
          '**Ya usas Ollama.** Los modelos locales resuelven las tareas fáciles y las IA en la nube las difíciles.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quién no es RAPR AI',
        items: [
          '**Solo quieres un chat sin conexión.** Un cliente local más sencillo basta; RAPR AI se centra en coordinar agentes y apps conectadas.',
          '**No puedes instalar herramientas de línea de comandos.** La mayoría de las IA usan su propia CLI, que debe estar instalada e iniciada.',
          '**Necesitas un largo historial.** El repositorio público data de octubre de 2026 y no hay datos independientes de fiabilidad a largo plazo.',
          '**No aceptas una app que ejecute comandos de shell.** Los agentes pueden leer y cambiar archivos; revisa los permisos antes de trabajo importante.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿RAPR AI es gratis?',
            a: 'Sí. Es gratis y de código abierto con licencia MIT, sin cuenta de RAPR AI. Sigues pagando las suscripciones de IA o el uso de API que conectes.',
          },
          {
            q: '¿RAPR AI funciona sin conexión?',
            a: 'Solo con un modelo local, por ejemplo servido por Ollama o LM Studio. Claude, Codex, las herramientas Gemini, Cursor, Groq u OpenRouter necesitan Internet y reciben tu prompt.',
          },
          {
            q: '¿Está RAPR AI disponible para Mac o Linux?',
            a: 'Sí. El repositorio y la web indican macOS 12 o posterior y servidores Linux (Ubuntu o Debian, x86 o ARM), además de Windows 10 y 11.',
          },
          {
            q: '¿Qué es la función AI Council de RAPR AI?',
            a: 'Varias IA discuten la misma pregunta con un moderador, para que puedas sopesar respuestas en vez de depender de un solo modelo.',
          },
          {
            q: '¿RAPR AI guarda mis datos o claves de API en la nube?',
            a: 'Según el proyecto, chats, ajustes y claves cifradas permanecen en tu equipo o servidor. Los prompts siguen yendo a la IA en la nube que uses. PromptQuorum no ha auditado estas afirmaciones. Esto no es asesoramiento legal.',
          },
          {
            q: '¿Qué es el «computer use» o automatización del escritorio en RAPR AI?',
            a: 'Permite que una IA use el ratón, el teclado y las ventanas de tu escritorio. Está desactivado hasta que lo actives.',
          },
          {
            q: '¿Qué es MCP y para qué sirven los conectores MCP de RAPR AI?',
            a: 'El [Model Context Protocol (MCP)](https://modelcontextprotocol.io) es un estándar para conectar la IA con herramientas. RAPR AI puede añadir cualquier servidor MCP, además de Zapier y Composio, y actuar como servidor MCP dentro de Claude Code, Codex o Cursor.',
          },
          {
            q: '¿Puede RAPR AI sustituir a Ollama, Claude o Cursor?',
            a: 'No. Los coordina. Sigues necesitando las herramientas, sesiones o modelos locales que quieras usar.',
          },
          {
            q: '¿RAPR AI ofrece respuestas por voz?',
            a: 'Sí. La voz local Kokoro puede leer las respuestas, o ElevenLabs si añades una clave. La conversación en vivo requiere una clave de API de OpenAI o Gemini.',
          },
          {
            q: '¿Merece la pena RAPR AI?',
            a: 'Vale la pena probarlo si usas varias IA y quieres chats, comparaciones y permisos en un mismo sitio. Para un único modelo local de chat basta una app más sencilla.',
          },
          {
            q: '¿Qué buenas alternativas hay a RAPR AI?',
            a: 'Orca, Paseo y Emdash Classic también ejecutan agentes de código en paralelo. Goose sirve si prefieres un solo agente de código abierto a un coordinador.',
          },
          {
            q: '¿Las condiciones de la web coinciden con la licencia de código abierto?',
            a: 'No del todo. El repositorio usa la licencia MIT, pero las condiciones de raprai.com (actualizadas el 21 de marzo de 2026) aún restringen la redistribución y las obras derivadas. Pregunta al autor si te afecta.',
          },
          {
            q: '¿En qué se diferencia de usar Claude Code o Codex directamente?',
            a: 'Un agente solo trabaja con su modelo y sus conexiones. RAPR AI reúne varios con chats grupales, bake-offs, memoria compartida y un único punto para aprobar acciones.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'RAPR AI merece una evaluación si ya usas dos o más herramientas de IA y las quieres en un espacio con permisos, comparaciones y acceso móvil, en Windows, macOS o tu servidor Linux. Es gratis y con licencia MIT, pero solo trabaja sin conexión con un modelo local, y es un proyecto joven que PromptQuorum no ha probado. Empieza con una carpeta no crítica y revisa antes los permisos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio oficial de RAPR AI](https://raprai.com): descripción del producto y versión.',
          '[Página de descarga de RAPR AI](https://raprai.com/download): plataformas, requisitos y precio.',
          '[Repositorio de RAPR AI en GitHub](https://github.com/rawalrahul/raprai): README, guía, notas de versión, licencia y última actualización del código.',
          '[Política de privacidad](https://raprai.com/privacy) y [condiciones](https://raprai.com/terms) de RAPR AI: datos y normas de uso.',
          '[Sitio oficial de Ollama](https://ollama.com): el servidor de modelos local.',
          '[Model Context Protocol](https://modelcontextprotocol.io): el estándar abierto de los conectores.',
          '[OpenRouter](https://openrouter.ai): servicio opcional de enrutamiento en la nube.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Conecta Ollama a bases de datos y APIs con MCP: configuración de agentes locales 2026](/es/power-local-llm/local-ai-agents-with-mcp) — una guía práctica de configuración de MCP para agentes locales, buen contexto para los conectores MCP de RAPR AI.',
          '[Agentes de IA locales en 2026: qué funciona de verdad (y qué sigue fallando)](/es/power-local-llm/autonomous-local-agents-actually-work) — una mirada más amplia al estado actual de las herramientas de agentes locales en el que compite RAPR AI.',
          '[Reemplaza Zapier con agentes de IA locales: 5 flujos de trabajo que ahorran $30/mes (2026)](/es/power-local-llm/replace-zapier-with-local-ai-agents) — útil si estás sopesando el conector MCP de Zapier de RAPR AI frente a una alternativa totalmente local.',
          '[El directorio completo de software LLM local: ' + TOTAL_TOOL_COUNT + ' herramientas para IA en tu propio hardware (2026)](/es/directory) — descubre dónde encaja RAPR AI entre otras herramientas de IA locales e híbridas.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-fr.webp',
    title: 'RAPR AI: notre avis — centre de contrôle local pour Ollama, Claude et Gemini',
    seoTitle: 'RAPR AI: avis sur ce centre de contrôle IA',
    intro: 'RAPR AI, disponible sur [raprai.com](https://raprai.com/), est un espace de travail gratuit et open source (MIT) qui exécute côte à côte les outils d\'IA que vous avez déjà, comme Claude Code, Codex, Antigravity, Cursor et Ollama. Il fonctionne sous Windows, macOS ou sur votre serveur Linux, et se pilote aussi depuis un navigateur, Telegram, WhatsApp, Discord ou Slack. Il n\'est local et hors ligne qu\'avec un modèle local ; avec une IA cloud, votre conversation part chez son fournisseur. PromptQuorum n\'a pas testé RAPR AI ; cet avis s\'appuie sur le site, le dépôt de code et les politiques du projet.',
    metaDescription: 'Test de RAPR AI : application gratuite et open source (MIT) pour Windows, macOS et serveur Linux qui fait travailler Claude Code, Codex et Ollama ensemble.',
    twitterDescription: 'Avis sur RAPR AI : espace de travail MIT gratuit qui exécute Claude Code, Codex, les outils Gemini et Ollama côte à côte, sous Windows, macOS ou serveur Linux.',
    audience: 'Les personnes qui utilisent déjà une ou plusieurs IA de programmation ou Ollama et les veulent dans un seul espace avec validations, comparaisons et accès mobile.',
    readTime: '11 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI est une application gratuite et open source (MIT) qui coordonne Claude Code, Codex, Antigravity, Cursor, Ollama et d\'autres IA depuis un seul espace, sous Windows 10/11, macOS 12+ ou sur un serveur Linux.** Avant qu\'une IA envoie, publie, fusionne, paie ou supprime dans une application connectée, elle vous demande votre accord (avec des limites pour Codex et Gemini), et elle ne reste hors ligne qu\'avec un modèle local, par exemple via Ollama.',
    quickAnswerTop: {
      fr: {
        question: 'RAPR AI est-il une application d\'IA locale ou un outil cloud ?',
        answer: 'Les deux. RAPR AI s\'exécute sur votre ordinateur ou votre serveur et y conserve discussions, réglages et clés. Le départ d\'un prompt hors de votre machine dépend de l\'IA choisie : un modèle local via Ollama ou LM Studio le garde sur place, tandis que Claude, Codex, les outils Gemini, Cursor, Groq ou OpenRouter le reçoivent.',
        bullets: [
          'Gratuit et open source sous licence MIT ; vos abonnements IA et l\'usage des API restent payants.',
          'Fonctionne sous Windows 10/11, macOS 12+ et serveurs Linux (Ubuntu/Debian, x86 ou ARM).',
          'Le mode hors ligne exige un modèle local, par exemple via Ollama.',
          'Discussions de groupe, bake-offs, briefing matinal, demandes d\'accord, connecteurs MCP et pilotage mobile.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Qu\'est-ce que RAPR AI ?',
        anchor: 'what-is-rapr',
      },
      {
        label: 'Que peut-on faire avec RAPR AI ?',
        anchor: 'core-features',
      },
      {
        label: 'Comment l\'installer ?',
        anchor: 'install',
      },
      {
        label: 'RAPR AI est-il vraiment local ?',
        anchor: 'is-rapr-local',
      },
      {
        label: 'Plateformes et tarifs',
        anchor: 'platforms-pricing',
      },
      {
        label: 'Alternatives à RAPR AI',
        anchor: 'alternatives',
      },
      {
        label: 'À qui RAPR AI convient',
        anchor: 'who-should-use',
      },
      {
        label: 'À qui RAPR AI ne convient pas',
        anchor: 'who-should-not-use',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Lectures complémentaires',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        items: [
          'RAPR AI ([raprai.com](https://raprai.com/)) est un espace de travail gratuit sous licence MIT qui exécute côte à côte agents de code et modèles de chat : Claude Code, Codex, Cursor, Antigravity, Grok, Copilot CLI, OpenCode, Aider, Goose, Ollama et d\'autres.',
          'Il fonctionne sous Windows 10/11, macOS 12+ et serveurs Linux ; le code source est sur [GitHub](https://github.com/rawalrahul/raprai).',
          'La version 2.1.0 est celle du dépôt et du site ; la dernière mise à jour du code que nous ayons trouvée date du 12 décembre 2026.',
          'Fonctions principales : discussions de groupe, bake-offs, briefing matinal, demandes d\'accord avec journal d\'audit, mémoire partagée, pipelines, AI Council, pilotage mobile et usage dans d\'autres éditeurs via MCP.',
          'Il n\'est hors ligne qu\'avec un modèle local. Les IA cloud reçoivent votre prompt, et le pilotage par Telegram ou WhatsApp passe par ces services.',
          'Le projet est jeune (dépôt public depuis octobre 2026) et PromptQuorum ne l\'a pas testé.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'Qu\'est-ce que RAPR AI ?',
        content: [
          '**RAPR AI est un espace de travail auto-hébergé qui lance les outils en ligne de commande d\'autres IA et les fait travailler au même endroit.** Il ne fournit pas de modèle : il utilise vos connexions, vos clés API ou un serveur de modèles local.',
          'Le projet le présente comme toutes les IA que vous payez déjà, réunies en une équipe. Son code est publié sous licence MIT sur [GitHub](https://github.com/rawalrahul/raprai) et aucun compte RAPR AI n\'est nécessaire.',
          'La version actuelle est la 2.1.0. La dernière mise à jour du code date du 12 décembre 2026, et la dernière version étiquetée sur GitHub est la 2.0.5 du 23 octobre 2026.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'Que peut-on réellement faire avec RAPR AI ?',
        content: [
          'Ses fonctions consistent à coordonner des IA, pas à en être une :',
        ],
        items: [
          '**Discussions de groupe et équipes.** Plusieurs IA répondent dans la même conversation et lisent les réponses des autres ; des équipes prêtes couvrent revue de code, recherche, lancement et débat.',
          '**Bake-offs.** Deux à quatre IA réalisent la même tâche, chacune dans sa copie du projet, pour comparer diffs, tests et durée avant de fusionner.',
          '**Briefing matinal et « Needs you ».** Une liste programmée des demandes d\'accord, sessions inachevées, résultats et éléments trouvés par chaque IA dans ses applications connectées.',
          '**Demandes d\'accord.** Avant qu\'une IA envoie, publie, commente, fusionne, paie ou supprime dans une application connectée, RAPR AI vous interroge. Cela couvre Claude Code et les appels passant par RAPR AI ; les appels de Codex et Gemini aux applications de leurs propres réglages suivent leurs règles.',
          '**Mémoire partagée, playbooks et pipelines.** Ce qu\'une session apprend est disponible aux autres, et des enchaînements combinent plusieurs IA.',
          '**AI Council.** Plusieurs IA débattent de la même question avec un modérateur, au lieu de se fier à une seule réponse.',
          '**Accès mobile et éditeur.** Pilotage par Telegram, WhatsApp, Discord et Slack ; un serveur MCP permet à Claude Code, Codex, Cursor ou Windsurf de demander un second avis à une autre IA.',
          '**Connecteurs et voix.** N\'importe quel serveur [MCP](https://modelcontextprotocol.io), dont Zapier et Composio ; réponses lues par la voix locale Kokoro, ou par ElevenLabs avec une clé.',
          '**Computer use.** Le contrôle de la souris et du clavier existe, mais reste désactivé tant que vous ne l\'activez pas.',
        ],
      },
      install: {
        id: 'install',
        title: 'Comment installer RAPR AI ?',
        content: [
          '**RAPR AI s\'installe avec une commande par plateforme, et la même commande le met à jour.** La page de téléchargement recommande 8 Go de RAM et 2 Go d\'espace libre sous Windows et macOS ; un serveur Linux demande au moins 1 Go de RAM (2 Go ou plus recommandés) et 4 Go de disque.',
        ],
        items: [
          '**Windows 10/11 (PowerShell) :** lancez le script d\'installation de la [page de téléchargement](https://raprai.com/download). Python 3.12 est installé s\'il manque. L\'ancien installateur .exe a été remplacé.',
          '**macOS 12+ (Terminal) :** lancez la commande macOS de la même page ; Apple Silicon et Intel sont indiqués.',
          '**Serveur Linux (SSH) :** le script serveur installe Docker et affiche une adresse web publique.',
          '**Premier démarrage :** définissez un PIN, ajoutez éventuellement un bot Telegram, puis choisissez une IA et démarrez une session. Installez les outils en ligne de commande voulus ; RAPR AI les détecte.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'RAPR AI est-il vraiment un outil d\'IA local ?',
        content: [
          '**RAPR AI n\'est local et hors ligne qu\'avec un modèle local, par exemple via [Ollama](https://ollama.com) ou LM Studio.** L\'application tourne sur votre machine ou serveur, mais les IA cloud reçoivent les prompts que vous leur envoyez.',
          'Selon le projet, discussions, réglages et clés restent dans son dossier de données sur votre machine, les clés étant chiffrées. Sa [politique de confidentialité](https://raprai.com/privacy) indique que l\'application n\'a pas de télémétrie et que l\'installation n\'envoie rien ; la même politique mentionne aussi des statistiques anonymes d\'usage des fonctions, sans préciser leur source.',
          'L\'application vérifie les mises à jour sur GitHub chaque heure, ce que vous pouvez désactiver (UPDATE_CHECK=0). La barre d\'usage interroge le service de chaque IA sur votre quota. Comme elle exécute des outils d\'IA et des commandes shell, traitez-la comme tout outil ayant accès à vos fichiers.',
        ],
        note: 'Si la confidentialité est votre raison principale, n\'utilisez qu\'un modèle local, coupez les canaux mobiles inutiles et la vérification des mises à jour. Ajouter une IA cloud à une discussion, un bake-off ou un pipeline envoie cette étape à son fournisseur.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI : plateformes prises en charge et tarifs',
        columns: [
          'Plateforme / Offre',
          'Statut',
          'À quoi s\'attendre',
        ],
        rows: [
          {
            'Plateforme / Offre': 'Windows',
            Statut: 'Pris en charge',
            'À quoi s\'attendre': 'Windows 10 ou 11 ; une commande PowerShell.',
          },
          {
            'Plateforme / Offre': 'macOS',
            Statut: 'Pris en charge',
            'À quoi s\'attendre': 'macOS 12 ou plus, Apple Silicon ou Intel.',
          },
          {
            'Plateforme / Offre': 'Serveur Linux',
            Statut: 'Pris en charge',
            'À quoi s\'attendre': 'Ubuntu ou Debian, x86 ou ARM, via Docker.',
          },
          {
            'Plateforme / Offre': 'Tarif',
            Statut: 'Gratuit (MIT)',
            'À quoi s\'attendre': 'Ni frais ni compte RAPR AI ; abonnements IA et usage des API restent payants.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Quelles sont les alternatives à RAPR AI ?',
        content: [
          '**Les alternatives les plus proches sont d\'autres outils gratuits qui exécutent plusieurs agents de code à la fois.** Licences et plateformes proviennent des dépôts de chaque projet ; PromptQuorum ne les a pas comparés en pratique avec RAPR AI.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)** (MIT) : application de bureau macOS, Windows et Linux avec accès mobile, avec vos propres abonnements. Voir notre [avis sur Orca](/fr/power-local-llm/orca-review).',
          '**[Paseo](https://github.com/getpaseo/paseo)** (Apache-2.0) : démon local qui gère les agents depuis le bureau, le web, le mobile et la ligne de commande.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)** (Apache-2.0) : application de bureau macOS, Windows et Linux qui exécute les agents dans des worktrees Git séparés.',
          '**[Goose](/fr/power-local-llm/goose-review) :** agent open source si vous voulez un seul agent plutôt qu\'un coordinateur ; RAPR AI peut aussi le piloter.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui RAPR AI convient',
        items: [
          '**Vous payez plus d\'une IA.** Claude Code, Codex, Cursor et les autres partagent discussion, mémoire et file de validation.',
          '**Vous voulez comparer des résultats.** Les bake-offs donnent à chaque IA sa copie du projet avant toute fusion.',
          '**Vous voulez valider depuis votre téléphone.** Telegram et WhatsApp permettent de répondre loin du bureau.',
          '**Vous voulez auto-héberger.** L\'installation sur serveur Linux continue de tourner quand votre portable est éteint.',
          '**Vous utilisez déjà Ollama.** Les modèles locaux traitent les tâches simples et les IA cloud les tâches difficiles.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'À qui RAPR AI ne convient pas',
        items: [
          '**Vous voulez seulement un chat hors ligne.** Un client local plus simple suffit ; RAPR AI est conçu pour coordonner des agents et des applications connectées.',
          '**Vous ne pouvez pas installer d\'outils en ligne de commande.** La plupart des IA passent par leur propre CLI, à installer et connecter.',
          '**Vous exigez un long historique.** Le dépôt public date d\'octobre 2026 et il n\'existe pas de données indépendantes de fiabilité à long terme.',
          '**Vous refusez une application qui exécute des commandes shell.** Les agents peuvent lire et modifier des fichiers ; vérifiez les réglages d\'accord avant un travail important.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'RAPR AI est-il gratuit ?',
            a: 'Oui. Il est gratuit et open source sous licence MIT, sans compte RAPR AI. Vous payez toujours les abonnements IA ou l\'usage des API connectés.',
          },
          {
            q: 'RAPR AI fonctionne-t-il hors ligne ?',
            a: 'Seulement avec un modèle local, par exemple servi par Ollama ou LM Studio. Claude, Codex, les outils Gemini, Cursor, Groq ou OpenRouter exigent Internet et reçoivent votre prompt.',
          },
          {
            q: 'RAPR AI est-il disponible sur Mac ou Linux ?',
            a: 'Oui. Le dépôt et le site indiquent macOS 12 ou plus et les serveurs Linux (Ubuntu ou Debian, x86 ou ARM), en plus de Windows 10 et 11.',
          },
          {
            q: 'Qu\'est-ce que la fonction AI Council de RAPR AI ?',
            a: 'Plusieurs IA discutent la même question avec un modérateur, pour que vous puissiez peser différentes réponses au lieu d\'en croire une seule.',
          },
          {
            q: 'RAPR AI stocke-t-il mes données ou clés API dans le cloud ?',
            a: 'Selon le projet, discussions, réglages et clés chiffrées restent sur votre ordinateur ou serveur. Les prompts vont tout de même à l\'IA cloud utilisée. PromptQuorum n\'a pas audité ces affirmations. Ceci n\'est pas un conseil juridique.',
          },
          {
            q: 'Qu\'est-ce que le « computer use » ou automatisation du bureau dans RAPR AI ?',
            a: 'Il permet à une IA d\'utiliser la souris, le clavier et les fenêtres de votre bureau. Il est désactivé tant que vous ne l\'activez pas.',
          },
          {
            q: 'Qu\'est-ce que MCP et à quoi servent les connecteurs MCP de RAPR AI ?',
            a: 'Le [Model Context Protocol (MCP)](https://modelcontextprotocol.io) est un standard pour relier l\'IA à des outils. RAPR AI peut ajouter tout serveur MCP, ainsi que Zapier et Composio, et agir lui-même comme serveur MCP dans Claude Code, Codex ou Cursor.',
          },
          {
            q: 'RAPR AI remplace-t-il Ollama, Claude ou Cursor ?',
            a: 'Non. Il les coordonne. Il vous faut toujours les outils, connexions ou modèles locaux voulus.',
          },
          {
            q: 'RAPR AI propose-t-il des réponses vocales ?',
            a: 'Oui. La voix locale Kokoro lit les réponses, ou ElevenLabs avec une clé. La conversation vocale en direct demande une clé API OpenAI ou Gemini.',
          },
          {
            q: 'RAPR AI en vaut-il la peine ?',
            a: 'Il mérite un essai si vous utilisez plusieurs IA et voulez discussions, comparaisons et validations au même endroit. Pour un seul modèle local de chat, une application plus simple suffit.',
          },
          {
            q: 'Quelles sont de bonnes alternatives à RAPR AI ?',
            a: 'Orca, Paseo et Emdash Classic exécutent aussi des agents de code côte à côte. Goose convient si vous préférez un agent open source unique à un coordinateur.',
          },
          {
            q: 'Les conditions du site correspondent-elles à la licence open source ?',
            a: 'Pas entièrement. Le dépôt est sous licence MIT, mais les conditions d\'utilisation de raprai.com (mises à jour le 21 mars 2026) restreignent encore la redistribution et les œuvres dérivées. Interrogez l\'éditeur si cela compte pour vous.',
          },
          {
            q: 'En quoi RAPR AI diffère-t-il de l\'usage direct de Claude Code ou Codex ?',
            a: 'Un agent seul travaille avec son modèle et ses connexions. RAPR AI en réunit plusieurs avec discussions de groupe, bake-offs, mémoire partagée et un point unique de validation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RAPR AI mérite l\'examen si vous utilisez déjà au moins deux outils d\'IA et les voulez réunis avec validations, comparaisons et accès mobile, sous Windows, macOS ou sur votre serveur Linux. Gratuit et sous licence MIT, il n\'est toutefois hors ligne qu\'avec un modèle local, et c\'est un jeune projet que PromptQuorum n\'a pas testé. Commencez par un dossier non critique et vérifiez d\'abord les réglages d\'accord.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel de RAPR AI](https://raprai.com) : description du produit et version.',
          '[Page de téléchargement de RAPR AI](https://raprai.com/download) : plateformes, configuration requise et prix.',
          '[Dépôt RAPR AI sur GitHub](https://github.com/rawalrahul/raprai) : README, guide, notes de version, licence et dernière mise à jour du code.',
          '[Politique de confidentialité](https://raprai.com/privacy) et [conditions](https://raprai.com/terms) de RAPR AI : données et règles d\'usage.',
          '[Site officiel d\'Ollama](https://ollama.com) : le serveur de modèles local.',
          '[Model Context Protocol](https://modelcontextprotocol.io) : le standard ouvert des connecteurs.',
          '[OpenRouter](https://openrouter.ai) : service de routage cloud facultatif.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Connecter Ollama à des bases de données et des API via MCP : configuration d\'agents locaux 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — un guide pratique de configuration MCP pour agents locaux, un bon complément aux connecteurs MCP de RAPR AI.',
          '[Agents IA locaux en 2026 : ce qui fonctionne vraiment (et ce qui échoue encore)](/fr/power-local-llm/autonomous-local-agents-actually-work) — un panorama plus large de l\'état actuel des outils d\'agents locaux, sur le terrain où RAPR AI se positionne.',
          '[Remplacer Zapier par des agents IA locaux : 5 workflows qui économisent 30 $/mois (2026)](/fr/power-local-llm/replace-zapier-with-local-ai-agents) — utile si vous comparez le connecteur MCP Zapier de RAPR AI à une alternative entièrement locale.',
          '[Le répertoire complet des logiciels LLM locaux : ' + TOTAL_TOOL_COUNT + ' outils pour faire tourner l\'IA sur votre propre matériel (2026)](/fr/directory) — voyez où se situe RAPR AI parmi les autres outils d\'IA locaux et hybrides.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-ja.webp',
    title: 'RAPR AIレビュー：Ollama・Claude・Geminiをまとめるローカルデスクトップ司令塔',
    seoTitle: 'RAPR AIレビュー：AIエージェント司令塔アプリ',
    intro: 'RAPR AI（[raprai.com](https://raprai.com/)）は、Claude Code、Codex、Antigravity、Cursor、Ollamaなど、すでにお使いのAIツールを一か所で並行して動かせる無料のオープンソース（MIT）作業環境です。Windows、macOS、自前のLinuxサーバーで動き、ブラウザー、Telegram、WhatsApp、Discord、Slackからも操作できます。ローカルかつオフラインになるのはローカルモデルを使う場合だけで、クラウドAIでは会話がそのプロバイダーに送られます。PromptQuorumはRAPR AIをテストしていません。本レビューは公式サイト、ソースリポジトリ、各種ポリシーに基づいています。',
    metaDescription: 'RAPR AIレビュー：Claude Code、Codex、Ollamaをまとめて動かすWindows・macOS・Linuxサーバー向けの無料OSS（MIT）アプリ。操作前の承認機能も解説します。',
    twitterDescription: 'RAPR AIレビュー：Claude Code、Codex、Gemini系ツール、Ollamaを並行して使える無料のMITライセンス作業環境。Windows、macOS、自前のLinuxサーバーで動作します。',
    audience: 'コーディングAIやOllamaをすでに使っていて、承認、比較、スマホ操作をまとめた一つの作業環境を求める方。',
    readTime: '11分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AIは、Claude Code、Codex、Antigravity、Cursor、OllamaなどのAIを一つの画面で連携させる無料のオープンソース（MIT）アプリで、Windows 10/11、macOS 12以降、Linuxサーバーで動作します。** AIが接続アプリで送信、投稿、マージ、支払い、削除を行う前に確認を求めます（CodexとGeminiには制限があります）。オフラインになるのは、Ollamaなどのローカルモデルを使う場合だけです。',
    quickAnswerTop: {
      ja: {
        question: 'RAPR AIはローカルAIアプリですか、クラウドツールですか？',
        answer: '両方です。RAPR AIはご自身のパソコンやサーバーで動き、チャット、設定、キーをそこに保存します。プロンプトが外に出るかどうかは選ぶAI次第です。OllamaやLM Studio経由のローカルモデルなら手元にとどまり、Claude、Codex、Gemini系ツール、Cursor、Groq、OpenRouterには送信されます。',
        bullets: [
          'MITライセンスの無料OSSです。AIの定期購読やAPI利用料は別途かかります。',
          'Windows 10/11、macOS 12以降、Linuxサーバー（Ubuntu/Debian、x86またはARM）で動作します。',
          'オフライン利用にはOllamaなどのローカルモデルが必要です。',
          'グループチャット、ベイクオフ、朝のブリーフ、承認確認、MCPコネクター、スマホ操作に対応します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'RAPR AIとは？',
        anchor: 'what-is-rapr',
      },
      {
        label: 'RAPR AIで何ができる？',
        anchor: 'core-features',
      },
      {
        label: 'インストール方法は？',
        anchor: 'install',
      },
      {
        label: 'RAPR AIは本当にローカルですか？',
        anchor: 'is-rapr-local',
      },
      {
        label: '対応環境と料金',
        anchor: 'platforms-pricing',
      },
      {
        label: 'RAPR AIの代替',
        anchor: 'alternatives',
      },
      {
        label: 'RAPR AIが向いている人',
        anchor: 'who-should-use',
      },
      {
        label: 'RAPR AIが向いていない人',
        anchor: 'who-should-not-use',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        items: [
          'RAPR AI（[raprai.com](https://raprai.com/)）はMITライセンスの無料作業環境で、Claude Code、Codex、Cursor、Antigravity、Grok、Copilot CLI、OpenCode、Aider、Goose、Ollamaなどを並行して動かせます。',
          'Windows 10/11、macOS 12以降、Linuxサーバーに対応し、ソースは[GitHub](https://github.com/rawalrahul/raprai)で公開されています。',
          'リポジトリと公式サイトの現行版は2.1.0です。確認できた最新のコード更新は2026年12月12日です。',
          '主な機能は、グループチャット、ベイクオフ、朝のブリーフ、監査ログ付きの承認確認、共有メモリ、パイプライン、AI Council、スマホ操作、MCP経由の他エディター利用です。',
          'オフラインになるのはローカルモデル利用時だけです。クラウドAIはプロンプトを受け取り、TelegramやWhatsAppでの操作はそれらのサービスを経由します。',
          '若いプロジェクト（公開リポジトリは2026年10月から）で、PromptQuorumはテストしていません。',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'RAPR AIとは？',
        content: [
          '**RAPR AIは、他のAIのコマンドラインツールを起動し、一か所で協働させるセルフホスト型の作業環境です。** 独自のモデルは含まず、既存のログイン、APIキー、ローカルモデルサーバーを使います。',
          'プロジェクトは「すでに料金を払っているAIをすべて一つのチームにする」と説明しています。コードは[GitHub](https://github.com/rawalrahul/raprai)でMITライセンス公開されており、RAPR AIのアカウントは不要です。',
          '現行版は2.1.0です。リポジトリの最新コード更新は2026年12月12日、GitHubの最新タグ付きリリースは2026年10月23日の2.0.5です。',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'RAPR AIで実際に何ができますか？',
        content: [
          '機能の中心は、AI自体になることではなくAIを調整することです：',
        ],
        items: [
          '**グループチャットとクルー。** 複数のAIが同じ会話で答え、互いの返答を読みます。コードレビュー、調査、ローンチ、討論向けのクルーがあります。',
          '**ベイクオフ。** 2〜4のAIが同じ作業をそれぞれのプロジェクトのコピーで実行し、差分、テスト結果、時間を比べてからマージできます。',
          '**朝のブリーフと「Needs you」。** 承認待ち、未完了のセッション、実行結果、各AIが接続アプリで見つけた内容を予定時刻にまとめます。',
          '**承認確認。** AIが接続アプリで送信、投稿、コメント、マージ、支払い、削除をする前に確認します。対象はClaude CodeとRAPR AI経由の呼び出しで、CodexとGeminiが自身の設定にあるアプリを呼ぶ場合はそれぞれの承認ルールに従います。',
          '**共有メモリ、プレイブック、パイプライン。** あるセッションで得た知識は他でも使え、複数のAIを段階的につなげます。',
          '**AI Council。** 司会役を置いて複数のAIが同じ質問を議論し、一つの回答に頼らずに済みます。',
          '**スマホとエディターからの利用。** Telegram、WhatsApp、Discord、Slackで操作でき、MCPサーバー機能でClaude Code、Codex、Cursor、Windsurfから別のAIにセカンドオピニオンを求められます。',
          '**コネクターと音声。** Zapier、Composioを含む任意の[MCP](https://modelcontextprotocol.io)サーバーに対応し、ローカルのKokoro音声、またはキーを追加してElevenLabsで読み上げます。',
          '**Computer use。** マウスとキーボードの操作機能はありますが、有効にするまでオフです。',
        ],
      },
      install: {
        id: 'install',
        title: 'RAPR AIのインストール方法は？',
        content: [
          '**RAPR AIは環境ごとに1つのコマンドで導入でき、同じコマンドで更新します。** ダウンロードページはWindowsとmacOSでRAM 8GB、空き容量2GBを推奨し、LinuxサーバーはRAM 1GB以上（2GB以上推奨）、ディスク4GBが必要です。',
        ],
        items: [
          '**Windows 10/11（PowerShell）：** [ダウンロードページ](https://raprai.com/download)のインストールスクリプトを実行します。Python 3.12がなければ導入されます。旧.exeインストーラーは廃止されました。',
          '**macOS 12以降（ターミナル）：** 同じページのmacOS用コマンドを実行します。AppleシリコンとIntelが記載されています。',
          '**Linuxサーバー（SSH）：** サーバー用スクリプトがDockerを設定し、公開Webアドレスを表示します。',
          '**初回起動：** PINを設定し、必要ならTelegramボットを追加して、AIを選びセッションを開始します。使いたいAIのコマンドラインツールを入れると自動で検出されます。',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'RAPR AIは本当にローカルAIツールですか？',
        content: [
          '**RAPR AIがローカルかつオフラインになるのは、[Ollama](https://ollama.com)やLM Studioなどのローカルモデルを使う場合だけです。** アプリは手元のマシンやサーバーで動きますが、クラウドAIには送ったプロンプトが届きます。',
          'プロジェクトによると、チャット、設定、暗号化されたキーは手元のデータフォルダーに残ります。[プライバシーポリシー](https://raprai.com/privacy)はアプリにテレメトリーがなく、インストール時に何も送らないと述べています。一方で同じポリシーは、機能利用の匿名分析にも触れていますが、どのデータが対象かは示していません。',
          'アプリは1時間ごとにGitHubで更新を確認します（UPDATE_CHECK=0で無効化できます）。使用量リボンは各AIのサービスに利用枠を問い合わせます。AIのツールやシェルコマンドを実行するため、ファイルにアクセスできるツールとして扱ってください。',
        ],
        note: 'プライバシーを最優先するなら、ローカルモデルのみを使い、不要なスマホ連携と更新確認を切ってください。チャット、ベイクオフ、パイプラインにクラウドAIを加えると、その手順はプロバイダーに送られます。',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AIの対応環境と料金',
        columns: [
          'プラットフォーム／プラン',
          '状況',
          '内容',
        ],
        rows: [
          {
            'プラットフォーム／プラン': 'Windows',
            '状況': '対応',
            '内容': 'Windows 10または11。PowerShellのコマンド1つ。',
          },
          {
            'プラットフォーム／プラン': 'macOS',
            '状況': '対応',
            '内容': 'macOS 12以降。AppleシリコンとIntel。',
          },
          {
            'プラットフォーム／プラン': 'Linuxサーバー',
            '状況': '対応',
            '内容': 'UbuntuまたはDebian、x86またはARM。Dockerで動作。',
          },
          {
            'プラットフォーム／プラン': '料金',
            '状況': '無料（MIT）',
            '内容': 'RAPR AIの料金もアカウントも不要。AIの購読とAPI利用は有料。',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'RAPR AIの代替には何がありますか？',
        content: [
          '**最も近い代替は、複数のコーディングエージェントを同時に動かす他の無料ツールです。** ライセンスと対応環境は各リポジトリに基づきます。PromptQuorumはRAPR AIと実機比較していません。',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)**（MIT）：macOS、Windows、Linuxのデスクトップアプリで、モバイルからも利用でき、ご自身の購読を使います。[Orcaのレビュー](/ja/power-local-llm/orca-review)もご覧ください。',
          '**[Paseo](https://github.com/getpaseo/paseo)**（Apache-2.0）：デスクトップ、Web、モバイル、コマンドラインからエージェントを管理するローカルデーモン。',
          '**[Emdash Classic](https://github.com/generalaction/emdash)**（Apache-2.0）：別々のGitワークツリーでエージェントを動かすmacOS、Windows、Linux向けデスクトップアプリ。',
          '**[Goose](/ja/power-local-llm/goose-review)：** 調整役ではなく1つのエージェントが欲しい場合のOSSエージェント。RAPR AIから動かすこともできます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'RAPR AIが向いている人',
        items: [
          '**複数のAIに料金を払っている方。** Claude Code、Codex、Cursorなどがチャット、メモリ、承認待ちを共有できます。',
          '**結果を比べたい方。** ベイクオフは各AIに専用のプロジェクトのコピーを渡し、その後にマージします。',
          '**スマホから承認したい方。** TelegramやWhatsAppで離席中も返答できます。',
          '**自分でホストしたい方。** Linuxサーバーに入れればノートPCを閉じても動きます。',
          '**すでにOllamaを使う方。** 簡単な作業はローカルモデルに、難しい作業はクラウドAIに任せられます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'RAPR AIが向いていない人',
        items: [
          '**オフラインのチャットだけが欲しい方。** もっと単純なローカルクライアントで十分です。RAPR AIはエージェントと接続アプリの調整が中心です。',
          '**コマンドラインツールを入れられない方。** 多くのAIは各自のCLIで動き、インストールとログインが必要です。',
          '**長い実績が必要な方。** 公開リポジトリは2026年10月からで、独立した長期の信頼性データはありません。',
          '**シェルコマンドを実行するアプリを許容できない方。** AIエージェントはファイルを読み書きできます。重要な作業の前に承認設定を確認してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'RAPR AIは無料ですか？',
            a: 'はい。MITライセンスの無料OSSで、RAPR AIのアカウントは不要です。接続するAIの購読料やAPI利用料は別途かかります。',
          },
          {
            q: 'RAPR AIはオフラインで使えますか？',
            a: 'OllamaやLM Studioなどのローカルモデルを使う場合のみです。Claude、Codex、Gemini系ツール、Cursor、Groq、OpenRouterはインターネットが必要で、プロンプトが送られます。',
          },
          {
            q: 'RAPR AIはMacやLinuxで使えますか？',
            a: 'はい。リポジトリと公式サイトは、Windows 10と11に加えてmacOS 12以降とLinuxサーバー（UbuntuまたはDebian、x86またはARM）を挙げています。',
          },
          {
            q: 'RAPR AIのAI Council機能とは？',
            a: '複数のAIが司会役と共に同じ質問を議論する機能で、一つのモデルに頼らず回答を比較できます。',
          },
          {
            q: 'RAPR AIはデータやAPIキーをクラウドに保存しますか？',
            a: 'プロジェクトによると、チャット、設定、暗号化キーは手元のPCやサーバーに残ります。ただしプロンプトは利用するクラウドAIに送られます。PromptQuorumはこれらを監査していません。これは法的助言ではありません。',
          },
          {
            q: 'RAPR AIの「computer use」やデスクトップ自動化とは？',
            a: 'AIがデスクトップのマウス、キーボード、ウィンドウを操作できる機能です。有効にするまでオフです。',
          },
          {
            q: 'MCPとは何ですか？RAPR AIのMCPコネクターは何をしますか？',
            a: '[Model Context Protocol（MCP）](https://modelcontextprotocol.io)はAIをツールにつなぐ標準です。RAPR AIは任意のMCPサーバーやZapier、Composioを追加でき、Claude Code、Codex、Cursor内でMCPサーバーとしても動きます。',
          },
          {
            q: 'RAPR AIはOllama、Claude、Cursorの代わりになりますか？',
            a: 'いいえ。それらを調整するアプリです。使いたいツール、ログイン、ローカルモデルは別途必要です。',
          },
          {
            q: 'RAPR AIは音声応答に対応していますか？',
            a: 'はい。ローカルのKokoro音声、またはキーを追加してElevenLabsで読み上げます。ライブ音声会話にはOpenAIまたはGeminiのAPIキーが必要です。',
          },
          {
            q: 'RAPR AIは使う価値がありますか？',
            a: '複数のAIを使い、チャット、比較、承認を一か所にまとめたいなら試す価値があります。ローカルのチャットモデル1つなら、より単純なアプリで足ります。',
          },
          {
            q: 'RAPR AIの良い代替は何ですか？',
            a: 'Orca、Paseo、Emdash Classicもコーディングエージェントを並行実行します。調整役ではなくOSSエージェント1つでよければGooseが選択肢です。',
          },
          {
            q: '公式サイトの利用規約はオープンソースライセンスと一致していますか？',
            a: '完全には一致していません。リポジトリはMITライセンスですが、raprai.comの利用規約（2026年3月21日更新）には再配布や派生物を制限する条項が残っています。重要な場合は開発元に確認してください。',
          },
          {
            q: 'Claude CodeやCodexを直接使うのと何が違いますか？',
            a: '単体のエージェントは自身のモデルと接続だけで動きます。RAPR AIは複数を一つにまとめ、グループチャット、ベイクオフ、共有メモリ、承認の一元化を提供します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '2つ以上のAIツールをすでに使い、承認、比較、スマホ操作を備えた一つの作業環境にまとめたい方には、Windows、macOS、自前のLinuxサーバーで検討する価値があります。MITライセンスで無料ですが、オフラインになるのはローカルモデル利用時だけで、PromptQuorumがテストしていない若いプロジェクトです。重要でないフォルダーから始め、まず承認設定を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[RAPR AI公式サイト](https://raprai.com)：製品説明とバージョン。',
          '[RAPR AIダウンロードページ](https://raprai.com/download)：対応環境、要件、価格。',
          '[GitHubのRAPR AIリポジトリ](https://github.com/rawalrahul/raprai)：README、ガイド、リリースノート、ライセンス、最新のコード更新。',
          'RAPR AIの[プライバシーポリシー](https://raprai.com/privacy)と[利用規約](https://raprai.com/terms)：データの扱いと利用ルール。',
          '[Ollama公式サイト](https://ollama.com)：ローカルモデルサーバー。',
          '[Model Context Protocol](https://modelcontextprotocol.io)：コネクターの基盤となるオープン標準。',
          '[OpenRouter](https://openrouter.ai)：任意で使うクラウドルーティングサービス。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[MCPでOllamaをデータベースやAPIに接続する：ローカルエージェント構築2026](/ja/power-local-llm/local-ai-agents-with-mcp) — ローカルエージェント向けの実践的なMCP設定ガイドで、RAPR AIのMCPコネクタを理解する上で役立つ背景情報。',
          '[2026年のローカルAIエージェント：実際に機能するもの（と、いまだ機能しないもの）](/ja/power-local-llm/autonomous-local-agents-actually-work) — RAPR AIが競合するローカルエージェントツールの現状を広く俯瞰した記事。',
          '[Zapierをローカル AIエージェントで置き換える：月30ドル節約する5つのワークフロー（2026）](/ja/power-local-llm/replace-zapier-with-local-ai-agents) — RAPR AIのZapier向けMCPコネクタを完全ローカルな代替手段と比較検討する際に役立ちます。',
          '[完全版ローカルLLMソフトウェアディレクトリ：自分のハードウェアでAIを動かす' + TOTAL_TOOL_COUNT + 'のツール（2026）](/ja/directory) — 他のローカル／ハイブリッドAIツールの中でRAPR AIがどう位置づけられるかを確認できます。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-pt.webp',
    title: 'RAPR AI: Análise — Central de Comando Local para Ollama, Claude e Gemini',
    seoTitle: 'RAPR AI: Análise da Central de Agentes de IA',
    intro: 'O RAPR AI, disponível em [raprai.com](https://raprai.com/), é um espaço de trabalho gratuito e de código aberto (MIT) que executa lado a lado as ferramentas de IA que você já tem, como Claude Code, Codex, Antigravity, Cursor e Ollama. Ele roda no Windows, no macOS ou no seu próprio servidor Linux e também pode ser usado pelo navegador, Telegram, WhatsApp, Discord ou Slack. Ele só é local e offline com um modelo local; com uma IA na nuvem, sua conversa vai para o provedor. A PromptQuorum não testou o RAPR AI; esta análise se baseia no site, no repositório de código e nas políticas do projeto.',
    metaDescription: 'Análise do RAPR AI: app gratuito e de código aberto (MIT) para Windows, macOS e servidor Linux que usa Claude Code, Codex e Ollama juntos, com aprovações.',
    twitterDescription: 'Análise do RAPR AI: espaço de trabalho MIT gratuito que executa Claude Code, Codex, ferramentas Gemini e Ollama lado a lado, no Windows, macOS ou servidor Linux.',
    audience: 'Quem já usa uma ou mais IAs de programação ou o Ollama e quer reuni-las em um só lugar com aprovações, comparações e acesso pelo celular.',
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**O RAPR AI é um app gratuito e de código aberto (MIT) que coordena Claude Code, Codex, Antigravity, Cursor, Ollama e outras IAs em um só espaço, no Windows 10/11, macOS 12+ ou em um servidor Linux.** Antes de uma IA enviar, publicar, mesclar, pagar ou excluir em um app conectado, ele pede sua aprovação (com limites para Codex e Gemini), e só funciona offline com um modelo local, por exemplo pelo Ollama.',
    quickAnswerTop: {
      pt: {
        question: 'O RAPR AI é um app de IA local ou uma ferramenta em nuvem?',
        answer: 'Os dois. O RAPR AI roda no seu computador ou servidor e guarda ali conversas, configurações e chaves. Se um prompt sai da sua máquina depende da IA escolhida: um modelo local pelo Ollama ou LM Studio o mantém ali, enquanto Claude, Codex, ferramentas Gemini, Cursor, Groq ou OpenRouter o recebem.',
        bullets: [
          'Gratuito e de código aberto sob a licença MIT; você continua pagando assinaturas de IA e uso de API.',
          'Roda no Windows 10/11, macOS 12+ e servidores Linux (Ubuntu/Debian, x86 ou ARM).',
          'O uso offline exige um modelo local, por exemplo pelo Ollama.',
          'Chats em grupo, bake-offs, resumo matinal, pedidos de aprovação, conectores MCP e controle pelo celular.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'O que é o RAPR AI?',
        anchor: 'what-is-rapr',
      },
      {
        label: 'O que dá para fazer com o RAPR AI?',
        anchor: 'core-features',
      },
      {
        label: 'Como instalar?',
        anchor: 'install',
      },
      {
        label: 'O RAPR AI é realmente local?',
        anchor: 'is-rapr-local',
      },
      {
        label: 'Plataformas e preço',
        anchor: 'platforms-pricing',
      },
      {
        label: 'Alternativas ao RAPR AI',
        anchor: 'alternatives',
      },
      {
        label: 'Para quem o RAPR AI serve',
        anchor: 'who-should-use',
      },
      {
        label: 'Para quem o RAPR AI não serve',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'O RAPR AI ([raprai.com](https://raprai.com/)) é um espaço de trabalho gratuito sob licença MIT que executa lado a lado agentes de código e modelos de chat: Claude Code, Codex, Cursor, Antigravity, Grok, Copilot CLI, OpenCode, Aider, Goose, Ollama e outros.',
          'Roda no Windows 10/11, macOS 12+ e servidores Linux; o código está no [GitHub](https://github.com/rawalrahul/raprai).',
          'A versão 2.1.0 é a atual no repositório e no site; a última atualização de código que encontramos é de 12 de dezembro de 2026.',
          'Principais funções: chats em grupo, bake-offs, resumo matinal, aprovações com registro de auditoria, memória compartilhada, pipelines, AI Council, controle pelo celular e uso em outros editores via MCP.',
          'Só funciona offline com um modelo local. IAs na nuvem recebem seu prompt, e o controle por Telegram ou WhatsApp passa por esses serviços.',
          'O projeto é novo (repositório público desde outubro de 2026) e a PromptQuorum não o testou.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'O que é o RAPR AI?',
        content: [
          '**O RAPR AI é um espaço de trabalho auto-hospedado que inicia as ferramentas de linha de comando de outras IAs e as faz trabalhar em um só lugar.** Ele não traz modelo próprio: usa seus logins, chaves de API ou um servidor de modelos local.',
          'O projeto o descreve como todas as IAs que você já paga, trabalhando como um time. O código é publicado sob licença MIT no [GitHub](https://github.com/rawalrahul/raprai) e não é preciso conta no RAPR AI.',
          'A versão atual é a 2.1.0. A última atualização de código no repositório é de 12 de dezembro de 2026, e a última versão marcada no GitHub é a 2.0.5, de 23 de outubro de 2026.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'O que dá para fazer com o RAPR AI de fato?',
        content: [
          'Os recursos servem para coordenar IAs, não para ser uma:',
        ],
        items: [
          '**Chats em grupo e equipes.** Várias IAs respondem na mesma conversa e leem as respostas umas das outras; há equipes prontas para revisão de código, pesquisa, lançamento e debate.',
          '**Bake-offs.** De duas a quatro IAs fazem a mesma tarefa, cada uma em sua cópia do projeto, para comparar alterações, testes e tempo antes de mesclar.',
          '**Resumo matinal e "Needs you".** Uma lista agendada de aprovações, sessões inacabadas, resultados e o que cada IA encontra nos apps conectados.',
          '**Pedidos de aprovação.** Antes de uma IA enviar, publicar, comentar, mesclar, pagar ou excluir em um app conectado, o RAPR AI pergunta. Isso cobre o Claude Code e chamadas feitas pelo RAPR AI; chamadas do Codex e do Gemini a apps das próprias configurações seguem as regras deles.',
          '**Memória compartilhada, playbooks e pipelines.** O que uma sessão aprende fica disponível às outras, e fluxos encadeiam várias IAs.',
          '**AI Council.** Várias IAs debatem a mesma pergunta com um moderador, em vez de confiar em uma única resposta.',
          '**Acesso pelo celular e editor.** Controle por Telegram, WhatsApp, Discord e Slack; um servidor MCP permite ao Claude Code, Codex, Cursor ou Windsurf pedir uma segunda opinião a outra IA.',
          '**Conectores e voz.** Qualquer servidor [MCP](https://modelcontextprotocol.io), incluindo Zapier e Composio; respostas lidas pela voz local Kokoro, ou pela ElevenLabs se você adicionar uma chave.',
          '**Computer use.** Há controle de mouse e teclado, mas fica desligado até você ativar.',
        ],
      },
      install: {
        id: 'install',
        title: 'Como instalar o RAPR AI?',
        content: [
          '**O RAPR AI é instalado com um comando por plataforma, e o mesmo comando o atualiza.** A página de download recomenda 8 GB de RAM e 2 GB livres no Windows e no macOS; um servidor Linux precisa de pelo menos 1 GB de RAM (2 GB ou mais recomendados) e 4 GB de disco.',
        ],
        items: [
          '**Windows 10/11 (PowerShell):** execute o script da [página de download](https://raprai.com/download). O Python 3.12 é instalado se faltar. O antigo instalador .exe foi substituído.',
          '**macOS 12+ (Terminal):** use o comando de macOS da mesma página; Apple Silicon e Intel constam.',
          '**Servidor Linux (SSH):** o script de servidor instala o Docker e mostra um endereço web público.',
          '**Primeiro uso:** defina um PIN, adicione opcionalmente um bot do Telegram, escolha uma IA e inicie uma sessão. Instale as ferramentas de IA desejadas; o RAPR AI as detecta.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'O RAPR AI é realmente uma ferramenta de IA local?',
        content: [
          '**O RAPR AI só é local e offline com um modelo local, por exemplo pelo [Ollama](https://ollama.com) ou LM Studio.** O app roda na sua máquina ou servidor, mas IAs na nuvem recebem os prompts enviados a elas.',
          'Segundo o projeto, conversas, configurações e chaves ficam na pasta de dados na sua máquina, com as chaves criptografadas. A [política de privacidade](https://raprai.com/privacy) diz que o app não tem telemetria e que instalar não envia nada; a mesma política também menciona análises anônimas de uso de recursos, sem dizer a origem desses dados.',
          'O app consulta o GitHub a cada hora por atualizações, o que pode ser desligado (UPDATE_CHECK=0). A barra de uso consulta o serviço de cada IA sobre sua cota. Como executa ferramentas de IA e comandos de shell, trate-o como qualquer ferramenta com acesso aos seus arquivos.',
        ],
        note: 'Se a privacidade for seu principal motivo, use só um modelo local, desligue canais móveis desnecessários e a verificação de atualizações. Incluir uma IA na nuvem em um chat, bake-off ou pipeline envia essa etapa ao provedor.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI: plataformas compatíveis e preço',
        columns: [
          'Plataforma / Plano',
          'Status',
          'O que esperar',
        ],
        rows: [
          {
            'Plataforma / Plano': 'Windows',
            Status: 'Compatível',
            'O que esperar': 'Windows 10 ou 11; um comando do PowerShell.',
          },
          {
            'Plataforma / Plano': 'macOS',
            Status: 'Compatível',
            'O que esperar': 'macOS 12 ou superior, Apple Silicon ou Intel.',
          },
          {
            'Plataforma / Plano': 'Servidor Linux',
            Status: 'Compatível',
            'O que esperar': 'Ubuntu ou Debian, x86 ou ARM, via Docker.',
          },
          {
            'Plataforma / Plano': 'Preço',
            Status: 'Grátis (MIT)',
            'O que esperar': 'Sem taxa nem conta no RAPR AI; assinaturas de IA e uso de API continuam pagos.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Quais são as alternativas ao RAPR AI?',
        content: [
          '**As alternativas mais próximas são outras ferramentas gratuitas que executam vários agentes de código ao mesmo tempo.** Licenças e plataformas vêm de cada repositório; a PromptQuorum não as comparou na prática com o RAPR AI.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)** (MIT): app de desktop para macOS, Windows e Linux com acesso móvel e suas próprias assinaturas. Veja nossa [análise do Orca](/pt/power-local-llm/orca-review).',
          '**[Paseo](https://github.com/getpaseo/paseo)** (Apache-2.0): daemon local que gerencia agentes pelo desktop, web, celular e linha de comando.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)** (Apache-2.0): app de desktop para macOS, Windows e Linux que roda agentes em worktrees Git separados.',
          '**[Goose](/pt/power-local-llm/goose-review):** agente de código aberto se você quer um agente só em vez de um coordenador; o RAPR AI também pode controlá-lo.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o RAPR AI serve',
        items: [
          '**Você paga mais de uma IA.** Claude Code, Codex, Cursor e outras compartilham chat, memória e fila de aprovação.',
          '**Você quer comparar resultados.** Bake-offs dão a cada IA sua cópia do projeto antes de mesclar.',
          '**Você quer aprovar pelo celular.** Telegram e WhatsApp permitem responder longe da mesa.',
          '**Você quer auto-hospedar.** A instalação em servidor Linux continua ativa com o notebook desligado.',
          '**Você já usa o Ollama.** Modelos locais cuidam do fácil e IAs na nuvem do difícil.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o RAPR AI não serve',
        items: [
          '**Você quer apenas um chat offline.** Um cliente local mais simples basta; o RAPR AI é focado em coordenar agentes e apps conectados.',
          '**Você não pode instalar ferramentas de linha de comando.** A maioria das IAs usa a própria CLI, que precisa estar instalada e logada.',
          '**Você precisa de um longo histórico.** O repositório público é de outubro de 2026 e não há dados independentes de confiabilidade de longo prazo.',
          '**Você não aceita um app que executa comandos de shell.** Agentes podem ler e alterar arquivos; revise as aprovações antes de trabalho importante.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O RAPR AI é gratuito?',
            a: 'Sim. É gratuito e de código aberto sob a licença MIT, sem conta no RAPR AI. Você continua pagando assinaturas de IA ou uso de API conectados.',
          },
          {
            q: 'O RAPR AI funciona offline?',
            a: 'Só com um modelo local, por exemplo servido pelo Ollama ou LM Studio. Claude, Codex, ferramentas Gemini, Cursor, Groq ou OpenRouter precisam de internet e recebem seu prompt.',
          },
          {
            q: 'O RAPR AI está disponível para Mac ou Linux?',
            a: 'Sim. O repositório e o site informam macOS 12 ou superior e servidores Linux (Ubuntu ou Debian, x86 ou ARM), além de Windows 10 e 11.',
          },
          {
            q: 'O que é o recurso AI Council do RAPR AI?',
            a: 'Várias IAs discutem a mesma pergunta com um moderador, para você ponderar respostas em vez de depender de um modelo.',
          },
          {
            q: 'O RAPR AI guarda meus dados ou chaves de API na nuvem?',
            a: 'Segundo o projeto, conversas, configurações e chaves criptografadas ficam no seu computador ou servidor. Os prompts ainda vão para a IA na nuvem usada. A PromptQuorum não auditou essas afirmações. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'O que é o "computer use" ou automação do desktop no RAPR AI?',
            a: 'Permite que uma IA use o mouse, o teclado e as janelas do seu desktop. Fica desligado até você ativar.',
          },
          {
            q: 'O que é MCP e o que fazem os conectores MCP do RAPR AI?',
            a: 'O [Model Context Protocol (MCP)](https://modelcontextprotocol.io) é um padrão para ligar a IA a ferramentas. O RAPR AI pode adicionar qualquer servidor MCP, além de Zapier e Composio, e atuar como servidor MCP no Claude Code, Codex ou Cursor.',
          },
          {
            q: 'O RAPR AI substitui o Ollama, o Claude ou o Cursor?',
            a: 'Não. Ele os coordena. Você ainda precisa das ferramentas, logins ou modelos locais que quiser usar.',
          },
          {
            q: 'O RAPR AI tem respostas por voz?',
            a: 'Sim. A voz local Kokoro pode ler as respostas, ou a ElevenLabs se você adicionar uma chave. A conversa ao vivo exige uma chave de API da OpenAI ou Gemini.',
          },
          {
            q: 'O RAPR AI vale a pena?',
            a: 'Vale testar se você usa várias IAs e quer chats, comparações e aprovações no mesmo lugar. Para um único modelo local de chat, um app mais simples basta.',
          },
          {
            q: 'Quais são boas alternativas ao RAPR AI?',
            a: 'Orca, Paseo e Emdash Classic também executam agentes de código lado a lado. O Goose serve se você prefere um agente aberto único a um coordenador.',
          },
          {
            q: 'Os termos do site batem com a licença de código aberto?',
            a: 'Não totalmente. O repositório usa a licença MIT, mas os termos de raprai.com (atualizados em 21 de março de 2026) ainda restringem redistribuição e obras derivadas. Pergunte ao autor se isso importa para você.',
          },
          {
            q: 'Qual a diferença para usar o Claude Code ou o Codex direto?',
            a: 'Um agente sozinho trabalha com seu modelo e suas conexões. O RAPR AI reúne vários com chats em grupo, bake-offs, memória compartilhada e um único lugar para aprovar ações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O RAPR AI merece avaliação se você já usa duas ou mais ferramentas de IA e quer reuni-las com aprovações, comparações e acesso móvel, no Windows, macOS ou no seu servidor Linux. É gratuito e sob licença MIT, mas só funciona offline com um modelo local, e é um projeto novo que a PromptQuorum não testou. Comece com uma pasta não crítica e confira antes as aprovações.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial do RAPR AI](https://raprai.com): descrição do produto e versão.',
          '[Página de download do RAPR AI](https://raprai.com/download): plataformas, requisitos e preço.',
          '[Repositório do RAPR AI no GitHub](https://github.com/rawalrahul/raprai): README, guia, notas de versão, licença e última atualização do código.',
          '[Política de privacidade](https://raprai.com/privacy) e [termos](https://raprai.com/terms) do RAPR AI: dados e regras de uso.',
          '[Site oficial do Ollama](https://ollama.com): o servidor de modelos local.',
          '[Model Context Protocol](https://modelcontextprotocol.io): o padrão aberto dos conectores.',
          '[OpenRouter](https://openrouter.ai): serviço opcional de roteamento em nuvem.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Conecte o Ollama a bancos de dados e APIs com MCP: configuração de agente local 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — um guia prático de configuração de MCP para agentes locais, um bom contexto sobre os conectores MCP da RAPR AI.',
          '[Agentes de IA locais em 2026: o que realmente funciona (e o que ainda falha)](/pt/power-local-llm/autonomous-local-agents-actually-work) — um panorama mais amplo do estado atual das ferramentas de agentes locais, o terreno em que a RAPR AI compete.',
          '[Substitua o Zapier por agentes de IA locais: 5 fluxos de trabalho que economizam US$ 30/mês (2026)](/pt/power-local-llm/replace-zapier-with-local-ai-agents) — útil se você está avaliando o conector MCP do Zapier da RAPR AI contra uma alternativa totalmente local.',
          '[O diretório completo de software LLM local: ' + TOTAL_TOOL_COUNT + ' ferramentas para rodar IA no seu próprio hardware (2026)](/pt/directory) — veja onde a RAPR AI se encaixa entre outras ferramentas de IA locais e híbridas.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-zh.webp',
    title: 'RAPR AI 评测：整合 Ollama、Claude 与 Gemini 的本地桌面指挥中心',
    seoTitle: 'RAPR AI 评测：AI 智能体指挥中心',
    intro: 'RAPR AI（[raprai.com](https://raprai.com/)）是一款免费开源（MIT）的工作区，可将你已有的AI工具（如Claude Code、Codex、Antigravity、Cursor和Ollama）集中并行运行。它支持Windows、macOS或你自己的Linux服务器，也可通过浏览器、Telegram、WhatsApp、Discord或Slack操作。只有使用本地模型时它才是本地且离线的；使用云端AI时，你的对话会发送给相应服务商。PromptQuorum未测试过RAPR AI；本评测依据该项目的官网、源代码仓库和政策文件。',
    metaDescription: 'RAPR AI评测：免费开源（MIT）应用，支持Windows、macOS和Linux服务器，让Claude Code、Codex、Ollama等协同工作，对外操作前需经你批准。',
    twitterDescription: 'RAPR AI评测：免费的MIT开源工作区，可在Windows、macOS或自有Linux服务器上并行运行Claude Code、Codex、Gemini工具和Ollama。',
    audience: '已在使用一种或多种编程AI或Ollama、希望在一个工作区内完成审批、对比和手机操作的用户。',
    readTime: '阅读约11分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI是一款免费开源（MIT）应用，可在一个工作区内协调Claude Code、Codex、Antigravity、Cursor、Ollama等AI，支持Windows 10/11、macOS 12+或Linux服务器。** AI在已连接应用中发送、发布、合并、付款或删除之前会先征求你的同意（Codex和Gemini有例外），只有使用Ollama等本地模型时才能离线运行。',
    quickAnswerTop: {
      zh: {
        question: 'RAPR AI是本地AI应用还是云端工具？',
        answer: '两者兼有。RAPR AI运行在你自己的电脑或服务器上，聊天记录、设置和密钥也保存在那里。提示词是否离开本机取决于所选AI：经Ollama或LM Studio的本地模型会留在本机，而Claude、Codex、Gemini工具、Cursor、Groq或OpenRouter会收到它。',
        bullets: [
          '基于MIT许可证免费开源；AI订阅和API用量仍需付费。',
          '支持Windows 10/11、macOS 12+和Linux服务器（Ubuntu/Debian，x86或ARM）。',
          '离线使用需要本地模型，例如通过Ollama。',
          '提供群聊、Bake-off对比、晨间简报、操作审批、MCP连接器和手机控制。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '什么是RAPR AI？',
        anchor: 'what-is-rapr',
      },
      {
        label: 'RAPR AI能做什么？',
        anchor: 'core-features',
      },
      {
        label: '如何安装？',
        anchor: 'install',
      },
      {
        label: 'RAPR AI真的是本地的吗？',
        anchor: 'is-rapr-local',
      },
      {
        label: '平台与价格',
        anchor: 'platforms-pricing',
      },
      {
        label: 'RAPR AI的替代品',
        anchor: 'alternatives',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '不适合哪些人',
        anchor: 'who-should-not-use',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        items: [
          'RAPR AI（[raprai.com](https://raprai.com/)）是MIT许可的免费工作区，可并行运行编程智能体和聊天模型：Claude Code、Codex、Cursor、Antigravity、Grok、Copilot CLI、OpenCode、Aider、Goose、Ollama等。',
          '支持Windows 10/11、macOS 12+和Linux服务器；源代码在[GitHub](https://github.com/rawalrahul/raprai)上。',
          '仓库和官网当前版本为2.1.0；我们查到的最新代码更新是2026年12月12日。',
          '主要功能：群聊、Bake-off、晨间简报、带审计日志的审批、共享记忆、流水线、AI Council、手机控制，以及通过MCP在其他编辑器中使用。',
          '只有使用本地模型时才能离线。云端AI会收到你的提示词，通过Telegram或WhatsApp控制时消息经过这些服务。',
          '项目很新（公开仓库始于2026年10月），PromptQuorum未测试过。',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: '什么是RAPR AI？',
        content: [
          '**RAPR AI是一个自托管工作区，它启动其他AI自带的命令行工具，并让它们在一处协作。** 它不自带模型，而是使用你现有的登录、API密钥或本地模型服务器。',
          '项目将其描述为把你已经付费的所有AI组成一个团队。代码以MIT许可证发布在[GitHub](https://github.com/rawalrahul/raprai)上，无需RAPR AI账户。',
          '当前版本为2.1.0。仓库最近一次代码更新是2026年12月12日，最新的GitHub标签版本是2026年10月23日发布的2.0.5。',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'RAPR AI实际能做什么？',
        content: [
          '它的功能重点是协调多个AI，而不是自己成为一个AI：',
        ],
        items: [
          '**群聊与团队。** 多个AI在同一对话中回答并阅读彼此的回复；内置团队涵盖代码评审、调研、发布和辩论。',
          '**Bake-off对比。** 2到4个AI在各自的项目副本中完成同一任务，你可比较改动、测试结果和耗时后再合并。',
          '**晨间简报与“Needs you”。** 按时汇总待审批事项、未完成会话、任务结果以及各AI在其连接应用中发现的内容。',
          '**操作审批。** AI在已连接应用中发送、发布、评论、合并、付款或删除前，RAPR AI会先询问。适用于Claude Code以及经RAPR AI发起的调用；Codex和Gemini调用其自身设置中的应用时遵循各自的审批规则。',
          '**共享记忆、经验手册与流水线。** 一个会话学到的内容可供其他会话使用，多步流程可串联不同AI。',
          '**AI Council。** 多个AI在主持者协调下就同一问题辩论，而不是只信一个答案。',
          '**手机与编辑器访问。** 可用Telegram、WhatsApp、Discord和Slack控制；其MCP服务器让Claude Code、Codex、Cursor或Windsurf向另一个AI征求第二意见。',
          '**连接器与语音。** 支持任意[MCP](https://modelcontextprotocol.io)服务器，包括Zapier和Composio；用本地Kokoro语音朗读，添加密钥后可用ElevenLabs。',
          '**Computer use。** 具备鼠标和键盘控制功能，但默认关闭，需手动启用。',
        ],
      },
      install: {
        id: 'install',
        title: '如何安装RAPR AI？',
        content: [
          '**RAPR AI在每个平台用一条命令安装，同一命令也用于更新。** 下载页建议Windows和macOS配备8 GB内存和2 GB可用磁盘；Linux服务器至少需要1 GB内存（建议2 GB以上）和4 GB磁盘。',
        ],
        items: [
          '**Windows 10/11（PowerShell）：** 运行[下载页](https://raprai.com/download)的安装脚本。缺少Python 3.12时会自动安装。旧的.exe安装包已停用。',
          '**macOS 12+（终端）：** 运行同一页面的macOS命令；列出了Apple芯片和Intel。',
          '**Linux服务器（SSH）：** 服务器脚本会配置Docker并显示一个公网访问地址。',
          '**首次启动：** 设置PIN，可选添加Telegram机器人，然后选择AI并开始会话。安装你要用的AI命令行工具，RAPR AI会自动识别。',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'RAPR AI真的是本地AI工具吗？',
        content: [
          '**只有使用本地模型（例如通过[Ollama](https://ollama.com)或LM Studio）时，RAPR AI才是本地且离线的。** 应用运行在你的电脑或服务器上，但云端AI会收到你发给它们的提示词。',
          '据项目方称，聊天、设置和加密密钥保存在本机的数据文件夹中。其[隐私政策](https://raprai.com/privacy)称应用没有遥测、安装时不发送任何内容；但同一政策也提到功能使用的匿名分析，未说明其数据来源。',
          '应用每小时向GitHub检查更新，可关闭（UPDATE_CHECK=0）。用量条会向各AI服务查询你的额度。由于它会运行AI命令行工具和shell命令，请把它当作能访问你文件的工具来对待。',
        ],
        note: '如果隐私是首要考虑，请只使用本地模型，关闭不需要的手机通道和更新检查。在聊天、Bake-off或流水线中加入云端AI，该步骤就会发送给其服务商。',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI平台支持与价格',
        columns: [
          '平台 / 方案',
          '状态',
          '预期情况',
        ],
        rows: [
          {
            '平台 / 方案': 'Windows',
            '状态': '支持',
            '预期情况': 'Windows 10或11；一条PowerShell命令。',
          },
          {
            '平台 / 方案': 'macOS',
            '状态': '支持',
            '预期情况': 'macOS 12及以上，Apple芯片或Intel。',
          },
          {
            '平台 / 方案': 'Linux服务器',
            '状态': '支持',
            '预期情况': 'Ubuntu或Debian，x86或ARM，以Docker运行。',
          },
          {
            '平台 / 方案': '价格',
            '状态': '免费（MIT）',
            '预期情况': 'RAPR AI不收费、无需账户；AI订阅和API用量仍需付费。',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'RAPR AI有哪些替代品？',
        content: [
          '**最接近的替代品是其他可同时运行多个编程智能体的免费工具。** 许可证和平台信息来自各项目仓库；PromptQuorum未将它们与RAPR AI实测对比。',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)**（MIT）：macOS、Windows和Linux桌面应用并支持手机访问，使用你自己的订阅。参见我们的[Orca评测](/zh/power-local-llm/orca-review)。',
          '**[Paseo](https://github.com/getpaseo/paseo)**（Apache-2.0）：本地守护进程，可从桌面、网页、手机和命令行管理编程智能体。',
          '**[Emdash Classic](https://github.com/generalaction/emdash)**（Apache-2.0）：macOS、Windows和Linux桌面应用，在独立的Git worktree中运行智能体。',
          '**[Goose](/zh/power-local-llm/goose-review)：** 如果只需单个智能体而非协调器，可选这款开源智能体；RAPR AI也能驱动它。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**为多个AI付费的人。** Claude Code、Codex、Cursor等可共享聊天、记忆和审批队列。',
          '**想比较结果的人。** Bake-off让每个AI在独立项目副本中工作，之后再合并。',
          '**想用手机审批的人。** 通过Telegram和WhatsApp可离开电脑回复。',
          '**想自托管的人。** 装在Linux服务器上，笔记本关机也能运行。',
          '**已经在用Ollama的人。** 简单任务交给本地模型，难题再用云端AI。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '不适合哪些人',
        items: [
          '**只想要离线聊天应用的人。** 更简单的本地客户端就够了；RAPR AI侧重协调智能体和连接应用。',
          '**无法安装命令行工具的人。** 多数AI通过各自的CLI运行，需安装并登录。',
          '**需要长期口碑的人。** 公开仓库始于2026年10月，尚无独立的长期可靠性数据。',
          '**不能接受运行shell命令的应用的人。** AI智能体可读写文件；重要工作前请检查审批设置。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'RAPR AI免费吗？',
            a: '是的。它基于MIT许可证免费开源，无需RAPR AI账户。你接入的AI订阅或API用量仍需付费。',
          },
          {
            q: 'RAPR AI能离线使用吗？',
            a: '仅在使用本地模型时可以，例如由Ollama或LM Studio提供的模型。Claude、Codex、Gemini工具、Cursor、Groq或OpenRouter需要联网并会收到你的提示词。',
          },
          {
            q: 'RAPR AI支持Mac或Linux吗？',
            a: '支持。仓库和官网列出了Windows 10和11之外的macOS 12及以上与Linux服务器（Ubuntu或Debian，x86或ARM）。',
          },
          {
            q: 'RAPR AI的AI Council功能是什么？',
            a: '多个AI在主持者协调下讨论同一问题，方便你权衡不同答案，而非依赖单一模型。',
          },
          {
            q: 'RAPR AI会把我的数据或API密钥存到云端吗？',
            a: '据项目方称，聊天、设置和加密密钥保存在你的电脑或服务器上。提示词仍会发给所用的云端AI。PromptQuorum未审计这些说法。本内容不构成法律建议。',
          },
          {
            q: 'RAPR AI中的“computer use”或桌面自动化是什么？',
            a: '它允许AI操作你桌面上的鼠标、键盘和窗口。默认关闭，需手动启用。',
          },
          {
            q: '什么是MCP？RAPR AI的MCP连接器有什么用？',
            a: '[模型上下文协议（MCP）](https://modelcontextprotocol.io)是连接AI与工具的标准。RAPR AI可添加任意MCP服务器以及Zapier和Composio，也可在Claude Code、Codex或Cursor中充当MCP服务器。',
          },
          {
            q: 'RAPR AI能取代Ollama、Claude或Cursor吗？',
            a: '不能。它负责协调它们。你仍需要想使用的工具、登录账户或本地模型。',
          },
          {
            q: 'RAPR AI支持语音回复吗？',
            a: '支持。可由本地Kokoro语音朗读，添加密钥后可用ElevenLabs。实时语音对话需要OpenAI或Gemini的API密钥。',
          },
          {
            q: 'RAPR AI值得用吗？',
            a: '如果你使用多个AI并希望在一处聊天、对比和审批，值得一试。若只需一个本地聊天模型，更简单的应用就够了。',
          },
          {
            q: 'RAPR AI有哪些不错的替代品？',
            a: 'Orca、Paseo和Emdash Classic也能并行运行编程智能体。若只想要单个开源智能体而非协调器，可考虑Goose。',
          },
          {
            q: '官网条款与开源许可证一致吗？',
            a: '不完全一致。仓库采用MIT许可证，但raprai.com的服务条款（2026年3月21日更新）仍限制再分发和衍生作品。如果对你重要，请向开发者确认。',
          },
          {
            q: 'RAPR AI与直接使用Claude Code或Codex有何不同？',
            a: '单个智能体只使用自己的模型和连接。RAPR AI把多个智能体集中起来，提供群聊、Bake-off、共享记忆和统一的审批入口。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你已在使用两种以上AI工具，并希望在一个带审批、对比和手机访问的工作区中使用它们，无论是Windows、macOS还是自有Linux服务器，RAPR AI都值得评估。它免费且采用MIT许可证，但只有使用本地模型时才能离线，而且是PromptQuorum未测试过的新项目。请先从非关键文件夹开始，并先检查审批设置。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[RAPR AI官网](https://raprai.com)：产品说明和版本。',
          '[RAPR AI下载页](https://raprai.com/download)：平台、配置要求和价格。',
          '[GitHub上的RAPR AI仓库](https://github.com/rawalrahul/raprai)：README、指南、版本说明、许可证和最新代码更新。',
          'RAPR AI[隐私政策](https://raprai.com/privacy)和[服务条款](https://raprai.com/terms)：数据处理与使用规则。',
          '[Ollama官网](https://ollama.com)：本地模型服务器。',
          '[模型上下文协议](https://modelcontextprotocol.io)：连接器背后的开放标准。',
          '[OpenRouter](https://openrouter.ai)：可选的云端路由服务。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[通过 MCP 将 Ollama 连接到数据库与 API:本地智能体搭建指南 2026](/zh/power-local-llm/local-ai-agents-with-mcp)——面向本地智能体的实操 MCP 配置指南,有助于理解 RAPR AI 的 MCP 连接器。',
          '[2026 年的本地 AI 智能体:真正好用的与仍然行不通的](/zh/power-local-llm/autonomous-local-agents-actually-work)——对本地智能体工具当前现状的更全面梳理,RAPR AI 正是在这一领域竞争。',
          '[用本地 AI 智能体替代 Zapier:每月节省 30 美元的 5 个工作流(2026)](/zh/power-local-llm/replace-zapier-with-local-ai-agents)——如果你在权衡 RAPR AI 的 Zapier MCP 连接器与完全本地方案,这篇文章会有帮助。',
          '[完整本地 LLM 软件目录:在自己硬件上运行 AI 的 ' + TOTAL_TOOL_COUNT + ' 种工具(2026)](/zh/directory)——了解 RAPR AI 在其他本地与混合 AI 工具中的定位。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/rapr-ai-review-hero-ko.webp',
    title: 'RAPR AI 리뷰: Ollama·Claude·Gemini를 위한 로컬 데스크톱 커맨드 센터',
    seoTitle: 'RAPR AI 리뷰: AI 에이전트 커맨드 센터',
    intro: 'RAPR AI([raprai.com](https://raprai.com/))는 Claude Code, Codex, Antigravity, Cursor, Ollama처럼 이미 사용 중인 AI 도구를 한곳에서 나란히 실행하는 무료 오픈소스(MIT) 작업 공간입니다. Windows, macOS, 자체 Linux 서버에서 실행되며 브라우저, Telegram, WhatsApp, Discord, Slack에서도 다룰 수 있습니다. 로컬 모델을 사용할 때만 로컬·오프라인이며, 클라우드 AI를 쓰면 대화가 해당 제공업체로 전송됩니다. PromptQuorum은 RAPR AI를 테스트하지 않았으며, 이 리뷰는 공식 웹사이트, 소스 저장소, 정책 문서를 바탕으로 합니다.',
    metaDescription: 'RAPR AI 리뷰: Claude Code, Codex, Ollama 등을 함께 쓰는 Windows·macOS·Linux 서버용 무료 오픈소스(MIT) 앱입니다. 작업 승인 기능도 다룹니다.',
    twitterDescription: 'RAPR AI 리뷰: Claude Code, Codex, Gemini 도구, Ollama를 나란히 실행하는 무료 MIT 작업 공간으로 Windows, macOS, 자체 Linux 서버에서 작동합니다.',
    audience: '코딩 AI나 Ollama를 이미 사용하면서 승인, 비교, 휴대전화 조작을 갖춘 하나의 작업 공간을 원하는 사용자.',
    readTime: '11분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'RAPR AI review',
    targetKeywords: [
      'rapr ai review',
      'rapr ai local ai',
      'rapr ai ollama',
      'rapr ai windows',
      'rapr ai pricing',
      'rapr ai mcp connectors',
      'ai agent command center',
      'rapr ai council',
      'rapr ai alternatives',
      'rapr ai mac linux',
      'is rapr ai worth it',
      'rapptr ai review',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Windows 10/11',
      'macOS 12+',
      'Linux server',
      'Ollama (local inference)',
    ],
    leadAnswerBlock: '**RAPR AI는 Claude Code, Codex, Antigravity, Cursor, Ollama 등 여러 AI를 한 작업 공간에서 조율하는 무료 오픈소스(MIT) 앱으로, Windows 10/11, macOS 12+ 또는 Linux 서버에서 작동합니다.** AI가 연결된 앱에서 전송, 게시, 병합, 결제, 삭제를 하기 전에 승인을 요청하며(Codex와 Gemini에는 제한이 있습니다), Ollama 같은 로컬 모델을 쓸 때만 오프라인으로 작동합니다.',
    quickAnswerTop: {
      ko: {
        question: 'RAPR AI는 로컬 AI 앱입니까, 클라우드 도구입니까?',
        answer: '둘 다입니다. RAPR AI는 사용자의 컴퓨터나 서버에서 실행되며 채팅, 설정, 키를 그곳에 저장합니다. 프롬프트가 기기를 벗어나는지는 선택한 AI에 달려 있습니다. Ollama나 LM Studio의 로컬 모델은 기기에 남고, Claude, Codex, Gemini 도구, Cursor, Groq, OpenRouter는 프롬프트를 전달받습니다.',
        bullets: [
          'MIT 라이선스의 무료 오픈소스이며, AI 구독료와 API 사용료는 별도입니다.',
          'Windows 10/11, macOS 12+, Linux 서버(Ubuntu/Debian, x86 또는 ARM)에서 작동합니다.',
          '오프라인 사용에는 Ollama 같은 로컬 모델이 필요합니다.',
          '그룹 채팅, bake-off 비교, 아침 브리핑, 승인 요청, MCP 커넥터, 휴대전화 제어를 제공합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '핵심 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'RAPR AI란 무엇입니까?',
        anchor: 'what-is-rapr',
      },
      {
        label: 'RAPR AI로 무엇을 할 수 있습니까?',
        anchor: 'core-features',
      },
      {
        label: '어떻게 설치합니까?',
        anchor: 'install',
      },
      {
        label: 'RAPR AI는 정말 로컬입니까?',
        anchor: 'is-rapr-local',
      },
      {
        label: '지원 플랫폼과 가격',
        anchor: 'platforms-pricing',
      },
      {
        label: 'RAPR AI 대안',
        anchor: 'alternatives',
      },
      {
        label: 'RAPR AI가 적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: 'RAPR AI가 적합하지 않은 사용자',
        anchor: 'who-should-not-use',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        items: [
          'RAPR AI([raprai.com](https://raprai.com/))는 MIT 라이선스의 무료 작업 공간으로 Claude Code, Codex, Cursor, Antigravity, Grok, Copilot CLI, OpenCode, Aider, Goose, Ollama 등 코딩 에이전트와 채팅 모델을 나란히 실행합니다.',
          'Windows 10/11, macOS 12+, Linux 서버를 지원하며 소스는 [GitHub](https://github.com/rawalrahul/raprai)에 있습니다.',
          '저장소와 웹사이트의 현재 버전은 2.1.0이며, 확인된 최신 코드 업데이트는 2026년 12월 12일입니다.',
          '주요 기능은 그룹 채팅, bake-off, 아침 브리핑, 감사 로그가 있는 승인 요청, 공유 메모리, 파이프라인, AI Council, 휴대전화 제어, MCP를 통한 다른 편집기 사용입니다.',
          '로컬 모델을 쓸 때만 오프라인입니다. 클라우드 AI는 프롬프트를 받으며, Telegram이나 WhatsApp 제어는 해당 서비스를 거칩니다.',
          '신생 프로젝트이며(공개 저장소는 2026년 10월부터) PromptQuorum은 테스트하지 않았습니다.',
        ],
      },
      whatIsRapr: {
        id: 'what-is-rapr',
        title: 'RAPR AI란 무엇입니까?',
        content: [
          '**RAPR AI는 다른 AI의 명령줄 도구를 실행해 한곳에서 협업하게 하는 자체 호스팅 작업 공간입니다.** 자체 모델은 제공하지 않으며 기존 로그인, API 키 또는 로컬 모델 서버를 사용합니다.',
          '프로젝트는 이미 비용을 지불하는 모든 AI가 한 팀으로 일한다고 설명합니다. 코드는 [GitHub](https://github.com/rawalrahul/raprai)에 MIT 라이선스로 공개되어 있으며 RAPR AI 계정은 필요 없습니다.',
          '현재 버전은 2.1.0입니다. 저장소의 최신 코드 업데이트는 2026년 12월 12일이며, GitHub의 최신 태그 릴리스는 2026년 10월 23일의 2.0.5입니다.',
        ],
      },
      coreFeatures: {
        id: 'core-features',
        title: 'RAPR AI로 실제로 무엇을 할 수 있습니까?',
        content: [
          '기능의 핵심은 AI가 되는 것이 아니라 AI를 조율하는 것입니다:',
        ],
        items: [
          '**그룹 채팅과 크루.** 여러 AI가 한 대화에서 답하고 서로의 답을 읽습니다. 코드 리뷰, 조사, 출시, 토론용 크루가 준비되어 있습니다.',
          '**Bake-off.** 2~4개의 AI가 각자의 프로젝트 사본에서 같은 작업을 수행하므로 변경 사항, 테스트 결과, 시간을 비교한 뒤 병합할 수 있습니다.',
          '**아침 브리핑과 "Needs you".** 승인 대기, 미완료 세션, 작업 결과, 각 AI가 연결된 앱에서 찾은 내용을 예정 시간에 모아 보여 줍니다.',
          '**승인 요청.** AI가 연결된 앱에서 전송, 게시, 댓글, 병합, 결제, 삭제를 하기 전에 RAPR AI가 묻습니다. Claude Code와 RAPR AI를 거친 호출에 적용되며, Codex와 Gemini가 자체 설정의 앱을 호출할 때는 각자의 승인 규칙을 따릅니다.',
          '**공유 메모리, 플레이북, 파이프라인.** 한 세션에서 배운 내용을 다른 세션도 쓰고, 여러 단계 흐름이 서로 다른 AI를 연결합니다.',
          '**AI Council.** 여러 AI가 진행자와 함께 같은 질문을 토론해 하나의 답에만 의존하지 않게 합니다.',
          '**휴대전화와 편집기 접근.** Telegram, WhatsApp, Discord, Slack으로 제어하며, MCP 서버 기능으로 Claude Code, Codex, Cursor, Windsurf에서 다른 AI의 의견을 구할 수 있습니다.',
          '**커넥터와 음성.** Zapier, Composio를 포함한 모든 [MCP](https://modelcontextprotocol.io) 서버를 지원하고, 로컬 Kokoro 음성 또는 키를 추가한 ElevenLabs로 읽어 줍니다.',
          '**Computer use.** 마우스와 키보드 제어 기능이 있지만 활성화하기 전에는 꺼져 있습니다.',
        ],
      },
      install: {
        id: 'install',
        title: 'RAPR AI는 어떻게 설치합니까?',
        content: [
          '**RAPR AI는 플랫폼별 명령 하나로 설치하며 같은 명령으로 업데이트합니다.** 다운로드 페이지는 Windows와 macOS에 RAM 8 GB와 여유 공간 2 GB를 권장하고, Linux 서버는 RAM 1 GB 이상(2 GB 이상 권장)과 디스크 4 GB가 필요합니다.',
        ],
        items: [
          '**Windows 10/11(PowerShell):** [다운로드 페이지](https://raprai.com/download)의 설치 스크립트를 실행합니다. Python 3.12가 없으면 설치됩니다. 이전 .exe 설치 프로그램은 대체되었습니다.',
          '**macOS 12+(터미널):** 같은 페이지의 macOS 명령을 실행합니다. Apple Silicon과 Intel이 명시되어 있습니다.',
          '**Linux 서버(SSH):** 서버 스크립트가 Docker를 설정하고 공개 웹 주소를 출력합니다.',
          '**첫 실행:** PIN을 설정하고 선택적으로 Telegram 봇을 추가한 뒤 AI를 골라 세션을 시작합니다. 사용할 AI 명령줄 도구를 설치하면 RAPR AI가 감지합니다.',
        ],
      },
      isRaprLocal: {
        id: 'is-rapr-local',
        title: 'RAPR AI는 정말 로컬 AI 도구입니까?',
        content: [
          '**RAPR AI는 [Ollama](https://ollama.com)나 LM Studio 같은 로컬 모델을 사용할 때만 로컬·오프라인입니다.** 앱은 사용자의 기기나 서버에서 실행되지만 클라우드 AI는 보낸 프롬프트를 받습니다.',
          '프로젝트에 따르면 채팅, 설정, 암호화된 키는 기기의 데이터 폴더에 남습니다. [개인정보 처리방침](https://raprai.com/privacy)은 앱에 텔레메트리가 없고 설치 시 아무것도 전송하지 않는다고 밝힙니다. 그러나 같은 방침은 기능 사용에 대한 익명 분석도 언급하며 어떤 데이터인지 설명하지 않습니다.',
          '앱은 매시간 GitHub에서 업데이트를 확인하며 끌 수 있습니다(UPDATE_CHECK=0). 사용량 표시줄은 각 AI 서비스에 사용 한도를 조회합니다. AI 도구와 셸 명령을 실행하므로 파일에 접근하는 도구로 취급해야 합니다.',
        ],
        note: '개인정보 보호가 주된 이유라면 로컬 모델만 사용하고, 불필요한 휴대전화 채널과 업데이트 확인을 끄십시오. 채팅, bake-off, 파이프라인에 클라우드 AI를 추가하면 그 단계는 해당 제공업체로 전송됩니다.',
      },
      platformsPricing: {
        id: 'platforms-pricing',
        itemHeadings: true,
        title: 'RAPR AI 지원 플랫폼과 가격',
        columns: [
          '플랫폼 / 요금제',
          '상태',
          '예상 내용',
        ],
        rows: [
          {
            '플랫폼 / 요금제': 'Windows',
            '상태': '지원',
            '예상 내용': 'Windows 10 또는 11, PowerShell 명령 하나.',
          },
          {
            '플랫폼 / 요금제': 'macOS',
            '상태': '지원',
            '예상 내용': 'macOS 12 이상, Apple Silicon 또는 Intel.',
          },
          {
            '플랫폼 / 요금제': 'Linux 서버',
            '상태': '지원',
            '예상 내용': 'Ubuntu 또는 Debian, x86 또는 ARM, Docker로 실행.',
          },
          {
            '플랫폼 / 요금제': '가격',
            '상태': '무료(MIT)',
            '예상 내용': 'RAPR AI 요금과 계정 없음. AI 구독과 API 사용은 유료.',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'RAPR AI의 대안은 무엇입니까?',
        content: [
          '**가장 가까운 대안은 여러 코딩 에이전트를 동시에 실행하는 다른 무료 도구입니다.** 라이선스와 플랫폼은 각 저장소를 기준으로 하며, PromptQuorum은 RAPR AI와 직접 비교하지 않았습니다.',
        ],
        items: [
          '**[Orca](https://github.com/stablyai/orca)**(MIT): macOS, Windows, Linux 데스크톱 앱으로 모바일 접근을 지원하며 본인의 구독을 사용합니다. [Orca 리뷰](/ko/power-local-llm/orca-review)를 참고하십시오.',
          '**[Paseo](https://github.com/getpaseo/paseo)**(Apache-2.0): 데스크톱, 웹, 모바일, 명령줄에서 에이전트를 관리하는 로컬 데몬.',
          '**[Emdash Classic](https://github.com/generalaction/emdash)**(Apache-2.0): 별도의 Git worktree에서 에이전트를 실행하는 macOS, Windows, Linux 데스크톱 앱.',
          '**[Goose](/ko/power-local-llm/goose-review):** 조율 도구 대신 에이전트 하나를 원할 때의 오픈소스 에이전트이며 RAPR AI로도 구동할 수 있습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'RAPR AI가 적합한 사용자',
        items: [
          '**AI를 둘 이상 유료로 쓰는 경우.** Claude Code, Codex, Cursor 등이 채팅, 메모리, 승인 대기열을 공유합니다.',
          '**결과를 비교하려는 경우.** Bake-off는 병합 전에 AI마다 별도의 프로젝트 사본을 제공합니다.',
          '**휴대전화로 승인하려는 경우.** Telegram과 WhatsApp으로 자리를 비워도 답할 수 있습니다.',
          '**직접 호스팅하려는 경우.** Linux 서버에 설치하면 노트북이 꺼져도 실행됩니다.',
          '**이미 Ollama를 쓰는 경우.** 쉬운 작업은 로컬 모델이, 어려운 작업은 클라우드 AI가 맡습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'RAPR AI가 적합하지 않은 사용자',
        items: [
          '**오프라인 채팅 앱만 원하는 경우.** 더 단순한 로컬 클라이언트로 충분합니다. RAPR AI는 에이전트와 연결 앱 조율이 중심입니다.',
          '**명령줄 도구를 설치할 수 없는 경우.** 대부분의 AI는 자체 CLI로 실행되며 설치와 로그인이 필요합니다.',
          '**오랜 실적이 필요한 경우.** 공개 저장소는 2026년 10월부터이며 독립적인 장기 신뢰성 데이터가 없습니다.',
          '**셸 명령을 실행하는 앱을 허용할 수 없는 경우.** AI 에이전트는 파일을 읽고 바꿀 수 있으므로 중요한 작업 전에 승인 설정을 확인하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'RAPR AI는 무료입니까?',
            a: '예. MIT 라이선스의 무료 오픈소스이며 RAPR AI 계정이 필요 없습니다. 연결한 AI 구독료나 API 사용료는 별도입니다.',
          },
          {
            q: 'RAPR AI는 오프라인에서 작동합니까?',
            a: 'Ollama나 LM Studio 같은 로컬 모델을 쓸 때만 가능합니다. Claude, Codex, Gemini 도구, Cursor, Groq, OpenRouter는 인터넷이 필요하며 프롬프트를 받습니다.',
          },
          {
            q: 'RAPR AI는 Mac이나 Linux에서 사용할 수 있습니까?',
            a: '예. 저장소와 웹사이트는 Windows 10·11 외에 macOS 12 이상과 Linux 서버(Ubuntu 또는 Debian, x86 또는 ARM)를 명시합니다.',
          },
          {
            q: 'RAPR AI의 AI Council 기능은 무엇입니까?',
            a: '여러 AI가 진행자와 함께 같은 질문을 논의해, 한 모델에 의존하지 않고 답을 견주어 볼 수 있습니다.',
          },
          {
            q: 'RAPR AI는 데이터나 API 키를 클라우드에 저장합니까?',
            a: '프로젝트에 따르면 채팅, 설정, 암호화된 키는 사용자의 컴퓨터나 서버에 남습니다. 프롬프트는 여전히 사용하는 클라우드 AI로 전송됩니다. PromptQuorum은 이 주장을 감사하지 않았습니다. 법률 자문이 아닙니다.',
          },
          {
            q: 'RAPR AI의 "computer use" 또는 데스크톱 자동화란 무엇입니까?',
            a: 'AI가 데스크톱의 마우스, 키보드, 창을 조작할 수 있는 기능입니다. 활성화하기 전에는 꺼져 있습니다.',
          },
          {
            q: 'MCP란 무엇이며 RAPR AI의 MCP 커넥터는 무엇을 합니까?',
            a: '[Model Context Protocol(MCP)](https://modelcontextprotocol.io)은 AI를 도구에 연결하는 표준입니다. RAPR AI는 모든 MCP 서버와 Zapier, Composio를 추가할 수 있고 Claude Code, Codex, Cursor 안에서 MCP 서버로도 동작합니다.',
          },
          {
            q: 'RAPR AI가 Ollama, Claude, Cursor를 대체할 수 있습니까?',
            a: '아니요. 이들을 조율합니다. 사용할 도구, 로그인 또는 로컬 모델은 여전히 필요합니다.',
          },
          {
            q: 'RAPR AI는 음성 응답을 지원합니까?',
            a: '예. 로컬 Kokoro 음성으로 읽어 주며 키를 추가하면 ElevenLabs도 사용합니다. 실시간 음성 대화에는 OpenAI 또는 Gemini API 키가 필요합니다.',
          },
          {
            q: 'RAPR AI는 쓸 만합니까?',
            a: '여러 AI를 쓰면서 채팅, 비교, 승인을 한곳에 모으고 싶다면 시험해 볼 만합니다. 로컬 채팅 모델 하나라면 더 단순한 앱으로 충분합니다.',
          },
          {
            q: 'RAPR AI의 좋은 대안은 무엇입니까?',
            a: 'Orca, Paseo, Emdash Classic도 코딩 에이전트를 나란히 실행합니다. 조율 도구 대신 오픈소스 에이전트 하나를 원하면 Goose가 선택지입니다.',
          },
          {
            q: '웹사이트 약관은 오픈소스 라이선스와 일치합니까?',
            a: '완전히 일치하지는 않습니다. 저장소는 MIT 라이선스이지만 raprai.com의 서비스 약관(2026년 3월 21일 갱신)은 여전히 재배포와 파생 저작물을 제한합니다. 중요하다면 개발자에게 문의하십시오.',
          },
          {
            q: 'Claude Code나 Codex를 직접 쓰는 것과 무엇이 다릅니까?',
            a: '단일 에이전트는 자신의 모델과 연결만 사용합니다. RAPR AI는 여러 에이전트를 그룹 채팅, bake-off, 공유 메모리, 단일 승인 창구와 함께 한데 모읍니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'AI 도구를 이미 둘 이상 사용하며 승인, 비교, 휴대전화 접근을 갖춘 하나의 작업 공간을 원한다면 Windows, macOS 또는 자체 Linux 서버에서 검토할 만합니다. MIT 라이선스의 무료 앱이지만 로컬 모델을 쓸 때만 오프라인이며, PromptQuorum이 테스트하지 않은 신생 프로젝트입니다. 중요하지 않은 폴더부터 시작하고 승인 설정을 먼저 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[RAPR AI 공식 웹사이트](https://raprai.com): 제품 설명과 버전.',
          '[RAPR AI 다운로드 페이지](https://raprai.com/download): 플랫폼, 요구 사양, 가격.',
          '[GitHub의 RAPR AI 저장소](https://github.com/rawalrahul/raprai): README, 가이드, 릴리스 노트, 라이선스, 최신 코드 업데이트.',
          'RAPR AI [개인정보 처리방침](https://raprai.com/privacy)과 [서비스 약관](https://raprai.com/terms): 데이터 처리와 이용 규칙.',
          '[Ollama 공식 웹사이트](https://ollama.com): 로컬 모델 서버.',
          '[Model Context Protocol](https://modelcontextprotocol.io): 커넥터의 기반이 되는 개방형 표준.',
          '[OpenRouter](https://openrouter.ai): 선택적 클라우드 라우팅 서비스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[MCP로 Ollama를 데이터베이스와 API에 연결하기: 로컬 에이전트 설정 2026](/ko/power-local-llm/local-ai-agents-with-mcp) — 로컬 에이전트를 위한 실습형 MCP 설정 가이드로, RAPR AI의 MCP 커넥터를 이해하는 데 유용한 배경 지식입니다.',
          '[2026년 로컬 AI 에이전트: 실제로 작동하는 것과 여전히 실패하는 것](/ko/power-local-llm/autonomous-local-agents-actually-work) — RAPR AI가 경쟁하고 있는 로컬 에이전트 도구의 현재 상황을 더 폭넓게 살펴본 글입니다.',
          '[Zapier를 로컬 AI 에이전트로 대체하기: 월 30달러를 절약하는 5가지 워크플로(2026)](/ko/power-local-llm/replace-zapier-with-local-ai-agents) — RAPR AI의 Zapier MCP 커넥터를 완전한 로컬 대안과 비교 검토할 때 유용합니다.',
          '[완전한 로컬 LLM 소프트웨어 디렉터리: 자신의 하드웨어에서 AI를 실행하는 ' + TOTAL_TOOL_COUNT + '개의 도구(2026)](/ko/directory) — 다른 로컬 및 하이브리드 AI 도구들 사이에서 RAPR AI가 어디에 위치하는지 확인할 수 있습니다.',
        ],
      },
    },
  },
}
