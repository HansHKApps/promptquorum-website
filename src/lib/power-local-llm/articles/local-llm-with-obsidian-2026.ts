// Power Local LLM — Obsidian + Local LLM: 5 Plugins That Turn Your Vault Into a Second Brain
// Slug: local-llm-with-obsidian-2026
// All 9 languages (en/de/fr/ja/zh/es/pt/ar/ko) have full content.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama: 5 Local LLM Plugins for Your Vault (2026)',
    seoTitle: 'Best Local LLM for Obsidian: 5 Plugins Compared 2026',
    intro:
      'A good local LLM setup for Obsidian starts with Ollama, a small chat model such as Llama 3.2 3B or Phi-4 Mini, and two plugins: Smart Connections for finding related notes and Copilot for Obsidian for chat. This guide compares five plugins — Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, and BMO Chatbot — on vault search, chat and text actions, customisation, mobile behaviour, and how actively each one is still maintained, with configuration steps and model picks. Two of the five (Text Generator and BMO Chatbot) have had no update for more than three months, so check them before relying on them.',
    metaDescription:
      'Best local LLM for Obsidian in 2026: Llama 3.2 3B and Phi-4 Mini via Ollama, paired with Smart Connections, Copilot, and Text Generator — tested and compared.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-en.webp',
    twitterDescription:
      'Best Obsidian plugins for local LLM with Ollama in 2026: Smart Connections (semantic vault search) + Copilot for Obsidian (chat). All 5 plugins tested. Mobile sync caveats.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB unified memory)',
      'PC with RTX 3060 12 GB or RTX 4060 8 GB',
      'PC with 16 GB RAM (CPU-only fallback)',
    ],
    audience:
      'Obsidian power users, knowledge workers, researchers, and writers running 1,000–20,000-note vaults who want AI features without sending notes to a cloud service.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Obsidian local LLM plugin',
    targetKeywords: [
      'obsidian local llm',
      'obsidian ollama plugin',
      'smart connections obsidian local',
      'copilot for obsidian local',
      'obsidian second brain ai',
      'obsidian plugin private llm',
    ],
    leadAnswerBlock:
      '**For most Obsidian users, install Smart Connections for related notes and Copilot for Obsidian for chat, and point Copilot at a local Ollama server.** Smart Connections builds its index with a built-in local embedding model, so it needs no Ollama setup and no API key. Copilot 4 connects to Ollama under Settings → Copilot → BYOK at `http://localhost:11434/v1`; its desktop agent chat can search your vault with file tools, and search by meaning needs the separate local Miyo app. Add Text Generator if you want template-driven generation, but note that it has had no update since 6 August 2026. The Smart Connections index lives in `.smart-env/`, a hidden folder that Obsidian Sync does not sync, so plan for each device to build its own index.',
    quickAnswerTop: {
      en: {
        question: 'What is the best Obsidian plugin combo for local LLMs in 2026?',
        answer:
          'Smart Connections plus Copilot for Obsidian is the recommended combination. Smart Connections shows related notes and offers a semantic lookup using its built-in local embedding model. Copilot provides the chat, connected to Ollama as your own provider: the desktop agent chat can search vault files with tools, and search by meaning is added by the local Miyo app. Text Generator adds template workflows and Local GPT adds actions on selected text. BMO Chatbot still installs but has not been updated since 2024. Llama 3.2 3B or Phi-4 Mini are reasonable small models for chat and summaries; for agent-style chat that calls tools, try a newer tool-capable model such as Qwen3.5 4B.',
        bullets: [
          'Smart Connections — related notes and semantic lookup with a built-in local embedding model.',
          'Copilot for Obsidian — chat and agents; connect Ollama as your own provider.',
          'Text Generator — templates for repeatable tasks. No update since 6 August 2026.',
          'Local GPT — actions on selected text, with context from linked notes and PDFs.',
          'BMO Chatbot — simple chat about the current note. No update since 2024.',
          'Ollama models: Llama 3.2 3B or Phi-4 Mini (light chat), Qwen3.5 4B (tool use), nomic-embed-text or bge-m3 (embeddings).',
          'Mobile: .smart-env/ is not copied by Obsidian Sync, so each device indexes the vault itself.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Which Plugin Combo Should You Install?', anchor: '#which-plugins' },
      { label: 'Plugin Comparison Table', anchor: '#comparison-table' },
      { label: 'Smart Connections: Semantic Vault Search', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: Chat with Vault Context', anchor: '#copilot' },
      { label: 'Text Generator: Template-Driven Generation', anchor: '#text-generator' },
      { label: 'Local GPT: Actions on Selected Text', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: Lightweight Chat', anchor: '#bmo-chatbot' },
      { label: 'The Recommended Combo: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'Sample Workflows: Daily Notes, MOCs, Writing Assistance', anchor: '#workflows' },
      { label: 'Mobile Sync: Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: 'Vault Scale: 1K, 5K, 10K, 20K Notes', anchor: '#vault-scale' },
      { label: 'Other Local AI Plugins for Obsidian', anchor: '#other-plugins' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Smart Connections + Copilot for Obsidian is the recommended combo for most users.** Smart Connections finds related notes with its built-in local embedding model; Copilot handles chat and can use a local model served by Ollama.',
          '**Check maintenance before you install.** BMO Chatbot has been inactive since 12 September 2024 and its developer says they are too busy to update it. Text Generator has been quiet since 6 August 2026. Smart Connections, Copilot, and Local GPT had releases or commits between October and December 2026.',
          '**Copilot 4 changed how local setup works.** You add Ollama under Settings → Copilot → BYOK with `http://localhost:11434/v1`. The old in-plugin vault index is gone; search by meaning now runs through the separate Miyo app.',
          '**The Smart Connections index does not travel with Obsidian Sync.** It is stored in `.smart-env/`, and Obsidian Sync skips folders that start with a dot, so each device builds its own index.',
          '**Text Generator and Local GPT cover text work.** Text Generator runs Markdown templates; Local GPT runs actions on selected text from a context menu or command palette.',
          '**Vault scale (nomic-embed-text through Ollama, measured with the earlier Copilot vault search):** 1K notes index in ~2 min, 5K in ~10 min, 10K in ~25 min, 20K in ~75 min on Mac M3 Pro. Smart Connections times will differ.',
          '**Models:** Llama 3.2 3B or Phi-4 Mini for light chat, a tool-capable model such as Qwen3.5 4B for agent chat, and nomic-embed-text (768 dim) or bge-m3 (for non-English notes) where a plugin asks for an Ollama embedding model.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Plugins covered:** Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot.',
          '**LLM backend:** Ollama or LM Studio, both of which offer an OpenAI-compatible endpoint on your own computer.',
          '**Default endpoints:** Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`.',
          '**Chat models:** Llama 3.2 3B (about 2 GB download), Phi-4 Mini (about 2.5 GB), Qwen3.5 4B (about 3.3 GB); Qwen3.5 2B on 8 GB RAM.',
          '**Embedding models:** built in for Smart Connections; nomic-embed-text, mxbai-embed-large, or bge-m3 for plugins that call Ollama.',
          '**Last updates:** Copilot 4.1.2 (9 December 2026), Smart Connections (30 November 2026), Local GPT 4.3.13 (26 October 2026), Text Generator (6 August 2026), BMO Chatbot (12 September 2024).',
          '**Mobile:** Smart Connections and Copilot Quick Chat run on Obsidian Mobile; Copilot agent chat is desktop only. Reaching Ollama from a phone needs your home network or a mesh VPN.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: 'Which Plugin Combo Should You Install?',
        content:
          '**For most Obsidian users: install Smart Connections (related notes and semantic lookup) and Copilot for Obsidian (chat).** Add Text Generator if you want template-driven generation, or Local GPT if you mainly rewrite and summarise selected text.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Install Smart Connections and Copilot for Obsidian, connect Copilot to Ollama at localhost:11434, and you can find related notes and chat about them with a model running on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'Think of Obsidian + AI as two jobs: finding related notes ("which other notes touch this idea?") and chatting about notes ("what did I write about this last quarter?"). Smart Connections does the first with its own small local model; Copilot does the second with the model you give it. With Ollama as that model, your prompts are processed on your own machine. Add Text Generator or Local GPT only if you need templates or quick text actions.',
          },
        ],
        decisionBlock: {
          title: 'Decision: Which Obsidian Plugins?',
          localIf: [
            'You want related notes and search by meaning → Smart Connections',
            'You want a chat sidebar that can work with your notes → Copilot for Obsidian',
            'You want template-driven generation (daily notes, meeting summaries) → Text Generator',
            'You want to rewrite or summarise selected text → Local GPT',
            'You already use BMO Chatbot → keep in mind it is no longer updated; Copilot Quick Chat covers the same job',
          ],
          cloudIf: [
            'You need the answer quality of a large cloud model → a cloud provider (small local models are weaker)',
            'Your computer cannot run a local model → a hosted model, after checking where your notes are sent',
            'You want AI on your phone away from home without any server of your own → a cloud provider',
          ],
          quick: [
            'Recommended combo: Smart Connections + Copilot for Obsidian',
            'Add for templates: Text Generator',
            'Add for selected-text actions: Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Install the two plugins one at a time. Let Smart Connections finish its first index before you set up Copilot, so indexing and model loading do not compete for your computer at the same moment.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Plugin Comparison Table',
        content:
          '**The five plugins differ in vault search, what they generate, mobile behaviour, and maintenance.** Smart Connections and Copilot solve different problems and complement each other.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Among these five, Smart Connections is the one that builds its own embedding index of the whole vault; the others work with the text you give them, linked notes, file search, or an external index.',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connections finds related notes across the vault but has no chat in the free core. Copilot provides the chat. Text Generator, Local GPT, and BMO Chatbot work mainly on the current note or a selection, although Local GPT can also pull in linked notes and PDFs.',
          },
        ],
        columns: ['Plugin', 'Vault search', 'Generation', 'Mobile sync', 'Best for'],
        rows: [
          {
            Plugin: 'Smart Connections',
            'Vault search': 'Yes (own local index)',
            Generation: 'No (search only)',
            'Mobile sync': 'Works on mobile; index per device',
            'Best for': 'Related notes',
          },
          {
            Plugin: 'Copilot for Obsidian',
            'Vault search': 'File search; by meaning via Miyo',
            Generation: 'Yes (chat, agents, Quick Ask)',
            'Mobile sync': 'Quick Chat only; agents desktop',
            'Best for': 'Chat with notes',
          },
          {
            Plugin: 'Text Generator',
            'Vault search': 'No',
            Generation: 'Yes (templates); no update since Aug 2026',
            'Mobile sync': 'Templates sync; needs model access',
            'Best for': 'Repeatable templates',
          },
          {
            Plugin: 'Local GPT',
            'Vault search': 'Linked notes and PDFs (RAG)',
            Generation: 'Yes (actions on selections)',
            'Mobile sync': 'Needs AI Providers and model access',
            'Best for': 'Quick text actions',
          },
          {
            Plugin: 'BMO Chatbot',
            'Vault search': 'No',
            Generation: 'Yes (chat); no update since 2024',
            'Mobile sync': 'Needs model access',
            'Best for': 'Existing BMO users',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-en.webp',
        imageCaption: 'Comparison of five Obsidian AI plugins: Smart Connections indexes the whole vault, Copilot for Obsidian adds chat and agents, Text Generator runs templates, Local GPT runs actions on selections, and BMO Chatbot offers simple chat.',
        callouts: [
          {
            type: 'tip',
            text: 'On mobile, Smart Connections can work with its built-in model, but chat needs the phone to reach a model. Options: (1) run Ollama on a home computer with a fixed LAN address and enter that IP in the plugin instead of localhost, (2) use Tailscale or another mesh VPN to reach it from outside, (3) accept that local chat only works on the home Wi-Fi.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: Semantic Vault Search',
        content:
          '**Smart Connections builds an embedding index of your vault and lists the notes related to the one you are writing.** Version 4 ships with a local embedding model, so it works after installation without Ollama or an API key. The core plugin is source-available; extra features are sold as Pro plugins.',
        items: [
          '**What it does:** shows a Connections view with notes that are semantically related to the current note, plus a Lookup view for searching the vault by meaning.',
          '**Install:** Settings → Community plugins → Browse → "Smart Connections" → Install + Enable. Author: Brian Petro.',
          '**Model setup:** none needed for the default local model. You can change the embedding model in the Smart Environment settings; using Ollama as the embedding provider is listed as a Pro feature.',
          '**First-run indexing:** measured with the earlier Copilot vault search (nomic-embed-text through Ollama, Mac M3 Pro): 1K notes ~2 min, 5K notes ~10 min, 10K notes ~25 min, 20K notes ~75 min. Smart Connections will give different times. Later edits re-index only what changed.',
          '**Storage:** the index lives in `.smart-env/` inside the vault. Obsidian Sync does not sync this hidden folder, so each device builds its own.',
          '**Last update:** version 4.7.2 was released on 6 August 2026 and the project received code updates up to 30 November 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Exclude archive and export folders in the Smart Environment settings before the first index. It shortens indexing and keeps old exports out of your results.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: Chat with Vault Context',
        content:
          '**Copilot for Obsidian provides the chat that the free Smart Connections core lacks.** Version 4 is built around agents (OpenCode, Claude Code, Codex) on desktop, with a simpler Quick Chat that also works on mobile. With OpenCode or Quick Chat and an Ollama model, no paid plan is required.',
        items: [
          '**What it does:** agent chat that reads and edits notes with your permission, Quick Chat, Quick Ask on selected text, and saved commands.',
          '**Install:** Settings → Community plugins → Browse → "Copilot" by Logan Yang → Install + Enable. Current version: 4.1.2 (9 December 2026).',
          '**Configure for Ollama:** Settings → Copilot → BYOK → Add a provider → "Ollama" → `http://localhost:11434/v1`. For agent chat, open Settings → Copilot → Basic → Agents and download OpenCode. LM Studio works the same way with `http://localhost:1234/v1`.',
          '**Searching your vault:** agents find words and file names without an index. Search by meaning uses Miyo, a separate local app that Copilot connects to. The free Quick Chat does not search the vault on its own; it answers from the context you attach.',
          '**Stay local:** Claude Code, Codex, and Copilot-hosted models send your prompts to cloud services. Pick your Ollama model in the model picker if notes should stay on your computer.',
          '**Best for:** users who want one place to chat, draft, and work across notes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Upgrading from Copilot 3? The old vault QA mode and its embedding settings are gone, and Copilot removes its old index files. Back up your vault first, then connect Miyo if you want search by meaning.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: Template-Driven Generation',
        content:
          '**Text Generator is built for repeatable tasks: daily-note expansions, meeting-note summaries, MOC drafts, and custom output formats.** Templates are Markdown files with variables, so one template can be run on any note. **No update since 6 August 2026 (latest stable release 27 April 2026): check that it still works with your Obsidian version before relying on it.**',
        items: [
          '**What it does:** runs a custom prompt template against the current note (or selection) using your local LLM. Templates can use frontmatter variables, the note title and the current selection.',
          '**Install:** Settings → Community plugins → Browse → "Text Generator" → Install + Enable. Author: nhaouari.',
          '**Configure for Ollama:** in Text Generator settings, choose an Ollama or custom OpenAI-compatible provider, set the endpoint to your Ollama address, and enter the model name, for example `llama3.2:3b`.',
          '**Templates:** stored as Markdown files in a configured folder (e.g., `Templates/`). A template is just a prompt with `{{title}}`, `{{selection}}`, `{{content}}` placeholders.',
          '**Hotkey workflows:** assign a hotkey to a specific template (Cmd/Ctrl+T → "Generate from template" → select template). One keystroke runs your template on the current note.',
          '**Best for:** workflows you do dozens of times — daily journal prompts, weekly review questions, meeting-note summaries, paper-reading notes.',
        ],
        promptExamples: [
          {
            label: 'Text Generator template: daily-note summariser',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Text Generator template: MOC (Map of Content) generator',
            text: '---\nname: MOC draft\n---\nGenerate a Map of Content from the list of note links and one-line summaries below. Group them into 3–5 thematic clusters, with a one-sentence description per cluster and the note links inside each cluster.\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'You can combine Text Generator templates with Obsidian QuickAdd to build a "daily review" sequence: one command opens today\'s daily note, runs the daily-summary template and inserts the result. Templater can handle date calculations.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT: Actions on Selected Text',
        content:
          '**Local GPT runs AI actions on the text you select, from a context menu or an Action Palette, rather than in a chat sidebar.** It is free under the MIT license and can add context from linked notes, backlinks, and PDFs. It gets its models from the separate AI Providers plugin, which supports Ollama and also OpenAI-compatible services, so a cloud provider is possible if you configure one.',
        items: [
          '**What it does:** continue writing, summarise, fix spelling and grammar, find action items, or run your own prompts on selected text.',
          '**Install:** Settings → Community plugins → Browse → "Local GPT" and also "AI Providers". Author: pfrankov.',
          '**Configure for Ollama:** Settings → AI Providers → add an Ollama provider at `http://localhost:11434`, then pick it in Local GPT.',
          '**Context:** linked notes, backlinks, and PDF files can be included. The developer suggests nomic-embed-text for English and bge-m3 for other languages.',
          '**Last update:** version 4.3.13 (26 October 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'To keep note text on your own computer, configure only local providers in AI Providers and check which model each saved action uses. Local GPT does not block cloud providers for you.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: Lightweight Chat',
        content:
          '**Warning: BMO Chatbot has had no update since 12 September 2024 and is likely unmaintained.** The latest release, 2.3.3, dates from 25 July 2024, and the developer writes that they are too busy to update the project. It is a simple chat sidebar for the current note; for a new setup, choose an actively updated plugin.',
        items: [
          '**What it does:** chat sidebar that can use the current note as context, with profiles and saved prompts.',
          '**Install:** Settings → Community plugins → Browse → "BMO Chatbot" → Install + Enable. Author: longy2k.',
          '**Configure for Ollama:** enter your Ollama REST API URL in the plugin settings and pick a model. It also supports cloud providers if you add API keys.',
          '**Risks:** no fixes for new Obsidian releases or new model interfaces can be expected.',
          '**Alternative:** Copilot Quick Chat for chat about an attached note, or Local GPT for actions on selections.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If BMO Chatbot works for you today, keep a note of your prompts and profiles so you can move them to another plugin when something breaks.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: 'The Recommended Combo: Smart Connections + Copilot',
        content:
          '**Install Smart Connections and Copilot for Obsidian, and give Copilot an Ollama model.** This covers the two jobs most users want — finding related notes and chatting with them — with models running on your own computer.',
        numberedItems: [
          '**Install Ollama:** `brew install ollama` (macOS) or download from ollama.com (Windows / Linux). Pull a chat model: `ollama pull llama3.2:3b`, or `ollama pull qwen3.5:4b` for agent chat. Optionally pull `ollama pull nomic-embed-text` for plugins that ask for an Ollama embedding model.',
          '**Start Ollama:** it usually runs as a background service after installation. Check that `curl http://localhost:11434/api/tags` returns your installed models.',
          '**Install Smart Connections** in Obsidian and let its built-in local model index the vault. No endpoint is needed.',
          '**Install Copilot for Obsidian,** add Ollama under Settings → Copilot → BYOK with `http://localhost:11434/v1`, download OpenCode under Agents, and select your Ollama model. Connect Miyo if you want search by meaning in chat.',
          '**Test:** open a note and check the Connections view, then ask Copilot about a topic you have written about and verify that the answer links to your real notes.',
          '**Optional:** add Text Generator for templates or Local GPT for actions on selections.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-en.webp',
        imageCaption: 'Setup flow for Smart Connections and Copilot for Obsidian: install Ollama and pull a model, verify it at localhost:11434, index the vault with Smart Connections, connect Copilot to the /v1 endpoint, then test chat with your notes.',
        callouts: [
          {
            type: 'tip',
            text: 'Agent chat sends long instructions and tool results to the model, so a short context window causes forgotten or ignored notes. Ollama sets the default context length according to your graphics memory; raise it with `OLLAMA_CONTEXT_LENGTH` if answers miss content, and expect more memory use.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Sample Workflows: Daily Notes, MOCs, Writing Assistance',
        content:
          '**Three kinds of work show the combo in action: summarising, structuring, and reviewing.** Smart Connections surfaces related notes, Copilot does the drafting, and Text Generator can be added for templates.',
        items: [
          '**Daily-note summary:** select the text in your daily note, open Quick Ask, and ask for three bullets on decisions, blockers, and tomorrow\'s actions. Save the prompt as a command to reuse it.',
          '**MOC (Map of Content) draft:** check the Connections view for related notes, mention them in Copilot Chat, and ask for a Map of Content with 3–5 clusters. Review and edit before saving.',
          '**Writing gaps:** ask Copilot Chat "Given my notes on [topic], which perspectives am I missing?" and check which notes it actually read.',
          '**Weekly review:** a Text Generator template or a Copilot command that summarises the past seven daily notes into progress, blockers, and themes.',
          '**Reading notes:** open the source note and ask for three question-and-answer pairs for spaced repetition.',
          '**Linking dormant notes:** the Connections view shows related notes you have not opened in months, which prompts you to link old and current work.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A useful habit is the daily Smart Connections review. Each morning, open the daily note and check the Connections view for related notes from your archive. It can bring up notes you have forgotten that touch the same theme.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'Mobile Sync: Obsidian Sync vs iCloud vs Git',
        content:
          '**On Obsidian Mobile two things matter: whether the plugin works on your phone, and whether the phone can reach a model.** The Smart Connections index is the part that sync handles least.',
        items: [
          '**Obsidian Sync (paid):** syncs notes and the `.obsidian` settings folder, but not other hidden folders. `.smart-env/` is therefore not copied, and each device builds its own index.',
          '**iCloud Drive:** may copy `.smart-env/` along with the vault. It holds many generated files that change often, so watch for sync conflicts and rebuild the index if results look wrong.',
          '**Git:** add `.smart-env/` to `.gitignore` to keep generated index files out of your history, and let each device index on its own.',
          '**Ollama from your phone:** Ollama listens on `127.0.0.1:11434` by default. Set `OLLAMA_HOST=0.0.0.0:11434` to reach it over your network and enter the computer\'s LAN IP (for example `192.168.1.20`) in the plugin. Ollama has no login, so do this only on a network you trust.',
          '**Mesh VPN:** Tailscale or a similar tool lets your phone reach the home computer from outside your Wi-Fi without exposing Ollama to the internet.',
          '**What runs on mobile:** Smart Connections states that it works on mobile devices; expect slow first indexing for large vaults. Copilot offers Quick Chat on mobile, while agent chat is desktop only.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Do not count on any sync method to move the Smart Connections index reliably. Treat `.smart-env/` as a cache that each device can rebuild.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'Vault Scale: 1K, 5K, 10K, 20K Notes',
        content:
          '**Indexing time grows with vault size, and the first index is the slow part.** The numbers below are measured on Mac M3 Pro (16 GB unified memory) with `nomic-embed-text` embeddings and Llama 3.2 3B chat, using the earlier Copilot in-plugin vault search. Smart Connections 4 and Copilot 4 work differently by default, so treat the table as a guide to scale.',
        columns: ['Vault size', 'Initial index (earlier Copilot search)', 'Re-index per change', 'Chat latency (Copilot)', 'Notes'],
        rows: [
          { 'Vault size': '1,000 notes', 'Initial index (earlier Copilot search)': '~2 min', 'Re-index per change': '<1 sec', 'Chat latency (Copilot)': '~1–2 sec first token', 'Notes': 'Comfortable on any modern hardware.' },
          { 'Vault size': '5,000 notes', 'Initial index (earlier Copilot search)': '~10 min', 'Re-index per change': '<1 sec', 'Chat latency (Copilot)': '~1–2 sec first token', 'Notes': 'Sweet spot for most knowledge workers.' },
          { 'Vault size': '10,000 notes', 'Initial index (earlier Copilot search)': '~25 min', 'Re-index per change': '~1–2 sec', 'Chat latency (Copilot)': '~2–3 sec first token', 'Notes': 'Still fully usable; consider splitting if you notice slowdowns.' },
          { 'Vault size': '20,000 notes', 'Initial index (earlier Copilot search)': '~75 min', 'Re-index per change': '~2–4 sec', 'Chat latency (Copilot)': '~3–5 sec first token', 'Notes': 'Plan for an overnight initial index. Index disk usage ~800 MB–1.2 GB (earlier Copilot search).' },
          { 'Vault size': '50,000+ notes', 'Initial index (earlier Copilot search)': '4–8 hours', 'Re-index per change': '~5–10 sec', 'Chat latency (Copilot)': '~5–10 sec first token', 'Notes': 'Edge of practical. Consider sub-vaults, or mxbai-embed-large if quality matters more than speed.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Vault size affects the first index far more than daily use, because later runs only re-embed changed notes. If your vault is large, start the first index overnight.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Other Local AI Plugins for Obsidian',
        content: '**Three further plugins come up in searches for local AI in Obsidian; PromptQuorum has not tested them.** The descriptions below come from their own listings.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper):** chat with your notes, related notes, and text actions with Ollama, LM Studio, or another OpenAI-compatible server. Version 2.6.2 (13 October 2026), MIT license.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub):** chat with Ollama, LM Studio, vLLM, or AnythingLLM, with a local embedding index and workflow automation. Version 0.25.6 (13 December 2026), MIT license.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire):** runs agent command-line tools such as OpenCode, Claude Code, or Codex inside Obsidian, desktop only. It does not serve models itself. Version 2.0.19 (12 December 2026), MIT license.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Expecting Obsidian Sync to copy the index.** `.smart-env/` is a hidden folder and is not synced. Let each device index its own copy of the vault.',
          '**Adding `.smart-env/` to a Git-synced vault.** The generated files change often and bloat the history. Add the folder to `.gitignore`.',
          '**Pointing a phone at `localhost`.** On a phone, localhost means the phone itself. Use the computer\'s LAN IP or a mesh VPN address.',
          '**Choosing a cloud model by accident.** Copilot and Local GPT can both use cloud providers. Check the model picker before you chat about private notes.',
          '**Leaving the context window too small.** If answers ignore parts of a note, raise the Ollama context length or attach fewer notes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) and [Smart Environment settings](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot), including its documentation on LLM providers and vault search.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT and AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) and [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com), its [model library](https://ollama.com/library) and [FAQ](https://docs.ollama.com/faq).',
          'Obsidian Sync — [which files are synced](https://help.obsidian.md/sync/settings).',
          'Other plugins — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper), [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub), [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the best local LLM for Obsidian?',
            a: 'There is no single best model. For chat and summaries on a 16 GB computer, Llama 3.2 3B and Phi-4 Mini are light starting points; for agent chat that has to call tools, try a newer tool-capable model such as Qwen3.5 4B. On 8 GB RAM, try Qwen3.5 2B. Smart Connections brings its own embedding model, and plugins that use Ollama for embeddings can use nomic-embed-text or bge-m3. PromptQuorum has not compared Qwen3.5 inside Obsidian, so test it on your own notes.',
          },
          {
            q: 'Which Obsidian plugin works best with Ollama?',
            a: 'For most users: Smart Connections for related notes plus Copilot for Obsidian for chat. Copilot connects to Ollama under Settings → Copilot → BYOK at `http://localhost:11434/v1`. Smart Connections works with its own local model and needs no Ollama connection. Add Text Generator for templates or Local GPT for actions on selected text.',
          },
          {
            q: 'Can plugins handle a 10,000-note vault?',
            a: 'Yes. With nomic-embed-text through Ollama on a Mac M3 Pro, the initial index measured with the earlier Copilot vault search took ~25 minutes for 10,000 notes, with ~1–2 seconds per change afterwards. At 20,000 notes plan for ~75 minutes, and at 50,000+ notes for 4–8 hours or a split into several vaults. Smart Connections will give different times.',
          },
          {
            q: 'Do these plugins sync to mobile?',
            a: 'Plugins and their settings can sync, but the Smart Connections index does not travel with Obsidian Sync because `.smart-env/` is a hidden folder. Each device builds its own index. To use an Ollama model from your phone, it has to reach your computer over the home network or a mesh VPN such as Tailscale.',
          },
          {
            q: 'Can I use multiple AI plugins together?',
            a: 'Yes. Smart Connections plus Copilot is a sensible pair because they do different jobs, and Text Generator or Local GPT can be added. Running several chat plugins at once rarely helps, so pick one for chat.',
          },
          {
            q: 'Which plugin is best for writing inside notes?',
            a: 'For selected text, use Copilot Quick Ask or Local GPT. For repeatable outputs such as "turn every meeting note into a summary", use a template in Text Generator or a saved Copilot command.',
          },
          {
            q: 'How do I prompt across my entire vault?',
            a: 'Use Copilot Chat on desktop: the agent can search your files, and with the local Miyo app it can also search by meaning. Attach or mention the most relevant notes for better answers with small models. Smart Connections helps you find those notes but does not write a combined answer in its free core.',
          },
          {
            q: 'Can I use these for daily journaling?',
            a: 'Yes. Two useful patterns: the Smart Connections view surfaces related notes when you open today\'s daily note, and a template or command at the end of the day summarises it into decisions, blockers, and action items.',
          },
          {
            q: 'Do plugins survive Obsidian updates?',
            a: 'Not always. Copilot, Smart Connections, and Local GPT were updated in late 2026. Text Generator has had no update since 6 August 2026, and BMO Chatbot none since 12 September 2024. Check a plugin\'s GitHub page for recent releases and open issues before relying on it.',
          },
          {
            q: 'Which of these plugins is used the most?',
            a: 'By Obsidian\'s plugin download statistics, Copilot has more than 4 million downloads, Smart Connections more than 1 million, and Text Generator more than 500,000. BMO Chatbot has far fewer. Downloads show reach, not quality or current maintenance.',
          },
          {
            q: 'Can I run the AI plugin on a different machine?',
            a: 'Yes. Run Ollama on a stronger home computer, set `OLLAMA_HOST=0.0.0.0:11434`, and enter that computer\'s LAN address, such as `http://192.168.1.20:11434/v1`, in the plugin. A laptop can then use larger models than it could run itself. Use this only on a trusted network, and add a mesh VPN such as Tailscale for access from outside.',
          },
          {
            q: 'Can I use a local model for vault search with the Grimoire plugin?',
            a: 'Grimoire does not run models or serve embeddings itself. It drives agent command-line tools, so a local model has to be set up in one of them, for example OpenCode with Ollama, and it should support tool calling. For search by meaning with a local model, use a plugin that builds an index, such as Smart Connections or Local LLM Hub. PromptQuorum has not tested Grimoire.',
          },
          {
            q: 'Why does my local model ignore parts of my notes?',
            a: 'The usual reason is a context window that is too small. Ollama picks a default length based on your graphics memory, which can be as low as about 4,000 tokens. Set `OLLAMA_CONTEXT_LENGTH` to a higher value and restart Ollama, or attach fewer notes. Longer context needs more memory.',
          },
          {
            q: 'Can I use LM Studio instead of Ollama with Obsidian?',
            a: 'Yes. Load a model in LM Studio, start its local server, and use `http://localhost:1234/v1` as the address in your plugin. Copilot lists LM Studio as its own provider type. If a plugin reports a CORS error, enable CORS in the LM Studio server settings.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AI Note-Taking Plugins for Obsidian and Logseq, Compared](/power-local-llm/obsidian-logseq-ai-plugins) — what Smart Connections, Copilot for Obsidian, Text Generator, logseq-copilot, and BMO Chatbot are each actually built for, and what they are not.',
          '[Local LLM with Logseq and Joplin](/power-local-llm/local-llm-with-logseq-and-joplin) — adjacent open-source alternatives for readers who prefer Logseq or Joplin over Obsidian.',
          '[Local LLM Personal Knowledge Base 2026](/power-local-llm/local-llm-personal-knowledge-base) — the broader PKB architecture that Obsidian feeds into; covers RAG layer, tagging strategies, and 10K-item workflows.',
          '[Build Local RAG on Your PDFs in 30 Minutes (Ollama + AnythingLLM)](/power-local-llm/local-rag-on-your-pdfs-step-by-step) — background on embeddings and retrieval, the idea behind semantic plugins like Smart Connections.',
          '[Drafting Novels and Screenplays With Local LLMs (2026)](/power-local-llm/local-llm-screenwriting-and-novel-drafting) — Obsidian as the drafting layer for long-form writing.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms) — broader model authority for picking the chat and embedding models behind these plugins.',
          '[Local LLM Software Directory 2026](/directory) — directory listings for Ollama, Smart Connections, Copilot, and other components in this stack.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama: 5 Plugins für lokale LLMs in Ihrem Vault (2026)',
    seoTitle: 'Beste Obsidian-Plugins für lokales LLM mit Ollama 2026',
    intro:
      'Ein guter Einstieg in ein lokales LLM für Obsidian besteht aus Ollama, einem kleinen Chat-Modell wie Llama 3.2 3B oder Phi-4 Mini und zwei Plugins: Smart Connections findet verwandte Notizen, Copilot for Obsidian liefert den Chat. Dieser Leitfaden vergleicht fünf Plugins — Smart Connections, Copilot for Obsidian, Text Generator, Local GPT und BMO Chatbot — nach Vault-Suche, Chat- und Textaktionen, Anpassbarkeit, Verhalten auf dem Smartphone und Pflegezustand, mit Konfigurationsschritten und Modellempfehlungen. Zwei der fünf (Text Generator und BMO Chatbot) haben seit mehr als drei Monaten kein Update erhalten; prüfen Sie sie, bevor Sie sich darauf verlassen.',
    metaDescription:
      'Beste Obsidian-Plugins für lokales LLM mit Ollama 2026: Smart Connections, Copilot, Text Generator, Local GPT und BMO Chatbot im Test und Vergleich.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-de.webp',
    twitterDescription:
      'Beste Obsidian-Plugins für lokales LLM mit Ollama 2026: Smart Connections (semantische Vault-Suche) + Copilot for Obsidian (Chat). Alle 5 Plugins getestet. Mobile-Sync-Hinweise.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB Unified Memory)',
      'PC mit RTX 3060 12 GB oder RTX 4060 8 GB',
      'PC mit 16 GB RAM (CPU-only-Fallback)',
    ],
    audience:
      'Obsidian-Power-User, Wissensarbeiter, Forschende und Autorinnen mit Vaults von 1.000–20.000 Notizen, die KI-Funktionen wollen, ohne ihre Notizen an einen Cloud-Dienst zu senden.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Obsidian Lokales-LLM-Plugin',
    targetKeywords: [
      'obsidian lokales llm',
      'obsidian ollama plugin',
      'smart connections obsidian lokal',
      'copilot for obsidian lokal',
      'obsidian zweites gehirn ki',
      'obsidian plugin privates llm',
    ],
    leadAnswerBlock:
      '**Die meisten Obsidian-Nutzer installieren am besten Smart Connections für verwandte Notizen und Copilot for Obsidian für den Chat und verbinden Copilot mit einem lokalen Ollama-Server.** Smart Connections erstellt seinen Index mit einem eingebauten lokalen Embedding-Modell und braucht weder Ollama noch einen API-Schlüssel. Copilot 4 verbinden Sie unter Settings → Copilot → BYOK mit `http://localhost:11434/v1`; der Agenten-Chat am Desktop durchsucht den Vault mit Dateiwerkzeugen, für die Suche nach Bedeutung ist die separate lokale App Miyo nötig. Text Generator eignet sich für Vorlagen, hat aber seit dem 6. August 2026 kein Update erhalten. Der Index von Smart Connections liegt im versteckten Ordner `.smart-env/`, den Obsidian Sync nicht synchronisiert — jedes Gerät baut also seinen eigenen Index.',
    quickAnswerTop: {
      de: {
        question: 'Welche Obsidian-Plugin-Kombination ist 2026 für lokale LLMs die beste?',
        answer:
          'Empfohlen ist die Kombination aus Smart Connections und Copilot for Obsidian. Smart Connections zeigt verwandte Notizen und bietet eine semantische Suche mit eigenem lokalem Embedding-Modell. Copilot liefert den Chat, mit Ollama als eigenem Anbieter: Der Agenten-Chat am Desktop durchsucht Dateien im Vault, die Suche nach Bedeutung ergänzt die lokale App Miyo. Text Generator bringt Vorlagen, Local GPT Aktionen auf markiertem Text. BMO Chatbot lässt sich noch installieren, wurde aber seit 2024 nicht mehr aktualisiert. Für Chat und Zusammenfassungen reichen Llama 3.2 3B oder Phi-4 Mini; für Agenten-Chat mit Werkzeugaufrufen empfiehlt sich ein neueres werkzeugfähiges Modell wie Qwen3.5 4B.',
        bullets: [
          'Smart Connections — verwandte Notizen und semantische Suche mit eingebautem lokalem Embedding-Modell.',
          'Copilot for Obsidian — Chat und Agenten; Ollama als eigenen Anbieter verbinden.',
          'Text Generator — Vorlagen für wiederkehrende Aufgaben. Kein Update seit dem 6. August 2026.',
          'Local GPT — Aktionen auf markiertem Text, mit Kontext aus verlinkten Notizen und PDFs.',
          'BMO Chatbot — einfacher Chat zur aktuellen Notiz. Kein Update seit 2024.',
          'Ollama-Modelle: Llama 3.2 3B oder Phi-4 Mini (leichter Chat), Qwen3.5 4B (Werkzeuge), nomic-embed-text oder bge-m3 (Embeddings).',
          'Mobil: Obsidian Sync kopiert .smart-env/ nicht, daher indexiert jedes Gerät selbst.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Wichtige Eckdaten', anchor: '#quick-facts' },
      { label: 'Welche Plugin-Kombination sollten Sie installieren?', anchor: '#which-plugins' },
      { label: 'Plugin-Vergleichstabelle', anchor: '#comparison-table' },
      { label: 'Smart Connections: Semantische Vault-Suche', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: Chat mit Vault-Kontext', anchor: '#copilot' },
      { label: 'Text Generator: Template-getriebene Generierung', anchor: '#text-generator' },
      { label: 'Local GPT: Aktionen auf markiertem Text', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: Schlanker Chat', anchor: '#bmo-chatbot' },
      { label: 'Die empfohlene Kombination: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'Beispiel-Workflows: Daily Notes, MOCs, Schreibassistenz', anchor: '#workflows' },
      { label: 'Mobile-Sync: Obsidian Sync vs. iCloud vs. Git', anchor: '#mobile-sync' },
      { label: 'Vault-Größe: 1K, 5K, 10K, 20K Notizen', anchor: '#vault-scale' },
      { label: 'Weitere Plugins für lokale KI in Obsidian', anchor: '#other-plugins' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Literatur', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Smart Connections + Copilot for Obsidian ist für die meisten die empfohlene Kombination.** Smart Connections findet verwandte Notizen mit eigenem lokalem Embedding-Modell; Copilot übernimmt den Chat und kann ein lokales Modell über Ollama nutzen.',
          '**Prüfen Sie den Pflegezustand vor der Installation.** BMO Chatbot hat seit dem 12. September 2024 kein Update erhalten, der Entwickler schreibt, er habe dafür zu wenig Zeit. Text Generator hat seit dem 6. August 2026 kein Update erhalten. Smart Connections, Copilot und Local GPT wurden zwischen Oktober und Dezember 2026 aktualisiert.',
          '**Copilot 4 hat die lokale Einrichtung verändert.** Ollama fügen Sie unter Settings → Copilot → BYOK mit `http://localhost:11434/v1` hinzu. Der frühere Vault-Index im Plugin entfällt; die Suche nach Bedeutung läuft jetzt über die separate App Miyo.',
          '**Der Index von Smart Connections wandert nicht mit Obsidian Sync.** Er liegt in `.smart-env/`, und Obsidian Sync überspringt Ordner, die mit einem Punkt beginnen — jedes Gerät baut seinen eigenen Index.',
          '**Text Generator und Local GPT decken die Textarbeit ab.** Text Generator führt Markdown-Vorlagen aus; Local GPT führt Aktionen auf markiertem Text über Kontextmenü oder Befehlspalette aus.',
          '**Vault-Größe (nomic-embed-text über Ollama, gemessen mit der früheren Copilot-Vault-Suche):** 1.000 Notizen ~2 Min., 5.000 ~10 Min., 10.000 ~25 Min., 20.000 ~75 Min. auf einem Mac M3 Pro. Die Zeiten mit Smart Connections weichen ab.',
          '**Modelle:** Llama 3.2 3B oder Phi-4 Mini für leichten Chat, ein werkzeugfähiges Modell wie Qwen3.5 4B für Agenten-Chat, nomic-embed-text (768 Dim.) oder bge-m3 (für nicht-englische Notizen), wo ein Plugin ein Ollama-Embedding-Modell verlangt.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Wichtige Eckdaten',
        items: [
          '**Behandelte Plugins:** Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot.',
          '**LLM-Backend:** Ollama oder LM Studio — beide bieten einen OpenAI-kompatiblen Endpunkt auf dem eigenen Rechner.',
          '**Standard-Endpunkte:** Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`.',
          '**Chat-Modelle:** Llama 3.2 3B (ca. 2 GB Download), Phi-4 Mini (ca. 2,5 GB), Qwen3.5 4B (ca. 3,3 GB); Qwen3.5 2B bei 8 GB RAM.',
          '**Embedding-Modelle:** bei Smart Connections eingebaut; nomic-embed-text, mxbai-embed-large oder bge-m3 für Plugins, die Ollama aufrufen.',
          '**Letzte Updates:** Copilot 4.1.2 (9. Dezember 2026), Smart Connections (30. November 2026), Local GPT 4.3.13 (26. Oktober 2026), Text Generator (6. August 2026), BMO Chatbot (12. September 2024).',
          '**Mobil:** Smart Connections und Copilot Quick Chat laufen in Obsidian Mobile; der Agenten-Chat von Copilot nur am Desktop. Ollama erreicht das Smartphone nur über das Heimnetz oder ein Mesh-VPN.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: 'Welche Plugin-Kombination sollten Sie installieren?',
        content:
          '**Für die meisten Obsidian-Nutzer: Smart Connections (verwandte Notizen und semantische Suche) plus Copilot for Obsidian (Chat) installieren.** Text Generator ergänzt Vorlagen, Local GPT hilft, wenn Sie vor allem markierten Text umschreiben und zusammenfassen.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Installieren Sie Smart Connections und Copilot for Obsidian, verbinden Sie Copilot mit Ollama unter localhost:11434, und Sie finden verwandte Notizen und chatten darüber mit einem Modell auf dem eigenen Rechner.',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian mit KI besteht aus zwei Aufgaben: verwandte Notizen finden („welche anderen Notizen berühren diese Idee?") und über Notizen chatten („was habe ich dazu letztes Quartal geschrieben?"). Die erste übernimmt Smart Connections mit einem kleinen eigenen Modell, die zweite Copilot mit dem Modell, das Sie angeben. Mit Ollama werden Ihre Eingaben auf dem eigenen Rechner verarbeitet. Text Generator oder Local GPT brauchen Sie nur für Vorlagen oder schnelle Textaktionen.',
          },
        ],
        decisionBlock: {
          title: 'Entscheidung: Welche Obsidian-Plugins?',
          localIf: [
            'Sie wollen verwandte Notizen und Suche nach Bedeutung → Smart Connections',
            'Sie wollen eine Chat-Seitenleiste, die mit Ihren Notizen arbeitet → Copilot for Obsidian',
            'Sie wollen Generierung nach Vorlagen (Tagesnotizen, Besprechungen) → Text Generator',
            'Sie wollen markierten Text umschreiben oder zusammenfassen → Local GPT',
            'Sie nutzen bereits BMO Chatbot → beachten Sie, dass es nicht mehr aktualisiert wird; Copilot Quick Chat erfüllt denselben Zweck',
          ],
          cloudIf: [
            'Sie brauchen die Antwortqualität eines großen Cloud-Modells → ein Cloud-Anbieter (kleine lokale Modelle sind schwächer)',
            'Ihr Rechner kann kein lokales Modell ausführen → ein gehostetes Modell, nachdem Sie geprüft haben, wohin Ihre Notizen gehen',
            'Sie wollen KI unterwegs auf dem Smartphone ohne eigenen Server → ein Cloud-Anbieter',
          ],
          quick: [
            'Empfohlene Kombination: Smart Connections + Copilot for Obsidian',
            'Für Vorlagen: Text Generator',
            'Für Aktionen auf markiertem Text: Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Installieren Sie die beiden Plugins nacheinander. Lassen Sie Smart Connections den ersten Index fertigstellen, bevor Sie Copilot einrichten, damit Indexierung und Modellladen nicht gleichzeitig um den Rechner konkurrieren.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Plugin-Vergleichstabelle',
        content:
          '**Die fünf Plugins unterscheiden sich bei Vault-Suche, Generierung, mobilem Verhalten und Pflege.** Smart Connections und Copilot lösen unterschiedliche Probleme und ergänzen einander.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Von diesen fünf baut Smart Connections einen eigenen Embedding-Index des gesamten Vaults; die anderen arbeiten mit dem Text, den Sie ihnen geben, mit verlinkten Notizen, Dateisuche oder einem externen Index.',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connections findet verwandte Notizen im ganzen Vault, bietet im kostenlosen Kern aber keinen Chat. Den liefert Copilot. Text Generator, Local GPT und BMO Chatbot arbeiten vor allem mit der aktuellen Notiz oder einer Auswahl, wobei Local GPT auch verlinkte Notizen und PDFs einbeziehen kann.',
          },
        ],
        columns: ['Plugin', 'Vault-Suche', 'Generierung', 'Mobile-Sync', 'Am besten geeignet für'],
        rows: [
          {
            Plugin: 'Smart Connections',
            'Vault-Suche': 'Ja (eigener lokaler Index)',
            Generierung: 'Nein (nur Suche)',
            'Mobile-Sync': 'Mobil nutzbar; Index je Gerät',
            'Am besten geeignet für': 'Verwandte Notizen',
          },
          {
            Plugin: 'Copilot for Obsidian',
            'Vault-Suche': 'Dateisuche; nach Bedeutung via Miyo',
            Generierung: 'Ja (Chat, Agenten, Quick Ask)',
            'Mobile-Sync': 'Nur Quick Chat; Agenten am Desktop',
            'Am besten geeignet für': 'Chat mit Notizen',
          },
          {
            Plugin: 'Text Generator',
            'Vault-Suche': 'Nein',
            Generierung: 'Ja (Vorlagen); kein Update seit Aug. 2026',
            'Mobile-Sync': 'Vorlagen syncen; Modellzugriff nötig',
            'Am besten geeignet für': 'Wiederholbare Vorlagen',
          },
          {
            Plugin: 'Local GPT',
            'Vault-Suche': 'Verlinkte Notizen, PDFs (RAG)',
            Generierung: 'Ja (Aktionen auf Auswahl)',
            'Mobile-Sync': 'Braucht AI Providers und Modell',
            'Am besten geeignet für': 'Schnelle Textaktionen',
          },
          {
            Plugin: 'BMO Chatbot',
            'Vault-Suche': 'Nein',
            Generierung: 'Ja (Chat); kein Update seit 2024',
            'Mobile-Sync': 'Modellzugriff nötig',
            'Am besten geeignet für': 'Bestehende BMO-Nutzer',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-de.webp',
        imageCaption: 'Vergleich von fünf Obsidian-KI-Plugins: Smart Connections indexiert den ganzen Vault, Copilot for Obsidian ergänzt Chat und Agenten, Text Generator führt Vorlagen aus, Local GPT Aktionen auf Auswahlen, BMO Chatbot bietet einfachen Chat.',
        callouts: [
          {
            type: 'tip',
            text: 'Mobil kann Smart Connections mit dem integrierten Modell arbeiten, der Chat braucht aber einen erreichbaren Modellserver. Möglichkeiten: (1) Ollama auf einem Heimrechner mit fester LAN-Adresse betreiben und diese IP statt localhost im Plugin eintragen, (2) Tailscale oder ein anderes Mesh-VPN für den Zugriff von unterwegs nutzen, (3) akzeptieren, dass der lokale Chat nur im Heim-WLAN funktioniert.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: Semantische Vault-Suche',
        content:
          '**Smart Connections erstellt einen Embedding-Index Ihres Vaults und listet die Notizen auf, die zu der gerade bearbeiteten passen.** Version 4 bringt ein lokales Embedding-Modell mit und funktioniert direkt nach der Installation ohne Ollama oder API-Schlüssel. Der Kern ist quelloffen einsehbar (source-available); Zusatzfunktionen gibt es als Pro-Plugins.',
        items: [
          '**Funktion:** eine Connections-Ansicht mit semantisch verwandten Notizen und eine Lookup-Ansicht für die Suche nach Bedeutung im Vault.',
          '**Installation:** Settings → Community plugins → Browse → „Smart Connections" → Install + Enable. Autor: Brian Petro.',
          '**Modell:** Für das lokale Standardmodell ist nichts einzurichten. Das Embedding-Modell ändern Sie in den Smart-Environment-Einstellungen; Ollama als Embedding-Anbieter ist als Pro-Funktion aufgeführt.',
          '**Erster Index:** gemessen mit der früheren Copilot-Vault-Suche (nomic-embed-text über Ollama, Mac M3 Pro): 1.000 Notizen ~2 Min., 5.000 ~10 Min., 10.000 ~25 Min., 20.000 ~75 Min. Mit Smart Connections weichen die Zeiten ab. Spätere Änderungen indexieren nur das Geänderte.',
          '**Speicherort:** Der Index liegt in `.smart-env/` im Vault. Obsidian Sync synchronisiert diesen versteckten Ordner nicht, jedes Gerät baut seinen eigenen.',
          '**Letztes Update:** Version 4.7.2 erschien am 6. August 2026; Code-Updates gab es bis zum 30. November 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Schließen Sie Archiv- und Exportordner vor dem ersten Index in den Smart-Environment-Einstellungen aus. Das verkürzt die Indexierung und hält alte Exporte aus den Ergebnissen.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: Chat mit Vault-Kontext',
        content:
          '**Copilot for Obsidian liefert den Chat, der dem kostenlosen Kern von Smart Connections fehlt.** Version 4 dreht sich am Desktop um Agenten (OpenCode, Claude Code, Codex), dazu kommt der einfachere Quick Chat, der auch mobil läuft. Mit OpenCode oder Quick Chat und einem Ollama-Modell ist kein Bezahltarif nötig.',
        items: [
          '**Funktion:** Agenten-Chat, der mit Ihrer Erlaubnis Notizen liest und bearbeitet, Quick Chat, Quick Ask auf markiertem Text und gespeicherte Befehle.',
          '**Installation:** Settings → Community plugins → Browse → „Copilot" von Logan Yang → Install + Enable. Aktuelle Version: 4.1.2 (9. Dezember 2026).',
          '**Ollama einrichten:** Settings → Copilot → BYOK → Add a provider → „Ollama" → `http://localhost:11434/v1`. Für den Agenten-Chat unter Settings → Copilot → Basic → Agents OpenCode herunterladen. LM Studio funktioniert ebenso mit `http://localhost:1234/v1`.',
          '**Vault durchsuchen:** Agenten finden Wörter und Dateinamen ohne Index. Die Suche nach Bedeutung nutzt Miyo, eine separate lokale App. Der kostenlose Quick Chat durchsucht den Vault nicht selbst, sondern antwortet aus dem angehängten Kontext.',
          '**Lokal bleiben:** Claude Code, Codex und von Copilot gehostete Modelle senden Eingaben an Cloud-Dienste. Wählen Sie in der Modellauswahl Ihr Ollama-Modell, wenn Notizen auf dem Rechner bleiben sollen.',
          '**Geeignet für:** alle, die an einem Ort chatten, schreiben und notizübergreifend arbeiten möchten.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Upgrade von Copilot 3? Der alte Vault-QA-Modus und seine Embedding-Einstellungen sind entfallen, und Copilot entfernt seine alten Indexdateien. Sichern Sie zuerst den Vault und verbinden Sie danach Miyo, wenn Sie nach Bedeutung suchen möchten.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: Template-getriebene Generierung',
        content:
          '**Text Generator ist für wiederkehrende Aufgaben gebaut: Tagesnotizen erweitern, Besprechungen zusammenfassen, MOC-Entwürfe und eigene Ausgabeformate.** Vorlagen sind Markdown-Dateien mit Variablen und lassen sich auf jede Notiz anwenden. **Kein Update seit dem 6. August 2026 (letzte stabile Version 27. April 2026): Prüfen Sie, ob es mit Ihrer Obsidian-Version noch funktioniert, bevor Sie sich darauf verlassen.**',
        items: [
          '**Was es tut:** Führt ein eigenes Prompt-Template mit Ihrem lokalen LLM auf der aktuellen Notiz (oder Auswahl) aus. Templates können Frontmatter-Variablen, den Notiztitel und die aktuelle Auswahl nutzen.',
          '**Installation:** Einstellungen → Community-Plugins → Durchsuchen → „Text Generator" → Installieren + Aktivieren. Autor: nhaouari.',
          '**Ollama einrichten:** in den Einstellungen von Text Generator einen Ollama- oder OpenAI-kompatiblen Anbieter wählen, die Adresse Ihres Ollama-Servers als Endpunkt eintragen und den Modellnamen angeben, zum Beispiel `llama3.2:3b`.',
          '**Templates:** werden als Markdown-Dateien in einem konfigurierten Ordner gespeichert (z. B. `Templates/`). Ein Template ist nur ein Prompt mit Platzhaltern wie `{{title}}`, `{{selection}}`, `{{content}}`.',
          '**Hotkey-Workflows:** Weisen Sie einem bestimmten Template einen Hotkey zu (Cmd/Strg+T → „Aus Template generieren" → Template wählen). Ein Tastendruck führt Ihr Template auf der aktuellen Notiz aus.',
          '**Am besten geeignet für:** Workflows, die Sie dutzendfach erledigen — Tagebuch-Prompts, wöchentliche Review-Fragen, Meeting-Zusammenfassungen, Notizen aus dem Lesen wissenschaftlicher Arbeiten.',
        ],
        promptExamples: [
          {
            label: 'Text Generator Template: Daily-Note-Zusammenfasser',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Text Generator Template: MOC-Generator (Map of Content)',
            text: '---\nname: MOC-Entwurf\n---\nErstelle aus der folgenden Liste von Notizlinks und Einzeilern eine Map of Content. Bilde 3–5 thematische Cluster, je mit einem Satz Beschreibung und den Notizlinks darin.\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sie können Text-Generator-Templates mit Obsidian QuickAdd zu einer „Daily Review" verbinden: Ein Befehl öffnet die heutige Daily Note, führt das Zusammenfassungs-Template aus und fügt das Ergebnis ein. Datumsberechnungen kann Templater übernehmen.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT: Aktionen auf markiertem Text',
        content:
          '**Local GPT führt KI-Aktionen auf markiertem Text aus, über Kontextmenü oder Action Palette statt über eine Chat-Seitenleiste.** Es ist unter MIT-Lizenz kostenlos und kann Kontext aus verlinkten Notizen, Rücklinks und PDFs einbeziehen. Die Modelle kommen aus dem separaten Plugin AI Providers, das Ollama und auch OpenAI-kompatible Dienste unterstützt — ein Cloud-Anbieter ist also möglich, wenn Sie einen einrichten.',
        items: [
          '**Funktion:** weiterschreiben, zusammenfassen, Rechtschreibung und Grammatik korrigieren, Aufgaben finden oder eigene Prompts auf markiertem Text ausführen.',
          '**Installation:** Settings → Community plugins → Browse → „Local GPT" und zusätzlich „AI Providers". Autor: pfrankov.',
          '**Ollama einrichten:** Settings → AI Providers → Ollama-Anbieter mit `http://localhost:11434` anlegen und in Local GPT auswählen.',
          '**Kontext:** verlinkte Notizen, Rücklinks und PDF-Dateien. Der Entwickler empfiehlt nomic-embed-text für Englisch und bge-m3 für andere Sprachen.',
          '**Letztes Update:** Version 4.3.13 (26. Oktober 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sollen Notiztexte auf dem Rechner bleiben, richten Sie in AI Providers nur lokale Anbieter ein und prüfen Sie, welches Modell jede gespeicherte Aktion nutzt. Local GPT sperrt Cloud-Anbieter nicht für Sie.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: Schlanker Chat',
        content:
          '**Warnung: BMO Chatbot hat seit dem 12. September 2024 kein Update erhalten und wird wahrscheinlich nicht mehr gepflegt.** Die neueste Version 2.3.3 stammt vom 25. Juli 2024, und der Entwickler schreibt, er habe zu wenig Zeit für das Projekt. Es ist eine einfache Chat-Seitenleiste zur aktuellen Notiz; für eine neue Einrichtung wählen Sie ein aktiv gepflegtes Plugin.',
        items: [
          '**Funktion:** Chat-Seitenleiste, die die aktuelle Notiz als Kontext nutzen kann, mit Profilen und gespeicherten Prompts.',
          '**Installation:** Settings → Community plugins → Browse → „BMO Chatbot" → Install + Enable. Autor: longy2k.',
          '**Ollama einrichten:** die Ollama-REST-API-Adresse in den Plugin-Einstellungen eintragen und ein Modell wählen. Mit API-Schlüsseln sind auch Cloud-Anbieter möglich.',
          '**Risiken:** Anpassungen an neue Obsidian-Versionen oder neue Modell-Schnittstellen sind nicht zu erwarten.',
          '**Alternative:** Copilot Quick Chat für Chat über eine angehängte Notiz oder Local GPT für Aktionen auf Auswahlen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn BMO Chatbot bei Ihnen heute funktioniert, sichern Sie Ihre Prompts und Profile, damit Sie sie bei Problemen in ein anderes Plugin übernehmen können.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: 'Die empfohlene Kombination: Smart Connections + Copilot',
        content:
          '**Installieren Sie Smart Connections und Copilot for Obsidian und geben Sie Copilot ein Ollama-Modell.** Damit sind die zwei häufigsten Aufgaben abgedeckt — verwandte Notizen finden und darüber chatten — mit Modellen auf dem eigenen Rechner.',
        numberedItems: [
          '**Ollama installieren:** `brew install ollama` (macOS) oder Download von ollama.com (Windows / Linux). Chat-Modell laden: `ollama pull llama3.2:3b`, für Agenten-Chat `ollama pull qwen3.5:4b`. Optional `ollama pull nomic-embed-text` für Plugins, die ein Ollama-Embedding-Modell verlangen.',
          '**Ollama starten:** Es läuft nach der Installation meist als Hintergrunddienst. Prüfen Sie, ob `curl http://localhost:11434/api/tags` Ihre Modelle zurückgibt.',
          '**Smart Connections installieren** und den Vault vom eingebauten lokalen Modell indexieren lassen. Ein Endpunkt ist nicht nötig.',
          '**Copilot for Obsidian installieren,** Ollama unter Settings → Copilot → BYOK mit `http://localhost:11434/v1` hinzufügen, unter Agents OpenCode herunterladen und Ihr Ollama-Modell wählen. Für die Suche nach Bedeutung Miyo verbinden.',
          '**Testen:** eine Notiz öffnen und die Connections-Ansicht prüfen, dann Copilot zu einem eigenen Thema fragen und kontrollieren, ob die Antwort auf Ihre echten Notizen verlinkt.',
          '**Optional:** Text Generator für Vorlagen oder Local GPT für Aktionen auf Auswahlen ergänzen.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-de.webp',
        imageCaption: 'Einrichtung von Smart Connections und Copilot for Obsidian: Ollama installieren und ein Modell laden, unter localhost:11434 prüfen, den Vault mit Smart Connections indexieren, Copilot mit dem /v1-Endpunkt verbinden und den Chat mit den Notizen testen.',
        callouts: [
          {
            type: 'tip',
            text: 'Der Agenten-Chat schickt lange Anweisungen und Werkzeugergebnisse an das Modell; bei kurzem Kontextfenster werden Notizen vergessen oder ignoriert. Ollama legt die Standard-Kontextlänge nach dem Grafikspeicher fest; erhöhen Sie sie mit `OLLAMA_CONTEXT_LENGTH`, wenn Antworten Inhalte übergehen, und rechnen Sie mit mehr Speicherbedarf.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Beispiel-Workflows: Daily Notes, MOCs, Schreibassistenz',
        content:
          '**Drei Arten von Arbeit zeigen die Kombination: zusammenfassen, strukturieren und überprüfen.** Smart Connections bringt verwandte Notizen nach oben, Copilot entwirft, und Text Generator kann Vorlagen ergänzen.',
        items: [
          '**Zusammenfassung der Tagesnotiz:** Text markieren, Quick Ask öffnen und drei Punkte zu Entscheidungen, Blockern und Aufgaben für morgen verlangen. Den Prompt als Befehl speichern.',
          '**MOC-Entwurf (Map of Content):** in der Connections-Ansicht verwandte Notizen prüfen, sie im Copilot-Chat erwähnen und eine Map of Content mit 3–5 Clustern verlangen. Vor dem Speichern prüfen und bearbeiten.',
          '**Lücken im Text:** im Copilot-Chat fragen „Welche Perspektiven fehlen mir bei meinen Notizen zu [Thema]?" und prüfen, welche Notizen tatsächlich gelesen wurden.',
          '**Wochenrückblick:** eine Text-Generator-Vorlage oder ein Copilot-Befehl fasst die letzten sieben Tagesnotizen zu Fortschritt, Blockern und Themen zusammen.',
          '**Lesenotizen:** die Quellnotiz öffnen und drei Frage-Antwort-Paare zur Wiederholung verlangen.',
          '**Ruhende Notizen verknüpfen:** Die Connections-Ansicht zeigt verwandte Notizen, die Sie monatelang nicht geöffnet haben, und regt an, Altes mit Aktuellem zu verbinden.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Eine nützliche Gewohnheit ist der tägliche Blick auf Smart Connections. Öffnen Sie morgens die Daily Note und prüfen Sie die Connections-Ansicht auf verwandte Notizen aus Ihrem Archiv. So tauchen vergessene Notizen zum selben Thema wieder auf.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'Mobile-Sync: Obsidian Sync vs. iCloud vs. Git',
        content:
          '**In Obsidian Mobile zählen zwei Dinge: ob das Plugin auf dem Smartphone läuft und ob das Smartphone ein Modell erreicht.** Der Index von Smart Connections ist der Teil, den die Synchronisation am schlechtesten behandelt.',
        items: [
          '**Obsidian Sync (kostenpflichtig):** synchronisiert Notizen und den Einstellungsordner `.obsidian`, aber keine anderen versteckten Ordner. `.smart-env/` wird also nicht kopiert, jedes Gerät baut seinen eigenen Index.',
          '**iCloud Drive:** kopiert `.smart-env/` möglicherweise mit. Darin liegen viele erzeugte Dateien, die sich oft ändern — achten Sie auf Synchronisationskonflikte und bauen Sie den Index neu, wenn Ergebnisse falsch wirken.',
          '**Git:** `.smart-env/` in `.gitignore` aufnehmen, damit erzeugte Indexdateien nicht in der Historie landen; jedes Gerät indexiert selbst.',
          '**Ollama vom Smartphone:** Ollama lauscht standardmäßig auf `127.0.0.1:11434`. Mit `OLLAMA_HOST=0.0.0.0:11434` wird es im Netzwerk erreichbar; tragen Sie die LAN-IP des Rechners (zum Beispiel `192.168.1.20`) im Plugin ein. Ollama hat keine Anmeldung, tun Sie das nur in einem vertrauenswürdigen Netz.',
          '**Mesh-VPN:** Tailscale oder ein ähnliches Werkzeug verbindet das Smartphone auch außerhalb des WLANs mit dem Heimrechner, ohne Ollama ins Internet zu stellen.',
          '**Was mobil läuft:** Smart Connections gibt an, auf Mobilgeräten zu funktionieren; bei großen Vaults dauert der erste Index. Copilot bietet mobil Quick Chat, den Agenten-Chat nur am Desktop.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Verlassen Sie sich bei keiner Sync-Methode darauf, dass der Index von Smart Connections zuverlässig mitwandert. Behandeln Sie `.smart-env/` als Cache, den jedes Gerät neu erzeugen kann.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'Vault-Größe: 1K, 5K, 10K, 20K Notizen',
        content:
          '**Die Indexierungszeit wächst mit der Vault-Größe, und der erste Index ist der langsame Teil.** Die Werte unten wurden auf einem Mac M3 Pro (16 GB Unified Memory) mit `nomic-embed-text`-Embeddings und Llama 3.2 3B im Chat gemessen, mit der früheren Vault-Suche im Copilot-Plugin. Smart Connections 4 und Copilot 4 arbeiten standardmäßig anders; lesen Sie die Tabelle als Anhaltspunkt für die Größenordnung.',
        columns: ['Vault-Größe', 'Erstindex (frühere Copilot-Suche)', 'Re-Indizierung pro Änderung', 'Chat-Latenz (Copilot)', 'Hinweise'],
        rows: [
          { 'Vault-Größe': '1.000 Notizen', 'Erstindex (frühere Copilot-Suche)': 'ca. 2 Min.', 'Re-Indizierung pro Änderung': '<1 Sek.', 'Chat-Latenz (Copilot)': 'ca. 1–2 Sek. erstes Token', 'Hinweise': 'Auf jeder modernen Hardware komfortabel.' },
          { 'Vault-Größe': '5.000 Notizen', 'Erstindex (frühere Copilot-Suche)': 'ca. 10 Min.', 'Re-Indizierung pro Änderung': '<1 Sek.', 'Chat-Latenz (Copilot)': 'ca. 1–2 Sek. erstes Token', 'Hinweise': 'Idealbereich für die meisten Wissensarbeiter.' },
          { 'Vault-Größe': '10.000 Notizen', 'Erstindex (frühere Copilot-Suche)': 'ca. 25 Min.', 'Re-Indizierung pro Änderung': 'ca. 1–2 Sek.', 'Chat-Latenz (Copilot)': 'ca. 2–3 Sek. erstes Token', 'Hinweise': 'Weiterhin voll nutzbar; bei spürbaren Verzögerungen ein Splitten erwägen.' },
          { 'Vault-Größe': '20.000 Notizen', 'Erstindex (frühere Copilot-Suche)': 'ca. 75 Min.', 'Re-Indizierung pro Änderung': 'ca. 2–4 Sek.', 'Chat-Latenz (Copilot)': 'ca. 3–5 Sek. erstes Token', 'Hinweise': 'Erstindex über Nacht einplanen. Plattenverbrauch des Index ca. 800 MB–1,2 GB (frühere Copilot-Suche).' },
          { 'Vault-Größe': '50.000+ Notizen', 'Erstindex (frühere Copilot-Suche)': '4–8 Std.', 'Re-Indizierung pro Änderung': 'ca. 5–10 Sek.', 'Chat-Latenz (Copilot)': 'ca. 5–10 Sek. erstes Token', 'Hinweise': 'Praktische Grenze. Sub-Vaults oder mxbai-embed-large erwägen, wenn Qualität vor Tempo geht.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Vault-Größe wirkt viel stärker auf den ersten Index als auf den Alltag, weil später nur geänderte Notizen neu eingebettet werden. Starten Sie den ersten Index bei großen Vaults über Nacht.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Weitere Plugins für lokale KI in Obsidian',
        content: '**Drei weitere Plugins tauchen bei der Suche nach lokaler KI in Obsidian auf; PromptQuorum hat sie nicht getestet.** Die Beschreibungen stammen aus ihren eigenen Einträgen.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper):** Chat mit den Notizen, verwandte Notizen und Textaktionen mit Ollama, LM Studio oder einem anderen OpenAI-kompatiblen Server. Version 2.6.2 (13. Oktober 2026), MIT-Lizenz.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub):** Chat mit Ollama, LM Studio, vLLM oder AnythingLLM, mit lokalem Embedding-Index und Workflow-Automatisierung. Version 0.25.6 (13. Dezember 2026), MIT-Lizenz.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire):** führt Agenten-Kommandozeilenwerkzeuge wie OpenCode, Claude Code oder Codex in Obsidian aus, nur am Desktop. Es stellt selbst keine Modelle bereit. Version 2.0.19 (12. Dezember 2026), MIT-Lizenz.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Erwarten, dass Obsidian Sync den Index kopiert.** `.smart-env/` ist ein versteckter Ordner und wird nicht synchronisiert. Lassen Sie jedes Gerät selbst indexieren.',
          '**`.smart-env/` in einen Git-Vault aufnehmen.** Die erzeugten Dateien ändern sich oft und blähen die Historie auf. Nehmen Sie den Ordner in `.gitignore` auf.',
          '**Das Smartphone auf `localhost` zeigen lassen.** Dort bedeutet localhost das Smartphone selbst. Nutzen Sie die LAN-IP des Rechners oder eine Mesh-VPN-Adresse.',
          '**Versehentlich ein Cloud-Modell wählen.** Copilot und Local GPT können beide Cloud-Anbieter nutzen. Prüfen Sie die Modellauswahl, bevor Sie über private Notizen chatten.',
          '**Das Kontextfenster zu klein lassen.** Ignorieren Antworten Teile einer Notiz, erhöhen Sie die Ollama-Kontextlänge oder hängen Sie weniger Notizen an.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) und [Smart-Environment-Einstellungen](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot), mit der Dokumentation zu LLM-Anbietern und Vault-Suche.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT und AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) und [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com), [Modellbibliothek](https://ollama.com/library) und [FAQ](https://docs.ollama.com/faq).',
          'Obsidian Sync — [welche Dateien synchronisiert werden](https://help.obsidian.md/sync/settings).',
          'Weitere Plugins — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper), [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub), [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist das beste lokale LLM für Obsidian?',
            a: 'Das eine beste Modell gibt es nicht. Für Chat und Zusammenfassungen auf einem 16-GB-Rechner sind Llama 3.2 3B und Phi-4 Mini leichte Einstiegsmodelle; für Agenten-Chat mit Werkzeugaufrufen versuchen Sie ein neueres werkzeugfähiges Modell wie Qwen3.5 4B. Bei 8 GB RAM Qwen3.5 2B. Smart Connections bringt ein eigenes Embedding-Modell mit; Plugins mit Ollama-Embeddings können nomic-embed-text oder bge-m3 nutzen. PromptQuorum hat Qwen3.5 nicht in Obsidian verglichen, testen Sie es an Ihren Notizen.',
          },
          {
            q: 'Welches Obsidian-Plugin funktioniert am besten mit Ollama?',
            a: 'Für die meisten: Smart Connections für verwandte Notizen plus Copilot for Obsidian für den Chat. Copilot verbinden Sie unter Settings → Copilot → BYOK mit `http://localhost:11434/v1`. Smart Connections arbeitet mit eigenem lokalem Modell und braucht keine Ollama-Verbindung. Text Generator für Vorlagen oder Local GPT für Aktionen auf markiertem Text ergänzen.',
          },
          {
            q: 'Bewältigen die Plugins einen Vault mit 10.000 Notizen?',
            a: 'Ja. Mit nomic-embed-text über Ollama auf einem Mac M3 Pro dauerte der erste Index mit der früheren Copilot-Vault-Suche für 10.000 Notizen ~25 Minuten, danach ~1–2 Sekunden pro Änderung. Bei 20.000 Notizen planen Sie ~75 Minuten ein, ab 50.000 Notizen 4–8 Stunden oder eine Aufteilung in mehrere Vaults. Mit Smart Connections weichen die Zeiten ab.',
          },
          {
            q: 'Synchronisieren diese Plugins auf das Smartphone?',
            a: 'Plugins und ihre Einstellungen lassen sich synchronisieren, der Index von Smart Connections wandert aber nicht mit Obsidian Sync, weil `.smart-env/` ein versteckter Ordner ist. Jedes Gerät baut seinen eigenen Index. Ein Ollama-Modell erreicht das Smartphone nur über das Heimnetz oder ein Mesh-VPN wie Tailscale.',
          },
          {
            q: 'Kann ich mehrere KI-Plugins gleichzeitig verwenden?',
            a: 'Ja. Smart Connections plus Copilot ist sinnvoll, weil sie Verschiedenes tun; Text Generator oder Local GPT lassen sich ergänzen. Mehrere Chat-Plugins gleichzeitig bringen selten etwas, wählen Sie eines für den Chat.',
          },
          {
            q: 'Welches Plugin eignet sich am besten zum Schreiben innerhalb von Notizen?',
            a: 'Für markierten Text Copilot Quick Ask oder Local GPT. Für wiederholbare Ausgaben wie „jede Besprechungsnotiz zusammenfassen" eine Vorlage in Text Generator oder einen gespeicherten Copilot-Befehl.',
          },
          {
            q: 'Wie prompte ich über meinen gesamten Vault hinweg?',
            a: 'Mit Copilot Chat am Desktop: Der Agent durchsucht Ihre Dateien, mit der lokalen App Miyo auch nach Bedeutung. Hängen Sie die wichtigsten Notizen an, damit kleine Modelle besser antworten. Smart Connections hilft, sie zu finden, schreibt im kostenlosen Kern aber keine zusammengefasste Antwort.',
          },
          {
            q: 'Kann ich diese Plugins zum täglichen Journaling nutzen?',
            a: 'Ja. Zwei nützliche Muster: Die Smart-Connections-Ansicht zeigt beim Öffnen der Tagesnotiz verwandte Notizen, und eine Vorlage oder ein Befehl am Abend fasst sie zu Entscheidungen, Blockern und Aufgaben zusammen.',
          },
          {
            q: 'Überstehen Plugins Obsidian-Updates?',
            a: 'Nicht immer. Copilot, Smart Connections und Local GPT wurden Ende 2026 aktualisiert. Text Generator hat seit dem 6. August 2026 kein Update erhalten, BMO Chatbot seit dem 12. September 2024. Prüfen Sie auf der GitHub-Seite des Plugins Releases und offene Issues, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Welches dieser Plugins wird am meisten genutzt?',
            a: 'Laut Download-Statistik der Obsidian-Plugins hat Copilot mehr als 4 Millionen Downloads, Smart Connections mehr als 1 Million und Text Generator mehr als 500.000. BMO Chatbot hat weit weniger. Downloads zeigen Verbreitung, nicht Qualität oder aktuelle Pflege.',
          },
          {
            q: 'Kann ich das KI-Plugin auf einem anderen Rechner laufen lassen?',
            a: 'Ja. Lassen Sie Ollama auf einem stärkeren Rechner zu Hause laufen, setzen Sie `OLLAMA_HOST=0.0.0.0:11434` und tragen Sie dessen LAN-Adresse, etwa `http://192.168.1.20:11434/v1`, im Plugin ein. Ein Laptop kann so größere Modelle nutzen, als er selbst ausführen könnte. Nur in vertrauenswürdigen Netzen verwenden und für den Zugriff von außen ein Mesh-VPN wie Tailscale ergänzen.',
          },
          {
            q: 'Kann ich mit dem Grimoire-Plugin ein lokales Modell für die Vault-Suche nutzen?',
            a: 'Grimoire führt selbst keine Modelle aus und stellt keine Embeddings bereit. Es steuert Agenten-Kommandozeilenwerkzeuge; ein lokales Modell richten Sie in einem davon ein, zum Beispiel OpenCode mit Ollama, und es sollte Werkzeugaufrufe unterstützen. Für die Suche nach Bedeutung mit lokalem Modell nutzen Sie ein Plugin, das einen Index baut, etwa Smart Connections oder Local LLM Hub. PromptQuorum hat Grimoire nicht getestet.',
          },
          {
            q: 'Warum ignoriert mein lokales Modell Teile meiner Notizen?',
            a: 'Meist ist das Kontextfenster zu klein. Ollama wählt die Standardlänge nach dem Grafikspeicher, sie kann bei nur etwa 4.000 Tokens liegen. Setzen Sie `OLLAMA_CONTEXT_LENGTH` höher und starten Sie Ollama neu, oder hängen Sie weniger Notizen an. Längerer Kontext braucht mehr Speicher.',
          },
          {
            q: 'Kann ich LM Studio statt Ollama mit Obsidian verwenden?',
            a: 'Ja. Modell in LM Studio laden, den lokalen Server starten und `http://localhost:1234/v1` im Plugin eintragen. Copilot führt LM Studio als eigenen Anbietertyp. Meldet ein Plugin einen CORS-Fehler, aktivieren Sie CORS in den Server-Einstellungen von LM Studio.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[KI-Notiz-Plugins für Obsidian und Logseq im Vergleich](/de/power-local-llm/obsidian-logseq-ai-plugins) — wofür Smart Connections, Copilot for Obsidian, Text Generator, logseq-copilot und BMO Chatbot jeweils gebaut sind und wofür nicht.',
          '[Lokales LLM mit Logseq und Joplin](/de/power-local-llm/local-llm-with-logseq-and-joplin) — verwandte Open-Source-Alternativen für Leser, die Logseq oder Joplin gegenüber Obsidian bevorzugen.',
          '[Lokale LLM-Wissensdatenbank 2026](/de/power-local-llm/local-llm-personal-knowledge-base) — die übergeordnete PKB-Architektur, in die Obsidian einfließt; behandelt RAG-Schicht, Tagging-Strategien und 10K-Item-Workflows.',
          '[Lokales RAG auf Ihren PDFs in 30 Minuten (Ollama + AnythingLLM)](/de/power-local-llm/local-rag-on-your-pdfs-step-by-step) — Hintergrund zu Embeddings und Retrieval, dem Prinzip hinter semantischen Plugins wie Smart Connections.',
          '[Romane und Drehbücher mit lokalen LLMs entwerfen (2026)](/de/power-local-llm/local-llm-screenwriting-and-novel-drafting) — Obsidian als Entwurfsschicht für Langform-Schreiben.',
          '[Die besten lokalen LLMs 2026](/de/local-llms/best-local-llms) — übergreifende Modell-Empfehlungen für Chat- und Embedding-Modelle hinter diesen Plugins.',
          '[Lokales LLM Software-Verzeichnis 2026](/de/directory) — Verzeichniseinträge zu Ollama, Smart Connections, Copilot und weiteren Komponenten dieses Stacks.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama : 5 Plugins LLM Local pour Votre Vault (2026)',
    seoTitle: 'Meilleurs plugins Obsidian pour LLM local avec Ollama 2026',
    intro:
      'Une bonne installation de LLM local pour Obsidian repose sur Ollama, un petit modèle de chat comme Llama 3.2 3B ou Phi-4 Mini, et deux plugins : Smart Connections pour trouver les notes liées et Copilot for Obsidian pour le chat. Ce guide compare cinq plugins — Smart Connections, Copilot for Obsidian, Text Generator, Local GPT et BMO Chatbot — sur la recherche dans le vault, le chat et les actions sur le texte, la personnalisation, le mobile et l\'état de maintenance. Deux d\'entre eux (Text Generator et BMO Chatbot) n\'ont reçu aucune mise à jour depuis plus de trois mois : vérifiez-les avant de vous y fier.',
    metaDescription:
      'Meilleurs plugins Obsidian pour LLM local avec Ollama en 2026 : Smart Connections, Copilot, Text Generator, Local GPT et BMO Chatbot testés et comparés.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-fr.webp',
    twitterDescription:
      'Meilleurs plugins Obsidian pour LLM local avec Ollama en 2026 : Smart Connections (recherche sémantique du vault) + Copilot for Obsidian (chat). Les 5 plugins testés. Notes sur la synchronisation mobile.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB mémoire unifiée)',
      'PC avec RTX 3060 12 GB ou RTX 4060 8 GB',
      'PC avec 16 GB RAM (secours CPU uniquement)',
    ],
    audience:
      'Utilisateurs avancés d\'Obsidian, travailleurs du savoir, chercheurs et rédacteurs exploitant des vaults de 1 000–20 000 notes qui souhaitent des fonctionnalités IA sans envoyer leurs notes à un service cloud.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Plugin LLM local Obsidian',
    targetKeywords: [
      'obsidian llm local',
      'plugin obsidian ollama',
      'smart connections obsidian local',
      'copilot for obsidian local',
      'obsidian deuxième cerveau ia',
      'plugin obsidian llm privé',
    ],
    leadAnswerBlock:
      '**Pour la plupart des utilisateurs d\'Obsidian, le plus simple est d\'installer Smart Connections pour les notes liées et Copilot for Obsidian pour le chat, puis de relier Copilot à un serveur Ollama local.** Smart Connections construit son index avec un modèle d\'embedding local intégré, sans Ollama ni clé API. Copilot 4 se connecte à Ollama via Settings → Copilot → BYOK avec `http://localhost:11434/v1` ; son chat agent sur ordinateur explore le vault avec des outils de fichiers, et la recherche par le sens exige l\'application locale Miyo. Text Generator sert aux modèles de texte, mais n\'a pas été mis à jour depuis le 6 août 2026. L\'index de Smart Connections est dans `.smart-env/`, un dossier caché qu\'Obsidian Sync ne synchronise pas : chaque appareil construit donc le sien.',
    quickAnswerTop: {
      fr: {
        question: 'Quelle combinaison de plugins Obsidian est la meilleure pour les LLMs locaux en 2026 ?',
        answer:
          'La combinaison recommandée est Smart Connections plus Copilot for Obsidian. Smart Connections affiche les notes liées et propose une recherche sémantique avec son modèle d\'embedding local. Copilot fournit le chat, avec Ollama comme fournisseur : le chat agent sur ordinateur explore les fichiers du vault, et l\'application locale Miyo ajoute la recherche par le sens. Text Generator apporte des modèles, Local GPT des actions sur le texte sélectionné. BMO Chatbot s\'installe encore mais n\'est plus mis à jour depuis 2024. Llama 3.2 3B ou Phi-4 Mini suffisent pour le chat et les résumés ; pour un chat agent qui appelle des outils, essayez un modèle plus récent compatible avec les outils, comme Qwen3.5 4B.',
        bullets: [
          'Smart Connections — notes liées et recherche sémantique avec un modèle d\'embedding local intégré.',
          'Copilot for Obsidian — chat et agents ; connectez Ollama comme fournisseur.',
          'Text Generator — modèles pour les tâches répétitives. Aucune mise à jour depuis le 6 août 2026.',
          'Local GPT — actions sur le texte sélectionné, avec le contexte des notes liées et des PDF.',
          'BMO Chatbot — chat simple sur la note courante. Aucune mise à jour depuis 2024.',
          'Modèles Ollama : Llama 3.2 3B ou Phi-4 Mini (chat léger), Qwen3.5 4B (outils), nomic-embed-text ou bge-m3 (embeddings).',
          'Mobile : Obsidian Sync ne copie pas .smart-env/, chaque appareil indexe donc lui-même.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Points Clés', anchor: '#key-takeaways' },
      { label: 'Faits Importants', anchor: '#quick-facts' },
      { label: 'Quelle Combinaison de Plugins Installer ?', anchor: '#which-plugins' },
      { label: 'Tableau Comparatif des Plugins', anchor: '#comparison-table' },
      { label: 'Smart Connections : Recherche Sémantique du Vault', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian : Chat avec Contexte du Vault', anchor: '#copilot' },
      { label: 'Text Generator : Génération Basée sur Templates', anchor: '#text-generator' },
      { label: 'Local GPT : actions sur le texte sélectionné', anchor: '#local-gpt' },
      { label: 'BMO Chatbot : Chat Léger', anchor: '#bmo-chatbot' },
      { label: 'Combinaison Recommandée : Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'Workflows Exemples : Notes Quotidiennes, MOCs, Assistance Rédactionnelle', anchor: '#workflows' },
      { label: 'Synchronisation Mobile : Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: 'Taille du Vault : 1K, 5K, 10K, 20K Notes', anchor: '#vault-scale' },
      { label: 'Autres plugins d\'IA locale pour Obsidian', anchor: '#other-plugins' },
      { label: 'Erreurs Courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures Complémentaires', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Smart Connections + Copilot for Obsidian est la combinaison conseillée à la plupart des utilisateurs.** Smart Connections trouve les notes liées avec son modèle d\'embedding local ; Copilot gère le chat et peut utiliser un modèle local servi par Ollama.',
          '**Vérifiez la maintenance avant d\'installer.** BMO Chatbot n\'a reçu aucune mise à jour depuis le 12 septembre 2024 et son développeur dit manquer de temps. Text Generator n\'a pas été mis à jour depuis le 6 août 2026. Smart Connections, Copilot et Local GPT ont été mis à jour entre octobre et décembre 2026.',
          '**Copilot 4 a changé la configuration locale.** Ajoutez Ollama dans Settings → Copilot → BYOK avec `http://localhost:11434/v1`. L\'ancien index interne du plugin a disparu ; la recherche par le sens passe désormais par l\'application Miyo.',
          '**L\'index de Smart Connections ne suit pas avec Obsidian Sync.** Il est dans `.smart-env/`, et Obsidian Sync ignore les dossiers commençant par un point : chaque appareil construit le sien.',
          '**Text Generator et Local GPT couvrent le travail sur le texte.** Text Generator exécute des modèles Markdown ; Local GPT agit sur le texte sélectionné via un menu contextuel ou une palette de commandes.',
          '**Taille du vault (nomic-embed-text via Ollama, mesuré avec l\'ancienne recherche de vault de Copilot) :** 1 000 notes ~2 min, 5 000 ~10 min, 10 000 ~25 min, 20 000 ~75 min sur un Mac M3 Pro. Les durées avec Smart Connections diffèrent.',
          '**Modèles :** Llama 3.2 3B ou Phi-4 Mini pour un chat léger, un modèle compatible avec les outils comme Qwen3.5 4B pour le chat agent, nomic-embed-text (768 dim.) ou bge-m3 (notes non anglaises) quand un plugin demande un modèle d\'embedding Ollama.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits Importants',
        items: [
          '**Plugins traités :** Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot.',
          '**Backend LLM :** Ollama ou LM Studio, qui offrent tous deux un point de terminaison compatible OpenAI sur votre ordinateur.',
          '**Points de terminaison par défaut :** Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`.',
          '**Modèles de chat :** Llama 3.2 3B (environ 2 Go), Phi-4 Mini (environ 2,5 Go), Qwen3.5 4B (environ 3,3 Go) ; Qwen3.5 2B avec 8 Go de RAM.',
          '**Modèles d\'embedding :** intégré pour Smart Connections ; nomic-embed-text, mxbai-embed-large ou bge-m3 pour les plugins qui appellent Ollama.',
          '**Dernières mises à jour :** Copilot 4.1.2 (9 décembre 2026), Smart Connections (30 novembre 2026), Local GPT 4.3.13 (26 octobre 2026), Text Generator (6 août 2026), BMO Chatbot (12 septembre 2024).',
          '**Mobile :** Smart Connections et Copilot Quick Chat fonctionnent sur Obsidian Mobile ; le chat agent de Copilot est réservé à l\'ordinateur. Depuis un téléphone, Ollama n\'est joignable que par le réseau domestique ou un VPN maillé.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: 'Quelle Combinaison de Plugins Installer ?',
        content:
          '**Pour la plupart des utilisateurs d\'Obsidian : installez Smart Connections (notes liées et recherche sémantique) et Copilot for Obsidian (chat).** Ajoutez Text Generator pour les modèles, ou Local GPT si vous reformulez et résumez surtout du texte sélectionné.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Installez Smart Connections et Copilot for Obsidian, reliez Copilot à Ollama sur localhost:11434, et vous trouvez les notes liées et discutez à leur sujet avec un modèle qui tourne sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian avec l\'IA, ce sont deux tâches : trouver les notes liées (« quelles autres notes touchent à cette idée ? ») et discuter de ses notes (« qu\'ai-je écrit là-dessus au dernier trimestre ? »). Smart Connections fait la première avec son petit modèle ; Copilot la seconde avec le modèle que vous lui donnez. Avec Ollama, vos requêtes sont traitées sur votre machine. N\'ajoutez Text Generator ou Local GPT que pour des modèles ou des actions rapides.',
          },
        ],
        decisionBlock: {
          title: 'Décision : Quels Plugins Obsidian ?',
          localIf: [
            'Vous voulez des notes liées et une recherche par le sens → Smart Connections',
            'Vous voulez une barre latérale de chat qui travaille avec vos notes → Copilot for Obsidian',
            'Vous voulez générer à partir de modèles (notes quotidiennes, comptes rendus) → Text Generator',
            'Vous voulez reformuler ou résumer du texte sélectionné → Local GPT',
            'Vous utilisez déjà BMO Chatbot → il n\'est plus mis à jour ; Copilot Quick Chat remplit le même rôle',
          ],
          cloudIf: [
            'Vous avez besoin de la qualité d\'un grand modèle cloud → un fournisseur cloud (les petits modèles locaux sont moins bons)',
            'Votre ordinateur ne peut pas exécuter de modèle local → un modèle hébergé, après avoir vérifié où partent vos notes',
            'Vous voulez l\'IA sur votre téléphone hors de chez vous sans serveur personnel → un fournisseur cloud',
          ],
          quick: [
            'Combinaison recommandée : Smart Connections + Copilot for Obsidian',
            'Pour les modèles : Text Generator',
            'Pour agir sur une sélection : Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Installez les deux plugins l\'un après l\'autre. Laissez Smart Connections terminer son premier index avant de configurer Copilot, pour que l\'indexation et le chargement du modèle ne se disputent pas la machine.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau Comparatif des Plugins',
        content:
          '**Les cinq plugins diffèrent par la recherche dans le vault, ce qu\'ils génèrent, leur usage mobile et leur maintenance.** Smart Connections et Copilot résolvent des problèmes différents et se complètent.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Parmi ces cinq, Smart Connections construit son propre index d\'embeddings de tout le vault ; les autres travaillent avec le texte fourni, les notes liées, la recherche de fichiers ou un index externe.',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connections trouve les notes liées dans tout le vault mais n\'a pas de chat dans son cœur gratuit. Copilot fournit le chat. Text Generator, Local GPT et BMO Chatbot travaillent surtout sur la note courante ou une sélection, même si Local GPT peut aussi ajouter des notes liées et des PDF.',
          },
        ],
        columns: ['Plugin', 'Recherche vault', 'Génération', 'Synchronisation mobile', 'Meilleur pour'],
        rows: [
          {
            Plugin: 'Smart Connections',
            'Recherche vault': 'Oui (index local propre)',
            'Génération': 'Non (recherche seule)',
            'Synchronisation mobile': 'Sur mobile ; un index par appareil',
            'Meilleur pour': 'Notes liées',
          },
          {
            Plugin: 'Copilot for Obsidian',
            'Recherche vault': 'Fichiers ; par le sens via Miyo',
            'Génération': 'Oui (chat, agents, Quick Ask)',
            'Synchronisation mobile': 'Quick Chat seul ; agents sur PC',
            'Meilleur pour': 'Discuter avec ses notes',
          },
          {
            Plugin: 'Text Generator',
            'Recherche vault': 'Non',
            'Génération': 'Oui (modèles) ; sans maj depuis le 6 août 2026',
            'Synchronisation mobile': 'Modèles synchronisés ; accès modèle',
            'Meilleur pour': 'Modèles répétables',
          },
          {
            Plugin: 'Local GPT',
            'Recherche vault': 'Notes liées et PDF (RAG)',
            'Génération': 'Oui (actions sur sélection)',
            'Synchronisation mobile': 'Exige AI Providers et un modèle',
            'Meilleur pour': 'Actions rapides sur le texte',
          },
          {
            Plugin: 'BMO Chatbot',
            'Recherche vault': 'Non',
            'Génération': 'Oui (chat) ; sans maj depuis 2024',
            'Synchronisation mobile': 'Accès au modèle requis',
            'Meilleur pour': 'Utilisateurs actuels de BMO',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-fr.webp',
        imageCaption: 'Comparaison de cinq plugins IA pour Obsidian : Smart Connections indexe tout le vault, Copilot for Obsidian ajoute chat et agents, Text Generator exécute des modèles, Local GPT agit sur des sélections et BMO Chatbot offre un chat simple.',
        callouts: [
          {
            type: 'tip',
            text: 'Sur mobile, Smart Connections peut fonctionner avec son modèle intégré, mais le chat exige que le téléphone atteigne un modèle. Options : (1) faire tourner Ollama sur un ordinateur domestique avec une adresse LAN fixe et saisir cette IP au lieu de localhost, (2) utiliser Tailscale ou un autre VPN maillé pour y accéder de l\'extérieur, (3) accepter que le chat local ne fonctionne que sur le Wi-Fi domestique.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections : Recherche Sémantique du Vault',
        content:
          '**Smart Connections construit un index d\'embeddings de votre vault et liste les notes liées à celle que vous rédigez.** La version 4 inclut un modèle d\'embedding local et fonctionne dès l\'installation, sans Ollama ni clé API. Le cœur est à code source disponible (source-available) ; des fonctions supplémentaires sont vendues en plugins Pro.',
        items: [
          '**Fonction :** une vue Connections avec les notes sémantiquement proches, et une vue Lookup pour chercher par le sens dans le vault.',
          '**Installation :** Settings → Community plugins → Browse → « Smart Connections » → Install + Enable. Auteur : Brian Petro.',
          '**Modèle :** rien à configurer pour le modèle local par défaut. Le modèle d\'embedding se change dans les réglages Smart Environment ; Ollama comme fournisseur d\'embedding est listé comme fonction Pro.',
          '**Premier index :** mesuré avec l\'ancienne recherche de vault de Copilot (nomic-embed-text via Ollama, Mac M3 Pro) : 1 000 notes ~2 min, 5 000 ~10 min, 10 000 ~25 min, 20 000 ~75 min. Smart Connections donnera d\'autres durées. Ensuite, seules les modifications sont réindexées.',
          '**Stockage :** l\'index est dans `.smart-env/` dans le vault. Obsidian Sync ne synchronise pas ce dossier caché : chaque appareil construit le sien.',
          '**Dernière mise à jour :** la version 4.7.2 date du 6 août 2026 et le code a été mis à jour jusqu\'au 30 novembre 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Excluez les dossiers d\'archives et d\'export dans les réglages Smart Environment avant le premier index : il sera plus court et les anciens exports n\'apparaîtront pas dans les résultats.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian : Chat avec Contexte du Vault',
        content:
          '**Copilot for Obsidian fournit le chat qui manque au cœur gratuit de Smart Connections.** La version 4 s\'organise autour d\'agents (OpenCode, Claude Code, Codex) sur ordinateur, avec un Quick Chat plus simple qui marche aussi sur mobile. Avec OpenCode ou Quick Chat et un modèle Ollama, aucun abonnement n\'est nécessaire.',
        items: [
          '**Fonction :** un chat agent qui lit et modifie les notes avec votre accord, Quick Chat, Quick Ask sur une sélection et des commandes enregistrées.',
          '**Installation :** Settings → Community plugins → Browse → « Copilot » de Logan Yang → Install + Enable. Version actuelle : 4.1.2 (9 décembre 2026).',
          '**Configurer Ollama :** Settings → Copilot → BYOK → Add a provider → « Ollama » → `http://localhost:11434/v1`. Pour le chat agent, téléchargez OpenCode dans Settings → Copilot → Basic → Agents. LM Studio fonctionne de même avec `http://localhost:1234/v1`.',
          '**Chercher dans le vault :** les agents trouvent mots et noms de fichiers sans index. La recherche par le sens utilise Miyo, une application locale séparée. Le Quick Chat gratuit ne parcourt pas le vault : il répond à partir du contexte joint.',
          '**Rester en local :** Claude Code, Codex et les modèles hébergés par Copilot envoient vos requêtes à des services cloud. Choisissez votre modèle Ollama dans le sélecteur si les notes doivent rester chez vous.',
          '**Pour qui :** ceux qui veulent un seul endroit pour discuter, rédiger et travailler sur plusieurs notes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Vous venez de Copilot 3 ? L\'ancien mode vault QA et ses réglages d\'embedding n\'existent plus, et Copilot supprime ses anciens fichiers d\'index. Sauvegardez d\'abord le vault, puis connectez Miyo si vous voulez chercher par le sens.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator : Génération Basée sur Templates',
        content:
          '**Text Generator est conçu pour les tâches répétitives : développer des notes quotidiennes, résumer des réunions, ébaucher des MOC, produire des formats sur mesure.** Les modèles sont des fichiers Markdown à variables, applicables à n\'importe quelle note. **Aucune mise à jour depuis le 6 août 2026 (dernière version stable : 27 avril 2026) : vérifiez qu\'il fonctionne avec votre version d\'Obsidian avant de vous y fier.**',
        items: [
          '**Ce qu\'il fait :** exécute un modèle de prompt personnalisé avec votre LLM local sur la note actuelle (ou la sélection). Les modèles peuvent utiliser des variables frontmatter, le titre de la note et la sélection.',
          '**Installation :** Paramètres → Plugins communautaires → Parcourir → « Text Generator » → Installer + Activer. Auteur : nhaouari.',
          '**Configurer Ollama :** dans les réglages de Text Generator, choisissez un fournisseur Ollama ou compatible OpenAI, saisissez l\'adresse de votre serveur Ollama comme point de terminaison et le nom du modèle, par exemple `llama3.2:3b`.',
          '**Templates :** stockés en tant que fichiers Markdown dans un dossier configuré (par ex. `Templates/`). Un template est simplement un prompt avec des espaces réservés `{{title}}`, `{{selection}}`, `{{content}}`.',
          '**Workflows avec raccourci clavier :** attribuez un raccourci clavier à un template spécifique (Cmd/Ctrl+T → « Générer à partir du template » → sélectionner le template). Un seul appui déclenche votre template sur la note actuelle.',
          '**Meilleur pour :** les workflows que vous effectuez des douzaines de fois — prompts journal quotidien, questions d\'examen hebdomadaire, résumés de réunion, notes de lecture de papier.',
        ],
        promptExamples: [
          {
            label: 'Template Text Generator : résumé des notes quotidiennes',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Template Text Generator : générateur MOC (Map of Content)',
            text: '---\nname: Ébauche de MOC\n---\nGénère une Map of Content à partir de la liste de liens de notes et de résumés d\'une ligne ci-dessous. Regroupe-les en 3 à 5 thèmes, avec une phrase de description par groupe et les liens dans chaque groupe.\n\n{{selection}}\n\nMOC :',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Vous pouvez combiner les modèles de Text Generator avec Obsidian QuickAdd pour une « revue du jour » : une commande ouvre la note quotidienne, exécute le modèle de résumé et insère le résultat. Templater peut gérer les calculs de dates.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT : actions sur le texte sélectionné',
        content:
          '**Local GPT exécute des actions IA sur le texte sélectionné, via un menu contextuel ou une Action Palette plutôt qu\'une barre de chat.** Il est gratuit sous licence MIT et peut ajouter le contexte des notes liées, rétroliens et PDF. Ses modèles viennent du plugin séparé AI Providers, qui gère Ollama mais aussi des services compatibles OpenAI : un fournisseur cloud est donc possible si vous le configurez.',
        items: [
          '**Fonction :** continuer un texte, résumer, corriger orthographe et grammaire, relever les tâches ou lancer vos propres prompts sur une sélection.',
          '**Installation :** Settings → Community plugins → Browse → « Local GPT » ainsi que « AI Providers ». Auteur : pfrankov.',
          '**Configurer Ollama :** Settings → AI Providers → ajouter un fournisseur Ollama à `http://localhost:11434`, puis le choisir dans Local GPT.',
          '**Contexte :** notes liées, rétroliens et fichiers PDF. Le développeur conseille nomic-embed-text pour l\'anglais et bge-m3 pour les autres langues.',
          '**Dernière mise à jour :** version 4.3.13 (26 octobre 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour que le texte des notes reste chez vous, ne configurez que des fournisseurs locaux dans AI Providers et vérifiez le modèle de chaque action enregistrée. Local GPT ne bloque pas les fournisseurs cloud à votre place.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot : Chat Léger',
        content:
          '**Attention : BMO Chatbot n\'a reçu aucune mise à jour depuis le 12 septembre 2024 et n\'est probablement plus maintenu.** La dernière version, 2.3.3, date du 25 juillet 2024, et le développeur écrit manquer de temps. C\'est un chat latéral simple sur la note courante ; pour une nouvelle installation, choisissez un plugin activement mis à jour.',
        items: [
          '**Fonction :** un chat latéral pouvant utiliser la note courante comme contexte, avec profils et prompts enregistrés.',
          '**Installation :** Settings → Community plugins → Browse → « BMO Chatbot » → Install + Enable. Auteur : longy2k.',
          '**Configurer Ollama :** saisissez l\'URL de l\'API REST d\'Ollama dans les réglages et choisissez un modèle. Avec des clés API, des fournisseurs cloud sont aussi possibles.',
          '**Risques :** aucune adaptation aux nouvelles versions d\'Obsidian ou aux nouvelles interfaces de modèles n\'est à attendre.',
          '**Alternative :** Copilot Quick Chat pour discuter d\'une note jointe, ou Local GPT pour agir sur des sélections.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si BMO Chatbot fonctionne chez vous aujourd\'hui, conservez vos prompts et profils pour les transférer vers un autre plugin en cas de panne.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: 'Combinaison Recommandée : Smart Connections + Copilot',
        content:
          '**Installez Smart Connections et Copilot for Obsidian, et donnez à Copilot un modèle Ollama.** Vous couvrez ainsi les deux besoins les plus courants — trouver les notes liées et en discuter — avec des modèles qui tournent sur votre ordinateur.',
        numberedItems: [
          '**Installer Ollama :** `brew install ollama` (macOS) ou téléchargement sur ollama.com (Windows / Linux). Récupérez un modèle : `ollama pull llama3.2:3b`, ou `ollama pull qwen3.5:4b` pour le chat agent. En option, `ollama pull nomic-embed-text` pour les plugins qui demandent un modèle d\'embedding Ollama.',
          '**Démarrer Ollama :** il tourne généralement en service après l\'installation. Vérifiez que `curl http://localhost:11434/api/tags` renvoie vos modèles.',
          '**Installer Smart Connections** et laisser son modèle local intégré indexer le vault. Aucun point de terminaison n\'est requis.',
          '**Installer Copilot for Obsidian,** ajouter Ollama dans Settings → Copilot → BYOK avec `http://localhost:11434/v1`, télécharger OpenCode sous Agents et choisir votre modèle Ollama. Connectez Miyo pour la recherche par le sens.',
          '**Tester :** ouvrez une note et regardez la vue Connections, puis interrogez Copilot sur un sujet que vous avez traité et vérifiez que la réponse renvoie à vos vraies notes.',
          '**En option :** Text Generator pour les modèles ou Local GPT pour les actions sur sélection.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-fr.webp',
        imageCaption: 'Mise en place de Smart Connections et Copilot for Obsidian : installer Ollama et un modèle, vérifier sur localhost:11434, indexer le vault avec Smart Connections, relier Copilot au point /v1, puis tester le chat sur vos notes.',
        callouts: [
          {
            type: 'tip',
            text: 'Le chat agent envoie au modèle de longues instructions et des résultats d\'outils : avec un contexte trop court, des notes sont oubliées ou ignorées. Ollama fixe la longueur de contexte par défaut selon la mémoire graphique ; augmentez-la avec `OLLAMA_CONTEXT_LENGTH` si des réponses omettent du contenu, et prévoyez plus de mémoire.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Workflows Exemples : Notes Quotidiennes, MOCs, Assistance Rédactionnelle',
        content:
          '**Trois types de travail illustrent ce duo : résumer, structurer et relire.** Smart Connections fait remonter les notes liées, Copilot rédige, et Text Generator peut ajouter des modèles.',
        items: [
          '**Résumé de la note du jour :** sélectionnez le texte, ouvrez Quick Ask et demandez trois points sur les décisions, les blocages et les actions de demain. Enregistrez le prompt comme commande.',
          '**Ébauche de MOC (Map of Content) :** consultez la vue Connections, mentionnez les notes liées dans Copilot Chat et demandez une carte en 3 à 5 groupes. Relisez avant d\'enregistrer.',
          '**Angles manquants :** demandez à Copilot Chat « D\'après mes notes sur [sujet], quels points de vue me manquent ? » et vérifiez quelles notes il a réellement lues.',
          '**Bilan hebdomadaire :** un modèle Text Generator ou une commande Copilot résume les sept dernières notes quotidiennes en avancées, blocages et thèmes.',
          '**Notes de lecture :** ouvrez la note source et demandez trois paires question-réponse pour la répétition espacée.',
          '**Relier les notes dormantes :** la vue Connections montre des notes non ouvertes depuis des mois et incite à relier ancien et actuel.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Une habitude utile : consulter Smart Connections chaque jour. Le matin, ouvrez la note quotidienne et regardez dans la vue Connections les notes liées de vos archives. Des notes oubliées sur le même thème peuvent ainsi réapparaître.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'Synchronisation Mobile : Obsidian Sync vs iCloud vs Git',
        content:
          '**Sur Obsidian Mobile, deux choses comptent : le plugin fonctionne-t-il sur le téléphone, et le téléphone peut-il joindre un modèle ?** L\'index de Smart Connections est la partie que la synchronisation gère le moins bien.',
        items: [
          '**Obsidian Sync (payant) :** synchronise les notes et le dossier de réglages `.obsidian`, mais pas les autres dossiers cachés. `.smart-env/` n\'est donc pas copié : chaque appareil construit son index.',
          '**iCloud Drive :** peut copier `.smart-env/` avec le vault. Ce dossier contient de nombreux fichiers générés qui changent souvent : surveillez les conflits et reconstruisez l\'index si les résultats semblent faux.',
          '**Git :** ajoutez `.smart-env/` à `.gitignore` pour garder les fichiers d\'index hors de l\'historique ; chaque appareil indexe de son côté.',
          '**Ollama depuis le téléphone :** Ollama écoute par défaut sur `127.0.0.1:11434`. `OLLAMA_HOST=0.0.0.0:11434` le rend accessible sur le réseau ; saisissez l\'IP locale de l\'ordinateur (par exemple `192.168.1.20`) dans le plugin. Ollama n\'a pas d\'authentification : réservez cela à un réseau de confiance.',
          '**VPN maillé :** Tailscale ou un outil similaire relie le téléphone à l\'ordinateur hors du Wi-Fi sans exposer Ollama à Internet.',
          '**Sur mobile :** Smart Connections indique fonctionner sur les appareils mobiles ; la première indexation d\'un grand vault est lente. Copilot propose Quick Chat sur mobile, le chat agent seulement sur ordinateur.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ne comptez sur aucune méthode de synchronisation pour transporter l\'index de Smart Connections de façon fiable. Traitez `.smart-env/` comme un cache que chaque appareil peut reconstruire.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'Taille du Vault : 1K, 5K, 10K, 20K Notes',
        content:
          '**La durée d\'indexation croît avec la taille du vault, et le premier index est l\'étape lente.** Les valeurs ci-dessous ont été mesurées sur un Mac M3 Pro (16 Go de mémoire unifiée) avec les embeddings `nomic-embed-text` et le chat Llama 3.2 3B, avec l\'ancienne recherche de vault intégrée à Copilot. Smart Connections 4 et Copilot 4 fonctionnent autrement par défaut : lisez le tableau comme un ordre de grandeur.',
        columns: ['Taille du vault', 'Index initial (ancienne recherche Copilot)', 'Réindexation par changement', 'Latence de chat (Copilot)', 'Notes'],
        rows: [
          { 'Taille du vault': '1 000 notes', 'Index initial (ancienne recherche Copilot)': '~2 min', 'Réindexation par changement': '<1 sec', 'Latence de chat (Copilot)': '~1–2 sec premier token', 'Notes': 'Confortable sur n\'importe quel matériel moderne.' },
          { 'Taille du vault': '5 000 notes', 'Index initial (ancienne recherche Copilot)': '~10 min', 'Réindexation par changement': '<1 sec', 'Latence de chat (Copilot)': '~1–2 sec premier token', 'Notes': 'Cible idéale pour la plupart des travailleurs du savoir.' },
          { 'Taille du vault': '10 000 notes', 'Index initial (ancienne recherche Copilot)': '~25 min', 'Réindexation par changement': '~1–2 sec', 'Latence de chat (Copilot)': '~2–3 sec premier token', 'Notes': 'Toujours entièrement utilisable ; envisagez de diviser si vous remarquez des ralentissements.' },
          { 'Taille du vault': '20 000 notes', 'Index initial (ancienne recherche Copilot)': '~75 min', 'Réindexation par changement': '~2–4 sec', 'Latence de chat (Copilot)': '~3–5 sec premier token', 'Notes': 'Planifiez l\'index initial pendant la nuit. Utilisation disque de l\'index ~800 MB–1,2 GB (ancienne recherche Copilot).' },
          { 'Taille du vault': '50 000+ notes', 'Index initial (ancienne recherche Copilot)': '4–8 h', 'Réindexation par changement': '~5–10 sec', 'Latence de chat (Copilot)': '~5–10 sec premier token', 'Notes': 'Limite pratique. Envisagez des sous-vaults ou mxbai-embed-large si la qualité prime.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La taille du vault pèse bien plus sur le premier index que sur l\'usage quotidien, car seules les notes modifiées sont ensuite réindexées. Pour un grand vault, lancez le premier index la nuit.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Autres plugins d\'IA locale pour Obsidian',
        content: '**Trois autres plugins apparaissent dans les recherches sur l\'IA locale dans Obsidian ; PromptQuorum ne les a pas testés.** Les descriptions viennent de leurs propres fiches.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper) :** chat avec les notes, notes liées et actions sur le texte avec Ollama, LM Studio ou un autre serveur compatible OpenAI. Version 2.6.2 (13 octobre 2026), licence MIT.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub) :** chat avec Ollama, LM Studio, vLLM ou AnythingLLM, avec index d\'embeddings local et automatisation. Version 0.25.6 (13 décembre 2026), licence MIT.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire) :** exécute dans Obsidian des agents en ligne de commande comme OpenCode, Claude Code ou Codex, sur ordinateur seulement. Il ne sert pas de modèles lui-même. Version 2.0.19 (12 décembre 2026), licence MIT.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs Courantes',
        items: [
          '**Croire qu\'Obsidian Sync copie l\'index.** `.smart-env/` est un dossier caché non synchronisé. Laissez chaque appareil indexer.',
          '**Ajouter `.smart-env/` à un vault suivi par Git.** Les fichiers générés changent souvent et gonflent l\'historique. Mettez le dossier dans `.gitignore`.',
          '**Pointer le téléphone vers `localhost`.** Là, localhost désigne le téléphone. Utilisez l\'IP locale de l\'ordinateur ou une adresse de VPN maillé.',
          '**Choisir un modèle cloud sans le vouloir.** Copilot et Local GPT peuvent tous deux utiliser le cloud. Vérifiez le modèle avant de parler de notes privées.',
          '**Laisser un contexte trop court.** Si les réponses ignorent des passages, augmentez la longueur de contexte d\'Ollama ou joignez moins de notes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) et [réglages Smart Environment](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot), avec sa documentation sur les fournisseurs LLM et la recherche dans le vault.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT et AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) et [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com), sa [bibliothèque de modèles](https://ollama.com/library) et sa [FAQ](https://docs.ollama.com/faq).',
          'Obsidian Sync — [fichiers synchronisés](https://help.obsidian.md/sync/settings).',
          'Autres plugins — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper), [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub), [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quel est le meilleur LLM local pour Obsidian ?',
            a: 'Il n\'y a pas un seul meilleur modèle. Pour le chat et les résumés sur 16 Go, Llama 3.2 3B et Phi-4 Mini sont des points de départ légers ; pour un chat agent qui appelle des outils, essayez un modèle plus récent comme Qwen3.5 4B. Avec 8 Go de RAM, Qwen3.5 2B. Smart Connections a son propre modèle d\'embedding ; les plugins qui passent par Ollama peuvent utiliser nomic-embed-text ou bge-m3. PromptQuorum n\'a pas comparé Qwen3.5 dans Obsidian : testez-le sur vos notes.',
          },
          {
            q: 'Quel plugin Obsidian fonctionne le mieux avec Ollama ?',
            a: 'Pour la plupart : Smart Connections pour les notes liées et Copilot for Obsidian pour le chat. Copilot se connecte à Ollama via Settings → Copilot → BYOK avec `http://localhost:11434/v1`. Smart Connections utilise son propre modèle local et n\'a pas besoin d\'Ollama. Ajoutez Text Generator pour les modèles ou Local GPT pour agir sur une sélection.',
          },
          {
            q: 'Les plugins peuvent-ils gérer un vault de 10 000 notes ?',
            a: 'Oui. Avec nomic-embed-text via Ollama sur un Mac M3 Pro, le premier index, mesuré avec l\'ancienne recherche de vault de Copilot, a pris ~25 minutes pour 10 000 notes, puis ~1 à 2 secondes par modification. À 20 000 notes, comptez ~75 minutes ; à partir de 50 000, 4 à 8 heures ou une division en plusieurs vaults. Smart Connections donnera d\'autres durées.',
          },
          {
            q: 'Ces plugins se synchronisent-ils sur mobile ?',
            a: 'Les plugins et leurs réglages peuvent se synchroniser, mais l\'index de Smart Connections ne suit pas avec Obsidian Sync, car `.smart-env/` est un dossier caché. Chaque appareil construit le sien. Pour utiliser un modèle Ollama depuis le téléphone, passez par le réseau domestique ou un VPN maillé comme Tailscale.',
          },
          {
            q: 'Puis-je utiliser plusieurs plugins IA ensemble ?',
            a: 'Oui. Smart Connections et Copilot forment un bon duo car leurs rôles diffèrent ; Text Generator ou Local GPT peuvent s\'ajouter. Multiplier les plugins de chat apporte rarement quelque chose : choisissez-en un.',
          },
          {
            q: 'Quel plugin est le meilleur pour écrire dans les notes ?',
            a: 'Pour une sélection, Copilot Quick Ask ou Local GPT. Pour des sorties répétables comme « résumer chaque compte rendu », un modèle Text Generator ou une commande Copilot enregistrée.',
          },
          {
            q: 'Comment puis-je prompter sur l\'ensemble de mon vault ?',
            a: 'Avec Copilot Chat sur ordinateur : l\'agent parcourt vos fichiers et, avec l\'application locale Miyo, cherche aussi par le sens. Joignez les notes les plus utiles pour aider les petits modèles. Smart Connections aide à les trouver, mais son cœur gratuit ne rédige pas de réponse de synthèse.',
          },
          {
            q: 'Puis-je utiliser ces plugins pour la tenue de journal quotidien ?',
            a: 'Oui. Deux usages utiles : la vue Smart Connections montre des notes liées à l\'ouverture de la note du jour, et un modèle ou une commande du soir la résume en décisions, blocages et actions.',
          },
          {
            q: 'Les plugins survivent-ils aux mises à jour Obsidian ?',
            a: 'Pas toujours. Copilot, Smart Connections et Local GPT ont été mis à jour fin 2026. Text Generator ne l\'a pas été depuis le 6 août 2026, BMO Chatbot depuis le 12 septembre 2024. Vérifiez les versions récentes et les tickets sur GitHub avant de vous y fier.',
          },
          {
            q: 'Lequel de ces plugins est le plus utilisé ?',
            a: 'Selon les statistiques de téléchargement des plugins Obsidian, Copilot dépasse 4 millions, Smart Connections 1 million et Text Generator 500 000. BMO Chatbot en compte bien moins. Les téléchargements mesurent la diffusion, pas la qualité ni la maintenance.',
          },
          {
            q: 'Puis-je exécuter le plugin IA sur une autre machine ?',
            a: 'Oui. Faites tourner Ollama sur un ordinateur plus puissant à la maison, réglez `OLLAMA_HOST=0.0.0.0:11434` et saisissez son adresse locale, par exemple `http://192.168.1.20:11434/v1`, dans le plugin. Un portable peut alors utiliser des modèles plus grands. Réservez cela à un réseau de confiance, avec un VPN maillé comme Tailscale pour l\'extérieur.',
          },
          {
            q: 'Puis-je utiliser un modèle local pour la recherche dans le vault avec le plugin Grimoire ?',
            a: 'Grimoire n\'exécute pas de modèles et ne fournit pas d\'embeddings. Il pilote des agents en ligne de commande : configurez le modèle local dans l\'un d\'eux, par exemple OpenCode avec Ollama, avec prise en charge des appels d\'outils. Pour chercher par le sens avec un modèle local, utilisez un plugin qui construit un index, comme Smart Connections ou Local LLM Hub. PromptQuorum n\'a pas testé Grimoire.',
          },
          {
            q: 'Pourquoi mon modèle local ignore-t-il une partie de mes notes ?',
            a: 'La cause habituelle est un contexte trop court. Ollama choisit la longueur par défaut selon la mémoire graphique ; elle peut n\'être que d\'environ 4 000 tokens. Augmentez `OLLAMA_CONTEXT_LENGTH` et redémarrez Ollama, ou joignez moins de notes. Un contexte plus long demande plus de mémoire.',
          },
          {
            q: 'Puis-je utiliser LM Studio au lieu d\'Ollama avec Obsidian ?',
            a: 'Oui. Chargez un modèle dans LM Studio, démarrez son serveur local et indiquez `http://localhost:1234/v1` dans le plugin. Copilot propose LM Studio comme type de fournisseur. En cas d\'erreur CORS, activez CORS dans les réglages du serveur de LM Studio.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures Complémentaires',
        items: [
          '[Plugins de prise de notes IA pour Obsidian et Logseq, comparés](/fr/power-local-llm/obsidian-logseq-ai-plugins) — à quoi servent réellement Smart Connections, Copilot for Obsidian, Text Generator, logseq-copilot et BMO Chatbot, et leurs limites.',
          '[LLM Local avec Logseq et Joplin](/fr/power-local-llm/local-llm-with-logseq-and-joplin) — alternatives open-source connexes pour les lecteurs préférant Logseq ou Joplin à Obsidian.',
          '[Base de Connaissances Personnelle LLM Local 2026](/fr/power-local-llm/local-llm-personal-knowledge-base) — l\'architecture PKB plus large dans laquelle Obsidian s\'écoule ; couvre la couche RAG, les stratégies de marquage et les workflows 10K-items.',
          '[Construire RAG Local sur Vos PDFs en 30 Minutes (Ollama + AnythingLLM)](/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step) — des bases sur les embeddings et la recherche, le principe des plugins sémantiques comme Smart Connections.',
          '[Rédiger des Romans et des Scénarios avec LLMs Locaux (2026)](/fr/power-local-llm/local-llm-screenwriting-and-novel-drafting) — Obsidian comme couche de rédaction pour l\'écriture de long texte.',
          '[Meilleurs LLMs Locaux 2026](/fr/local-llms/best-local-llms) — autorité de modèle plus large pour choisir les modèles de chat et d\'embeddings derrière ces plugins.',
          '[Annuaire Logiciels LLM Local 2026](/fr/directory) — listings d\'annuaires pour Ollama, Smart Connections, Copilot et autres composants de cette pile.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama: ローカルLLMプラグイン5選 (2026)',
    seoTitle: 'Obsidian×Ollama:ローカルLLMプラグイン比較2026',
    intro:
      'Obsidian向けのローカルLLM環境は、Ollama、Llama 3.2 3BやPhi-4 Miniのような小型チャットモデル、そして2つのプラグインから始めるのが分かりやすい構成です。関連ノートを見つけるSmart Connectionsと、チャットを担うCopilot for Obsidianです。このガイドではSmart Connections、Copilot for Obsidian、Text Generator、Local GPT、BMO Chatbotの5つを、ボルト検索、チャットとテキスト操作、カスタマイズ、モバイルでの動作、メンテナンス状況で比較します。Text GeneratorとBMO Chatbotは3か月以上更新がないため、利用前に確認してください。',
    metaDescription:
      'Obsidian向けOllamaローカルLLMプラグイン比較2026:Smart Connections、Copilot、Text Generator、Local GPT、BMO Chatbotを実機検証。',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-ja.webp',
    twitterDescription:
      '2026年のObsidian + Ollamaローカル LLM最良の組み合わせ: Smart Connections (ボルトセマンティック検索) + Copilot for Obsidian (チャット)。すべての5つのプラグインを実機テスト。モバイル同期の注意事項。',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16GB以上のユニファイドメモリ)',
      'RTX 3060 12GBまたはRTX 4060 8GB搭載PC',
      'RAM 16GB PC (CPU のみのフォールバック)',
    ],
    audience:
      '1,000～20,000ノートのボルトを運用するObsidianパワーユーザー、ナレッジワーカー、研究者、ライターで、ノートをクラウドサービスに送信することなくAI機能を利用したい方。',
    readTime: '14分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Obsidian ローカルLLM プラグイン',
    targetKeywords: [
      'obsidian ローカル llm',
      'obsidian ollama プラグイン',
      'smart connections obsidian ローカル',
      'copilot for obsidian ローカル',
      'obsidian 第二の脳 ai',
      'obsidian プラグイン プライベート llm',
    ],
    leadAnswerBlock:
      '**多くのObsidianユーザーには、関連ノート用にSmart Connections、チャット用にCopilot for Obsidianを入れ、CopilotをローカルのOllamaサーバーに接続する構成がおすすめです。** Smart Connectionsは内蔵のローカル埋め込みモデルで索引を作るため、OllamaもAPIキーも不要です。Copilot 4はSettings → Copilot → BYOKで`http://localhost:11434/v1`を指定してOllamaに接続します。デスクトップのエージェントチャットはファイルツールでボルトを調べ、意味による検索には別のローカルアプリMiyoが必要です。テンプレート生成にはText Generatorが使えますが、2026年8月6日以降更新がありません。Smart Connectionsの索引は隠しフォルダ`.smart-env/`にあり、Obsidian Syncでは同期されないため、端末ごとに作成されます。',
    quickAnswerTop: {
      ja: {
        question: '2026年、ローカルLLMに最適なObsidianプラグイン組み合わせはどれですか?',
        answer:
          'おすすめはSmart ConnectionsとCopilot for Obsidianの組み合わせです。Smart Connectionsは内蔵のローカル埋め込みモデルで関連ノートを表示し、意味検索も提供します。CopilotはOllamaを自分のプロバイダーとして設定し、チャットを担当します。デスクトップのエージェントチャットはボルト内のファイルを検索でき、ローカルアプリMiyoを足すと意味検索も可能です。Text Generatorはテンプレート、Local GPTは選択テキストへの操作を追加します。BMO Chatbotはインストールできますが2024年以降更新がありません。チャットと要約ならLlama 3.2 3BやPhi-4 Mini、ツールを呼び出すエージェント型チャットならQwen3.5 4Bのようなツール対応の新しいモデルを試してください。',
        bullets: [
          'Smart Connections — 内蔵のローカル埋め込みモデルによる関連ノートと意味検索。',
          'Copilot for Obsidian — チャットとエージェント。Ollamaをプロバイダーとして接続。',
          'Text Generator — 繰り返し作業向けテンプレート。2026年8月6日以降更新なし。',
          'Local GPT — 選択テキストへの操作。リンク先ノートやPDFを文脈に利用。',
          'BMO Chatbot — 現在のノートに関する簡単なチャット。2024年以降更新なし。',
          'Ollamaモデル：Llama 3.2 3BまたはPhi-4 Mini（軽いチャット）、Qwen3.5 4B（ツール利用）、nomic-embed-textまたはbge-m3（埋め込み）。',
          'モバイル：Obsidian Syncは.smart-env/をコピーしないため、端末ごとに索引を作成。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '重要なポイント', anchor: '#key-takeaways' },
      { label: '重要な事実', anchor: '#quick-facts' },
      { label: 'どのプラグイン組み合わせをインストールすべき?', anchor: '#which-plugins' },
      { label: 'プラグイン比較表', anchor: '#comparison-table' },
      { label: 'Smart Connections: ボルトセマンティック検索', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: ボルトコンテキスト付きチャット', anchor: '#copilot' },
      { label: 'Text Generator: テンプレート駆動生成', anchor: '#text-generator' },
      { label: 'Local GPT：選択テキストへの操作', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: 軽量チャット', anchor: '#bmo-chatbot' },
      { label: '推奨コンボ: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'ワークフロー例: Daily Notes、MOCs、執筆支援', anchor: '#workflows' },
      { label: 'モバイル同期: Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: 'ボルトスケール: 1K、5K、10K、20Kノート', anchor: '#vault-scale' },
      { label: 'Obsidian向けのその他のローカルAIプラグイン', anchor: '#other-plugins' },
      { label: 'よくある間違い', anchor: '#common-mistakes' },
      { label: 'リソース', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連リーディング', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**多くのユーザーにはSmart Connections + Copilot for Obsidianがおすすめです。** Smart Connectionsは内蔵のローカル埋め込みモデルで関連ノートを探し、CopilotはOllamaのローカルモデルでチャットできます。',
          '**導入前に更新状況を確認してください。** BMO Chatbotは2024年9月12日以降更新がなく、開発者は時間がないと述べています。Text Generatorは2026年8月6日以降更新がありません。Smart Connections、Copilot、Local GPTは2026年10月から12月に更新されています。',
          '**Copilot 4でローカル設定が変わりました。** Settings → Copilot → BYOKで`http://localhost:11434/v1`のOllamaを追加します。以前のプラグイン内索引は廃止され、意味検索はMiyoアプリを使います。',
          '**Smart Connectionsの索引はObsidian Syncで移りません。** `.smart-env/`に保存され、Obsidian Syncはドットで始まるフォルダを同期しないため、端末ごとに作成します。',
          '**テキスト作業はText GeneratorとLocal GPTが担います。** Text GeneratorはMarkdownテンプレートを実行し、Local GPTは右クリックメニューやコマンドパレットから選択テキストに操作します。',
          '**ボルト規模（Ollamaのnomic-embed-textを使い、旧CopilotのVault検索で測定）：** Mac M3 Proで1,000ノート約2分、5,000で約10分、10,000で約25分、20,000で約75分。Smart Connectionsでは時間が異なります。',
          '**モデル：** 軽いチャットはLlama 3.2 3BかPhi-4 Mini、エージェントチャットはQwen3.5 4Bなどのツール対応モデル、Ollama埋め込みを求めるプラグインにはnomic-embed-text（768次元）か、英語以外のノートならbge-m3。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '重要な事実',
        items: [
          '**対象プラグイン：** Smart Connections、Copilot for Obsidian、Text Generator、Local GPT、BMO Chatbot。',
          '**LLMバックエンド：** OllamaまたはLM Studio。どちらも自分のPC上でOpenAI互換エンドポイントを提供します。',
          '**既定のエンドポイント：** Ollama `http://localhost:11434/v1`、LM Studio `http://localhost:1234/v1`。',
          '**チャットモデル：** Llama 3.2 3B（約2 GB）、Phi-4 Mini（約2.5 GB）、Qwen3.5 4B（約3.3 GB）。RAM 8 GBならQwen3.5 2B。',
          '**埋め込みモデル：** Smart Connectionsは内蔵。Ollamaを呼ぶプラグインにはnomic-embed-text、mxbai-embed-large、bge-m3。',
          '**最終更新：** Copilot 4.1.2（2026年12月9日）、Smart Connections（2026年11月30日）、Local GPT 4.3.13（2026年10月26日）、Text Generator（2026年8月6日）、BMO Chatbot（2024年9月12日）。',
          '**モバイル：** Smart ConnectionsとCopilot Quick ChatはObsidian Mobileで動きます。Copilotのエージェントチャットはデスクトップ専用です。スマホからOllamaに届くのは自宅ネットワークかメッシュVPN経由のみです。',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: 'どのプラグイン組み合わせをインストールすべき?',
        content:
          '**多くのObsidianユーザーには、Smart Connections（関連ノートと意味検索）とCopilot for Obsidian（チャット）の導入がおすすめです。** テンプレート生成が必要ならText Generator、選択テキストの書き換えや要約が中心ならLocal GPTを追加します。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Smart ConnectionsとCopilot for Obsidianを入れ、Copilotをlocalhost:11434のOllamaに接続すれば、自分のPCで動くモデルで関連ノートを探して会話できます。',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian + AIの仕事は2つです。関連ノートを探すこと（「この考えに触れる他のノートは？」）と、ノートについて会話すること（「前の四半期に何を書いた？」）。前者はSmart Connectionsが自前の小型モデルで行い、後者はCopilotが指定されたモデルで行います。Ollamaを使えばプロンプトは自分のPCで処理されます。テンプレートや素早い操作が必要な場合だけText GeneratorやLocal GPTを足してください。',
          },
        ],
        decisionBlock: {
          title: '決定: どのObsidianプラグイン?',
          localIf: [
            '関連ノートと意味検索がほしい → Smart Connections',
            'ノートを扱えるチャットサイドバーがほしい → Copilot for Obsidian',
            'テンプレート生成（デイリーノート、会議要約）がほしい → Text Generator',
            '選択テキストを書き換え・要約したい → Local GPT',
            'すでにBMO Chatbotを使っている → 更新は止まっています。Copilot Quick Chatで代替できます',
          ],
          cloudIf: [
            '大規模クラウドモデル並みの回答品質が必要 → クラウド事業者（小型ローカルモデルは劣ります）',
            'PCでローカルモデルが動かない → ノートの送信先を確認した上でホスト型モデル',
            '自前サーバーなしで外出先のスマホでAIを使いたい → クラウド事業者',
          ],
          quick: [
            'おすすめ構成：Smart Connections + Copilot for Obsidian',
            'テンプレート用：Text Generator',
            '選択テキスト操作用：Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '2つのプラグインは順番に入れてください。Copilotを設定する前にSmart Connectionsの初回索引を完了させると、索引作成とモデル読み込みがPCの資源を取り合いません。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'プラグイン比較表',
        content:
          '**5つのプラグインは、ボルト検索、生成内容、モバイルでの動作、メンテナンスで異なります。** Smart ConnectionsとCopilotは別の課題を解き、互いを補います。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'この5つの中で、ボルト全体の埋め込み索引を自分で作るのはSmart Connectionsです。他は渡したテキスト、リンク先ノート、ファイル検索、外部索引を使います。',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connectionsはボルト全体から関連ノートを見つけますが、無料のコア版にチャットはありません。チャットはCopilotが担います。Text Generator、Local GPT、BMO Chatbotは主に現在のノートや選択範囲で動きますが、Local GPTはリンク先ノートやPDFも取り込めます。',
          },
        ],
        columns: ['プラグイン', 'ボルト検索', '生成', 'モバイル同期', '最適用途'],
        rows: [
          {
            'プラグイン': 'Smart Connections',
            'ボルト検索': 'あり（独自のローカル索引）',
            '生成': 'なし（検索のみ）',
            'モバイル同期': 'モバイル対応・端末ごとに索引',
            '最適用途': '関連ノート',
          },
          {
            'プラグイン': 'Copilot for Obsidian',
            'ボルト検索': 'ファイル検索・意味検索はMiyo',
            '生成': 'あり（チャット、エージェント）',
            'モバイル同期': 'モバイルはQuick Chatのみ',
            '最適用途': 'ノートとの対話',
          },
          {
            'プラグイン': 'Text Generator',
            'ボルト検索': 'なし',
            '生成': 'あり（テンプレート）・2026年8月6日から更新なし',
            'モバイル同期': 'テンプレートは同期・モデル接続が必要',
            '最適用途': '繰り返しテンプレート',
          },
          {
            'プラグイン': 'Local GPT',
            'ボルト検索': 'リンク先ノートとPDF（RAG）',
            '生成': 'あり（選択範囲への操作）',
            'モバイル同期': 'AI Providersとモデルが必要',
            '最適用途': '素早いテキスト操作',
          },
          {
            'プラグイン': 'BMO Chatbot',
            'ボルト検索': 'なし',
            '生成': 'あり（チャット）・2024年から更新なし',
            'モバイル同期': 'モデル接続が必要',
            '最適用途': '既存のBMO利用者',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-ja.webp',
        imageCaption: 'Obsidian向けAIプラグイン5種の比較：Smart Connectionsはボルト全体を索引化し、Copilotはチャットとエージェント、Text Generatorはテンプレート、Local GPTは選択範囲の操作、BMO Chatbotは簡単なチャットを提供します。',
        callouts: [
          {
            type: 'tip',
            text: 'モバイルではSmart Connectionsは内蔵モデルで動きますが、チャットにはスマホがモデルに届く必要があります。方法は、(1) 固定LANアドレスの自宅PCでOllamaを動かし、localhostではなくそのIPを入力する、(2) Tailscaleなどのメッシュ VPNで外出先から接続する、(3) ローカルチャットは自宅Wi-Fiのみと割り切る、の3つです。',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: ボルトセマンティック検索',
        content:
          '**Smart Connectionsはボルトの埋め込み索引を作り、書いているノートに関連するノートを一覧表示します。** バージョン4はローカル埋め込みモデルを内蔵し、OllamaやAPIキーなしで導入直後から動きます。コアはソース公開型（source-available）で、追加機能はProプラグインとして販売されています。',
        items: [
          '**機能：** 意味の近いノートを示すConnectionsビューと、意味でボルトを検索するLookupビュー。',
          '**導入：** Settings → Community plugins → Browse → "Smart Connections" → Install + Enable。作者はBrian Petro。',
          '**モデル：** 既定のローカルモデルは設定不要です。埋め込みモデルはSmart Environment設定で変更できます。Ollamaを埋め込みプロバイダーにする機能はPro扱いです。',
          '**初回索引：** 旧CopilotのVault検索で測定（Ollamaのnomic-embed-text、Mac M3 Pro）：1,000ノート約2分、5,000で約10分、10,000で約25分、20,000で約75分。Smart Connectionsでは異なります。以後は変更分のみ再索引します。',
          '**保存先：** 索引はボルト内の`.smart-env/`です。Obsidian Syncはこの隠しフォルダを同期しないため、端末ごとに作ります。',
          '**最終更新：** バージョン4.7.2は2026年8月6日公開で、コードは2026年11月30日まで更新されています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '初回索引の前に、Smart Environment設定でアーカイブやエクスポートのフォルダを除外してください。索引が短くなり、古い出力が結果に出ません。',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: ボルトコンテキスト付きチャット',
        content:
          '**Copilot for Obsidianは、Smart Connectionsの無料コアにないチャットを提供します。** バージョン4はデスクトップのエージェント（OpenCode、Claude Code、Codex）が中心で、モバイルでも使える簡易なQuick Chatもあります。OpenCodeかQuick ChatにOllamaモデルを使う場合、有料プランは不要です。',
        items: [
          '**機能：** 許可を得てノートを読み書きするエージェントチャット、Quick Chat、選択テキスト用のQuick Ask、保存コマンド。',
          '**導入：** Settings → Community plugins → Browse → Logan Yang作の"Copilot" → Install + Enable。現行版は4.1.2（2026年12月9日）。',
          '**Ollama設定：** Settings → Copilot → BYOK → Add a provider → "Ollama" → `http://localhost:11434/v1`。エージェントチャットはSettings → Copilot → Basic → AgentsでOpenCodeを入手します。LM Studioも`http://localhost:1234/v1`で同様です。',
          '**ボルト検索：** エージェントは索引なしで単語やファイル名を見つけます。意味検索は別のローカルアプリMiyoを使います。無料のQuick Chatはボルトを自動検索せず、添付した文脈から答えます。',
          '**ローカル維持：** Claude Code、Codex、Copilotのホスト型モデルはプロンプトをクラウドに送ります。ノートを手元に置くならモデル選択でOllamaモデルを選んでください。',
          '**向いている人：** 会話、下書き、複数ノートの作業を一か所で行いたい人。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Copilot 3からの移行では、旧Vault QAモードと埋め込み設定がなくなり、旧索引ファイルは削除されます。先にボルトをバックアップし、意味検索が必要ならMiyoを接続してください。',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: テンプレート駆動生成',
        content:
          '**Text Generatorは、デイリーノートの展開、会議メモの要約、MOCの下書き、独自形式の出力といった繰り返し作業向けです。** テンプレートは変数付きMarkdownファイルで、どのノートにも適用できます。**2026年8月6日以降更新がありません（安定版の最新は2026年4月27日）。利用前に使用中のObsidianで動くか確認してください。**',
        items: [
          '**機能：** 独自のプロンプトテンプレートを、ローカルLLMで現在のノート（または選択範囲）に適用します。テンプレートではフロントマター変数、ノートのタイトル、選択テキストを使えます。',
          '**インストール:** 設定 → コミュニティプラグイン → 参照 → 「Text Generator」 → インストール+有効化。作成者: nhaouari。',
          '**Ollama設定：** Text Generatorの設定でOllamaまたはOpenAI互換のプロバイダーを選び、エンドポイントにOllamaサーバーのアドレス、モデル名に例えば`llama3.2:3b`を入力します。',
          '**テンプレート:** 設定フォルダ (例: `Templates/`) 内のMarkdownファイルとして保存されます。テンプレートは `{{title}}`、`{{selection}}`、`{{content}}` プレースホルダーを持つプロンプトです。',
          '**ホットキーワークフロー:** 特定のテンプレートにホットキーを割り当てます (Cmd/Ctrl+T → 「テンプレートから生成」 → テンプレート選択)。1つのキーストロークが現在のノートでテンプレートを実行します。',
          '**最適用途:** 何十回も行うワークフロー — 日次ジャーナルプロンプト、週間レビュー質問、会議要約、論文読み取りノート。',
        ],
        promptExamples: [
          {
            label: 'Text Generator テンプレート: 日次ノート要約作成者',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Text Generator テンプレート: MOC (コンテンツマップ) ジェネレータ',
            text: '---\nname: MOC下書き\n---\n次のノートリンクと1行要約の一覧からMap of Contentを作成してください。3〜5のテーマに分け、各テーマに1文の説明とノートリンクを付けてください。\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Text GeneratorのテンプレートとObsidian QuickAddを組み合わせると「日次レビュー」を作れます。1つのコマンドで今日のデイリーノートを開き、要約テンプレートを実行して結果を挿入します。日付の計算はTemplaterに任せられます。',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT：選択テキストへの操作',
        content:
          '**Local GPTはチャットサイドバーではなく、右クリックメニューやAction Paletteから選択テキストにAI操作を行います。** MITライセンスで無料、リンク先ノート、バックリンク、PDFを文脈にできます。モデルは別プラグインAI Providersから取得し、OllamaだけでなくOpenAI互換サービスにも対応するため、設定すればクラウドも使えます。',
        items: [
          '**機能：** 続きを書く、要約、誤字や文法の修正、タスク抽出、独自プロンプトの実行。',
          '**導入：** Settings → Community plugins → Browse → "Local GPT"と"AI Providers"の両方。作者はpfrankov。',
          '**Ollama設定：** Settings → AI Providersで`http://localhost:11434`のOllamaを追加し、Local GPTで選びます。',
          '**文脈：** リンク先ノート、バックリンク、PDF。開発者は英語にnomic-embed-text、他言語にbge-m3を推奨しています。',
          '**最終更新：** バージョン4.3.13（2026年10月26日）。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ノート本文を手元にとどめるには、AI Providersにローカルのプロバイダーだけを登録し、保存した各操作がどのモデルを使うか確認してください。Local GPTはクラウドを自動で遮断しません。',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: 軽量チャット',
        content:
          '**注意：BMO Chatbotは2024年9月12日以降更新がなく、保守されていない可能性が高いです。** 最新版2.3.3は2024年7月25日公開で、開発者は忙しくて更新できないと記しています。現在のノート向けの簡単なチャットサイドバーなので、新規導入には更新が続くプラグインを選んでください。',
        items: [
          '**機能：** 現在のノートを文脈にできるチャットサイドバー。プロファイルと保存プロンプトあり。',
          '**導入：** Settings → Community plugins → Browse → "BMO Chatbot" → Install + Enable。作者はlongy2k。',
          '**Ollama設定：** 設定にOllamaのREST API URLを入力してモデルを選びます。APIキーを入れればクラウドも使えます。',
          '**リスク：** 新しいObsidianやモデルの仕様への対応は期待できません。',
          '**代替：** 添付ノートの会話はCopilot Quick Chat、選択範囲の操作はLocal GPT。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '今BMO Chatbotが動いている場合は、不具合が出たときに移せるようプロンプトとプロファイルを控えておいてください。',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: '推奨コンボ: Smart Connections + Copilot',
        content:
          '**Smart ConnectionsとCopilot for Obsidianを入れ、CopilotにOllamaモデルを設定します。** 関連ノートを探す、ノートについて会話するという2つの主な作業を、自分のPCで動くモデルで行えます。',
        numberedItems: [
          '**Ollamaを導入：** macOSは`brew install ollama`、Windows / Linuxはollama.comから入手。`ollama pull llama3.2:3b`、エージェントチャット用には`ollama pull qwen3.5:4b`。Ollama埋め込みを求めるプラグイン用に`ollama pull nomic-embed-text`も任意で実行します。',
          '**Ollamaを起動：** 通常は導入後に常駐します。`curl http://localhost:11434/api/tags`でモデル一覧が返ることを確認します。',
          '**Smart Connectionsを導入**し、内蔵ローカルモデルにボルトを索引させます。エンドポイントは不要です。',
          '**Copilot for Obsidianを導入**し、Settings → Copilot → BYOKで`http://localhost:11434/v1`のOllamaを追加、AgentsでOpenCodeを入手してOllamaモデルを選びます。意味検索にはMiyoを接続します。',
          '**テスト：** ノートを開きConnectionsビューを確認し、書いたことのある話題をCopilotに尋ね、回答が実在のノートを指しているか確かめます。',
          '**任意：** テンプレートにはText Generator、選択操作にはLocal GPTを追加します。',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-ja.webp',
        imageCaption: 'Smart ConnectionsとCopilot for Obsidianの設定手順：Ollamaとモデルを入れ、localhost:11434で確認し、Smart Connectionsでボルトを索引化し、Copilotを/v1に接続してノートとのチャットを試します。',
        callouts: [
          {
            type: 'tip',
            text: 'エージェントチャットは長い指示とツール結果をモデルに送るため、コンテキストが短いとノートが忘れられたり無視されたりします。Ollamaの既定コンテキスト長はグラフィックメモリに応じて決まります。内容が抜ける場合は`OLLAMA_CONTEXT_LENGTH`で増やし、メモリ使用量の増加を見込んでください。',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'ワークフロー例: Daily Notes、MOCs、執筆支援',
        content:
          '**要約、構造化、振り返りの3つの作業で組み合わせを活かせます。** Smart Connectionsが関連ノートを示し、Copilotが下書きし、Text Generatorがテンプレートを追加します。',
        items: [
          '**デイリーノート要約：** 本文を選択してQuick Askを開き、決定、障害、明日の行動を3項目で依頼します。プロンプトはコマンドとして保存します。',
          '**MOC下書き：** Connectionsビューで関連ノートを確認し、Copilot Chatで指定して3〜5グループのMap of Contentを依頼します。保存前に見直します。',
          '**抜けている視点：** Copilot Chatに「[テーマ]のノートを踏まえ、欠けている視点は？」と尋ね、実際に読んだノートを確認します。',
          '**週次レビュー：** Text GeneratorのテンプレートかCopilotコマンドで直近7日のノートを進捗、障害、テーマにまとめます。',
          '**読書ノート：** 元のノートを開き、間隔反復用の問答を3組作らせます。',
          '**眠っているノートをつなぐ：** Connectionsビューは何か月も開いていない関連ノートを示し、過去と現在を結びつけるきっかけになります。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '毎日Smart Connectionsを確認する習慣は役立ちます。朝にデイリーノートを開き、Connectionsビューで過去の関連ノートを見ます。同じテーマの忘れていたノートが見つかることがあります。',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'モバイル同期: Obsidian Sync vs iCloud vs Git',
        content:
          '**Obsidian Mobileで大事なのは、プラグインがスマホで動くか、スマホがモデルに届くかの2点です。** Smart Connectionsの索引は同期で最も扱いにくい部分です。',
        items: [
          '**Obsidian Sync（有料）：** ノートと設定フォルダ`.obsidian`は同期しますが、他の隠しフォルダは同期しません。`.smart-env/`はコピーされず、端末ごとに索引を作ります。',
          '**iCloud Drive：** `.smart-env/`もボルトと一緒にコピーされる場合があります。頻繁に変わる生成ファイルが多いので競合に注意し、結果がおかしければ再索引してください。',
          '**Git：** `.smart-env/`を`.gitignore`に入れて索引ファイルを履歴から外し、端末ごとに索引を作ります。',
          '**スマホからOllama：** Ollamaは既定で`127.0.0.1:11434`のみ待ち受けます。`OLLAMA_HOST=0.0.0.0:11434`でネットワークから届くようになるので、プラグインにPCのLAN IP（例`192.168.1.20`）を入力します。Ollamaに認証はないため、信頼できるネットワークでのみ行ってください。',
          '**メッシュVPN：** Tailscaleなどを使えば、Ollamaをインターネットに公開せず外出先から自宅PCに届きます。',
          '**モバイルで動くもの：** Smart Connectionsはモバイル対応をうたっていますが、大きなボルトの初回索引は遅くなります。CopilotはモバイルでQuick Chatのみ、エージェントチャットはデスクトップ専用です。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'どの同期方法でも、Smart Connectionsの索引が確実に移るとは考えないでください。`.smart-env/`は端末ごとに作り直せるキャッシュとして扱います。',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'ボルトスケール: 1K、5K、10K、20Kノート',
        content:
          '**索引時間はボルトの規模とともに増え、時間がかかるのは初回です。** 下の値はMac M3 Pro（16 GBユニファイドメモリ）で`nomic-embed-text`埋め込みとLlama 3.2 3Bチャット、旧CopilotのプラグインVault検索を使って測定しました。Smart Connections 4とCopilot 4は既定の仕組みが異なるため、規模感の目安として見てください。',
        columns: ['ボルトサイズ', '初回インデックス（旧Copilot検索）', '変更ごと再インデックス', 'チャットレイテンシ (Copilot)', 'ノート'],
        rows: [
          { 'ボルトサイズ': '1,000ノート', '初回インデックス（旧Copilot検索）': '~2分', '変更ごと再インデックス': '<1秒', 'チャットレイテンシ (Copilot)': '~1-2秒最初トークン', 'ノート': 'モダンハードウェアで快適。' },
          { 'ボルトサイズ': '5,000ノート', '初回インデックス（旧Copilot検索）': '~10分', '変更ごと再インデックス': '<1秒', 'チャットレイテンシ (Copilot)': '~1-2秒最初トークン', 'ノート': 'ほとんどのナレッジワーカーのスイートスポット。' },
          { 'ボルトサイズ': '10,000ノート', '初回インデックス（旧Copilot検索）': '~25分', '変更ごと再インデックス': '~1-2秒', 'チャットレイテンシ (Copilot)': '~2-3秒最初トークン', 'ノート': 'まだ完全に使用可能; 速度低下を気づいたら分割を考慮。' },
          { 'ボルトサイズ': '20,000ノート', '初回インデックス（旧Copilot検索）': '~75分', '変更ごと再インデックス': '~2-4秒', 'チャットレイテンシ (Copilot)': '~3-5秒最初トークン', 'ノート': '初回インデックスを夜間に計画します。インデックスのディスク使用量 ~800MB-1.2GB（旧Copilot検索）。' },
          { 'ボルトサイズ': '50,000+ノート', '初回インデックス（旧Copilot検索）': '4-8時間', '変更ごと再インデックス': '~5-10秒', 'チャットレイテンシ (Copilot)': '~5-10秒最初トークン', 'ノート': '実用的限界。品質が速度より重要な場合はサブボルトまたはmxbai-embed-largeへのアップグレードを考慮。' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ボルト規模の影響は日常利用より初回索引に大きく出ます。以後は変更ノートだけを再処理するためです。大きなボルトでは初回索引を夜間に実行してください。',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Obsidian向けのその他のローカルAIプラグイン',
        content: '**ObsidianのローカルAIを検索すると他に3つのプラグインが出てきます。PromptQuorumはこれらを試していません。** 説明は各プラグインの掲載内容に基づきます。',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper)：** Ollama、LM Studio、その他OpenAI互換サーバーでノートとの会話、関連ノート、テキスト操作。バージョン2.6.2（2026年10月13日）、MITライセンス。',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub)：** Ollama、LM Studio、vLLM、AnythingLLMとの会話、ローカル埋め込み索引、ワークフロー自動化。バージョン0.25.6（2026年12月13日）、MITライセンス。',
          '**[Grimoire](https://github.com/sandsaber/Grimoire)：** OpenCode、Claude Code、CodexなどのコマンドラインエージェントをObsidian内で動かします。デスクトップ専用で、モデル自体は提供しません。バージョン2.0.19（2026年12月12日）、MITライセンス。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '**Obsidian Syncが索引をコピーすると思い込む。** `.smart-env/`は隠しフォルダで同期されません。端末ごとに索引を作らせます。',
          '**Git管理のボルトに`.smart-env/`を含める。** 生成ファイルは頻繁に変わり履歴が膨らみます。`.gitignore`に追加します。',
          '**スマホで`localhost`を指定する。** スマホ上のlocalhostはスマホ自身です。PCのLAN IPかメッシュVPNのアドレスを使います。',
          '**意図せずクラウドモデルを選ぶ。** CopilotもLocal GPTもクラウドを使えます。私的なノートの会話前にモデルを確認します。',
          '**コンテキストを短いままにする。** 回答がノートの一部を無視するなら、Ollamaのコンテキスト長を増やすか添付ノートを減らします。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'リソース',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections)と[Smart Environment設定](https://smartconnections.app/smart-environment/settings/)。',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot)（LLMプロバイダーとボルト検索の文書を含む）。',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin)。',
          'Local GPTとAI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt)、[github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers)。',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot)。',
          'Ollama — [ollama.com](https://ollama.com)、[モデルライブラリ](https://ollama.com/library)、[FAQ](https://docs.ollama.com/faq)。',
          'Obsidian Sync — [同期されるファイル](https://help.obsidian.md/sync/settings)。',
          'その他のプラグイン — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper)、[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub)、[Grimoire](https://github.com/sandsaber/Grimoire)。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Obsidianに最適なローカルLLMは何ですか？',
            a: '唯一の最適解はありません。16 GBのPCでのチャットと要約ならLlama 3.2 3BとPhi-4 Miniが軽い出発点で、ツールを呼ぶエージェントチャットにはQwen3.5 4Bのような新しいモデルを試してください。RAM 8 GBならQwen3.5 2Bです。Smart Connectionsは独自の埋め込みモデルを持ち、Ollamaの埋め込みを使うプラグインはnomic-embed-textやbge-m3を利用できます。PromptQuorumはObsidian内でQwen3.5を比較していないので、自分のノートで試してください。',
          },
          {
            q: 'どのObsidianプラグインがOllamaで最高に機能しますか?',
            a: '多くの人には、関連ノート用のSmart Connectionsとチャット用のCopilot for Obsidianです。CopilotはSettings → Copilot → BYOKで`http://localhost:11434/v1`のOllamaに接続します。Smart Connectionsは自前のローカルモデルで動き、Ollama接続は不要です。テンプレートにはText Generator、選択テキスト操作にはLocal GPTを追加します。',
          },
          {
            q: 'プラグインは10,000ノートボルトを処理できますか?',
            a: 'はい。Mac M3 ProでOllamaのnomic-embed-textを使うと、旧CopilotのVault検索で測定した10,000ノートの初回索引は約25分、以後の変更は約1〜2秒でした。20,000ノートは約75分、50,000以上は4〜8時間かかるか分割を検討します。Smart Connectionsでは時間が異なります。',
          },
          {
            q: 'これらプラグインはモバイルに同期しますか?',
            a: 'プラグインと設定は同期できますが、`.smart-env/`は隠しフォルダのためSmart Connectionsの索引はObsidian Syncで移りません。端末ごとに作ります。スマホからOllamaモデルを使うには自宅ネットワークかTailscaleなどのメッシュVPN経由で接続します。',
          },
          {
            q: '複数AI プラグインを一緒に使用できますか?',
            a: 'はい。Smart ConnectionsとCopilotは役割が違うので相性が良く、Text GeneratorやLocal GPTも追加できます。チャット系を複数入れる利点は少ないので1つに絞ります。',
          },
          {
            q: 'ノート内での執筆にはどのプラグインが最高ですか?',
            a: '選択テキストにはCopilotのQuick AskかLocal GPT。「会議メモを毎回要約する」のような定型出力はText Generatorのテンプレートか保存したCopilotコマンドです。',
          },
          {
            q: 'ボルト全体でどう prompt しますか?',
            a: 'デスクトップのCopilot Chatを使います。エージェントがファイルを検索し、ローカルアプリMiyoがあれば意味検索も可能です。小型モデルには関連ノートを添付すると回答が良くなります。Smart Connectionsはノート探しに役立ちますが、無料コアはまとめた回答を書きません。',
          },
          {
            q: 'これらを日次ジャーナリングに使用できますか?',
            a: 'はい。今日のノートを開くとSmart Connectionsビューが関連ノートを示し、夜にテンプレートやコマンドで決定、障害、行動に要約する使い方が便利です。',
          },
          {
            q: 'プラグインはObsidian更新を生き残りますか?',
            a: '常にそうとは限りません。Copilot、Smart Connections、Local GPTは2026年後半に更新されています。Text Generatorは2026年8月6日以降、BMO Chatbotは2024年9月12日以降更新がありません。利用前にGitHubのリリースとIssueを確認してください。',
          },
          {
            q: 'これらのプラグインで最も使われているのはどれですか？',
            a: 'Obsidianのプラグインダウンロード統計では、Copilotは400万超、Smart Connectionsは100万超、Text Generatorは50万超です。BMO Chatbotはずっと少数です。ダウンロード数は普及度であり、品質や現在の保守状況ではありません。',
          },
          {
            q: 'AIプラグインを別マシンで実行できますか?',
            a: 'はい。自宅の高性能PCでOllamaを動かし、`OLLAMA_HOST=0.0.0.0:11434`を設定して、そのLANアドレス（例`http://192.168.1.20:11434/v1`）をプラグインに入力します。ノートPCからでも大きなモデルを使えます。信頼できるネットワークでのみ使い、外部からはTailscaleなどのメッシュVPNを利用してください。',
          },
          {
            q: 'Grimoireプラグインでローカルモデルをボルト検索に使えますか？',
            a: 'Grimoire自体はモデルも埋め込みも提供しません。コマンドラインエージェントを操作するため、ローカルモデルはOpenCodeとOllamaのように各ツール側で設定し、ツール呼び出し対応が必要です。ローカルモデルで意味検索をするには、Smart ConnectionsやLocal LLM Hubのように索引を作るプラグインを使ってください。PromptQuorumはGrimoireを試していません。',
          },
          {
            q: 'ローカルモデルがノートの一部を無視するのはなぜですか？',
            a: '多くはコンテキストが短すぎるためです。Ollamaは既定の長さをグラフィックメモリから決め、約4,000トークンになることもあります。`OLLAMA_CONTEXT_LENGTH`を増やしてOllamaを再起動するか、添付ノートを減らしてください。長いほどメモリが必要です。',
          },
          {
            q: 'ObsidianでOllamaの代わりにLM Studioを使えますか？',
            a: 'はい。LM Studioでモデルを読み込み、ローカルサーバーを起動して、プラグインに`http://localhost:1234/v1`を指定します。CopilotにはLM Studio用のプロバイダーがあります。CORSエラーが出る場合はLM Studioのサーバー設定でCORSを有効にしてください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連リーディング',
        items: [
          '[ObsidianとLogseqのAIノートプラグイン比較](/ja/power-local-llm/obsidian-logseq-ai-plugins) — Smart Connections、Copilot for Obsidian、Text Generator、logseq-copilot、BMO Chatbotがそれぞれ何向けで、何に向かないか。',
          '[LogseqとJoplinでのローカルLLM](/ja/power-local-llm/local-llm-with-logseq-and-joplin) — ObsidianよりLogseqやJoplinを好むリーダーの関連オープンソース代替案。',
          '[ローカルLLM個人ナレッジベース2026](/ja/power-local-llm/local-llm-personal-knowledge-base) — Obsidianが流入する広いPKBアーキテクチャ; RAG層、タギング戦略、10K項目ワークフロー対応。',
          '[30分でPDFへのローカルRAGを構築 (Ollama + AnythingLLM)](/ja/power-local-llm/local-rag-on-your-pdfs-step-by-step) — 埋め込みと検索の基礎。Smart Connectionsのような意味検索プラグインの考え方が分かります。',
          '[ローカルLLMsで小説とスクリーンプレイを起草 (2026)](/ja/power-local-llm/local-llm-screenwriting-and-novel-drafting) — ロングフォーム執筆用起草レイヤーとしてのObsidian。',
          '[最高のローカルLLMs 2026](/ja/local-llms/best-local-llms) — これらプラグインの背後のチャットとエンベディングモデルを選ぶための広いモデル機関。',
          '[ローカルLLMソフトウェアディレクトリ2026](/ja/directory) — Ollama、Smart Connections、Copilot、このスタックの他のコンポーネントのディレクトリリスティング。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama:5 个本地大模型插件（2026）',
    seoTitle: 'Obsidian搭配Ollama本地大模型插件推荐2026',
    intro:
      '在 Obsidian 中搭建本地 LLM，可以从 Ollama、一个小型聊天模型（如 Llama 3.2 3B 或 Phi-4 Mini）和两个插件开始：用 Smart Connections 查找相关笔记，用 Copilot for Obsidian 聊天。本指南从库搜索、聊天与文本操作、可定制性、移动端表现和维护状态比较五个插件：Smart Connections、Copilot for Obsidian、Text Generator、Local GPT 和 BMO Chatbot。其中两个（Text Generator 和 BMO Chatbot）已超过三个月没有更新，依赖它们前请先确认。',
    metaDescription:
      'Obsidian搭配Ollama本地大模型插件推荐2026：Smart Connections、Copilot、Text Generator、Local GPT、BMO Chatbot实测对比。',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-zh.webp',
    twitterDescription:
      '2026 年最佳 Obsidian + Ollama 本地大模型组合：Smart Connections（语义库搜索）+ Copilot for Obsidian（聊天）。全部 5 个插件实测。移动同步注意事项。',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4（16+ GB 统一内存）',
      '配备 RTX 3060 12GB 或 RTX 4060 8GB 的 PC',
      '配备 16GB RAM 的 PC（仅 CPU 备选方案）',
    ],
    audience:
      'Obsidian 高级用户、知识工作者、研究人员和作家，运行 1000–20000 条笔记的库，需要 AI 功能但不想将笔记发送到云服务。',
    readTime: '14 分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Obsidian 本地大模型插件',
    targetKeywords: [
      'obsidian local llm',
      'obsidian ollama plugin',
      'smart connections obsidian local',
      'copilot for obsidian local',
      'obsidian second brain ai',
      'obsidian plugin private llm',
    ],
    leadAnswerBlock:
      '**对大多数 Obsidian 用户，建议安装 Smart Connections 查找相关笔记、安装 Copilot for Obsidian 聊天，并让 Copilot 连接本地 Ollama 服务器。** Smart Connections 使用内置的本地嵌入模型建立索引，无需 Ollama 和 API 密钥。Copilot 4 在 Settings → Copilot → BYOK 中填写 `http://localhost:11434/v1` 连接 Ollama；桌面端的智能体聊天用文件工具查找库内容，按语义搜索则需要单独的本地应用 Miyo。模板生成可用 Text Generator，但它自 2026 年 8 月起没有更新。Smart Connections 的索引位于隐藏文件夹 `.smart-env/`，Obsidian Sync 不会同步它，因此每台设备要各自建立索引。',
    quickAnswerTop: {
      zh: {
        question: '2026 年本地大模型的最佳 Obsidian 插件组合是什么？',
        answer:
          '推荐组合是 Smart Connections 加 Copilot for Obsidian。Smart Connections 用内置本地嵌入模型显示相关笔记并提供语义查找。Copilot 提供聊天，以 Ollama 作为自带提供方：桌面端智能体聊天可搜索库内文件，本地应用 Miyo 增加语义搜索。Text Generator 提供模板，Local GPT 对选中文本执行操作。BMO Chatbot 仍可安装，但 2024 年后未更新。聊天和摘要可用 Llama 3.2 3B 或 Phi-4 Mini；需要调用工具的智能体聊天，可试用支持工具的较新模型，如 Qwen3.5 4B。',
        bullets: [
          'Smart Connections — 内置本地嵌入模型的相关笔记与语义查找。',
          'Copilot for Obsidian — 聊天与智能体；把 Ollama 作为提供方接入。',
          'Text Generator — 重复任务模板。2026 年 8 月起无更新。',
          'Local GPT — 对选中文本执行操作，可引用链接笔记和 PDF。',
          'BMO Chatbot — 针对当前笔记的简单聊天。2024 年起无更新。',
          'Ollama 模型：Llama 3.2 3B 或 Phi-4 Mini（轻量聊天）、Qwen3.5 4B（工具）、nomic-embed-text 或 bge-m3（嵌入）。',
          '移动端：Obsidian Sync 不复制 .smart-env/，每台设备各自建立索引。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '关键要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '您应该安装哪个插件组合？', anchor: '#which-plugins' },
      { label: '插件对比表', anchor: '#comparison-table' },
      { label: 'Smart Connections：语义库搜索', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian：库上下文聊天', anchor: '#copilot' },
      { label: 'Text Generator：模板驱动生成', anchor: '#text-generator' },
      { label: 'Local GPT：对选中文本执行操作', anchor: '#local-gpt' },
      { label: 'BMO Chatbot：轻量级聊天', anchor: '#bmo-chatbot' },
      { label: '推荐组合：Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: '示例工作流：每日笔记、MOC、写作辅助', anchor: '#workflows' },
      { label: '移动同步：Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: '库规模：1K、5K、10K、20K 笔记', anchor: '#vault-scale' },
      { label: 'Obsidian 的其他本地 AI 插件', anchor: '#other-plugins' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**大多数用户推荐 Smart Connections + Copilot for Obsidian。** Smart Connections 用内置本地嵌入模型查找相关笔记；Copilot 负责聊天，并可使用 Ollama 提供的本地模型。',
          '**安装前先看维护情况。** BMO Chatbot 自 2024 年 9 月起没有更新，开发者表示没有时间维护。Text Generator 自 2026 年 8 月起没有更新。Smart Connections、Copilot 和 Local GPT 在 2026 年 10 月至 12 月间有更新。',
          '**Copilot 4 改变了本地设置方式。** 在 Settings → Copilot → BYOK 中以 `http://localhost:11434/v1` 添加 Ollama。插件内的旧索引已取消，语义搜索改由 Miyo 应用提供。',
          '**Obsidian Sync 不会带走 Smart Connections 的索引。** 索引存放在 `.smart-env/`，Obsidian Sync 跳过以点开头的文件夹，因此各设备要自行建立。',
          '**文本工作由 Text Generator 和 Local GPT 承担。** Text Generator 运行 Markdown 模板；Local GPT 通过右键菜单或命令面板处理选中文本。',
          '**库规模（Ollama 的 nomic-embed-text，使用旧版 Copilot 库搜索测得）：** 在 Mac M3 Pro 上，1,000 篇约 2 分钟，5,000 篇约 10 分钟，10,000 篇约 25 分钟，20,000 篇约 75 分钟。使用 Smart Connections 时耗时不同。',
          '**模型：** 轻量聊天用 Llama 3.2 3B 或 Phi-4 Mini，智能体聊天用 Qwen3.5 4B 等支持工具的模型；插件要求 Ollama 嵌入模型时用 nomic-embed-text（768 维）或适合非英文笔记的 bge-m3。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**涵盖插件：** Smart Connections、Copilot for Obsidian、Text Generator、Local GPT、BMO Chatbot。',
          '**LLM 后端：** Ollama 或 LM Studio，两者都能在本机提供兼容 OpenAI 的端点。',
          '**默认端点：** Ollama `http://localhost:11434/v1`，LM Studio `http://localhost:1234/v1`。',
          '**聊天模型：** Llama 3.2 3B（约 2 GB）、Phi-4 Mini（约 2.5 GB）、Qwen3.5 4B（约 3.3 GB）；8 GB 内存用 Qwen3.5 2B。',
          '**嵌入模型：** Smart Connections 自带；调用 Ollama 的插件可用 nomic-embed-text、mxbai-embed-large 或 bge-m3。',
          '**最近更新：** Copilot 4.1.2（2026 年 12 月 9 日）、Smart Connections（2026 年 11 月 30 日）、Local GPT 4.3.13（2026 年 10 月 26 日）、Text Generator（2026 年 8 月 6 日）、BMO Chatbot（2024 年 9 月 12 日）。',
          '**移动端：** Smart Connections 和 Copilot Quick Chat 可在 Obsidian Mobile 运行；Copilot 智能体聊天仅限桌面。手机只能通过家庭网络或组网 VPN 访问 Ollama。',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: '您应该安装哪个插件组合？',
        content:
          '**大多数 Obsidian 用户：安装 Smart Connections（相关笔记和语义查找）与 Copilot for Obsidian（聊天）。** 需要模板生成再加 Text Generator；主要改写和摘要选中文本则加 Local GPT。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '安装 Smart Connections 和 Copilot for Obsidian，让 Copilot 连接 localhost:11434 上的 Ollama，即可用本机运行的模型查找相关笔记并围绕它们聊天。',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian 加 AI 是两件事：找相关笔记（“还有哪些笔记涉及这个想法？”）和围绕笔记聊天（“上个季度我写过什么？”）。前者由 Smart Connections 用自带小模型完成，后者由 Copilot 用你指定的模型完成。使用 Ollama 时，提示在你自己的电脑上处理。只有需要模板或快捷操作时再加 Text Generator 或 Local GPT。',
          },
        ],
        decisionBlock: {
          title: '决策：选择哪个 Obsidian 插件？',
          localIf: [
            '想要相关笔记和语义搜索 → Smart Connections',
            '想要能处理笔记的聊天侧栏 → Copilot for Obsidian',
            '想要模板生成（日记、会议摘要） → Text Generator',
            '想改写或摘要选中文本 → Local GPT',
            '已在使用 BMO Chatbot → 注意它已停止更新；Copilot Quick Chat 可完成同样任务',
          ],
          cloudIf: [
            '需要大型云端模型的回答质量 → 云服务（小型本地模型能力较弱）',
            '电脑运行不了本地模型 → 托管模型，先确认笔记会发送到哪里',
            '想在外面用手机上的 AI 且没有自己的服务器 → 云服务',
          ],
          quick: [
            '推荐组合：Smart Connections + Copilot for Obsidian',
            '模板：Text Generator',
            '选中文本操作：Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '两个插件请依次安装。先让 Smart Connections 完成首次索引再配置 Copilot，避免索引与模型加载同时争用电脑资源。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '插件对比表',
        content:
          '**五个插件在库搜索、生成内容、移动端表现和维护上各不相同。** Smart Connections 和 Copilot 解决不同问题，彼此互补。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '这五个插件中，Smart Connections 会为整个库自建嵌入索引；其他插件使用你提供的文本、链接笔记、文件搜索或外部索引。',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connections 在整个库中查找相关笔记，但免费核心版没有聊天，聊天由 Copilot 提供。Text Generator、Local GPT 和 BMO Chatbot 主要处理当前笔记或选区，不过 Local GPT 也能带入链接笔记和 PDF。',
          },
        ],
        columns: ['插件', '库搜索', '生成', '移动同步', '最适合'],
        rows: [
          {
            '插件': 'Smart Connections',
            '库搜索': '有（自建本地索引）',
            '生成': '无（仅搜索）',
            '移动同步': '支持移动端；各设备单独索引',
            '最适合': '相关笔记',
          },
          {
            '插件': 'Copilot for Obsidian',
            '库搜索': '文件搜索；语义搜索需 Miyo',
            '生成': '有（聊天、智能体、Quick Ask）',
            '移动同步': '移动端仅 Quick Chat',
            '最适合': '与笔记对话',
          },
          {
            '插件': 'Text Generator',
            '库搜索': '无',
            '生成': '有（模板）；2026年8月6日起无更新',
            '移动同步': '模板可同步；需能访问模型',
            '最适合': '可重复模板',
          },
          {
            '插件': 'Local GPT',
            '库搜索': '链接笔记和 PDF（RAG）',
            '生成': '有（处理选区）',
            '移动同步': '需 AI Providers 和模型',
            '最适合': '快捷文本操作',
          },
          {
            '插件': 'BMO Chatbot',
            '库搜索': '无',
            '生成': '有（聊天）；2024年起无更新',
            '移动同步': '需能访问模型',
            '最适合': '现有 BMO 用户',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-zh.webp',
        imageCaption: '五个 Obsidian AI 插件比较：Smart Connections 索引整个库，Copilot for Obsidian 提供聊天与智能体，Text Generator 运行模板，Local GPT 处理选区，BMO Chatbot 提供简单聊天。',
        callouts: [
          {
            type: 'tip',
            text: '在移动端，Smart Connections 可用内置模型运行，但聊天需要手机能访问模型。做法：(1) 在固定局域网地址的家用电脑上运行 Ollama，在插件中填该 IP 而非 localhost；(2) 用 Tailscale 等组网 VPN 在外访问；(3) 接受本地聊天仅在家中 Wi-Fi 下可用。',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections：语义库搜索',
        content:
          '**Smart Connections 为你的库建立嵌入索引，并列出与正在编写笔记相关的笔记。** 第 4 版自带本地嵌入模型，安装即用，无需 Ollama 或 API 密钥。核心版源代码可见（source-available），扩展功能以 Pro 插件出售。',
        items: [
          '**功能：** Connections 视图显示语义相关的笔记，Lookup 视图按语义搜索整个库。',
          '**安装：** Settings → Community plugins → Browse → "Smart Connections" → Install + Enable。作者 Brian Petro。',
          '**模型：** 默认本地模型无需配置。嵌入模型可在 Smart Environment 设置中更换；用 Ollama 作嵌入提供方列为 Pro 功能。',
          '**首次索引：** 使用旧版 Copilot 库搜索测得（Ollama 的 nomic-embed-text，Mac M3 Pro）：1,000 篇约 2 分钟，5,000 篇约 10 分钟，10,000 篇约 25 分钟，20,000 篇约 75 分钟。Smart Connections 耗时不同。之后只重新索引改动部分。',
          '**存储：** 索引在库内的 `.smart-env/`。Obsidian Sync 不同步这个隐藏文件夹，各设备自行建立。',
          '**最近更新：** 4.7.2 版发布于 2026 年 8 月 6 日，代码更新持续到 2026 年 11 月 30 日。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '首次索引前，在 Smart Environment 设置中排除归档和导出文件夹，索引更快，结果里也不会出现旧导出文件。',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian：库上下文聊天',
        content:
          '**Copilot for Obsidian 提供 Smart Connections 免费核心版缺少的聊天。** 第 4 版在桌面端以智能体（OpenCode、Claude Code、Codex）为核心，另有移动端也能用的简易 Quick Chat。用 OpenCode 或 Quick Chat 搭配 Ollama 模型，无需付费套餐。',
        items: [
          '**功能：** 经你授权读写笔记的智能体聊天、Quick Chat、针对选中文本的 Quick Ask 和保存的命令。',
          '**安装：** Settings → Community plugins → Browse → Logan Yang 的 "Copilot" → Install + Enable。当前版本 4.1.2（2026 年 12 月 9 日）。',
          '**配置 Ollama：** Settings → Copilot → BYOK → Add a provider → "Ollama" → `http://localhost:11434/v1`。智能体聊天需在 Settings → Copilot → Basic → Agents 下载 OpenCode。LM Studio 用 `http://localhost:1234/v1` 同样可行。',
          '**搜索库：** 智能体无需索引即可查找词语和文件名。语义搜索使用单独的本地应用 Miyo。免费的 Quick Chat 不会自动搜索库，只依据你附加的内容回答。',
          '**保持本地：** Claude Code、Codex 和 Copilot 托管模型会把提示发送到云端。若笔记要留在本机，请在模型列表中选择 Ollama 模型。',
          '**适合：** 想在一处聊天、起草并跨笔记工作的用户。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '从 Copilot 3 升级？旧的 Vault QA 模式和嵌入设置已取消，Copilot 会删除旧索引文件。请先备份库，需要语义搜索时再连接 Miyo。',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator：模板驱动生成',
        content:
          '**Text Generator 面向重复任务：扩写日记、会议摘要、MOC 草稿和自定义输出格式。** 模板是带变量的 Markdown 文件，可用于任何笔记。**2026 年 8 月 6 日起没有更新（最新稳定版为 2026 年 4 月 27 日）：依赖它前请确认能在你的 Obsidian 版本上运行。**',
        items: [
          '**功能：** 用本地 LLM 对当前笔记（或选区）运行自定义提示模板。模板可使用 frontmatter 变量、笔记标题和选中文本。',
          '**安装：** 设置 → 社区插件 → 浏览 → "Text Generator" → 安装 + 启用。作者：nhaouari。',
          '**配置 Ollama：** 在 Text Generator 设置中选择 Ollama 或兼容 OpenAI 的提供方，端点填 Ollama 服务器地址，并填写模型名，例如 `llama3.2:3b`。',
          '**模板：** 存储为配置文件夹中的 Markdown 文件（例如 `Templates/`）。模板只是一个提示，带有 `{{title}}`、`{{selection}}`、`{{content}}` 占位符。',
          '**热键工作流：** 将热键分配给特定模板（Cmd/Ctrl+T → "从模板生成" → 选择模板）。一个按键在当前笔记上运行您的模板。',
          '**最适合：** 您做过数十次的工作流——每日日记提示、每周回顾问题、会议笔记摘要、论文阅读笔记。',
        ],
        promptExamples: [
          {
            label: 'Text Generator 模板：每日笔记摘要器',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Text Generator 模板：MOC（内容地图）生成器',
            text: '---\nname: MOC 草稿\n---\n根据下面的笔记链接和一句话摘要列表生成 Map of Content。分成 3–5 个主题组，每组附一句说明和组内笔记链接。\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '可以把 Text Generator 模板与 Obsidian QuickAdd 组合成“每日回顾”：一条命令打开当天日记、运行摘要模板并插入结果。日期计算可交给 Templater。',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT：对选中文本执行操作',
        content:
          '**Local GPT 通过右键菜单或 Action Palette 对选中文本执行 AI 操作，而不是聊天侧栏。** 它以 MIT 许可免费提供，可加入链接笔记、反向链接和 PDF 作为上下文。模型来自单独的 AI Providers 插件，它支持 Ollama，也支持兼容 OpenAI 的服务，因此只要配置就可能使用云端。',
        items: [
          '**功能：** 续写、摘要、修正拼写语法、提取待办，或对选区运行自定义提示。',
          '**安装：** Settings → Community plugins → Browse → "Local GPT" 和 "AI Providers"。作者 pfrankov。',
          '**配置 Ollama：** Settings → AI Providers 中添加 `http://localhost:11434` 的 Ollama，再在 Local GPT 中选用。',
          '**上下文：** 链接笔记、反向链接和 PDF。开发者建议英文用 nomic-embed-text，其他语言用 bge-m3。',
          '**最近更新：** 4.3.13 版（2026 年 10 月 26 日）。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '要让笔记内容留在本机，只在 AI Providers 中配置本地提供方，并检查每个保存的操作使用哪个模型。Local GPT 不会替你屏蔽云端提供方。',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot：轻量级聊天',
        content:
          '**警告：BMO Chatbot 自 2024 年 9 月起没有更新，很可能无人维护。** 最新版 2.3.3 发布于 2024 年 7 月 25 日，开发者写道自己太忙无法更新。它是针对当前笔记的简单聊天侧栏；新安装请选择仍在维护的插件。',
        items: [
          '**功能：** 可把当前笔记作为上下文的聊天侧栏，支持角色配置和保存的提示。',
          '**安装：** Settings → Community plugins → Browse → "BMO Chatbot" → Install + Enable。作者 longy2k。',
          '**配置 Ollama：** 在插件设置中填写 Ollama 的 REST API 地址并选择模型。添加 API 密钥后也可使用云端。',
          '**风险：** 不能指望适配新版 Obsidian 或新的模型接口。',
          '**替代：** 围绕附加笔记聊天用 Copilot Quick Chat，处理选区用 Local GPT。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果 BMO Chatbot 现在还能用，请备份提示和配置，出问题时可迁移到其他插件。',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: '推荐组合：Smart Connections + Copilot',
        content:
          '**安装 Smart Connections 和 Copilot for Obsidian，并为 Copilot 配置 Ollama 模型。** 这样就能用本机运行的模型完成两项常见任务：查找相关笔记并围绕它们聊天。',
        numberedItems: [
          '**安装 Ollama：** macOS 用 `brew install ollama`，Windows / Linux 从 ollama.com 下载。拉取模型：`ollama pull llama3.2:3b`，智能体聊天可用 `ollama pull qwen3.5:4b`。插件需要 Ollama 嵌入模型时可选 `ollama pull nomic-embed-text`。',
          '**启动 Ollama：** 安装后通常作为后台服务运行。确认 `curl http://localhost:11434/api/tags` 返回你的模型。',
          '**安装 Smart Connections**，让内置本地模型为库建立索引。无需端点。',
          '**安装 Copilot for Obsidian**，在 Settings → Copilot → BYOK 中以 `http://localhost:11434/v1` 添加 Ollama，在 Agents 下载 OpenCode 并选择 Ollama 模型。需要语义搜索则连接 Miyo。',
          '**测试：** 打开笔记查看 Connections 视图，再就你写过的主题提问 Copilot，确认回答链接到真实笔记。',
          '**可选：** 用 Text Generator 做模板，或用 Local GPT 处理选区。',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-zh.webp',
        imageCaption: 'Smart Connections 与 Copilot for Obsidian 设置流程：安装 Ollama 和模型，在 localhost:11434 验证，用 Smart Connections 索引库，把 Copilot 连接到 /v1 端点，然后测试与笔记对话。',
        callouts: [
          {
            type: 'tip',
            text: '智能体聊天会向模型发送很长的指令和工具结果，上下文太短时笔记会被遗忘或忽略。Ollama 按显存决定默认上下文长度；若回答遗漏内容，用 `OLLAMA_CONTEXT_LENGTH` 调大，并预留更多内存。',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: '示例工作流：每日笔记、MOC、写作辅助',
        content:
          '**三类工作能体现组合价值：摘要、整理和回顾。** Smart Connections 找出相关笔记，Copilot 起草，Text Generator 可补充模板。',
        items: [
          '**日记摘要：** 选中正文，打开 Quick Ask，要求用三点列出决定、阻碍和明日行动。把提示保存为命令。',
          '**MOC 草稿：** 查看 Connections 视图，在 Copilot Chat 中提及相关笔记，要求生成 3–5 组的 Map of Content，保存前检查。',
          '**写作缺口：** 问 Copilot Chat“根据我关于[主题]的笔记，还缺少哪些视角？”，并确认它实际读了哪些笔记。',
          '**周回顾：** 用 Text Generator 模板或 Copilot 命令把最近七篇日记归纳为进展、阻碍和主题。',
          '**读书笔记：** 打开原笔记，要求生成三组间隔复习问答。',
          '**连接沉睡笔记：** Connections 视图显示数月未打开的相关笔记，促使你把旧内容与当前工作连起来。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '一个实用习惯是每天查看 Smart Connections。早上打开日记，在 Connections 视图中看看归档里的相关笔记，常能让同一主题的旧笔记重新出现。',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: '移动同步：Obsidian Sync vs iCloud vs Git',
        content:
          '**在 Obsidian Mobile 上要看两点：插件能否在手机运行，手机能否访问模型。** Smart Connections 的索引是同步处理得最差的部分。',
        items: [
          '**Obsidian Sync（付费）：** 同步笔记和设置文件夹 `.obsidian`，但不同步其他隐藏文件夹。因此不会复制 `.smart-env/`，各设备自建索引。',
          '**iCloud Drive：** 可能把 `.smart-env/` 一起复制。其中有许多频繁变化的生成文件，注意同步冲突，结果异常时重建索引。',
          '**Git：** 把 `.smart-env/` 写入 `.gitignore`，让索引文件不进入历史；各设备自行索引。',
          '**手机访问 Ollama：** Ollama 默认只监听 `127.0.0.1:11434`。设置 `OLLAMA_HOST=0.0.0.0:11434` 后可经网络访问，在插件中填电脑的局域网 IP（如 `192.168.1.20`）。Ollama 没有登录验证，只在可信网络中这样做。',
          '**组网 VPN：** Tailscale 等工具让手机在外也能访问家中电脑，无需把 Ollama 暴露到互联网。',
          '**移动端能用什么：** Smart Connections 声明支持移动设备；大库首次索引较慢。Copilot 在手机上提供 Quick Chat，智能体聊天仅限桌面。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '不要指望任何同步方式可靠地搬运 Smart Connections 索引。把 `.smart-env/` 当作每台设备可重建的缓存。',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: '库规模：1K、5K、10K、20K 笔记',
        content:
          '**索引时间随库规模增长，最慢的是首次索引。** 下表数据在 Mac M3 Pro（16 GB 统一内存）上测得，使用 `nomic-embed-text` 嵌入、Llama 3.2 3B 聊天和旧版 Copilot 插件内库搜索。Smart Connections 4 与 Copilot 4 的默认方式不同，请把表格当作量级参考。',
        columns: ['库大小', '初始索引（旧版 Copilot 搜索）', '每个更改重新索引', '聊天延迟（Copilot）', '笔记'],
        rows: [
          { '库大小': '1,000 笔记', '初始索引（旧版 Copilot 搜索）': '约 2 分钟', '每个更改重新索引': '<1 秒', '聊天延迟（Copilot）': '约 1–2 秒首个令牌', '笔记': '在任何现代硬件上舒适。' },
          { '库大小': '5,000 笔记', '初始索引（旧版 Copilot 搜索）': '约 10 分钟', '每个更改重新索引': '<1 秒', '聊天延迟（Copilot）': '约 1–2 秒首个令牌', '笔记': '大多数知识工作者的最佳点。' },
          { '库大小': '10,000 笔记', '初始索引（旧版 Copilot 搜索）': '约 25 分钟', '每个更改重新索引': '约 1–2 秒', '聊天延迟（Copilot）': '约 2–3 秒首个令牌', '笔记': '仍然完全可用；如果注意到放慢，考虑拆分。' },
          { '库大小': '20,000 笔记', '初始索引（旧版 Copilot 搜索）': '约 75 分钟', '每个更改重新索引': '约 2–4 秒', '聊天延迟（Copilot）': '约 3–5 秒首个令牌', '笔记': '计划夜间初始索引。索引磁盘使用量约 800 MB–1.2 GB（旧版 Copilot 搜索）。' },
          { '库大小': '50,000+ 笔记', '初始索引（旧版 Copilot 搜索）': '4–8 小时', '每个更改重新索引': '约 5–10 秒', '聊天延迟（Copilot）': '约 5–10 秒首个令牌', '笔记': '实用边缘。考虑子库或升级到 mxbai-embed-large 以获得准确性，如果质量重于速度。' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '库规模对首次索引的影响远大于日常使用，因为之后只重新处理改动的笔记。大库建议把首次索引放在夜间。',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Obsidian 的其他本地 AI 插件',
        content: '**搜索 Obsidian 本地 AI 时还会看到另外三个插件；PromptQuorum 没有测试过它们。** 以下说明来自它们自己的介绍页。',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper)：** 通过 Ollama、LM Studio 或其他兼容 OpenAI 的服务器与笔记聊天、查相关笔记和处理文本。版本 2.6.2（2026 年 10 月 13 日），MIT 许可。',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub)：** 与 Ollama、LM Studio、vLLM 或 AnythingLLM 聊天，带本地嵌入索引和工作流自动化。版本 0.25.6（2026 年 12 月 13 日），MIT 许可。',
          '**[Grimoire](https://github.com/sandsaber/Grimoire)：** 在 Obsidian 内运行 OpenCode、Claude Code、Codex 等命令行智能体，仅限桌面。它本身不提供模型。版本 2.0.19（2026 年 12 月 12 日），MIT 许可。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**以为 Obsidian Sync 会复制索引。** `.smart-env/` 是隐藏文件夹，不会同步。让各设备自行索引。',
          '**把 `.smart-env/` 放进 Git 库。** 生成文件频繁变化，历史会膨胀。写入 `.gitignore`。',
          '**手机指向 `localhost`。** 手机上的 localhost 是手机本身。请用电脑局域网 IP 或组网 VPN 地址。',
          '**无意中选了云端模型。** Copilot 和 Local GPT 都能用云端。聊私密笔记前先看模型。',
          '**上下文太短。** 回答忽略部分内容时，调大 Ollama 上下文或少附加笔记。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) 和 [Smart Environment 设置](https://smartconnections.app/smart-environment/settings/)。',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot)，含 LLM 提供方与库搜索文档。',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin)。',
          'Local GPT 与 AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) 和 [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers)。',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot)。',
          'Ollama — [ollama.com](https://ollama.com)、[模型库](https://ollama.com/library) 和 [FAQ](https://docs.ollama.com/faq)。',
          'Obsidian Sync — [哪些文件会同步](https://help.obsidian.md/sync/settings)。',
          '其他插件 — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper)、[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub)、[Grimoire](https://github.com/sandsaber/Grimoire)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Obsidian 最适合用哪个本地 LLM？',
            a: '没有唯一最佳模型。16 GB 电脑上做聊天和摘要，Llama 3.2 3B 和 Phi-4 Mini 是轻量起点；需要调用工具的智能体聊天可试较新的 Qwen3.5 4B。8 GB 内存用 Qwen3.5 2B。Smart Connections 自带嵌入模型；用 Ollama 做嵌入的插件可用 nomic-embed-text 或 bge-m3。PromptQuorum 未在 Obsidian 中比较过 Qwen3.5，请用自己的笔记测试。',
          },
          {
            q: '哪个 Obsidian 插件最适合与 Ollama 配合使用？',
            a: '多数人：用 Smart Connections 查相关笔记，用 Copilot for Obsidian 聊天。Copilot 在 Settings → Copilot → BYOK 中以 `http://localhost:11434/v1` 连接 Ollama。Smart Connections 使用自带本地模型，无需连接 Ollama。模板可加 Text Generator，选区操作可加 Local GPT。',
          },
          {
            q: '插件能处理 10000 条笔记的库吗？',
            a: '可以。在 Mac M3 Pro 上经 Ollama 使用 nomic-embed-text，用旧版 Copilot 库搜索测得，10,000 篇笔记首次索引约 25 分钟，之后每次改动约 1–2 秒。20,000 篇约需 75 分钟，50,000 篇以上需 4–8 小时，或拆分为多个库。Smart Connections 耗时不同。',
          },
          {
            q: '这些插件能同步到移动设备吗？',
            a: '插件及其设置可以同步，但因为 `.smart-env/` 是隐藏文件夹，Obsidian Sync 不会带走 Smart Connections 索引，各设备自行建立。手机要使用 Ollama 模型，需通过家庭网络或 Tailscale 等组网 VPN 访问电脑。',
          },
          {
            q: '我可以一起使用多个 AI 插件吗？',
            a: '可以。Smart Connections 和 Copilot 分工不同，搭配合理；还可加 Text Generator 或 Local GPT。同时用多个聊天插件意义不大，选一个即可。',
          },
          {
            q: '哪个插件最适合在笔记内写作？',
            a: '处理选中文本用 Copilot Quick Ask 或 Local GPT。“把每份会议记录做摘要”这类固定输出，用 Text Generator 模板或保存的 Copilot 命令。',
          },
          {
            q: '我如何在整个库中提示？',
            a: '在桌面端用 Copilot Chat：智能体搜索文件，配合本地应用 Miyo 还能按语义搜索。附加最相关的笔记可让小模型回答更好。Smart Connections 帮你找笔记，但免费核心版不会写综合回答。',
          },
          {
            q: '我可以用这些做每日日记吗？',
            a: '可以。两种实用做法：打开当天日记时 Smart Connections 视图显示相关笔记；晚上用模板或命令把日记归纳为决定、阻碍和行动。',
          },
          {
            q: '插件能在 Obsidian 更新中存活吗？',
            a: '不一定。Copilot、Smart Connections 和 Local GPT 在 2026 年下半年有更新。Text Generator 自 2026 年 8 月、BMO Chatbot 自 2024 年 9 月起没有更新。依赖前请查看 GitHub 上的版本和问题。',
          },
          {
            q: '这些插件里哪个用的人最多？',
            a: '按 Obsidian 插件下载统计，Copilot 超过 400 万次，Smart Connections 超过 100 万次，Text Generator 超过 50 万次，BMO Chatbot 少得多。下载量反映普及度，不代表质量或当前维护情况。',
          },
          {
            q: '我可以在不同的机器上运行 AI 插件吗？',
            a: '可以。在家中性能更强的电脑上运行 Ollama，设置 `OLLAMA_HOST=0.0.0.0:11434`，在插件里填它的局域网地址，如 `http://192.168.1.20:11434/v1`。笔记本即可使用更大的模型。仅在可信网络中使用，外出访问请用 Tailscale 等组网 VPN。',
          },
          {
            q: '能用 Grimoire 插件配合本地模型搜索库吗？',
            a: 'Grimoire 本身不运行模型，也不提供嵌入。它驱动命令行智能体，本地模型需在其中配置，例如 OpenCode 配 Ollama，且模型应支持工具调用。要用本地模型做语义搜索，请使用能建索引的插件，如 Smart Connections 或 Local LLM Hub。PromptQuorum 没有测试过 Grimoire。',
          },
          {
            q: '为什么本地模型忽略了笔记的部分内容？',
            a: '通常是上下文太短。Ollama 按显存决定默认长度，可能只有约 4,000 个 token。调大 `OLLAMA_CONTEXT_LENGTH` 并重启 Ollama，或少附加笔记。上下文越长占用内存越多。',
          },
          {
            q: 'Obsidian 能用 LM Studio 代替 Ollama 吗？',
            a: '可以。在 LM Studio 中加载模型、启动本地服务器，在插件里填 `http://localhost:1234/v1`。Copilot 把 LM Studio 列为单独的提供方类型。若插件报 CORS 错误，请在 LM Studio 服务器设置中启用 CORS。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Obsidian 与 Logseq 的 AI 笔记插件对比](/zh/power-local-llm/obsidian-logseq-ai-plugins) — Smart Connections、Copilot for Obsidian、Text Generator、logseq-copilot 和 BMO Chatbot 各自适合做什么、不适合做什么。',
          '[Logseq 和 Joplin 本地大模型](/zh/power-local-llm/local-llm-with-logseq-and-joplin) — 针对偏好 Logseq 或 Joplin 而不是 Obsidian 的读者的邻近开源替代品。',
          '[本地大模型个人知识库 2026](/zh/power-local-llm/local-llm-personal-knowledge-base) — Obsidian 流入的更广泛的 PKB 架构；涵盖 RAG 层、标记策略和 10K 项工作流。',
          '[在 30 分钟内构建 PDF 本地 RAG（Ollama + AnythingLLM）](/zh/power-local-llm/local-rag-on-your-pdfs-step-by-step) — 嵌入与检索的背景知识，即 Smart Connections 这类语义插件背后的思路。',
          '[用本地大模型起草小说和剧本（2026）](/zh/power-local-llm/local-llm-screenwriting-and-novel-drafting) — 作为长篇写作起草层的 Obsidian。',
          '[2026 年最佳本地大模型](/zh/local-llms/best-local-llms) — 为这些插件后面的聊天和嵌入模型选择提供广泛的模型权威。',
          '[本地大模型软件目录 2026](/zh/directory) — Ollama、Smart Connections、Copilot 和此堆栈中其他组件的目录列表。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama: 5 Plugins de LLM Local para tu Vault (2026)',
    seoTitle: 'Mejores plugins de Obsidian para LLM local con Ollama 2026',
    intro:
      'Una buena instalación de LLM local para Obsidian parte de Ollama, un modelo de chat pequeño como Llama 3.2 3B o Phi-4 Mini y dos plugins: Smart Connections para encontrar notas relacionadas y Copilot for Obsidian para chatear. Esta guía compara cinco plugins — Smart Connections, Copilot for Obsidian, Text Generator, Local GPT y BMO Chatbot — en búsqueda en el vault, chat y acciones de texto, personalización, comportamiento en el móvil y estado de mantenimiento. Dos de ellos (Text Generator y BMO Chatbot) llevan más de tres meses sin actualizaciones: compruébalos antes de depender de ellos.',
    metaDescription:
      'Mejores plugins de Obsidian para LLM local con Ollama en 2026: Smart Connections, Copilot, Text Generator, Local GPT y BMO Chatbot probados.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-es.webp',
    twitterDescription:
      'Mejores plugins de Obsidian para LLM local con Ollama en 2026: Smart Connections (búsqueda semántica del vault) + Copilot for Obsidian (chat). Los 5 plugins probados. Advertencias de sincronización móvil.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB de memoria unificada)',
      'PC con RTX 3060 12 GB o RTX 4060 8 GB',
      'PC con 16 GB de RAM (respaldo solo CPU)',
    ],
    audience:
      'Usuarios avanzados de Obsidian, trabajadores del conocimiento, investigadores y escritores que gestionan vaults de 1.000–20.000 notas y quieren funciones de IA sin enviar sus notas a un servicio en la nube.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'plugin LLM local Obsidian',
    targetKeywords: [
      'obsidian llm local',
      'obsidian ollama plugin',
      'smart connections obsidian local',
      'copilot for obsidian local',
      'obsidian segundo cerebro ia',
      'obsidian plugin llm privado',
    ],
    leadAnswerBlock:
      '**Para la mayoría de usuarios de Obsidian, lo mejor es instalar Smart Connections para las notas relacionadas y Copilot for Obsidian para el chat, y conectar Copilot a un servidor Ollama local.** Smart Connections crea su índice con un modelo de embeddings local integrado, sin Ollama ni clave API. Copilot 4 se conecta a Ollama en Settings → Copilot → BYOK con `http://localhost:11434/v1`; su chat de agentes en el ordenador explora el vault con herramientas de archivos, y la búsqueda por significado requiere la app local Miyo. Text Generator sirve para plantillas, pero no se actualiza desde el 6 de agosto de 2026. El índice de Smart Connections está en `.smart-env/`, una carpeta oculta que Obsidian Sync no sincroniza, así que cada dispositivo crea el suyo.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor combinación de plugins de Obsidian para LLMs locales en 2026?',
        answer:
          'La combinación recomendada es Smart Connections más Copilot for Obsidian. Smart Connections muestra notas relacionadas y ofrece búsqueda semántica con su modelo de embeddings local. Copilot aporta el chat, con Ollama como proveedor propio: el chat de agentes en el ordenador busca en los archivos del vault y la app local Miyo añade la búsqueda por significado. Text Generator añade plantillas y Local GPT acciones sobre texto seleccionado. BMO Chatbot aún se instala, pero no se actualiza desde 2024. Llama 3.2 3B o Phi-4 Mini bastan para chat y resúmenes; para un chat de agentes que use herramientas, prueba un modelo más nuevo compatible con herramientas, como Qwen3.5 4B.',
        bullets: [
          'Smart Connections — notas relacionadas y búsqueda semántica con un modelo de embeddings local integrado.',
          'Copilot for Obsidian — chat y agentes; conecta Ollama como proveedor propio.',
          'Text Generator — plantillas para tareas repetidas. Sin actualizaciones desde el 6 de agosto de 2026.',
          'Local GPT — acciones sobre texto seleccionado, con contexto de notas enlazadas y PDF.',
          'BMO Chatbot — chat sencillo sobre la nota actual. Sin actualizaciones desde 2024.',
          'Modelos de Ollama: Llama 3.2 3B o Phi-4 Mini (chat ligero), Qwen3.5 4B (herramientas), nomic-embed-text o bge-m3 (embeddings).',
          'Móvil: Obsidian Sync no copia .smart-env/, así que cada dispositivo indexa por su cuenta.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: '¿Qué combinación de plugins instalar?', anchor: '#which-plugins' },
      { label: 'Tabla comparativa de plugins', anchor: '#comparison-table' },
      { label: 'Smart Connections: Búsqueda semántica del vault', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: Chat con contexto del vault', anchor: '#copilot' },
      { label: 'Text Generator: Generación por plantillas', anchor: '#text-generator' },
      { label: 'Local GPT: acciones sobre texto seleccionado', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: Chat ligero', anchor: '#bmo-chatbot' },
      { label: 'La combinación recomendada: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'Flujos de trabajo: Notas diarias, MOCs, asistencia de escritura', anchor: '#workflows' },
      { label: 'Sincronización móvil: Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: 'Escala del vault: 1K, 5K, 10K, 20K notas', anchor: '#vault-scale' },
      { label: 'Otros plugins de IA local para Obsidian', anchor: '#other-plugins' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Smart Connections + Copilot for Obsidian es la combinación recomendada para la mayoría.** Smart Connections encuentra notas relacionadas con su modelo de embeddings local; Copilot gestiona el chat y puede usar un modelo local servido por Ollama.',
          '**Comprueba el mantenimiento antes de instalar.** BMO Chatbot no se actualiza desde el 12 de septiembre de 2024 y su desarrollador dice que no tiene tiempo. Text Generator no se actualiza desde el 6 de agosto de 2026. Smart Connections, Copilot y Local GPT se actualizaron entre octubre y diciembre de 2026.',
          '**Copilot 4 cambió la configuración local.** Añade Ollama en Settings → Copilot → BYOK con `http://localhost:11434/v1`. El antiguo índice interno del plugin ya no existe; la búsqueda por significado pasa por la app Miyo.',
          '**El índice de Smart Connections no viaja con Obsidian Sync.** Está en `.smart-env/`, y Obsidian Sync omite las carpetas que empiezan por punto: cada dispositivo crea el suyo.',
          '**Text Generator y Local GPT cubren el trabajo con texto.** Text Generator ejecuta plantillas Markdown; Local GPT actúa sobre texto seleccionado desde un menú contextual o una paleta de comandos.',
          '**Tamaño del vault (nomic-embed-text en Ollama, medido con la antigua búsqueda de Copilot):** 1.000 notas ~2 min, 5.000 ~10 min, 10.000 ~25 min, 20.000 ~75 min en un Mac M3 Pro. Con Smart Connections los tiempos varían.',
          '**Modelos:** Llama 3.2 3B o Phi-4 Mini para chat ligero, un modelo compatible con herramientas como Qwen3.5 4B para el chat de agentes, y nomic-embed-text (768 dim.) o bge-m3 (notas que no estén en inglés) cuando un plugin pida un modelo de embeddings de Ollama.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Plugins cubiertos:** Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot.',
          '**Backend LLM:** Ollama o LM Studio, que ofrecen un endpoint compatible con OpenAI en tu propio ordenador.',
          '**Endpoints por defecto:** Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`.',
          '**Modelos de chat:** Llama 3.2 3B (unos 2 GB), Phi-4 Mini (unos 2,5 GB), Qwen3.5 4B (unos 3,3 GB); Qwen3.5 2B con 8 GB de RAM.',
          '**Modelos de embeddings:** integrado en Smart Connections; nomic-embed-text, mxbai-embed-large o bge-m3 para plugins que llaman a Ollama.',
          '**Últimas actualizaciones:** Copilot 4.1.2 (9 de diciembre de 2026), Smart Connections (30 de noviembre de 2026), Local GPT 4.3.13 (26 de octubre de 2026), Text Generator (6 de agosto de 2026), BMO Chatbot (12 de septiembre de 2024).',
          '**Móvil:** Smart Connections y Copilot Quick Chat funcionan en Obsidian Mobile; el chat de agentes de Copilot es solo de escritorio. Desde el teléfono, Ollama solo es accesible por la red de casa o una VPN en malla.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: '¿Qué combinación de plugins instalar?',
        content:
          '**Para la mayoría de usuarios de Obsidian: instala Smart Connections (notas relacionadas y búsqueda semántica) y Copilot for Obsidian (chat).** Añade Text Generator si quieres plantillas, o Local GPT si sobre todo reescribes y resumes texto seleccionado.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Instala Smart Connections y Copilot for Obsidian, conecta Copilot a Ollama en localhost:11434 y podrás encontrar notas relacionadas y chatear sobre ellas con un modelo que se ejecuta en tu ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian con IA son dos tareas: encontrar notas relacionadas («¿qué otras notas tocan esta idea?») y chatear sobre ellas («¿qué escribí sobre esto el último trimestre?»). Smart Connections hace la primera con su pequeño modelo; Copilot la segunda con el modelo que le des. Con Ollama, tus consultas se procesan en tu propio equipo. Añade Text Generator o Local GPT solo si necesitas plantillas o acciones rápidas.',
          },
        ],
        decisionBlock: {
          title: 'Decisión: ¿Qué plugins de Obsidian instalar?',
          localIf: [
            'Quieres notas relacionadas y búsqueda por significado → Smart Connections',
            'Quieres una barra de chat que trabaje con tus notas → Copilot for Obsidian',
            'Quieres generar desde plantillas (notas diarias, resúmenes de reuniones) → Text Generator',
            'Quieres reescribir o resumir texto seleccionado → Local GPT',
            'Ya usas BMO Chatbot → ten presente que ya no se actualiza; Copilot Quick Chat cubre la misma tarea',
          ],
          cloudIf: [
            'Necesitas la calidad de un gran modelo en la nube → un proveedor en la nube (los modelos locales pequeños son más débiles)',
            'Tu ordenador no puede ejecutar un modelo local → un modelo alojado, tras comprobar adónde van tus notas',
            'Quieres IA en el móvil fuera de casa sin servidor propio → un proveedor en la nube',
          ],
          quick: [
            'Combinación recomendada: Smart Connections + Copilot for Obsidian',
            'Para plantillas: Text Generator',
            'Para acciones sobre selecciones: Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Instala los dos plugins de uno en uno. Deja que Smart Connections termine su primer índice antes de configurar Copilot, para que la indexación y la carga del modelo no compitan por el equipo.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa de plugins',
        content:
          '**Los cinco plugins se diferencian en la búsqueda en el vault, lo que generan, su uso en el móvil y su mantenimiento.** Smart Connections y Copilot resuelven problemas distintos y se complementan.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'De estos cinco, Smart Connections crea su propio índice de embeddings de todo el vault; los demás trabajan con el texto que les das, notas enlazadas, búsqueda de archivos o un índice externo.',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connections encuentra notas relacionadas en todo el vault, pero su núcleo gratuito no tiene chat. El chat lo aporta Copilot. Text Generator, Local GPT y BMO Chatbot trabajan sobre todo con la nota actual o una selección, aunque Local GPT también puede añadir notas enlazadas y PDF.',
          },
        ],
        columns: ['Plugin', 'Búsqueda en vault', 'Generación', 'Sincronización móvil', 'Ideal para'],
        rows: [
          {
            Plugin: 'Smart Connections',
            'Búsqueda en vault': 'Sí (índice local propio)',
            'Generación': 'No (solo búsqueda)',
            'Sincronización móvil': 'En móvil; índice por dispositivo',
            'Ideal para': 'Notas relacionadas',
          },
          {
            Plugin: 'Copilot for Obsidian',
            'Búsqueda en vault': 'Archivos; por significado con Miyo',
            'Generación': 'Sí (chat, agentes, Quick Ask)',
            'Sincronización móvil': 'Solo Quick Chat; agentes en PC',
            'Ideal para': 'Chatear con las notas',
          },
          {
            Plugin: 'Text Generator',
            'Búsqueda en vault': 'No',
            'Generación': 'Sí (plantillas); sin cambios desde ago 2026',
            'Sincronización móvil': 'Plantillas se sincronizan; acceso al modelo',
            'Ideal para': 'Plantillas repetibles',
          },
          {
            Plugin: 'Local GPT',
            'Búsqueda en vault': 'Notas enlazadas y PDF (RAG)',
            'Generación': 'Sí (acciones sobre selección)',
            'Sincronización móvil': 'Requiere AI Providers y modelo',
            'Ideal para': 'Acciones rápidas de texto',
          },
          {
            Plugin: 'BMO Chatbot',
            'Búsqueda en vault': 'No',
            'Generación': 'Sí (chat); sin cambios desde 2024',
            'Sincronización móvil': 'Requiere acceso al modelo',
            'Ideal para': 'Usuarios actuales de BMO',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-es.webp',
        imageCaption: 'Comparación de cinco plugins de IA para Obsidian: Smart Connections indexa todo el vault, Copilot for Obsidian añade chat y agentes, Text Generator ejecuta plantillas, Local GPT actúa sobre selecciones y BMO Chatbot ofrece chat sencillo.',
        callouts: [
          {
            type: 'tip',
            text: 'En el móvil, Smart Connections puede funcionar con su modelo integrado, pero el chat necesita que el teléfono llegue a un modelo. Opciones: (1) ejecutar Ollama en un ordenador de casa con dirección LAN fija y poner esa IP en lugar de localhost, (2) usar Tailscale u otra VPN en malla para llegar desde fuera, (3) aceptar que el chat local solo funcione en el Wi-Fi de casa.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: Búsqueda semántica del vault',
        content:
          '**Smart Connections crea un índice de embeddings de tu vault y lista las notas relacionadas con la que escribes.** La versión 4 incluye un modelo de embeddings local y funciona al instalarlo, sin Ollama ni clave API. El núcleo es de código visible (source-available); las funciones extra se venden como plugins Pro.',
        items: [
          '**Qué hace:** una vista Connections con notas semánticamente cercanas y una vista Lookup para buscar por significado en el vault.',
          '**Instalación:** Settings → Community plugins → Browse → «Smart Connections» → Install + Enable. Autor: Brian Petro.',
          '**Modelo:** el modelo local por defecto no requiere configuración. El modelo de embeddings se cambia en los ajustes de Smart Environment; usar Ollama como proveedor de embeddings figura como función Pro.',
          '**Primer índice:** medido con la antigua búsqueda de Copilot (nomic-embed-text en Ollama, Mac M3 Pro): 1.000 notas ~2 min, 5.000 ~10 min, 10.000 ~25 min, 20.000 ~75 min. Smart Connections dará otros tiempos. Después solo se reindexa lo cambiado.',
          '**Almacenamiento:** el índice vive en `.smart-env/` dentro del vault. Obsidian Sync no sincroniza esta carpeta oculta, así que cada dispositivo crea el suyo.',
          '**Última actualización:** la versión 4.7.2 salió el 6 de agosto de 2026 y el código recibió cambios hasta el 30 de noviembre de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Excluye las carpetas de archivo y exportación en los ajustes de Smart Environment antes del primer índice: tardará menos y las exportaciones antiguas no aparecerán en los resultados.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: Chat con contexto del vault',
        content:
          '**Copilot for Obsidian aporta el chat que le falta al núcleo gratuito de Smart Connections.** La versión 4 gira en torno a agentes (OpenCode, Claude Code, Codex) en el ordenador, con un Quick Chat más simple que también funciona en el móvil. Con OpenCode o Quick Chat y un modelo de Ollama no hace falta plan de pago.',
        items: [
          '**Qué hace:** chat de agentes que lee y edita notas con tu permiso, Quick Chat, Quick Ask sobre texto seleccionado y comandos guardados.',
          '**Instalación:** Settings → Community plugins → Browse → «Copilot» de Logan Yang → Install + Enable. Versión actual: 4.1.2 (9 de diciembre de 2026).',
          '**Configurar Ollama:** Settings → Copilot → BYOK → Add a provider → «Ollama» → `http://localhost:11434/v1`. Para el chat de agentes, descarga OpenCode en Settings → Copilot → Basic → Agents. LM Studio funciona igual con `http://localhost:1234/v1`.',
          '**Buscar en el vault:** los agentes encuentran palabras y nombres de archivo sin índice. La búsqueda por significado usa Miyo, una app local aparte. El Quick Chat gratuito no busca en el vault: responde con el contexto que adjuntas.',
          '**Mantenerlo local:** Claude Code, Codex y los modelos alojados por Copilot envían tus consultas a la nube. Elige tu modelo de Ollama en el selector si las notas deben quedarse en tu equipo.',
          '**Ideal para:** quien quiere un solo lugar para chatear, redactar y trabajar con varias notas.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '¿Vienes de Copilot 3? El antiguo modo vault QA y sus ajustes de embeddings han desaparecido, y Copilot elimina sus viejos archivos de índice. Haz copia del vault y conecta Miyo si quieres buscar por significado.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: Generación por plantillas',
        content:
          '**Text Generator está pensado para tareas repetidas: ampliar notas diarias, resumir reuniones, esbozar MOC y crear formatos propios.** Las plantillas son archivos Markdown con variables y se aplican a cualquier nota. **Sin actualizaciones desde el 6 de agosto de 2026 (última versión estable: 27 de abril de 2026): comprueba que funciona con tu versión de Obsidian antes de depender de él.**',
        items: [
          '**Qué hace:** ejecuta una plantilla de prompt propia con tu LLM local sobre la nota actual (o la selección). Las plantillas pueden usar variables de frontmatter, el título de la nota y la selección.',
          '**Instalación:** Configuración → Plugins de comunidad → Explorar → "Text Generator" → Instalar + Habilitar. Autor: nhaouari.',
          '**Configurar Ollama:** en los ajustes de Text Generator elige un proveedor Ollama o compatible con OpenAI, pon como endpoint la dirección de tu servidor Ollama e indica el nombre del modelo, por ejemplo `llama3.2:3b`.',
          '**Plantillas:** almacenadas como archivos Markdown en una carpeta configurada (por ejemplo, `Templates/`). Una plantilla es simplemente un prompt con marcadores `{{title}}`, `{{selection}}`, `{{content}}`.',
          '**Flujos de trabajo con atajos de teclado:** asigna un atajo a una plantilla específica (Cmd/Ctrl+T → "Generar desde plantilla" → seleccionar plantilla). Una pulsación ejecuta tu plantilla en la nota actual.',
          '**Ideal para:** flujos de trabajo que realizas docenas de veces — prompts para diario, preguntas de revisión semanal, resúmenes de notas de reunión, notas de lectura de artículos.',
        ],
        promptExamples: [
          {
            label: 'Plantilla de Text Generator: resumidor de notas diarias',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Plantilla de Text Generator: generador de MOC (Mapa de Contenido)',
            text: '---\nname: Borrador de MOC\n---\nGenera un Map of Content a partir de la lista de enlaces a notas y resúmenes de una línea que sigue. Agrúpalos en 3 a 5 temas, con una frase de descripción por grupo y los enlaces dentro de cada uno.\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Puedes combinar plantillas de Text Generator con Obsidian QuickAdd para una «revisión diaria»: un comando abre la nota del día, ejecuta la plantilla de resumen e inserta el resultado. Templater puede encargarse de los cálculos de fechas.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT: acciones sobre texto seleccionado',
        content:
          '**Local GPT ejecuta acciones de IA sobre el texto seleccionado, desde un menú contextual o una Action Palette en lugar de una barra de chat.** Es gratuito con licencia MIT y puede añadir contexto de notas enlazadas, backlinks y PDF. Sus modelos vienen del plugin aparte AI Providers, que admite Ollama y también servicios compatibles con OpenAI, así que un proveedor en la nube es posible si lo configuras.',
        items: [
          '**Qué hace:** continuar textos, resumir, corregir ortografía y gramática, detectar tareas o lanzar tus propios prompts sobre una selección.',
          '**Instalación:** Settings → Community plugins → Browse → «Local GPT» y también «AI Providers». Autor: pfrankov.',
          '**Configurar Ollama:** Settings → AI Providers → añadir un proveedor Ollama en `http://localhost:11434` y elegirlo en Local GPT.',
          '**Contexto:** notas enlazadas, backlinks y PDF. El desarrollador sugiere nomic-embed-text para inglés y bge-m3 para otros idiomas.',
          '**Última actualización:** versión 4.3.13 (26 de octubre de 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para que el texto de tus notas no salga del equipo, configura solo proveedores locales en AI Providers y revisa qué modelo usa cada acción guardada. Local GPT no bloquea los proveedores en la nube por ti.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: Chat ligero',
        content:
          '**Aviso: BMO Chatbot no se actualiza desde el 12 de septiembre de 2024 y probablemente está sin mantenimiento.** La última versión, 2.3.3, es del 25 de julio de 2024, y el desarrollador escribe que no tiene tiempo. Es un chat lateral sencillo sobre la nota actual; para una instalación nueva, elige un plugin mantenido.',
        items: [
          '**Qué hace:** chat lateral que puede usar la nota actual como contexto, con perfiles y prompts guardados.',
          '**Instalación:** Settings → Community plugins → Browse → «BMO Chatbot» → Install + Enable. Autor: longy2k.',
          '**Configurar Ollama:** escribe la URL de la API REST de Ollama en los ajustes y elige un modelo. Con claves API también admite proveedores en la nube.',
          '**Riesgos:** no cabe esperar arreglos para nuevas versiones de Obsidian ni para nuevas interfaces de modelos.',
          '**Alternativa:** Copilot Quick Chat para hablar sobre una nota adjunta o Local GPT para acciones sobre selecciones.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si BMO Chatbot te funciona hoy, guarda tus prompts y perfiles para llevarlos a otro plugin cuando algo falle.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: 'La combinación recomendada: Smart Connections + Copilot',
        content:
          '**Instala Smart Connections y Copilot for Obsidian y da a Copilot un modelo de Ollama.** Así cubres las dos tareas más habituales — encontrar notas relacionadas y chatear sobre ellas — con modelos que se ejecutan en tu ordenador.',
        numberedItems: [
          '**Instala Ollama:** `brew install ollama` (macOS) o descarga desde ollama.com (Windows / Linux). Baja un modelo: `ollama pull llama3.2:3b`, o `ollama pull qwen3.5:4b` para el chat de agentes. Opcionalmente, `ollama pull nomic-embed-text` para plugins que pidan embeddings de Ollama.',
          '**Inicia Ollama:** suele ejecutarse como servicio tras instalarlo. Comprueba que `curl http://localhost:11434/api/tags` devuelve tus modelos.',
          '**Instala Smart Connections** y deja que su modelo local integrado indexe el vault. No hace falta endpoint.',
          '**Instala Copilot for Obsidian,** añade Ollama en Settings → Copilot → BYOK con `http://localhost:11434/v1`, descarga OpenCode en Agents y elige tu modelo de Ollama. Conecta Miyo si quieres buscar por significado.',
          '**Prueba:** abre una nota y mira la vista Connections; luego pregunta a Copilot por un tema que hayas escrito y verifica que la respuesta enlaza notas reales.',
          '**Opcional:** añade Text Generator para plantillas o Local GPT para acciones sobre selecciones.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-es.webp',
        imageCaption: 'Configuración de Smart Connections y Copilot for Obsidian: instalar Ollama y un modelo, verificar en localhost:11434, indexar el vault con Smart Connections, conectar Copilot al endpoint /v1 y probar el chat con tus notas.',
        callouts: [
          {
            type: 'tip',
            text: 'El chat de agentes envía al modelo instrucciones largas y resultados de herramientas; con un contexto corto las notas se olvidan o se ignoran. Ollama fija la longitud de contexto según la memoria gráfica; auméntala con `OLLAMA_CONTEXT_LENGTH` si las respuestas omiten contenido y cuenta con más consumo de memoria.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Flujos de trabajo: Notas diarias, MOCs, asistencia de escritura',
        content:
          '**Tres tipos de trabajo muestran la combinación: resumir, estructurar y revisar.** Smart Connections saca a la luz notas relacionadas, Copilot redacta y Text Generator puede añadir plantillas.',
        items: [
          '**Resumen de la nota diaria:** selecciona el texto, abre Quick Ask y pide tres puntos sobre decisiones, bloqueos y tareas para mañana. Guarda el prompt como comando.',
          '**Borrador de MOC (Map of Content):** revisa la vista Connections, menciona las notas en Copilot Chat y pide un mapa con 3 a 5 grupos. Revísalo antes de guardar.',
          '**Huecos en un texto:** pregunta en Copilot Chat «Según mis notas sobre [tema], ¿qué perspectivas me faltan?» y comprueba qué notas leyó.',
          '**Revisión semanal:** una plantilla de Text Generator o un comando de Copilot resume las siete últimas notas diarias en avances, bloqueos y temas.',
          '**Notas de lectura:** abre la nota fuente y pide tres pares de pregunta y respuesta para repaso espaciado.',
          '**Enlazar notas olvidadas:** la vista Connections muestra notas que no abres desde hace meses y anima a unir lo antiguo con lo actual.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Un hábito útil es revisar Smart Connections cada día. Por la mañana, abre la nota diaria y mira en la vista Connections las notas relacionadas de tu archivo. Así pueden reaparecer notas olvidadas sobre el mismo tema.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'Sincronización móvil: Obsidian Sync vs iCloud vs Git',
        content:
          '**En Obsidian Mobile importan dos cosas: si el plugin funciona en el teléfono y si el teléfono puede llegar a un modelo.** El índice de Smart Connections es lo que peor gestiona la sincronización.',
        items: [
          '**Obsidian Sync (de pago):** sincroniza notas y la carpeta de ajustes `.obsidian`, pero no otras carpetas ocultas. `.smart-env/` no se copia y cada dispositivo crea su índice.',
          '**iCloud Drive:** puede copiar `.smart-env/` junto al vault. Contiene muchos archivos generados que cambian a menudo: vigila los conflictos y reconstruye el índice si los resultados parecen mal.',
          '**Git:** añade `.smart-env/` a `.gitignore` para dejar los archivos de índice fuera del historial; cada dispositivo indexa por su cuenta.',
          '**Ollama desde el móvil:** Ollama escucha por defecto en `127.0.0.1:11434`. Con `OLLAMA_HOST=0.0.0.0:11434` queda accesible en la red; pon en el plugin la IP local del ordenador (por ejemplo `192.168.1.20`). Ollama no tiene inicio de sesión: hazlo solo en una red de confianza.',
          '**VPN en malla:** Tailscale u otra herramienta similar conecta el móvil con el equipo de casa fuera del Wi-Fi sin exponer Ollama a Internet.',
          '**Qué funciona en el móvil:** Smart Connections declara que funciona en dispositivos móviles; el primer índice de un vault grande es lento. Copilot ofrece Quick Chat en el móvil y el chat de agentes solo en el ordenador.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No cuentes con que ningún método de sincronización traslade de forma fiable el índice de Smart Connections. Trata `.smart-env/` como una caché que cada dispositivo puede reconstruir.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'Escala del vault: 1K, 5K, 10K, 20K notas',
        content:
          '**El tiempo de indexación crece con el tamaño del vault y el primer índice es la parte lenta.** Las cifras siguientes se midieron en un Mac M3 Pro (16 GB de memoria unificada) con embeddings `nomic-embed-text` y chat Llama 3.2 3B, usando la antigua búsqueda interna de Copilot. Smart Connections 4 y Copilot 4 funcionan de otra forma por defecto: toma la tabla como orden de magnitud.',
        columns: ['Tamaño del vault', 'Índice inicial (antigua búsqueda Copilot)', 'Reindexación por cambio', 'Latencia de chat (Copilot)', 'Notas'],
        rows: [
          { 'Tamaño del vault': '1.000 notas', 'Índice inicial (antigua búsqueda Copilot)': '~2 min', 'Reindexación por cambio': '<1 seg', 'Latencia de chat (Copilot)': '~1–2 seg primer token', 'Notas': 'Cómodo en cualquier hardware moderno.' },
          { 'Tamaño del vault': '5.000 notas', 'Índice inicial (antigua búsqueda Copilot)': '~10 min', 'Reindexación por cambio': '<1 seg', 'Latencia de chat (Copilot)': '~1–2 seg primer token', 'Notas': 'Punto óptimo para la mayoría de trabajadores del conocimiento.' },
          { 'Tamaño del vault': '10.000 notas', 'Índice inicial (antigua búsqueda Copilot)': '~25 min', 'Reindexación por cambio': '~1–2 seg', 'Latencia de chat (Copilot)': '~2–3 seg primer token', 'Notas': 'Aún completamente usable; considera dividir si notas ralentizaciones.' },
          { 'Tamaño del vault': '20.000 notas', 'Índice inicial (antigua búsqueda Copilot)': '~75 min', 'Reindexación por cambio': '~2–4 seg', 'Latencia de chat (Copilot)': '~3–5 seg primer token', 'Notas': 'Planifica el índice inicial de noche. Uso de disco del índice ~800 MB–1,2 GB (antigua búsqueda de Copilot).' },
          { 'Tamaño del vault': '50.000+ notas', 'Índice inicial (antigua búsqueda Copilot)': '4–8 horas', 'Reindexación por cambio': '~5–10 seg', 'Latencia de chat (Copilot)': '~5–10 seg primer token', 'Notas': 'Al límite de lo práctico. Considera sub-vaults o mxbai-embed-large si priorizas la precisión.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'El tamaño del vault pesa mucho más en el primer índice que en el uso diario, porque después solo se reindexan las notas cambiadas. Con un vault grande, lanza el primer índice por la noche.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Otros plugins de IA local para Obsidian',
        content: '**Otros tres plugins aparecen al buscar IA local en Obsidian; PromptQuorum no los ha probado.** Las descripciones proceden de sus propias fichas.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper):** chat con tus notas, notas relacionadas y acciones de texto con Ollama, LM Studio u otro servidor compatible con OpenAI. Versión 2.6.2 (13 de octubre de 2026), licencia MIT.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub):** chat con Ollama, LM Studio, vLLM o AnythingLLM, con índice de embeddings local y automatización. Versión 0.25.6 (13 de diciembre de 2026), licencia MIT.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire):** ejecuta en Obsidian agentes de línea de comandos como OpenCode, Claude Code o Codex, solo en escritorio. No sirve modelos por sí mismo. Versión 2.0.19 (12 de diciembre de 2026), licencia MIT.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Esperar que Obsidian Sync copie el índice.** `.smart-env/` es una carpeta oculta y no se sincroniza. Deja que cada dispositivo indexe.',
          '**Añadir `.smart-env/` a un vault en Git.** Los archivos generados cambian a menudo e inflan el historial. Ponlo en `.gitignore`.',
          '**Apuntar el móvil a `localhost`.** Allí localhost es el propio teléfono. Usa la IP local del ordenador o una dirección de VPN en malla.',
          '**Elegir sin querer un modelo en la nube.** Copilot y Local GPT pueden usar la nube. Revisa el modelo antes de hablar de notas privadas.',
          '**Dejar un contexto demasiado corto.** Si las respuestas ignoran partes, sube la longitud de contexto de Ollama o adjunta menos notas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) y [ajustes de Smart Environment](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot), con su documentación sobre proveedores LLM y búsqueda en el vault.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT y AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) y [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com), su [biblioteca de modelos](https://ollama.com/library) y sus [preguntas frecuentes](https://docs.ollama.com/faq).',
          'Obsidian Sync — [qué archivos se sincronizan](https://help.obsidian.md/sync/settings).',
          'Otros plugins — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper), [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub), [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es el mejor LLM local para Obsidian?',
            a: 'No hay un único mejor modelo. Para chat y resúmenes en un equipo de 16 GB, Llama 3.2 3B y Phi-4 Mini son puntos de partida ligeros; para un chat de agentes que llame a herramientas, prueba un modelo más nuevo como Qwen3.5 4B. Con 8 GB de RAM, Qwen3.5 2B. Smart Connections trae su propio modelo de embeddings; los plugins que usan Ollama pueden usar nomic-embed-text o bge-m3. PromptQuorum no ha comparado Qwen3.5 en Obsidian: pruébalo con tus notas.',
          },
          {
            q: '¿Qué plugin de Obsidian funciona mejor con Ollama?',
            a: 'Para la mayoría: Smart Connections para notas relacionadas y Copilot for Obsidian para el chat. Copilot se conecta a Ollama en Settings → Copilot → BYOK con `http://localhost:11434/v1`. Smart Connections usa su propio modelo local y no necesita Ollama. Añade Text Generator para plantillas o Local GPT para acciones sobre selecciones.',
          },
          {
            q: '¿Pueden los plugins manejar un vault de 10.000 notas?',
            a: 'Sí. Con nomic-embed-text en Ollama sobre un Mac M3 Pro, el primer índice, medido con la antigua búsqueda de Copilot, tardó ~25 minutos para 10.000 notas y luego ~1–2 segundos por cambio. Con 20.000 notas cuenta ~75 minutos; a partir de 50.000, de 4 a 8 horas o divide el vault. Smart Connections dará otros tiempos.',
          },
          {
            q: '¿Estos plugins se sincronizan al móvil?',
            a: 'Los plugins y sus ajustes pueden sincronizarse, pero el índice de Smart Connections no viaja con Obsidian Sync porque `.smart-env/` es una carpeta oculta. Cada dispositivo crea el suyo. Para usar un modelo de Ollama desde el móvil hay que llegar por la red de casa o una VPN en malla como Tailscale.',
          },
          {
            q: '¿Puedo usar varios plugins de IA juntos?',
            a: 'Sí. Smart Connections y Copilot forman buen dúo porque hacen cosas distintas; puedes añadir Text Generator o Local GPT. Tener varios plugins de chat rara vez ayuda: elige uno.',
          },
          {
            q: '¿Qué plugin es mejor para escribir dentro de notas?',
            a: 'Para texto seleccionado, Copilot Quick Ask o Local GPT. Para resultados repetibles como «resumir cada acta», una plantilla de Text Generator o un comando guardado de Copilot.',
          },
          {
            q: '¿Cómo hago prompts sobre todo mi vault?',
            a: 'Con Copilot Chat en el ordenador: el agente busca en tus archivos y, con la app local Miyo, también por significado. Adjunta las notas más relevantes para ayudar a los modelos pequeños. Smart Connections ayuda a encontrarlas, pero su núcleo gratuito no redacta una respuesta conjunta.',
          },
          {
            q: '¿Puedo usar estos para el diario diario?',
            a: 'Sí. Dos usos útiles: la vista de Smart Connections muestra notas relacionadas al abrir la nota del día, y una plantilla o comando al final del día la resume en decisiones, bloqueos y tareas.',
          },
          {
            q: '¿Sobreviven los plugins a las actualizaciones de Obsidian?',
            a: 'No siempre. Copilot, Smart Connections y Local GPT se actualizaron a finales de 2026. Text Generator no cambia desde el 6 de agosto de 2026 y BMO Chatbot desde el 12 de septiembre de 2024. Revisa las versiones e incidencias en GitHub antes de depender de un plugin.',
          },
          {
            q: '¿Cuál de estos plugins se usa más?',
            a: 'Según las estadísticas de descargas de plugins de Obsidian, Copilot supera los 4 millones, Smart Connections 1 millón y Text Generator 500.000. BMO Chatbot tiene muchas menos. Las descargas indican difusión, no calidad ni mantenimiento.',
          },
          {
            q: '¿Puedo ejecutar el plugin de IA en una máquina diferente?',
            a: 'Sí. Ejecuta Ollama en un ordenador más potente de casa, define `OLLAMA_HOST=0.0.0.0:11434` e indica su dirección local, por ejemplo `http://192.168.1.20:11434/v1`, en el plugin. Un portátil podrá usar modelos más grandes. Hazlo solo en una red de confianza y usa una VPN en malla como Tailscale desde fuera.',
          },
          {
            q: '¿Puedo usar un modelo local para buscar en el vault con el plugin Grimoire?',
            a: 'Grimoire no ejecuta modelos ni ofrece embeddings. Maneja agentes de línea de comandos, así que el modelo local se configura en uno de ellos, por ejemplo OpenCode con Ollama, y debe admitir llamadas a herramientas. Para buscar por significado con un modelo local, usa un plugin que cree un índice, como Smart Connections o Local LLM Hub. PromptQuorum no ha probado Grimoire.',
          },
          {
            q: '¿Por qué mi modelo local ignora partes de mis notas?',
            a: 'La causa habitual es un contexto demasiado corto. Ollama elige la longitud por defecto según la memoria gráfica y puede quedarse en unos 4.000 tokens. Sube `OLLAMA_CONTEXT_LENGTH` y reinicia Ollama, o adjunta menos notas. Un contexto mayor consume más memoria.',
          },
          {
            q: '¿Puedo usar LM Studio en lugar de Ollama con Obsidian?',
            a: 'Sí. Carga un modelo en LM Studio, inicia su servidor local y pon `http://localhost:1234/v1` en el plugin. Copilot ofrece LM Studio como tipo de proveedor. Si un plugin muestra un error CORS, activa CORS en los ajustes del servidor de LM Studio.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Plugins de notas con IA para Obsidian y Logseq, comparados](/es/power-local-llm/obsidian-logseq-ai-plugins) — para qué sirven en realidad Smart Connections, Copilot for Obsidian, Text Generator, logseq-copilot y BMO Chatbot, y para qué no.',
          '[LLM local con Logseq y Joplin](/es/power-local-llm/local-llm-with-logseq-and-joplin) — alternativas de código abierto adyacentes para lectores que prefieren Logseq o Joplin sobre Obsidian.',
          '[Base de conocimiento personal con LLM local 2026](/es/power-local-llm/local-llm-personal-knowledge-base) — la arquitectura PKB más amplia en la que se integra Obsidian; cubre la capa RAG, estrategias de etiquetado y flujos de trabajo de 10K elementos.',
          '[Construye RAG local en tus PDFs en 30 minutos (Ollama + AnythingLLM)](/es/power-local-llm/local-rag-on-your-pdfs-step-by-step) — base sobre embeddings y recuperación, la idea detrás de plugins semánticos como Smart Connections.',
          '[Redacción de novelas y guiones con LLMs locales (2026)](/es/power-local-llm/local-llm-screenwriting-and-novel-drafting) — Obsidian como capa de redacción para escritura de larga duración.',
          '[Mejores LLMs locales en 2026](/es/local-llms/best-local-llms) — autoridad de modelos más amplia para elegir los modelos de chat y embeddings detrás de estos plugins.',
          '[Directorio de software LLM local 2026](/es/directory) — listados del directorio para Ollama, Smart Connections, Copilot y otros componentes de esta pila.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Obsidian + LLM Local: 5 Plugins que Convierten tu Vault en un Segundo Cerebro (2026)',
      description: 'Cinco plugins de Obsidian probados con Ollama local en 2026: Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot. Mejor combinación, escala del vault y sincronización móvil.',
      url: 'https://www.promptquorum.com/es/power-local-llm/local-llm-with-obsidian',
      inLanguage: 'es',
      datePublished: '2026-05-24',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},



  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama: 5 Plugins de LLM Local para seu Vault (2026)',
    seoTitle: 'Melhores plugins Obsidian para LLM local com Ollama 2026',
    intro:
      'Uma boa instalação de LLM local para o Obsidian parte do Ollama, de um modelo de chat pequeno como Llama 3.2 3B ou Phi-4 Mini e de dois plugins: Smart Connections para encontrar notas relacionadas e Copilot for Obsidian para conversar. Este guia compara cinco plugins — Smart Connections, Copilot for Obsidian, Text Generator, Local GPT e BMO Chatbot — em busca no vault, chat e ações de texto, personalização, uso no celular e estado de manutenção. Dois deles (Text Generator e BMO Chatbot) estão há mais de três meses sem atualização: verifique-os antes de depender deles.',
    metaDescription:
      'Melhores plugins do Obsidian para LLM local com Ollama em 2026: Smart Connections, Copilot, Text Generator, Local GPT e BMO Chatbot testados.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-pt.webp',
    twitterDescription:
      'Melhores plugins do Obsidian para LLM local com Ollama em 2026: Smart Connections (busca semântica do vault) + Copilot for Obsidian (chat). Os 5 plugins testados. Ressalvas de sincronização móvel.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB de memória unificada)',
      'PC com RTX 3060 12 GB ou RTX 4060 8 GB',
      'PC com 16 GB de RAM (fallback apenas CPU)',
    ],
    audience:
      'Usuários avançados do Obsidian, trabalhadores do conhecimento, pesquisadores e escritores que rodam vaults de 1.000–20.000 notas e querem recursos de IA sem enviar suas notas a um serviço na nuvem.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'plugin LLM local Obsidian',
    targetKeywords: [
      'obsidian llm local',
      'obsidian ollama plugin',
      'smart connections obsidian local',
      'copilot for obsidian local',
      'obsidian segundo cérebro ia',
      'obsidian plugin llm privado',
    ],
    leadAnswerBlock:
      '**Para a maioria dos usuários do Obsidian, o ideal é instalar o Smart Connections para notas relacionadas e o Copilot for Obsidian para o chat, e conectar o Copilot a um servidor Ollama local.** O Smart Connections cria seu índice com um modelo de embeddings local embutido, sem Ollama nem chave de API. O Copilot 4 se conecta ao Ollama em Settings → Copilot → BYOK com `http://localhost:11434/v1`; o chat com agentes no computador explora o vault com ferramentas de arquivo, e a busca por significado exige o app local Miyo. O Text Generator serve para modelos de texto, mas não é atualizado desde 6 de agosto de 2026. O índice do Smart Connections fica em `.smart-env/`, uma pasta oculta que o Obsidian Sync não sincroniza, então cada dispositivo cria o seu.',
    quickAnswerTop: {
      en: {
        question: 'Qual é a melhor combinação de plugins do Obsidian para LLMs locais em 2026?', // VERIFY
        answer:
          'A combinação recomendada é Smart Connections com Copilot for Obsidian. O Smart Connections mostra notas relacionadas e oferece busca semântica com seu modelo de embeddings local. O Copilot fornece o chat, com o Ollama como provedor: o chat com agentes no computador busca nos arquivos do vault e o app local Miyo acrescenta a busca por significado. O Text Generator adiciona modelos e o Local GPT ações sobre texto selecionado. O BMO Chatbot ainda instala, mas não é atualizado desde 2024. Llama 3.2 3B ou Phi-4 Mini bastam para chat e resumos; para chat com agentes que usam ferramentas, experimente um modelo mais novo compatível com ferramentas, como Qwen3.5 4B.', // VERIFY
        bullets: [
          'Smart Connections — notas relacionadas e busca semântica com modelo de embeddings local embutido.',
          'Copilot for Obsidian — chat e agentes; conecte o Ollama como provedor.',
          'Text Generator — modelos para tarefas repetidas. Sem atualização desde 6 de agosto de 2026.',
          'Local GPT — ações sobre texto selecionado, com contexto de notas ligadas e PDFs.',
          'BMO Chatbot — chat simples sobre a nota atual. Sem atualização desde 2024.',
          'Modelos do Ollama: Llama 3.2 3B ou Phi-4 Mini (chat leve), Qwen3.5 4B (ferramentas), nomic-embed-text ou bge-m3 (embeddings).',
          'Celular: o Obsidian Sync não copia .smart-env/, então cada dispositivo indexa sozinho.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'Qual é a melhor combinação de plugins do Obsidian para LLMs locais em 2026?', // VERIFY
        answer:
          'A combinação recomendada é Smart Connections com Copilot for Obsidian. O Smart Connections mostra notas relacionadas e oferece busca semântica com seu modelo de embeddings local. O Copilot fornece o chat, com o Ollama como provedor: o chat com agentes no computador busca nos arquivos do vault e o app local Miyo acrescenta a busca por significado. O Text Generator adiciona modelos e o Local GPT ações sobre texto selecionado. O BMO Chatbot ainda instala, mas não é atualizado desde 2024. Llama 3.2 3B ou Phi-4 Mini bastam para chat e resumos; para chat com agentes que usam ferramentas, experimente um modelo mais novo compatível com ferramentas, como Qwen3.5 4B.', // VERIFY
        bullets: [
          'Smart Connections — notas relacionadas e busca semântica com modelo de embeddings local embutido.',
          'Copilot for Obsidian — chat e agentes; conecte o Ollama como provedor.',
          'Text Generator — modelos para tarefas repetidas. Sem atualização desde 6 de agosto de 2026.',
          'Local GPT — ações sobre texto selecionado, com contexto de notas ligadas e PDFs.',
          'BMO Chatbot — chat simples sobre a nota atual. Sem atualização desde 2024.',
          'Modelos do Ollama: Llama 3.2 3B ou Phi-4 Mini (chat leve), Qwen3.5 4B (ferramentas), nomic-embed-text ou bge-m3 (embeddings).',
          'Celular: o Obsidian Sync não copia .smart-env/, então cada dispositivo indexa sozinho.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Principais conclusões', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Qual combinação de plugins instalar?', anchor: '#which-plugins' },
      { label: 'Tabela comparativa de plugins', anchor: '#comparison-table' },
      { label: 'Smart Connections: busca semântica do vault', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: chat com contexto do vault', anchor: '#copilot' },
      { label: 'Text Generator: geração por templates', anchor: '#text-generator' },
      { label: 'Local GPT: ações sobre texto selecionado', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: chat leve', anchor: '#bmo-chatbot' },
      { label: 'A combinação recomendada: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'Fluxos de trabalho: notas diárias, MOCs, assistência de escrita', anchor: '#workflows' },
      { label: 'Sincronização móvel: Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: 'Escala do vault: 1K, 5K, 10K, 20K notas', anchor: '#vault-scale' },
      { label: 'Outros plugins de IA local para Obsidian', anchor: '#other-plugins' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Smart Connections + Copilot for Obsidian é a combinação recomendada para a maioria.** O Smart Connections encontra notas relacionadas com seu modelo de embeddings local; o Copilot cuida do chat e pode usar um modelo local servido pelo Ollama.',
          '**Verifique a manutenção antes de instalar.** O BMO Chatbot não é atualizado desde 12 de setembro de 2024 e o desenvolvedor diz não ter tempo. O Text Generator não é atualizado desde 6 de agosto de 2026. Smart Connections, Copilot e Local GPT foram atualizados entre outubro e dezembro de 2026.',
          '**O Copilot 4 mudou a configuração local.** Adicione o Ollama em Settings → Copilot → BYOK com `http://localhost:11434/v1`. O antigo índice interno do plugin acabou; a busca por significado passa pelo app Miyo.',
          '**O índice do Smart Connections não vai junto no Obsidian Sync.** Ele fica em `.smart-env/`, e o Obsidian Sync ignora pastas que começam com ponto: cada dispositivo cria o seu.',
          '**Text Generator e Local GPT cobrem o trabalho com texto.** O Text Generator executa modelos em Markdown; o Local GPT age sobre texto selecionado por um menu de contexto ou paleta de comandos.',
          '**Tamanho do vault (nomic-embed-text no Ollama, medido com a antiga busca do Copilot):** 1.000 notas ~2 min, 5.000 ~10 min, 10.000 ~25 min, 20.000 ~75 min em um Mac M3 Pro. Com o Smart Connections os tempos mudam.',
          '**Modelos:** Llama 3.2 3B ou Phi-4 Mini para chat leve, um modelo compatível com ferramentas como Qwen3.5 4B para chat com agentes, e nomic-embed-text (768 dim.) ou bge-m3 (notas que não são em inglês) quando um plugin pedir um modelo de embeddings do Ollama.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Plugins abordados:** Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot.',
          '**Backend de LLM:** Ollama ou LM Studio, que oferecem um endpoint compatível com OpenAI no seu próprio computador.',
          '**Endpoints padrão:** Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`.',
          '**Modelos de chat:** Llama 3.2 3B (cerca de 2 GB), Phi-4 Mini (cerca de 2,5 GB), Qwen3.5 4B (cerca de 3,3 GB); Qwen3.5 2B com 8 GB de RAM.',
          '**Modelos de embeddings:** embutido no Smart Connections; nomic-embed-text, mxbai-embed-large ou bge-m3 para plugins que chamam o Ollama.',
          '**Últimas atualizações:** Copilot 4.1.2 (9 de dezembro de 2026), Smart Connections (30 de novembro de 2026), Local GPT 4.3.13 (26 de outubro de 2026), Text Generator (6 de agosto de 2026), BMO Chatbot (12 de setembro de 2024).',
          '**Celular:** Smart Connections e Copilot Quick Chat funcionam no Obsidian Mobile; o chat com agentes do Copilot é só no computador. Do celular, o Ollama só é acessível pela rede de casa ou por uma VPN mesh.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: 'Qual combinação de plugins instalar?',
        content:
          '**Para a maioria dos usuários do Obsidian: instale o Smart Connections (notas relacionadas e busca semântica) e o Copilot for Obsidian (chat).** Adicione o Text Generator para modelos, ou o Local GPT se você mais reescreve e resume texto selecionado.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Instale o Smart Connections e o Copilot for Obsidian, conecte o Copilot ao Ollama em localhost:11434 e encontre notas relacionadas e converse sobre elas com um modelo rodando no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian com IA são duas tarefas: encontrar notas relacionadas ("que outras notas tocam nesta ideia?") e conversar sobre elas ("o que escrevi sobre isso no último trimestre?"). O Smart Connections faz a primeira com seu pequeno modelo; o Copilot faz a segunda com o modelo que você fornecer. Com o Ollama, seus prompts são processados na sua máquina. Adicione Text Generator ou Local GPT só se precisar de modelos ou ações rápidas.',
          },
        ],
        decisionBlock: {
          title: 'Decisão: quais plugins do Obsidian instalar?',
          localIf: [
            'Você quer notas relacionadas e busca por significado → Smart Connections',
            'Você quer uma barra de chat que trabalhe com suas notas → Copilot for Obsidian',
            'Você quer gerar a partir de modelos (notas diárias, resumos de reuniões) → Text Generator',
            'Você quer reescrever ou resumir texto selecionado → Local GPT',
            'Você já usa o BMO Chatbot → saiba que ele não é mais atualizado; o Copilot Quick Chat cumpre o mesmo papel',
          ],
          cloudIf: [
            'Você precisa da qualidade de um grande modelo na nuvem → um provedor na nuvem (modelos locais pequenos são mais fracos)',
            'Seu computador não roda um modelo local → um modelo hospedado, depois de conferir para onde vão suas notas',
            'Você quer IA no celular fora de casa sem servidor próprio → um provedor na nuvem',
          ],
          quick: [
            'Combinação recomendada: Smart Connections + Copilot for Obsidian',
            'Para modelos: Text Generator',
            'Para ações em seleções: Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Instale os dois plugins um de cada vez. Deixe o Smart Connections terminar o primeiro índice antes de configurar o Copilot, para que indexação e carregamento do modelo não disputem o computador.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa de plugins',
        content:
          '**Os cinco plugins diferem na busca no vault, no que geram, no uso no celular e na manutenção.** Smart Connections e Copilot resolvem problemas diferentes e se complementam.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Entre esses cinco, o Smart Connections cria seu próprio índice de embeddings do vault inteiro; os outros trabalham com o texto que você fornece, notas ligadas, busca de arquivos ou um índice externo.',
          },
          {
            type: 'plain-terms',
            text: 'O Smart Connections encontra notas relacionadas no vault inteiro, mas o núcleo gratuito não tem chat. O chat vem do Copilot. Text Generator, Local GPT e BMO Chatbot trabalham principalmente com a nota atual ou uma seleção, embora o Local GPT também possa incluir notas ligadas e PDFs.',
          },
        ],
        columns: ['Plugin', 'Busca no vault', 'Geração', 'Sincronização móvel', 'Melhor para'],
        rows: [
          {
            Plugin: 'Smart Connections',
            'Busca no vault': 'Sim (índice local próprio)',
            'Geração': 'Não (só busca)',
            'Sincronização móvel': 'No celular; índice por aparelho',
            'Melhor para': 'Notas relacionadas',
          },
          {
            Plugin: 'Copilot for Obsidian',
            'Busca no vault': 'Arquivos; por significado com Miyo',
            'Geração': 'Sim (chat, agentes, Quick Ask)',
            'Sincronização móvel': 'Só Quick Chat; agentes no PC',
            'Melhor para': 'Conversar com as notas',
          },
          {
            Plugin: 'Text Generator',
            'Busca no vault': 'Não',
            'Geração': 'Sim (modelos); parado desde ago 2026',
            'Sincronização móvel': 'Modelos sincronizam; precisa de acesso',
            'Melhor para': 'Modelos repetíveis',
          },
          {
            Plugin: 'Local GPT',
            'Busca no vault': 'Notas ligadas e PDFs (RAG)',
            'Geração': 'Sim (ações em seleções)',
            'Sincronização móvel': 'Precisa de AI Providers e modelo',
            'Melhor para': 'Ações rápidas de texto',
          },
          {
            Plugin: 'BMO Chatbot',
            'Busca no vault': 'Não',
            'Geração': 'Sim (chat); parado desde 2024',
            'Sincronização móvel': 'Precisa de acesso ao modelo',
            'Melhor para': 'Usuários atuais do BMO',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-pt.webp',
        imageCaption: 'Comparação de cinco plugins de IA para Obsidian: Smart Connections indexa o vault inteiro, Copilot for Obsidian adiciona chat e agentes, Text Generator executa modelos, Local GPT age em seleções e BMO Chatbot oferece chat simples.',
        callouts: [
          {
            type: 'tip',
            text: 'No celular, o Smart Connections pode funcionar com o modelo embutido, mas o chat exige que o aparelho alcance um modelo. Opções: (1) rodar o Ollama em um computador de casa com endereço fixo na rede e informar esse IP no lugar de localhost, (2) usar o Tailscale ou outra VPN mesh para acessar de fora, (3) aceitar que o chat local só funcione no Wi-Fi de casa.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: busca semântica do vault',
        content:
          '**O Smart Connections cria um índice de embeddings do seu vault e lista as notas relacionadas à que você está escrevendo.** A versão 4 traz um modelo de embeddings local e funciona após a instalação, sem Ollama nem chave de API. O núcleo tem código disponível (source-available); recursos extras são vendidos como plugins Pro.',
        items: [
          '**O que faz:** uma visão Connections com notas semanticamente próximas e uma visão Lookup para buscar por significado no vault.',
          '**Instalação:** Settings → Community plugins → Browse → "Smart Connections" → Install + Enable. Autor: Brian Petro.',
          '**Modelo:** nada a configurar no modelo local padrão. O modelo de embeddings pode ser trocado nas configurações do Smart Environment; usar o Ollama como provedor de embeddings aparece como recurso Pro.',
          '**Primeiro índice:** medido com a antiga busca do Copilot (nomic-embed-text no Ollama, Mac M3 Pro): 1.000 notas ~2 min, 5.000 ~10 min, 10.000 ~25 min, 20.000 ~75 min. O Smart Connections dará tempos diferentes. Depois só o que mudou é reindexado.',
          '**Armazenamento:** o índice fica em `.smart-env/` dentro do vault. O Obsidian Sync não sincroniza essa pasta oculta, então cada dispositivo cria o seu.',
          '**Última atualização:** a versão 4.7.2 saiu em 6 de agosto de 2026 e o código recebeu alterações até 30 de novembro de 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Exclua pastas de arquivo e exportação nas configurações do Smart Environment antes do primeiro índice: ele fica mais curto e exportações antigas não aparecem nos resultados.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: chat com contexto do vault',
        content:
          '**O Copilot for Obsidian fornece o chat que falta no núcleo gratuito do Smart Connections.** A versão 4 é centrada em agentes (OpenCode, Claude Code, Codex) no computador, com um Quick Chat mais simples que também funciona no celular. Com OpenCode ou Quick Chat e um modelo do Ollama, não é preciso plano pago.',
        items: [
          '**O que faz:** chat com agentes que lê e edita notas com sua permissão, Quick Chat, Quick Ask sobre texto selecionado e comandos salvos.',
          '**Instalação:** Settings → Community plugins → Browse → "Copilot" de Logan Yang → Install + Enable. Versão atual: 4.1.2 (9 de dezembro de 2026).',
          '**Configurar o Ollama:** Settings → Copilot → BYOK → Add a provider → "Ollama" → `http://localhost:11434/v1`. Para o chat com agentes, baixe o OpenCode em Settings → Copilot → Basic → Agents. O LM Studio funciona igual com `http://localhost:1234/v1`.',
          '**Buscar no vault:** os agentes acham palavras e nomes de arquivo sem índice. A busca por significado usa o Miyo, um app local separado. O Quick Chat gratuito não vasculha o vault: responde com o contexto que você anexa.',
          '**Manter local:** Claude Code, Codex e modelos hospedados pelo Copilot enviam seus prompts para a nuvem. Escolha seu modelo do Ollama no seletor se as notas devem ficar no computador.',
          '**Ideal para:** quem quer um só lugar para conversar, redigir e trabalhar com várias notas.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Vindo do Copilot 3? O antigo modo vault QA e suas configurações de embeddings sumiram, e o Copilot remove os arquivos de índice antigos. Faça backup do vault e conecte o Miyo se quiser buscar por significado.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: geração por templates',
        content:
          '**O Text Generator foi feito para tarefas repetidas: expandir notas diárias, resumir reuniões, rascunhar MOCs e gerar formatos próprios.** Os modelos são arquivos Markdown com variáveis e valem para qualquer nota. **Sem atualização desde 6 de agosto de 2026 (última versão estável: 27 de abril de 2026): confirme que funciona com sua versão do Obsidian antes de depender dele.**',
        items: [
          '**O que faz:** executa um modelo de prompt próprio com seu LLM local sobre a nota atual (ou a seleção). Os modelos podem usar variáveis de frontmatter, o título da nota e a seleção.',
          '**Instalação:** Configurações → Plugins da comunidade → Procurar → "Text Generator" → Instalar + Ativar. Autor: nhaouari.',
          '**Configurar o Ollama:** nas configurações do Text Generator escolha um provedor Ollama ou compatível com OpenAI, informe o endereço do seu servidor Ollama como endpoint e o nome do modelo, por exemplo `llama3.2:3b`.',
          '**Templates:** armazenados como arquivos Markdown em uma pasta configurada (por exemplo, `Templates/`). Um template é apenas um prompt com marcadores `{{title}}`, `{{selection}}`, `{{content}}`.',
          '**Fluxos de trabalho com atalho de teclado:** atribua um atalho a um template específico (Cmd/Ctrl+T → "Gerar a partir de template" → selecionar template). Uma tecla executa o seu template na nota atual.',
          '**Melhor para:** fluxos de trabalho que você faz dezenas de vezes — prompts de diário, perguntas de revisão semanal, resumos de notas de reunião, notas de leitura de artigos.',
        ],
        promptExamples: [
          {
            label: 'Template do Text Generator: resumidor de notas diárias',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Template do Text Generator: gerador de MOC (Mapa de Conteúdo)',
            text: '---\nname: Rascunho de MOC\n---\nGere um Map of Content a partir da lista de links de notas e resumos de uma linha abaixo. Agrupe em 3 a 5 temas, com uma frase de descrição por grupo e os links dentro de cada um.\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Você pode combinar modelos do Text Generator com o Obsidian QuickAdd para uma "revisão diária": um comando abre a nota do dia, roda o modelo de resumo e insere o resultado. O Templater pode cuidar dos cálculos de datas.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT: ações sobre texto selecionado',
        content:
          '**O Local GPT executa ações de IA sobre o texto selecionado, por um menu de contexto ou uma Action Palette em vez de uma barra de chat.** É gratuito sob licença MIT e pode incluir contexto de notas ligadas, backlinks e PDFs. Os modelos vêm do plugin separado AI Providers, que aceita o Ollama e também serviços compatíveis com OpenAI, então um provedor na nuvem é possível se você configurar.',
        items: [
          '**O que faz:** continuar textos, resumir, corrigir ortografia e gramática, achar tarefas ou rodar seus próprios prompts sobre uma seleção.',
          '**Instalação:** Settings → Community plugins → Browse → "Local GPT" e também "AI Providers". Autor: pfrankov.',
          '**Configurar o Ollama:** Settings → AI Providers → adicione um provedor Ollama em `http://localhost:11434` e escolha-o no Local GPT.',
          '**Contexto:** notas ligadas, backlinks e PDFs. O desenvolvedor sugere nomic-embed-text para inglês e bge-m3 para outros idiomas.',
          '**Última atualização:** versão 4.3.13 (26 de outubro de 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para que o texto das notas fique no computador, configure só provedores locais no AI Providers e confira qual modelo cada ação salva usa. O Local GPT não bloqueia provedores na nuvem por você.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: chat leve',
        content:
          '**Atenção: o BMO Chatbot não é atualizado desde 12 de setembro de 2024 e provavelmente está sem manutenção.** A versão mais recente, 2.3.3, é de 25 de julho de 2024, e o desenvolvedor escreve que está sem tempo. É um chat lateral simples sobre a nota atual; para uma instalação nova, escolha um plugin mantido.',
        items: [
          '**O que faz:** chat lateral que pode usar a nota atual como contexto, com perfis e prompts salvos.',
          '**Instalação:** Settings → Community plugins → Browse → "BMO Chatbot" → Install + Enable. Autor: longy2k.',
          '**Configurar o Ollama:** informe a URL da API REST do Ollama nas configurações e escolha um modelo. Com chaves de API também aceita provedores na nuvem.',
          '**Riscos:** não espere correções para novas versões do Obsidian nem para novas interfaces de modelos.',
          '**Alternativa:** Copilot Quick Chat para conversar sobre uma nota anexada ou Local GPT para ações em seleções.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se o BMO Chatbot funciona para você hoje, guarde seus prompts e perfis para levá-los a outro plugin quando algo quebrar.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: 'A combinação recomendada: Smart Connections + Copilot',
        content:
          '**Instale o Smart Connections e o Copilot for Obsidian e dê ao Copilot um modelo do Ollama.** Assim você cobre as duas tarefas mais comuns — achar notas relacionadas e conversar sobre elas — com modelos rodando no seu computador.',
        numberedItems: [
          '**Instale o Ollama:** `brew install ollama` (macOS) ou baixe em ollama.com (Windows / Linux). Baixe um modelo: `ollama pull llama3.2:3b`, ou `ollama pull qwen3.5:4b` para o chat com agentes. Opcionalmente, `ollama pull nomic-embed-text` para plugins que pedem embeddings do Ollama.',
          '**Inicie o Ollama:** ele costuma rodar como serviço após a instalação. Confira se `curl http://localhost:11434/api/tags` retorna seus modelos.',
          '**Instale o Smart Connections** e deixe o modelo local embutido indexar o vault. Não é preciso endpoint.',
          '**Instale o Copilot for Obsidian,** adicione o Ollama em Settings → Copilot → BYOK com `http://localhost:11434/v1`, baixe o OpenCode em Agents e escolha seu modelo do Ollama. Conecte o Miyo se quiser busca por significado.',
          '**Teste:** abra uma nota e veja a visão Connections; depois pergunte ao Copilot sobre um tema que você escreveu e confira se a resposta liga para notas reais.',
          '**Opcional:** adicione o Text Generator para modelos ou o Local GPT para ações em seleções.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-pt.webp',
        imageCaption: 'Configuração do Smart Connections e do Copilot for Obsidian: instalar o Ollama e um modelo, verificar em localhost:11434, indexar o vault com o Smart Connections, conectar o Copilot ao endpoint /v1 e testar o chat com as notas.',
        callouts: [
          {
            type: 'tip',
            text: 'O chat com agentes envia ao modelo instruções longas e resultados de ferramentas; com contexto curto, notas são esquecidas ou ignoradas. O Ollama define o tamanho padrão do contexto pela memória de vídeo; aumente com `OLLAMA_CONTEXT_LENGTH` se as respostas deixarem conteúdo de fora e conte com mais memória.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Fluxos de trabalho: notas diárias, MOCs, assistência de escrita',
        content:
          '**Três tipos de trabalho mostram a dupla em ação: resumir, estruturar e revisar.** O Smart Connections traz à tona notas relacionadas, o Copilot redige e o Text Generator pode acrescentar modelos.',
        items: [
          '**Resumo da nota diária:** selecione o texto, abra o Quick Ask e peça três tópicos sobre decisões, bloqueios e tarefas de amanhã. Salve o prompt como comando.',
          '**Rascunho de MOC (Map of Content):** consulte a visão Connections, mencione as notas no Copilot Chat e peça um mapa com 3 a 5 grupos. Revise antes de salvar.',
          '**Lacunas no texto:** pergunte no Copilot Chat "Pelas minhas notas sobre [tema], que perspectivas estão faltando?" e confira quais notas foram lidas.',
          '**Revisão semanal:** um modelo do Text Generator ou um comando do Copilot resume as últimas sete notas diárias em avanços, bloqueios e temas.',
          '**Notas de leitura:** abra a nota de origem e peça três pares de pergunta e resposta para repetição espaçada.',
          '**Ligar notas esquecidas:** a visão Connections mostra notas que você não abre há meses e estimula a unir o antigo ao atual.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Um hábito útil é consultar o Smart Connections todo dia. De manhã, abra a nota diária e veja na visão Connections as notas relacionadas do seu arquivo. Notas esquecidas sobre o mesmo tema podem reaparecer.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'Sincronização móvel: Obsidian Sync vs iCloud vs Git',
        content:
          '**No Obsidian Mobile importam duas coisas: se o plugin funciona no celular e se o celular alcança um modelo.** O índice do Smart Connections é o que a sincronização trata pior.',
        items: [
          '**Obsidian Sync (pago):** sincroniza notas e a pasta de configurações `.obsidian`, mas não outras pastas ocultas. Por isso `.smart-env/` não é copiada e cada dispositivo cria seu índice.',
          '**iCloud Drive:** pode copiar `.smart-env/` junto com o vault. Ela tem muitos arquivos gerados que mudam com frequência: fique atento a conflitos e reconstrua o índice se os resultados parecerem errados.',
          '**Git:** adicione `.smart-env/` ao `.gitignore` para manter os arquivos de índice fora do histórico; cada dispositivo indexa sozinho.',
          '**Ollama pelo celular:** o Ollama escuta por padrão em `127.0.0.1:11434`. Com `OLLAMA_HOST=0.0.0.0:11434` fica acessível na rede; informe no plugin o IP local do computador (por exemplo `192.168.1.20`). O Ollama não tem login: faça isso só em rede confiável.',
          '**VPN mesh:** o Tailscale ou ferramenta parecida liga o celular ao computador de casa fora do Wi-Fi sem expor o Ollama à internet.',
          '**O que roda no celular:** o Smart Connections informa que funciona em dispositivos móveis; o primeiro índice de um vault grande é lento. O Copilot oferece Quick Chat no celular e o chat com agentes só no computador.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não conte com nenhum método de sincronização para levar o índice do Smart Connections com segurança. Trate `.smart-env/` como um cache que cada dispositivo pode reconstruir.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'Escala do vault: 1K, 5K, 10K, 20K notas',
        content:
          '**O tempo de indexação cresce com o tamanho do vault, e o primeiro índice é a parte lenta.** Os valores abaixo foram medidos em um Mac M3 Pro (16 GB de memória unificada) com embeddings `nomic-embed-text` e chat Llama 3.2 3B, usando a antiga busca interna do Copilot. Smart Connections 4 e Copilot 4 funcionam de outro modo por padrão: leia a tabela como ordem de grandeza.',
        columns: ['Tamanho do vault', 'Índice inicial (antiga busca do Copilot)', 'Reindexação por alteração', 'Latência de chat (Copilot)', 'Notas'],
        rows: [
          { 'Tamanho do vault': '1.000 notas', 'Índice inicial (antiga busca do Copilot)': '~2 min', 'Reindexação por alteração': '<1 seg', 'Latência de chat (Copilot)': '~1–2 seg primeiro token', 'Notas': 'Confortável em qualquer hardware moderno.' },
          { 'Tamanho do vault': '5.000 notas', 'Índice inicial (antiga busca do Copilot)': '~10 min', 'Reindexação por alteração': '<1 seg', 'Latência de chat (Copilot)': '~1–2 seg primeiro token', 'Notas': 'Ponto ideal para a maioria dos trabalhadores do conhecimento.' },
          { 'Tamanho do vault': '10.000 notas', 'Índice inicial (antiga busca do Copilot)': '~25 min', 'Reindexação por alteração': '~1–2 seg', 'Latência de chat (Copilot)': '~2–3 seg primeiro token', 'Notas': 'Ainda totalmente utilizável; considere dividir se notar lentidões.' },
          { 'Tamanho do vault': '20.000 notas', 'Índice inicial (antiga busca do Copilot)': '~75 min', 'Reindexação por alteração': '~2–4 seg', 'Latência de chat (Copilot)': '~3–5 seg primeiro token', 'Notas': 'Planeje o índice inicial durante a noite. Uso de disco do índice ~800 MB–1,2 GB (antiga busca do Copilot).' },
          { 'Tamanho do vault': '50.000+ notas', 'Índice inicial (antiga busca do Copilot)': '4–8 horas', 'Reindexação por alteração': '~5–10 seg', 'Latência de chat (Copilot)': '~5–10 seg primeiro token', 'Notas': 'No limite do prático. Considere sub-vaults ou mxbai-embed-large se a precisão for prioridade.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O tamanho do vault pesa muito mais no primeiro índice do que no dia a dia, porque depois só as notas alteradas são reindexadas. Em vaults grandes, rode o primeiro índice à noite.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Outros plugins de IA local para Obsidian',
        content: '**Mais três plugins aparecem em buscas por IA local no Obsidian; o PromptQuorum não os testou.** As descrições vêm das páginas dos próprios plugins.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper):** chat com as notas, notas relacionadas e ações de texto com Ollama, LM Studio ou outro servidor compatível com OpenAI. Versão 2.6.2 (13 de outubro de 2026), licença MIT.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub):** chat com Ollama, LM Studio, vLLM ou AnythingLLM, com índice de embeddings local e automação. Versão 0.25.6 (13 de dezembro de 2026), licença MIT.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire):** roda no Obsidian agentes de linha de comando como OpenCode, Claude Code ou Codex, só no computador. Ele não serve modelos. Versão 2.0.19 (12 de dezembro de 2026), licença MIT.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Esperar que o Obsidian Sync copie o índice.** `.smart-env/` é uma pasta oculta e não é sincronizada. Deixe cada dispositivo indexar.',
          '**Incluir `.smart-env/` em um vault no Git.** Os arquivos gerados mudam sempre e incham o histórico. Coloque a pasta no `.gitignore`.',
          '**Apontar o celular para `localhost`.** Nele, localhost é o próprio celular. Use o IP local do computador ou um endereço de VPN mesh.',
          '**Escolher sem querer um modelo na nuvem.** Copilot e Local GPT podem usar a nuvem. Confira o modelo antes de falar de notas privadas.',
          '**Deixar o contexto curto demais.** Se as respostas ignoram partes, aumente o contexto do Ollama ou anexe menos notas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) e [configurações do Smart Environment](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot), com a documentação sobre provedores de LLM e busca no vault.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT e AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) e [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com), sua [biblioteca de modelos](https://ollama.com/library) e o [FAQ](https://docs.ollama.com/faq).',
          'Obsidian Sync — [quais arquivos são sincronizados](https://help.obsidian.md/sync/settings).',
          'Outros plugins — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper), [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub), [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é o melhor LLM local para o Obsidian?',
            a: 'Não existe um único melhor modelo. Para chat e resumos em um computador de 16 GB, Llama 3.2 3B e Phi-4 Mini são pontos de partida leves; para chat com agentes que chamam ferramentas, experimente um modelo mais novo como Qwen3.5 4B. Com 8 GB de RAM, Qwen3.5 2B. O Smart Connections traz seu próprio modelo de embeddings; plugins que usam o Ollama podem usar nomic-embed-text ou bge-m3. O PromptQuorum não comparou o Qwen3.5 no Obsidian: teste nas suas notas.',
          },
          {
            q: 'Qual plugin do Obsidian funciona melhor com o Ollama?',
            a: 'Para a maioria: Smart Connections para notas relacionadas e Copilot for Obsidian para o chat. O Copilot se conecta ao Ollama em Settings → Copilot → BYOK com `http://localhost:11434/v1`. O Smart Connections usa modelo local próprio e não precisa do Ollama. Adicione Text Generator para modelos ou Local GPT para ações em seleções.',
          },
          {
            q: 'Os plugins conseguem lidar com um vault de 10.000 notas?',
            a: 'Sim. Com nomic-embed-text no Ollama em um Mac M3 Pro, o primeiro índice, medido com a antiga busca do Copilot, levou ~25 minutos para 10.000 notas e depois ~1–2 segundos por alteração. Com 20.000 notas, conte ~75 minutos; a partir de 50.000, de 4 a 8 horas ou divida o vault. O Smart Connections dará outros tempos.',
          },
          {
            q: 'Esses plugins sincronizam para o móvel?',
            a: 'Plugins e configurações podem sincronizar, mas o índice do Smart Connections não vai junto no Obsidian Sync porque `.smart-env/` é uma pasta oculta. Cada dispositivo cria o seu. Para usar um modelo do Ollama pelo celular, é preciso chegar pela rede de casa ou por uma VPN mesh como o Tailscale.',
          },
          {
            q: 'Posso usar vários plugins de IA juntos?',
            a: 'Sim. Smart Connections e Copilot formam boa dupla porque fazem coisas diferentes; dá para somar Text Generator ou Local GPT. Vários plugins de chat raramente ajudam: escolha um.',
          },
          {
            q: 'Qual plugin é melhor para escrever dentro de notas?',
            a: 'Para texto selecionado, Copilot Quick Ask ou Local GPT. Para resultados repetíveis como "resumir cada ata", um modelo do Text Generator ou um comando salvo do Copilot.',
          },
          {
            q: 'Como faço prompts sobre todo o meu vault?',
            a: 'Com o Copilot Chat no computador: o agente busca nos arquivos e, com o app local Miyo, também por significado. Anexe as notas mais relevantes para ajudar modelos pequenos. O Smart Connections ajuda a achá-las, mas o núcleo gratuito não escreve uma resposta combinada.',
          },
          {
            q: 'Posso usar esses para diário diário?',
            a: 'Sim. Dois usos úteis: a visão do Smart Connections mostra notas relacionadas ao abrir a nota do dia, e um modelo ou comando no fim do dia a resume em decisões, bloqueios e tarefas.',
          },
          {
            q: 'Os plugins sobrevivem às atualizações do Obsidian?',
            a: 'Nem sempre. Copilot, Smart Connections e Local GPT foram atualizados no fim de 2026. O Text Generator está parado desde 6 de agosto de 2026 e o BMO Chatbot desde 12 de setembro de 2024. Veja versões e issues no GitHub antes de depender de um plugin.',
          },
          {
            q: 'Qual desses plugins é o mais usado?',
            a: 'Pelas estatísticas de download de plugins do Obsidian, o Copilot passa de 4 milhões, o Smart Connections de 1 milhão e o Text Generator de 500 mil. O BMO Chatbot tem bem menos. Downloads mostram alcance, não qualidade nem manutenção.',
          },
          {
            q: 'Posso rodar o plugin de IA em uma máquina diferente?',
            a: 'Sim. Rode o Ollama em um computador mais forte em casa, defina `OLLAMA_HOST=0.0.0.0:11434` e informe o endereço local dele, como `http://192.168.1.20:11434/v1`, no plugin. Um notebook passa a usar modelos maiores. Faça isso só em rede confiável e use uma VPN mesh como o Tailscale fora de casa.',
          },
          {
            q: 'Posso usar um modelo local para buscar no vault com o plugin Grimoire?',
            a: 'O Grimoire não roda modelos nem fornece embeddings. Ele controla agentes de linha de comando, então o modelo local é configurado em um deles, por exemplo OpenCode com Ollama, e precisa aceitar chamadas de ferramentas. Para buscar por significado com modelo local, use um plugin que crie um índice, como Smart Connections ou Local LLM Hub. O PromptQuorum não testou o Grimoire.',
          },
          {
            q: 'Por que meu modelo local ignora partes das notas?',
            a: 'A causa comum é um contexto pequeno demais. O Ollama escolhe o tamanho padrão pela memória de vídeo e ele pode ficar em cerca de 4.000 tokens. Aumente `OLLAMA_CONTEXT_LENGTH` e reinicie o Ollama, ou anexe menos notas. Contexto maior exige mais memória.',
          },
          {
            q: 'Posso usar o LM Studio em vez do Ollama com o Obsidian?',
            a: 'Sim. Carregue um modelo no LM Studio, inicie o servidor local e informe `http://localhost:1234/v1` no plugin. O Copilot oferece o LM Studio como tipo de provedor. Se um plugin mostrar erro de CORS, ative o CORS nas configurações do servidor do LM Studio.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Plugins de notas com IA para Obsidian e Logseq, comparados](/pt/power-local-llm/obsidian-logseq-ai-plugins) — para que servem de fato Smart Connections, Copilot for Obsidian, Text Generator, logseq-copilot e BMO Chatbot, e para que não servem.',
          '[LLM local com Logseq e Joplin](/pt/power-local-llm/local-llm-with-logseq-and-joplin) — alternativas open source adjacentes para leitores que preferem Logseq ou Joplin ao Obsidian.',
          '[Base de conhecimento pessoal com LLM local 2026](/pt/power-local-llm/local-llm-personal-knowledge-base) — a arquitetura de PKB mais ampla na qual o Obsidian se integra; cobre a camada RAG, estratégias de tags e fluxos de trabalho de 10K itens.',
          '[Construa RAG local nos seus PDFs em 30 minutos (Ollama + AnythingLLM)](/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step) — base sobre embeddings e recuperação, a ideia por trás de plugins semânticos como o Smart Connections.',
          '[Redação de romances e roteiros com LLMs locais (2026)](/pt/power-local-llm/local-llm-screenwriting-and-novel-drafting) — o Obsidian como camada de redação para escrita de formato longo.',
          '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms) — autoridade de modelos mais ampla para escolher os modelos de chat e embeddings por trás desses plugins.',
          '[Diretório de software de LLM local 2026](/pt/directory) — listagens de diretório para Ollama, Smart Connections, Copilot e outros componentes desta pilha.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Obsidian + LLM Local: 5 Plugins que Transformam seu Vault em um Segundo Cérebro (2026)',
      description: 'Cinco plugins do Obsidian testados com Ollama local em 2026: Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot. Melhor combinação, escala do vault e sincronização móvel.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/local-llm-with-obsidian',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-24',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: '⁨Obsidian + Ollama⁩: ⁨5⁩ ملحقات ⁨LLM⁩ محلي لمخزنك (⁨2026⁩)',
    seoTitle: 'أفضل ملحقات ⁨Obsidian⁩ لـ ⁨LLM⁩ محلي مع ⁨Ollama⁩ ⁨2026⁩',
    intro:
      'تبدأ بيئة LLM المحلية الجيدة في Obsidian من Ollama ونموذج دردشة صغير مثل Llama 3.2 3B أو Phi-4 Mini وملحقين: Smart Connections لإيجاد الملاحظات المرتبطة، وCopilot for Obsidian للدردشة. يقارن هذا الدليل خمسة ملحقات — Smart Connections وCopilot for Obsidian وText Generator وLocal GPT وBMO Chatbot — من حيث البحث في المخزن والدردشة وإجراءات النص والتخصيص والعمل على الهاتف وحالة الصيانة. ملحقان منها (Text Generator وBMO Chatbot) بلا تحديث منذ أكثر من ثلاثة أشهر، فتحقق منهما قبل الاعتماد عليهما.',
    metaDescription:
      'أفضل ملحقات ⁨Obsidian⁩ لـ ⁨LLM⁩ محلي مع ⁨Ollama⁩ في ⁨2026⁩: ⁨Smart Connections⁩ وCopilot وText Generator وLocal GPT وBMO Chatbot — مُختبرة ومقارنة.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-ar.webp',
    twitterDescription:
      'أفضل ملحقات Obsidian لـ LLM محلي مع Ollama في 2026: Smart Connections (بحث دلالي في المخزن) + Copilot for Obsidian (دردشة). الملحقات الخمسة مُختبرة. تحفظات المزامنة المحمولة.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB unified memory)',
      'PC with RTX 3060 12 GB or RTX 4060 8 GB',
      'PC with 16 GB RAM (CPU-only fallback)',
    ],
    audience:
      'مستخدمو Obsidian المتقدمون والعمال المعرفيون والباحثون والكتّاب الذين يديرون مخازن من 1,000–20,000 ملاحظة ويريدون ميزات ذكاء اصطناعي دون إرسال ملاحظاتهم إلى خدمة سحابية.',
    readTime: '14 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ملحق LLM محلي Obsidian',
    targetKeywords: [
      'obsidian local llm',
      'obsidian ollama plugin',
      'smart connections obsidian local',
      'copilot for obsidian local',
      'obsidian second brain ai',
      'obsidian plugin private llm',
    ],
    leadAnswerBlock:
      '**لمعظم مستخدمي Obsidian، يُنصح بتثبيت Smart Connections للملاحظات المرتبطة وCopilot for Obsidian للدردشة، وربط Copilot بخادم Ollama محلي.** يبني Smart Connections فهرسه بنموذج تضمين محلي مدمج دون Ollama أو مفتاح API. يتصل Copilot 4 بـ Ollama من Settings → Copilot → BYOK بالعنوان `http://localhost:11434/v1`؛ ودردشة الوكلاء على الحاسوب تستكشف المخزن بأدوات الملفات، أما البحث بالمعنى فيحتاج إلى تطبيق Miyo المحلي. يمكن استخدام Text Generator للقوالب، لكنه بلا تحديث منذ 6 أغسطس 2026. فهرس Smart Connections موجود في `.smart-env/`، وهو مجلد مخفي لا يزامنه Obsidian Sync، لذا يبني كل جهاز فهرسه.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل مزيج من ملحقات Obsidian لنماذج اللغة المحلية في 2026؟',
        answer:
          'التركيبة الموصى بها هي Smart Connections مع Copilot for Obsidian. يعرض Smart Connections الملاحظات المرتبطة ويتيح بحثًا دلاليًا بنموذج تضمين محلي مدمج. ويوفر Copilot الدردشة مع Ollama كمزود خاص بك: تبحث دردشة الوكلاء على الحاسوب في ملفات المخزن، ويضيف تطبيق Miyo المحلي البحث بالمعنى. يضيف Text Generator القوالب، ويضيف Local GPT إجراءات على النص المحدد. ما زال BMO Chatbot قابلًا للتثبيت لكنه بلا تحديث منذ 2024. يكفي Llama 3.2 3B أو Phi-4 Mini للدردشة والتلخيص؛ ولدردشة الوكلاء التي تستدعي الأدوات جرّب نموذجًا أحدث يدعم الأدوات مثل Qwen3.5 4B.',
        bullets: [
          'Smart Connections — ملاحظات مرتبطة وبحث دلالي بنموذج تضمين محلي مدمج.',
          'Copilot for Obsidian — دردشة ووكلاء؛ اربط Ollama كمزود.',
          'Text Generator — قوالب للمهام المتكررة. بلا تحديث منذ 6 أغسطس 2026.',
          'Local GPT — إجراءات على النص المحدد مع سياق الملاحظات المرتبطة وملفات PDF.',
          'BMO Chatbot — دردشة بسيطة حول الملاحظة الحالية. بلا تحديث منذ 2024.',
          'نماذج Ollama: Llama 3.2 3B أو Phi-4 Mini (دردشة خفيفة)، Qwen3.5 4B (الأدوات)، nomic-embed-text أو bge-m3 (التضمين).',
          'الهاتف: لا ينسخ Obsidian Sync المجلد .smart-env/، فيفهرس كل جهاز بنفسه.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'أي مزيج من الملحقات تثبّت؟', anchor: '#which-plugins' },
      { label: 'جدول مقارنة الملحقات', anchor: '#comparison-table' },
      { label: 'Smart Connections: البحث الدلالي في المخزن', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: دردشة بسياق المخزن', anchor: '#copilot' },
      { label: 'Text Generator: التوليد بالقوالب', anchor: '#text-generator' },
      { label: 'Local GPT: إجراءات على النص المحدد', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: دردشة خفيفة', anchor: '#bmo-chatbot' },
      { label: 'المزيج الموصى به: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: 'سير العمل: الملاحظات اليومية، وMOCs، ومساعدة الكتابة', anchor: '#workflows' },
      { label: 'المزامنة المحمولة: Obsidian Sync مقابل iCloud مقابل Git', anchor: '#mobile-sync' },
      { label: 'حجم المخزن: 1K و5K و10K و20K ملاحظة', anchor: '#vault-scale' },
      { label: 'ملحقات ذكاء اصطناعي محلي أخرى لـ Obsidian', anchor: '#other-plugins' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Smart Connections + Copilot for Obsidian هي التركيبة الموصى بها لمعظم المستخدمين.** يجد Smart Connections الملاحظات المرتبطة بنموذج تضمين محلي مدمج؛ ويتولى Copilot الدردشة ويمكنه استخدام نموذج محلي عبر Ollama.',
          '**تحقق من الصيانة قبل التثبيت.** لم يتلقَّ BMO Chatbot تحديثًا منذ 12 سبتمبر 2024 ويقول مطوره إنه لا يملك الوقت. وText Generator بلا تحديث منذ 6 أغسطس 2026. أما Smart Connections وCopilot وLocal GPT فحُدّثت بين أكتوبر وديسمبر 2026.',
          '**غيّر Copilot 4 طريقة الإعداد المحلي.** أضف Ollama في Settings → Copilot → BYOK بالعنوان `http://localhost:11434/v1`. أُلغي فهرس المخزن القديم داخل الملحق، وصار البحث بالمعنى عبر تطبيق Miyo.',
          '**فهرس Smart Connections لا ينتقل مع Obsidian Sync.** يُحفظ في `.smart-env/`، وObsidian Sync يتخطى المجلدات التي تبدأ بنقطة، فيبني كل جهاز فهرسه.',
          '**يغطي Text Generator وLocal GPT العمل على النص.** يشغّل الأول قوالب Markdown، ويعمل الثاني على النص المحدد من قائمة السياق أو لوحة الأوامر.',
          '**حجم المخزن (nomic-embed-text عبر Ollama، قيس ببحث المخزن القديم في Copilot):** على Mac M3 Pro تستغرق 1,000 ملاحظة نحو دقيقتين، و5,000 نحو 10 دقائق، و10,000 نحو 25 دقيقة، و20,000 نحو 75 دقيقة. تختلف الأزمنة مع Smart Connections.',
          '**النماذج:** Llama 3.2 3B أو Phi-4 Mini للدردشة الخفيفة، ونموذج يدعم الأدوات مثل Qwen3.5 4B لدردشة الوكلاء، وnomic-embed-text (768 بُعدًا) أو bge-m3 (للملاحظات غير الإنجليزية) حين يطلب ملحق نموذج تضمين من Ollama.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**الملحقات المشمولة:** Smart Connections وCopilot for Obsidian وText Generator وLocal GPT وBMO Chatbot.',
          '**خلفية LLM:** Ollama أو LM Studio، وكلاهما يقدم نقطة نهاية متوافقة مع OpenAI على حاسوبك.',
          '**نقاط النهاية الافتراضية:** Ollama `http://localhost:11434/v1`، وLM Studio `http://localhost:1234/v1`.',
          '**نماذج الدردشة:** Llama 3.2 3B (نحو 2 GB)، Phi-4 Mini (نحو 2.5 GB)، Qwen3.5 4B (نحو 3.3 GB)؛ وQwen3.5 2B مع ذاكرة 8 GB.',
          '**نماذج التضمين:** مدمج في Smart Connections؛ وnomic-embed-text أو mxbai-embed-large أو bge-m3 للملحقات التي تستدعي Ollama.',
          '**آخر التحديثات:** Copilot 4.1.2 (9 ديسمبر 2026)، Smart Connections (30 نوفمبر 2026)، Local GPT 4.3.13 (26 أكتوبر 2026)، Text Generator (6 أغسطس 2026)، BMO Chatbot (12 سبتمبر 2024).',
          '**الهاتف:** يعمل Smart Connections وCopilot Quick Chat على Obsidian Mobile؛ ودردشة وكلاء Copilot للحاسوب فقط. لا يصل الهاتف إلى Ollama إلا عبر شبكة المنزل أو VPN شبكي.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: 'أي مزيج من الملحقات تثبّت؟',
        content:
          '**لمعظم مستخدمي Obsidian: ثبّت Smart Connections (الملاحظات المرتبطة والبحث الدلالي) وCopilot for Obsidian (الدردشة).** أضف Text Generator للقوالب، أو Local GPT إذا كنت تعيد صياغة النص المحدد وتلخصه غالبًا.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ثبّت Smart Connections وCopilot for Obsidian، واربط Copilot بـ Ollama على localhost:11434، فتجد الملاحظات المرتبطة وتتحدث عنها بنموذج يعمل على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'استخدام الذكاء الاصطناعي المحلي في Obsidian مهمتان: إيجاد الملاحظات المرتبطة ("ما الملاحظات الأخرى التي تتناول هذه الفكرة؟") والدردشة حولها ("ماذا كتبت عن هذا الربع الماضي؟"). ينجز Smart Connections الأولى بنموذجه الصغير، وينجز Copilot الثانية بالنموذج الذي تحدده. مع Ollama تُعالج مطالباتك على جهازك. أضف Text Generator أو Local GPT فقط عند الحاجة إلى قوالب أو إجراءات سريعة.',
          },
        ],
        decisionBlock: {
          title: 'القرار: أي ملحقات Obsidian تثبّت؟',
          localIf: [
            'تريد ملاحظات مرتبطة وبحثًا بالمعنى → Smart Connections',
            'تريد شريط دردشة يعمل مع ملاحظاتك → Copilot for Obsidian',
            'تريد توليدًا من قوالب (الملاحظات اليومية وملخصات الاجتماعات) → Text Generator',
            'تريد إعادة صياغة نص محدد أو تلخيصه → Local GPT',
            'تستخدم BMO Chatbot بالفعل → لم يعد يُحدَّث؛ ويؤدي Copilot Quick Chat المهمة نفسها',
          ],
          cloudIf: [
            'تحتاج إلى جودة نموذج سحابي كبير → مزود سحابي (النماذج المحلية الصغيرة أضعف)',
            'حاسوبك لا يشغّل نموذجًا محليًا → نموذج مستضاف بعد التحقق من وجهة ملاحظاتك',
            'تريد الذكاء الاصطناعي على الهاتف خارج المنزل دون خادم خاص → مزود سحابي',
          ],
          quick: [
            'التركيبة الموصى بها: Smart Connections + Copilot for Obsidian',
            'للقوالب: Text Generator',
            'لإجراءات النص المحدد: Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'ثبّت الملحقين واحدًا تلو الآخر. دع Smart Connections ينهي فهرسه الأول قبل إعداد Copilot حتى لا تتنافس الفهرسة وتحميل النموذج على موارد الجهاز.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول مقارنة الملحقات',
        content:
          '**تختلف الملحقات الخمسة في البحث في المخزن وما تولّده والعمل على الهاتف والصيانة.** يحل Smart Connections وCopilot مشكلتين مختلفتين ويكمل أحدهما الآخر.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'من بين هذه الخمسة يبني Smart Connections فهرس تضمين خاصًا به للمخزن كاملًا؛ أما البقية فتعمل بالنص الذي تعطيها أو بالملاحظات المرتبطة أو بحث الملفات أو فهرس خارجي.',
          },
          {
            type: 'plain-terms',
            text: 'يجد Smart Connections الملاحظات المرتبطة في المخزن كله لكن نواته المجانية بلا دردشة، والدردشة يوفرها Copilot. تعمل Text Generator وLocal GPT وBMO Chatbot أساسًا على الملاحظة الحالية أو نص محدد، وإن كان Local GPT يستطيع إضافة الملاحظات المرتبطة وملفات PDF.',
          },
        ],
        columns: ['الملحق', 'البحث في المخزن', 'التوليد', 'المزامنة المحمولة', 'الأنسب لـ'],
        rows: [
          {
            'الملحق': 'Smart Connections',
            'البحث في المخزن': 'نعم (فهرس محلي خاص)',
            'التوليد': 'لا (بحث فقط)',
            'المزامنة المحمولة': 'يعمل على الهاتف؛ فهرس لكل جهاز',
            'الأنسب لـ': 'الملاحظات المرتبطة',
          },
          {
            'الملحق': 'Copilot for Obsidian',
            'البحث في المخزن': 'الملفات؛ وبالمعنى عبر Miyo',
            'التوليد': 'نعم (دردشة ووكلاء)',
            'المزامنة المحمولة': 'Quick Chat فقط على الهاتف',
            'الأنسب لـ': 'الدردشة مع الملاحظات',
          },
          {
            'الملحق': 'Text Generator',
            'البحث في المخزن': 'لا',
            'التوليد': 'نعم (قوالب)؛ بلا تحديث منذ 6 أغسطس 2026',
            'المزامنة المحمولة': 'القوالب تُزامَن؛ يلزم الوصول للنموذج',
            'الأنسب لـ': 'قوالب متكررة',
          },
          {
            'الملحق': 'Local GPT',
            'البحث في المخزن': 'ملاحظات مرتبطة وPDF (RAG)',
            'التوليد': 'نعم (إجراءات على التحديد)',
            'المزامنة المحمولة': 'يلزم AI Providers ونموذج',
            'الأنسب لـ': 'إجراءات نص سريعة',
          },
          {
            'الملحق': 'BMO Chatbot',
            'البحث في المخزن': 'لا',
            'التوليد': 'نعم (دردشة)؛ بلا تحديث منذ 2024',
            'المزامنة المحمولة': 'يلزم الوصول للنموذج',
            'الأنسب لـ': 'مستخدمو BMO الحاليون',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-ar.webp',
        imageCaption: 'مقارنة خمسة ملحقات ذكاء اصطناعي لـ Obsidian: يفهرس Smart Connections المخزن كله، ويضيف Copilot الدردشة والوكلاء، ويشغّل Text Generator القوالب، ويعمل Local GPT على التحديد، ويقدم BMO Chatbot دردشة بسيطة.',
        callouts: [
          {
            type: 'tip',
            text: 'على الهاتف يمكن لـ Smart Connections العمل بنموذجه المدمج، لكن الدردشة تتطلب وصول الهاتف إلى نموذج. الخيارات: (1) تشغيل Ollama على حاسوب منزلي بعنوان ثابت على الشبكة وإدخال هذا العنوان بدل localhost، (2) استخدام Tailscale أو VPN شبكي آخر للوصول من الخارج، (3) قبول أن الدردشة المحلية تعمل على Wi-Fi المنزل فقط.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: البحث الدلالي في المخزن',
        content:
          '**يبني Smart Connections فهرس تضمين لمخزنك ويعرض الملاحظات المرتبطة بالملاحظة التي تكتبها.** يأتي الإصدار 4 بنموذج تضمين محلي ويعمل بعد التثبيت دون Ollama أو مفتاح API. نواته متاحة المصدر (source-available)، والميزات الإضافية تُباع كملحقات Pro.',
        items: [
          '**ما يفعله:** عرض Connections للملاحظات القريبة دلاليًا، وعرض Lookup للبحث بالمعنى في المخزن.',
          '**التثبيت:** Settings → Community plugins → Browse → "Smart Connections" → Install + Enable. المطور: Brian Petro.',
          '**النموذج:** لا يحتاج النموذج المحلي الافتراضي إلى إعداد. يمكن تغيير نموذج التضمين من إعدادات Smart Environment، واستخدام Ollama كمزود تضمين مدرج كميزة Pro.',
          '**الفهرسة الأولى:** قيست ببحث المخزن القديم في Copilot (nomic-embed-text عبر Ollama، على Mac M3 Pro): 1,000 ملاحظة نحو دقيقتين، و5,000 نحو 10 دقائق، و10,000 نحو 25 دقيقة، و20,000 نحو 75 دقيقة. يعطي Smart Connections أزمنة مختلفة. بعدها تُعاد فهرسة التغييرات فقط.',
          '**التخزين:** الفهرس في `.smart-env/` داخل المخزن. لا يزامن Obsidian Sync هذا المجلد المخفي، فيبني كل جهاز فهرسه.',
          '**آخر تحديث:** صدر الإصدار 4.7.2 في 6 أغسطس 2026 واستمر تحديث الشيفرة حتى 30 نوفمبر 2026.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'استبعد مجلدات الأرشيف والتصدير من إعدادات Smart Environment قبل الفهرسة الأولى، فتصبح أقصر ولا تظهر الملفات القديمة في النتائج.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: دردشة بسياق المخزن',
        content:
          '**يوفر Copilot for Obsidian الدردشة التي تنقص النواة المجانية لـ Smart Connections.** يتمحور الإصدار 4 على الحاسوب حول الوكلاء (OpenCode وClaude Code وCodex)، مع Quick Chat أبسط يعمل على الهاتف أيضًا. باستخدام OpenCode أو Quick Chat مع نموذج Ollama لا تلزم خطة مدفوعة.',
        items: [
          '**ما يفعله:** دردشة وكلاء تقرأ الملاحظات وتعدلها بإذنك، وQuick Chat، وQuick Ask على النص المحدد، وأوامر محفوظة.',
          '**التثبيت:** Settings → Community plugins → Browse → "Copilot" من Logan Yang → Install + Enable. الإصدار الحالي: 4.1.2 (9 ديسمبر 2026).',
          '**إعداد Ollama:** Settings → Copilot → BYOK → Add a provider → "Ollama" → `http://localhost:11434/v1`. ولدردشة الوكلاء نزّل OpenCode من Settings → Copilot → Basic → Agents. ويعمل LM Studio بالطريقة نفسها مع `http://localhost:1234/v1`.',
          '**البحث في المخزن:** يجد الوكلاء الكلمات وأسماء الملفات دون فهرس. ويستخدم البحث بالمعنى تطبيق Miyo المحلي المنفصل. لا يبحث Quick Chat المجاني في المخزن من تلقاء نفسه، بل يجيب من السياق الذي ترفقه.',
          '**البقاء محليًا:** ترسل Claude Code وCodex ونماذج Copilot المستضافة مطالباتك إلى خدمات سحابية. اختر نموذج Ollama من قائمة النماذج إذا أردت بقاء الملاحظات على حاسوبك.',
          '**مناسب لـ:** من يريد مكانًا واحدًا للدردشة والصياغة والعمل عبر عدة ملاحظات.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'هل تنتقل من Copilot 3؟ أُلغي وضع Vault QA القديم وإعدادات التضمين، ويحذف Copilot ملفات فهرسه القديمة. انسخ المخزن احتياطيًا أولًا، ثم اربط Miyo إذا أردت البحث بالمعنى.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: التوليد بالقوالب',
        content:
          '**صُمم Text Generator للمهام المتكررة: توسيع الملاحظات اليومية وتلخيص الاجتماعات ومسودات MOC وتنسيقات خاصة.** القوالب ملفات Markdown بمتغيرات تُطبق على أي ملاحظة. **بلا تحديث منذ 6 أغسطس 2026 (آخر إصدار مستقر 27 أبريل 2026): تأكد من عمله مع إصدار Obsidian لديك قبل الاعتماد عليه.**',
        items: [
          '**ما يفعله:** يشغّل قالب مطالبة خاصًا بك على الملاحظة الحالية (أو التحديد) بنموذجك المحلي. يمكن للقوالب استخدام متغيرات frontmatter وعنوان الملاحظة والنص المحدد.',
          '**التثبيت:** الإعدادات ← الملحقات المجتمعية ← استكشاف ← "Text Generator" ← تثبيت + تمكين. المؤلف: nhaouari.',
          '**إعداد Ollama:** في إعدادات Text Generator اختر مزود Ollama أو مزودًا متوافقًا مع OpenAI، وأدخل عنوان خادم Ollama كنقطة نهاية واسم النموذج، مثل `llama3.2:3b`.',
          '**القوالب:** مُخزَّنة كملفات Markdown في مجلد مُهيَّأ (مثلاً `Templates/`). القالب مجرد موجّه مع علامات `{{title}}` و`{{selection}}` و`{{content}}`.',
          '**سير العمل بضغطات المفاتيح:** اربط ضغطة مفتاح بقالب محدد (Cmd/Ctrl+T ← "توليد من قالب" ← اختر قالباً). ضغطة واحدة تُشغّل قالبك على الملاحظة الحالية.',
          '**الأنسب لـ:** سير العمل التي تُؤدّيها عشرات المرات — موجّهات اليومية، أسئلة المراجعة الأسبوعية، ملخصات ملاحظات الاجتماعات، ملاحظات قراءة المقالات.',
        ],
        promptExamples: [
          {
            label: 'قالب Text Generator: مُلخّص الملاحظات اليومية',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'قالب Text Generator: مُولّد MOC (خريطة المحتوى)',
            text: '---\nname: مسودة MOC\n---\nأنشئ Map of Content من قائمة روابط الملاحظات وملخصاتها ذات السطر الواحد أدناه. قسّمها إلى 3–5 مجموعات موضوعية، مع جملة وصف لكل مجموعة وروابط الملاحظات داخلها.\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'يمكنك دمج قوالب Text Generator مع Obsidian QuickAdd في "مراجعة يومية": أمر واحد يفتح ملاحظة اليوم ويشغّل قالب التلخيص ويُدرج النتيجة. ويمكن لـ Templater تولي حسابات التاريخ.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT: إجراءات على النص المحدد',
        content:
          '**ينفذ Local GPT إجراءات الذكاء الاصطناعي على النص المحدد من قائمة السياق أو Action Palette بدل شريط الدردشة.** وهو مجاني برخصة MIT ويمكنه إضافة سياق من الملاحظات المرتبطة والروابط الخلفية وملفات PDF. يحصل على نماذجه من ملحق AI Providers المنفصل الذي يدعم Ollama وخدمات متوافقة مع OpenAI أيضًا، فالمزود السحابي ممكن إذا أعددته.',
        items: [
          '**ما يفعله:** إكمال الكتابة والتلخيص وتصحيح الإملاء والقواعد واستخراج المهام أو تشغيل مطالباتك الخاصة على التحديد.',
          '**التثبيت:** Settings → Community plugins → Browse → "Local GPT" ومعه "AI Providers". المطور: pfrankov.',
          '**إعداد Ollama:** من Settings → AI Providers أضف مزود Ollama على `http://localhost:11434` ثم اختره في Local GPT.',
          '**السياق:** الملاحظات المرتبطة والروابط الخلفية وملفات PDF. يقترح المطور nomic-embed-text للإنجليزية وbge-m3 للغات الأخرى.',
          '**آخر تحديث:** الإصدار 4.3.13 (26 أكتوبر 2026).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'لإبقاء نص ملاحظاتك على حاسوبك، أعدّ مزودين محليين فقط في AI Providers وتحقق من النموذج الذي يستخدمه كل إجراء محفوظ. لا يحجب Local GPT المزودين السحابيين نيابة عنك.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: دردشة خفيفة',
        content:
          '**تحذير: لم يتلقَّ BMO Chatbot تحديثًا منذ 12 سبتمبر 2024 والأرجح أنه غير مُصان.** أحدث إصدار 2.3.3 صدر في 25 يوليو 2024، ويكتب المطور أنه مشغول عن تحديثه. هو شريط دردشة بسيط حول الملاحظة الحالية؛ وللتثبيت الجديد اختر ملحقًا يُحدَّث.',
        items: [
          '**ما يفعله:** شريط دردشة يمكنه استخدام الملاحظة الحالية كسياق، مع ملفات تعريف ومطالبات محفوظة.',
          '**التثبيت:** Settings → Community plugins → Browse → "BMO Chatbot" → Install + Enable. المطور: longy2k.',
          '**إعداد Ollama:** أدخل عنوان REST API لـ Ollama في إعدادات الملحق واختر نموذجًا. ومع مفاتيح API يدعم مزودين سحابيين أيضًا.',
          '**المخاطر:** لا يُتوقع إصلاحات تناسب إصدارات Obsidian الجديدة أو واجهات النماذج الجديدة.',
          '**البديل:** Copilot Quick Chat للحديث عن ملاحظة مرفقة، أو Local GPT لإجراءات التحديد.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إذا كان BMO Chatbot يعمل لديك اليوم فاحفظ مطالباتك وملفاتك التعريفية لنقلها إلى ملحق آخر عند حدوث عطل.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: 'المزيج الموصى به: Smart Connections + Copilot',
        content:
          '**ثبّت Smart Connections وCopilot for Obsidian وأعطِ Copilot نموذج Ollama.** بذلك تغطي المهمتين الأكثر شيوعًا — إيجاد الملاحظات المرتبطة والدردشة حولها — بنماذج تعمل على حاسوبك.',
        numberedItems: [
          '**ثبّت Ollama:** `brew install ollama` (macOS) أو نزّله من ollama.com (Windows / Linux). نزّل نموذجًا: `ollama pull llama3.2:3b` أو `ollama pull qwen3.5:4b` لدردشة الوكلاء. واختياريًا `ollama pull nomic-embed-text` للملحقات التي تطلب تضمين Ollama.',
          '**شغّل Ollama:** يعمل عادة كخدمة خلفية بعد التثبيت. تأكد أن `curl http://localhost:11434/api/tags` يعيد نماذجك.',
          '**ثبّت Smart Connections** ودع نموذجه المحلي المدمج يفهرس المخزن. لا تلزم نقطة نهاية.',
          '**ثبّت Copilot for Obsidian** وأضف Ollama في Settings → Copilot → BYOK بالعنوان `http://localhost:11434/v1`، ونزّل OpenCode من Agents واختر نموذج Ollama. اربط Miyo إذا أردت البحث بالمعنى.',
          '**اختبر:** افتح ملاحظة وراجع عرض Connections، ثم اسأل Copilot عن موضوع كتبت فيه وتحقق من أن الإجابة تشير إلى ملاحظاتك الحقيقية.',
          '**اختياري:** أضف Text Generator للقوالب أو Local GPT لإجراءات التحديد.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-ar.webp',
        imageCaption: 'خطوات إعداد Smart Connections وCopilot for Obsidian: تثبيت Ollama ونموذج، والتحقق على localhost:11434، وفهرسة المخزن بـ Smart Connections، وربط Copilot بنقطة /v1، ثم اختبار الدردشة مع الملاحظات.',
        callouts: [
          {
            type: 'tip',
            text: 'ترسل دردشة الوكلاء تعليمات طويلة ونتائج أدوات إلى النموذج، فيؤدي قصر السياق إلى نسيان الملاحظات أو تجاهلها. يحدد Ollama طول السياق الافتراضي حسب ذاكرة الرسوميات؛ ارفعه عبر `OLLAMA_CONTEXT_LENGTH` إذا أغفلت الإجابات محتوى، مع توقع استهلاك ذاكرة أكبر.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'سير العمل: الملاحظات اليومية وMOCs ومساعدة الكتابة',
        content:
          '**تظهر فائدة التركيبة في ثلاثة أعمال: التلخيص والتنظيم والمراجعة.** يُبرز Smart Connections الملاحظات المرتبطة، ويصوغ Copilot، ويمكن إضافة قوالب Text Generator.',
        items: [
          '**تلخيص الملاحظة اليومية:** حدد النص وافتح Quick Ask واطلب ثلاث نقاط عن القرارات والعوائق ومهام الغد. احفظ المطالبة كأمر.',
          '**مسودة MOC:** راجع عرض Connections واذكر الملاحظات في Copilot Chat واطلب خريطة محتوى من 3–5 مجموعات، ثم راجعها قبل الحفظ.',
          '**الثغرات في الكتابة:** اسأل Copilot Chat "بحسب ملاحظاتي عن [الموضوع]، ما وجهات النظر التي تنقصني؟" وتحقق من الملاحظات التي قرأها فعلًا.',
          '**المراجعة الأسبوعية:** قالب في Text Generator أو أمر في Copilot يلخص آخر سبع ملاحظات يومية إلى تقدم وعوائق وموضوعات.',
          '**ملاحظات القراءة:** افتح ملاحظة المصدر واطلب ثلاثة أزواج سؤال وجواب للتكرار المتباعد.',
          '**ربط الملاحظات المنسية:** يعرض Connections ملاحظات لم تفتحها منذ أشهر فيدفعك إلى وصل القديم بالحالي.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'من العادات المفيدة مراجعة Smart Connections يوميًا. افتح الملاحظة اليومية صباحًا وانظر في عرض Connections إلى الملاحظات المرتبطة من أرشيفك، فقد تعود ملاحظات منسية حول الموضوع نفسه.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: 'المزامنة المحمولة: Obsidian Sync مقابل iCloud مقابل Git',
        content:
          '**في Obsidian Mobile يهم أمران: هل يعمل الملحق على الهاتف، وهل يصل الهاتف إلى نموذج.** فهرس Smart Connections هو أضعف ما تتعامل معه المزامنة.',
        items: [
          '**Obsidian Sync (مدفوع):** يزامن الملاحظات ومجلد الإعدادات `.obsidian` دون المجلدات المخفية الأخرى. لذا لا يُنسخ `.smart-env/` ويبني كل جهاز فهرسه.',
          '**iCloud Drive:** قد ينسخ `.smart-env/` مع المخزن. فيه ملفات مولّدة كثيرة تتغير باستمرار، فانتبه لتعارضات المزامنة وأعد الفهرسة إذا بدت النتائج خاطئة.',
          '**Git:** أضف `.smart-env/` إلى `.gitignore` لإبقاء ملفات الفهرس خارج السجل، وليفهرس كل جهاز بنفسه.',
          '**Ollama من الهاتف:** يستمع Ollama افتراضيًا على `127.0.0.1:11434`. باستخدام `OLLAMA_HOST=0.0.0.0:11434` يصبح متاحًا على الشبكة؛ أدخل في الملحق عنوان IP المحلي للحاسوب (مثل `192.168.1.20`). لا يملك Ollama تسجيل دخول، فافعل ذلك في شبكة موثوقة فقط.',
          '**VPN شبكي:** يتيح Tailscale أو أداة مشابهة للهاتف الوصول إلى حاسوب المنزل من خارج Wi-Fi دون كشف Ollama للإنترنت.',
          '**ما يعمل على الهاتف:** يعلن Smart Connections أنه يعمل على الأجهزة المحمولة؛ والفهرسة الأولى لمخزن كبير بطيئة. يقدم Copilot دردشة Quick Chat على الهاتف، ودردشة الوكلاء على الحاسوب فقط.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا تعتمد على أي طريقة مزامنة لنقل فهرس Smart Connections بشكل موثوق. عامل `.smart-env/` كذاكرة مؤقتة يعيد كل جهاز بناءها.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: 'حجم المخزن: 1K و5K و10K و20K ملاحظة',
        content:
          '**يزداد زمن الفهرسة مع حجم المخزن، والبطء في الفهرسة الأولى.** قيست الأرقام أدناه على Mac M3 Pro (ذاكرة موحدة 16 GB) مع تضمين `nomic-embed-text` ودردشة Llama 3.2 3B وبحث المخزن الداخلي القديم في Copilot. يعمل Smart Connections 4 وCopilot 4 بشكل مختلف افتراضيًا، فاعتبر الجدول دليلًا على المقياس فقط.',
        columns: ['حجم المخزن', 'الفهرس الأولي (بحث Copilot القديم)', 'إعادة الفهرسة بالتغيير', 'زمن استجابة الدردشة (Copilot)', 'ملاحظات'],
        rows: [
          { 'حجم المخزن': '1,000 ملاحظة', 'الفهرس الأولي (بحث Copilot القديم)': '~2 دقيقة', 'إعادة الفهرسة بالتغيير': '<1 ثانية', 'زمن استجابة الدردشة (Copilot)': '~1–2 ثانية للرمز الأول', 'ملاحظات': 'مريح على أي جهاز حديث.' },
          { 'حجم المخزن': '5,000 ملاحظة', 'الفهرس الأولي (بحث Copilot القديم)': '~10 دقائق', 'إعادة الفهرسة بالتغيير': '<1 ثانية', 'زمن استجابة الدردشة (Copilot)': '~1–2 ثانية للرمز الأول', 'ملاحظات': 'النقطة المثالية لمعظم العمال المعرفيين.' },
          { 'حجم المخزن': '10,000 ملاحظة', 'الفهرس الأولي (بحث Copilot القديم)': '~25 دقيقة', 'إعادة الفهرسة بالتغيير': '~1–2 ثانية', 'زمن استجابة الدردشة (Copilot)': '~2–3 ثوانٍ للرمز الأول', 'ملاحظات': 'لا يزال قابلاً للاستخدام تماماً؛ فكّر في التقسيم إن لاحظت تباطؤاً.' },
          { 'حجم المخزن': '20,000 ملاحظة', 'الفهرس الأولي (بحث Copilot القديم)': '~75 دقيقة', 'إعادة الفهرسة بالتغيير': '~2–4 ثوانٍ', 'زمن استجابة الدردشة (Copilot)': '~3–5 ثوانٍ للرمز الأول', 'ملاحظات': 'خطّط للفهرس الأولي ليلاً. استخدام القرص للفهرس ~800 ميغابايت–1.2 غيغابايت (بحث Copilot القديم).' },
          { 'حجم المخزن': '50,000+ ملاحظة', 'الفهرس الأولي (بحث Copilot القديم)': '4–8 ساعات', 'إعادة الفهرسة بالتغيير': '~5–10 ثوانٍ', 'زمن استجابة الدردشة (Copilot)': '~5–10 ثوانٍ للرمز الأول', 'ملاحظات': 'عند حدود العملي. فكّر في المخازن الفرعية أو ترقّ إلى mxbai-embed-large إن كانت الدقة أهم من السرعة.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'يؤثر حجم المخزن في الفهرسة الأولى أكثر بكثير من الاستخدام اليومي، لأن ما يتغير وحده يُعاد تضمينه لاحقًا. للمخازن الكبيرة شغّل الفهرسة الأولى ليلًا.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'ملحقات ذكاء اصطناعي محلي أخرى لـ Obsidian',
        content: '**تظهر ثلاثة ملحقات أخرى عند البحث عن الذكاء الاصطناعي المحلي في Obsidian، ولم يختبرها PromptQuorum.** الأوصاف مأخوذة من صفحاتها الخاصة.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper):** دردشة مع الملاحظات وملاحظات مرتبطة وإجراءات نص مع Ollama أو LM Studio أو خادم آخر متوافق مع OpenAI. الإصدار 2.6.2 (13 أكتوبر 2026)، رخصة MIT.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub):** دردشة مع Ollama أو LM Studio أو vLLM أو AnythingLLM، مع فهرس تضمين محلي وأتمتة. الإصدار 0.25.6 (13 ديسمبر 2026)، رخصة MIT.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire):** يشغّل داخل Obsidian وكلاء سطر أوامر مثل OpenCode وClaude Code وCodex، على الحاسوب فقط. لا يقدم النماذج بنفسه. الإصدار 2.0.19 (12 ديسمبر 2026)، رخصة MIT.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        items: [
          '**توقع أن ينسخ Obsidian Sync الفهرس.** `.smart-env/` مجلد مخفي لا يُزامَن. دع كل جهاز يفهرس.',
          '**إضافة `.smart-env/` إلى مخزن في Git.** الملفات المولّدة تتغير كثيرًا وتضخم السجل. أضف المجلد إلى `.gitignore`.',
          '**توجيه الهاتف إلى `localhost`.** يعني localhost على الهاتف الهاتف نفسه. استخدم عنوان IP المحلي للحاسوب أو عنوان VPN شبكي.',
          '**اختيار نموذج سحابي دون قصد.** يستطيع Copilot وLocal GPT استخدام السحابة. تحقق من النموذج قبل الحديث عن ملاحظات خاصة.',
          '**ترك السياق قصيرًا جدًا.** إذا تجاهلت الإجابات أجزاء من ملاحظة فارفع طول سياق Ollama أو أرفق ملاحظات أقل.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) و[إعدادات Smart Environment](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot)، مع وثائق مزودي LLM والبحث في المخزن.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT وAI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt) و[github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com) و[مكتبة النماذج](https://ollama.com/library) و[الأسئلة الشائعة](https://docs.ollama.com/faq).',
          'Obsidian Sync — [الملفات التي تُزامَن](https://help.obsidian.md/sync/settings).',
          'ملحقات أخرى — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper)، [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub)، [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أفضل LLM محلي لـ Obsidian؟',
            a: 'لا يوجد نموذج أفضل واحد. للدردشة والتلخيص على حاسوب بذاكرة 16 GB يُعد Llama 3.2 3B وPhi-4 Mini بداية خفيفة؛ ولدردشة الوكلاء التي تستدعي الأدوات جرّب نموذجًا أحدث مثل Qwen3.5 4B. ومع 8 GB استخدم Qwen3.5 2B. يملك Smart Connections نموذج تضمين خاصًا، ويمكن للملحقات التي تستخدم تضمين Ollama استعمال nomic-embed-text أو bge-m3. لم يقارن PromptQuorum نموذج Qwen3.5 داخل Obsidian، فاختبره على ملاحظاتك.',
          },
          {
            q: 'أي ملحق Obsidian يعمل بشكل أفضل مع Ollama؟',
            a: 'لمعظم الناس: Smart Connections للملاحظات المرتبطة وCopilot for Obsidian للدردشة. يتصل Copilot بـ Ollama من Settings → Copilot → BYOK بالعنوان `http://localhost:11434/v1`. يعمل Smart Connections بنموذجه المحلي ولا يحتاج إلى Ollama. أضف Text Generator للقوالب أو Local GPT لإجراءات التحديد.',
          },
          {
            q: 'هل تستطيع الملحقات التعامل مع مخزن من 10,000 ملاحظة؟',
            a: 'نعم. مع nomic-embed-text عبر Ollama على Mac M3 Pro استغرق الفهرس الأول، المقيس ببحث المخزن القديم في Copilot، لـ 10,000 ملاحظة نحو 25 دقيقة ثم نحو 1–2 ثانية لكل تغيير. عند 20,000 ملاحظة خطط لنحو 75 دقيقة، وعند 50,000 فأكثر 4–8 ساعات أو قسّم المخزن. يعطي Smart Connections أزمنة مختلفة.',
          },
          {
            q: 'هل تتزامن هذه الملحقات على الجوّال؟',
            a: 'يمكن مزامنة الملحقات وإعداداتها، لكن فهرس Smart Connections لا ينتقل مع Obsidian Sync لأن `.smart-env/` مجلد مخفي. يبني كل جهاز فهرسه. ولاستخدام نموذج Ollama من الهاتف يلزم الوصول عبر شبكة المنزل أو VPN شبكي مثل Tailscale.',
          },
          {
            q: 'هل يمكنني استخدام عدة ملحقات ذكاء اصطناعي معاً؟',
            a: 'نعم. Smart Connections مع Copilot تركيبة مناسبة لاختلاف دوريهما، ويمكن إضافة Text Generator أو Local GPT. تعدد ملحقات الدردشة نادرًا ما يفيد، فاختر واحدًا.',
          },
          {
            q: 'أي ملحق أفضل للكتابة داخل الملاحظات؟',
            a: 'للنص المحدد استخدم Copilot Quick Ask أو Local GPT. وللمخرجات المتكررة مثل "لخص كل محضر اجتماع" استخدم قالب Text Generator أو أمر Copilot محفوظًا.',
          },
          {
            q: 'كيف أُنشئ موجّهات لكامل مخزني؟',
            a: 'استخدم Copilot Chat على الحاسوب: يبحث الوكيل في ملفاتك، ومع تطبيق Miyo المحلي يبحث بالمعنى أيضًا. أرفق الملاحظات الأنسب لتحسين إجابات النماذج الصغيرة. يساعد Smart Connections في إيجادها لكن نواته المجانية لا تكتب إجابة مجمعة.',
          },
          {
            q: 'هل يمكنني استخدام هذه للملاحظات اليومية؟',
            a: 'نعم. نمطان مفيدان: يعرض Smart Connections ملاحظات مرتبطة عند فتح ملاحظة اليوم، ويلخصها قالب أو أمر مساءً إلى قرارات وعوائق ومهام.',
          },
          {
            q: 'هل تنجو الملحقات من تحديثات Obsidian؟',
            a: 'ليس دائمًا. حُدّثت Copilot وSmart Connections وLocal GPT أواخر 2026. أما Text Generator فبلا تحديث منذ 6 أغسطس 2026، وBMO Chatbot منذ 12 سبتمبر 2024. راجع الإصدارات والمشكلات على GitHub قبل الاعتماد على أي ملحق.',
          },
          {
            q: 'أي هذه الملحقات هو الأكثر استخدامًا؟',
            a: 'وفق إحصاءات تنزيل ملحقات Obsidian يتجاوز Copilot أربعة ملايين تنزيل، وSmart Connections مليونًا، وText Generator خمسمئة ألف. وBMO Chatbot أقل بكثير. التنزيلات تعكس الانتشار لا الجودة أو الصيانة الحالية.',
          },
          {
            q: 'هل يمكنني تشغيل ملحق الذكاء الاصطناعي على جهاز مختلف؟',
            a: 'نعم. شغّل Ollama على حاسوب أقوى في المنزل، واضبط `OLLAMA_HOST=0.0.0.0:11434`، وأدخل عنوانه المحلي مثل `http://192.168.1.20:11434/v1` في الملحق. يستطيع حاسوب محمول عندئذ استخدام نماذج أكبر. افعل ذلك في شبكة موثوقة فقط، واستخدم VPN شبكيًا مثل Tailscale للوصول من الخارج.',
          },
          {
            q: 'هل يمكنني استخدام نموذج محلي للبحث في المخزن مع ملحق Grimoire؟',
            a: 'لا يشغّل Grimoire النماذج ولا يقدم التضمين. هو يقود وكلاء سطر أوامر، فيُعدّ النموذج المحلي داخل أحدها مثل OpenCode مع Ollama، ويجب أن يدعم استدعاء الأدوات. للبحث بالمعنى بنموذج محلي استخدم ملحقًا يبني فهرسًا مثل Smart Connections أو Local LLM Hub. لم يختبر PromptQuorum ملحق Grimoire.',
          },
          {
            q: 'لماذا يتجاهل نموذجي المحلي أجزاءً من ملاحظاتي؟',
            a: 'السبب المعتاد سياق قصير جدًا. يختار Ollama الطول الافتراضي حسب ذاكرة الرسوميات وقد لا يتجاوز نحو 4,000 رمز. ارفع `OLLAMA_CONTEXT_LENGTH` وأعد تشغيل Ollama أو أرفق ملاحظات أقل. السياق الأطول يحتاج ذاكرة أكبر.',
          },
          {
            q: 'هل يمكنني استخدام LM Studio بدل Ollama مع Obsidian؟',
            a: 'نعم. حمّل نموذجًا في LM Studio وشغّل خادمه المحلي وأدخل `http://localhost:1234/v1` في الملحق. يعرض Copilot LM Studio كنوع مزود مستقل. إذا أظهر ملحق خطأ CORS ففعّل CORS في إعدادات خادم LM Studio.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مقارنة ملحقات الملاحظات بالذكاء الاصطناعي لـ Obsidian وLogseq](/ar/power-local-llm/obsidian-logseq-ai-plugins) — ما الذي صُممت له Smart Connections وCopilot for Obsidian وText Generator وlogseq-copilot وBMO Chatbot، وما لم تُصمم له.',
          '[LLM محلي مع Logseq وJoplin](/ar/power-local-llm/local-llm-with-logseq-and-joplin) — بدائل مفتوحة المصدر مجاورة للقراء الذين يُفضّلون Logseq أو Joplin على Obsidian.',
          '[قاعدة المعرفة الشخصية مع LLM محلي 2026](/ar/power-local-llm/local-llm-personal-knowledge-base) — هندسة PKB الأشمل التي يندمج فيها Obsidian؛ يغطي طبقة RAG واستراتيجيات الوسم وسير عمل 10K عنصر.',
          '[ابنِ RAG محلياً على ملفات PDF في 30 دقيقة (Ollama + AnythingLLM)](/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step) — خلفية عن التضمين والاسترجاع، وهي الفكرة وراء الملحقات الدلالية مثل Smart Connections.',
          '[كتابة الروايات والسيناريو مع نماذج اللغة المحلية (2026)](/ar/power-local-llm/local-llm-screenwriting-and-novel-drafting) — Obsidian كطبقة كتابة للنصوص الطويلة.',
          '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms) — مرجع النماذج الأوسع لاختيار نماذج الدردشة والتضمينات خلف هذه الملحقات.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — قوائم الدليل لـ Ollama وSmart Connections وCopilot وغيرها من مكونات هذا المكدس.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Obsidian + LLM محلي: 5 ملحقات تحوّل مخزنك إلى دماغ ثانٍ (2026)',
      description: 'خمسة ملحقات Obsidian مُختبرة مع Ollama المحلي في 2026: Smart Connections وCopilot وText Generator وLocal GPT وBMO Chatbot. أفضل مزيج، حجم المخزن، المزامنة المحمولة.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/local-llm-with-obsidian',
      inLanguage: 'ar',
      datePublished: '2026-05-08',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Productivity & Knowledge Tools',
    title: 'Obsidian + Ollama: 로컬 LLM 플러그인 5가지 (2026)',
    seoTitle: 'Obsidian×Ollama 로컬 LLM 플러그인 추천 2026',
    intro:
      'Obsidian용 로컬 LLM 환경은 Ollama, Llama 3.2 3B나 Phi-4 Mini 같은 소형 채팅 모델, 그리고 두 가지 플러그인으로 시작하면 됩니다. 관련 노트를 찾는 Smart Connections와 채팅을 맡는 Copilot for Obsidian입니다. 이 가이드는 Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot 다섯 가지를 보관함 검색, 채팅과 텍스트 작업, 사용자 설정, 모바일 동작, 유지보수 상태로 비교합니다. 이 중 Text Generator와 BMO Chatbot은 3개월 넘게 업데이트가 없으므로 사용 전에 확인하시기 바랍니다.',
    metaDescription:
      'Obsidian×Ollama 로컬 LLM 플러그인 추천 2026: Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot 실사용 비교.',
    heroImage: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-ko.webp',
    twitterDescription:
      '2026년 최적의 Obsidian + Ollama 로컬 LLM 조합: Smart Connections(보관함 시맨틱 검색) + Copilot for Obsidian(채팅). 5가지 플러그인 실사용 테스트. 모바일 동기화 주의사항 포함.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Qwen3.5 4B',
      'Qwen3.5 2B',
      'nomic-embed-text',
      'mxbai-embed-large',
      'bge-m3',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (통합 메모리 16GB 이상)',
      'RTX 3060 12GB 또는 RTX 4060 8GB 탑재 PC',
      'RAM 16GB PC (CPU 전용 대체)',
    ],
    audience:
      '1,000~20,000개 노트로 보관함을 운영하며 클라우드 서비스에 노트를 전송하지 않고 AI 기능을 원하는 숙련된 Obsidian 사용자, 지식 노동자, 연구자, 작가.',
    readTime: '14분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Obsidian 로컬 LLM 플러그인',
    targetKeywords: [
      'obsidian 로컬 llm',
      'obsidian ollama 플러그인',
      'smart connections obsidian 로컬',
      'copilot for obsidian 로컬',
      'obsidian 제2의 뇌 ai',
      'obsidian llm 개인 정보 보호',
    ],
    leadAnswerBlock:
      '**대부분의 Obsidian 사용자에게는 관련 노트용 Smart Connections와 채팅용 Copilot for Obsidian을 설치하고 Copilot을 로컬 Ollama 서버에 연결하는 구성을 권합니다.** Smart Connections는 내장 로컬 임베딩 모델로 색인을 만들어 Ollama나 API 키가 필요 없습니다. Copilot 4는 Settings → Copilot → BYOK에서 `http://localhost:11434/v1`로 Ollama에 연결합니다. 데스크톱 에이전트 채팅은 파일 도구로 보관함을 탐색하며, 의미 기반 검색에는 별도의 로컬 앱 Miyo가 필요합니다. 템플릿 생성에는 Text Generator를 쓸 수 있지만 2026년 8월 6일 이후 업데이트가 없습니다. Smart Connections 색인은 숨김 폴더 `.smart-env/`에 있고 Obsidian Sync가 동기화하지 않으므로 기기마다 따로 만듭니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 로컬 LLM을 위한 최적의 Obsidian 플러그인 조합은 무엇입니까?',
        answer:
          '권장 조합은 Smart Connections와 Copilot for Obsidian입니다. Smart Connections는 내장 로컬 임베딩 모델로 관련 노트를 보여주고 의미 검색을 제공합니다. Copilot은 Ollama를 직접 지정한 제공자로 채팅을 담당합니다. 데스크톱 에이전트 채팅은 보관함 파일을 검색하고, 로컬 앱 Miyo를 더하면 의미 검색이 됩니다. Text Generator는 템플릿, Local GPT는 선택한 텍스트 작업을 추가합니다. BMO Chatbot은 설치는 되지만 2024년 이후 업데이트가 없습니다. 채팅과 요약에는 Llama 3.2 3B나 Phi-4 Mini, 도구를 호출하는 에이전트 채팅에는 Qwen3.5 4B 같은 도구 지원 최신 모델을 시험해 보시기 바랍니다.',
        bullets: [
          'Smart Connections — 내장 로컬 임베딩 모델로 관련 노트와 의미 검색.',
          'Copilot for Obsidian — 채팅과 에이전트. Ollama를 제공자로 연결.',
          'Text Generator — 반복 작업용 템플릿. 2026년 8월 6일 이후 업데이트 없음.',
          'Local GPT — 선택 텍스트 작업, 링크된 노트와 PDF 문맥 사용.',
          'BMO Chatbot — 현재 노트에 대한 간단한 채팅. 2024년 이후 업데이트 없음.',
          'Ollama 모델: Llama 3.2 3B 또는 Phi-4 Mini(가벼운 채팅), Qwen3.5 4B(도구), nomic-embed-text 또는 bge-m3(임베딩).',
          '모바일: Obsidian Sync는 .smart-env/를 복사하지 않아 기기마다 색인합니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '핵심 요점', anchor: '#key-takeaways' },
      { label: '빠른 정보', anchor: '#quick-facts' },
      { label: '어떤 플러그인 조합을 설치할까요?', anchor: '#which-plugins' },
      { label: '플러그인 비교표', anchor: '#comparison-table' },
      { label: 'Smart Connections: 보관함 시맨틱 검색', anchor: '#smart-connections' },
      { label: 'Copilot for Obsidian: 보관함 컨텍스트 채팅', anchor: '#copilot' },
      { label: 'Text Generator: 템플릿 기반 생성', anchor: '#text-generator' },
      { label: 'Local GPT: 선택한 텍스트 작업', anchor: '#local-gpt' },
      { label: 'BMO Chatbot: 경량 채팅', anchor: '#bmo-chatbot' },
      { label: '권장 조합: Smart Connections + Copilot', anchor: '#recommended-combo' },
      { label: '워크플로: 일일 노트, MOC, 글쓰기 지원', anchor: '#workflows' },
      { label: '모바일 동기화: Obsidian Sync vs iCloud vs Git', anchor: '#mobile-sync' },
      { label: '보관함 규모: 1K, 5K, 10K, 20K 노트', anchor: '#vault-scale' },
      { label: 'Obsidian용 기타 로컬 AI 플러그인', anchor: '#other-plugins' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 자료', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**대부분의 사용자에게 Smart Connections + Copilot for Obsidian 조합을 권합니다.** Smart Connections는 내장 로컬 임베딩 모델로 관련 노트를 찾고, Copilot은 Ollama의 로컬 모델로 채팅할 수 있습니다.',
          '**설치 전에 유지보수 상태를 확인하십시오.** BMO Chatbot은 2024년 9월 12일 이후 업데이트가 없고 개발자는 시간이 없다고 밝혔습니다. Text Generator는 2026년 8월 6일 이후 업데이트가 없습니다. Smart Connections, Copilot, Local GPT는 2026년 10월에서 12월 사이에 업데이트되었습니다.',
          '**Copilot 4에서 로컬 설정 방식이 바뀌었습니다.** Settings → Copilot → BYOK에서 `http://localhost:11434/v1`로 Ollama를 추가합니다. 플러그인 내부 색인은 없어졌고 의미 검색은 Miyo 앱을 사용합니다.',
          '**Smart Connections 색인은 Obsidian Sync로 옮겨지지 않습니다.** `.smart-env/`에 저장되며 Obsidian Sync는 점으로 시작하는 폴더를 건너뛰므로 기기마다 만듭니다.',
          '**텍스트 작업은 Text Generator와 Local GPT가 담당합니다.** Text Generator는 Markdown 템플릿을 실행하고, Local GPT는 우클릭 메뉴나 명령 팔레트로 선택 텍스트를 처리합니다.',
          '**보관함 규모(Ollama의 nomic-embed-text, 이전 Copilot 보관함 검색으로 측정):** Mac M3 Pro에서 1,000개 약 2분, 5,000개 약 10분, 10,000개 약 25분, 20,000개 약 75분. Smart Connections는 시간이 다릅니다.',
          '**모델:** 가벼운 채팅은 Llama 3.2 3B나 Phi-4 Mini, 에이전트 채팅은 Qwen3.5 4B 같은 도구 지원 모델, Ollama 임베딩을 요구하는 플러그인에는 nomic-embed-text(768차원) 또는 영어 외 노트용 bge-m3.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 정보',
        items: [
          '**다루는 플러그인:** Smart Connections, Copilot for Obsidian, Text Generator, Local GPT, BMO Chatbot.',
          '**LLM 백엔드:** Ollama 또는 LM Studio. 둘 다 내 컴퓨터에서 OpenAI 호환 엔드포인트를 제공합니다.',
          '**기본 엔드포인트:** Ollama `http://localhost:11434/v1`, LM Studio `http://localhost:1234/v1`.',
          '**채팅 모델:** Llama 3.2 3B(약 2 GB), Phi-4 Mini(약 2.5 GB), Qwen3.5 4B(약 3.3 GB). RAM 8 GB면 Qwen3.5 2B.',
          '**임베딩 모델:** Smart Connections는 내장. Ollama를 호출하는 플러그인은 nomic-embed-text, mxbai-embed-large, bge-m3.',
          '**최근 업데이트:** Copilot 4.1.2(2026년 12월 9일), Smart Connections(2026년 11월 30일), Local GPT 4.3.13(2026년 10월 26일), Text Generator(2026년 8월 6일), BMO Chatbot(2024년 9월 12일).',
          '**모바일:** Smart Connections와 Copilot Quick Chat은 Obsidian Mobile에서 동작합니다. Copilot 에이전트 채팅은 데스크톱 전용입니다. 휴대폰에서는 집 네트워크나 메시 VPN으로만 Ollama에 접속합니다.',
        ],
      },
      whichPlugins: {
        id: 'which-plugins',
        title: '어떤 플러그인 조합을 설치할까요?',
        content:
          '**대부분의 Obsidian 사용자는 Smart Connections(관련 노트와 의미 검색)와 Copilot for Obsidian(채팅)을 설치하면 됩니다.** 템플릿 생성이 필요하면 Text Generator, 선택 텍스트 수정과 요약이 주 용도라면 Local GPT를 추가합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Smart Connections와 Copilot for Obsidian을 설치하고 Copilot을 localhost:11434의 Ollama에 연결하면, 내 컴퓨터에서 실행되는 모델로 관련 노트를 찾고 대화할 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: 'Obsidian과 AI의 일은 두 가지입니다. 관련 노트 찾기("이 아이디어를 다루는 다른 노트는?")와 노트에 대해 대화하기("지난 분기에 무엇을 썼는가?")입니다. 첫째는 Smart Connections가 자체 소형 모델로, 둘째는 Copilot이 지정한 모델로 처리합니다. Ollama를 쓰면 프롬프트가 내 컴퓨터에서 처리됩니다. 템플릿이나 빠른 작업이 필요할 때만 Text Generator나 Local GPT를 추가하십시오.',
          },
        ],
        decisionBlock: {
          title: '결정: 어떤 Obsidian 플러그인을 설치할까요?',
          localIf: [
            '관련 노트와 의미 검색을 원한다 → Smart Connections',
            '노트를 다루는 채팅 사이드바를 원한다 → Copilot for Obsidian',
            '템플릿 생성(일일 노트, 회의 요약)을 원한다 → Text Generator',
            '선택한 텍스트를 고치거나 요약하고 싶다 → Local GPT',
            '이미 BMO Chatbot을 쓴다 → 더는 업데이트되지 않습니다. Copilot Quick Chat이 같은 일을 합니다',
          ],
          cloudIf: [
            '대형 클라우드 모델 수준의 답변 품질이 필요하다 → 클라우드 제공업체(소형 로컬 모델은 성능이 낮습니다)',
            '컴퓨터가 로컬 모델을 실행하지 못한다 → 노트 전송 위치를 확인한 뒤 호스팅 모델',
            '자체 서버 없이 외부에서 휴대폰 AI를 원한다 → 클라우드 제공업체',
          ],
          quick: [
            '권장 조합: Smart Connections + Copilot for Obsidian',
            '템플릿용: Text Generator',
            '선택 텍스트 작업용: Local GPT',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '두 플러그인은 차례로 설치하십시오. Copilot 설정 전에 Smart Connections의 첫 색인을 끝내면 색인과 모델 로딩이 자원을 두고 경쟁하지 않습니다.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '플러그인 비교표',
        content:
          '**다섯 플러그인은 보관함 검색, 생성 기능, 모바일 동작, 유지보수가 다릅니다.** Smart Connections와 Copilot은 서로 다른 문제를 해결하며 보완 관계입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '이 다섯 가지 중 Smart Connections는 보관함 전체의 임베딩 색인을 직접 만듭니다. 나머지는 입력한 텍스트, 링크된 노트, 파일 검색, 외부 색인을 사용합니다.',
          },
          {
            type: 'plain-terms',
            text: 'Smart Connections는 보관함 전체에서 관련 노트를 찾지만 무료 코어에는 채팅이 없습니다. 채팅은 Copilot이 담당합니다. Text Generator, Local GPT, BMO Chatbot은 주로 현재 노트나 선택 영역에서 동작하며, Local GPT는 링크된 노트와 PDF도 포함할 수 있습니다.',
          },
        ],
        columns: ['플러그인', '보관함 검색', '생성', '모바일 동기화', '최적 용도'],
        rows: [
          {
            '플러그인': 'Smart Connections',
            '보관함 검색': '있음(자체 로컬 색인)',
            '생성': '없음(검색만)',
            '모바일 동기화': '모바일 지원, 기기별 색인',
            '최적 용도': '관련 노트',
          },
          {
            '플러그인': 'Copilot for Obsidian',
            '보관함 검색': '파일 검색, 의미 검색은 Miyo',
            '생성': '있음(채팅, 에이전트)',
            '모바일 동기화': '모바일은 Quick Chat만',
            '최적 용도': '노트와 대화',
          },
          {
            '플러그인': 'Text Generator',
            '보관함 검색': '없음',
            '생성': '있음(템플릿), 2026년 8월 6일 이후 중단',
            '모바일 동기화': '템플릿 동기화, 모델 접속 필요',
            '최적 용도': '반복 템플릿',
          },
          {
            '플러그인': 'Local GPT',
            '보관함 검색': '링크 노트와 PDF(RAG)',
            '생성': '있음(선택 영역 작업)',
            '모바일 동기화': 'AI Providers와 모델 필요',
            '최적 용도': '빠른 텍스트 작업',
          },
          {
            '플러그인': 'BMO Chatbot',
            '보관함 검색': '없음',
            '생성': '있음(채팅), 2024년 이후 중단',
            '모바일 동기화': '모델 접속 필요',
            '최적 용도': '기존 BMO 사용자',
          },
        ],
        image: '/images/local-llm-with-obsidian-2026-plugin-comparison-hero-ko.webp',
        imageCaption: 'Obsidian AI 플러그인 다섯 가지 비교: Smart Connections는 보관함 전체를 색인하고, Copilot은 채팅과 에이전트, Text Generator는 템플릿, Local GPT는 선택 영역 작업, BMO Chatbot은 간단한 채팅을 제공합니다.',
        callouts: [
          {
            type: 'tip',
            text: '모바일에서 Smart Connections는 내장 모델로 동작할 수 있지만 채팅은 휴대폰이 모델에 접속해야 합니다. 방법: (1) 고정 LAN 주소의 집 컴퓨터에서 Ollama를 실행하고 localhost 대신 그 IP를 입력, (2) Tailscale 같은 메시 VPN으로 외부에서 접속, (3) 로컬 채팅은 집 Wi-Fi에서만 된다고 받아들이기.',
          },
        ],
      },
      smartConnections: {
        id: 'smart-connections',
        title: 'Smart Connections: 보관함 시맨틱 검색',
        content:
          '**Smart Connections는 보관함의 임베딩 색인을 만들고 작성 중인 노트와 관련된 노트를 보여줍니다.** 버전 4는 로컬 임베딩 모델을 내장해 Ollama나 API 키 없이 설치 직후 동작합니다. 코어는 소스 공개(source-available) 방식이며 추가 기능은 Pro 플러그인으로 판매됩니다.',
        items: [
          '**기능:** 의미가 가까운 노트를 보여주는 Connections 보기와 의미로 검색하는 Lookup 보기.',
          '**설치:** Settings → Community plugins → Browse → "Smart Connections" → Install + Enable. 제작자 Brian Petro.',
          '**모델:** 기본 로컬 모델은 설정이 필요 없습니다. 임베딩 모델은 Smart Environment 설정에서 바꿀 수 있으며, Ollama를 임베딩 제공자로 쓰는 것은 Pro 기능으로 안내됩니다.',
          '**첫 색인:** 이전 Copilot 보관함 검색으로 측정(Ollama의 nomic-embed-text, Mac M3 Pro): 1,000개 약 2분, 5,000개 약 10분, 10,000개 약 25분, 20,000개 약 75분. Smart Connections는 시간이 다릅니다. 이후에는 변경분만 다시 색인합니다.',
          '**저장 위치:** 색인은 보관함의 `.smart-env/`에 있습니다. Obsidian Sync는 이 숨김 폴더를 동기화하지 않아 기기마다 만듭니다.',
          '**최근 업데이트:** 4.7.2 버전은 2026년 8월 6일에 나왔고 코드는 2026년 11월 30일까지 갱신되었습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '첫 색인 전에 Smart Environment 설정에서 보관·내보내기 폴더를 제외하십시오. 색인이 짧아지고 오래된 파일이 결과에 나오지 않습니다.',
          },
        ],
      },
      copilot: {
        id: 'copilot',
        title: 'Copilot for Obsidian: 보관함 컨텍스트 채팅',
        content:
          '**Copilot for Obsidian은 Smart Connections 무료 코어에 없는 채팅을 제공합니다.** 버전 4는 데스크톱 에이전트(OpenCode, Claude Code, Codex) 중심이며 모바일에서도 되는 간단한 Quick Chat이 있습니다. OpenCode나 Quick Chat에 Ollama 모델을 쓰면 유료 요금제가 필요 없습니다.',
        items: [
          '**기능:** 허락을 받아 노트를 읽고 고치는 에이전트 채팅, Quick Chat, 선택 텍스트용 Quick Ask, 저장 명령.',
          '**설치:** Settings → Community plugins → Browse → Logan Yang의 "Copilot" → Install + Enable. 현재 버전 4.1.2(2026년 12월 9일).',
          '**Ollama 설정:** Settings → Copilot → BYOK → Add a provider → "Ollama" → `http://localhost:11434/v1`. 에이전트 채팅은 Settings → Copilot → Basic → Agents에서 OpenCode를 내려받습니다. LM Studio도 `http://localhost:1234/v1`로 동일합니다.',
          '**보관함 검색:** 에이전트는 색인 없이 단어와 파일 이름을 찾습니다. 의미 검색은 별도 로컬 앱 Miyo를 사용합니다. 무료 Quick Chat은 보관함을 자동 검색하지 않고 첨부한 문맥으로 답합니다.',
          '**로컬 유지:** Claude Code, Codex, Copilot 호스팅 모델은 프롬프트를 클라우드로 보냅니다. 노트를 내 컴퓨터에 두려면 모델 목록에서 Ollama 모델을 고르십시오.',
          '**적합한 사용자:** 한곳에서 대화, 초안, 여러 노트 작업을 하려는 사용자.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Copilot 3에서 업그레이드합니까? 이전 Vault QA 모드와 임베딩 설정이 없어졌고 옛 색인 파일은 삭제됩니다. 먼저 보관함을 백업하고, 의미 검색이 필요하면 Miyo를 연결하십시오.',
          },
        ],
      },
      textGenerator: {
        id: 'text-generator',
        title: 'Text Generator: 템플릿 기반 생성',
        content:
          '**Text Generator는 일일 노트 확장, 회의록 요약, MOC 초안, 맞춤 형식 출력 같은 반복 작업용입니다.** 템플릿은 변수가 있는 Markdown 파일이라 어떤 노트에도 적용됩니다. **2026년 8월 6일 이후 업데이트가 없습니다(최신 안정판 2026년 4월 27일). 사용 전에 현재 Obsidian 버전에서 동작하는지 확인하십시오.**',
        items: [
          '**기능:** 직접 만든 프롬프트 템플릿을 로컬 LLM으로 현재 노트(또는 선택 영역)에 실행합니다. 템플릿에서 프론트매터 변수, 노트 제목, 선택 텍스트를 쓸 수 있습니다.',
          '**설치:** 설정 → 커뮤니티 플러그인 → 탐색 → "Text Generator" → 설치 + 활성화. 제작자: nhaouari.',
          '**Ollama 설정:** Text Generator 설정에서 Ollama 또는 OpenAI 호환 제공자를 고르고, 엔드포인트에 Ollama 서버 주소를, 모델 이름에 예를 들어 `llama3.2:3b`를 입력합니다.',
          '**템플릿:** 설정된 폴더(예: `Templates/`)에 Markdown 파일로 저장됩니다. 템플릿은 `{{title}}`, `{{selection}}`, `{{content}}` 마커가 있는 프롬프트입니다.',
          '**키보드 단축키 워크플로:** 특정 템플릿에 단축키 할당(Cmd/Ctrl+T → "템플릿에서 생성" → 템플릿 선택). 한 번의 키 입력으로 현재 노트에서 템플릿을 실행합니다.',
          '**최적 용도:** 수십 번 반복하는 워크플로—일지 프롬프트, 주간 리뷰 질문, 회의 노트 요약, 아티클 독서 노트.',
        ],
        promptExamples: [
          {
            label: 'Text Generator 템플릿: 일일 노트 요약기',
            text: '---\nname: Daily summary\n---\nSummarise the following daily note in three concise bullet points. Focus on decisions made, blockers identified, and action items for tomorrow.\n\nDaily note ({{title}}):\n{{content}}\n\nSummary:',
          },
          {
            label: 'Text Generator 템플릿: MOC(콘텐츠 맵) 생성기',
            text: '---\nname: MOC 초안\n---\n아래의 노트 링크와 한 줄 요약 목록으로 Map of Content를 만드십시오. 3~5개 주제로 묶고, 묶음마다 한 문장 설명과 노트 링크를 넣으십시오.\n\n{{selection}}\n\nMOC:',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Text Generator 템플릿과 Obsidian QuickAdd를 묶어 "일일 점검"을 만들 수 있습니다. 명령 하나로 오늘의 일일 노트를 열고 요약 템플릿을 실행해 결과를 넣습니다. 날짜 계산은 Templater에 맡길 수 있습니다.',
          },
        ],
      },
      localGpt: {
        id: 'local-gpt',
        title: 'Local GPT: 선택한 텍스트 작업',
        content:
          '**Local GPT는 채팅 사이드바가 아니라 우클릭 메뉴나 Action Palette에서 선택한 텍스트에 AI 작업을 실행합니다.** MIT 라이선스로 무료이며 링크된 노트, 백링크, PDF를 문맥으로 넣을 수 있습니다. 모델은 별도 플러그인 AI Providers에서 가져오며 Ollama뿐 아니라 OpenAI 호환 서비스도 지원하므로, 설정하면 클라우드도 사용됩니다.',
        items: [
          '**기능:** 이어 쓰기, 요약, 맞춤법과 문법 수정, 할 일 추출, 직접 만든 프롬프트 실행.',
          '**설치:** Settings → Community plugins → Browse → "Local GPT"와 "AI Providers". 제작자 pfrankov.',
          '**Ollama 설정:** Settings → AI Providers에서 `http://localhost:11434`의 Ollama를 추가한 뒤 Local GPT에서 선택합니다.',
          '**문맥:** 링크된 노트, 백링크, PDF. 개발자는 영어에 nomic-embed-text, 다른 언어에 bge-m3를 권합니다.',
          '**최근 업데이트:** 4.3.13 버전(2026년 10월 26일).',
        ],
        callouts: [
          {
            type: 'tip',
            text: '노트 본문을 내 컴퓨터에 두려면 AI Providers에 로컬 제공자만 등록하고 저장한 작업이 어떤 모델을 쓰는지 확인하십시오. Local GPT가 클라우드를 대신 막아주지는 않습니다.',
          },
        ],
      },
      bmoChatbot: {
        id: 'bmo-chatbot',
        title: 'BMO Chatbot: 경량 채팅',
        content:
          '**경고: BMO Chatbot은 2024년 9월 12일 이후 업데이트가 없어 유지보수가 중단된 것으로 보입니다.** 최신 버전 2.3.3은 2024년 7월 25일에 나왔고, 개발자는 바빠서 갱신하지 못한다고 적었습니다. 현재 노트용 간단한 채팅 사이드바이므로 새로 설치한다면 유지되는 플러그인을 고르십시오.',
        items: [
          '**기능:** 현재 노트를 문맥으로 쓰는 채팅 사이드바, 프로필과 저장 프롬프트.',
          '**설치:** Settings → Community plugins → Browse → "BMO Chatbot" → Install + Enable. 제작자 longy2k.',
          '**Ollama 설정:** 설정에 Ollama REST API 주소를 입력하고 모델을 고릅니다. API 키를 넣으면 클라우드도 사용할 수 있습니다.',
          '**위험:** 새 Obsidian 버전이나 새 모델 인터페이스에 대한 수정은 기대하기 어렵습니다.',
          '**대안:** 첨부 노트 대화는 Copilot Quick Chat, 선택 영역 작업은 Local GPT.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '지금 BMO Chatbot이 동작한다면 문제가 생길 때 옮길 수 있도록 프롬프트와 프로필을 보관해 두십시오.',
          },
        ],
      },
      recommendedCombo: {
        id: 'recommended-combo',
        title: '권장 조합: Smart Connections + Copilot',
        content:
          '**Smart Connections와 Copilot for Obsidian을 설치하고 Copilot에 Ollama 모델을 지정하십시오.** 관련 노트 찾기와 노트 대화라는 두 가지 주요 작업을 내 컴퓨터의 모델로 처리할 수 있습니다.',
        numberedItems: [
          '**Ollama 설치:** macOS는 `brew install ollama`, Windows / Linux는 ollama.com에서 받습니다. `ollama pull llama3.2:3b`, 에이전트 채팅용은 `ollama pull qwen3.5:4b`. Ollama 임베딩을 요구하는 플러그인용으로 `ollama pull nomic-embed-text`를 선택 실행합니다.',
          '**Ollama 실행:** 설치 후 보통 백그라운드 서비스로 동작합니다. `curl http://localhost:11434/api/tags`가 모델 목록을 돌려주는지 확인합니다.',
          '**Smart Connections 설치** 후 내장 로컬 모델이 보관함을 색인하게 합니다. 엔드포인트는 필요 없습니다.',
          '**Copilot for Obsidian 설치** 후 Settings → Copilot → BYOK에서 `http://localhost:11434/v1`로 Ollama를 추가하고, Agents에서 OpenCode를 받아 Ollama 모델을 고릅니다. 의미 검색에는 Miyo를 연결합니다.',
          '**테스트:** 노트를 열어 Connections 보기를 확인한 뒤, 작성한 적 있는 주제를 Copilot에 묻고 답이 실제 노트를 가리키는지 확인합니다.',
          '**선택:** 템플릿은 Text Generator, 선택 영역 작업은 Local GPT를 추가합니다.',
        ],
        image: '/images/local-llm-with-obsidian-2026-setup-flow-hero-ko.webp',
        imageCaption: 'Smart Connections와 Copilot for Obsidian 설정 흐름: Ollama와 모델 설치, localhost:11434 확인, Smart Connections로 보관함 색인, Copilot을 /v1 엔드포인트에 연결, 노트 채팅 테스트.',
        callouts: [
          {
            type: 'tip',
            text: '에이전트 채팅은 긴 지시문과 도구 결과를 모델에 보내므로 컨텍스트가 짧으면 노트가 잊히거나 무시됩니다. Ollama는 그래픽 메모리에 따라 기본 컨텍스트 길이를 정합니다. 답에서 내용이 빠지면 `OLLAMA_CONTEXT_LENGTH`로 늘리고 메모리 사용 증가를 감안하십시오.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: '워크플로: 일일 노트, MOC, 글쓰기 지원',
        content:
          '**요약, 구조화, 점검의 세 가지 작업에서 조합의 쓸모가 드러납니다.** Smart Connections가 관련 노트를 보여주고 Copilot이 초안을 쓰며 Text Generator로 템플릿을 더합니다.',
        items: [
          '**일일 노트 요약:** 본문을 선택해 Quick Ask를 열고 결정, 장애, 내일 할 일을 세 항목으로 요청합니다. 프롬프트는 명령으로 저장합니다.',
          '**MOC 초안:** Connections 보기에서 관련 노트를 확인하고 Copilot Chat에서 언급해 3~5개 묶음의 Map of Content를 요청합니다. 저장 전에 검토합니다.',
          '**빠진 관점:** Copilot Chat에 "[주제] 노트를 볼 때 어떤 관점이 빠졌는가?"라고 묻고 실제로 읽은 노트를 확인합니다.',
          '**주간 회고:** Text Generator 템플릿이나 Copilot 명령으로 최근 일일 노트 7개를 진척, 장애, 주제로 정리합니다.',
          '**독서 노트:** 원본 노트를 열고 간격 반복용 문답 3쌍을 요청합니다.',
          '**잠든 노트 연결:** Connections 보기는 몇 달간 열지 않은 관련 노트를 보여줘 과거와 현재를 잇게 합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '매일 Smart Connections를 확인하는 습관이 유용합니다. 아침에 일일 노트를 열고 Connections 보기에서 보관해 둔 관련 노트를 살펴보십시오. 같은 주제의 잊었던 노트가 다시 보일 수 있습니다.',
          },
        ],
      },
      mobileSync: {
        id: 'mobile-sync',
        title: '모바일 동기화: Obsidian Sync vs iCloud vs Git',
        content:
          '**Obsidian Mobile에서는 플러그인이 휴대폰에서 동작하는지, 휴대폰이 모델에 접속할 수 있는지가 중요합니다.** Smart Connections 색인은 동기화가 가장 잘 못 다루는 부분입니다.',
        items: [
          '**Obsidian Sync(유료):** 노트와 설정 폴더 `.obsidian`은 동기화하지만 다른 숨김 폴더는 동기화하지 않습니다. `.smart-env/`는 복사되지 않아 기기마다 색인합니다.',
          '**iCloud Drive:** `.smart-env/`가 함께 복사될 수 있습니다. 자주 바뀌는 생성 파일이 많으므로 충돌에 주의하고 결과가 이상하면 다시 색인하십시오.',
          '**Git:** `.smart-env/`를 `.gitignore`에 넣어 색인 파일을 기록에서 제외하고 기기마다 색인합니다.',
          '**휴대폰에서 Ollama:** Ollama는 기본적으로 `127.0.0.1:11434`에서만 대기합니다. `OLLAMA_HOST=0.0.0.0:11434`로 네트워크에 열고 플러그인에 컴퓨터의 LAN IP(예: `192.168.1.20`)를 입력합니다. Ollama에는 로그인이 없으므로 신뢰하는 네트워크에서만 하십시오.',
          '**메시 VPN:** Tailscale 같은 도구를 쓰면 Ollama를 인터넷에 노출하지 않고 외부에서 집 컴퓨터에 접속합니다.',
          '**모바일에서 되는 것:** Smart Connections는 모바일 지원을 밝히고 있으나 큰 보관함의 첫 색인은 느립니다. Copilot은 모바일에서 Quick Chat을 제공하고 에이전트 채팅은 데스크톱 전용입니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '어떤 동기화 방식도 Smart Connections 색인을 확실히 옮겨준다고 기대하지 마십시오. `.smart-env/`는 기기마다 다시 만들 수 있는 캐시로 취급하십시오.',
          },
        ],
      },
      vaultScale: {
        id: 'vault-scale',
        itemHeadings: true,
        title: '보관함 규모: 1K, 5K, 10K, 20K 노트',
        content:
          '**색인 시간은 보관함 크기에 따라 늘며 가장 느린 것은 첫 색인입니다.** 아래 수치는 Mac M3 Pro(16 GB 통합 메모리)에서 `nomic-embed-text` 임베딩과 Llama 3.2 3B 채팅, 이전 Copilot의 내부 보관함 검색으로 측정했습니다. Smart Connections 4와 Copilot 4는 기본 방식이 다르므로 규모 감각용으로 보십시오.',
        columns: ['보관함 크기', '초기 인덱스(이전 Copilot 검색)', '변경당 재인덱싱', '채팅 지연(Copilot)', '참고사항'],
        rows: [
          { '보관함 크기': '1,000 노트', '초기 인덱스(이전 Copilot 검색)': '약 2분', '변경당 재인덱싱': '1초 미만', '채팅 지연(Copilot)': '첫 번째 토큰 약 1~2초', '참고사항': '모든 최신 하드웨어에서 편안함.' },
          { '보관함 크기': '5,000 노트', '초기 인덱스(이전 Copilot 검색)': '약 10분', '변경당 재인덱싱': '1초 미만', '채팅 지연(Copilot)': '첫 번째 토큰 약 1~2초', '참고사항': '대부분의 지식 노동자에게 최적.' },
          { '보관함 크기': '10,000 노트', '초기 인덱스(이전 Copilot 검색)': '약 25분', '변경당 재인덱싱': '약 1~2초', '채팅 지연(Copilot)': '첫 번째 토큰 약 2~3초', '참고사항': '여전히 완전히 사용 가능; 느려짐이 느껴지면 분리 고려.' },
          { '보관함 크기': '20,000 노트', '초기 인덱스(이전 Copilot 검색)': '약 75분', '변경당 재인덱싱': '약 2~4초', '채팅 지연(Copilot)': '첫 번째 토큰 약 3~5초', '참고사항': '초기 인덱스는 밤에 실행하십시오. 인덱스 디스크 사용량 약 800MB~1.2GB(이전 Copilot 검색).' },
          { '보관함 크기': '50,000개 이상 노트', '초기 인덱스(이전 Copilot 검색)': '4~8시간', '변경당 재인덱싱': '약 5~10초', '채팅 지연(Copilot)': '첫 번째 토큰 약 5~10초', '참고사항': '실용적 한계. 하위 보관함 고려 또는 정확도가 속도보다 중요하면 mxbai-embed-large로 업그레이드.' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '보관함 크기는 일상 사용보다 첫 색인에 훨씬 크게 영향을 줍니다. 이후에는 바뀐 노트만 다시 처리합니다. 큰 보관함은 첫 색인을 밤에 실행하십시오.',
          },
        ],
      },
      otherPlugins: {
        id: 'other-plugins',
        title: 'Obsidian용 기타 로컬 AI 플러그인',
        content: '**Obsidian 로컬 AI를 검색하면 다른 플러그인 세 가지도 나옵니다. PromptQuorum은 이들을 시험하지 않았습니다.** 설명은 각 플러그인의 소개 내용에 따른 것입니다.',
        items: [
          '**[Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper):** Ollama, LM Studio 또는 다른 OpenAI 호환 서버로 노트 채팅, 관련 노트, 텍스트 작업. 버전 2.6.2(2026년 10월 13일), MIT 라이선스.',
          '**[Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub):** Ollama, LM Studio, vLLM, AnythingLLM과 채팅, 로컬 임베딩 색인과 워크플로 자동화. 버전 0.25.6(2026년 12월 13일), MIT 라이선스.',
          '**[Grimoire](https://github.com/sandsaber/Grimoire):** OpenCode, Claude Code, Codex 같은 명령줄 에이전트를 Obsidian 안에서 실행하며 데스크톱 전용입니다. 모델을 직접 제공하지 않습니다. 버전 2.0.19(2026년 12월 12일), MIT 라이선스.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**Obsidian Sync가 색인을 복사한다고 기대하기.** `.smart-env/`는 숨김 폴더라 동기화되지 않습니다. 기기마다 색인하게 하십시오.',
          '**Git 보관함에 `.smart-env/` 포함하기.** 생성 파일이 자주 바뀌어 기록이 커집니다. `.gitignore`에 넣으십시오.',
          '**휴대폰에서 `localhost` 지정하기.** 휴대폰의 localhost는 휴대폰 자신입니다. 컴퓨터의 LAN IP나 메시 VPN 주소를 쓰십시오.',
          '**모르는 사이에 클라우드 모델 선택하기.** Copilot과 Local GPT 모두 클라우드를 쓸 수 있습니다. 사적인 노트를 다루기 전에 모델을 확인하십시오.',
          '**컨텍스트를 짧게 두기.** 답이 노트 일부를 무시하면 Ollama 컨텍스트를 늘리거나 첨부 노트를 줄이십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Smart Connections — [github.com/brianpetro/obsidian-smart-connections](https://github.com/brianpetro/obsidian-smart-connections) 및 [Smart Environment 설정](https://smartconnections.app/smart-environment/settings/).',
          'Copilot for Obsidian — [github.com/logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot), LLM 제공자와 보관함 검색 문서 포함.',
          'Text Generator — [github.com/nhaouari/obsidian-textgenerator-plugin](https://github.com/nhaouari/obsidian-textgenerator-plugin).',
          'Local GPT와 AI Providers — [github.com/pfrankov/obsidian-local-gpt](https://github.com/pfrankov/obsidian-local-gpt), [github.com/pfrankov/obsidian-ai-providers](https://github.com/pfrankov/obsidian-ai-providers).',
          'BMO Chatbot — [github.com/longy2k/obsidian-bmo-chatbot](https://github.com/longy2k/obsidian-bmo-chatbot).',
          'Ollama — [ollama.com](https://ollama.com), [모델 라이브러리](https://ollama.com/library), [FAQ](https://docs.ollama.com/faq).',
          'Obsidian Sync — [동기화되는 파일](https://help.obsidian.md/sync/settings).',
          '기타 플러그인 — [Local LLM Helper](https://github.com/manimohans/obsidian-local-llm-helper), [Local LLM Hub](https://github.com/takeshy/obsidian-local-llm-hub), [Grimoire](https://github.com/sandsaber/Grimoire).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Obsidian에 가장 적합한 로컬 LLM은 무엇입니까?',
            a: '하나의 최선은 없습니다. 16 GB 컴퓨터의 채팅과 요약에는 Llama 3.2 3B와 Phi-4 Mini가 가벼운 출발점이며, 도구를 호출하는 에이전트 채팅에는 Qwen3.5 4B 같은 최신 모델을 시험하십시오. RAM 8 GB라면 Qwen3.5 2B입니다. Smart Connections는 자체 임베딩 모델이 있고, Ollama 임베딩을 쓰는 플러그인은 nomic-embed-text나 bge-m3를 사용할 수 있습니다. PromptQuorum은 Obsidian에서 Qwen3.5를 비교하지 않았으므로 직접 노트로 시험하십시오.',
          },
          {
            q: 'Ollama와 가장 잘 작동하는 Obsidian 플러그인은 무엇입니까?',
            a: '대부분은 관련 노트용 Smart Connections와 채팅용 Copilot for Obsidian입니다. Copilot은 Settings → Copilot → BYOK에서 `http://localhost:11434/v1`로 Ollama에 연결합니다. Smart Connections는 자체 로컬 모델로 동작해 Ollama 연결이 필요 없습니다. 템플릿은 Text Generator, 선택 텍스트 작업은 Local GPT를 추가하십시오.',
          },
          {
            q: '플러그인이 10,000개 노트 보관함을 처리할 수 있습니까?',
            a: '가능합니다. Mac M3 Pro에서 Ollama의 nomic-embed-text를 쓰면 이전 Copilot 보관함 검색으로 측정한 10,000개 노트의 첫 색인이 약 25분, 이후 변경당 약 1~2초였습니다. 20,000개는 약 75분, 50,000개 이상은 4~8시간 또는 분할을 검토하십시오. Smart Connections는 시간이 다릅니다.',
          },
          {
            q: '이 플러그인들이 모바일에 동기화됩니까?',
            a: '플러그인과 설정은 동기화할 수 있지만 `.smart-env/`가 숨김 폴더라 Smart Connections 색인은 Obsidian Sync로 옮겨지지 않습니다. 기기마다 만듭니다. 휴대폰에서 Ollama 모델을 쓰려면 집 네트워크나 Tailscale 같은 메시 VPN으로 접속해야 합니다.',
          },
          {
            q: '여러 AI 플러그인을 함께 사용할 수 있습니까?',
            a: '가능합니다. Smart Connections와 Copilot은 역할이 달라 조합이 좋고 Text Generator나 Local GPT를 더할 수 있습니다. 채팅 플러그인을 여러 개 쓰는 것은 도움이 적으니 하나를 고르십시오.',
          },
          {
            q: '노트 내에서 쓰기에 어떤 플러그인이 가장 좋습니까?',
            a: '선택한 텍스트에는 Copilot Quick Ask나 Local GPT를, "회의록마다 요약" 같은 반복 출력에는 Text Generator 템플릿이나 저장한 Copilot 명령을 쓰십시오.',
          },
          {
            q: '전체 보관함에 대해 프롬프트를 어떻게 할 수 있습니까?',
            a: '데스크톱의 Copilot Chat을 쓰십시오. 에이전트가 파일을 검색하고 로컬 앱 Miyo가 있으면 의미로도 검색합니다. 관련 노트를 첨부하면 소형 모델의 답이 좋아집니다. Smart Connections는 노트를 찾는 데 도움이 되지만 무료 코어는 종합 답변을 쓰지 않습니다.',
          },
          {
            q: '일일 일지에 이것들을 사용할 수 있습니까?',
            a: '가능합니다. 오늘 노트를 열 때 Smart Connections 보기가 관련 노트를 보여주고, 저녁에 템플릿이나 명령으로 결정, 장애, 할 일로 요약하는 방식이 유용합니다.',
          },
          {
            q: '플러그인이 Obsidian 업데이트 후에도 작동합니까?',
            a: '항상 그렇지는 않습니다. Copilot, Smart Connections, Local GPT는 2026년 하반기에 업데이트되었습니다. Text Generator는 2026년 8월 6일, BMO Chatbot은 2024년 9월 12일 이후 업데이트가 없습니다. 의존하기 전에 GitHub의 릴리스와 이슈를 확인하십시오.',
          },
          {
            q: '이 플러그인 중 가장 많이 쓰이는 것은 무엇입니까?',
            a: 'Obsidian 플러그인 다운로드 통계에서 Copilot은 400만 건 이상, Smart Connections는 100만 건 이상, Text Generator는 50만 건 이상입니다. BMO Chatbot은 훨씬 적습니다. 다운로드 수는 보급 정도이며 품질이나 현재 유지보수를 뜻하지 않습니다.',
          },
          {
            q: '다른 기기에서 AI 플러그인을 실행할 수 있습니까?',
            a: '가능합니다. 집의 성능 좋은 컴퓨터에서 Ollama를 실행하고 `OLLAMA_HOST=0.0.0.0:11434`를 설정한 뒤 LAN 주소(예: `http://192.168.1.20:11434/v1`)를 플러그인에 입력하십시오. 노트북에서도 더 큰 모델을 쓸 수 있습니다. 신뢰하는 네트워크에서만 사용하고 외부에서는 Tailscale 같은 메시 VPN을 이용하십시오.',
          },
          {
            q: 'Grimoire 플러그인으로 로컬 모델을 보관함 검색에 쓸 수 있습니까?',
            a: 'Grimoire는 모델을 실행하거나 임베딩을 제공하지 않습니다. 명령줄 에이전트를 구동하므로 로컬 모델은 OpenCode와 Ollama처럼 해당 도구에서 설정해야 하며 도구 호출을 지원해야 합니다. 로컬 모델로 의미 검색을 하려면 Smart Connections나 Local LLM Hub처럼 색인을 만드는 플러그인을 사용하십시오. PromptQuorum은 Grimoire를 시험하지 않았습니다.',
          },
          {
            q: '로컬 모델이 노트 일부를 무시하는 이유는 무엇입니까?',
            a: '대개 컨텍스트가 너무 짧기 때문입니다. Ollama는 그래픽 메모리에 따라 기본 길이를 정하며 약 4,000토큰에 그칠 수 있습니다. `OLLAMA_CONTEXT_LENGTH`를 늘리고 Ollama를 다시 시작하거나 첨부 노트를 줄이십시오. 길수록 메모리가 더 필요합니다.',
          },
          {
            q: 'Obsidian에서 Ollama 대신 LM Studio를 쓸 수 있습니까?',
            a: '가능합니다. LM Studio에서 모델을 불러와 로컬 서버를 시작하고 플러그인에 `http://localhost:1234/v1`를 입력하십시오. Copilot은 LM Studio를 별도 제공자 유형으로 제공합니다. CORS 오류가 나면 LM Studio 서버 설정에서 CORS를 켜십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[Obsidian과 Logseq의 AI 노트 플러그인 비교](/ko/power-local-llm/obsidian-logseq-ai-plugins) — Smart Connections, Copilot for Obsidian, Text Generator, logseq-copilot, BMO Chatbot이 각각 무엇을 위한 것이고 무엇이 아닌지.',
          '[로컬 LLM과 Logseq 및 Joplin](/ko/power-local-llm/local-llm-with-logseq-and-joplin) — Obsidian보다 Logseq 또는 Joplin을 선호하는 독자를 위한 인접 오픈 소스 대안.',
          '[2026년 로컬 LLM을 이용한 개인 지식 베이스](/ko/power-local-llm/local-llm-personal-knowledge-base) — Obsidian이 통합되는 더 넓은 PKB 아키텍처; RAG 레이어, 태깅 전략, 10K 항목 워크플로 포함.',
          '[30분 만에 PDF에 로컬 RAG 구축하기(Ollama + AnythingLLM)](/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step) — 임베딩과 검색의 기초로, Smart Connections 같은 의미 기반 플러그인의 원리입니다.',
          '[로컬 LLM을 이용한 소설 및 시나리오 작성(2026)](/ko/power-local-llm/local-llm-screenwriting-and-novel-drafting) — 장편 글쓰기를 위한 쓰기 레이어로서의 Obsidian.',
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms) — 이 플러그인 뒤의 채팅 및 임베딩 모델을 선택하기 위한 더 넓은 모델 권위.',
          '[2026년 로컬 LLM 소프트웨어 디렉토리](/ko/directory) — Ollama, Smart Connections, Copilot 및 이 스택의 다른 구성 요소에 대한 디렉토리 목록.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Obsidian + 로컬 LLM: 보관함을 제2의 뇌로 만드는 5가지 플러그인 (2026)',
      description: '2026년 로컬 Ollama로 테스트한 5가지 Obsidian 플러그인: Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot. 최적의 조합, 보관함 규모, 모바일 동기화.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/local-llm-with-obsidian',
      inLanguage: 'ko',
      datePublished: '2026-05-08',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
}
