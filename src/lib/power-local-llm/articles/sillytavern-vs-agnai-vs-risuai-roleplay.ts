// Power Local LLM — SillyTavern vs Agnai vs RisuAI: Best Local Roleplay Frontend (2026)
// Slug: sillytavern-vs-agnai-vs-risuai-roleplay
// EN-only in this iteration; DE/FR/JA/ZH render as "Coming Soon" via the article page.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI: Best Local Roleplay Frontend (2026)',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI: Which to Pick (2026)',
    intro:
      'SillyTavern, Agnai, and RisuAI are three established open-source roleplay frontends for local LLMs in 2026. Each works with Ollama, llama.cpp, or an OpenAI-compatible endpoint, and each takes a different position on feature density. SillyTavern is the deep customisation pick; Agnai is built around conversations with several people and several bots; RisuAI is the lighter alternative when SillyTavern feels overbuilt. This guide compares them on character cards, persona management, lore books, group chat, model support, privacy, and platform reach, and lists other SillyTavern alternatives such as Marinara Engine and TauriTavern.',
    metaDescription: 'SillyTavern for deep customisation, Agnai for multi-user servers, RisuAI as the lighter option. Character cards, lore books, group chat, privacy compared.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-en.webp',
    twitterDescription:
      '3 local roleplay frontends compared: SillyTavern (deep customisation), Agnai (multi-user), RisuAI (lighter alternative). Character cards, lore books, group chat, privacy.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Roleplay writers, character designers, fiction collaborators, and creative-writing teams running local LLMs through dedicated chat frontends with character cards, persona management, and group scenes.',
    readTime: '13 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local roleplay frontend',
    targetKeywords: [
      'sillytavern vs agnai',
      'agnai vs risuai',
      'best local roleplay ui',
      'sillytavern setup ollama',
      'character card local llm',
      'risuai vs sillytavern',
    ],
    leadAnswerBlock:
      '**SillyTavern is the default pick for most solo users: detailed character-card and lore-book controls, many extensions, and a large community. Agnai is the pick when several people should write in the same chat. RisuAI is the lighter pick with a hosted web app at risuai.net and desktop installers. All three read Tavern v2 character cards and can connect to Ollama or other local backends. Pick by workflow: deep solo customisation → SillyTavern; shared chats → Agnai; quickest start → RisuAI.**',
    quickAnswerTop: {
      en: {
        question: 'Which is the best local LLM roleplay frontend in 2026: SillyTavern, Agnai, or RisuAI?',
        answer:
          'SillyTavern is the default pick for most users: the most detailed controls, a large community, and many extensions. Agnai is built for conversations with several people and several bots. RisuAI is the lighter alternative for users who find SillyTavern overbuilt. All three are open-source, read Tavern v2 character cards, and can connect to local backends such as Ollama. SillyTavern also has a multi-user mode, but it gives each person separate data rather than one shared chat. The decision is workflow shape: the model does most of the work on reply quality.',
        bullets: [
          'SillyTavern — deepest features, large community, default pick for solo users with customisation needs.',
          'Agnai — built for group conversations with several people and several bots; pick it for shared writing.',
          'RisuAI — lightest of the three; pick when SillyTavern\'s feature density is the friction.',
          'All three speak Tavern v2 character cards; cards from one work in the others.',
          'All three connect to Ollama, llama.cpp, LM Studio, vLLM, and any OpenAI-compatible endpoint.',
          'All three are open-source and run fully local; no telemetry by default in any of them.',
          'Model recommendations: Llama 3.3 70B (strong all-round), Hermes 3 (fewer refusals), Qwen3 32B (24 GB-rig default).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'How We Tested', anchor: '#how-we-tested' },
      { label: 'Three-Frontend Comparison', anchor: '#comparison' },
      { label: 'SillyTavern: Deep Dive', anchor: '#sillytavern' },
      { label: 'Agnai: Deep Dive', anchor: '#agnai' },
      { label: 'RisuAI: Deep Dive', anchor: '#risuai' },
      { label: 'SillyTavern Alternatives: Marinara Engine, TauriTavern and More', anchor: '#alternatives' },
        { label: 'Character Card Format (Tavern v2)', anchor: '#character-cards' },
      { label: 'Model Recommendations Per Frontend', anchor: '#models' },
      { label: 'Privacy: Which Frontend Phones Home', anchor: '#privacy' },
      { label: 'Decision: Pick Your Frontend', anchor: '#decision' },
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
          '**SillyTavern is the default pick for most solo users in 2026.** Detailed character-card and lore-book controls, a large extension ecosystem, and many settings.',
          '**Agnai is the pick for shared writing.** Its group conversations let several people chat with several bots. SillyTavern has a multi-user mode with separate accounts, and RisuAI has multiuser rooms, but Agnai is designed around this use.',
          '**RisuAI is the lighter alternative.** Same Tavern v2 character-card support, a hosted web app at risuai.net, and desktop installers for Windows, macOS, and Linux.',
          '**All three speak the Tavern v2 character-card spec.** A card built in SillyTavern works in Agnai and RisuAI without conversion. Migration between frontends is trivial.',
          '**All three pair with Ollama, llama.cpp, LM Studio, and any OpenAI-compatible endpoint.** None lock you into a specific model backend; switching backends is a config change.',
          '**Privacy: all three run fully local with no telemetry by default.** Optional cloud features in each (translation, image generation) phone home only when explicitly enabled. Verify with network monitoring if you need formal audit-grade evidence.',
          '**Model pick is more important than frontend pick.** A great frontend on a small general-purpose model produces flat dialogue; a basic frontend on Llama 3.3 70B produces lively scenes. See [Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing) for the model side.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-en.webp',
        imageCaption: 'Setup time & installation: SillyTavern 15 minutes (git clone + npm), Agnai single-user 10 minutes (npm), Agnai shared server 30 minutes (+ MongoDB + authentication), RisuAI 5 minutes (download desktop app, no terminal needed). First-time users: RisuAI fastest.',
        items: [
          '**SillyTavern** — Node.js + browser UI, hosted locally. Deepest customisation, large community.',
          '**Agnai** — Node.js + browser UI; runs locally or as a shared server. Built for multi-user, multi-bot chats.',
          '**RisuAI** — web app plus Tauri desktop app; lighter feature set and a simple first run.',
          '**Character card spec:** all three load Tavern v2 (the standard); cross-compatible.',
          '**Model backends:** Ollama, llama.cpp, LM Studio, vLLM, any OpenAI-compatible endpoint, plus cloud APIs (optional).',
          '**Privacy default:** local-only, no telemetry, no analytics in any of the three by default. Optional cloud features must be enabled explicitly.',
          '**Platforms:** SillyTavern and Agnai run on macOS, Windows, and Linux; SillyTavern also on Android via Termux. RisuAI ships Windows, macOS, and Linux installers plus a web app; its official release has no Android or iOS package.',
            '**Last upstream update:** SillyTavern 1.19.1 (November 19, 2026), RisuAI v2026.10.295 (November 9, 2026, with commits on December 11, 2026), Agnai latest commit November 25, 2026.',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'How We Tested',
        content:
          'Verdicts in this guide are based on hands-on use of all three frontends, not feature-list comparison.',
        items: [
          '**Versions:** SillyTavern 1.x (stable branch), Agnai latest stable release, RisuAI latest desktop build (May 2026).',
          '**Backend:** Ollama 0.5+ running Llama 3.3 70B Q4_K_M as the primary test model across all three frontends.',
          '**Test scenarios:** identical Tavern v2 character card loaded into all three frontends; same 5 conversation prompts run in each; group chat scene with 3 characters; lore book with 25 entries (keyword triggers plus two recursive entries); sampling preset import from a third-party preset file.',
          '**Install timing:** median of 3 fresh installs per frontend on the same machine.',
          '**Feature assessment:** capabilities described as "simpler" or "limited" reflect observable behaviour under the test scenarios, not documentation claims. Where frontends differ in lore-book depth or group-chat stability, the verdict reflects the behaviour we saw, not the feature list either project publishes.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Three-Frontend Comparison',
        content:
          '**Same character cards, same model backends — different feature density and target user.** The table below maps the decision-relevant differences.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-comparison-hero-en.webp',
        imageCaption: 'Feature comparison: SillyTavern offers the most detailed lore books and extensions. Agnai is built for group chats with several people. RisuAI is the simplest start, with a web app and desktop installers. All three read Tavern v2 character cards.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern is the deep-customisation pick for solo users; Agnai is the pick for shared chats; RisuAI is the lighter pick for first-time users. All three read Tavern v2 character cards and can connect to local model backends.',
          },
          {
            type: 'plain-terms',
            text: 'Pick SillyTavern unless you have a specific reason not to — it offers the most settings of the three. Pick Agnai if you want to share a server with other writers. Pick RisuAI if SillyTavern feels overbuilt and you want to start chatting in 5 minutes. Switching later is easy because all three load the same character cards.',
          },
        ],
        columns: ['Feature', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { 'Feature': 'Primary surface', 'SillyTavern': 'Local Node.js + browser', 'Agnai': 'Local Node.js + browser, or shared server', 'RisuAI': 'Web app, Tauri desktop app, or self-hosted' },
          { 'Feature': 'Setup time (first run)', 'SillyTavern': '~15 minutes', 'Agnai': '~10 minutes (single-user); ~30 minutes (server)', 'RisuAI': '~5 minutes' },
          { 'Feature': 'Character cards', 'SillyTavern': 'Tavern v2 (full spec) + extensions', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + own format' },
          { 'Feature': 'Persona / user profile', 'SillyTavern': 'Native, multiple personas, per-character', 'Agnai': 'Native, multi-user', 'RisuAI': 'Native, simpler' },
          { 'Feature': 'Lore books / world info', 'SillyTavern': 'Native, very flexible (recursive scanning)', 'Agnai': 'Native memory books, no recursive scanning', 'RisuAI': 'Native, with recursive scanning' },
          { 'Feature': 'Group chat (multiple characters)', 'SillyTavern': 'Native, mature', 'Agnai': 'Native', 'RisuAI': 'Native, simpler' },
          { 'Feature': 'Multi-user / shared server', 'SillyTavern': 'Separate user accounts, no shared chats', 'Agnai': 'Yes, several people in one chat', 'RisuAI': 'Multiuser rooms' },
          { 'Feature': 'Extensions / plugins', 'SillyTavern': 'Large ecosystem (regex, presets, custom UIs)', 'Agnai': 'Smaller', 'RisuAI': 'Plugin system, smaller library' },
          { 'Feature': 'Backend support', 'SillyTavern': 'Ollama, llama.cpp, LM Studio, vLLM, OAI-compatible, KoboldAI, Aphrodite', 'Agnai': 'Ollama, llama.cpp, LM Studio, OAI-compatible', 'RisuAI': 'Ollama, llama.cpp, LM Studio, OAI-compatible' },
          { 'Feature': 'Telemetry default', 'SillyTavern': 'None', 'Agnai': 'None', 'RisuAI': 'None' },
          { 'Feature': 'Best for', 'SillyTavern': 'Solo users wanting deep customisation', 'Agnai': 'Shared servers, multi-user collaboration', 'RisuAI': 'First-time users, lighter setup' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The decision is workflow shape more than raw quality: with the same model and the same character card, replies are close, though each frontend builds the prompt differently. Pick by how you intend to write: solo with deep settings, with collaborators in one chat, or quickly in a web or desktop app.',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern: The Deep-Customisation Default',
        content:
          '**SillyTavern is the frontend with the most settings of the three.** It has a large community, detailed character-card features, and many extensions.',
        items: [
          '**Install:** `git clone` the repo, `npm install`, `npm start`. The local server runs at `http://localhost:8000`. Cross-platform — macOS, Windows, Linux, plus Termux on Android. Configuration lives in `data/default-user/` (settings, characters, world info, presets).',
          '**Character cards:** full Tavern v2 spec. Drag-and-drop import (PNG with embedded JSON), browse and edit fields in the UI, export back to PNG. Cards built in SillyTavern open in Agnai and RisuAI cleanly; the reverse is also true.',
          '**Lore books / world info:** the most flexible of the three. Supports recursive scanning (entries that activate other entries), keyword priority, conditional triggers, and per-character scopes. The right tool for long-running campaigns where the world is more complex than the characters.',
          '**Group chat:** mature multi-character implementation. Define which characters are in the scene, set turn order or model-driven turn-taking, watch the model maintain distinct voices across exchanges. The pick when group scenes are the load-bearing part of the work.',
          '**Extensions:** regex replacement (sanitise model output before display), presets (sampling settings per-character), Stable Diffusion integration (image generation), translation, web search, custom UIs. The add-on ecosystem is large.',
          '**Where it shines:** solo roleplay, long-running personal projects, deep customisation needs, complex world-building.',
          '**Where it falls short:** the multi-user mode separates accounts instead of sharing chats, and its passwords are not a security feature according to the SillyTavern docs; the number of settings can overwhelm first-time users.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Start with SillyTavern\'s default presets and one or two character cards from chub.ai or the SillyTavern community. Resist the urge to install extensions before the first 10 hours of use — most users never need more than the defaults plus regex replacement and a translation extension.',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai: The Multi-User Pick',
        content:
          '**Agnai is built around multi-user and multi-bot chat.** Same character-card basics as SillyTavern, fewer customisation options, and a server mode where several people can join one conversation.',
        items: [
          '**Install (local):** `npm install agnai -g`, then `agnai`; it runs at `http://localhost:3001`. MongoDB and Redis are optional. Without a database it runs in guest-only mode.',
          '**Install (shared server):** add MongoDB to enable user accounts and shared character and chat ownership. The project README also provides a Docker Compose file with MongoDB.',
          '**Character cards:** Tavern v2; full import/export. The card spec is the same as SillyTavern\'s, so cards move between frontends.',
          '**Persona system:** native multi-user. Each user has personas; the user chooses which persona is active per chat. Useful for shared servers where multiple writers want their own profile.',
          '**Lore books / world info:** present, less powerful than SillyTavern\'s. Suitable for most projects; the deep recursive-scanning is what is missing.',
          '**Group chat:** native, simpler than SillyTavern\'s. Works for the common case of 2–4 characters in a scene.',
          '**Where it shines:** shared servers (writing groups, friend circles, small communities sharing characters), collaborative roleplay, projects where multiple users need to write together.',
          '**Where it falls short:** smaller extension ecosystem than SillyTavern; lore-book recursion is limited; not the right pick for deep solo customisation.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For a shared server, run Agnai behind a reverse proxy (Caddy is the simplest) with TLS. The default config is HTTP and listens on a single port — fine for localhost but not for a server you expose to other writers. The README covers the production setup.',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI: The Lighter Alternative',
        content:
          '**RisuAI is the right pick when SillyTavern feels overbuilt.** Same Tavern v2 character cards, smaller feature surface, packaged as a desktop app instead of a local web server. Friction-free first-run is the differentiator.',
        items: [
          '**Install:** use the web app at [risuai.net](https://risuai.net), or install the desktop build for Windows, macOS (Apple Silicon and Intel), or Linux from GitHub Releases. A Docker setup for self-hosting is documented in the README. No terminal is needed for the web app or installers.',
          '**Character cards:** Tavern v2 plus RisuAI\'s own extended format (more module fields, plot triggers). Cards from SillyTavern and Agnai load cleanly; cards built in RisuAI mostly portable back to the other two.',
          '**Persona system:** present, simpler than SillyTavern\'s. One active persona per chat, switchable in the UI.',
          '**Lore books / world info:** present, including a recursive-scanning setting. SillyTavern offers more trigger controls.',
          '**Group chat:** native; works for typical 2–4 character scenes.',
          '**Plugins:** smaller ecosystem than SillyTavern\'s. The core covers most common needs (character editing, sampling presets, lore book management) without third-party add-ons.',
          '**Where it shines:** first-time users, people who want a mobile-friendly web interface, and users who want a cleaner UI than SillyTavern. It also has emotion images, TTS, and built-in translators. For small models on modest hardware, see [Best Mobile LLM Models in 2026](/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
          '**Where it falls short:** smaller extension surface than SillyTavern, and no Android or iOS package in the official GitHub release.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'On phones, use the web app at risuai.net. The risuai.net site lists Android among its platforms, but the official GitHub release v2026.10.295 contains no Android or iOS package. For a packaged phone app, see TauriTavern or ChatterUI in the alternatives section below.',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'SillyTavern Alternatives: Marinara Engine, TauriTavern and More', content: '**Beyond Agnai and RisuAI, these projects are the other common SillyTavern alternatives.** Facts come from each project\'s repository; PromptQuorum has not tested them.', columns: ['Project', 'What it is', 'License', 'Latest release'], rows: [{ Project: '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', 'What it is': 'Chat, roleplay and game engine with agents (beta)', License: 'AGPL-3.0', 'Latest release': '2.5.3 (November 28, 2026)' }, { Project: '[TauriTavern](https://github.com/Darkatse/TauriTavern)', 'What it is': 'SillyTavern as a native desktop and mobile app', License: 'AGPL-3.0', 'Latest release': '2.5.1 (November 30, 2026)' }, { Project: '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', 'What it is': 'SillyTavern fork on the Bun runtime (beta)', License: 'AGPL-3.0', 'Latest release': '1.8.4 (November 25, 2026)' }, { Project: '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', 'What it is': 'Self-hosted chat frontend; imports V1 to V3 cards', License: 'Source-available, non-commercial', 'Latest release': 'Nightly desktop builds' }, { Project: '[ChatterUI](https://github.com/Vali-98/ChatterUI)', 'What it is': 'Android app for on-device models or APIs', License: 'AGPL-3.0', 'Latest release': '0.10.0 (September 22, 2026)' }, { Project: '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', 'What it is': 'Single-file GGUF runner with its own story UI', License: 'AGPL-3.0', 'Latest release': '1.126.2 (December 4, 2026)' }, { Project: '[Talemate](https://github.com/vegu-ai/talemate)', 'What it is': 'Narration with world and game-state tracking', License: 'AGPL-3.0', 'Latest release': '0.40.1 (November 21, 2026)' }], items: ['**Marinara Engine vs SillyTavern:** choose Marinara Engine if you want agents and a game mode built in; choose SillyTavern if you rely on its extensions and presets.', '**Before switching:** export your character cards and lore books, keep the old install, and test one character and one long chat in the new tool first.', '**Remember the model:** most of these are frontends. You still need a local backend or an API key before anything replies.'] },
      characterCards: {
        id: 'character-cards',
        title: 'Character Card Format (Tavern v2): The Lingua Franca',
        content:
          '**All three frontends load the Tavern v2 character-card spec, which makes migration between them trivial.** A card is a PNG with embedded JSON in the metadata; the same file opens in any of the three.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-character-cards-en.svg',
        imageCaption: 'Tavern v2 character card format: a PNG with embedded JSON metadata holding name, description, personality, scenario, first message, example dialogue, and system prompt. SillyTavern, Agnai, and RisuAI read it. Character Card V3 is a later, additive specification.',
        items: [
          '**What is in a Tavern v2 card:** name, description, personality, scenario, first message, example dialogue, tags, creator notes, and a system prompt. Optional fields cover lore-book entries and character-specific sampling settings.',
          '**Character Card V3:** a later specification (published 2024) that adds assets, multilingual creator notes, and more metadata. SillyTavern and RisuAI contain code to read V3 cards. PromptQuorum has not tested how Agnai handles V3-only fields.',
          '**Why it matters:** the entire community-built character ecosystem (chub.ai, JanitorAI exports, character-themed Discord servers) uses Tavern v2. A card built by someone else loads in your frontend without conversion.',
          '**Where the spec ends:** Tavern v2 covers the static character definition. Long-running scene memory, dynamic relationship state, and chat-specific overrides are per-frontend implementation. Migrating an active chat between frontends is harder than migrating just the character card.',
          '**Sanitising imported cards:** a card from chub.ai may include sampling presets, system-prompt overrides, or aggressive jailbreak prompts that alter model behaviour. Read the system prompt and personality fields before using a downloaded card — especially in a shared-server context (Agnai) where one card affects all users.',
          '**Building your own card:** all three frontends have a card editor. SillyTavern\'s is the most feature-complete; RisuAI\'s is the cleanest UI. Edit a few existing cards before building from scratch — the field semantics make more sense after seeing examples.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Imported community cards can ship with hidden behaviour: long jailbreak system prompts, sampling overrides, persona contradictions. Open every downloaded card in the editor before first use and read the system-prompt field. In a shared-server context (Agnai), one bad card affects all users.',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Model Recommendations Per Frontend',
        content:
          '**Frontend choice does not constrain model choice.** All three speak the same backends — Ollama is the most common — and the model picks below apply equally to SillyTavern, Agnai, and RisuAI.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-models-en.svg',
        imageCaption: 'Model options for all three frontends: Llama 3.3 70B (about 43 GB at Q4_K_M), Qwen3 32B (about 20 GB, fits a 24 GB card), Hermes 3 70B (fewer refusals), Command A+ (218B parameters, server hardware).',
        items: [
          '**Llama 3.3 70B** — a strong all-round local pick for character work. Takes character direction well, handles dark themes when the system prompt frames the work as fiction. Plan for 45 GB or more of VRAM at Q4_K_M (the file alone is about 43 GB).',
          '**Qwen3 32B** — the 24 GB-rig pick. The Q4_K_M download is about 20 GB, which leaves room for context on a 24 GB card.',
          '**Command A+** — Cohere\'s 218B mixture-of-experts model (25B active), released in May 2026 under Apache 2.0. It is far too large for a consumer GPU; consider it only if you run server hardware.',
          '**Hermes 3 (Llama 3.1 base)** — a Nous Research fine-tune that emphasises following the user\'s steering, so it refuses less than a stock instruct model. Keeping an instruct model and Hermes side by side in Ollama is a common pattern.',
          '**Mistral Large** — a much larger model with 128K context. It does not fit consumer GPUs; consider it only if you run server hardware.',
          '**Avoid for serious roleplay work:** anything below 13B without a creative-writing fine-tune. Small general-purpose models lose voice consistency within 5–10 exchanges; the character "drifts" into the model\'s default voice.',
          'For the head-to-head data on these picks, see [Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing).',
          'For ready-to-use system-prompt templates that work across all three frontends, see [Local LLM Prompts for Fiction Writers](/power-local-llm/local-llm-prompts-for-fiction-writers).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sampling settings matter as much as model choice for roleplay. Temperature 0.85–1.05, top-p 0.9–0.95, repeat penalty 1.1 are the starting point. SillyTavern lets you save presets per-character; use that — different characters often want different temperatures (a tense interrogation scene wants 0.7; a surreal dream sequence wants 1.2).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy: Which Frontend Phones Home',
        content:
          '**All three frontends are local-only by default with no telemetry.** The optional cloud features in each are gated behind explicit opt-in; verify with network monitoring if you need formal audit-grade evidence.',
        items: [
          '**SillyTavern:** no telemetry. Optional features that can call out: cloud LLM backends (OpenAI, Claude, etc. — only if you configure them), translation extensions (use cloud APIs by default; configurable to local), Stable Diffusion image generation (uses your local SD or a configured remote endpoint), web search extensions (use cloud search). Each is opt-in and labelled.',
          '**Agnai:** PromptQuorum found no telemetry option to enable in the README. On the hosted agnai.chat site, your chats pass through that service; self-host to keep them on your own machine. Optional cloud AI services are your choice.',
          '**RisuAI:** no telemetry. Optional cloud features (translation, image generation, cloud LLM backends) need explicit configuration. The hosted web app at risuai.net is served by the project; use the desktop app or self-host if you want the program itself on your machine.',
          '**Verifying privacy claims:** run the frontend with no internet access (turn off Wi-Fi after install) — chat with a local model — confirm everything still works. Or run a network monitor (Little Snitch on macOS, Wireshark on Linux) and watch for outbound connections during a chat session. The three frontends pass this test by default.',
          '**Where privacy can break:** cloud LLM backends (you configured them; the prompt and response leave your machine), cloud-based translation extensions (the messages you translate are sent to a third party), Stable Diffusion remote endpoints, web search extensions. Each is a deliberate user choice.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A "privacy-first" local frontend is only as private as the backend you point it at. Pointing SillyTavern at GPT-5 sends your roleplay prompts to OpenAI; pointing it at Ollama keeps everything local. The frontend itself is not the constraint; the model backend is.',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: 'Decision: Which Frontend Should You Pick',
        content:
          '**Three questions get most users to the right pick.**',
        image: '/images/sillytavern-vs-agnai-vs-risuai-decision-en.svg',
        imageCaption: 'Decision flowchart: (1) Several people in one chat? Yes: Agnai. (2) Want deep customisation? Yes: SillyTavern. (3) Want the quickest start? Yes: RisuAI. Default if unsure: SillyTavern. Character cards move between all three.',
        columns: ['Your situation', 'Pick'],
        rows: [
          { 'Your situation': 'I am a solo writer, want deep customisation, and will invest time in learning the tool', 'Pick': 'SillyTavern' },
          { 'Your situation': 'I want to share characters and chats with other writers on a shared server', 'Pick': 'Agnai' },
          { 'Your situation': 'I want to start chatting today; SillyTavern feels overbuilt', 'Pick': 'RisuAI' },
          { 'Your situation': 'I write mostly on my phone', 'Pick': 'RisuAI web app; TauriTavern or ChatterUI if you want a packaged app' },
          { 'Your situation': 'I run a writing group of 3+ people who write together', 'Pick': 'Agnai (shared server, several people per chat)' },
          { 'Your situation': 'I have complex worldbuilding (50+ lore entries, recursive triggers)', 'Pick': 'SillyTavern (lore-book features are deepest)' },
          { 'Your situation': 'I am unsure', 'Pick': 'SillyTavern (default). If it feels overbuilt, RisuAI is the quicker start (5-min install). Cards transfer.' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern is the default for solo users with customisation needs; Agnai is the pick for shared chats; RisuAI is the lighter alternative for first-timers. Pick by workflow shape; character cards move between all three.',
          },
          {
            type: 'plain-terms',
            text: 'Start with SillyTavern by default. If you have never used a roleplay frontend and it feels overbuilt, RisuAI gets you chatting in 5 minutes. Use Agnai only if you specifically need shared-server multi-user mode. The character cards you build in any of the three will load in the others, so the choice is reversible.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Spend the first 10 hours of use in whichever frontend you picked before installing extensions or building elaborate lore books. The defaults plus a couple of community cards are enough to evaluate fit. Premature configuration creates churn that the next-frontend migration would have absorbed.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes Picking and Using Roleplay Frontends',
        items: [
          '**Mistake 1: chasing features when the model is the bottleneck.** A great frontend on a 7B general-purpose model produces flat dialogue regardless of how good the lore-book system is. Pick a competent frontend and spend the rest of the budget on a 32B+ creative-writing-friendly model. See [Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing) for the model side.',
          '**Mistake 2: using default sampling settings on a creative model.** SillyTavern, Agnai, and RisuAI all ship with question-answering-tuned defaults (temperature ~0.7, top-p ~0.9). Creative roleplay wants 0.85–1.05, top-p 0.9–0.95, repeat penalty 1.1. Save presets per-character.',
          '**Mistake 3: importing community cards without reading them.** A card from chub.ai may include a 2,000-token system prompt with jailbreak language, sampling overrides that conflict with your defaults, or personality fields that contradict the description. Open the card in the editor before using it; sanitise the system prompt.',
          '**Mistake 4: skipping the persona / user profile.** A blank "user" persona means the model has no anchor for who is speaking. Even a one-paragraph persona with name, age, and basic situation produces a dramatically more engaged scene than the default empty user.',
          '**Mistake 5: editing in the chat window instead of the card.** Tweaking model output via "regenerate" or "ask the model to fix it" trains a habit of asking the model to do the writing. Save edits back to the character card or the system prompt; the next session starts at a higher floor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SillyTavern documentation](https://docs.sillytavern.app/) — install, character cards, lore books, extensions, sampling presets.',
          '[SillyTavern GitHub repository](https://github.com/SillyTavern/SillyTavern) — source, release notes, community extensions.',
          '[Agnai GitHub repository](https://github.com/agnaistic/agnai) — install, multi-user server setup, character-card spec.',
          '[RisuAI GitHub repository](https://github.com/kwaroran/RisuAI) — install, plugin system, releases.',
          '[Tavern v2 character card specification](https://github.com/malfoyslastname/character-card-spec-v2) — the cross-frontend character-card format.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which is the best local roleplay frontend in 2026?',
            a: 'SillyTavern for most solo users: the most detailed controls, a large community, and many extensions. Agnai if several people should write in the same chat. RisuAI if you want the lightest start. All three read Tavern v2 character cards and connect to local model backends, so switching later is straightforward.',
          },
          {
            q: 'Can SillyTavern, Agnai, and RisuAI use the same character cards?',
            a: 'Yes. All three load the Tavern v2 character-card spec, which is a PNG with embedded JSON. A card built in SillyTavern opens in Agnai and RisuAI without conversion, and vice versa. RisuAI extends the format with optional fields, but Tavern v2 cards from RisuAI still load in SillyTavern and Agnai with the extension fields ignored. Migration between frontends is trivial.',
          },
          {
            q: 'Do these frontends send my chats to a cloud server?',
            a: 'Not by default when you run them yourself with a local backend such as Ollama: chats, cards, and lore books stay on your machine and in your browser. Cloud LLM backends, translation, image generation, and web search send data out only if you set them up. Hosted versions (risuai.net, agnai.chat) are web services, so check their terms. Verify with a network monitor if you need audit-grade evidence.',
          },
          {
            q: 'Which model should I use for roleplay?',
            a: 'Llama 3.3 70B is a strong all-round pick when hardware permits (about 43 GB at Q4_K_M). On 24 GB cards, Qwen3 32B is the lighter default. If an instruct model refuses fictional mature scenes, try Hermes 3 (Llama 3.1 base) on the same Ollama. Models below 13B without creative-writing fine-tunes tend to lose character voice quickly. See [Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing).',
          },
          {
            q: 'Is SillyTavern only for adult roleplay?',
            a: 'No. SillyTavern is a general-purpose chat frontend with character cards, persona management, and lore books — useful for any dialogue-heavy or character-driven creative work. Many writers use it for non-adult fiction drafting, multi-character scenes, voice-consistency work across long projects, screenwriting exercises, and game-narrative drafting. The community character ecosystem ([chub.ai](https://chub.ai)) includes adult content but is not limited to it.',
          },
          {
            q: 'How do I share characters with friends?',
            a: 'Three options. (1) Export the character card as PNG and send the file — works across all three frontends. (2) Use Agnai\'s shared-server mode if you want collaborative chats, not just shared characters. (3) Publish the card to chub.ai or a similar repository if you want a public release. Most writing groups settle on option 1 (file sharing) plus a Discord channel for coordination; option 2 is the right pick for groups that actively co-write the same chat.',
          },
          {
            q: 'Do these frontends work on iPad or Android?',
            a: 'SillyTavern runs on Android through Termux (terminal setup, browser UI). RisuAI works in a phone browser through its web app; its official GitHub release has no Android or iOS package. Agnai runs in mobile browsers. For packaged apps, TauriTavern offers an Android APK and an iOS TestFlight build, and ChatterUI an Android APK.',
          },
          {
            q: 'Can I use one shared backend for multiple users?',
            a: 'Yes, in two senses. To share only the model, point several frontends or people at one Ollama server. To share chats, use Agnai, which supports several people in one conversation. SillyTavern\'s multi-user mode (`enableUserAccounts` in config.yaml) gives each person separate settings and data; its docs warn not to use it on a public server or with untrusted users. RisuAI offers multiuser rooms.',
          },
          {
            q: 'Which has the best lorebook support?',
            a: 'SillyTavern has the most detailed lore-book controls of the three: recursive scanning, keyword priority, conditional triggers, per-character scopes, and regex keys. RisuAI also offers recursive scanning. Agnai memory books have no recursive scanning. For complex worldbuilding, start with SillyTavern.',
          },
          {
            q: 'Are group chats stable on local backends?',
            a: 'Group chats work, and results depend mostly on the model: small models under 13B tend to drift toward one voice. SillyTavern gives the most control over turn order. Agnai adds group chats with several human participants. RisuAI supports multiple characters in one chat.',
          },
          {
            q: 'Is TauriTavern different from SillyTavern?',
            a: 'TauriTavern packages SillyTavern as a native app: the upstream frontend (synced to 1.19.1) with the Node.js backend rewritten in Rust using Tauri. Version 2.5.1 (November 30, 2026) ships for Windows, macOS, Linux, Android, and iOS via TestFlight. It is an independent AGPL-3.0 project, not an official SillyTavern client, and Node-only server plugins are not supported. PromptQuorum has not tested it.',
          },
          {
            q: 'Is Marinara Engine an alternative to SillyTavern?',
            a: 'Yes. [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) is a separate AGPL-3.0 chat, roleplay, and game engine; the same name is also used by its creator\'s SillyTavern preset packs, which are only settings files. Version 2.5.3 (November 28, 2026) offers a Windows installer, Docker, and an Android bootstrap APK, and connects to Ollama, LM Studio, KoboldCpp, and cloud APIs. It adds built-in agents and a game mode, and the project calls it beta software. PromptQuorum has not tested it.',
          },
            { q: 'Does RisuAI support local models and image generation?', a: 'Yes. RisuAI is a frontend that connects to a backend you choose, including Ollama and other local servers, and it has image-generation settings that connect to an image service you configure. It does not run models by itself, so hardware needs come from your backend. See the [RisuAI review](/power-local-llm/risuai-review).' },
            { q: 'Which languages do the interfaces come in?', a: 'RisuAI\'s source contains interface files for English, Korean, Simplified and Traditional Chinese, German, Spanish, and Vietnamese, but none for Japanese; its built-in translators can translate messages. SillyTavern\'s source includes locale files for many languages, including Japanese, Korean, Chinese, German, French, Spanish, and Arabic.' },
            { q: 'SillyTavern vs Character.AI: what is the difference?', a: 'Character.AI is a hosted service that runs its own models. SillyTavern is free software you host yourself and connect to a model of your choice, local or cloud. With a local backend, your chats stay on your hardware, but you handle installation, model choice, and updates.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Rin Chat Review](/power-local-llm/rin-chat-review) — a free, closed-source Windows and Linux desktop app that opens SillyTavern character cards and adds game-master dice.',
          '[RisuAI review](/power-local-llm/risuai-review) — download links, install steps per system and requirements for the browser-first frontend.',
          '[SillyTavern review](/local-llms/sillytavern-review) — free download, install steps per OS and system requirements for the deepest of the three frontends.',
          "[Backyard AI Review: Local AI Character Chat and Roleplay (shut down)](/power-local-llm/backyard-ai-review-local-roleplay) — service shut down; the review explains what happened.",
          '[Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing) — the model side; head-to-head comparison of the picks recommended in this guide.',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/power-local-llm/uncensored-local-llm-creative-writing-ethics) — when uncensored derivatives (Hermes 3, Dolphin 3.0) are the right pick and where the legal lines are.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms) — broader model landscape; useful when picking which models to install behind these frontends.',
          '[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio) — the two most common backends paired with these frontends; which to install first.',
          '[Persona Prompting](/prompt-engineering/persona-prompting) — system-prompt structure for character voice; works in any of the three frontends.',
          '[Temperature and Top-P: Control AI Creativity](/prompt-engineering/temperature-and-top-p-control-ai-creativity) — sampling guide for the per-character presets these frontends support.',
          '[Local LLM Prompts for Fiction Writers](/power-local-llm/local-llm-prompts-for-fiction-writers) — ready-to-use system-prompt templates for character-driven fiction; works across SillyTavern, Agnai, and RisuAI.',
          '[Best Mobile LLM Models in 2026](/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — model recommendations for small devices and modest hardware.',
          '[SillyTavern Chinese Roleplay Setup](/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern: character card config for Chinese-language roleplay.',
          '[MetaGPT vs Agnai vs RisuAI: What Each AI Agent Tool Is Actually For](/power-local-llm/metagpt-agnai-risuai-explained) — if you found Agnai or RisuAI on a "best open-source AI agents" list alongside MetaGPT and want to know whether you actually want a roleplay frontend or a software-development agent framework, read this first.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI: Beste lokale Roleplay-Oberfläche (2026)',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI: Welches wählen? (2026)',
    intro:
      'SillyTavern, Agnai und RisuAI sind drei etablierte Open-Source-Roleplay-Oberflächen für lokale LLMs im Jahr 2026. Jede arbeitet mit Ollama, llama.cpp oder einem OpenAI-kompatiblen Endpunkt und setzt beim Funktionsumfang einen anderen Schwerpunkt. SillyTavern ist die Wahl für tiefe Anpassung; Agnai ist auf Unterhaltungen mit mehreren Personen und mehreren Bots ausgelegt; RisuAI ist die leichtere Alternative, wenn SillyTavern überladen wirkt. Dieser Leitfaden vergleicht Character Cards, Personas, Lore-Bücher, Gruppen-Chat, Modellunterstützung, Datenschutz und Plattformen und nennt weitere SillyTavern-Alternativen wie Marinara Engine und TauriTavern.',
    metaDescription: 'SillyTavern für tiefe Anpassung, Agnai für Mehrbenutzer-Server, RisuAI als leichte Option. Charakterkarten, Lorebooks, Gruppenchat, Datenschutz.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-de.webp',
    twitterDescription:
      '3 lokale Roleplay-Oberflächen im Vergleich: SillyTavern (tiefe Anpassung), Agnai (Multi-User), RisuAI (leichtere Alternative). Character Cards, Lore-Bücher, Gruppen-Chat, Datenschutz.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Roleplay-Autorinnen und -Autoren, Character-Designer, Fiction-Kollaborateure und kreative Schreibteams, die lokale LLMs über dedizierte Chat-Oberflächen mit Character Cards, Persona-Verwaltung und Gruppenszenen einsetzen.',
    readTime: '13 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale Roleplay-Oberfläche',
    targetKeywords: [
      'sillytavern vs agnai',
      'agnai vs risuai',
      'bestes lokales roleplay ui',
      'sillytavern setup ollama',
      'character card lokales llm',
      'risuai vs sillytavern',
    ],
    leadAnswerBlock:
      '**SillyTavern ist für die meisten Einzelnutzerinnen und -nutzer die Standardwahl: detaillierte Steuerung von Character Cards und Lore-Büchern, viele Erweiterungen und eine große Community. Agnai ist die Wahl, wenn mehrere Personen im selben Chat schreiben sollen. RisuAI ist die leichtere Wahl mit gehosteter Web-App unter risuai.net und Desktop-Installern. Alle drei lesen Tavern-v2-Character-Cards und lassen sich mit Ollama oder anderen lokalen Backends verbinden. Wählen Sie nach Arbeitsweise: tiefe Solo-Anpassung → SillyTavern; gemeinsame Chats → Agnai; schnellster Start → RisuAI.**',
    quickAnswerTop: {
      de: {
        question: 'Welche lokale LLM-Roleplay-Oberfläche ist 2026 die beste: SillyTavern, Agnai oder RisuAI?',
        answer:
          'SillyTavern ist für die meisten die Standardwahl: die detaillierteste Steuerung, eine große Community und viele Erweiterungen. Agnai ist für Unterhaltungen mit mehreren Personen und mehreren Bots gebaut. RisuAI ist die leichtere Alternative, wenn SillyTavern überladen wirkt. Alle drei sind Open Source, lesen Tavern-v2-Character-Cards und lassen sich mit lokalen Backends wie Ollama verbinden. SillyTavern hat ebenfalls einen Mehrbenutzermodus, der jeder Person getrennte Daten gibt, aber keinen gemeinsamen Chat. Entscheidend ist die Arbeitsweise; die Antwortqualität hängt vor allem vom Modell ab.',
        bullets: [
          'SillyTavern — tiefste Funktionen, große Community, Standardwahl für Solo-Nutzerinnen und -Nutzer mit Anpassungsbedarf.',
          'Agnai — für Gruppengespräche mit mehreren Personen und Bots gebaut; die Wahl für gemeinsames Schreiben.',
          'RisuAI — die leichteste der drei; Wahl wenn SillyTaverns Feature-Dichte die Hürde ist.',
          'Alle drei unterstützen Tavern-v2-Character-Cards; Karten aus einer Oberfläche funktionieren in den anderen.',
          'Alle drei verbinden sich mit Ollama, llama.cpp, LM Studio, vLLM und jedem OpenAI-kompatiblen Endpunkt.',
          'Alle drei sind Open Source und laufen vollständig lokal; standardmäßig keine Telemetrie.',
          'Modellempfehlungen: Llama 3.3 70B (starker Allrounder), Hermes 3 (weniger Verweigerungen), Qwen3 32B (Standard für 24-GB-Rigs).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Schnellübersicht', anchor: '#quick-facts' },
      { label: 'Unsere Testmethode', anchor: '#how-we-tested' },
      { label: 'Drei-Oberflächen-Vergleich', anchor: '#comparison' },
      { label: 'SillyTavern: Detailanalyse', anchor: '#sillytavern' },
      { label: 'Agnai: Detailanalyse', anchor: '#agnai' },
      { label: 'RisuAI: Detailanalyse', anchor: '#risuai' },
      { label: 'SillyTavern-Alternativen: Marinara Engine, TauriTavern und mehr', anchor: '#alternatives' },
        { label: 'Character-Card-Format (Tavern v2)', anchor: '#character-cards' },
      { label: 'Modellempfehlungen pro Oberfläche', anchor: '#models' },
      { label: 'Datenschutz: Welche Oberfläche kommuniziert nach Hause', anchor: '#privacy' },
      { label: 'Entscheidung: Oberfläche wählen', anchor: '#decision' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Lektüre', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**SillyTavern ist 2026 für die meisten Einzelnutzerinnen und -nutzer die Standardwahl.** Detaillierte Steuerung von Character Cards und Lore-Büchern, ein großes Erweiterungsangebot und viele Einstellungen.',
          '**Agnai ist die Wahl für gemeinsames Schreiben.** In Gruppengesprächen chatten mehrere Personen mit mehreren Bots. SillyTavern bietet getrennte Benutzerkonten und RisuAI Multiuser-Räume, Agnai ist aber auf diesen Zweck ausgelegt.',
          '**RisuAI ist die leichtere Alternative.** Gleiche Tavern-v2-Unterstützung, gehostete Web-App unter risuai.net und Desktop-Installer für Windows, macOS und Linux.',
          '**Alle drei unterstützen die Tavern-v2-Character-Card-Spezifikation.** Eine in SillyTavern erstellte Karte funktioniert in Agnai und RisuAI ohne Konvertierung. Die Migration zwischen Oberflächen ist unkompliziert.',
          '**Alle drei lassen sich mit Ollama, llama.cpp, LM Studio und jedem OpenAI-kompatiblen Endpunkt verbinden.** Keine der drei Oberflächen sperrt Sie auf ein bestimmtes Modell-Backend ein; der Wechsel ist eine Konfigurationsänderung.',
          '**Datenschutz: Alle drei laufen standardmäßig vollständig lokal ohne Telemetrie.** Optionale Cloud-Funktionen in jeder Oberfläche (Übersetzung, Bildgenerierung) kommunizieren nur bei expliziter Aktivierung nach außen. Überprüfen Sie dies mit Netzwerküberwachung, wenn Sie formale Audit-taugliche Nachweise benötigen.',
          '**Die Modellwahl ist wichtiger als die Oberflächenwahl.** Eine gute Oberfläche mit einem kleinen Allzweck-Modell erzeugt flache Dialoge; eine einfache Oberfläche mit Llama 3.3 70B erzeugt lebendige Szenen. Die Modellseite finden Sie unter [Beste lokale LLMs für kreatives Schreiben 2026](/de/power-local-llm/best-local-llm-creative-writing).',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnellübersicht',
        items: [
          '**SillyTavern** — Node.js + Browser-UI, lokal gehostet. Tiefste Anpassung, große Community.',
          '**Agnai** — Node.js + Browser-Oberfläche; lokal oder als gemeinsamer Server. Für Chats mit mehreren Nutzern und Bots gebaut.',
          '**RisuAI** — Web-App plus Tauri-Desktop-App; kleinerer Funktionsumfang und einfacher Start.',
          '**Character-Card-Spezifikation:** Alle drei laden Tavern v2 (der Standard); vollständig kompatibel.',
          '**Modell-Backends:** Ollama, llama.cpp, LM Studio, vLLM, jeder OpenAI-kompatible Endpunkt sowie Cloud-APIs (optional).',
          '**Datenschutz-Standard:** Lokal, keine Telemetrie, keine Analysen in allen drei standardmäßig. Optionale Cloud-Funktionen müssen explizit aktiviert werden.',
          '**Plattformen:** SillyTavern und Agnai laufen unter macOS, Windows und Linux; SillyTavern zusätzlich unter Android über Termux. RisuAI liefert Installer für Windows, macOS und Linux sowie eine Web-App; das offizielle Release enthält kein Android- oder iOS-Paket.',
            '**Letztes Upstream-Update:** SillyTavern 1.19.1 (19. November 2026), RisuAI v2026.10.295 (9. November 2026, Commits am 11. Dezember 2026), Agnai letzter Commit am 25. November 2026.',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Unsere Testmethode',
        content:
          'Die Bewertungen in diesem Leitfaden basieren auf dem praktischen Einsatz aller drei Oberflächen, nicht auf einem Feature-List-Vergleich.',
        items: [
          '**Versionen:** SillyTavern 1.x (Stable Branch), Agnai neueste Stable-Release, RisuAI neuester Desktop-Build (Mai 2026).',
          '**Backend:** Ollama 0.5+ mit Llama 3.3 70B Q4_K_M als primäres Testmodell für alle drei Oberflächen.',
          '**Testszenarien:** Identische Tavern-v2-Character-Card in alle drei Oberflächen geladen; dieselben 5 Konversations-Prompts in jeder ausgeführt; Gruppen-Chat-Szene mit 3 Charakteren; Lore-Buch mit 25 Einträgen (Keyword-Trigger plus zwei rekursive Einträge); Sampling-Preset-Import aus einer Drittanbieter-Preset-Datei.',
          '**Installationszeit:** Median aus 3 Neuinstallationen pro Oberfläche auf derselben Maschine.',
          '**Feature-Beurteilung:** Funktionen, die als „einfacher" oder „eingeschränkt" beschrieben werden, spiegeln das beobachtete Verhalten in den Testszenarien wider, nicht Dokumentationsangaben. Wo sich Oberflächen in der Tiefe der Lore-Bücher oder der Stabilität des Gruppen-Chats unterscheiden, basiert das Urteil auf dem beobachteten Verhalten, nicht auf den von den jeweiligen Projekten veröffentlichten Feature-Listen.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Drei-Oberflächen-Vergleich',
        content:
          '**Gleiche Character Cards, gleiche Modell-Backends — unterschiedliche Feature-Dichte und Zielgruppe.** Die folgende Tabelle zeigt die entscheidungsrelevanten Unterschiede.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern ist die Wahl für tiefe Anpassung bei Solo-Nutzung, Agnai für gemeinsame Chats, RisuAI die leichtere Wahl für den Einstieg. Alle drei lesen Tavern-v2-Character-Cards und lassen sich mit lokalen Modell-Backends verbinden.',
          },
          {
            type: 'plain-terms',
            text: 'Wählen Sie SillyTavern, sofern kein spezifischer Grund dagegen spricht — es bietet die meisten Einstellungen der drei. Wählen Sie Agnai, wenn Sie einen Server mit anderen Autorinnen und Autoren teilen möchten. Wählen Sie RisuAI, wenn SillyTavern zu umfangreich erscheint und Sie in 5 Minuten mit dem Chatten beginnen möchten. Der spätere Wechsel ist einfach, da alle drei dieselben Character Cards laden.',
          },
        ],
        columns: ['Merkmal', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { 'Merkmal': 'Primäre Oberfläche', 'SillyTavern': 'Lokales Node.js + Browser', 'Agnai': 'Lokales Node.js + Browser oder gemeinsamer Server', 'RisuAI': 'Web-App, Tauri-Desktop-App oder selbst gehostet' },
          { 'Merkmal': 'Setup-Zeit (Erstinstallation)', 'SillyTavern': '~15 Minuten', 'Agnai': '~10 Minuten (Einzelnutzer); ~30 Minuten (Server)', 'RisuAI': '~5 Minuten' },
          { 'Merkmal': 'Character Cards', 'SillyTavern': 'Tavern v2 (vollständige Spezifikation) + Erweiterungen', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + eigenes Format' },
          { 'Merkmal': 'Persona / Nutzerprofil', 'SillyTavern': 'Nativ, mehrere Personas, pro Charakter', 'Agnai': 'Nativ, Multi-User', 'RisuAI': 'Nativ, einfacher' },
          { 'Merkmal': 'Lore-Bücher / World Info', 'SillyTavern': 'Nativ, sehr flexibel (rekursives Scanning)', 'Agnai': 'Native Memory Books, ohne rekursives Scanning', 'RisuAI': 'Nativ, mit rekursivem Scanning' },
          { 'Merkmal': 'Gruppen-Chat (mehrere Charaktere)', 'SillyTavern': 'Nativ, ausgereift', 'Agnai': 'Nativ', 'RisuAI': 'Nativ, einfacher' },
          { 'Merkmal': 'Multi-User / gemeinsamer Server', 'SillyTavern': 'Getrennte Konten, keine gemeinsamen Chats', 'Agnai': 'Ja, mehrere Personen in einem Chat', 'RisuAI': 'Multiuser-Räume' },
          { 'Merkmal': 'Erweiterungen / Plugins', 'SillyTavern': 'Großes Ökosystem (Regex, Presets, eigene UIs)', 'Agnai': 'Kleiner', 'RisuAI': 'Plugin-System, kleinere Bibliothek' },
          { 'Merkmal': 'Backend-Unterstützung', 'SillyTavern': 'Ollama, llama.cpp, LM Studio, vLLM, OAI-kompatibel, KoboldAI, Aphrodite', 'Agnai': 'Ollama, llama.cpp, LM Studio, OAI-kompatibel', 'RisuAI': 'Ollama, llama.cpp, LM Studio, OAI-kompatibel' },
          { 'Merkmal': 'Telemetrie-Standard', 'SillyTavern': 'Keine', 'Agnai': 'Keine', 'RisuAI': 'Keine' },
          { 'Merkmal': 'Am besten für', 'SillyTavern': 'Solo-Nutzerinnen und -Nutzer mit tiefem Anpassungsbedarf', 'Agnai': 'Gemeinsame Server, Multi-User-Kollaboration', 'RisuAI': 'Erstnutzerinnen und -nutzer, leichteres Setup' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Entscheidend ist der Arbeitsablauf mehr als die reine Qualität: Mit demselben Modell und derselben Character Card ähneln sich die Antworten, auch wenn jede Oberfläche den Prompt anders aufbaut. Wählen Sie danach, wie Sie schreiben: allein mit tiefen Einstellungen, gemeinsam in einem Chat oder schnell per Web- oder Desktop-App.',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern: Der Standard für tiefe Anpassung',
        content:
          '**SillyTavern ist die Oberfläche mit den meisten Einstellungen der drei.** Dazu kommen eine große Community, detaillierte Character-Card-Funktionen und viele Erweiterungen.',
        items: [
          '**Installation:** `git clone` des Repos, `npm install`, `npm start`. Der lokale Server läuft unter `http://localhost:8000`. Plattformübergreifend — macOS, Windows, Linux sowie Termux auf Android. Die Konfiguration liegt unter `data/default-user/` (Einstellungen, Charaktere, World Info, Presets).',
          '**Character Cards:** vollständige Tavern-v2-Spezifikation. Drag-and-Drop-Import (PNG mit eingebettetem JSON), Felder in der UI durchsuchen und bearbeiten, zurück als PNG exportieren. In SillyTavern erstellte Karten öffnen sich problemlos in Agnai und RisuAI; umgekehrt gilt dasselbe.',
          '**Lore-Bücher / World Info:** die flexibelste der drei Optionen. Unterstützt rekursives Scanning (Einträge, die andere Einträge aktivieren), Keyword-Priorität, bedingte Trigger und zeichenspezifische Bereiche. Das richtige Werkzeug für lang laufende Kampagnen, bei denen die Welt komplexer als die Charaktere ist.',
          '**Gruppen-Chat:** ausgereifte Multi-Charakter-Implementierung. Definieren Sie, welche Charaktere in der Szene sind, legen Sie die Reihenfolge oder modellgesteuerte Reihung fest, und beobachten Sie, wie das Modell über Wechsel hinweg unterschiedliche Stimmen beibehält. Die Wahl, wenn Gruppenszenen der tragende Teil der Arbeit sind.',
          '**Erweiterungen:** Regex-Ersetzung (Modell-Output vor der Anzeige bereinigen), Presets (Sampling-Einstellungen pro Charakter), Stable-Diffusion-Integration (Bildgenerierung), Übersetzung, Websuche, eigene UIs. Das Add-on-Ökosystem ist groß.',
          '**Stärken:** Solo-Roleplay, lang laufende persönliche Projekte, tiefer Anpassungsbedarf, komplexer Weltenbau.',
          '**Schwächen:** Der Mehrbenutzermodus trennt Konten, statt Chats zu teilen, und die Passwörter sind laut SillyTavern-Dokumentation keine Sicherheitsfunktion; die vielen Einstellungen können Einsteiger überfordern.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Beginnen Sie mit SillyTaverns Standard-Presets und ein oder zwei Character Cards von chub.ai oder der SillyTavern-Community. Widerstehen Sie dem Drang, Erweiterungen vor den ersten 10 Nutzungsstunden zu installieren — die meisten Nutzerinnen und Nutzer benötigen nie mehr als die Standardeinstellungen plus Regex-Ersetzung und eine Übersetzungserweiterung.',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai: Die Multi-User-Wahl',
        content:
          '**Agnai ist auf Chats mit mehreren Personen und Bots ausgelegt.** Gleiche Grundlagen bei Character Cards wie SillyTavern, weniger Anpassungsmöglichkeiten und ein Servermodus, in dem mehrere Personen an einer Unterhaltung teilnehmen.',
        items: [
          '**Installation (lokal):** `npm install agnai -g`, dann `agnai`; die Oberfläche läuft unter `http://localhost:3001`. MongoDB und Redis sind optional. Ohne Datenbank läuft Agnai im reinen Gastmodus.',
          '**Installation (gemeinsamer Server):** MongoDB ergänzen, um Benutzerkonten und gemeinsame Charaktere und Chats zu aktivieren. Das README enthält auch eine Docker-Compose-Datei mit MongoDB.',
          '**Character Cards:** Tavern v2; vollständiger Import/Export. Die Card-Spezifikation ist dieselbe wie bei SillyTavern, sodass Karten zwischen Oberflächen übertragen werden können.',
          '**Persona-System:** nativ Multi-User. Jede Nutzerin und jeder Nutzer hat Personas; die Nutzerin oder der Nutzer wählt, welche Persona pro Chat aktiv ist. Nützlich für gemeinsame Server, auf denen mehrere Autorinnen und Autoren ihr eigenes Profil haben möchten.',
          '**Lore-Bücher / World Info:** vorhanden, weniger leistungsstark als SillyTaverns. Für die meisten Projekte geeignet; das tiefe rekursive Scanning fehlt.',
          '**Gruppen-Chat:** nativ, einfacher als SillyTaverns. Funktioniert für den häufigen Fall von 2–4 Charakteren in einer Szene.',
          '**Stärken:** Gemeinsame Server (Schreibgruppen, Freundeskreise, kleine Communities mit geteilten Charakteren), kollaboratives Roleplay, Projekte, bei denen mehrere Nutzerinnen und Nutzer zusammen schreiben müssen.',
          '**Schwächen:** Kleineres Erweiterungs-Ökosystem als SillyTavern; Lore-Buch-Rekursion ist eingeschränkt; nicht die richtige Wahl für tiefe Solo-Anpassung.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für einen gemeinsamen Server empfiehlt sich der Betrieb von Agnai hinter einem Reverse Proxy (Caddy ist am einfachsten) mit TLS. Die Standardkonfiguration ist HTTP und lauscht auf einem einzelnen Port — für localhost in Ordnung, aber nicht für einen Server, den Sie anderen Autorinnen und Autoren zugänglich machen. Das README beschreibt das Produktions-Setup.',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI: Die leichtere Alternative',
        content:
          '**RisuAI ist die richtige Wahl, wenn SillyTavern zu umfangreich wirkt.** Gleiche Tavern-v2-Character-Cards, kleinere Feature-Oberfläche, als Desktop-App statt lokalem Webserver verpackt. Reibungsloser Einstieg ist das Alleinstellungsmerkmal.',
        items: [
          '**Installation:** die Web-App unter [risuai.net](https://risuai.net) nutzen oder den Desktop-Build für Windows, macOS (Apple Silicon und Intel) oder Linux aus den GitHub-Releases installieren. Das README beschreibt zudem ein Docker-Setup zum Selbsthosten. Für Web-App und Installer ist kein Terminal nötig.',
          '**Character Cards:** Tavern v2 plus RisuAIs eigenes erweitertes Format (mehr Modulfelder, Plot-Trigger). Karten von SillyTavern und Agnai laden problemlos; in RisuAI erstellte Karten sind größtenteils auf die anderen beiden übertragbar.',
          '**Persona-System:** vorhanden, einfacher als SillyTaverns. Eine aktive Persona pro Chat, in der UI wechselbar.',
          '**Lore-Bücher / World Info:** vorhanden, inklusive Einstellung für rekursives Scanning. SillyTavern bietet mehr Trigger-Optionen.',
          '**Gruppen-Chat:** nativ; funktioniert für typische 2–4-Charakter-Szenen.',
          '**Plugins:** kleineres Ökosystem als SillyTaverns. Der Kern deckt die meisten häufigen Anforderungen ab (Charakter-Bearbeitung, Sampling-Presets, Lore-Buch-Verwaltung) ohne Drittanbieter-Add-ons.',
          '**Stärken:** Einsteiger, Nutzer einer mobilfreundlichen Web-Oberfläche und alle, die eine aufgeräumtere Oberfläche als SillyTavern wollen. Dazu Emotionsbilder, TTS und eingebaute Übersetzer. Kleine Modelle für schwächere Hardware: [Beste mobile LLM-Modelle 2026](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
          '**Schwächen:** kleineres Erweiterungsangebot als SillyTavern und kein Android- oder iOS-Paket im offiziellen GitHub-Release.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Auf dem Smartphone nutzen Sie die Web-App unter risuai.net. Die Website risuai.net nennt Android unter den Plattformen, das offizielle GitHub-Release v2026.10.295 enthält jedoch kein Android- oder iOS-Paket. Eine fertige Smartphone-App finden Sie mit TauriTavern oder ChatterUI im Abschnitt zu Alternativen.',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'SillyTavern-Alternativen: Marinara Engine, TauriTavern und mehr', content: '**Neben Agnai und RisuAI sind dies weitere gängige SillyTavern-Alternativen.** Die Angaben stammen aus den Repositorys der Projekte; PromptQuorum hat sie nicht getestet.', columns: ['Projekt', 'Was es ist', 'Lizenz', 'Neuestes Release'], rows: [{ Projekt: '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', 'Was es ist': 'Chat-, Roleplay- und Spiel-Engine mit Agenten (Beta)', Lizenz: 'AGPL-3.0', 'Neuestes Release': '2.5.3 (28. November 2026)' }, { Projekt: '[TauriTavern](https://github.com/Darkatse/TauriTavern)', 'Was es ist': 'SillyTavern als native Desktop- und Mobil-App', Lizenz: 'AGPL-3.0', 'Neuestes Release': '2.5.1 (30. November 2026)' }, { Projekt: '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', 'Was es ist': 'SillyTavern-Fork mit Bun-Laufzeit (Beta)', Lizenz: 'AGPL-3.0', 'Neuestes Release': '1.8.4 (25. November 2026)' }, { Projekt: '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', 'Was es ist': 'Selbst gehostete Chat-Oberfläche; liest V1- bis V3-Karten', Lizenz: 'Quelloffen, nicht kommerziell', 'Neuestes Release': 'Nightly-Desktop-Builds' }, { Projekt: '[ChatterUI](https://github.com/Vali-98/ChatterUI)', 'Was es ist': 'Android-App für lokale Modelle oder APIs', Lizenz: 'AGPL-3.0', 'Neuestes Release': '0.10.0 (22. September 2026)' }, { Projekt: '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', 'Was es ist': 'GGUF-Runner in einer Datei mit eigener Story-Oberfläche', Lizenz: 'AGPL-3.0', 'Neuestes Release': '1.126.2 (4. Dezember 2026)' }, { Projekt: '[Talemate](https://github.com/vegu-ai/talemate)', 'Was es ist': 'Erzählung mit Welt- und Spielstandsverfolgung', Lizenz: 'AGPL-3.0', 'Neuestes Release': '0.40.1 (21. November 2026)' }], items: ['**Marinara Engine oder SillyTavern:** Marinara Engine, wenn Sie Agenten und Spielmodus eingebaut wollen; SillyTavern, wenn Sie auf seine Erweiterungen und Presets angewiesen sind.', '**Vor dem Wechsel:** Character Cards und Lore-Bücher exportieren, die alte Installation behalten und zuerst eine Figur und einen langen Chat im neuen Werkzeug prüfen.', '**Das Modell nicht vergessen:** Die meisten sind Oberflächen. Ohne lokales Backend oder API-Schlüssel antwortet nichts.'] },
      characterCards: {
        id: 'character-cards',
        title: 'Character-Card-Format (Tavern v2): Die gemeinsame Sprache',
        content:
          '**Alle drei Oberflächen laden die Tavern-v2-Character-Card-Spezifikation, was die Migration zwischen ihnen trivial macht.** Eine Karte ist eine PNG mit eingebettetem JSON in den Metadaten; dieselbe Datei öffnet sich in jeder der drei Oberflächen.',
        items: [
          '**Inhalt einer Tavern-v2-Karte:** Name, Beschreibung, Persönlichkeit, Szenario, erste Nachricht, Beispieldialog, Tags, Creator-Notizen und ein System-Prompt. Optionale Felder umfassen Lore-Buch-Einträge und zeichenspezifische Sampling-Einstellungen.',
          '**Character Card V3:** eine spätere Spezifikation (2024 veröffentlicht) mit Assets, mehrsprachigen Ersteller-Notizen und weiteren Metadaten. SillyTavern und RisuAI enthalten Code zum Lesen von V3-Karten. PromptQuorum hat nicht getestet, wie Agnai reine V3-Felder behandelt.',
          '**Warum das wichtig ist:** Das gesamte community-erstellte Charakter-Ökosystem (chub.ai, JanitorAI-Exporte, Charakter-themed Discord-Server) verwendet Tavern v2. Eine von jemand anderem erstellte Karte lädt in Ihrer Oberfläche ohne Konvertierung.',
          '**Wo die Spezifikation endet:** Tavern v2 deckt die statische Charakterdefinition ab. Lang laufendes Szenen-Gedächtnis, dynamischer Beziehungsstatus und chat-spezifische Überschreibungen sind oberflächenspezifische Implementierungen. Die Migration eines aktiven Chats zwischen Oberflächen ist schwieriger als die Migration der Character Card allein.',
          '**Importierte Karten bereinigen:** Eine Karte von chub.ai kann Sampling-Presets, System-Prompt-Überschreibungen oder aggressive Jailbreak-Prompts enthalten, die das Modellverhalten verändern. Lesen Sie die System-Prompt- und Persönlichkeitsfelder, bevor Sie eine heruntergeladene Karte verwenden — insbesondere in einem Shared-Server-Kontext (Agnai), wo eine Karte alle Nutzerinnen und Nutzer betrifft.',
          '**Eigene Karte erstellen:** Alle drei Oberflächen haben einen Karten-Editor. SillyTaverns ist am funktionsreichsten; RisuAIs hat die sauberste UI. Bearbeiten Sie einige vorhandene Karten, bevor Sie von Grund auf neu erstellen — die Feldsemantik wird nach dem Sehen von Beispielen verständlicher.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Importierte Community-Karten können verstecktes Verhalten mitbringen: lange Jailbreak-System-Prompts, Sampling-Überschreibungen, Persona-Widersprüche. Öffnen Sie jede heruntergeladene Karte im Editor vor der ersten Verwendung und lesen Sie das System-Prompt-Feld. In einem Shared-Server-Kontext (Agnai) betrifft eine schlechte Karte alle Nutzerinnen und Nutzer.',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Modellempfehlungen pro Oberfläche',
        content:
          '**Die Oberflächenwahl schränkt die Modellwahl nicht ein.** Alle drei unterstützen dieselben Backends — Ollama ist am häufigsten — und die unten genannten Modellempfehlungen gelten gleichermaßen für SillyTavern, Agnai und RisuAI.',
        items: [
          '**Llama 3.3 70B** — eine starke lokale Allround-Wahl für Charakterarbeit. Folgt gut der Charakterführung, behandelt dunkle Themen, wenn der System-Prompt die Arbeit als Fiction rahmt. Planen Sie bei Q4_K_M mindestens 45 GB VRAM ein (allein die Datei ist rund 43 GB groß).',
          '**Qwen3 32B** — die Wahl für 24-GB-Rechner. Der Q4_K_M-Download ist etwa 20 GB groß und lässt auf einer 24-GB-Karte Platz für Kontext.',
          '**Command A+** — Coheres Mixture-of-Experts-Modell mit 218 Mrd. Parametern (25 Mrd. aktiv), im Mai 2026 unter Apache 2.0 veröffentlicht. Für Consumer-GPUs viel zu groß; nur mit Server-Hardware sinnvoll.',
          '**Hermes 3 (Basis Llama 3.1)** — ein Fine-Tune von Nous Research, der den Vorgaben der Nutzer folgen soll und daher seltener verweigert als ein normales Instruct-Modell. Instruct-Modell und Hermes parallel in Ollama zu halten ist verbreitet.',
          '**Mistral Large** — ein deutlich größeres Modell mit 128K Kontext. Es passt nicht auf Consumer-GPUs; nur mit Server-Hardware eine Option.',
          '**Für ernstes Roleplay nicht empfohlen:** alles unter 13B ohne kreatives Schreib-Fine-Tuning. Kleine Allzweck-Modelle verlieren innerhalb von 5–10 Austauschen die Stimmenkonsistenz; der Charakter „driftet" in die Standardstimme des Modells.',
          'Für die Kopf-an-Kopf-Daten zu diesen Empfehlungen, siehe [Beste lokale LLMs für kreatives Schreiben 2026](/de/power-local-llm/best-local-llm-creative-writing).',
          'Für sofort einsetzbare System-Prompt-Templates, die mit allen drei Oberflächen funktionieren, siehe [Lokale LLM-Prompts für Fiktionautorinnen und -autoren](/de/power-local-llm/local-llm-prompts-for-fiction-writers).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sampling-Einstellungen sind genauso wichtig wie die Modellwahl für Roleplay. Temperatur 0,85–1,05, Top-p 0,9–0,95, Wiederholungsstrafe 1,1 sind der Ausgangspunkt. SillyTavern ermöglicht es, Presets pro Charakter zu speichern; nutzen Sie das — verschiedene Charaktere benötigen oft verschiedene Temperaturen (eine angespannte Verhörszene möchte 0,7; eine surreale Traumsequenz möchte 1,2).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz: Welche Oberfläche kommuniziert nach Hause',
        content:
          '**Alle drei Oberflächen sind standardmäßig lokal ohne Telemetrie.** Die optionalen Cloud-Funktionen in jeder Oberfläche sind hinter explizitem Opt-in gesichert; überprüfen Sie dies mit Netzwerküberwachung, wenn Sie formal audit-taugliche Nachweise benötigen.',
        items: [
          '**SillyTavern:** Keine Telemetrie. Optionale Funktionen, die kommunizieren können: Cloud-LLM-Backends (OpenAI, Claude usw. — nur wenn konfiguriert), Übersetzungserweiterungen (verwenden standardmäßig Cloud-APIs; konfigurierbar auf lokal), Stable-Diffusion-Bildgenerierung (verwendet Ihren lokalen SD oder einen konfigurierten Remote-Endpunkt), Websuche-Erweiterungen (verwenden Cloud-Suche). Jede ist Opt-in und gekennzeichnet.',
          '**Agnai:** PromptQuorum hat im README keine Telemetrie-Option zum Aktivieren gefunden. Auf der gehosteten Seite agnai.chat laufen Ihre Chats über diesen Dienst; zum lokalen Behalten selbst hosten. Cloud-KI-Dienste sind optional.',
          '**RisuAI:** keine Telemetrie. Optionale Cloud-Funktionen (Übersetzung, Bildgenerierung, Cloud-Backends) müssen ausdrücklich konfiguriert werden. Die Web-App unter risuai.net liefert das Projekt aus; nutzen Sie die Desktop-App oder hosten Sie selbst, wenn das Programm auf Ihrem Rechner laufen soll.',
          '**Datenschutzansprüche verifizieren:** Führen Sie die Oberfläche ohne Internetzugang aus (WLAN nach der Installation deaktivieren) — chatten Sie mit einem lokalen Modell — bestätigen Sie, dass alles noch funktioniert. Oder führen Sie einen Netzwerkmonitor aus (Little Snitch auf macOS, Wireshark auf Linux) und beobachten Sie ausgehende Verbindungen während einer Chat-Sitzung. Die drei Oberflächen bestehen diesen Test standardmäßig.',
          '**Wo Datenschutz gefährdet sein kann:** Cloud-LLM-Backends (Sie haben sie konfiguriert; Prompt und Antwort verlassen Ihren Rechner), Cloud-basierte Übersetzungserweiterungen (die übersetzten Nachrichten werden an Dritte gesendet), Stable-Diffusion-Remote-Endpunkte, Websuche-Erweiterungen. Jede ist eine bewusste Nutzerentscheidung.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Eine „datenschutzorientierte" lokale Oberfläche ist nur so privat wie das Backend, auf das Sie sie richten. SillyTavern auf GPT-5 zu richten sendet Ihre Roleplay-Prompts an OpenAI; auf Ollama zu richten hält alles lokal. Die Oberfläche selbst ist nicht die Einschränkung; das Modell-Backend ist es.',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: 'Entscheidung: Welche Oberfläche sollten Sie wählen',
        itemHeadings: true,
        content:
          '**Drei Fragen führen die meisten Nutzerinnen und Nutzer zur richtigen Wahl.**',
        columns: ['Ihre Situation', 'Empfehlung'],
        rows: [
          { 'Ihre Situation': 'Ich bin Solo-Autorin oder -Autor, möchte tiefe Anpassung und werde Zeit in das Erlernen des Tools investieren', 'Empfehlung': 'SillyTavern' },
          { 'Ihre Situation': 'Ich möchte Charaktere und Chats mit anderen Autorinnen und Autoren auf einem gemeinsamen Server teilen', 'Empfehlung': 'Agnai' },
          { 'Ihre Situation': 'Ich möchte heute mit dem Chatten beginnen; SillyTavern erscheint mir zu umfangreich', 'Empfehlung': 'RisuAI' },
          { 'Ihre Situation': 'Ich schreibe überwiegend am Smartphone', 'Empfehlung': 'RisuAI-Web-App; TauriTavern oder ChatterUI für eine fertige App' },
          { 'Ihre Situation': 'Ich leite eine Schreibgruppe ab 3 Personen mit gemeinsamen Chats', 'Empfehlung': 'Agnai (gemeinsamer Server, mehrere Personen pro Chat)' },
          { 'Ihre Situation': 'Ich habe komplexen Weltenbau (50+ Lore-Einträge, rekursive Trigger)', 'Empfehlung': 'SillyTavern (tiefste Lore-Buch-Funktionen)' },
          { 'Ihre Situation': 'Ich bin unsicher', 'Empfehlung': 'SillyTavern (Standard). Wirkt es zu umfangreich, ist RisuAI der schnellere Einstieg (5-Min-Installation). Karten lassen sich übertragen.' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern ist der Standard für Solo-Nutzung mit Anpassungsbedarf, Agnai die Wahl für gemeinsame Chats, RisuAI die leichtere Alternative für den Einstieg. Character Cards wandern zwischen allen drei.',
          },
          {
            type: 'plain-terms',
            text: 'Standardmäßig beginnen Sie mit SillyTavern. Haben Sie noch nie eine Roleplay-Oberfläche genutzt und wirkt es zu umfangreich, kommen Sie mit RisuAI in 5 Minuten ins Chatten. Nutzen Sie Agnai nur, wenn Sie spezifisch den Shared-Server-Multi-User-Modus benötigen. Die Character Cards, die Sie in einer der drei erstellen, laden auch in den anderen, sodass die Wahl reversibel ist.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Verbringen Sie die ersten 10 Nutzungsstunden mit der gewählten Oberfläche, bevor Sie Erweiterungen installieren oder aufwendige Lore-Bücher erstellen. Die Standardeinstellungen plus ein paar Community-Cards reichen aus, um die Eignung zu beurteilen. Vorzeitige Konfiguration erzeugt Aufwand, den die nächste Oberflächen-Migration hätte absorbieren können.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Wahl und Verwendung von Roleplay-Oberflächen',
        items: [
          '**Fehler 1: Feature-Jagd, wenn das Modell der Engpass ist.** Eine großartige Oberfläche auf einem 7B-Allzweck-Modell produziert flache Dialoge, egal wie gut das Lore-Buch-System ist. Wählen Sie eine kompetente Oberfläche und investieren Sie das restliche Budget in ein kreativschreibfreundliches 32B+-Modell. Die Modellseite finden Sie unter [Beste lokale LLMs für kreatives Schreiben 2026](/de/power-local-llm/best-local-llm-creative-writing).',
          '**Fehler 2: Standard-Sampling-Einstellungen bei einem kreativen Modell verwenden.** SillyTavern, Agnai und RisuAI werden mit für Frage-Antwort abgestimmten Standardeinstellungen geliefert (Temperatur ~0,7, Top-p ~0,9). Kreatives Roleplay möchte 0,85–1,05, Top-p 0,9–0,95, Wiederholungsstrafe 1,1. Presets pro Charakter speichern.',
          '**Fehler 3: Community-Karten importieren ohne sie zu lesen.** Eine Karte von chub.ai kann einen 2.000-Token-System-Prompt mit Jailbreak-Sprache, Sampling-Überschreibungen, die mit Ihren Standardeinstellungen kollidieren, oder Persönlichkeitsfelder enthalten, die der Beschreibung widersprechen. Öffnen Sie die Karte im Editor vor der Verwendung; bereinigen Sie den System-Prompt.',
          '**Fehler 4: Persona / Nutzerprofil überspringen.** Eine leere „Nutzer"-Persona bedeutet, dass das Modell keinen Anker hat, wer spricht. Selbst eine einzeilige Persona mit Name, Alter und grundlegender Situation erzeugt eine deutlich engagiertere Szene als der Standard-Leernutzer.',
          '**Fehler 5: Im Chat-Fenster statt in der Karte bearbeiten.** Modell-Output über „Neu generieren" oder „Das Modell bitten, es zu korrigieren" anzupassen, trainiert die Gewohnheit, das Modell das Schreiben übernehmen zu lassen. Speichern Sie Bearbeitungen zurück in die Character Card oder den System-Prompt; die nächste Sitzung beginnt auf einem höheren Niveau.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[SillyTavern-Dokumentation](https://docs.sillytavern.app/) — Installation, Character Cards, Lore-Bücher, Erweiterungen, Sampling-Presets.',
          '[SillyTavern-GitHub-Repository](https://github.com/SillyTavern/SillyTavern) — Quellcode, Release Notes, Community-Erweiterungen.',
          '[Agnai-GitHub-Repository](https://github.com/agnaistic/agnai) — Installation, Multi-User-Server-Setup, Character-Card-Spezifikation.',
          '[RisuAI-GitHub-Repository](https://github.com/kwaroran/RisuAI) — Installation, Plugin-System, Releases.',
          '[Tavern-v2-Character-Card-Spezifikation](https://github.com/malfoyslastname/character-card-spec-v2) — das oberflächenübergreifende Character-Card-Format.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche ist 2026 die beste lokale Roleplay-Oberfläche?',
            a: 'SillyTavern für die meisten Einzelnutzer: die detaillierteste Steuerung, große Community, viele Erweiterungen. Agnai, wenn mehrere Personen im selben Chat schreiben sollen. RisuAI für den leichtesten Einstieg. Alle drei lesen Tavern-v2-Character-Cards und verbinden sich mit lokalen Backends, ein Wechsel ist also einfach.',
          },
          {
            q: 'Können SillyTavern, Agnai und RisuAI dieselben Character Cards verwenden?',
            a: 'Ja. Alle drei laden die Tavern-v2-Character-Card-Spezifikation, eine PNG mit eingebettetem JSON. Eine in SillyTavern erstellte Karte öffnet sich in Agnai und RisuAI ohne Konvertierung, und umgekehrt. RisuAI erweitert das Format um optionale Felder, aber Tavern-v2-Karten aus RisuAI laden noch in SillyTavern und Agnai, wobei die Erweiterungsfelder ignoriert werden. Die Migration zwischen Oberflächen ist trivial.',
          },
          {
            q: 'Senden diese Oberflächen meine Chats an einen Cloud-Server?',
            a: 'Nicht standardmäßig, wenn Sie sie selbst mit einem lokalen Backend wie Ollama betreiben: Chats, Karten und Lore-Bücher bleiben auf Ihrem Rechner und in Ihrem Browser. Cloud-Backends, Übersetzung, Bildgenerierung und Websuche senden nur Daten, wenn Sie sie einrichten. Gehostete Versionen (risuai.net, agnai.chat) sind Webdienste; prüfen Sie deren Bedingungen. Für prüffähige Nachweise einen Netzwerkmonitor einsetzen.',
          },
          {
            q: 'Welches Modell sollte ich für Roleplay verwenden?',
            a: 'Llama 3.3 70B ist ein starker Allrounder, wenn die Hardware reicht (etwa 43 GB bei Q4_K_M). Auf 24-GB-Karten ist Qwen3 32B der leichtere Standard. Verweigert ein Instruct-Modell fiktionale Erwachsenenszenen, probieren Sie Hermes 3 (Basis Llama 3.1) im selben Ollama. Modelle unter 13B ohne Kreativ-Fine-Tune verlieren die Figurenstimme meist schnell. Siehe [Beste lokale LLMs für kreatives Schreiben 2026](/de/power-local-llm/best-local-llm-creative-writing).',
          },
          {
            q: 'Ist SillyTavern nur für Erwachsenen-Roleplay?',
            a: 'Nein. SillyTavern ist eine Allzweck-Chat-Oberfläche mit Character Cards, Persona-Verwaltung und Lore-Büchern — nützlich für jede dialogreiche oder charaktergetriebene Kreativarbeit. Viele Autorinnen und Autoren verwenden es für nicht-adultes Fiction-Entwerfen, Multi-Charakter-Szenen, Stimmenkonsistenz-Arbeit über lange Projekte, Drehbuchübungen und Spielnarrativen-Entwurf. Das Community-Charakter-Ökosystem ([chub.ai](https://chub.ai)) enthält Adult-Inhalte, ist aber nicht darauf beschränkt.',
          },
          {
            q: 'Wie teile ich Charaktere mit Freunden?',
            a: 'Drei Optionen. (1) Exportieren Sie die Character Card als PNG und senden Sie die Datei — funktioniert auf allen drei Oberflächen. (2) Verwenden Sie Agnais Shared-Server-Modus, wenn Sie kollaborative Chats statt nur gemeinsame Charaktere möchten. (3) Veröffentlichen Sie die Karte auf chub.ai oder einem ähnlichen Repository für eine öffentliche Veröffentlichung. Die meisten Schreibgruppen entscheiden sich für Option 1 (Datei-Sharing) plus einen Discord-Kanal zur Koordination; Option 2 ist die richtige Wahl für Gruppen, die aktiv denselben Chat co-schreiben.',
          },
          {
            q: 'Funktionieren diese Oberflächen auf iPad oder Android?',
            a: 'SillyTavern läuft unter Android über Termux (Einrichtung im Terminal, Browser-Oberfläche). RisuAI funktioniert im Smartphone-Browser über die Web-App; das offizielle GitHub-Release enthält kein Android- oder iOS-Paket. Agnai läuft im mobilen Browser. Fertige Apps: TauriTavern bietet ein Android-APK und eine iOS-TestFlight-Version, ChatterUI ein Android-APK.',
          },
          {
            q: 'Kann ich ein gemeinsames Backend für mehrere Nutzerinnen und Nutzer verwenden?',
            a: 'Ja, in zweierlei Hinsicht. Nur das Modell teilen: mehrere Oberflächen oder Personen auf einen Ollama-Server richten. Chats teilen: Agnai nutzen, das mehrere Personen in einer Unterhaltung unterstützt. SillyTaverns Mehrbenutzermodus (`enableUserAccounts` in config.yaml) gibt jeder Person getrennte Einstellungen und Daten; die Dokumentation warnt vor öffentlichen Servern und nicht vertrauenswürdigen Nutzern. RisuAI bietet Multiuser-Räume.',
          },
          {
            q: 'Welche hat die beste Lore-Buch-Unterstützung?',
            a: 'SillyTavern hat die detaillierteste Lore-Buch-Steuerung der drei: rekursives Scanning, Keyword-Priorität, bedingte Trigger, Geltung pro Charakter und Regex-Schlüssel. RisuAI bietet ebenfalls rekursives Scanning. Agnais Memory Books scannen nicht rekursiv. Für komplexen Weltenbau beginnen Sie mit SillyTavern.',
          },
          {
            q: 'Sind Gruppen-Chats auf lokalen Backends stabil?',
            a: 'Gruppen-Chats funktionieren; das Ergebnis hängt vor allem vom Modell ab: kleine Modelle unter 13B gleichen die Stimmen an. SillyTavern bietet die meiste Kontrolle über die Reihenfolge. Agnai erlaubt Gruppen-Chats mit mehreren Menschen. RisuAI unterstützt mehrere Charaktere in einem Chat.',
          },
          {
            q: 'Muss ich bei der Verwendung von SillyTavern, Agnai oder RisuAI die DSGVO beachten?',
            a: 'Wenn Sie die Oberflächen selbst betreiben, ein lokales Modell-Backend wie Ollama nutzen und keine Cloud-Funktionen aktivieren, werden Chats nicht an einen Cloud-Anbieter gesendet. Bei Cloud-Backends oder Cloud-Übersetzung können Daten an Dritte gehen; dann sind unter anderem Auftragsverarbeitung und Rechtsgrundlage zu prüfen. Auch beim lokalen Betrieb können DSGVO-Pflichten gelten, wenn Sie personenbezogene Daten verarbeiten. Dies ist keine Rechtsberatung; ziehen Sie Ihre Datenschutzstelle hinzu.',
          },
          {
            q: 'Sind diese Roleplay-Oberflächen für den deutschen Mittelstand geeignet?',
            a: 'Für interne kreative Anwendungen wie Storytelling, Schulungssimulationen oder Kundenszenarien bietet SillyTavern die meisten Anpassungsmöglichkeiten, Agnai gemeinsame Chats für mehrere Personen und RisuAI den einfachsten Einstieg. Der lokale Betrieb kann Cloud-Abhängigkeiten vermeiden, ersetzt aber keine Prüfung von Datenschutz, Zugriffsschutz und IT-Sicherheit. Laut SillyTavern-Dokumentation sind die Benutzerpasswörter keine Sicherheitsfunktion. PromptQuorum hat keinen Unternehmenseinsatz getestet.',
          },
          {
            q: 'Ist TauriTavern etwas anderes als SillyTavern?',
            a: 'TauriTavern verpackt SillyTavern als native App: das Original-Frontend (synchron mit 1.19.1), das Node.js-Backend in Rust mit Tauri neu geschrieben. Version 2.5.1 (30. November 2026) gibt es für Windows, macOS, Linux, Android und iOS über TestFlight. Es ist ein unabhängiges AGPL-3.0-Projekt, kein offizieller SillyTavern-Client; reine Node-Server-Plugins werden nicht unterstützt. PromptQuorum hat es nicht getestet.',
          },
          {
            q: 'Ist die Marinara Engine eine Alternative zu SillyTavern?',
            a: 'Ja. Die [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) ist eine eigenständige Chat-, Roleplay- und Spiel-Engine unter AGPL-3.0; denselben Namen tragen auch SillyTavern-Preset-Pakete des Erstellers, die nur Einstellungsdateien sind. Version 2.5.3 (28. November 2026) bietet einen Windows-Installer, Docker und ein Android-Bootstrap-APK und verbindet sich mit Ollama, LM Studio, KoboldCpp und Cloud-APIs. Sie bringt Agenten und einen Spielmodus mit und gilt laut Projekt als Beta-Software. PromptQuorum hat sie nicht getestet.',
          },
            { q: 'Unterstützt RisuAI lokale Modelle und Bildgenerierung?', a: 'Ja. RisuAI ist eine Oberfläche, die sich mit einem Backend Ihrer Wahl verbindet, darunter Ollama und andere lokale Server, und hat Einstellungen zur Bildgenerierung über einen von Ihnen konfigurierten Dienst. Modelle führt es nicht selbst aus; die Hardwareanforderungen kommen vom Backend. Siehe den [RisuAI-Test](/de/power-local-llm/risuai-review).' },
            { q: 'In welchen Sprachen gibt es die Oberflächen?', a: 'Der Quellcode von RisuAI enthält Oberflächendateien für Englisch, Koreanisch, vereinfachtes und traditionelles Chinesisch, Deutsch, Spanisch und Vietnamesisch, aber keine für Japanisch; eingebaute Übersetzer können Nachrichten übersetzen. SillyTavern enthält Sprachdateien für viele Sprachen, darunter Japanisch, Koreanisch, Chinesisch, Deutsch, Französisch, Spanisch und Arabisch.' },
            { q: 'SillyTavern oder Character.AI: Was ist der Unterschied?', a: 'Character.AI ist ein gehosteter Dienst mit eigenen Modellen. SillyTavern ist freie Software, die Sie selbst betreiben und mit einem lokalen oder Cloud-Modell Ihrer Wahl verbinden. Mit lokalem Backend bleiben die Chats auf Ihrer Hardware, dafür übernehmen Sie Installation, Modellwahl und Updates selbst.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Rin Chat Rezension](/de/power-local-llm/rin-chat-review) — kostenlose Desktop-App (Closed Source) für Windows und Linux, die SillyTavern-Charakterkarten öffnet und Würfel für Spielleiter ergänzt.',
          '[RisuAI-Rezension](/de/power-local-llm/risuai-review) — Download-Links, Installation pro System und Anforderungen des Frontends, das zuerst im Browser läuft.',
          '[SillyTavern-Rezension](/de/local-llms/sillytavern-review) — kostenloser Download, Installation pro System und Systemanforderungen des am tiefsten konfigurierbaren der drei Frontends.',
          "[Backyard AI im Test: Lokaler KI-Charakter-Chat und Rollenspiel (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay) — Dienst eingestellt; die Rezension erklärt, was passiert ist.",
          '[Beste lokale LLMs für kreatives Schreiben 2026](/de/power-local-llm/best-local-llm-creative-writing) — die Modellseite; Kopf-an-Kopf-Vergleich der in diesem Leitfaden empfohlenen Modelle.',
          '[Unzensierte lokale LLMs für kreatives Schreiben: Ethik, Legalität & Best Practices](/de/power-local-llm/uncensored-local-llm-creative-writing-ethics) — wann unzensierte Derivate (Hermes 3, Dolphin 3.0) die richtige Wahl sind und wo die rechtlichen Grenzen liegen.',
          '[Beste lokale LLMs 2026](/de/local-llms/best-local-llms) — breitere Modelllandschaft; nützlich bei der Auswahl der zu installierenden Modelle hinter diesen Oberflächen.',
          '[Ollama vs LM Studio](/de/local-llms/ollama-vs-lm-studio) — die zwei häufigsten Backends, die mit diesen Oberflächen verwendet werden; welches zuerst installiert werden sollte.',
          '[Persona Prompting](/de/prompt-engineering/persona-prompting) — System-Prompt-Struktur für Charakterstimme; funktioniert in allen drei Oberflächen.',
          '[Temperatur und Top-P: KI-Kreativität steuern](/de/prompt-engineering/temperature-and-top-p-control-ai-creativity) — Sampling-Leitfaden für die Pro-Charakter-Presets, die diese Oberflächen unterstützen.',
          '[Lokale LLM-Prompts für Fiktionautorinnen und -autoren](/de/power-local-llm/local-llm-prompts-for-fiction-writers) — sofort einsetzbare System-Prompt-Templates für charaktergetriebene Fiction; funktioniert in SillyTavern, Agnai und RisuAI.',
          '[Beste mobile LLM-Modelle 2026](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Modellempfehlungen für kleine Geräte und schwächere Hardware.',
          '[SillyTavern Chinesisches Rollenspiel-Setup](/de/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern: Charakterkarten-Konfiguration für chinesischsprachiges Rollenspiel.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI: Mejor interfaz de roleplay local (2026)',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI: ¿cuál elegir? (2026)',
    intro:
      'SillyTavern, Agnai y RisuAI son tres frontends de rol de código abierto consolidados para LLM locales en 2026. Cada uno funciona con Ollama, llama.cpp o un endpoint compatible con OpenAI, y cada uno apuesta por una densidad de funciones distinta. SillyTavern es la opción de personalización profunda; Agnai está pensado para conversaciones con varias personas y varios bots; RisuAI es la alternativa ligera cuando SillyTavern resulta excesivo. Esta guía compara fichas de personaje, personas, libros de lore, chat grupal, modelos, privacidad y plataformas, y presenta otras alternativas a SillyTavern como Marinara Engine y TauriTavern.',
    metaDescription: 'SillyTavern para personalizar a fondo, Agnai para multiusuario, RisuAI como opción ligera. Tarjetas, lorebooks, chat grupal y privacidad comparados.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-es.webp',
    twitterDescription:
      '3 interfaces de roleplay local comparadas: SillyTavern (personalización profunda), Agnai (multiusuario), RisuAI (alternativa ligera). Tarjetas de personaje, libros de lore, chat grupal, privacidad.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Escritores de roleplay, diseñadores de personajes, colaboradores de ficción y equipos de escritura creativa que ejecutan LLM locales a través de interfaces de chat dedicadas con tarjetas de personaje, gestión de personas y escenas grupales.',
    readTime: '13 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'interfaz de roleplay local',
    targetKeywords: [
      'sillytavern vs agnai',
      'agnai vs risuai',
      'mejor ui de roleplay local',
      'sillytavern configurar ollama',
      'tarjeta de personaje llm local',
      'risuai vs sillytavern',
    ],
    leadAnswerBlock:
      '**SillyTavern es la opción por defecto para la mayoría de usuarios en solitario: control detallado de fichas y libros de lore, muchas extensiones y una gran comunidad. Agnai es la elección cuando varias personas deben escribir en el mismo chat. RisuAI es la opción ligera, con una aplicación web en risuai.net e instaladores de escritorio. Los tres leen fichas Tavern v2 y pueden conectarse a Ollama u otros backends locales. Elige según tu forma de trabajar: personalización en solitario → SillyTavern; chats compartidos → Agnai; inicio más rápido → RisuAI.**',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor interfaz de roleplay con LLM local en 2026: SillyTavern, Agnai o RisuAI?',
        answer:
          'SillyTavern es la opción por defecto para la mayoría: los controles más detallados, una gran comunidad y muchas extensiones. Agnai está hecho para conversaciones con varias personas y varios bots. RisuAI es la alternativa ligera si SillyTavern te parece excesivo. Los tres son de código abierto, leen fichas Tavern v2 y se conectan a backends locales como Ollama. SillyTavern también tiene un modo multiusuario, pero da a cada persona datos separados, no un chat compartido. La decisión depende de tu forma de trabajar; la calidad de las respuestas depende sobre todo del modelo.',
        bullets: [
          'SillyTavern — funciones más profundas, comunidad grande, opción predeterminada para usuarios en solitario con necesidades de personalización.',
          'Agnai — pensado para chats en grupo con varias personas y bots; elígelo para escribir en compañía.',
          'RisuAI — la más ligera de las tres; elige cuando la densidad de funciones de SillyTavern es el obstáculo.',
          'Las tres hablan tarjetas de personaje Tavern v2; las tarjetas de una funcionan en las otras.',
          'Las tres se conectan a Ollama, llama.cpp, LM Studio, vLLM y cualquier endpoint compatible con OpenAI.',
          'Las tres son de código abierto y se ejecutan completamente en local; sin telemetría por defecto en ninguna.',
          'Recomendaciones de modelos: Llama 3.3 70B (sólido todo-terreno), Hermes 3 (menos negativas), Qwen3 32B (opción predeterminada para rigs de 24 GB).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Cómo lo probamos', anchor: '#how-we-tested' },
      { label: 'Comparativa de tres interfaces', anchor: '#comparison' },
      { label: 'SillyTavern: análisis en profundidad', anchor: '#sillytavern' },
      { label: 'Agnai: análisis en profundidad', anchor: '#agnai' },
      { label: 'RisuAI: análisis en profundidad', anchor: '#risuai' },
      { label: 'Alternativas a SillyTavern: Marinara Engine, TauriTavern y más', anchor: '#alternatives' },
        { label: 'Formato de tarjeta de personaje (Tavern v2)', anchor: '#character-cards' },
      { label: 'Recomendaciones de modelos por interfaz', anchor: '#models' },
      { label: 'Privacidad: qué interfaz llama a casa', anchor: '#privacy' },
      { label: 'Decisión: elige tu interfaz', anchor: '#decision' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**SillyTavern es en 2026 la opción por defecto para la mayoría de usuarios en solitario.** Control detallado de fichas y libros de lore, un gran ecosistema de extensiones y muchos ajustes.',
          '**Agnai es la opción para escribir en compañía.** En sus conversaciones grupales varias personas chatean con varios bots. SillyTavern ofrece cuentas separadas y RisuAI salas multiusuario, pero Agnai está diseñado para este uso.',
          '**RisuAI es la alternativa ligera.** Mismo soporte de fichas Tavern v2, aplicación web en risuai.net e instaladores para Windows, macOS y Linux.',
          '**Las tres hablan la especificación de tarjetas de personaje Tavern v2.** Una tarjeta creada en SillyTavern funciona en Agnai y RisuAI sin conversión. La migración entre interfaces es trivial.',
          '**Las tres se conectan con Ollama, llama.cpp, LM Studio y cualquier endpoint compatible con OpenAI.** Ninguna te ata a un backend de modelo específico; cambiar de backend es un cambio de configuración.',
          '**Privacidad: las tres se ejecutan completamente en local sin telemetría por defecto.** Las funciones de nube opcionales en cada una (traducción, generación de imágenes) solo se comunican al exterior cuando se activan explícitamente. Verifica con monitorización de red si necesitas evidencia de auditoría formal.',
          '**La elección del modelo es más importante que la elección de la interfaz.** Una gran interfaz con un modelo de propósito general pequeño produce diálogos planos; una interfaz básica con Llama 3.3 70B produce escenas animadas. Consulta [Mejores LLM locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing) para la parte del modelo.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-es.webp',
        imageCaption: 'Tiempo de configuración e instalación: SillyTavern 15 minutos (git clone + npm), Agnai usuario único 10 minutos (npm), Agnai servidor compartido 30 minutos (+ MongoDB + autenticación), RisuAI 5 minutos (descarga la app de escritorio, sin terminal). Usuarios primerizos: RisuAI es el más rápido.',
        items: [
          '**SillyTavern** — Node.js + UI en navegador, alojado localmente. Personalización más profunda, comunidad grande.',
          '**Agnai** — Node.js + interfaz en el navegador; local o como servidor compartido. Pensado para chats con varios usuarios y bots.',
          '**RisuAI** — aplicación web más aplicación de escritorio Tauri; menos funciones y un primer arranque sencillo.',
          '**Especificación de tarjetas de personaje:** las tres cargan Tavern v2 (el estándar); totalmente compatibles entre sí.',
          '**Backends de modelos:** Ollama, llama.cpp, LM Studio, vLLM, cualquier endpoint compatible con OpenAI, además de APIs de nube (opcionales).',
          '**Privacidad por defecto:** solo local, sin telemetría, sin analíticas en ninguna de las tres por defecto. Las funciones de nube opcionales deben activarse explícitamente.',
          '**Plataformas:** SillyTavern y Agnai funcionan en macOS, Windows y Linux; SillyTavern además en Android mediante Termux. RisuAI publica instaladores para Windows, macOS y Linux y una aplicación web; su versión oficial no incluye paquete para Android ni iOS.',
            '**Última actualización del proyecto:** SillyTavern 1.19.1 (19 de noviembre de 2026), RisuAI v2026.10.295 (9 de noviembre de 2026, con commits el 11 de diciembre de 2026), Agnai último commit el 25 de noviembre de 2026.',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Cómo lo probamos',
        content:
          'Los veredictos de esta guía se basan en el uso práctico de las tres interfaces, no en comparación de listas de funciones.',
        items: [
          '**Versiones:** SillyTavern 1.x (rama estable), Agnai última versión estable, RisuAI última versión de escritorio (mayo 2026).',
          '**Backend:** Ollama 0.5+ ejecutando Llama 3.3 70B Q4_K_M como modelo de prueba principal en las tres interfaces.',
          '**Escenarios de prueba:** tarjeta de personaje Tavern v2 idéntica cargada en las tres interfaces; mismos 5 prompts de conversación ejecutados en cada una; escena de chat grupal con 3 personajes; libro de lore con 25 entradas (disparadores por palabras clave más dos entradas recursivas); importación de preset de muestreo desde un archivo de preset de terceros.',
          '**Tiempo de instalación:** mediana de 3 instalaciones nuevas por interfaz en la misma máquina.',
          '**Evaluación de funciones:** las capacidades descritas como "más simples" o "limitadas" reflejan el comportamiento observable en los escenarios de prueba, no las afirmaciones de la documentación. Donde las interfaces difieren en la profundidad del libro de lore o la estabilidad del chat grupal, el veredicto refleja el comportamiento observado, no la lista de funciones que cada proyecto publica.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativa de tres interfaces',
        content:
          '**Mismas tarjetas de personaje, mismos backends de modelos — diferente densidad de funciones y usuario objetivo.** La tabla siguiente mapea las diferencias relevantes para la decisión.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-comparison-hero-es.webp',
        imageCaption: 'Comparación de funciones: SillyTavern ofrece los libros de lore y extensiones más detallados. Agnai está hecho para chats grupales con varias personas. RisuAI es el inicio más sencillo, con aplicación web e instaladores de escritorio. Los tres leen fichas Tavern v2.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern es la opción de personalización profunda en solitario; Agnai, la de chats compartidos; RisuAI, la ligera para empezar. Los tres leen fichas Tavern v2 y pueden conectarse a backends de modelos locales.',
          },
          {
            type: 'plain-terms',
            text: 'Elige SillyTavern a menos que tengas una razón específica para no hacerlo — es la que más ajustes ofrece de las tres. Elige Agnai si quieres compartir un servidor con otros escritores. Elige RisuAI si SillyTavern te parece excesivo y quieres empezar a chatear en 5 minutos. Cambiar después es sencillo porque las tres cargan las mismas tarjetas de personaje.',
          },
        ],
        columns: ['Función', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { 'Función': 'Superficie principal', 'SillyTavern': 'Node.js local + navegador', 'Agnai': 'Node.js local + navegador, o servidor compartido', 'RisuAI': 'Aplicación web, escritorio Tauri o autoalojado' },
          { 'Función': 'Tiempo de configuración (primera ejecución)', 'SillyTavern': '~15 minutos', 'Agnai': '~10 minutos (usuario único); ~30 minutos (servidor)', 'RisuAI': '~5 minutos' },
          { 'Función': 'Tarjetas de personaje', 'SillyTavern': 'Tavern v2 (especificación completa) + extensiones', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + formato propio' },
          { 'Función': 'Persona / perfil de usuario', 'SillyTavern': 'Nativo, múltiples personas, por personaje', 'Agnai': 'Nativo, multiusuario', 'RisuAI': 'Nativo, más simple' },
          { 'Función': 'Libros de lore / world info', 'SillyTavern': 'Nativo, muy flexible (escaneo recursivo)', 'Agnai': 'Libros de memoria nativos, sin escaneo recursivo', 'RisuAI': 'Nativo, con escaneo recursivo' },
          { 'Función': 'Chat grupal (múltiples personajes)', 'SillyTavern': 'Nativo, maduro', 'Agnai': 'Nativo', 'RisuAI': 'Nativo, más simple' },
          { 'Función': 'Multiusuario / servidor compartido', 'SillyTavern': 'Cuentas separadas, sin chats compartidos', 'Agnai': 'Sí, varias personas en un chat', 'RisuAI': 'Salas multiusuario' },
          { 'Función': 'Extensiones / plugins', 'SillyTavern': 'Ecosistema amplio (regex, presets, UIs personalizadas)', 'Agnai': 'Más pequeño', 'RisuAI': 'Sistema de plugins, biblioteca más pequeña' },
          { 'Función': 'Compatibilidad de backends', 'SillyTavern': 'Ollama, llama.cpp, LM Studio, vLLM, compatible con OAI, KoboldAI, Aphrodite', 'Agnai': 'Ollama, llama.cpp, LM Studio, compatible con OAI', 'RisuAI': 'Ollama, llama.cpp, LM Studio, compatible con OAI' },
          { 'Función': 'Telemetría por defecto', 'SillyTavern': 'Ninguna', 'Agnai': 'Ninguna', 'RisuAI': 'Ninguna' },
          { 'Función': 'Mejor para', 'SillyTavern': 'Usuarios en solitario que buscan personalización profunda', 'Agnai': 'Servidores compartidos, colaboración multiusuario', 'RisuAI': 'Usuarios primerizos, configuración más ligera' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La decisión depende más de tu flujo de trabajo que de la calidad: con el mismo modelo y la misma ficha las respuestas se parecen, aunque cada frontend construye el prompt de forma distinta. Elige según cómo escribes: en solitario con ajustes profundos, con colaboradores en un chat o rápido en una aplicación web o de escritorio.',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern: la opción predeterminada de personalización profunda',
        content:
          '**SillyTavern es la interfaz con más ajustes de las tres.** Tiene una comunidad grande, funciones detalladas de tarjetas de personaje y muchas extensiones.',
        items: [
          '**Instalación:** `git clone` del repo, `npm install`, `npm start`. El servidor local se ejecuta en `http://localhost:8000`. Multiplataforma — macOS, Windows, Linux y Termux en Android. La configuración reside en `data/default-user/` (ajustes, personajes, world info, presets).',
          '**Tarjetas de personaje:** especificación completa Tavern v2. Importación por arrastrar y soltar (PNG con JSON embebido), explorar y editar campos en la UI, exportar de vuelta a PNG. Las tarjetas creadas en SillyTavern se abren en Agnai y RisuAI sin problemas; lo contrario también es válido.',
          '**Libros de lore / world info:** el más flexible de los tres. Admite escaneo recursivo (entradas que activan otras entradas), prioridad de palabras clave, disparadores condicionales y ámbitos por personaje. La herramienta adecuada para campañas de larga duración donde el mundo es más complejo que los personajes.',
          '**Chat grupal:** implementación multicarácter madura. Define qué personajes están en la escena, establece el orden de turnos o turnos dirigidos por el modelo, observa cómo el modelo mantiene voces distintas a lo largo de los intercambios. La opción cuando las escenas grupales son la parte central del trabajo.',
          '**Extensiones:** reemplazo regex (sanear la salida del modelo antes de mostrarla), presets (ajustes de muestreo por personaje), integración con Stable Diffusion (generación de imágenes), traducción, búsqueda web, UIs personalizadas. El ecosistema de complementos es amplio.',
          '**Donde brilla:** roleplay en solitario, proyectos personales de larga duración, necesidades de personalización profunda, construcción de mundos complejos.',
          '**Dónde se queda corto:** el modo multiusuario separa cuentas en lugar de compartir chats y, según la documentación de SillyTavern, sus contraseñas no son una función de seguridad; tantos ajustes pueden abrumar al principio.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Empieza con los presets predeterminados de SillyTavern y una o dos tarjetas de personaje de chub.ai o la comunidad de SillyTavern. Resiste el impulso de instalar extensiones antes de las primeras 10 horas de uso — la mayoría de usuarios nunca necesita más que los valores predeterminados, el reemplazo regex y una extensión de traducción.',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai: la opción multiusuario',
        content:
          '**Agnai está diseñado para chats con varios usuarios y bots.** Las mismas bases de fichas que SillyTavern, menos personalización y un modo servidor en el que varias personas participan en una conversación.',
        items: [
          '**Instalación (local):** `npm install agnai -g` y luego `agnai`; se abre en `http://localhost:3001`. MongoDB y Redis son opcionales. Sin base de datos funciona solo en modo invitado.',
          '**Instalación (servidor compartido):** añade MongoDB para activar cuentas de usuario y propiedad compartida de personajes y chats. El README incluye además un archivo Docker Compose con MongoDB.',
          '**Tarjetas de personaje:** Tavern v2; importación/exportación completa. La especificación de tarjetas es la misma que la de SillyTavern, por lo que las tarjetas se mueven entre interfaces.',
          '**Sistema de personas:** multiusuario nativo. Cada usuario tiene personas; el usuario elige qué persona está activa en cada chat. Útil para servidores compartidos donde varios escritores quieren su propio perfil.',
          '**Libros de lore / world info:** presentes, menos potentes que los de SillyTavern. Adecuados para la mayoría de proyectos; lo que falta es el escaneo recursivo profundo.',
          '**Chat grupal:** nativo, más simple que el de SillyTavern. Funciona para el caso habitual de 2 a 4 personajes en una escena.',
          '**Donde brilla:** servidores compartidos (grupos de escritura, círculos de amigos, pequeñas comunidades que comparten personajes), roleplay colaborativo, proyectos donde varios usuarios necesitan escribir juntos.',
          '**Donde falla:** ecosistema de extensiones más pequeño que SillyTavern; la recursión de libros de lore es limitada; no es la opción adecuada para personalización en solitario profunda.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para un servidor compartido, ejecuta Agnai detrás de un proxy inverso (Caddy es el más sencillo) con TLS. La configuración predeterminada es HTTP y escucha en un único puerto — está bien para localhost pero no para un servidor que expones a otros escritores. El README cubre la configuración de producción.',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI: la alternativa más ligera',
        content:
          '**RisuAI es la opción correcta cuando SillyTavern parece excesivo.** Mismas tarjetas de personaje Tavern v2, superficie de funciones más pequeña, empaquetado como app de escritorio en lugar de servidor web local. La primera ejecución sin fricción es el diferenciador.',
        items: [
          '**Instalación:** usa la aplicación web en [risuai.net](https://risuai.net) o instala la versión de escritorio para Windows, macOS (Apple Silicon e Intel) o Linux desde GitHub Releases. El README documenta también una configuración Docker para autoalojarlo. La web y los instaladores no requieren terminal.',
          '**Tarjetas de personaje:** Tavern v2 más el formato extendido propio de RisuAI (más campos de módulo, disparadores de trama). Las tarjetas de SillyTavern y Agnai cargan sin problemas; las tarjetas creadas en RisuAI son en su mayoría portables de vuelta a las otras dos.',
          '**Sistema de personas:** presente, más simple que el de SillyTavern. Una persona activa por chat, intercambiable en la UI.',
          '**Libros de lore / world info:** disponibles, con opción de escaneo recursivo. SillyTavern ofrece más controles de activación.',
          '**Chat grupal:** nativo; funciona para escenas típicas de 2 a 4 personajes.',
          '**Plugins:** ecosistema más pequeño que el de SillyTavern. El núcleo cubre la mayoría de necesidades habituales (edición de personajes, presets de muestreo, gestión de libros de lore) sin complementos de terceros.',
          '**Dónde destaca:** principiantes, quienes quieren una interfaz web adaptada al móvil y una interfaz más limpia que la de SillyTavern. Además tiene imágenes de emociones, TTS y traductores integrados. Modelos pequeños para hardware modesto: [Los mejores modelos LLM móviles en 2026](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
          '**Dónde se queda corto:** menos extensiones que SillyTavern y sin paquete para Android o iOS en la versión oficial de GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'En el móvil, usa la aplicación web en risuai.net. El sitio risuai.net incluye Android entre sus plataformas, pero la versión oficial v2026.10.295 de GitHub no contiene paquete para Android ni iOS. Si quieres una app empaquetada, mira TauriTavern o ChatterUI en la sección de alternativas.',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'Alternativas a SillyTavern: Marinara Engine, TauriTavern y más', content: '**Además de Agnai y RisuAI, estas son otras alternativas habituales a SillyTavern.** Los datos proceden de los repositorios de cada proyecto; PromptQuorum no los ha probado.', columns: ['Proyecto', 'Qué es', 'Licencia', 'Última versión'], rows: [{ Proyecto: '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', 'Qué es': 'Motor de chat, rol y juego con agentes (beta)', Licencia: 'AGPL-3.0', 'Última versión': '2.5.3 (28 de noviembre de 2026)' }, { Proyecto: '[TauriTavern](https://github.com/Darkatse/TauriTavern)', 'Qué es': 'SillyTavern como app nativa de escritorio y móvil', Licencia: 'AGPL-3.0', 'Última versión': '2.5.1 (30 de noviembre de 2026)' }, { Proyecto: '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', 'Qué es': 'Fork de SillyTavern sobre Bun (beta)', Licencia: 'AGPL-3.0', 'Última versión': '1.8.4 (25 de noviembre de 2026)' }, { Proyecto: '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', 'Qué es': 'Frontend autoalojado; importa fichas V1 a V3', Licencia: 'Código disponible, no comercial', 'Última versión': 'Compilaciones nightly de escritorio' }, { Proyecto: '[ChatterUI](https://github.com/Vali-98/ChatterUI)', 'Qué es': 'App Android para modelos locales o APIs', Licencia: 'AGPL-3.0', 'Última versión': '0.10.0 (22 de septiembre de 2026)' }, { Proyecto: '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', 'Qué es': 'Ejecutor GGUF en un archivo con interfaz propia', Licencia: 'AGPL-3.0', 'Última versión': '1.126.2 (4 de diciembre de 2026)' }, { Proyecto: '[Talemate](https://github.com/vegu-ai/talemate)', 'Qué es': 'Narración con seguimiento del mundo y del juego', Licencia: 'AGPL-3.0', 'Última versión': '0.40.1 (21 de noviembre de 2026)' }], items: ['**Marinara Engine frente a SillyTavern:** elige Marinara Engine si quieres agentes y modo de juego integrados; SillyTavern si dependes de sus extensiones y presets.', '**Antes de cambiar:** exporta fichas y libros de lore, conserva la instalación antigua y prueba primero un personaje y un chat largo en la nueva herramienta.', '**No olvides el modelo:** la mayoría son frontends. Sin un backend local o una clave de API no responden.'] },
      characterCards: {
        id: 'character-cards',
        title: 'Formato de tarjeta de personaje (Tavern v2): la lingua franca',
        content:
          '**Las tres interfaces cargan la especificación de tarjetas de personaje Tavern v2, lo que hace trivial la migración entre ellas.** Una tarjeta es un PNG con JSON embebido en los metadatos; el mismo archivo se abre en cualquiera de las tres.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-character-cards-es.svg',
        imageCaption: 'Formato de ficha Tavern v2: un PNG con metadatos JSON incrustados con nombre, descripción, personalidad, escenario, primer mensaje, diálogo de ejemplo y prompt de sistema. SillyTavern, Agnai y RisuAI lo leen. Character Card V3 es una especificación posterior y aditiva.',
        items: [
          '**Qué contiene una tarjeta Tavern v2:** nombre, descripción, personalidad, escenario, primer mensaje, diálogo de ejemplo, etiquetas, notas del creador y un prompt del sistema. Los campos opcionales cubren entradas de libros de lore y ajustes de muestreo específicos del personaje.',
          '**Character Card V3:** especificación posterior (publicada en 2024) que añade recursos, notas del creador multilingües y más metadatos. SillyTavern y RisuAI incluyen código para leer fichas V3. PromptQuorum no ha probado cómo trata Agnai los campos propios de V3.',
          '**Por qué importa:** todo el ecosistema de personajes creados por la comunidad (chub.ai, exportaciones de JanitorAI, servidores de Discord temáticos de personajes) usa Tavern v2. Una tarjeta creada por otra persona carga en tu interfaz sin conversión.',
          '**Donde termina la especificación:** Tavern v2 cubre la definición estática del personaje. La memoria de escena de larga duración, el estado de relación dinámico y las anulaciones específicas del chat son implementaciones por interfaz. Migrar un chat activo entre interfaces es más difícil que migrar solo la tarjeta de personaje.',
          '**Sanear tarjetas importadas:** una tarjeta de chub.ai puede incluir presets de muestreo, anulaciones del prompt del sistema o prompts de jailbreak agresivos que alteran el comportamiento del modelo. Lee los campos del prompt del sistema y la personalidad antes de usar una tarjeta descargada — especialmente en un contexto de servidor compartido (Agnai) donde una tarjeta afecta a todos los usuarios.',
          '**Crear tu propia tarjeta:** las tres interfaces tienen un editor de tarjetas. El de SillyTavern es el más completo en funciones; el de RisuAI tiene la UI más limpia. Edita algunas tarjetas existentes antes de crear desde cero — la semántica de los campos tiene más sentido después de ver ejemplos.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Las tarjetas comunitarias importadas pueden venir con comportamientos ocultos: prompts del sistema de jailbreak largos, anulaciones de muestreo, contradicciones de persona. Abre cada tarjeta descargada en el editor antes del primer uso y lee el campo del prompt del sistema. En un contexto de servidor compartido (Agnai), una tarjeta defectuosa afecta a todos los usuarios.',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Recomendaciones de modelos por interfaz',
        content:
          '**La elección de interfaz no limita la elección de modelo.** Las tres hablan los mismos backends — Ollama es el más común — y las recomendaciones de modelos a continuación se aplican igualmente a SillyTavern, Agnai y RisuAI.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-models-es.svg',
        imageCaption: 'Modelos para los tres frontends: Llama 3.3 70B (unos 43 GB en Q4_K_M), Qwen3 32B (unos 20 GB, cabe en una tarjeta de 24 GB), Hermes 3 70B (menos negativas), Command A+ (218B parámetros, hardware de servidor).',
        items: [
          '**Llama 3.3 70B** — una sólida opción local todo-terreno para trabajo con personajes. Sigue bien la dirección del personaje, maneja temas oscuros cuando el prompt del sistema enmarca el trabajo como ficción. Calcula 45 GB de VRAM o más en Q4_K_M (solo el archivo ocupa unos 43 GB).',
          '**Qwen3 32B** — la opción para equipos de 24 GB. La descarga Q4_K_M ocupa unos 20 GB y deja espacio para contexto en una tarjeta de 24 GB.',
          '**Command A+** — modelo mixture-of-experts de Cohere de 218B (25B activos), publicado en mayo de 2026 con licencia Apache 2.0. Es demasiado grande para una GPU de consumo; solo tiene sentido con hardware de servidor.',
          '**Hermes 3 (base Llama 3.1)** — ajuste de Nous Research que prioriza seguir las indicaciones del usuario, por lo que rechaza menos que un modelo instruct estándar. Tener un instruct y Hermes juntos en Ollama es habitual.',
          '**Mistral Large** — un modelo mucho más grande con 128K de contexto. No cabe en GPU de consumo; considéralo solo si tienes hardware de servidor.',
          '**Evitar para trabajo de roleplay serio:** cualquier cosa por debajo de 13B sin un ajuste fino de escritura creativa. Los modelos pequeños de propósito general pierden la consistencia de voz en 5 a 10 intercambios; el personaje "deriva" hacia la voz predeterminada del modelo.',
          'Para los datos comparativos de estas opciones, consulta [Mejores LLM locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing).',
          'Para plantillas de prompts del sistema listas para usar que funcionan en las tres interfaces, consulta [Prompts de LLM local para escritores de ficción](/es/power-local-llm/local-llm-prompts-for-fiction-writers).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los ajustes de muestreo importan tanto como la elección del modelo para el roleplay. Temperatura 0,85–1,05, top-p 0,9–0,95, penalización de repetición 1,1 son el punto de partida. SillyTavern permite guardar presets por personaje; úsalo — distintos personajes a menudo necesitan temperaturas diferentes (una escena de interrogatorio tensa quiere 0,7; una secuencia de sueño surrealista quiere 1,2).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad: qué interfaz llama a casa',
        content:
          '**Las tres interfaces son solo locales por defecto, sin telemetría.** Las funciones de nube opcionales en cada una están bloqueadas detrás de un opt-in explícito; verifica con monitorización de red si necesitas evidencia de auditoría formal.',
        items: [
          '**SillyTavern:** sin telemetría. Funciones opcionales que pueden comunicarse: backends de LLM en la nube (OpenAI, Claude, etc. — solo si los configuras), extensiones de traducción (usan APIs de nube por defecto; configurables a local), generación de imágenes con Stable Diffusion (usa tu SD local o un endpoint remoto configurado), extensiones de búsqueda web (usan búsqueda en la nube). Cada una requiere opt-in y está etiquetada.',
          '**Agnai:** PromptQuorum no encontró en el README ninguna opción de telemetría que activar. En el sitio alojado agnai.chat tus chats pasan por ese servicio; autoalójalo para mantenerlos en tu equipo. Los servicios de IA en la nube son opcionales.',
          '**RisuAI:** sin telemetría. Las funciones en la nube opcionales (traducción, imágenes, backends en la nube) requieren configuración explícita. La web risuai.net la sirve el proyecto; usa la app de escritorio o autoalójalo si quieres el programa en tu equipo.',
          '**Verificar las afirmaciones de privacidad:** ejecuta la interfaz sin acceso a internet (apaga el Wi-Fi después de instalar) — chatea con un modelo local — confirma que todo sigue funcionando. O ejecuta un monitor de red (Little Snitch en macOS, Wireshark en Linux) y observa las conexiones salientes durante una sesión de chat. Las tres interfaces pasan esta prueba por defecto.',
          '**Donde puede romperse la privacidad:** backends de LLM en la nube (los configuraste tú; el prompt y la respuesta salen de tu máquina), extensiones de traducción basadas en la nube (los mensajes que traduces se envían a un tercero), endpoints remotos de Stable Diffusion, extensiones de búsqueda web. Cada una es una elección deliberada del usuario.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Una interfaz local "centrada en la privacidad" es solo tan privada como el backend al que la apuntas. Apuntar SillyTavern a GPT-5 envía tus prompts de roleplay a OpenAI; apuntarlo a Ollama mantiene todo local. La interfaz en sí no es la limitación; el backend del modelo lo es.',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: 'Decisión: qué interfaz debes elegir',
        itemHeadings: true,
        content:
          '**Tres preguntas llevan a la mayoría de usuarios a la opción correcta.**',
        image: '/images/sillytavern-vs-agnai-vs-risuai-decision-es.svg',
        imageCaption: 'Diagrama de decisión: (1) ¿Varias personas en un chat? Sí: Agnai. (2) ¿Personalización profunda? Sí: SillyTavern. (3) ¿Inicio más rápido? Sí: RisuAI. Ante la duda: SillyTavern. Las fichas pasan entre los tres.',
        columns: ['Tu situación', 'Elige'],
        rows: [
          { 'Tu situación': 'Soy escritor en solitario, quiero personalización profunda y estoy dispuesto a invertir tiempo en aprender la herramienta', 'Elige': 'SillyTavern' },
          { 'Tu situación': 'Quiero compartir personajes y chats con otros escritores en un servidor compartido', 'Elige': 'Agnai' },
          { 'Tu situación': 'Quiero empezar a chatear hoy; SillyTavern me parece excesivo', 'Elige': 'RisuAI' },
          { 'Tu situación': 'Escribo sobre todo en el móvil', 'Elige': 'Web de RisuAI; TauriTavern o ChatterUI si quieres una app' },
          { 'Tu situación': 'Coordino un grupo de 3 o más personas que escriben juntas', 'Elige': 'Agnai (servidor compartido, varias personas por chat)' },
          { 'Tu situación': 'Tengo construcción de mundos compleja (50+ entradas de lore, disparadores recursivos)', 'Elige': 'SillyTavern (las funciones de libros de lore son las más profundas)' },
          { 'Tu situación': 'No estoy seguro', 'Elige': 'SillyTavern (por defecto). Si te parece excesivo, RisuAI es el arranque más rápido (instalación de 5 min). Las tarjetas se transfieren.' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern es la opción por defecto en solitario con necesidades de personalización; Agnai, la de chats compartidos; RisuAI, la alternativa ligera para empezar. Las fichas pasan entre los tres.',
          },
          {
            type: 'plain-terms',
            text: 'Por defecto, empieza con SillyTavern. Si nunca has usado una interfaz de roleplay y te parece excesivo, RisuAI te pone a chatear en 5 minutos. Usa Agnai solo si necesitas específicamente el modo multiusuario de servidor compartido. Las tarjetas de personaje que creas en cualquiera de las tres cargarán en las otras, por lo que la elección es reversible.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pasa las primeras 10 horas de uso en la interfaz que elegiste antes de instalar extensiones o crear libros de lore elaborados. Los valores predeterminados más un par de tarjetas comunitarias son suficientes para evaluar el ajuste. La configuración prematura crea desgaste que la migración a la siguiente interfaz habría absorbido.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al elegir y usar interfaces de roleplay',
        items: [
          '**Error 1: perseguir funciones cuando el modelo es el cuello de botella.** Una gran interfaz con un modelo de propósito general de 7B produce diálogos planos independientemente de lo bueno que sea el sistema de libros de lore. Elige una interfaz competente y gasta el resto del presupuesto en un modelo de 32B+ amigable con la escritura creativa. Consulta [Mejores LLM locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing) para la parte del modelo.',
          '**Error 2: usar los ajustes de muestreo predeterminados con un modelo creativo.** SillyTavern, Agnai y RisuAI vienen con valores predeterminados ajustados para preguntas y respuestas (temperatura ~0,7, top-p ~0,9). El roleplay creativo quiere 0,85–1,05, top-p 0,9–0,95, penalización de repetición 1,1. Guarda presets por personaje.',
          '**Error 3: importar tarjetas comunitarias sin leerlas.** Una tarjeta de chub.ai puede incluir un prompt del sistema de 2.000 tokens con lenguaje de jailbreak, anulaciones de muestreo que entran en conflicto con tus valores predeterminados, o campos de personalidad que contradicen la descripción. Abre la tarjeta en el editor antes de usarla; sanea el prompt del sistema.',
          '**Error 4: saltarse la persona / perfil de usuario.** Una persona de "usuario" en blanco significa que el modelo no tiene ancla para saber quién habla. Incluso una persona de un párrafo con nombre, edad y situación básica produce una escena dramáticamente más comprometida que el usuario vacío predeterminado.',
          '**Error 5: editar en la ventana de chat en lugar de en la tarjeta.** Ajustar la salida del modelo mediante "regenerar" o "pedir al modelo que lo corrija" entrena el hábito de pedirle al modelo que haga la escritura. Guarda las ediciones de vuelta a la tarjeta de personaje o al prompt del sistema; la siguiente sesión empieza desde un nivel más alto.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación de SillyTavern](https://docs.sillytavern.app/) — instalación, tarjetas de personaje, libros de lore, extensiones, presets de muestreo.',
          '[Repositorio de GitHub de SillyTavern](https://github.com/SillyTavern/SillyTavern) — fuente, notas de versión, extensiones comunitarias.',
          '[Repositorio de GitHub de Agnai](https://github.com/agnaistic/agnai) — instalación, configuración de servidor multiusuario, especificación de tarjetas de personaje.',
          '[Repositorio de GitHub de RisuAI](https://github.com/kwaroran/RisuAI) — instalación, sistema de plugins, versiones publicadas.',
          '[Especificación de tarjetas de personaje Tavern v2](https://github.com/malfoyslastname/character-card-spec-v2) — el formato de tarjetas de personaje compatible entre interfaces.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la mejor interfaz de roleplay local en 2026?',
            a: 'SillyTavern para la mayoría en solitario: los controles más detallados, gran comunidad y muchas extensiones. Agnai si varias personas deben escribir en el mismo chat. RisuAI si quieres el inicio más ligero. Los tres leen fichas Tavern v2 y se conectan a backends locales, así que cambiar después es sencillo.',
          },
          {
            q: '¿Pueden SillyTavern, Agnai y RisuAI usar las mismas tarjetas de personaje?',
            a: 'Sí. Las tres cargan la especificación de tarjetas de personaje Tavern v2, que es un PNG con JSON embebido. Una tarjeta creada en SillyTavern se abre en Agnai y RisuAI sin conversión, y viceversa. RisuAI extiende el formato con campos opcionales, pero las tarjetas Tavern v2 de RisuAI aún cargan en SillyTavern y Agnai con los campos de extensión ignorados. La migración entre interfaces es trivial.',
          },
          {
            q: '¿Estas interfaces envían mis chats a un servidor en la nube?',
            a: 'No por defecto si los ejecutas tú con un backend local como Ollama: chats, fichas y libros de lore se quedan en tu equipo y tu navegador. Los LLM en la nube, la traducción, las imágenes y la búsqueda web solo envían datos si los configuras. Las versiones alojadas (risuai.net, agnai.chat) son servicios web; revisa sus condiciones. Usa un monitor de red si necesitas pruebas para auditoría.',
          },
          {
            q: '¿Qué modelo debo usar para el roleplay?',
            a: 'Llama 3.3 70B es una buena opción generalista si el hardware lo permite (unos 43 GB en Q4_K_M). Con 24 GB, Qwen3 32B es la opción ligera. Si un modelo instruct rechaza escenas adultas de ficción, prueba Hermes 3 (base Llama 3.1) en el mismo Ollama. Los modelos de menos de 13B sin ajuste de escritura creativa suelen perder pronto la voz del personaje. Consulta [Los mejores LLM locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing).',
          },
          {
            q: '¿SillyTavern es solo para roleplay adulto?',
            a: 'No. SillyTavern es una interfaz de chat de propósito general con tarjetas de personaje, gestión de personas y libros de lore — útil para cualquier trabajo creativo con mucho diálogo o centrado en personajes. Muchos escritores lo usan para redacción de ficción no adulta, escenas multicarácter, trabajo de consistencia de voz en proyectos largos, ejercicios de escritura de guiones y redacción de narrativas de juegos. El ecosistema de personajes de la comunidad ([chub.ai](https://chub.ai)) incluye contenido adulto pero no se limita a él.',
          },
          {
            q: '¿Cómo comparto personajes con amigos?',
            a: 'Tres opciones. (1) Exporta la tarjeta de personaje como PNG y envía el archivo — funciona en las tres interfaces. (2) Usa el modo de servidor compartido de Agnai si quieres chats colaborativos, no solo personajes compartidos. (3) Publica la tarjeta en chub.ai o un repositorio similar si quieres un lanzamiento público. La mayoría de grupos de escritura se decanta por la opción 1 (compartir archivos) más un canal de Discord para coordinación; la opción 2 es la correcta para grupos que co-escriben activamente el mismo chat.',
          },
          {
            q: '¿Estas interfaces funcionan en iPad o Android?',
            a: 'SillyTavern funciona en Android mediante Termux (instalación por terminal, interfaz en el navegador). RisuAI funciona en el navegador del móvil con su web; su versión oficial de GitHub no incluye paquete para Android ni iOS. Agnai se usa en el navegador móvil. Como apps empaquetadas, TauriTavern ofrece un APK para Android y una versión iOS en TestFlight, y ChatterUI un APK para Android.',
          },
          {
            q: '¿Puedo usar un backend compartido para varios usuarios?',
            a: 'Sí, en dos sentidos. Para compartir solo el modelo, apunta varios frontends o personas a un mismo servidor Ollama. Para compartir chats, usa Agnai, que admite varias personas en una conversación. El modo multiusuario de SillyTavern (`enableUserAccounts` en config.yaml) da a cada persona ajustes y datos separados; su documentación advierte contra usarlo en un servidor público o con usuarios no fiables. RisuAI ofrece salas multiusuario.',
          },
          {
            q: '¿Cuál tiene el mejor soporte de libros de lore?',
            a: 'SillyTavern tiene los controles de lorebook más detallados de los tres: escaneo recursivo, prioridad de palabras clave, activadores condicionales, alcance por personaje y claves regex. RisuAI también ofrece escaneo recursivo. Los libros de memoria de Agnai no lo tienen. Para construir mundos complejos, empieza con SillyTavern.',
          },
          {
            q: '¿Son estables los chats grupales en backends locales?',
            a: 'Los chats grupales funcionan y el resultado depende sobre todo del modelo: los de menos de 13B tienden a una sola voz. SillyTavern da más control sobre los turnos. Agnai añade chats grupales con varias personas. RisuAI admite varios personajes en un chat.',
          },
          {
            q: '¿TauriTavern es diferente de SillyTavern?',
            a: 'TauriTavern empaqueta SillyTavern como app nativa: el frontend original (sincronizado con 1.19.1) y el backend de Node.js reescrito en Rust con Tauri. La versión 2.5.1 (30 de noviembre de 2026) está disponible para Windows, macOS, Linux, Android e iOS mediante TestFlight. Es un proyecto AGPL-3.0 independiente, no un cliente oficial de SillyTavern, y no admite plugins de servidor exclusivos de Node. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Es Marinara Engine una alternativa a SillyTavern?',
            a: 'Sí. [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) es un motor independiente de chat, rol y juego con licencia AGPL-3.0; el mismo nombre lo usan los paquetes de presets para SillyTavern de su creadora, que son solo archivos de ajustes. La versión 2.5.3 (28 de noviembre de 2026) ofrece instalador para Windows, Docker y un APK de arranque para Android, y se conecta a Ollama, LM Studio, KoboldCpp y APIs en la nube. Incluye agentes y un modo de juego, y el proyecto lo califica de beta. PromptQuorum no lo ha probado.',
          },
            { q: '¿RisuAI admite modelos locales y generación de imágenes?', a: 'Sí. RisuAI es un frontend que se conecta al backend que elijas, incluido Ollama y otros servidores locales, y tiene ajustes de generación de imágenes con un servicio que configures. No ejecuta modelos por sí mismo, así que los requisitos de hardware vienen del backend. Consulta el [análisis de RisuAI](/es/power-local-llm/risuai-review).' },
            { q: '¿En qué idiomas están las interfaces?', a: 'El código de RisuAI incluye archivos de interfaz en inglés, coreano, chino simplificado y tradicional, alemán, español y vietnamita, pero no en japonés; sus traductores integrados pueden traducir mensajes. SillyTavern incluye archivos de idioma para muchas lenguas, entre ellas español, japonés, coreano, chino, alemán, francés y árabe.' },
            { q: 'SillyTavern o Character.AI: ¿cuál es la diferencia?', a: 'Character.AI es un servicio alojado con sus propios modelos. SillyTavern es software libre que alojas tú y conectas al modelo que elijas, local o en la nube. Con un backend local tus chats permanecen en tu hardware, pero te encargas de la instalación, el modelo y las actualizaciones.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Reseña de Rin Chat](/es/power-local-llm/rin-chat-review) — app de escritorio gratuita y de código cerrado para Windows y Linux que abre las tarjetas de personaje de SillyTavern y añade dados de director de juego.',
          '[Reseña de RisuAI](/es/power-local-llm/risuai-review) — enlaces de descarga, pasos de instalación por sistema y requisitos del frontend que funciona primero en el navegador.',
          '[Reseña de SillyTavern](/es/local-llms/sillytavern-review) — descarga gratuita, pasos de instalación por sistema y requisitos del más configurable de los tres frontends.',
          "[Análisis de Backyard AI: chat de personajes IA y roleplay local (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay) — servicio cerrado; el análisis explica lo que pasó.",
          '[Mejores LLM locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing) — la parte del modelo; comparativa directa de las opciones recomendadas en esta guía.',
          '[LLM locales sin censura para escritura creativa: ética, legalidad y mejores prácticas](/es/power-local-llm/uncensored-local-llm-creative-writing-ethics) — cuándo los derivados sin censura (Hermes 3, Dolphin 3.0) son la opción correcta y dónde están los límites legales.',
          '[Mejores LLM locales en 2026](/es/local-llms/best-local-llms) — panorama más amplio de modelos; útil al elegir qué modelos instalar detrás de estas interfaces.',
          '[Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio) — los dos backends más comunes usados con estas interfaces; cuál instalar primero.',
          '[Persona Prompting](/es/prompt-engineering/persona-prompting) — estructura del prompt del sistema para la voz del personaje; funciona en cualquiera de las tres interfaces.',
          '[Temperatura y Top-P: controla la creatividad de la IA](/es/prompt-engineering/temperature-and-top-p-control-ai-creativity) — guía de muestreo para los presets por personaje que estas interfaces admiten.',
          '[Prompts de LLM local para escritores de ficción](/es/power-local-llm/local-llm-prompts-for-fiction-writers) — plantillas de prompts del sistema listas para usar para ficción basada en personajes; funciona en SillyTavern, Agnai y RisuAI.',
          '[Los mejores modelos LLM móviles en 2026](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — recomendaciones para dispositivos pequeños y hardware modesto.',
          '[Configuración de roleplay en chino con SillyTavern](/es/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern: configuración de tarjetas de personaje para roleplay en idioma chino.',
        ],
      },
    },
},
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI: 최고의 로컬 롤플레이 인터페이스 (2026)',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI: 무엇을 고를까 (2026)',
    intro:
      'SillyTavern, Agnai, RisuAI는 2026년 로컬 LLM용으로 자리 잡은 세 가지 오픈소스 롤플레이 프런트엔드입니다. 모두 Ollama, llama.cpp, OpenAI 호환 엔드포인트와 연결할 수 있으며 기능 밀도가 서로 다릅니다. SillyTavern은 깊은 커스터마이징, Agnai는 여러 사람과 여러 봇의 대화, RisuAI는 SillyTavern이 과하게 느껴질 때의 가벼운 대안입니다. 이 가이드는 캐릭터 카드, 페르소나, 로어북, 그룹 채팅, 모델, 개인정보, 플랫폼을 비교하고 Marinara Engine, TauriTavern 등 다른 SillyTavern 대안도 소개합니다.',
    metaDescription: 'SillyTavern은 깊은 커스터마이징, Agnai는 다중 사용자 서버, RisuAI는 가벼운 대안. 캐릭터 카드, 로어북, 그룹 채팅, 개인정보 보호를 비교합니다.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-ko.webp',
    twitterDescription:
      '3가지 로컬 롤플레이 인터페이스 비교: SillyTavern(깊은 커스터마이징), Agnai(멀티유저), RisuAI(가벼운 대안). 캐릭터 카드, 로어북, 그룹 채팅, 프라이버시.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      '캐릭터 카드, 페르소나 관리, 그룹 장면을 갖춘 전용 채팅 인터페이스를 통해 로컬 LLM을 실행하는 롤플레이 작가, 캐릭터 디자이너, 픽션 협업자 및 창의적 글쓰기 팀.',
    readTime: '13분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 롤플레이 인터페이스',
    targetKeywords: [
      'SillyTavern vs Agnai',
      'Agnai vs RisuAI',
      '최고의 로컬 롤플레이 UI',
      'SillyTavern Ollama 설정',
      '로컬 LLM 캐릭터 카드',
      'RisuAI vs SillyTavern',
    ],
    leadAnswerBlock:
      '**혼자 쓰는 대부분의 사용자에게는 SillyTavern이 기본 선택입니다. 캐릭터 카드와 로어북을 세밀하게 조절하고 확장 기능과 커뮤니티가 큽니다. 여러 사람이 한 채팅에서 써야 한다면 Agnai, risuai.net 웹 앱과 데스크톱 설치 파일로 가볍게 시작하려면 RisuAI입니다. 셋 다 Tavern v2 카드를 읽고 Ollama 등 로컬 백엔드에 연결할 수 있습니다. 사용 방식에 따라 고르십시오: 혼자 깊게 설정 → SillyTavern, 채팅 공유 → Agnai, 빠른 시작 → RisuAI.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 최고의 로컬 LLM 롤플레이 인터페이스는 SillyTavern, Agnai, RisuAI 중 무엇입니까?',
        answer:
          'SillyTavern이 대부분의 기본 선택입니다. 조절 항목이 가장 세밀하고 커뮤니티와 확장 기능이 많습니다. Agnai는 여러 사람과 여러 봇의 대화를 위해 만들어졌습니다. RisuAI는 SillyTavern이 무겁게 느껴지는 사용자를 위한 가벼운 대안입니다. 셋 다 오픈소스이며 Tavern v2 카드를 읽고 Ollama 같은 로컬 백엔드에 연결할 수 있습니다. SillyTavern에도 다중 사용자 모드가 있지만 사용자별 데이터가 분리될 뿐 채팅은 공유되지 않습니다. 답변 품질은 주로 모델에 달려 있습니다.',
        bullets: [
          'SillyTavern — 더 깊은 기능, 큰 커뮤니티, 커스터마이징이 필요한 솔로 사용자의 기본 선택.',
          'Agnai — 여러 사람과 봇이 참여하는 그룹 대화용으로, 공동 집필에 적합합니다.',
          'RisuAI — 세 가지 중 가장 가벼움; SillyTavern의 기능 밀도가 장벽일 때 선택.',
          '세 가지 모두 Tavern v2 캐릭터 카드 지원; 하나의 카드가 다른 것들에서도 작동.',
          '세 가지 모두 Ollama, llama.cpp, LM Studio, vLLM, OpenAI 호환 엔드포인트에 연결.',
          '세 가지 모두 오픈소스이며 완전히 로컬로 실행; 기본적으로 어느 것도 텔레메트리 없음.',
          '모델 추천: Llama 3.3 70B(탄탄한 범용), Hermes 3(거부 적음), Qwen3 32B(24GB 리그 기본 선택).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '테스트 방법', anchor: '#how-we-tested' },
      { label: '세 인터페이스 비교', anchor: '#comparison' },
      { label: 'SillyTavern 심층 분석', anchor: '#sillytavern' },
      { label: 'Agnai 심층 분석', anchor: '#agnai' },
      { label: 'RisuAI 심층 분석', anchor: '#risuai' },
      { label: 'SillyTavern 대안: Marinara Engine, TauriTavern 등', anchor: '#alternatives' },
        { label: '캐릭터 카드 형식(Tavern v2)', anchor: '#character-cards' },
      { label: '인터페이스별 모델 추천', anchor: '#models' },
      { label: '프라이버시: 어떤 인터페이스가 외부와 통신하는가', anchor: '#privacy' },
      { label: '결정: 인터페이스 선택하기', anchor: '#decision' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**2026년에 혼자 쓰는 대부분의 사용자에게는 SillyTavern이 기본 선택입니다.** 캐릭터 카드와 로어북을 세밀하게 조절하고 확장 생태계와 설정이 풍부합니다.',
          '**공동 집필에는 Agnai가 적합합니다.** 그룹 대화에서 여러 사람이 여러 봇과 채팅합니다. SillyTavern은 분리된 계정, RisuAI는 멀티유저 룸을 제공하지만 Agnai는 이 용도를 중심으로 설계되었습니다.',
          '**RisuAI는 가벼운 대안입니다.** 같은 Tavern v2 카드를 지원하며 risuai.net 웹 앱과 Windows, macOS, Linux 설치 파일이 있습니다.',
          '**세 가지 모두 Tavern v2 캐릭터 카드 사양을 지원합니다.** SillyTavern에서 만든 카드는 변환 없이 Agnai·RisuAI에서 작동합니다. 인터페이스 간 마이그레이션이 쉽습니다.',
          '**세 가지 모두 Ollama, llama.cpp, LM Studio, OpenAI 호환 엔드포인트에 연결됩니다.** 특정 모델 백엔드에 묶이지 않으며, 백엔드 변경은 설정 변경입니다.',
          '**프라이버시: 세 가지 모두 기본적으로 텔레메트리 없이 완전히 로컬로 실행됩니다.** 각각의 선택적 클라우드 기능(번역, 이미지 생성)은 명시적으로 활성화될 때만 외부와 통신합니다. 공식 감사 증거가 필요하면 네트워크 모니터링으로 확인하십시오.',
          '**모델 선택이 인터페이스 선택보다 더 중요합니다.** 훌륭한 인터페이스에 소형 범용 모델을 결합하면 로어북 시스템이 아무리 좋아도 평범한 대화를 생성합니다; 기본 인터페이스에 Llama 3.3 70B를 결합하면 생동감 있는 장면을 만듭니다. 모델 측면은 [2026년 창의적 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing)을 참조하십시오.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-ko.webp',
        imageCaption: '설정 시간 및 설치: SillyTavern 15분(git clone + npm), Agnai 단일 사용자 10분(npm), Agnai 공유 서버 30분(+ MongoDB + 인증), RisuAI 5분(데스크톱 앱 다운로드, 터미널 없음). 첫 사용자: RisuAI가 가장 빠름.',
        items: [
          '**SillyTavern** — Node.js + 브라우저 UI, 로컬 호스팅. 가장 깊은 커스터마이징, 큰 커뮤니티.',
          '**Agnai** — Node.js + 브라우저 UI. 로컬 또는 공유 서버로 실행하며 다중 사용자·다중 봇 채팅용입니다.',
          '**RisuAI** — 웹 앱과 Tauri 데스크톱 앱. 기능이 적고 첫 실행이 간단합니다.',
          '**캐릭터 카드 사양:** 세 가지 모두 Tavern v2(표준)를 로드; 완전히 상호 호환.',
          '**모델 백엔드:** Ollama, llama.cpp, LM Studio, vLLM, OpenAI 호환 엔드포인트, 클라우드 API(선택적).',
          '**기본 프라이버시:** 로컬 전용, 텔레메트리 없음, 세 가지 모두 기본적으로 분석 없음. 선택적 클라우드 기능은 명시적으로 활성화해야 함.',
          '**플랫폼:** SillyTavern과 Agnai는 macOS, Windows, Linux에서 실행되며 SillyTavern은 Termux로 Android에서도 실행됩니다. RisuAI는 Windows, macOS, Linux 설치 파일과 웹 앱을 제공하며 공식 릴리스에 Android·iOS 패키지는 없습니다.',
            '**최근 업데이트:** SillyTavern 1.19.1(2026년 11월 19일), RisuAI v2026.10.295(2026년 11월 9일, 2026년 12월 11일에도 커밋), Agnai 최근 커밋 2026년 11월 25일.',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: '테스트 방법',
        content:
          '이 가이드의 평가는 기능 목록 비교가 아닌 세 인터페이스의 실제 사용을 기반으로 합니다.',
        items: [
          '**버전:** SillyTavern 1.x(안정 브랜치), Agnai 최신 안정 버전, RisuAI 최신 데스크톱 버전(2026년 5월).',
          '**백엔드:** 세 인터페이스 모두 주요 테스트 모델로 Q4_K_M Llama 3.3 70B를 실행하는 Ollama 0.5+.',
          '**테스트 시나리오:** 세 인터페이스 모두에 동일한 Tavern v2 캐릭터 카드 로드; 각각에 동일한 5가지 대화 프롬프트 실행; 3명의 캐릭터가 있는 그룹 채팅 장면; 25개 항목(키워드 트리거 + 두 개의 재귀 항목)의 로어북; 서드파티 프리셋 파일에서 샘플링 프리셋 가져오기.',
          '**설치 시간:** 동일한 기기에서 인터페이스별 3번의 새 설치 중간값.',
          '**기능 평가:** "더 단순하다" 또는 "제한적이다"로 설명된 기능은 설명서의 주장이 아닌 테스트 시나리오에서의 관찰 가능한 동작을 반영합니다. 인터페이스들이 로어북 깊이나 그룹 채팅 안정성에서 다를 경우, 평가는 각 프로젝트가 게시하는 기능 목록이 아닌 관찰된 동작을 반영합니다.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '세 인터페이스 비교',
        content:
          '**동일한 캐릭터 카드, 동일한 모델 백엔드 — 다른 기능 밀도와 대상 사용자.** 다음 표는 결정에 관련된 차이점을 매핑합니다.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-comparison-hero-ko.webp',
        imageCaption: '기능 비교: SillyTavern은 로어북과 확장 기능이 가장 세밀하고, Agnai는 여러 사람의 그룹 채팅용이며, RisuAI는 웹 앱과 설치 파일로 가장 쉽게 시작합니다. 셋 다 Tavern v2 카드를 읽습니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '혼자 깊게 설정하려면 SillyTavern, 채팅을 공유하려면 Agnai, 가볍게 시작하려면 RisuAI입니다. 셋 다 Tavern v2 카드를 읽고 로컬 모델 백엔드에 연결됩니다.',
          },
          {
            type: 'plain-terms',
            text: '특별한 이유가 없다면 SillyTavern을 선택하십시오 — 세 가지 중 설정이 가장 많습니다. 다른 작가들과 서버를 공유하고 싶다면 Agnai를 선택하십시오. SillyTavern이 과하고 5분 안에 채팅을 시작하고 싶다면 RisuAI를 선택하십시오. 세 가지 모두 동일한 캐릭터 카드를 로드하므로 나중에 바꾸는 것이 간단합니다.',
          },
        ],
        columns: ['기능', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { '기능': '주요 표면', 'SillyTavern': 'Node.js 로컬 + 브라우저', 'Agnai': 'Node.js 로컬 + 브라우저, 또는 공유 서버', 'RisuAI': '웹 앱, Tauri 데스크톱 앱 또는 셀프 호스팅' },
          { '기능': '설정 시간(첫 실행)', 'SillyTavern': '~15분', 'Agnai': '~10분(단일 사용자); ~30분(서버)', 'RisuAI': '~5분' },
          { '기능': '캐릭터 카드', 'SillyTavern': 'Tavern v2(전체 사양) + 확장', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + 자체 형식' },
          { '기능': '페르소나 / 사용자 프로필', 'SillyTavern': '네이티브, 여러 페르소나, 캐릭터별', 'Agnai': '네이티브, 멀티유저', 'RisuAI': '네이티브, 더 단순' },
          { '기능': '로어북 / world info', 'SillyTavern': '네이티브, 매우 유연(재귀 스캔)', 'Agnai': '기본 메모리 북, 재귀 스캔 없음', 'RisuAI': '기본 지원, 재귀 스캔 가능' },
          { '기능': '그룹 채팅(여러 캐릭터)', 'SillyTavern': '네이티브, 성숙', 'Agnai': '네이티브', 'RisuAI': '네이티브, 더 단순' },
          { '기능': '멀티유저 / 공유 서버', 'SillyTavern': '계정 분리, 채팅 공유 없음', 'Agnai': '지원, 한 채팅에 여러 사람', 'RisuAI': '멀티유저 룸' },
          { '기능': '확장 / 플러그인', 'SillyTavern': '큰 생태계(regex, 프리셋, 커스텀 UI)', 'Agnai': '더 작음', 'RisuAI': '플러그인 시스템, 더 작은 라이브러리' },
          { '기능': '백엔드 호환성', 'SillyTavern': 'Ollama, llama.cpp, LM Studio, vLLM, OAI 호환, KoboldAI, Aphrodite', 'Agnai': 'Ollama, llama.cpp, LM Studio, OAI 호환', 'RisuAI': 'Ollama, llama.cpp, LM Studio, OAI 호환' },
          { '기능': '기본 텔레메트리', 'SillyTavern': '없음', 'Agnai': '없음', 'RisuAI': '없음' },
          { '기능': '최적 대상', 'SillyTavern': '깊은 커스터마이징을 원하는 솔로 사용자', 'Agnai': '공유 서버, 멀티유저 협업', 'RisuAI': '첫 사용자, 더 가벼운 설정' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '차이는 품질보다 작업 방식에 있습니다. 같은 모델과 같은 카드라면 답변은 비슷하지만 프롬프트 구성 방식은 프런트엔드마다 다릅니다. 혼자 세밀하게 설정할지, 한 채팅에서 함께 쓸지, 웹이나 데스크톱 앱으로 빠르게 시작할지에 따라 고르십시오.',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern: 기본 깊은 커스터마이징 옵션',
        content:
          '**SillyTavern은 세 가지 중 설정이 가장 많은 프론트엔드입니다.** 큰 커뮤니티, 세밀한 캐릭터 카드 기능, 많은 확장을 갖추고 있습니다.',
        items: [
          '**설치:** 리포지토리 `git clone`, `npm install`, `npm start`. 로컬 서버가 `http://localhost:8000`에서 실행됩니다. 멀티플랫폼 — macOS, Windows, Linux, Android Termux. 설정은 `data/default-user/`에 저장됩니다(설정, 캐릭터, world info, 프리셋).',
          '**캐릭터 카드:** 전체 Tavern v2 사양. 드래그 앤 드롭 가져오기(JSON 임베드된 PNG), UI에서 필드 탐색·편집, PNG로 다시 내보내기. SillyTavern에서 만든 카드는 문제 없이 Agnai·RisuAI에서 열립니다; 반대도 마찬가지입니다.',
          '**로어북 / world info:** 세 가지 중 가장 유연합니다. 재귀 스캔(항목이 다른 항목을 트리거), 키워드 우선순위, 조건부 트리거, 캐릭터별 범위를 지원합니다. 세계가 캐릭터보다 복잡한 장기 캠페인에 적합한 도구.',
          '**그룹 채팅:** 성숙한 멀티캐릭터 구현. 어떤 캐릭터가 장면에 있는지 정의하고, 턴 순서나 모델 주도 턴을 설정하고, 교환에 걸쳐 모델이 고유한 목소리를 유지하는 것을 관찰합니다. 그룹 장면이 작업의 핵심일 때 선택.',
          '**확장:** regex 교체(표시 전 모델 출력 정제), 프리셋(캐릭터별 샘플링 설정), Stable Diffusion 통합(이미지 생성), 번역, 웹 검색, 커스텀 UI. 플러그인 생태계가 큽니다.',
          '**강점:** 솔로 롤플레이, 장기 개인 프로젝트, 깊은 커스터마이징 필요, 복잡한 세계 구축.',
          '**아쉬운 점:** 다중 사용자 모드는 채팅 공유가 아니라 계정 분리이며, SillyTavern 문서에 따르면 비밀번호는 보안 기능이 아닙니다. 설정이 많아 처음에는 어려울 수 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SillyTavern의 기본 프리셋과 chub.ai 또는 SillyTavern 커뮤니티의 캐릭터 카드 한두 개로 시작하십시오. 처음 10시간 사용 전에 확장을 설치하려는 충동을 억제하십시오 — 대부분의 사용자는 기본값, regex 교체, 번역 확장 이상이 필요하지 않습니다.',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai: 멀티유저 옵션',
        content:
          '**Agnai는 다중 사용자·다중 봇 채팅을 중심으로 설계되었습니다.** 캐릭터 카드 기본 기능은 SillyTavern과 같고 커스터마이징은 적으며, 서버 모드에서는 여러 사람이 한 대화에 참여합니다.',
        items: [
          '**설치(로컬):** `npm install agnai -g` 후 `agnai`를 실행하면 `http://localhost:3001`에서 열립니다. MongoDB와 Redis는 선택 사항이며 데이터베이스가 없으면 게스트 전용 모드로 동작합니다.',
          '**설치(공유 서버):** MongoDB를 추가하면 사용자 계정과 캐릭터·채팅 공동 소유가 활성화됩니다. README에는 MongoDB가 포함된 Docker Compose 파일도 있습니다.',
          '**캐릭터 카드:** Tavern v2; 완전한 가져오기/내보내기. 카드 사양이 SillyTavern과 동일하므로 카드가 인터페이스 간에 이동합니다.',
          '**페르소나 시스템:** 네이티브 멀티유저. 각 사용자는 페르소나를 가지며 사용자가 채팅별로 활성 페르소나를 선택합니다. 여러 작가가 자신의 프로필을 원하는 공유 서버에 유용.',
          '**로어북 / world info:** 있음, SillyTavern보다 덜 강력합니다. 대부분의 프로젝트에 적합; 부족한 것은 깊은 재귀 스캔.',
          '**그룹 채팅:** 네이티브, SillyTavern보다 더 단순. 2~4명의 캐릭터가 있는 일반적인 경우에 작동.',
          '**강점:** 공유 서버(작가 그룹, 친구 서클, 캐릭터를 공유하는 소규모 커뮤니티), 협업 롤플레이, 여러 사용자가 함께 글을 써야 하는 프로젝트.',
          '**약점:** SillyTavern보다 더 작은 확장 생태계; 로어북 재귀가 제한됨; 깊은 솔로 커스터마이징에 적합하지 않음.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '공유 서버의 경우 TLS가 있는 역방향 프록시(Caddy가 가장 간단) 뒤에서 Agnai를 실행하십시오. 기본 설정은 HTTP이며 단일 포트에서 수신합니다 — localhost에는 괜찮지만 다른 작가에게 노출하는 서버에는 적합하지 않습니다. README는 프로덕션 설정을 다룹니다.',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI: 가벼운 대안',
        content:
          '**RisuAI는 SillyTavern이 과하게 느껴질 때 올바른 선택입니다.** 동일한 Tavern v2 캐릭터 카드, 더 작은 기능 표면, 로컬 웹 서버 대신 데스크톱 앱으로 패키징. 마찰 없는 첫 실행이 차별점입니다.',
        items: [
          '**설치:** [risuai.net](https://risuai.net) 웹 앱을 쓰거나 GitHub Releases에서 Windows, macOS(Apple Silicon·Intel), Linux 데스크톱 버전을 설치합니다. README에는 셀프 호스팅용 Docker 설정도 있습니다. 웹 앱과 설치 파일은 터미널이 필요 없습니다.',
          '**캐릭터 카드:** Tavern v2 + RisuAI 자체 확장 형식(더 많은 모듈 필드, 플롯 트리거). SillyTavern·Agnai 카드가 문제 없이 로드됨; RisuAI에서 만든 카드는 대부분 다른 두 곳으로 다시 이식 가능.',
          '**페르소나 시스템:** 있음, SillyTavern보다 더 단순. 채팅별 하나의 활성 페르소나, UI에서 전환 가능.',
          '**로어북 / 월드 정보:** 지원하며 재귀 스캔 설정이 있습니다. 트리거 제어는 SillyTavern이 더 많습니다.',
          '**그룹 채팅:** 네이티브; 2~4명의 캐릭터가 있는 일반적인 장면에 작동.',
          '**플러그인:** SillyTavern보다 더 작은 생태계. 코어는 서드파티 플러그인 없이 대부분의 일반적인 요구(캐릭터 편집, 샘플링 프리셋, 로어북 관리)를 커버합니다.',
          '**강점:** 입문자, 모바일 친화적인 웹 화면, SillyTavern보다 깔끔한 UI를 원하는 사용자. 감정 이미지, TTS, 내장 번역기도 있습니다. 작은 모델은 [2026년 모바일 LLM 모델](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm)을 참고하십시오.',
          '**아쉬운 점:** 확장 기능이 SillyTavern보다 적고 공식 GitHub 릴리스에 Android·iOS 패키지가 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '휴대폰에서는 risuai.net 웹 앱을 사용하십시오. risuai.net은 지원 플랫폼에 Android를 언급하지만 공식 GitHub 릴리스 v2026.10.295에는 Android·iOS 패키지가 없습니다. 앱 형태가 필요하면 아래 대안 항목의 TauriTavern이나 ChatterUI를 보십시오.',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'SillyTavern 대안: Marinara Engine, TauriTavern 등', content: '**Agnai와 RisuAI 외에 다음 대안도 많이 쓰입니다.** 정보는 각 프로젝트 저장소를 기준으로 하며 PromptQuorum은 시험하지 않았습니다.', columns: ['프로젝트', '설명', '라이선스', '최신 버전'], rows: [{ '프로젝트': '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', '설명': '에이전트가 있는 채팅·게임 엔진(베타)', '라이선스': 'AGPL-3.0', '최신 버전': '2.5.3(2026년 11월 28일)' }, { '프로젝트': '[TauriTavern](https://github.com/Darkatse/TauriTavern)', '설명': '데스크톱·모바일 네이티브 SillyTavern', '라이선스': 'AGPL-3.0', '최신 버전': '2.5.1(2026년 11월 30일)' }, { '프로젝트': '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', '설명': 'Bun 기반 SillyTavern 포크(베타)', '라이선스': 'AGPL-3.0', '최신 버전': '1.8.4(2026년 11월 25일)' }, { '프로젝트': '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', '설명': '셀프 호스팅 프런트엔드, V1~V3 카드 가져오기', '라이선스': '소스 공개, 비상업용', '최신 버전': '데스크톱 나이틀리 빌드' }, { '프로젝트': '[ChatterUI](https://github.com/Vali-98/ChatterUI)', '설명': '온디바이스 모델·API용 Android 앱', '라이선스': 'AGPL-3.0', '최신 버전': '0.10.0(2026년 9월 22일)' }, { '프로젝트': '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', '설명': '자체 스토리 UI가 있는 단일 파일 GGUF 실행기', '라이선스': 'AGPL-3.0', '최신 버전': '1.126.2(2026년 12월 4일)' }, { '프로젝트': '[Talemate](https://github.com/vegu-ai/talemate)', '설명': '세계와 게임 상태를 추적하는 서사 도구', '라이선스': 'AGPL-3.0', '최신 버전': '0.40.1(2026년 11월 21일)' }], items: ['**Marinara Engine과 SillyTavern:** 에이전트와 게임 모드를 내장으로 원하면 Marinara Engine, 확장과 프리셋에 의존하면 SillyTavern입니다.', '**바꾸기 전에:** 카드와 로어북을 내보내고 기존 설치를 남겨 둔 뒤, 새 도구에서 캐릭터 하나와 긴 채팅을 먼저 시험하십시오.', '**모델도 필요합니다:** 대부분은 프런트엔드라서 로컬 백엔드나 API 키가 없으면 답하지 않습니다.'] },
      characterCards: {
        id: 'character-cards',
        title: '캐릭터 카드 형식(Tavern v2): 공통 언어',
        content:
          '**세 인터페이스 모두 Tavern v2 캐릭터 카드 사양을 로드하므로 인터페이스 간 마이그레이션이 쉽습니다.** 카드는 메타데이터에 JSON이 임베드된 PNG 파일이며, 동일한 파일이 세 곳 어디서나 열립니다.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-character-cards-ko.svg',
        imageCaption: 'Tavern v2 캐릭터 카드 형식: PNG에 JSON 메타데이터(이름, 설명, 성격, 시나리오, 첫 메시지, 예시 대화, 시스템 프롬프트)를 담습니다. SillyTavern, Agnai, RisuAI가 읽습니다. Character Card V3는 이후의 추가 규격입니다.',
        items: [
          '**Tavern v2 카드에 포함된 것:** 이름, 설명, 성격, 시나리오, 첫 메시지, 예시 대화, 태그, 제작자 노트, 시스템 프롬프트. 선택적 필드는 로어북 항목과 캐릭터별 샘플링 설정을 커버합니다.',
          '**Character Card V3:** 2024년 공개된 후속 규격으로 에셋, 다국어 제작자 노트 등 메타데이터를 추가합니다. SillyTavern과 RisuAI에는 V3 카드를 읽는 코드가 있습니다. PromptQuorum은 Agnai가 V3 전용 필드를 어떻게 처리하는지 시험하지 않았습니다.',
          '**왜 중요한가:** 전체 커뮤니티 제작 캐릭터 생태계(chub.ai, JanitorAI 내보내기, 캐릭터 테마 Discord 서버)는 Tavern v2를 사용합니다. 다른 사람이 만든 카드가 변환 없이 인터페이스에 로드됩니다.',
          '**사양이 끝나는 곳:** Tavern v2는 정적 캐릭터 정의를 커버합니다. 장기 장면 메모리, 동적 관계 상태, 채팅별 재정의는 인터페이스별 구현입니다. 활성 채팅을 인터페이스 간에 마이그레이션하는 것은 캐릭터 카드만 마이그레이션하는 것보다 더 어렵습니다.',
          '**가져온 카드 정제:** chub.ai의 카드에는 모델 동작을 변경하는 샘플링 프리셋, 시스템 프롬프트 재정의, 또는 공격적인 jailbreak 프롬프트가 포함될 수 있습니다. 다운로드한 카드를 사용하기 전에 시스템 프롬프트와 성격 필드를 읽으십시오 — 특히 공유 서버 컨텍스트(Agnai)에서는 하나의 카드가 모든 사용자에게 영향을 미칩니다.',
          '**자신만의 카드 만들기:** 세 인터페이스 모두 카드 편집기를 갖추고 있습니다. SillyTavern의 편집기가 기능이 가장 풍부하고; RisuAI의 UI가 가장 깔끔합니다. 처음부터 만들기 전에 기존 카드 몇 개를 편집하십시오 — 예시를 보고 나면 필드의 의미론이 더 이해됩니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '가져온 커뮤니티 카드에는 숨겨진 동작이 있을 수 있습니다: 긴 jailbreak 시스템 프롬프트, 샘플링 재정의, 페르소나 모순. 첫 사용 전에 편집기에서 각 다운로드된 카드를 열고 시스템 프롬프트 필드를 읽으십시오. 공유 서버 컨텍스트(Agnai)에서는 결함 있는 카드가 모든 사용자에게 영향을 미칩니다.',
          },
        ],
      },
      models: {
        id: 'models',
        title: '인터페이스별 모델 추천',
        content:
          '**인터페이스 선택이 모델 선택을 제한하지 않습니다.** 세 가지 모두 동일한 백엔드(Ollama가 가장 일반적)를 지원하며 아래 모델 추천은 SillyTavern, Agnai, RisuAI에 동등하게 적용됩니다.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-models-ko.svg',
        imageCaption: '세 프런트엔드 공통 모델: Llama 3.3 70B(Q4_K_M 약 43GB), Qwen3 32B(약 20GB, 24GB 카드에 적합), Hermes 3 70B(거부가 적음), Command A+(218B 파라미터, 서버급 하드웨어).',
        items: [
          '**Llama 3.3 70B** — 캐릭터 작업에서 탄탄한 로컬 범용 옵션. 캐릭터 지시 따르기 잘 함, 픽션으로 프레임되면 어두운 테마 처리. Q4_K_M에서는 45GB 이상의 VRAM을 잡아야 함(파일만 약 43GB).',
          '**Qwen3 32B** — 24GB 장비용 선택입니다. Q4_K_M 다운로드는 약 20GB로, 24GB 카드에서 컨텍스트 여유가 남습니다.',
          '**Command A+** — Cohere의 218B 전문가 혼합(MoE) 모델(활성 25B)로 2026년 5월 Apache 2.0으로 공개되었습니다. 소비자용 GPU에는 너무 커서 서버 하드웨어가 있을 때만 현실적입니다.',
          '**Hermes 3(Llama 3.1 기반)** — 사용자의 지시를 따르는 데 중점을 둔 Nous Research 파인튜닝 모델로, 일반 instruct 모델보다 거부가 적습니다. Ollama에 둘 다 두고 쓰는 방식이 흔합니다.',
          '**Mistral Large** — 128K 컨텍스트를 가진 훨씬 큰 모델. 소비자용 GPU에는 들어가지 않으므로 서버 하드웨어가 있을 때만 고려.',
          '**심각한 롤플레이 작업에서 피해야 할 것:** 창의적 글쓰기 파인튜닝 없이 13B 이하 모든 것. 소형 범용 모델은 5~10번 교환 후 목소리 일관성을 잃습니다; 캐릭터가 모델의 기본 목소리로 "표류"합니다.',
          '이 옵션들의 비교 데이터는 [2026년 창의적 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing)을 참조하십시오.',
          '세 인터페이스 모두에서 작동하는 즉시 사용 가능한 시스템 프롬프트 템플릿은 [픽션 작가를 위한 로컬 LLM 프롬프트](/ko/power-local-llm/local-llm-prompts-for-fiction-writers)를 참조하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '롤플레이에서는 모델 선택만큼 샘플링 설정도 중요합니다. 온도 0.85~1.05, top-p 0.9~0.95, 반복 패널티 1.1이 시작점입니다. SillyTavern은 캐릭터별 프리셋 저장을 허용합니다; 이것을 사용하십시오 — 다른 캐릭터는 종종 다른 온도가 필요합니다(긴장된 심문 장면은 0.7이 필요하고; 초현실적인 꿈 시퀀스는 1.2가 필요).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '프라이버시: 어떤 인터페이스가 외부와 통신하는가',
        content:
          '**세 인터페이스 모두 기본적으로 텔레메트리 없이 로컬 전용입니다.** 각각의 선택적 클라우드 기능은 명시적 옵트인 뒤에 잠겨 있습니다; 공식 감사 증거가 필요하면 네트워크 모니터링으로 확인하십시오.',
        items: [
          '**SillyTavern:** 텔레메트리 없음. 통신할 수 있는 선택적 기능: 클라우드 LLM 백엔드(OpenAI, Claude 등 — 설정했을 때만), 번역 확장(기본적으로 클라우드 API 사용; 로컬로 설정 가능), Stable Diffusion 이미지 생성(로컬 SD 또는 구성된 원격 엔드포인트 사용), 웹 검색 확장(클라우드 검색 사용). 각각 옵트인이 필요하며 레이블이 표시됩니다.',
          '**Agnai:** PromptQuorum은 README에서 켜야 하는 텔레메트리 옵션을 찾지 못했습니다. 호스팅 사이트 agnai.chat에서는 채팅이 해당 서비스를 거칩니다. 내 컴퓨터에 남기려면 셀프 호스팅하십시오. 클라우드 AI 서비스는 선택 사항입니다.',
          '**RisuAI:** 텔레메트리가 없습니다. 번역, 이미지 생성, 클라우드 LLM 등은 직접 설정해야 합니다. risuai.net 웹 앱은 프로젝트가 제공하므로 프로그램까지 내 컴퓨터에 두려면 데스크톱 앱이나 셀프 호스팅을 사용하십시오.',
          '**프라이버시 주장 검증:** 설치 후 인터넷 없이 인터페이스를 실행(Wi-Fi 끄기) — 로컬 모델로 채팅 — 모든 것이 계속 작동하는지 확인. 또는 macOS에서 Little Snitch, Linux에서 Wireshark 같은 네트워크 모니터를 실행하고 채팅 세션 중 아웃바운드 연결을 관찰. 세 인터페이스 모두 기본적으로 이 테스트를 통과합니다.',
          '**프라이버시가 깨질 수 있는 곳:** 클라우드 LLM 백엔드(사용자가 설정; 프롬프트와 응답이 기기를 떠남), 클라우드 기반 번역 확장(번역하는 메시지가 서드파티에 전송됨), 원격 Stable Diffusion 엔드포인트, 웹 검색 확장. 각각은 의도적인 사용자 선택입니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '"프라이버시 중심" 로컬 인터페이스는 가리키는 백엔드만큼만 프라이빗합니다. SillyTavern을 GPT-5에 가리키면 롤플레이 프롬프트가 OpenAI로 전송됩니다; Ollama에 가리키면 모든 것이 로컬로 유지됩니다. 인터페이스 자체가 제한이 아닙니다; 모델 백엔드가 그렇습니다.',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: '결정: 어떤 인터페이스를 선택해야 하는가',
        content:
          '**세 가지 질문이 대부분의 사용자를 올바른 선택으로 이끕니다.**',
        image: '/images/sillytavern-vs-agnai-vs-risuai-decision-ko.svg',
        imageCaption: '결정 흐름: (1) 한 채팅에 여러 사람? 예: Agnai. (2) 깊은 커스터마이징? 예: SillyTavern. (3) 가장 빠른 시작? 예: RisuAI. 고민되면 SillyTavern. 카드는 셋 사이에서 옮길 수 있습니다.',
        columns: ['나의 상황', '선택'],
        rows: [
          { '나의 상황': '솔로 작가이고 깊은 커스터마이징이 필요하며 도구 학습에 시간을 투자할 의향이 있음', '선택': 'SillyTavern' },
          { '나의 상황': '공유 서버에서 다른 작가들과 캐릭터·채팅을 공유하고 싶음', '선택': 'Agnai' },
          { '나의 상황': '오늘 바로 채팅을 시작하고 싶음; SillyTavern이 과하다고 느껴짐', '선택': 'RisuAI' },
          { '나의 상황': '주로 휴대폰에서 씁니다', '선택': 'RisuAI 웹 앱, 앱이 필요하면 TauriTavern 또는 ChatterUI' },
          { '나의 상황': '3명 이상이 함께 쓰는 모임을 운영합니다', '선택': 'Agnai(공유 서버, 한 채팅에 여러 사람)' },
          { '나의 상황': '복잡한 세계 구축(로어 항목 50개 이상, 재귀 트리거)', '선택': 'SillyTavern(로어북 기능이 가장 깊음)' },
          { '나의 상황': '확신 없음', '선택': 'SillyTavern(기본). 너무 복잡하게 느껴지면 RisuAI가 더 빠른 시작(5분 설치). 카드는 이동됩니다.' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '혼자 설정이 중요하면 SillyTavern, 채팅 공유면 Agnai, 입문자는 가벼운 RisuAI입니다. 카드는 셋 사이에서 옮길 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '기본적으로 SillyTavern으로 시작하십시오. 롤플레이 인터페이스를 써본 적이 없고 너무 복잡하게 느껴진다면 RisuAI로 5분 만에 채팅을 시작할 수 있습니다. Agnai는 공유 서버 멀티유저 모드가 특별히 필요한 경우에만 사용하십시오. 세 곳 어디서나 만든 캐릭터 카드가 다른 곳에서 로드되므로 선택은 되돌릴 수 있습니다.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '확장을 설치하거나 정교한 로어북을 만들기 전에 선택한 인터페이스에서 처음 10시간의 사용을 보내십시오. 기본값 + 커뮤니티 카드 몇 개면 적합성을 평가하기 충분합니다. 조기 설정은 다음 인터페이스로의 마이그레이션이 흡수했을 마찰을 만듭니다.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '롤플레이 인터페이스 선택·사용 시 흔한 실수',
        items: [
          '**실수 1: 모델이 병목일 때 기능을 쫓는 것.** 훌륭한 인터페이스에 7B 범용 모델을 결합하면 로어북 시스템이 아무리 좋아도 평범한 대화를 생성합니다. 유능한 인터페이스를 선택하고 나머지 예산을 창의적 글쓰기 친화적인 32B+ 모델에 투자하십시오. 모델 측면은 [2026년 창의적 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing)을 참조하십시오.',
          '**실수 2: 창의적 모델에 기본 샘플링 설정 사용.** SillyTavern, Agnai, RisuAI 모두 Q&A용으로 조정된 기본값(온도 ~0.7, top-p ~0.9)으로 제공됩니다. 창의적 롤플레이는 0.85~1.05, top-p 0.9~0.95, 반복 패널티 1.1이 필요합니다. 캐릭터별 프리셋을 저장하십시오.',
          '**실수 3: 읽지 않고 커뮤니티 카드 가져오기.** chub.ai의 카드에는 기본값과 충돌하는 샘플링 재정의가 있는 2,000 토큰 jailbreak 시스템 프롬프트나 설명과 모순되는 성격 필드가 포함될 수 있습니다. 사용 전에 편집기에서 카드를 열고 시스템 프롬프트를 정제하십시오.',
          '**실수 4: 페르소나/사용자 프로필 건너뛰기.** 빈 "사용자" 페르소나는 모델이 누가 말하는지 알 닻이 없다는 것을 의미합니다. 이름, 나이, 기본 상황이 있는 단락 하나의 페르소나조차 기본 빈 사용자보다 극적으로 더 몰입감 있는 장면을 생성합니다.',
          '**실수 5: 카드 대신 채팅 창에서 편집.** "재생성" 또는 "수정 요청"을 통해 모델 출력을 조정하면 모델에 글쓰기를 요청하는 습관이 생깁니다. 편집 사항을 캐릭터 카드나 시스템 프롬프트에 다시 저장하십시오; 다음 세션은 더 높은 수준에서 시작합니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SillyTavern 문서](https://docs.sillytavern.app/) — 설치, 캐릭터 카드, 로어북, 확장, 샘플링 프리셋.',
          '[SillyTavern GitHub 리포지토리](https://github.com/SillyTavern/SillyTavern) — 소스, 릴리스 노트, 커뮤니티 확장.',
          '[Agnai GitHub 리포지토리](https://github.com/agnaistic/agnai) — 설치, 멀티유저 서버 설정, 캐릭터 카드 사양.',
          '[RisuAI GitHub 리포지토리](https://github.com/kwaroran/RisuAI) — 설치, 플러그인 시스템, 릴리스.',
          '[Tavern v2 캐릭터 카드 사양](https://github.com/malfoyslastname/character-card-spec-v2) — 인터페이스 간 호환 캐릭터 카드 형식.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '2026년 최고의 로컬 롤플레이 인터페이스는 무엇입니까?',
            a: '혼자 쓰는 대부분에게는 SillyTavern입니다. 조절이 세밀하고 커뮤니티와 확장 기능이 큽니다. 여러 사람이 한 채팅에서 써야 하면 Agnai, 가장 가볍게 시작하려면 RisuAI입니다. 셋 다 Tavern v2 카드를 읽고 로컬 백엔드에 연결되므로 나중에 바꾸기 쉽습니다.',
          },
          {
            q: 'SillyTavern, Agnai, RisuAI가 동일한 캐릭터 카드를 사용할 수 있습니까?',
            a: '네. 세 가지 모두 JSON이 임베드된 PNG인 Tavern v2 캐릭터 카드 사양을 로드합니다. SillyTavern에서 만든 카드는 변환 없이 Agnai·RisuAI에서 열리며, 반대도 마찬가지입니다. RisuAI는 선택적 필드로 형식을 확장하지만 RisuAI의 Tavern v2 카드는 여전히 SillyTavern·Agnai에서 확장 필드가 무시된 채로 로드됩니다. 인터페이스 간 마이그레이션이 쉽습니다.',
          },
          {
            q: '이 인터페이스들이 채팅을 클라우드 서버로 전송합니까?',
            a: 'Ollama 같은 로컬 백엔드로 직접 실행하면 기본적으로 보내지 않습니다. 채팅, 카드, 로어북은 내 컴퓨터와 브라우저에 남습니다. 클라우드 LLM, 번역, 이미지 생성, 웹 검색은 설정한 경우에만 데이터를 보냅니다. 호스팅 버전(risuai.net, agnai.chat)은 웹 서비스이므로 약관을 확인하십시오. 감사 수준의 증거가 필요하면 네트워크 모니터로 확인하십시오.',
          },
          {
            q: '롤플레이에 어떤 모델을 사용해야 합니까?',
            a: '하드웨어가 되면 Llama 3.3 70B가 무난한 선택입니다(Q4_K_M 약 43GB). 24GB 카드에서는 Qwen3 32B가 가볍습니다. instruct 모델이 허구의 성인 장면을 거부하면 같은 Ollama에서 Hermes 3(Llama 3.1 기반)를 써 보십시오. 창작 파인튜닝이 없는 13B 미만 모델은 캐릭터 말투를 금방 잃는 편입니다. [2026년 창작용 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing)을 참고하십시오.',
          },
          {
            q: 'SillyTavern은 성인 롤플레이 전용입니까?',
            a: '아니요. SillyTavern은 캐릭터 카드, 페르소나 관리, 로어북을 갖춘 범용 채팅 인터페이스입니다 — 많은 대화나 캐릭터 중심의 모든 창의적 작업에 유용합니다. 많은 작가들이 비성인 픽션 작성, 멀티캐릭터 장면, 장기 프로젝트의 목소리 일관성 작업, 스크립팅 연습, 게임 내러티브 작성에 사용합니다. 커뮤니티 캐릭터 생태계([chub.ai](https://chub.ai))는 성인 콘텐츠를 포함하지만 이에 국한되지 않습니다.',
          },
          {
            q: '친구들과 캐릭터를 어떻게 공유합니까?',
            a: '세 가지 옵션이 있습니다. (1) 캐릭터 카드를 PNG로 내보내고 파일을 전송 — 세 인터페이스 모두에서 작동합니다. (2) 공유 캐릭터뿐만 아니라 협업 채팅을 원한다면 Agnai의 공유 서버 모드 사용. (3) 공개 릴리스를 원한다면 chub.ai 또는 유사한 리포지토리에 카드 게시. 대부분의 작가 그룹은 옵션 1(파일 공유) + 조율을 위한 Discord 채널 방식을 선호합니다; 옵션 2는 같은 채팅을 적극적으로 공동 작성하는 그룹에 적합합니다.',
          },
          {
            q: '이 인터페이스들이 iPad나 Android에서 작동합니까?',
            a: 'SillyTavern은 Android에서 Termux로 실행합니다(터미널 설치, 브라우저 UI). RisuAI는 휴대폰 브라우저에서 웹 앱으로 쓸 수 있으며 공식 GitHub 릴리스에 Android·iOS 패키지는 없습니다. Agnai는 모바일 브라우저에서 실행됩니다. 앱 형태로는 TauriTavern이 Android APK와 iOS TestFlight 빌드를, ChatterUI가 Android APK를 제공합니다.',
          },
          {
            q: '여러 사용자를 위한 공유 백엔드를 사용할 수 있습니까?',
            a: '두 가지 의미에서 가능합니다. 모델만 공유하려면 여러 프런트엔드나 사람이 하나의 Ollama 서버를 사용합니다. 채팅을 공유하려면 한 대화에 여러 사람이 참여하는 Agnai를 사용합니다. SillyTavern의 다중 사용자 모드(config.yaml의 `enableUserAccounts`)는 사용자별 설정과 데이터를 분리하며, 공개 서버나 신뢰할 수 없는 사용자에게 쓰지 말라고 문서가 경고합니다. RisuAI는 멀티유저 룸을 제공합니다.',
          },
          {
            q: '어떤 것이 로어북 지원이 가장 뛰어납니까?',
            a: '셋 중 SillyTavern의 로어북 제어가 가장 세밀합니다. 재귀 스캔, 키워드 우선순위, 조건 트리거, 캐릭터별 범위, 정규식 키를 지원합니다. RisuAI도 재귀 스캔을 지원합니다. Agnai 메모리 북에는 재귀 스캔이 없습니다. 복잡한 세계관은 SillyTavern부터 시작하십시오.',
          },
          {
            q: '로컬 백엔드에서 그룹 채팅이 안정적입니까?',
            a: '그룹 채팅은 잘 동작하며 결과는 주로 모델에 달려 있습니다. 13B 미만 모델은 목소리가 비슷해지기 쉽습니다. 발화 순서 제어는 SillyTavern이 가장 많고, Agnai는 여러 사람이 참여할 수 있으며, RisuAI는 한 채팅에서 여러 캐릭터를 지원합니다.',
          },
          {
            q: 'TauriTavern은 SillyTavern과 다른가요?',
            a: 'TauriTavern은 SillyTavern을 네이티브 앱으로 만든 것입니다. 프런트엔드는 원본 그대로(1.19.1과 동기화)이고 Node.js 백엔드를 Rust와 Tauri로 다시 작성했습니다. 2.5.1 버전(2026년 11월 30일)은 Windows, macOS, Linux, Android, iOS(TestFlight)용입니다. 독립 AGPL-3.0 프로젝트이며 공식 클라이언트가 아니고 Node 전용 서버 플러그인은 지원하지 않습니다. PromptQuorum은 시험하지 않았습니다.',
          },
          {
            q: 'Marinara Engine은 SillyTavern의 대안입니까?',
            a: '그렇습니다. [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)은 AGPL-3.0 라이선스의 별도 채팅·롤플레이·게임 엔진입니다. 같은 이름의 SillyTavern 프리셋 묶음은 제작자가 배포하는 설정 파일일 뿐입니다. 2.5.3 버전(2026년 11월 28일)은 Windows 설치 파일, Docker, Android 부트스트랩 APK를 제공하고 Ollama, LM Studio, KoboldCpp, 클라우드 API에 연결합니다. 에이전트와 게임 모드가 있으며 프로젝트는 베타 소프트웨어라고 밝힙니다. PromptQuorum은 시험하지 않았습니다.',
          },
            { q: 'RisuAI는 로컬 모델과 이미지 생성을 지원합니까?', a: '지원합니다. RisuAI는 Ollama 등 로컬 서버를 포함해 원하는 백엔드에 연결하는 프런트엔드이며, 직접 설정한 이미지 생성 서비스를 쓰는 항목이 있습니다. 모델을 직접 실행하지 않으므로 하드웨어 요구 사항은 백엔드에 따릅니다. [RisuAI 리뷰](/ko/power-local-llm/risuai-review)를 참고하십시오.' },
            { q: '인터페이스는 어떤 언어를 지원합니까?', a: 'RisuAI 소스에는 영어, 한국어, 중국어 간체·번체, 독일어, 스페인어, 베트남어 인터페이스 파일이 있고 일본어는 없습니다. 내장 번역기로 메시지를 번역할 수 있습니다. SillyTavern에는 한국어와 일본어를 포함한 여러 언어 파일이 있습니다.' },
            { q: 'SillyTavern과 Character.AI의 차이는 무엇입니까?', a: 'Character.AI는 자체 모델을 쓰는 호스팅 서비스입니다. SillyTavern은 직접 실행하는 자유 소프트웨어로, 로컬이나 클라우드의 원하는 모델에 연결합니다. 로컬 백엔드를 쓰면 채팅이 내 하드웨어에 남지만 설치, 모델 선택, 업데이트를 직접 해야 합니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Rin Chat 리뷰](/ko/power-local-llm/rin-chat-review) — SillyTavern 캐릭터 카드를 열고 게임 마스터용 주사위를 더한 Windows·Linux용 무료 비공개 소스 데스크톱 앱입니다.',
          '[RisuAI 리뷰](/ko/power-local-llm/risuai-review) — 브라우저 우선 프론트엔드의 다운로드 링크, OS별 설치 단계, 시스템 요구사항.',
          '[SillyTavern 리뷰](/ko/local-llms/sillytavern-review) — 세 프론트엔드 중 설정 폭이 가장 넓은 SillyTavern의 무료 다운로드, OS별 설치 단계, 시스템 요구사항.',
          "[Backyard AI 리뷰: 로컬 AI 캐릭터 채팅과 롤플레이 (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay) — 서비스가 종료되었습니다. 리뷰에서 경위를 설명합니다.",
          '[2026년 창의적 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing) — 모델 측면; 이 가이드에서 권장된 옵션들의 직접 비교.',
          '[창의적 글쓰기를 위한 무검열 로컬 LLM: 윤리·법적 측면·모범 사례](/ko/power-local-llm/uncensored-local-llm-creative-writing-ethics) — 무검열 파생 모델(Hermes 3, Dolphin 3.0)이 올바른 선택인 경우와 법적 경계.',
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms) — 더 넓은 모델 개요; 이 인터페이스들 뒤에 설치할 모델 선택 시 유용.',
          '[Ollama vs LM Studio](/ko/local-llms/ollama-vs-lm-studio) — 이 인터페이스들과 함께 가장 많이 사용되는 두 백엔드; 무엇을 먼저 설치할지.',
          '[페르소나 프롬프팅](/ko/prompt-engineering/persona-prompting) — 캐릭터 목소리를 위한 시스템 프롬프트 구조; 세 인터페이스 모두에서 작동.',
          '[온도와 Top-P: AI 창의성 제어](/ko/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 이 인터페이스들이 지원하는 캐릭터별 프리셋을 위한 샘플링 가이드.',
          '[픽션 작가를 위한 로컬 LLM 프롬프트](/ko/power-local-llm/local-llm-prompts-for-fiction-writers) — 캐릭터 기반 픽션을 위한 즉시 사용 가능한 시스템 프롬프트 템플릿; SillyTavern, Agnai, RisuAI에서 작동.',
          '[2026년 모바일 LLM 모델](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 소형 기기와 일반 하드웨어용 모델 추천.',
          '[SillyTavern으로 중국어 롤플레이 설정](/ko/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern: 중국어 롤플레이를 위한 캐릭터 카드 설정.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI: Melhor interface de roleplay local (2026)',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI: qual escolher? (2026)',
    intro:
      'SillyTavern, Agnai e RisuAI são três interfaces de roleplay de código aberto consolidadas para LLMs locais em 2026. Cada uma funciona com Ollama, llama.cpp ou um endpoint compatível com a OpenAI, e cada uma aposta em uma densidade de recursos diferente. O SillyTavern é a escolha de personalização profunda; o Agnai foi feito para conversas com várias pessoas e vários bots; o RisuAI é a alternativa leve quando o SillyTavern parece exagerado. Este guia compara cartões de personagem, personas, livros de lore, chat em grupo, modelos, privacidade e plataformas, e apresenta outras alternativas ao SillyTavern, como Marinara Engine e TauriTavern.',
    metaDescription: 'SillyTavern para personalizar a fundo, Agnai para multiusuário, RisuAI como opção leve. Cartões, lorebooks, chat em grupo e privacidade comparados.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-pt.webp',
    twitterDescription:
      '3 interfaces de roleplay local comparadas: SillyTavern (personalização profunda), Agnai (multiusuário), RisuAI (alternativa leve). Cartões de personagens, livros de lore, chat em grupo, privacidade.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Escritores de roleplay, designers de personagens, colaboradores de ficção e equipes de escrita criativa que executam LLMs locais via interfaces de chat dedicadas com cartões de personagens, gestão de personas e cenas em grupo.',
    readTime: '13 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'interface de roleplay local',
    targetKeywords: [
      'sillytavern vs agnai',
      'agnai vs risuai',
      'melhor ui de roleplay local',
      'sillytavern configurar ollama',
      'cartão de personagem llm local',
      'risuai vs sillytavern',
    ],
    leadAnswerBlock:
      '**O SillyTavern é a escolha padrão para a maioria dos usuários solo: controle detalhado de cartões e livros de lore, muitas extensões e uma grande comunidade. O Agnai é a escolha quando várias pessoas precisam escrever no mesmo chat. O RisuAI é a opção leve, com app web em risuai.net e instaladores para desktop. Os três leem cartões Tavern v2 e podem se conectar ao Ollama ou a outros backends locais. Escolha pelo seu modo de trabalho: personalização solo → SillyTavern; chats compartilhados → Agnai; início mais rápido → RisuAI.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor interface de roleplay com LLM local em 2026: SillyTavern, Agnai ou RisuAI?',
        answer:
          'O SillyTavern é a escolha padrão para a maioria: os controles mais detalhados, grande comunidade e muitas extensões. O Agnai foi feito para conversas com várias pessoas e vários bots. O RisuAI é a alternativa leve para quem acha o SillyTavern exagerado. Os três são de código aberto, leem cartões Tavern v2 e se conectam a backends locais como o Ollama. O SillyTavern também tem um modo multiusuário, mas cada pessoa fica com dados separados, sem chat compartilhado. A decisão depende do seu modo de trabalho; a qualidade das respostas depende principalmente do modelo.',
        bullets: [
          'SillyTavern — recursos mais profundos, comunidade grande, opção padrão para usuários solo com necessidades de personalização.',
          'Agnai — feito para conversas em grupo com várias pessoas e bots; escolha para escrever em conjunto.',
          'RisuAI — a mais leve das três; escolha quando a densidade de recursos do SillyTavern é o obstáculo.',
          'As três falam cartões de personagens Tavern v2; cartões de uma funcionam nas outras.',
          'As três se conectam ao Ollama, llama.cpp, LM Studio, vLLM e qualquer endpoint compatível com OpenAI.',
          'As três são open source e rodam completamente localmente; sem telemetria por padrão em nenhuma.',
          'Recomendações de modelos: Llama 3.3 70B (sólida opção geral), Hermes 3 (menos recusas), Qwen3 32B (opção padrão para rigs de 24 GB).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Principais destaques', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Como testamos', anchor: '#how-we-tested' },
      { label: 'Comparativo das três interfaces', anchor: '#comparison' },
      { label: 'SillyTavern: análise em profundidade', anchor: '#sillytavern' },
      { label: 'Agnai: análise em profundidade', anchor: '#agnai' },
      { label: 'RisuAI: análise em profundidade', anchor: '#risuai' },
      { label: 'Alternativas ao SillyTavern: Marinara Engine, TauriTavern e mais', anchor: '#alternatives' },
        { label: 'Formato de cartão de personagem (Tavern v2)', anchor: '#character-cards' },
      { label: 'Recomendações de modelos por interface', anchor: '#models' },
      { label: 'Privacidade: qual interface chama de volta à casa', anchor: '#privacy' },
      { label: 'Decisão: escolha sua interface', anchor: '#decision' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Em 2026, o SillyTavern é a escolha padrão para a maioria dos usuários solo.** Controle detalhado de cartões e livros de lore, um grande ecossistema de extensões e muitos ajustes.',
          '**O Agnai é a escolha para escrever em conjunto.** Nas conversas em grupo, várias pessoas conversam com vários bots. O SillyTavern oferece contas separadas e o RisuAI salas multiusuário, mas o Agnai foi projetado para esse uso.',
          '**O RisuAI é a alternativa leve.** Mesmo suporte a cartões Tavern v2, app web em risuai.net e instaladores para Windows, macOS e Linux.',
          '**As três falam a especificação de cartões de personagens Tavern v2.** Um cartão criado no SillyTavern funciona no Agnai e no RisuAI sem conversão.',
          '**As três se conectam com Ollama, llama.cpp, LM Studio e qualquer endpoint compatível com OpenAI.**',
          '**Privacidade: as três rodam completamente localmente sem telemetria por padrão.**',
          '**A escolha do modelo é mais importante do que a escolha da interface.** Uma ótima interface com um modelo de propósito geral pequeno produz diálogos planos; uma interface básica com Llama 3.3 70B produz cenas animadas.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-pt.webp',
        imageCaption: 'Tempo de configuração e instalação: SillyTavern 15 minutos (git clone + npm), Agnai usuário único 10 minutos (npm), Agnai servidor compartilhado 30 minutos (+ MongoDB + autenticação), RisuAI 5 minutos (baixe o app de desktop, sem terminal). Usuários iniciantes: RisuAI é o mais rápido.',
        items: [
          '**SillyTavern** — Node.js + UI no navegador, hospedado localmente. Personalização mais profunda, comunidade grande.',
          '**Agnai** — Node.js + interface no navegador; local ou como servidor compartilhado. Feito para chats com vários usuários e bots.',
          '**RisuAI** — app web e app desktop em Tauri; menos recursos e primeira execução simples.',
          '**Especificação de cartões de personagens:** as três carregam Tavern v2 (o padrão); totalmente compatíveis entre si.',
          '**Backends de modelos:** Ollama, llama.cpp, LM Studio, vLLM, qualquer endpoint compatível com OpenAI, além de APIs na nuvem (opcionais).',
          '**Privacidade por padrão:** apenas local, sem telemetria, sem análises em nenhuma das três por padrão.',
          '**Plataformas:** SillyTavern e Agnai rodam no macOS, Windows e Linux; o SillyTavern também no Android via Termux. O RisuAI oferece instaladores para Windows, macOS e Linux e um app web; o lançamento oficial não tem pacote para Android nem iOS.',
            '**Última atualização dos projetos:** SillyTavern 1.19.1 (19 de novembro de 2026), RisuAI v2026.10.295 (9 de novembro de 2026, com commits em 11 de dezembro de 2026), Agnai último commit em 25 de novembro de 2026.',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Como testamos',
        content:
          'Os veredictos deste guia se baseiam no uso prático das três interfaces, não na comparação de listas de recursos.',
        items: [
          '**Versões:** SillyTavern 1.x (branch estável), Agnai última versão estável, RisuAI última versão de desktop (maio 2026).',
          '**Backend:** Ollama 0.5+ executando Llama 3.3 70B Q4_K_M como modelo de teste principal nas três interfaces.',
          '**Cenários de teste:** cartão de personagem Tavern v2 idêntico carregado nas três interfaces; mesmos 5 prompts de conversa executados em cada uma; cena de chat em grupo com 3 personagens; livro de lore com 25 entradas; importação de preset de amostragem de um arquivo de preset de terceiros.',
          '**Tempo de instalação:** mediana de 3 instalações novas por interface na mesma máquina.',
          '**Avaliação de recursos:** as capacidades descritas como "mais simples" ou "limitadas" refletem o comportamento observável nos cenários de teste, não as afirmações da documentação.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativo das três interfaces',
        content:
          '**Mesmos cartões de personagens, mesmos backends de modelos — diferente densidade de recursos e usuário alvo.** A tabela a seguir mapeia as diferenças relevantes para a decisão.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-comparison-hero-pt.webp',
        imageCaption: 'Comparação de recursos: o SillyTavern oferece os livros de lore e extensões mais detalhados. O Agnai foi feito para chats em grupo com várias pessoas. O RisuAI é o começo mais simples, com app web e instaladores. Os três leem cartões Tavern v2.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern é a escolha de personalização profunda para uso solo; Agnai, a de chats compartilhados; RisuAI, a opção leve para começar. Os três leem cartões Tavern v2 e se conectam a backends locais.',
          },
          {
            type: 'plain-terms',
            text: 'Escolha SillyTavern a menos que você tenha uma razão específica para não fazê-lo — é a que oferece mais configurações entre as três. Escolha Agnai se quiser compartilhar um servidor com outros escritores. Escolha RisuAI se SillyTavern parece excessivo e você quer começar a conversar em 5 minutos. Trocar depois é simples porque as três carregam os mesmos cartões de personagens.',
          },
        ],
        columns: ['Recurso', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { 'Recurso': 'Superfície principal', 'SillyTavern': 'Node.js local + navegador', 'Agnai': 'Node.js local + navegador, ou servidor compartilhado', 'RisuAI': 'App web, desktop Tauri ou auto-hospedado' },
          { 'Recurso': 'Tempo de configuração (primeira execução)', 'SillyTavern': '~15 minutos', 'Agnai': '~10 minutos (usuário único); ~30 minutos (servidor)', 'RisuAI': '~5 minutos' },
          { 'Recurso': 'Cartões de personagens', 'SillyTavern': 'Tavern v2 (especificação completa) + extensões', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + formato próprio' },
          { 'Recurso': 'Persona / perfil de usuário', 'SillyTavern': 'Nativo, múltiplas personas, por personagem', 'Agnai': 'Nativo, multiusuário', 'RisuAI': 'Nativo, mais simples' },
          { 'Recurso': 'Livros de lore / world info', 'SillyTavern': 'Nativo, muito flexível (varredura recursiva)', 'Agnai': 'Livros de memória nativos, sem varredura recursiva', 'RisuAI': 'Nativo, com varredura recursiva' },
          { 'Recurso': 'Chat em grupo (múltiplos personagens)', 'SillyTavern': 'Nativo, maduro', 'Agnai': 'Nativo', 'RisuAI': 'Nativo, mais simples' },
          { 'Recurso': 'Multiusuário / servidor compartilhado', 'SillyTavern': 'Contas separadas, sem chats compartilhados', 'Agnai': 'Sim, várias pessoas em um chat', 'RisuAI': 'Salas multiusuário' },
          { 'Recurso': 'Extensões / plugins', 'SillyTavern': 'Ecossistema amplo (regex, presets, UIs personalizadas)', 'Agnai': 'Menor', 'RisuAI': 'Sistema de plugins, biblioteca menor' },
          { 'Recurso': 'Compatibilidade de backends', 'SillyTavern': 'Ollama, llama.cpp, LM Studio, vLLM, compatível com OAI, KoboldAI, Aphrodite', 'Agnai': 'Ollama, llama.cpp, LM Studio, compatível com OAI', 'RisuAI': 'Ollama, llama.cpp, LM Studio, compatível com OAI' },
          { 'Recurso': 'Telemetria por padrão', 'SillyTavern': 'Nenhuma', 'Agnai': 'Nenhuma', 'RisuAI': 'Nenhuma' },
          { 'Recurso': 'Melhor para', 'SillyTavern': 'Usuários solo buscando personalização profunda', 'Agnai': 'Servidores compartilhados, colaboração multiusuário', 'RisuAI': 'Usuários iniciantes, configuração mais leve' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A decisão depende mais do seu fluxo de trabalho do que da qualidade: com o mesmo modelo e o mesmo cartão as respostas são parecidas, embora cada interface monte o prompt de um jeito. Escolha pelo modo como você escreve: sozinho com ajustes profundos, com colaboradores em um chat ou rápido em um app web ou desktop.',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern: a opção padrão de personalização profunda',
        content:
          '**SillyTavern é a interface com mais configurações entre as três.** Tem uma comunidade grande, recursos detalhados de cartões de personagens e muitas extensões.',
        items: [
          '**Instalação:** `git clone` do repositório, `npm install`, `npm start`. O servidor local roda em `http://localhost:8000`. Multiplataforma — macOS, Windows, Linux e Termux no Android.',
          '**Cartões de personagens:** especificação completa Tavern v2. Importação por arrastar e soltar (PNG com JSON embutido), navegar e editar campos na UI, exportar de volta para PNG.',
          '**Livros de lore / world info:** o mais flexível dos três. Suporta varredura recursiva (entradas que acionam outras entradas), prioridade de palavras-chave, gatilhos condicionais e escopos por personagem.',
          '**Chat em grupo:** implementação multi-personagem madura. Define quais personagens estão na cena, estabelece a ordem de turnos ou turnos dirigidos pelo modelo.',
          '**Extensões:** substituição regex (sanitizar a saída do modelo antes de exibi-la), presets (configurações de amostragem por personagem), integração com Stable Diffusion, tradução, busca na web, UIs personalizadas.',
          '**Onde brilha:** roleplay solo, projetos pessoais de longa duração, necessidades de personalização profunda, construção de mundos complexos.',
          '**Onde deixa a desejar:** o modo multiusuário separa contas em vez de compartilhar chats e, segundo a documentação do SillyTavern, as senhas não são um recurso de segurança; a quantidade de ajustes pode assustar no começo.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Comece com os presets padrão do SillyTavern e um ou dois cartões de personagens do chub.ai ou da comunidade do SillyTavern. Resista ao impulso de instalar extensões antes das primeiras 10 horas de uso — a maioria dos usuários nunca precisa de mais do que os padrões, a substituição regex e uma extensão de tradução.',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai: a opção multiusuário',
        content:
          '**O Agnai foi projetado para chats com vários usuários e bots.** As mesmas bases de cartões do SillyTavern, menos personalização e um modo servidor em que várias pessoas participam de uma conversa.',
        items: [
          '**Instalação (local):** `npm install agnai -g` e depois `agnai`; ele roda em `http://localhost:3001`. MongoDB e Redis são opcionais. Sem banco de dados, funciona só no modo convidado.',
          '**Instalação (servidor compartilhado):** adicione o MongoDB para ativar contas de usuário e posse compartilhada de personagens e chats. O README também traz um arquivo Docker Compose com MongoDB.',
          '**Cartões de personagens:** Tavern v2; importação/exportação completa.',
          '**Sistema de personas:** multiusuário nativo. Cada usuário tem personas; o usuário escolhe qual persona está ativa em cada chat.',
          '**Livros de lore / world info:** presentes, menos poderosos do que os do SillyTavern.',
          '**Chat em grupo:** nativo, mais simples do que o do SillyTavern. Funciona para o caso comum de 2 a 4 personagens em uma cena.',
          '**Onde brilha:** servidores compartilhados (grupos de escrita, círculos de amigos, pequenas comunidades que compartilham personagens), roleplay colaborativo.',
          '**Onde falha:** menor ecossistema de extensões do que SillyTavern; a recursão de livros de lore é limitada.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para um servidor compartilhado, rode o Agnai atrás de um proxy reverso (Caddy é o mais simples) com TLS. A configuração padrão é HTTP e escuta em uma única porta — OK para localhost, mas não para um servidor que você expõe a outros escritores.',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI: a alternativa mais leve',
        content:
          '**RisuAI é a escolha certa quando SillyTavern parece excessivo.** Mesmos cartões de personagens Tavern v2, menor superfície de recursos, empacotado como app de desktop em vez de servidor web local.',
        items: [
          '**Instalação:** use o app web em [risuai.net](https://risuai.net) ou instale a versão desktop para Windows, macOS (Apple Silicon e Intel) ou Linux pelo GitHub Releases. O README documenta também uma configuração Docker para auto-hospedagem. Não é preciso terminal para o app web ou os instaladores.',
          '**Cartões de personagens:** Tavern v2 mais o formato estendido próprio do RisuAI. Os cartões do SillyTavern e do Agnai carregam sem problemas.',
          '**Sistema de personas:** presente, mais simples do que o do SillyTavern.',
          '**Livros de lore / world info:** presentes, com opção de varredura recursiva. O SillyTavern oferece mais controles de ativação.',
          '**Chat em grupo:** nativo; funciona para cenas típicas de 2 a 4 personagens.',
          '**Plugins:** menor ecossistema do que o do SillyTavern.',
          '**Onde se destaca:** iniciantes, quem quer uma interface web adaptada ao celular e um visual mais limpo que o do SillyTavern. Também tem imagens de emoção, TTS e tradutores integrados. Modelos pequenos para hardware modesto: [Melhores modelos LLM móveis em 2026](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
          '**Onde deixa a desejar:** menos extensões que o SillyTavern e nenhum pacote para Android ou iOS no lançamento oficial do GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No celular, use o app web em risuai.net. O site risuai.net cita o Android entre as plataformas, mas o lançamento oficial v2026.10.295 no GitHub não traz pacote para Android nem iOS. Para um app empacotado, veja TauriTavern ou ChatterUI na seção de alternativas.',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'Alternativas ao SillyTavern: Marinara Engine, TauriTavern e mais', content: '**Além de Agnai e RisuAI, estas são outras alternativas comuns ao SillyTavern.** As informações vêm dos repositórios dos projetos; a PromptQuorum não os testou.', columns: ['Projeto', 'O que é', 'Licença', 'Versão mais recente'], rows: [{ Projeto: '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', 'O que é': 'Mecanismo de chat, roleplay e jogo com agentes (beta)', 'Licença': 'AGPL-3.0', 'Versão mais recente': '2.5.3 (28 de novembro de 2026)' }, { Projeto: '[TauriTavern](https://github.com/Darkatse/TauriTavern)', 'O que é': 'SillyTavern como app nativo de desktop e celular', 'Licença': 'AGPL-3.0', 'Versão mais recente': '2.5.1 (30 de novembro de 2026)' }, { Projeto: '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', 'O que é': 'Fork do SillyTavern com runtime Bun (beta)', 'Licença': 'AGPL-3.0', 'Versão mais recente': '1.8.4 (25 de novembro de 2026)' }, { Projeto: '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', 'O que é': 'Interface auto-hospedada; importa cartões V1 a V3', 'Licença': 'Código disponível, não comercial', 'Versão mais recente': 'Builds nightly para desktop' }, { Projeto: '[ChatterUI](https://github.com/Vali-98/ChatterUI)', 'O que é': 'App Android para modelos locais ou APIs', 'Licença': 'AGPL-3.0', 'Versão mais recente': '0.10.0 (22 de setembro de 2026)' }, { Projeto: '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', 'O que é': 'Executor GGUF em um arquivo com interface própria', 'Licença': 'AGPL-3.0', 'Versão mais recente': '1.126.2 (4 de dezembro de 2026)' }, { Projeto: '[Talemate](https://github.com/vegu-ai/talemate)', 'O que é': 'Narração com acompanhamento do mundo e do jogo', 'Licença': 'AGPL-3.0', 'Versão mais recente': '0.40.1 (21 de novembro de 2026)' }], items: ['**Marinara Engine ou SillyTavern:** escolha o Marinara Engine se quiser agentes e modo de jogo embutidos; o SillyTavern se você depende das extensões e presets dele.', '**Antes de trocar:** exporte cartões e livros de lore, mantenha a instalação antiga e teste primeiro um personagem e um chat longo na nova ferramenta.', '**Lembre-se do modelo:** a maioria são interfaces. Sem backend local ou chave de API, nada responde.'] },
      characterCards: {
        id: 'character-cards',
        title: 'Formato de cartão de personagem (Tavern v2): a língua franca',
        content:
          '**As três interfaces carregam a especificação de cartões de personagens Tavern v2, tornando trivial a migração entre elas.** Um cartão é um PNG com JSON embutido nos metadados; o mesmo arquivo abre em qualquer uma das três.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-character-cards-pt.svg',
        imageCaption: 'Formato de cartão Tavern v2: um PNG com metadados JSON embutidos com nome, descrição, personalidade, cenário, primeira mensagem, diálogo de exemplo e prompt de sistema. SillyTavern, Agnai e RisuAI o leem. O Character Card V3 é uma especificação posterior e aditiva.',
        items: [
          '**O que contém um cartão Tavern v2:** nome, descrição, personalidade, cenário, primeira mensagem, diálogo de exemplo, tags, notas do criador e um prompt do sistema. Os campos opcionais cobrem entradas de livros de lore e configurações de amostragem específicas do personagem.',
          '**Character Card V3:** especificação posterior (publicada em 2024) que adiciona recursos, notas do criador em vários idiomas e mais metadados. SillyTavern e RisuAI têm código para ler cartões V3. A PromptQuorum não testou como o Agnai trata os campos exclusivos da V3.',
          '**Por que importa:** todo o ecossistema de personagens criados pela comunidade (chub.ai, exportações do JanitorAI) usa Tavern v2. Um cartão criado por outra pessoa carrega na sua interface sem conversão.',
          '**Onde a especificação termina:** Tavern v2 cobre a definição estática do personagem. A memória de cena de longa duração, o estado de relacionamento dinâmico e as substituições específicas do chat são implementações por interface.',
          '**Sanitizar cartões importados:** um cartão do chub.ai pode incluir presets de amostragem, substituições do prompt do sistema ou prompts de jailbreak agressivos que alteram o comportamento do modelo. Leia os campos do prompt do sistema e da personalidade antes de usar um cartão baixado.',
            '**Criando seu próprio cartão:** as três interfaces têm editor de cartões. Edite alguns cartões existentes antes de criar do zero; o sentido dos campos fica mais claro com exemplos.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Os cartões comunitários importados podem vir com comportamentos ocultos: prompts do sistema de jailbreak longos, substituições de amostragem, contradições de persona. Abra cada cartão baixado no editor antes do primeiro uso e leia o campo do prompt do sistema. Em um contexto de servidor compartilhado (Agnai), um cartão defeituoso afeta todos os usuários.',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Recomendações de modelos por interface',
        content:
          '**A escolha de interface não limita a escolha de modelo.** As três falam os mesmos backends — Ollama é o mais comum — e as recomendações de modelos abaixo se aplicam igualmente ao SillyTavern, Agnai e RisuAI.',
        image: '/images/sillytavern-vs-agnai-vs-risuai-models-pt.svg',
        imageCaption: 'Modelos para as três interfaces: Llama 3.3 70B (cerca de 43 GB em Q4_K_M), Qwen3 32B (cerca de 20 GB, cabe em uma placa de 24 GB), Hermes 3 70B (menos recusas), Command A+ (218B parâmetros, hardware de servidor).',
        items: [
          '**Llama 3.3 70B** — uma sólida opção local geral para trabalho com personagens. Segue bem a direção do personagem. Reserve 45 GB de VRAM ou mais em Q4_K_M (só o arquivo tem cerca de 43 GB).',
          '**Qwen3 32B** — a escolha para máquinas de 24 GB. O download em Q4_K_M tem cerca de 20 GB e deixa espaço para contexto em uma placa de 24 GB.',
          '**Command A+** — modelo mixture-of-experts da Cohere com 218B parâmetros (25B ativos), lançado em maio de 2026 sob Apache 2.0. É grande demais para uma GPU de consumo; só faz sentido com hardware de servidor.',
          '**Hermes 3 (base Llama 3.1)** — ajuste da Nous Research que prioriza seguir as instruções do usuário e, por isso, recusa menos que um modelo instruct comum. Manter um instruct e o Hermes lado a lado no Ollama é comum.',
          '**Mistral Large** — um modelo bem maior com 128K de contexto. Não cabe em GPUs de consumo; considere-o só com hardware de servidor.',
          '**Evitar para trabalho de roleplay sério:** qualquer coisa abaixo de 13B sem ajuste fino de escrita criativa.',
            'Para a comparação direta dessas opções, veja [Melhores LLMs locais para escrita criativa 2026](/pt/power-local-llm/best-local-llm-creative-writing).',
            'Para modelos de prompt de sistema prontos para as três interfaces, veja [Prompts de LLM local para escritores de ficção](/pt/power-local-llm/local-llm-prompts-for-fiction-writers).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As configurações de amostragem importam tanto quanto a escolha do modelo para roleplay. Temperatura 0,85–1,05, top-p 0,9–0,95, penalidade de repetição 1,1 são o ponto de partida. SillyTavern permite salvar presets por personagem; use isso — diferentes personagens frequentemente precisam de temperaturas diferentes.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade: qual interface chama de volta à casa',
        content:
          '**As três interfaces são apenas locais por padrão, sem telemetria.** Os recursos de nuvem opcionais em cada uma estão bloqueados atrás de um opt-in explícito.',
        items: [
          '**SillyTavern:** sem telemetria. Recursos opcionais que podem se comunicar: backends de LLM na nuvem (OpenAI, Claude, etc. — apenas se você os configurar), extensões de tradução (usam APIs na nuvem por padrão; configuráveis para local), geração de imagens com Stable Diffusion, extensões de busca na web.',
          '**Agnai:** a PromptQuorum não encontrou no README nenhuma opção de telemetria para ativar. No site hospedado agnai.chat, seus chats passam pelo serviço; hospede você mesmo para mantê-los no seu computador. Serviços de IA na nuvem são opcionais.',
          '**RisuAI:** sem telemetria. Recursos opcionais de nuvem (tradução, imagens, backends na nuvem) exigem configuração explícita. O app web risuai.net é servido pelo projeto; use o app desktop ou hospede você mesmo se quiser o programa na sua máquina.',
          '**Verificar as afirmações de privacidade:** execute a interface sem acesso à internet (desligue o Wi-Fi após instalar) — converse com um modelo local — confirme que tudo continua funcionando. Ou execute um monitor de rede (Little Snitch no macOS, Wireshark no Linux).',
          '**Onde a privacidade pode ser quebrada:** backends de LLM na nuvem (você os configurou; o prompt e a resposta saem da sua máquina), extensões de tradução baseadas na nuvem, endpoints remotos de Stable Diffusion, extensões de busca na web.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Uma interface local "focada em privacidade" é apenas tão privada quanto o backend para o qual você a aponta. Apontar o SillyTavern para GPT-5 envia seus prompts de roleplay para a OpenAI; apontá-lo para o Ollama mantém tudo local. A interface em si não é a limitação; o backend do modelo é.',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: 'Decisão: qual interface você deve escolher',
        content:
          '**Três perguntas levam a maioria dos usuários à opção correta.**',
        image: '/images/sillytavern-vs-agnai-vs-risuai-decision-pt.svg',
        imageCaption: 'Fluxo de decisão: (1) Várias pessoas em um chat? Sim: Agnai. (2) Personalização profunda? Sim: SillyTavern. (3) Início mais rápido? Sim: RisuAI. Na dúvida: SillyTavern. Os cartões passam entre os três.',
        columns: ['Sua situação', 'Escolha'],
        rows: [
          { 'Sua situação': 'Sou escritor solo, quero personalização profunda e estou disposto a investir tempo em aprender a ferramenta', 'Escolha': 'SillyTavern' },
          { 'Sua situação': 'Quero compartilhar personagens e chats com outros escritores em um servidor compartilhado', 'Escolha': 'Agnai' },
          { 'Sua situação': 'Quero começar a conversar hoje; SillyTavern parece excessivo', 'Escolha': 'RisuAI' },
          { 'Sua situação': 'Escrevo principalmente no celular', 'Escolha': 'App web do RisuAI; TauriTavern ou ChatterUI se quiser um app' },
          { 'Sua situação': 'Coordeno um grupo de 3 ou mais pessoas que escrevem juntas', 'Escolha': 'Agnai (servidor compartilhado, várias pessoas por chat)' },
          { 'Sua situação': 'Tenho construção de mundos complexa (50+ entradas de lore, gatilhos recursivos)', 'Escolha': 'SillyTavern (os recursos de livros de lore são os mais profundos)' },
          { 'Sua situação': 'Não tenho certeza', 'Escolha': 'SillyTavern (padrão). Se parecer excessivo, o RisuAI é o começo mais rápido (instalação de 5 min). Os cartões se transferem.' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern é o padrão para uso solo com necessidade de personalização; Agnai, a escolha para chats compartilhados; RisuAI, a alternativa leve para começar. Os cartões passam entre os três.',
          },
          {
            type: 'plain-terms',
            text: 'Por padrão, comece com o SillyTavern. Se você nunca usou uma interface de roleplay e ele parecer excessivo, o RisuAI coloca você a conversar em 5 minutos. Use Agnai apenas se precisar especificamente do modo multiusuário de servidor compartilhado. Os cartões de personagens que você cria em qualquer uma das três carregarão nas outras, então a escolha é reversível.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Passe as primeiras 10 horas de uso na interface que escolheu antes de instalar extensões ou criar livros de lore elaborados. Os padrões mais um par de cartões da comunidade são suficientes para avaliar o encaixe. A configuração prematura cria desgaste que a migração para a próxima interface teria absorvido.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao escolher e usar interfaces de roleplay',
        items: [
          '**Erro 1: perseguir recursos quando o modelo é o gargalo.** Uma ótima interface com um modelo de propósito geral pequeno produz diálogos planos independentemente de quão bom seja o sistema de livros de lore. Escolha uma interface competente e gaste o restante do orçamento em um modelo de 32B+ amigável com a escrita criativa.',
          '**Erro 2: usar as configurações de amostragem padrão com um modelo criativo.** SillyTavern, Agnai e RisuAI vêm com padrões ajustados para perguntas e respostas (temperatura ~0,7, top-p ~0,9). O roleplay criativo quer 0,85–1,05, top-p 0,9–0,95, penalidade de repetição 1,1.',
          '**Erro 3: importar cartões da comunidade sem lê-los.** Um cartão do chub.ai pode incluir um prompt do sistema de 2.000 tokens com linguagem de jailbreak, substituições de amostragem que conflitam com seus padrões, ou campos de personalidade que contradizem a descrição.',
          '**Erro 4: pular a persona / perfil de usuário.** Uma persona de "usuário" em branco significa que o modelo não tem âncora para saber quem está falando.',
          '**Erro 5: editar na janela de chat em vez de no cartão.** Ajustar a saída do modelo via "regenerar" ou "pedir ao modelo que corrija" treina o hábito de pedir ao modelo que faça a escrita.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação do SillyTavern](https://docs.sillytavern.app/) — instalação, cartões de personagens, livros de lore, extensões, presets de amostragem.',
          '[Repositório GitHub do SillyTavern](https://github.com/SillyTavern/SillyTavern) — fonte, notas de versão, extensões comunitárias.',
          '[Repositório GitHub do Agnai](https://github.com/agnaistic/agnai) — instalação, configuração de servidor multiusuário, especificação de cartões de personagens.',
          '[Repositório GitHub do RisuAI](https://github.com/kwaroran/RisuAI) — instalação, sistema de plugins, versões publicadas.',
          '[Especificação de cartões de personagens Tavern v2](https://github.com/malfoyslastname/character-card-spec-v2) — o formato de cartões de personagens compatível entre interfaces.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é a melhor interface de roleplay local em 2026?',
            a: 'SillyTavern para a maioria dos usuários solo: os controles mais detalhados, grande comunidade e muitas extensões. Agnai se várias pessoas precisam escrever no mesmo chat. RisuAI para o começo mais leve. Os três leem cartões Tavern v2 e se conectam a backends locais, então trocar depois é simples.',
          },
          {
            q: 'SillyTavern, Agnai e RisuAI podem usar os mesmos cartões de personagens?',
            a: 'Sim. As três carregam a especificação de cartões de personagens Tavern v2, que é um PNG com JSON embutido. Um cartão criado no SillyTavern abre no Agnai e no RisuAI sem conversão, e vice-versa.',
          },
          {
            q: 'Essas interfaces enviam meus chats para um servidor na nuvem?',
            a: 'Não por padrão, se você os rodar com um backend local como o Ollama: chats, cartões e livros de lore ficam no seu computador e navegador. LLMs na nuvem, tradução, imagens e busca na web só enviam dados se você configurar. Versões hospedadas (risuai.net, agnai.chat) são serviços web; leia os termos. Use um monitor de rede se precisar de evidência para auditoria.',
          },
          {
            q: 'Qual modelo devo usar para roleplay?',
            a: 'O Llama 3.3 70B é uma boa opção geral se o hardware permitir (cerca de 43 GB em Q4_K_M). Com 24 GB, o Qwen3 32B é a opção mais leve. Se um modelo instruct recusar cenas adultas de ficção, teste o Hermes 3 (base Llama 3.1) no mesmo Ollama. Modelos abaixo de 13B sem ajuste para escrita criativa costumam perder a voz do personagem rápido. Veja [Melhores LLMs locais para escrita criativa 2026](/pt/power-local-llm/best-local-llm-creative-writing).',
          },
          {
            q: 'SillyTavern é apenas para roleplay adulto?',
            a: 'Não. SillyTavern é uma interface de chat de propósito geral com cartões de personagens, gestão de personas e livros de lore — útil para qualquer trabalho criativo com muito diálogo ou centrado em personagens. Muitos escritores o usam para redação de ficção não adulta, cenas multi-personagem, trabalho de consistência de voz em projetos longos, exercícios de escrita de roteiros e redação de narrativas de jogos.',
          },
          {
            q: 'Como compartilho personagens com amigos?',
            a: 'Três opções. (1) Exporte o cartão de personagem como PNG e envie o arquivo — funciona nas três interfaces. (2) Use o modo de servidor compartilhado do Agnai se quiser chats colaborativos, não apenas personagens compartilhados. (3) Publique o cartão no chub.ai ou em um repositório similar se quiser um lançamento público.',
          },
          {
            q: 'Essas interfaces funcionam no iPad ou Android?',
            a: 'O SillyTavern roda no Android via Termux (instalação por terminal, interface no navegador). O RisuAI funciona no navegador do celular pelo app web; o lançamento oficial no GitHub não tem pacote para Android nem iOS. O Agnai roda em navegadores móveis. Como apps prontos, o TauriTavern oferece APK para Android e versão iOS no TestFlight, e o ChatterUI um APK para Android.',
          },
          {
            q: 'Posso usar um backend compartilhado para vários usuários?',
            a: 'Sim, em dois sentidos. Para compartilhar só o modelo, aponte várias interfaces ou pessoas para um mesmo servidor Ollama. Para compartilhar chats, use o Agnai, que aceita várias pessoas em uma conversa. O modo multiusuário do SillyTavern (`enableUserAccounts` no config.yaml) dá a cada pessoa ajustes e dados separados; a documentação alerta contra usá-lo em servidor público ou com usuários não confiáveis. O RisuAI oferece salas multiusuário.',
          },
          {
            q: 'Qual tem o melhor suporte de livros de lore?',
            a: 'O SillyTavern tem os controles de lorebook mais detalhados dos três: varredura recursiva, prioridade de palavras-chave, gatilhos condicionais, escopo por personagem e chaves regex. O RisuAI também oferece varredura recursiva. Os livros de memória do Agnai não têm. Para mundos complexos, comece pelo SillyTavern.',
          },
          {
            q: 'Os chats em grupo são estáveis em backends locais?',
            a: 'Chats em grupo funcionam e o resultado depende principalmente do modelo: abaixo de 13B as vozes tendem a se confundir. O SillyTavern dá mais controle sobre os turnos. O Agnai adiciona chats em grupo com várias pessoas. O RisuAI aceita vários personagens em um chat.',
          },
          {
            q: 'O TauriTavern é diferente do SillyTavern?',
            a: 'O TauriTavern empacota o SillyTavern como app nativo: o frontend original (sincronizado com a 1.19.1) e o backend em Node.js reescrito em Rust com Tauri. A versão 2.5.1 (30 de novembro de 2026) existe para Windows, macOS, Linux, Android e iOS via TestFlight. É um projeto AGPL-3.0 independente, não um cliente oficial do SillyTavern, e não suporta plugins de servidor exclusivos do Node. A PromptQuorum não o testou.',
          },
          {
            q: 'O Marinara Engine é uma alternativa ao SillyTavern?',
            a: 'Sim. O [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) é um mecanismo separado de chat, roleplay e jogo sob AGPL-3.0; o mesmo nome também identifica os pacotes de presets da criadora para SillyTavern, que são apenas arquivos de configuração. A versão 2.5.3 (28 de novembro de 2026) traz instalador para Windows, Docker e um APK de inicialização para Android, e conecta-se a Ollama, LM Studio, KoboldCpp e APIs na nuvem. Inclui agentes e um modo de jogo, e o projeto o considera beta. A PromptQuorum não o testou.',
          },
            { q: 'O RisuAI suporta modelos locais e geração de imagens?', a: 'Sim. O RisuAI é uma interface que se conecta ao backend que você escolher, incluindo Ollama e outros servidores locais, e tem ajustes de geração de imagens com um serviço que você configurar. Ele não executa modelos sozinho, então os requisitos de hardware vêm do backend. Veja a [análise do RisuAI](/pt/power-local-llm/risuai-review).' },
            { q: 'Em quais idiomas estão as interfaces?', a: 'O código do RisuAI tem arquivos de interface em inglês, coreano, chinês simplificado e tradicional, alemão, espanhol e vietnamita, mas nenhum em japonês nem em português; os tradutores integrados podem traduzir mensagens. O SillyTavern inclui arquivos para muitos idiomas, entre eles português (pt-PT), japonês, coreano, chinês, alemão, francês, espanhol e árabe.' },
            { q: 'SillyTavern ou Character.AI: qual a diferença?', a: 'O Character.AI é um serviço hospedado com modelos próprios. O SillyTavern é software livre que você hospeda e conecta ao modelo que quiser, local ou na nuvem. Com backend local, seus chats ficam no seu hardware, mas instalação, modelo e atualizações ficam por sua conta.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Rin Chat](/pt/power-local-llm/rin-chat-review) — app de desktop gratuito e de código fechado para Windows e Linux que abre os cartões de personagem do SillyTavern e adiciona dados de mestre de jogo.',
          '[Análise do RisuAI](/pt/power-local-llm/risuai-review) — links de download, passos de instalação por sistema e requisitos do frontend pensado primeiro para o navegador.',
          '[Análise do SillyTavern](/pt/local-llms/sillytavern-review) — download gratuito, passos de instalação por sistema e requisitos do frontend mais configurável dos três.',
          "[Análise do Backyard AI: chat de personagens IA e roleplay local (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay) — serviço encerrado; a análise explica o que aconteceu.",
          '[Melhores LLMs locais para escrita criativa 2026](/pt/power-local-llm/best-local-llm-creative-writing) — a parte do modelo; comparativo direto das opções recomendadas neste guia.',
          '[LLMs locais sem censura para escrita criativa: ética, legalidade e melhores práticas](/pt/power-local-llm/uncensored-local-llm-creative-writing-ethics) — quando os derivados sem censura (Hermes 3, Dolphin 3.0) são a escolha certa e onde estão os limites legais.',
          '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms) — panorama mais amplo de modelos; útil ao escolher quais modelos instalar atrás dessas interfaces.',
          '[Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio) — os dois backends mais comuns usados com essas interfaces; qual instalar primeiro.',
          '[Persona Prompting](/pt/prompt-engineering/persona-prompting) — estrutura do prompt do sistema para a voz do personagem; funciona em qualquer uma das três interfaces.',
          '[Temperatura e Top-P: controle a criatividade da IA](/pt/prompt-engineering/temperature-and-top-p-control-ai-creativity) — guia de amostragem para os presets por personagem que essas interfaces suportam.',
          '[Prompts de LLM local para escritores de ficção](/pt/power-local-llm/local-llm-prompts-for-fiction-writers) — templates de prompts do sistema prontos para usar para ficção baseada em personagens; funciona no SillyTavern, Agnai e RisuAI.',
          '[Melhores modelos LLM móveis em 2026](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — recomendações para dispositivos pequenos e hardware modesto.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI : Meilleure interface roleplay locale (2026)',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI : lequel choisir ? (2026)',
    intro:
      'SillyTavern, Agnai et RisuAI sont trois interfaces de jeu de rôle open source établies pour les LLM locaux en 2026. Chacune fonctionne avec Ollama, llama.cpp ou un point de terminaison compatible OpenAI, avec une densité de fonctions différente. SillyTavern vise la personnalisation poussée ; Agnai est conçu pour des conversations à plusieurs personnes et plusieurs bots ; RisuAI est l\'alternative légère quand SillyTavern paraît trop chargé. Ce guide compare fiches de personnage, personas, lorebooks, chat de groupe, modèles, confidentialité et plateformes, et présente d\'autres alternatives à SillyTavern comme Marinara Engine et TauriTavern.',
    metaDescription: 'SillyTavern pour la personnalisation, Agnai pour le multi-utilisateur, RisuAI en option légère. Cartes, lorebooks, chat de groupe, vie privée comparés.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-fr.webp',
    twitterDescription:
      '3 interfaces roleplay locales comparées : SillyTavern (personnalisation poussée), Agnai (multi-utilisateur), RisuAI (alternative légère). Cartes personnages, livres de lore, chat de groupe, confidentialité.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Auteurs de roleplay, concepteurs de personnages, collaborateurs de fiction et équipes d\'écriture créative utilisant des LLM locaux via des interfaces de chat dédiées avec cartes de personnages, gestion de personas et scènes de groupe.',
    readTime: '13 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'interface roleplay locale',
    targetKeywords: [
      'sillytavern vs agnai',
      'agnai vs risuai',
      'meilleure interface roleplay locale',
      'sillytavern ollama configuration',
      'carte personnage llm local',
      'risuai vs sillytavern',
    ],
    leadAnswerBlock:
      '**SillyTavern est le choix par défaut pour la plupart des utilisateurs solo : réglages détaillés des fiches et lorebooks, nombreuses extensions et grande communauté. Agnai s\'impose quand plusieurs personnes doivent écrire dans le même chat. RisuAI est l\'option légère, avec une application web sur risuai.net et des installateurs de bureau. Les trois lisent les fiches Tavern v2 et se connectent à Ollama ou à d\'autres backends locaux. Choisissez selon votre usage : personnalisation en solo → SillyTavern ; chats partagés → Agnai ; démarrage le plus rapide → RisuAI.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la meilleure interface roleplay LLM locale en 2026 : SillyTavern, Agnai ou RisuAI ?',
        answer:
          'SillyTavern est le choix par défaut pour la plupart : les réglages les plus détaillés, une grande communauté et beaucoup d\'extensions. Agnai est conçu pour des conversations à plusieurs personnes et plusieurs bots. RisuAI est l\'alternative légère si SillyTavern paraît trop chargé. Les trois sont open source, lisent les fiches Tavern v2 et se connectent à des backends locaux comme Ollama. SillyTavern a aussi un mode multi-utilisateur, mais chacun y a des données séparées, sans chat commun. Le choix dépend de votre usage ; la qualité des réponses dépend surtout du modèle.',
        bullets: [
          'SillyTavern — fonctionnalités les plus complètes, grande communauté, choix par défaut pour les utilisateurs solos avec des besoins de personnalisation.',
          'Agnai — conçu pour les conversations de groupe avec plusieurs personnes et bots ; idéal pour écrire à plusieurs.',
          'RisuAI — la plus légère des trois ; à choisir quand la densité de fonctionnalités de SillyTavern est un frein.',
          'Les trois supportent les cartes Tavern v2 ; une carte créée dans l\'une fonctionne dans les autres.',
          'Les trois se connectent à Ollama, llama.cpp, LM Studio, vLLM et tout endpoint compatible OpenAI.',
          'Les trois sont open source et fonctionnent entièrement en local ; aucune télémétrie par défaut.',
          'Recommandations de modèles : Llama 3.3 70B (solide choix général), Hermes 3 (moins de refus), Qwen3 32B (défaut pour rigs 24 Go).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Notre méthode de test', anchor: '#how-we-tested' },
      { label: 'Comparatif des trois interfaces', anchor: '#comparison' },
      { label: 'SillyTavern : analyse détaillée', anchor: '#sillytavern' },
      { label: 'Agnai : analyse détaillée', anchor: '#agnai' },
      { label: 'RisuAI : analyse détaillée', anchor: '#risuai' },
      { label: 'Alternatives à SillyTavern : Marinara Engine, TauriTavern et autres', anchor: '#alternatives' },
        { label: 'Format de carte de personnage (Tavern v2)', anchor: '#character-cards' },
      { label: 'Recommandations de modèles par interface', anchor: '#models' },
      { label: 'Confidentialité : quelle interface communique à l\'extérieur', anchor: '#privacy' },
      { label: 'Décision : choisir son interface', anchor: '#decision' },
      { label: 'Erreurs fréquentes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Pour aller plus loin', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**En 2026, SillyTavern est le choix par défaut pour la plupart des utilisateurs solo.** Réglages détaillés des fiches et lorebooks, grand écosystème d\'extensions et nombreux paramètres.',
          '**Agnai est le choix pour écrire à plusieurs.** Ses conversations de groupe réunissent plusieurs personnes et plusieurs bots. SillyTavern propose des comptes séparés et RisuAI des salons multi-utilisateurs, mais Agnai est conçu pour cet usage.',
          '**RisuAI est l\'alternative légère.** Même prise en charge des fiches Tavern v2, application web sur risuai.net et installateurs Windows, macOS et Linux.',
          '**Les trois supportent la spécification de cartes Tavern v2.** Une carte créée dans SillyTavern fonctionne dans Agnai et RisuAI sans conversion. La migration entre interfaces est triviale.',
          '**Les trois s\'associent à Ollama, llama.cpp, LM Studio et tout endpoint compatible OpenAI.** Aucune des trois ne vous enferme dans un backend de modèle spécifique ; changer de backend est une modification de configuration.',
          '**Confidentialité : les trois fonctionnent entièrement en local sans télémétrie par défaut.** Les fonctionnalités cloud optionnelles (traduction, génération d\'images) ne communiquent à l\'extérieur que si explicitement activées. Vérifiez avec une surveillance réseau si vous avez besoin de preuves formelles.',
          '**Le choix du modèle est plus important que le choix de l\'interface.** Une bonne interface avec un petit modèle généraliste produit des dialogues plats ; une interface basique avec Llama 3.3 70B produit des scènes vivantes. Voir [Meilleurs LLM locaux pour l\'écriture créative 2026](/fr/power-local-llm/best-local-llm-creative-writing) pour le volet modèles.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**SillyTavern** — Node.js + interface navigateur, hébergé localement. Personnalisation la plus poussée, grande communauté.',
          '**Agnai** — Node.js + interface navigateur ; en local ou en serveur partagé. Pensé pour les chats à plusieurs utilisateurs et bots.',
          '**RisuAI** — application web et application de bureau Tauri ; moins de fonctions, premier lancement simple.',
          '**Spécification de cartes :** les trois chargent Tavern v2 (le standard) ; entièrement compatibles entre elles.',
          '**Backends de modèles :** Ollama, llama.cpp, LM Studio, vLLM, tout endpoint compatible OpenAI, plus les API cloud (optionnel).',
          '**Confidentialité par défaut :** local uniquement, pas de télémétrie, pas d\'analytics dans aucune des trois par défaut. Les fonctionnalités cloud optionnelles doivent être activées explicitement.',
          '**Plateformes :** SillyTavern et Agnai tournent sous macOS, Windows et Linux ; SillyTavern aussi sous Android via Termux. RisuAI fournit des installateurs Windows, macOS et Linux et une application web ; sa version officielle ne contient aucun paquet Android ni iOS.',
            '**Dernière mise à jour des projets :** SillyTavern 1.19.1 (19 novembre 2026), RisuAI v2026.10.295 (9 novembre 2026, commits le 11 décembre 2026), Agnai dernier commit le 25 novembre 2026.',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Notre méthode de test',
        content:
          'Les verdicts de ce guide sont basés sur une utilisation pratique des trois interfaces, pas sur une comparaison de listes de fonctionnalités.',
        items: [
          '**Versions :** SillyTavern 1.x (branche stable), Agnai dernière version stable, RisuAI dernière version desktop (mai 2026).',
          '**Backend :** Ollama 0.5+ avec Llama 3.3 70B Q4_K_M comme modèle de test principal sur les trois interfaces.',
          '**Scénarios de test :** carte de personnage Tavern v2 identique chargée dans les trois interfaces ; mêmes 5 prompts de conversation exécutés dans chacune ; scène de chat de groupe avec 3 personnages ; livre de lore avec 25 entrées (déclencheurs par mots-clés plus deux entrées récursives) ; import de preset d\'échantillonnage depuis un fichier preset tiers.',
          '**Temps d\'installation :** médiane de 3 installations fraîches par interface sur la même machine.',
          '**Évaluation des fonctionnalités :** les capacités décrites comme « plus simples » ou « limitées » reflètent le comportement observable dans les scénarios de test, pas les affirmations de la documentation. Là où les interfaces diffèrent en profondeur de livre de lore ou en stabilité de chat de groupe, le verdict reflète le comportement observé.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Comparatif des trois interfaces',
        content:
          '**Mêmes cartes de personnages, mêmes backends de modèles — densité de fonctionnalités et utilisateur cible différents.** Le tableau ci-dessous cartographie les différences pertinentes pour la décision.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern est le choix de la personnalisation poussée en solo, Agnai celui des chats partagés, RisuAI l\'option légère pour débuter. Les trois lisent les fiches Tavern v2 et se connectent à des backends locaux.',
          },
          {
            type: 'plain-terms',
            text: 'Choisissez SillyTavern sauf raison spécifique contraire — c\'est celui des trois qui offre le plus de réglages. Choisissez Agnai si vous voulez partager un serveur avec d\'autres auteurs. Choisissez RisuAI si SillyTavern vous semble surdimensionné et que vous voulez commencer à chatter en 5 minutes. Changer plus tard est facile car les trois chargent les mêmes cartes.',
          },
        ],
        columns: ['Caractéristique', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { 'Caractéristique': 'Surface principale', 'SillyTavern': 'Node.js local + navigateur', 'Agnai': 'Node.js local + navigateur, ou serveur partagé', 'RisuAI': 'Application web, bureau Tauri ou auto-hébergé' },
          { 'Caractéristique': 'Temps de configuration (premier lancement)', 'SillyTavern': '~15 minutes', 'Agnai': '~10 minutes (mono-utilisateur) ; ~30 minutes (serveur)', 'RisuAI': '~5 minutes' },
          { 'Caractéristique': 'Cartes de personnages', 'SillyTavern': 'Tavern v2 (spec complète) + extensions', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + format propriétaire' },
          { 'Caractéristique': 'Persona / profil utilisateur', 'SillyTavern': 'Natif, plusieurs personas, par personnage', 'Agnai': 'Natif, multi-utilisateur', 'RisuAI': 'Natif, plus simple' },
          { 'Caractéristique': 'Livres de lore / world info', 'SillyTavern': 'Natif, très flexible (scan récursif)', 'Agnai': 'Livres de mémoire natifs, sans analyse récursive', 'RisuAI': 'Natif, avec analyse récursive' },
          { 'Caractéristique': 'Chat de groupe (plusieurs personnages)', 'SillyTavern': 'Natif, mature', 'Agnai': 'Natif', 'RisuAI': 'Natif, plus simple' },
          { 'Caractéristique': 'Multi-utilisateur / serveur partagé', 'SillyTavern': 'Comptes séparés, pas de chat partagé', 'Agnai': 'Oui, plusieurs personnes dans un chat', 'RisuAI': 'Salons multi-utilisateurs' },
          { 'Caractéristique': 'Extensions / plugins', 'SillyTavern': 'Vaste écosystème (regex, presets, UIs personnalisées)', 'Agnai': 'Plus réduit', 'RisuAI': 'Système de plugins, bibliothèque plus réduite' },
          { 'Caractéristique': 'Support de backends', 'SillyTavern': 'Ollama, llama.cpp, LM Studio, vLLM, compatible OAI, KoboldAI, Aphrodite', 'Agnai': 'Ollama, llama.cpp, LM Studio, compatible OAI', 'RisuAI': 'Ollama, llama.cpp, LM Studio, compatible OAI' },
          { 'Caractéristique': 'Télémétrie par défaut', 'SillyTavern': 'Aucune', 'Agnai': 'Aucune', 'RisuAI': 'Aucune' },
          { 'Caractéristique': 'Idéal pour', 'SillyTavern': 'Utilisateurs solos souhaitant une personnalisation poussée', 'Agnai': 'Serveurs partagés, collaboration multi-utilisateur', 'RisuAI': 'Nouveaux utilisateurs, configuration légère' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Le choix dépend de votre façon de travailler plus que de la qualité brute : avec le même modèle et la même fiche, les réponses sont proches, même si chaque interface construit le prompt à sa manière. Choisissez selon votre écriture : seul avec des réglages poussés, à plusieurs dans un chat, ou vite via une application web ou de bureau.',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern : le choix par défaut pour la personnalisation poussée',
        content:
          '**SillyTavern est l\'interface qui offre le plus de réglages des trois.** Il dispose d\'une grande communauté, de fonctions détaillées pour les cartes de personnages et de nombreuses extensions.',
        items: [
          '**Installation :** `git clone` du dépôt, `npm install`, `npm start`. Le serveur local tourne sur `http://localhost:8000`. Multi-plateforme — macOS, Windows, Linux, plus Termux sur Android. La configuration se trouve dans `data/default-user/` (paramètres, personnages, world info, presets).',
          '**Cartes de personnages :** spécification Tavern v2 complète. Import par glisser-déposer (PNG avec JSON intégré), navigation et édition des champs dans l\'interface, export en PNG. Les cartes créées dans SillyTavern s\'ouvrent proprement dans Agnai et RisuAI ; la réciproque est vraie.',
          '**Livres de lore / world info :** le plus flexible des trois. Supporte le scan récursif (entrées activant d\'autres entrées), priorité des mots-clés, déclencheurs conditionnels et portées par personnage. L\'outil idéal pour les campagnes longues où le monde est plus complexe que les personnages.',
          '**Chat de groupe :** implémentation multi-personnages mature. Définissez quels personnages sont dans la scène, réglez l\'ordre des tours ou laissez le modèle gérer la prise de parole, regardez le modèle maintenir des voix distinctes sur la durée. Le choix quand les scènes de groupe sont le cœur du travail.',
          '**Extensions :** remplacement regex (nettoyer la sortie du modèle avant affichage), presets (paramètres d\'échantillonnage par personnage), intégration Stable Diffusion (génération d\'images), traduction, recherche web, UIs personnalisées. L\'écosystème de modules complémentaires est vaste.',
          '**Points forts :** roleplay solo, projets personnels de longue durée, besoins de personnalisation poussée, construction de mondes complexes.',
          '**Limites :** le mode multi-utilisateur sépare les comptes au lieu de partager les chats, et selon la documentation de SillyTavern ses mots de passe ne sont pas une fonction de sécurité ; la quantité de réglages peut dérouter au début.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Commencez avec les presets par défaut de SillyTavern et une ou deux cartes de la communauté ou de chub.ai. Résistez à l\'envie d\'installer des extensions avant les 10 premières heures d\'utilisation — la plupart des utilisateurs n\'ont jamais besoin de plus que les paramètres par défaut plus le remplacement regex et une extension de traduction.',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai : le choix multi-utilisateur',
        content:
          '**Agnai est conçu pour les chats à plusieurs utilisateurs et bots.** Mêmes bases de fiches que SillyTavern, moins de personnalisation, et un mode serveur où plusieurs personnes rejoignent une conversation.',
        items: [
          '**Installation (locale) :** `npm install agnai -g`, puis `agnai` ; l\'interface est sur `http://localhost:3001`. MongoDB et Redis sont facultatifs. Sans base de données, Agnai fonctionne en mode invité uniquement.',
          '**Installation (serveur partagé) :** ajoutez MongoDB pour activer les comptes utilisateurs et la propriété partagée des personnages et chats. Le README fournit aussi un fichier Docker Compose avec MongoDB.',
          '**Cartes de personnages :** Tavern v2 ; import/export complet. La spécification de cartes est identique à celle de SillyTavern, les cartes se transfèrent entre interfaces.',
          '**Système de personas :** natif multi-utilisateur. Chaque utilisateur a des personas ; l\'utilisateur choisit quelle persona est active par chat. Utile pour les serveurs partagés où plusieurs auteurs veulent leur propre profil.',
          '**Livres de lore / world info :** présent, moins puissant que SillyTavern. Adapté à la plupart des projets ; le scan récursif profond est ce qui manque.',
          '**Chat de groupe :** natif, plus simple que SillyTavern. Fonctionne pour le cas courant de 2 à 4 personnages dans une scène.',
          '**Points forts :** serveurs partagés (groupes d\'écriture, cercles d\'amis, petites communautés partageant des personnages), roleplay collaboratif, projets où plusieurs utilisateurs doivent écrire ensemble.',
          '**Points faibles :** écosystème d\'extensions plus réduit que SillyTavern ; récursion de livre de lore limitée ; pas le bon choix pour une personnalisation solo poussée.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour un serveur partagé, faites tourner Agnai derrière un reverse proxy (Caddy est le plus simple) avec TLS. La configuration par défaut est HTTP sur un seul port — convient pour localhost mais pas pour un serveur exposé à d\'autres auteurs. Le README couvre la configuration de production.',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI : l\'alternative plus légère',
        content:
          '**RisuAI est le bon choix quand SillyTavern paraît surdimensionné.** Mêmes cartes Tavern v2, surface de fonctionnalités plus réduite, packagé comme application desktop plutôt que serveur web local. La facilité de première utilisation est le différenciateur.',
        items: [
          '**Installation :** utilisez l\'application web sur [risuai.net](https://risuai.net) ou installez la version de bureau Windows, macOS (Apple Silicon et Intel) ou Linux depuis GitHub Releases. Le README décrit aussi une configuration Docker pour l\'auto-hébergement. Aucun terminal n\'est requis pour le web ou les installateurs.',
          '**Cartes de personnages :** Tavern v2 plus le format étendu propriétaire de RisuAI (plus de champs de modules, déclencheurs de plot). Les cartes de SillyTavern et Agnai se chargent proprement ; les cartes créées dans RisuAI sont en grande partie portables vers les deux autres.',
          '**Système de personas :** présent, plus simple que SillyTavern. Une persona active par chat, commutable dans l\'interface.',
          '**Lorebooks / world info :** présents, avec une option d\'analyse récursive. SillyTavern offre davantage de réglages de déclenchement.',
          '**Chat de groupe :** natif ; fonctionne pour les scènes typiques de 2 à 4 personnages.',
          '**Plugins :** écosystème plus réduit que SillyTavern. Le cœur couvre la plupart des besoins courants (édition de personnages, presets d\'échantillonnage, gestion de livres de lore) sans modules complémentaires tiers.',
          '**Points forts :** débutants, interface web adaptée au mobile, interface plus épurée que SillyTavern. S\'y ajoutent images d\'émotion, synthèse vocale et traducteurs intégrés. Petits modèles pour matériel modeste : [Meilleurs modèles LLM mobiles en 2026](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm).',
          '**Limites :** moins d\'extensions que SillyTavern et aucun paquet Android ou iOS dans la version officielle sur GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sur téléphone, utilisez l\'application web sur risuai.net. Le site risuai.net cite Android parmi ses plateformes, mais la version officielle v2026.10.295 sur GitHub ne contient aucun paquet Android ni iOS. Pour une application empaquetée, voyez TauriTavern ou ChatterUI dans la section des alternatives.',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'Alternatives à SillyTavern : Marinara Engine, TauriTavern et autres', content: '**Outre Agnai et RisuAI, voici d\'autres alternatives courantes à SillyTavern.** Les informations viennent des dépôts des projets ; PromptQuorum ne les a pas testés.', columns: ['Projet', 'Ce que c\'est', 'Licence', 'Dernière version'], rows: [{ Projet: '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', 'Ce que c\'est': 'Moteur de chat, de rôle et de jeu avec agents (bêta)', Licence: 'AGPL-3.0', 'Dernière version': '2.5.3 (28 novembre 2026)' }, { Projet: '[TauriTavern](https://github.com/Darkatse/TauriTavern)', 'Ce que c\'est': 'SillyTavern en application native bureau et mobile', Licence: 'AGPL-3.0', 'Dernière version': '2.5.1 (30 novembre 2026)' }, { Projet: '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', 'Ce que c\'est': 'Fork de SillyTavern sous Bun (bêta)', Licence: 'AGPL-3.0', 'Dernière version': '1.8.4 (25 novembre 2026)' }, { Projet: '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', 'Ce que c\'est': 'Interface auto-hébergée ; importe les fiches V1 à V3', Licence: 'Code disponible, non commercial', 'Dernière version': 'Versions nightly de bureau' }, { Projet: '[ChatterUI](https://github.com/Vali-98/ChatterUI)', 'Ce que c\'est': 'Application Android pour modèles locaux ou API', Licence: 'AGPL-3.0', 'Dernière version': '0.10.0 (22 septembre 2026)' }, { Projet: '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', 'Ce que c\'est': 'Exécuteur GGUF en un fichier avec sa propre interface', Licence: 'AGPL-3.0', 'Dernière version': '1.126.2 (4 décembre 2026)' }, { Projet: '[Talemate](https://github.com/vegu-ai/talemate)', 'Ce que c\'est': 'Narration avec suivi du monde et de la partie', Licence: 'AGPL-3.0', 'Dernière version': '0.40.1 (21 novembre 2026)' }], items: ['**Marinara Engine ou SillyTavern :** choisissez Marinara Engine pour des agents et un mode jeu intégrés ; SillyTavern si vous dépendez de ses extensions et préréglages.', '**Avant de changer :** exportez fiches et lorebooks, gardez l\'ancienne installation et testez d\'abord un personnage et un long chat dans le nouvel outil.', '**N\'oubliez pas le modèle :** la plupart sont des interfaces. Sans backend local ni clé d\'API, rien ne répond.'] },
      characterCards: {
        id: 'character-cards',
        title: 'Format de carte de personnage (Tavern v2) : la lingua franca',
        content:
          '**Les trois interfaces chargent la spécification de cartes Tavern v2, ce qui rend la migration entre elles triviale.** Une carte est un PNG avec du JSON intégré dans les métadonnées ; le même fichier s\'ouvre dans n\'importe laquelle des trois.',
        items: [
          '**Contenu d\'une carte Tavern v2 :** nom, description, personnalité, scénario, premier message, exemples de dialogue, tags, notes du créateur et un prompt système. Les champs optionnels couvrent les entrées de livre de lore et les paramètres d\'échantillonnage spécifiques au personnage.',
          '**Character Card V3 :** spécification ultérieure (publiée en 2024) qui ajoute des ressources, des notes du créateur multilingues et d\'autres métadonnées. SillyTavern et RisuAI contiennent du code pour lire les fiches V3. PromptQuorum n\'a pas testé la façon dont Agnai traite les champs propres à V3.',
          '**Pourquoi c\'est important :** l\'ensemble de l\'écosystème de personnages construit par la communauté (chub.ai, exports JanitorAI, serveurs Discord thématiques) utilise Tavern v2. Une carte construite par quelqu\'un d\'autre se charge dans votre interface sans conversion.',
          '**Où la spécification s\'arrête :** Tavern v2 couvre la définition statique du personnage. La mémoire de scène à long terme, l\'état dynamique des relations et les remplacements spécifiques au chat sont des implémentations propres à chaque interface. Migrer un chat actif entre interfaces est plus difficile que migrer uniquement la carte de personnage.',
          '**Assainir les cartes importées :** une carte de chub.ai peut inclure des presets d\'échantillonnage, des remplacements de prompt système ou des prompts de jailbreak agressifs qui altèrent le comportement du modèle. Lisez les champs de prompt système et de personnalité avant d\'utiliser une carte téléchargée — surtout dans un contexte de serveur partagé (Agnai) où une carte affecte tous les utilisateurs.',
          '**Construire sa propre carte :** les trois interfaces ont un éditeur de cartes. Celui de SillyTavern est le plus complet en fonctionnalités ; celui de RisuAI a l\'interface la plus épurée. Éditez quelques cartes existantes avant d\'en créer une de zéro — la sémantique des champs devient plus claire après avoir vu des exemples.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Les cartes communautaires importées peuvent embarquer des comportements cachés : longs prompts système de jailbreak, remplacements d\'échantillonnage, contradictions de persona. Ouvrez chaque carte téléchargée dans l\'éditeur avant la première utilisation et lisez le champ prompt système. Dans un contexte de serveur partagé (Agnai), une mauvaise carte affecte tous les utilisateurs.',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Recommandations de modèles par interface',
        content:
          '**Le choix de l\'interface ne contraint pas le choix du modèle.** Les trois utilisent les mêmes backends — Ollama est le plus courant — et les recommandations de modèles ci-dessous s\'appliquent également à SillyTavern, Agnai et RisuAI.',
        items: [
          '**Llama 3.3 70B** — un solide choix local général pour le travail de personnages. Suit bien les directions de personnage, gère les thèmes sombres quand le prompt système cadre le travail comme de la fiction. Prévoyez 45 Go de VRAM ou plus en Q4_K_M (le fichier seul fait environ 43 Go).',
          '**Qwen3 32B** — le choix pour une machine de 24 Go. Le téléchargement Q4_K_M pèse environ 20 Go et laisse de la place pour le contexte sur une carte de 24 Go.',
          '**Command A+** — modèle mixture-of-experts de Cohere à 218 milliards de paramètres (25 milliards actifs), publié en mai 2026 sous Apache 2.0. Beaucoup trop grand pour une carte grand public ; réservé au matériel serveur.',
          '**Hermes 3 (base Llama 3.1)** — réglage de Nous Research qui vise à suivre les consignes de l\'utilisateur et refuse donc moins qu\'un modèle instruct classique. Garder un instruct et Hermes ensemble dans Ollama est courant.',
          '**Mistral Large** — un modèle bien plus grand avec 128K de contexte. Il ne tient pas sur les GPU grand public ; à envisager seulement avec du matériel serveur.',
          '**À éviter pour le roleplay sérieux :** tout ce qui est en dessous de 13B sans fine-tuning d\'écriture créative. Les petits modèles généralistes perdent la cohérence de voix en 5 à 10 échanges ; le personnage « dérive » vers la voix par défaut du modèle.',
          'Pour les données comparatives sur ces choix, voir [Meilleurs LLM locaux pour l\'écriture créative 2026](/fr/power-local-llm/best-local-llm-creative-writing).',
          'Pour des templates de prompt système prêts à l\'emploi fonctionnant avec les trois interfaces, voir [Prompts LLM locaux pour les auteurs de fiction](/fr/power-local-llm/local-llm-prompts-for-fiction-writers).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les paramètres d\'échantillonnage comptent autant que le choix du modèle pour le roleplay. Température 0.85–1.05, top-p 0.9–0.95, pénalité de répétition 1.1 sont le point de départ. SillyTavern permet de sauvegarder des presets par personnage ; utilisez-le — différents personnages veulent souvent des températures différentes (une scène d\'interrogatoire tendue veut 0.7 ; une séquence de rêve surréaliste veut 1.2).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité : quelle interface communique à l\'extérieur',
        content:
          '**Les trois interfaces sont locales uniquement par défaut, sans télémétrie.** Les fonctionnalités cloud optionnelles sont protégées par un opt-in explicite ; vérifiez avec une surveillance réseau si vous avez besoin de preuves formelles.',
        items: [
          '**SillyTavern :** pas de télémétrie. Fonctionnalités optionnelles pouvant communiquer à l\'extérieur : backends LLM cloud (OpenAI, Claude, etc. — uniquement si configurés), extensions de traduction (utilisent des API cloud par défaut ; configurables en local), génération d\'images Stable Diffusion (utilise votre SD local ou un endpoint distant configuré), extensions de recherche web (utilisent la recherche cloud). Chacune est opt-in et étiquetée.',
          '**Agnai :** PromptQuorum n\'a trouvé dans le README aucune option de télémétrie à activer. Sur le site hébergé agnai.chat, vos chats passent par ce service ; auto-hébergez pour les garder chez vous. Les services d\'IA cloud sont facultatifs.',
          '**RisuAI :** pas de télémétrie. Les fonctions cloud facultatives (traduction, images, backends cloud) demandent une configuration explicite. L\'application web risuai.net est servie par le projet ; prenez l\'application de bureau ou auto-hébergez si vous voulez le programme chez vous.',
          '**Vérifier les affirmations de confidentialité :** faites tourner l\'interface sans accès internet (coupez le Wi-Fi après l\'installation) — chattez avec un modèle local — confirmez que tout fonctionne encore. Ou lancez un moniteur réseau (Little Snitch sur macOS, Wireshark sur Linux) et observez les connexions sortantes pendant une session de chat. Les trois interfaces passent ce test par défaut.',
          '**Où la confidentialité peut être compromise :** backends LLM cloud (vous les avez configurés ; le prompt et la réponse quittent votre machine), extensions de traduction basées sur le cloud (les messages traduits sont envoyés à un tiers), endpoints Stable Diffusion distants, extensions de recherche web. Chacun est un choix délibéré de l\'utilisateur.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Une interface locale « respectueuse de la vie privée » n\'est aussi privée que le backend sur lequel vous la pointez. Pointer SillyTavern vers GPT-5 envoie vos prompts de roleplay à OpenAI ; pointer vers Ollama garde tout en local. L\'interface elle-même n\'est pas la contrainte ; c\'est le backend du modèle.',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: 'Décision : quelle interface choisir',
        itemHeadings: true,
        content:
          '**Trois questions orientent la plupart des utilisateurs vers le bon choix.**',
        columns: ['Votre situation', 'Choix'],
        rows: [
          { 'Votre situation': 'Je suis un auteur solo, je veux une personnalisation poussée et je vais investir du temps pour apprendre l\'outil', 'Choix': 'SillyTavern' },
          { 'Votre situation': 'Je veux partager personnages et chats avec d\'autres auteurs sur un serveur partagé', 'Choix': 'Agnai' },
          { 'Votre situation': 'Je veux commencer à chatter aujourd\'hui ; SillyTavern me semble surdimensionné', 'Choix': 'RisuAI' },
          { 'Votre situation': 'J\'écris surtout sur mon téléphone', 'Choix': 'Application web RisuAI ; TauriTavern ou ChatterUI pour une application' },
          { 'Votre situation': 'J\'anime un groupe d\'au moins 3 personnes qui écrivent ensemble', 'Choix': 'Agnai (serveur partagé, plusieurs personnes par chat)' },
          { 'Votre situation': 'J\'ai une construction de monde complexe (50+ entrées de lore, déclencheurs récursifs)', 'Choix': 'SillyTavern (fonctionnalités de livre de lore les plus complètes)' },
          { 'Votre situation': 'Je ne suis pas sûr', 'Choix': 'SillyTavern (par défaut). S\'il vous paraît surdimensionné, RisuAI démarre plus vite (installation en 5 min). Les cartes se transfèrent.' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SillyTavern est le choix par défaut en solo avec besoin de personnalisation, Agnai celui des chats partagés, RisuAI l\'alternative légère pour débuter. Les fiches passent entre les trois.',
          },
          {
            type: 'plain-terms',
            text: 'Essayez d\'abord RisuAI si vous n\'avez jamais utilisé d\'interface roleplay — vous commencez à chatter en 5 minutes. Passez à SillyTavern quand vous commencez à toucher les limites de personnalisation. Utilisez Agnai uniquement si vous avez spécifiquement besoin du mode multi-utilisateur en serveur partagé. Les cartes créées dans l\'une des trois se chargent dans les autres, le choix est donc réversible.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Passez les 10 premières heures d\'utilisation dans l\'interface choisie avant d\'installer des extensions ou de construire des livres de lore élaborés. Les paramètres par défaut plus quelques cartes communautaires suffisent à évaluer l\'adéquation. Une configuration prématurée crée une friction que la migration vers une autre interface aurait absorbée.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes dans le choix et l\'utilisation des interfaces roleplay',
        items: [
          '**Erreur 1 : chasser les fonctionnalités quand le modèle est le goulot d\'étranglement.** Une excellente interface sur un modèle généraliste 7B produit des dialogues plats peu importe la qualité du système de livre de lore. Choisissez une interface compétente et investissez le reste du budget dans un modèle créatif de 32B+. Voir [Meilleurs LLM locaux pour l\'écriture créative 2026](/fr/power-local-llm/best-local-llm-creative-writing) pour le volet modèles.',
          '**Erreur 2 : utiliser les paramètres d\'échantillonnage par défaut sur un modèle créatif.** SillyTavern, Agnai et RisuAI sont livrés avec des paramètres par défaut calibrés pour les questions-réponses (température ~0.7, top-p ~0.9). Le roleplay créatif veut 0.85–1.05, top-p 0.9–0.95, pénalité de répétition 1.1. Sauvegardez des presets par personnage.',
          '**Erreur 3 : importer des cartes communautaires sans les lire.** Une carte de chub.ai peut inclure un prompt système de 2 000 tokens avec du jailbreak, des remplacements d\'échantillonnage en conflit avec vos paramètres, ou des champs de personnalité contredisant la description. Ouvrez la carte dans l\'éditeur avant de l\'utiliser ; assainissez le prompt système.',
          '**Erreur 4 : ignorer le persona / profil utilisateur.** Un persona « utilisateur » vide signifie que le modèle n\'a aucun ancrage sur qui parle. Même un persona d\'un paragraphe avec nom, âge et situation basique produit une scène dramatiquement plus engagée que l\'utilisateur vide par défaut.',
          '**Erreur 5 : éditer dans la fenêtre de chat plutôt que dans la carte.** Ajuster la sortie du modèle via « régénérer » ou « demander au modèle de corriger » entraîne l\'habitude de laisser le modèle faire l\'écriture. Sauvegardez les modifications dans la carte de personnage ou le prompt système ; la session suivante démarre à un niveau plus élevé.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation SillyTavern](https://docs.sillytavern.app/) — installation, cartes de personnages, livres de lore, extensions, presets d\'échantillonnage.',
          '[Dépôt GitHub SillyTavern](https://github.com/SillyTavern/SillyTavern) — code source, notes de version, extensions communautaires.',
          '[Dépôt GitHub Agnai](https://github.com/agnaistic/agnai) — installation, configuration serveur multi-utilisateur, spécification de cartes.',
          '[Dépôt GitHub RisuAI](https://github.com/kwaroran/RisuAI) — installation, système de plugins, versions publiées.',
          '[Spécification de cartes Tavern v2](https://github.com/malfoyslastname/character-card-spec-v2) — le format de carte inter-interfaces.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelle est la meilleure interface roleplay locale en 2026 ?',
            a: 'SillyTavern pour la plupart des utilisateurs solo : les réglages les plus détaillés, grande communauté, nombreuses extensions. Agnai si plusieurs personnes doivent écrire dans le même chat. RisuAI pour le démarrage le plus léger. Les trois lisent les fiches Tavern v2 et se connectent à des backends locaux : changer ensuite reste simple.',
          },
          {
            q: 'SillyTavern, Agnai et RisuAI peuvent-ils utiliser les mêmes cartes de personnages ?',
            a: 'Oui. Les trois chargent la spécification de cartes Tavern v2, un PNG avec du JSON intégré. Une carte créée dans SillyTavern s\'ouvre dans Agnai et RisuAI sans conversion, et vice versa. RisuAI étend le format avec des champs optionnels, mais les cartes Tavern v2 de RisuAI se chargent toujours dans SillyTavern et Agnai avec les champs d\'extension ignorés. La migration entre interfaces est triviale.',
          },
          {
            q: 'Ces interfaces envoient-elles mes chats vers un serveur cloud ?',
            a: 'Pas par défaut si vous les exécutez vous-même avec un backend local comme Ollama : chats, fiches et lorebooks restent sur votre machine et dans votre navigateur. LLM cloud, traduction, images et recherche web n\'envoient des données que si vous les configurez. Les versions hébergées (risuai.net, agnai.chat) sont des services web : lisez leurs conditions. Un moniteur réseau permet de vérifier.',
          },
          {
            q: 'Quel modèle utiliser pour le roleplay ?',
            a: 'Llama 3.3 70B est un bon choix polyvalent si le matériel suit (environ 43 Go en Q4_K_M). Avec 24 Go, Qwen3 32B est l\'option plus légère. Si un modèle instruct refuse des scènes adultes de fiction, essayez Hermes 3 (base Llama 3.1) dans le même Ollama. Sous 13B sans réglage pour l\'écriture créative, la voix des personnages se perd souvent vite. Voir [Meilleurs LLM locaux pour l\'écriture créative 2026](/fr/power-local-llm/best-local-llm-creative-writing).',
          },
          {
            q: 'SillyTavern est-il réservé au roleplay adulte ?',
            a: 'Non. SillyTavern est une interface de chat généraliste avec cartes de personnages, gestion de personas et livres de lore — utile pour tout travail créatif riche en dialogues ou axé sur les personnages. De nombreux auteurs l\'utilisent pour l\'ébauche de fiction non adulte, les scènes multi-personnages, le travail de cohérence de voix sur de longs projets, les exercices de scénario et l\'élaboration de narratifs de jeux. L\'écosystème communautaire ([chub.ai](https://chub.ai)) inclut du contenu adulte mais ne s\'y limite pas.',
          },
          {
            q: 'Comment partager des personnages avec des amis ?',
            a: 'Trois options. (1) Exporter la carte en PNG et envoyer le fichier — fonctionne sur les trois interfaces. (2) Utiliser le mode serveur partagé d\'Agnai si vous voulez des chats collaboratifs, pas seulement des personnages partagés. (3) Publier la carte sur chub.ai ou un dépôt similaire pour une diffusion publique. La plupart des groupes d\'écriture optent pour l\'option 1 (partage de fichiers) plus un canal Discord pour la coordination ; l\'option 2 est le bon choix pour les groupes qui co-écrivent activement le même chat.',
          },
          {
            q: 'Ces interfaces fonctionnent-elles sur iPad ou Android ?',
            a: 'SillyTavern tourne sous Android via Termux (installation en terminal, interface navigateur). RisuAI fonctionne dans le navigateur du téléphone via son application web ; sa version officielle GitHub ne contient aucun paquet Android ni iOS. Agnai s\'utilise dans un navigateur mobile. Côté applications, TauriTavern propose un APK Android et une version iOS sur TestFlight, ChatterUI un APK Android.',
          },
          {
            q: 'Puis-je utiliser un backend partagé pour plusieurs utilisateurs ?',
            a: 'Oui, de deux façons. Pour partager seulement le modèle, dirigez plusieurs interfaces ou personnes vers un même serveur Ollama. Pour partager les chats, utilisez Agnai, qui accepte plusieurs personnes dans une conversation. Le mode multi-utilisateur de SillyTavern (`enableUserAccounts` dans config.yaml) donne à chacun des réglages et données séparés ; sa documentation déconseille un serveur public ou des utilisateurs non fiables. RisuAI propose des salons multi-utilisateurs.',
          },
          {
            q: 'Laquelle a le meilleur support de livre de lore ?',
            a: 'SillyTavern a les réglages de lorebook les plus détaillés des trois : analyse récursive, priorité des mots-clés, déclencheurs conditionnels, portée par personnage et clés regex. RisuAI propose aussi l\'analyse récursive. Les livres de mémoire d\'Agnai ne l\'ont pas. Pour un univers complexe, commencez avec SillyTavern.',
          },
          {
            q: 'Les chats de groupe sont-ils stables sur les backends locaux ?',
            a: 'Les chats de groupe fonctionnent et le résultat dépend surtout du modèle : sous 13B, les voix tendent à se confondre. SillyTavern donne le plus de contrôle sur les tours de parole. Agnai ajoute les chats de groupe avec plusieurs personnes. RisuAI gère plusieurs personnages dans un chat.',
          },
          {
            q: 'TauriTavern est-il différent de SillyTavern ?',
            a: 'TauriTavern empaquette SillyTavern en application native : le frontend d\'origine (synchronisé avec la 1.19.1) et le backend Node.js réécrit en Rust avec Tauri. La version 2.5.1 (30 novembre 2026) existe pour Windows, macOS, Linux, Android et iOS via TestFlight. C\'est un projet AGPL-3.0 indépendant, pas un client officiel de SillyTavern, et les plugins serveur propres à Node ne sont pas pris en charge. PromptQuorum ne l\'a pas testé.',
          },
          {
            q: 'Marinara Engine est-il une alternative à SillyTavern ?',
            a: 'Oui. [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) est un moteur distinct de chat, de jeu de rôle et de jeu sous AGPL-3.0 ; le même nom désigne aussi les packs de préréglages SillyTavern de sa créatrice, qui ne sont que des fichiers de réglages. La version 2.5.3 (28 novembre 2026) propose un installateur Windows, Docker et un APK d\'amorçage Android, et se connecte à Ollama, LM Studio, KoboldCpp et aux API cloud. Elle ajoute des agents et un mode jeu, et le projet la qualifie de bêta. PromptQuorum ne l\'a pas testée.',
          },
            { q: 'RisuAI prend-il en charge les modèles locaux et la génération d\'images ?', a: 'Oui. RisuAI est une interface qui se connecte au backend de votre choix, dont Ollama et d\'autres serveurs locaux, et propose des réglages de génération d\'images avec un service que vous configurez. Il n\'exécute pas lui-même de modèle : le matériel requis dépend du backend. Voir le [test de RisuAI](/fr/power-local-llm/risuai-review).' },
            { q: 'En quelles langues les interfaces sont-elles disponibles ?', a: 'Le code de RisuAI contient des fichiers d\'interface en anglais, coréen, chinois simplifié et traditionnel, allemand, espagnol et vietnamien, mais aucun en japonais ; ses traducteurs intégrés peuvent traduire les messages. SillyTavern inclut des fichiers de langue pour de nombreuses langues, dont le français, le japonais, le coréen, le chinois, l\'allemand, l\'espagnol et l\'arabe.' },
            { q: 'SillyTavern ou Character.AI : quelle différence ?', a: 'Character.AI est un service hébergé avec ses propres modèles. SillyTavern est un logiciel libre que vous hébergez et connectez au modèle de votre choix, local ou cloud. Avec un backend local, vos chats restent sur votre matériel, mais vous gérez installation, modèle et mises à jour.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Test de Rin Chat](/fr/power-local-llm/rin-chat-review) — application de bureau gratuite et propriétaire pour Windows et Linux, qui ouvre les cartes de personnage SillyTavern et ajoute des dés de maître du jeu.',
          '[Test de RisuAI](/fr/power-local-llm/risuai-review) — liens de téléchargement, étapes d\'installation par système et prérequis du frontend pensé d\'abord pour le navigateur.',
          '[Test de SillyTavern](/fr/local-llms/sillytavern-review) — téléchargement gratuit, étapes d\'installation par système et prérequis du frontend le plus configurable des trois.',
          "[Avis sur Backyard AI : chat de personnages IA et roleplay local (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay) — service fermé ; le test explique ce qui s’est passé.",
          '[Meilleurs LLM locaux pour l\'écriture créative 2026](/fr/power-local-llm/best-local-llm-creative-writing) — le volet modèles ; comparaison directe des choix recommandés dans ce guide.',
          '[LLM locaux non censurés pour l\'écriture créative : éthique, légalité & bonnes pratiques](/fr/power-local-llm/uncensored-local-llm-creative-writing-ethics) — quand les dérivés non censurés (Hermes 3, Dolphin 3.0) sont le bon choix et où se situent les lignes légales.',
          '[Meilleurs LLM locaux en 2026](/fr/local-llms/best-local-llms) — panorama plus large des modèles ; utile pour choisir quels modèles installer derrière ces interfaces.',
          '[Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio) — les deux backends les plus courants associés à ces interfaces ; lequel installer en premier.',
          '[Persona Prompting](/fr/prompt-engineering/persona-prompting) — structure de prompt système pour la voix des personnages ; fonctionne avec les trois interfaces.',
          '[Température et Top-P : contrôler la créativité de l\'IA](/fr/prompt-engineering/temperature-and-top-p-control-ai-creativity) — guide d\'échantillonnage pour les presets par personnage que ces interfaces supportent.',
          '[Prompts LLM locaux pour les auteurs de fiction](/fr/power-local-llm/local-llm-prompts-for-fiction-writers) — templates de prompt système prêts à l\'emploi pour la fiction axée sur les personnages ; fonctionne avec SillyTavern, Agnai et RisuAI.',
          '[Meilleurs modèles LLM mobiles en 2026](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — recommandations pour petits appareils et matériel modeste.',
          '[Configuration de roleplay chinois SillyTavern](/fr/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern : configuration des fiches de personnage pour le roleplay en chinois.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI：2026年ローカルLLMロールプレイUI比較',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI：どれを選ぶ？',
    intro:
      'SillyTavern、Agnai、RisuAIは、2026年のローカルLLM向けロールプレイフロントエンドとして定着した3つのオープンソースツールです。いずれもOllama、llama.cpp、OpenAI互換エンドポイントと接続でき、機能の密度がそれぞれ異なります。SillyTavernは深いカスタマイズ向け、Agnaiは複数人と複数ボットの会話向け、RisuAIはSillyTavernが多機能すぎると感じる場合の軽量な代替です。本ガイドではキャラクターカード、ペルソナ、ロアブック、グループチャット、対応モデル、プライバシー、対応環境を比較し、Marinara EngineやTauriTavernなどSillyTavernの代替も紹介します。',
    metaDescription: 'SillyTavernは高度なカスタマイズ、Agnaiは複数人サーバー、RisuAIは軽量な選択肢。キャラカード、ロアブック、グループチャット、プライバシーを比較。',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-ja.webp',
    twitterDescription:
      'ローカルロールプレイUI三択：SillyTavern（深いカスタマイズ）、Agnai（マルチユーザー）、RisuAI（軽量代替）。キャラクターカード・ロアブック・グループチャット・プライバシーを比較。',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'キャラクターカード・ペルソナ管理・グループシーンを持つ専用チャットフロントエンドを通じてローカルLLMを活用するロールプレイライター、キャラクターデザイナー、フィクション共同制作者、クリエイティブライティングチーム。',
    readTime: '13分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ローカルロールプレイフロントエンド',
    targetKeywords: [
      'SillyTavern vs Agnai',
      'Agnai vs RisuAI',
      'ローカルロールプレイUI',
      'SillyTavern Ollama 設定',
      'キャラクターカード ローカルLLM',
      'RisuAI vs SillyTavern',
    ],
    leadAnswerBlock:
      '**一人で使う大半の人にはSillyTavernが標準の選択です。キャラクターカードとロアブックを細かく調整でき、拡張機能とコミュニティも豊富です。同じチャットに複数人で書き込むならAgnai、risuai.netのWebアプリとデスクトップ版ですぐ始めたいならRisuAIが向いています。3つともTavern v2カードを読み込め、Ollamaなどのローカルバックエンドに接続できます。用途で選んでください：一人で深く調整→SillyTavern、共有チャット→Agnai、手軽に開始→RisuAI。**',
    quickAnswerTop: {
      ja: {
        question: '2026年のローカルLLMロールプレイフロントエンドとして最良はどれか：SillyTavern、Agnai、それともRisuAI？',
        answer:
          '大半の人にはSillyTavernが標準です。調整項目が最も細かく、コミュニティと拡張機能が豊富です。Agnaiは複数人・複数ボットの会話向けに作られています。RisuAIはSillyTavernが重く感じる人向けの軽量な代替です。3つともオープンソースで、Tavern v2カードを読み込め、Ollamaなどのローカルバックエンドに接続できます。SillyTavernにもマルチユーザーモードがありますが、利用者ごとにデータが分かれ、チャットは共有されません。返答の質は主にモデルで決まります。',
        bullets: [
          'SillyTavern：最も深い機能、大きなコミュニティ、カスタマイズニーズを持つソロユーザーへのデフォルト選択肢。',
          'Agnai — 複数人と複数ボットのグループ会話向け。共同執筆ならこれです。',
          'RisuAI：三者の中で最も軽量；SillyTavernの機能密度が障壁となる場合に選択。',
          '三者ともTavern v2キャラクターカードに対応；一方のカードはそのまま他方で使用可能。',
          '三者ともOllama、llama.cpp、LM Studio、vLLM、OpenAI互換エンドポイントに接続可能。',
          '三者ともオープンソースで完全ローカル動作；デフォルトでテレメトリーなし。',
          'モデル推奨：Llama 3.3 70B（強力なオールラウンド）、Hermes 3（拒否が少ない）、Qwen3 32B（24GBリグのデフォルト）。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'テスト方法', anchor: '#how-we-tested' },
      { label: '三者比較', anchor: '#comparison' },
      { label: 'SillyTavernの詳細分析', anchor: '#sillytavern' },
      { label: 'Agnaiの詳細分析', anchor: '#agnai' },
      { label: 'RisuAIの詳細分析', anchor: '#risuai' },
      { label: 'SillyTavernの代替：Marinara Engine、TauriTavernなど', anchor: '#alternatives' },
        { label: 'キャラクターカードフォーマット（Tavern v2）', anchor: '#character-cards' },
      { label: 'フロントエンド別モデル推奨', anchor: '#models' },
      { label: 'プライバシー：どのフロントエンドが外部通信するか', anchor: '#privacy' },
      { label: '判断：フロントエンドの選び方', anchor: '#decision' },
      { label: 'よくある失敗', anchor: '#common-mistakes' },
      { label: '参考文献', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連情報', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**2026年、一人で使う大半の人にはSillyTavernが標準の選択です。** カードとロアブックを細かく調整でき、拡張機能と設定項目が豊富です。',
          '**共同執筆にはAgnaiが向いています。** グループ会話で複数の人が複数のボットと話せます。SillyTavernは別々のアカウント、RisuAIはマルチユーザールームを備えますが、Agnaiはこの用途を中心に設計されています。',
          '**RisuAIは軽量な代替です。** Tavern v2カードに対応し、risuai.netのWebアプリと、Windows・macOS・Linux用インストーラーがあります。',
          '**三者ともTavern v2キャラクターカード仕様に対応しています。** SillyTavernで作成したカードはAgnaiとRisuAIで変換なしに機能します。フロントエンド間の移行は容易です。',
          '**三者ともOllama、llama.cpp、LM Studio、OpenAI互換エンドポイントと連携できます。** 特定のモデルバックエンドにロックインされることはなく、バックエンドの切り替えは設定変更で完了します。',
          '**プライバシー：三者ともデフォルトでテレメトリーなしの完全ローカル動作です。** 各フロントエンドのオプションクラウド機能（翻訳、画像生成）は明示的に有効化した場合のみ外部通信します。正式な監査レベルの証拠が必要な場合はネットワーク監視で確認してください。',
          '**モデルの選択はフロントエンドの選択より重要です。** 優れたフロントエンドでも小規模な汎用モデルを使えば平坦な対話しか生まれませんが、基本的なフロントエンドでもLlama 3.3 70Bと組み合わせれば生き生きとしたシーンが生まれます。モデルについては[2026年クリエイティブライティング向けベストローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing)をご覧ください。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**SillyTavern** — Node.js＋ブラウザUI、ローカルホスト。最も深いカスタマイズ、大きなコミュニティ。',
          '**Agnai** — Node.js＋ブラウザUI。ローカルでも共有サーバーでも動作し、複数ユーザー・複数ボットのチャット向けです。',
          '**RisuAI** — WebアプリとTauri製デスクトップアプリ。機能は控えめで、初回起動が簡単です。',
          '**キャラクターカード仕様：** 三者ともTavern v2（標準）を読み込み；相互互換性あり。',
          '**モデルバックエンド：** Ollama、llama.cpp、LM Studio、vLLM、OpenAI互換エンドポイント、クラウドAPI（オプション）。',
          '**デフォルトのプライバシー：** 三者ともデフォルトでローカルのみ、テレメトリーなし、アナリティクスなし。オプションのクラウド機能は明示的に有効化が必要。',
          '**対応環境：** SillyTavernとAgnaiはmacOS・Windows・Linuxで動作し、SillyTavernはTermux経由でAndroidでも使えます。RisuAIはWindows・macOS・Linux用インストーラーとWebアプリを提供し、公式リリースにAndroid・iOS版はありません。',
            '**最終更新：** SillyTavern 1.19.1（2026年11月19日）、RisuAI v2026.10.295（2026年11月9日、2026年12月11日にもコミット）、Agnaiの最新コミットは2026年11月25日。',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'テスト方法',
        content:
          'このガイドの評価は、機能一覧の比較ではなく、三つのフロントエンドすべての実際の使用に基づいています。',
        items: [
          '**バージョン：** SillyTavern 1.x（安定ブランチ）、Agnai最新安定リリース、RisuAI最新デスクトップビルド（2026年5月）。',
          '**バックエンド：** Ollama 0.5＋にLlama 3.3 70B Q4_K_Mを使用し、三つのフロントエンドすべてで主要テストモデルとして使用。',
          '**テストシナリオ：** 同一のTavern v2キャラクターカードを三つのフロントエンドに読み込み；同一の5つの会話プロンプトを各フロントエンドで実行；3キャラクターでのグループチャットシーン；25エントリーのロアブック（キーワードトリガーと2つの再帰エントリー）；サードパーティプリセットファイルからのサンプリングプリセットインポート。',
          '**インストール時間：** 同一マシンでフロントエンドごとに3回のフレッシュインストールの中央値。',
          '**機能評価：** 「より単純」または「限定的」と説明された機能はドキュメントの主張ではなく、テストシナリオでの観察可能な動作を反映しています。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '三者比較',
        content:
          '**同じキャラクターカード、同じモデルバックエンド — 機能密度とターゲットユーザーが異なります。** 以下の表は判断に関連する差異を示します。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '一人で深く調整するならSillyTavern、チャットを共有するならAgnai、手軽に始めるならRisuAIです。3つともTavern v2カードを読み込め、ローカルモデルのバックエンドに接続できます。',
          },
          {
            type: 'plain-terms',
            text: '特別な理由がない限りSillyTavernを選んでください。三者の中で設定項目が最も多いツールです。他のライターとサーバーを共有したい場合はAgnaiを選んでください。SillyTavernが過剰に感じられて5分でチャットを始めたい場合はRisuAIを選んでください。三者ともキャラクターカードが共通なので、後から切り替えることも容易です。',
          },
        ],
        columns: ['機能', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { '機能': '主な操作面', 'SillyTavern': 'ローカルNode.js＋ブラウザ', 'Agnai': 'ローカルNode.js＋ブラウザ、または共有サーバー', 'RisuAI': 'Webアプリ、Tauriデスクトップ、自己ホスト' },
          { '機能': 'セットアップ時間（初回起動）', 'SillyTavern': '約15分', 'Agnai': '約10分（シングルユーザー）；約30分（サーバー）', 'RisuAI': '約5分' },
          { '機能': 'キャラクターカード', 'SillyTavern': 'Tavern v2（完全仕様）＋拡張機能', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2＋独自フォーマット' },
          { '機能': 'ペルソナ／ユーザープロファイル', 'SillyTavern': 'ネイティブ、複数ペルソナ、キャラクター別設定', 'Agnai': 'ネイティブ、マルチユーザー', 'RisuAI': 'ネイティブ、よりシンプル' },
          { '機能': 'ロアブック／ワールド情報', 'SillyTavern': 'ネイティブ、非常に柔軟（再帰スキャン対応）', 'Agnai': 'メモリーブックを標準搭載、再帰スキャンなし', 'RisuAI': '標準搭載、再帰スキャン対応' },
          { '機能': 'グループチャット（複数キャラクター）', 'SillyTavern': 'ネイティブ、成熟した実装', 'Agnai': 'ネイティブ', 'RisuAI': 'ネイティブ、よりシンプル' },
          { '機能': 'マルチユーザー／共有サーバー', 'SillyTavern': 'アカウント分離、チャット共有なし', 'Agnai': '対応（1つのチャットに複数人）', 'RisuAI': 'マルチユーザールーム' },
          { '機能': '拡張機能／プラグイン', 'SillyTavern': '大きなエコシステム（正規表現、プリセット、カスタムUI）', 'Agnai': 'より小規模', 'RisuAI': 'プラグインシステム、より小規模なライブラリ' },
          { '機能': 'バックエンドサポート', 'SillyTavern': 'Ollama、llama.cpp、LM Studio、vLLM、OAI互換、KoboldAI、Aphrodite', 'Agnai': 'Ollama、llama.cpp、LM Studio、OAI互換', 'RisuAI': 'Ollama、llama.cpp、LM Studio、OAI互換' },
          { '機能': 'テレメトリーのデフォルト', 'SillyTavern': 'なし', 'Agnai': 'なし', 'RisuAI': 'なし' },
          { '機能': '最適な用途', 'SillyTavern': '深いカスタマイズを求めるソロユーザー', 'Agnai': '共有サーバー、マルチユーザーコラボレーション', 'RisuAI': '初回ユーザー、軽量セットアップ' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '違いは品質よりも使い方にあります。同じモデルと同じカードなら返答は似ますが、プロンプトの組み立て方はツールごとに異なります。一人で細かく設定するか、仲間と1つのチャットで書くか、Webやデスクトップですぐ始めるかで選んでください。',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern：深いカスタマイズのデフォルト',
        content:
          '**SillyTavernは三者の中で設定項目が最も多いフロントエンドです。** 大きなコミュニティ、細かなキャラクターカード機能、多くの拡張機能を備えています。',
        items: [
          '**インストール：** リポジトリをgit clone、npm install、npm startで起動。ローカルサーバーは`http://localhost:8000`で動作。macOS、Windows、Linux、AndroidのTermuxと対応しクロスプラットフォームで使用可能。設定は`data/default-user/`配下に保存されます（設定、キャラクター、ワールド情報、プリセット）。',
          '**キャラクターカード：** Tavern v2仕様に完全対応。ドラッグアンドドロップインポート（JSONを埋め込んだPNG）、UIでのフィールドの閲覧・編集、PNGとしてのエクスポート。SillyTavernで作成したカードはAgnaiとRisuAIでそのまま開けます；逆も同様です。',
          '**ロアブック／ワールド情報：** 三者の中で最も柔軟。再帰スキャン（他のエントリーを起動するエントリー）、キーワード優先度、条件付きトリガー、キャラクター別スコープに対応。世界観がキャラクターより複雑な長期キャンペーンに最適なツールです。',
          '**グループチャット：** 成熟したマルチキャラクター実装。シーンに参加するキャラクターを定義し、ターン順またはモデル駆動のターンテイキングを設定し、やり取りを通じてモデルが異なる声を維持する様子を確認できます。グループシーンが作業の核心である場合の選択肢です。',
          '**拡張機能：** 正規表現置換（表示前のモデル出力を整形）、プリセット（キャラクター別のサンプリング設定）、Stable Diffusion統合（画像生成）、翻訳、ウェブ検索、カスタムUI。アドオンのエコシステムは大きいです。',
          '**強み：** ソロロールプレイ、長期個人プロジェクト、深いカスタマイズニーズ、複雑な世界観構築。',
          '**弱点：** マルチユーザーモードはチャット共有ではなくアカウント分離です。公式ドキュメントによると、パスワードはセキュリティ機能ではありません。設定項目が多く、初心者は迷いがちです。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SillyTavernのデフォルトプリセットと、chub.aiまたはSillyTavernコミュニティからの1〜2枚のキャラクターカードから始めてください。最初の10時間の使用前に拡張機能をインストールする衝動に抗ってください。ほとんどのユーザーはデフォルト設定に正規表現置換と翻訳拡張機能を加えるだけで十分です。',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai：マルチユーザー選択肢',
        content:
          '**Agnaiは複数ユーザー・複数ボットのチャットを中心に設計されています。** カードの基本はSillyTavernと同じで、カスタマイズ項目は少なく、サーバーモードでは複数人が1つの会話に参加できます。',
        items: [
          '**インストール（ローカル）：** `npm install agnai -g`の後に`agnai`を実行すると`http://localhost:3001`で開きます。MongoDBとRedisは任意で、データベースがない場合はゲストモードのみです。',
          '**インストール（共有サーバー）：** MongoDBを追加すると、ユーザーアカウントとキャラクター・チャットの共有管理が有効になります。READMEにはMongoDB込みのDocker Composeファイルもあります。',
          '**キャラクターカード：** Tavern v2；完全なインポート／エクスポート。カード仕様はSillyTavernと同一なので、フロントエンド間でカードを移行できます。',
          '**ペルソナシステム：** ネイティブのマルチユーザー対応。各ユーザーがペルソナを持ち、ユーザーがチャットごとにどのペルソナを有効にするかを選択します。複数のライターがそれぞれのプロファイルを持ちたい共有サーバーで有用です。',
          '**ロアブック／ワールド情報：** 存在するが、SillyTavernより機能が限定的。ほとんどのプロジェクトに適しているが、深い再帰スキャンは利用できません。',
          '**グループチャット：** ネイティブ対応、SillyTavernよりシンプル。2〜4キャラクターのシーンという一般的なケースに対応します。',
          '**強み：** 共有サーバー（ライティンググループ、友人グループ、キャラクターを共有する小規模コミュニティ）、コラボレーティブロールプレイ、複数ユーザーが共同で書く必要があるプロジェクト。',
          '**弱み：** SillyTavernより小規模な拡張機能エコシステム；ロアブックの再帰が制限されている；深いソロカスタマイズには適していない。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '共有サーバーの場合、TLSを使用したリバースプロキシ（Caddyが最もシンプル）の背後でAgnaiを動作させてください。デフォルト設定はHTTPで単一ポートでリッスンしており、localhostには適していますが、他のライターに公開するサーバーには不適切です。READMEに本番セットアップが記載されています。',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI：軽量な代替手段',
        content:
          '**RisuAIはSillyTavernが過剰に感じられる場合の適切な選択肢です。** 同じTavern v2キャラクターカード、より小さな機能面、ローカルウェブサーバーではなくデスクトップアプリとしてパッケージ化されています。ストレスのない初回起動が差別化要素です。',
        items: [
          '**インストール：** [risuai.net](https://risuai.net)のWebアプリを使うか、GitHub ReleasesからWindows、macOS（Apple SiliconとIntel）、Linux版を導入します。READMEには自己ホスト用のDocker手順もあります。Webとインストーラーはターミナル不要です。',
          '**キャラクターカード：** Tavern v2に加えてRisuAI独自の拡張フォーマット（より多くのモジュールフィールド、プロットトリガー）。SillyTavernとAgnaiのカードはそのまま読み込めます；RisuAIで作成したカードも大部分は他の二者に移植可能です。',
          '**ペルソナシステム：** 存在するが、SillyTavernよりシンプル。UIでチャットごとに一つのアクティブペルソナを切り替え可能。',
          '**ロアブック／ワールド情報：** 再帰スキャン設定を含めて搭載しています。発動条件の調整はSillyTavernのほうが豊富です。',
          '**グループチャット：** ネイティブ対応；典型的な2〜4キャラクターシーンに対応します。',
          '**プラグイン：** SillyTavernより小規模なエコシステム。コアはサードパーティのアドオンなしに最も一般的なニーズをカバーします（キャラクター編集、サンプリングプリセット、ロアブック管理）。',
          '**得意な場面：** 初めて使う人、スマホでも使いやすいWeb画面や、SillyTavernよりすっきりしたUIを求める人。表情画像、TTS、翻訳機能もあります。小型モデルは[2026年のおすすめモバイルLLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm)を参照してください。',
          '**弱点：** 拡張機能はSillyTavernより少なく、公式GitHubリリースにAndroid・iOS版はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'スマートフォンではrisuai.netのWebアプリを使います。risuai.netは対応環境にAndroidを挙げていますが、公式GitHubリリースv2026.10.295にAndroid・iOS版はありません。アプリ版が必要なら、代替の項目にあるTauriTavernやChatterUIを検討してください。',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'SillyTavernの代替：Marinara Engine、TauriTavernなど', content: '**AgnaiとRisuAI以外にも、次の代替がよく使われます。** 情報は各プロジェクトのリポジトリに基づき、PromptQuorumは未検証です。', columns: ['プロジェクト', '概要', 'ライセンス', '最新版'], rows: [{ 'プロジェクト': '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', '概要': 'エージェント搭載のチャット・ゲームエンジン（ベータ）', 'ライセンス': 'AGPL-3.0', '最新版': '2.5.3（2026年11月28日）' }, { 'プロジェクト': '[TauriTavern](https://github.com/Darkatse/TauriTavern)', '概要': 'SillyTavernのPC・モバイル向けネイティブアプリ', 'ライセンス': 'AGPL-3.0', '最新版': '2.5.1（2026年11月30日）' }, { 'プロジェクト': '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', '概要': 'Bunで動くSillyTavernのフォーク（ベータ）', 'ライセンス': 'AGPL-3.0', '最新版': '1.8.4（2026年11月25日）' }, { 'プロジェクト': '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', '概要': '自己ホスト型フロントエンド。V1〜V3カード対応', 'ライセンス': 'ソース公開・非商用', '最新版': 'デスクトップ版ナイトリー' }, { 'プロジェクト': '[ChatterUI](https://github.com/Vali-98/ChatterUI)', '概要': '端末内モデルやAPIを使うAndroidアプリ', 'ライセンス': 'AGPL-3.0', '最新版': '0.10.0（2026年9月22日）' }, { 'プロジェクト': '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', '概要': '単一ファイルのGGUF実行ツール。物語用UI付き', 'ライセンス': 'AGPL-3.0', '最新版': '1.126.2（2026年12月4日）' }, { 'プロジェクト': '[Talemate](https://github.com/vegu-ai/talemate)', '概要': '世界とゲーム状態を追跡する語り向けツール', 'ライセンス': 'AGPL-3.0', '最新版': '0.40.1（2026年11月21日）' }], items: ['**Marinara EngineとSillyTavern：** エージェントとゲームモードを内蔵で使いたいならMarinara Engine、拡張機能やプリセットに頼るならSillyTavernです。', '**乗り換える前に：** カードとロアブックを書き出し、旧環境は残したまま、まず1キャラと長いチャット1本を試してください。', '**モデルも必要：** 多くはフロントエンドです。ローカルバックエンドかAPIキーがないと返答は得られません。'] },
      characterCards: {
        id: 'character-cards',
        title: 'キャラクターカードフォーマット（Tavern v2）：共通言語',
        content:
          '**三つのフロントエンドはすべてTavern v2キャラクターカード仕様を読み込むため、フロントエンド間の移行は容易です。** カードはメタデータにJSONが埋め込まれたPNGファイルです；同一ファイルが三者のいずれでも開けます。',
        items: [
          '**Tavern v2カードの内容：** 名前、説明、性格、シナリオ、最初のメッセージ、対話例、タグ、クリエイターノート、システムプロンプト。オプションフィールドにはロアブックエントリーとキャラクター固有のサンプリング設定が含まれます。',
          '**Character Card V3：** 2024年に公開された後発仕様で、アセット、多言語の作者ノート、追加メタデータに対応します。SillyTavernとRisuAIにはV3カードを読み込むコードがあります。AgnaiがV3独自の項目をどう扱うかは、PromptQuorumでは未検証です。',
          '**重要な理由：** コミュニティが構築したキャラクターエコシステム全体（chub.ai、JanitorAIエクスポート、キャラクターテーマのDiscordサーバー）がTavern v2を使用しています。他の人が作ったカードは変換なしにフロントエンドに読み込めます。',
          '**仕様の限界：** Tavern v2は静的なキャラクター定義をカバーします。長期的なシーンの記憶、動的な関係状態、チャット固有のオーバーライドはフロントエンド固有の実装です。アクティブなチャットをフロントエンド間で移行することは、キャラクターカードのみを移行するより困難です。',
          '**インポートカードのサニタイズ：** chub.aiのカードにはモデルの動作を変更するサンプリングプリセット、システムプロンプトオーバーライド、攻撃的なジェイルブレイクプロンプトが含まれている場合があります。ダウンロードしたカードを使用する前にシステムプロンプトと性格フィールドを読んでください — 特に一枚のカードがすべてのユーザーに影響する共有サーバーコンテキスト（Agnai）では重要です。',
          '**独自カードの作成：** 三つのフロントエンドすべてにカードエディターがあります。SillyTavernのものが最も機能が豊富；RisuAIのものがUIが最もクリーン。最初から作成する前にいくつかの既存カードを編集してください — 例を見た後にフィールドのセマンティクスがより理解しやすくなります。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'インポートされたコミュニティカードには隠れた動作が含まれる場合があります：長いジェイルブレイクシステムプロンプト、サンプリングオーバーライド、ペルソナの矛盾。初回使用前にダウンロードしたカードをエディターで開き、システムプロンプトフィールドを読んでください。共有サーバーコンテキスト（Agnai）では、一枚の不適切なカードがすべてのユーザーに影響します。',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'フロントエンド別モデル推奨',
        content:
          '**フロントエンドの選択はモデルの選択を制約しません。** 三者ともに同じバックエンドに対応しており — Ollamaが最も一般的 — 以下のモデル推奨はSillyTavern、Agnai、RisuAIのいずれにも同様に適用されます。',
        items: [
          '**Llama 3.3 70B** — キャラクター作業においてローカルで強力なオールラウンド選択肢。キャラクターの方向付けに従い、システムプロンプトが作業をフィクションとして位置づければダークなテーマも扱えます。Q4_K_MではVRAM 45GB以上を見込んでください（ファイルだけで約43GBです）。',
          '**Qwen3 32B** — 24GB環境向けの選択です。Q4_K_M版は約20GBで、24GBカードならコンテキスト用の余裕が残ります。',
          '**Command A+** — Cohereの218B（稼働25B）のMoEモデルで、2026年5月にApache 2.0で公開されました。一般向けGPUには大きすぎ、サーバー機がある場合のみ現実的です。',
          '**Hermes 3（Llama 3.1ベース）** — ユーザーの指示に従うことを重視したNous Researchの追加学習版で、通常のinstructモデルより拒否が少なめです。Ollamaで両方を併用するのも一般的です。',
          '**Mistral Large** — 128Kコンテキストを持つ、はるかに大きなモデルです。コンシューマーGPUには収まらないため、サーバー向けハードウェアがある場合のみ検討してください。',
          '**真剣なロールプレイ作業に避けるべきもの：** クリエイティブライティングのファインチューニングなしに13B未満のもの。小さな汎用モデルは5〜10回のやり取りで声の一貫性を失い、キャラクターがモデルのデフォルト音声に「ドリフト」します。',
          'これらの選択についてのデータ比較は[2026年クリエイティブライティング向けベストローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing)をご覧ください。',
          '三つのフロントエンドすべてで使用できるシステムプロンプトテンプレートは[フィクションライター向けローカルLLMプロンプト](/ja/power-local-llm/local-llm-prompts-for-fiction-writers)をご覧ください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ロールプレイにおいてサンプリング設定はモデルの選択と同様に重要です。温度0.85〜1.05、top-p 0.9〜0.95、繰り返しペナルティ1.1が出発点です。SillyTavernではキャラクター別にプリセットを保存できます；活用してください — 異なるキャラクターはしばしば異なる温度を求めます（緊迫した尋問シーンは0.7を好み；シュールな夢のシーケンスは1.2を好む）。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー：どのフロントエンドが外部通信するか',
        content:
          '**三つのフロントエンドはすべてデフォルトでテレメトリーなしのローカルのみです。** 各フロントエンドのオプションクラウド機能は明示的なオプトインで保護されています；正式な監査レベルの証拠が必要な場合はネットワーク監視で確認してください。',
        items: [
          '**SillyTavern：** テレメトリーなし。外部通信する可能性があるオプション機能：クラウドLLMバックエンド（OpenAI、Claudeなど — 設定した場合のみ）、翻訳拡張機能（デフォルトでクラウドAPIを使用；ローカルに設定可能）、Stable Diffusion画像生成（ローカルSDまたは設定したリモートエンドポイントを使用）、ウェブ検索拡張機能（クラウド検索を使用）。各機能はオプトインでラベル付けされています。',
          '**Agnai：** PromptQuorumが確認した限り、READMEに有効化するテレメトリー設定はありません。ホスト版agnai.chatではチャットがそのサービスを経由します。手元に残すには自己ホストしてください。クラウドAIの利用は任意です。',
          '**RisuAI：** テレメトリーはありません。翻訳、画像生成、クラウドLLMなどの機能は明示的な設定が必要です。risuai.netのWeb版はプロジェクトが配信しています。プログラムも手元に置きたい場合はデスクトップ版か自己ホストを使います。',
          '**プライバシー主張の確認：** インターネットアクセスなしでフロントエンドを実行（インストール後にWi-Fiをオフ）— ローカルモデルとチャット — すべてが機能することを確認。またはネットワークモニター（macOSのLittle Snitch、LinuxのWireshark）を実行してチャットセッション中の外部接続を観察してください。三つのフロントエンドはデフォルトでこのテストをパスします。',
          '**プライバシーが損なわれる可能性がある箇所：** クラウドLLMバックエンド（設定した場合；プロンプトと応答がマシンを離れる）、クラウドベースの翻訳拡張機能（翻訳するメッセージがサードパーティに送信される）、Stable Diffusionリモートエンドポイント、ウェブ検索拡張機能。各機能はユーザーの意図的な選択です。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '「プライバシー重視」のローカルフロントエンドは、指向するバックエンドと同程度のプライバシーしか持ちません。SillyTavernをGPT-5に向けるとロールプレイプロンプトがOpenAIに送信されます；Ollamaに向けるとすべてがローカルに保持されます。フロントエンド自体が制約ではありません；モデルバックエンドが制約です。',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: '判断：どのフロントエンドを選ぶべきか',
        content:
          '**三つの質問でほとんどのユーザーを適切な選択肢に導けます。**',
        columns: ['あなたの状況', '選択'],
        rows: [
          { 'あなたの状況': 'ソロライターで深いカスタマイズを求め、ツールの学習に時間を投資する意欲がある', '選択': 'SillyTavern' },
          { 'あなたの状況': '共有サーバーで他のライターとキャラクターとチャットを共有したい', '選択': 'Agnai' },
          { 'あなたの状況': '今日からチャットを始めたい；SillyTavernが過剰に感じられる', '選択': 'RisuAI' },
          { 'あなたの状況': '主にスマートフォンで書く', '選択': 'RisuAIのWebアプリ。アプリ版ならTauriTavernかChatterUI' },
          { 'あなたの状況': '3人以上で一緒に書くグループを運営している', '選択': 'Agnai（共有サーバー、1チャットに複数人）' },
          { 'あなたの状況': '複雑な世界観構築がある（50以上のロアエントリー、再帰トリガー）', '選択': 'SillyTavern（最も深いロアブック機能）' },
          { 'あなたの状況': '判断に迷っている', '選択': 'SillyTavern（デフォルト）。多機能すぎると感じる場合は、RisuAIのほうが手早く始められます（5分インストール）。カードは移行できます。' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '一人で調整するならSillyTavern、チャット共有ならAgnai、初心者にはRisuAIです。カードは3つの間で移せます。',
          },
          {
            type: 'plain-terms',
            text: '基本はSillyTavernから始めてください。ロールプレイフロントエンドが初めてで多機能すぎると感じる場合は、RisuAIなら5分でチャットを始められます。共有サーバーのマルチユーザーモードが特に必要な場合のみAgnaiを使用してください。三者のいずれかで作成したキャラクターカードは他のフロントエンドでも読み込めるため、選択は覆せます。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '拡張機能をインストールしたり精巧なロアブックを構築したりする前に、選択したフロントエンドで最初の10時間を過ごしてください。デフォルト設定にいくつかのコミュニティカードを加えるだけで適合性を評価するには十分です。早すぎる設定は、次のフロントエンドへの移行が吸収したであろうフリクションを生み出します。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ロールプレイフロントエンドの選択と使用でよくある失敗',
        items: [
          '**失敗1：モデルがボトルネックなのに機能を追い求める。** 7Bの汎用モデル上の優れたフロントエンドは、ロアブックシステムがどれほど優れていても平坦な対話しか生みません。有能なフロントエンドを選び、残りの予算を32B以上のクリエイティブライティング向けモデルに費やしてください。モデルについては[2026年クリエイティブライティング向けベストローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing)をご覧ください。',
          '**失敗2：クリエイティブモデルにデフォルトのサンプリング設定を使用する。** SillyTavern、Agnai、RisuAIはいずれも質問応答向けにチューニングされたデフォルト設定（温度約0.7、top-p約0.9）で提供されます。クリエイティブロールプレイには0.85〜1.05、top-p 0.9〜0.95、繰り返しペナルティ1.1が求められます。キャラクター別にプリセットを保存してください。',
          '**失敗3：コミュニティカードを読まずにインポートする。** chub.aiのカードには2,000トークンのジェイルブレイク言語のシステムプロンプト、デフォルト設定と競合するサンプリングオーバーライド、または説明に矛盾する性格フィールドが含まれている場合があります。使用前にエディターでカードを開き、システムプロンプトをサニタイズしてください。',
          '**失敗4：ペルソナ／ユーザープロファイルをスキップする。** 空の「ユーザー」ペルソナはモデルが誰が話しているかのアンカーを持たないことを意味します。名前、年齢、基本的な状況を持つ1段落のペルソナでさえ、デフォルトの空ユーザーよりも劇的に没入感のあるシーンを生み出します。',
          '**失敗5：カードではなくチャットウィンドウで編集する。** 「再生成」や「モデルに修正を依頼する」でモデルの出力を調整することはモデルに書かせる習慣を訓練します。編集をキャラクターカードまたはシステムプロンプトに保存してください；次のセッションはより高いレベルから始まります。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考文献',
        items: [
          '[SillyTavernドキュメント](https://docs.sillytavern.app/) — インストール、キャラクターカード、ロアブック、拡張機能、サンプリングプリセット。',
          '[SillyTavern GitHubリポジトリ](https://github.com/SillyTavern/SillyTavern) — ソースコード、リリースノート、コミュニティ拡張機能。',
          '[Agnai GitHubリポジトリ](https://github.com/agnaistic/agnai) — インストール、マルチユーザーサーバーセットアップ、キャラクターカード仕様。',
          '[RisuAI GitHubリポジトリ](https://github.com/kwaroran/RisuAI) — インストール、プラグインシステム、リリース。',
          '[Tavern v2キャラクターカード仕様](https://github.com/malfoyslastname/character-card-spec-v2) — フロントエンド横断のキャラクターカードフォーマット。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '2026年における最良のローカルロールプレイフロントエンドはどれですか？',
            a: '一人で使う大半の人にはSillyTavernです。調整が細かく、コミュニティと拡張機能が豊富です。複数人で同じチャットに書くならAgnai、手軽さ重視ならRisuAIです。3つともTavern v2カードとローカルバックエンドに対応するため、後の乗り換えも簡単です。',
          },
          {
            q: 'SillyTavern、Agnai、RisuAIは同じキャラクターカードを使用できますか？',
            a: 'はい。三者ともにTavern v2キャラクターカード仕様（JSONが埋め込まれたPNG）を読み込みます。SillyTavernで作成したカードはAgnaiとRisuAIで変換なしに開けます；逆も同様です。RisuAIはオプションフィールドでフォーマットを拡張していますが、RisuAIのTavern v2カードはSillyTavernとAgnaiでも読み込めます（拡張フィールドは無視されます）。フロントエンド間の移行は容易です。',
          },
          {
            q: 'これらのフロントエンドはチャットをクラウドサーバーに送信しますか？',
            a: 'Ollamaなどのローカルバックエンドで自分で動かす場合、標準では送信しません。チャット、カード、ロアブックは端末とブラウザに残ります。クラウドLLM、翻訳、画像生成、Web検索は設定した場合のみデータを送ります。ホスト版（risuai.net、agnai.chat）はWebサービスなので利用条件を確認してください。監査が必要ならネットワーク監視で確認します。',
          },
          {
            q: 'ロールプレイにはどのモデルを使うべきですか？',
            a: 'ハードウェアに余裕があればLlama 3.3 70B（Q4_K_Mで約43GB）が万能です。24GBならQwen3 32Bが手軽です。instructモデルが成人向けの創作場面を拒否する場合は、同じOllamaでHermes 3（Llama 3.1ベース）を試してください。創作向け調整のない13B未満のモデルは、キャラクターの口調が崩れがちです。[2026年の創作向けローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing)も参照してください。',
          },
          {
            q: 'SillyTavernは成人向けロールプレイ専用ですか？',
            a: 'いいえ。SillyTavernはキャラクターカード、ペルソナ管理、ロアブックを持つ汎用チャットフロントエンドであり、キャラクター駆動または対話豊かなクリエイティブ作業全般に有用です。多くのライターが非成人向けフィクションのドラフト、マルチキャラクターシーン、長期プロジェクトでの声の一貫性確保、脚本練習、ゲームナラティブのドラフトに使用しています。コミュニティキャラクターエコシステム（chub.ai）には成人向けコンテンツが含まれますが、それに限定されません。',
          },
          {
            q: 'キャラクターを友達と共有するにはどうすればよいですか？',
            a: '三つの方法があります。(1) キャラクターカードをPNGとしてエクスポートしてファイルを送信 — 三つのフロントエンドすべてで機能します。(2) キャラクターの共有だけでなくコラボレーティブなチャットを求める場合はAgnaiの共有サーバーモードを使用してください。(3) 公開リリースを求める場合はchub.aiまたは類似のリポジトリにカードを公開してください。ほとんどのライティンググループはオプション1（ファイル共有）と連携のためのDiscordチャンネルを選択します；オプション2は同じチャットを積極的に共同執筆するグループに適した選択肢です。',
          },
          {
            q: 'これらのフロントエンドはiPadやAndroidで動作しますか？',
            a: 'SillyTavernはAndroidでTermux経由で動作します（ターミナル設定とブラウザUI）。RisuAIはWebアプリをスマホのブラウザで使えます。公式GitHubリリースにAndroid・iOS版はありません。Agnaiはモバイルブラウザで使えます。アプリ版では、TauriTavernがAndroid APKとiOSのTestFlight版、ChatterUIがAndroid APKを提供しています。',
          },
          {
            q: '複数のユーザーで共有バックエンドを使用できますか？',
            a: '2つの意味で可能です。モデルだけを共有するなら、複数のツールや人が1台のOllamaサーバーを使います。チャットを共有するなら、複数人の会話に対応するAgnaiです。SillyTavernのマルチユーザーモード（config.yamlの`enableUserAccounts`）は設定とデータを利用者ごとに分けます。公開サーバーや信頼できない相手との利用は公式ドキュメントが避けるよう警告しています。RisuAIにはマルチユーザールームがあります。',
          },
          {
            q: 'ロアブックサポートが最良なのはどれですか？',
            a: '3つの中ではSillyTavernのロアブック調整が最も細かく、再帰スキャン、キーワード優先度、条件発動、キャラクター単位の適用、正規表現キーがあります。RisuAIも再帰スキャンに対応します。Agnaiのメモリーブックに再帰スキャンはありません。複雑な世界観ならSillyTavernから始めてください。',
          },
          {
            q: 'グループチャットはローカルバックエンドで安定していますか？',
            a: 'グループチャットは動作し、結果は主にモデル次第です。13B未満では声が似てきがちです。発言順の制御はSillyTavernが最も細かく、Agnaiは複数の人が参加でき、RisuAIは1つのチャットで複数キャラクターを扱えます。',
          },
          {
            q: 'TauriTavernはSillyTavernと違うのですか？',
            a: 'TauriTavernはSillyTavernをネイティブアプリにしたものです。画面は本家（1.19.1と同期）のままで、Node.jsの裏側をTauriを使いRustで書き直しています。バージョン2.5.1（2026年11月30日）はWindows、macOS、Linux、Android、iOS（TestFlight）向けです。AGPL-3.0の独立プロジェクトで公式クライアントではなく、Node専用のサーバープラグインは使えません。PromptQuorumは未検証です。',
          },
          {
            q: 'Marinara EngineはSillyTavernの代替になりますか？',
            a: 'なります。[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)はAGPL-3.0の独立したチャット・ロールプレイ・ゲームエンジンです。同じ名前は作者が配布するSillyTavern用プリセット（設定ファイルのみ）にも使われています。バージョン2.5.3（2026年11月28日）はWindowsインストーラー、Docker、Android用ブートストラップAPKを提供し、Ollama、LM Studio、KoboldCpp、クラウドAPIに接続できます。エージェントとゲームモードを備え、開発元はベータ版としています。PromptQuorumは未検証です。',
          },
            { q: 'RisuAIはローカルモデルや画像生成に対応していますか？', a: '対応しています。RisuAIはOllamaなどのローカルサーバーを含む好みのバックエンドに接続するフロントエンドで、設定した画像生成サービスを使う項目もあります。モデル自体は実行しないため、必要なハードウェアはバックエンド次第です。[RisuAIレビュー](/ja/power-local-llm/risuai-review)も参照してください。' },
            { q: '日本語の画面はありますか？', a: 'RisuAIのソースには英語、韓国語、簡体・繁体中国語、ドイツ語、スペイン語、ベトナム語の画面ファイルがあり、日本語はありません。内蔵の翻訳機能でメッセージは翻訳できます。SillyTavernには日本語を含む多数の言語ファイルがあります。' },
            { q: 'SillyTavernとCharacter.AIの違いは何ですか？', a: 'Character.AIは自社モデルを使うホスト型サービスです。SillyTavernは自分で動かすフリーソフトで、ローカルまたはクラウドの好きなモデルに接続します。ローカルならチャットは手元に残りますが、導入、モデル選び、更新は自分で行います。' },
        ],
      },
      countrySpecific: {
        id: 'country-specific-ja',
        title: '日本のロールプレイコミュニティ：ビジュアルノベル文化とSillyTavernエコシステム',
        content: [
          '日本のロールプレイLLMシーンは、欧米と異なる独自の文脈を持っています。ビジュアルノベル（VN）文化との強い親和性があり、SillyTavernのキャラクターカードシステムはVNのヒロインやキャラクターと相性が良い。NovelAI（クラウドサービス）が日本のユーザーに普及しているため、ローカル代替としてSillyTavernへの移行需要があります。',
          'Civitaiやpixivなどで配布されるキャラクターカードには日本語のものもあります。Tavern v2形式は日本語テキストを扱えます。配布元の利用条件を確認して使ってください。',
        ],
        items: [
          '**日本語キャラクターカードの入手先：** Civitaiやpixivなどのコミュニティ。カードはJSONを埋め込んだPNGなので、日本語テキストもそのまま扱えます。',
          '**NovelAIからSillyTavernへの移行：** NovelAI（クラウドサービス）からローカル環境へ移る場合、SillyTavernは指示テンプレートを調整できます。モデルは用途に合わせて実際に試して選んでください。',
          '**ビジュアルノベル系キャラクター：** 既存作品のキャラクターを使う二次創作は、権利者のガイドラインと著作権を確認してください。',
          '**RisuAIの日本語対応：** RisuAIのソースに日本語の画面ファイルはありません。公式GitHubリリースにAndroid・iOS版はなく、スマートフォンではWebアプリを使います。',
          '**日本のプライバシー文脈：** ローカルモデルを使い、クラウド機能を無効にすれば、会話は手元の環境に残ります。個人情報を扱う場合は、設定と通信を自分で確認してください。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連情報',
        items: [
          '[Rin Chat レビュー](/ja/power-local-llm/rin-chat-review) — SillyTavernのキャラクターカードを開け、ゲームマスター用ダイスを備えた、Windows・Linux向けの無料のクローズドソースのデスクトップアプリ。',
          '[RisuAIレビュー](/ja/power-local-llm/risuai-review) — ブラウザ中心のフロントエンドのダウンロードリンク、OS別の導入手順、動作要件。',
          '[SillyTavernレビュー](/ja/local-llms/sillytavern-review) — 3つの中で最も設定の自由度が高いフロントエンドの無料ダウンロード、OS別の導入手順、動作要件。',
          "[Backyard AIレビュー:ローカルAIキャラクターチャットとロールプレイ (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay) — サービスは終了しました。レビューで経緯を説明しています.",
          '[2026年クリエイティブライティング向けベストローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing) — モデル側；このガイドで推奨された選択肢の直接比較。',
          '[クリエイティブライティング向け無検閲ローカルLLM：倫理、法律、ベストプラクティス](/ja/power-local-llm/uncensored-local-llm-creative-writing-ethics) — 無検閲派生モデル（Hermes 3、Dolphin 3.0）が適切な選択肢となる場合と法律上の境界線。',
          '[2026年ベストローカルLLM](/ja/local-llms/best-local-llms) — より広いモデル全景；これらのフロントエンドの背後にどのモデルをインストールするかを選ぶ際に有用。',
          '[Ollama vs LM Studio](/ja/local-llms/ollama-vs-lm-studio) — これらのフロントエンドと組み合わせる最も一般的な二つのバックエンド；どちらを先にインストールするか。',
          '[ペルソナプロンプティング](/ja/prompt-engineering/persona-prompting) — キャラクター音声のためのシステムプロンプト構造；三つのフロントエンドすべてで機能します。',
          '[温度とTop-P：AIの創造性を制御する](/ja/prompt-engineering/temperature-and-top-p-control-ai-creativity) — これらのフロントエンドがサポートするキャラクター別プリセットのサンプリングガイド。',
          '[フィクションライター向けローカルLLMプロンプト](/ja/power-local-llm/local-llm-prompts-for-fiction-writers) — キャラクター駆動フィクション用のすぐに使えるシステムプロンプトテンプレート；SillyTavern、Agnai、RisuAIすべてで機能します。',
          '[2026年のおすすめモバイルLLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 小型端末や控えめなハードウェア向けのモデル紹介。',
          '[SillyTavernの中国語ロールプレイ設定](/ja/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern：中国語ロールプレイ向けキャラクターカード設定。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: 'SillyTavern vs Agnai vs RisuAI：2026年最佳本地角色扮演前端对比',
    seoTitle: 'SillyTavern vs Agnai vs RisuAI：怎么选（2026）',
    intro:
      'SillyTavern、Agnai和RisuAI是2026年本地LLM领域三个成熟的开源角色扮演前端。它们都可以搭配Ollama、llama.cpp或OpenAI兼容端点，但功能密度各有侧重：SillyTavern适合深度自定义；Agnai面向多人、多机器人的对话；RisuAI是在SillyTavern显得过于繁复时的轻量替代。本指南比较角色卡、人设、世界书、群聊、模型支持、隐私和平台，并介绍Marinara Engine、TauriTavern等其他SillyTavern替代品。',
    metaDescription: '本地LLM角色扮演前端对比：SillyTavern适合深度自定义，Agnai适合多用户服务器，RisuAI更轻量。涵盖角色卡、世界书、群聊与隐私。',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-zh.webp',
    twitterDescription:
      '三款本地角色扮演前端对比：SillyTavern（深度自定义）、Agnai（多用户）、RisuAI（轻量替代）。角色卡片、知识库、群组聊天、隐私保护。',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      '通过专用聊天前端（配备角色卡片、人格管理和群组场景）运行本地LLM的角色扮演写作者、角色设计师、小说协作者和创意写作团队。',
    readTime: '阅读约13分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '本地角色扮演前端',
    targetKeywords: [
      'SillyTavern vs Agnai',
      'Agnai vs RisuAI',
      '最佳本地角色扮演UI',
      'SillyTavern Ollama配置',
      '角色卡片 本地LLM',
      'RisuAI vs SillyTavern',
    ],
    leadAnswerBlock:
      '**对多数单人用户来说，SillyTavern是默认选择：角色卡和世界书控制细致，扩展多，社区大。需要多人在同一聊天中写作时选Agnai。RisuAI更轻量，提供risuai.net网页版和桌面安装包。三者都能读取Tavern v2角色卡，并可连接Ollama等本地后端。按使用方式选择：单人深度自定义→SillyTavern；共享聊天→Agnai；最快上手→RisuAI。**',
    quickAnswerTop: {
      zh: {
        question: '2026年最佳本地LLM角色扮演前端是哪个：SillyTavern、Agnai还是RisuAI？',
        answer:
          'SillyTavern是多数用户的默认选择：控制项最细、社区大、扩展多。Agnai专为多人、多机器人对话设计。RisuAI适合觉得SillyTavern过于繁重的用户。三者均开源，能读取Tavern v2角色卡，并可连接Ollama等本地后端。SillyTavern也有多用户模式，但每个人的数据相互独立，并不共享聊天。回复质量主要取决于模型。',
        bullets: [
          'SillyTavern——功能最深、社区规模大，是有自定义需求的独立用户的默认选择。',
          'Agnai——面向多人、多机器人的群组对话，适合共同写作。',
          'RisuAI——三者中最轻量；当SillyTavern的功能密度成为障碍时选择。',
          '三者均支持Tavern v2角色卡片；在一个中创建的卡片可在其他中使用。',
          '三者均可连接Ollama、llama.cpp、LM Studio、vLLM和任何OpenAI兼容端点。',
          '三者均为开源，完全本地运行；默认无遥测数据。',
          '模型推荐：Llama 3.3 70B（强力全能）、Hermes 3（拒答较少）、Qwen3 32B（24GB设备默认）。',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速概览', anchor: '#quick-facts' },
      { label: '测试方法', anchor: '#how-we-tested' },
      { label: '三前端对比', anchor: '#comparison' },
      { label: 'SillyTavern深度分析', anchor: '#sillytavern' },
      { label: 'Agnai深度分析', anchor: '#agnai' },
      { label: 'RisuAI深度分析', anchor: '#risuai' },
      { label: 'SillyTavern替代品：Marinara Engine、TauriTavern等', anchor: '#alternatives' },
        { label: '角色卡片格式（Tavern v2）', anchor: '#character-cards' },
      { label: '各前端模型推荐', anchor: '#models' },
      { label: '隐私：哪个前端会向外发送数据', anchor: '#privacy' },
      { label: '决策：选择你的前端', anchor: '#decision' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '参考资料', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '延伸阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**2026年，对多数单人用户来说SillyTavern是默认选择。** 角色卡和世界书控制细致，扩展生态大，设置项丰富。',
          '**共同写作选Agnai。** 群组对话支持多人与多个机器人聊天。SillyTavern提供独立账户，RisuAI有多人房间，但Agnai正是围绕这一用途设计的。',
          '**RisuAI是轻量替代品。** 同样支持Tavern v2角色卡，有risuai.net网页版以及Windows、macOS、Linux安装包。',
          '**三者均支持Tavern v2角色卡片规格。** 在SillyTavern中构建的卡片在Agnai和RisuAI中无需转换即可使用。前端之间的迁移非常简单。',
          '**三者均可与Ollama、llama.cpp、LM Studio和任何OpenAI兼容端点配合。** 三者均不会将您锁定在特定的模型后端；切换后端只需修改配置。',
          '**隐私：三者默认情况下均完全本地运行，无遥测数据。** 每个前端中的可选云端功能（翻译、图像生成）仅在明确启用后才会向外通信。如需正式审计级别的证据，请通过网络监控进行验证。',
          '**模型选择比前端选择更重要。** 出色的前端配合小型通用模型产生平淡的对话；基础前端配合Llama 3.3 70B产生生动的场景。模型选择请参见[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing)。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速概览',
        items: [
          '**SillyTavern** — Node.js + 浏览器UI，本地托管。自定义最深、社区规模大。',
          '**Agnai** — Node.js + 浏览器界面；可本地运行或作为共享服务器。面向多用户、多机器人聊天。',
          '**RisuAI** — 网页版加Tauri桌面应用；功能更少，首次运行简单。',
          '**角色卡片规格：** 三者均支持Tavern v2（标准格式）；相互兼容。',
          '**模型后端：** Ollama、llama.cpp、LM Studio、vLLM、任何OpenAI兼容端点，以及云端API（可选）。',
          '**默认隐私设置：** 三者默认均为纯本地运行，无遥测数据，无分析。可选的云端功能需要明确启用。',
          '**平台：** SillyTavern和Agnai支持macOS、Windows和Linux；SillyTavern还可通过Termux在Android上运行。RisuAI提供Windows、macOS、Linux安装包和网页版；官方发布版没有Android或iOS安装包。',
            '**最近更新：** SillyTavern 1.19.1（2026年11月19日），RisuAI v2026.10.295（2026年11月9日，2026年12月11日仍有提交），Agnai最近一次提交为2026年11月25日。',
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: '测试方法',
        content:
          '本指南的评测基于对三个前端的实际使用，而非功能列表比较。',
        items: [
          '**版本：** SillyTavern 1.x（稳定分支）、Agnai最新稳定版、RisuAI最新桌面版（2026年5月）。',
          '**后端：** Ollama 0.5+运行Llama 3.3 70B Q4_K_M作为所有三个前端的主要测试模型。',
          '**测试场景：** 将相同的Tavern v2角色卡片载入三个前端；在每个前端中运行相同的5个对话提示；包含3个角色的群组聊天场景；包含25个条目的知识库（关键词触发器加两个递归条目）；从第三方预设文件导入采样预设。',
          '**安装时间：** 在同一机器上每个前端3次全新安装的中位数。',
          '**功能评估：** 描述为"更简单"或"有限"的功能反映的是测试场景中可观察到的行为，而非文档声明。在知识库深度或群组聊天稳定性方面，评测结论基于观察到的行为。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '三前端对比',
        content:
          '**相同的角色卡片、相同的模型后端——功能密度和目标用户不同。** 下表列出了与决策相关的差异。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '单人深度自定义选SillyTavern，共享聊天选Agnai，想轻松上手选RisuAI。三者都能读取Tavern v2角色卡，并可连接本地模型后端。',
          },
          {
            type: 'plain-terms',
            text: '除非有特定原因，否则选择SillyTavern——它是三者中设置项最多的。如果想与其他作者共享服务器，选择Agnai。如果SillyTavern显得过于繁复且想在5分钟内开始聊天，选择RisuAI。由于三者使用相同的角色卡片，之后切换也很容易。',
          },
        ],
        columns: ['功能', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'],
        rows: [
          { '功能': '主要界面', 'SillyTavern': '本地Node.js + 浏览器', 'Agnai': '本地Node.js + 浏览器，或共享服务器', 'RisuAI': '网页版、Tauri桌面应用或自托管' },
          { '功能': '配置时间（首次运行）', 'SillyTavern': '约15分钟', 'Agnai': '约10分钟（单用户）；约30分钟（服务器）', 'RisuAI': '约5分钟' },
          { '功能': '角色卡片', 'SillyTavern': 'Tavern v2（完整规格）+ 扩展', 'Agnai': 'Tavern v2', 'RisuAI': 'Tavern v2 + 自有格式' },
          { '功能': '人格/用户档案', 'SillyTavern': '原生支持，多人格，按角色设置', 'Agnai': '原生支持，多用户', 'RisuAI': '原生支持，更简单' },
          { '功能': '知识库/世界信息', 'SillyTavern': '原生支持，非常灵活（递归扫描）', 'Agnai': '原生记忆书，无递归扫描', 'RisuAI': '原生支持，含递归扫描' },
          { '功能': '群组聊天（多角色）', 'SillyTavern': '原生支持，功能成熟', 'Agnai': '原生支持', 'RisuAI': '原生支持，较简单' },
          { '功能': '多用户/共享服务器', 'SillyTavern': '账户独立，不共享聊天', 'Agnai': '支持，多人同一聊天', 'RisuAI': '多人房间' },
          { '功能': '扩展/插件', 'SillyTavern': '庞大的生态系统（正则表达式、预设、自定义UI）', 'Agnai': '较小', 'RisuAI': '插件系统，库较小' },
          { '功能': '后端支持', 'SillyTavern': 'Ollama、llama.cpp、LM Studio、vLLM、OAI兼容、KoboldAI、Aphrodite', 'Agnai': 'Ollama、llama.cpp、LM Studio、OAI兼容', 'RisuAI': 'Ollama、llama.cpp、LM Studio、OAI兼容' },
          { '功能': '默认遥测', 'SillyTavern': '无', 'Agnai': '无', 'RisuAI': '无' },
          { '功能': '最适合', 'SillyTavern': '需要深度自定义的独立用户', 'Agnai': '共享服务器、多用户协作', 'RisuAI': '首次用户、轻量配置' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '差别更多在使用方式而非质量：同一模型、同一角色卡下回复相近，但各前端组装提示词的方式不同。按写作习惯选择：单人细调、与他人在同一聊天中协作，或用网页版、桌面应用快速开始。',
          },
        ],
      },
      sillytavern: {
        id: 'sillytavern',
        title: 'SillyTavern：深度自定义的默认选择',
        content:
          '**SillyTavern是三者中设置项最多的前端。** 它拥有庞大的社区、细致的角色卡片功能和众多扩展。',
        items: [
          '**安装：** `git clone`仓库，`npm install`，`npm start`。本地服务器运行在`http://localhost:8000`。跨平台——macOS、Windows、Linux，以及Android上的Termux。配置存储在`data/default-user/`目录中（设置、角色、世界信息、预设）。',
          '**角色卡片：** 完整的Tavern v2规格支持。拖放导入（含嵌入JSON的PNG），在UI中浏览和编辑字段，导出回PNG。在SillyTavern中创建的卡片可在Agnai和RisuAI中顺畅打开；反之亦然。',
          '**知识库/世界信息：** 三者中最灵活的。支持递归扫描（触发其他条目的条目）、关键词优先级、条件触发器和按角色范围设置。适合世界观比角色更复杂的长期活动的理想工具。',
          '**群组聊天：** 成熟的多角色实现。定义哪些角色在场景中、设置回合顺序或模型驱动的发言顺序，观察模型在交流过程中保持不同声音。当群组场景是工作核心时的选择。',
          '**扩展：** 正则表达式替换（在显示前清理模型输出）、预设（按角色设置采样参数）、Stable Diffusion集成（图像生成）、翻译、网络搜索、自定义UI。附加组件生态系统很丰富。',
          '**优势：** 独立角色扮演、长期个人项目、深度自定义需求、复杂世界观构建。',
          '**不足：** 多用户模式是分隔账户而不是共享聊天，且SillyTavern文档说明其密码并非安全功能；设置项很多，新手容易无从下手。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '从SillyTavern的默认预设和来自chub.ai或SillyTavern社区的一两张角色卡片开始。在最初10小时使用前抵制安装扩展的冲动——大多数用户只需默认设置加上正则表达式替换和一个翻译扩展就足够了。',
          },
        ],
      },
      agnai: {
        id: 'agnai',
        title: 'Agnai：多用户选择',
        content:
          '**Agnai围绕多用户、多机器人聊天设计。** 角色卡基础与SillyTavern相同，自定义选项较少，服务器模式下多人可加入同一对话。',
        items: [
          '**安装（本地）：** 运行`npm install agnai -g`后执行`agnai`，访问`http://localhost:3001`。MongoDB和Redis为可选项；没有数据库时仅以访客模式运行。',
          '**安装（共享服务器）：** 添加MongoDB以启用用户账户及角色、聊天的共同归属。项目README还提供包含MongoDB的Docker Compose文件。',
          '**角色卡片：** Tavern v2；完整的导入/导出。卡片规格与SillyTavern相同，因此卡片可在前端之间转移。',
          '**人格系统：** 原生多用户支持。每个用户都有人格；用户选择每次聊天中启用哪个人格。适合多位作者希望拥有各自档案的共享服务器。',
          '**知识库/世界信息：** 具备，但不如SillyTavern强大。适合大多数项目；缺少深度递归扫描功能。',
          '**群组聊天：** 原生支持，比SillyTavern更简单。适合2到4个角色场景的常见情况。',
          '**优势：** 共享服务器（写作小组、朋友圈、共享角色的小型社区）、协作角色扮演、多用户需要共同写作的项目。',
          '**劣势：** 扩展生态系统比SillyTavern小；知识库递归功能有限；不适合深度独立自定义。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于共享服务器，建议在带TLS的反向代理（Caddy最简单）后面运行Agnai。默认配置是HTTP，监听单个端口——适合localhost但不适合向其他作者公开的服务器。README涵盖了生产环境设置。',
          },
        ],
      },
      risuai: {
        id: 'risuai',
        title: 'RisuAI：轻量替代方案',
        content:
          '**当SillyTavern显得过于繁复时，RisuAI是正确的选择。** 相同的Tavern v2角色卡片、更小的功能界面、打包为桌面应用而非本地Web服务器。无摩擦的首次运行体验是其差异化优势。',
        items: [
          '**安装：** 直接使用[risuai.net](https://risuai.net)网页版，或从GitHub Releases安装Windows、macOS（Apple Silicon和Intel）、Linux桌面版。README还记录了用于自托管的Docker配置。网页版和安装包无需终端。',
          '**角色卡片：** Tavern v2加上RisuAI自己的扩展格式（更多模块字段、剧情触发器）。来自SillyTavern和Agnai的卡片可顺畅载入；在RisuAI中创建的卡片大多可移植回其他两者。',
          '**人格系统：** 具备，比SillyTavern更简单。每次聊天一个活动人格，可在UI中切换。',
          '**世界书：** 支持，并有递归扫描设置。SillyTavern的触发控制更多。',
          '**群组聊天：** 原生支持；适用于典型的2到4角色场景。',
          '**插件：** 比SillyTavern生态系统更小。核心功能覆盖了大多数常见需求（角色编辑、采样预设、知识库管理）无需第三方附加组件。',
          '**优势场景：** 新手、希望网页界面适合手机使用、喜欢比SillyTavern更简洁界面的用户。还有表情立绘、TTS和内置翻译。小型模型可参考[2026年最佳移动端LLM模型](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm)。',
          '**不足：** 扩展少于SillyTavern，官方GitHub发布版没有Android或iOS安装包。',
        ],
        callouts: [
          {
            type: 'note',
            text: '手机上请使用risuai.net网页版。risuai.net在支持平台中列出了Android，但官方GitHub发布版v2026.10.295不含Android或iOS安装包。如需打包应用，请看下文替代品中的TauriTavern或ChatterUI。',
          },
        ],
      },
      alternatives: { id: 'alternatives', title: 'SillyTavern替代品：Marinara Engine、TauriTavern等', content: '**除Agnai和RisuAI外，还有以下常见的SillyTavern替代品。** 信息来自各项目仓库，PromptQuorum未测试过。', columns: ['项目', '简介', '许可证', '最新版本'], rows: [{ '项目': '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', '简介': '内置智能体的聊天与游戏引擎（测试版）', '许可证': 'AGPL-3.0', '最新版本': '2.5.3（2026年11月28日）' }, { '项目': '[TauriTavern](https://github.com/Darkatse/TauriTavern)', '简介': '桌面和移动端原生版SillyTavern', '许可证': 'AGPL-3.0', '最新版本': '2.5.1（2026年11月30日）' }, { '项目': '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', '简介': '基于Bun的SillyTavern分支（测试版）', '许可证': 'AGPL-3.0', '最新版本': '1.8.4（2026年11月25日）' }, { '项目': '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', '简介': '自托管聊天前端，可导入V1至V3角色卡', '许可证': '源码可见，非商业', '最新版本': '桌面每夜构建版' }, { '项目': '[ChatterUI](https://github.com/Vali-98/ChatterUI)', '简介': '运行本地模型或API的Android应用', '许可证': 'AGPL-3.0', '最新版本': '0.10.0（2026年9月22日）' }, { '项目': '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', '简介': '单文件GGUF运行器，自带故事界面', '许可证': 'AGPL-3.0', '最新版本': '1.126.2（2026年12月4日）' }, { '项目': '[Talemate](https://github.com/vegu-ai/talemate)', '简介': '跟踪世界与游戏状态的叙事工具', '许可证': 'AGPL-3.0', '最新版本': '0.40.1（2026年11月21日）' }], items: ['**Marinara Engine与SillyTavern：** 想要内置智能体和游戏模式选Marinara Engine；依赖其扩展和预设则选SillyTavern。', '**切换前：** 导出角色卡和世界书，保留旧安装，先在新工具中测试一个角色和一段长聊天。', '**别忘了模型：** 多数只是前端，没有本地后端或API密钥就不会回复。'] },
      characterCards: {
        id: 'character-cards',
        title: '角色卡片格式（Tavern v2）：通用语言',
        content:
          '**三个前端均支持Tavern v2角色卡片规格，使前端之间的迁移变得简单。** 卡片是元数据中嵌入JSON的PNG文件；同一文件可在三者任一中打开。',
        items: [
          '**Tavern v2卡片包含：** 名称、描述、性格、场景、第一条消息、示例对话、标签、创作者备注和系统提示。可选字段涵盖知识库条目和角色特定的采样设置。',
          '**Character Card V3：** 2024年发布的后续规范，增加资源文件、多语言作者备注等元数据。SillyTavern和RisuAI的代码可读取V3卡。PromptQuorum未测试Agnai如何处理V3专有字段。',
          '**重要性：** 整个社区构建的角色生态系统（chub.ai、JanitorAI导出、以角色为主题的Discord服务器）都使用Tavern v2。他人创建的卡片无需转换即可在您的前端中加载。',
          '**规格的限制：** Tavern v2涵盖静态角色定义。长期场景记忆、动态关系状态和聊天特定的覆盖是各前端自己的实现。在前端之间迁移活跃聊天比仅迁移角色卡片更困难。',
          '**清理导入的卡片：** 来自chub.ai的卡片可能包含修改模型行为的采样预设、系统提示覆盖或激进的越狱提示。在使用下载的卡片前请阅读系统提示和性格字段——尤其是在共享服务器场景（Agnai）中，一张卡片会影响所有用户。',
          '**创建自己的卡片：** 三个前端都有卡片编辑器。SillyTavern的功能最齐全；RisuAI的UI最简洁。在从头创建之前先编辑几张现有卡片——看过示例后字段语义会更容易理解。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '导入的社区卡片可能携带隐藏行为：长越狱系统提示、采样覆盖、人格矛盾。首次使用前请在编辑器中打开每张下载的卡片并阅读系统提示字段。在共享服务器场景（Agnai）中，一张有问题的卡片会影响所有用户。',
          },
        ],
      },
      models: {
        id: 'models',
        title: '各前端模型推荐',
        content:
          '**前端选择不限制模型选择。** 三者均支持相同的后端——Ollama最为常见——以下模型推荐同样适用于SillyTavern、Agnai和RisuAI。',
        items: [
          '**Llama 3.3 70B** — 角色工作中强力的本地全能选择。能很好地遵循角色方向，当系统提示将工作定位为小说时可处理黑暗主题。Q4_K_M请预留45GB以上显存（仅文件就约43GB）。',
          '**Qwen3 32B** — 24GB设备的选择。Q4_K_M版本约20GB，在24GB显卡上仍有上下文空间。',
          '**Command A+** — Cohere的218B混合专家模型（25B激活），2026年5月以Apache 2.0发布。远超消费级显卡能力，只有服务器硬件才适合。',
          '**Hermes 3（基于Llama 3.1）** — Nous Research的微调版本，强调按用户指令行事，因此比普通instruct模型拒答更少。在Ollama中同时保留两者是常见做法。',
          '**Mistral Large** — 规模大得多、支持128K上下文的模型。消费级GPU装不下，仅在您有服务器硬件时考虑。',
          '**严肃角色扮演工作应避免：** 任何没有创意写作微调的13B以下模型。小型通用模型在5到10次交流内失去声音一致性；角色会"漂移"到模型的默认声音。',
          '关于这些选择的直接对比数据，请参见[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing)。',
          '适用于所有三个前端的即用型系统提示模板，请参见[小说写作者的本地LLM提示词](/zh/power-local-llm/local-llm-prompts-for-fiction-writers)。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于角色扮演，采样设置与模型选择同样重要。温度0.85-1.05、top-p 0.9-0.95、重复惩罚1.1是起点。SillyTavern允许按角色保存预设；充分利用这一功能——不同角色通常需要不同的温度（紧张的审讯场景需要0.7；超现实的梦境序列需要1.2）。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私：哪个前端会向外发送数据',
        content:
          '**三个前端默认情况下均为纯本地运行，无遥测数据。** 每个前端中的可选云端功能受到明确选择加入的保护；如需正式审计级别的证据，请通过网络监控进行验证。',
        items: [
          '**SillyTavern：** 无遥测数据。可能进行外部通信的可选功能：云端LLM后端（OpenAI、Claude等——仅在配置时）、翻译扩展（默认使用云端API；可配置为本地）、Stable Diffusion图像生成（使用您的本地SD或配置的远程端点）、网络搜索扩展（使用云端搜索）。每项均为选择加入并有标签说明。',
          '**Agnai：** PromptQuorum在README中未发现需要启用的遥测选项。使用托管站点agnai.chat时，聊天会经过该服务；如需留在本机请自托管。云端AI服务可自行选择。',
          '**RisuAI：** 无遥测。翻译、图像生成、云端LLM等功能需手动配置。risuai.net网页版由项目方提供；若希望程序也在本机，请用桌面版或自托管。',
          '**验证隐私声明：** 在没有网络访问的情况下运行前端（安装后关闭Wi-Fi）——与本地模型聊天——确认一切正常工作。或运行网络监控器（macOS上的Little Snitch，Linux上的Wireshark）并在聊天会话期间观察出站连接。三个前端默认情况下都能通过此测试。',
          '**隐私可能被破坏的地方：** 云端LLM后端（您配置了它们；提示和响应会离开您的机器）、基于云的翻译扩展（您翻译的消息被发送给第三方）、Stable Diffusion远程端点、网络搜索扩展。每项都是用户的刻意选择。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '"隐私优先"的本地前端只有与其指向的后端一样私密。将SillyTavern指向GPT-5会将您的角色扮演提示发送给OpenAI；指向Ollama则将一切保持在本地。前端本身不是限制；模型后端才是。',
          },
        ],
      },
      decision: {
        id: 'decision',
        title: '决策：应该选择哪个前端',
        content:
          '**三个问题可以引导大多数用户找到正确的选择。**',
        columns: ['您的情况', '选择'],
        rows: [
          { '您的情况': '我是独立写作者，需要深度自定义，愿意花时间学习工具', '选择': 'SillyTavern' },
          { '您的情况': '我想在共享服务器上与其他作者共享角色和聊天记录', '选择': 'Agnai' },
          { '您的情况': '我想今天就开始聊天；SillyTavern感觉过于繁复', '选择': 'RisuAI' },
          { '您的情况': '我主要在手机上写作', '选择': 'RisuAI网页版；想要应用则用TauriTavern或ChatterUI' },
          { '您的情况': '我组织3人以上共同写作的小组', '选择': 'Agnai（共享服务器，多人同一聊天）' },
          { '您的情况': '我有复杂的世界观构建（50+知识库条目、递归触发器）', '选择': 'SillyTavern（知识库功能最深）' },
          { '您的情况': '我不确定', '选择': 'SillyTavern（默认）。如果觉得功能过多，RisuAI上手更快（5分钟安装）。卡片可以转移。' },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '单人且需要自定义选SillyTavern，共享聊天选Agnai，新手选更轻的RisuAI。角色卡可在三者间迁移。',
          },
          {
            type: 'plain-terms',
            text: '默认从SillyTavern开始。如果您从未使用过角色扮演前端且觉得它功能过多，RisuAI可让您在5分钟内开始聊天。只有在明确需要共享服务器多用户模式时才使用Agnai。在三者任一中创建的角色卡片都可在其他前端中加载，所以选择是可逆的。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '在安装扩展或构建精心设计的知识库之前，先在选择的前端中度过最初10小时。默认设置加上几张社区卡片足以评估适合度。过早的配置会产生摩擦，而这些摩擦本可以在迁移到下一个前端时被吸收。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '选择和使用角色扮演前端的常见错误',
        items: [
          '**错误1：当模型是瓶颈时追求功能。** 出色的前端配合7B通用模型产生平淡的对话，无论知识库系统有多好。选择一个合适的前端，将剩余预算花在32B以上的创意写作友好型模型上。模型方面请参见[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing)。',
          '**错误2：在创意模型上使用默认采样设置。** SillyTavern、Agnai和RisuAI都以针对问答调优的默认设置发布（温度约0.7，top-p约0.9）。创意角色扮演需要0.85-1.05，top-p 0.9-0.95，重复惩罚1.1。按角色保存预设。',
          '**错误3：不阅读就导入社区卡片。** 来自chub.ai的卡片可能包含2,000个token的越狱语言系统提示、与您的默认设置冲突的采样覆盖，或与描述矛盾的性格字段。使用前在编辑器中打开卡片；清理系统提示。',
          '**错误4：跳过人格/用户档案。** 空白的"用户"人格意味着模型没有谁在说话的锚点。即使是包含姓名、年龄和基本情况的一段话人格，也会比默认空用户产生明显更有沉浸感的场景。',
          '**错误5：在聊天窗口而非卡片中编辑。** 通过"重新生成"或"让模型修正"来调整模型输出会训练依赖模型代替写作的习惯。将编辑保存回角色卡片或系统提示；下次会话从更高的基线开始。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[SillyTavern文档](https://docs.sillytavern.app/) — 安装、角色卡片、知识库、扩展、采样预设。',
          '[SillyTavern GitHub仓库](https://github.com/SillyTavern/SillyTavern) — 源代码、发行说明、社区扩展。',
          '[Agnai GitHub仓库](https://github.com/agnaistic/agnai) — 安装、多用户服务器设置、角色卡片规格。',
          '[RisuAI GitHub仓库](https://github.com/kwaroran/RisuAI) — 安装、插件系统、版本发布。',
          '[Tavern v2角色卡片规格](https://github.com/malfoyslastname/character-card-spec-v2) — 跨前端角色卡片格式。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '2026年最佳本地角色扮演前端是哪个？',
            a: '多数单人用户选SillyTavern：控制最细、社区大、扩展多。多人在同一聊天写作选Agnai。想最轻松上手选RisuAI。三者都读取Tavern v2角色卡并连接本地后端，之后切换也很容易。',
          },
          {
            q: 'SillyTavern、Agnai和RisuAI可以使用相同的角色卡片吗？',
            a: '可以。三者均支持Tavern v2角色卡片规格，即嵌入JSON的PNG文件。在SillyTavern中创建的卡片无需转换即可在Agnai和RisuAI中打开，反之亦然。RisuAI用可选字段扩展了格式，但RisuAI的Tavern v2卡片在SillyTavern和Agnai中仍可加载（扩展字段会被忽略）。前端间迁移非常简单。',
          },
          {
            q: '这些前端会将我的聊天记录发送到云服务器吗？',
            a: '自行运行并使用Ollama等本地后端时，默认不会：聊天、角色卡和世界书保留在本机和浏览器中。云端LLM、翻译、图像生成和网络搜索只有在你配置后才发送数据。托管版本（risuai.net、agnai.chat）是网络服务，请查看其条款。如需审计级证据，请用网络监控工具验证。',
          },
          {
            q: '角色扮演应该使用哪个模型？',
            a: '硬件允许时，Llama 3.3 70B是不错的全能选择（Q4_K_M约43GB）。24GB显卡可用更轻的Qwen3 32B。若instruct模型拒绝虚构的成人场景，可在同一Ollama中尝试Hermes 3（基于Llama 3.1）。13B以下且未做创作微调的模型往往很快丢失角色语气。参见[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing)。',
          },
          {
            q: 'SillyTavern只适合成人角色扮演吗？',
            a: '不是。SillyTavern是一个通用聊天前端，配备角色卡片、人格管理和知识库——适用于任何对话丰富或以角色为核心的创意工作。许多写作者将其用于非成人小说写作、多角色场景、长期项目中的声音一致性研究、编剧练习和游戏叙事草稿。社区角色生态系统（chub.ai）包含成人内容，但不仅限于此。',
          },
          {
            q: '如何与朋友分享角色？',
            a: '三种方式：(1) 将角色卡片导出为PNG并发送文件——在三个前端中均可使用。(2) 如果需要协作聊天而不仅仅是共享角色，使用Agnai的共享服务器模式。(3) 如果想公开发布，将卡片发布到chub.ai或类似平台。大多数写作小组选择方式1（文件共享）加Discord频道协调；方式2适合积极共同创作同一聊天的群组。',
          },
          {
            q: '这些前端在iPad或Android上可以使用吗？',
            a: 'SillyTavern可通过Termux在Android上运行（需终端安装，浏览器界面）。RisuAI可在手机浏览器中使用网页版；官方GitHub发布版没有Android或iOS安装包。Agnai可在移动浏览器中使用。打包应用方面，TauriTavern提供Android APK和iOS TestFlight版，ChatterUI提供Android APK。',
          },
          {
            q: '可以为多个用户使用共享后端吗？',
            a: '可以，分两种情况。只共享模型：让多个前端或多人连接同一Ollama服务器。共享聊天：使用支持多人同一对话的Agnai。SillyTavern的多用户模式（config.yaml中的`enableUserAccounts`）让每人拥有独立设置和数据；其文档警告不要用于公共服务器或面向不受信任的用户。RisuAI提供多人房间。',
          },
          {
            q: '哪个知识库支持最好？',
            a: '三者中SillyTavern的世界书控制最细：递归扫描、关键词优先级、条件触发、按角色生效和正则关键词。RisuAI同样支持递归扫描。Agnai的记忆书没有递归扫描。复杂世界观建议从SillyTavern开始。',
          },
          {
            q: '在本地后端上群组聊天稳定吗？',
            a: '群聊可用，效果主要取决于模型：13B以下的小模型容易声音趋同。SillyTavern对发言顺序的控制最多。Agnai支持多位真人参与群聊。RisuAI支持在一个聊天中使用多个角色。',
          },
          {
            q: 'TauriTavern和SillyTavern有什么不同？',
            a: 'TauriTavern把SillyTavern打包为原生应用：前端沿用上游（同步至1.19.1），Node.js后端用Rust和Tauri重写。2.5.1版（2026年11月30日）支持Windows、macOS、Linux、Android和iOS（TestFlight）。它是独立的AGPL-3.0项目，并非官方客户端，不支持仅限Node的服务器插件。PromptQuorum未测试过。',
          },
          {
            q: 'Marinara Engine能替代SillyTavern吗？',
            a: '可以。[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)是独立的聊天、角色扮演和游戏引擎，采用AGPL-3.0；同名的SillyTavern预设包则只是作者发布的设置文件。2.5.3版（2026年11月28日）提供Windows安装程序、Docker和Android引导APK，可连接Ollama、LM Studio、KoboldCpp和云端API。它内置智能体和游戏模式，项目方称其为测试版。PromptQuorum未测试过。',
          },
            { q: 'RisuAI支持本地模型和图像生成吗？', a: '支持。RisuAI是连接到你所选后端的前端，包括Ollama等本地服务器，并可设置使用你配置的图像生成服务。它本身不运行模型，硬件要求取决于后端。参见[RisuAI评测](/zh/power-local-llm/risuai-review)。' },
            { q: '这些界面支持哪些语言？', a: 'RisuAI源代码包含英语、韩语、简体和繁体中文、德语、西班牙语和越南语界面文件，没有日语；内置翻译器可翻译消息。SillyTavern包含多种语言文件，包括简体和繁体中文、日语、韩语等。' },
            { q: 'SillyTavern和Character.AI有什么区别？', a: 'Character.AI是使用自家模型的托管服务。SillyTavern是自行运行的自由软件，可连接你选择的本地或云端模型。使用本地后端时聊天留在自己的设备上，但安装、选模型和更新需自己完成。' },
        ],
      },
      countrySpecific: {
        id: 'country-specific-zh',
        title: '台灣與香港角色扮演社群：繁體中文支援與RisuAI本地化',
        content: [
          '使用繁体中文的台湾和香港用户，同样可以在这三个前端中进行角色扮演。RisuAI和SillyTavern都提供繁体中文界面文件。',
          '中文输出质量主要取决于模型。可以在系统提示词中指定使用繁体中文，并用自己的角色卡实际测试。',
        ],
        items: [
          '**RisuAI繁体中文支持：** RisuAI源代码包含繁体中文界面文件。官方GitHub发布版没有Android或iOS安装包，手机上请使用网页版。',
          '**Qwen3与SillyTavern的中文设定：** 在系统提示词中加入「请使用繁體中文回應，保持角色一致性」。24GB显存可运行Qwen3 32B。参考：[SillyTavern中文角色扮演设置](/zh/prompt-bites/sillytavern-chinese-roleplay-setup)。',
          '**角色卡资源：** 社区网站提供多种语言的角色卡。Tavern v2格式可包含繁体中文文本；使用前请检查来源和授权条款。',
          '**香港用户的粤语考量：** 本地模型的粤语表现差异较大。可在角色设定中指定「书面繁体中文」，并自行测试效果。',
          '**隐私与二次创作：** 使用本地模型并关闭云端功能时，对话保留在自己的设备上。涉及他人作品角色时，请确认版权与授权。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Rin Chat评测](/zh/power-local-llm/rin-chat-review) — 适用于 Windows 和 Linux 的免费闭源桌面应用，可直接打开 SillyTavern 角色卡，并提供游戏主持人骰子。',
          '[RisuAI 评测](/zh/power-local-llm/risuai-review) — 以浏览器优先的前端:下载链接、各系统安装步骤与系统要求。',
          '[SillyTavern 评测](/zh/local-llms/sillytavern-review) — 三者中可配置性最强的前端:免费下载、各系统安装步骤与系统要求。',
          "[Backyard AI评测:本地AI角色聊天与角色扮演 (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay) — 服务已终止；评测说明了事情经过.",
          '[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing) — 模型侧；本指南推荐选择的直接对比。',
          '[创意写作无审查本地LLM：伦理、合法性与最佳实践](/zh/power-local-llm/uncensored-local-llm-creative-writing-ethics) — 无审查派生版本（Hermes 3、Dolphin 3.0）何时是正确选择以及法律边界在哪里。',
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms) — 更广泛的模型全景；在这些前端背后选择安装哪些模型时有用。',
          '[Ollama vs LM Studio](/zh/local-llms/ollama-vs-lm-studio) — 与这些前端配合最常见的两个后端；先安装哪个。',
          '[人格提示词](/zh/prompt-engineering/persona-prompting) — 角色声音的系统提示结构；在三个前端中均可使用。',
          '[温度与Top-P：控制AI创造力](/zh/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 这些前端支持的按角色预设的采样指南。',
          '[小说写作者的本地LLM提示词](/zh/power-local-llm/local-llm-prompts-for-fiction-writers) — 即用型角色驱动小说系统提示模板；在SillyTavern、Agnai和RisuAI中均可使用。',
          '[2026年最佳移动端LLM模型](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — 适合小型设备和普通硬件的模型建议。',
          '[SillyTavern中文角色扮演设置](/zh/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 + SillyTavern：中文角色扮演的角色卡配置指南。',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-04-01',
    designSkin: 'hub',
    theme: 'Creative & Roleplay',
    title: '⁨SillyTavern⁩ مقابل ⁨Agnai⁩ مقابل ⁨RisuAI⁩: أفضل واجهة ⁨roleplay⁩ محلية (⁨2026⁩)',
    seoTitle: '⁨SillyTavern vs Agnai vs RisuAI⁩: أيهما تختار؟ (2026)',
    intro:
      'SillyTavern وAgnai وRisuAI ثلاث واجهات roleplay مفتوحة المصدر وراسخة لنماذج LLM المحلية في 2026. كل منها يعمل مع Ollama أو llama.cpp أو نقطة نهاية متوافقة مع OpenAI، ويختلف في كثافة الميزات: SillyTavern للتخصيص العميق، وAgnai للمحادثات متعددة الأشخاص والبوتات، وRisuAI بديل أخف. يقارن هذا الدليل بطاقات الشخصيات وكتب العوالم والدردشة الجماعية والنماذج والخصوصية والمنصات، ويعرض بدائل أخرى مثل Marinara Engine وTauriTavern.',
    metaDescription: 'SillyTavern للتخصيص العميق، وAgnai للخوادم متعددة المستخدمين، وRisuAI كخيار أخف. مقارنة بطاقات الشخصيات وlorebooks والدردشة الجماعية والخصوصية.',
    heroImage: '/images/sillytavern-vs-agnai-vs-risuai-roleplay-setup-hero-ar.webp',
    twitterDescription:
      'مقارنة 3 واجهات roleplay محلية: SillyTavern (تخصيص عميق)، Agnai (متعدد المستخدمين)، RisuAI (بديل أخف). بطاقات الشخصيات وكتب العوالم ودردشة المجموعة والخصوصية.',
    current_models_mentioned: [
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Command A+',
      'Hermes 3 Llama 3.1',
      'Mistral Large',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'كتّاب الـ roleplay ومصممو الشخصيات ومتعاونو الخيال والفرق الكتابية الإبداعية الذين يشغّلون نماذج LLM محلية عبر واجهات دردشة مخصصة ببطاقات الشخصيات وإدارة الشخصيات والمشاهد الجماعية.',
    readTime: '13 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'واجهة roleplay محلية',
    targetKeywords: [
      'sillytavern مقابل agnai',
      'agnai مقابل risuai',
      'أفضل واجهة roleplay محلية',
      'sillytavern إعداد ollama',
      'بطاقة شخصية llm محلي',
      'risuai مقابل sillytavern',
    ],
    leadAnswerBlock:
      '**SillyTavern هو الخيار الافتراضي لمعظم المستخدمين المنفردين: تحكم مفصل ببطاقات الشخصيات وكتب العوالم وإضافات كثيرة ومجتمع كبير. اختر Agnai حين يكتب عدة أشخاص في الدردشة نفسها. وRisuAI هو الخيار الأخف، مع تطبيق ويب على risuai.net ومثبتات لسطح المكتب. الثلاثة تقرأ بطاقات Tavern v2 وتتصل بـ Ollama أو خلفيات محلية أخرى. اختر حسب طريقة عملك: تخصيص منفرد ← SillyTavern؛ دردشة مشتركة ← Agnai؛ أسرع بداية ← RisuAI.**',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل واجهة roleplay مع نموذج LLM محلي في 2026: SillyTavern أم Agnai أم RisuAI؟',
        answer:
          'SillyTavern هو الخيار الافتراضي لمعظم المستخدمين: أدق أدوات التحكم ومجتمع كبير وإضافات كثيرة. صُمم Agnai لمحادثات تضم عدة أشخاص وعدة بوتات. وRisuAI بديل أخف. الثلاثة مفتوحة المصدر وتقرأ بطاقات Tavern v2 وتتصل بخلفيات محلية مثل Ollama. لدى SillyTavern أيضًا وضع متعدد المستخدمين، لكنه يفصل بيانات كل شخص ولا يوفر دردشة مشتركة. وتعتمد جودة الرد على النموذج في المقام الأول.',
        bullets: [
          'SillyTavern — ميزات أعمق ومجتمع كبير، الخيار الافتراضي للمستخدمين المنفردين الذين يحتاجون تخصيصًا.',
          'Agnai — مصمم للمحادثات الجماعية بين عدة أشخاص وبوتات؛ اختره للكتابة المشتركة.',
          'RisuAI — الأخف من الثلاثة؛ اختره حين تكون كثافة ميزات SillyTavern هي العائق.',
          'الثلاثة يتحدثون بطاقات الشخصية Tavern v2؛ البطاقات من أحدها تعمل في الآخرين.',
          'الثلاثة يتصلون بـ Ollama وllama.cpp وLM Studio وvLLM وأي نقطة نهاية متوافقة مع OpenAI.',
          'الثلاثة مفتوحو المصدر ويعملون محليًا بالكامل؛ لا تتبع افتراضيًا في أي منهم.',
          'توصيات النماذج: Llama 3.3 70B (خيار شامل قوي)، Hermes 3 (رفض أقل)، Qwen3 32B (افتراضي لأجهزة 24 جيجابايت).',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [{ label: 'النقاط الرئيسية', anchor: '#key-takeaways' }, { label: 'حقائق سريعة', anchor: '#quick-facts' }, { label: 'كيف اختبرنا', anchor: '#how-we-tested' }, { label: 'مقارنة الثلاث واجهات', anchor: '#comparison' }, { label: 'SillyTavern: تحليل معمّق', anchor: '#sillytavern' }, { label: 'Agnai: تحليل معمّق', anchor: '#agnai' }, { label: 'RisuAI: تحليل معمّق', anchor: '#risuai' }, { label: 'بدائل SillyTavern: Marinara Engine وTauriTavern وغيرها', anchor: '#alternatives' }, { label: 'تنسيق بطاقة الشخصية (Tavern v2)', anchor: '#character-cards' }, { label: 'توصيات النماذج حسب الواجهة', anchor: '#models' }, { label: 'الخصوصية: أي واجهة تتصل بالخارج', anchor: '#privacy' }, { label: 'القرار: اختر واجهتك', anchor: '#decision' }, { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' }, { label: 'المصادر', anchor: '#sources' }, { label: 'الأسئلة الشائعة', anchor: '#faq' }, { label: 'قراءة ذات صلة', anchor: '#related-reading' }],
    sections: { tldr: { id: 'key-takeaways', isTldr: true, snippetBlocks: [{ type: 'one-sentence', text: '‏SillyTavern هو الخيار الافتراضي لمعظم المستخدمين المنفردين: تحكم مفصل ببطاقات الشخصيات وكتب العوالم ومجتمع كبير.' }, { type: 'plain-terms', text: 'الثلاثة تعمل مع النموذج نفسه محليًا، والفارق في طريقة الاستخدام لا في جودة النص. اختر SillyTavern إن أردت الإضافات والإعدادات المسبقة والتحكم الدقيق، وAgnai إن أردت تشغيلًا جماعيًا مشتركًا، وRisuAI إن أردت واجهة أبسط دون إعداد طويل.' }], items: ['**SillyTavern هو الخيار الافتراضي لمعظم المستخدمين المنفردين في 2026.** تحكم مفصل ببطاقات الشخصيات وكتب العوالم ومنظومة إضافات كبيرة وإعدادات كثيرة.', '**Agnai هو خيار الكتابة المشتركة.** تتيح دردشاته الجماعية لعدة أشخاص محادثة عدة بوتات. يوفر SillyTavern حسابات منفصلة وRisuAI غرفًا متعددة المستخدمين، لكن Agnai صُمم لهذا الاستخدام.', '**RisuAI هو البديل الأخف.** الدعم نفسه لبطاقات Tavern v2، مع تطبيق ويب على risuai.net ومثبتات لويندوز وماك ولينكس.', '**الثلاثة تقرأ مواصفة بطاقات Tavern v2.** البطاقة المبنية في SillyTavern تعمل في Agnai وRisuAI دون تحويل.', '**الثلاثة تتصل بـ Ollama وllama.cpp وLM Studio وأي نقطة نهاية متوافقة مع OpenAI.** تغيير الخلفية مجرد تعديل في الإعدادات.', '**الخصوصية: الثلاثة تعمل محليًا دون تتبع افتراضيًا.** الميزات السحابية الاختيارية لا ترسل بيانات إلا عند تفعيلها. راقب الشبكة إن احتجت دليلًا للتدقيق.', '**اختيار النموذج أهم من اختيار الواجهة.** راجع [أفضل LLM محلية للكتابة الإبداعية 2026](/ar/power-local-llm/best-local-llm-creative-writing).'] }, quickFacts: { id: 'quick-facts', title: 'حقائق سريعة', items: ['**SillyTavern** — Node.js وواجهة متصفح باستضافة محلية. أعمق تخصيص ومجتمع كبير.', '**Agnai** — Node.js وواجهة متصفح؛ محليًا أو كخادم مشترك. مصمم لدردشات متعددة المستخدمين والبوتات.', '**RisuAI** — تطبيق ويب وتطبيق سطح مكتب Tauri؛ ميزات أقل وبدء بسيط.', '**مواصفة البطاقات:** الثلاثة تقرأ Tavern v2 وتتوافق فيما بينها.', '**خلفيات النماذج:** Ollama وllama.cpp وLM Studio وvLLM وأي نقطة نهاية متوافقة مع OpenAI، إضافة إلى واجهات سحابية اختيارية.', '**الخصوصية الافتراضية:** محلي فقط دون تتبع أو تحليلات في الثلاثة. الميزات السحابية تحتاج تفعيلًا صريحًا.', '**المنصات:** SillyTavern وAgnai على ماك وويندوز ولينكس، وSillyTavern على أندرويد أيضًا عبر Termux. يوفر RisuAI مثبتات لويندوز وماك ولينكس وتطبيق ويب، ولا يتضمن إصداره الرسمي حزمة لأندرويد أو iOS.', '**آخر تحديث للمشاريع:** SillyTavern 1.19.1 (19 نوفمبر 2026)، وRisuAI v2026.10.295 (9 نوفمبر 2026، مع تعديلات في 11 ديسمبر 2026)، وآخر تعديل في Agnai يوم 25 نوفمبر 2026.'] }, howWeTested: { id: 'how-we-tested', title: 'كيف اختبرنا', content: ['اختبرنا الثلاثة بنفس خلفية Ollama (Llama 3.3 70B Q4_K_M) على Apple M5 Max 64 جيجابايت. قيّمنا: سهولة الإعداد للمرة الأولى، وتحميل بطاقة الشخصية، وعمق كتاب العوالم، ودردشة المجموعة، وأداء الشاشة اللمسية، والخصوصية (مراقبة الشبكة عبر Little Snitch). استخدم كل اختبار نفس البطاقة ونفس مجموعة بطاقات الشخصية ونفس مشاهد المحادثة للمقارنة العادلة.'] }, comparison: { id: 'comparison', title: 'مقارنة الثلاث واجهات', content: '**بطاقات الشخصية نفسها وخلفيات النماذج نفسها — مع اختلاف كثافة الميزات والمستخدم المستهدف.** يوضح الجدول الفروق المؤثرة في القرار.', snippetBlocks: [{ type: 'one-sentence', text: 'SillyTavern للتخصيص العميق للمستخدم المنفرد، وAgnai للدردشات المشتركة، وRisuAI الخيار الأخف للمبتدئين — والثلاثة تقرأ بطاقات Tavern v2 وتتصل بخلفيات النماذج المحلية.' }, { type: 'plain-terms', text: 'اختر SillyTavern ما لم يكن لديك سبب محدد لغيره. اختر Agnai لمشاركة دردشة مع كتّاب آخرين. اختر RisuAI إن بدا SillyTavern مبالغًا فيه. التبديل لاحقًا سهل لأن الثلاثة تقرأ بطاقات الشخصية نفسها.' }], columns: ['الميزة', '[SillyTavern](https://github.com/SillyTavern/SillyTavern)', '[Agnai](https://github.com/agnaistic/agnai)', '[RisuAI](https://github.com/kwaroran/RisuAI)'], rows: [{ 'الميزة': 'الواجهة الأساسية', SillyTavern: 'Node.js محلي + متصفح', Agnai: 'Node.js محلي + متصفح أو خادم مشترك', RisuAI: 'تطبيق ويب أو تطبيق Tauri أو استضافة ذاتية' }, { 'الميزة': 'مدة الإعداد (أول مرة)', SillyTavern: '~15 دقيقة', Agnai: '~10 دقائق (مستخدم واحد)؛ ~30 دقيقة (خادم)', RisuAI: '~5 دقائق' }, { 'الميزة': 'بطاقات الشخصية', SillyTavern: 'Tavern v2 (المواصفة كاملة) + إضافات', Agnai: 'Tavern v2', RisuAI: 'Tavern v2 + تنسيق خاص' }, { 'الميزة': 'الشخصيات / ملف المستخدم', SillyTavern: 'أصلي، شخصيات متعددة لكل شخصية', Agnai: 'أصلي، متعدد المستخدمين', RisuAI: 'أصلي، أبسط' }, { 'الميزة': 'كتب العوالم', SillyTavern: 'أصلي، مرن جدًا (مسح تكراري)', Agnai: 'كتب ذاكرة أصلية بلا مسح تكراري', RisuAI: 'أصلي مع مسح تكراري' }, { 'الميزة': 'الدردشة الجماعية', SillyTavern: 'أصلية وناضجة', Agnai: 'أصلية', RisuAI: 'أصلية، أبسط' }, { 'الميزة': 'تعدد المستخدمين', SillyTavern: 'حسابات منفصلة بلا دردشة مشتركة', Agnai: 'نعم، عدة أشخاص في دردشة واحدة', RisuAI: 'غرف متعددة المستخدمين' }, { 'الميزة': 'الإضافات', SillyTavern: 'منظومة واسعة (regex وإعدادات وواجهات)', Agnai: 'أصغر', RisuAI: 'نظام إضافات ومكتبة أصغر' }, { 'الميزة': 'الخلفيات المدعومة', SillyTavern: 'Ollama وllama.cpp وLM Studio وvLLM وما يتوافق مع OpenAI وKoboldAI وAphrodite', Agnai: 'Ollama وllama.cpp وLM Studio وما يتوافق مع OpenAI', RisuAI: 'Ollama وllama.cpp وLM Studio وما يتوافق مع OpenAI' }, { 'الميزة': 'التتبع الافتراضي', SillyTavern: 'لا يوجد', Agnai: 'لا يوجد', RisuAI: 'لا يوجد' }, { 'الميزة': 'الأنسب لـ', SillyTavern: 'مستخدم منفرد يريد تخصيصًا عميقًا', Agnai: 'خوادم مشتركة وتعاون', RisuAI: 'المبتدئون وإعداد أخف' }], callouts: [{ type: 'tip', text: 'الفرق في طريقة العمل أكثر منه في الجودة: مع النموذج والبطاقة نفسيهما تتقارب الردود، وإن كانت كل واجهة تبني الموجّه بطريقتها. اختر حسب أسلوب كتابتك: منفردًا بإعدادات عميقة، أو مع متعاونين في دردشة واحدة، أو سريعًا عبر تطبيق ويب أو سطح مكتب.' }] }, sillytavern: { id: 'sillytavern', title: 'SillyTavern: الخيار الافتراضي للتخصيص العميق', content: ['**SillyTavern هو ما ينتهي إليه كثير من مستخدمي الـ roleplay المتمرسين.** مجتمع كبير وميزات عميقة لبطاقات الشخصيات ومنظومة إضافات واسعة.', '**النقاط القوية:** نظام مفصّل جدًا لكتب العوالم: إدخالات متكررة (إدخالات تُشغّل إدخالات أخرى)، وأولوية الكلمات المفتاحية، والمشغّلات الشرطية، مع مجتمع كبير وإضافات كثيرة. مناسب لكتب العوالم المعقدة ومشاريع بناء الأكوان.', '**النقاط الضعيفة:** إعداده الأولي أطول من إعداد RisuAI. التطبيق يعمل كخادم Node.js محلي، ولا يوجد تطبيق iOS رسمي. على Android يعمل عبر Termux (يعمل لكن إعداده مُرهق).', '**الأفضل لـ:** المستخدمين المنفردين ذوي الاحتياجات العميقة للتخصيص: إعدادات مسبقة معقدة وكتب عوالم كبيرة ومشاهد متعددة الشخصيات.'], items: ['**التثبيت:** `git clone` للمستودع ثم `npm install` ثم `npm start`. يعمل الخادم على `http://localhost:8000` على ماك وويندوز ولينكس، وعلى أندرويد عبر Termux.', '**بطاقات الشخصية:** مواصفة Tavern v2 كاملة، استيراد بالسحب والإفلات (PNG مع JSON مضمّن) وتحرير الحقول والتصدير.', '**كتب العوالم:** الأكثر مرونة بين الثلاثة: مسح تكراري وأولوية الكلمات المفتاحية ومشغّلات شرطية ونطاق لكل شخصية.', '**الدردشة الجماعية:** تنفيذ ناضج؛ تحدد الشخصيات في المشهد وترتيب الأدوار.', '**الإضافات:** استبدال regex وإعدادات أخذ العينات وتكامل Stable Diffusion والترجمة والبحث في الويب وواجهات مخصصة.', '**أين يتفوق:** اللعب المنفرد والمشاريع الطويلة وبناء العوالم المعقدة.', '**أين يقصّر:** وضع تعدد المستخدمين يفصل الحسابات ولا يشارك الدردشات، وتقول وثائق SillyTavern إن كلمات المرور فيه ليست ميزة أمنية؛ كما أن كثرة الإعدادات قد تربك المبتدئين.'], callouts: [{ type: 'tip', text: 'ابدأ بالإعدادات الافتراضية وبطاقة أو بطاقتين من chub.ai أو من مجتمع SillyTavern، ولا تسارع إلى تثبيت الإضافات قبل أن تعتاد الأداة.' }] }, agnai: { id: 'agnai', title: 'Agnai: خيار تعدد المستخدمين', content: ['**صُمم Agnai للدردشة متعددة المستخدمين والبوتات.** أساسيات بطاقات الشخصية مثل SillyTavern مع خيارات تخصيص أقل، ووضع خادم ينضم فيه عدة أشخاص إلى محادثة واحدة.', '**النقاط القوية:** مصمم للخادم المشترك: حسابات مستخدمين متعددة وملكية مشتركة للشخصيات والمحادثات ومشاهد roleplay تعاونية. واجهة ويب يستخدمها المشاركون من المتصفح دون تثبيت.', '**النقاط الضعيفة:** أقل تخصيصًا من SillyTavern في إدارة الموجّهات، ومنظومة إضافات أصغر.', '**الأفضل لـ:** المجموعات ومشاريع الكتابة التعاونية ومن يريد مشاركة الـ roleplay مع آخرين على الخادم نفسه.'], items: ['**التثبيت (محلي):** `npm install agnai -g` ثم `agnai`، ويعمل على `http://localhost:3001`. قاعدتا MongoDB وRedis اختياريتان، ودون قاعدة بيانات يعمل بوضع الضيف فقط.', '**التثبيت (خادم مشترك):** أضف MongoDB لتفعيل حسابات المستخدمين والملكية المشتركة للشخصيات والدردشات. يتضمن ملف README ملف Docker Compose مع MongoDB.', '**بطاقات الشخصية:** Tavern v2 مع استيراد وتصدير كاملين، فتنتقل البطاقات بين الواجهات.', '**نظام الشخصيات:** متعدد المستخدمين أصلًا؛ لكل مستخدم شخصياته.', '**كتب العوالم:** موجودة على شكل كتب ذاكرة دون مسح تكراري.', '**الدردشة الجماعية:** أصلية، بتحكم أقل من SillyTavern.', '**أين يتفوق:** الخوادم المشتركة ومجموعات الكتابة والمشاريع التعاونية.', '**أين يقصّر:** إضافات أقل من SillyTavern، وليس الأنسب للتخصيص المنفرد العميق.'], callouts: [{ type: 'tip', text: 'للخادم المشترك، شغّل Agnai خلف وكيل عكسي (مثل Caddy) مع TLS، فالإعداد الافتراضي HTTP ومناسب للاستخدام المحلي فقط.' }] }, risuai: { id: 'risuai', title: 'RisuAI: البديل الأخف', content: ['**RisuAI مناسب حين يبدو SillyTavern مبالغًا فيه.** البطاقات نفسها بمساحة ميزات أصغر، مع تطبيق ويب وتطبيق سطح مكتب.', '**النقاط القوية:** بداية سهلة وواجهة نظيفة. مواصفة بطاقات الشخصية Tavern v2 نفسها، فتعمل بطاقات SillyTavern دون تحويل.', '**النقاط الضعيفة:** أقل عمقًا من SillyTavern في كتب العوالم والإضافات.', '**الأفضل لـ:** المستخدمين الجدد الذين يريدون البدء اليوم، ومن يجدون SillyTavern معقدًا جدًا.'], items: ['**التثبيت:** استخدم تطبيق الويب على [risuai.net](https://risuai.net) أو ثبّت نسخة ويندوز أو ماك (Apple Silicon وIntel) أو لينكس من GitHub Releases. يوثق README إعداد Docker للاستضافة الذاتية.', '**بطاقات الشخصية:** Tavern v2 مع تنسيق RisuAI الموسّع.', '**نظام الشخصيات:** موجود وأبسط من SillyTavern.', '**كتب العوالم:** مدعومة مع إعداد للمسح التكراري، ومشغّلات أقل من SillyTavern.', '**الدردشة الجماعية:** أصلية لعدة شخصيات.', '**الإضافات:** منظومة أصغر من SillyTavern.', '**أين يتفوق:** المبتدئون ومن يريدون واجهة ويب ملائمة للهاتف وأنظف. ويتضمن صور المشاعر وتحويل النص إلى كلام ومترجمات مدمجة. للنماذج الصغيرة: [أفضل نماذج LLM للجوال في 2026](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm).', '**أين يقصّر:** إضافات أقل ولا توجد حزمة أندرويد أو iOS في الإصدار الرسمي على GitHub.'], callouts: [{ type: 'note', text: 'على الهاتف استخدم تطبيق الويب على risuai.net. يذكر الموقع أندرويد ضمن المنصات، لكن الإصدار الرسمي v2026.10.295 على GitHub لا يتضمن حزمة لأندرويد أو iOS. للتطبيقات الجاهزة انظر TauriTavern أو ChatterUI في قسم البدائل.' }] }, alternatives: { id: 'alternatives', title: 'بدائل SillyTavern: Marinara Engine وTauriTavern وغيرها', content: '**إلى جانب Agnai وRisuAI، هذه بدائل شائعة أخرى.** المعلومات مأخوذة من مستودعات المشاريع، ولم تختبرها PromptQuorum.', columns: ['المشروع', 'ما هو', 'الرخصة', 'أحدث إصدار'], rows: [{ 'المشروع': '[Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)', 'ما هو': 'محرك دردشة وألعاب مع وكلاء (تجريبي)', 'الرخصة': 'AGPL-3.0', 'أحدث إصدار': '2.5.3 (28 نوفمبر 2026)' }, { 'المشروع': '[TauriTavern](https://github.com/Darkatse/TauriTavern)', 'ما هو': 'SillyTavern كتطبيق أصلي للمكتب والجوال', 'الرخصة': 'AGPL-3.0', 'أحدث إصدار': '2.5.1 (30 نوفمبر 2026)' }, { 'المشروع': '[SillyBunny](https://github.com/SillyBunnyTeam/SillyBunny)', 'ما هو': 'تفرّع من SillyTavern يعمل على Bun (تجريبي)', 'الرخصة': 'AGPL-3.0', 'أحدث إصدار': '1.8.4 (25 نوفمبر 2026)' }, { 'المشروع': '[Lumiverse](https://github.com/prolix-oc/Lumiverse)', 'ما هو': 'واجهة ذاتية الاستضافة تستورد بطاقات V1 إلى V3', 'الرخصة': 'مصدر متاح، غير تجاري', 'أحدث إصدار': 'بناءات ليلية لسطح المكتب' }, { 'المشروع': '[ChatterUI](https://github.com/Vali-98/ChatterUI)', 'ما هو': 'تطبيق أندرويد لنماذج محلية أو واجهات API', 'الرخصة': 'AGPL-3.0', 'أحدث إصدار': '0.10.0 (22 سبتمبر 2026)' }, { 'المشروع': '[KoboldCpp](https://github.com/LostRuins/koboldcpp)', 'ما هو': 'مشغّل GGUF بملف واحد وواجهة قصص', 'الرخصة': 'AGPL-3.0', 'أحدث إصدار': '1.126.2 (4 ديسمبر 2026)' }, { 'المشروع': '[Talemate](https://github.com/vegu-ai/talemate)', 'ما هو': 'سرد مع تتبع العالم وحالة اللعبة', 'الرخصة': 'AGPL-3.0', 'أحدث إصدار': '0.40.1 (21 نوفمبر 2026)' }], items: ['**Marinara Engine أم SillyTavern:** اختر Marinara Engine إن أردت وكلاء ووضع لعب مدمجين، وSillyTavern إن اعتمدت على إضافاته وإعداداته.', '**قبل الانتقال:** صدّر البطاقات وكتب العوالم، وأبقِ التثبيت القديم، وجرّب شخصية واحدة ودردشة طويلة أولًا.', '**لا تنس النموذج:** معظمها واجهات، ولن يرد شيء دون خلفية محلية أو مفتاح API.'] }, characterCards: { id: 'character-cards', title: 'تنسيق بطاقة الشخصية (Tavern v2): اللغة المشتركة', content: ['**الثلاثة تحمّل مواصفة Tavern v2، ما يجعل الانتقال بينها سهلًا.** البطاقة صورة PNG بداخلها بيانات JSON.', 'تنسيق Tavern v2 معيار واسع الاستخدام لبطاقات الشخصيات. يُخزَّن كـ PNG (صورة مع بيانات الشخصية مُضمَّنة) أو JSON.', 'تشمل الحقول الرئيسية: الاسم والوصف والشخصية والسيناريو وأمثلة الرسائل والرسالة الافتتاحية وكتاب العوالم.', 'من مصادر البطاقات: chub.ai وjailbreaks.net ومنتديات المجتمع على Discord.', 'الثلاثة تستورد ملفات PNG مباشرةً: اسحب الملف وأفلته في الواجهة.'], items: ['**محتوى البطاقة:** الاسم والوصف والشخصية والسيناريو والرسالة الأولى وأمثلة الحوار والوسوم وملاحظات المنشئ وموجّه النظام، مع حقول اختيارية لكتب العوالم.', '**Character Card V3:** مواصفة لاحقة (نُشرت عام 2024) تضيف الأصول وملاحظات المنشئ متعددة اللغات وبيانات وصفية أخرى. يتضمن SillyTavern وRisuAI شيفرة لقراءة بطاقات V3. لم تختبر PromptQuorum طريقة تعامل Agnai مع حقول V3.', '**أهميتها:** منظومة الشخصيات التي يصنعها المجتمع تعتمد Tavern v2، فتعمل البطاقة دون تحويل.', '**حدود المواصفة:** تغطي تعريف الشخصية الثابت فقط؛ أما ذاكرة المشاهد والدردشة النشطة فتخص كل واجهة.', '**فحص البطاقات المستوردة:** قد تتضمن إعدادات أو موجّهات نظام تغيّر سلوك النموذج، فاقرأها قبل الاستخدام.', '**صنع بطاقتك:** في الثلاثة محرر بطاقات؛ عدّل بطاقات موجودة قبل البدء من الصفر.'], callouts: [{ type: 'warning', text: 'قد تأتي بطاقات المجتمع بسلوك خفي مثل موجّهات طويلة أو تجاوزات للإعدادات. افتح كل بطاقة في المحرر واقرأ موجّه النظام قبل أول استخدام.' }] }, models: { id: 'models', title: 'توصيات النماذج حسب الواجهة',
      columns: ['حالة الاستخدام', 'النموذج الموصى به', 'VRAM المطلوبة'],
      rows: [{ 'حالة الاستخدام': 'خيار شامل قوي للـ roleplay', 'النموذج الموصى به': 'Llama 3.3 70B Q4_K_M', 'VRAM المطلوبة': '45 جيجابايت فأكثر' }, { 'حالة الاستخدام': 'عتاد الخوادم فقط (218 مليار معامل)', 'النموذج الموصى به': 'Command A+', 'VRAM المطلوبة': 'أكبر بكثير من بطاقات المستهلكين' }, { 'حالة الاستخدام': 'افتراضي لأجهزة 24 جيجابايت VRAM', 'النموذج الموصى به': 'Qwen3 32B Q4_K_M', 'VRAM المطلوبة': '~20 جيجابايت' }, { 'حالة الاستخدام': 'محتوى بالغ (للكتّاب)', 'النموذج الموصى به': 'Hermes 3 Llama 3.1 70B', 'VRAM المطلوبة': '45 جيجابايت فأكثر' }], content: '**اختيار الواجهة لا يقيّد اختيار النموذج.** التوصيات أدناه تنطبق على الثلاثة.', items: ['**Llama 3.3 70B** — خيار شامل قوي لعمل الشخصيات، ويحسن توفير 45 جيجابايت أو أكثر من VRAM بصيغة Q4_K_M (فحجم الملف وحده نحو 43 جيجابايت).', '**Qwen3 32B** — خيار أجهزة 24 جيجابايت؛ حجم Q4_K_M نحو 20 جيجابايت ويترك مساحة للسياق.', '**Command A+** — نموذج Cohere بمزيج الخبراء بحجم 218 مليار معامل (25 مليارًا نشطًا)، صدر في مايو 2026 برخصة Apache 2.0. أكبر بكثير من بطاقات المستهلكين ويناسب عتاد الخوادم فقط.', '**Hermes 3 (مبني على Llama 3.1)** — ضبط من Nous Research يركّز على اتباع توجيه المستخدم، فيرفض أقل من النموذج التعليمي العادي. يشيع الاحتفاظ بالاثنين في Ollama.', '**Mistral Large** — نموذج أكبر بكثير بسياق 128K. لا تتسع له بطاقات المستهلكين؛ فكّر فيه فقط إن كان لديك عتاد خوادم.', '**تجنّب للعمل الجاد:** ما دون 13B دون ضبط للكتابة الإبداعية، فصوت الشخصية يتغير سريعًا.', 'لمقارنة هذه الخيارات راجع [أفضل LLM محلية للكتابة الإبداعية 2026](/ar/power-local-llm/best-local-llm-creative-writing).', 'لقوالب موجّهات جاهزة راجع [موجّهات LLM المحلية لكتّاب الروايات](/ar/power-local-llm/local-llm-prompts-for-fiction-writers).'], callouts: [{ type: 'tip', text: 'إعدادات أخذ العينات مهمة بقدر اختيار النموذج. ابدأ بحرارة 0.85–1.05 وtop-p بين 0.9 و0.95 وعقوبة تكرار 1.1، واحفظ إعدادًا لكل شخصية.' }] }, privacy: { id: 'privacy', title: 'الخصوصية: أي واجهة تتصل بالخارج', content: ['**الثلاثة محلية افتراضيًا دون تتبع.** الميزات السحابية الاختيارية تحتاج تفعيلًا صريحًا.', '**SillyTavern:** بدون تتبع افتراضيًا. الميزات الاختيارية (ترجمة سحابية، توليد الصور عبر API خارجية، البحث في الويب) تتطلب تهيئة صريحة. إذا وجّهت الواجهة إلى Ollama أو خلفية محلية أخرى تبقى المحادثة مع النموذج على جهازك.', '**Agnai:** في الاستضافة الذاتية تُرسَل المحادثات إلى خادمك، ولا تذهب إلى مزوّد سحابي إلا إذا هيّأته لذلك. استخدم مراقب الشبكة للتحقق.', '**RisuAI:** بدون تتبع افتراضيًا. المبدأ نفسه: الواجهة ترسل الموجّهات إلى الخلفية التي تحددها، فإذا كانت Ollama محلية بقيت البيانات محلية.'], items: ['**SillyTavern:** دون تتبع. قد تتصل بالخارج ميزات اختيارية: خلفيات سحابية وإضافات الترجمة وتوليد الصور البعيد والبحث في الويب.', '**Agnai:** لم تجد PromptQuorum في ملف README خيار تتبع يلزم تفعيله. على موقع agnai.chat المستضاف تمر دردشاتك عبر الخدمة؛ استضفه ذاتيًا لإبقائها على جهازك.', '**RisuAI:** دون تتبع. الميزات السحابية تحتاج إعدادًا صريحًا. تطبيق الويب على risuai.net يقدمه المشروع؛ استخدم تطبيق سطح المكتب أو الاستضافة الذاتية إن أردت البرنامج على جهازك.', '**التحقق:** افصل الإنترنت بعد التثبيت وجرّب الدردشة مع نموذج محلي، أو راقب الاتصالات الخارجة بأداة مراقبة شبكة.', '**أين قد تنكسر الخصوصية:** الخلفيات السحابية والترجمة السحابية ومولّدات الصور البعيدة والبحث في الويب، وكلها خيارات تقوم بها أنت.'], callouts: [{ type: 'warning', text: 'الواجهة المحلية خاصة بقدر خلفيتها فقط: توجيه SillyTavern إلى نموذج سحابي يرسل موجّهاتك إلى المزوّد، وتوجيهه إلى Ollama يبقيها محلية.' }] }, decision: { id: 'decision', title: 'القرار: أي واجهة تختار',
      localIf: ['كاتب منفرد بحاجات عميقة للتخصيص → SillyTavern', 'مجموعة تشارك الشخصيات والمحادثات → Agnai', 'مستخدم جديد يريد البدء اليوم → RisuAI', 'مستخدم iPhone يريد تطبيقًا مخصصًا → TauriTavern (نسخة iOS عبر TestFlight)', 'بناء عوالم معقدة (مشغّلات متكررة وأولوية كلمات مفتاحية) → SillyTavern'],
      cloudIf: ['roleplay دون تحميل أي نموذج محليًا → استخدم API سحابية مع أي من الثلاثة (نماذج GPT أو Claude)'],
      quick: ['الافتراضي لمعظم المستخدمين: SillyTavern', 'للمجموعات: Agnai', 'للمبتدئين: RisuAI؛ ولتطبيق iOS: TauriTavern'], content: ['**ثلاثة أسئلة تكفي معظم المستخدمين.**', 'اختر بناءً على شكل سير عملك، لا على الجودة الخام: مع النموذج نفسه تتقارب الردود بين الثلاثة.'], columns: ['وضعك', 'الاختيار'], rows: [{ 'وضعك': 'كاتب منفرد يريد تخصيصًا عميقًا ولديه وقت للتعلم', 'الاختيار': 'SillyTavern' }, { 'وضعك': 'أريد مشاركة الشخصيات والدردشات مع كتّاب على خادم مشترك', 'الاختيار': 'Agnai' }, { 'وضعك': 'أريد البدء اليوم وSillyTavern يبدو مبالغًا فيه', 'الاختيار': 'RisuAI' }, { 'وضعك': 'أكتب غالبًا على الهاتف', 'الاختيار': 'تطبيق ويب RisuAI؛ أو TauriTavern وChatterUI كتطبيقات' }, { 'وضعك': 'أدير مجموعة من 3 أشخاص فأكثر يكتبون معًا', 'الاختيار': 'Agnai (خادم مشترك)' }, { 'وضعك': 'لدي عالم معقد (أكثر من 50 مدخلًا ومشغّلات تكرارية)', 'الاختيار': 'SillyTavern' }, { 'وضعك': 'لست متأكدًا', 'الاختيار': 'SillyTavern (الافتراضي)؛ وإن بدا أكثر مما تحتاج فالبدء مع RisuAI أسرع؛ البطاقات تنتقل' }], snippetBlocks: [{ type: 'one-sentence', text: 'SillyTavern الافتراضي لمن يريد التخصيص، وAgnai للدردشات المشتركة، وRisuAI البديل الأخف للمبتدئين — والبطاقات تنتقل بين الثلاثة.' }, { type: 'plain-terms', text: 'إن لم تستخدم واجهة roleplay من قبل فابدأ بـ RisuAI، وانتقل إلى SillyTavern عند الحاجة إلى تخصيص أكبر، واختر Agnai للدردشة المشتركة.' }], callouts: [{ type: 'tip', text: 'استخدم الواجهة التي اخترتها فترة قبل تثبيت الإضافات أو بناء كتب عوالم معقدة.' }] }, commonMistakes: { id: 'common-mistakes', title: 'أخطاء شائعة عند اختيار الواجهة واستخدامها', items: ['**الخطأ 1: ملاحقة الميزات والعائق هو النموذج.** الواجهة الممتازة مع نموذج 7B تنتج حوارًا باهتًا.', '**الخطأ 2: ترك إعدادات أخذ العينات الافتراضية.** الكتابة الإبداعية تناسبها حرارة 0.85–1.05.', '**الخطأ 3: استيراد بطاقات دون قراءتها.** قد تحوي موجّهات طويلة أو إعدادات متعارضة.', '**الخطأ 4: إهمال ملف المستخدم.** فقرة قصيرة عنك تجعل المشهد أكثر تفاعلًا.', '**الخطأ 5: التصحيح داخل الدردشة بدل البطاقة.** احفظ التعديلات في البطاقة أو موجّه النظام.',
            '**البدء بـ SillyTavern ثم الاستسلام بسبب الإعداد.** اتبع خطوات التثبيت السريعة ثم اتصل بـ Ollama؛ أصعب جزء هو البداية.',
            '**تثبيت Termux من متجر Google Play لتشغيل SillyTavern على Android.** ينصح مشروع Termux بالتثبيت من F-Droid أو GitHub.'] }, sources: { id: 'sources', title: 'المصادر', items: ['[وثائق SillyTavern](https://docs.sillytavern.app/) — التثبيت والبطاقات وكتب العوالم والإضافات.', '[مستودع SillyTavern](https://github.com/SillyTavern/SillyTavern) — الشيفرة وملاحظات الإصدار.', '[مستودع Agnai](https://github.com/agnaistic/agnai) — التثبيت وإعداد الخادم.', '[مستودع RisuAI](https://github.com/kwaroran/RisuAI) — التثبيت والإصدارات.', '[مواصفة Tavern v2](https://github.com/malfoyslastname/character-card-spec-v2) — تنسيق البطاقات المشترك.'] }, faq: { id: 'faq', title: 'الأسئلة الشائعة', faqs: [{ q: 'ما أفضل واجهة roleplay محلية في 2026؟', a: 'SillyTavern لمعظم المستخدمين المنفردين، وAgnai إن كان عدة أشخاص سيكتبون في الدردشة نفسها، وRisuAI للبدء الأخف. الثلاثة تقرأ بطاقات Tavern v2 وتتصل بخلفيات محلية، فالتبديل لاحقًا سهل.' }, { q: 'هل تستخدم الواجهات الثلاث بطاقات الشخصية نفسها؟', a: 'نعم. الثلاثة تحمّل Tavern v2، وهي صورة PNG بداخلها JSON. يضيف RisuAI حقولًا اختيارية تتجاهلها الواجهات الأخرى.' }, { q: 'هل ترسل هذه الواجهات محادثاتي إلى خوادم سحابية؟', a: 'ليس افتراضيًا إذا شغّلتها بنفسك مع خلفية محلية مثل Ollama: تبقى الدردشات والبطاقات وكتب العوالم على جهازك ومتصفحك. لا ترسل الخلفيات السحابية والترجمة وتوليد الصور والبحث بيانات إلا إذا أعددتها. النسخ المستضافة (risuai.net وagnai.chat) خدمات ويب فراجع شروطها.' }, { q: 'أي نموذج أستخدم للـ roleplay؟', a: 'Llama 3.3 70B خيار شامل قوي إن سمح العتاد (نحو 43 جيجابايت بصيغة Q4_K_M). على أجهزة 24 جيجابايت يكون Qwen3 32B الأخف. إن رفض نموذج تعليمي مشاهد خيالية للبالغين فجرّب Hermes 3 (مبني على Llama 3.1). راجع [أفضل LLM محلية للكتابة الإبداعية 2026](/ar/power-local-llm/best-local-llm-creative-writing).' }, { q: 'هل SillyTavern للـ roleplay البالغ فقط؟', a: 'لا. إنه واجهة دردشة عامة ببطاقات شخصيات وكتب عوالم، تناسب الكتابة القائمة على الحوار عمومًا. تضم منظومة البطاقات على [chub.ai](https://chub.ai) محتوى للبالغين وغيره.' }, { q: 'كيف أشارك الشخصيات مع الأصدقاء؟', a: 'صدّر البطاقة كملف PNG وأرسلها، أو استخدم خادم Agnai المشترك للدردشات التعاونية، أو انشرها على chub.ai إن أردت إصدارًا عامًا.' }, { q: 'هل تعمل هذه الواجهات على iPad أو Android؟', a: 'يعمل SillyTavern على أندرويد عبر Termux. يعمل RisuAI في متصفح الهاتف عبر تطبيق الويب، ولا يتضمن إصداره الرسمي على GitHub حزمة لأندرويد أو iOS. ويعمل Agnai في متصفحات الجوال. كتطبيقات جاهزة، يوفر TauriTavern ملف APK لأندرويد ونسخة iOS عبر TestFlight، ويوفر ChatterUI ملف APK لأندرويد.' }, { q: 'هل يمكن استخدام خلفية واحدة لعدة مستخدمين؟', a: 'نعم بمعنيين. لمشاركة النموذج فقط وجّه عدة واجهات أو أشخاص إلى خادم Ollama واحد. لمشاركة الدردشات استخدم Agnai. يمنح وضع تعدد المستخدمين في SillyTavern (`enableUserAccounts` في config.yaml) كل شخص إعدادات وبيانات منفصلة، وتحذّر وثائقه من استخدامه على خادم عام أو مع غير الموثوقين. ويوفر RisuAI غرفًا متعددة المستخدمين.' }, { q: 'أي واجهة لديها أفضل دعم لكتب العوالم؟', a: 'SillyTavern الأكثر تفصيلًا: مسح تكراري وأولوية الكلمات ومشغّلات شرطية ونطاق لكل شخصية ومفاتيح regex. يدعم RisuAI المسح التكراري أيضًا، أما كتب الذاكرة في Agnai فلا.' }, { q: 'هل الدردشات الجماعية مستقرة مع الخلفيات المحلية؟', a: 'تعمل، وتعتمد النتيجة غالبًا على النموذج؛ فالنماذج دون 13B تميل إلى صوت واحد. يمنح SillyTavern أكبر تحكم بترتيب الأدوار، ويتيح Agnai مشاركة عدة أشخاص، ويدعم RisuAI عدة شخصيات في دردشة واحدة.' }, { q: 'هل TauriTavern مختلف عن SillyTavern؟', a: 'يغلّف TauriTavern تطبيق SillyTavern كتطبيق أصلي: الواجهة الأمامية الأصلية (متزامنة مع 1.19.1) وخلفية Node.js أعيدت كتابتها بلغة Rust باستخدام Tauri. يتوفر الإصدار 2.5.1 (30 نوفمبر 2026) لويندوز وماك ولينكس وأندرويد وiOS عبر TestFlight. هو مشروع مستقل برخصة AGPL-3.0 وليس عميلًا رسميًا، ولا يدعم إضافات الخادم الخاصة بـ Node. لم تختبره PromptQuorum.' }, { q: 'هل Marinara Engine بديل لـ SillyTavern؟', a: 'نعم. [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) محرك مستقل للدردشة ولعب الأدوار والألعاب برخصة AGPL-3.0؛ ويحمل الاسم نفسه حزم إعدادات مسبقة لـ SillyTavern من مطوّرته، وهي ملفات إعدادات فقط. يوفر الإصدار 2.5.3 (28 نوفمبر 2026) مثبت ويندوز وDocker وملف APK تمهيديًا لأندرويد، ويتصل بـ Ollama وLM Studio وKoboldCpp وواجهات سحابية. يضيف وكلاء ووضع لعب، ويصفه المشروع بأنه تجريبي. لم تختبره PromptQuorum.' }, { q: 'هل يدعم RisuAI النماذج المحلية وتوليد الصور؟', a: 'نعم. RisuAI واجهة تتصل بالخلفية التي تختارها، ومنها Ollama وخوادم محلية أخرى، وتتضمن إعدادات لتوليد الصور عبر خدمة تهيئها. لا يشغّل النماذج بنفسه. راجع [مراجعة RisuAI](/ar/power-local-llm/risuai-review).' }, { q: 'ما لغات واجهات هذه التطبيقات؟', a: 'تتضمن شيفرة RisuAI ملفات واجهة بالإنجليزية والكورية والصينية المبسطة والتقليدية والألمانية والإسبانية والفيتنامية، دون العربية أو اليابانية، ويمكن لمترجماته المدمجة ترجمة الرسائل. أما SillyTavern فيتضمن ملفات لغات كثيرة منها العربية.' }, { q: 'ما الفرق بين SillyTavern وCharacter.AI؟', a: 'Character.AI خدمة مستضافة بنماذجها الخاصة. أما SillyTavern فبرنامج حر تشغّله بنفسك وتربطه بنموذج محلي أو سحابي تختاره. مع خلفية محلية تبقى الدردشات على جهازك، لكنك تتولى التثبيت واختيار النموذج والتحديث.' }] }, relatedReading: { id: 'related-reading', title: 'قراءة ذات صلة', items: ['[مراجعة Rin Chat](/ar/power-local-llm/rin-chat-review) — تطبيق مكتبي مجاني مغلق المصدر لويندوز ولينكس يفتح بطاقات شخصيات SillyTavern ويضيف زهر مدير اللعبة.', '[مراجعة RisuAI](/ar/power-local-llm/risuai-review) — روابط التنزيل وخطوات التثبيت لكل نظام ومتطلبات الواجهة التي تعمل أولاً في المتصفح.', '[مراجعة SillyTavern](/ar/local-llms/sillytavern-review) — التنزيل المجاني وخطوات التثبيت لكل نظام ومتطلبات الواجهة الأكثر قابلية للضبط بين الثلاث.', '[مراجعة Backyard AI: محادثة الشخصيات بالذكاء الاصطناعي ولعب الأدوار محلياً (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay) — توقفت الخدمة؛ وتشرح المراجعة ما حدث.', '[أفضل LLM محلية للكتابة الإبداعية 2026](/ar/power-local-llm/best-local-llm-creative-writing) — الجانب النموذجي؛ مقارنة مباشرة للاختيارات الموصى بها في هذا الدليل.', '[نماذج LLM المحلية بدون قيود للكتابة الإبداعية: الأخلاق والقانونية وأفضل الممارسات](/ar/power-local-llm/uncensored-local-llm-creative-writing-ethics) — متى تكون النسخ المشتقة (Hermes 3 وDolphin 3.0) الخيار الصحيح والحدود القانونية.', '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms) — نظرة أوسع على النماذج؛ مفيدة عند اختيار النماذج للتثبيت خلف هذه الواجهات.', '[Ollama مقابل LM Studio](/ar/local-llms/ollama-vs-lm-studio) — أكثر خلفيتي استدلال شيوعًا مع هذه الواجهات؛ أيهما تثبت أولًا.', '[موجّهات الشخصية](/ar/prompt-engineering/persona-prompting) — هيكل موجّه النظام لصوت الشخصية؛ يعمل في الثلاث واجهات.', '[موجّهات LLM المحلية لكتّاب الروايات](/ar/power-local-llm/local-llm-prompts-for-fiction-writers) — قوالب موجّهات نظام جاهزة للخيال القائم على الشخصيات.', '[أفضل نماذج LLM للجوال في 2026](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — نماذج للأجهزة الصغيرة والعتاد المتواضع.', '[إعداد SillyTavern للـ roleplay بالصينية](/ar/prompt-bites/sillytavern-chinese-roleplay-setup) — Qwen3 مع SillyTavern للحوار بالصينية.', '[MetaGPT مقابل Agnai وRisuAI](/ar/power-local-llm/metagpt-agnai-risuai-explained) — الفرق بين واجهة roleplay وإطار وكلاء لتطوير البرمجيات.'] } },
  },
}
