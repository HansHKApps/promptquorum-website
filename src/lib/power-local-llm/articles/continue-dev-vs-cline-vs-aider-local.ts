// Power Local LLM — Continue.dev vs Cline vs Aider: Best Local Coding Agent in 2026
// Slug: continue-dev-vs-cline-vs-aider-local
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-en.webp',
    title: 'Continue.dev vs Cline vs Aider: Best Local Coding Agent in 2026',
    seoTitle: 'Continue.dev vs Cline vs Aider: 3-Way 2026 Verdict',
    intro: '**Cline is an autonomous VS Code agent that plans, edits, and runs commands across multiple files with explicit approval gates — best for multi-step refactors and bug-hunts. Aider is a terminal-first, git-native CLI that turns every edit into a commit with surgical search-and-replace diffs — best for repo-wide work and reviewers who want every change reflected in `git log`. Choose by workflow primitive (autocomplete vs agent loop vs git diff), not by which tool sounds most powerful.** Continue.dev, Cline, and Aider are the three serious open-source coding harnesses that pair cleanly with a local LLM in 2026. They are not interchangeable: each is built around a different workflow primitive — autocomplete, autonomous agent loop, or git-native diff. Pick by workflow first, model second, and you avoid 90% of the integration pain. Update: on December 16, 2026 Cline announced that it [is joining Replit](https://cline.bot/announcement). New account sign-ups are closed, existing Cline credits and ClinePass can be used until January 15, 2027, and the extension stays open source under Apache 2.0.',
    metaDescription:
      'Continue.dev, Cline, and Aider compared as local coding agents in 2026: autocomplete vs autonomous agent vs git-native diffs — picked by workflow, not hype.',
    twitterDescription:
      'Three local coding harnesses, three different workflow primitives. Continue.dev for autocomplete, Cline for autonomous agents, Aider for git-native diffs. Verdict per workflow inside.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Developers running a local coding LLM (Qwen3-Coder, DeepSeek Coder, Codestral, Llama 3.3) who need to choose a harness that fits their existing editor and project workflow.',
    readTime: '14 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'local coding agent',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      'best local coding agent 2026',
      'local llm coding harness',
      'aider local llm',
      'continue.dev local llm',
    ],
    leadAnswerBlock:
      '**Continue.dev, Cline, and Aider solve different problems with the same local model. Continue.dev is built around autocomplete and an in-IDE chat panel — best for edit-as-you-type workflows in VS Code or JetBrains.**',
    quickAnswerTop: {
      en: {
        question: 'Which local coding agent is best in 2026: Continue.dev, Cline, or Aider?',
        answer:
          'Pick Continue.dev if you spend most of your day inside VS Code or JetBrains and want autocomplete plus a chat panel that reaches into your codebase. Pick Cline if you want an autonomous agent that plans, edits multiple files, and runs commands with approval gates between steps — strongest for refactors and exploratory bug-hunts. Pick Aider if you live in the terminal and want every edit committed as a separate, reviewable git commit. All three run fully offline against any local LLM endpoint (Ollama, llama.cpp, LM Studio, vLLM). The right pick is a workflow choice, not a quality ranking. **Continue.dev is discontinued:** final release v2.0.0, June 2026 - still runs, no longer updated.',
        bullets: [
          'Continue.dev — autocomplete + in-IDE chat. Best for VS Code and JetBrains users who want incremental edits without leaving the editor.',
          'Cline — autonomous agent with plan/act modes, tool calls, and per-step approval. Best for multi-file refactors and bug-hunts.',
          'Aider — terminal CLI with git-native commits and search-and-replace diffs. Best for reviewable, undo-friendly repo-wide work.',
          'All three work with any OpenAI-compatible local endpoint — Ollama is the easiest path, llama.cpp and vLLM are supported through provider configs.',
          'Workflow fit beats raw capability. Forcing a terminal-first dev into Cline (or a VS Code-only dev into Aider) costs more time than the harness saves.',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Comparison Table', anchor: '#comparison-table' },
      { label: 'Which One Should You Pick?', anchor: '#which-one' },
      { label: 'Continue.dev: Deep Dive', anchor: '#continue-dev' },
      { label: 'Cline: Deep Dive', anchor: '#cline' },
      { label: 'Aider: Deep Dive', anchor: '#aider' },
      { label: 'Edit Model: How Each Writes Code', anchor: '#edit-model' },
      { label: 'Undo and Rollback', anchor: '#undo' },
      { label: 'Context Window Strategy', anchor: '#context' },
      { label: 'Tool Call Reliability', anchor: '#tool-calls' },
      { label: 'IDE Integration', anchor: '#ide-integration' },
      { label: 'Workflow Fit by Use Case', anchor: '#workflow-fit' },
      { label: 'Decision Tree', anchor: '#decision-tree' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: 'The slide deck below covers: how Continue.dev, Cline, and Aider differ as local coding harnesses (autocomplete vs autonomous agent vs git-native diffs), a side-by-side feature comparison table, edit model reliability by harness and model size, context window strategy (32K vs 128K requirements), IDE integration (VS Code, JetBrains, Vim/SSH), and 6 common mistakes when picking a harness. Download the PDF as a local coding agent reference card.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev** is autocomplete-first: a VS Code and JetBrains extension with FIM (fill-in-the-middle) completions, an in-IDE chat sidebar, and `@`-context providers (codebase, file, docs, terminal). The closest open-source analogue to Copilot for local models. **Discontinued:** final release v2.0.0, June 2026 - still runs, no longer updated.',
          '**Cline** is agent-first: a VS Code extension with explicit Plan and Act modes, a tool-call loop (read_file, write_to_file, execute_command, browser_action), and an approval gate at every step. Designed to run autonomously across multiple files with you supervising.',
          '**Aider** is git-first: a terminal CLI that maintains a tree-sitter repo map, edits files via search-and-replace diff blocks, and commits every change. Undo is `git reset` — the most reviewable workflow of the three.',
          'All three speak OpenAI-compatible endpoints. **Ollama** is the smoothest local backend; **llama.cpp** and **vLLM** work through provider settings or proxies like LiteLLM.',
          '**Tool-calling reliability** depends on the model, not the harness. Qwen3-Coder 30B and DeepSeek-V3 are the most reliable tool-callers in May 2026; smaller models (7B class) regularly emit malformed tool calls regardless of which harness wraps them.',
          '**Context window strategy** differs sharply: Continue.dev relies on the embedded codebase index and `@`-pinned context, Cline streams full file contents into the conversation (high token usage), Aider uses a tree-sitter repo map plus explicit `/add` and `/drop` to keep the working set small.',
          'For a single developer, **workflow fit** dominates outcomes more than any benchmark. The harness you actually keep open is the one you should pick.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Continue.dev** — autocomplete + chat, VS Code and JetBrains, lowest-friction install of the three. **Discontinued:** final release v2.0.0, June 2026 - still runs, no longer updated.',
          '**Cline** — autonomous agent with approval gates, VS Code only, highest capability and highest token usage.',
          '**Aider** — terminal CLI, git-native commits, every edit is reviewable and undoable through git.',
          'All three run against the same local backend — **Ollama** is the smoothest path; **llama.cpp** and **vLLM** also work via OpenAI-compatible config.',
          '**Tool-call reliability is a model property, not a harness property.** Qwen3-Coder 30B and DeepSeek-V3 are reliable in all three; 7B-class models fail in all three.',
          '**Context budget:** Continue.dev and Aider stay comfortable on a 32K-context model; Cline needs **128K** for non-trivial multi-file tasks.',
          '**Pick by editor:** JetBrains → Continue.dev or Aider. Vim/Neovim or SSH → Aider. VS Code with autocomplete-heavy days → Continue.dev. VS Code with multi-file refactors → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'How Continue.dev, Cline, and Aider Compare in 2026',
        content:
          'All three harnesses are open source, free to run, and work with any local LLM endpoint. The structural differences below decide which one fits your workflow.',
        image: '/images/coding-agent-comparison-en.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider: Continue.dev for autocomplete in VS Code/JetBrains (32K context), Cline for autonomous multi-file agents in VS Code (128K recommended), Aider for git-native terminal commits (32K context).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev is Copilot-style autocomplete, Cline is an autonomous agent that edits across files, Aider is a terminal tool that commits every edit to git — pick by workflow, not by benchmark.',
          },
          {
            type: 'plain-terms',
            text: 'Three free tools, the same local model, three completely different workflows. Continue.dev feels like Copilot — tab to accept suggestions inside your editor. Cline feels like a junior developer you supervise — it plans and edits across files while you approve each step. Aider feels like pair-programming in the terminal — you talk, it commits. Try the one that matches how you already work.',
          },
        ],
        columns: ['Feature', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            'Feature': 'Primary surface',
            'Continue.dev': 'VS Code and JetBrains extension',
            'Cline': 'VS Code extension + JetBrains (early access)',
            'Aider': 'Terminal CLI (any editor on the side)',
          },
          {
            'Feature': 'Workflow primitive',
            'Continue.dev': 'Autocomplete + in-IDE chat',
            'Cline': 'Autonomous agent loop with approval gates',
            'Aider': 'Git-native diff edits, every change a commit',
          },
          {
            'Feature': 'Edit model',
            'Continue.dev': 'Inline FIM + apply-to-file from chat',
            'Cline': 'Tool calls (read_file, write_to_file, replace_in_file)',
            'Aider': 'Search-and-replace diff blocks; "whole" mode for tiny files',
          },
          {
            'Feature': 'Multi-file edits',
            'Continue.dev': 'Manual: chat suggests, you apply per file',
            'Cline': 'Native: agent edits across files in one task',
            'Aider': 'Native: name files at the prompt, edits land in one commit',
          },
          {
            'Feature': 'Undo / rollback',
            'Continue.dev': 'VS Code undo stack on applied edits',
            'Cline': 'Per-edit revert in the agent UI; git for hard rollback',
            'Aider': '`/undo` reverses the last commit; full git history below',
          },
          {
            'Feature': 'Tool call protocol',
            'Continue.dev': 'OpenAI tools (function-calling) in Agent mode',
            'Cline': 'Custom XML tool blocks with strict schema',
            'Aider': 'No tool calls; prompts the model to emit diff blocks',
          },
          {
            'Feature': 'Codebase context',
            'Continue.dev': 'Local index (TF-IDF + embeddings) + `@`-providers',
            'Cline': 'Streams full file contents into the conversation',
            'Aider': 'Tree-sitter repo map + manual `/add` and `/drop`',
          },
          {
            'Feature': 'Approval / safety',
            'Continue.dev': 'Diff preview before each apply',
            'Cline': 'Per-step approval; auto-approve allow-lists configurable',
            'Aider': 'Diff preview in terminal; commit step is automatic',
          },
          {
            'Feature': 'Best for',
            'Continue.dev': 'Edit-as-you-type, in-IDE chat, autocomplete-heavy days',
            'Cline': 'Multi-file refactors, exploratory debugging, repo tasks',
            'Aider': 'Reviewable repo-wide changes, terminal-driven workflows',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Which One Should You Pick',
        content:
          '**The right harness is decided by your editor, your tolerance for autonomous edits, and how you review changes.** Use this shortcut.',
        image: '/images/coding-agent-which-one-en.svg',
        imageCaption: 'Which local coding harness to pick: Continue.dev for autocomplete and in-IDE chat (VS Code + JetBrains), Cline for multi-file agent loops and command execution, Aider for git-native terminal workflows and SSH environments.',
        columns: ['Your situation', 'Pick'],
        rows: [
          { 'Your situation': 'I live inside VS Code or a JetBrains IDE and want Copilot-style autocomplete', 'Pick': 'Continue.dev' },
          { 'Your situation': 'I want a chat sidebar that can reach into my codebase without manual file uploads', 'Pick': 'Continue.dev' },
          { 'Your situation': 'I want an agent that plans a refactor across multiple files and asks before each step', 'Pick': 'Cline' },
          { 'Your situation': 'I want the model to be able to run commands and read terminal output as part of its loop', 'Pick': 'Cline' },
          { 'Your situation': 'I review changes through `git diff` and want every edit committed automatically', 'Pick': 'Aider' },
          { 'Your situation': 'I work over SSH or in a terminal-first setup', 'Pick': 'Aider' },
          { 'Your situation': 'I want all three workflows occasionally — pick the simplest first', 'Pick': 'Start with Continue.dev; add Aider when you need git-native diffs' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev: The Autocomplete-First Pick',
        content:
          '**Continue.dev is the closest open-source analogue to GitHub Copilot for local models.** Its primary surface is the editor: tab-completion as you type plus a chat sidebar that knows your codebase.',
        items: [
          '**Install path:** VS Code Marketplace and JetBrains Marketplace. Configuration lives in `~/.continue/config.json` (or `config.yaml`); model definitions, autocomplete settings, and `@`-context providers all live there.',
          '**Workflow primitive:** autocomplete via FIM (fill-in-the-middle) plus an in-IDE chat sidebar. The chat panel can apply edits directly to open files; an Agent mode adds tool-call loops for multi-step tasks.',
          '**Local model setup:** native Ollama support is one config block. llama.cpp, LM Studio, and any OpenAI-compatible endpoint also work. Separate models for autocomplete (small, fast — Qwen3-Coder 1.5B class) and chat (larger — Qwen3-Coder 30B, DeepSeek-V3) is the standard pattern.',
          '**Codebase context:** local index (TF-IDF plus embeddings) sits in your project folder. `@codebase`, `@file`, `@folder`, `@docs`, `@terminal`, and custom providers reach into the index from the chat panel.',
          '**Edit model:** in chat, the model proposes a code block; clicking "Apply" diffs it against the open file and you accept or reject the change. Inline edits via Cmd/Ctrl+I rewrite a selection in place. Both flows show a diff preview before any write.',
          '**Where it shines:** keyboard-driven editing inside an IDE you already use, low cognitive overhead per edit, fast feedback loop. The tool you forget you installed.',
          '**Where it falls short:** multi-file refactors require you to drive the chat per file. Long-running autonomous tasks are not its native idiom — Agent mode is improving but is not the project\'s centre of gravity.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Status change, August 2026: Continue.dev is no longer actively developed. Cursor acquired the Continue team on 18 June 2026; the final release was v2.0.0 on 19 June 2026 and the continuedev/continue repository is now read-only. The extension still installs and runs against a local model, and the Apache 2.0 licence means it stays available - but there will be no further updates, and provider API changes will eventually break it. Treat it as a working tool with a fixed end date, and prefer Cline or Aider for anything you intend to depend on for years.',
          },
          {
            type: 'tip',
            text: 'Run two models in your Continue.dev config: a small autocomplete model (Qwen3-Coder 1.5B at Q4_K_M needs ~1.5 GB VRAM) and a larger chat model (Qwen3-Coder 30B Q4_K_M, ~17 GB). Splitting them keeps autocomplete latency under 200 ms while leaving the chat panel useful for non-trivial questions.',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline: The Autonomous Agent Pick',
        content:
          '**Cline treats coding as an agent task, not a series of edits.** You give it an objective; it plans, reads files, edits them, runs commands, and asks you to approve each step.',
        items: [
          '**Install path:** VS Code Marketplace, plus a JetBrains plugin (early access) for IntelliJ, PyCharm, WebStorm, GoLand, and others. Configuration is GUI-driven inside the extension panel — provider, model, auto-approve settings, custom instructions.',
          '**Workflow primitive:** autonomous agent loop with explicit Plan and Act modes. Plan mode reasons about the task without writing files; Act mode executes the plan with tool calls. An approval gate appears between steps unless you place tools on an auto-approve allow-list.',
          '**Local model setup:** any OpenAI-compatible endpoint. Ollama is one click. For llama.cpp or vLLM, point Cline at the OpenAI-compatible server URL. The agent loop is token-heavy — reserve a model with at least a 32K context window (Qwen3-Coder 30B at 32K, DeepSeek-V3 at 128K).',
          '**Tool surface:** `read_file`, `write_to_file`, `replace_in_file`, `execute_command`, `list_files`, `search_files`, `browser_action`, `ask_followup_question`, `attempt_completion`. The set is small and well-documented; tool schemas use a custom XML format the model must emit cleanly.',
          '**Edit model:** for files under a few hundred lines, Cline writes the whole file. For larger files, it emits `replace_in_file` operations with explicit search and replace blocks. Diffs are shown in the panel before each write.',
          '**Where it shines:** multi-file refactors, "find why this test is flaky" exploratory tasks, "add a feature touching three layers" workflows. Strongest of the three on tasks with more than five file edits.',
          '**Where it falls short:** token consumption is high — full file contents stream into the conversation on every read. Long sessions exhaust 32K-context models; 128K-context models are recommended for non-trivial tasks. Tool-call reliability degrades sharply on smaller models (7B class) — they emit malformed XML and the loop stalls.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cline\'s auto-approve allow-list is the difference between a useful agent and a tedious one. Allow `read_file`, `list_files`, and `search_files` by default; keep `write_to_file`, `replace_in_file`, and `execute_command` gated until you trust the model on this codebase. Tighten or relax per project.',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider: The Git-Native Pick',
        content:
          '**Aider is the only one of the three that treats your repository as the source of truth, not the conversation.** Every edit lands as a git commit. Undo is `git reset`. The chat history is throw-away; the commit log is the artefact.',
        items: [
          '**Install path:** `pip install aider-chat` or `pipx install aider-chat`. CLI invocation: `aider file1.py file2.py` (files come in scoped to the conversation). Configuration via `.aider.conf.yml` and per-flag overrides.',
          '**Workflow primitive:** terminal-first conversational editing. Type a prompt; Aider proposes a diff; if you accept, the change is committed. `/add` and `/drop` manage which files are in scope. `/undo` reverts the last commit. `/diff` shows the most recent change against HEAD.',
          '**Local model setup:** any model reachable through LiteLLM — Ollama, OpenAI-compatible servers (llama.cpp, vLLM, LM Studio), or the model providers directly. `--model ollama_chat/qwen3-coder:30b` is the typical local invocation.',
          '**Codebase context:** tree-sitter repo map. Aider parses your repository for definitions (functions, classes, methods), summarises them by ranking proximity to the in-scope files, and includes the summary in the system prompt. The map fits in roughly 1K–4K tokens for small repos, more for large ones — `--map-tokens` caps the budget.',
          '**Edit model:** two strategies. "Diff" mode emits search-and-replace blocks the model must produce verbatim — surgical, low-token, but breaks if the model paraphrases the search block. "Whole" mode rewrites entire files — robust on small files, expensive on large ones. Aider auto-selects per-model defaults that match the model\'s known strengths.',
          '**Where it shines:** repo-wide changes you want every step of in the commit log; pair-programming with code review built in (every commit is a discrete review unit); SSH and dev-container workflows where IDE extensions are not an option.',
          '**Where it falls short:** no autocomplete. No in-IDE preview by default (works fine in a VS Code terminal pane next to your editor, but is not integrated). The diff edit format is sensitive to model output quality — a model that paraphrases the search block instead of reproducing it will fail edits and you will see retry attempts in the terminal.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Set `auto-commits: true` (the default) and use `git rebase -i` to squash Aider\'s commits at the end of a feature. The fine-grained commits during work are valuable for `/undo`; the squashed final commit is what your team reviews. Aider documents this exact pattern.',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: 'Edit Model: How Each Harness Writes Code',
        content:
          '**The edit model is the single biggest determinant of how each harness feels.** Same model, same task — three very different artefacts.',
        image: '/images/coding-agent-edit-model-en.svg',
        imageCaption: 'Edit model reliability by harness: on 7B models, Continue.dev is most forgiving, Aider rejects mismatched blocks, Cline stalls on malformed XML; on 30B+ coding models (Qwen3-Coder, DeepSeek-V3), all three are reliable.',
        items: [
          '**Continue.dev** — for autocomplete: FIM tokens around the cursor produce inline completions. For chat-driven edits: the model returns a fenced code block; "Apply" runs a diff against the open file and surfaces it for accept/reject. For inline edits (Cmd/Ctrl+I on a selection): the model rewrites the selection and the diff shows in place.',
          '**Cline** — every edit is a tool call. `write_to_file` for new files or full rewrites, `replace_in_file` for surgical changes with explicit `<<<<<<< SEARCH` / `>>>>>>> REPLACE` blocks. Tool calls are validated against a schema; malformed ones get a "tool error" that the agent sees and retries. The conversation is structured tool calls and tool results, not free prose.',
          '**Aider** — search-and-replace diff blocks rendered in plain prose, parsed at the CLI. The model emits something like a unified-diff fenced block; Aider applies it and commits. If the SEARCH block does not match the file verbatim, the edit is rejected and Aider asks the model to retry.',
          '**Reliability ranking on a 7B-class model:** Continue.dev > Aider > Cline. Continue.dev\'s "apply" is forgiving — small paraphrases get reconciled by the diff algorithm. Aider rejects outright on mismatched search blocks but the failure is loud and recoverable. Cline\'s XML tool format is the most brittle on small models — malformed tool calls stall the loop.',
          '**Reliability ranking on a 30B+ tool-calling model (Qwen3-Coder 30B, DeepSeek-V3):** all three converge — the model has the capacity to emit precise diff blocks and well-formed tool calls consistently.',
          'For structured prompting techniques that improve code generation regardless of which harness wraps them, see [Write Better Code With AI](/prompt-engineering/write-better-code-with-ai).',
        ],
      },
      undo: {
        id: 'undo',
        title: 'Undo, Rollback, and the Question of "What Did the Agent Just Do"',
        content:
          '**Undo is the unglamorous feature you only notice when you need it.** All three harnesses are recoverable; the difference is how much friction sits between "this was a mistake" and "the mistake is gone".',
        items: [
          '**Continue.dev** — applied edits join the VS Code undo stack. Cmd/Ctrl+Z reverts the most recent apply per file. For multi-file rollback, your existing git workflow does the heavy lifting. There is no harness-level "undo this whole conversation" command.',
          '**Cline** — the agent UI shows each step as a card; per-edit revert is one click. The cards persist for the duration of the task. After the task ends, rollback is via git — Cline does not auto-commit, so you may have a pile of uncommitted changes after a long session.',
          '**Aider** — `/undo` reverts the most recent commit; repeat to walk back further. Because every edit is a separate commit, the granularity matches the conversation step-by-step. `git reflog` recovers anything `/undo` cannot.',
          '**The practical implication:** if you are inclined to let an agent run for 20 minutes unsupervised, Aider gives you the most reviewable artefact afterwards (a clean commit log) and Cline gives you the most legible in-progress audit trail (per-step cards, but no commits). Continue.dev assumes you stayed at the keyboard throughout.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For Cline sessions, run `git stash` before starting a non-trivial task. If the agent goes off the rails, `git stash drop` cleans up faster than reverting per file. For Aider, the existing commit log is the safety net — do nothing extra.',
          },
        ],
      },
      context: {
        id: 'context',
        title: 'Context Window Strategy: Where Tokens Go',
        content:
          '**The three harnesses spend tokens differently.** This is the most important budget decision when you have a model with a smaller context window (32K or under) and a non-trivial repo.',
        image: '/images/coding-agent-context-strategy-en.svg',
        imageCaption: 'Context window strategy: Continue.dev uses on-demand index retrieval (32K minimum), Cline streams full files into conversation (128K recommended for multi-file tasks), Aider uses a tree-sitter repo map plus explicit /add (32K minimum).',
        items: [
          '**Continue.dev** — TF-IDF plus embedding index over the project. Retrieval is on-demand: only chunks relevant to the current chat message land in the prompt. `@codebase` triggers a semantic search; `@file path/to/x.ts` injects the file verbatim. Token usage scales with what you pin, not with the size of the repo.',
          '**Cline** — full file contents are streamed into the conversation as the agent reads them. A 500-line file consumes ~3K–5K tokens; an agent task that touches 8 files burns through 25K–40K tokens before any reasoning happens. Recommended minimum: 32K context window; 128K is comfortable.',
          '**Aider** — tree-sitter repo map (defaults to ~2K tokens, configurable via `--map-tokens`) plus the contents of files explicitly `/add`-ed. The map is a definition-only summary, not full code, so it scales much better with repo size than streaming files. `/drop` files when they are no longer in scope.',
          '**Practical implication for a 32K-context model:** Continue.dev and Aider stay comfortable on most repos; Cline starts hitting context pressure on tasks that touch more than 5–6 files unless you switch to a 128K-context model.',
          '**Practical implication for a 128K-context model:** all three are comfortable. Cline\'s heavier consumption stops mattering; the deciding factor reverts to workflow primitive.',
          'For a deeper explanation of context windows and why models lose information mid-context, see [Context Windows Explained: Why AI Forgets](/prompt-engineering/context-windows-explained-why-ai-forgets).',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'Tool Call Reliability Is a Model Property',
        content:
          '**Tool-calling failures are usually misattributed to the harness.** In practice the model emits a malformed call, the harness validates strictly, and the loop stalls. Same model in a different harness produces the same failure mode.',
        items: [
          '**Models that tool-call reliably for these harnesses (May 2026):** Qwen3-Coder 30B (best-in-class on Cline\'s XML format), DeepSeek-V3 (large context, strong on multi-step plans), Llama 3.3 70B (slow but reliable), Codestral 22B (fast, smaller plan horizon).',
          '**Models that struggle:** anything below 7B, most general-purpose models under 13B without coding fine-tunes, and quantizations harsher than Q4_K_M on the smaller end. Symptoms: malformed XML in Cline, paraphrased SEARCH blocks in Aider, fenced code that does not match the open file in Continue.dev.',
          '**The fix is rarely "switch harness".** It is "switch model" or "raise quantization". A Qwen3-Coder 30B at Q4_K_M tool-calls reliably across all three harnesses. A Llama 3.2 3B at Q4 will fail in all three.',
          '**Continue.dev\'s Agent mode** uses standard OpenAI tool-calling JSON. Most coding-tuned models handle this well.',
          '**Cline\'s XML format** is the most demanding — the model must produce exact XML structure. Coding-tuned models trained on diverse formats (Qwen3-Coder, DeepSeek Coder) handle this; general-purpose models often do not.',
          '**Aider has no tool calls per se** — it parses search-and-replace blocks from prose. The "reliability" question becomes "does the model reproduce SEARCH blocks verbatim", which most coding-tuned 22B+ models do well.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'When evaluating a new local model, test it in the harness you actually use, not in a generic tool-call benchmark. The relevant signal is whether your daily workflow stalls. A model that scores 85% on a public tool-call benchmark can still fail half your Cline tasks if it does not reliably emit Cline\'s specific XML.',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'IDE Integration and Editor Reach',
        content:
          '**Editor reach is where the three harnesses diverge most visibly.** This is the dimension most readers actually care about; it is also the easiest to test in 10 minutes.',
        items: [
          '**Continue.dev** — VS Code Marketplace and JetBrains Marketplace. The JetBrains build is real (IntelliJ, PyCharm, GoLand, WebStorm, etc.) and has feature parity with the VS Code build for autocomplete and chat. Cursor users can install the VS Code extension; behaviour matches VS Code.',
          '**Cline** — VS Code Marketplace, plus a JetBrains plugin (early access covering IntelliJ, PyCharm, WebStorm, GoLand, Android Studio) and an identical extension surface in Cursor and Windsurf (both VS Code forks, neither officially tested). The JetBrains build is newer than the VS Code build and has fewer users putting it through its paces.',
          '**Aider** — terminal-first; integrates with any editor by sitting next to it. VS Code: open the integrated terminal, run Aider, edit in the editor pane while Aider commits. JetBrains: same pattern in the JetBrains terminal. Vim/Neovim: paired with `:e!` to reload after Aider commits, this is a productive flow. Cursor: identical to VS Code.',
          '**Practical implication for JetBrains users:** Continue.dev and Aider remain the most mature picks; Cline\'s JetBrains plugin now works too, but it is early access — expect rougher edges than the VS Code extension.',
          '**Practical implication for Vim/Neovim users:** Aider is the natural fit. Continue.dev has community Neovim integrations of varying maturity; the official surface is VS Code and JetBrains.',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'Workflow Fit by Use Case',
        content:
          '**The most useful frame is "what kind of day are you having".** Match harness to day, not the other way round.',
        image: '/images/coding-agent-workflow-fit-en.svg',
        imageCaption: 'Workflow fit for local coding tools: Continue.dev for autocomplete and in-IDE Q&A; Cline for multi-file refactors and exploratory debugging with command access; Aider for git-native changes, SSH, and Vim/Neovim workflows.',
        columns: ['Use case', 'Best fit', 'Why'],
        rows: [
          {
            'Use case': 'Adding a function to an existing file with autocomplete',
            'Best fit': 'Continue.dev',
            'Why': 'FIM autocomplete is the natural primitive; no chat needed',
          },
          {
            'Use case': 'Asking "what does this function do" without leaving the editor',
            'Best fit': 'Continue.dev',
            'Why': 'In-IDE chat with `@file` is the lowest-friction path',
          },
          {
            'Use case': 'Refactoring a feature across 5+ files',
            'Best fit': 'Cline',
            'Why': 'Native multi-file edits with per-step approval',
          },
          {
            'Use case': '"Find why this test is flaky" exploratory bug-hunt',
            'Best fit': 'Cline',
            'Why': 'Agent loop runs commands, reads logs, iterates',
          },
          {
            'Use case': 'Repo-wide rename or API migration with reviewable commits',
            'Best fit': 'Aider',
            'Why': 'Every edit becomes a commit; trivial to review and undo',
          },
          {
            'Use case': 'SSH onto a server, work without an IDE',
            'Best fit': 'Aider',
            'Why': 'Terminal-only by design',
          },
          {
            'Use case': 'Vim or Neovim daily driver',
            'Best fit': 'Aider',
            'Why': 'Pairs naturally with terminal-driven editing',
          },
          {
            'Use case': 'JetBrains IDE (IntelliJ, GoLand, PyCharm) user',
            'Best fit': 'Continue.dev or Aider',
            'Why': 'Most mature; Cline\'s JetBrains plugin is early access',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Decision Tree: Which Should You Pick',
        content:
          '**Five questions, in order, get most readers to the right pick.**',
        items: [
          '**1. Are you in JetBrains, Vim, or working over SSH?** → If yes: for JetBrains, Continue.dev and Aider are the mature picks (Cline has a JetBrains plugin too, but it is early access). For Vim/SSH, Aider. Skip to Q4. If no, continue.',
          '**2. Do you want an autonomous agent that edits multiple files in one task?** → Yes: Cline. No: continue.',
          '**3. Do you want autocomplete plus an in-IDE chat panel?** → Yes: Continue.dev. No: continue.',
          '**4. Do you review changes through `git diff` and want every edit auto-committed?** → Yes: Aider. No: Continue.dev (the default).',
          '**5. Still unsure?** → Start with Continue.dev. It is the lowest-friction install, works in the editor you probably already use, and adding Aider later for terminal-driven work is straightforward. Cline is the most disruptive to add to a workflow; only adopt it once you know you want the agent loop.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes Picking a Local Coding Harness',
        items: [
          '**Mistake 1: picking the harness before the model.** A 30B coding-tuned model in any of the three harnesses outperforms a 7B general-purpose model in the "best" harness. Pick the model first; the harness is the second decision.',
          '**Mistake 2: using a single model for autocomplete and chat in Continue.dev.** Autocomplete needs sub-200ms latency; chat tolerates seconds. Run a small autocomplete model and a larger chat model in the same config.',
          '**Mistake 3: leaving Cline auto-approve fully open.** A model loop with `execute_command` auto-approved can do real damage. Keep destructive tools gated until you trust the model on this codebase.',
          '**Mistake 4: using Aider on a model that paraphrases code.** If the model cannot reproduce SEARCH blocks verbatim, every edit fails. Use a coding-tuned 22B+ model (Qwen3-Coder, DeepSeek Coder, Codestral) for reliable diff edits.',
          '**Mistake 5: switching harnesses to fix a model problem.** If tool calls fail in Cline, they will likely also fail in Continue.dev\'s Agent mode for the same reason. Diagnose the model first.',
          '**Mistake 6: running Cline against a 32K-context model on multi-file tasks.** Token consumption blows through the budget mid-task. Use a 128K-context model for non-trivial Cline work.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Continue.dev Documentation](https://docs.continue.dev/) — Official setup guide, model configuration, `@`-context providers, and Agent mode reference.',
          '[Cline GitHub Repository](https://github.com/cline/cline) — Source code, tool schemas, Plan/Act mode behaviour, and extension architecture.',
          '[Aider Documentation](https://aider.chat/) — Official CLI reference, edit-format documentation, repo-map mechanics, and per-model defaults.',
          '[Ollama Model Library](https://ollama.com/library) — Available local models and quantization levels referenced for each harness.',
          '[Qwen3-Coder Model Card](https://huggingface.co/Qwen/Qwen3-Coder-30B) — Architecture, supported context lengths, and tool-call training data for the recommended coding model.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which is best for VS Code users?',
            a: 'Any of the three works in VS Code, but Continue.dev and Cline are the native fits. Continue.dev for autocomplete-first and in-IDE chat; Cline for autonomous agent tasks. Aider works perfectly well from the VS Code integrated terminal but does not integrate with the editor surface itself — its UI is the terminal.',
          },
          {
            q: 'Does Cline support Cursor IDE?',
            a: 'Cursor is a VS Code fork and accepts VS Code extensions. Cline installs and runs in Cursor; the extension surface is identical. The Cline team does not officially target Cursor, so edge cases (specific Cursor APIs, future Cursor changes) are not guaranteed to be supported, but in practice users report no issues.',
          },
          {
            q: 'Can Aider work without git?',
            a: 'Yes, but you lose the workflow primitive that defines it. Aider runs in non-git directories with `--no-git`; edits still apply but there are no commits, so `/undo` is disabled and rollback falls back to the model\'s diff history within the session. For non-trivial work, initialise a git repo — even an ignored one — before starting.',
          },
          {
            q: 'Which has the best multi-file refactoring?',
            a: 'Cline for autonomous multi-file work — it plans across files, reads them as needed, and edits with per-step approval. Aider for reviewable multi-file work where you name the files explicitly and want every edit committed. Continue.dev requires manual driving per file; it is the weakest of the three on multi-file refactors.',
          },
          {
            q: 'Do these support local Ollama out of the box?',
            a: 'Yes. Continue.dev has a native Ollama provider with a one-block config. Cline lists Ollama in the provider dropdown. Aider supports Ollama through LiteLLM with `--model ollama_chat/<model-name>`. Ollama is the lowest-friction local backend for all three.',
          },
          {
            q: 'Which works best with Qwen3-Coder?',
            a: 'Qwen3-Coder 30B is reliable across all three harnesses in May 2026 — it handles Cline\'s XML tool format, Aider\'s search-and-replace blocks, and Continue.dev\'s autocomplete + chat workflows without measurable degradation. Smaller Qwen3-Coder variants (7B class) tool-call less reliably and do better in Continue.dev\'s autocomplete-only mode than in Cline\'s agent loop.',
          },
          {
            q: 'Can I use these with Cursor\'s local mode?',
            a: 'Cursor\'s built-in features (Tab autocomplete, Cmd+K) use Cursor\'s own model routing, not these harnesses. To use a local LLM in Cursor, install Continue.dev or Cline as VS Code extensions inside Cursor — they bring their own provider config independent of Cursor\'s. Aider runs in Cursor\'s integrated terminal the same way it runs in VS Code\'s.',
          },
          {
            q: 'Which is most stable for long sessions?',
            a: 'Aider, by virtue of having no in-process state to corrupt — every edit is a commit, and a session crash loses only the conversation, not the work. Continue.dev is stable across long IDE sessions. Cline\'s long sessions can hit context-window pressure on smaller models; restarting tasks between major refactors avoids the problem.',
          },
          {
            q: 'Do these support custom system prompts?',
            a: 'All three. Continue.dev: per-model `systemMessage` in `config.json`. Cline: "Custom Instructions" field in the extension settings. Aider: `--system-prompt` flag or per-model defaults in `.aider.conf.yml`. Custom prompts are particularly useful for Cline (steering Plan mode behaviour) and Aider (enforcing a coding style across commits).',
          },
          {
            q: 'Which has the best community and extension ecosystem?',
            a: 'Continue.dev built up the largest community of the three and the most third-party `@`-context providers while it was actively developed; that existing ecosystem is still there to search, even though it stopped growing after development ended in 2026 (see the status note above). Cline has a smaller community today, but it is active and growing, focused on agent workflows. Aider\'s documentation is, in our experience, the most detailed of the three — the project blog publishes in-depth analyses of edit-format reliability and model behaviour. For a casual user today, Cline\'s actively growing community is the better long-term bet; Continue.dev\'s archive is still useful for solved problems.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Replace GitHub Copilot With a Local LLM](/power-local-llm/replace-github-copilot-with-local-llm) — broader replacement context, including cost and privacy math.',
          '[Best Local Coding Models in 2026](/power-local-llm/best-local-coding-models-2026) — the model side of the equation: Qwen3-Coder vs DeepSeek vs Codestral on real benchmarks.',
          '[Local AI Agents With MCP in 2026](/power-local-llm/local-ai-agents-with-mcp) — for users who want extended tool calling beyond the harnesses above.',
          '[Best Local Models for Tool Calling in 2026](/power-local-llm/best-local-models-tool-calling-2026) — adjacent technical depth on tool-call reliability.',
          '[llama.cpp vs Ollama vs vLLM](/local-llms/llamacpp-vs-ollama-vs-vllm) — the inference engine layer beneath all three harnesses.',
          '[Bodega One Code Review (2026)](/power-local-llm/bodega-one-code-review) — a standalone BYOLLM IDE that bundles editor, chat, and agent instead of extending VS Code like the tools above.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-de.webp',
    title: 'Continue.dev vs Cline vs Aider: Der beste lokale Coding Agent in 2026',
    seoTitle: 'Continue.dev vs Cline vs Aider: KI-Coding 2026',
    intro: '**Cline ist ein autonomer VS Code-Agent, der mehrere Dateien plant, bearbeitet und Befehle mit expliziten Approval-Gates ausführt — am besten für Multi-File-Refactorings und Bug-Hunts. Aider ist ein Terminal-First-, Git-nativer CLI, der jeden Edit in einen Commit mit chirurgischen Search-and-Replace-Diffs umwandelt — am besten für Repo-Wide-Arbeit und Reviewer, die jeden Change in `git log` abgebildet sehen möchten. Wählen Sie nach Workflow-Primitive (Autocomplete vs Agent-Schleife vs Git-Diff), nicht danach, welches Tool am mächtigsten klingt.** Continue.dev, Cline und Aider sind die drei ernsthaften Open-Source-Coding-Harnesses, die sich sauber mit einem lokalen LLM in 2026 kombinieren lassen. Sie sind nicht austauschbar: Jeder ist um ein anderes Workflow-Primitive herum aufgebaut — Autocomplete, autonome Agent-Schleife oder Git-natives Diff. Wählen Sie nach Workflow zuerst aus, Modell zuerst, und Sie vermeiden 90 % der Integrationsprobleme. Update: Am 16. Dezember 2026 hat Cline angekündigt, [zu Replit zu wechseln](https://cline.bot/announcement). Neue Konten können nicht mehr angelegt werden, vorhandene Cline-Guthaben und ClinePass sind bis zum 15. Januar 2027 nutzbar, und die Erweiterung bleibt Open Source unter Apache 2.0.',
    metaDescription:
      'Continue.dev, Cline und Aider als lokale Coding-Agenten 2026 im Vergleich: Edit-Modell, IDE-Integration, Undo und Kontext-Strategien nach Workflow.',
    twitterDescription:
      'Drei lokale Coding-Harnesses, drei verschiedene Workflow-Primitive. Continue.dev für Autocomplete, Cline für autonome Agenten, Aider für Git-native Diffs. Fazit pro Workflow siehe unten.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Entwickler, die einen lokalen Coding-LLM (Qwen3-Coder, DeepSeek Coder, Codestral, Llama 3.3) ausführen und einen Harness wählen müssen, der zu ihrem vorhandenen Editor und Projekt-Workflow passt.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'lokaler Coding Agent',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      'bester lokaler coding agent 2026',
      'lokales llm coding harness',
      'aider lokales llm',
      'continue.dev lokales llm',
    ],
    leadAnswerBlock:
      '**Continue.dev, Cline und Aider lösen verschiedene Probleme mit demselben lokalen Modell. Continue.dev ist um Autocomplete und ein In-IDE-Chat-Panel herum aufgebaut — am besten für Edit-während-Sie-tippen-Workflows in VS Code oder JetBrains.**',
    quickAnswerTop: {
      de: {
        question: 'Welcher lokale Coding Agent ist 2026 am besten: Continue.dev, Cline oder Aider?',
        answer:
          'Wählen Sie Continue.dev, wenn Sie den Großteil Ihres Tages in VS Code oder JetBrains verbringen und Autocomplete plus ein Chat-Panel möchten, das in Ihre Codebasis reicht. Wählen Sie Cline, wenn Sie einen autonomen Agenten möchten, der plant, mehrere Dateien bearbeitet und Befehle mit Approval-Gates ausführt — am stärksten für Refactorings und explorative Bug-Hunts. Wählen Sie Aider, wenn Sie im Terminal arbeiten und jeden Edit als separaten, überprüfbaren Git-Commit committed möchten. Alle drei laufen vollständig offline gegen jeden lokalen LLM-Endpoint (Ollama, llama.cpp, LM Studio, vLLM). Die richtige Wahl ist eine Workflow-Entscheidung, keine Qualitätsrangfolge. **Continue.dev wurde eingestellt:** letzte Version v2.0.0, Juni 2026 - laeuft weiterhin, wird aber nicht mehr aktualisiert.',
        bullets: [
          'Continue.dev — Autocomplete + In-IDE-Chat. Am besten für VS Code und JetBrains-Nutzer, die inkrementelle Edits ohne Editor-Verlassen möchten.',
          'Cline — Autonomer Agent mit Plan/Act-Modi, Tool-Calls und Pro-Step-Approval. Am besten für Multi-File-Refactorings und Bug-Hunts.',
          'Aider — Terminal-CLI mit Git-nativen Commits und Search-and-Replace-Diffs. Am besten für überprüfbare, Undo-freundliche Repo-Wide-Arbeit.',
          'Alle drei funktionieren mit jedem OpenAI-kompatiblen lokalen Endpoint — Ollama ist der einfachste Weg, llama.cpp und vLLM werden durch Provider-Konfigurationen unterstützt.',
          'Workflow-Anpassung schlägt rohe Kapazität. Einen Terminal-First-Dev in Cline zu zwingen (oder einen VS Code-Only-Dev in Aider) kostet mehr Zeit, als der Harness spart.',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Schnelle Fakten', anchor: '#quick-facts' },
      { label: 'Vergleichstabelle', anchor: '#comparison-table' },
      { label: 'Welcher sollten Sie wählen?', anchor: '#which-one' },
      { label: 'Continue.dev: Tiefgang', anchor: '#continue-dev' },
      { label: 'Cline: Tiefgang', anchor: '#cline' },
      { label: 'Aider: Tiefgang', anchor: '#aider' },
      { label: 'Edit-Modell: Wie jeder Code schreibt', anchor: '#edit-model' },
      { label: 'Rückgängigmachen und Rollback', anchor: '#undo' },
      { label: 'Kontext-Fenster-Strategie', anchor: '#context' },
      { label: 'Tool-Call-Zuverlässigkeit', anchor: '#tool-calls' },
      { label: 'IDE-Integration', anchor: '#ide-integration' },
      { label: 'Workflow-Anpassung nach Anwendungsfall', anchor: '#workflow-fit' },
      { label: 'Entscheidungsbaum', anchor: '#decision-tree' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Ressourcen', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: 'Die Präsentation unten behandelt: wie sich Continue.dev, Cline und Aider als lokale Coding-Harnesses unterscheiden (Autovervollständigung vs. autonomer Agent vs. git-native Diffs), eine Funktionsvergleichstabelle, Zuverlässigkeit des Edit-Modells nach Harness und Modellgröße, Context-Window-Strategie (32K vs. 128K), IDE-Integration (VS Code, JetBrains, Vim/SSH) und 6 häufige Fehler bei der Wahl des Harness. PDF als Referenzkarte für lokale Coding-Agenten herunterladen.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Alle drei sprechen OpenAI-kompatible Endpoints. **Ollama** ist das glatteste lokale Backend; **llama.cpp** und **vLLM** funktionieren über Provider-Einstellungen oder Proxies wie LiteLLM.',
          '**Continue.dev** ist Autocomplete-First: Eine VS Code- und JetBrains-Extension mit FIM-Completions (Fill-in-the-Middle), einem In-IDE-Chat-Sidebar und `@`-Context-Providern (Codebasis, Datei, Docs, Terminal). Das nächste Open-Source-Analogon zu Copilot für lokale Modelle. **Eingestellt:** letzte Version v2.0.0, Juni 2026 - laeuft weiterhin, wird aber nicht mehr aktualisiert.',
          '**Cline** ist Agent-First: Eine VS Code-Extension mit expliziten Plan- und Act-Modi, einer Tool-Call-Schleife (read_file, write_to_file, execute_command, browser_action) und einem Approval-Gate bei jedem Schritt. Konzipiert, um autonom über mehrere Dateien hinweg zu laufen, während Sie überwachen.',
          '**Aider** ist Git-First: Ein Terminal-CLI, das eine Tree-Sitter-Repo-Map verwaltet, Dateien über Search-and-Replace-Diff-Blöcke bearbeitet und jeden Change committed. Undo ist `git reset` — der überprüfbarste Workflow der drei.',
          '**Tool-Call-Zuverlässigkeit** hängt vom Modell ab, nicht vom Harness. Qwen3-Coder 30B und DeepSeek-V3 sind die zuverlässigsten Tool-Caller im Mai 2026; kleinere Modelle (7B-Klasse) geben regelmäßig malformed Tool-Calls aus, unabhängig davon, welcher Harness sie umhüllt.',
          '**Kontext-Fenster-Strategie** unterscheidet sich stark: Continue.dev verlässt sich auf den eingebetteten Codebasis-Index und `@`-gepinnten Kontext, Cline streamt vollständige Datei-Inhalte in das Gespräch (hohe Token-Nutzung), Aider nutzt eine Tree-Sitter-Repo-Map plus explizites `/add` und `/drop`, um den aktiven Satz klein zu halten.',
          'Für einen einzelnen Entwickler dominiert **Workflow-Anpassung** die Ergebnisse mehr als jeder Benchmark. Der Harness, den Sie tatsächlich offen halten, ist derjenige, den Sie wählen sollten.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnelle Fakten',
        items: [
          '**Continue.dev** — Autocomplete + Chat, VS Code und JetBrains, reibungsloseste Installation der drei. **Eingestellt:** letzte Version v2.0.0, Juni 2026 - laeuft weiterhin, wird aber nicht mehr aktualisiert.',
          '**Cline** — Autonomer Agent mit Approval-Gates, nur VS Code, höchste Kapazität und höchste Token-Nutzung.',
          '**Aider** — Terminal-CLI, Git-native Commits, jeder Edit ist durch Git überprüfbar und rückgängig zu machen.',
          'Alle drei laufen gegen dasselbe lokale Backend — **Ollama** ist der glatteste Weg; **llama.cpp** und **vLLM** funktionieren auch via OpenAI-kompatible Konfiguration.',
          '**Tool-Call-Zuverlässigkeit ist eine Modell-Eigenschaft, keine Harness-Eigenschaft.** Qwen3-Coder 30B und DeepSeek-V3 sind zuverlässig in allen drei; 7B-Klasse-Modelle fehlschlagen in allen drei.',
          '**Kontext-Budget:** Continue.dev und Aider bleiben komfortabel mit einem 32K-Kontext-Modell; Cline braucht **128K** für nichttriviale Multi-File-Aufgaben.',
          '**Nach Editor wählen:** JetBrains → Continue.dev oder Aider. Vim/Neovim oder SSH → Aider. VS Code mit Autocomplete-Heavy-Tagen → Continue.dev. VS Code mit Multi-File-Refactorings → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Wie Continue.dev, Cline und Aider 2026 verglichen werden',
        content:
          'Alle drei Harnesses sind Open Source, kostenlos zu betreiben und funktionieren mit jedem lokalen LLM-Endpoint. Die strukturellen Unterschiede unten entscheiden, welcher zu Ihrem Workflow passt.',
        image: '/images/coding-agent-comparison-de.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider: Continue.dev für Autovervollständigung in VS Code/JetBrains (32K Kontext), Cline für autonome Mehrfachdatei-Agenten in VS Code (128K empfohlen), Aider für git-native Terminal-Commits (32K Kontext).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev ist Copilot-Style-Autocomplete, Cline ist ein autonomer Agent, der dateienübergreifend bearbeitet, Aider ist ein Terminal-Tool, das jeden Edit in Git committed — wählen Sie nach Workflow, nicht nach Benchmark.',
          },
          {
            type: 'plain-terms',
            text: 'Drei kostenlose Tools, dasselbe lokale Modell, drei völlig verschiedene Workflows. Continue.dev fühlt sich wie Copilot an — Tab zum Akzeptieren von Vorschlägen in Ihrem Editor. Cline fühlt sich wie ein Junior-Entwickler an, den Sie überwachen — es plant und bearbeitet dateienübergreifend, während Sie jeden Schritt genehmigen. Aider fühlt sich wie Pair-Programming im Terminal an — Sie sprechen, es committed. Probieren Sie denjenigen aus, der zu Ihrer aktuellen Arbeitsweise passt.',
          },
        ],
        columns: ['Funktion', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            'Funktion': 'Primäre Oberfläche',
            'Continue.dev': 'VS Code- und JetBrains-Extension',
            'Cline': 'VS Code-Extension + JetBrains (Early Access)',
            'Aider': 'Terminal-CLI (beliebiger Editor daneben)',
          },
          {
            'Funktion': 'Workflow-Primitive',
            'Continue.dev': 'Autocomplete + In-IDE-Chat',
            'Cline': 'Autonome Agent-Schleife mit Approval-Gates',
            'Aider': 'Git-native Diff-Edits, jeder Change ein Commit',
          },
          {
            'Funktion': 'Edit-Modell',
            'Continue.dev': 'Inline FIM + Apply-to-File aus Chat',
            'Cline': 'Tool-Calls (read_file, write_to_file, replace_in_file)',
            'Aider': 'Search-and-Replace-Diff-Blöcke; "whole"-Modus für kleine Dateien',
          },
          {
            'Funktion': 'Multi-File-Edits',
            'Continue.dev': 'Manuell: Chat schlägt vor, Sie applizieren pro Datei',
            'Cline': 'Nativ: Agent bearbeitet dateienübergreifend in einer Aufgabe',
            'Aider': 'Nativ: Dateien an Prompt benennen, Edits landen in einem Commit',
          },
          {
            'Funktion': 'Rückgängigmachen / Rollback',
            'Continue.dev': 'VS Code Undo-Stack auf angewendete Edits',
            'Cline': 'Pro-Edit-Revert in der Agent-UI; Git für Hard-Rollback',
            'Aider': '`/undo` macht letzten Commit rückgängig; vollständige Git-Historie darunter',
          },
          {
            'Funktion': 'Tool-Call-Protokoll',
            'Continue.dev': 'OpenAI-Tools (Function-Calling) im Agent-Modus',
            'Cline': 'Benutzerdefinierte XML-Tool-Blöcke mit striktem Schema',
            'Aider': 'Keine Tool-Calls; fordert Modell auf, Diff-Blöcke auszugeben',
          },
          {
            'Funktion': 'Codebasis-Kontext',
            'Continue.dev': 'Lokaler Index (TF-IDF + Embeddings) + `@`-Provider',
            'Cline': 'Streamt vollständige Datei-Inhalte in das Gespräch',
            'Aider': 'Tree-Sitter-Repo-Map + manuelles `/add` und `/drop`',
          },
          {
            'Funktion': 'Genehmigung / Sicherheit',
            'Continue.dev': 'Diff-Vorschau vor jedem Apply',
            'Cline': 'Pro-Step-Genehmigung; Auto-Approve-Listen konfigurierbar',
            'Aider': 'Diff-Vorschau im Terminal; Commit-Schritt ist automatisch',
          },
          {
            'Funktion': 'Beste für',
            'Continue.dev': 'Edit-während-Sie-tippen, In-IDE-Chat, Autocomplete-Heavy-Tage',
            'Cline': 'Multi-File-Refactorings, explorative Debugging, Repo-Aufgaben',
            'Aider': 'Überprüfbare Repo-Wide-Changes, Terminal-gesteuerte Workflows',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Welchen sollten Sie wählen',
        content:
          '**Der richtige Harness wird durch Ihren Editor, Ihre Toleranz für autonome Edits und die Art bestimmt, wie Sie Changes überprüfen.** Nutzen Sie diese Abkürzung.',
        image: '/images/coding-agent-which-one-de.svg',
        imageCaption: 'Welches lokale Coding-Tool: Continue.dev für Autovervollständigung und In-IDE-Chat (VS Code + JetBrains), Cline für Mehrfachdatei-Agenten und Befehlsausführung, Aider für git-native Terminal-Workflows und SSH-Umgebungen.',
        columns: ['Ihre Situation', 'Wählen Sie'],
        rows: [
          { 'Ihre Situation': 'Ich arbeite in VS Code oder einer JetBrains-IDE und möchte Copilot-Style-Autocomplete', 'Wählen Sie': 'Continue.dev' },
          { 'Ihre Situation': 'Ich möchte einen Chat-Sidebar, der meine Codebasis ohne manuelle Datei-Uploads erreichen kann', 'Wählen Sie': 'Continue.dev' },
          { 'Ihre Situation': 'Ich möchte einen Agent, der ein Refactoring dateienübergreifend plant und vor jedem Schritt fragt', 'Wählen Sie': 'Cline' },
          { 'Ihre Situation': 'Ich möchte, dass das Modell Befehle ausführen und Terminal-Ausgabe als Teil seiner Schleife lesen kann', 'Wählen Sie': 'Cline' },
          { 'Ihre Situation': 'Ich überprüfe Changes via `git diff` und möchte jeden Edit automatisch committed', 'Wählen Sie': 'Aider' },
          { 'Ihre Situation': 'Ich arbeite über SSH oder in einer Terminal-First-Umgebung', 'Wählen Sie': 'Aider' },
          { 'Ihre Situation': 'Ich möchte alle drei Workflows gelegentlich — wählen Sie den einfachsten zuerst', 'Wählen Sie': 'Starten Sie mit Continue.dev; fügen Sie Aider hinzu, wenn Sie Git-native Diffs brauchen' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev: Die Autocomplete-First-Wahl',
        content:
          '**Continue.dev ist das nächste Open-Source-Analogon zu GitHub Copilot für lokale Modelle.** Seine primäre Oberfläche ist der Editor: Tab-Completion beim Tippen plus ein Chat-Sidebar, der Ihre Codebasis kennt.',
        items: [
          '**Install-Weg:** VS Code Marketplace und JetBrains Marketplace. Konfiguration befindet sich in `~/.continue/config.json` (oder `config.yaml`); Modelldefinitionen, Autocomplete-Einstellungen und `@`-Context-Provider befinden sich alle dort.',
          '**Workflow-Primitive:** Autocomplete via FIM (Fill-in-the-Middle) plus einen In-IDE-Chat-Sidebar. Das Chat-Panel kann Edits direkt auf offene Dateien anwenden; ein Agent-Modus fügt Tool-Call-Schleifen für Multi-Step-Aufgaben hinzu.',
          '**Lokale Modell-Einrichtung:** Natives Ollama-Unterstützung ist ein Konfigurationsblock. llama.cpp, LM Studio und jeder OpenAI-kompatible Endpoint funktionieren auch. Das Standardmuster ist, separate Modelle für Autocomplete (klein, schnell — Qwen2,5-Coder 1,5B-Klasse) und Chat (größer — Qwen3-Coder 30B, DeepSeek-V3) zu verwenden.',
          '**Codebasis-Kontext:** Lokaler Index (TF-IDF plus Embeddings) sitzt in Ihrem Projekt-Ordner. `@codebase`, `@file`, `@folder`, `@docs`, `@terminal` und benutzerdefinierte Provider erreichen den Index aus dem Chat-Panel.',
          '**Edit-Modell:** Im Chat schlägt das Modell einen Code-Block vor; Klick auf "Apply" unterscheidet ihn gegen die offene Datei und Sie akzeptieren oder lehnen die Change ab. Inline-Edits via Cmd/Ctrl+I schreiben eine Auswahl an Ort und Stelle um. Beide Flows zeigen eine Diff-Vorschau vor jedem Schreiben.',
          '**Wo es glänzt:** Tastatur-gesteuerte Bearbeitung in einer IDE, die Sie bereits verwenden, geringer kognitiver Overhead pro Edit, schnelle Feedback-Schleife. Das Tool, das Sie vergessen, installiert zu haben.',
          '**Wo es zu kurz kommt:** Multi-File-Refactorings erfordern, dass Sie den Chat pro Datei steuern. Lang laufende autonome Aufgaben sind nicht sein natives Idiom — Agent-Modus verbessert sich, ist aber nicht der Gravitationszentrum des Projekts.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Statusaenderung, August 2026: Continue.dev wird nicht mehr aktiv entwickelt. Cursor hat das Continue-Team am 18. Juni 2026 uebernommen; die letzte Version war v2.0.0 vom 19. Juni 2026, und das Repository continuedev/continue ist jetzt schreibgeschuetzt. Die Erweiterung laesst sich weiterhin installieren und laeuft mit einem lokalen Modell, und die Apache-2.0-Lizenz haelt sie verfuegbar - es wird aber keine Updates mehr geben, und Aenderungen an Provider-APIs werden sie irgendwann unbrauchbar machen. Behandeln Sie das Tool als funktionsfaehig mit festem Enddatum und waehlen Sie Cline oder Aider fuer alles, worauf Sie sich ueber Jahre stuetzen wollen.',
          },
          {
            type: 'tip',
            text: 'Führen Sie zwei Modelle in Ihrer Continue.dev-Konfiguration aus: ein kleines Autocomplete-Modell (Qwen2,5-Coder 1,5B bei Q4_K_M braucht ~1,5 GB VRAM) und ein größeres Chat-Modell (Qwen3-Coder 30B Q4_K_M, ~17 GB). Die Aufteilung hält Autocomplete-Latenz unter 200 ms, während das Chat-Panel für nicht triviale Fragen nützlich bleibt.',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline: Die Autonomous-Agent-Wahl',
        content:
          '**Cline behandelt Coding als eine Agent-Aufgabe, nicht als eine Serie von Edits.** Sie geben ihm ein Ziel; es plant, liest Dateien, bearbeitet sie, führt Befehle aus und bittet Sie, jeden Schritt zu genehmigen.',
        items: [
          '**Install-Weg:** VS Code Marketplace, plus eine JetBrains-Extension (Early Access) für IntelliJ, PyCharm, WebStorm, GoLand und weitere. Konfiguration ist GUI-gesteuert in der Extension-Panel — Provider, Modell, Auto-Approve-Einstellungen, benutzerdefinierte Anweisungen.',
          '**Workflow-Primitive:** Autonome Agent-Schleife mit expliziten Plan- und Act-Modi. Plan-Modus denkt über die Aufgabe nach, ohne Dateien zu schreiben; Act-Modus führt den Plan mit Tool-Calls aus. Ein Approval-Gate erscheint zwischen Schritten, es sei denn, Sie setzen Tools auf eine Auto-Approve-Allow-Liste.',
          '**Lokale Modell-Einrichtung:** Beliebiger OpenAI-kompatible Endpoint. Ollama ist ein Klick. Für llama.cpp oder vLLM zeigen Sie Cline auf die OpenAI-kompatible Server-URL. Die Agent-Schleife ist Token-schwer — reservieren Sie ein Modell mit mindestens einem 32K-Kontext-Fenster (Qwen3-Coder 30B bei 32K, DeepSeek-V3 bei 128K).',
          '**Tool-Oberfläche:** `read_file`, `write_to_file`, `replace_in_file`, `execute_command`, `list_files`, `search_files`, `browser_action`, `ask_followup_question`, `attempt_completion`. Die Menge ist klein und gut dokumentiert; Tool-Schemata verwenden ein benutzerdefiniertes XML-Format, das das Modell sauber ausgeben muss.',
          '**Edit-Modell:** Für Dateien unter einigen hundert Zeilen schreibt Cline die ganze Datei. Für größere Dateien gibt es `replace_in_file`-Operationen mit expliziten Search- und Replace-Blöcken aus. Diffs werden in der Panel vor jedem Schreiben angezeigt.',
          '**Wo es glänzt:** Multi-File-Refactorings, "warum ist dieser Test flaky" explorative Aufgaben, "füge ein Feature hinzu, das drei Schichten berührt" Workflows. Das Stärkste der drei bei Aufgaben mit mehr als fünf File-Edits.',
          '**Wo es zu kurz kommt:** Token-Verbrauch ist hoch — vollständige Datei-Inhalte streamen bei jedem Read in das Gespräch. Lange Sessions erschöpfen 32K-Kontext-Modelle; 128K-Kontext-Modelle werden für nichttriviale Aufgaben empfohlen. Tool-Call-Zuverlässigkeit sinkt bei kleineren Modellen (7B-Klasse) deutlich — sie geben malformed XML aus und die Schleife stellt sich hin.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Clines Auto-Approve-Allow-Liste ist der Unterschied zwischen einem nützlichen Agenten und einem mühsamen. Erlauben Sie `read_file`, `list_files` und `search_files` standardmäßig; halten Sie `write_to_file`, `replace_in_file` und `execute_command` gesperrt, bis Sie dem Modell auf dieser Codebasis vertrauen. Straffen oder lockern Sie pro Projekt.',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider: Die Git-Native-Wahl',
        content:
          '**Aider ist die einzige der drei, die Ihr Repository als Quelle der Wahrheit behandelt, nicht das Gespräch.** Jeder Edit landet als Git-Commit. Undo ist `git reset`. Die Chat-Historie ist Wegwerf; das Commit-Log ist das Artefakt.',
        items: [
          '**Install-Weg:** `pip install aider-chat` oder `pipx install aider-chat`. CLI-Aufruf: `aider file1.py file2.py` (Dateien sind auf das Gespräch begrenzt). Konfiguration via `.aider.conf.yml` und Pro-Flag-Overrides.',
          '**Workflow-Primitive:** Terminal-First-konversationale Bearbeitung. Geben Sie einen Prompt ein; Aider schlägt einen Diff vor; wenn Sie akzeptieren, wird die Change committed. `/add` und `/drop` verwalten, welche Dateien im Scope sind. `/undo` macht letzten Commit rückgängig. `/diff` zeigt die jüngste Change gegen HEAD.',
          '**Lokale Modell-Einrichtung:** Beliebiges Modell erreichbar durch LiteLLM — Ollama, OpenAI-kompatible Server (llama.cpp, vLLM, LM Studio) oder die Modell-Provider direkt. `--model ollama_chat/qwen3-coder:30b` ist der typische lokale Aufruf.',
          '**Codebasis-Kontext:** Tree-Sitter-Repo-Map. Aider parst Ihr Repository nach Definitionen (Funktionen, Klassen, Methoden), fasst sie zusammen, indem Nähe zu den In-Scope-Dateien eingestuft wird, und fügt die Zusammenfassung in den System-Prompt ein. Die Map passt grob in 1K–4K Token für kleine Repos, mehr für große — `--map-tokens` deckelt das Budget.',
          '**Edit-Modell:** Zwei Strategien. "Diff"-Modus gibt Search-and-Replace-Blöcke aus, die das Modell wörtlich produzieren muss — chirurgisch, low-token, aber bricht, wenn das Modell den Search-Block paraphrasiert. "Whole"-Modus schreibt ganze Dateien neu — robust bei kleinen Dateien, teuer bei großen. Aider wählt Auto-Select pro-Modell-Defaults aus, die zu den bekannten Stärken des Modells passen.',
          '**Wo es glänzt:** Repo-Wide-Changes, von denen Sie jeden Schritt im Commit-Log möchten; Pair-Programming mit Code-Review eingebaut (jeder Commit ist eine diskrete Review-Einheit); SSH und Dev-Container-Workflows, wo IDE-Extensions nicht möglich sind.',
          '**Wo es zu kurz kommt:** Kein Autocomplete. Standardmäßig keine In-IDE-Vorschau (funktioniert prima in einem VS Code-Terminal-Pane neben Ihrem Editor, ist aber nicht integriert). Das Diff-Edit-Format ist empfindlich gegenüber Modell-Ausgabequalität — ein Modell, das den Search-Block paraphrasiert statt ihn zu reproduzieren, fehlschlag Edits und Sie sehen Wiederholungs-Versuche im Terminal.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Stellen Sie `auto-commits: true` ein (Standard) und verwenden Sie `git rebase -i`, um Aiders Commits am Ende einer Feature zu squashen. Die feinkörnigen Commits während der Arbeit sind wertvoll für `/undo`; der squashed Final-Commit ist das, was Ihr Team überprüft. Aider dokumentiert genau dieses Muster.',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: 'Edit-Modell: Wie jeder Harness Code schreibt',
        content:
          '**Das Edit-Modell ist der einzeln größte Bestimmungsfaktor, wie sich jeder Harness anfühlt.** Dasselbe Modell, dasselbe Ziel — drei sehr verschiedene Artefakte.',
        image: '/images/coding-agent-edit-model-de.svg',
        imageCaption: 'Bearbeitungsmodell-Zuverlässigkeit: Bei 7B-Modellen ist Continue.dev am tolerantesten, Aider lehnt falsche Blöcke ab, Cline stoppt bei fehlerhaftem XML; bei 30B+ Coding-Modellen (Qwen3-Coder, DeepSeek-V3) sind alle drei zuverlässig.',
        items: [
          '**Continue.dev** — für Autocomplete: FIM-Tokens um den Cursor produzieren Inline-Completions. Für Chat-gesteuerte Edits: das Modell gibt einen gefencten Code-Block zurück; "Apply" führt einen Diff gegen die offene Datei aus und präsentiert ihn zur Akzeptanz/Ablehnung. Für Inline-Edits (Cmd/Ctrl+I auf einer Auswahl): das Modell schreibt die Auswahl um und der Diff wird an Ort und Stelle angezeigt.',
          '**Cline** — jeder Edit ist ein Tool-Call. `write_to_file` für neue Dateien oder vollständige Rewrites, `replace_in_file` für chirurgische Changes mit expliziten `<<<<<<< SEARCH` / `>>>>>>> REPLACE`-Blöcken. Tool-Calls werden gegen ein Schema validiert; malformed werden ein "Tool-Fehler", den der Agent sieht und erneut versucht. Das Gespräch ist strukturierte Tool-Calls und Tool-Ergebnisse, keine freie Prosa.',
          '**Aider** — Search-and-Replace-Diff-Blöcke in einfacher Prosa gerendert, im CLI geparst. Das Modell gibt etwa einen Unified-Diff-gefencten Block aus; Aider wendet ihn an und committed. Wenn der SEARCH-Block die Datei nicht wörtlich passt, wird der Edit abgelehnt und Aider fordert das Modell auf, erneut zu versuchen.',
          '**Zuverlässigkeits-Ranking bei einem 7B-Klasse-Modell:** Continue.dev > Aider > Cline. Continues "Apply" ist tolerant — kleine Paraphrasen werden durch den Diff-Algorithmus abgeglichen. Aider lehnt outright bei mismatched Search-Blöcken ab, aber der Fehler ist laut und erholbar. Clines XML-Tool-Format ist das spröde auf kleinen Modellen — malformed Tool-Calls stellen die Schleife hin.',
          '**Zuverlässigkeits-Ranking bei einem 30B+ Tool-Calling-Modell (Qwen3-Coder 30B, DeepSeek-V3):** alle drei konvergieren — das Modell hat die Kapazität, präzise Diff-Blöcke und wohlgeformte Tool-Calls konsistent auszugeben.',
          'Für strukturierte Prompting-Techniken, die Code-Generierung unabhängig davon verbessern, welcher Harness sie umhüllt, sehen Sie [Schreiben Sie besseren Code mit KI](/de/prompt-engineering/write-better-code-with-ai).',
        ],
      },
      undo: {
        id: 'undo',
        title: 'Rückgängigmachen, Rollback und die Frage "Was hat der Agent gerade getan"',
        content:
          '**Rückgängigmachen ist die unglamouröse Funktion, die Sie nur bemerken, wenn Sie sie brauchen.** Alle drei Harnesses sind wiederherstellbar; der Unterschied liegt darin, wie viel Reibung zwischen "das war ein Fehler" und "der Fehler ist weg" sitzt.',
        items: [
          '**Continue.dev** — angewendete Edits treten dem VS Code Undo-Stack bei. Cmd/Ctrl+Z macht den letzten Apply pro Datei rückgängig. Für Multi-File-Rollback macht Ihr bestehender Git-Workflow die schwere Arbeit. Es gibt keinen Harness-Level "Rückgängigmachen dieses gesamten Gesprächs"-Befehl.',
          '**Cline** — die Agent-UI zeigt jeden Schritt als eine Karte; Pro-Edit-Revert ist ein Klick. Die Karten persistent für die Dauer der Aufgabe. Nach der Aufgabe endet, ist Rollback via Git — Cline committed nicht automatisch, so dass Sie möglicherweise einen Haufen uncommitted Changes nach einer langen Session haben.',
          '**Aider** — `/undo` macht letzten Commit rückgängig; wiederholen Sie, um weiter zu gehen. Da jeder Edit ein separater Commit ist, passt die Granularität der Gesprächs-Schritt-für-Schritt. `git reflog` erholt alles, was `/undo` nicht kann.',
          '**Die praktische Implikation:** Wenn Sie geneigt sind, einen Agenten 20 Minuten unüberwacht laufen zu lassen, gibt Ihnen Aider das überprüfbarste Artefakt danach (ein sauberes Commit-Log) und Cline gibt Ihnen die leserlichste In-Progress-Auditschleifen (Pro-Step-Karten, aber keine Commits). Continue.dev setzt voraus, dass Sie während des Ganzen an der Tastatur geblieben sind.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für Cline-Sessions führen Sie `git stash` vor dem Starten einer nichttrivialen Aufgabe aus. Wenn der Agent entgleist, räumt `git stash drop` schneller auf als Pro-Datei-Revert. Für Aider ist das bestehende Commit-Log die Sicherheit — tun Sie nichts Extras.',
          },
        ],
      },
      context: {
        id: 'context',
        title: 'Kontext-Fenster-Strategie: Wo Token hingehen',
        content:
          '**Die drei Harnesses geben Token unterschiedlich aus.** Dies ist die wichtigste Budget-Entscheidung, wenn Sie ein Modell mit einem kleineren Kontext-Fenster (32K oder darunter) und ein nichttriviales Repo haben.',
        image: '/images/coding-agent-context-strategy-de.svg',
        imageCaption: 'Kontextfenster-Strategie: Continue.dev nutzt bedarfsgesteuerten Index-Abruf (32K Minimum), Cline streamt vollständige Dateien (128K für Mehrfachdatei-Aufgaben empfohlen), Aider nutzt Tree-Sitter-Repo-Map plus /add (32K Minimum).',
        items: [
          '**Continue.dev** — TF-IDF plus Embedding-Index über das Projekt. Retrieval ist On-Demand: nur Chunks, die für die aktuelle Chat-Nachricht relevant sind, landen im Prompt. `@codebase` triggert eine semantische Suche; `@file path/to/x.ts` injiziert die Datei wörtlich. Token-Nutzung skaliert mit dem, was Sie pinnen, nicht mit der Größe des Repos.',
          '**Cline** — vollständige Datei-Inhalte werden bei jedem Read in das Gespräch gestreamt. Eine 500-Zeilen-Datei verbraucht ~3K–5K Token; eine Agent-Aufgabe, die 8 Dateien berührt, brennt 25K–40K Token durch, bevor überhaupt Reasoning stattfindet. Empfohlen Minimum: 32K Kontext-Fenster; 128K ist komfortabel.',
          '**Aider** — Tree-Sitter-Repo-Map (Standard ~2K Token, konfigurierbar via `--map-tokens`) plus die Inhalte von Dateien, die explizit `/add`-et werden. Die Map ist eine Definition-Only-Zusammenfassung, keine vollständige Code, so skaliert es viel besser mit Repo-Größe als Streaming-Dateien. `/drop` Dateien, wenn sie nicht mehr im Scope sind.',
          '**Praktische Implikation für ein 32K-Kontext-Modell:** Continue.dev und Aider bleiben auf den meisten Repos komfortabel; Cline beginnt, Kontext-Druck auf Aufgaben zu treffen, die mehr als 5–6 Dateien berühren, es sei denn, Sie wechseln zu einem 128K-Kontext-Modell.',
          '**Praktische Implikation für ein 128K-Kontext-Modell:** alle drei sind komfortabel. Clines höherer Verbrauch hört auf zu wichtig; der entscheidende Faktor kehrt zur Workflow-Primitive zurück.',
          'Für eine tiefere Erklärung von Kontext-Fenstern und warum Modelle mittleren Kontext Informationen verlieren, sehen Sie [Kontext-Fenster erklärt: Warum KI vergisst](/de/prompt-engineering/context-windows-explained-why-ai-forgets).',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'Tool-Call-Zuverlässigkeit ist eine Modell-Eigenschaft',
        content:
          '**Tool-Call-Fehler werden normalerweise dem Harness zugeschrieben.** In der Praxis gibt das Modell einen malformed-Call aus, der Harness validiert streng, und die Schleife stellt sich hin. Dasselbe Modell in einem anderen Harness produziert denselben Fehlermodus.',
        items: [
          '**Modelle, die diese Harnesses zuverlässig Tool-Call (Mai 2026):** Qwen3-Coder 30B (Best-in-Class auf Clines XML-Format), DeepSeek-V3 (großer Kontext, stark bei Multi-Step-Plänen), Llama 3.3 70B (langsam aber zuverlässig), Codestral 22B (schnell, kleinerer Plan-Horizont).',
          '**Modelle, die Schwierigkeiten haben:** alles unter 7B, die meisten Allzweck-Modelle unter 13B ohne Coding-Fine-Tunes und Quantisierungen strenger als Q4_K_M am unteren Ende. Symptome: malformed XML in Cline, paraphrasierte SEARCH-Blöcke in Aider, gefenceter Code, der nicht zur offenen Datei passt in Continue.dev.',
          '**Die Lösung ist selten "wechseln Sie Harness".** Es ist "wechseln Sie Modell" oder "erhöhen Sie Quantisierung". Ein Qwen3-Coder 30B bei Q4_K_M Tool-Calls zuverlässig über alle drei Harnesses. Ein Llama 3.2 3B bei Q4 fehlschlag in allen drei.',
          '**Continues Agent-Modus** verwendet Standard OpenAI Tool-Calling JSON. Die meisten Coding-Tuned-Modelle handhaben das gut.',
          '**Clines XML-Format** ist das anspruchsvollste — das Modell muss exakte XML-Struktur produzieren. Coding-Tuned-Modelle, die auf vielfältigen Formaten trainiert wurden (Qwen3-Coder, DeepSeek Coder) handhaben das; Allzweck-Modelle oft nicht.',
          '**Aider hat keine Tool-Calls per se** — es parst Search-and-Replace-Blöcke aus Prosa. Die "Zuverlässigkeits"-Frage wird "reproduziert das Modell SEARCH-Blöcke wörtlich", was die meisten Coding-Tuned 22B+ Modelle gut machen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Wenn ein neues lokales Modell evaluiert wird, testen Sie es in dem Harness, den Sie tatsächlich verwenden, nicht in einem generischen Tool-Call-Benchmark. Das relevante Signal ist, ob Ihr täglicher Workflow stall stellt. Ein Modell, das 85 % auf einem öffentlichen Tool-Call-Benchmark scort, kann immernoch die Hälfte Ihrer Cline-Aufgaben fehlschlagen, wenn es Clines spezifisches XML nicht zuverlässig ausgibt.',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'IDE-Integration und Editor-Reichweite',
        content:
          '**Editor-Reichweite ist, wo sich die drei Harnesses am sichtbarsten unterscheiden.** Dies ist die Dimension, die die meisten Leser tatsächlich interessiert; sie ist auch am einfachsten in 10 Minuten zu testen.',
        items: [
          '**Continue.dev** — VS Code Marketplace und JetBrains Marketplace. Der JetBrains-Build ist real (IntelliJ, PyCharm, GoLand, WebStorm, usw.) und hat Feature-Parität mit dem VS Code-Build für Autocomplete und Chat. Cursor-Nutzer können die VS Code-Extension installieren; das Verhalten passt VS Code.',
          '**Cline** — VS Code Marketplace, plus eine JetBrains-Extension (Early Access für IntelliJ, PyCharm, WebStorm, GoLand, Android Studio) und eine identische Extension-Oberfläche in Cursor und Windsurf (beide VS-Code-Forks, keiner davon offiziell getestet). Der JetBrains-Build ist neuer als der VS Code-Build und entsprechend weniger erprobt.',
          '**Aider** — Terminal-First; integriert mit jedem Editor, indem er daneben sitzt. VS Code: öffnen Sie das integrierte Terminal, führen Sie Aider aus, bearbeiten Sie in der Editor-Pane, während Aider committed. JetBrains: gleiches Muster im JetBrains-Terminal. Vim/Neovim: gepaart mit `:e!` zum Neuladen nach Aider-Commits, ist das ein produktiver Flow. Cursor: identisch mit VS Code.',
          '**Praktische Implikation für JetBrains-Nutzer:** Continue.dev und Aider sind die ausgereiftesten Optionen; Clines JetBrains-Extension funktioniert inzwischen auch, ist aber Early Access — mit mehr Kanten als die VS-Code-Extension.',
          '**Praktische Implikation für Vim/Neovim-Nutzer:** Aider ist der natürliche Fit. Continue.dev hat Community-Neovim-Integrationen unterschiedlicher Reife; die offizielle Oberfläche ist VS Code und JetBrains.',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'Workflow-Anpassung nach Anwendungsfall',
        content:
          '**Der nützlichste Rahmen ist "welche Art von Tag Sie haben".** Passen Sie Harness zu Tag, nicht umgekehrt.',
        image: '/images/coding-agent-workflow-fit-de.svg',
        imageCaption: 'Workflow-Eignung: Continue.dev für Autovervollständigung und In-IDE-Fragen; Cline für Mehrfachdatei-Refactoring und exploratives Debugging mit Befehlszugriff; Aider für git-native Änderungen, SSH und Vim/Neovim.',
        columns: ['Anwendungsfall', 'Bester Fit', 'Warum'],
        rows: [
          {
            'Anwendungsfall': 'Eine Funktion zu einer bestehenden Datei mit Autocomplete hinzufügen',
            'Bester Fit': 'Continue.dev',
            'Warum': 'FIM-Autocomplete ist das natürliche Primitive; kein Chat nötig',
          },
          {
            'Anwendungsfall': 'Fragen "was macht diese Funktion" ohne den Editor zu verlassen',
            'Bester Fit': 'Continue.dev',
            'Warum': 'In-IDE-Chat mit `@file` ist der reibungsloseste Weg',
          },
          {
            'Anwendungsfall': 'Ein Feature über 5+ Dateien refaktorieren',
            'Bester Fit': 'Cline',
            'Warum': 'Native Multi-File-Edits mit Pro-Step-Approval',
          },
          {
            'Anwendungsfall': '"Warum ist dieser Test flaky" explorative Bug-Hunt',
            'Bester Fit': 'Cline',
            'Warum': 'Agent-Schleife führt Befehle aus, liest Logs, iteriert',
          },
          {
            'Anwendungsfall': 'Repo-Wide-Umbenennung oder API-Migration mit überprüfbaren Commits',
            'Bester Fit': 'Aider',
            'Warum': 'Jeder Edit wird ein Commit; trivial zu überprüfen und rückgängig zu machen',
          },
          {
            'Anwendungsfall': 'SSH auf einen Server, arbeiten ohne IDE',
            'Bester Fit': 'Aider',
            'Warum': 'Terminal-Only nach Design',
          },
          {
            'Anwendungsfall': 'Vim oder Neovim Daily Driver',
            'Bester Fit': 'Aider',
            'Warum': 'Paart natürlich mit Terminal-gesteuerte Bearbeitung',
          },
          {
            'Anwendungsfall': 'JetBrains IDE (IntelliJ, GoLand, PyCharm) Nutzer',
            'Bester Fit': 'Continue.dev oder Aider',
            'Warum': 'Am ausgereiftesten; Clines JetBrains-Plugin ist Early Access',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Entscheidungsbaum: Welcher sollte Sie wählen',
        content:
          '**Fünf Fragen, in Reihenfolge, bringen die meisten Leser zur richtigen Wahl.**',
        items: [
          '**1. Befinden Sie sich in JetBrains, Vim oder arbeiten Sie über SSH?** → Wenn ja: Für JetBrains sind Continue.dev und Aider die ausgereiften Optionen (Cline hat ebenfalls eine JetBrains-Extension, aber Early Access). Für Vim/SSH: Aider. Gehen Sie zu Q4. Wenn nein, fahren Sie fort.',
          '**2. Möchten Sie einen autonomen Agenten, der mehrere Dateien in einer Aufgabe bearbeitet?** → Ja: Cline. Nein: fahren Sie fort.',
          '**3. Möchten Sie Autocomplete plus ein In-IDE-Chat-Panel?** → Ja: Continue.dev. Nein: fahren Sie fort.',
          '**4. Überprüfen Sie Changes via `git diff` und möchten jeden Edit automatisch committed?** → Ja: Aider. Nein: Continue.dev (Standard).',
          '**5. Immer noch unsicher?** → Starten Sie mit Continue.dev. Das ist die Installation mit den geringsten Reibungsverlusten, funktioniert in dem Editor, den Sie wahrscheinlich bereits verwenden, und das Hinzufügen von Aider später für Terminal-gesteuerte Arbeit ist unkompliziert. Cline ist am meisten störend, um zu einem Workflow hinzuzufügen; adoptieren Sie es nur, wenn Sie wissen, dass Sie die Agent-Schleife möchten.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Auswahl eines lokalen Coding Harness',
        items: [
          '**Fehler 1: Den Harness vor dem Modell zu wählen.** Ein 30B Coding-Tuned-Modell in jedem der drei Harnesses übertrifft ein 7B Allzweck-Modell im "besten" Harness. Wählen Sie das Modell zuerst; der Harness ist die zweite Entscheidung.',
          '**Fehler 2: Ein einzelnes Modell für Autocomplete und Chat in Continue.dev zu verwenden.** Autocomplete braucht Sub-200ms Latenz; Chat toleriert Sekunden. Führen Sie ein kleines Autocomplete-Modell und ein größeres Chat-Modell in der gleichen Konfiguration aus.',
          '**Fehler 3: Clines Auto-Approve vollständig offen zu lassen.** Eine Modell-Schleife mit `execute_command` auto-approved kann realen Schaden anrichten. Halten Sie destruktive Tools gesperrt, bis Sie dem Modell auf dieser Codebasis vertrauen.',
          '**Fehler 4: Aider auf einem Modell zu verwenden, das Code paraphrasiert.** Wenn das Modell SEARCH-Blöcke nicht wörtlich reproduzieren kann, fehlschlag jeder Edit. Verwenden Sie ein Coding-Tuned 22B+ Modell (Qwen3-Coder, DeepSeek Coder, Codestral) für zuverlässige Diff-Edits.',
          '**Fehler 5: Harness zu wechseln, um ein Modell-Problem zu beheben.** Wenn Tool-Calls in Cline fehlschlag, werden sie wahrscheinlich auch in Continues Agent-Modus aus demselben Grund fehlschlag. Diagnostizieren Sie das Modell zuerst.',
          '**Fehler 6: Cline gegen ein 32K-Kontext-Modell bei Multi-File-Aufgaben auszuführen.** Token-Verbrauch brennt durch das Budget mitten in der Aufgabe. Verwenden Sie ein 128K-Kontext-Modell für nichttriviale Cline-Arbeit.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Continue.dev Dokumentation](https://docs.continue.dev/) — Offizielle Einrichtungs-Anleitung, Modell-Konfiguration, `@`-Context-Provider und Agent-Modus-Referenz.',
          '[Cline GitHub Repository](https://github.com/cline/cline) — Quellcode, Tool-Schemata, Plan/Act-Modus-Verhalten und Extension-Architektur.',
          '[Aider Dokumentation](https://aider.chat/) — Offizielle CLI-Referenz, Edit-Format-Dokumentation, Repo-Map-Mechaniken und Pro-Modell-Defaults.',
          '[Ollama Modell-Bibliothek](https://ollama.com/library) — Verfügbare lokale Modelle und Quantisierungs-Ebenen, die für jeden Harness referenziert werden.',
          '[Qwen3-Coder Modell-Karte](https://huggingface.co/Qwen/Qwen3-Coder-30B) — Architektur, unterstützte Kontext-Längen und Tool-Call-Trainings-Daten für das empfohlene Coding-Modell.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welcher ist am besten für VS Code-Nutzer?',
            a: 'Jeder der drei funktioniert in VS Code, aber Continue.dev und Cline sind die natürlichen Fits. Continue.dev für Autocomplete-First und In-IDE-Chat; Cline für autonome Agent-Aufgaben. Aider funktioniert perfekt aus dem VS Code integrierten Terminal, aber integriert sich nicht mit der Editor-Oberfläche selbst — seine UI ist das Terminal.',
          },
          {
            q: 'Unterstützt Cline die Cursor IDE?',
            a: 'Cursor ist ein VS Code-Fork und akzeptiert VS Code-Extensions. Cline installiert und läuft in Cursor; die Extension-Oberfläche ist identisch. Das Cline-Team zielt offiziell nicht auf Cursor ab, so dass Edge-Cases (spezifische Cursor-APIs, zukünftige Cursor-Änderungen) nicht garantiert sind, aber in der Praxis melden Nutzer keine Probleme.',
          },
          {
            q: 'Kann Aider ohne Git funktionieren?',
            a: 'Ja, aber Sie verlieren das Workflow-Primitive, das es definiert. Aider läuft in nicht-Git-Verzeichnissen mit `--no-git`; Edits wenden immer noch an, aber es gibt keine Commits, so dass `/undo` deaktiviert ist und Rollback auf die Modell-Diff-Historie innerhalb der Session fällt. Für nichttriviale Arbeit initialisieren Sie ein Git-Repo — auch ein ignoriertes — bevor Sie anfangen.',
          },
          {
            q: 'Welcher hat das beste Multi-File-Refactoring?',
            a: 'Cline für autonome Multi-File-Arbeit — er plant über Dateien hinweg, liest sie nach Bedarf und bearbeitet mit Pro-Step-Approval. Aider für überprüfbare Multi-File-Arbeit, bei der Sie die Dateien explizit benennen und jeden Edit committed möchten. Continue.dev erfordert manuelle Steuerung pro Datei; es ist das schwächste der drei bei Multi-File-Refactorings.',
          },
          {
            q: 'Unterstützen diese Out-of-the-Box lokales Ollama?',
            a: 'Ja. Continue.dev hat einen nativen Ollama-Provider mit einer Konfigurationsblock. Cline listet Ollama im Provider-Dropdown auf. Aider unterstützt Ollama durch LiteLLM mit `--model ollama_chat/<model-name>`. Ollama ist das Backend mit den geringsten Reibungsverlusten für alle drei.',
          },
          {
            q: 'Welcher funktioniert am besten mit Qwen3-Coder?',
            a: 'Qwen3-Coder 30B ist zuverlässig über alle drei Harnesses im Mai 2026 — es handhaben Clines XML-Tool-Format, Aiders Search-and-Replace-Blöcke und Continues Autocomplete + Chat-Workflows ohne messbarer Verschlechterung. Kleinere Qwen3-Coder-Varianten (7B-Klasse) Tool-Call weniger zuverlässig und machen besser in Continues Autocomplete-Only-Modus als in Clines Agent-Schleife.',
          },
          {
            q: 'Kann ich diese mit Cursors lokalem Modus verwenden?',
            a: 'Cursors eingebaute Features (Tab-Autocomplete, Cmd+K) verwenden Cursors eigenes Modell-Routing, nicht diese Harnesses. Um einen lokalen LLM in Cursor zu verwenden, installieren Sie Continue.dev oder Cline als VS Code-Extensions in Cursor — sie bringen ihre eigene Provider-Konfiguration unabhängig von Cursors mit. Aider läuft in Cursors integriertem Terminal genauso wie in VS Codes.',
          },
          {
            q: 'Welcher ist am stärksten für lange Sessions?',
            a: 'Aider, weil es keinen In-Process-State zu corrumpieren hat — jeder Edit ist ein Commit, und ein Session-Crash verliert nur das Gespräch, nicht die Arbeit. Continue.dev ist über lange IDE-Sessions stabil. Clines lange Sessions können Kontext-Fenster-Druck auf kleineren Modellen treffen; das Neustarten von Aufgaben zwischen großen Refactorings vermeidet das Problem.',
          },
          {
            q: 'Unterstützen diese benutzerdefinierte System-Prompts?',
            a: 'Alle drei. Continue.dev: pro-Modell `systemMessage` in `config.json`. Cline: "Custom Instructions"-Feld in den Extension-Einstellungen. Aider: `--system-prompt`-Flag oder Pro-Modell-Defaults in `.aider.conf.yml`. Benutzerdefinierte Prompts sind besonders nützlich für Cline (Steuerung des Plan-Modus-Verhaltens) und Aider (Durchsetzung eines Coding-Stils über Commits).',
          },
          {
            q: 'Müssen DevOps oder Platform-Engineering-Teams DSGVO-Anforderungen für lokale Coding Agents beachten?',
            a: 'Potenziell ja — vor allem wenn Code oder Logs, die sich auf lokale LLMs beziehen, personenbezogene Daten von EU-Nutzern enthalten könnten. Läuft ein Harness über einen Cloud-Modell-Anbieter statt rein lokal gegen Ollama oder llama.cpp, kann DSGVO Artikel 28 einen Data-Processing-Agreement (DPA) mit diesem Anbieter verlangen. Rein lokale Inferenz mit Ollama oder llama.cpp verarbeitet selbst keine personenbezogenen Daten, aber die Logs und Code-Verzeichnisse, die sie indizieren, können sensible Informationen enthalten. Für deutsche Organisationen empfiehlt sich dabei zusätzlich eine Ausrichtung am BSI-Grundschutz. Das ist keine Rechtsberatung — konsultieren Sie Ihr Datenschutzteam, bevor Sie einen Harness in einer Produktionsumgebung in einer regulierten Branche einsetzen.',
          },
          {
            q: 'Welcher Coding Agent ist am beste für Mittelstand (kleine bis mittlere Unternehmen) geeignet?',
            a: 'Aider bietet das beste Kosten-Nutzen-Verhältnis für den Mittelstand: keine IDE-Lizenzabhängigkeit, direkt Terminal-basiert (passt zu bestehenden Entwickler-Umgebungen), minimale Hardwarevorraussetzungen (läuft mit einem 32K-Kontext-Modell), und das gesamte Audit-Trail ist im Git-Log (unterstützt einfacher Compliance und Code-Review). Continue.dev ist zweite Wahl für Teams, die stark in VS Code/JetBrains investiert haben. Cline wird teuer mit der Token-Nutzung und erfordert größere Hardwares, passt aber zu Agile-Heavy-Refactor-Workflows. Mittlere Unternehmen sparen Kosten durch On-Premise-Deployment mit lokalen Modellen — die Harness-Wahl sollte nach Bestehender Infrastruktur und Developer-Workflows erfolgen, nicht nach Hypе.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Ressourcen',
        items: [
          '[GitHub Copilot durch einen lokalen LLM ersetzen](/de/power-local-llm/replace-github-copilot-with-local-llm) — breiterer Ersatz-Kontext, einschließlich Kosten und Privacy-Mathematik.',
          '[Best Local Coding Models in 2026](/de/power-local-llm/best-local-coding-models-2026) — die Modell-Seite der Gleichung: Qwen3-Coder vs DeepSeek vs Codestral auf realen Benchmarks.',
          '[Local AI Agents With MCP in 2026](/de/power-local-llm/local-ai-agents-with-mcp) — für Nutzer, die erweiterte Tool-Calling jenseits der obigen Harnesses möchten.',
          '[Best Local Models for Tool Calling in 2026](/de/power-local-llm/best-local-models-tool-calling-2026) — angrenzende technische Tiefe auf Tool-Call-Zuverlässigkeit.',
          '[llama.cpp vs Ollama vs vLLM](/de/local-llms/llamacpp-vs-ollama-vs-vllm) — die Inference-Engine-Schicht unter allen drei Harnesses.',
          '[Power Local LLM Hub](/power-local-llm) — vollständige Anleitung-Bibliothek.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-fr.webp',
    title: 'Continue.dev vs Cline vs Aider : Meilleur agent de codage local 2026',
    seoTitle: 'Continue.dev vs Cline vs Aider : IA code local 2026',
    intro: "**Cline est un agent VS Code autonome qui planifie, édite et exécute des commandes sur plusieurs fichiers avec des portes d'approbation explicites — idéal pour les refactorisations multi-fichiers et les chasses aux bogues exploratoires. Aider est un outil CLI natif Git basé sur le terminal qui transforme chaque édition en un commit avec des diffs de recherche et remplacement chirurgicaux — idéal pour le travail à l'échelle du référentiel et les relecteurs qui veulent que chaque modification se reflète dans `git log`. Choisissez selon la primitive de flux de travail (autocomplétion vs boucle d'agent vs diff Git), pas selon l'outil qui semble le plus puissant.** Continue.dev, Cline et Aider sont les trois outils de codage open-source sérieux qui s'intègrent correctement avec un LLM local en 2026. Ils ne sont pas interchangeables : chacun est construit autour d'une primitive de flux de travail différente — autocomplétion, boucle d'agent autonome ou diff natif Git. Choisissez d'abord selon le flux de travail, le modèle en second lieu, et vous évitez 90 % des problèmes d'intégration. Mise à jour : le 16 décembre 2026, Cline a annoncé qu'il [rejoint Replit](https://cline.bot/announcement). Les nouvelles inscriptions sont fermées, les crédits Cline et ClinePass existants restent utilisables jusqu'au 15 janvier 2027, et l'extension reste open source sous Apache 2.0.",
    metaDescription:
      "Continue.dev, Cline et Aider comparés comme agents de codage locaux 2026 : autocomplétion, agent autonome ou diff natif Git — choisis par flux de travail.",
    twitterDescription:
      'Trois outils de codage locaux, trois primitives de flux de travail différentes. Continue.dev pour l\'autocomplétion, Cline pour les agents autonomes, Aider pour les diffs natifs Git. Verdict par flux de travail à l\'intérieur.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Développeurs exécutant un LLM de codage local (Qwen3-Coder, DeepSeek Coder, Codestral, Llama 3.3) qui ont besoin de choisir un outil qui s\'adapte à leur éditeur existant et à leur flux de travail de projet.',
    readTime: '14 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'agent de codage local',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      'meilleur agent de codage local 2026',
      'harness de codage llm local',
      'aider llm local',
      'continue.dev llm local',
    ],
    leadAnswerBlock:
      "**Continue.dev, Cline et Aider résolvent des problèmes différents avec le même modèle local. Continue.dev est construit autour de l'autocomplétion et d'un panneau de chat intégré à l'IDE — idéal pour les flux de travail d'édition pendant la saisie dans VS Code ou JetBrains.**",
    quickAnswerTop: {
      fr: {
        question: 'Quel agent de codage local est le meilleur en 2026 : Continue.dev, Cline ou Aider ?',
        answer:
          'Choisissez Continue.dev si vous passez la plupart de votre journée dans VS Code ou JetBrains et que vous voulez l\'autocomplétion plus un panneau de chat qui peut accéder à votre base de code. Choisissez Cline si vous voulez un agent autonome qui planifie, édite plusieurs fichiers et exécute des commandes avec des portes d\'approbation entre les étapes — plus fort pour les refactorisations et les chasses aux bogues exploratoires. Choisissez Aider si vous travaillez dans le terminal et que vous voulez que chaque édition soit commitée en tant que commit git séparé et vérifiable. Les trois fonctionnent entièrement hors ligne contre n\'importe quel endpoint LLM local (Ollama, llama.cpp, LM Studio, vLLM). Le bon choix est une décision de flux de travail, pas un classement de qualité. **Continue.dev est abandonne :** derniere version v2.0.0, juin 2026 - fonctionne encore, mais n\'est plus mis a jour.',
        bullets: [
          'Continue.dev — autocomplétion + chat intégré à l\'IDE. Idéal pour les utilisateurs VS Code et JetBrains qui veulent des éditions progressives sans quitter l\'éditeur.',
          'Cline — agent autonome avec modes Plan/Act, appels d\'outils et approbation par étape. Idéal pour les refactorisations multi-fichiers et les chasses aux bogues.',
          'Aider — CLI terminal avec commits natifs Git et diffs de recherche-remplacement. Idéal pour le travail vérifiable et réversible à l\'échelle du référentiel.',
          'Les trois fonctionnent avec n\'importe quel endpoint compatible OpenAI local — Ollama est le chemin le plus facile, llama.cpp et vLLM sont pris en charge via les configurations de fournisseur.',
          "L'adaptation au flux de travail surpasse la capacité brute. Forcer un développeur basé sur le terminal dans Cline (ou un développeur uniquement VS Code dans Aider) coûte plus de temps que l'outil ne peut en économiser.",
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Tableau comparatif', anchor: '#comparison-table' },
      { label: 'Lequel choisir ?', anchor: '#which-one' },
      { label: 'Continue.dev : Analyse approfondie', anchor: '#continue-dev' },
      { label: 'Cline : Analyse approfondie', anchor: '#cline' },
      { label: 'Aider : Analyse approfondie', anchor: '#aider' },
      { label: "Modèle d'édition : Comment chaque agent écrit du code", anchor: '#edit-model' },
      { label: 'Annuler et revenir en arrière', anchor: '#undo' },
      { label: 'Stratégie de fenêtre de contexte', anchor: '#context' },
      { label: "Fiabilité des appels d'outils", anchor: '#tool-calls' },
      { label: 'Intégration IDE', anchor: '#ide-integration' },
      { label: 'Adaptation aux flux de travail par cas d\'usage', anchor: '#workflow-fit' },
      { label: 'Arbre de décision', anchor: '#decision-tree' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: 'La présentation ci-dessous couvre : comment Continue.dev, Cline et Aider diffèrent en tant que harnais de codage locaux (autocomplétion vs agent autonome vs diffs natifs git), un tableau comparatif des fonctionnalités, la fiabilité du modèle d\'édition selon le harnais et la taille du modèle, la stratégie de fenêtre de contexte (32K vs 128K), l\'intégration IDE (VS Code, JetBrains, Vim/SSH) et 6 erreurs courantes lors du choix d\'un harnais. Téléchargez le PDF comme carte de référence pour agents de codage locaux.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "**Continue.dev** est basé sur l'autocomplétion : une extension VS Code et JetBrains avec des complétions FIM (Fill-in-the-Middle), un panneau de chat intégré à l'IDE et des fournisseurs de contexte `@` (base de code, fichier, docs, terminal). L'analogue open-source le plus proche de Copilot pour les modèles locaux.",
          "**Cline** est basé sur l'agent : une extension VS Code avec des modes Plan et Act explicites, une boucle d'appels d'outils (read_file, write_to_file, execute_command, browser_action) et une porte d'approbation à chaque étape. Conçu pour fonctionner de manière autonome sur plusieurs fichiers pendant que vous supervisez.",
          "**Aider** est basé sur Git : un CLI terminal qui maintient une carte de dépôt Tree-Sitter, édite les fichiers via des blocs de diff de recherche-remplacement et commite chaque modification. L'annulation est `git reset` — le flux de travail le plus vérifiable des trois.",
          'Les trois parlent les endpoints compatibles OpenAI. **Ollama** est le backend local le plus fluide ; **llama.cpp** et **vLLM** fonctionnent via les paramètres du fournisseur ou les proxies comme LiteLLM.',
          "**La fiabilité des appels d'outils** dépend du modèle, pas de l'outil. Qwen3-Coder 30B et DeepSeek-V3 sont les appelants d'outils les plus fiables en mai 2026 ; les modèles plus petits (classe 7B) émettent régulièrement des appels d'outils malformés, indépendamment de l'outil qui les enveloppe.",
          '**La stratégie de fenêtre de contexte** diffère considérablement : Continue.dev s\'appuie sur l\'index de base de code intégré et le contexte `@`-épinglé, Cline diffuse le contenu complet du fichier dans la conversation (utilisation de jetons élevée), Aider utilise une carte de dépôt Tree-Sitter plus `/add` et `/drop` explicites pour garder l\'ensemble de travail petit. **Abandonne :** derniere version v2.0.0, juin 2026 - fonctionne encore, mais n\'est plus mis a jour.',
          'Pour un développeur seul, **l\'adaptation au flux de travail** domine les résultats bien plus que tout benchmark. L\'outil que vous laissez réellement ouvert est celui que vous devriez choisir.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Continue.dev** — autocomplétion + chat, VS Code et JetBrains, installation la moins laborieuse des trois. **Abandonne :** derniere version v2.0.0, juin 2026 - fonctionne encore, mais n\'est plus mis a jour.',
          '**Cline** — agent autonome avec portes d\'approbation, uniquement VS Code, capacité la plus élevée et utilisation de jetons la plus élevée.',
          '**Aider** — CLI terminal, commits natifs Git, chaque édition est vérifiable et réversible via Git.',
          'Les trois s\'exécutent contre le même backend local — **Ollama** est le chemin le plus fluide ; **llama.cpp** et **vLLM** fonctionnent également via la configuration compatible OpenAI.',
          "**La fiabilité des appels d'outils est une propriété du modèle, pas de l'outil.** Qwen3-Coder 30B et DeepSeek-V3 sont fiables dans les trois ; les modèles de classe 7B échouent dans les trois.",
          '**Budget de contexte :** Continue.dev et Aider restent confortables sur un modèle de contexte 32K ; Cline a besoin de **128K** pour les tâches multi-fichiers non triviales.',
          '**Choisissez par éditeur :** JetBrains → Continue.dev ou Aider. Vim/Neovim ou SSH → Aider. VS Code avec des jours lourds en autocomplétion → Continue.dev. VS Code avec refactorisations multi-fichiers → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comment Continue.dev, Cline et Aider se comparent en 2026',
        content:
          "Les trois outils sont open-source, gratuits à exécuter et fonctionnent avec n'importe quel endpoint LLM local. Les différences structurelles ci-dessous décident lequel s'adapte à votre flux de travail.",
        image: '/images/coding-agent-comparison-fr.svg',
        imageCaption: "Continue.dev vs Cline vs Aider : Continue.dev pour l'autocomplétion dans VS Code/JetBrains (contexte 32K), Cline pour les agents multi-fichiers autonomes dans VS Code (128K recommandé), Aider pour les commits git-natifs en terminal (contexte 32K).",
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: "Continue.dev est l'autocomplétion de style Copilot, Cline est un agent autonome qui édite entre les fichiers, Aider est un outil terminal qui commite chaque édition dans Git — choisissez selon le flux de travail, pas selon le benchmark.",
          },
          {
            type: 'plain-terms',
            text: "Trois outils gratuits, le même modèle local, trois flux de travail complètement différents. Continue.dev se sent comme Copilot — appuyez sur Tab pour accepter les suggestions dans votre éditeur. Cline se sent comme un développeur junior que vous supervisez — il planifie et édite entre les fichiers pendant que vous approuvez chaque étape. Aider se sent comme faire la paire dans le terminal — vous parlez, il commite. Essayez celui qui correspond à la façon dont vous travaillez déjà.",
          },
        ],
        columns: ['Fonctionnalité', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            'Fonctionnalité': 'Surface primaire',
            'Continue.dev': 'Extension VS Code et JetBrains',
            'Cline': 'Extension VS Code + JetBrains (accès anticipé)',
            'Aider': "CLI terminal (n'importe quel éditeur à côté)",
          },
          {
            'Fonctionnalité': 'Primitive de flux de travail',
            'Continue.dev': "Autocomplétion + chat intégré à l'IDE",
            'Cline': "Boucle d'agent autonome avec portes d'approbation",
            'Aider': "Éditions de diff natif Git, chaque modification un commit",
          },
          {
            'Fonctionnalité': "Modèle d'édition",
            'Continue.dev': "FIM en ligne + appliquer au fichier à partir du chat",
            'Cline': 'Appels d\'outils (read_file, write_to_file, replace_in_file)',
            'Aider': 'Blocs de diff de recherche-remplacement ; mode "tout" pour les petits fichiers',
          },
          {
            'Fonctionnalité': 'Éditions multi-fichiers',
            'Continue.dev': 'Manuel : le chat suggère, vous appliquez par fichier',
            'Cline': "Natif : l'agent édite entre les fichiers en une seule tâche",
            'Aider': "Natif : nommez les fichiers à l'invite, les éditions atterrissent dans un commit",
          },
          {
            'Fonctionnalité': 'Annulation / Rollback',
            'Continue.dev': "Pile d'annulation VS Code sur les éditions appliquées",
            'Cline': "Reversion par édition dans l'interface de l'agent ; Git pour le rollback dur",
            'Aider': "`/undo` inverse le dernier commit ; historique git complet en dessous",
          },
          {
            'Fonctionnalité': "Protocole d'appel d'outil",
            'Continue.dev': 'Outils OpenAI (function-calling) en mode Agent',
            'Cline': 'Blocs d\'outils XML personnalisés avec schéma strict',
            'Aider': "Pas d'appels d'outils ; invite le modèle à émettre des blocs de diff",
          },
          {
            'Fonctionnalité': 'Contexte de la base de code',
            'Continue.dev': "Index local (TF-IDF + embeddings) + fournisseurs `@`",
            'Cline': 'Diffuse le contenu complet des fichiers dans la conversation',
            'Aider': "Carte de dépôt Tree-Sitter + `/add` et `/drop` manuels",
          },
          {
            'Fonctionnalité': 'Approbation / Sécurité',
            'Continue.dev': 'Aperçu de diff avant chaque application',
            'Cline': "Approbation par étape ; listes de permission auto-approuvées configurables",
            'Aider': "Aperçu de diff dans le terminal ; l'étape de commit est automatique",
          },
          {
            'Fonctionnalité': 'Meilleur pour',
            'Continue.dev': "Édition-pendant-la-saisie, chat intégré à l'IDE, jours lourds en autocomplétion",
            'Cline': 'Refactorisations multi-fichiers, débogage exploratoire, tâches de dépôt',
            'Aider': 'Modifications vérifiables à l\'échelle du dépôt, flux de travail basés sur le terminal',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Lequel choisir',
        content:
          "**Le bon outil est décidé par votre éditeur, votre tolérance pour les éditions autonomes et la façon dont vous examinez les modifications.** Utilisez ce raccourci.",
        image: '/images/coding-agent-which-one-fr.svg',
        imageCaption: "Quel outil de codage local choisir : Continue.dev pour l'autocomplétion et le chat in-IDE (VS Code + JetBrains), Cline pour les boucles agent multi-fichiers et l'exécution de commandes, Aider pour les workflows git-natifs en terminal et SSH.",
        columns: ['Votre situation', 'Choisissez'],
        rows: [
          { 'Votre situation': "Je travaille dans VS Code ou un IDE JetBrains et je veux l'autocomplétion de style Copilot", 'Choisissez': 'Continue.dev' },
          { 'Votre situation': "Je veux un panneau de chat qui peut accéder à ma base de code sans téléchargements manuels de fichiers", 'Choisissez': 'Continue.dev' },
          { 'Votre situation': "Je veux un agent qui planifie une refactorisation entre plusieurs fichiers et demande avant chaque étape", 'Choisissez': 'Cline' },
          { 'Votre situation': "Je veux que le modèle soit capable d'exécuter des commandes et de lire la sortie du terminal dans sa boucle", 'Choisissez': 'Cline' },
          { 'Votre situation': "Je revois les modifications via `git diff` et je veux que chaque édition soit commitée automatiquement", 'Choisissez': 'Aider' },
          { 'Votre situation': 'Je travaille via SSH ou dans une configuration basée sur le terminal', 'Choisissez': 'Aider' },
          { 'Votre situation': "Je veux les trois flux de travail occasionnellement — choisissez le plus simple en premier", 'Choisissez': "Commencez avec Continue.dev ; ajoutez Aider quand vous avez besoin de diffs natifs Git" },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: "Continue.dev : Le choix basé sur l'autocomplétion",
        content:
          "**Continue.dev est l'analogue open-source le plus proche de GitHub Copilot pour les modèles locaux.** Sa surface primaire est l'éditeur : complétions par Tab à la frappe plus un panneau de chat qui connaît votre base de code.",
        items: [
          "**Chemin d'installation :** VS Code Marketplace et JetBrains Marketplace. La configuration se trouve dans `~/.continue/config.json` (ou `config.yaml`) ; les définitions de modèles, les paramètres d'autocomplétion et les fournisseurs de contexte `@` s'y trouvent tous.",
          "**Primitive de flux de travail :** autocomplétion via FIM (Fill-in-the-Middle) plus un panneau de chat intégré à l'IDE. Le panneau de chat peut appliquer les éditions directement aux fichiers ouverts ; un mode Agent ajoute des boucles d'appels d'outils pour les tâches multi-étapes.",
          "**Configuration du modèle local :** le support natif d'Ollama est un bloc de configuration. llama.cpp, LM Studio et tout endpoint compatible OpenAI fonctionnent également. Le motif standard consiste à exécuter des modèles distincts pour l'autocomplétion (petit, rapide — classe Qwen3-Coder 1.5B) et le chat (plus grand — Qwen3-Coder 30B, DeepSeek-V3).",
          "**Contexte de la base de code :** index local (TF-IDF plus embeddings) dans votre dossier de projet. `@codebase`, `@file`, `@folder`, `@docs`, `@terminal` et les fournisseurs personnalisés accèdent à l'index à partir du panneau de chat.",
          '**Modèle d\'édition :** dans le chat, le modèle propose un bloc de code ; cliquer sur "Apply" fait un diff par rapport au fichier ouvert et vous acceptez ou rejetez la modification. Les éditions en ligne via Cmd/Ctrl+I réécrivent une sélection sur place. Les deux flux affichent un aperçu de diff avant toute écriture.',
          "**Où il excelle :** édition basée sur le clavier dans un IDE que vous utilisez déjà, peu de surcharge cognitive par édition, boucle de rétroaction rapide. L'outil que vous oubliez d'avoir installé.",
          "**Où il manque :** les refactorisations multi-fichiers vous obligent à piloter le chat par fichier. Les tâches autonomes longues ne sont pas son idiome natif — le mode Agent s'améliore mais n'est pas le centre de gravité du projet.",
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Changement de statut, aout 2026 : Continue.dev n\'est plus developpe activement. Cursor a acquis l\'equipe Continue le 18 juin 2026 ; la derniere version est la v2.0.0 du 19 juin 2026 et le depot continuedev/continue est desormais en lecture seule. L\'extension s\'installe et fonctionne toujours avec un modele local, et la licence Apache 2.0 la maintient disponible - mais il n\'y aura plus de mises a jour, et les evolutions des API des fournisseurs finiront par la casser. Considerez-la comme un outil fonctionnel a date de fin connue, et preferez Cline ou Aider pour tout ce dont vous comptez dependre pendant des annees.',
          },
          {
            type: 'tip',
            text: "Exécutez deux modèles dans votre configuration Continue.dev : un petit modèle d'autocomplétion (Qwen3-Coder 1.5B à Q4_K_M a besoin d'environ 1,5 GB de VRAM) et un plus grand modèle de chat (Qwen3-Coder 30B Q4_K_M, ~17 GB). La séparation maintient la latence d'autocomplétion sous 200 ms pendant que le panneau de chat reste utile pour les questions non triviales.",
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline : Le choix de l\'agent autonome',
        content:
          "**Cline traite le codage comme une tâche d'agent, pas comme une série d'éditions.** Vous lui donnez un objectif ; il planifie, lit les fichiers, les édite, exécute les commandes et vous demande d'approuver chaque étape.",
        items: [
          "**Chemin d'installation :** VS Code Marketplace, plus une extension JetBrains (accès anticipé) pour IntelliJ, PyCharm, WebStorm, GoLand et d'autres. La configuration est pilotée par interface graphique dans le panneau d'extension — fournisseur, modèle, paramètres d'approbation automatique, instructions personnalisées.",
          "**Primitive de flux de travail :** boucle d'agent autonome avec des modes Plan et Act explicites. Le mode Plan raisonne sur la tâche sans écrire les fichiers ; le mode Act exécute le plan avec les appels d'outils. Une porte d'approbation apparaît entre les étapes sauf si vous mettez les outils sur une liste d'permission d'approbation automatique.",
          "**Configuration du modèle local :** tout endpoint compatible OpenAI. Ollama est un clic. Pour llama.cpp ou vLLM, pointez Cline vers l'URL du serveur compatible OpenAI. La boucle d'agent consomme beaucoup de jetons — réservez un modèle avec au moins une fenêtre de contexte 32K (Qwen3-Coder 30B à 32K, DeepSeek-V3 à 128K).",
          "**Surface d'outils :** `read_file`, `write_to_file`, `replace_in_file`, `execute_command`, `list_files`, `search_files`, `browser_action`, `ask_followup_question`, `attempt_completion`. L'ensemble est petit et bien documenté ; les schémas d'outils utilisent un format XML personnalisé que le modèle doit émettre correctement.",
          "**Modèle d'édition :** pour les fichiers de quelques centaines de lignes, Cline écrit le fichier entier. Pour les fichiers plus grands, il émet des opérations `replace_in_file` avec des blocs de recherche et de remplacement explicites. Les diffs sont affichés dans le panneau avant chaque écriture.",
          "**Où il excelle :** refactorisations multi-fichiers, tâches exploratoires \"pourquoi ce test est-il instable\", flux de travail \"ajouter une fonctionnalité touchant trois couches\". Le plus puissant des trois sur les tâches avec plus de cinq éditions de fichiers.",
          "**Où il manque :** la consommation de jetons est élevée — le contenu complet des fichiers diffuse dans la conversation à chaque lecture. Les longues sessions épuisent les modèles de contexte 32K ; les modèles de contexte 128K sont recommandés pour les tâches non triviales. La fiabilité des appels d'outils se dégrade considérablement sur les modèles plus petits (classe 7B) — ils émettent du XML malformé et la boucle stagne.",
        ],
        callouts: [
          {
            type: 'note',
            text: "La liste de permission d'approbation automatique de Cline est la différence entre un agent utile et un agent fastidieux. Autorisez `read_file`, `list_files` et `search_files` par défaut ; gardez `write_to_file`, `replace_in_file` et `execute_command` bloqués jusqu'à ce que vous fassiez confiance au modèle sur cette base de code. Resserrez ou relâchez par projet.",
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider : Le choix natif Git',
        content:
          "**Aider est le seul des trois qui traite votre référentiel comme la source de vérité, pas la conversation.** Chaque édition atterrit en tant que commit Git. L'annulation est `git reset`. L'historique du chat est jetable ; le journal des commits est l'artefact.",
        items: [
          "**Chemin d'installation :** `pip install aider-chat` ou `pipx install aider-chat`. Invocation CLI : `aider file1.py file2.py` (les fichiers sont limités à la conversation). Configuration via `.aider.conf.yml` et remplacements par drapeau.",
          "**Primitive de flux de travail :** édition conversationnelle basée sur le terminal. Tapez un message ; Aider propose un diff ; si vous acceptez, la modification est commitée. `/add` et `/drop` gèrent les fichiers en scope. `/undo` annule le dernier commit. `/diff` affiche la modification la plus récente par rapport à HEAD.",
          "**Configuration du modèle local :** tout modèle accessible via LiteLLM — Ollama, serveurs compatibles OpenAI (llama.cpp, vLLM, LM Studio) ou les fournisseurs de modèles directement. `--model ollama_chat/qwen3-coder:30b` est l'invocation locale typique.",
          "**Contexte de la base de code :** carte de dépôt Tree-Sitter. Aider analyse votre référentiel pour les définitions (fonctions, classes, méthodes), les résume en classant la proximité avec les fichiers en scope, et inclut le résumé dans le message système. La carte tient à peu près dans 1K–4K jetons pour les petits dépôts, plus pour les grands — `--map-tokens` plafonne le budget.",
          "**Modèle d'édition :** deux stratégies. Le mode \"Diff\" émet des blocs de recherche-remplacement que le modèle doit produire textuellement — chirurgical, faible consommation de jetons, mais casse si le modèle paraphrase le bloc de recherche. Le mode \"Whole\" réécrit les fichiers entiers — robuste sur les petits fichiers, coûteux sur les grands. Aider auto-sélectionne les défauts par modèle qui correspondent aux forces connues du modèle.",
          "**Où il excelle :** modifications à l'échelle du dépôt dont vous voulez que chaque étape figure dans le journal des commits ; pair-programming avec relecture de code intégrée (chaque commit est une unité de relecture discrète) ; flux de travail SSH et conteneur de développement où les extensions IDE ne sont pas une option.",
          "**Où il manque :** pas d'autocomplétion. Pas d'aperçu intégré à l'IDE par défaut (fonctionne bien dans un volet terminal VS Code à côté de votre éditeur, mais n'est pas intégré). Le format d'édition de diff est sensible à la qualité de la sortie du modèle — un modèle qui paraphrase le bloc de recherche au lieu de le reproduire échouera les éditions et vous verrez des tentatives de nouvelle tentative dans le terminal.",
        ],
        callouts: [
          {
            type: 'tip',
            text: "Défini `auto-commits: true` (par défaut) et utilisez `git rebase -i` pour squash les commits d'Aider à la fin d'une fonctionnalité. Les commits fins pendant le travail sont précieux pour `/undo` ; le commit squash final est ce que votre équipe examine. Aider documente exactement ce motif.",
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: 'Modèle d\'édition : Comment chaque outil écrit du code',
        content:
          "**Le modèle d'édition est le plus grand déterminant unique de la façon dont chaque outil se sent.** Même modèle, même tâche — trois artefacts très différents.",
        image: '/images/coding-agent-edit-model-fr.svg',
        imageCaption: "Fiabilité du modèle d'édition : sur les modèles 7B, Continue.dev est le plus tolérant, Aider rejette les blocs incorrects, Cline bloque sur XML malformé ; sur les modèles 30B+ (Qwen3-Coder, DeepSeek-V3), les trois sont fiables.",
        items: [
          "**Continue.dev** — pour l'autocomplétion : les jetons FIM autour du curseur produisent des complétions en ligne. Pour les éditions pilotées par chat : le modèle retourne un bloc de code clôturé ; \"Apply\" exécute un diff par rapport au fichier ouvert et le présente pour acceptation/rejet. Pour les éditions en ligne (Cmd/Ctrl+I sur une sélection) : le modèle réécrit la sélection et le diff s'affiche sur place.",
          "**Cline** — chaque édition est un appel d'outil. `write_to_file` pour les nouveaux fichiers ou les réécritures complètes, `replace_in_file` pour les modifications chirurgicales avec des blocs `<<<<<<< SEARCH` / `>>>>>>> REPLACE` explicites. Les appels d'outils sont validés par rapport à un schéma ; les appels malformés reçoivent une \"erreur d'outil\" que l'agent voit et réessaye. La conversation est des appels d'outils structurés et des résultats d'outils, pas de prose libre.",
          "**Aider** — blocs de diff de recherche-remplacement rendus en prose simple, analysés dans le CLI. Le modèle émet quelque chose comme un bloc clôturé par diff unifié ; Aider l'applique et le commite. Si le bloc SEARCH ne correspond pas exactement au fichier, l'édition est rejetée et Aider demande au modèle d'essayer de nouveau.",
          "**Classement de fiabilité sur un modèle de classe 7B :** Continue.dev > Aider > Cline. L'\"Apply\" de Continue.dev est tolérant — les petites paraphrases sont réconciliées par l'algorithme de diff. Aider rejette catégoriquement les blocs de recherche mal appairés, mais l'échec est fort et récupérable. Le format d'outil XML de Cline est le plus cassant sur les petits modèles — les appels d'outils malformés bloquent la boucle.",
          "**Classement de fiabilité sur un modèle d'appels d'outils 30B+ (Qwen3-Coder 30B, DeepSeek-V3) :** les trois convergent — le modèle a la capacité d'émettre des blocs de diff précis et des appels d'outils bien formés de manière cohérente.",
          "Pour les techniques d'invite structurée qui améliorent la génération de code indépendamment de l'outil qui les enveloppe, voir [Écrire du meilleur code avec l'IA](/fr/prompt-engineering/write-better-code-with-ai).",
        ],
      },
      undo: {
        id: 'undo',
        title: 'Annuler, revenir en arrière et la question « Qu\'a fait l\'agent ? »',
        content:
          "**Annuler est la fonctionnalité sans charme que vous ne remarquez que quand vous en avez besoin.** Les trois outils sont récupérables ; la différence est le frottement entre \"c'était une erreur\" et \"l'erreur a disparu\".",
        items: [
          "**Continue.dev** — les éditions appliquées rejoignent la pile d'annulation VS Code. Cmd/Ctrl+Z annule l'application la plus récente par fichier. Pour le rollback multi-fichiers, votre flux de travail Git existant effectue le travail lourd. Il n'y a pas de commande \"annuler cette conversation entière\" au niveau de l'outil.",
          "**Cline** — l'interface de l'agent affiche chaque étape en tant que carte ; la reversion par édition est un clic. Les cartes persistent pour la durée de la tâche. Après la fin de la tâche, le rollback se fait via Git — Cline ne commite pas automatiquement, vous pouvez donc avoir un tas de modifications non commitées après une longue session.",
          "**Aider** — `/undo` annule le commit le plus récent ; répétez pour revenir plus loin. Parce que chaque édition est un commit séparé, la granularité correspond à l'étape-par-étape de la conversation. `git reflog` récupère tout ce que `/undo` ne peut pas.",
          "**L'implication pratique :** si vous êtes enclin à laisser un agent fonctionner pendant 20 minutes sans surveillance, Aider vous donne l'artefact le plus vérifiable après (un journal des commits propre) et Cline vous donne la piste d'audit la plus lisible en cours (cartes par étape, mais pas de commits). Continue.dev suppose que vous êtes resté au clavier pendant tout ce temps.",
        ],
        callouts: [
          {
            type: 'tip',
            text: "Pour les sessions Cline, exécutez `git stash` avant de démarrer une tâche non triviale. Si l'agent déraille, `git stash drop` nettoie plus vite que de revenir par fichier. Pour Aider, le journal des commits existant est le filet de sécurité — ne faites rien d'extra.",
          },
        ],
      },
      context: {
        id: 'context',
        title: 'Stratégie de fenêtre de contexte : Où vont les jetons',
        content:
          "**Les trois outils dépensent les jetons différemment.** C'est la décision budgétaire la plus importante quand vous avez un modèle avec une fenêtre de contexte plus petite (32K ou moins) et un dépôt non trivial.",
        image: '/images/coding-agent-context-strategy-fr.svg',
        imageCaption: "Stratégie de contexte : Continue.dev utilise la récupération d'index à la demande (32K minimum), Cline streame les fichiers complets (128K recommandé pour les tâches multi-fichiers), Aider utilise une repo map tree-sitter + /add explicite (32K minimum).",
        items: [
          "**Continue.dev** — index TF-IDF plus embeddings sur le projet. La récupération est à la demande : seuls les chunks pertinents pour le message de chat actuel atterrissent dans l'invite. `@codebase` déclenche une recherche sémantique ; `@file path/to/x.ts` injecte le fichier textuellement. L'utilisation de jetons s'adapte à ce que vous épinglez, pas à la taille du dépôt.",
          "**Cline** — le contenu des fichiers complets est diffusé dans la conversation à chaque lecture. Un fichier de 500 lignes consomme ~3K–5K jetons ; une tâche d'agent qui touche 8 fichiers brûle 25K–40K jetons avant que tout raisonnement ne se produise. Minimum recommandé : fenêtre de contexte 32K ; 128K est confortable.",
          "**Aider** — carte de dépôt Tree-Sitter (~2K jetons par défaut, configurable via `--map-tokens`) plus le contenu des fichiers explicitement `/add`-és. La carte est un résumé définition-seulement, pas le code complet, elle s'adapte donc beaucoup mieux à la taille du dépôt que la diffusion de fichiers. `/drop` les fichiers quand ils ne sont plus en scope.",
          "**Implication pratique pour un modèle de contexte 32K :** Continue.dev et Aider restent confortables sur la plupart des dépôts ; Cline commence à frapper la pression du contexte sur les tâches qui touchent plus de 5–6 fichiers sauf si vous passez à un modèle de contexte 128K.",
          "**Implication pratique pour un modèle de contexte 128K :** les trois sont confortables. La consommation plus lourde de Cline cesse d'importer ; le facteur décisif revient à la primitive de flux de travail.",
          "Pour une explication plus approfondie des fenêtres de contexte et pourquoi les modèles oublient les informations au milieu du contexte, voir [Fenêtres de contexte expliquées : Pourquoi l'IA oublie](/fr/prompt-engineering/context-windows-explained-why-ai-forgets).",
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'La fiabilité des appels d\'outils est une propriété du modèle',
        content:
          "**Les échecs des appels d'outils sont généralement attribués à tort à l'outil.** En pratique, le modèle émet un appel malformé, l'outil valide strictement et la boucle stagne. Le même modèle dans un outil différent produit le même mode d'échec.",
        items: [
          "**Modèles qui font des appels d'outils fiables pour ces outils (mai 2026) :** Qwen3-Coder 30B (best-in-class sur le format XML de Cline), DeepSeek-V3 (grand contexte, fort sur les plans multi-étapes), Llama 3.3 70B (lent mais fiable), Codestral 22B (rapide, horizon de plan plus petit).",
          "**Modèles qui ont des difficultés :** tout en dessous de 7B, la plupart des modèles à usage général en dessous de 13B sans affinages de codage et les quantisations plus strictes que Q4_K_M à l'extrémité inférieure. Symptômes : XML malformé dans Cline, blocs SEARCH paraphrasés dans Aider, code clôturé qui ne correspond pas au fichier ouvert dans Continue.dev.",
          "**La solution est rarement \"changer d'outil\".** C'est \"changer de modèle\" ou \"augmenter la quantisation\". Un Qwen3-Coder 30B à Q4_K_M fait des appels d'outils fiables sur les trois outils. Un Llama 3.2 3B à Q4 échouera dans les trois.",
          "**Le mode Agent de Continue.dev** utilise le JSON d'appel d'outil OpenAI standard. La plupart des modèles affinés au codage le gèrent bien.",
          "**Le format XML de Cline** est le plus exigeant — le modèle doit produire une structure XML exacte. Les modèles affinés au codage entraînés sur des formats divers (Qwen3-Coder, DeepSeek Coder) le gèrent ; les modèles à usage général souvent non.",
          "**Aider n'a pas d'appels d'outils per se** — il analyse les blocs de recherche-remplacement à partir de la prose. La question \"fiabilité\" devient \"le modèle reproduit-il les blocs SEARCH textuellement\", ce que la plupart des modèles affinés au codage 22B+ font bien.",
        ],
        callouts: [
          {
            type: 'note',
            text: "Quand vous évaluez un nouveau modèle local, testez-le dans l'outil que vous utilisez réellement, pas dans un benchmark générique d'appels d'outils. Le signal pertinent est si votre flux de travail quotidien stagne. Un modèle qui scort 85 % sur un benchmark d'appels d'outils public peut toujours échouer la moitié de vos tâches Cline s'il n'émet pas de XML spécifique à Cline de manière fiable.",
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'Intégration IDE et portée de l\'éditeur',
        content:
          "**La portée de l'éditeur est le lieu où les trois outils divergent le plus visiblement.** C'est la dimension que la plupart des lecteurs se soucient réellement ; c'est aussi la plus facile à tester en 10 minutes.",
        items: [
          '**Continue.dev** — VS Code Marketplace et JetBrains Marketplace. La construction JetBrains est réelle (IntelliJ, PyCharm, GoLand, WebStorm, etc.) et a la parité des fonctionnalités avec la construction VS Code pour l\'autocomplétion et le chat. Les utilisateurs de Cursor peuvent installer l\'extension VS Code ; le comportement correspond à VS Code.',
          "**Cline** — VS Code Marketplace, plus une extension JetBrains (accès anticipé pour IntelliJ, PyCharm, WebStorm, GoLand, Android Studio) et une surface d'extension identique dans Cursor et Windsurf (deux forks de VS Code, ni l'un ni l'autre officiellement testé). La version JetBrains est plus récente que la version VS Code et donc moins éprouvée.",
          "**Aider** — basé sur le terminal ; s'intègre avec n'importe quel éditeur en s'asseillant à côté. VS Code : ouvrez le terminal intégré, exécutez Aider, éditez dans le volet d'éditeur pendant qu'Aider commite. JetBrains : même motif dans le terminal JetBrains. Vim/Neovim : associé à `:e!` pour recharger après les commits d'Aider, c'est un flux productif. Cursor : identique à VS Code.",
          "**Implication pratique pour les utilisateurs de JetBrains :** Continue.dev et Aider restent les choix les plus matures ; l'extension JetBrains de Cline fonctionne désormais aussi, mais elle est en accès anticipé — attendez-vous à plus d'aspérités que sur VS Code.",
          "**Implication pratique pour les utilisateurs de Vim/Neovim :** Aider est le fit naturel. Continue.dev a des intégrations Neovim communautaires de maturité variable ; la surface officielle est VS Code et JetBrains.",
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'Adaptation aux flux de travail par cas d\'usage',
        content:
          "**Le cadre le plus utile est \"quel genre de jour vous avez\".** Faites correspondre l'outil au jour, pas l'inverse.",
        image: '/images/coding-agent-workflow-fit-fr.svg',
        imageCaption: "Adéquation workflow : Continue.dev pour l'autocomplétion et les questions in-IDE ; Cline pour les refactorisations multi-fichiers et le débogage exploratoire avec accès aux commandes ; Aider pour les changements git-natifs, SSH et Vim/Neovim.",
        columns: ['Cas d\'usage', 'Meilleur fit', 'Pourquoi'],
        rows: [
          {
            'Cas d\'usage': 'Ajouter une fonction à un fichier existant avec autocomplétion',
            'Meilleur fit': 'Continue.dev',
            'Pourquoi': "L'autocomplétion FIM est la primitive naturelle ; pas de chat nécessaire",
          },
          {
            'Cas d\'usage': 'Demander "que fait cette fonction" sans quitter l\'éditeur',
            'Meilleur fit': 'Continue.dev',
            'Pourquoi': "Le chat intégré à l'IDE avec `@file` est le chemin le moins laborieux",
          },
          {
            'Cas d\'usage': 'Refactoriser une fonctionnalité sur 5+ fichiers',
            'Meilleur fit': 'Cline',
            'Pourquoi': "Éditions multi-fichiers natives avec approbation par étape",
          },
          {
            'Cas d\'usage': '"Pourquoi ce test est-il instable" chasse aux bogues exploratoire',
            'Meilleur fit': 'Cline',
            'Pourquoi': "La boucle d'agent exécute les commandes, lit les logs, itère",
          },
          {
            'Cas d\'usage': 'Renommage à l\'échelle du dépôt ou migration API avec commits vérifiables',
            'Meilleur fit': 'Aider',
            'Pourquoi': 'Chaque édition devient un commit ; trivial à vérifier et annuler',
          },
          {
            'Cas d\'usage': 'SSH sur un serveur, travailler sans IDE',
            'Meilleur fit': 'Aider',
            'Pourquoi': 'Terminal-Only par conception',
          },
          {
            'Cas d\'usage': 'Vim ou Neovim pilote quotidien',
            'Meilleur fit': 'Aider',
            'Pourquoi': "S'associe naturellement à l'édition basée sur le terminal",
          },
          {
            'Cas d\'usage': 'Utilisateur IDE JetBrains (IntelliJ, GoLand, PyCharm)',
            'Meilleur fit': 'Continue.dev ou Aider',
            'Pourquoi': 'Le plus mature ; le plugin JetBrains de Cline est en accès anticipé',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Arbre de décision : Lequel choisir',
        content:
          "**Cinq questions, dans l'ordre, amènent la plupart des lecteurs au bon choix.**",
        items: [
          "**1. Êtes-vous dans JetBrains, Vim ou travaillez-vous via SSH ?** → Si oui : pour JetBrains, Continue.dev et Aider sont les choix matures (Cline a aussi un plugin JetBrains, mais en accès anticipé). Pour Vim/SSH : Aider. Passez à Q4. Sinon, continuez.",
          "**2. Voulez-vous un agent autonome qui édite plusieurs fichiers en une seule tâche ?** → Oui : Cline. Non : continuez.",
          "**3. Voulez-vous l'autocomplétion plus un panneau de chat intégré à l'IDE ?** → Oui : Continue.dev. Non : continuez.",
          "**4. Examinez-vous les modifications via `git diff` et voulez-vous que chaque édition soit commitée automatiquement ?** → Oui : Aider. Non : Continue.dev (par défaut).",
          "**5. Toujours pas sûr ?** → Commencez avec Continue.dev. C'est l'installation avec le moins de frottement, fonctionne dans l'éditeur que vous utilisez probablement déjà, et ajouter Aider plus tard pour le travail basé sur le terminal est simple. Cline est le plus perturbateur à ajouter à un flux de travail ; adoptez-le uniquement quand vous savez que vous voulez la boucle d'agent.",
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes lors du choix d\'un outil de codage local',
        items: [
          "**Erreur 1 : choisir l'outil avant le modèle.** Un modèle d'affinité codage 30B dans l'un des trois outils surpasse un modèle d'usage général 7B dans le \"meilleur\" outil. Choisissez d'abord le modèle ; l'outil est la deuxième décision.",
          "**Erreur 2 : utiliser un seul modèle pour l'autocomplétion et le chat dans Continue.dev.** L'autocomplétion a besoin d'une latence sub-200ms ; le chat tolère les secondes. Exécutez un petit modèle d'autocomplétion et un plus grand modèle de chat dans la même configuration.",
          "**Erreur 3 : laisser l'approbation automatique de Cline complètement ouverte.** Une boucle de modèle avec `execute_command` auto-approuvée peut faire du vrai dégât. Gardez les outils destructeurs bloqués jusqu'à ce que vous fassiez confiance au modèle sur cette base de code.",
          "**Erreur 4 : utiliser Aider sur un modèle qui paraphrase le code.** Si le modèle ne peut pas reproduire les blocs SEARCH textuellement, chaque édition échoue. Utilisez un modèle d'affinité codage 22B+ (Qwen3-Coder, DeepSeek Coder, Codestral) pour les éditions de diff fiables.",
          "**Erreur 5 : changer d'outil pour corriger un problème de modèle.** Si les appels d'outils échouent dans Cline, ils vont probablement aussi échouer dans le mode Agent de Continue.dev pour la même raison. Diagnostiquez d'abord le modèle.",
          "**Erreur 6 : exécuter Cline contre un modèle de contexte 32K sur les tâches multi-fichiers.** La consommation de jetons brûle le budget au milieu de la tâche. Utilisez un modèle de contexte 128K pour le travail Cline non trivial.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation Continue.dev](https://docs.continue.dev/) — guide d\'installation officiel, configuration du modèle, fournisseurs de contexte `@` et référence du mode Agent.',
          '[Dépôt GitHub Cline](https://github.com/cline/cline) — code source, schémas d\'outils, comportement du mode Plan/Act et architecture d\'extension.',
          '[Documentation Aider](https://aider.chat/) — référence CLI officielle, documentation du format d\'édition, mécaniques de carte de dépôt et défauts par modèle.',
          '[Bibliothèque de modèles Ollama](https://ollama.com/library) — modèles locaux disponibles et niveaux de quantisation référencés pour chaque outil.',
          '[Carte du modèle Qwen3-Coder](https://huggingface.co/Qwen/Qwen3-Coder-30B) — architecture, longueurs de contexte supportées et données d\'entraînement pour les appels d\'outils du modèle de codage recommandé.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Lequel est le meilleur pour les utilisateurs de VS Code ?',
            a: "N'importe lequel des trois fonctionne dans VS Code, mais Continue.dev et Cline sont les fits naturels. Continue.dev pour l'autocomplétion-First et le chat intégré à l'IDE ; Cline pour les tâches autonomes d'agent. Aider fonctionne parfaitement bien à partir du terminal intégré VS Code mais ne s'intègre pas avec la surface d'éditeur elle-même — son interface utilisateur est le terminal.",
          },
          {
            q: 'Cline supporte-t-il l\'IDE Cursor ?',
            a: 'Cursor est un fork VS Code et accepte les extensions VS Code. Cline installe et fonctionne dans Cursor ; la surface d\'extension est identique. L\'équipe Cline ne cible pas officiellement Cursor, donc les cas limites (API Cursor spécifiques, futures modifications de Cursor) ne sont pas garantis d\'être pris en charge, mais en pratique les utilisateurs ne signalent aucun problème.',
          },
          {
            q: 'Aider peut-il fonctionner sans Git ?',
            a: 'Oui, mais vous perdez la primitive de flux de travail qui le définit. Aider fonctionne dans les répertoires non-Git avec `--no-git` ; les éditions s\'appliquent toujours mais il n\'y a pas de commits, donc `/undo` est désactivé et le rollback revient à l\'historique de diff du modèle dans la session. Pour le travail non trivial, initialisez un dépôt Git — même un ignoré — avant de commencer.',
          },
          {
            q: 'Lequel a le meilleur refactoring multi-fichiers ?',
            a: 'Cline pour le travail multi-fichiers autonome — il planifie entre les fichiers, les lit au besoin et édite avec approbation par étape. Aider pour le travail multi-fichiers vérifiable où vous nommez explicitement les fichiers et voulez que chaque édition soit commitée. Continue.dev nécessite une conduite manuelle par fichier ; c\'est le plus faible des trois sur les refactorisations multi-fichiers.',
          },
          {
            q: 'Ces supports locaux Ollama out-of-the-box ?',
            a: 'Oui. Continue.dev a un fournisseur Ollama natif avec une configuration d\'un seul bloc. Cline liste Ollama dans la liste déroulante du fournisseur. Aider prend en charge Ollama via LiteLLM avec `--model ollama_chat/<model-name>`. Ollama est le backend local le moins laborieux pour les trois.',
          },
          {
            q: 'Lequel fonctionne le mieux avec Qwen3-Coder ?',
            a: 'Qwen3-Coder 30B est fiable sur les trois outils en mai 2026 — il gère le format d\'outil XML de Cline, les blocs de recherche-remplacement d\'Aider et les flux de travail d\'autocomplétion + chat de Continue.dev sans dégradation mesurable. Les variantes plus petites de Qwen3-Coder (classe 7B) font des appels d\'outils moins fiables et mieux dans le mode autocomplétion-only de Continue.dev que dans la boucle d\'agent de Cline.',
          },
          {
            q: 'Puis-je utiliser ces avec le mode local de Cursor ?',
            a: 'Les fonctionnalités intégrées de Cursor (Tab autocomplétion, Cmd+K) utilisent le routage du modèle de Cursor, pas ces outils. Pour utiliser un LLM local dans Cursor, installez Continue.dev ou Cline en tant qu\'extensions VS Code dans Cursor — ils apportent leur propre configuration de fournisseur indépendante de celle de Cursor. Aider fonctionne dans le terminal intégré de Cursor de la même façon que dans celui de VS Code.',
          },
          {
            q: 'Lequel est le plus stable pour les longues sessions ?',
            a: 'Aider, du fait d\'avoir aucun état en processus à corrompre — chaque édition est un commit, et un crash de session ne perd que la conversation, pas le travail. Continue.dev est stable sur les longues sessions IDE. Les longues sessions de Cline peuvent frapper la pression de la fenêtre de contexte sur les modèles plus petits ; redémarrer les tâches entre les grands refactorisations évite le problème.',
          },
          {
            q: 'Ces supportent-elles les messages système personnalisés ?',
            a: 'Tous les trois. Continue.dev : par-modèle `systemMessage` dans `config.json`. Cline : champ "Instructions personnalisées" dans les paramètres d\'extension. Aider : drapeau `--system-prompt` ou défauts par-modèle dans `.aider.conf.yml`. Les messages système personnalisés sont particulièrement utiles pour Cline (comportement du mode Plan de direction) et Aider (style de codage d\'application sur les commits).',
          },
          {
            q: 'Les équipes DevOps/SRE doivent-elles respecter les exigences du RGPD/CNIL pour les agents de codage locaux ?',
            a: 'Potentiellement oui — en particulier si le code ou les logs liés aux LLMs locaux contiennent des données d\'utilisateurs de l\'UE. Si un harness passe par un fournisseur de modèle cloud plutôt que par une inférence purement locale (Ollama, llama.cpp), le RGPD Article 28 peut exiger un Accord de traitement des données (DPA) avec ce fournisseur. L\'inférence purement locale ne traite elle-même aucune donnée personnelle, mais les logs et répertoires de code qu\'elle indexe pourraient contenir des informations sensibles. La CNIL recommande une documentation explicite sur le contrôle des données et la gouvernance. Pour les dépôts contenant du code client ou de la propriété intellectuelle, assurez-vous que le modèle local est déployé sur une infrastructure appartenant à l\'entreprise, sans accès externe. Ceci ne constitue pas un conseil juridique — consultez votre équipe de conformité avant tout déploiement en production dans un secteur régulé.',
          },
          {
            q: 'Quel agent de codage convient le mieux aux petites équipes et PME en France ?',
            a: 'Aider offre le meilleur rapport coût/efficacité pour les PME français : pas de dépendance aux licences IDE, entièrement basé sur le terminal (s\'adapte aux environnements de développeur existants), exigences matérielles minimales (fonctionne avec un modèle de contexte 32K), et l\'audit complet est dans git-log (soutient la conformité plus simple et la relecture de code). Continue.dev est un second choix pour les équipes fortement investies dans VS Code/JetBrains. Cline devient coûteux avec la consommation de jetons et nécessite un matériel plus important, mais s\'adapte aux flux de travail d\'équipe Agile-Heavy-Refactor. Les PME économisent les coûts via le déploiement on-premise avec les modèles locaux — la sélection des outils devrait suivre l\'infrastructure existante et les flux de travail de développeur, pas l\'effet de mode.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Remplacer GitHub Copilot avec un LLM local](/fr/power-local-llm/replace-github-copilot-with-local-llm) — contexte de remplacement plus large, y compris le calcul des coûts et de la confidentialité.',
          '[Meilleurs modèles de codage locaux 2026](/fr/power-local-llm/best-local-coding-models-2026) — le côté modèle de l\'équation : Qwen3-Coder vs DeepSeek vs Codestral sur les benchmarks réels.',
          '[Agents IA locaux avec MCP en 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — pour les utilisateurs qui veulent des appels d\'outils étendus au-delà des outils ci-dessus.',
          '[Meilleurs modèles locaux pour les appels d\'outils 2026](/fr/power-local-llm/best-local-models-tool-calling-2026) — profondeur technique adjacente sur la fiabilité des appels d\'outils.',
          '[llama.cpp vs Ollama vs vLLM](/fr/local-llms/llamacpp-vs-ollama-vs-vllm) — la couche du moteur d\'inférence sous les trois outils.',
          '[Hub Power Local LLM](/power-local-llm) — bibliothèque de guide complète.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-ja.webp',
    title: 'Continue.dev vs Cline vs Aider：ローカルコーディング AI 2026 比較',
    seoTitle: 'Continue.dev vs Cline vs Aider – ローカルコーディングエージェント比較 2026',
    intro: '**VS Code または JetBrains で編集中に入力するワークフローに最適です。Cline は自律的な VS Code エージェントで、複数のファイルを計画、編集、実行し、明示的な承認ゲートを備えています。マルチファイルのリファクタリングと探索的なバグハントに最適です。Aider はターミナルファースト、Git ネイティブ CLI で、すべての編集を外科的な検索と置換 diff を使用したコミットに変換します。リポジトリ全体の作業と、すべての変更を `git log` に反映させたいレビューアーに最適です。ワークフロープリミティブ（オートコンプリート vs エージェントループ vs Git diff）で選択してください。最も強力に見えるツールでは選択しないでください。Continue.dev、Cline、Aider は、2026 年にローカル LLM と適切に統合する 3 つの真摯なオープンソースコーディングツールです。これらは交換可能ではありません。各ツールは異なるワークフロープリミティブの周りに構築されています。オートコンプリート、自律エージェントループ、または Git ネイティブ diff です。ワークフローを最初に選択し、モデルを次に選択すると、統合の問題の 90% を回避できます。更新：2026年12月16日、Clineは[Replitへの合流](https://cline.bot/announcement)を発表しました。新規アカウント登録は停止され、既存のClineクレジットとClinePassは2027年1月15日まで利用できます。拡張機能はApache 2.0のオープンソースのままです。',
    metaDescription:
      'Continue.dev、Cline、Aiderを徹底比較。ローカルLLMで動くAIコーディングアシスタント3種の設定、自動補完、エージェント機能、対応エディタを2026年版で検証。',
    twitterDescription:
      '3 つのローカルコーディングツール、3 つの異なるワークフロープリミティブ。オートコンプリートのための Continue.dev、自律エージェントのための Cline、Git ネイティブ diff のための Aider。ワークフロー別の判定結果。',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'ローカルコーディング LLM（Qwen3-Coder、DeepSeek Coder、Codestral、Llama 3.3）を実行していて、既存のエディタとプロジェクトワークフローに適したツールを選択する必要がある開発者。',
    readTime: '14 分で読む',
    educationalLevel: 'Advanced',
    primaryTerm: 'ローカルコーディングエージェント',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      '最高のローカルコーディングエージェント 2026',
      'ローカル llm コーディングハーネス',
      'aider ローカル llm',
      'continue.dev ローカル llm',
    ],
    leadAnswerBlock:
      '**Continue.dev、Cline、Aider は同じローカルモデルで異なる問題を解決します。Continue.dev はオートコンプリートと IDE に統合されたチャットパネルの周りに構築されています。**',
    quickAnswerTop: {
      ja: {
        question: '2026 年で最高のローカルコーディングエージェントは：Continue.dev、Cline、Aider のどれですか？',
        answer:
          'VS Code または JetBrains で一日の大半を過ごし、コードベースに到達できるオートコンプリートとチャットパネルが必要な場合は Continue.dev を選択してください。計画、複数のファイルを編集し、ステップ間で承認ゲートを使用してコマンドを実行する自律エージェントが必要な場合は Cline を選択してください。ターミナルで作業していて、すべての編集が個別にコミットされることを希望する場合は Aider を選択してください。3 つすべてはローカル LLM エンドポイント（Ollama、llama.cpp、LM Studio、vLLM）に対して完全にオフラインで動作します。正しい選択はワークフローの決定であり、品質のランキングではありません。 **Continue.dev は開発終了：** 最終リリースはv2.0.0（2026年6月）。動作はしますが更新はありません。',
        bullets: [
          'Continue.dev — オートコンプリート + IDE 統合チャット。エディタを離れずに段階的な編集を希望する VS Code および JetBrains ユーザーに最適です。',
          'Cline — Plan/Act モード、ツール呼び出し、ステップ単位のの承認を備えた自律エージェント。マルチファイルのリファクタリングとバグハントに最適です。',
          'Aider — Git ネイティブコミットと検索と置換の diff を備えたターミナル CLI。レビュー可能で undo に対応したリポジトリ規模の作業に最適です。',
          '3 つすべてがローカルの OpenAI 互換エンドポイントで動作します。Ollama が最も簡単なパス、llama.cpp と vLLM はプロバイダー設定でサポートされています。',
          'ワークフロー適合性は生のキャパシティを超えています。ターミナル最優先の開発者を Cline に強制するか、VS Code のみの開発者を Aider に強制すると、ツールが節約するより多くの時間がかかります。',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: '重要なポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: '比較表', anchor: '#comparison-table' },
      { label: 'どれを選ぶべきか', anchor: '#which-one' },
      { label: 'Continue.dev：詳細解説', anchor: '#continue-dev' },
      { label: 'Cline：詳細解説', anchor: '#cline' },
      { label: 'Aider：詳細解説', anchor: '#aider' },
      { label: '編集モデル：各ツールがコードをどう書くか', anchor: '#edit-model' },
      { label: '取り消しとロールバック', anchor: '#undo' },
      { label: 'コンテキストウィンドウ戦略', anchor: '#context' },
      { label: 'ツールコール信頼性', anchor: '#tool-calls' },
      { label: 'IDE 統合', anchor: '#ide-integration' },
      { label: 'ユースケース別ワークフロー適合性', anchor: '#workflow-fit' },
      { label: '判断フロー', anchor: '#decision-tree' },
      { label: 'よくある間違い', anchor: '#common-mistakes' },
      { label: 'ソース', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連資料', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: '以下のスライドデッキでは、Continue.dev・Cline・Aiderがローカルコーディングハーネスとしてどのように異なるか（自動補完 vs 自律エージェント vs gitネイティブdiff）、機能比較表、ハーネスとモデルサイズ別の編集モデル信頼性、コンテキストウィンドウ戦略（32K vs 128K）、IDE統合（VS Code・JetBrains・Vim/SSH）、およびハーネス選択時の6つのよくある間違いを解説します。PDFをローカルコーディングエージェントのリファレンスカードとしてダウンロードできます。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev** はオートコンプリート優先：FIM（Fill-in-the-Middle）補完、IDE に統合されたチャットサイドバー、`@` コンテキストプロバイダー（コードベース、ファイル、ドキュメント、ターミナル）を備えた VS Code および JetBrains 拡張機能。ローカルモデル向けの最も近いオープンソース Copilot アナログです。 **開発終了：** 最終リリースはv2.0.0（2026年6月）。動作はしますが更新はありません。',
          '**Cline** はエージェント優先：明示的な Plan および Act モード、ツール呼び出しループ（read_file、write_to_file、execute_command、browser_action）、各ステップでの承認ゲートを備えた VS Code 拡張機能。複数のファイルにわたって自律的に動作するように設計されています。',
          '**Aider** は Git 優先：tree-sitter リポジトリマップを維持し、検索と置換の diff ブロックを介してファイルを編集し、すべての変更をコミットするターミナル CLI。undo は `git reset` です。3 つの中で最も確認可能なワークフローです。',
          '3 つすべてが OpenAI 互換エンドポイントで話します。**Ollama** は最もスムーズなローカルバックエンド。**llama.cpp** と **vLLM** はプロバイダー設定またはLiteLLM などのプロキシを介して動作します。',
          '**ツール呼び出し信頼性**はモデルに依存し、ツールには依存しません。Qwen3-Coder 30B と DeepSeek-V3 は 2026 年 5 月の最も信頼できるツールコーラーです。より小さいモデル（7B クラス）は定期的に不正なツール呼び出しを出力し、どのツールでもラップされます。',
          '**コンテキストウィンドウ戦略**は大きく異なります：Continue.dev は埋め込みコードベースインデックスと `@` ピン留めされたコンテキストに依存し、Cline は完全なファイル内容を会話にストリーム配信し（高いトークン使用）、Aider は tree-sitter リポジトリマップと明示的な `/add` および `/drop` を使用して作業セットを小さく保ちます。',
          '単一の開発者の場合、**ワークフロー適合性**はベンチマークよりも結果をはるかに支配します。実際に開く ツールが選択すべきものです。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**Continue.dev** — オートコンプリート + チャット、VS Code および JetBrains、3 つの中で最も低摩擦のインストール。 **開発終了：** 最終リリースはv2.0.0（2026年6月）。動作はしますが更新はありません。',
          '**Cline** — 承認ゲート付き自律エージェント、VS Code のみ、最高のキャパシティと最高のトークン使用。',
          '**Aider** — ターミナル CLI、Git ネイティブコミット、各編集は確認可能で Git を通じて undo 可能。',
          '3 つすべてが同じローカルバックエンドに対して実行されます。**Ollama** は最もスムーズなパス。**llama.cpp** と **vLLM** も OpenAI 互換設定を通じて動作します。',
          '**ツール呼び出し信頼性はモデル特性であり、ツール特性ではありません。** Qwen3-Coder 30B と DeepSeek-V3 は 3 つすべてで信頼できます。7B クラスモデルは 3 つすべてで失敗します。',
          '**コンテキスト予算：** Continue.dev と Aider は 32K コンテキストモデルで快適に機能します。Cline は非自明なマルチファイルタスクに **128K** が必要です。',
          '**エディタで選択：** JetBrains → Continue.dev または Aider。Vim/Neovim または SSH → Aider。オートコンプリート集約的な日の VS Code → Continue.dev。マルチファイルリファクタリングを使用した VS Code → Cline。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Continue.dev、Cline、Aider が 2026 年にどのように比較されるか',
        content:
          '3 つのツールはすべてオープンソースで、無料で実行でき、任意のローカル LLM エンドポイントで動作します。以下の構造的な違いは、どちらがワークフローに適しているかを決定します。',
        image: '/images/coding-agent-comparison-ja.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider：Continue.devはVS Code/JetBrainsでの自動補完（32Kコンテキスト）、ClineはVS Codeでの自律型マルチファイルエージェント（128K推奨）、Aiderはターミナルのgitネイティブコミット（32Kコンテキスト）に最適。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev は Copilot スタイルのオートコンプリート、Cline はファイル間を編集する自律エージェント、Aider はすべての編集を Git にコミットするターミナルツール。ワークフローで選択、ベンチマークで選択しない。',
          },
          {
            type: 'plain-terms',
            text: '3 つの無料ツール、同じローカルモデル、3 つのまったく異なるワークフロー。Continue.dev は Copilot のように感じます。エディタで提案を受け入れるには Tab キー。Cline は監督する後輩開発者のように感じます。各ステップを承認しながら計画と編集を行います。Aider はターミナルでペアプログラミングのように感じます。話すとコミットします。既存の作業方法に合うものを試してください。',
          },
        ],
        columns: ['機能', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            '機能': 'プライマリサーフェス',
            'Continue.dev': 'VS Code および JetBrains 拡張機能',
            'Cline': 'VS Code 拡張機能 + JetBrains（早期アクセス）',
            'Aider': 'ターミナル CLI（サイドの任意のエディタ）',
          },
          {
            '機能': 'ワークフロープリミティブ',
            'Continue.dev': 'オートコンプリート + IDE 統合チャット',
            'Cline': '承認ゲート付き自律エージェントループ',
            'Aider': 'Git ネイティブ diff 編集、各変更は 1 コミット',
          },
          {
            '機能': '編集モデル',
            'Continue.dev': 'インライン FIM + チャットから適用',
            'Cline': 'ツール呼び出し（read_file、write_to_file、replace_in_file）',
            'Aider': '検索と置換の diff ブロック。小さいファイルの場合は「全体」モード',
          },
          {
            '機能': 'マルチファイル編集',
            'Continue.dev': 'マニュアル：チャットは提案し、ファイルごとに適用',
            'Cline': 'ネイティブ：エージェントはファイル間を 1 つのタスクで編集',
            'Aider': 'ネイティブ：プロンプトでファイルを指定、編集は 1 コミットで着地',
          },
          {
            '機能': 'キャンセル / ロールバック',
            'Continue.dev': '適用された編集に対する VS Code undo スタック',
            'Cline': 'エージェント UI での編集ごとの復帰。ハードロールバック用 Git',
            'Aider': '`/undo` は最後のコミットを取り消します。完全な Git 履歴以下',
          },
          {
            '機能': 'ツール呼び出しプロトコル',
            'Continue.dev': 'Agent モードでの OpenAI ツール（function-calling）',
            'Cline': 'カスタム XML ツールブロック（厳密なスキーマ）',
            'Aider': 'ツール呼び出しなし。diff ブロックを出力するようモデルに促します',
          },
          {
            '機能': 'コードベースコンテキスト',
            'Continue.dev': 'ローカルインデックス（TF-IDF + embeddings）+ `@` プロバイダー',
            'Cline': '完全なファイル内容を会話にストリーム配信',
            'Aider': 'Tree-sitter リポジトリマップ + マニュアル `/add` および `/drop`',
          },
          {
            '機能': '承認 / セキュリティ',
            'Continue.dev': '各適用前に diff プレビュー',
            'Cline': 'ステップごとの承認。自動承認許可リストは設定可能',
            'Aider': 'ターミナルの差分プレビュー。コミットステップは自動',
          },
          {
            '機能': '最適な用途',
            'Continue.dev': '入力中の編集、IDE 統合チャット、オートコンプリート集約的な日',
            'Cline': 'マルチファイルリファクタリング、探索的なデバッグ、リポジトリタスク',
            'Aider': 'リポジトリスケールの確認可能な変更、ターミナル駆動ワークフロー',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'どれを選ぶべきか',
        content:
          '**適切なツールはエディタ、自律編集への許容度、変更をレビューする方法によって決まります。** このショートカットを使用してください。',
        image: '/images/coding-agent-which-one-ja.svg',
        imageCaption: 'ローカルコーディングツールの選び方：Continue.devは自動補完とIDE内チャット（VS Code＋JetBrains）、Clineはマルチファイルエージェントとコマンド実行、AiderはgitネイティブターミナルとSSH環境に最適。',
        columns: ['あなたの状況', '選択してください'],
        rows: [
          { 'あなたの状況': 'VS Code または JetBrains IDE で時間の大部分を過ごし、Copilot スタイルのオートコンプリートを希望しています', '選択してください': 'Continue.dev' },
          { 'あなたの状況': 'コードベースに手動ファイルアップロードなしでアクセスできるチャットサイドバーが必要です', '選択してください': 'Continue.dev' },
          { 'あなたの状況': '複数のファイル間のリファクタリングを計画し、各ステップの前に要求する エージェントが必要です', '選択してください': 'Cline' },
          { 'あなたの状況': 'モデルが自分のループの一部としてコマンドを実行し、ターミナル出力を読むことができるようにしたいです', '選択してください': 'Cline' },
          { 'あなたの状況': '`git diff` を通じて変更をレビューし、すべての編集を自動的にコミットすることを希望しています', '選択してください': 'Aider' },
          { 'あなたの状況': 'SSH 経由で作業しているか、ターミナル最優先の設定で作業しています', '選択してください': 'Aider' },
          { 'あなたの状況': '3 つのワークフローを時々必要とします。最初に最もシンプルなものを選択します', '選択してください': 'Continue.dev で始める。Git ネイティブ diff が必要な場合は Aider を追加します' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev：オートコンプリート優先の選択',
        content:
          '**Continue.dev はローカルモデル用の GitHub Copilot に最も近いオープンソースアナログです。** プライマリサーフェスはエディタです：入力中に Tab 補完、コードベースを認識するチャットサイドバー。',
        items: [
          '**インストールパス：** VS Code Marketplace および JetBrains Marketplace。設定は `~/.continue/config.json`（または `config.yaml`）にあります。モデル定義、オートコンプリート設定、`@` コンテキストプロバイダーはすべてそこにあります。',
          '**ワークフロープリミティブ：** FIM（Fill-in-the-Middle）を通じたオートコンプリート、IDE に統合されたチャットサイドバー。チャットパネルは開いているファイルに直接編集を適用できます。Agent モードはマルチステップタスク用のツール呼び出しループを追加します。',
          '**ローカルモデル設定：** ネイティブ Ollama サポートは 1 つの設定ブロックです。llama.cpp、LM Studio、OpenAI 互換エンドポイントも動作します。標準的なパターンは、オートコンプリート用の小さいモデル（小さい、高速—Qwen3-Coder 1.5B クラス）とチャット用のより大きいモデル（Qwen3-Coder 30B、DeepSeek-V3）を実行することです。',
          '**コードベースコンテキスト：** ローカルインデックス（TF-IDF + embeddings）はプロジェクトフォルダにあります。`@codebase`、`@file`、`@folder`、`@docs`、`@terminal`、およびカスタムプロバイダーはチャットパネルからインデックスにアクセスします。',
          '**編集モデル：** チャットでは、モデルがコードブロックを提案します。「Apply」をクリックすると、開いているファイルに対して diff し、変更を受け入れるか拒否します。インライン編集（Cmd/Ctrl+I on selection）は選択を所定の場所で再度実行します。両方のフローが書き込む前に差分プレビューを表示します。',
          '**光る場所：** 既に使用している IDE でのキーボード駆動の編集、編集ごとの認知的オーバーヘッドが低い、高速フィードバックループ。インストールを忘れるツール。',
          '**短所：** マルチファイルのリファクタリングではファイルごとに チャットを操作する必要があります。長時間実行される自律タスクは固有のイディオムではありません。Agent モードは改善していますが、プロジェクトの重力中心ではありません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'ステータス変更（2026年8月）：Continue.devはすでに活発な開発が行われていません。Cursorが2026年6月18日にContinueチームを買収し、最終リリースは2026年6月19日のv2.0.0、continuedev/continueリポジトリは現在読み取り専用です。拡張機能は今もインストールでき、ローカルモデルで動作し、Apache 2.0ライセンスにより入手可能な状態は続きます。ただし今後の更新はなく、プロバイダーAPIの変更によっていずれ動作しなくなります。終了時期が決まった実用ツールとして扱い、何年も依存する用途にはClineまたはAiderを選んでください。',
          },
          {
            type: 'tip',
            text: 'Continue.dev 設定で 2 つのモデルを実行します：小さいオートコンプリートモデル（Qwen3-Coder 1.5B at Q4_K_M は約 1.5 GB VRAM が必要）と大きいチャットモデル（Qwen3-Coder 30B Q4_K_M、約 17 GB）。分割すると、オートコンプリートレイテンシが 200 ms 未満に保たれ、チャットパネルは重要でない質問に役立ちます。',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline：自律エージェント選択',
        content:
          '**Cline はコーディングをエージェントタスクとして扱います。編集のシリーズではありません。** 目的を与えます。計画し、ファイルを読み、編集し、コマンドを実行し、各ステップの承認をリクエストします。',
        items: [
          '**インストールパス：** VS Code Marketplace に加え、IntelliJ、PyCharm、WebStorm、GoLand などに対応する JetBrains プラグイン（早期アクセス）。設定は拡張パネル内で GUI 駆動されます。プロバイダー、モデル、自動承認設定、カスタム指示。',
          '**ワークフロープリミティブ：** 明示的な Plan および Act モード付き自律エージェントループ。Plan モードはファイルを書き込まずにタスクについて理由を述べます。Act モードはツール呼び出しでプランを実行します。自動承認許可リストにツールを配置しない限り、ステップ間に承認ゲートが表示されます。',
          '**ローカルモデル設定：** OpenAI 互換エンドポイント。Ollama はワンクリック。llama.cpp または vLLM の場合、Cline を OpenAI 互換サーバー URL にポイントします。エージェントループはトークン集約的です。最低でも 32K コンテキストウィンドウを備えたモデルを予約します（Qwen3-Coder 30B at 32K、DeepSeek-V3 at 128K）。',
          '**ツールサーフェス：** `read_file`、`write_to_file`、`replace_in_file`、`execute_command`、`list_files`、`search_files`、`browser_action`、`ask_followup_question`、`attempt_completion`。セットは小さく、よく文書化されています。ツールスキーマはモデルが適切に出力する必要があるカスタム XML 形式を使用します。',
          '**編集モデル：** 数百行の下のファイルの場合、Cline はファイル全体を書き込みます。より大きいファイルの場合、明示的な検索ブロックと置換ブロック付き `replace_in_file` 操作を出力します。各書き込みの前にパネルに差分が表示されます。',
          '**光る場所：** マルチファイルのリファクタリング、「このテストが不安定なのはなぜ」の探索的なタスク、「3 つのレイヤーにタッチする機能を追加」ワークフロー。5 つ以上のファイル編集を含むタスクで最も強力です。',
          '**短所：** トークン消費が多い。完全なファイル内容は各読み取りで会話にストリーム配信されます。長いセッションは 32K コンテキストモデルを枯渇させます。非自明なタスクには 128K コンテキストモデルが推奨されます。ツール呼び出し信頼性は小さいモデル（7B クラス）で急激に低下します。不正な XML を出力し、ループは停止します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cline の自動承認許可リストは、有用なエージェントと退屈なエージェントの違いです。デフォルトで `read_file`、`list_files`、`search_files` を許可します。このコードベースのモデルを信頼するまで、`write_to_file`、`replace_in_file`、`execute_command` をゲートで保ちます。プロジェクトごとに厳しくまたは緩くします。',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider：Git ネイティブ選択',
        content:
          '**Aider は、会話ではなく、リポジトリを真実のソースとして扱う 3 つの中唯一のものです。** すべての編集は Git コミットとしてランディングします。undo は `git reset` です。チャット履歴は使い捨て。コミットログはアーティファクトです。',
        items: [
          '**インストールパス：** `pip install aider-chat` または `pipx install aider-chat`。CLI 呼び出し：`aider file1.py file2.py`（ファイルは会話にスコープされます）。`.aider.conf.yml` および フラグごとのオーバーライドを通じた設定。',
          '**ワークフロープリミティブ：** ターミナル最優先の会話編集。メッセージを入力します。Aider は差分を提案します。受け入れると、変更がコミットされます。`/add` および `/drop` がスコープ内のファイルを管理します。`/undo` は最後のコミットを取り消します。`/diff` は HEAD に対する最新の変更を表示します。',
          '**ローカルモデル設定：** LiteLLM を通じてアクセス可能な任意のモデル。Ollama、OpenAI 互換サーバー（llama.cpp、vLLM、LM Studio）、またはモデルプロバイダーに直接。`--model ollama_chat/qwen3-coder:30b` は典型的なローカル呼び出しです。',
          '**コードベースコンテキスト：** Tree-sitter リポジトリマップ。Aider はリポジトリを解析して定義（関数、クラス、メソッド）を作成し、スコープ内のファイルへの近接性によってランク付けし、サマリーをシステムプロンプトに含めます。マップは小さいリポジトリで約 1K–4K トークン、大きいリポジトリでそれ以上に適合します。`--map-tokens` がバジェットを制限します。',
          '**編集モデル：** 2 つの戦略。「Diff」モードはモデルが逐語的に生成する必要があります。検索と置換ブロック。外科的で低トークン、ただしモデルが検索ブロックを言い換えると壊れます。「全体」モードはファイル全体を書き直します。小さいファイルでは堅牢、大きいファイルでは費用がかかります。Aider は、モデルの既知の強さに合致するモデルごとのデフォルトを自動選択します。',
          '**光る場所：** コミットログですべてのステップを希望するリポジトリスケール変更。コードレビューが組み込まれたペアプログラミング（各コミットは個別のレビューユニット）。IDE 拡張が選択肢ではない SSH およびdevcontainer ワークフロー。',
          '**短所：** オートコンプリートなし。デフォルトではコード IDE プレビューなし（エディタの隣の VS Code ターミナルペーンで正常に動作しますが、統合されていません）。差分編集形式はモデル出力品質に敏感です。モデルが検索ブロックを再現する代わりに言い換える場合、編集は失敗し、ターミナルで再試行の試みが表示されます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '`auto-commits: true` を設定します（デフォルト）し、機能の終わりで Aider のコミットを squash するために `git rebase -i` を使用します。作業中の細粒度コミットは `/undo` の価値があります。squash 最終コミットはチームがレビューするものです。Aider はこの正確なパターンを文書化します。',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: '編集モデル：各ツールがコードを書く方法',
        content:
          '**編集モデルは、各ツールがどのように感じるかの最大の単一の決定要因です。** 同じモデル、同じタスク。3 つの非常に異なるアーティファクト。',
        image: '/images/coding-agent-edit-model-ja.svg',
        imageCaption: '編集モデルの信頼性：7Bモデルでは、Continue.devが最も寛容で、Aiderは不一致ブロックを拒否、ClineはXML不正でループ停止。30B+コーディングモデル（Qwen3-Coder、DeepSeek-V3）では3つすべて信頼性あり。',
        items: [
          '**Continue.dev** — オートコンプリート用：カーソルの周りの FIM トークンがインライン補完を生成します。チャット駆動編集用：モデルはフェンスされたコードブロックを返します。「Apply」は開いているファイルに対して差分を実行し、受け入れ/拒否のために提示します。インライン編集（選択に Cmd/Ctrl+I）モデルはその場で選択を書き直し、差分がその場に表示されます。',
          '**Cline** — すべての編集はツール呼び出しです。新しいファイルまたは完全な書き直しの場合は `write_to_file`、明示的な `<<<<<<< SEARCH` / `>>>>>>> REPLACE` ブロックを使用した外科的変更の場合は `replace_in_file`。ツール呼び出しはスキーマに対して検証されます。不正な形式は「ツールエラー」を取得し、エージェントは表示して再試行します。会話は構造化されたツール呼び出しとツール結果です。自由散文ではありません。',
          '**Aider** — 検索と置換の差分ブロックは単純な散文で レンダリングされ、CLI で解析されます。モデルは統合差分フェンスされたブロックのようなものを出力します。Aider は それを適用してコミットします。SEARCH ブロックがファイルと正確に一致しない場合、編集は拒否され、Aider はモデルに再試行を要求します。',
          '**7B クラスモデルでの信頼性ランキング：** Continue.dev > Aider > Cline。Continue.dev の「Apply」は許容的です。小さい言い換えは差分アルゴリズムによって調整されます。Aider はミスマッチした検索ブロックで直線的に拒否しますが、失敗は大きく、回復可能です。Cline の XML ツール形式は小さいモデルで最も壊れやすい。不正なツール呼び出しはループを停止します。',
          '**30B+ ツール呼び出しモデル（Qwen3-Coder 30B、DeepSeek-V3）でのランキング：** 3 つすべてが収束します。モデルは一貫して正確な差分ブロックと形式が正しいツール呼び出しを出力する能力を備えています。',
          'ツールが包むもの に関係なくコード生成を改善する構造化プロンプト技術については、[AI でより良いコードを書く](/ja/prompt-engineering/write-better-code-with-ai) を参照してください。',
        ],
      },
      undo: {
        id: 'undo',
        title: 'キャンセルとロールバック、および「エージェントは何をしましたか」という質問',
        content:
          '**undo は、必要な場合にのみ気付く派手ではない機能です。** 3 つのツールはすべて回復可能です。違いは、「これは間違いでした」と「間違いは消えました」の間の摩擦がどこにあるかです。',
        items: [
          '**Continue.dev** — 適用された編集は VS Code undo スタックに参加します。Cmd/Ctrl+Z はファイルごとに最新の適用を取り消します。マルチファイルのロールバックの場合、既存の Git ワークフローが重い荷物を担ぎます。ツール レベルの「このチェーン全体をキャンセルする」コマンドはありません。',
          '**Cline** — エージェント UI は各ステップをカードとして表示します。編集ごとの復帰はワンクリックです。カードはタスク期間を通じて永続化されます。タスクが終了した後、ロールバックは Git 経由です。Cline は自動コミットしないため、長いセッションの後、未コミットの変更のパイルが発生する可能性があります。',
          '**Aider** — `/undo` は最後のコミットを取り消します。さらに戻るには、繰り返します。すべての編集が個別のコミットであるため、粒度はステップバイステップの会話と一致します。`git reflog` は `/undo` が達成できないものすべてを回復します。',
          '**実用的な含意：** 20 分間エージェントが無人で実行されることに傾斜している場合、Aider はその後最も確認可能なアーティファクト（クリーンなコミットログ）を提供し、Cline はリアルタイムの最も判読可能な監査証跡（ステップごとのカード、コミットなし）を提供します。Continue.dev は全体を通じてキーボードに留まったと想定しています。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Cline セッションの場合、重大でないタスクを開始する前に `git stash` を実行します。エージェントが脱線した場合、`git stash drop` はファイルごとに復帰するよりも高速にクリーンアップします。Aider の場合、既存のコミットログはセーフティネット。何も余計にしない。',
          },
        ],
      },
      context: {
        id: 'context',
        title: 'コンテキストウィンドウ戦略：トークンはどこへ行くか',
        content:
          '**3 つのツールはトークンを異なる方法で費やします。** これは、より小さいコンテキストウィンドウ（32K 以下）を備えたモデルと重要でないリポジトリがある場合、最も重要なバジェット決定です。',
        image: '/images/coding-agent-context-strategy-ja.svg',
        imageCaption: 'コンテキストウィンドウ戦略：Continue.devはオンデマンドインデックス検索（最小32K）、Clineは完全ファイルストリーミング（マルチファイルタスクには128K推奨）、Aiderはtree-sitter repoマップ＋/add（最小32K）を使用。',
        items: [
          '**Continue.dev** — プロジェクト上の TF-IDF プラス埋め込みインデックス。取得はオンデマンドです。現在のチャットメッセージに関連するチャンクのみがプロンプトに着地します。`@codebase` がセマンティック検索をトリガーします。`@file path/to/x.ts` はファイルをリテラル的に注入します。トークン使用はリポジトリのサイズではなく、ピンで留めたものにスケーリングされます。',
          '**Cline** — 完全なファイル内容は各読み取りで会話にストリーム配信されます。500 行のファイルは約 3K–5K トークンを消費します。8 つのファイルにタッチするエージェントタスクは、推理が発生する前に 25K–40K トークンを通して燃焼します。推奨最小：32K コンテキストウィンドウ。128K は快適です。',
          '**Aider** — Tree-sitter リポジトリマップ（デフォルト約 2K トークン、`--map-tokens` で設定可能）に加えて、明示的に `/add` たファイルの内容。マップは定義のみのサマリーで、完全なコードではないため、ファイル ストリーミングよりもはるかに良くリポジトリサイズにスケーリングされます。スコープ外になったら `/drop` ファイル。',
          '**32K コンテキストモデルの実用的な含意：** Continue.dev と Aider はほとんどのリポジトリで快適に機能します。Cline は 128K コンテキストモデルに切り替わらない限り、5–6 個を超えるファイルにタッチするタスクでコンテキスト圧力をヒットし始めます。',
          '**128K コンテキストモデルの実用的な含意：** 3 つすべてが快適です。Cline のより重い消費は重要になり、決定要因はワークフロープリミティブに戻ります。',
          'コンテキストウィンドウの詳細な説明と、モデルが中文脈で情報を失う理由については、[コンテキストウィンドウ説明：AI が忘れる理由](/ja/prompt-engineering/context-windows-explained-why-ai-forgets) を参照してください。',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'ツール呼び出し信頼性はモデル特性です',
        content:
          '**ツール呼び出しの失敗は通常、ツールに誤り帰属されます。** 実際には、モデルが不正な呼び出しを出力し、ツールが厳密に検証し、ループは停止します。異なるツールの同じモデルは同じエラーモードを生成します。',
        items: [
          '**これらのツール（2026 年 5 月）に対して信頼できるツール呼び出しをするモデル：** Qwen3-Coder 30B（Cline の XML 形式に対してクラス最高）、DeepSeek-V3（大きなコンテキスト、マルチステップのプランで強い）、Llama 3.3 70B（遅いが信頼できる）、Codestral 22B（高速で、より小さい計画展望）。',
          '**困難なモデル：** 7B 未満、13B 未満のほとんどの汎用モデルはコーディング微調整なし、下限での Q4_K_M より厳しい量子化。症状：Cline の不正な XML、Aider の言い換えられた SEARCH ブロック、Continue.dev の開いているファイルと一致しないフェンスコード。',
          '**修正は、「ツール を切り替える」ことはめったにありません。** 「モデルを切り替える」または「量子化を上げる」です。Qwen3-Coder 30B at Q4_K_M は 3 つのツールすべてで信頼できるツール呼び出しをします。Llama 3.2 3B at Q4 は 3 つすべてで失敗します。',
          '**Continue.dev の Agent モード**は標準的な OpenAI ツール呼び出し JSON を使用します。ほとんどのコーディング微調整モデルがこれをうまく処理します。',
          '**Cline の XML 形式**は最も要求が厳しい。モデルは正確な XML 構造を生成する必要があります。多様な形式でトレーニングされたコーディング微調整モデル（Qwen3-Coder、DeepSeek Coder）がこれを処理します。汎用モデルはしばしば処理しません。',
          '**Aider には ツール呼び出しが厳密にはない。** 散文から検索と置換ブロックを解析します。「信頼性」の質問は「モデルが SEARCH ブロックを逐語的に再現しているか」になります。ほとんどのコーディング微調整 22B+ モデルはこれをうまく処理します。',
        ],
        callouts: [
          {
            type: 'note',
            text: '新しいローカルモデルを評価する場合、実際に使用するツールでテストし、汎用的なツール呼び出しベンチマークではテストしません。関連するシグナルは、日常のワークフローが停止するかどうかです。公開ツール呼び出しベンチマークで 85% スコアするモデルは、Cline 固有の XML を確実に出力しない場合、Cline タスクの半分を失敗させることができます。',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'IDE 統合とエディタの範囲',
        content:
          '**エディタの範囲は、3 つのツールが最も明らかに分岐する場所です。** これは、ほとんどの読者が実際に気にかけている次元です。また、10 分でテストするのが最も簡単です。',
        items: [
          '**Continue.dev** — VS Code Marketplace および JetBrains Marketplace。JetBrains ビルドは本物です（IntelliJ、PyCharm、GoLand、WebStorm など）で、VS Code ビルドと オートコンプリートとチャット機能の同等性があります。Cursor ユーザーは VS Code 拡張機能をインストールできます。動作は VS Code と一致します。',
          '**Cline** — VS Code Marketplace に加え、IntelliJ、PyCharm、WebStorm、GoLand、Android Studio をカバーする JetBrains プラグイン（早期アクセス）、さらに Cursor と Windsurf（いずれも VS Code のフォークで、公式テスト対象外）でも同一の拡張機能が動作します。JetBrains ビルドは VS Code ビルドより新しく、実績もまだ少ないです。',
          '**Aider** — ターミナル最優先。エディタの隣に座ることで任意のエディタと統合します。VS Code：統合ターミナルを開き、Aider を実行し、Aider がコミットしている間、エディタペーンで編集します。JetBrains：JetBrains ターミナルで同じパターン。Vim/Neovim：`:e!` と対になって Aider コミット後にリロードすると、これは生産的なフローです。Cursor：VS Code と同じです。',
          '**JetBrains ユーザーの実用的な含意：** Continue.dev と Aider が最も実績のある選択肢です。Cline の JetBrains プラグインも動作しますが早期アクセスなので、VS Code 版より粗さが残ります。',
          '**Vim/Neovim ユーザーの実用的な含意：** Aider は自然なフィット。Continue.dev には可変的な成熟度のコミュニティ Neovim 統合があります。公式なサーフェスは VS Code と JetBrains です。',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'ユースケース別ワークフロー適合性',
        content:
          '**最も有用なフレームは「どんな日を過ごしているか」です。** ツールを日に合わせて、その逆ではありません。',
        image: '/images/coding-agent-workflow-fit-ja.svg',
        imageCaption: 'ワークフロー適合性：Continue.devは自動補完とIDE内Q&A、Clineはコマンドアクセス付きマルチファイルリファクタリングと探索的デバッグ、Aiderはgitネイティブ変更・SSH・Vim/Neovimワークフローに最適。',
        columns: ['ユースケース', '最適なフィット', '理由'],
        rows: [
          {
            'ユースケース': 'オートコンプリート付きの既存ファイルに関数を追加',
            '最適なフィット': 'Continue.dev',
            '理由': 'FIM オートコンプリートは自然なプリミティブです。チャットは不要です',
          },
          {
            'ユースケース': 'エディタを離れずに「この関数は何をしますか」と質問する',
            '最適なフィット': 'Continue.dev',
            '理由': '`@file` 付き IDE 内チャットは最も低摩擦のパスです',
          },
          {
            'ユースケース': '5+ ファイル全体で機能をリファクタリング',
            '最適なフィット': 'Cline',
            '理由': 'ステップごとの承認付きネイティブマルチファイル編集',
          },
          {
            'ユースケース': '「このテストがぐらぐらしている理由」の探索的なバグハント',
            '最適なフィット': 'Cline',
            '理由': 'エージェントループはコマンドを実行し、ログを読み、反復処理します',
          },
          {
            'ユースケース': 'リポジトリ全体の名前変更または API 移行（確認可能なコミット付き）',
            '最適なフィット': 'Aider',
            '理由': 'すべての編集はコミットになります。確認と undo は簡単です',
          },
          {
            'ユースケース': 'SSH 経由でサーバーに接続し、IDE なしで作業',
            '最適なフィット': 'Aider',
            '理由': 'デフォルトではターミナルのみ',
          },
          {
            'ユースケース': 'Vim または Neovim デイリードライバー',
            '最適なフィット': 'Aider',
            '理由': 'ターミナル駆動編集と自然にペア',
          },
          {
            'ユースケース': 'JetBrains IDE（IntelliJ、GoLand、PyCharm）ユーザー',
            '最適なフィット': 'Continue.dev または Aider',
            '理由': '最も実績あり。Cline の JetBrains プラグインは早期アクセス',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: '判断フロー：どれを選ぶべきか',
        content: '**順序付きの 5 つの質問は、ほとんどの読者を正しい選択に導きます。**',
        items: [
          '**1. JetBrains、Vim、または SSH 経由で作業していますか？** → はい：JetBrains なら Continue.dev と Aider が実績のある選択肢（Cline にも JetBrains プラグインがありますが早期アクセス）。Vim/SSH なら Aider。Q4 にスキップしてください。いいえ：続ける。',
          '**2. 複数のファイルを 1 つのタスクで編集する自律エージェントを希望していますか？** → はい：Cline。いいえ：続ける。',
          '**3. オートコンプリートと IDE 統合チャットパネルを希望していますか？** → はい：Continue.dev。いいえ：続ける。',
          '**4. `git diff` を通じて変更をレビューし、すべての編集を自動的にコミットしますか？** → はい：Aider。いいえ：Continue.dev（デフォルト）。',
          '**5. まだ確実ではありませんか？** → Continue.dev で始めてください。最も低摩擦のインストール、おそらく既に使用しているエディタで動作し、後で端末ベースの作業用に Aider を追加するのは簡単です。Cline はワークフロー に追加するのが最も破壊的です。エージェントループを希望していることがわかるまで採用しないでください。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ローカルコーディングツールの選択におけるよくある間違い',
        items: [
          '**間違い 1：モデルの前にツールを選択する。** 「最高」のツールの 30B コーディング微調整モデルは、「最高」のツールの 7B 汎用モデルを凌駕します。最初にモデルを選択します。ツールは 2 番目の決定です。',
          '**間違い 2：Continue.dev でオートコンプリートとチャット用に単一のモデルを使用する。** オートコンプリートにはサブ 200ms レイテンシが必要です。チャットは秒を許容します。同じ設定で小さいオートコンプリートモデルと大きいチャットモデルを実行します。',
          '**間違い 3：Cline 自動承認を完全に開く。** `execute_command` オートアプルーブ付きモデルループは実害を与える可能性があります。このコードベースのモデルを信頼するまで、破壊的なツールをゲートで保ちます。',
          '**間違い 4：コードを言い換えるモデルで Aider を使用する。** モデルが SEARCH ブロックを逐語的に再現できない場合、すべての編集が失敗します。コーディング微調整 22B+（Qwen3-Coder、DeepSeek Coder、Codestral）を使用して信頼できる差分編集を行います。',
          '**間違い 5：モデル問題を修正するツールを切り替える。** Cline でツール呼び出しが失敗した場合、同じ理由で Continue.dev の Agent モードでもおそらく失敗します。最初にモデルを診断します。',
          '**間違い 6：マルチファイルタスクで 32K コンテキストモデルに対して Cline を実行する。** トークン消費が タスク中盤でバジェットを焼きます。重要でない Cline 作業には 128K コンテキストモデルを使用します。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[Continue.dev ドキュメント](https://docs.continue.dev/) — 公式セットアップガイド、モデル設定、`@` コンテキストプロバイダー、Agent モード参照。',
          '[Cline GitHub リポジトリ](https://github.com/cline/cline) — ソースコード、ツールスキーマ、Plan/Act モード動作、拡張アーキテクチャ。',
          '[Aider ドキュメント](https://aider.chat/) — 公式 CLI リファレンス、編集形式ドキュメント、リポジトリマップメカニクス、モデルごとの デフォルト。',
          '[Ollama モデルライブラリ](https://ollama.com/library) — 各ツール参照の利用可能なローカルモデルと量子化レベル。',
          '[Qwen3-Coder モデルカード](https://huggingface.co/Qwen/Qwen3-Coder-30B) — アーキテクチャ、サポートされるコンテキスト長、推奨コーディングモデルのツール呼び出しトレーニングデータ。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'VS Code ユーザーに最適なのはどれですか？',
            a: '3 つすべてが VS Code で動作しますが、Continue.dev と Cline が自然なフィットです。オートコンプリート優先と IDE 統合チャット用の Continue.dev。自律エージェントタスク用の Cline。Aider は VS Code 統合ターミナルから完璧に動作しますが、エディタサーフェスと統合されていません。その UI はターミナルです。',
          },
          {
            q: 'Cline は Cursor IDE をサポートしていますか？',
            a: 'Cursor は VS Code フォークで、VS Code 拡張機能を受け入れます。Cline は Cursor にインストールされて実行されます。拡張表面は同じです。Cline チームは公式に Cursor をターゲットとしていないため、エッジケース（特定の Cursor API、将来の Cursor の変更）は サポートの保証がありませんが、実際には、ユーザーは問題を報告しません。',
          },
          {
            q: 'Aider は Git なしで動作できますか？',
            a: 'はい、ただしそれを定義するワークフロープリミティブを失います。Aider は `--no-git` で非 Git ディレクトリで実行されます。編集は適用されますがコミットがないため、`/undo` は無効になり、ロールバックはセッション内のモデル diff 履歴に戻ります。重要でない作業の場合、開始前に Git リポジトリ（無視されたものでも）を初期化します。',
          },
          {
            q: 'マルチファイルリファクタリングで最高のものはどれですか？',
            a: '自律マルチファイル作業の場合 Cline。ファイルをまたいで計画し、必要に応じて読み込み、ステップごとの承認で編集します。確認可能なマルチファイル作業の場合 Aider。ファイルを明示的に指定し、各編集がコミットされることを希望しています。Continue.dev はファイルごとの手動操作を必要とします。マルチファイルのリファクタリングの最も弱い。',
          },
          {
            q: 'これら はローカル Ollama を標準搭載でサポートしていますか？',
            a: 'はい。Continue.dev は単一ブロック設定を備えたネイティブ Ollama プロバイダーを備えています。Cline はプロバイダードロップダウンに Ollama をリストしています。Aider は LiteLLM 経由で Ollama をサポートし、`--model ollama_chat/<model-name>` を使用します。Ollama は 3 つすべての最低摩擦のローカルバックエンドです。',
          },
          {
            q: 'Qwen3-Coder で最高のものはどれですか？',
            a: 'Qwen3-Coder 30B は 2026 年 5 月の 3 つのツール全体で信頼できます。Cline の XML ツール形式、Aider の検索と置換ブロック、Continue.dev のオートコンプリート + チャットワークフローを測定可能な劣化なく処理します。より小さい Qwen3-Coder バリアント（7B クラス）はツール呼び出しの信頼性が低く、Cline のエージェントループよりも Continue.dev のオートコンプリートのみモードで機能します。',
          },
          {
            q: 'Cursor のローカルモードでこれらを使用できますか？',
            a: 'Cursor の組み込み機能（Tab オートコンプリート、Cmd+K）は Cursor 独自のモデルルーティングを使用し、これらのツールではありません。Cursor でローカル LLM を使用するには、Cursor 内で VS Code 拡張機能として Continue.dev または Cline をインストールしてください。独自のプロバイダー設定をもたらし、Cursor の独立しています。Aider は Cursor の統合ターミナル内で、VS Code のターミナル内と同じ方法で実行されます。',
          },
          {
            q: '長いセッションで最も安定しているのはどれですか？',
            a: '破損する状態がないため Aider。すべての編集はコミット、セッションクラッシュはチャットのみを失い、作業は失われません。Continue.dev は長い IDE セッション全体で安定しています。Cline の長いセッションは、より小さいモデルのコンテキストウィンドウ圧力にぶつかる可能性があります。大きなリファクタリング間のタスクの再起動はこれを回避します。',
          },
          {
            q: 'これらはカスタムシステムプロンプトをサポートしていますか？',
            a: '3 つすべて。Continue.dev：`config.json` にモデルごとの `systemMessage`。Cline：拡張設定の「カスタム指示」フィールド。Aider：`--system-prompt` フラグまたは `.aider.conf.yml` のモデルごとのデフォルト。カスタムプロンプトは、Cline（Plan モード動作のステアリング）と Aider（コミット全体のコーディング スタイル適用）に特に役立ちます。',
          },
          {
            q: '日本の企業がローカルコーディングエージェントを導入する際、何を考慮すべきですか？',
            a: 'オンプレミス配置、データセキュリティ、ローカルモデルが関わるため、企業は METI ガイドラインに注意する必要があります。日本のコンテキストでは、Aider はターミナル最優先であるため、既存のインフラストラクチャに最初に統合する方が簡単です。Continue.dev は VS Code/JetBrains に既に投資している場合の選択肢です。Cline は自律的なリファクタリングワークフローに強力ですが、より高い計算コストです。データが組織内に留まり、外部 API に漏れないようにしてください。',
          },
          {
            q: 'Qwen3-Coder と DeepSeek Coder の日本での対応状況は？',
            a: 'Qwen3-Coder と DeepSeek Coder は両方とも Ollama、llama.cpp、vLLM を通じてローカルで利用可能です。Hugging Face から直接ダウンロード可能。日本の開発者コミュニティでの使用は増加していますが、Qwen3-Coder が信頼できるツール呼び出しでより高くランク付けされています。どちらも 30B バリアント、特に Q4_K_M 量子化が確実です。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[GitHub Copilot をローカル LLM に置き換える](/ja/power-local-llm/replace-github-copilot-with-local-llm) — より広い交換コンテキスト、コストとプライバシー数学を含む。',
          '[2026 年ベストローカルコーディングモデル](/ja/power-local-llm/best-local-coding-models-2026) — 方程式のモデル側：実際のベンチマーク上の Qwen3-Coder vs DeepSeek vs Codestral。',
          '[2026 年 MCP を備えたローカル AI エージェント](/ja/power-local-llm/local-ai-agents-with-mcp) — 上記のツールを超えた拡張ツール呼び出しを希望するユーザー向け。',
          '[2026 年ツール呼び出しのベストローカルモデル](/ja/power-local-llm/best-local-models-tool-calling-2026) — ツール呼び出し信頼性に関する隣接する技術的深さ。',
          '[llama.cpp vs Ollama vs vLLM](/ja/local-llms/llamacpp-vs-ollama-vs-vllm) — 3 つのツール下の推論エンジン層。',
          '[Power Local LLM ハブ](/power-local-llm) — 完全なガイドライブラリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-zh.webp',
    title: 'Continue.dev vs Cline vs Aider：2026 年本地编码代理对比',
    seoTitle: 'Continue.dev vs Cline vs Aider – 2026 年本地编码代理对比',
    intro: '**Cline 是一个自主的 VS Code 代理，可以计划、编辑多个文件并执行命令，具有明确的批准门控 — 最适合多文件重构和探索性的错误追踪。Aider 是一个以终端为先、Git 原生的 CLI，将每次编辑转换为具有外科级搜索和替换差异的提交 — 最适合全仓库工作和希望每次更改都反映在 `git log` 中的审阅者。按工作流原语（自动完成 vs 代理循环 vs Git 差异）选择，而不是按哪个工具听起来最强大。Continue.dev、Cline 和 Aider 是三个认真的开源编码工具，可以与本地 LLM 完美集成。它们不可互换：每一个都围绕不同的工作流原语构建 — 自动完成、自主代理循环或 Git 原生差异。首先按工作流选择，其次按模型选择，您可以避免 90% 的集成问题。更新：2026年12月16日，Cline宣布[加入Replit](https://cline.bot/announcement)。新账户注册已关闭，现有的Cline点数和ClinePass可使用至2027年1月15日，扩展仍以Apache 2.0开源。',
    metaDescription:
      'Continue.dev、Cline、Aider对比：三款支持本地LLM的AI编程助手。设置方法、自动补全、代理功能和编辑器支持全面评测。2026年本地开发工具选择指南。',
    twitterDescription:
      '三个本地编码工具，三个不同的工作流原语。Continue.dev 用于自动完成，Cline 用于自主代理，Aider 用于 Git 原生差异。按工作流的判决在内部。',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      '运行本地编码 LLM（Qwen3-Coder、DeepSeek Coder、Codestral、Llama 3.3）的开发者，需要选择适合其现有编辑器和项目工作流的工具。',
    readTime: '14 分钟阅读',
    educationalLevel: 'Advanced',
    primaryTerm: '本地编码代理',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      '2026 年最佳本地编码代理',
      '本地 llm 编码工具',
      'aider 本地 llm',
      'continue.dev 本地 llm',
    ],
    leadAnswerBlock:
      '**Continue.dev、Cline 和 Aider 用同一个本地模型解决不同的问题。Continue.dev 围绕自动完成和 IDE 集成的聊天面板构建 — 最适合在 VS Code 或 JetBrains 中进行"输入时编辑"工作流。**',
    quickAnswerTop: {
      zh: {
        question: '2026 年最好的本地编码代理是哪个：Continue.dev、Cline 还是 Aider？',
        answer:
          '如果您大部分时间都在 VS Code 或 JetBrains 中工作，并且想要自动完成加上可以访问您代码库的聊天面板，请选择 Continue.dev。如果您想要一个自主代理来计划、编辑多个文件并在步骤之间执行带批准门的命令，请选择 Cline — 最适合重构和探索性的错误追踪。如果您在终端中工作，并且希望每次编辑都作为单独的可审核的 git 提交进行，请选择 Aider。三个都可以完全离线对任何本地 LLM 端点（Ollama、llama.cpp、LM Studio、vLLM）工作。正确的选择是一个工作流决定，不是质量排名。 **Continue.dev 已停止开发：** 最终版本 v2.0.0（2026年6月）。仍可运行，但不再更新。',
        bullets: [
          'Continue.dev — 自动完成 + IDE 集成聊天。最适合想要在不离开编辑器的情况下进行增量编辑的 VS Code 和 JetBrains 用户。',
          'Cline — 具有计划/行动模式、工具调用和每步批准的自主代理。最适合多文件重构和错误追踪。',
          'Aider — 具有 Git 原生提交和搜索-替换差异的终端 CLI。最适合可审核和可撤销的全仓库工作。',
          '三个都适用于任何 OpenAI 兼容的本地端点 — Ollama 是最简单的路径，llama.cpp 和 vLLM 通过提供商配置支持。',
          '工作流适配性优于原始能力。强迫一个终端优先的开发者进入 Cline（或一个仅 VS Code 的开发者进入 Aider）花费的时间比工具能节省的更多。',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: '关键要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '比较表', anchor: '#comparison-table' },
      { label: '应该选择哪一个', anchor: '#which-one' },
      { label: 'Continue.dev：深度解析', anchor: '#continue-dev' },
      { label: 'Cline：深度解析', anchor: '#cline' },
      { label: 'Aider：深度解析', anchor: '#aider' },
      { label: '编辑模型：每个工具如何编写代码', anchor: '#edit-model' },
      { label: '撤销和回滚', anchor: '#undo' },
      { label: '上下文窗口策略', anchor: '#context' },
      { label: '工具调用可靠性', anchor: '#tool-calls' },
      { label: 'IDE 集成', anchor: '#ide-integration' },
      { label: '按用例划分的工作流适合度', anchor: '#workflow-fit' },
      { label: '决策树', anchor: '#decision-tree' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '资源', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: '以下幻灯片涵盖：Continue.dev、Cline和Aider作为本地编码工具的区别（自动补全 vs 自主智能体 vs git原生差异对比），功能对比表，按工具和模型规模划分的编辑模型可靠性，上下文窗口策略（32K vs 128K），IDE集成（VS Code、JetBrains、Vim/SSH），以及选择工具时的6个常见错误。可将PDF下载为本地编码智能体参考卡。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev** 是自动完成优先：具有 FIM（Fill-in-the-Middle）补全、IDE 集成的聊天侧边栏和 `@` 上下文提供者（代码库、文件、文档、终端）的 VS Code 和 JetBrains 扩展。本地模型的最接近的开源 Copilot 类似物。 **已停止开发：** 最终版本 v2.0.0（2026年6月）。仍可运行，但不再更新。',
          '**Cline** 是代理优先：具有明确的计划和行动模式、工具调用循环（read_file、write_to_file、execute_command、browser_action）和每个步骤的批准门的 VS Code 扩展。设计为在多个文件中自主运行。',
          '**Aider** 是 Git 优先：一个终端 CLI，维护 tree-sitter 仓库地图，通过搜索和替换差异块编辑文件，并提交每项更改。撤销是 `git reset` — 三个中最可审核的工作流。',
          '三个都讲 OpenAI 兼容端点。**Ollama** 是最流畅的本地后端；**llama.cpp** 和 **vLLM** 通过提供商设置或像 LiteLLM 这样的代理工作。',
          '**工具调用可靠性**取决于模型，而不是工具。Qwen3-Coder 30B 和 DeepSeek-V3 是 2026 年 5 月最可靠的工具调用者；较小的模型（7B 类）无论哪个工具包装它们都会定期发出格式错误的工具调用。',
          '**上下文窗口策略**差异很大：Continue.dev 依靠嵌入式代码库索引和 `@` 固定的上下文，Cline 将完整文件内容流传输到对话中（高令牌使用），Aider 使用 tree-sitter 仓库地图加上显式的 `/add` 和 `/drop` 以保持工作集较小。',
          '对于单个开发者，**工作流适应**比任何基准更主导结果。您实际保持打开的工具是您应该选择的工具。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**Continue.dev** — 自动完成 + 聊天，VS Code 和 JetBrains，三个中最低摩擦的安装。 **已停止开发：** 最终版本 v2.0.0（2026年6月）。仍可运行，但不再更新。',
          '**Cline** — 具有批准门的自主代理，仅 VS Code，最高能力和最高令牌使用。',
          '**Aider** — 终端 CLI，Git 原生提交，每次编辑都可通过 Git 审核和撤销。',
          '三个都对相同的本地后端运行 — **Ollama** 是最流畅的路径；**llama.cpp** 和 **vLLM** 也通过 OpenAI 兼容配置工作。',
          '**工具调用可靠性是一个模型属性，不是工具属性。** Qwen3-Coder 30B 和 DeepSeek-V3 在三个中都可靠；7B 类模型在三个中都失败。',
          '**上下文预算：** Continue.dev 和 Aider 在 32K 上下文模型上舒适地工作；Cline 对于非平凡的多文件任务需要 **128K**。',
          '**按编辑器选择：** JetBrains → Continue.dev 或 Aider。Vim/Neovim 或 SSH → Aider。自动完成繁重的日子的 VS Code → Continue.dev。多文件重构的 VS Code → Cline。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Continue.dev、Cline 和 Aider 2026 年的比较',
        content:
          '三个工具都是开源的，免费运行，可以与任何本地 LLM 端点一起使用。下面的结构差异决定了哪一个适合您的工作流。',
        image: '/images/coding-agent-comparison-zh.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider：Continue.dev适合VS Code/JetBrains自动补全（32K上下文），Cline适合VS Code自主多文件智能体（推荐128K），Aider适合终端git原生提交（32K上下文）。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev 是 Copilot 风格的自动完成，Cline 是跨文件编辑的自主代理，Aider 是将每次编辑提交到 Git 的终端工具 — 按工作流选择，不按基准选择。',
          },
          {
            type: 'plain-terms',
            text: '三个免费工具，相同的本地模型，三个完全不同的工作流。Continue.dev 感觉像 Copilot — 在您的编辑器中按 Tab 接受建议。Cline 感觉像一个您监督的初级开发者 — 在您批准每个步骤时跨文件计划和编辑。Aider 感觉像在终端中进行对工作 — 您说话，它提交。尝试与您已有的工作方式相匹配的那个。',
          },
        ],
        columns: ['功能', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            '功能': '主要表面',
            'Continue.dev': 'VS Code 和 JetBrains 扩展',
            'Cline': 'VS Code 扩展 + JetBrains（早期访问）',
            'Aider': '终端 CLI（任何编辑器在旁边）',
          },
          {
            '功能': '工作流原语',
            'Continue.dev': '自动完成 + IDE 集成聊天',
            'Cline': '具有批准门的自主代理循环',
            'Aider': 'Git 原生差异编辑，每次更改一个提交',
          },
          {
            '功能': '编辑模型',
            'Continue.dev': '内联 FIM + 从聊天应用到文件',
            'Cline': '工具调用（read_file、write_to_file、replace_in_file）',
            'Aider': '搜索和替换差异块；小文件的"整体"模式',
          },
          {
            '功能': '多文件编辑',
            'Continue.dev': '手动：聊天建议，您按文件应用',
            'Cline': '原生：代理在一个任务中跨文件编辑',
            'Aider': '原生：在提示中命名文件，编辑在一个提交中着陆',
          },
          {
            '功能': '撤销 / 回滚',
            'Continue.dev': '应用的编辑上的 VS Code 撤销堆栈',
            'Cline': '代理 UI 中每次编辑的回复；硬回滚使用 Git',
            'Aider': '`/undo` 取消最后一次提交；完整的 git 历史下方',
          },
          {
            '功能': '工具调用协议',
            'Continue.dev': 'Agent 模式下的 OpenAI 工具（function-calling）',
            'Cline': '具有严格模式的自定义 XML 工具块',
            'Aider': '没有工具调用；提示模型发出差异块',
          },
          {
            '功能': '代码库上下文',
            'Continue.dev': '本地索引（TF-IDF + embeddings）+ `@` 提供者',
            'Cline': '将完整文件内容流传输到对话中',
            'Aider': 'Tree-sitter 仓库地图 + 手动 `/add` 和 `/drop`',
          },
          {
            '功能': '批准 / 安全',
            'Continue.dev': '每次应用前的差异预览',
            'Cline': '每步批准；自动批准允许列表可配置',
            'Aider': '终端中的差异预览；提交步骤是自动的',
          },
          {
            '功能': '最适合',
            'Continue.dev': '输入时编辑、IDE 集成聊天、自动完成繁重的日子',
            'Cline': '多文件重构、探索性调试、仓库任务',
            'Aider': '可审核的全仓库更改、终端驱动的工作流',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '应该选择哪一个',
        content:
          '**正确的工具由您的编辑器、对自主编辑的容限和如何审核更改决定。** 使用此快捷方式。',
        image: '/images/coding-agent-which-one-zh.svg',
        imageCaption: '选择哪个本地编程工具：Continue.dev适合自动补全和IDE内聊天（VS Code+JetBrains），Cline适合多文件智能体循环和命令执行，Aider适合git原生终端工作流和SSH环境。',
        columns: ['您的情况', '选择'],
        rows: [
          { '您的情况': '我大部分时间都在 VS Code 或 JetBrains IDE 中工作，想要 Copilot 风格的自动完成', '选择': 'Continue.dev' },
          { '您的情况': '我想要一个聊天侧边栏可以访问我的代码库，无需手动文件上传', '选择': 'Continue.dev' },
          { '您的情况': '我想要一个代理来计划跨多个文件的重构并在每个步骤前询问', '选择': 'Cline' },
          { '您的情况': '我想要模型能够执行命令并读取终端输出作为其循环的一部分', '选择': 'Cline' },
          { '您的情况': '我通过 `git diff` 审核更改并希望所有编辑都自动提交', '选择': 'Aider' },
          { '您的情况': '我通过 SSH 工作或在以终端为先的设置中工作', '选择': 'Aider' },
          { '您的情况': '我偶尔需要三个工作流 — 首先选择最简单的', '选择': '从 Continue.dev 开始；当您需要 Git 原生差异时添加 Aider' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev：自动完成优先的选择',
        content:
          '**Continue.dev 是本地模型的最接近的开源 GitHub Copilot 类似物。** 主要表面是编辑器：打字时的 Tab 补全加上懂代码库的聊天侧边栏。',
        items: [
          '**安装路径：** VS Code Marketplace 和 JetBrains Marketplace。配置在 `~/.continue/config.json`（或 `config.yaml`）中；模型定义、自动完成设置和 `@` 上下文提供者都在那里。',
          '**工作流原语：** 通过 FIM（Fill-in-the-Middle）的自动完成加上 IDE 集成的聊天侧边栏。聊天面板可以直接将编辑应用到打开的文件；Agent 模式为多步任务添加工具调用循环。',
          '**本地模型设置：** 原生 Ollama 支持是一个配置块。llama.cpp、LM Studio 和任何 OpenAI 兼容端点也可以工作。标准模式是运行用于自动完成的小型模型（小、快 — Qwen3-Coder 1.5B 类）和用于聊天的较大型模型（Qwen3-Coder 30B、DeepSeek-V3）。',
          '**代码库上下文：** 本地索引（TF-IDF + embeddings）在您的项目文件夹中。`@codebase`、`@file`、`@folder`、`@docs`、`@terminal` 和自定义提供者从聊天面板访问索引。',
          '**编辑模型：** 在聊天中，模型建议一个代码块；点击"应用"就会对打开的文件进行差异并显示它供您接受或拒绝。内联编辑（选择上的 Cmd/Ctrl+I）在原地重写选择。两个流都在任何写入前显示差异预览。',
          '**发光处：** 您已在使用的 IDE 中键盘驱动的编辑、每次编辑的认知开销低、快速反馈循环。您忘记安装的工具。',
          '**不足处：** 多文件重构需要您按文件驱动聊天。长期运行的自主任务不是其原生习语 — Agent 模式在改进，但不是项目的重力中心。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '状态变更（2026年8月）：Continue.dev 已不再积极开发。Cursor 于2026年6月18日收购了 Continue 团队，最终版本为2026年6月19日发布的 v2.0.0，continuedev/continue 仓库现已设为只读。该扩展仍可安装并配合本地模型运行，Apache 2.0 许可证也保证它继续可获取——但不会再有更新，供应商 API 的变化最终会使其失效。请将其视为有明确终止日期的可用工具；凡是需要长期依赖的场景，请选择 Cline 或 Aider。',
          },
          {
            type: 'tip',
            text: '在您的 Continue.dev 配置中运行两个模型：小型自动完成模型（Qwen3-Coder 1.5B at Q4_K_M 需要约 1.5 GB VRAM）和较大的聊天模型（Qwen3-Coder 30B Q4_K_M，约 17 GB）。分割使自动完成延迟保持在 200 毫秒以下，同时保持聊天面板对非平凡问题有用。',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline：自主代理选择',
        content:
          '**Cline 将编码视为代理任务，而不是一系列编辑。** 您给它一个目标；它计划、读取文件、编辑它们、执行命令并要求您批准每个步骤。',
        items: [
          '**安装路径：** VS Code Marketplace，外加覆盖 IntelliJ、PyCharm、WebStorm、GoLand 等的 JetBrains 插件（早期访问）。配置在扩展面板内由 GUI 驱动 — 提供者、模型、自动批准设置、自定义指令。',
          '**工作流原语：** 具有明确的计划和行动模式的自主代理循环。计划模式推理任务而不编写文件；行动模式用工具调用执行计划。除非您将工具放在自动批准允许列表上，否则步骤之间会出现批准门。',
          '**本地模型设置：** 任何 OpenAI 兼容端点。Ollama 是一键。对于 llama.cpp 或 vLLM，将 Cline 指向 OpenAI 兼容服务器 URL。代理循环是令牌密集的 — 预留至少 32K 上下文窗口的模型（Qwen3-Coder 30B at 32K、DeepSeek-V3 at 128K）。',
          '**工具表面：** `read_file`、`write_to_file`、`replace_in_file`、`execute_command`、`list_files`、`search_files`、`browser_action`、`ask_followup_question`、`attempt_completion`。集合很小，文档齐全；工具模式使用模型必须正确输出的自定义 XML 格式。',
          '**编辑模型：** 对于数百行以下的文件，Cline 编写整个文件。对于较大的文件，它发出具有显式搜索和替换块的 `replace_in_file` 操作。差异在每次写入前显示在面板中。',
          '**发光处：** 多文件重构、"为什么这个测试不稳定"的探索性任务、"添加接触三个层的功能"工作流。三个中对 5+ 文件编辑任务最强大。',
          '**不足处：** 令牌消费很高 — 完整文件内容在每次读取时流传输到对话中。长期会话耗尽 32K 上下文模型；对于非平凡任务建议使用 128K 上下文模型。工具调用可靠性在较小型号（7B 类）上严重退化 — 它们发出格式错误的 XML 并且循环停止。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cline 的自动批准允许列表是有用的代理和繁琐代理的区别。默认允许 `read_file`、`list_files` 和 `search_files`；在您信任此代码库上的模型之前保持 `write_to_file`、`replace_in_file` 和 `execute_command` 门控。按项目收紧或放松。',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider：Git 原生选择',
        content:
          '**Aider 是三个中唯一将您的仓库视为真实来源而不是对话的。** 每次编辑都作为 Git 提交着陆。撤销是 `git reset`。聊天历史是一次性的；提交日志是工件。',
        items: [
          '**安装路径：** `pip install aider-chat` 或 `pipx install aider-chat`。CLI 调用：`aider file1.py file2.py`（文件的范围限于对话）。通过 `.aider.conf.yml` 和每个标志的覆盖进行配置。',
          '**工作流原语：** 以终端为先的对话编辑。输入提示；Aider 建议差异；如果您接受，更改将被提交。`/add` 和 `/drop` 管理范围内的文件。`/undo` 取消最后一次提交。`/diff` 显示对 HEAD 的最新更改。',
          '**本地模型设置：** 通过 LiteLLM 可访问的任何模型 — Ollama、OpenAI 兼容服务器（llama.cpp、vLLM、LM Studio）或直接模型提供商。`--model ollama_chat/qwen3-coder:30b` 是典型的本地调用。',
          '**代码库上下文：** Tree-sitter 仓库地图。Aider 解析您的仓库获取定义（函数、类、方法），通过与范围内文件的接近度对其进行排名，并将摘要包含在系统提示中。地图适合小型仓库约 1K–4K 令牌，大型仓库更多 — `--map-tokens` 限制预算。',
          '**编辑模型：** 两种策略。"差异"模式发出模型必须逐字生成的搜索和替换块。外科，低令牌，但如果模型改述搜索块会破裂。"整体"模式重写整个文件 — 小文件上健壮，大文件上昂贵。Aider 自动选择每个模型的默认值与模型的已知优势相匹配。',
          '**发光处：** 全仓库更改，您希望每个步骤都在提交日志中；代码审查内置的对工作（每个提交是离散的审查单元）；IDE 扩展不是选择的 SSH 和 devcontainer 工作流。',
          '**不足处：** 没有自动完成。默认情况下没有 IDE 内预览（在编辑器旁的 VS Code 终端窗格中正常工作，但未集成）。差异编辑格式对模型输出质量敏感 — 一个改述搜索块而不是重现搜索块的模型会失败编辑，您会在终端中看到重试尝试。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '设置 `auto-commits: true`（默认值）并使用 `git rebase -i` 在功能结束时压缩 Aider 的提交。工作中的细粒度提交对 `/undo` 有价值；压缩最终提交是您的团队审查的内容。Aider 记录此确切的模式。',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: '编辑模型：每个工具如何编写代码',
        content:
          '**编辑模型是每个工具感觉如何的最大单一决定因素。** 相同的模型，相同的任务 — 三个非常不同的工件。',
        image: '/images/coding-agent-edit-model-zh.svg',
        imageCaption: '编辑模式可靠性：7B模型上，Continue.dev最宽容，Aider拒绝不匹配块，Cline因XML格式错误停滞；30B+编程模型（Qwen3-Coder、DeepSeek-V3）上，三者均可靠。',
        items: [
          '**Continue.dev** — 对于自动完成：光标周围的 FIM 令牌产生内联补全。对于聊天驱动的编辑：模型返回围栏代码块；"应用"对打开的文件进行差异并将其显示为接受/拒绝。对于内联编辑（选择上的 Cmd/Ctrl+I）：模型在原地重写选择，差异显示在原地。',
          '**Cline** — 每次编辑都是工具调用。新文件或完全重写的 `write_to_file`，具有显式 `<<<<<<< SEARCH` / `>>>>>>> REPLACE` 块的外科更改的 `replace_in_file`。工具调用对模式进行验证；格式错误的工具调用获得"工具错误"，代理看到并重试。对话是结构化的工具调用和工具结果。不是自由散文。',
          '**Aider** — 搜索和替换差异块呈现为简单散文，在 CLI 中解析。模型发出类似统一差异围栏块的内容。Aider 应用它并提交。如果搜索块与文件不完全匹配，编辑被拒绝，Aider 要求模型重试。',
          '**7B 类模型上的可靠性排名：** Continue.dev > Aider > Cline。Continue.dev 的"应用"是容限的。小的改述通过差异算法进行调整。Aider 在不匹配的搜索块上直线拒绝，但失败是响亮和可恢复的。Cline 的 XML 工具格式在小型号上最脆弱 — 格式错误的工具调用停止循环。',
          '**30B+ 工具调用模型（Qwen3-Coder 30B、DeepSeek-V3）上的排名：** 三个都收敛 — 模型具有一致地输出精确差异块和格式正确工具调用的能力。',
          '对于改进代码生成的结构化提示技术（无论哪个工具包装它们），请参见 [用 AI 写更好的代码](/zh/prompt-engineering/write-better-code-with-ai)。',
        ],
      },
      undo: {
        id: 'undo',
        title: '撤销、回滚和"代理刚刚做了什么"的问题',
        content:
          '**撤销是您只在需要时才注意到的无光彩特性。** 三个工具都可恢复；不同之处在于"这是一个错误"和"错误消失"之间有多少摩擦。',
        items: [
          '**Continue.dev** — 应用的编辑加入 VS Code 撤销堆栈。Cmd/Ctrl+Z 撤销每个文件上最近的应用。对于多文件回滚，您现有的 Git 工作流承担重任。没有工具级别的"撤销此整个对话"命令。',
          '**Cline** — 代理 UI 将每个步骤显示为一张卡片；每次编辑回复是一键点击。卡片在任务期间持久化。任务结束后，回滚通过 Git — Cline 不自动提交，因此在长期会话后，您可能有未提交更改的堆。',
          '**Aider** — `/undo` 取消最后一次提交；重复以进一步回溯。因为每次编辑都是单独的提交，粒度与逐步对话相匹配。`git reflog` 恢复 `/undo` 无法进行的任何操作。',
          '**实际含义：** 如果您倾向于让代理无人监视运行 20 分钟，Aider 之后给您最可审核的工件（干净的提交日志），Cline 给您最可读的在进行中的审计跟踪（每步卡，但没有提交）。Continue.dev 假设您始终保持在键盘。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于 Cline 会话，在开始非平凡任务前运行 `git stash`。如果代理出轨，`git stash drop` 比按文件回复清理得更快。对于 Aider，现有的提交日志是安全网 — 不要做任何额外的事情。',
          },
        ],
      },
      context: {
        id: 'context',
        title: '上下文窗口策略：令牌去哪里',
        content:
          '**三个工具以不同的方式花费令牌。** 这是当您拥有较小上下文窗口（32K 或更低）的模型和非平凡仓库时最重要的预算决定。',
        image: '/images/coding-agent-context-strategy-zh.svg',
        imageCaption: '上下文窗口策略：Continue.dev使用按需索引检索（最低32K），Cline流式传输完整文件（多文件任务推荐128K），Aider使用tree-sitter repo地图加显式/add（最低32K）。',
        items: [
          '**Continue.dev** — 项目上的 TF-IDF 加 embeddings 索引。检索是按需的：只有与当前聊天消息相关的块着陆在提示中。`@codebase` 触发语义搜索；`@file path/to/x.ts` 按字面注入文件。令牌使用按您固定的内容缩放，而不是仓库的大小。',
          '**Cline** — 完整文件内容在每次读取时流传输到对话中。500 行文件消耗约 3K–5K 令牌；接触 8 个文件的代理任务在任何推理之前燃烧 25K–40K 令牌。推荐最小：32K 上下文窗口；128K 舒适。',
          '**Aider** — Tree-sitter 仓库地图（默认约 2K 令牌，通过 `--map-tokens` 可配置）加上显式 `/add` 的文件的内容。地图是仅定义的摘要，不是完整代码，因此与仓库大小的比例远好于流传输文件。范围外时 `/drop` 文件。',
          '**32K 上下文模型的实际含义：** Continue.dev 和 Aider 在大多数仓库上舒适地工作；Cline 开始对接触 5–6 个文件以上的任务施加上下文压力，除非您切换到 128K 上下文模型。',
          '**128K 上下文模型的实际含义：** 三个都舒适。Cline 的更重消费停止重要；决定因素回归到工作流原语。',
          '对于上下文窗口的深入解释和为什么模型在中文脉络中丢失信息，请参见 [上下文窗口解释：为什么 AI 忘记](/zh/prompt-engineering/context-windows-explained-why-ai-forgets)。',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: '工具调用可靠性是一个模型属性',
        content:
          '**工具调用失败通常被错误地归咎于工具。** 实际上，模型发出格式错误的调用，工具严格验证，循环停止。不同工具中的相同模型会产生相同的失败模式。',
        items: [
          '**对这些工具可靠地进行工具调用的模型（2026 年 5 月）：** Qwen3-Coder 30B（Cline 的 XML 格式最好的），DeepSeek-V3（大上下文，多步计划强），Llama 3.3 70B（慢但可靠），Codestral 22B（快，较小的计划视野）。',
          '**困难的模型：** 7B 以下，13B 以下的大多数通用模型没有编码微调，下端比 Q4_K_M 更严格的量子化。症状：Cline 中格式错误的 XML、Aider 中改述的搜索块、Continue.dev 中与打开文件不匹配的围栏代码。',
          '**修复很少是"切换工具"。** 这是"切换模型"或"提高量子化"。Qwen3-Coder 30B at Q4_K_M 在三个工具中进行可靠的工具调用。Llama 3.2 3B at Q4 在三个中都失败。',
          '**Continue.dev 的 Agent 模式**使用标准的 OpenAI 工具调用 JSON。大多数编码微调模型很好地处理这个。',
          '**Cline 的 XML 格式**是最苛刻的 — 模型必须生成精确的 XML 结构。在多种格式上训练的编码微调模型（Qwen3-Coder、DeepSeek Coder）处理这个；通用模型通常不处理。',
          '**Aider 没有工具调用，严格来说** — 它从散文中解析搜索和替换块。"可靠性"问题变为"模型是否按字面重现搜索块"，大多数编码微调 22B+ 模型都做得很好。',
        ],
        callouts: [
          {
            type: 'note',
            text: '评估新的本地模型时，在您实际使用的工具中测试它，而不是在通用工具调用基准中。相关信号是您的日常工作流是否停止。在公开工具调用基准上得分 85% 的模型如果不可靠地发出 Cline 特定的 XML，仍然可能失败您一半的 Cline 任务。',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'IDE 集成和编辑器覆盖范围',
        content:
          '**编辑器范围是三个工具最明显分散的地方。** 这是大多数读者实际关心的维度；这也是最容易在 10 分钟内测试的。',
        items: [
          '**Continue.dev** — VS Code Marketplace 和 JetBrains Marketplace。JetBrains 构建是真实的（IntelliJ、PyCharm、GoLand、WebStorm 等），与 VS Code 构建的自动完成和聊天特性具有同等地位。Cursor 用户可以安装 VS Code 扩展；行为与 VS Code 相匹配。',
          '**Cline** — VS Code Marketplace，外加覆盖 IntelliJ、PyCharm、WebStorm、GoLand、Android Studio 的 JetBrains 插件（早期访问），以及 Cursor 和 Windsurf（两者都是 VS Code 分叉，均未经官方测试）中相同的扩展界面。JetBrains 版本比 VS Code 版本更新，经过的实际检验也更少。',
          '**Aider** — 以终端为先；通过坐在编辑器旁边与任何编辑器集成。VS Code：打开集成终端，运行 Aider，在编辑器窗格中编辑，同时 Aider 提交。JetBrains：JetBrains 终端中的相同模式。Vim/Neovim：与 `:e!` 配对以在 Aider 提交后重新加载，这是一个生产性的流程。Cursor：与 VS Code 相同。',
          '**JetBrains 用户的实际含义：** Continue.dev 和 Aider 仍是最成熟的选择；Cline 的 JetBrains 插件现在也能用，但仍是早期访问版本 —— 比 VS Code 扩展更多毛边。',
          '**Vim/Neovim 用户的实际含义：** Aider 是自然适配。Continue.dev 有社区 Neovim 集成，成熟度各不相同；官方表面是 VS Code 和 JetBrains。',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: '按用例划分的工作流适合度',
        content:
          '**最有用的框架是"您在度过什么样的一天"。** 使工具适配日，而不是相反。',
        image: '/images/coding-agent-workflow-fit-zh.svg',
        imageCaption: '工作流适配：Continue.dev适合自动补全和IDE内问答；Cline适合多文件重构和带命令访问的探索性调试；Aider适合git原生更改、SSH和Vim/Neovim工作流。',
        columns: ['用例', '最佳选择', '为什么'],
        rows: [
          {
            '用例': '使用自动完成向现有文件添加函数',
            '最佳选择': 'Continue.dev',
            '为什么': 'FIM 自动完成是自然原语；不需要聊天',
          },
          {
            '用例': '在不离开编辑器的情况下询问"此函数做什么"',
            '最佳选择': 'Continue.dev',
            '为什么': '`@file` 的 IDE 内聊天是最低摩擦的路径',
          },
          {
            '用例': '跨 5+ 个文件重构功能',
            '最佳选择': 'Cline',
            '为什么': '具有每步批准的原生多文件编辑',
          },
          {
            '用例': '"为什么此测试不稳定"探索性错误追踪',
            '最佳选择': 'Cline',
            '为什么': '代理循环执行命令、读取日志、迭代',
          },
          {
            '用例': '使用可审核提交的全仓库重命名或 API 迁移',
            '最佳选择': 'Aider',
            '为什么': '每次编辑变成提交；审查和撤销很容易',
          },
          {
            '用例': 'SSH 到服务器，没有 IDE 的工作',
            '最佳选择': 'Aider',
            '为什么': '根据设计，仅终端',
          },
          {
            '用例': 'Vim 或 Neovim 日常驱动',
            '最佳选择': 'Aider',
            '为什么': '自然配对终端驱动的编辑',
          },
          {
            '用例': 'JetBrains IDE（IntelliJ、GoLand、PyCharm）用户',
            '最佳选择': 'Continue.dev 或 Aider',
            '为什么': '最成熟；Cline 的 JetBrains 插件仍是早期访问',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: '决策树：应该选择哪一个',
        content: '**按顺序的五个问题可以将大多数读者引导到正确的选择。**',
        items: [
          '**1. 您在 JetBrains、Vim 或通过 SSH 工作吗？** → 是：JetBrains 用户首选 Continue.dev 和 Aider（最成熟；Cline 也有 JetBrains 插件，但仍是早期访问）；Vim/SSH 用户选 Aider。跳到 Q4。否：继续。',
          '**2. 您想要一个在一个任务中编辑多个文件的自主代理吗？** → 是：Cline。否：继续。',
          '**3. 您想要自动完成加上 IDE 集成聊天面板吗？** → 是：Continue.dev。否：继续。',
          '**4. 您通过 `git diff` 审核更改并希望所有编辑都自动提交吗？** → 是：Aider。否：Continue.dev（默认）。',
          '**5. 仍然不确定吗？** → 从 Continue.dev 开始。这是最低摩擦的安装，可以在您可能已在使用的编辑器中工作，稍后添加 Aider 用于终端驱动的工作很简单。Cline 是添加到工作流中最具破坏性的；仅当您知道您想要代理循环时采用它。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '选择本地编码工具时的常见错误',
        items: [
          '**错误 1：在模型之前选择工具。** "最佳"工具中的 30B 编码微调模型胜过"最佳"工具中的 7B 通用模型。首先选择模型；工具是第二个决定。',
          '**错误 2：在 Continue.dev 中为自动完成和聊天使用单一模型。** 自动完成需要 sub-200ms 延迟；聊天可以容忍秒数。在同一配置中运行小自动完成模型和大聊天模型。',
          '**错误 3：让 Cline 自动批准完全开放。** 具有 `execute_command` 自动批准的模型循环可能造成真实伤害。在您信任此代码库上的模型之前保持破坏性工具门控。',
          '**错误 4：在改述代码的模型上使用 Aider。** 如果模型无法逐字重现搜索块，每次编辑都失败。对于可靠的差异编辑，使用编码微调 22B+（Qwen3-Coder、DeepSeek Coder、Codestral）。',
          '**错误 5：切换工具以修复模型问题。** 如果工具调用在 Cline 中失败，它们在 Continue.dev 的 Agent 模式中可能也会因相同原因失败。首先诊断模型。',
          '**错误 6：对多文件任务在 32K 上下文模型上运行 Cline。** 令牌消费在任务中途燃烧通过预算。对于非平凡的 Cline 工作，使用 128K 上下文模型。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资源',
        items: [
          '[Continue.dev 文档](https://docs.continue.dev/) — 官方设置指南、模型配置、`@` 上下文提供者、Agent 模式参考。',
          '[Cline GitHub 仓库](https://github.com/cline/cline) — 源代码、工具模式、计划/行动模式行为、扩展架构。',
          '[Aider 文档](https://aider.chat/) — 官方 CLI 参考、编辑格式文档、仓库地图机制、每个模型的默认值。',
          '[Ollama 模型库](https://ollama.com/library) — 每个工具引用的可用本地模型和量子化级别。',
          '[Qwen3-Coder 模型卡](https://huggingface.co/Qwen/Qwen3-Coder-30B) — 架构、支持的上下文长度、推荐编码模型的工具调用训练数据。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'VS Code 用户最好的是哪个？',
            a: '三个都在 VS Code 中工作，但 Continue.dev 和 Cline 是自然的适配。Continue.dev 用于自动完成优先和 IDE 集成聊天；Cline 用于自主代理任务。Aider 从 VS Code 集成终端完美工作，但不与编辑器表面集成 — 其 UI 是终端。',
          },
          {
            q: 'Cline 支持 Cursor IDE 吗？',
            a: 'Cursor 是 VS Code 分叉，接受 VS Code 扩展。Cline 在 Cursor 中安装并运行；扩展表面相同。Cline 团队不正式针对 Cursor，因此边缘情况（特定的 Cursor API、未来的 Cursor 更改）不保证得到支持，但实际上用户报告没有问题。',
          },
          {
            q: 'Aider 可以不使用 Git 工作吗？',
            a: '可以，但您丧失定义它的工作流原语。Aider 在非 Git 目录中使用 `--no-git` 运行；编辑仍然适用但没有提交，所以 `/undo` 被禁用，回滚回到会话内的模型差异历史。对于非平凡的工作，在开始前初始化 Git 仓库 — 即使是被忽略的。',
          },
          {
            q: '哪个有最好的多文件重构？',
            a: '自主多文件工作的 Cline — 它在文件间计划，根据需要读取它们，并使用每步批准编辑。可审核的多文件工作的 Aider，您显式命名文件并希望每次编辑都被提交。Continue.dev 需要每个文件的手动驱动；这是三个中在多文件重构上最弱的。',
          },
          {
            q: '这些支持开箱即用的本地 Ollama 吗？',
            a: '支持。Continue.dev 有具有单一块配置的原生 Ollama 提供者。Cline 在提供者下拉菜单中列出 Ollama。Aider 通过 LiteLLM 支持 Ollama，使用 `--model ollama_chat/<model-name>`。Ollama 是三个最低摩擦的本地后端。',
          },
          {
            q: '哪个最适合 Qwen3-Coder？',
            a: 'Qwen3-Coder 30B 在 2026 年 5 月的三个工具中可靠 — 它处理 Cline 的 XML 工具格式、Aider 的搜索和替换块以及 Continue.dev 的自动完成 + 聊天工作流，没有可测量的退化。较小的 Qwen3-Coder 变体（7B 类）进行工具调用的可靠性较低，在 Continue.dev 的仅自动完成模式中比在 Cline 的代理循环中表现更好。',
          },
          {
            q: '我可以将这些与 Cursor 的本地模式一起使用吗？',
            a: 'Cursor 的内置功能（Tab 自动完成、Cmd+K）使用 Cursor 自己的模型路由，不是这些工具。要在 Cursor 中使用本地 LLM，在 Cursor 中作为 VS Code 扩展安装 Continue.dev 或 Cline — 它们带来自己独立于 Cursor 的提供者配置。Aider 在 Cursor 的集成终端中像在 VS Code 的终端中一样运行。',
          },
          {
            q: '哪个对长期会话最稳定？',
            a: 'Aider，因为没有进程中状态可以破坏 — 每次编辑是提交，会话崩溃仅丧失对话，不是工作。Continue.dev 在长 IDE 会话中稳定。Cline 的长期会话可能在较小型号上碰到上下文窗口压力；在大型重构之间重启任务避免这个。',
          },
          {
            q: '这些支持自定义系统提示吗？',
            a: '三个都支持。Continue.dev：`config.json` 中的每个模型 `systemMessage`。Cline：扩展设置中的"自定义指令"字段。Aider：`--system-prompt` 标志或 `.aider.conf.yml` 中的每个模型默认值。自定义提示对 Cline（方向 Plan 模式行为）和 Aider（在提交中强制编码风格）特别有用。',
          },
          {
            q: '中国企业部署本地编码代理需要考虑什么数据安全问题？',
            a: '企业必须遵守中国数据安全法，该法规对数据驻留、跨境传输和企业网络中的数据处理有严格要求。本地 LLM（Ollama、llama.cpp）本身不存储个人数据，但它们索引的代码库和日志可能包含敏感的业务信息。确保模型完全部署在公司自有基础设施上，没有外部 API 访问。对于处理客户数据或知识产权的任何工作，请在部署前咨询您的合规和法律团队。',
          },
          {
            q: '亚太地区的团队使用这些工具的最佳实践是什么？',
            a: 'Aider 在亚太地区提供最佳的成本效益：没有 IDE 许可依赖、终端原生（适配现有开发环境）、最低硬件要求（与 32K 上下文模型一起工作）、完整的审计追踪在 Git 日志中（支持更简单的合规和代码审查）。Continue.dev 对于已在 VS Code/JetBrains 中投入的团队来说是第二选择。Cline 强大于自主重构工作流，但具有更高的计算成本。本地模型部署可以使用分布式基础设施来降低成本；工具选择应遵循现有的基础设施和开发者工作流，而不是效能。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[使用本地 LLM 替换 GitHub Copilot](/zh/power-local-llm/replace-github-copilot-with-local-llm) — 更广泛的替换背景，包括成本和隐私数学。',
          '[2026 年最佳本地编码模型](/zh/power-local-llm/best-local-coding-models-2026) — 方程式的模型端：实际基准上的 Qwen3-Coder vs DeepSeek vs Codestral。',
          '[2026 年 MCP 的本地 AI 代理](/zh/power-local-llm/local-ai-agents-with-mcp) — 对于想要上述工具之外的扩展工具调用的用户。',
          '[2026 年工具调用的最佳本地模型](/zh/power-local-llm/best-local-models-tool-calling-2026) — 工具调用可靠性的相邻技术深度。',
          '[llama.cpp vs Ollama vs vLLM](/zh/local-llms/llamacpp-vs-ollama-vs-vllm) — 三个工具下的推论引擎层。',
          '[Power Local LLM Hub](/power-local-llm) — 完整的指南库。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-es.webp',
    title: 'Continue.dev vs Cline vs Aider: Mejor agente de código local en 2026',
    seoTitle: 'Continue.dev vs Cline vs Aider: Agente de código local 2026',
    intro: '**Cline es un agente autónomo de VS Code que planifica, edita y ejecuta comandos en múltiples archivos con puertas de aprobación explícitas — ideal para refactorizaciones de múltiples archivos y búsquedas de errores exploratorias. Aider es un CLI orientado al terminal y nativo de Git que convierte cada edición en un commit con diffs de búsqueda y reemplazo quirúrgicos — ideal para trabajo a escala de repositorio y revisores que quieren cada cambio reflejado en `git log`. Elige según la primitiva de flujo de trabajo (autocompletado vs bucle de agente vs diff de Git), no según cuál herramienta suena más potente.** Continue.dev, Cline y Aider son las tres herramientas de código open-source serias que se integran correctamente con un LLM local en 2026. No son intercambiables: cada una está construida alrededor de una primitiva de flujo de trabajo diferente — autocompletado, bucle de agente autónomo o diff nativo de Git. Elige primero según el flujo de trabajo y en segundo lugar el modelo, y evitarás el 90% de los problemas de integración. Actualización: el 16 de diciembre de 2026 Cline anunció que [se une a Replit](https://cline.bot/announcement). Ya no se admiten cuentas nuevas, los créditos de Cline y ClinePass existentes se pueden usar hasta el 15 de enero de 2027 y la extensión sigue siendo de código abierto bajo Apache 2.0.',
    metaDescription:
      'Continue.dev, Cline y Aider comparados como agentes de código local en 2026: modelo de edición, integración con IDE, deshacer y estrategia de contexto.',
    twitterDescription:
      'Tres herramientas de código local, tres primitivas de flujo de trabajo distintas. Continue.dev para autocompletado, Cline para agentes autónomos, Aider para diffs nativos de Git. Veredicto por flujo de trabajo.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Desarrolladores que ejecutan un LLM de código local (Qwen3-Coder, DeepSeek Coder, Codestral, Llama 3.3) y necesitan elegir una herramienta que encaje con su editor y flujo de trabajo de proyecto.',
    readTime: '14 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'agente de código local',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      'mejor agente de código local 2026',
      'herramienta de código llm local',
      'aider llm local',
      'continue.dev llm local',
    ],
    leadAnswerBlock:
      '**Continue.dev, Cline y Aider resuelven problemas distintos con el mismo modelo local. Continue.dev está construido en torno al autocompletado y un panel de chat integrado en el IDE — ideal para flujos de trabajo de edición mientras escribes en VS Code o JetBrains.**',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es el mejor agente de código local en 2026: Continue.dev, Cline o Aider?',
        answer:
          'Elige Continue.dev si pasas la mayor parte del día en VS Code o JetBrains y quieres autocompletado más un panel de chat que acceda a tu base de código. Elige Cline si quieres un agente autónomo que planifique, edite múltiples archivos y ejecute comandos con puertas de aprobación entre pasos — el más potente para refactorizaciones y búsquedas de errores exploratorias. Elige Aider si trabajas en el terminal y quieres que cada edición quede como un commit de git separado y revisable. Los tres funcionan completamente sin conexión contra cualquier endpoint de LLM local (Ollama, llama.cpp, LM Studio, vLLM). La elección correcta es una decisión de flujo de trabajo, no un ranking de calidad. **Continue.dev esta descontinuado:** ultima version v2.0.0, junio de 2026 - sigue funcionando, pero ya no se actualiza.',
        bullets: [
          'Continue.dev — autocompletado + chat integrado en IDE. Ideal para usuarios de VS Code y JetBrains que quieren ediciones incrementales sin abandonar el editor.',
          'Cline — agente autónomo con modos Plan/Actuar, llamadas a herramientas y aprobación por paso. Ideal para refactorizaciones de múltiples archivos y búsquedas de errores.',
          'Aider — CLI de terminal con commits nativos de Git y diffs de búsqueda y reemplazo. Ideal para trabajo a escala de repositorio revisable y con soporte para deshacer.',
          'Los tres funcionan con cualquier endpoint local compatible con OpenAI — Ollama es el camino más sencillo, llama.cpp y vLLM son compatibles mediante configuraciones de proveedor.',
          'La adecuación al flujo de trabajo supera la capacidad bruta. Forzar a un desarrollador orientado al terminal en Cline (o a uno exclusivo de VS Code en Aider) cuesta más tiempo del que la herramienta ahorra.',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Tabla comparativa', anchor: '#comparison-table' },
      { label: '¿Cuál deberías elegir?', anchor: '#which-one' },
      { label: 'Continue.dev: Análisis en profundidad', anchor: '#continue-dev' },
      { label: 'Cline: Análisis en profundidad', anchor: '#cline' },
      { label: 'Aider: Análisis en profundidad', anchor: '#aider' },
      { label: 'Modelo de edición: cómo escribe código cada herramienta', anchor: '#edit-model' },
      { label: 'Deshacer y revertir', anchor: '#undo' },
      { label: 'Estrategia de ventana de contexto', anchor: '#context' },
      { label: 'Fiabilidad de llamadas a herramientas', anchor: '#tool-calls' },
      { label: 'Integración con IDE', anchor: '#ide-integration' },
      { label: 'Adecuación al flujo de trabajo por caso de uso', anchor: '#workflow-fit' },
      { label: 'Árbol de decisión', anchor: '#decision-tree' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectura relacionada', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: 'La presentación a continuación cubre: cómo difieren Continue.dev, Cline y Aider como herramientas de código local (autocompletado vs agente autónomo vs diffs nativos de git), una tabla comparativa de funciones, fiabilidad del modelo de edición por herramienta y tamaño de modelo, estrategia de ventana de contexto (32K vs 128K), integración con IDE (VS Code, JetBrains, Vim/SSH) y 6 errores comunes al elegir una herramienta. Descarga el PDF como tarjeta de referencia para agentes de código local.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Los tres hablan con endpoints compatibles con OpenAI. **Ollama** es el backend local más fluido; **llama.cpp** y **vLLM** funcionan mediante configuraciones de proveedor o proxies como LiteLLM.',
          '**Continue.dev** es autocompletado primero: una extensión para VS Code y JetBrains con completados FIM (fill-in-the-middle), un panel de chat lateral integrado en el IDE y proveedores de contexto `@` (base de código, archivo, documentación, terminal). El análogo open-source más cercano a Copilot para modelos locales. **Descontinuado:** ultima version v2.0.0, junio de 2026 - sigue funcionando, pero ya no se actualiza.',
          '**Cline** es agente primero: una extensión de VS Code con modos Plan y Actuar explícitos, un bucle de llamadas a herramientas (read_file, write_to_file, execute_command, browser_action) y una puerta de aprobación en cada paso. Diseñado para ejecutarse de forma autónoma en múltiples archivos mientras tú supervisas.',
          '**Aider** es Git primero: un CLI de terminal que mantiene un mapa de repositorio tree-sitter, edita archivos mediante bloques de diff de búsqueda y reemplazo, y hace commit de cada cambio. Deshacer es `git reset` — el flujo de trabajo más revisable de los tres.',
          '**La fiabilidad de las llamadas a herramientas** depende del modelo, no de la herramienta. Qwen3-Coder 30B y DeepSeek-V3 son los llamadores de herramientas más fiables en mayo de 2026; los modelos más pequeños (clase 7B) emiten regularmente llamadas a herramientas mal formadas independientemente de cuál herramienta los envuelva.',
          '**La estrategia de ventana de contexto** difiere notablemente: Continue.dev se apoya en el índice de base de código integrado y el contexto anclado con `@`, Cline transmite el contenido completo de los archivos a la conversación (alto uso de tokens), Aider usa un mapa de repositorio tree-sitter más `/add` y `/drop` explícitos para mantener pequeño el conjunto de trabajo.',
          'Para un desarrollador individual, la **adecuación al flujo de trabajo** domina los resultados más que cualquier benchmark. La herramienta que realmente mantienes abierta es la que deberías elegir.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Continue.dev** — autocompletado + chat, VS Code y JetBrains, la instalación con menos fricción de las tres. **Descontinuado:** ultima version v2.0.0, junio de 2026 - sigue funcionando, pero ya no se actualiza.',
          '**Cline** — agente autónomo con puertas de aprobación, solo VS Code, la mayor capacidad y el mayor uso de tokens.',
          '**Aider** — CLI de terminal, commits nativos de Git, cada edición es revisable y reversible a través de Git.',
          'Los tres se ejecutan contra el mismo backend local — **Ollama** es el camino más fluido; **llama.cpp** y **vLLM** también funcionan con configuración compatible con OpenAI.',
          '**La fiabilidad de las llamadas a herramientas es una propiedad del modelo, no de la herramienta.** Qwen3-Coder 30B y DeepSeek-V3 son fiables en las tres; los modelos de clase 7B fallan en las tres.',
          '**Presupuesto de contexto:** Continue.dev y Aider se mantienen cómodos con un modelo de contexto de 32K; Cline necesita **128K** para tareas de múltiples archivos no triviales.',
          '**Elige según el editor:** JetBrains → Continue.dev o Aider. Vim/Neovim o SSH → Aider. VS Code con días de mucho autocompletado → Continue.dev. VS Code con refactorizaciones de múltiples archivos → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Cómo se comparan Continue.dev, Cline y Aider en 2026',
        content:
          'Las tres herramientas son open-source, gratuitas y funcionan con cualquier endpoint de LLM local. Las diferencias estructurales a continuación determinan cuál encaja con tu flujo de trabajo.',
        image: '/images/coding-agent-comparison-es.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider: Continue.dev para autocompletado en VS Code/JetBrains (contexto 32K), Cline para agentes autónomos de múltiples archivos en VS Code (128K recomendado), Aider para commits nativos de git en terminal (contexto 32K).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev es autocompletado estilo Copilot, Cline es un agente autónomo que edita entre archivos, Aider es una herramienta de terminal que hace commit de cada edición a Git — elige según el flujo de trabajo, no según el benchmark.',
          },
          {
            type: 'plain-terms',
            text: 'Tres herramientas gratuitas, el mismo modelo local, tres flujos de trabajo completamente distintos. Continue.dev se siente como Copilot — Tab para aceptar sugerencias dentro de tu editor. Cline se siente como un desarrollador junior que supervisas — planifica y edita entre archivos mientras apruebas cada paso. Aider se siente como programación en pareja en el terminal — tú hablas, él hace commit. Prueba el que coincida con cómo ya trabajas.',
          },
        ],
        columns: ['Característica', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            'Característica': 'Superficie principal',
            'Continue.dev': 'Extensión de VS Code y JetBrains',
            'Cline': 'Extensión de VS Code + JetBrains (acceso anticipado)',
            'Aider': 'CLI de terminal (cualquier editor al lado)',
          },
          {
            'Característica': 'Primitiva de flujo de trabajo',
            'Continue.dev': 'Autocompletado + chat integrado en IDE',
            'Cline': 'Bucle de agente autónomo con puertas de aprobación',
            'Aider': 'Ediciones de diff nativo de Git, cada cambio un commit',
          },
          {
            'Característica': 'Modelo de edición',
            'Continue.dev': 'FIM en línea + aplicar al archivo desde el chat',
            'Cline': 'Llamadas a herramientas (read_file, write_to_file, replace_in_file)',
            'Aider': 'Bloques de diff de búsqueda y reemplazo; modo "entero" para archivos pequeños',
          },
          {
            'Característica': 'Ediciones de múltiples archivos',
            'Continue.dev': 'Manual: el chat sugiere, tú aplicas por archivo',
            'Cline': 'Nativo: el agente edita entre archivos en una sola tarea',
            'Aider': 'Nativo: nombra archivos en el prompt, las ediciones aterrizan en un commit',
          },
          {
            'Característica': 'Deshacer / Revertir',
            'Continue.dev': 'Pila de deshacer de VS Code en las ediciones aplicadas',
            'Cline': 'Revertir por edición en la interfaz del agente; Git para reversión completa',
            'Aider': '`/undo` revierte el último commit; historial completo de git debajo',
          },
          {
            'Característica': 'Protocolo de llamada a herramientas',
            'Continue.dev': 'Herramientas de OpenAI (function-calling) en modo Agente',
            'Cline': 'Bloques de herramientas XML personalizados con esquema estricto',
            'Aider': 'Sin llamadas a herramientas; indica al modelo que emita bloques de diff',
          },
          {
            'Característica': 'Contexto de base de código',
            'Continue.dev': 'Índice local (TF-IDF + embeddings) + proveedores `@`',
            'Cline': 'Transmite el contenido completo de archivos a la conversación',
            'Aider': 'Mapa de repositorio Tree-sitter + `/add` y `/drop` manual',
          },
          {
            'Característica': 'Aprobación / Seguridad',
            'Continue.dev': 'Vista previa de diff antes de cada aplicación',
            'Cline': 'Aprobación por paso; listas de permisos de auto-aprobación configurables',
            'Aider': 'Vista previa de diff en terminal; el paso de commit es automático',
          },
          {
            'Característica': 'Mejor para',
            'Continue.dev': 'Editar mientras escribes, chat integrado en IDE, días de mucho autocompletado',
            'Cline': 'Refactorizaciones de múltiples archivos, depuración exploratoria, tareas de repositorio',
            'Aider': 'Cambios revisables a escala de repositorio, flujos de trabajo orientados al terminal',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Cuál deberías elegir',
        content:
          '**La herramienta correcta la decide tu editor, tu tolerancia a las ediciones autónomas y cómo revisas los cambios.** Usa este atajo.',
        image: '/images/coding-agent-which-one-es.svg',
        imageCaption: 'Qué herramienta de código local elegir: Continue.dev para autocompletado y chat en IDE (VS Code + JetBrains), Cline para bucles de agente de múltiples archivos y ejecución de comandos, Aider para flujos de trabajo nativos de git en terminal y entornos SSH.',
        columns: ['Tu situación', 'Elige'],
        rows: [
          { 'Tu situación': 'Vivo en VS Code o un IDE de JetBrains y quiero autocompletado estilo Copilot', 'Elige': 'Continue.dev' },
          { 'Tu situación': 'Quiero un panel de chat lateral que acceda a mi base de código sin subir archivos manualmente', 'Elige': 'Continue.dev' },
          { 'Tu situación': 'Quiero un agente que planifique una refactorización en múltiples archivos y pregunte antes de cada paso', 'Elige': 'Cline' },
          { 'Tu situación': 'Quiero que el modelo pueda ejecutar comandos y leer la salida del terminal como parte de su bucle', 'Elige': 'Cline' },
          { 'Tu situación': 'Reviso los cambios con `git diff` y quiero que cada edición se haga commit automáticamente', 'Elige': 'Aider' },
          { 'Tu situación': 'Trabajo por SSH o en un entorno orientado al terminal', 'Elige': 'Aider' },
          { 'Tu situación': 'Necesito los tres flujos de trabajo ocasionalmente — elige el más sencillo primero', 'Elige': 'Empieza con Continue.dev; agrega Aider cuando necesites diffs nativos de Git' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev: La elección orientada al autocompletado',
        content:
          '**Continue.dev es el análogo open-source más cercano a GitHub Copilot para modelos locales.** Su superficie principal es el editor: completado con Tab mientras escribes más un panel de chat lateral que conoce tu base de código.',
        items: [
          '**Ruta de instalación:** VS Code Marketplace y JetBrains Marketplace. La configuración vive en `~/.continue/config.json` (o `config.yaml`); las definiciones de modelos, la configuración de autocompletado y los proveedores de contexto `@` están todos ahí.',
          '**Primitiva de flujo de trabajo:** autocompletado vía FIM (fill-in-the-middle) más un panel de chat lateral integrado en el IDE. El panel de chat puede aplicar ediciones directamente a los archivos abiertos; un modo Agente añade bucles de llamadas a herramientas para tareas de múltiples pasos.',
          '**Configuración de modelo local:** el soporte nativo de Ollama es un bloque de configuración. llama.cpp, LM Studio y cualquier endpoint compatible con OpenAI también funcionan. El patrón estándar es ejecutar modelos separados para autocompletado (pequeño, rápido — clase Qwen3-Coder 1.5B) y chat (más grande — Qwen3-Coder 30B, DeepSeek-V3).',
          '**Contexto de base de código:** índice local (TF-IDF más embeddings) en tu carpeta de proyecto. `@codebase`, `@file`, `@folder`, `@docs`, `@terminal` y proveedores personalizados acceden al índice desde el panel de chat.',
          '**Modelo de edición:** en el chat, el modelo propone un bloque de código; hacer clic en "Aplicar" hace un diff contra el archivo abierto y puedes aceptar o rechazar el cambio. Las ediciones en línea vía Cmd/Ctrl+I reescriben una selección en su lugar. Ambos flujos muestran una vista previa de diff antes de cualquier escritura.',
          '**Donde destaca:** edición con teclado dentro de un IDE que ya usas, baja sobrecarga cognitiva por edición, ciclo de retroalimentación rápido. La herramienta que olvidas que instalaste.',
          '**Donde se queda corto:** las refactorizaciones de múltiples archivos requieren que dirijas el chat por archivo. Las tareas autónomas de larga duración no son su modo nativo — el modo Agente está mejorando pero no es el centro de gravedad del proyecto.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Cambio de estado, agosto de 2026: Continue.dev ya no se desarrolla activamente. Cursor adquirio el equipo de Continue el 18 de junio de 2026; la ultima version fue la v2.0.0 del 19 de junio de 2026 y el repositorio continuedev/continue es ahora de solo lectura. La extension sigue instalandose y funcionando con un modelo local, y la licencia Apache 2.0 la mantiene disponible, pero no habra mas actualizaciones y los cambios en las API de los proveedores acabaran rompiendola. Tratala como una herramienta funcional con fecha de caducidad conocida y prefiere Cline o Aider para cualquier cosa de la que pienses depender durante anos.',
          },
          {
            type: 'tip',
            text: 'Ejecuta dos modelos en tu configuración de Continue.dev: un modelo de autocompletado pequeño (Qwen3-Coder 1.5B en Q4_K_M necesita ~1.5 GB de VRAM) y un modelo de chat más grande (Qwen3-Coder 30B Q4_K_M, ~17 GB). Separarlos mantiene la latencia de autocompletado por debajo de 200 ms mientras el panel de chat sigue siendo útil para preguntas no triviales.',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline: La elección de agente autónomo',
        content:
          '**Cline trata el código como una tarea de agente, no como una serie de ediciones.** Le das un objetivo; planifica, lee archivos, los edita, ejecuta comandos y te pide que apruebes cada paso.',
        items: [
          '**Ruta de instalación:** VS Code Marketplace, más un plugin de JetBrains (acceso anticipado) para IntelliJ, PyCharm, WebStorm, GoLand y otros. La configuración se hace por GUI dentro del panel de la extensión — proveedor, modelo, configuración de auto-aprobación, instrucciones personalizadas.',
          '**Primitiva de flujo de trabajo:** bucle de agente autónomo con modos Plan y Actuar explícitos. El modo Plan razona sobre la tarea sin escribir archivos; el modo Actuar ejecuta el plan con llamadas a herramientas. Aparece una puerta de aprobación entre pasos a menos que coloques herramientas en una lista de permisos de auto-aprobación.',
          '**Configuración de modelo local:** cualquier endpoint compatible con OpenAI. Ollama es un clic. Para llama.cpp o vLLM, apunta Cline a la URL del servidor compatible con OpenAI. El bucle de agente consume muchos tokens — reserva un modelo con al menos una ventana de contexto de 32K (Qwen3-Coder 30B en 32K, DeepSeek-V3 en 128K).',
          '**Superficie de herramientas:** `read_file`, `write_to_file`, `replace_in_file`, `execute_command`, `list_files`, `search_files`, `browser_action`, `ask_followup_question`, `attempt_completion`. El conjunto es pequeño y bien documentado; los esquemas de herramientas usan un formato XML personalizado que el modelo debe emitir correctamente.',
          '**Modelo de edición:** para archivos de pocas centenas de líneas, Cline escribe el archivo completo. Para archivos más grandes, emite operaciones `replace_in_file` con bloques de búsqueda y reemplazo explícitos. Los diffs se muestran en el panel antes de cada escritura.',
          '**Donde destaca:** refactorizaciones de múltiples archivos, tareas exploratorias de "¿por qué falla este test?", flujos de trabajo de "añadir una función que toca tres capas". El más potente de los tres en tareas con más de cinco ediciones de archivos.',
          '**Donde se queda corto:** el consumo de tokens es alto — el contenido completo de los archivos se transmite a la conversación en cada lectura. Las sesiones largas agotan los modelos de contexto 32K; se recomiendan modelos de contexto 128K para tareas no triviales. La fiabilidad de las llamadas a herramientas se degrada drásticamente en modelos más pequeños (clase 7B) — emiten XML mal formado y el bucle se detiene.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La lista de permisos de auto-aprobación de Cline es la diferencia entre un agente útil y uno tedioso. Permite `read_file`, `list_files` y `search_files` por defecto; mantén `write_to_file`, `replace_in_file` y `execute_command` con puerta hasta que confíes en el modelo con esta base de código. Ajusta por proyecto.',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider: La elección nativa de Git',
        content:
          '**Aider es la única de las tres que trata tu repositorio como la fuente de verdad, no la conversación.** Cada edición aterriza como un commit de Git. Deshacer es `git reset`. El historial del chat es desechable; el log de commits es el artefacto.',
        items: [
          '**Ruta de instalación:** `pip install aider-chat` o `pipx install aider-chat`. Invocación CLI: `aider file1.py file2.py` (los archivos quedan en el ámbito de la conversación). Configuración vía `.aider.conf.yml` y sobreescrituras por bandera.',
          '**Primitiva de flujo de trabajo:** edición conversacional orientada al terminal. Escribe un prompt; Aider propone un diff; si lo aceptas, el cambio se hace commit. `/add` y `/drop` gestionan los archivos en ámbito. `/undo` revierte el último commit. `/diff` muestra el cambio más reciente contra HEAD.',
          '**Configuración de modelo local:** cualquier modelo accesible a través de LiteLLM — Ollama, servidores compatibles con OpenAI (llama.cpp, vLLM, LM Studio) o los proveedores de modelos directamente. `--model ollama_chat/qwen3-coder:30b` es la invocación local típica.',
          '**Contexto de base de código:** mapa de repositorio tree-sitter. Aider analiza tu repositorio en busca de definiciones (funciones, clases, métodos), las resume por proximidad a los archivos en ámbito, e incluye el resumen en el prompt del sistema. El mapa cabe aproximadamente en 1K–4K tokens para repositorios pequeños, más para grandes — `--map-tokens` limita el presupuesto.',
          '**Modelo de edición:** dos estrategias. El modo "diff" emite bloques de búsqueda y reemplazo que el modelo debe producir textualmente — quirúrgico, bajo en tokens, pero falla si el modelo parafrasea el bloque de búsqueda. El modo "entero" reescribe archivos completos — robusto en archivos pequeños, costoso en grandes. Aider selecciona automáticamente los valores predeterminados por modelo que coinciden con sus fortalezas conocidas.',
          '**Donde destaca:** cambios a escala de repositorio de los que quieres cada paso en el log de commits; programación en pareja con revisión de código incorporada (cada commit es una unidad de revisión discreta); flujos de trabajo SSH y devcontainer donde las extensiones de IDE no son una opción.',
          '**Donde se queda corto:** sin autocompletado. Sin vista previa en IDE por defecto (funciona bien en un panel de terminal de VS Code junto a tu editor, pero no está integrado). El formato de edición de diff es sensible a la calidad de salida del modelo — un modelo que parafrasea el bloque de búsqueda en vez de reproducirlo fallará las ediciones y verás intentos de reintento en el terminal.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Establece `auto-commits: true` (el valor predeterminado) y usa `git rebase -i` para aplastar los commits de Aider al final de una función. Los commits detallados durante el trabajo son valiosos para `/undo`; el commit final aplastado es lo que revisa tu equipo. Aider documenta exactamente este patrón.',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: 'Modelo de edición: cómo escribe código cada herramienta',
        content:
          '**El modelo de edición es el mayor determinante individual de cómo se siente cada herramienta.** Mismo modelo, misma tarea — tres artefactos muy distintos.',
        image: '/images/coding-agent-edit-model-es.svg',
        imageCaption: 'Fiabilidad del modelo de edición por herramienta: en modelos 7B, Continue.dev es el más tolerante, Aider rechaza bloques que no coinciden, Cline se detiene con XML mal formado; en modelos 30B+ de código (Qwen3-Coder, DeepSeek-V3), los tres son fiables.',
        items: [
          '**Continue.dev** — para autocompletado: los tokens FIM alrededor del cursor producen completados en línea. Para ediciones guiadas por chat: el modelo devuelve un bloque de código delimitado; "Aplicar" hace un diff contra el archivo abierto y lo presenta para aceptar/rechazar. Para ediciones en línea (Cmd/Ctrl+I sobre una selección): el modelo reescribe la selección en su lugar y el diff se muestra allí mismo.',
          '**Cline** — cada edición es una llamada a herramienta. `write_to_file` para archivos nuevos o reescrituras completas, `replace_in_file` para cambios quirúrgicos con bloques explícitos `<<<<<<< SEARCH` / `>>>>>>> REPLACE`. Las llamadas a herramientas se validan contra un esquema; las mal formadas generan un "error de herramienta" que el agente ve y reintenta. La conversación son llamadas a herramientas estructuradas y resultados de herramientas, no prosa libre.',
          '**Aider** — bloques de diff de búsqueda y reemplazo renderizados en prosa simple, analizados en el CLI. El modelo emite algo parecido a un bloque delimitado de diff unificado; Aider lo aplica y hace commit. Si el bloque SEARCH no coincide exactamente con el archivo, la edición se rechaza y Aider pide al modelo que reintente.',
          '**Ranking de fiabilidad en un modelo de clase 7B:** Continue.dev > Aider > Cline. El "Aplicar" de Continue.dev es tolerante — las pequeñas paráfrasis las reconcilia el algoritmo de diff. Aider rechaza de plano en bloques de búsqueda que no coinciden, pero el fallo es ruidoso y recuperable. El formato de herramienta XML de Cline es el más frágil en modelos pequeños — las llamadas a herramientas mal formadas detienen el bucle.',
          '**Ranking de fiabilidad en un modelo de llamadas a herramientas 30B+ (Qwen3-Coder 30B, DeepSeek-V3):** los tres convergen — el modelo tiene la capacidad de emitir bloques de diff precisos y llamadas a herramientas bien formadas de manera consistente.',
          'Para técnicas de prompting estructurado que mejoran la generación de código independientemente de qué herramienta los envuelva, consulta [Escribe mejor código con IA](/es/prompt-engineering/write-better-code-with-ai).',
        ],
      },
      undo: {
        id: 'undo',
        title: 'Deshacer, revertir y la pregunta "¿Qué acaba de hacer el agente?"',
        content:
          '**Deshacer es la función sin glamour que solo notas cuando la necesitas.** Las tres herramientas son recuperables; la diferencia está en cuánta fricción hay entre "esto fue un error" y "el error ha desaparecido".',
        items: [
          '**Continue.dev** — las ediciones aplicadas se unen a la pila de deshacer de VS Code. Cmd/Ctrl+Z revierte la aplicación más reciente por archivo. Para revertir múltiples archivos, tu flujo de trabajo de Git existente hace el trabajo pesado. No hay un comando a nivel de herramienta de "deshacer toda esta conversación".',
          '**Cline** — la interfaz del agente muestra cada paso como una tarjeta; revertir por edición es un clic. Las tarjetas persisten durante la duración de la tarea. Tras finalizar la tarea, la reversión es vía Git — Cline no hace commit automáticamente, por lo que puede que tengas un montón de cambios sin commit tras una sesión larga.',
          '**Aider** — `/undo` revierte el commit más reciente; repite para retroceder más. Como cada edición es un commit separado, la granularidad coincide paso a paso con la conversación. `git reflog` recupera todo lo que `/undo` no pueda.',
          '**La implicación práctica:** si te inclinas a dejar un agente funcionando 20 minutos sin supervisión, Aider te da el artefacto más revisable después (un log de commits limpio) y Cline te da la pista de auditoría en progreso más legible (tarjetas por paso, pero sin commits). Continue.dev asume que te quedaste en el teclado durante todo el proceso.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para sesiones de Cline, ejecuta `git stash` antes de comenzar una tarea no trivial. Si el agente se descarrila, `git stash drop` limpia más rápido que revertir por archivo. Para Aider, el log de commits existente es la red de seguridad — no hagas nada extra.',
          },
        ],
      },
      context: {
        id: 'context',
        title: 'Estrategia de ventana de contexto: a dónde van los tokens',
        content:
          '**Las tres herramientas gastan tokens de manera diferente.** Esta es la decisión de presupuesto más importante cuando tienes un modelo con una ventana de contexto más pequeña (32K o menos) y un repositorio no trivial.',
        image: '/images/coding-agent-context-strategy-es.svg',
        imageCaption: 'Estrategia de ventana de contexto: Continue.dev usa recuperación de índice bajo demanda (mínimo 32K), Cline transmite archivos completos (128K recomendado para tareas de múltiples archivos), Aider usa mapa de repositorio tree-sitter más /add explícito (mínimo 32K).',
        items: [
          '**Continue.dev** — índice TF-IDF más embeddings sobre el proyecto. La recuperación es bajo demanda: solo los fragmentos relevantes para el mensaje de chat actual aterrizan en el prompt. `@codebase` desencadena una búsqueda semántica; `@file path/to/x.ts` inyecta el archivo literalmente. El uso de tokens escala con lo que anclas, no con el tamaño del repositorio.',
          '**Cline** — el contenido completo de los archivos se transmite a la conversación en cada lectura. Un archivo de 500 líneas consume ~3K–5K tokens; una tarea de agente que toca 8 archivos consume 25K–40K tokens antes de que ocurra cualquier razonamiento. Mínimo recomendado: ventana de contexto de 32K; 128K es cómodo.',
          '**Aider** — mapa de repositorio tree-sitter (por defecto ~2K tokens, configurable vía `--map-tokens`) más el contenido de los archivos explícitamente añadidos con `/add`. El mapa es un resumen solo de definiciones, no código completo, por lo que escala mucho mejor con el tamaño del repositorio que transmitir archivos. `/drop` los archivos cuando ya no estén en ámbito.',
          '**Implicación práctica para un modelo de contexto de 32K:** Continue.dev y Aider se mantienen cómodos en la mayoría de los repositorios; Cline empieza a sufrir presión de contexto en tareas que tocan más de 5–6 archivos a menos que cambies a un modelo de contexto de 128K.',
          '**Implicación práctica para un modelo de contexto de 128K:** los tres son cómodos. El mayor consumo de Cline deja de importar; el factor decisivo vuelve a la primitiva de flujo de trabajo.',
          'Para una explicación más profunda de las ventanas de contexto y por qué los modelos pierden información a mitad del contexto, consulta [Ventanas de contexto explicadas: por qué la IA olvida](/es/prompt-engineering/context-windows-explained-why-ai-forgets).',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'La fiabilidad de las llamadas a herramientas es una propiedad del modelo',
        content:
          '**Los fallos de llamadas a herramientas suelen atribuirse incorrectamente a la herramienta.** En la práctica el modelo emite una llamada mal formada, la herramienta valida estrictamente y el bucle se detiene. El mismo modelo en una herramienta diferente produce el mismo modo de fallo.',
        items: [
          '**Modelos que realizan llamadas a herramientas fiables para estas herramientas (mayo de 2026):** Qwen3-Coder 30B (el mejor en el formato XML de Cline), DeepSeek-V3 (contexto amplio, fuerte en planes de múltiples pasos), Llama 3.3 70B (lento pero fiable), Codestral 22B (rápido, menor horizonte de planificación).',
          '**Modelos que tienen dificultades:** cualquier cosa por debajo de 7B, la mayoría de los modelos de propósito general por debajo de 13B sin ajuste fino de código, y cuantizaciones más estrictas que Q4_K_M en el extremo inferior. Síntomas: XML mal formado en Cline, bloques SEARCH parafraseados en Aider, código delimitado que no coincide con el archivo abierto en Continue.dev.',
          '**La solución raramente es "cambiar de herramienta".** Es "cambiar de modelo" o "subir la cuantización". Un Qwen3-Coder 30B en Q4_K_M realiza llamadas a herramientas de manera fiable en las tres herramientas. Un Llama 3.2 3B en Q4 fallará en las tres.',
          '**El modo Agente de Continue.dev** usa JSON estándar de llamada a herramientas de OpenAI. La mayoría de los modelos ajustados para código lo manejan bien.',
          '**El formato XML de Cline** es el más exigente — el modelo debe producir una estructura XML exacta. Los modelos ajustados para código entrenados en formatos diversos (Qwen3-Coder, DeepSeek Coder) lo manejan; los modelos de propósito general con frecuencia no.',
          '**Aider no tiene llamadas a herramientas per se** — analiza bloques de búsqueda y reemplazo de la prosa. La pregunta de "fiabilidad" se convierte en "¿el modelo reproduce los bloques SEARCH literalmente?", lo que la mayoría de los modelos ajustados para código de 22B o más hacen bien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Al evaluar un nuevo modelo local, pruébalo en la herramienta que realmente usas, no en un benchmark genérico de llamadas a herramientas. La señal relevante es si tu flujo de trabajo diario se detiene. Un modelo que obtiene 85% en un benchmark público de llamadas a herramientas puede fallar la mitad de tus tareas de Cline si no emite de manera fiable el XML específico de Cline.',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'Integración con IDE y alcance del editor',
        content:
          '**El alcance del editor es donde las tres herramientas divergen más visiblemente.** Esta es la dimensión que más importa a la mayoría de los lectores; también es la más fácil de probar en 10 minutos.',
        items: [
          '**Continue.dev** — VS Code Marketplace y JetBrains Marketplace. La build de JetBrains es real (IntelliJ, PyCharm, GoLand, WebStorm, etc.) y tiene paridad de funciones con la build de VS Code para autocompletado y chat. Los usuarios de Cursor pueden instalar la extensión de VS Code; el comportamiento coincide con VS Code.',
          '**Cline** — VS Code Marketplace, más un plugin de JetBrains (acceso anticipado para IntelliJ, PyCharm, WebStorm, GoLand, Android Studio) y la misma superficie de extensión en Cursor y Windsurf (ambos forks de VS Code, ninguno probado oficialmente). La versión de JetBrains es más reciente que la de VS Code y, por tanto, menos probada.',
          '**Aider** — orientado al terminal; se integra con cualquier editor situándose junto a él. VS Code: abre el terminal integrado, ejecuta Aider, edita en el panel del editor mientras Aider hace commit. JetBrains: el mismo patrón en el terminal de JetBrains. Vim/Neovim: combinado con `:e!` para recargar tras los commits de Aider, esto es un flujo productivo. Cursor: idéntico a VS Code.',
          '**Implicación práctica para usuarios de JetBrains:** Continue.dev y Aider siguen siendo las opciones más maduras; el plugin de JetBrains de Cline ya funciona, pero está en acceso anticipado, con más aristas que la extensión de VS Code.',
          '**Implicación práctica para usuarios de Vim/Neovim:** Aider es la opción natural. Continue.dev tiene integraciones de Neovim de la comunidad con madurez variable; la superficie oficial es VS Code y JetBrains.',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'Adecuación al flujo de trabajo por caso de uso',
        content:
          '**El marco más útil es "qué tipo de día estás teniendo".** Adapta la herramienta al día, no al revés.',
        image: '/images/coding-agent-workflow-fit-es.svg',
        imageCaption: 'Adecuación al flujo de trabajo: Continue.dev para autocompletado y preguntas en el IDE; Cline para refactorizaciones de múltiples archivos y depuración exploratoria con acceso a comandos; Aider para cambios nativos de git, SSH y flujos de trabajo Vim/Neovim.',
        columns: ['Caso de uso', 'Mejor opción', 'Por qué'],
        rows: [
          {
            'Caso de uso': 'Añadir una función a un archivo existente con autocompletado',
            'Mejor opción': 'Continue.dev',
            'Por qué': 'El autocompletado FIM es la primitiva natural; no necesitas chat',
          },
          {
            'Caso de uso': 'Preguntar "¿qué hace esta función?" sin salir del editor',
            'Mejor opción': 'Continue.dev',
            'Por qué': 'El chat en IDE con `@file` es el camino con menos fricción',
          },
          {
            'Caso de uso': 'Refactorizar una función en 5+ archivos',
            'Mejor opción': 'Cline',
            'Por qué': 'Ediciones nativas de múltiples archivos con aprobación por paso',
          },
          {
            'Caso de uso': '"¿Por qué falla este test?" — búsqueda exploratoria de errores',
            'Mejor opción': 'Cline',
            'Por qué': 'El bucle de agente ejecuta comandos, lee logs e itera',
          },
          {
            'Caso de uso': 'Renombrado a escala de repositorio o migración de API con commits revisables',
            'Mejor opción': 'Aider',
            'Por qué': 'Cada edición se convierte en un commit; trivial de revisar y deshacer',
          },
          {
            'Caso de uso': 'SSH a un servidor, trabajar sin IDE',
            'Mejor opción': 'Aider',
            'Por qué': 'Solo terminal por diseño',
          },
          {
            'Caso de uso': 'Usuario de Vim o Neovim como herramienta principal',
            'Mejor opción': 'Aider',
            'Por qué': 'Se combina de forma natural con la edición orientada al terminal',
          },
          {
            'Caso de uso': 'Usuario de IDE JetBrains (IntelliJ, GoLand, PyCharm)',
            'Mejor opción': 'Continue.dev o Aider',
            'Por qué': 'Más maduro; el plugin de JetBrains de Cline es acceso anticipado',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Árbol de decisión: cuál deberías elegir',
        content:
          '**Cinco preguntas, en orden, llevan a la mayoría de los lectores a la elección correcta.**',
        items: [
          '**1. ¿Estás en JetBrains, Vim o trabajando por SSH?** → Si sí: para JetBrains, Continue.dev y Aider son las opciones más maduras (Cline también tiene plugin de JetBrains, pero en acceso anticipado). Para Vim/SSH: Aider. Salta a la Q4. Si no, continúa.',
          '**2. ¿Quieres un agente autónomo que edite múltiples archivos en una sola tarea?** → Sí: Cline. No: continúa.',
          '**3. ¿Quieres autocompletado más un panel de chat integrado en el IDE?** → Sí: Continue.dev. No: continúa.',
          '**4. ¿Revisas los cambios con `git diff` y quieres que cada edición se haga commit automáticamente?** → Sí: Aider. No: Continue.dev (la opción predeterminada).',
          '**5. ¿Todavía no lo tienes claro?** → Empieza con Continue.dev. Es la instalación con menos fricción, funciona en el editor que probablemente ya usas, y agregar Aider más tarde para el trabajo orientado al terminal es sencillo. Cline es el más disruptivo de añadir a un flujo de trabajo; adóptalo solo cuando sepas que quieres el bucle de agente.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al elegir una herramienta de código local',
        items: [
          '**Error 1: elegir la herramienta antes que el modelo.** Un modelo ajustado para código de 30B en cualquiera de las tres herramientas supera a un modelo de propósito general de 7B en la herramienta "mejor". Elige el modelo primero; la herramienta es la segunda decisión.',
          '**Error 2: usar un único modelo para autocompletado y chat en Continue.dev.** El autocompletado necesita latencia inferior a 200 ms; el chat tolera segundos. Ejecuta un modelo de autocompletado pequeño y un modelo de chat más grande en la misma configuración.',
          '**Error 3: dejar la auto-aprobación de Cline completamente abierta.** Un bucle de modelo con `execute_command` auto-aprobado puede causar daño real. Mantén las herramientas destructivas con puerta hasta que confíes en el modelo con esta base de código.',
          '**Error 4: usar Aider con un modelo que parafrasea el código.** Si el modelo no puede reproducir los bloques SEARCH literalmente, cada edición falla. Usa un modelo ajustado para código de 22B o más (Qwen3-Coder, DeepSeek Coder, Codestral) para ediciones de diff fiables.',
          '**Error 5: cambiar de herramienta para solucionar un problema del modelo.** Si las llamadas a herramientas fallan en Cline, probablemente también fallarán en el modo Agente de Continue.dev por la misma razón. Diagnostica el modelo primero.',
          '**Error 6: ejecutar Cline contra un modelo de contexto de 32K en tareas de múltiples archivos.** El consumo de tokens agota el presupuesto a mitad de la tarea. Usa un modelo de contexto de 128K para el trabajo no trivial con Cline.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación de Continue.dev](https://docs.continue.dev/) — guía de configuración oficial, configuración de modelos, proveedores de contexto `@` y referencia del modo Agente.',
          '[Repositorio de GitHub de Cline](https://github.com/cline/cline) — código fuente, esquemas de herramientas, comportamiento del modo Plan/Actuar y arquitectura de la extensión.',
          '[Documentación de Aider](https://aider.chat/) — referencia oficial de CLI, documentación del formato de edición, mecánicas del mapa de repositorio y valores predeterminados por modelo.',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library) — modelos locales disponibles y niveles de cuantización referenciados para cada herramienta.',
          '[Tarjeta del modelo Qwen3-Coder](https://huggingface.co/Qwen/Qwen3-Coder-30B) — arquitectura, longitudes de contexto compatibles y datos de entrenamiento de llamadas a herramientas para el modelo de código recomendado.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la mejor opción para usuarios de VS Code?',
            a: 'Las tres funcionan en VS Code, pero Continue.dev y Cline son las opciones naturales. Continue.dev para autocompletado primero y chat integrado en IDE; Cline para tareas de agente autónomo. Aider funciona perfectamente desde el terminal integrado de VS Code pero no se integra con la superficie del editor en sí — su interfaz es el terminal.',
          },
          {
            q: '¿Cline es compatible con el IDE Cursor?',
            a: 'Cursor es un fork de VS Code y acepta extensiones de VS Code. Cline se instala y ejecuta en Cursor; la superficie de la extensión es idéntica. El equipo de Cline no apunta oficialmente a Cursor, por lo que los casos límite (API específicas de Cursor, cambios futuros de Cursor) no están garantizados, pero en la práctica los usuarios no reportan problemas.',
          },
          {
            q: '¿Puede Aider funcionar sin Git?',
            a: 'Sí, pero perderías la primitiva de flujo de trabajo que lo define. Aider funciona en directorios sin Git con `--no-git`; las ediciones se aplican pero no hay commits, por lo que `/undo` queda deshabilitado y la reversión recae en el historial de diffs del modelo dentro de la sesión. Para trabajo no trivial, inicializa un repositorio Git — incluso uno ignorado — antes de comenzar.',
          },
          {
            q: '¿Cuál tiene la mejor refactorización de múltiples archivos?',
            a: 'Cline para trabajo autónomo de múltiples archivos — planifica entre archivos, los lee según se necesita y edita con aprobación por paso. Aider para trabajo revisable de múltiples archivos donde nombras los archivos explícitamente y quieres que cada edición quede como commit. Continue.dev requiere conducción manual por archivo; es el más débil de los tres en refactorizaciones de múltiples archivos.',
          },
          {
            q: '¿Son compatibles con Ollama local de forma inmediata?',
            a: 'Sí. Continue.dev tiene un proveedor nativo de Ollama con un bloque de configuración. Cline lista Ollama en el menú desplegable de proveedores. Aider soporta Ollama a través de LiteLLM con `--model ollama_chat/<model-name>`. Ollama es el backend local con menos fricción para las tres.',
          },
          {
            q: '¿Cuál funciona mejor con Qwen3-Coder?',
            a: 'Qwen3-Coder 30B es fiable en las tres herramientas en mayo de 2026 — maneja el formato de herramienta XML de Cline, los bloques de búsqueda y reemplazo de Aider, y los flujos de trabajo de autocompletado + chat de Continue.dev sin degradación apreciable. Las variantes más pequeñas de Qwen3-Coder (clase 7B) realizan llamadas a herramientas con menos fiabilidad y funcionan mejor en el modo solo autocompletado de Continue.dev que en el bucle de agente de Cline.',
          },
          {
            q: '¿Puedo usar estas herramientas con el modo local de Cursor?',
            a: 'Las funciones integradas de Cursor (autocompletado con Tab, Cmd+K) usan el enrutamiento de modelos propio de Cursor, no estas herramientas. Para usar un LLM local en Cursor, instala Continue.dev o Cline como extensiones de VS Code dentro de Cursor — traen su propia configuración de proveedor independiente de la de Cursor. Aider funciona en el terminal integrado de Cursor igual que en el de VS Code.',
          },
          {
            q: '¿Cuál es la más estable para sesiones largas?',
            a: 'Aider, al no tener estado en proceso que pueda corromperse — cada edición es un commit, y un fallo de sesión solo pierde la conversación, no el trabajo. Continue.dev es estable a lo largo de sesiones largas en el IDE. Las sesiones largas de Cline pueden sufrir presión en la ventana de contexto con modelos más pequeños; reiniciar tareas entre refactorizaciones grandes evita el problema.',
          },
          {
            q: '¿Son compatibles con prompts de sistema personalizados?',
            a: 'Las tres. Continue.dev: `systemMessage` por modelo en `config.json`. Cline: campo "Instrucciones personalizadas" en la configuración de la extensión. Aider: bandera `--system-prompt` o valores predeterminados por modelo en `.aider.conf.yml`. Los prompts personalizados son especialmente útiles para Cline (orientar el comportamiento del modo Plan) y Aider (aplicar un estilo de código consistente entre commits).',
          },
          {
            q: '¿Qué deben tener en cuenta los equipos DevOps o de plataforma sobre la privacidad al usar agentes de código local?',
            a: 'Si el código o los logs que procesan los LLM locales pueden contener datos de usuarios de la UE o América Latina, se aplican normativas de privacidad regionales. Los LLM locales en sí (Ollama, llama.cpp) no almacenan datos personales, pero los directorios de código y logs que indexan pueden contener información sensible. Asegúrate de que el modelo se despliegue en infraestructura de la empresa sin acceso a API externas. En España y Latinoamérica, consulta con tu equipo de cumplimiento antes de desplegar en producción en sectores regulados.',
          },
          {
            q: '¿Cuál es la mejor opción para pequeñas y medianas empresas hispanohablantes?',
            a: 'Aider ofrece la mejor relación coste-beneficio para pymes: sin dependencia de licencias de IDE, completamente basado en terminal (encaja con entornos de desarrollo existentes), requisitos mínimos de hardware (funciona con un modelo de contexto de 32K), y la pista de auditoría completa está en el log de Git (simplifica el cumplimiento y la revisión de código). Continue.dev es la segunda opción para equipos fuertemente invertidos en VS Code/JetBrains. Cline se vuelve costoso en consumo de tokens y requiere mayor hardware, pero encaja en flujos de trabajo ágiles de refactorización intensiva. Las pymes ahorran costes con despliegue en local con modelos locales — la elección de herramienta debe seguir la infraestructura existente y los flujos de trabajo de los desarrolladores, no el hype.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Reemplazar GitHub Copilot con un LLM local](/es/power-local-llm/replace-github-copilot-with-local-llm) — contexto más amplio de sustitución, incluidos los cálculos de coste y privacidad.',
          '[Mejores modelos de código local en 2026](/es/power-local-llm/best-local-coding-models-2026) — el lado del modelo en la ecuación: Qwen3-Coder vs DeepSeek vs Codestral en benchmarks reales.',
          '[Agentes de IA local con MCP en 2026](/es/power-local-llm/local-ai-agents-with-mcp) — para usuarios que quieren llamadas a herramientas extendidas más allá de las herramientas anteriores.',
          '[Mejores modelos locales para llamadas a herramientas en 2026](/es/power-local-llm/best-local-models-tool-calling-2026) — profundidad técnica adyacente sobre fiabilidad de llamadas a herramientas.',
          '[llama.cpp vs Ollama vs vLLM](/es/local-llms/llamacpp-vs-ollama-vs-vllm) — la capa del motor de inferencia bajo las tres herramientas.',
          '[Hub Power Local LLM](/power-local-llm) — biblioteca completa de guías.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Continue.dev vs Cline vs Aider: Mejor agente de código local en 2026',
      description: 'Continue.dev, Cline y Aider comparados como agentes de código local en 2026. Modelo de edición, integración con IDE, deshacer y estrategia de contexto — elegidos por flujo de trabajo, no por hype.',
      url: 'https://www.promptquorum.com/es/power-local-llm/continue-dev-vs-cline-vs-aider-local',
      inLanguage: 'es',
      datePublished: '2026-05-24',
      dateModified: '2026-12-20',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
},
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-pt.webp',
    title: 'Continue.dev vs Cline vs Aider: Melhor agente de código local em 2026',
    seoTitle: 'Continue.dev vs Cline vs Aider: Agente de código local 2026',
    intro: '**Cline é um agente autônomo do VS Code que planeja, edita e executa comandos em vários arquivos com portões de aprovação explícitos — ideal para refatorações de vários arquivos e caças a bugs exploratórias. Aider é uma CLI orientada ao terminal e nativa do Git que transforma cada edição em um commit com diffs cirúrgicos de busca e substituição — ideal para trabalho em escala de repositório e revisores que querem cada mudança refletida no `git log`. Escolha pela primitiva de fluxo de trabalho (autocompletar vs loop de agente vs diff do Git), não por qual ferramenta parece mais potente.** Continue.dev, Cline e Aider são as três ferramentas de código open-source sérias que se integram corretamente com um LLM local em 2026. Elas não são intercambiáveis: cada uma é construída em torno de uma primitiva de fluxo de trabalho diferente — autocompletar, loop de agente autônomo ou diff nativo do Git. Escolha primeiro pelo fluxo de trabalho e depois pelo modelo, e você evita 90% das dores de integração. Atualização: em 16 de dezembro de 2026, a Cline anunciou que [vai integrar a Replit](https://cline.bot/announcement). Novos cadastros estão encerrados, os créditos Cline e o ClinePass existentes podem ser usados até 15 de janeiro de 2027 e a extensão continua de código aberto sob Apache 2.0.',
    metaDescription:
      'Continue.dev, Cline e Aider comparados como agentes de código local em 2026: modelo de edição, integração com IDE, desfazer e estratégia de contexto.',
    twitterDescription:
      'Três ferramentas de código local, três primitivas de fluxo de trabalho distintas. Continue.dev para autocompletar, Cline para agentes autônomos, Aider para diffs nativos do Git. Veredito por fluxo de trabalho.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Desenvolvedores que executam um LLM de código local (Qwen3-Coder, DeepSeek Coder, Codestral, Llama 3.3) e precisam escolher uma ferramenta que combine com seu editor e fluxo de trabalho de projeto.',
    readTime: '14 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'agente de código local',
    targetKeywords: [
      'continue.dev vs cline',
      'cline vs aider',
      'melhor agente de código local 2026',
      'ferramenta de código llm local',
      'aider llm local',
      'continue.dev llm local',
    ],
    leadAnswerBlock:
      '**Continue.dev, Cline e Aider resolvem problemas distintos com o mesmo modelo local. Continue.dev é construído em torno do autocompletar e de um painel de chat integrado ao IDE — ideal para fluxos de trabalho de edição enquanto você digita no VS Code ou JetBrains.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor agente de código local em 2026: Continue.dev, Cline ou Aider?',
        answer:
          'Escolha o Continue.dev se você passa a maior parte do dia no VS Code ou JetBrains e quer autocompletar mais um painel de chat que acessa sua base de código. Escolha o Cline se você quer um agente autônomo que planeje, edite vários arquivos e execute comandos com portões de aprovação entre as etapas — o mais potente para refatorações e caças a bugs exploratórias. Escolha o Aider se você trabalha no terminal e quer que cada edição fique como um commit do git separado e revisável. Os três funcionam totalmente offline contra qualquer endpoint de LLM local (Ollama, llama.cpp, LM Studio, vLLM). A escolha certa é uma decisão de fluxo de trabalho, não um ranking de qualidade. **O Continue.dev foi descontinuado:** versao final v2.0.0, junho de 2026 - ainda funciona, mas nao recebe mais atualizacoes.',
        bullets: [
          'Continue.dev — autocompletar + chat integrado ao IDE. Ideal para usuários de VS Code e JetBrains que querem edições incrementais sem sair do editor.',
          'Cline — agente autônomo com modos Plan/Act, chamadas de ferramentas e aprovação por etapa. Ideal para refatorações de vários arquivos e caças a bugs.',
          'Aider — CLI de terminal com commits nativos do Git e diffs de busca e substituição. Ideal para trabalho em escala de repositório revisável e com suporte a desfazer.',
          'Os três funcionam com qualquer endpoint local compatível com OpenAI — o Ollama é o caminho mais simples, llama.cpp e vLLM são compatíveis por meio de configurações de provedor.',
          'A adequação ao fluxo de trabalho supera a capacidade bruta. Forçar um desenvolvedor orientado ao terminal a usar o Cline (ou um exclusivo do VS Code a usar o Aider) custa mais tempo do que a ferramenta economiza.',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Tabela comparativa', anchor: '#comparison-table' },
      { label: 'Qual você deve escolher?', anchor: '#which-one' },
      { label: 'Continue.dev: Análise aprofundada', anchor: '#continue-dev' },
      { label: 'Cline: Análise aprofundada', anchor: '#cline' },
      { label: 'Aider: Análise aprofundada', anchor: '#aider' },
      { label: 'Modelo de edição: como cada ferramenta escreve código', anchor: '#edit-model' },
      { label: 'Desfazer e reverter', anchor: '#undo' },
      { label: 'Estratégia de janela de contexto', anchor: '#context' },
      { label: 'Confiabilidade das chamadas de ferramentas', anchor: '#tool-calls' },
      { label: 'Integração com IDE', anchor: '#ide-integration' },
      { label: 'Adequação ao fluxo de trabalho por caso de uso', anchor: '#workflow-fit' },
      { label: 'Árvore de decisão', anchor: '#decision-tree' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: 'A apresentação a seguir cobre: como Continue.dev, Cline e Aider diferem como ferramentas de código local (autocompletar vs agente autônomo vs diffs nativos do git), uma tabela comparativa de recursos, confiabilidade do modelo de edição por ferramenta e tamanho de modelo, estratégia de janela de contexto (32K vs 128K), integração com IDE (VS Code, JetBrains, Vim/SSH) e 6 erros comuns ao escolher uma ferramenta. Baixe o PDF como cartão de referência para agentes de código local.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Os três falam com endpoints compatíveis com OpenAI. O **Ollama** é o backend local mais fluido; **llama.cpp** e **vLLM** funcionam por meio de configurações de provedor ou proxies como o LiteLLM.',
          '**Continue.dev** é autocompletar em primeiro lugar: uma extensão para VS Code e JetBrains com completações FIM (fill-in-the-middle), um painel de chat lateral integrado ao IDE e provedores de contexto `@` (base de código, arquivo, documentação, terminal). O análogo open-source mais próximo do Copilot para modelos locais. **Descontinuado:** versao final v2.0.0, junho de 2026 - ainda funciona, mas nao recebe mais atualizacoes.',
          '**Cline** é agente em primeiro lugar: uma extensão do VS Code com modos Plan e Act explícitos, um loop de chamadas de ferramentas (read_file, write_to_file, execute_command, browser_action) e um portão de aprovação em cada etapa. Projetado para executar de forma autônoma em vários arquivos enquanto você supervisiona.',
          '**Aider** é Git em primeiro lugar: uma CLI de terminal que mantém um mapa de repositório tree-sitter, edita arquivos por meio de blocos de diff de busca e substituição e faz commit de cada mudança. Desfazer é `git reset` — o fluxo de trabalho mais revisável dos três.',
          'A **confiabilidade das chamadas de ferramentas** depende do modelo, não da ferramenta. Qwen3-Coder 30B e DeepSeek-V3 são os chamadores de ferramentas mais confiáveis em maio de 2026; modelos menores (classe 7B) emitem regularmente chamadas de ferramentas malformadas independentemente de qual ferramenta os envolva.',
          'A **estratégia de janela de contexto** difere bastante: o Continue.dev se apoia no índice de base de código integrado e no contexto fixado com `@`, o Cline transmite o conteúdo completo dos arquivos para a conversa (alto uso de tokens), o Aider usa um mapa de repositório tree-sitter mais `/add` e `/drop` explícitos para manter pequeno o conjunto de trabalho.',
          'Para um desenvolvedor individual, a **adequação ao fluxo de trabalho** domina os resultados mais do que qualquer benchmark. A ferramenta que você realmente mantém aberta é a que você deve escolher.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Continue.dev** — autocompletar + chat, VS Code e JetBrains, a instalação com menos atrito dos três. **Descontinuado:** versao final v2.0.0, junho de 2026 - ainda funciona, mas nao recebe mais atualizacoes.',
          '**Cline** — agente autônomo com portões de aprovação, somente VS Code, a maior capacidade e o maior uso de tokens.',
          '**Aider** — CLI de terminal, commits nativos do Git, cada edição é revisável e reversível pelo Git.',
          'Os três são executados contra o mesmo backend local — o **Ollama** é o caminho mais fluido; **llama.cpp** e **vLLM** também funcionam com configuração compatível com OpenAI.',
          '**A confiabilidade das chamadas de ferramentas é uma propriedade do modelo, não da ferramenta.** Qwen3-Coder 30B e DeepSeek-V3 são confiáveis nos três; modelos de classe 7B falham nos três.',
          '**Orçamento de contexto:** Continue.dev e Aider ficam confortáveis com um modelo de contexto de 32K; o Cline precisa de **128K** para tarefas de vários arquivos não triviais.',
          '**Escolha pelo editor:** JetBrains → Continue.dev ou Aider. Vim/Neovim ou SSH → Aider. VS Code com dias de muito autocompletar → Continue.dev. VS Code com refatorações de vários arquivos → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Como Continue.dev, Cline e Aider se comparam em 2026',
        content:
          'As três ferramentas são open-source, gratuitas e funcionam com qualquer endpoint de LLM local. As diferenças estruturais abaixo determinam qual combina com o seu fluxo de trabalho.',
        image: '/images/coding-agent-comparison-en.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider: Continue.dev para autocompletar no VS Code/JetBrains (contexto 32K), Cline para agentes autônomos de vários arquivos no VS Code (128K recomendado), Aider para commits nativos do git no terminal (contexto 32K).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev é autocompletar estilo Copilot, Cline é um agente autônomo que edita entre arquivos, Aider é uma ferramenta de terminal que faz commit de cada edição no Git — escolha pelo fluxo de trabalho, não pelo benchmark.',
          },
          {
            type: 'plain-terms',
            text: 'Três ferramentas gratuitas, o mesmo modelo local, três fluxos de trabalho completamente distintos. O Continue.dev parece o Copilot — Tab para aceitar sugestões dentro do seu editor. O Cline parece um desenvolvedor júnior que você supervisiona — ele planeja e edita entre arquivos enquanto você aprova cada etapa. O Aider parece programação em par no terminal — você fala, ele faz commit. Experimente o que combina com como você já trabalha.',
          },
        ],
        columns: ['Característica', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            'Característica': 'Superfície principal',
            'Continue.dev': 'Extensão de VS Code e JetBrains',
            'Cline': 'Extensão do VS Code + JetBrains (acesso antecipado)',
            'Aider': 'CLI de terminal (qualquer editor ao lado)',
          },
          {
            'Característica': 'Primitiva de fluxo de trabalho',
            'Continue.dev': 'Autocompletar + chat integrado ao IDE',
            'Cline': 'Loop de agente autônomo com portões de aprovação',
            'Aider': 'Edições de diff nativo do Git, cada mudança um commit',
          },
          {
            'Característica': 'Modelo de edição',
            'Continue.dev': 'FIM inline + aplicar ao arquivo a partir do chat',
            'Cline': 'Chamadas de ferramentas (read_file, write_to_file, replace_in_file)',
            'Aider': 'Blocos de diff de busca e substituição; modo "whole" para arquivos pequenos',
          },
          {
            'Característica': 'Edições de vários arquivos',
            'Continue.dev': 'Manual: o chat sugere, você aplica por arquivo',
            'Cline': 'Nativo: o agente edita entre arquivos em uma única tarefa',
            'Aider': 'Nativo: nomeie os arquivos no prompt, as edições caem em um commit',
          },
          {
            'Característica': 'Desfazer / Reverter',
            'Continue.dev': 'Pilha de desfazer do VS Code nas edições aplicadas',
            'Cline': 'Reverter por edição na interface do agente; Git para reversão completa',
            'Aider': '`/undo` reverte o último commit; histórico completo do git abaixo',
          },
          {
            'Característica': 'Protocolo de chamada de ferramentas',
            'Continue.dev': 'Ferramentas da OpenAI (function-calling) no modo Agent',
            'Cline': 'Blocos de ferramentas XML personalizados com esquema rígido',
            'Aider': 'Sem chamadas de ferramentas; instrui o modelo a emitir blocos de diff',
          },
          {
            'Característica': 'Contexto da base de código',
            'Continue.dev': 'Índice local (TF-IDF + embeddings) + provedores `@`',
            'Cline': 'Transmite o conteúdo completo dos arquivos para a conversa',
            'Aider': 'Mapa de repositório Tree-sitter + `/add` e `/drop` manual',
          },
          {
            'Característica': 'Aprovação / Segurança',
            'Continue.dev': 'Pré-visualização de diff antes de cada aplicação',
            'Cline': 'Aprovação por etapa; listas de permissões de autoaprovação configuráveis',
            'Aider': 'Pré-visualização de diff no terminal; a etapa de commit é automática',
          },
          {
            'Característica': 'Melhor para',
            'Continue.dev': 'Editar enquanto digita, chat integrado ao IDE, dias de muito autocompletar',
            'Cline': 'Refatorações de vários arquivos, depuração exploratória, tarefas de repositório',
            'Aider': 'Mudanças revisáveis em escala de repositório, fluxos de trabalho orientados ao terminal',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Qual você deve escolher',
        content:
          '**A ferramenta certa é decidida pelo seu editor, pela sua tolerância a edições autônomas e por como você revisa as mudanças.** Use este atalho.',
        image: '/images/coding-agent-which-one-en.svg',
        imageCaption: 'Qual ferramenta de código local escolher: Continue.dev para autocompletar e chat no IDE (VS Code + JetBrains), Cline para loops de agente de vários arquivos e execução de comandos, Aider para fluxos de trabalho nativos do git no terminal e ambientes SSH.',
        columns: ['Sua situação', 'Escolha'],
        rows: [
          { 'Sua situação': 'Vivo no VS Code ou em um IDE JetBrains e quero autocompletar estilo Copilot', 'Escolha': 'Continue.dev' },
          { 'Sua situação': 'Quero um painel de chat lateral que acesse minha base de código sem enviar arquivos manualmente', 'Escolha': 'Continue.dev' },
          { 'Sua situação': 'Quero um agente que planeje uma refatoração em vários arquivos e pergunte antes de cada etapa', 'Escolha': 'Cline' },
          { 'Sua situação': 'Quero que o modelo possa executar comandos e ler a saída do terminal como parte do seu loop', 'Escolha': 'Cline' },
          { 'Sua situação': 'Reviso as mudanças com `git diff` e quero que cada edição seja commitada automaticamente', 'Escolha': 'Aider' },
          { 'Sua situação': 'Trabalho por SSH ou em um ambiente orientado ao terminal', 'Escolha': 'Aider' },
          { 'Sua situação': 'Preciso dos três fluxos de trabalho ocasionalmente — escolha o mais simples primeiro', 'Escolha': 'Comece com o Continue.dev; adicione o Aider quando precisar de diffs nativos do Git' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev: A escolha orientada ao autocompletar',
        content:
          '**O Continue.dev é o análogo open-source mais próximo do GitHub Copilot para modelos locais.** Sua superfície principal é o editor: completar com Tab enquanto você digita mais um painel de chat lateral que conhece sua base de código.',
        items: [
          '**Caminho de instalação:** VS Code Marketplace e JetBrains Marketplace. A configuração fica em `~/.continue/config.json` (ou `config.yaml`); as definições de modelos, a configuração de autocompletar e os provedores de contexto `@` estão todos lá.',
          '**Primitiva de fluxo de trabalho:** autocompletar via FIM (fill-in-the-middle) mais um painel de chat lateral integrado ao IDE. O painel de chat pode aplicar edições diretamente nos arquivos abertos; um modo Agent adiciona loops de chamadas de ferramentas para tarefas de várias etapas.',
          '**Configuração de modelo local:** o suporte nativo ao Ollama é um bloco de configuração. llama.cpp, LM Studio e qualquer endpoint compatível com OpenAI também funcionam. O padrão usual é executar modelos separados para autocompletar (pequeno, rápido — classe Qwen3-Coder 1.5B) e chat (maior — Qwen3-Coder 30B, DeepSeek-V3).',
          '**Contexto da base de código:** índice local (TF-IDF mais embeddings) na sua pasta de projeto. `@codebase`, `@file`, `@folder`, `@docs`, `@terminal` e provedores personalizados acessam o índice a partir do painel de chat.',
          '**Modelo de edição:** no chat, o modelo propõe um bloco de código; clicar em "Apply" faz um diff contra o arquivo aberto e você aceita ou rejeita a mudança. As edições inline via Cmd/Ctrl+I reescrevem uma seleção no lugar. Ambos os fluxos mostram uma pré-visualização de diff antes de qualquer gravação.',
          '**Onde se destaca:** edição pelo teclado dentro de um IDE que você já usa, baixa sobrecarga cognitiva por edição, ciclo de feedback rápido. A ferramenta que você esquece que instalou.',
          '**Onde fica aquém:** as refatorações de vários arquivos exigem que você conduza o chat por arquivo. As tarefas autônomas de longa duração não são seu modo nativo — o modo Agent está melhorando, mas não é o centro de gravidade do projeto.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Mudanca de status, agosto de 2026: o Continue.dev nao esta mais em desenvolvimento ativo. A Cursor adquiriu a equipe do Continue em 18 de junho de 2026; a versao final foi a v2.0.0, de 19 de junho de 2026, e o repositorio continuedev/continue agora e somente leitura. A extensao ainda instala e funciona com um modelo local, e a licenca Apache 2.0 a mantem disponivel - mas nao havera mais atualizacoes, e mudancas nas APIs dos provedores acabarao quebrando-a. Trate-a como uma ferramenta funcional com data de validade conhecida e prefira Cline ou Aider para qualquer coisa da qual voce pretenda depender por anos.',
          },
          {
            type: 'tip',
            text: 'Execute dois modelos na sua configuração do Continue.dev: um modelo de autocompletar pequeno (Qwen3-Coder 1.5B em Q4_K_M precisa de ~1.5 GB de VRAM) e um modelo de chat maior (Qwen3-Coder 30B Q4_K_M, ~17 GB). Separá-los mantém a latência de autocompletar abaixo de 200 ms enquanto o painel de chat continua útil para perguntas não triviais.',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline: A escolha de agente autônomo',
        content:
          '**O Cline trata o código como uma tarefa de agente, não como uma série de edições.** Você lhe dá um objetivo; ele planeja, lê arquivos, edita-os, executa comandos e pede que você aprove cada etapa.',
        items: [
          '**Caminho de instalação:** VS Code Marketplace, além de um plugin JetBrains (acesso antecipado) para IntelliJ, PyCharm, WebStorm, GoLand e outros. A configuração é feita por GUI dentro do painel da extensão — provedor, modelo, configuração de autoaprovação, instruções personalizadas.',
          '**Primitiva de fluxo de trabalho:** loop de agente autônomo com modos Plan e Act explícitos. O modo Plan raciocina sobre a tarefa sem gravar arquivos; o modo Act executa o plano com chamadas de ferramentas. Um portão de aprovação aparece entre as etapas, a menos que você coloque ferramentas em uma lista de permissões de autoaprovação.',
          '**Configuração de modelo local:** qualquer endpoint compatível com OpenAI. O Ollama é um clique. Para llama.cpp ou vLLM, aponte o Cline para a URL do servidor compatível com OpenAI. O loop de agente consome muitos tokens — reserve um modelo com pelo menos uma janela de contexto de 32K (Qwen3-Coder 30B em 32K, DeepSeek-V3 em 128K).',
          '**Superfície de ferramentas:** `read_file`, `write_to_file`, `replace_in_file`, `execute_command`, `list_files`, `search_files`, `browser_action`, `ask_followup_question`, `attempt_completion`. O conjunto é pequeno e bem documentado; os esquemas de ferramentas usam um formato XML personalizado que o modelo deve emitir corretamente.',
          '**Modelo de edição:** para arquivos de algumas centenas de linhas, o Cline grava o arquivo inteiro. Para arquivos maiores, ele emite operações `replace_in_file` com blocos de busca e substituição explícitos. Os diffs são mostrados no painel antes de cada gravação.',
          '**Onde se destaca:** refatorações de vários arquivos, tarefas exploratórias de "por que este teste está falhando?", fluxos de trabalho de "adicionar um recurso que toca três camadas". O mais potente dos três em tarefas com mais de cinco edições de arquivos.',
          '**Onde fica aquém:** o consumo de tokens é alto — o conteúdo completo dos arquivos é transmitido para a conversa a cada leitura. Sessões longas esgotam os modelos de contexto 32K; modelos de contexto 128K são recomendados para tarefas não triviais. A confiabilidade das chamadas de ferramentas degrada drasticamente em modelos menores (classe 7B) — eles emitem XML malformado e o loop para.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A lista de permissões de autoaprovação do Cline é a diferença entre um agente útil e um tedioso. Permita `read_file`, `list_files` e `search_files` por padrão; mantenha `write_to_file`, `replace_in_file` e `execute_command` com portão até confiar no modelo nesta base de código. Ajuste por projeto.',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider: A escolha nativa do Git',
        content:
          '**O Aider é o único dos três que trata seu repositório como a fonte da verdade, não a conversa.** Cada edição cai como um commit do Git. Desfazer é `git reset`. O histórico do chat é descartável; o log de commits é o artefato.',
        items: [
          '**Caminho de instalação:** `pip install aider-chat` ou `pipx install aider-chat`. Invocação CLI: `aider file1.py file2.py` (os arquivos entram no escopo da conversa). Configuração via `.aider.conf.yml` e substituições por flag.',
          '**Primitiva de fluxo de trabalho:** edição conversacional orientada ao terminal. Digite um prompt; o Aider propõe um diff; se você aceitar, a mudança é commitada. `/add` e `/drop` gerenciam os arquivos no escopo. `/undo` reverte o último commit. `/diff` mostra a mudança mais recente contra HEAD.',
          '**Configuração de modelo local:** qualquer modelo acessível através do LiteLLM — Ollama, servidores compatíveis com OpenAI (llama.cpp, vLLM, LM Studio) ou os provedores de modelos diretamente. `--model ollama_chat/qwen3-coder:30b` é a invocação local típica.',
          '**Contexto da base de código:** mapa de repositório tree-sitter. O Aider analisa seu repositório em busca de definições (funções, classes, métodos), as resume por proximidade aos arquivos no escopo e inclui o resumo no prompt do sistema. O mapa cabe em aproximadamente 1K–4K tokens para repositórios pequenos, mais para grandes — `--map-tokens` limita o orçamento.',
          '**Modelo de edição:** duas estratégias. O modo "diff" emite blocos de busca e substituição que o modelo deve produzir textualmente — cirúrgico, baixo em tokens, mas falha se o modelo parafraseia o bloco de busca. O modo "whole" reescreve arquivos inteiros — robusto em arquivos pequenos, caro em grandes. O Aider seleciona automaticamente os padrões por modelo que combinam com seus pontos fortes conhecidos.',
          '**Onde se destaca:** mudanças em escala de repositório das quais você quer cada etapa no log de commits; programação em par com revisão de código embutida (cada commit é uma unidade de revisão discreta); fluxos de trabalho SSH e devcontainer onde as extensões de IDE não são uma opção.',
          '**Onde fica aquém:** sem autocompletar. Sem pré-visualização no IDE por padrão (funciona bem em um painel de terminal do VS Code ao lado do seu editor, mas não é integrado). O formato de edição de diff é sensível à qualidade da saída do modelo — um modelo que parafraseia o bloco de busca em vez de reproduzi-lo vai falhar as edições e você verá tentativas de repetição no terminal.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Defina `auto-commits: true` (o valor padrão) e use `git rebase -i` para esmagar os commits do Aider no final de um recurso. Os commits detalhados durante o trabalho são valiosos para `/undo`; o commit final esmagado é o que seu time revisa. O Aider documenta exatamente esse padrão.',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: 'Modelo de edição: como cada ferramenta escreve código',
        content:
          '**O modelo de edição é o maior determinante individual de como cada ferramenta funciona.** Mesmo modelo, mesma tarefa — três artefatos muito distintos.',
        image: '/images/coding-agent-edit-model-en.svg',
        imageCaption: 'Confiabilidade do modelo de edição por ferramenta: em modelos 7B, o Continue.dev é o mais tolerante, o Aider rejeita blocos que não coincidem, o Cline para com XML malformado; em modelos 30B+ de código (Qwen3-Coder, DeepSeek-V3), os três são confiáveis.',
        items: [
          '**Continue.dev** — para autocompletar: os tokens FIM ao redor do cursor produzem completações inline. Para edições guiadas pelo chat: o modelo retorna um bloco de código delimitado; "Apply" faz um diff contra o arquivo aberto e o apresenta para aceitar/rejeitar. Para edições inline (Cmd/Ctrl+I sobre uma seleção): o modelo reescreve a seleção no lugar e o diff é mostrado ali mesmo.',
          '**Cline** — cada edição é uma chamada de ferramenta. `write_to_file` para arquivos novos ou reescritas completas, `replace_in_file` para mudanças cirúrgicas com blocos explícitos `<<<<<<< SEARCH` / `>>>>>>> REPLACE`. As chamadas de ferramentas são validadas contra um esquema; as malformadas geram um "tool error" que o agente vê e repete. A conversa são chamadas de ferramentas estruturadas e resultados de ferramentas, não prosa livre.',
          '**Aider** — blocos de diff de busca e substituição renderizados em prosa simples, analisados na CLI. O modelo emite algo parecido com um bloco delimitado de diff unificado; o Aider o aplica e faz commit. Se o bloco SEARCH não coincidir exatamente com o arquivo, a edição é rejeitada e o Aider pede ao modelo que repita.',
          '**Ranking de confiabilidade em um modelo de classe 7B:** Continue.dev > Aider > Cline. O "Apply" do Continue.dev é tolerante — as pequenas paráfrases são reconciliadas pelo algoritmo de diff. O Aider rejeita de imediato em blocos de busca que não coincidem, mas a falha é barulhenta e recuperável. O formato de ferramenta XML do Cline é o mais frágil em modelos pequenos — as chamadas de ferramentas malformadas param o loop.',
          '**Ranking de confiabilidade em um modelo de chamadas de ferramentas 30B+ (Qwen3-Coder 30B, DeepSeek-V3):** os três convergem — o modelo tem a capacidade de emitir blocos de diff precisos e chamadas de ferramentas bem formadas de maneira consistente.',
          'Para técnicas de prompting estruturado que melhoram a geração de código independentemente de qual ferramenta os envolva, consulte [Escreva código melhor com IA](/pt/prompt-engineering/write-better-code-with-ai).',
        ],
      },
      undo: {
        id: 'undo',
        title: 'Desfazer, reverter e a pergunta "O que o agente acabou de fazer?"',
        content:
          '**Desfazer é o recurso sem glamour que você só percebe quando precisa dele.** As três ferramentas são recuperáveis; a diferença está em quanto atrito há entre "isso foi um erro" e "o erro sumiu".',
        items: [
          '**Continue.dev** — as edições aplicadas se juntam à pilha de desfazer do VS Code. Cmd/Ctrl+Z reverte a aplicação mais recente por arquivo. Para reverter vários arquivos, seu fluxo de trabalho de Git existente faz o trabalho pesado. Não há um comando em nível de ferramenta de "desfazer toda esta conversa".',
          '**Cline** — a interface do agente mostra cada etapa como um cartão; reverter por edição é um clique. Os cartões persistem durante a duração da tarefa. Após finalizar a tarefa, a reversão é via Git — o Cline não faz commit automaticamente, então você pode ter um monte de mudanças sem commit após uma sessão longa.',
          '**Aider** — `/undo` reverte o commit mais recente; repita para voltar mais. Como cada edição é um commit separado, a granularidade coincide passo a passo com a conversa. `git reflog` recupera tudo o que `/undo` não puder.',
          '**A implicação prática:** se você tende a deixar um agente funcionando 20 minutos sem supervisão, o Aider lhe dá o artefato mais revisável depois (um log de commits limpo) e o Cline lhe dá a trilha de auditoria em andamento mais legível (cartões por etapa, mas sem commits). O Continue.dev pressupõe que você ficou no teclado durante todo o processo.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para sessões do Cline, execute `git stash` antes de começar uma tarefa não trivial. Se o agente sair do trilho, `git stash drop` limpa mais rápido do que reverter por arquivo. Para o Aider, o log de commits existente é a rede de segurança — não faça nada a mais.',
          },
        ],
      },
      context: {
        id: 'context',
        title: 'Estratégia de janela de contexto: para onde vão os tokens',
        content:
          '**As três ferramentas gastam tokens de maneira diferente.** Esta é a decisão de orçamento mais importante quando você tem um modelo com uma janela de contexto menor (32K ou menos) e um repositório não trivial.',
        image: '/images/coding-agent-context-strategy-en.svg',
        imageCaption: 'Estratégia de janela de contexto: Continue.dev usa recuperação de índice sob demanda (mínimo 32K), Cline transmite arquivos completos (128K recomendado para tarefas de vários arquivos), Aider usa mapa de repositório tree-sitter mais /add explícito (mínimo 32K).',
        items: [
          '**Continue.dev** — índice TF-IDF mais embeddings sobre o projeto. A recuperação é sob demanda: apenas os trechos relevantes para a mensagem de chat atual caem no prompt. `@codebase` dispara uma busca semântica; `@file path/to/x.ts` injeta o arquivo literalmente. O uso de tokens escala com o que você fixa, não com o tamanho do repositório.',
          '**Cline** — o conteúdo completo dos arquivos é transmitido para a conversa a cada leitura. Um arquivo de 500 linhas consome ~3K–5K tokens; uma tarefa de agente que toca 8 arquivos consome 25K–40K tokens antes de qualquer raciocínio acontecer. Mínimo recomendado: janela de contexto de 32K; 128K é confortável.',
          '**Aider** — mapa de repositório tree-sitter (por padrão ~2K tokens, configurável via `--map-tokens`) mais o conteúdo dos arquivos explicitamente adicionados com `/add`. O mapa é um resumo apenas de definições, não código completo, então escala muito melhor com o tamanho do repositório do que transmitir arquivos. `/drop` os arquivos quando não estiverem mais no escopo.',
          '**Implicação prática para um modelo de contexto de 32K:** Continue.dev e Aider ficam confortáveis na maioria dos repositórios; o Cline começa a sofrer pressão de contexto em tarefas que tocam mais de 5–6 arquivos, a menos que você troque para um modelo de contexto de 128K.',
          '**Implicação prática para um modelo de contexto de 128K:** os três são confortáveis. O maior consumo do Cline deixa de importar; o fator decisivo volta a ser a primitiva de fluxo de trabalho.',
          'Para uma explicação mais aprofundada sobre janelas de contexto e por que os modelos perdem informação no meio do contexto, consulte [Janelas de contexto explicadas: por que a IA esquece](/pt/prompt-engineering/context-windows-explained-why-ai-forgets).',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'A confiabilidade das chamadas de ferramentas é uma propriedade do modelo',
        content:
          '**As falhas de chamadas de ferramentas costumam ser atribuídas incorretamente à ferramenta.** Na prática, o modelo emite uma chamada malformada, a ferramenta valida estritamente e o loop para. O mesmo modelo em uma ferramenta diferente produz o mesmo modo de falha.',
        items: [
          '**Modelos que realizam chamadas de ferramentas confiáveis para estas ferramentas (maio de 2026):** Qwen3-Coder 30B (o melhor no formato XML do Cline), DeepSeek-V3 (contexto amplo, forte em planos de várias etapas), Llama 3.3 70B (lento, mas confiável), Codestral 22B (rápido, menor horizonte de planejamento).',
          '**Modelos que têm dificuldades:** qualquer coisa abaixo de 7B, a maioria dos modelos de propósito geral abaixo de 13B sem ajuste fino de código, e quantizações mais agressivas que Q4_K_M na faixa inferior. Sintomas: XML malformado no Cline, blocos SEARCH parafraseados no Aider, código delimitado que não coincide com o arquivo aberto no Continue.dev.',
          '**A solução raramente é "trocar de ferramenta".** É "trocar de modelo" ou "aumentar a quantização". Um Qwen3-Coder 30B em Q4_K_M realiza chamadas de ferramentas de maneira confiável nas três ferramentas. Um Llama 3.2 3B em Q4 vai falhar nas três.',
          '**O modo Agent do Continue.dev** usa JSON padrão de chamada de ferramentas da OpenAI. A maioria dos modelos ajustados para código lida bem com isso.',
          '**O formato XML do Cline** é o mais exigente — o modelo deve produzir uma estrutura XML exata. Os modelos ajustados para código treinados em formatos diversos (Qwen3-Coder, DeepSeek Coder) lidam com isso; os modelos de propósito geral frequentemente não.',
          '**O Aider não tem chamadas de ferramentas em si** — ele analisa blocos de busca e substituição da prosa. A pergunta de "confiabilidade" se torna "o modelo reproduz os blocos SEARCH literalmente?", o que a maioria dos modelos ajustados para código de 22B ou mais faz bem.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ao avaliar um novo modelo local, teste-o na ferramenta que você realmente usa, não em um benchmark genérico de chamadas de ferramentas. O sinal relevante é se o seu fluxo de trabalho diário para. Um modelo que obtém 85% em um benchmark público de chamadas de ferramentas pode falhar metade das suas tarefas do Cline se não emitir de maneira confiável o XML específico do Cline.',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'Integração com IDE e alcance do editor',
        content:
          '**O alcance do editor é onde as três ferramentas divergem de forma mais visível.** Esta é a dimensão que mais importa para a maioria dos leitores; também é a mais fácil de testar em 10 minutos.',
        items: [
          '**Continue.dev** — VS Code Marketplace e JetBrains Marketplace. A build do JetBrains é real (IntelliJ, PyCharm, GoLand, WebStorm, etc.) e tem paridade de recursos com a build do VS Code para autocompletar e chat. Os usuários do Cursor podem instalar a extensão do VS Code; o comportamento coincide com o VS Code.',
          '**Cline** — VS Code Marketplace, mais um plugin JetBrains (acesso antecipado para IntelliJ, PyCharm, WebStorm, GoLand, Android Studio) e a mesma superfície de extensão no Cursor e no Windsurf (ambos forks do VS Code, nenhum testado oficialmente). A versão JetBrains é mais recente que a do VS Code e, portanto, menos testada na prática.',
          '**Aider** — orientado ao terminal; integra-se com qualquer editor ficando ao lado dele. VS Code: abra o terminal integrado, execute o Aider, edite no painel do editor enquanto o Aider faz commit. JetBrains: o mesmo padrão no terminal do JetBrains. Vim/Neovim: combinado com `:e!` para recarregar após os commits do Aider, este é um fluxo produtivo. Cursor: idêntico ao VS Code.',
          '**Implicação prática para usuários do JetBrains:** Continue.dev e Aider continuam sendo as opções mais maduras; o plugin JetBrains do Cline agora também funciona, mas está em acesso antecipado — espere mais arestas do que na extensão do VS Code.',
          '**Implicação prática para usuários do Vim/Neovim:** o Aider é a opção natural. O Continue.dev tem integrações de Neovim da comunidade com maturidade variável; a superfície oficial é VS Code e JetBrains.',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'Adequação ao fluxo de trabalho por caso de uso',
        content:
          '**O modelo mais útil é "que tipo de dia você está tendo".** Adapte a ferramenta ao dia, não o contrário.',
        image: '/images/coding-agent-workflow-fit-en.svg',
        imageCaption: 'Adequação ao fluxo de trabalho: Continue.dev para autocompletar e perguntas no IDE; Cline para refatorações de vários arquivos e depuração exploratória com acesso a comandos; Aider para mudanças nativas do git, SSH e fluxos de trabalho Vim/Neovim.',
        columns: ['Caso de uso', 'Melhor opção', 'Por quê'],
        rows: [
          {
            'Caso de uso': 'Adicionar uma função a um arquivo existente com autocompletar',
            'Melhor opção': 'Continue.dev',
            'Por quê': 'O autocompletar FIM é a primitiva natural; você não precisa de chat',
          },
          {
            'Caso de uso': 'Perguntar "o que esta função faz?" sem sair do editor',
            'Melhor opção': 'Continue.dev',
            'Por quê': 'O chat no IDE com `@file` é o caminho com menos atrito',
          },
          {
            'Caso de uso': 'Refatorar uma função em mais de 5 arquivos',
            'Melhor opção': 'Cline',
            'Por quê': 'Edições nativas de vários arquivos com aprovação por etapa',
          },
          {
            'Caso de uso': '"Por que este teste está falhando?" — caça a bugs exploratória',
            'Melhor opção': 'Cline',
            'Por quê': 'O loop de agente executa comandos, lê logs e itera',
          },
          {
            'Caso de uso': 'Renomeação em escala de repositório ou migração de API com commits revisáveis',
            'Melhor opção': 'Aider',
            'Por quê': 'Cada edição se torna um commit; trivial de revisar e desfazer',
          },
          {
            'Caso de uso': 'SSH em um servidor, trabalhar sem IDE',
            'Melhor opção': 'Aider',
            'Por quê': 'Somente terminal por design',
          },
          {
            'Caso de uso': 'Usuário de Vim ou Neovim como ferramenta principal',
            'Melhor opção': 'Aider',
            'Por quê': 'Combina de forma natural com a edição orientada ao terminal',
          },
          {
            'Caso de uso': 'Usuário de IDE JetBrains (IntelliJ, GoLand, PyCharm)',
            'Melhor opção': 'Continue.dev ou Aider',
            'Por quê': 'Mais maduro; o plugin JetBrains do Cline é acesso antecipado',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Árvore de decisão: qual você deve escolher',
        content:
          '**Cinco perguntas, em ordem, levam a maioria dos leitores à escolha certa.**',
        items: [
          '**1. Você está no JetBrains, Vim ou trabalhando por SSH?** → Se sim: para JetBrains, Continue.dev e Aider são as opções mais maduras (o Cline também tem plugin JetBrains, mas em acesso antecipado). Para Vim/SSH: Aider. Pule para a Q4. Se não, continue.',
          '**2. Você quer um agente autônomo que edite vários arquivos em uma única tarefa?** → Sim: Cline. Não: continue.',
          '**3. Você quer autocompletar mais um painel de chat integrado ao IDE?** → Sim: Continue.dev. Não: continue.',
          '**4. Você revisa as mudanças com `git diff` e quer que cada edição seja commitada automaticamente?** → Sim: Aider. Não: Continue.dev (a opção padrão).',
          '**5. Ainda na dúvida?** → Comece com o Continue.dev. É a instalação com menos atrito, funciona no editor que você provavelmente já usa, e adicionar o Aider mais tarde para o trabalho orientado ao terminal é simples. O Cline é o mais disruptivo de adicionar a um fluxo de trabalho; adote-o somente quando souber que quer o loop de agente.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao escolher uma ferramenta de código local',
        items: [
          '**Erro 1: escolher a ferramenta antes do modelo.** Um modelo ajustado para código de 30B em qualquer uma das três ferramentas supera um modelo de propósito geral de 7B na "melhor" ferramenta. Escolha o modelo primeiro; a ferramenta é a segunda decisão.',
          '**Erro 2: usar um único modelo para autocompletar e chat no Continue.dev.** O autocompletar precisa de latência abaixo de 200 ms; o chat tolera segundos. Execute um modelo de autocompletar pequeno e um modelo de chat maior na mesma configuração.',
          '**Erro 3: deixar a autoaprovação do Cline totalmente aberta.** Um loop de modelo com `execute_command` autoaprovado pode causar dano real. Mantenha as ferramentas destrutivas com portão até confiar no modelo nesta base de código.',
          '**Erro 4: usar o Aider com um modelo que parafraseia o código.** Se o modelo não consegue reproduzir os blocos SEARCH literalmente, cada edição falha. Use um modelo ajustado para código de 22B ou mais (Qwen3-Coder, DeepSeek Coder, Codestral) para edições de diff confiáveis.',
          '**Erro 5: trocar de ferramenta para resolver um problema do modelo.** Se as chamadas de ferramentas falham no Cline, provavelmente também falharão no modo Agent do Continue.dev pela mesma razão. Diagnostique o modelo primeiro.',
          '**Erro 6: executar o Cline contra um modelo de contexto de 32K em tarefas de vários arquivos.** O consumo de tokens estoura o orçamento no meio da tarefa. Use um modelo de contexto de 128K para o trabalho não trivial com o Cline.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação do Continue.dev](https://docs.continue.dev/) — guia de configuração oficial, configuração de modelos, provedores de contexto `@` e referência do modo Agent.',
          '[Repositório do Cline no GitHub](https://github.com/cline/cline) — código-fonte, esquemas de ferramentas, comportamento do modo Plan/Act e arquitetura da extensão.',
          '[Documentação do Aider](https://aider.chat/) — referência oficial de CLI, documentação do formato de edição, mecânicas do mapa de repositório e padrões por modelo.',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library) — modelos locais disponíveis e níveis de quantização referenciados para cada ferramenta.',
          '[Cartão do modelo Qwen3-Coder](https://huggingface.co/Qwen/Qwen3-Coder-30B) — arquitetura, comprimentos de contexto compatíveis e dados de treinamento de chamadas de ferramentas para o modelo de código recomendado.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é a melhor opção para usuários do VS Code?',
            a: 'Os três funcionam no VS Code, mas Continue.dev e Cline são as opções naturais. Continue.dev para autocompletar em primeiro lugar e chat integrado ao IDE; Cline para tarefas de agente autônomo. O Aider funciona perfeitamente a partir do terminal integrado do VS Code, mas não se integra à superfície do editor em si — sua interface é o terminal.',
          },
          {
            q: 'O Cline é compatível com o IDE Cursor?',
            a: 'O Cursor é um fork do VS Code e aceita extensões do VS Code. O Cline se instala e executa no Cursor; a superfície da extensão é idêntica. O time do Cline não foca oficialmente no Cursor, então os casos limite (APIs específicas do Cursor, mudanças futuras do Cursor) não são garantidos, mas na prática os usuários não relatam problemas.',
          },
          {
            q: 'O Aider pode funcionar sem Git?',
            a: 'Sim, mas você perderia a primitiva de fluxo de trabalho que o define. O Aider funciona em diretórios sem Git com `--no-git`; as edições são aplicadas mas não há commits, então `/undo` fica desabilitado e a reversão recai no histórico de diffs do modelo dentro da sessão. Para trabalho não trivial, inicialize um repositório Git — mesmo um ignorado — antes de começar.',
          },
          {
            q: 'Qual tem a melhor refatoração de vários arquivos?',
            a: 'Cline para trabalho autônomo de vários arquivos — ele planeja entre arquivos, os lê conforme necessário e edita com aprovação por etapa. Aider para trabalho revisável de vários arquivos onde você nomeia os arquivos explicitamente e quer que cada edição seja commitada. O Continue.dev exige condução manual por arquivo; é o mais fraco dos três em refatorações de vários arquivos.',
          },
          {
            q: 'Eles são compatíveis com o Ollama local de imediato?',
            a: 'Sim. O Continue.dev tem um provedor nativo de Ollama com um bloco de configuração. O Cline lista o Ollama no menu suspenso de provedores. O Aider suporta o Ollama através do LiteLLM com `--model ollama_chat/<model-name>`. O Ollama é o backend local com menos atrito para os três.',
          },
          {
            q: 'Qual funciona melhor com o Qwen3-Coder?',
            a: 'O Qwen3-Coder 30B é confiável nas três ferramentas em maio de 2026 — lida com o formato de ferramenta XML do Cline, os blocos de busca e substituição do Aider e os fluxos de trabalho de autocompletar + chat do Continue.dev sem degradação perceptível. As variantes menores do Qwen3-Coder (classe 7B) realizam chamadas de ferramentas com menos confiabilidade e funcionam melhor no modo somente autocompletar do Continue.dev do que no loop de agente do Cline.',
          },
          {
            q: 'Posso usar essas ferramentas com o modo local do Cursor?',
            a: 'Os recursos integrados do Cursor (autocompletar com Tab, Cmd+K) usam o roteamento de modelos próprio do Cursor, não essas ferramentas. Para usar um LLM local no Cursor, instale o Continue.dev ou o Cline como extensões do VS Code dentro do Cursor — eles trazem sua própria configuração de provedor independente da do Cursor. O Aider funciona no terminal integrado do Cursor do mesmo jeito que no do VS Code.',
          },
          {
            q: 'Qual é a mais estável para sessões longas?',
            a: 'Aider, por não ter estado em processo que possa corromper — cada edição é um commit, e uma falha de sessão perde apenas a conversa, não o trabalho. O Continue.dev é estável ao longo de sessões longas no IDE. As sessões longas do Cline podem sofrer pressão na janela de contexto com modelos menores; reiniciar tarefas entre refatorações grandes evita o problema.',
          },
          {
            q: 'Eles são compatíveis com prompts de sistema personalizados?',
            a: 'Os três. Continue.dev: `systemMessage` por modelo em `config.json`. Cline: campo "Custom Instructions" na configuração da extensão. Aider: flag `--system-prompt` ou padrões por modelo em `.aider.conf.yml`. Os prompts personalizados são especialmente úteis para o Cline (orientar o comportamento do modo Plan) e o Aider (aplicar um estilo de código consistente entre commits).',
          },
          {
            q: 'O que os times de DevOps ou de plataforma devem considerar sobre privacidade ao usar agentes de código local?',
            a: 'Se o código ou os logs que os LLMs locais processam puderem conter dados de usuários brasileiros ou da América Latina, aplicam-se normas regionais de privacidade. Os LLMs locais em si (Ollama, llama.cpp) não armazenam dados pessoais, mas os diretórios de código e logs que indexam podem conter informações sensíveis. Garanta que o modelo seja implantado em infraestrutura da empresa sem acesso a APIs externas. No Brasil, a LGPD (Lei Geral de Proteção de Dados) e a ANPD (Autoridade Nacional de Proteção de Dados) regulam o tratamento de dados pessoais — consulte seu time de conformidade antes de implantar em produção em setores regulados.',
          },
          {
            q: 'Qual é a melhor opção para pequenas e médias empresas brasileiras?',
            a: 'O Aider oferece a melhor relação custo-benefício para PMEs: sem dependência de licenças de IDE, totalmente baseado em terminal (combina com ambientes de desenvolvimento existentes), requisitos mínimos de hardware (funciona com um modelo de contexto de 32K) e a trilha de auditoria completa fica no log do Git (simplifica a conformidade e a revisão de código). O Continue.dev é a segunda opção para times fortemente investidos em VS Code/JetBrains. O Cline fica caro em consumo de tokens e exige mais hardware, mas combina com fluxos de trabalho ágeis de refatoração intensiva. As PMEs economizam custos com implantação local com modelos locais — a escolha da ferramenta deve seguir a infraestrutura existente e os fluxos de trabalho dos desenvolvedores, não o hype.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Substituir o GitHub Copilot por um LLM local](/pt/power-local-llm/replace-github-copilot-with-local-llm) — contexto mais amplo de substituição, incluindo os cálculos de custo e privacidade.',
          '[Melhores modelos de código local em 2026](/pt/power-local-llm/best-local-coding-models-2026) — o lado do modelo na equação: Qwen3-Coder vs DeepSeek vs Codestral em benchmarks reais.',
          '[Agentes de IA local com MCP em 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — para usuários que querem chamadas de ferramentas estendidas além das ferramentas acima.',
          '[Melhores modelos locais para chamadas de ferramentas em 2026](/pt/power-local-llm/best-local-models-tool-calling-2026) — profundidade técnica adjacente sobre confiabilidade de chamadas de ferramentas.',
          '[llama.cpp vs Ollama vs vLLM](/pt/local-llms/llamacpp-vs-ollama-vs-vllm) — a camada do motor de inferência sob as três ferramentas.',
          '[Hub Power Local LLM](/power-local-llm) — biblioteca completa de guias.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Continue.dev vs Cline vs Aider: Melhor agente de código local em 2026',
      description: 'Continue.dev, Cline e Aider comparados como agentes de código local em 2026. Modelo de edição, integração com IDE, desfazer e estratégia de contexto — escolhidos por fluxo de trabalho, não por hype.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/continue-dev-vs-cline-vs-aider-local',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-24',
      dateModified: '2026-12-20',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
},
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-ar.webp',
    title: '⁨Continue.dev⁩ مقابل ⁨Cline⁩ مقابل ⁨Aider⁩: أفضل وكيل برمجة محلي في ⁨2026⁩',
    seoTitle: '⁨Continue.dev⁩ مقابل ⁨Cline⁩ و⁨Aider⁩: أيّها لعملك؟',
    intro: '**أما Cline فوكيل مستقل في VS Code يُخطط ويحرر وينفذ أوامر عبر ملفات متعددة مع بوابات موافقة صريحة — الأمثل لإعادة الهيكلة متعددة الملفات والبحث الاستكشافي عن الأخطاء. وأداة Aider هي واجهة سطر أوامر أصيلة في Git تحوّل كل تحرير إلى commit بفوارق جراحية من بحث واستبدال — الأمثل للعمل على نطاق المستودع والمراجعين الذين يريدون كل تغيير في `git log`. اختر حسب بدائية سير العمل (إكمال تلقائي مقابل حلقة وكيل مقابل فوارق Git)، لا حسب أيّ الأدوات يبدو أقوى.** تُعدّ أدوات Continue.dev وCline وAider الأدوات الثلاث الجادة مفتوحة المصدر للبرمجة التي تتكامل بسلاسة مع نموذج لغوي محلي في عام 2026. وهي ليست قابلة للتبادل؛ إذ تقوم كلٌّ منها على بدائية سير عمل مختلفة: الإكمال التلقائي، أو حلقة الوكيل المستقل، أو الفوارق الأصيلة في Git. اختر أولاً بحسب سير العمل ثم النموذج، وستتجنب 90% من مشكلات التكامل. تحديث: في 16 ديسمبر 2026 أعلنت Cline أنها [تنضم إلى Replit](https://cline.bot/announcement). أُغلق التسجيل للحسابات الجديدة، ويمكن استخدام أرصدة Cline وClinePass الحالية حتى 15 يناير 2027، وتبقى الإضافة مفتوحة المصدر بترخيص Apache 2.0.',
    metaDescription:
      'Continue.dev للإكمال التلقائي وCline للوكيل المستقل وAider لفوارق Git. مقارنة نموذج التحرير والتكامل مع IDE وخيارات التراجع محلياً.',
    twitterDescription:
      'ثلاث أدوات برمجة محلية، وثلاث بدائيات سير عمل مختلفة. تطبيق Continue.dev للإكمال التلقائي، وأداة Cline للوكلاء المستقلين، وأداة Aider للفوارق الأصيلة في Git. الحكم حسب سير العمل.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'المطورون الذين يشغّلون نموذجاً لغوياً محلياً للبرمجة (Qwen3-Coder أو DeepSeek Coder أو Codestral أو Llama 3.3) ويحتاجون إلى اختيار أداة تتناسب مع محرر النصوص وسير عمل مشروعهم.',
    readTime: '14 دقائق قراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'وكيل البرمجة المحلي',
    targetKeywords: [
      'continue.dev مقابل cline',
      'cline مقابل aider',
      'أفضل وكيل برمجة محلي 2026',
      'أداة برمجة llm محلية',
      'aider نموذج لغوي محلي',
      'continue.dev نموذج لغوي محلي',
    ],
    leadAnswerBlock:
      '**تحلّ Continue.dev وCline وAider مشكلات مختلفة باستخدام النموذج المحلي ذاته. تُبنى Continue.dev حول الإكمال التلقائي ولوحة دردشة مدمجة في بيئة التطوير — الأمثل لسير عمل التحرير أثناء الكتابة في VS Code أو JetBrains.**',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل وكيل برمجة محلي في 2026: Continue.dev أم Cline أم Aider؟',
        answer:
          'اختر Continue.dev إذا كنت تقضي معظم يومك في VS Code أو JetBrains وتريد إكمالاً تلقائياً مع لوحة دردشة تصل إلى قاعدة الكود لديك. اختر Cline إذا أردت وكيلاً مستقلاً يُخطط ويحرر ملفات متعددة وينفذ أوامر مع بوابات موافقة بين الخطوات — الأقوى لإعادة الهيكلة والبحث الاستكشافي عن الأخطاء. اختر Aider إذا كنت تعمل في الطرفية وتريد أن يُودَع كل تحرير كـcommit منفصل وقابل للمراجعة في git. تعمل الأدوات الثلاث بالكامل دون اتصال بأي نقطة نهاية لنموذج لغوي محلي (Ollama أو llama.cpp أو LM Studio أو vLLM). الاختيار الصحيح قرار يتعلق بسير العمل، لا بترتيب الجودة. **Continue.dev متوقّف عن التطوير:** الإصدار الأخير v2.0.0 في يونيو 2026 - لا يزال يعمل لكنه لم يعد يُحدَّث.',
        bullets: [
          'تطبيق Continue.dev — إكمال تلقائي + دردشة مدمجة في بيئة التطوير. الأمثل لمستخدمي VS Code وJetBrains الذين يريدون تعديلات تدريجية دون مغادرة المحرر.',
          'أداة Cline — وكيل مستقل بأوضاع التخطيط والتنفيذ واستدعاءات الأدوات والموافقة خطوة بخطوة. الأمثل لإعادة الهيكلة متعددة الملفات والبحث عن الأخطاء.',
          'أداة Aider — واجهة سطر أوامر بـcommits أصيلة في Git وفوارق بحث واستبدال. الأمثل للعمل القابل للمراجعة على نطاق المستودع مع دعم التراجع.',
          'تعمل الأدوات الثلاث مع أي نقطة نهاية محلية متوافقة مع OpenAI — Ollama هو الطريق الأيسر، وllama.cpp وvLLM مدعومان عبر إعدادات الموفر.',
          'ملاءمة سير العمل تتفوق على القدرة الخام. إجبار مطور يعمل في الطرفية على Cline (أو مطور يعمل في VS Code على Aider) يكلّف وقتاً أكثر مما توفره الأداة.',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: 'أبرز النقاط', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'جدول المقارنة', anchor: '#comparison-table' },
      { label: 'أيّها يجب أن تختار؟', anchor: '#which-one' },
      { label: 'Continue.dev: دراسة معمّقة', anchor: '#continue-dev' },
      { label: 'Cline: دراسة معمّقة', anchor: '#cline' },
      { label: 'Aider: دراسة معمّقة', anchor: '#aider' },
      { label: 'نموذج التحرير: كيف تكتب كل أداة الكود', anchor: '#edit-model' },
      { label: 'التراجع والرجوع', anchor: '#undo' },
      { label: 'استراتيجية نافذة السياق', anchor: '#context' },
      { label: 'موثوقية استدعاءات الأدوات', anchor: '#tool-calls' },
      { label: 'التكامل مع بيئة التطوير', anchor: '#ide-integration' },
      { label: 'ملاءمة سير العمل حسب حالة الاستخدام', anchor: '#workflow-fit' },
      { label: 'شجرة القرار', anchor: '#decision-tree' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: 'يتناول عرض الشرائح أدناه: كيف تختلف Continue.dev وCline وAider كأدوات برمجة محلية (إكمال تلقائي مقابل وكيل مستقل مقابل فوارق أصيلة في git)، وجدول مقارنة الميزات جنباً إلى جنب، وموثوقية نموذج التحرير حسب الأداة وحجم النموذج، واستراتيجية نافذة السياق (32K مقابل 128K)، والتكامل مع بيئة التطوير (VS Code وJetBrains وVim/SSH)، و6 أخطاء شائعة عند اختيار أداة. نزّل ملف PDF كبطاقة مرجعية لوكلاء البرمجة المحلية.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**تطبيق Continue.dev** يضع الإكمال التلقائي في المقدمة: إضافة لـVS Code وJetBrains مع إكمالات FIM (fill-in-the-middle)، ولوحة دردشة جانبية مدمجة في بيئة التطوير، وموفري سياق `@` (قاعدة الكود، الملف، المستندات، الطرفية). الأقرب مفتوح المصدر إلى Copilot للنماذج المحلية. **متوقّف عن التطوير:** الإصدار الأخير v2.0.0 في يونيو 2026 - لا يزال يعمل لكنه لم يعد يُحدَّث.',
          '**أداة Cline** تضع الوكيل في المقدمة: إضافة لـVS Code بأوضاع التخطيط والتنفيذ الصريحة، وحلقة استدعاءات الأدوات (read_file وwrite_to_file وexecute_command وbrowser_action)، وبوابة موافقة عند كل خطوة. مصممة للعمل باستقلالية عبر ملفات متعددة بينما تشرف أنت.',
          '**أداة Aider** تضع Git في المقدمة: واجهة سطر أوامر تحافظ على خريطة مستودع tree-sitter، وتحرر الملفات عبر كتل فارق بحث واستبدال، وتودع كل تغيير. التراجع هو `git reset` — سير العمل الأكثر قابلية للمراجعة بين الثلاثة.',
          'تتحدث الأدوات الثلاث مع نقاط النهاية المتوافقة مع OpenAI. **Ollama** هو الخلفية المحلية الأسلس؛ وتعمل **llama.cpp** و**vLLM** عبر إعدادات الموفر أو وكلاء مثل LiteLLM.',
          '**موثوقية استدعاءات الأدوات** تعتمد على النموذج لا على الأداة. Qwen3-Coder 30B وDeepSeek-V3 هما الأكثر موثوقية في استدعاءات الأدوات في مايو 2026؛ أما النماذج الأصغر (فئة 7B) فتُصدر باستمرار استدعاءات أدوات مشوّهة بغض النظر عن الأداة المستخدمة.',
          '**تختلف استراتيجية نافذة السياق** اختلافاً واضحاً: تعتمد Continue.dev على فهرس قاعدة الكود المضمّن والسياق المثبّت بـ`@`، بينما يبث Cline محتوى الملفات كاملاً إلى المحادثة (استهلاك توكن مرتفع)، ويستخدم Aider خريطة مستودع tree-sitter مع `/add` و`/drop` الصريحين للإبقاء على مجموعة العمل صغيرة.',
          'بالنسبة للمطور المنفرد، تُهيمن **ملاءمة سير العمل** على النتائج أكثر من أي معيار قياسي. الأداة التي تبقيها فعلاً مفتوحة هي التي ينبغي أن تختارها.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**تطبيق Continue.dev** — إكمال تلقائي + دردشة، VS Code وJetBrains، الأقل احتكاكاً في التثبيت بين الثلاثة. **متوقّف عن التطوير:** الإصدار الأخير v2.0.0 في يونيو 2026 - لا يزال يعمل لكنه لم يعد يُحدَّث.',
          '**أداة Cline** — وكيل مستقل مع بوابات موافقة، VS Code فقط، الأعلى قدرةً والأعلى استهلاكاً للتوكن.',
          '**أداة Aider** — واجهة سطر أوامر، commits أصيلة في Git، كل تحرير قابل للمراجعة والرجوع عنه عبر Git.',
          'تعمل الأدوات الثلاث على نفس الخلفية المحلية — **Ollama** هو الطريق الأسلس؛ وتعمل **llama.cpp** و**vLLM** أيضاً بإعداد متوافق مع OpenAI.',
          '**موثوقية استدعاءات الأدوات خاصية النموذج لا الأداة.** Qwen3-Coder 30B وDeepSeek-V3 موثوقان في الأدوات الثلاث؛ ونماذج فئة 7B تفشل في الثلاثة.',
          '**ميزانية السياق:** Continue.dev وAider مرتاحتان مع نموذج سياق 32K؛ يحتاج Cline إلى **128K** للمهام غير البديهية متعددة الملفات.',
          '**اختر حسب المحرر:** JetBrains → Continue.dev أو Aider. Vim/Neovim أو SSH → Aider. VS Code مع أيام إكمال تلقائي مكثف → Continue.dev. VS Code مع إعادة هيكلة متعددة الملفات → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'كيف تتقابل Continue.dev وCline وAider في 2026',
        content:
          'الأدوات الثلاث مفتوحة المصدر ومجانية وتعمل مع أي نقطة نهاية لنموذج لغوي محلي. الفروق الهيكلية أدناه تحدد أيّها يناسب سير عملك.',
        image: '/images/coding-agent-comparison-es.svg',
        imageCaption: 'Continue.dev مقابل Cline مقابل Aider: Continue.dev للإكمال التلقائي في VS Code/JetBrains (سياق 32K)، Cline للوكلاء المستقلين متعددي الملفات في VS Code (128K موصى به)، Aider لـcommits git الأصيلة في الطرفية (سياق 32K).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'تطبيق Continue.dev إكمال تلقائي بأسلوب Copilot، وأداة Cline وكيل مستقل يحرر بين الملفات، وأداة Aider أداة طرفية تودع كل تحرير في Git — اختر حسب سير العمل لا المعيار القياسي.',
          },
          {
            type: 'plain-terms',
            text: 'ثلاث أدوات مجانية، نفس النموذج المحلي، ثلاثة سير عمل مختلفة تماماً. يشعرك Continue.dev بـCopilot — Tab لقبول الاقتراحات داخل محررك. يشعرك Cline بمطور مبتدئ تشرف عليه — يخطط ويحرر بين الملفات بينما توافق كل خطوة. يشعرك Aider بالبرمجة الثنائية في الطرفية — تتحدث وهو يودّع. جرّب ما يتطابق مع طريقة عملك الحالية.',
          },
        ],
        columns: ['الميزة', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            'الميزة': 'السطح الرئيسي',
            'Continue.dev': 'إضافة لـVS Code وJetBrains',
            'Cline': 'إضافة لـVS Code + JetBrains (وصول مبكر)',
            'Aider': 'واجهة سطر أوامر (أي محرر بجانبها)',
          },
          {
            'الميزة': 'بدائية سير العمل',
            'Continue.dev': 'إكمال تلقائي + دردشة مدمجة في بيئة التطوير',
            'Cline': 'حلقة وكيل مستقل مع بوابات موافقة',
            'Aider': 'تعديلات فارق أصيل في Git، كل تغيير commit',
          },
          {
            'الميزة': 'نموذج التحرير',
            'Continue.dev': 'FIM مضمّن + تطبيق على الملف من الدردشة',
            'Cline': 'استدعاءات أدوات (read_file وwrite_to_file وreplace_in_file)',
            'Aider': 'كتل فارق بحث واستبدال؛ وضع "كامل" للملفات الصغيرة',
          },
          {
            'الميزة': 'تعديلات متعددة الملفات',
            'Continue.dev': 'يدوي: الدردشة تقترح، وأنت تطبق ملفاً بملف',
            'Cline': 'أصيل: الوكيل يحرر بين الملفات في مهمة واحدة',
            'Aider': 'أصيل: سمّ الملفات في الطلب وتستقر التعديلات في commit',
          },
          {
            'الميزة': 'التراجع / الرجوع',
            'Continue.dev': 'مكدس تراجع VS Code على التعديلات المطبّقة',
            'Cline': 'رجوع لكل تعديل في واجهة الوكيل؛ Git للرجوع الكامل',
            'Aider': '`/undo` يرجع الـcommit الأخير؛ تاريخ git الكامل في الأسفل',
          },
          {
            'الميزة': 'بروتوكول استدعاء الأدوات',
            'Continue.dev': 'أدوات OpenAI (function-calling) في وضع الوكيل',
            'Cline': 'كتل أدوات XML مخصصة بمخطط صارم',
            'Aider': 'لا استدعاءات أدوات؛ يوجّه النموذج لإصدار كتل الفارق',
          },
          {
            'الميزة': 'سياق قاعدة الكود',
            'Continue.dev': 'فهرس محلي (TF-IDF + تضمينات) + موفرو `@`',
            'Cline': 'يبث محتوى الملفات كاملاً إلى المحادثة',
            'Aider': 'خريطة مستودع Tree-sitter + `/add` و`/drop` يدوياً',
          },
          {
            'الميزة': 'الموافقة / الأمان',
            'Continue.dev': 'معاينة الفارق قبل كل تطبيق',
            'Cline': 'موافقة خطوة بخطوة؛ قوائم أذونات الموافقة التلقائية قابلة للإعداد',
            'Aider': 'معاينة الفارق في الطرفية؛ خطوة الـcommit تلقائية',
          },
          {
            'الميزة': 'الأفضل لـ',
            'Continue.dev': 'التحرير أثناء الكتابة، دردشة مدمجة في بيئة التطوير، أيام الإكمال التلقائي المكثف',
            'Cline': 'إعادة الهيكلة متعددة الملفات، تصحيح الأخطاء الاستكشافي، مهام المستودع',
            'Aider': 'تغييرات قابلة للمراجعة على نطاق المستودع، سير عمل موجهة للطرفية',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'أيّها ينبغي أن تختار',
        content:
          '**الأداة الصحيحة يحددها محررك، وتحملك للتعديلات المستقلة، وطريقة مراجعة التغييرات.** استخدم هذا الاختصار.',
        image: '/images/coding-agent-which-one-es.svg',
        imageCaption: 'أي أداة برمجة محلية تختار: Continue.dev للإكمال التلقائي والدردشة في بيئة التطوير (VS Code + JetBrains)، Cline لحلقات الوكيل متعددة الملفات وتنفيذ الأوامر، Aider لسير العمل الأصيلة في git في الطرفية وبيئات SSH.',
        columns: ['وضعك', 'اختر'],
        rows: [
          { 'وضعك': 'أعيش في VS Code أو بيئة تطوير JetBrains وأريد إكمالاً تلقائياً بأسلوب Copilot', 'اختر': 'Continue.dev' },
          { 'وضعك': 'أريد لوحة دردشة جانبية تصل إلى قاعدة الكود دون رفع ملفات يدوياً', 'اختر': 'Continue.dev' },
          { 'وضعك': 'أريد وكيلاً يخطط لإعادة هيكلة عبر ملفات متعددة ويسأل قبل كل خطوة', 'اختر': 'Cline' },
          { 'وضعك': 'أريد أن يتمكن النموذج من تنفيذ الأوامر وقراءة مخرجات الطرفية ضمن حلقته', 'اختر': 'Cline' },
          { 'وضعك': 'أراجع التغييرات بـ`git diff` وأريد أن يُودَع كل تحرير تلقائياً', 'اختر': 'Aider' },
          { 'وضعك': 'أعمل عبر SSH أو في بيئة موجهة للطرفية', 'اختر': 'Aider' },
          { 'وضعك': 'أحتاج أحياناً إلى سير العمل الثلاثة — اختر الأبسط أولاً', 'اختر': 'ابدأ بـContinue.dev؛ أضف Aider حين تحتاج إلى فوارق أصيلة في Git' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev: الخيار الموجه للإكمال التلقائي',
        content:
          '**تطبيق Continue.dev هو الأقرب مفتوح المصدر إلى GitHub Copilot للنماذج المحلية.** سطحه الرئيسي هو المحرر: الإكمال بـTab أثناء الكتابة مع لوحة دردشة جانبية تعرف قاعدة الكود لديك.',
        items: [
          '**مسار التثبيت:** VS Code Marketplace وJetBrains Marketplace. يقع الإعداد في `~/.continue/config.json` (أو `config.yaml`)؛ تعريفات النماذج وإعداد الإكمال التلقائي وموفرو السياق `@` كلها هناك.',
          '**بدائية سير العمل:** إكمال تلقائي عبر FIM (fill-in-the-middle) مع لوحة دردشة جانبية مدمجة في بيئة التطوير. يمكن للوحة الدردشة تطبيق التعديلات مباشرةً على الملفات المفتوحة؛ يضيف وضع الوكيل حلقات استدعاءات أدوات للمهام متعددة الخطوات.',
          '**إعداد النموذج المحلي:** دعم Ollama الأصيل عبر كتلة إعداد. وتعمل llama.cpp وLM Studio وأي نقطة نهاية متوافقة مع OpenAI أيضاً. النمط المعتاد هو تشغيل نماذج منفصلة للإكمال التلقائي (صغير وسريع — فئة Qwen3-Coder 1.5B) والدردشة (أكبر — Qwen3-Coder 30B وDeepSeek-V3).',
          '**سياق قاعدة الكود:** فهرس محلي (TF-IDF مع تضمينات) في مجلد مشروعك. يصل `@codebase` و`@file` و`@folder` و`@docs` و`@terminal` والموفرون المخصصون إلى الفهرس من لوحة الدردشة.',
          '**نموذج التحرير:** في الدردشة، يقترح النموذج كتلة كود؛ النقر على "Apply" يصنع فارقاً مع الملف المفتوح ويمكنك قبول التغيير أو رفضه. التعديلات المضمّنة عبر Cmd/Ctrl+I تعيد كتابة تحديد في مكانه. كلا التدفقين يُظهران معاينة الفارق قبل أي كتابة.',
          '**أين يتميز:** التحرير بلوحة المفاتيح داخل بيئة تطوير تستخدمها مسبقاً، وانخفاض العبء المعرفي لكل تعديل، وحلقة تغذية راجعة سريعة. الأداة التي تنسى أنك ثبّتتها.',
          '**أين يقصر:** إعادة الهيكلة متعددة الملفات تتطلب منك قيادة الدردشة ملفاً بملف. المهام المستقلة طويلة الأمد ليست وضعه الأصيل — وضع الوكيل يتحسن لكنه ليس محور ثقل المشروع.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تغيير في الحالة، أغسطس 2026: لم يعد Continue.dev قيد التطوير النشط. استحوذت Cursor على فريق Continue في 18 يونيو 2026، وكان الإصدار الأخير v2.0.0 بتاريخ 19 يونيو 2026، ومستودع continuedev/continue أصبح الآن للقراءة فقط. لا تزال الإضافة تُثبَّت وتعمل مع نموذج محلي، ورخصة Apache 2.0 تبقيها متاحة - لكن لن تصدر تحديثات جديدة، وتغييرات واجهات مزوّدي الخدمة ستُعطّلها في نهاية المطاف. تعامل معها كأداة صالحة للعمل بتاريخ انتهاء معروف، وفضّل Cline أو Aider لأي شيء تنوي الاعتماد عليه لسنوات.',
          },
          {
            type: 'tip',
            text: 'شغّل نموذجين في إعداد Continue.dev لديك: نموذج إكمال تلقائي صغير (يحتاج Qwen3-Coder 1.5B بـQ4_K_M إلى ~1.5 جيجابايت VRAM) ونموذج دردشة أكبر (Qwen3-Coder 30B Q4_K_M، ~17 جيجابايت). فصلهما يبقي زمن استجابة الإكمال التلقائي أقل من 200 مللي ثانية مع بقاء لوحة الدردشة مفيدة للأسئلة غير البديهية.',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline: خيار الوكيل المستقل',
        content:
          '**تتعامل أداة Cline مع الكود باعتباره مهمة وكيل لا سلسلة تعديلات.** تعطيها هدفاً؛ فتخطط وتقرأ الملفات وتحررها وتنفذ الأوامر وتطلب منك الموافقة في كل خطوة.',
        items: [
          '**مسار التثبيت:** VS Code Marketplace، بالإضافة إلى إضافة JetBrains (وصول مبكر) لـ IntelliJ وPyCharm وWebStorm وGoLand وغيرها. يتم الإعداد عبر واجهة المستخدم داخل لوحة الإضافة — الموفر والنموذج وإعداد الموافقة التلقائية والتعليمات المخصصة.',
          '**بدائية سير العمل:** حلقة وكيل مستقل بأوضاع تخطيط وتنفيذ صريحة. يُفكّر وضع التخطيط في المهمة دون كتابة ملفات؛ يُنفّذ وضع التنفيذ الخطة عبر استدعاءات أدوات. تظهر بوابة موافقة بين الخطوات ما لم تضع الأدوات في قائمة أذونات الموافقة التلقائية.',
          '**إعداد النموذج المحلي:** أي نقطة نهاية متوافقة مع OpenAI. Ollama بنقرة واحدة. لـllama.cpp أو vLLM، وجّه Cline إلى URL الخادم المتوافق مع OpenAI. تستهلك حلقة الوكيل توكن كثيرة — احتفظ بنموذج بنافذة سياق لا تقل عن 32K (Qwen3-Coder 30B بـ32K، وDeepSeek-V3 بـ128K).',
          '**سطح الأدوات:** `read_file` و`write_to_file` و`replace_in_file` و`execute_command` و`list_files` و`search_files` و`browser_action` و`ask_followup_question` و`attempt_completion`. المجموعة صغيرة وموثقة جيداً؛ تستخدم مخططات الأدوات صيغة XML مخصصة يجب أن يصدرها النموذج بشكل صحيح.',
          '**نموذج التحرير:** للملفات ذات بضع مئات من الأسطر، يكتب Cline الملف بأكمله. للملفات الأكبر، يُصدر عمليات `replace_in_file` مع كتل بحث واستبدال صريحة. تُعرض الفوارق في اللوحة قبل كل كتابة.',
          '**أين يتميز:** إعادة الهيكلة متعددة الملفات، ومهام "لماذا يفشل هذا الاختبار؟" الاستكشافية، وسير عمل "إضافة ميزة تمس ثلاث طبقات". الأقوى بين الثلاثة في المهام التي تتجاوز خمسة تعديلات ملفات.',
          '**أين يقصر:** استهلاك التوكن مرتفع — محتوى الملفات الكامل يُبث إلى المحادثة عند كل قراءة. الجلسات الطويلة تستنزف نماذج السياق 32K؛ يُوصى بنماذج سياق 128K للمهام غير البديهية. تتراجع موثوقية استدعاءات الأدوات بشكل حاد في النماذج الأصغر (فئة 7B) — تُصدر XML مشوّهاً وتتوقف الحلقة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'قائمة أذونات الموافقة التلقائية في Cline هي الفرق بين وكيل مفيد ووكيل مُمل. اسمح بـ`read_file` و`list_files` و`search_files` افتراضياً؛ وابقِ `write_to_file` و`replace_in_file` و`execute_command` محمية بسلوك البوابة حتى تثق في النموذج مع قاعدة الكود هذه. اضبط حسب المشروع.',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider: الخيار الأصيل في Git',
        content:
          '**أداة Aider هي الوحيدة من بين الثلاثة التي تتعامل مع مستودعك باعتباره مصدر الحقيقة لا المحادثة.** كل تعديل يستقر كـcommit في Git. التراجع هو `git reset`. تاريخ الدردشة قابل للتجاهل؛ سجل الـcommits هو الأثر.',
        items: [
          '**مسار التثبيت:** `pip install aider-chat` أو `pipx install aider-chat`. استدعاء واجهة سطر الأوامر: `aider file1.py file2.py` (تدخل الملفات في نطاق المحادثة). الإعداد عبر `.aider.conf.yml` وإلغاءات العلم.',
          '**بدائية سير العمل:** تحرير تحادثي موجه للطرفية. اكتب طلباً؛ يقترح Aider فارقاً؛ وإذا قبلت، يُودَع التغيير. `/add` و`/drop` يديران الملفات في النطاق. `/undo` يرجع الـcommit الأخير. `/diff` يُظهر أحدث تغيير مقارنةً بـHEAD.',
          '**إعداد النموذج المحلي:** أي نموذج يمكن الوصول إليه عبر LiteLLM — Ollama أو الخوادم المتوافقة مع OpenAI (llama.cpp وvLLM وLM Studio) أو موفري النماذج مباشرةً. `--model ollama_chat/qwen3-coder:30b` هو الاستدعاء المحلي النموذجي.',
          '**سياق قاعدة الكود:** خريطة مستودع tree-sitter. يحلل Aider مستودعك بحثاً عن التعريفات (الدوال والأصناف والطرق)، يلخصها بالقرب من الملفات في النطاق، ويضمّن الملخص في طلب النظام. تتسع الخريطة في حدود 1K–4K توكن للمستودعات الصغيرة وأكثر للكبيرة — `--map-tokens` يحدد الميزانية.',
          '**نموذج التحرير:** استراتيجيتان. يُصدر وضع "diff" كتل بحث واستبدال يجب أن ينتجها النموذج حرفياً — جراحي ومنخفض التوكن، لكنه يفشل إن أعاد النموذج صياغة كتلة البحث. وضع "كامل" يعيد كتابة الملفات بأكملها — قوي للملفات الصغيرة ومكلف للكبيرة. يختار Aider تلقائياً القيم الافتراضية الأنسب لكل نموذج.',
          '**أين يتميز:** التغييرات على نطاق المستودع التي تريد كل خطوة في سجل الـcommits؛ البرمجة الثنائية مع مراجعة الكود المدمجة (كل commit وحدة مراجعة مستقلة)؛ سير عمل SSH وdevcontainer حيث إضافات بيئة التطوير ليست خياراً.',
          '**أين يقصر:** لا إكمال تلقائي. لا معاينة في بيئة التطوير افتراضياً (يعمل بشكل جيد في لوحة طرفية بـVS Code بجانب محررك، لكنه غير مدمج). صيغة تعديل الفارق حساسة لجودة مخرجات النموذج — نموذج يعيد صياغة كتلة البحث بدلاً من إعادة إنتاجها سيفشل التعديلات وستشاهد محاولات إعادة في الطرفية.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'اضبط `auto-commits: true` (القيمة الافتراضية) واستخدم `git rebase -i` لدمج commits Aider في نهاية ميزة. الـcommits التفصيلية أثناء العمل ثمينة لـ`/undo`؛ أما الـcommit النهائي المدمج فهو ما يراجعه فريقك. يوثّق Aider هذا النمط تحديداً.',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: 'نموذج التحرير: كيف تكتب كل أداة الكود',
        content:
          '**نموذج التحرير هو أكبر محدد منفرد لكيفية شعورك بكل أداة.** نفس النموذج، نفس المهمة — ثلاثة مخرجات مختلفة تماماً.',
        image: '/images/coding-agent-edit-model-es.svg',
        imageCaption: 'موثوقية نموذج التحرير حسب الأداة: في نماذج 7B، Continue.dev الأكثر تسامحاً، Aider يرفض الكتل غير المتطابقة، Cline يتوقف عند XML مشوّه؛ في نماذج البرمجة 30B+ (Qwen3-Coder وDeepSeek-V3)، الأدوات الثلاث موثوقة.',
        items: [
          '**تطبيق Continue.dev** — للإكمال التلقائي: توكنات FIM حول المؤشر تنتج إكمالات مضمّنة. للتعديلات الموجهة بالدردشة: يُعيد النموذج كتلة كود محددة؛ "Apply" يصنع فارقاً مع الملف المفتوح ويُعرضه للقبول/الرفض. للتعديلات المضمّنة (Cmd/Ctrl+I على تحديد): يعيد النموذج كتابة التحديد في مكانه ويُظهر الفارق هناك.',
          '**أداة Cline** — كل تعديل استدعاء أداة. `write_to_file` للملفات الجديدة أو إعادة الكتابة الكاملة، `replace_in_file` للتغييرات الجراحية مع كتل `<<<<<<< SEARCH` / `>>>>>>> REPLACE` الصريحة. تُتحقق من استدعاءات الأدوات مقابل مخطط؛ المشوّهة منها تولّد "خطأ أداة" يراه الوكيل ويُعيد المحاولة. المحادثة هي استدعاءات أدوات منظمة ونتائج أدوات، لا نثر حر.',
          '**أداة Aider** — كتل فارق بحث واستبدال مُقدَّمة بنثر بسيط، تُحلَّل في واجهة سطر الأوامر. يُصدر النموذج ما يشبه كتلة فارق موحّد محددة؛ يطبقها Aider ويودّعها. إن لم تتطابق كتلة SEARCH تماماً مع الملف، يُرفض التعديل ويطلب Aider من النموذج إعادة المحاولة.',
          '**ترتيب الموثوقية في نموذج فئة 7B:** Continue.dev > Aider > Cline. "Apply" في Continue.dev متسامح — الخوارزمية تتصالح مع الصياغات الطفيفة المختلفة. Aider يرفض عند عدم تطابق كتل البحث لكن الفشل صاخب وقابل للتعافي. صيغة أداة XML لـCline هي الأكثر هشاشة في النماذج الصغيرة — استدعاءات الأدوات المشوّهة توقف الحلقة.',
          '**ترتيب الموثوقية في نموذج استدعاء الأدوات 30B+ (Qwen3-Coder 30B وDeepSeek-V3):** تتقارب الأدوات الثلاث — النموذج قادر على إصدار كتل فوارق دقيقة واستدعاءات أدوات مُشكَّلة جيداً باستمرار.',
          'لتقنيات الـprompting المنظم التي تحسّن توليد الكود بغض النظر عن الأداة، راجع [اكتب كوداً أفضل بالذكاء الاصطناعي](/ar/prompt-engineering/write-better-code-with-ai).',
        ],
      },
      undo: {
        id: 'undo',
        title: 'التراجع والرجوع وسؤال "ماذا فعل الوكيل للتو؟"',
        content:
          '**التراجع هو الميزة التي لا تلاحظها إلا حين تحتاجها.** الأدوات الثلاث قابلة للتعافي؛ والفرق في مقدار الاحتكاك بين "هذا خطأ" و"اختفى الخطأ".',
        items: [
          '**تطبيق Continue.dev** — تنضم التعديلات المطبّقة إلى مكدس تراجع VS Code. Cmd/Ctrl+Z يرجع آخر تطبيق لكل ملف. لرجوع ملفات متعددة، سير عمل Git الموجود لديك يؤدي العمل الثقيل. لا يوجد أمر "تراجع عن هذه المحادثة كلها" على مستوى الأداة.',
          '**أداة Cline** — تُظهر واجهة الوكيل كل خطوة كبطاقة؛ الرجوع لكل تعديل نقرة واحدة. تبقى البطاقات طوال مدة المهمة. بعد إنهاء المهمة، الرجوع يكون عبر Git — لا يودّع Cline تلقائياً، لذا قد تجد كومة من التغييرات غير المودَعة بعد جلسة طويلة.',
          '**أداة Aider** — `/undo` يرجع الـcommit الأخير؛ كرر للرجوع أكثر. بما أن كل تعديل commit منفصل، التفصيل يتطابق خطوةً بخطوة مع المحادثة. `git reflog` يسترد كل ما لا يستطيع `/undo` استرداده.',
          '**الانعكاس العملي:** إن كنت تميل إلى ترك الوكيل يعمل 20 دقيقة دون إشراف، يمنحك Aider المخرج الأكثر قابلية للمراجعة بعدها (سجل commits نظيف) ويمنحك Cline أوضح مسار تدقيق جارٍ (بطاقات لكل خطوة لكن دون commits). يفترض Continue.dev أنك بقيت أمام لوحة المفاتيح طوال العملية.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'لجلسات Cline، نفّذ `git stash` قبل بدء مهمة غير بديهية. إن خرج الوكيل عن المسار، `git stash drop` ينظف أسرع من الرجوع ملفاً بملف. لـAider، سجل الـcommits الموجود هو شبكة الأمان — لا تفعل شيئاً إضافياً.',
          },
        ],
      },
      context: {
        id: 'context',
        title: 'استراتيجية نافذة السياق: أين تذهب التوكنات',
        content:
          '**تنفق الأدوات الثلاث التوكنات بطرق مختلفة.** هذا هو أهم قرار للميزانية حين يكون لديك نموذج بنافذة سياق أصغر (32K أو أقل) ومستودع غير بديهي.',
        image: '/images/coding-agent-context-strategy-es.svg',
        imageCaption: 'استراتيجية نافذة السياق: Continue.dev تستخدم استرداد الفهرس عند الطلب (32K كحد أدنى)، Cline يبث الملفات كاملة (128K موصى به للمهام متعددة الملفات)، Aider تستخدم خريطة مستودع tree-sitter مع /add صريح (32K كحد أدنى).',
        items: [
          '**تطبيق Continue.dev** — فهرس TF-IDF مع تضمينات على المشروع. الاسترداد عند الطلب: فقط المقاطع ذات الصلة بالرسالة الحالية في الدردشة تصل إلى الطلب. `@codebase` يُطلق بحثاً دلالياً؛ `@file path/to/x.ts` يضم الملف حرفياً. استهلاك التوكن يتناسب مع ما تثبّته لا حجم المستودع.',
          '**أداة Cline** — محتوى الملفات الكامل يُبث إلى المحادثة عند كل قراءة. ملف من 500 سطر يستهلك ~3K–5K توكن؛ مهمة وكيل تمس 8 ملفات تستهلك 25K–40K توكن قبل أي استنتاج. الحد الأدنى الموصى به: نافذة سياق 32K؛ 128K مريح.',
          '**أداة Aider** — خريطة مستودع tree-sitter (افتراضياً ~2K توكن، قابلة للإعداد عبر `--map-tokens`) مع محتوى الملفات المضافة صراحةً بـ`/add`. الخريطة ملخص تعريفات فقط لا كود كامل، لذا تتناسب أفضل بكثير مع حجم المستودع من بث الملفات. `/drop` الملفات حين لم تعد في النطاق.',
          '**الانعكاس العملي لنموذج سياق 32K:** تعمل Continue.dev وAider بشكل مريح في معظم المستودعات؛ يبدأ Cline في الشعور بضغط السياق في المهام التي تمس أكثر من 5–6 ملفات ما لم تتحول إلى نموذج سياق 128K.',
          '**الانعكاس العملي لنموذج سياق 128K:** الأدوات الثلاث مريحة. الاستهلاك الأعلى لـCline يتوقف عن أهميته؛ يعود العامل الحاسم إلى بدائية سير العمل.',
          'لشرح أعمق لنوافذ السياق ولماذا تفقد النماذج المعلومات في منتصف السياق، راجع [نوافذ السياق موضحة: لماذا تنسى الذكاء الاصطناعي](/ar/prompt-engineering/context-windows-explained-why-ai-forgets).',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: 'موثوقية استدعاءات الأدوات خاصية النموذج',
        content:
          '**كثيراً ما تُنسب إخفاقات استدعاءات الأدوات خطأً إلى الأداة.** في الواقع يُصدر النموذج استدعاءً مشوّهاً، تتحقق منه الأداة بصرامة وتتوقف الحلقة. نفس النموذج في أداة مختلفة ينتج نفس نمط الفشل.',
        items: [
          '**النماذج التي تُجري استدعاءات أدوات موثوقة لهذه الأدوات (مايو 2026):** Qwen3-Coder 30B (الأفضل في صيغة XML لـCline)، DeepSeek-V3 (سياق واسع، قوي في الخطط متعددة الخطوات)، Llama 3.3 70B (بطيء لكن موثوق)، Codestral 22B (سريع، أفق تخطيط أصغر).',
          '**النماذج التي تعاني:** أي شيء أقل من 7B، ومعظم نماذج الأغراض العامة أقل من 13B بدون ضبط دقيق للكود، والكميّات أعدوانية من Q4_K_M في الطرف الأدنى. الأعراض: XML مشوّه في Cline، وكتل SEARCH معاد صياغتها في Aider، وكود محدود لا يتطابق مع الملف المفتوح في Continue.dev.',
          '**الحل نادراً ما يكون "تغيير الأداة".** بل "تغيير النموذج" أو "رفع درجة الكمية". يُجري Qwen3-Coder 30B بـQ4_K_M استدعاءات أدوات موثوقة في الأدوات الثلاث. سيفشل Llama 3.2 3B بـQ4 في الأدوات الثلاث.',
          '**وضع الوكيل في Continue.dev** يستخدم JSON استدعاء أدوات OpenAI القياسي. معظم النماذج المضبوطة دقيقاً للكود تتعامل معه جيداً.',
          '**صيغة XML لـCline** هي الأكثر صرامةً — يجب على النموذج إنتاج بنية XML محددة. النماذج المضبوطة دقيقاً للكود المدرّبة على صيغ متنوعة (Qwen3-Coder وDeepSeek Coder) تتعامل معها؛ نماذج الأغراض العامة كثيراً ما لا تفعل.',
          '**لا تملك أداة Aider استدعاءات أدوات بحد ذاتها** — تُحلل كتل بحث واستبدال من النثر. يصبح سؤال "الموثوقية" هو "هل يُعيد النموذج إنتاج كتل SEARCH حرفياً؟"، وهو ما تفعله معظم النماذج المضبوطة دقيقاً للكود من 22B فما فوق بشكل جيد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'عند تقييم نموذج محلي جديد، اختبره في الأداة التي تستخدمها فعلاً، لا في معيار قياسي عام لاستدعاءات الأدوات. الإشارة ذات الصلة هي هل يتوقف سير عملك اليومي. نموذج يحصل على 85% في معيار قياسي عام لاستدعاءات الأدوات قد يفشل في نصف مهام Cline إن لم يُصدر XML Cline المحدد بشكل موثوق.',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'التكامل مع بيئة التطوير ونطاق المحرر',
        content:
          '**نطاق المحرر هو المكان الذي تتباين فيه الأدوات الثلاث بشكل أوضح.** هذا هو البُعد الأهم لمعظم القراء؛ وهو أيضاً الأسهل في الاختبار خلال 10 دقائق.',
        items: [
          '**تطبيق Continue.dev** — VS Code Marketplace وJetBrains Marketplace. إصدار JetBrains حقيقي (IntelliJ وPyCharm وGoLand وWebStorm وغيرها) ومتكافئ بالميزات مع إصدار VS Code للإكمال التلقائي والدردشة. يمكن لمستخدمي Cursor تثبيت إضافة VS Code؛ السلوك مماثل لـVS Code.',
          '**أداة Cline** — VS Code Marketplace، بالإضافة إلى إضافة JetBrains (وصول مبكر تشمل IntelliJ وPyCharm وWebStorm وGoLand وAndroid Studio)، ونفس سطح الإضافة في Cursor وWindsurf (كلاهما fork من VS Code، ولم يُختبر أي منهما رسمياً). إصدار JetBrains أحدث من إصدار VS Code، وبالتالي أقل اختباراً في الاستخدام الفعلي.',
          '**أداة Aider** — موجهة للطرفية؛ تتكامل مع أي محرر بوجودها بجانبه. VS Code: افتح الطرفية المدمجة، شغّل Aider، حرر في لوحة المحرر بينما يودّع Aider. JetBrains: نفس النمط في طرفية JetBrains. Vim/Neovim: مقترن مع `:e!` لإعادة التحميل بعد commits Aider، هذا تدفق منتج. Cursor: مماثل لـVS Code.',
          '**الانعكاس العملي لمستخدمي JetBrains:** يبقى Continue.dev وAider الخيارين الأكثر نضجاً؛ إضافة JetBrains من Cline تعمل الآن أيضاً، لكنها في وصول مبكر — فتوقع خشونة أكبر مقارنة بإضافة VS Code.',
          '**الانعكاس العملي لمستخدمي Vim/Neovim:** Aider هو الخيار الطبيعي. لـContinue.dev تكاملات Neovim من المجتمع بنضج متفاوت؛ السطح الرسمي هو VS Code وJetBrains.',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: 'ملاءمة سير العمل حسب حالة الاستخدام',
        content:
          '**الإطار الأكثر فائدة هو "أي نوع من الأيام تمر به".** كيّف الأداة مع اليوم لا العكس.',
        image: '/images/coding-agent-workflow-fit-es.svg',
        imageCaption: 'ملاءمة سير العمل: Continue.dev للإكمال التلقائي والأسئلة في بيئة التطوير؛ Cline لإعادة الهيكلة متعددة الملفات والتصحيح الاستكشافي مع وصول للأوامر؛ Aider للتغييرات الأصيلة في git وSSH وسير عمل Vim/Neovim.',
        columns: ['حالة الاستخدام', 'الخيار الأفضل', 'السبب'],
        rows: [
          {
            'حالة الاستخدام': 'إضافة دالة إلى ملف موجود بالإكمال التلقائي',
            'الخيار الأفضل': 'Continue.dev',
            'السبب': 'الإكمال التلقائي FIM هو البدائية الطبيعية؛ لا تحتاج إلى دردشة',
          },
          {
            'حالة الاستخدام': 'السؤال "ماذا تفعل هذه الدالة؟" دون مغادرة المحرر',
            'الخيار الأفضل': 'Continue.dev',
            'السبب': 'الدردشة في بيئة التطوير مع `@file` هو المسار الأقل احتكاكاً',
          },
          {
            'حالة الاستخدام': 'إعادة هيكلة دالة عبر 5 ملفات أو أكثر',
            'الخيار الأفضل': 'Cline',
            'السبب': 'تعديلات أصيلة متعددة الملفات مع موافقة خطوة بخطوة',
          },
          {
            'حالة الاستخدام': '"لماذا يفشل هذا الاختبار؟" — بحث استكشافي عن الأخطاء',
            'الخيار الأفضل': 'Cline',
            'السبب': 'حلقة الوكيل تنفذ الأوامر وتقرأ السجلات وتتكرر',
          },
          {
            'حالة الاستخدام': 'إعادة تسمية على نطاق المستودع أو ترحيل واجهة برمجية مع commits قابلة للمراجعة',
            'الخيار الأفضل': 'Aider',
            'السبب': 'كل تعديل يصبح commit؛ بديهي للمراجعة والتراجع',
          },
          {
            'حالة الاستخدام': 'SSH إلى خادم، العمل بدون بيئة تطوير',
            'الخيار الأفضل': 'Aider',
            'السبب': 'طرفية فقط بتصميم',
          },
          {
            'حالة الاستخدام': 'مستخدم Vim أو Neovim كأداة رئيسية',
            'الخيار الأفضل': 'Aider',
            'السبب': 'يتكامل بشكل طبيعي مع التحرير الموجه للطرفية',
          },
          {
            'حالة الاستخدام': 'مستخدم بيئة تطوير JetBrains (IntelliJ وGoLand وPyCharm)',
            'الخيار الأفضل': 'Continue.dev أو Aider',
            'السبب': 'الأنضج؛ إضافة JetBrains من Cline في وصول مبكر',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'شجرة القرار: أيّها ينبغي أن تختار',
        content:
          '**خمسة أسئلة بالترتيب تقود معظم القراء إلى الاختيار الصحيح.**',
        items: [
          '**1. هل أنت في JetBrains أو Vim أو تعمل عبر SSH؟** → إن نعم: لمستخدمي JetBrains، Continue.dev وAider هما الخياران الأنضج (لدى Cline إضافة JetBrains أيضاً، لكنها في وصول مبكر). لمستخدمي Vim/SSH: Aider. انتقل إلى السؤال 4. إن لا، تابع.',
          '**2. هل تريد وكيلاً مستقلاً يحرر ملفات متعددة في مهمة واحدة؟** → نعم: Cline. لا: تابع.',
          '**3. هل تريد إكمالاً تلقائياً مع لوحة دردشة مدمجة في بيئة التطوير؟** → نعم: Continue.dev. لا: تابع.',
          '**4. هل تراجع التغييرات بـ`git diff` وتريد أن يُودَع كل تحرير تلقائياً؟** → نعم: Aider. لا: Continue.dev (الخيار الافتراضي).',
          '**5. لا تزال غير متأكد؟** → ابدأ بـContinue.dev. هو الأقل احتكاكاً في التثبيت، ويعمل في المحرر الذي تستخدمه على الأرجح، وإضافة Aider لاحقاً للعمل الموجه للطرفية أمر بسيط. Cline هو الأكثر تعطيلاً لإضافته إلى سير عمل؛ تبنّه فقط حين تعرف أنك تريد حلقة الوكيل.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة عند اختيار أداة برمجة محلية',
        items: [
          '**الخطأ 1: اختيار الأداة قبل النموذج.** نموذج مضبوط دقيقاً للكود من 30B في أي من الأدوات الثلاث يتفوق على نموذج أغراض عامة من 7B في الأداة "الأفضل". اختر النموذج أولاً؛ الأداة القرار الثاني.',
          '**الخطأ 2: استخدام نموذج واحد للإكمال التلقائي والدردشة في Continue.dev.** الإكمال التلقائي يحتاج زمن استجابة أقل من 200 مللي ثانية؛ الدردشة تتحمل الثواني. شغّل نموذج إكمال تلقائي صغيراً ونموذج دردشة أكبر في نفس الإعداد.',
          '**الخطأ 3: ترك الموافقة التلقائية لـCline مفتوحة تماماً.** حلقة نموذج مع `execute_command` بموافقة تلقائية قد تُسبب ضرراً حقيقياً. ابقِ الأدوات التدميرية محمية بالبوابة حتى تثق في النموذج مع قاعدة الكود هذه.',
          '**الخطأ 4: استخدام Aider مع نموذج يعيد صياغة الكود.** إن عجز النموذج عن إعادة إنتاج كتل SEARCH حرفياً، يفشل كل تعديل. استخدم نموذجاً مضبوطاً دقيقاً للكود من 22B فما فوق (Qwen3-Coder وDeepSeek Coder وCodestral) لتعديلات فارق موثوقة.',
          '**الخطأ 5: تغيير الأداة لحل مشكلة نموذج.** إن فشلت استدعاءات الأدوات في Cline، على الأرجح ستفشل في وضع الوكيل في Continue.dev للسبب ذاته. شخّص النموذج أولاً.',
          '**الخطأ 6: تشغيل Cline مع نموذج سياق 32K في مهام متعددة الملفات.** استهلاك التوكن يستنزف الميزانية في منتصف المهمة. استخدم نموذج سياق 128K للعمل غير البديهي مع Cline.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[توثيق Continue.dev](https://docs.continue.dev/) — دليل الإعداد الرسمي، وإعداد النماذج، وموفرو السياق `@` ومرجع وضع الوكيل.',
          '[مستودع Cline على GitHub](https://github.com/cline/cline) — الكود المصدري ومخططات الأدوات وسلوك وضع التخطيط/التنفيذ وبنية الإضافة.',
          '[توثيق Aider](https://aider.chat/) — مرجع واجهة سطر الأوامر الرسمي، وتوثيق صيغة التحرير، وآليات خريطة المستودع، والقيم الافتراضية حسب النموذج.',
          '[مكتبة نماذج Ollama](https://ollama.com/library) — النماذج المحلية المتاحة ومستويات الكمية المرجعية لكل أداة.',
          '[بطاقة نموذج Qwen3-Coder](https://huggingface.co/Qwen/Qwen3-Coder-30B) — البنية وأطوال السياق المدعومة وبيانات تدريب استدعاءات الأدوات للنموذج البرمجي الموصى به.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أفضل خيار لمستخدمي VS Code؟',
            a: 'تعمل الأدوات الثلاث في VS Code، لكن Continue.dev وCline هما الخياران الطبيعيان. Continue.dev للإكمال التلقائي أولاً والدردشة المدمجة في بيئة التطوير؛ Cline لمهام الوكيل المستقل. تعمل أداة Aider بشكل مثالي من الطرفية المدمجة في VS Code لكنها لا تتكامل مع سطح المحرر ذاته — واجهتها هي الطرفية.',
          },
          {
            q: 'هل أداة Cline متوافقة مع بيئة تطوير Cursor؟',
            a: 'Cursor هو fork من VS Code ويقبل إضافات VS Code. تُثبَّت Cline وتعمل في Cursor؛ سطح الإضافة متطابق. فريق Cline لا يستهدف Cursor رسمياً، لذا الحالات الحدية (واجهات برمجية خاصة بـCursor، وتغييرات Cursor المستقبلية) غير مضمونة، لكن عملياً المستخدمون لا يُبلغون عن مشكلات.',
          },
          {
            q: 'هل يمكن لأداة Aider العمل بدون Git؟',
            a: 'نعم، لكنك ستفقد بدائية سير العمل التي تميزها. تعمل Aider في مجلدات بدون Git مع `--no-git`؛ تُطبَّق التعديلات لكن لا commits، لذا يُعطَّل `/undo` ويقع التراجع على تاريخ الفوارق للنموذج داخل الجلسة. للعمل غير البديهي، ابدأ مستودع Git — حتى مستودعاً مُتجاهَلاً — قبل البدء.',
          },
          {
            q: 'أيّها يمتلك أفضل إعادة هيكلة متعددة الملفات؟',
            a: 'Cline للعمل المستقل متعدد الملفات — يخطط بين الملفات، ويقرأها عند الحاجة، ويحررها بموافقة خطوة بخطوة. Aider للعمل القابل للمراجعة متعدد الملفات حيث تسمي الملفات صراحةً وتريد أن يُودَع كل تعديل. تتطلب Continue.dev قيادة يدوية ملفاً بملف؛ وهي الأضعف بين الثلاثة في إعادة الهيكلة متعددة الملفات.',
          },
          {
            q: 'هل هي متوافقة مع Ollama المحلي مباشرةً؟',
            a: 'نعم. لدى Continue.dev موفر Ollama أصيل مع كتلة إعداد. تُدرج Cline Ollama في قائمة الموفرين المنسدلة. تدعم Aider Ollama عبر LiteLLM مع `--model ollama_chat/<model-name>`. Ollama هو الخلفية المحلية الأقل احتكاكاً للأدوات الثلاث.',
          },
          {
            q: 'أيّها يعمل أفضل مع Qwen3-Coder؟',
            a: 'Qwen3-Coder 30B موثوق في الأدوات الثلاث في مايو 2026 — يتعامل مع صيغة أداة XML لـCline وكتل البحث والاستبدال لـAider وسير عمل الإكمال التلقائي والدردشة في Continue.dev دون تدهور ملحوظ. تُجري المتغيرات الأصغر من Qwen3-Coder (فئة 7B) استدعاءات أدوات بموثوقية أقل وتعمل أفضل في وضع الإكمال التلقائي فقط في Continue.dev مقارنةً بحلقة الوكيل في Cline.',
          },
          {
            q: 'هل يمكنني استخدام هذه الأدوات مع الوضع المحلي لـCursor؟',
            a: 'الميزات المدمجة في Cursor (الإكمال التلقائي بـTab وCmd+K) تستخدم توجيه نماذج Cursor الخاص، لا هذه الأدوات. لاستخدام نموذج لغوي محلي في Cursor، ثبّت Continue.dev أو Cline كإضافات VS Code داخل Cursor — تجلبان إعداد موفر خاص بهما مستقلاً عن إعداد Cursor. تعمل Aider في الطرفية المدمجة في Cursor كما في VS Code.',
          },
          {
            q: 'أيّها الأكثر استقراراً للجلسات الطويلة؟',
            a: 'Aider، لعدم وجود حالة في العملية قابلة للتلف — كل تعديل commit، وفشل الجلسة يُضيع فقط المحادثة لا العمل. Continue.dev مستقرة عبر الجلسات الطويلة في بيئة التطوير. قد تعاني جلسات Cline الطويلة من ضغط نافذة السياق مع النماذج الأصغر؛ إعادة تشغيل المهام بين عمليات إعادة الهيكلة الكبيرة يتجنب المشكلة.',
          },
          {
            q: 'هل هي متوافقة مع طلبات النظام المخصصة؟',
            a: 'الأدوات الثلاث. Continue.dev: `systemMessage` لكل نموذج في `config.json`. Cline: حقل "Custom Instructions" في إعداد الإضافة. Aider: علم `--system-prompt` أو القيم الافتراضية حسب النموذج في `.aider.conf.yml`. طلبات النظام المخصصة مفيدة بشكل خاص لـCline (توجيه سلوك وضع التخطيط) ولـAider (تطبيق أسلوب كود متسق بين الـcommits).',
          },
          {
            q: 'ما الذي يجب أن تأخذه فرق DevOps أو المنصة بعين الاعتبار بشأن الخصوصية عند استخدام وكلاء البرمجة المحلية؟',
            a: 'إن كان الكود أو السجلات التي تعالجها النماذج اللغوية المحلية قد تحتوي على بيانات مستخدمين من المنطقة العربية أو دول الخليج، تسري اللوائح الإقليمية للخصوصية. النماذج اللغوية المحلية ذاتها (Ollama وllama.cpp) لا تُخزّن بيانات شخصية، لكن مجلدات الكود والسجلات التي تفهرسها قد تحتوي على معلومات حساسة. تأكد من نشر النموذج في بنية تحتية للشركة بدون وصول لواجهات برمجية خارجية. في دول الخليج والمنطقة العربية، استشر فريق الامتثال لديك قبل النشر في الإنتاج في القطاعات المنظمة.',
          },
          {
            q: 'ما أفضل خيار للشركات الصغيرة والمتوسطة الناطقة بالعربية؟',
            a: 'تُقدم Aider أفضل قيمة مقابل التكلفة للشركات الصغيرة والمتوسطة: لا اعتماد على تراخيص بيئة تطوير، وقائمة تماماً على الطرفية (تتوافق مع بيئات التطوير الموجودة)، وحد أدنى من متطلبات الأجهزة (تعمل مع نموذج سياق 32K)، ومسار التدقيق الكامل في سجل Git (يبسّط الامتثال ومراجعة الكود). Continue.dev الخيار الثاني للفرق المستثمرة بقوة في VS Code/JetBrains. Cline مكلف في استهلاك التوكن ويتطلب أجهزة أعلى، لكنه يناسب سير عمل Agile لإعادة الهيكلة المكثفة. توفّر الشركات الصغيرة والمتوسطة التكاليف بالنشر المحلي مع نماذج محلية — يجب أن يتبع اختيار الأداة البنية التحتية الموجودة وسير عمل المطورين، لا الضجيج الإعلامي.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[استبدال GitHub Copilot بنموذج لغوي محلي](/ar/power-local-llm/replace-github-copilot-with-local-llm) — سياق أوسع للاستبدال، بما في ذلك حسابات التكلفة والخصوصية.',
          '[أفضل نماذج البرمجة المحلية في 2026](/ar/power-local-llm/best-local-coding-models-2026) — الجانب النموذجي في المعادلة: Qwen3-Coder مقابل DeepSeek مقابل Codestral في المعايير القياسية الحقيقية.',
          '[وكلاء الذكاء الاصطناعي المحلي مع MCP في 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — للمستخدمين الذين يريدون استدعاءات أدوات موسّعة تتجاوز الأدوات السابقة.',
          '[أفضل النماذج المحلية لاستدعاءات الأدوات في 2026](/ar/power-local-llm/best-local-models-tool-calling-2026) — عمق تقني مجاور حول موثوقية استدعاءات الأدوات.',
          '[llama.cpp مقابل Ollama مقابل vLLM](/ar/local-llms/llamacpp-vs-ollama-vs-vllm) — طبقة محرك الاستدلال تحت الأدوات الثلاثة.',
          '[مركز Power Local LLM](/power-local-llm) — المكتبة الكاملة من الأدلة.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Continue.dev مقابل Cline مقابل Aider: أفضل وكيل برمجة محلي في 2026',
      description: 'مقارنة بين Continue.dev وCline وAider كوكلاء برمجة محلية في 2026. نموذج التحرير، والتكامل مع بيئة التطوير، والتراجع، واستراتيجية السياق — اختيار حسب سير العمل لا الضجيج الإعلامي.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/continue-dev-vs-cline-vs-aider-local',
      inLanguage: 'ar',
      datePublished: '2026-05-24',
      dateModified: '2026-12-20',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
},
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-20',
    last_full_refresh: '2026-11-19',
    next_refresh_due: '2027-05-19',
    designSkin: 'hub',
    theme: 'Coding Assistants',
    heroImage: '/images/continue-dev-vs-cline-vs-aider-local-overview-hero-ko.webp',
    title: 'Continue.dev vs Cline vs Aider: 2026년 최고의 로컬 코드 에이전트',
    seoTitle: 'Continue.dev vs Cline vs Aider: 로컬 코드 에이전트 2026',
    intro: '**Cline은 VS Code의 자율 에이전트로, 여러 파일에 걸쳐 명시적인 승인 게이트를 통해 계획하고 편집하고 명령을 실행합니다 — 다중 파일 리팩토링과 탐색적 버그 추적에 이상적입니다. Aider는 터미널 지향의 Git 네이티브 CLI로, 각 편집을 검색 및 교체 diff와 함께 커밋으로 변환합니다 — 저장소 규모의 작업과 `git log`에 모든 변경 사항이 반영되기를 원하는 리뷰어에게 이상적입니다. 어느 도구가 더 강력해 보이는지가 아니라 워크플로우 원시 요소(자동완성 vs 에이전트 루프 vs Git diff)에 따라 선택하십시오.** Continue.dev, Cline, Aider는 2026년 현재 로컬 LLM과 올바르게 통합되는 세 가지 진지한 오픈소스 코딩 도구입니다. 이 세 도구는 서로 교체 가능하지 않습니다. 각각은 서로 다른 워크플로우 원시 요소를 중심으로 구축되어 있습니다 — 자동완성, 자율 에이전트 루프, 또는 Git 네이티브 diff. 먼저 워크플로우에 따라 선택하고, 그 다음 모델을 선택하면 통합 문제의 90%를 피할 수 있습니다. 업데이트: 2026년 12월 16일 Cline은 [Replit에 합류한다](https://cline.bot/announcement)고 발표했습니다. 신규 계정 가입은 중단되었고 기존 Cline 크레딧과 ClinePass는 2027년 1월 15일까지 사용할 수 있으며, 확장 프로그램은 Apache 2.0 오픈소스로 유지됩니다.',
    metaDescription:
      'Continue.dev, Cline, Aider를 2026년 로컬 코드 에이전트로 비교: 편집 모델, IDE 통합, 실행 취소, 컨텍스트 전략.',
    twitterDescription:
      '세 가지 로컬 코딩 도구, 세 가지 고유한 워크플로우 원시 요소. Continue.dev는 자동완성, Cline은 자율 에이전트, Aider는 Git 네이티브 diff. 워크플로우별 최종 판정.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Qwen2.5-Coder 7B',
      'DeepSeek-V3',
      'Llama 3.3 70B',
      'Codestral 22B',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 MacBook Pro 16 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      '로컬 코드 LLM(Qwen3-Coder, DeepSeek Coder, Codestral, Llama 3.3)을 실행하며 편집기와 프로젝트 워크플로우에 맞는 도구를 선택해야 하는 개발자.',
    readTime: '14분 분량',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 코드 에이전트',
    targetKeywords: [
      'continue.dev vs cline 비교',
      'cline vs aider 비교',
      '로컬 llm 코드 에이전트 2026',
      '로컬 llm 코딩 도구',
      'aider 로컬 llm',
      'continue.dev 로컬 llm',
    ],
    leadAnswerBlock:
      '**Continue.dev, Cline, Aider는 동일한 로컬 모델로 서로 다른 문제를 해결합니다. Continue.dev는 자동완성과 IDE 통합 채팅 패널을 중심으로 구축되어 있습니다 — VS Code 또는 JetBrains에서 타이핑하면서 편집하는 워크플로우에 이상적입니다.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 최고의 로컬 코드 에이전트는 무엇입니까: Continue.dev, Cline, Aider 중 어느 것입니까?',
        answer:
          'VS Code 또는 JetBrains에서 하루 대부분을 보내며 코드베이스에 접근하는 채팅 패널과 함께 자동완성을 원하신다면 Continue.dev를 선택하십시오. 단계 사이에 승인 게이트를 두어 여러 파일을 계획하고 편집하고 명령을 실행하는 자율 에이전트를 원하신다면 — 리팩토링과 탐색적 버그 추적에 가장 강력한 — Cline을 선택하십시오. 터미널에서 작업하며 각 편집이 별도의 검토 가능한 git 커밋으로 남기를 원하신다면 Aider를 선택하십시오. 세 도구 모두 로컬 LLM 엔드포인트(Ollama, llama.cpp, LM Studio, vLLM)에 대해 완전히 오프라인으로 작동합니다. 올바른 선택은 품질 순위가 아닌 워크플로우 결정입니다. **Continue.dev 개발 종료:** 최종 릴리스 v2.0.0(2026년 6월). 여전히 작동하지만 더 이상 업데이트되지 않습니다.',
        bullets: [
          'Continue.dev — 자동완성 + IDE 통합 채팅. 편집기를 벗어나지 않고 점진적 편집을 원하는 VS Code 및 JetBrains 사용자에게 이상적입니다.',
          'Cline — Plan/Act 모드, 도구 호출, 단계별 승인을 갖춘 자율 에이전트. 다중 파일 리팩토링과 버그 추적에 이상적입니다.',
          'Aider — Git 네이티브 커밋과 검색 및 교체 diff를 갖춘 터미널 CLI. 실행 취소를 지원하는 검토 가능한 저장소 규모의 작업에 이상적입니다.',
          '세 도구 모두 OpenAI 호환 로컬 엔드포인트에서 작동합니다 — Ollama가 가장 간단한 경로이며, llama.cpp와 vLLM은 공급자 설정을 통해 호환됩니다.',
          '워크플로우 적합성이 원시 능력을 능가합니다. 터미널 지향 개발자를 Cline에 억지로 맞추거나(또는 VS Code 전용 개발자를 Aider에) 도구가 절약하는 것보다 더 많은 시간이 소요됩니다.',
        ],
        updatedDate: '2026-11-19',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '비교표', anchor: '#comparison-table' },
      { label: '어떤 것을 선택해야 합니까?', anchor: '#which-one' },
      { label: 'Continue.dev: 심층 분석', anchor: '#continue-dev' },
      { label: 'Cline: 심층 분석', anchor: '#cline' },
      { label: 'Aider: 심층 분석', anchor: '#aider' },
      { label: '편집 모델: 각 도구의 코드 작성 방식', anchor: '#edit-model' },
      { label: '실행 취소 및 되돌리기', anchor: '#undo' },
      { label: '컨텍스트 윈도우 전략', anchor: '#context' },
      { label: '도구 호출 신뢰성', anchor: '#tool-calls' },
      { label: 'IDE 통합', anchor: '#ide-integration' },
      { label: '사용 사례별 워크플로우 적합성', anchor: '#workflow-fit' },
      { label: '의사결정 트리', anchor: '#decision-tree' },
      { label: '일반적인 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽기', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/continue-dev-vs-cline-vs-aider-local-static.html',
    gammaDescription: '아래 프레젠테이션은 다음을 다룹니다: Continue.dev, Cline, Aider가 로컬 코딩 도구로서 어떻게 다른지(자동완성 vs 자율 에이전트 vs git 네이티브 diff), 기능 비교표, 도구 및 모델 크기별 편집 모델 신뢰성, 컨텍스트 윈도우 전략(32K vs 128K), IDE 통합(VS Code, JetBrains, Vim/SSH), 그리고 도구 선택 시 6가지 일반적인 실수. 로컬 코드 에이전트 참조 카드로 PDF를 다운로드하십시오.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Continue.dev**는 자동완성 우선입니다: FIM(fill-in-the-middle) 완성, IDE 통합 사이드 채팅 패널, `@` 컨텍스트 공급자(코드베이스, 파일, 문서, 터미널)를 갖춘 VS Code 및 JetBrains 확장. 로컬 모델을 위한 Copilot에 가장 가까운 오픈소스 유사품입니다. **개발 종료:** 최종 릴리스 v2.0.0(2026년 6월). 여전히 작동하지만 더 이상 업데이트되지 않습니다.',
          '**Cline**은 에이전트 우선입니다: 명시적인 Plan 및 Act 모드, 도구 호출 루프(read_file, write_to_file, execute_command, browser_action), 각 단계의 승인 게이트를 갖춘 VS Code 확장. 감독하는 동안 여러 파일에 자율적으로 실행되도록 설계되었습니다.',
          '**Aider**는 Git 우선입니다: tree-sitter 저장소 맵을 유지하고, 검색 및 교체 diff 블록을 통해 파일을 편집하며, 각 변경 사항을 커밋하는 터미널 CLI. 실행 취소는 `git reset`입니다 — 세 가지 중 가장 검토 가능한 워크플로우.',
          '세 도구 모두 OpenAI 호환 엔드포인트와 통신합니다. **Ollama**가 가장 원활한 로컬 백엔드이며, **llama.cpp**와 **vLLM**은 공급자 설정 또는 LiteLLM과 같은 프록시를 통해 작동합니다.',
          '**도구 호출 신뢰성**은 도구가 아닌 모델에 의존합니다. Qwen3-Coder 30B와 DeepSeek-V3는 2026년 5월 기준 가장 신뢰할 수 있는 도구 호출자입니다. 소형 모델(7B 클래스)은 어느 도구로 감싸도 정기적으로 잘못된 형식의 도구 호출을 발생시킵니다.',
          '**컨텍스트 윈도우 전략**은 현저히 다릅니다: Continue.dev는 내장 코드베이스 인덱스와 `@` 고정 컨텍스트에 의존하고, Cline은 전체 파일 내용을 대화에 스트리밍합니다(높은 토큰 사용), Aider는 tree-sitter 저장소 맵과 명시적인 `/add` 및 `/drop`을 사용하여 작업 세트를 작게 유지합니다.',
          '개별 개발자의 경우, **워크플로우 적합성**이 어떤 벤치마크보다 결과를 지배합니다. 실제로 열어두는 도구가 선택해야 할 도구입니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**Continue.dev** — 자동완성 + 채팅, VS Code 및 JetBrains, 세 가지 중 가장 마찰이 적은 설치. **개발 종료:** 최종 릴리스 v2.0.0(2026년 6월). 여전히 작동하지만 더 이상 업데이트되지 않습니다.',
          '**Cline** — 승인 게이트를 갖춘 자율 에이전트, VS Code 전용, 가장 높은 기능과 가장 높은 토큰 사용량.',
          '**Aider** — 터미널 CLI, Git 네이티브 커밋, 각 편집은 Git을 통해 검토 및 되돌리기 가능.',
          '세 도구 모두 동일한 로컬 백엔드에서 실행됩니다 — **Ollama**가 가장 원활한 경로이며, **llama.cpp**와 **vLLM**도 OpenAI 호환 설정으로 작동합니다.',
          '**도구 호출 신뢰성은 도구의 속성이 아닌 모델의 속성입니다.** Qwen3-Coder 30B와 DeepSeek-V3는 세 도구 모두에서 신뢰할 수 있으며, 7B 클래스 모델은 세 도구 모두에서 실패합니다.',
          '**컨텍스트 예산:** Continue.dev와 Aider는 32K 컨텍스트 모델에서 편안하게 작동합니다. Cline은 사소하지 않은 다중 파일 작업에 **128K**가 필요합니다.',
          '**편집기에 따라 선택하십시오:** JetBrains → Continue.dev 또는 Aider. Vim/Neovim 또는 SSH → Aider. 자동완성을 많이 사용하는 VS Code → Continue.dev. 다중 파일 리팩토링을 하는 VS Code → Cline.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '2026년 Continue.dev, Cline, Aider 비교',
        content:
          '세 도구 모두 오픈소스이며 무료이고 모든 로컬 LLM 엔드포인트에서 작동합니다. 아래의 구조적 차이점이 어느 도구가 귀하의 워크플로우에 적합한지 결정합니다.',
        image: '/images/coding-agent-comparison-ko.svg',
        imageCaption: 'Continue.dev vs Cline vs Aider: Continue.dev는 VS Code/JetBrains 자동완성용(컨텍스트 32K), Cline은 VS Code 다중 파일 자율 에이전트용(128K 권장), Aider는 터미널 git 네이티브 커밋용(컨텍스트 32K).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Continue.dev는 Copilot 스타일의 자동완성, Cline은 파일 간 편집하는 자율 에이전트, Aider는 각 편집을 Git에 커밋하는 터미널 도구입니다 — 벤치마크가 아닌 워크플로우에 따라 선택하십시오.',
          },
          {
            type: 'plain-terms',
            text: '세 가지 무료 도구, 동일한 로컬 모델, 세 가지 완전히 다른 워크플로우. Continue.dev는 Copilot처럼 느껴집니다 — Tab을 눌러 편집기 내 제안을 수락합니다. Cline은 감독하는 주니어 개발자처럼 느껴집니다 — 각 단계를 승인하는 동안 파일 간에 계획하고 편집합니다. Aider는 터미널에서의 페어 프로그래밍처럼 느껴집니다 — 대화하면 커밋합니다. 이미 작업하는 방식과 일치하는 것을 시도해 보십시오.',
          },
        ],
        columns: ['기능', '[Continue.dev](https://continue.dev)', '[Cline](https://cline.bot)', '[Aider](https://aider.chat)'],
        rows: [
          {
            '기능': '주요 인터페이스',
            'Continue.dev': 'VS Code 및 JetBrains 확장',
            'Cline': 'VS Code 확장 + JetBrains(초기 액세스)',
            'Aider': '터미널 CLI (모든 편집기와 나란히)',
          },
          {
            '기능': '워크플로우 원시 요소',
            'Continue.dev': '자동완성 + IDE 통합 채팅',
            'Cline': '승인 게이트를 갖춘 자율 에이전트 루프',
            'Aider': 'Git 네이티브 diff 편집, 각 변경 사항이 커밋',
          },
          {
            '기능': '편집 모델',
            'Continue.dev': '인라인 FIM + 채팅에서 파일에 적용',
            'Cline': '도구 호출(read_file, write_to_file, replace_in_file)',
            'Aider': '검색 및 교체 diff 블록; 소형 파일을 위한 "전체" 모드',
          },
          {
            '기능': '다중 파일 편집',
            'Continue.dev': '수동: 채팅이 제안하면 파일별로 적용',
            'Cline': '네이티브: 에이전트가 단일 작업에서 파일 간 편집',
            'Aider': '네이티브: 프롬프트에 파일 명명, 편집이 하나의 커밋으로 정착',
          },
          {
            '기능': '실행 취소 / 되돌리기',
            'Continue.dev': '적용된 편집에서 VS Code 실행 취소 스택',
            'Cline': '에이전트 UI에서 편집별 되돌리기; 전체 되돌리기는 Git',
            'Aider': '`/undo`가 마지막 커밋을 되돌림; 아래에 전체 git 기록',
          },
          {
            '기능': '도구 호출 프로토콜',
            'Continue.dev': 'Agent 모드에서 OpenAI function-calling',
            'Cline': '엄격한 스키마를 갖춘 커스텀 XML 도구 블록',
            'Aider': '도구 호출 없음; 모델이 diff 블록을 출력하도록 안내',
          },
          {
            '기능': '코드베이스 컨텍스트',
            'Continue.dev': '로컬 인덱스(TF-IDF + 임베딩) + `@` 공급자',
            'Cline': '파일 전체 내용을 대화에 스트리밍',
            'Aider': 'Tree-sitter 저장소 맵 + `/add` 및 `/drop` 수동 관리',
          },
          {
            '기능': '승인 / 안전',
            'Continue.dev': '각 적용 전 diff 미리보기',
            'Cline': '단계별 승인; 구성 가능한 자동 승인 허용 목록',
            'Aider': '터미널에서 diff 미리보기; 커밋 단계는 자동',
          },
          {
            '기능': '최적 사용 사례',
            'Continue.dev': '타이핑하며 편집, IDE 통합 채팅, 자동완성 집약적인 날',
            'Cline': '다중 파일 리팩토링, 탐색적 디버깅, 저장소 작업',
            'Aider': '저장소 규모의 검토 가능한 변경, 터미널 지향 워크플로우',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '어떤 것을 선택해야 합니까',
        content:
          '**올바른 도구는 편집기, 자율 편집에 대한 내성, 변경 사항 검토 방식에 따라 결정됩니다.** 이 단축키를 사용하십시오.',
        image: '/images/coding-agent-which-one-ko.svg',
        imageCaption: '어떤 로컬 코딩 도구를 선택할지: Continue.dev는 IDE 자동완성과 채팅용(VS Code + JetBrains), Cline은 다중 파일 에이전트 루프와 명령 실행용, Aider는 터미널 및 SSH 환경에서의 git 네이티브 워크플로우용.',
        columns: ['귀하의 상황', '선택'],
        rows: [
          { '귀하의 상황': 'VS Code 또는 JetBrains IDE에서 생활하며 Copilot 스타일의 자동완성을 원함', '선택': 'Continue.dev' },
          { '귀하의 상황': '파일을 수동으로 업로드하지 않고 코드베이스에 접근하는 사이드 채팅 패널을 원함', '선택': 'Continue.dev' },
          { '귀하의 상황': '다중 파일에 걸쳐 리팩토링을 계획하고 각 단계 전에 확인하는 에이전트를 원함', '선택': 'Cline' },
          { '귀하의 상황': '모델이 루프의 일부로 명령을 실행하고 터미널 출력을 읽을 수 있기를 원함', '선택': 'Cline' },
          { '귀하의 상황': '`git diff`로 변경 사항을 검토하며 각 편집이 자동으로 커밋되기를 원함', '선택': 'Aider' },
          { '귀하의 상황': 'SSH로 작업하거나 터미널 지향 환경에서 작업함', '선택': 'Aider' },
          { '귀하의 상황': '가끔 세 가지 워크플로우가 모두 필요함 — 먼저 가장 간단한 것을 선택', '선택': 'Continue.dev로 시작하고, Git 네이티브 diff가 필요할 때 Aider 추가' },
        ],
      },
      continueDevDeep: {
        id: 'continue-dev',
        title: 'Continue.dev: 자동완성 중심의 선택',
        content:
          '**Continue.dev는 로컬 모델을 위한 GitHub Copilot에 가장 가까운 오픈소스 유사품입니다.** 주요 인터페이스는 편집기입니다: 타이핑하면서 Tab 완성과 코드베이스를 아는 사이드 채팅 패널.',
        items: [
          '**설치 경로:** VS Code Marketplace 및 JetBrains Marketplace. 설정은 `~/.continue/config.json`(또는 `config.yaml`)에 있으며, 모델 정의, 자동완성 설정, `@` 컨텍스트 공급자가 모두 포함됩니다.',
          '**워크플로우 원시 요소:** FIM(fill-in-the-middle) 자동완성과 IDE 통합 사이드 채팅 패널. 채팅 패널은 열린 파일에 직접 편집을 적용할 수 있으며, Agent 모드는 다단계 작업을 위한 도구 호출 루프를 추가합니다.',
          '**로컬 모델 설정:** 네이티브 Ollama 지원은 하나의 설정 블록입니다. llama.cpp, LM Studio, 모든 OpenAI 호환 엔드포인트도 작동합니다. 표준 패턴은 자동완성(소형, 빠름 — Qwen3-Coder 1.5B 클래스)과 채팅(대형 — Qwen3-Coder 30B, DeepSeek-V3)에 별도 모델을 실행하는 것입니다.',
          '**코드베이스 컨텍스트:** 프로젝트 폴더에 대한 로컬 인덱스(TF-IDF 및 임베딩). `@codebase`, `@file`, `@folder`, `@docs`, `@terminal` 및 커스텀 공급자가 채팅 패널에서 인덱스에 접근합니다.',
          '**편집 모델:** 채팅에서 모델이 코드 블록을 제안하면 "적용"을 클릭하면 열린 파일에 diff를 만들고 변경 수락 또는 거부를 선택할 수 있습니다. Cmd/Ctrl+I를 통한 인라인 편집은 선택한 내용을 그 자리에서 재작성하고 diff가 즉시 표시됩니다. 두 플로우 모두 쓰기 전에 diff 미리보기를 표시합니다.',
          '**장점:** 이미 사용 중인 IDE 내 키보드 기반 편집, 편집당 낮은 인지 부담, 빠른 피드백 루프. 설치했다는 것을 잊게 되는 도구.',
          '**단점:** 다중 파일 리팩토링은 파일별로 채팅을 안내해야 합니다. 장시간 자율 작업은 기본 모드가 아닙니다 — Agent 모드가 개선되고 있지만 프로젝트의 중심은 아닙니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '상태 변경(2026년 8월): Continue.dev는 더 이상 활발히 개발되지 않습니다. Cursor가 2026년 6월 18일 Continue 팀을 인수했으며, 마지막 릴리스는 2026년 6월 19일의 v2.0.0이고 continuedev/continue 저장소는 현재 읽기 전용입니다. 확장 프로그램은 여전히 설치되고 로컬 모델과 함께 작동하며 Apache 2.0 라이선스 덕분에 계속 이용할 수 있습니다. 다만 추가 업데이트는 없으며, 공급자 API 변경으로 언젠가는 동작하지 않게 됩니다. 종료 시점이 정해진 실용 도구로 취급하고, 수년간 의존할 용도라면 Cline 또는 Aider를 선택하십시오.',
          },
          {
            type: 'tip',
            text: 'Continue.dev 설정에서 두 가지 모델을 실행하십시오: 소형 자동완성 모델(Q4_K_M의 Qwen3-Coder 1.5B는 ~1.5 GB VRAM 필요)과 대형 채팅 모델(Q4_K_M의 Qwen3-Coder 30B, ~17 GB). 이를 분리하면 자동완성 지연 시간이 200ms 미만으로 유지되면서 채팅 패널이 사소하지 않은 질문에 여전히 유용합니다.',
          },
        ],
      },
      clineDeep: {
        id: 'cline',
        title: 'Cline: 자율 에이전트의 선택',
        content:
          '**Cline은 코드를 일련의 편집이 아닌 에이전트 작업으로 처리합니다.** 목표를 제시하면 계획하고, 파일을 읽고, 편집하고, 명령을 실행하며 각 단계를 승인하도록 요청합니다.',
        items: [
          '**설치 경로:** VS Code Marketplace와 더불어 IntelliJ, PyCharm, WebStorm, GoLand 등을 지원하는 JetBrains 플러그인(얼리 액세스). 설정은 확장 패널 내 GUI를 통해 수행됩니다 — 공급자, 모델, 자동 승인 설정, 커스텀 지침.',
          '**워크플로우 원시 요소:** 명시적인 Plan 및 Act 모드를 갖춘 자율 에이전트 루프. Plan 모드는 파일 작성 없이 작업을 추론하고, Act 모드는 도구 호출로 계획을 실행합니다. 자동 승인 허용 목록에 도구를 추가하지 않는 한 단계 사이에 승인 게이트가 나타납니다.',
          '**로컬 모델 설정:** 모든 OpenAI 호환 엔드포인트. Ollama는 원클릭입니다. llama.cpp 또는 vLLM의 경우, Cline을 OpenAI 호환 서버 URL로 지정합니다. 에이전트 루프는 토큰을 많이 사용합니다 — 최소 32K 컨텍스트 윈도우의 모델을 사용하십시오(32K에서 Qwen3-Coder 30B, 128K에서 DeepSeek-V3).',
          '**도구 표면:** `read_file`, `write_to_file`, `replace_in_file`, `execute_command`, `list_files`, `search_files`, `browser_action`, `ask_followup_question`, `attempt_completion`. 세트는 작고 잘 문서화되어 있습니다. 도구 스키마는 모델이 올바르게 출력해야 하는 커스텀 XML 형식을 사용합니다.',
          '**편집 모델:** 수백 줄의 파일의 경우, Cline이 전체 파일을 씁니다. 더 큰 파일의 경우, 명시적인 검색 및 교체 블록이 있는 `replace_in_file` 작업을 발생시킵니다. 각 쓰기 전에 패널에 diff가 표시됩니다.',
          '**장점:** 다중 파일 리팩토링, "이 테스트가 왜 실패합니까?"라는 탐색적 작업, "세 계층에 걸쳐 기능 추가" 워크플로우. 5개 이상의 파일 편집이 있는 작업에서 세 가지 중 가장 강력합니다.',
          '**단점:** 토큰 소비가 높습니다 — 각 읽기에서 전체 파일 내용이 대화에 스트리밍됩니다. 긴 세션은 32K 컨텍스트 모델을 소진시킵니다. 소형 모델(7B 클래스)의 도구 호출 신뢰성이 크게 저하됩니다 — 잘못된 형식의 XML을 발생시키고 루프가 중단됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cline의 자동 승인 허용 목록은 유용한 에이전트와 지루한 에이전트의 차이입니다. 기본적으로 `read_file`, `list_files`, `search_files`를 허용하고, 이 코드베이스로 모델을 신뢰할 때까지 `write_to_file`, `replace_in_file`, `execute_command`는 게이트로 유지하십시오. 프로젝트별로 조정하십시오.',
          },
        ],
      },
      aiderDeep: {
        id: 'aider',
        title: 'Aider: Git 네이티브의 선택',
        content:
          '**Aider는 세 가지 중 대화가 아닌 저장소를 진실의 원천으로 취급하는 유일한 도구입니다.** 각 편집은 Git 커밋으로 정착됩니다. 실행 취소는 `git reset`입니다. 채팅 기록은 일회용이며, 커밋 로그가 아티팩트입니다.',
        items: [
          '**설치 경로:** `pip install aider-chat` 또는 `pipx install aider-chat`. CLI 호출: `aider file1.py file2.py`(파일이 대화 범위 내에 있음). `.aider.conf.yml` 및 플래그 재정의를 통한 설정.',
          '**워크플로우 원시 요소:** 터미널 지향 대화형 편집. 프롬프트를 작성하면 Aider가 diff를 제안합니다. 수락하면 변경 사항이 커밋됩니다. `/add`와 `/drop`이 범위 내 파일을 관리합니다. `/undo`가 마지막 커밋을 되돌립니다. `/diff`가 HEAD에 대한 최근 변경 사항을 표시합니다.',
          '**로컬 모델 설정:** LiteLLM을 통해 접근 가능한 모든 모델 — Ollama, OpenAI 호환 서버(llama.cpp, vLLM, LM Studio) 또는 모델 공급자 직접. `--model ollama_chat/qwen3-coder:30b`가 일반적인 로컬 호출입니다.',
          '**코드베이스 컨텍스트:** tree-sitter 저장소 맵. Aider가 정의(함수, 클래스, 메서드)에 대한 저장소를 구문 분석하고, 범위 내 파일에 대한 근접성에 따라 요약하며, 시스템 프롬프트에 요약을 포함합니다. 맵은 소형 저장소의 경우 약 1K–4K 토큰에 맞으며, 대형 저장소의 경우 더 많습니다 — `--map-tokens`가 예산을 제한합니다.',
          '**편집 모델:** 두 가지 전략. "diff" 모드는 모델이 문자 그대로 생성해야 하는 검색 및 교체 블록을 발생시킵니다 — 정밀하고 토큰이 적지만, 모델이 검색 블록을 바꿔 말하면 실패합니다. "전체" 모드는 전체 파일을 다시 씁니다 — 소형 파일에서는 견고하지만 대형 파일에서는 비용이 많이 듭니다. Aider는 알려진 강점과 일치하는 모델별 기본값을 자동으로 선택합니다.',
          '**장점:** 커밋 로그에 각 단계를 원하는 저장소 규모의 변경 사항; 내장된 코드 리뷰가 있는 페어 프로그래밍(각 커밋이 별개의 검토 단위); IDE 확장이 옵션이 아닌 SSH 및 devcontainer 워크플로우.',
          '**단점:** 자동완성 없음. 기본적으로 IDE 미리보기 없음(VS Code 터미널 패널에서 편집기 옆에서 잘 작동하지만 통합되지 않음). diff 편집 형식은 모델 출력 품질에 민감합니다 — 검색 블록을 재현하는 대신 바꿔 말하는 모델은 편집이 실패하고 터미널에서 재시도 시도가 표시됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '`auto-commits: true`(기본값)를 설정하고 기능 완료 후 `git rebase -i`를 사용하여 Aider 커밋을 스쿼시하십시오. 작업 중 상세 커밋은 `/undo`에 유용하고, 최종 스쿼시된 커밋은 팀이 검토하는 것입니다. Aider가 정확히 이 패턴을 문서화합니다.',
          },
        ],
      },
      editModel: {
        id: 'edit-model',
        title: '편집 모델: 각 도구의 코드 작성 방식',
        content:
          '**편집 모델은 각 도구의 느낌을 결정하는 가장 큰 단일 요인입니다.** 동일한 모델, 동일한 작업 — 세 가지 매우 다른 아티팩트.',
        image: '/images/coding-agent-edit-model-ko.svg',
        imageCaption: '도구별 편집 모델 신뢰성: 7B 모델에서 Continue.dev가 가장 관대하고, Aider는 일치하지 않는 블록을 거부하며, Cline은 잘못된 형식의 XML로 중단됩니다. 30B+ 코드 모델(Qwen3-Coder, DeepSeek-V3)에서는 세 가지 모두 신뢰할 수 있습니다.',
        items: [
          '**Continue.dev** — 자동완성의 경우: 커서 주변의 FIM 토큰이 인라인 완성을 생성합니다. 채팅 기반 편집의 경우: 모델이 구분된 코드 블록을 반환하고, "적용"이 열린 파일에 diff를 만들어 수락/거부를 제시합니다. 선택에 대한 Cmd/Ctrl+I를 통한 인라인 편집: 모델이 선택 내용을 그 자리에서 다시 씁니다.',
          '**Cline** — 각 편집은 도구 호출입니다. 새 파일이나 전체 재작성의 경우 `write_to_file`, 명시적인 `<<<<<<< SEARCH` / `>>>>>>> REPLACE` 블록이 있는 정밀한 변경의 경우 `replace_in_file`. 도구 호출은 스키마에 대해 검증됩니다. 잘못된 형식은 에이전트가 보고 재시도하는 "도구 오류"를 생성합니다. 대화는 자유 형식 산문이 아닌 구조화된 도구 호출과 도구 결과입니다.',
          '**Aider** — CLI에서 구문 분석된 일반 산문으로 렌더링된 검색 및 교체 diff 블록. 모델이 통합 diff 블록과 유사한 내용을 발생시키고, Aider가 이를 적용하고 커밋합니다. SEARCH 블록이 파일과 정확히 일치하지 않으면 편집이 거부되고 Aider가 모델에 재시도를 요청합니다.',
          '**7B 클래스 모델의 신뢰성 순위:** Continue.dev > Aider > Cline. Continue.dev의 "적용"은 관대합니다 — 약간의 바꿔 말하기가 diff 알고리즘에 의해 조정됩니다. Aider는 일치하지 않는 검색 블록에서 완전히 거부하지만 실패가 명확하고 복구 가능합니다. Cline의 XML 도구 형식은 소형 모델에서 가장 취약합니다 — 잘못된 형식의 도구 호출은 루프를 중단시킵니다.',
          '**30B+ 도구 호출 모델(Qwen3-Coder 30B, DeepSeek-V3)의 신뢰성 순위:** 세 가지가 수렴합니다 — 모델에 정밀한 diff 블록과 올바른 형식의 도구 호출을 일관되게 발생시킬 능력이 있습니다.',
          '이러한 도구들을 감싸는 것과 독립적으로 코드 생성을 향상시키는 구조화된 프롬프팅 기법에 대해서는 [AI로 더 나은 코드 작성하기](/ko/prompt-engineering/write-better-code-with-ai)를 참조하십시오.',
        ],
      },
      undo: {
        id: 'undo',
        title: '실행 취소, 되돌리기, 그리고 "에이전트가 방금 무엇을 했습니까?"라는 질문',
        content:
          '**실행 취소는 필요할 때만 알아차리는 화려하지 않은 기능입니다.** 세 도구 모두 복구 가능합니다. 차이점은 "이것은 실수였다"와 "실수가 사라졌다" 사이의 마찰이 얼마나 많은지에 있습니다.',
        items: [
          '**Continue.dev** — 적용된 편집은 VS Code 실행 취소 스택에 합류합니다. Cmd/Ctrl+Z는 파일별로 가장 최근의 적용을 되돌립니다. 여러 파일을 되돌리려면 기존 Git 워크플로우가 수행합니다. "이 전체 대화를 실행 취소"라는 도구 수준 명령은 없습니다.',
          '**Cline** — 에이전트 UI가 각 단계를 카드로 표시합니다. 편집별 되돌리기는 한 번의 클릭입니다. 카드는 작업 기간 동안 지속됩니다. 작업 완료 후 되돌리기는 Git을 통해 이루어집니다 — Cline이 자동으로 커밋하지 않으므로 긴 세션 후에 커밋되지 않은 변경 사항이 쌓일 수 있습니다.',
          '**Aider** — `/undo`가 가장 최근 커밋을 되돌립니다. 더 이전으로 돌아가려면 반복합니다. 각 편집이 별개의 커밋이므로 세분성이 단계별로 대화와 일치합니다. `git reflog`가 `/undo`가 처리할 수 없는 모든 것을 복구합니다.',
          '**실용적 시사점:** 감독 없이 20분 동안 에이전트를 실행하는 경향이 있다면, Aider가 이후에 가장 검토 가능한 아티팩트(깔끔한 커밋 로그)를 제공하고, Cline이 진행 중인 가장 읽기 쉬운 감사 추적(단계별 카드, 커밋 없음)을 제공합니다. Continue.dev는 전체 시간 동안 키보드에 앉아 있었다고 가정합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Cline 세션의 경우, 사소하지 않은 작업을 시작하기 전에 `git stash`를 실행하십시오. 에이전트가 잘못된 방향으로 가면, `git stash drop`이 파일별로 되돌리는 것보다 더 빠르게 정리합니다. Aider의 경우, 기존 커밋 로그가 안전망이므로 추가 작업이 필요하지 않습니다.',
          },
        ],
      },
      context: {
        id: 'context',
        title: '컨텍스트 윈도우 전략: 토큰이 어디로 가는가',
        content:
          '**세 도구 모두 토큰을 다르게 소비합니다.** 이것은 더 작은 컨텍스트 윈도우(32K 이하)의 모델과 사소하지 않은 저장소를 갖고 있을 때 가장 중요한 예산 결정입니다.',
        image: '/images/coding-agent-context-strategy-ko.svg',
        imageCaption: '컨텍스트 윈도우 전략: Continue.dev는 온디맨드 인덱스 검색 사용(최소 32K), Cline은 전체 파일 스트리밍(다중 파일 작업에 128K 권장), Aider는 tree-sitter 저장소 맵과 명시적 /add 사용(최소 32K).',
        items: [
          '**Continue.dev** — 프로젝트에 대한 TF-IDF 및 임베딩 인덱스. 검색은 온디맨드입니다: 현재 채팅 메시지와 관련된 스니펫만 프롬프트에 포함됩니다. `@codebase`가 의미론적 검색을 트리거하고, `@file path/to/x.ts`가 파일을 문자 그대로 삽입합니다. 토큰 사용은 고정한 내용에 따라 확장되며, 저장소 크기에 따라 확장되지 않습니다.',
          '**Cline** — 각 읽기에서 파일 전체 내용이 대화에 스트리밍됩니다. 500줄 파일은 ~3K–5K 토큰을 소비합니다. 8개 파일에 걸친 에이전트 작업은 추론이 일어나기 전에 25K–40K 토큰을 소비합니다. 권장 최소값: 32K 컨텍스트 윈도우; 128K가 편안합니다.',
          '**Aider** — tree-sitter 저장소 맵(기본값 ~2K 토큰, `--map-tokens`로 설정 가능)과 `/add`로 명시적으로 추가된 파일의 내용. 맵은 전체 코드가 아닌 정의만의 요약이므로 파일을 스트리밍하는 것보다 저장소 크기에 훨씬 잘 확장됩니다. 범위 밖의 파일은 `/drop`하십시오.',
          '**32K 컨텍스트 모델의 실용적 시사점:** Continue.dev와 Aider는 대부분의 저장소에서 편안합니다. Cline은 128K 컨텍스트 모델로 전환하지 않으면 5–6개 이상의 파일에 걸친 작업에서 컨텍스트 압박을 받기 시작합니다.',
          '**128K 컨텍스트 모델의 실용적 시사점:** 세 가지 모두 편안합니다. Cline의 높은 소비가 더 이상 중요하지 않으며, 결정 요인은 다시 워크플로우 원시 요소로 돌아갑니다.',
          '컨텍스트 윈도우와 모델이 컨텍스트 중간에서 정보를 잃는 이유에 대한 더 깊은 설명은 [컨텍스트 윈도우 설명: AI가 잊어버리는 이유](/ko/prompt-engineering/context-windows-explained-why-ai-forgets)를 참조하십시오.',
        ],
      },
      toolCalls: {
        id: 'tool-calls',
        title: '도구 호출 신뢰성은 모델의 속성입니다',
        content:
          '**도구 호출 실패는 종종 잘못된 방향으로 도구에 귀인됩니다.** 실제로 모델이 잘못된 형식의 호출을 발생시키고, 도구가 엄격하게 검증하며, 루프가 중단됩니다. 다른 도구의 동일한 모델은 동일한 실패 모드를 생성합니다.',
        items: [
          '**이러한 도구들에 대해 신뢰할 수 있는 도구 호출을 수행하는 모델(2026년 5월):** Qwen3-Coder 30B(Cline의 XML 형식에서 최고), DeepSeek-V3(넓은 컨텍스트, 다단계 계획에서 강력), Llama 3.3 70B(느리지만 신뢰할 수 있음), Codestral 22B(빠르지만 계획 지평이 짧음).',
          '**어려움을 겪는 모델:** 7B 미만의 모든 것, 코드 미세 조정 없는 13B 미만의 대부분의 범용 모델, 하단에서 Q4_K_M보다 엄격한 양자화. 증상: Cline에서의 잘못된 형식의 XML, Aider에서의 바꿔 말해진 SEARCH 블록, Continue.dev에서의 열린 파일과 일치하지 않는 구분된 코드.',
          '**해결책은 거의 "도구 변경"이 아닙니다.** "모델 변경" 또는 "양자화 향상"입니다. Q4_K_M의 Qwen3-Coder 30B는 세 도구 모두에서 신뢰할 수 있게 도구 호출을 수행합니다. Q4의 Llama 3.2 3B는 세 도구 모두에서 실패합니다.',
          '**Continue.dev의 Agent 모드**는 표준 OpenAI 도구 호출 JSON을 사용합니다. 코드에 맞게 조정된 대부분의 모델이 잘 처리합니다.',
          '**Cline의 XML 형식**이 가장 까다롭습니다 — 모델이 정확한 XML 구조를 생성해야 합니다. 다양한 형식으로 훈련된 코드 조정 모델(Qwen3-Coder, DeepSeek Coder)이 처리합니다. 범용 모델은 종종 그렇지 않습니다.',
          '**Aider는 도구 호출이 없습니다** — 산문에서 검색 및 교체 블록을 구문 분석합니다. "신뢰성" 질문은 "모델이 SEARCH 블록을 문자 그대로 재현합니까?"가 됩니다. 22B 이상의 대부분의 코드 조정 모델이 잘 수행합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '새 로컬 모델을 평가할 때, 일반적인 도구 호출 벤치마크가 아닌 실제로 사용하는 도구에서 테스트하십시오. 관련 신호는 일상적인 워크플로우가 중단되는지 여부입니다. 공개 도구 호출 벤치마크에서 85%를 얻는 모델이 Cline 특정 XML을 신뢰할 수 있게 발생시키지 않으면 Cline 작업의 절반을 실패할 수 있습니다.',
          },
        ],
      },
      ideIntegration: {
        id: 'ide-integration',
        title: 'IDE 통합 및 편집기 범위',
        content:
          '**편집기 범위는 세 도구가 가장 눈에 띄게 다른 곳입니다.** 이것은 대부분의 독자에게 가장 중요한 차원입니다. 또한 10분 안에 테스트하기 가장 쉬운 것입니다.',
        items: [
          '**Continue.dev** — VS Code Marketplace 및 JetBrains Marketplace. JetBrains 빌드는 실제이며(IntelliJ, PyCharm, GoLand, WebStorm 등) 자동완성과 채팅에 대해 VS Code 빌드와 기능 동등성을 갖습니다. Cursor 사용자는 VS Code 확장을 설치할 수 있으며 동작이 VS Code와 일치합니다.',
          '**Cline** — VS Code Marketplace와 더불어 IntelliJ, PyCharm, WebStorm, GoLand, Android Studio를 지원하는 JetBrains 플러그인(얼리 액세스), 그리고 Cursor와 Windsurf(둘 다 VS Code 포크, 공식 테스트 대상 아님)에서도 동일한 확장 화면이 동작합니다. JetBrains 빌드는 VS Code 빌드보다 더 최근에 나와 실전 검증이 아직 적습니다.',
          '**Aider** — 터미널 지향으로, 편집기 옆에 위치하여 모든 편집기와 통합됩니다. VS Code: 통합 터미널을 열고 Aider를 실행하며 Aider가 커밋하는 동안 편집기 패널에서 편집합니다. JetBrains: JetBrains 터미널의 동일한 패턴. Vim/Neovim: Aider 커밋 후 재로드를 위한 `:e!`와 결합하면 생산적인 워크플로우입니다. Cursor: VS Code와 동일합니다.',
          '**JetBrains 사용자를 위한 실용적 시사점:** Continue.dev와 Aider가 여전히 가장 성숙한 선택지입니다. Cline의 JetBrains 플러그인도 이제 동작하지만 얼리 액세스 단계라 VS Code 확장보다 거칠게 느껴질 수 있습니다.',
          '**Vim/Neovim 사용자를 위한 실용적 시사점:** Aider가 자연스러운 선택입니다. Continue.dev는 가변적인 성숙도를 가진 커뮤니티 Neovim 통합이 있으며, 공식 표면은 VS Code와 JetBrains입니다.',
        ],
      },
      workflowFit: {
        id: 'workflow-fit',
        title: '사용 사례별 워크플로우 적합성',
        content:
          '**가장 유용한 프레임워크는 "오늘 어떤 종류의 날을 보내고 있습니까?"입니다.** 반대 방향이 아닌 날에 맞게 도구를 조정하십시오.',
        image: '/images/coding-agent-workflow-fit-ko.svg',
        imageCaption: '워크플로우 적합성: Continue.dev는 IDE 자동완성 및 질문용, Cline은 명령 접근을 포함한 다중 파일 리팩토링과 탐색적 디버깅용, Aider는 git 네이티브 변경과 SSH 및 Vim/Neovim 워크플로우용.',
        columns: ['사용 사례', '최선의 선택', '이유'],
        rows: [
          {
            '사용 사례': '자동완성으로 기존 파일에 기능 추가',
            '최선의 선택': 'Continue.dev',
            '이유': 'FIM 자동완성이 자연스러운 원시 요소이며, 채팅이 필요하지 않습니다',
          },
          {
            '사용 사례': '편집기를 벗어나지 않고 "이 함수는 무엇을 합니까?" 질문하기',
            '최선의 선택': 'Continue.dev',
            '이유': '`@file`을 사용한 IDE 내 채팅이 마찰이 가장 적은 경로입니다',
          },
          {
            '사용 사례': '5개 이상의 파일에 걸쳐 함수 리팩토링',
            '최선의 선택': 'Cline',
            '이유': '단계별 승인을 포함한 네이티브 다중 파일 편집',
          },
          {
            '사용 사례': '"이 테스트가 왜 실패합니까?" — 탐색적 버그 추적',
            '최선의 선택': 'Cline',
            '이유': '에이전트 루프가 명령을 실행하고 로그를 읽으며 반복합니다',
          },
          {
            '사용 사례': '검토 가능한 커밋으로 저장소 규모의 이름 변경 또는 API 마이그레이션',
            '최선의 선택': 'Aider',
            '이유': '각 편집이 커밋이 됩니다. 검토 및 실행 취소가 간단합니다',
          },
          {
            '사용 사례': 'SSH로 서버에 접속하여 IDE 없이 작업',
            '최선의 선택': 'Aider',
            '이유': '설계에 의해 터미널 전용',
          },
          {
            '사용 사례': 'Vim 또는 Neovim을 주 도구로 사용하는 사용자',
            '최선의 선택': 'Aider',
            '이유': '터미널 지향 편집과 자연스럽게 결합됩니다',
          },
          {
            '사용 사례': 'JetBrains IDE(IntelliJ, GoLand, PyCharm) 사용자',
            '최선의 선택': 'Continue.dev 또는 Aider',
            '이유': '가장 성숙함; Cline의 JetBrains 플러그인은 얼리 액세스',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: '의사결정 트리: 어떤 것을 선택해야 합니까',
        content:
          '**순서대로 다섯 가지 질문이 대부분의 독자를 올바른 선택으로 안내합니다.**',
        items: [
          '**1. JetBrains, Vim에 있거나 SSH로 작업하고 있습니까?** → 그렇다면: JetBrains에서는 Continue.dev와 Aider가 가장 성숙한 선택지입니다(Cline도 JetBrains 플러그인이 있지만 얼리 액세스입니다). Vim/SSH에서는 Aider. Q4로 건너뛰십시오. 그렇지 않으면 계속하십시오.',
          '**2. 단일 작업에서 여러 파일을 편집하는 자율 에이전트를 원합니까?** → 예: Cline. 아니오: 계속하십시오.',
          '**3. IDE 통합 채팅 패널과 함께 자동완성을 원합니까?** → 예: Continue.dev. 아니오: 계속하십시오.',
          '**4. `git diff`로 변경 사항을 검토하며 각 편집이 자동으로 커밋되기를 원합니까?** → 예: Aider. 아니오: Continue.dev(기본 선택).',
          '**5. 아직 확실하지 않습니까?** → Continue.dev로 시작하십시오. 마찰이 가장 적은 설치이며, 이미 사용하는 편집기에서 작동하고, 나중에 터미널 지향 작업을 위해 Aider를 추가하는 것이 간단합니다. Cline은 워크플로우에 추가하기 가장 파괴적입니다. 에이전트 루프를 원한다는 것을 알 때만 채택하십시오.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '로컬 코딩 도구 선택 시 일반적인 실수',
        items: [
          '**실수 1: 모델보다 도구를 먼저 선택하기.** 세 도구 중 어느 도구에서든 30B 코드 조정 모델이 "더 나은" 도구의 7B 범용 모델보다 성능이 좋습니다. 모델을 먼저 선택하고, 도구는 두 번째 결정입니다.',
          '**실수 2: Continue.dev에서 자동완성과 채팅에 단일 모델 사용.** 자동완성은 200ms 미만의 지연 시간이 필요하고, 채팅은 몇 초를 허용합니다. 동일한 설정에서 소형 자동완성 모델과 대형 채팅 모델을 실행하십시오.',
          '**실수 3: Cline 자동 승인을 완전히 개방.** `execute_command`가 자동 승인된 모델 루프는 실제 피해를 야기할 수 있습니다. 이 코드베이스로 모델을 신뢰할 때까지 파괴적인 도구를 게이트로 유지하십시오.',
          '**실수 4: 코드를 바꿔 말하는 모델과 함께 Aider 사용.** 모델이 SEARCH 블록을 문자 그대로 재현할 수 없으면 모든 편집이 실패합니다. 신뢰할 수 있는 diff 편집을 위해 22B 이상의 코드 조정 모델(Qwen3-Coder, DeepSeek Coder, Codestral)을 사용하십시오.',
          '**실수 5: 모델 문제를 해결하기 위해 도구 변경.** Cline에서 도구 호출이 실패하면 같은 이유로 Continue.dev의 Agent 모드에서도 실패할 가능성이 높습니다. 먼저 모델을 진단하십시오.',
          '**실수 6: 다중 파일 작업에서 32K 컨텍스트 모델에 대해 Cline 실행.** 토큰 소비가 작업 중간에 예산을 소진시킵니다. Cline의 사소하지 않은 작업에는 128K 컨텍스트 모델을 사용하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Continue.dev 문서](https://docs.continue.dev/) — 공식 설정 가이드, 모델 설정, `@` 컨텍스트 공급자 및 Agent 모드 참조.',
          '[Cline GitHub 저장소](https://github.com/cline/cline) — 소스 코드, 도구 스키마, Plan/Act 모드 동작 및 확장 아키텍처.',
          '[Aider 문서](https://aider.chat/) — 공식 CLI 참조, 편집 형식 문서, 저장소 맵 메커니즘 및 모델별 기본값.',
          '[Ollama 모델 라이브러리](https://ollama.com/library) — 각 도구에 대해 참조된 로컬 모델과 양자화 수준.',
          '[Qwen3-Coder 모델 카드](https://huggingface.co/Qwen/Qwen3-Coder-30B) — 권장 코드 모델의 아키텍처, 지원 컨텍스트 길이 및 도구 호출 훈련 데이터.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'VS Code 사용자에게 최선의 선택은 무엇입니까?',
            a: '세 가지 모두 VS Code에서 작동하지만 Continue.dev와 Cline이 자연스러운 선택입니다. 자동완성 우선 및 IDE 통합 채팅에는 Continue.dev, 자율 에이전트 작업에는 Cline. Aider는 VS Code 통합 터미널에서 완벽하게 작동하지만 편집기 표면 자체와 통합되지 않습니다 — 인터페이스는 터미널입니다.',
          },
          {
            q: 'Cline은 Cursor IDE와 호환됩니까?',
            a: 'Cursor는 VS Code 포크이며 VS Code 확장을 수락합니다. Cline이 Cursor에 설치되고 실행됩니다. 확장 표면이 동일합니다. Cline 팀은 공식적으로 Cursor를 대상으로 하지 않으므로 엣지 케이스(Cursor 특정 API, 향후 Cursor 변경)가 보장되지 않지만 실제로 사용자들이 문제를 보고하지 않습니다.',
          },
          {
            q: 'Aider는 Git 없이 작동할 수 있습니까?',
            a: '예, 하지만 이를 정의하는 워크플로우 원시 요소를 잃게 됩니다. Aider는 `--no-git`으로 Git이 없는 디렉토리에서 작동합니다. 편집이 적용되지만 커밋이 없으므로 `/undo`가 비활성화되고 되돌리기가 세션 내 모델의 diff 기록에 의존합니다. 사소하지 않은 작업의 경우, 시작하기 전에 Git 저장소를 초기화하십시오 — 무시된 것이라도.',
          },
          {
            q: '다중 파일 리팩토링에 가장 좋은 것은 무엇입니까?',
            a: '자율 다중 파일 작업에는 Cline — 파일 간에 계획하고, 필요에 따라 읽고, 단계별 승인으로 편집합니다. 파일을 명시적으로 명명하고 각 편집이 커밋으로 남기를 원하는 검토 가능한 다중 파일 작업에는 Aider. Continue.dev는 파일별 수동 안내가 필요합니다. 다중 파일 리팩토링에서 세 가지 중 가장 약합니다.',
          },
          {
            q: '로컬 Ollama와 즉시 호환됩니까?',
            a: '예. Continue.dev에는 설정 블록이 있는 네이티브 Ollama 공급자가 있습니다. Cline은 공급자 드롭다운에 Ollama를 나열합니다. Aider는 `--model ollama_chat/<model-name>`으로 LiteLLM을 통해 Ollama를 지원합니다. Ollama는 세 가지 모두에 대해 마찰이 가장 적은 로컬 백엔드입니다.',
          },
          {
            q: 'Qwen3-Coder와 가장 잘 작동하는 것은 무엇입니까?',
            a: 'Qwen3-Coder 30B는 2026년 5월 세 도구 모두에서 신뢰할 수 있습니다 — Cline의 XML 도구 형식, Aider의 검색 및 교체 블록, Continue.dev의 자동완성 + 채팅 워크플로우를 눈에 띄는 저하 없이 처리합니다. 소형 Qwen3-Coder 변형(7B 클래스)은 도구 호출을 덜 신뢰할 수 있게 수행하며 Cline의 에이전트 루프보다 Continue.dev의 자동완성 전용 모드에서 더 잘 작동합니다.',
          },
          {
            q: '이 도구들을 Cursor의 로컬 모드와 함께 사용할 수 있습니까?',
            a: 'Cursor의 내장 기능(Tab 자동완성, Cmd+K)은 이러한 도구가 아닌 Cursor 자체의 모델 라우팅을 사용합니다. Cursor에서 로컬 LLM을 사용하려면 Cursor 내에서 VS Code 확장으로 Continue.dev 또는 Cline을 설치하십시오 — 이들은 Cursor와 독립적인 자체 공급자 설정을 가져옵니다. Aider는 VS Code에서와 마찬가지로 Cursor 통합 터미널에서 작동합니다.',
          },
          {
            q: '긴 세션에 가장 안정적인 것은 무엇입니까?',
            a: 'Aider는 손상될 수 있는 프로세스 내 상태가 없으므로 — 각 편집이 커밋이고, 세션 실패는 작업이 아닌 대화만 잃게 됩니다. Continue.dev는 IDE에서 긴 세션 동안 안정적입니다. Cline의 긴 세션은 소형 모델에서 컨텍스트 윈도우 압박을 받을 수 있습니다. 대형 리팩토링 사이에 작업을 재시작하면 문제를 피할 수 있습니다.',
          },
          {
            q: '커스텀 시스템 프롬프트를 지원합니까?',
            a: '세 가지 모두. Continue.dev: `config.json`에서 모델별 `systemMessage`. Cline: 확장 설정의 "커스텀 지침" 필드. Aider: `--system-prompt` 플래그 또는 `.aider.conf.yml`의 모델별 기본값. 커스텀 프롬프트는 특히 Cline(Plan 모드 동작 안내)과 Aider(커밋 간 일관된 코드 스타일 적용)에 유용합니다.',
          },
          {
            q: '로컬 코드 에이전트를 사용할 때 DevOps 또는 플랫폼 팀이 개인정보 보호에 대해 고려해야 할 사항은 무엇입니까?',
            a: '로컬 LLM이 처리하는 코드 또는 로그에 EU 또는 기타 지역 사용자 데이터가 포함될 수 있는 경우 지역 개인정보 보호 규정이 적용됩니다. 로컬 LLM 자체(Ollama, llama.cpp)는 개인 데이터를 저장하지 않지만, 인덱싱하는 코드 디렉토리와 로그에는 민감한 정보가 포함될 수 있습니다. 외부 API 접근 없이 회사 인프라에 모델이 배포되었는지 확인하십시오. 규제 분야에서 프로덕션 배포 전에 컴플라이언스 팀과 상담하십시오.',
          },
          {
            q: '한국 중소기업에 가장 좋은 선택은 무엇입니까?',
            a: 'Aider는 중소기업에 최고의 비용 대비 가치를 제공합니다: IDE 라이선스 의존성 없음, 완전히 터미널 기반(기존 개발 환경에 맞음), 최소 하드웨어 요구사항(32K 컨텍스트 모델에서 작동), 그리고 완전한 감사 추적이 Git 로그에 있습니다(컴플라이언스와 코드 리뷰 간소화). VS Code/JetBrains에 크게 투자한 팀에는 Continue.dev가 두 번째 선택입니다. Cline은 토큰 소비 비용이 높고 더 높은 하드웨어가 필요하지만 집약적인 리팩토링 애자일 워크플로우에 적합합니다. 중소기업은 로컬 모델을 온프레미스에 배포하여 비용을 절약합니다 — 도구 선택은 하이프가 아닌 기존 인프라와 개발자 워크플로우를 따라야 합니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[GitHub Copilot을 로컬 LLM으로 교체하기](/ko/power-local-llm/replace-github-copilot-with-local-llm) — 비용 및 개인정보 보호 계산을 포함한 더 넓은 교체 컨텍스트.',
          '[2026년 최고의 로컬 코딩 모델](/ko/power-local-llm/best-local-coding-models-2026) — 방정식의 모델 측: 실제 벤치마크에서 Qwen3-Coder vs DeepSeek vs Codestral.',
          '[2026년 MCP를 사용한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp) — 이러한 도구를 넘어서 확장된 도구 호출을 원하는 사용자를 위해.',
          '[2026년 도구 호출을 위한 최고의 로컬 모델](/ko/power-local-llm/best-local-models-tool-calling-2026) — 도구 호출 신뢰성에 관한 인접 기술적 심층 분석.',
          '[llama.cpp vs Ollama vs vLLM](/ko/local-llms/llamacpp-vs-ollama-vs-vllm) — 세 도구 아래의 추론 엔진 계층.',
          '[Power Local LLM 허브](/power-local-llm) — 전체 가이드 라이브러리.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Continue.dev vs Cline vs Aider: 2026년 최고의 로컬 코드 에이전트',
      description: 'Continue.dev, Cline, Aider를 2026년 로컬 코드 에이전트로 비교. 편집 모델, IDE 통합, 실행 취소, 컨텍스트 전략 — 하이프가 아닌 워크플로우에 따라 선택.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local',
      inLanguage: 'ko',
      datePublished: '2026-05-07',
      dateModified: '2026-12-20',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: '[www.promptquorum.com/ko](https://www.promptquorum.com/ko)' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: '[www.promptquorum.com/ko/power-local-llm](https://www.promptquorum.com/ko/power-local-llm)' },
        { '@type': 'ListItem', position: 3, name: 'Continue.dev vs Cline vs Aider 비교', item: '[www.promptquorum.com/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local](https://www.promptquorum.com/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local)' },
      ],
    },
  },
}
