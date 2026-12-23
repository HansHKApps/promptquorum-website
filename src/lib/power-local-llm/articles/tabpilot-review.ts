// TabPilot Review: free open-source Chrome extension + local daemon + CLI that lets a coding agent control the user's signed-in Chromium browser
// Slug: tabpilot-review
// Companion to: nanobrowser-review, browser-use-review, webbrain-review, local-operator-review
// Sources (all read 2026-12-23, no hands-on testing): buildverse.fun/tabpilot (+ /about, /privacy, /terms), github.com/jnikhil652/tabpilot
// (README, SECURITY.md, docs/phases/phase-6-trust.md, release v0.9.0, GitHub API, owner profile). The developer asked for a listing by email; the text is written from public sources.
// Last upstream update 2026-12-22 (GitHub last push; latest release v0.9.0 on 2026-12-19) => no stale warning.
// Theme: 'Local AI Agents & Tool Use' (same theme as the other agent reviews).
// HQ country IN (Pune; Buildverse privacy page, footer address and terms) => flag on the tile.
// Hybrid: TabPilot itself is local, page content goes to the coding agent/model the user connects. The Buildverse privacy policy does not mention TabPilot (stated in the review).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-en.webp',
      title: 'TabPilot Review: Free Open-Source Browser Control for Your Coding Agent',
      seoTitle: 'TabPilot Review: Free Chrome Control for Coding Agents',
      intro:
        'TabPilot is a free, open-source Chrome extension with a small local daemon and a command-line tool that lets the coding agent you already use, such as Claude Code, Codex, Cursor or OpenCode, control your own signed-in Chromium browser. It has no AI model of its own: the agent does the thinking, and TabPilot supplies the browser hands. This review is based on the project\'s README, security policy, release notes and website, read on 23 December 2026; PromptQuorum has not tested the extension.',
      metaDescription:
        'TabPilot is a free, MIT-licensed Chrome extension and CLI that lets your coding agent drive your signed-in browser with no open network port. Untested.',
      twitterDescription:
        'TabPilot review: a free, open-source Chrome extension and local CLI that lets Claude Code, Codex or Cursor use your signed-in browser. What it does and what we could not verify.',
      audience:
        'Developers who already use a coding agent and want it to work in their real Chrome, and readers comparing browser agents and MCP-style browser tools',
      readTime: '6 min read',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'TabPilot review',
        'TabPilot Chrome extension',
        'TabPilot Claude Code',
        'TabPilot vs Playwright MCP',
        'TabPilot privacy',
        'TabPilot alternatives',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot (version 0.9.0, released on 19 December 2026) is a free, MIT-licensed Chrome extension plus local daemon and CLI that lets a coding agent you already use control your signed-in Chromium browser.** It is hybrid in our directory: the browser plumbing, approvals and audit log stay on your computer, while page content goes to whichever agent and model you connect. Every statement here comes from the maker\'s own documentation; PromptQuorum has not tested it.',
      quickAnswerTop: {
        en: {
          question: 'Is TabPilot local, and does it need an API key?',
          answer:
            'TabPilot itself needs no API key, account or cloud service, but the agent you connect does, and that agent decides where page content goes. Whether it can run on a local model depends on the agent; the TabPilot documentation names no local-model setup.',
          bullets: [
            'Install is three steps: a Homebrew or standalone binary, the extension loaded unpacked in Chrome, then one connect command.',
            'The primary link is a shared skill file plus the tabpilot command; MCP is optional and off by default.',
            'The first action on each new site waits for your approval, and banking, payment and password-manager sites are blocked by default.',
            'The extension is not listed on the Chrome Web Store; Chrome shows its own debugging banner while an agent is attached.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'TL;DR', anchor: 'tldr' },
        { label: 'Overview', anchor: 'overview' },
        { label: 'How to Get It', anchor: 'get-it' },
        { label: 'Features', anchor: 'features' },
        { label: 'Privacy and Data Flow', anchor: 'privacy' },
        { label: 'Pricing and License', anchor: 'pricing' },
        { label: 'Who Should Use It', anchor: 'who-should-use' },
        { label: 'Limits and What We Could Not Verify', anchor: 'who-should-not-use' },
        { label: 'Alternatives', anchor: 'alternatives' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Verdict', anchor: 'verdict' },
        { label: 'Sources', anchor: 'sources' },
        { label: 'Related Reading', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot is a free, open-source Chrome extension and local CLI that gives the coding agent you already use scoped control of your own signed-in Chromium browser.' },
            { type: 'plain-terms', text: 'Your agent runs a tabpilot command, a small local program passes it to the extension, and the extension clicks, types and reads pages in tabs you have approved. TabPilot contains no AI model, so the agent and its model provider see whatever pages it reads.' },
          ],
          items: [
            'Maintenance: the repository was created on 7 December 2026 and last pushed to on 22 December 2026, with release 0.9.0 on 19 December 2026. It is a very young project, so no stale warning applies, but there is no long track record either.',
            'Connection: agents use a shared SKILL.md and the tabpilot CLI; the README lists Claude Code, Codex, Cursor, OpenCode, Antigravity and Gemini CLI, plus Windsurf, Cline, Aider and any script that can run a command.',
            'Local design: the extension and daemon talk over a private Unix socket and Chrome native messaging, with no TCP or HTTP listener, no cloud relay, no telemetry and no account.',
            'Controls: per-site approvals, a blocklist, confirmation for risky clicks, read-only mode, a kill switch and a local audit log.',
            'Maker: Buildverse, a small software studio in Pune, India; the project is released under the MIT license.',
          ],
          callouts: [
            { type: 'note', text: 'This review rests on the project\'s README, security policy, release notes and website, read on 23 December 2026. PromptQuorum has not installed or run TabPilot, so reliability, speed and the safety checks are not assessed. The developer asked PromptQuorum to consider a listing; the text was written from public sources. A tool that can click and type in your signed-in browser can take actions you did not intend. This is general information, not security advice.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Overview',
          content: [
            '**TabPilot is not an AI agent; it is the browser-control layer that an agent you already run plugs into.** Per the README, it has no model and no API keys of its own. A coding agent calls a tabpilot command such as navigate, click or read_page, and the extension performs the action in a tab inside your normal browser profile, not in a separate throwaway browser.',
            'It supports Chromium browsers: Chrome, Brave, Edge, Arc, Dia, Comet and Chromium. The README says it needs no separate browser profile and no remote debugging port. The project is by Buildverse, a software studio in Pune, India, which describes itself on its About page as a small, AI-first studio; the repository belongs to the GitHub account of Nikhil Jadhav, whose profile gives Pune as his location.',
            'The README describes one install that serves every agent on the machine, with several agents able to work at once. Each session gets its own colour-coded tab group and sees only the tabs in that group.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'How to Get It',
          content: [
            '**TabPilot needs a terminal and Chrome\'s developer mode: install the command-line tool, load the extension unpacked, then connect the two.** It is not on the Chrome Web Store, according to the README and website.',
          ],
          columns: ['Route', 'How to get it'],
          rows: [
            { 'Route': 'Command-line tool (macOS, Linux)', 'How to get it': 'Homebrew: `brew install jnikhil652/tap/tabpilot`' },
            { 'Route': 'Standalone binaries', 'How to get it': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) (macOS, Linux and Windows builds with SHA256SUMS; no Node.js needed)' },
            { 'Route': 'Chrome extension', 'How to get it': 'Download tabpilot-extension-0.9.0.zip from [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest), unzip it, and use Load unpacked at chrome://extensions' },
            { 'Route': 'Website', 'How to get it': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { 'Route': 'Source code', 'How to get it': '[GitHub](https://github.com/jnikhil652/tabpilot) (MIT)' },
            { 'Route': 'Privacy policy', 'How to get it': '[Buildverse privacy policy](https://buildverse.fun/privacy) (covers the company website, YouTube and Instagram, not the extension)' },
            { 'Route': 'Build from source', 'How to get it': 'Node.js 22 or newer, pnpm 12 and a Chromium browser' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: 'Version reviewed: 0.9.0, released on 19 December 2026 per GitHub Releases. Last upstream update (push) on 22 December 2026. The maker\'s website still showed 0.8.3 on 23 December 2026, so follow the GitHub release. The README says Windows native messaging is not set up automatically yet.',
        },
        features: {
          id: 'features',
          title: 'Features',
          content: [
            '**Everything below is a project statement from the README or documentation; none of it was tested by PromptQuorum.**',
          ],
          items: [
            '**Skill and CLI first.** Agents read a shared skill file and call tabpilot commands; the website counts 31 tools, covering tabs, navigation, clicking, typing, page reading, screenshots, file upload, console and network inspection, and GIF recording.',
            '**Compact page reading.** Pages come back as an accessibility tree with reference IDs, and a fuzzy find runs locally with no model; page-authored text is marked as untrusted.',
            '**Several agents at once.** Each session has its own tab group, locks coordinate concurrent actions, and named browser profiles such as work or personal can be targeted.',
            '**Saved flows.** A finished task can become a named flow that runs again with new inputs; typed values are never stored. Flow packs for GitHub, Vercel and Google Play Console are included, and a flow can be exported as a Playwright test.',
            '**Handoff.** An agent can give you the tab for a login code or CAPTCHA and carry on when you press Done.',
            '**Replay and bug reports.** A session can be replayed as a local page, and a bug report bundles steps, console errors, failed requests and a screenshot with secrets removed from the text.',
            '**Optional MCP.** A stdio MCP server is available if you register it, with the same tool names.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacy and Data Flow',
          content: [
            '**Per its README and security policy, TabPilot has no account, no cloud relay and no telemetry, and nothing listens on the network: the daemon uses a Unix socket in your home folder (mode 0600) and Chrome native messaging, locked to this extension\'s ID.** The audit log is a local JSONL file. What you read from a page does not stay inside TabPilot, though: page text and screenshots go back to the agent that asked for them, and that agent sends them to its own model provider.',
            'So the data flow depends on the agent. With a cloud-based agent such as Claude Code, Codex, Cursor or Gemini CLI, page content reaches that provider under its terms; with an agent set up for a local model, it can stay on your computer. The TabPilot documentation names no local-model setup, so PromptQuorum cannot say which agents it was tried with. The Buildverse privacy policy, dated 20 October 2026, covers the company website, YouTube and Instagram and does not mention TabPilot.',
            'The security policy states what the extension can do: it holds the debugger, native-messaging and all-sites permissions, so it can see signed-in sessions. It says TabPilot does not read password-field values, autofill cards or read cookies through its API, but also admits that its guard on the eval_js tool is a best-effort string check, not a sandbox, and that a hostile page can still try to steer the agent through on-screen text. PromptQuorum has not audited the code or inspected network traffic.',
          ],
          callouts: [
            { type: 'note', text: 'These are the project\'s own statements, not audit results. For work or customer accounts, use a separate browser profile, keep per-site approvals on and avoid YOLO mode. Automating a website can breach its terms of service, so check them before pointing an agent at a site. This is general information, not security or legal advice.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Pricing and License',
          content: [
            '**TabPilot is free and released under the MIT license; the only costs are whatever the coding agent you connect charges.** The README states no account, no API keys and no paid tier, and the website describes it as free and open source.',
            'Buildverse also sells services such as custom software and an AI course; those are separate from the extension, and no paid TabPilot plan appeared in the sources. A page for enterprise use is linked from the Buildverse menu, which PromptQuorum did not review.',
          ],
          columns: ['Item', 'Cost', 'Notes'],
          rows: [
            { 'Item': 'Extension and CLI', 'Cost': 'Free', 'Notes': 'MIT, no account' },
            { 'Item': 'Coding agent and model', 'Cost': 'Your own plan', 'Notes': 'Billed by the agent\'s provider' },
          ],
          note: 'Costs depend on the agent you connect. PromptQuorum did not measure token use; the maker says the tool reports a token estimate per session and tool.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            'Developers who already work with a coding agent and want it to test or operate web apps in their real, signed-in Chrome.',
            'People who prefer a CLI and a skill file over editing MCP configuration for each agent.',
            'Readers who want visible controls: site approvals, read-only mode, a kill switch and a local audit log.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limits and What We Could Not Verify',
          content: [
            '**TabPilot is a poor fit if you want a ready-made agent that needs no coding tool, or if page content must never reach a third-party model.** Several points remain unverified.',
          ],
          items: [
            'Not a fit: anyone who wants a click-to-install extension; it is loaded unpacked and Chrome shows a debugging banner while an agent is attached.',
            'Not a fit: Firefox and Safari; the README covers Chromium browsers only.',
            'Unverified: reliability and speed; the sources give no benchmarks, and the maker says its safety checks pass 8 of 8 in the 0.9.0 release notes, and PromptQuorum did not rerun them.',
            'Unverified: use with a local model; no source names a local-model setup, so that path depends on your agent.',
            'Unverified: Windows; a binary is published, but the README says native messaging is not set up automatically there yet.',
            'Unverified: track record; the repository is days old, GitHub Actions run only when started by hand, and no independent security review was seen.',
            'Unverified: a privacy policy specific to TabPilot; the Buildverse policy does not mention it.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternatives',
          content: [
            '**TabPilot has no model of its own; the alternatives in the same directory segment are browser agents that bring their own model or library.** PromptQuorum has not compared them hands-on.',
          ],
          columns: ['Tool', 'Noted in sources'],
          rows: [
            { 'Tool': 'TabPilot', 'Noted in sources': 'Chrome extension and CLI for your own coding agent; MIT; no built-in model' },
            { 'Tool': '[Nanobrowser](/power-local-llm/nanobrowser-review)', 'Noted in sources': 'Chrome and Edge extension with a built-in agent; Apache-2.0; cloud or local models' },
            { 'Tool': '[Browser Use](/power-local-llm/browser-use-review)', 'Noted in sources': 'Python library and CLI for scripting a browser agent; MIT; optional paid cloud' },
            { 'Tool': '[WebBrain](/power-local-llm/webbrain-review)', 'Noted in sources': 'Open-source browser agent for Chrome, Firefox and Edge that can use local model servers' },
            { 'Tool': '[Local Operator](/power-local-llm/local-operator-review)', 'Noted in sources': 'Desktop agent app that writes and runs code on your computer' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'How is TabPilot different from Playwright MCP or Chrome remote debugging?',
              a: 'Per the maker, it uses Chrome native messaging and a local socket instead of a debugging port, and it works in your existing signed-in profile, whereas Playwright MCP normally uses an isolated profile. That comparison comes from the maker\'s own website; PromptQuorum did not test it.',
            },
            {
              q: 'Do I need to edit MCP settings?',
              a: 'No. The README says the skill and CLI are the primary route and MCP is optional, added only by running the install command with the MCP flag.',
            },
            {
              q: 'What happens the first time an agent opens a new site?',
              a: 'Per the README, it waits up to 120 seconds for you to choose Allow once, Allow for this agent, Always or Block, and fails closed if you do not answer. You get a system notification with Allow and Deny buttons.',
            },
            {
              q: 'Can an agent be stopped quickly?',
              a: 'Yes: Cmd+Shift+. or the side-panel button detaches every debugger, rejects queued calls and pauses sessions until you resume, according to the README.',
            },
            {
              q: 'Does it work with several browser profiles?',
              a: 'Yes. Each profile gets a stable ID and an optional alias such as work, and an agent can pin a session to one profile; a pinned session fails instead of switching if that profile disconnects.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            '**TabPilot is worth a look if you already use a coding agent and want it to operate your real Chrome with visible approvals, and you accept that nothing was tested here.**',
            'It is MIT-licensed, free and under active development (last push on 22 December 2026, release 0.9.0 on 19 December 2026), with a security policy that states its own limits. The trade-offs: setup needs a terminal and developer mode, the project is only weeks old, page content goes to whichever model your agent uses, and reliability rests on no data we could check. PromptQuorum has not tested it; start with a separate browser profile and low-risk sites.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[TabPilot website](https://buildverse.fun/tabpilot) — product description, quickstart and comparison table, checked 23 December 2026.',
            '[GitHub repository and README](https://github.com/jnikhil652/tabpilot) — architecture, install steps, tools, safety and license, checked 23 December 2026.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — threat model, mitigations and stated limits, checked 23 December 2026.',
            '[Trust and control guide](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — read-only mode, site rules and handoff, checked 23 December 2026.',
            '[Release 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — latest release, published 19 December 2026.',
            '[Buildverse About page](https://buildverse.fun/about) — the studio behind TabPilot, checked 23 December 2026.',
            '[GitHub profile of the repository owner](https://github.com/jnikhil652) — name and location, checked 23 December 2026.',
            '[Buildverse privacy policy](https://buildverse.fun/privacy) — dated 20 October 2026; studio location and scope, checked 23 December 2026.',
            '[Buildverse terms](https://buildverse.fun/terms) — governing law and courts, checked 23 December 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — an open-source browser agent extension with its own agent.',
            '[Browser Use Review](/power-local-llm/browser-use-review) — an open-source Python library and CLI for browser agents.',
            '[WebBrain Review](/power-local-llm/webbrain-review) — a browser agent that can use local model servers.',
            '[Local Operator Review](/power-local-llm/local-operator-review) — a desktop agent app that runs code on your computer.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
    },
    de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-de.webp',
      title: 'TabPilot im Test: Kostenlose Open-Source-Browsersteuerung für Ihren Coding-Agenten',
      seoTitle: 'TabPilot Test: Kostenlose Chrome-Steuerung für Agenten',
      intro:
        'TabPilot ist eine kostenlose, quelloffene Chrome-Erweiterung mit einem kleinen lokalen Daemon und einem Kommandozeilenwerkzeug. Damit steuert der Coding-Agent, den Sie bereits nutzen, etwa Claude Code, Codex, Cursor oder OpenCode, Ihren eigenen angemeldeten Chromium-Browser. Ein eigenes KI-Modell hat TabPilot nicht: Der Agent denkt, TabPilot liefert die Hände im Browser. Dieser Test beruht auf README, Sicherheitsrichtlinie, Release-Notes und Website des Projekts, gelesen am 23. Dezember 2026; PromptQuorum hat die Erweiterung nicht getestet.',
      metaDescription:
        'TabPilot: kostenlose Chrome-Erweiterung mit CLI (MIT), mit der Ihr Coding-Agent Ihren Browser ohne offenen Netzwerkport steuert. Ungetestet.',
      twitterDescription:
        'TabPilot im Test: eine kostenlose Open-Source-Chrome-Erweiterung mit lokaler CLI, mit der Claude Code, Codex oder Cursor Ihren angemeldeten Browser nutzen. Funktionen und was wir nicht prüfen konnten.',
      audience:
        'Entwickler, die bereits einen Coding-Agenten nutzen und ihn in ihrem echten Chrome arbeiten lassen möchten, sowie Leser, die Browser-Agenten und MCP-artige Browser-Werkzeuge vergleichen',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'TabPilot Test',
        'TabPilot Chrome-Erweiterung',
        'TabPilot Claude Code',
        'TabPilot vs Playwright MCP',
        'TabPilot Datenschutz',
        'TabPilot Alternativen',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot (Version 0.9.0, veröffentlicht am 19. Dezember 2026) ist eine kostenlose Chrome-Erweiterung unter MIT-Lizenz mit lokalem Daemon und CLI, mit der ein Coding-Agent, den Sie bereits nutzen, Ihren angemeldeten Chromium-Browser steuert.** In unserem Verzeichnis gilt es als hybrid: Browser-Anbindung, Freigaben und Prüfprotokoll bleiben auf Ihrem Rechner, während Seiteninhalte an den Agenten und das Modell gehen, die Sie anbinden. Alle Angaben stammen aus der Dokumentation des Entwicklers; PromptQuorum hat die Erweiterung nicht getestet.',
      quickAnswerTop: {
        de: {
          question: 'Ist TabPilot lokal, und braucht es einen API-Schlüssel?',
          answer:
            'TabPilot selbst braucht keinen API-Schlüssel, kein Konto und keinen Cloud-Dienst, der angebundene Agent aber schon, und dieser Agent entscheidet, wohin Seiteninhalte gehen. Ob er mit einem lokalen Modell läuft, hängt vom Agenten ab; die TabPilot-Dokumentation nennt keine Einrichtung für lokale Modelle.',
          bullets: [
            'Die Installation hat drei Schritte: Homebrew oder eine eigenständige Binärdatei, die Erweiterung entpackt in Chrome laden und ein Verbindungsbefehl.',
            'Die Hauptverbindung ist eine gemeinsame Skill-Datei plus der Befehl tabpilot; MCP ist optional und standardmäßig aus.',
            'Die erste Aktion auf jeder neuen Website wartet auf Ihre Freigabe, und Banking-, Zahlungs- und Passwortmanager-Seiten sind standardmäßig gesperrt.',
            'Die Erweiterung ist nicht im Chrome Web Store gelistet; Chrome zeigt einen eigenen Debugging-Hinweis, solange ein Agent verbunden ist.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Zusammenfassung', anchor: 'tldr' },
        { label: 'Überblick', anchor: 'overview' },
        { label: 'So bekommen Sie die Software', anchor: 'get-it' },
        { label: 'Funktionen', anchor: 'features' },
        { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
        { label: 'Preise und Lizenz', anchor: 'pricing' },
        { label: 'Für wen geeignet', anchor: 'who-should-use' },
        { label: 'Grenzen und was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
        { label: 'Alternativen', anchor: 'alternatives' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Fazit', anchor: 'verdict' },
        { label: 'Quellen', anchor: 'sources' },
        { label: 'Weiterführende Artikel', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Zusammenfassung',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot ist eine kostenlose, quelloffene Chrome-Erweiterung mit lokaler CLI, die dem Coding-Agenten, den Sie bereits nutzen, begrenzte Kontrolle über Ihren eigenen angemeldeten Chromium-Browser gibt.' },
            { type: 'plain-terms', text: 'Ihr Agent führt einen tabpilot-Befehl aus, ein kleines lokales Programm reicht ihn an die Erweiterung weiter, und diese klickt, tippt und liest Seiten in Tabs, die Sie freigegeben haben. TabPilot enthält kein KI-Modell, deshalb sehen der Agent und sein Modellanbieter alles, was er liest.' },
          ],
          items: [
            'Pflege: Das Repository wurde am 7. Dezember 2026 angelegt und zuletzt am 22. Dezember 2026 gepusht; Release 0.9.0 erschien am 19. Dezember 2026. Es ist ein sehr junges Projekt, daher gilt keine Warnung vor Veraltung, aber es gibt auch keine lange Erfolgsbilanz.',
            'Anbindung: Agenten nutzen eine gemeinsame SKILL.md und die tabpilot-CLI; das README nennt Claude Code, Codex, Cursor, OpenCode, Antigravity und Gemini CLI sowie Windsurf, Cline, Aider und jedes Skript, das einen Befehl ausführen kann.',
            'Lokales Design: Erweiterung und Daemon sprechen über einen privaten Unix-Socket und Chrome Native Messaging, ohne TCP- oder HTTP-Listener, ohne Cloud-Relay, ohne Telemetrie und ohne Konto.',
            'Kontrollen: Freigaben pro Website, eine Sperrliste, Bestätigung bei riskanten Klicks, Nur-Lese-Modus, ein Notausschalter und ein lokales Prüfprotokoll.',
            'Entwickler: Buildverse, ein kleines Softwarestudio in Pune, Indien; das Projekt steht unter der MIT-Lizenz.',
          ],
          callouts: [
            { type: 'note', text: 'Dieser Test beruht auf README, Sicherheitsrichtlinie, Release-Notes und Website des Projekts, gelesen am 23. Dezember 2026. PromptQuorum hat TabPilot weder installiert noch ausgeführt; Zuverlässigkeit, Geschwindigkeit und die Sicherheitsprüfungen sind daher nicht bewertet. Der Entwickler hat PromptQuorum gebeten, einen Eintrag zu prüfen; der Text wurde aus öffentlichen Quellen geschrieben. Ein Werkzeug, das in Ihrem angemeldeten Browser klicken und tippen kann, kann Aktionen ausführen, die Sie nicht beabsichtigt haben. Dies sind allgemeine Informationen, keine Sicherheitsberatung.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Überblick',
          content: [
            '**TabPilot ist kein KI-Agent, sondern die Browser-Steuerungsschicht, an die sich ein Agent anschließt, den Sie ohnehin nutzen.** Laut README hat es weder ein eigenes Modell noch eigene API-Schlüssel. Ein Coding-Agent ruft einen tabpilot-Befehl wie navigate, click oder read_page auf, und die Erweiterung führt die Aktion in einem Tab in Ihrem normalen Browserprofil aus, nicht in einem separaten Wegwerf-Browser.',
            'Unterstützt werden Chromium-Browser: Chrome, Brave, Edge, Arc, Dia, Comet und Chromium. Laut README braucht es kein separates Browserprofil und keinen Remote-Debugging-Port. Das Projekt stammt von Buildverse, einem Softwarestudio in Pune, Indien, das sich auf seiner Über-uns-Seite als kleines, KI-orientiertes Studio beschreibt; das Repository gehört zum GitHub-Konto von Nikhil Jadhav, dessen Profil Pune als Standort nennt.',
            'Das README beschreibt eine Installation, die jedem Agenten auf dem Rechner dient, wobei mehrere Agenten gleichzeitig arbeiten können. Jede Sitzung erhält eine eigene farbig markierte Tab-Gruppe und sieht nur die Tabs dieser Gruppe.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'So bekommen Sie die Software',
          content: [
            '**TabPilot braucht ein Terminal und den Entwicklermodus von Chrome: Kommandozeilenwerkzeug installieren, Erweiterung entpackt laden und beides verbinden.** Laut README und Website ist es nicht im Chrome Web Store.',
          ],
          columns: ['Weg', 'So bekommen Sie es'],
          rows: [
            { 'Weg': 'Kommandozeilenwerkzeug (macOS, Linux)', 'So bekommen Sie es': 'Homebrew: `brew install jnikhil652/tap/tabpilot`' },
            { 'Weg': 'Eigenständige Binärdateien', 'So bekommen Sie es': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) (Builds für macOS, Linux und Windows mit SHA256SUMS; kein Node.js nötig)' },
            { 'Weg': 'Chrome-Erweiterung', 'So bekommen Sie es': 'tabpilot-extension-0.9.0.zip von [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) laden, entpacken und unter chrome://extensions mit „Entpackte Erweiterung laden“ einbinden' },
            { 'Weg': 'Website', 'So bekommen Sie es': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { 'Weg': 'Quellcode', 'So bekommen Sie es': '[GitHub](https://github.com/jnikhil652/tabpilot) (MIT)' },
            { 'Weg': 'Datenschutzerklärung', 'So bekommen Sie es': '[Datenschutzerklärung von Buildverse](https://buildverse.fun/privacy) (gilt für die Firmenwebsite, YouTube und Instagram, nicht für die Erweiterung)' },
            { 'Weg': 'Aus Quellcode bauen', 'So bekommen Sie es': 'Node.js 22 oder neuer, pnpm 12 und ein Chromium-Browser' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: 'Getestete Version: 0.9.0, laut GitHub Releases am 19. Dezember 2026 veröffentlicht. Letztes Upstream-Update (Push) am 22. Dezember 2026. Die Website des Entwicklers zeigte am 23. Dezember 2026 noch 0.8.3; folgen Sie daher dem GitHub-Release. Laut README ist Native Messaging unter Windows noch nicht automatisch eingerichtet.',
        },
        features: {
          id: 'features',
          title: 'Funktionen',
          content: [
            '**Alles Folgende sind Angaben des Projekts aus README oder Dokumentation; PromptQuorum hat nichts davon getestet.**',
          ],
          items: [
            '**Skill und CLI zuerst.** Agenten lesen eine gemeinsame Skill-Datei und rufen tabpilot-Befehle auf; die Website zählt 31 Werkzeuge für Tabs, Navigation, Klicken, Tippen, Seiten lesen, Screenshots, Datei-Upload, Konsolen- und Netzwerkansicht sowie GIF-Aufnahmen.',
            '**Kompaktes Seitenlesen.** Seiten kommen als Barrierefreiheitsbaum mit Referenz-IDs zurück, und eine unscharfe Suche läuft lokal ohne Modell; von der Seite stammender Text wird als nicht vertrauenswürdig markiert.',
            '**Mehrere Agenten gleichzeitig.** Jede Sitzung hat eine eigene Tab-Gruppe, Sperren koordinieren gleichzeitige Aktionen, und benannte Browserprofile wie work oder personal lassen sich gezielt ansprechen.',
            '**Gespeicherte Abläufe.** Eine erledigte Aufgabe kann zu einem benannten Ablauf werden, der mit neuen Eingaben erneut läuft; getippte Werte werden nie gespeichert. Ablaufpakete für GitHub, Vercel und die Google Play Console sind enthalten, und ein Ablauf lässt sich als Playwright-Test exportieren.',
            '**Übergabe.** Ein Agent kann Ihnen den Tab für einen Login-Code oder ein CAPTCHA überlassen und weitermachen, wenn Sie auf „Fertig“ klicken.',
            '**Wiedergabe und Fehlerberichte.** Eine Sitzung lässt sich als lokale Seite wiedergeben, und ein Fehlerbericht bündelt Schritte, Konsolenfehler, fehlgeschlagene Anfragen und einen Screenshot, wobei Geheimnisse im Text entfernt sind.',
            '**Optionales MCP.** Ein stdio-MCP-Server steht bereit, wenn Sie ihn registrieren, mit denselben Werkzeugnamen.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Datenschutz und Datenfluss',
          content: [
            '**Laut README und Sicherheitsrichtlinie hat TabPilot kein Konto, kein Cloud-Relay und keine Telemetrie, und nichts lauscht im Netzwerk: Der Daemon nutzt einen Unix-Socket in Ihrem Home-Ordner (Modus 0600) und Chrome Native Messaging, beschränkt auf die ID dieser Erweiterung.** Das Prüfprotokoll ist eine lokale JSONL-Datei. Was Sie von einer Seite lesen, bleibt aber nicht in TabPilot: Seitentext und Screenshots gehen an den Agenten zurück, der sie angefordert hat, und dieser schickt sie an seinen eigenen Modellanbieter.',
            'Der Datenfluss hängt also vom Agenten ab. Bei einem Cloud-Agenten wie Claude Code, Codex, Cursor oder Gemini CLI erreichen Seiteninhalte diesen Anbieter unter dessen Bedingungen; bei einem Agenten mit lokalem Modell können sie auf Ihrem Rechner bleiben. Die TabPilot-Dokumentation nennt keine Einrichtung für lokale Modelle, daher kann PromptQuorum nicht sagen, mit welchen Agenten es ausprobiert wurde. Die Datenschutzerklärung von Buildverse, datiert auf den 20. Oktober 2026, betrifft die Firmenwebsite, YouTube und Instagram und erwähnt TabPilot nicht.',
            'Die Sicherheitsrichtlinie sagt, was die Erweiterung kann: Sie hält die Berechtigungen für Debugger, Native Messaging und alle Websites und kann daher angemeldete Sitzungen sehen. Laut Richtlinie liest TabPilot keine Passwortfeld-Werte, füllt keine Karten automatisch aus und liest keine Cookies über seine API; zugleich räumt sie ein, dass der Schutz beim Werkzeug eval_js nur eine Zeichenketten-Prüfung nach bestem Bemühen und keine Sandbox ist und dass eine feindliche Seite den Agenten weiterhin über Text auf dem Bildschirm lenken kann. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht.',
          ],
          callouts: [
            { type: 'note', text: 'Das sind Aussagen des Projekts, keine Prüfergebnisse. Nutzen Sie für Arbeits- oder Kundenkonten ein separates Browserprofil, lassen Sie die Freigaben pro Website eingeschaltet und meiden Sie den YOLO-Modus. Das Automatisieren einer Website kann gegen deren Nutzungsbedingungen verstoßen; lesen Sie sie, bevor Sie einen Agenten darauf ansetzen. Dies sind allgemeine Informationen, keine Sicherheits- oder Rechtsberatung.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Preise und Lizenz',
          content: [
            '**TabPilot ist kostenlos und steht unter der MIT-Lizenz; Kosten entstehen nur durch den Coding-Agenten, den Sie anbinden.** Das README nennt kein Konto, keine API-Schlüssel und keinen Bezahltarif, und die Website beschreibt es als kostenlos und quelloffen.',
            'Buildverse verkauft außerdem Dienstleistungen wie individuelle Software und einen KI-Kurs; diese sind von der Erweiterung getrennt, und in den Quellen tauchte kein bezahlter TabPilot-Tarif auf. Im Buildverse-Menü ist eine Seite für den Unternehmenseinsatz verlinkt, die PromptQuorum nicht geprüft hat.',
          ],
          columns: ['Posten', 'Kosten', 'Hinweise'],
          rows: [
            { 'Posten': 'Erweiterung und CLI', 'Kosten': 'Kostenlos', 'Hinweise': 'MIT, kein Konto' },
            { 'Posten': 'Coding-Agent und Modell', 'Kosten': 'Ihr eigener Tarif', 'Hinweise': 'Abrechnung durch den Anbieter des Agenten' },
          ],
          note: 'Die Kosten hängen vom angebundenen Agenten ab. PromptQuorum hat den Token-Verbrauch nicht gemessen; laut Entwickler zeigt das Werkzeug eine Token-Schätzung pro Sitzung und Werkzeug.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen geeignet',
          items: [
            'Entwickler, die schon mit einem Coding-Agenten arbeiten und ihn Web-Apps in ihrem echten, angemeldeten Chrome testen oder bedienen lassen möchten.',
            'Menschen, die lieber eine CLI und eine Skill-Datei nutzen, als für jeden Agenten die MCP-Konfiguration zu bearbeiten.',
            'Leser, die sichtbare Kontrollen wollen: Website-Freigaben, Nur-Lese-Modus, einen Notausschalter und ein lokales Prüfprotokoll.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Grenzen und was wir nicht überprüfen konnten',
          content: [
            '**TabPilot passt schlecht, wenn Sie einen fertigen Agenten ohne Coding-Werkzeug wollen oder wenn Seiteninhalte nie bei einem Modell eines Dritten ankommen dürfen.** Mehrere Punkte bleiben ungeprüft.',
          ],
          items: [
            'Nicht geeignet: wer eine Erweiterung per Klick installieren möchte; sie wird entpackt geladen, und Chrome zeigt einen Debugging-Hinweis, solange ein Agent verbunden ist.',
            'Nicht geeignet: Firefox und Safari; das README behandelt nur Chromium-Browser.',
            'Ungeprüft: Zuverlässigkeit und Geschwindigkeit; die Quellen nennen keine Benchmarks, und der Entwickler schreibt in den Release-Notes zu 0.9.0, seine Sicherheitsprüfungen bestünden 8 von 8; PromptQuorum hat sie nicht erneut ausgeführt.',
            'Ungeprüft: der Einsatz mit einem lokalen Modell; keine Quelle nennt eine Einrichtung dafür, das hängt von Ihrem Agenten ab.',
            'Ungeprüft: Windows; eine Binärdatei wird veröffentlicht, aber laut README ist Native Messaging dort noch nicht automatisch eingerichtet.',
            'Ungeprüft: die Erfolgsbilanz; das Repository ist erst wenige Tage alt, GitHub Actions laufen nur, wenn sie von Hand gestartet werden, und eine unabhängige Sicherheitsprüfung wurde nicht gesehen.',
            'Ungeprüft: eine auf TabPilot bezogene Datenschutzerklärung; die von Buildverse erwähnt es nicht.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativen',
          content: [
            '**TabPilot hat kein eigenes Modell; die Alternativen im selben Verzeichnissegment sind Browser-Agenten, die ihr eigenes Modell oder eine Bibliothek mitbringen.** PromptQuorum hat sie nicht praktisch verglichen.',
          ],
          columns: ['Tool', 'In den Quellen genannt'],
          rows: [
            { 'Tool': 'TabPilot', 'In den Quellen genannt': 'Chrome-Erweiterung und CLI für Ihren eigenen Coding-Agenten; MIT; kein eingebautes Modell' },
            { 'Tool': '[Nanobrowser](/de/power-local-llm/nanobrowser-review)', 'In den Quellen genannt': 'Chrome- und Edge-Erweiterung mit eingebautem Agenten; Apache-2.0; Cloud- oder lokale Modelle' },
            { 'Tool': '[Browser Use](/de/power-local-llm/browser-use-review)', 'In den Quellen genannt': 'Python-Bibliothek und CLI zum Skripten eines Browser-Agenten; MIT; optionale kostenpflichtige Cloud' },
            { 'Tool': '[WebBrain](/de/power-local-llm/webbrain-review)', 'In den Quellen genannt': 'Quelloffener Browser-Agent für Chrome, Firefox und Edge, der lokale Modellserver nutzen kann' },
            { 'Tool': '[Local Operator](/de/power-local-llm/local-operator-review)', 'In den Quellen genannt': 'Desktop-Agent-App, die Code auf Ihrem Rechner schreibt und ausführt' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'Wie unterscheidet sich TabPilot von Playwright MCP oder Chrome Remote Debugging?',
              a: 'Laut Entwickler nutzt es Chrome Native Messaging und einen lokalen Socket statt eines Debugging-Ports und arbeitet in Ihrem bestehenden angemeldeten Profil, während Playwright MCP normalerweise ein isoliertes Profil verwendet. Dieser Vergleich stammt von der Website des Entwicklers; PromptQuorum hat ihn nicht getestet.',
            },
            {
              q: 'Muss ich MCP-Einstellungen bearbeiten?',
              a: 'Nein. Laut README sind Skill und CLI der Hauptweg und MCP ist optional; es wird nur durch den Installationsbefehl mit dem MCP-Schalter hinzugefügt.',
            },
            {
              q: 'Was passiert, wenn ein Agent zum ersten Mal eine neue Website öffnet?',
              a: 'Laut README wartet er bis zu 120 Sekunden darauf, dass Sie „Einmal erlauben“, „Für diesen Agenten erlauben“, „Immer“ oder „Blockieren“ wählen, und bricht sicherheitshalber ab, wenn Sie nicht antworten. Sie erhalten eine Systembenachrichtigung mit Schaltflächen zum Erlauben und Ablehnen.',
            },
            {
              q: 'Lässt sich ein Agent schnell stoppen?',
              a: 'Ja: Cmd+Shift+. oder die Schaltfläche in der Seitenleiste trennt laut README jeden Debugger, weist wartende Aufrufe ab und pausiert Sitzungen, bis Sie fortfahren.',
            },
            {
              q: 'Funktioniert es mit mehreren Browserprofilen?',
              a: 'Ja. Jedes Profil erhält eine stabile ID und einen optionalen Alias wie work, und ein Agent kann eine Sitzung an ein Profil binden; eine gebundene Sitzung schlägt fehl, statt zu wechseln, wenn dieses Profil die Verbindung verliert.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: [
            '**TabPilot ist einen Blick wert, wenn Sie bereits einen Coding-Agenten nutzen und ihn mit sichtbaren Freigaben Ihr echtes Chrome bedienen lassen möchten, und wenn Sie akzeptieren, dass hier nichts getestet wurde.**',
            'Es steht unter der MIT-Lizenz, ist kostenlos und wird aktiv entwickelt (letzter Push am 22. Dezember 2026, Release 0.9.0 am 19. Dezember 2026), mit einer Sicherheitsrichtlinie, die ihre eigenen Grenzen nennt. Die Abstriche: Die Einrichtung braucht ein Terminal und den Entwicklermodus, das Projekt ist erst wenige Wochen alt, Seiteninhalte gehen an das Modell Ihres Agenten, und die Zuverlässigkeit beruht auf keinen Daten, die wir prüfen konnten. PromptQuorum hat es nicht getestet; beginnen Sie mit einem separaten Browserprofil und risikoarmen Websites.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[TabPilot-Website](https://buildverse.fun/tabpilot) — Produktbeschreibung, Schnellstart und Vergleichstabelle, geprüft am 23. Dezember 2026.',
            '[GitHub-Repository und README](https://github.com/jnikhil652/tabpilot) — Architektur, Installationsschritte, Werkzeuge, Sicherheit und Lizenz, geprüft am 23. Dezember 2026.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — Bedrohungsmodell, Gegenmaßnahmen und genannte Grenzen, geprüft am 23. Dezember 2026.',
            '[Leitfaden zu Vertrauen und Kontrolle](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — Nur-Lese-Modus, Website-Regeln und Übergabe, geprüft am 23. Dezember 2026.',
            '[Release 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — neuestes Release, veröffentlicht am 19. Dezember 2026.',
            '[Buildverse – Über uns](https://buildverse.fun/about) — das Studio hinter TabPilot, geprüft am 23. Dezember 2026.',
            '[GitHub-Profil des Repository-Inhabers](https://github.com/jnikhil652) — Name und Standort, geprüft am 23. Dezember 2026.',
            '[Datenschutzerklärung von Buildverse](https://buildverse.fun/privacy) — datiert auf den 20. Oktober 2026; Standort des Studios und Geltungsbereich, geprüft am 23. Dezember 2026.',
            '[Nutzungsbedingungen von Buildverse](https://buildverse.fun/terms) — anwendbares Recht und Gerichtsstand, geprüft am 23. Dezember 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — eine quelloffene Browser-Agent-Erweiterung mit eigenem Agenten.',
            '[Browser Use im Test](/de/power-local-llm/browser-use-review) — eine quelloffene Python-Bibliothek und CLI für Browser-Agenten.',
            '[WebBrain im Test](/de/power-local-llm/webbrain-review) — ein Browser-Agent, der lokale Modellserver nutzen kann.',
            '[Local Operator im Test](/de/power-local-llm/local-operator-review) — eine Desktop-Agent-App, die Code auf Ihrem Rechner ausführt.',
            '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
          ],
        },
      },
    },
    es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-es.webp',
      title: 'Análisis de TabPilot: control de navegador gratuito y de código abierto para tu agente de programación',
      seoTitle: 'Análisis de TabPilot: control gratuito de Chrome',
      intro:
        'TabPilot es una extensión de Chrome gratuita y de código abierto, con un pequeño daemon local y una herramienta de línea de comandos, que permite que el agente de programación que ya usas, como Claude Code, Codex, Cursor u OpenCode, controle tu propio navegador Chromium con la sesión iniciada. No tiene un modelo de IA propio: el agente piensa y TabPilot aporta las manos en el navegador. Este análisis se basa en el README, la política de seguridad, las notas de versión y el sitio web del proyecto, consultados el 23 de diciembre de 2026; PromptQuorum no ha probado la extensión.',
      metaDescription:
        'TabPilot es una extensión de Chrome y CLI gratuita (MIT) para que tu agente de programación use tu navegador sin puerto de red abierto. Sin probar.',
      twitterDescription:
        'Análisis de TabPilot: extensión de Chrome gratuita y de código abierto con CLI local para que Claude Code, Codex o Cursor usen tu navegador. Funciones y lo que no pudimos verificar.',
      audience:
        'Desarrolladores que ya usan un agente de programación y quieren que trabaje en su Chrome real, y lectores que comparan agentes de navegador y herramientas de navegador tipo MCP',
      readTime: '6 min de lectura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'análisis de TabPilot',
        'extensión de Chrome TabPilot',
        'TabPilot Claude Code',
        'TabPilot vs Playwright MCP',
        'privacidad de TabPilot',
        'alternativas a TabPilot',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot (versión 0.9.0, publicada el 19 de diciembre de 2026) es una extensión de Chrome gratuita con licencia MIT, un daemon local y una CLI que permite que un agente de programación que ya usas controle tu navegador Chromium con la sesión iniciada.** En nuestro directorio figura como híbrida: la conexión con el navegador, las aprobaciones y el registro de auditoría se quedan en tu equipo, mientras que el contenido de las páginas va al agente y al modelo que conectes. Todo lo que se dice aquí procede de la documentación del desarrollador; PromptQuorum no la ha probado.',
      quickAnswerTop: {
        es: {
          question: '¿TabPilot es local y necesita una clave de API?',
          answer:
            'TabPilot en sí no necesita clave de API, cuenta ni servicio en la nube, pero el agente que conectes sí, y ese agente decide adónde va el contenido de las páginas. Que pueda usar un modelo local depende del agente; la documentación de TabPilot no menciona ninguna configuración para modelos locales.',
          bullets: [
            'La instalación son tres pasos: Homebrew o un binario independiente, la extensión cargada sin empaquetar en Chrome y un comando de conexión.',
            'El enlace principal es un archivo de skill compartido más el comando tabpilot; MCP es opcional y está desactivado por defecto.',
            'La primera acción en cada sitio nuevo espera tu aprobación, y los sitios de banca, pagos y gestores de contraseñas están bloqueados por defecto.',
            'La extensión no figura en Chrome Web Store; Chrome muestra su propio aviso de depuración mientras hay un agente conectado.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Puntos clave', anchor: 'tldr' },
        { label: 'Visión general', anchor: 'overview' },
        { label: 'Cómo conseguirlo', anchor: 'get-it' },
        { label: 'Funciones', anchor: 'features' },
        { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
        { label: 'Precios y licencia', anchor: 'pricing' },
        { label: 'Para quién es', anchor: 'who-should-use' },
        { label: 'Límites y lo que no pudimos verificar', anchor: 'who-should-not-use' },
        { label: 'Alternativas', anchor: 'alternatives' },
        { label: 'Preguntas frecuentes', anchor: 'faq' },
        { label: 'Veredicto', anchor: 'verdict' },
        { label: 'Fuentes', anchor: 'sources' },
        { label: 'Lecturas relacionadas', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Puntos clave',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot es una extensión de Chrome gratuita y de código abierto, con CLI local, que da al agente de programación que ya usas un control acotado de tu propio navegador Chromium con la sesión iniciada.' },
            { type: 'plain-terms', text: 'Tu agente ejecuta un comando tabpilot, un pequeño programa local lo pasa a la extensión y esta hace clic, escribe y lee páginas en las pestañas que has aprobado. TabPilot no contiene ningún modelo de IA, así que el agente y su proveedor de modelo ven todo lo que lee.' },
          ],
          items: [
            'Mantenimiento: el repositorio se creó el 7 de diciembre de 2026 y su último push fue el 22 de diciembre de 2026, con la versión 0.9.0 del 19 de diciembre de 2026. Es un proyecto muy joven, por lo que no se aplica ningún aviso de abandono, pero tampoco tiene un historial largo.',
            'Conexión: los agentes usan un SKILL.md compartido y la CLI tabpilot; el README cita Claude Code, Codex, Cursor, OpenCode, Antigravity y Gemini CLI, además de Windsurf, Cline, Aider y cualquier script que pueda ejecutar un comando.',
            'Diseño local: la extensión y el daemon se comunican por un socket Unix privado y Chrome native messaging, sin listener TCP ni HTTP, sin relé en la nube, sin telemetría y sin cuenta.',
            'Controles: aprobaciones por sitio, una lista de bloqueo, confirmación en clics de riesgo, modo de solo lectura, un interruptor de emergencia y un registro de auditoría local.',
            'Desarrollador: Buildverse, un pequeño estudio de software de Pune, India; el proyecto se publica con licencia MIT.',
          ],
          callouts: [
            { type: 'note', text: 'Este análisis se basa en el README, la política de seguridad, las notas de versión y el sitio web del proyecto, consultados el 23 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado TabPilot, así que no se evalúan la fiabilidad, la velocidad ni las comprobaciones de seguridad. El desarrollador pidió a PromptQuorum que considerara una ficha; el texto se escribió a partir de fuentes públicas. Una herramienta que puede hacer clic y escribir en tu navegador con la sesión iniciada puede realizar acciones que no pretendías. Es información general, no asesoramiento de seguridad.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Visión general',
          content: [
            '**TabPilot no es un agente de IA, sino la capa de control del navegador a la que se conecta un agente que ya ejecutas.** Según el README, no tiene modelo ni claves de API propias. Un agente de programación llama a un comando tabpilot como navigate, click o read_page, y la extensión realiza la acción en una pestaña de tu perfil normal del navegador, no en un navegador desechable aparte.',
            'Admite navegadores Chromium: Chrome, Brave, Edge, Arc, Dia, Comet y Chromium. El README dice que no necesita un perfil de navegador aparte ni un puerto de depuración remota. El proyecto es de Buildverse, un estudio de software de Pune, India, que en su página «About» se describe como un estudio pequeño y centrado en la IA; el repositorio pertenece a la cuenta de GitHub de Nikhil Jadhav, cuyo perfil indica Pune como ubicación.',
            'El README describe una única instalación que sirve a todos los agentes del equipo, con varios agentes trabajando a la vez. Cada sesión recibe su propio grupo de pestañas de color y solo ve las pestañas de ese grupo.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**TabPilot necesita un terminal y el modo desarrollador de Chrome: instala la herramienta de línea de comandos, carga la extensión sin empaquetar y conecta ambas.** Según el README y el sitio web, no está en Chrome Web Store.',
          ],
          columns: ['Vía', 'Cómo conseguirlo'],
          rows: [
            { 'Vía': 'Herramienta de línea de comandos (macOS, Linux)', 'Cómo conseguirlo': 'Homebrew: `brew install jnikhil652/tap/tabpilot`' },
            { 'Vía': 'Binarios independientes', 'Cómo conseguirlo': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) (compilaciones para macOS, Linux y Windows con SHA256SUMS; no hace falta Node.js)' },
            { 'Vía': 'Extensión de Chrome', 'Cómo conseguirlo': 'Descarga tabpilot-extension-0.9.0.zip de [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest), descomprímelo y usa «Cargar descomprimida» en chrome://extensions' },
            { 'Vía': 'Sitio web', 'Cómo conseguirlo': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { 'Vía': 'Código fuente', 'Cómo conseguirlo': '[GitHub](https://github.com/jnikhil652/tabpilot) (MIT)' },
            { 'Vía': 'Política de privacidad', 'Cómo conseguirlo': '[Política de privacidad de Buildverse](https://buildverse.fun/privacy) (cubre el sitio web de la empresa, YouTube e Instagram, no la extensión)' },
            { 'Vía': 'Compilar desde el código', 'Cómo conseguirlo': 'Node.js 22 o posterior, pnpm 12 y un navegador Chromium' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: 'Versión analizada: 0.9.0, publicada el 19 de diciembre de 2026 según GitHub Releases. Última actualización upstream (push) el 22 de diciembre de 2026. El sitio web del desarrollador seguía mostrando la 0.8.3 el 23 de diciembre de 2026, así que sigue la versión de GitHub. El README indica que native messaging aún no se configura automáticamente en Windows.',
        },
        features: {
          id: 'features',
          title: 'Funciones',
          content: [
            '**Todo lo que sigue son afirmaciones del proyecto tomadas del README o de la documentación; PromptQuorum no probó nada de ello.**',
          ],
          items: [
            '**Skill y CLI primero.** Los agentes leen un archivo de skill compartido y llaman a comandos tabpilot; el sitio web cuenta 31 herramientas para pestañas, navegación, clics, escritura, lectura de páginas, capturas de pantalla, subida de archivos, inspección de consola y red, y grabación de GIF.',
            '**Lectura compacta de páginas.** Las páginas se devuelven como un árbol de accesibilidad con ID de referencia, y una búsqueda aproximada se ejecuta en local sin modelo; el texto escrito por la página se marca como no fiable.',
            '**Varios agentes a la vez.** Cada sesión tiene su propio grupo de pestañas, los bloqueos coordinan las acciones simultáneas y se pueden elegir perfiles de navegador con nombre, como work o personal.',
            '**Flujos guardados.** Una tarea terminada puede convertirse en un flujo con nombre que se vuelve a ejecutar con nuevas entradas; los valores escritos nunca se guardan. Se incluyen paquetes de flujos para GitHub, Vercel y Google Play Console, y un flujo puede exportarse como prueba de Playwright.',
            '**Traspaso.** Un agente puede cederte la pestaña para un código de inicio de sesión o un CAPTCHA y seguir cuando pulsas «Hecho».',
            '**Repetición e informes de errores.** Una sesión puede reproducirse como página local, y un informe de error reúne pasos, errores de consola, peticiones fallidas y una captura con los secretos eliminados del texto.',
            '**MCP opcional.** Hay un servidor MCP por stdio si lo registras, con los mismos nombres de herramientas.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacidad y flujo de datos',
          content: [
            '**Según su README y su política de seguridad, TabPilot no tiene cuenta, relé en la nube ni telemetría, y nada escucha en la red: el daemon usa un socket Unix en tu carpeta personal (modo 0600) y Chrome native messaging, limitado al ID de esta extensión.** El registro de auditoría es un archivo JSONL local. Pero lo que lees de una página no se queda dentro de TabPilot: el texto y las capturas vuelven al agente que los pidió, y ese agente los envía a su propio proveedor de modelo.',
            'Así que el flujo de datos depende del agente. Con un agente basado en la nube como Claude Code, Codex, Cursor o Gemini CLI, el contenido de las páginas llega a ese proveedor bajo sus condiciones; con un agente configurado para un modelo local, puede quedarse en tu equipo. La documentación de TabPilot no menciona ninguna configuración para modelos locales, por lo que PromptQuorum no puede decir con qué agentes se probó. La política de privacidad de Buildverse, fechada el 20 de octubre de 2026, cubre el sitio web de la empresa, YouTube e Instagram y no menciona TabPilot.',
            'La política de seguridad explica lo que puede hacer la extensión: tiene los permisos de depurador, native messaging y todos los sitios, por lo que puede ver sesiones iniciadas. Dice que TabPilot no lee los valores de campos de contraseña, no autocompleta tarjetas ni lee cookies a través de su API, pero también admite que su protección en la herramienta eval_js es una comprobación de cadenas de mejor esfuerzo, no un sandbox, y que una página hostil aún puede intentar dirigir al agente con texto en pantalla. PromptQuorum no ha auditado el código ni inspeccionado el tráfico de red.',
          ],
          callouts: [
            { type: 'note', text: 'Son afirmaciones del propio proyecto, no resultados de una auditoría. Para cuentas de trabajo o de clientes, usa un perfil de navegador aparte, mantén activadas las aprobaciones por sitio y evita el modo YOLO. Automatizar un sitio web puede infringir sus condiciones de uso, así que revísalas antes de poner un agente a trabajar en él. Es información general, no asesoramiento legal ni de seguridad.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Precios y licencia',
          content: [
            '**TabPilot es gratuito y se publica con licencia MIT; el único coste es lo que cobre el agente de programación que conectes.** El README no menciona cuenta, claves de API ni plan de pago, y el sitio web lo describe como gratuito y de código abierto.',
            'Buildverse también vende servicios como software a medida y un curso de IA; son independientes de la extensión, y en las fuentes no apareció ningún plan de pago de TabPilot. En el menú de Buildverse hay un enlace a una página para uso empresarial que PromptQuorum no revisó.',
          ],
          columns: ['Elemento', 'Coste', 'Notas'],
          rows: [
            { 'Elemento': 'Extensión y CLI', 'Coste': 'Gratis', 'Notas': 'MIT, sin cuenta' },
            { 'Elemento': 'Agente de programación y modelo', 'Coste': 'Tu propio plan', 'Notas': 'Lo factura el proveedor del agente' },
          ],
          note: 'Los costes dependen del agente que conectes. PromptQuorum no midió el uso de tokens; según el desarrollador, la herramienta informa una estimación de tokens por sesión y herramienta.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            'Desarrolladores que ya trabajan con un agente de programación y quieren que pruebe o maneje aplicaciones web en su Chrome real con la sesión iniciada.',
            'Personas que prefieren una CLI y un archivo de skill a editar la configuración de MCP de cada agente.',
            'Lectores que quieren controles visibles: aprobaciones por sitio, modo de solo lectura, un interruptor de emergencia y un registro de auditoría local.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Límites y lo que no pudimos verificar',
          content: [
            '**TabPilot no encaja si quieres un agente listo para usar sin herramienta de programación, o si el contenido de las páginas no debe llegar nunca a un modelo de terceros.** Quedan varios puntos sin verificar.',
          ],
          items: [
            'No encaja: quien quiera una extensión que se instale con un clic; se carga sin empaquetar y Chrome muestra un aviso de depuración mientras hay un agente conectado.',
            'No encaja: Firefox y Safari; el README solo cubre navegadores Chromium.',
            'Sin verificar: fiabilidad y velocidad; las fuentes no dan benchmarks, y el desarrollador dice en las notas de la versión 0.9.0 que sus comprobaciones de seguridad pasan 8 de 8; PromptQuorum no las ha repetido.',
            'Sin verificar: el uso con un modelo local; ninguna fuente menciona una configuración, así que depende de tu agente.',
            'Sin verificar: Windows; se publica un binario, pero el README dice que native messaging aún no se configura automáticamente allí.',
            'Sin verificar: el historial; el repositorio tiene solo unos días, GitHub Actions solo se ejecuta si se lanza a mano y no se vio ninguna revisión de seguridad independiente.',
            'Sin verificar: una política de privacidad específica de TabPilot; la de Buildverse no lo menciona.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativas',
          content: [
            '**TabPilot no tiene modelo propio; las alternativas del mismo segmento del directorio son agentes de navegador que traen su propio modelo o biblioteca.** PromptQuorum no las ha comparado en la práctica.',
          ],
          columns: ['Herramienta', 'Mencionado en las fuentes'],
          rows: [
            { 'Herramienta': 'TabPilot', 'Mencionado en las fuentes': 'Extensión de Chrome y CLI para tu propio agente de programación; MIT; sin modelo integrado' },
            { 'Herramienta': '[Nanobrowser](/es/power-local-llm/nanobrowser-review)', 'Mencionado en las fuentes': 'Extensión de Chrome y Edge con agente integrado; Apache-2.0; modelos en la nube o locales' },
            { 'Herramienta': '[Browser Use](/es/power-local-llm/browser-use-review)', 'Mencionado en las fuentes': 'Biblioteca de Python y CLI para programar un agente de navegador; MIT; nube de pago opcional' },
            { 'Herramienta': '[WebBrain](/es/power-local-llm/webbrain-review)', 'Mencionado en las fuentes': 'Agente de navegador de código abierto para Chrome, Firefox y Edge que puede usar servidores de modelos locales' },
            { 'Herramienta': '[Local Operator](/es/power-local-llm/local-operator-review)', 'Mencionado en las fuentes': 'App de agente de escritorio que escribe y ejecuta código en tu equipo' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿En qué se diferencia TabPilot de Playwright MCP o de la depuración remota de Chrome?',
              a: 'Según el desarrollador, usa Chrome native messaging y un socket local en lugar de un puerto de depuración, y trabaja en tu perfil actual con la sesión iniciada, mientras que Playwright MCP suele usar un perfil aislado. Esa comparación procede del sitio web del desarrollador; PromptQuorum no la probó.',
            },
            {
              q: '¿Tengo que editar la configuración de MCP?',
              a: 'No. El README dice que la skill y la CLI son la vía principal y que MCP es opcional; solo se añade ejecutando el comando de instalación con la opción de MCP.',
            },
            {
              q: '¿Qué pasa la primera vez que un agente abre un sitio nuevo?',
              a: 'Según el README, espera hasta 120 segundos a que elijas «Permitir una vez», «Permitir para este agente», «Siempre» o «Bloquear», y falla de forma segura si no respondes. Recibes una notificación del sistema con botones de permitir y denegar.',
            },
            {
              q: '¿Se puede detener un agente rápidamente?',
              a: 'Sí: Cmd+Shift+. o el botón del panel lateral desconecta todos los depuradores, rechaza las llamadas en cola y pausa las sesiones hasta que las reanudes, según el README.',
            },
            {
              q: '¿Funciona con varios perfiles de navegador?',
              a: 'Sí. Cada perfil recibe un ID estable y un alias opcional como work, y un agente puede fijar una sesión a un perfil; una sesión fijada falla en lugar de cambiar si ese perfil se desconecta.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: [
            '**TabPilot merece una mirada si ya usas un agente de programación y quieres que maneje tu Chrome real con aprobaciones visibles, y aceptas que aquí no se probó nada.**',
            'Tiene licencia MIT, es gratuito y está en desarrollo activo (último push el 22 de diciembre de 2026, versión 0.9.0 el 19 de diciembre de 2026), con una política de seguridad que declara sus propios límites. Las contrapartidas: la configuración requiere un terminal y el modo desarrollador, el proyecto tiene solo unas semanas, el contenido de las páginas va al modelo que use tu agente y la fiabilidad no se apoya en datos que pudiéramos comprobar. PromptQuorum no lo ha probado; empieza con un perfil de navegador aparte y sitios de bajo riesgo.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio web de TabPilot](https://buildverse.fun/tabpilot) — descripción del producto, guía de inicio y tabla comparativa, consultado el 23 de diciembre de 2026.',
            '[Repositorio de GitHub y README](https://github.com/jnikhil652/tabpilot) — arquitectura, pasos de instalación, herramientas, seguridad y licencia, consultado el 23 de diciembre de 2026.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — modelo de amenazas, mitigaciones y límites declarados, consultado el 23 de diciembre de 2026.',
            '[Guía de confianza y control](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — modo de solo lectura, reglas de sitio y traspaso, consultado el 23 de diciembre de 2026.',
            '[Versión 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — última versión, publicada el 19 de diciembre de 2026.',
            '[Página About de Buildverse](https://buildverse.fun/about) — el estudio detrás de TabPilot, consultado el 23 de diciembre de 2026.',
            '[Perfil de GitHub del titular del repositorio](https://github.com/jnikhil652) — nombre y ubicación, consultado el 23 de diciembre de 2026.',
            '[Política de privacidad de Buildverse](https://buildverse.fun/privacy) — fechada el 20 de octubre de 2026; ubicación del estudio y ámbito, consultado el 23 de diciembre de 2026.',
            '[Términos de Buildverse](https://buildverse.fun/terms) — ley aplicable y tribunales, consultado el 23 de diciembre de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Análisis de Nanobrowser](/es/power-local-llm/nanobrowser-review) — una extensión de agente de navegador de código abierto con agente propio.',
            '[Análisis de Browser Use](/es/power-local-llm/browser-use-review) — una biblioteca de Python y CLI de código abierto para agentes de navegador.',
            '[Análisis de WebBrain](/es/power-local-llm/webbrain-review) — un agente de navegador que puede usar servidores de modelos locales.',
            '[Análisis de Local Operator](/es/power-local-llm/local-operator-review) — una app de agente de escritorio que ejecuta código en tu equipo.',
            '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA locales.',
          ],
        },
      },
    },
    fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-fr.webp',
      title: 'Test de TabPilot : contrôle du navigateur gratuit et open source pour votre agent de code',
      seoTitle: 'Test de TabPilot : contrôle gratuit de Chrome pour agents',
      intro:
        'TabPilot est une extension Chrome gratuite et open source, avec un petit démon local et un outil en ligne de commande, qui permet à l’agent de code que vous utilisez déjà, comme Claude Code, Codex, Cursor ou OpenCode, de piloter votre propre navigateur Chromium connecté. Il n’a pas de modèle d’IA propre : l’agent réfléchit, TabPilot fournit les mains dans le navigateur. Ce test s’appuie sur le README, la politique de sécurité, les notes de version et le site du projet, consultés le 23 décembre 2026 ; PromptQuorum n’a pas testé l’extension.',
      metaDescription:
        'TabPilot : extension Chrome et CLI gratuites (MIT) pour que votre agent de code pilote votre navigateur sans port réseau ouvert. Non testé ici.',
      twitterDescription:
        'Test de TabPilot : extension Chrome gratuite et open source avec CLI locale pour que Claude Code, Codex ou Cursor utilisent votre navigateur. Fonctions et ce que nous n’avons pas pu vérifier.',
      audience:
        'Les développeurs qui utilisent déjà un agent de code et veulent le faire travailler dans leur vrai Chrome, et les lecteurs qui comparent des agents de navigateur et des outils de navigateur de type MCP',
      readTime: '6 min de lecture',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'test TabPilot',
        'extension Chrome TabPilot',
        'TabPilot Claude Code',
        'TabPilot vs Playwright MCP',
        'confidentialité TabPilot',
        'alternatives à TabPilot',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot (version 0.9.0, publiée le 19 décembre 2026) est une extension Chrome gratuite sous licence MIT, avec un démon local et une CLI, qui permet à un agent de code que vous utilisez déjà de piloter votre navigateur Chromium connecté.** Il est classé hybride dans notre annuaire : la liaison avec le navigateur, les autorisations et le journal d’audit restent sur votre ordinateur, tandis que le contenu des pages va à l’agent et au modèle que vous connectez. Tout ce qui est dit ici provient de la documentation du développeur ; PromptQuorum ne l’a pas testé.',
      quickAnswerTop: {
        fr: {
          question: 'TabPilot est-il local, et faut-il une clé d’API ?',
          answer:
            'TabPilot lui-même n’exige ni clé d’API, ni compte, ni service cloud, mais l’agent que vous connectez en a besoin, et c’est cet agent qui décide où va le contenu des pages. Qu’il puisse tourner avec un modèle local dépend de l’agent ; la documentation de TabPilot ne décrit aucune configuration pour un modèle local.',
          bullets: [
            'L’installation se fait en trois étapes : Homebrew ou un binaire autonome, l’extension chargée non empaquetée dans Chrome, puis une commande de connexion.',
            'La liaison principale est un fichier de skill partagé plus la commande tabpilot ; MCP est facultatif et désactivé par défaut.',
            'La première action sur chaque nouveau site attend votre autorisation, et les sites bancaires, de paiement et de gestionnaires de mots de passe sont bloqués par défaut.',
            'L’extension n’est pas listée sur le Chrome Web Store ; Chrome affiche sa propre bannière de débogage tant qu’un agent est connecté.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Points clés', anchor: 'tldr' },
        { label: 'Aperçu', anchor: 'overview' },
        { label: 'Comment l’obtenir', anchor: 'get-it' },
        { label: 'Fonctionnalités', anchor: 'features' },
        { label: 'Confidentialité et flux de données', anchor: 'privacy' },
        { label: 'Tarifs et licence', anchor: 'pricing' },
        { label: 'Pour qui', anchor: 'who-should-use' },
        { label: 'Limites et ce que nous n’avons pas pu vérifier', anchor: 'who-should-not-use' },
        { label: 'Alternatives', anchor: 'alternatives' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Verdict', anchor: 'verdict' },
        { label: 'Sources', anchor: 'sources' },
        { label: 'Lectures associées', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Points clés',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot est une extension Chrome gratuite et open source, avec une CLI locale, qui donne à l’agent de code que vous utilisez déjà un contrôle délimité de votre propre navigateur Chromium connecté.' },
            { type: 'plain-terms', text: 'Votre agent lance une commande tabpilot, un petit programme local la transmet à l’extension, et celle-ci clique, saisit du texte et lit les pages dans les onglets que vous avez autorisés. TabPilot ne contient aucun modèle d’IA : l’agent et son fournisseur de modèle voient donc tout ce qu’il lit.' },
          ],
          items: [
            'Maintenance : le dépôt a été créé le 7 décembre 2026 et son dernier push date du 22 décembre 2026, avec la version 0.9.0 du 19 décembre 2026. C’est un projet très jeune ; aucun avertissement d’abandon ne s’applique, mais il n’a pas non plus de longue expérience.',
            'Connexion : les agents utilisent un SKILL.md partagé et la CLI tabpilot ; le README cite Claude Code, Codex, Cursor, OpenCode, Antigravity et Gemini CLI, ainsi que Windsurf, Cline, Aider et tout script capable de lancer une commande.',
            'Conception locale : l’extension et le démon communiquent par un socket Unix privé et le native messaging de Chrome, sans écouteur TCP ni HTTP, sans relais cloud, sans télémétrie et sans compte.',
            'Contrôles : autorisations par site, liste de blocage, confirmation des clics à risque, mode lecture seule, interrupteur d’arrêt d’urgence et journal d’audit local.',
            'Éditeur : Buildverse, un petit studio logiciel de Pune, en Inde ; le projet est publié sous licence MIT.',
          ],
          callouts: [
            { type: 'note', text: 'Ce test s’appuie sur le README, la politique de sécurité, les notes de version et le site du projet, consultés le 23 décembre 2026. PromptQuorum n’a ni installé ni exécuté TabPilot : la fiabilité, la vitesse et les contrôles de sécurité ne sont donc pas évalués. Le développeur a demandé à PromptQuorum d’envisager une fiche ; le texte a été rédigé à partir de sources publiques. Un outil capable de cliquer et de saisir dans votre navigateur connecté peut effectuer des actions que vous ne souhaitiez pas. Ces informations sont générales et ne constituent pas un conseil de sécurité.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Aperçu',
          content: [
            '**TabPilot n’est pas un agent d’IA, c’est la couche de contrôle du navigateur à laquelle se branche un agent que vous utilisez déjà.** Selon le README, il n’a ni modèle ni clé d’API propres. Un agent de code appelle une commande tabpilot comme navigate, click ou read_page, et l’extension exécute l’action dans un onglet de votre profil de navigateur habituel, pas dans un navigateur jetable distinct.',
            'Il prend en charge les navigateurs Chromium : Chrome, Brave, Edge, Arc, Dia, Comet et Chromium. Le README précise qu’il ne demande ni profil de navigateur séparé ni port de débogage à distance. Le projet est de Buildverse, un studio logiciel de Pune, en Inde, qui se décrit sur sa page « À propos » comme un petit studio axé sur l’IA ; le dépôt appartient au compte GitHub de Nikhil Jadhav, dont le profil indique Pune comme localisation.',
            'Le README décrit une seule installation qui sert tous les agents de la machine, plusieurs agents pouvant travailler en même temps. Chaque session obtient son propre groupe d’onglets coloré et ne voit que les onglets de ce groupe.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Comment l’obtenir',
          content: [
            '**TabPilot demande un terminal et le mode développeur de Chrome : installez l’outil en ligne de commande, chargez l’extension non empaquetée, puis reliez les deux.** Selon le README et le site, il n’est pas sur le Chrome Web Store.',
          ],
          columns: ['Voie', 'Comment l’obtenir'],
          rows: [
            { 'Voie': 'Outil en ligne de commande (macOS, Linux)', 'Comment l’obtenir': 'Homebrew : `brew install jnikhil652/tap/tabpilot`' },
            { 'Voie': 'Binaires autonomes', 'Comment l’obtenir': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) (versions macOS, Linux et Windows avec SHA256SUMS ; Node.js inutile)' },
            { 'Voie': 'Extension Chrome', 'Comment l’obtenir': 'Téléchargez tabpilot-extension-0.9.0.zip depuis [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest), décompressez-le et utilisez « Charger l’extension non empaquetée » dans chrome://extensions' },
            { 'Voie': 'Site web', 'Comment l’obtenir': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { 'Voie': 'Code source', 'Comment l’obtenir': '[GitHub](https://github.com/jnikhil652/tabpilot) (MIT)' },
            { 'Voie': 'Politique de confidentialité', 'Comment l’obtenir': '[Politique de confidentialité de Buildverse](https://buildverse.fun/privacy) (elle couvre le site de l’entreprise, YouTube et Instagram, pas l’extension)' },
            { 'Voie': 'Compiler depuis les sources', 'Comment l’obtenir': 'Node.js 22 ou plus récent, pnpm 12 et un navigateur Chromium' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: 'Version examinée : 0.9.0, publiée le 19 décembre 2026 selon GitHub Releases. Dernière mise à jour en amont (push) le 22 décembre 2026. Le site du développeur affichait encore 0.8.3 le 23 décembre 2026 ; suivez donc la version GitHub. Le README indique que le native messaging n’est pas encore configuré automatiquement sous Windows.',
        },
        features: {
          id: 'features',
          title: 'Fonctionnalités',
          content: [
            '**Tout ce qui suit est une affirmation du projet tirée du README ou de la documentation ; PromptQuorum n’en a rien testé.**',
          ],
          items: [
            '**Skill et CLI d’abord.** Les agents lisent un fichier de skill partagé et appellent des commandes tabpilot ; le site compte 31 outils pour les onglets, la navigation, le clic, la saisie, la lecture de pages, les captures d’écran, l’envoi de fichiers, l’inspection de la console et du réseau, et l’enregistrement de GIF.',
            '**Lecture compacte des pages.** Les pages reviennent sous forme d’arbre d’accessibilité avec des identifiants de référence, et une recherche approximative s’exécute en local sans modèle ; le texte écrit par la page est signalé comme non fiable.',
            '**Plusieurs agents à la fois.** Chaque session a son propre groupe d’onglets, des verrous coordonnent les actions simultanées et l’on peut cibler des profils de navigateur nommés, comme work ou personal.',
            '**Flux enregistrés.** Une tâche terminée peut devenir un flux nommé qui se relance avec de nouvelles entrées ; les valeurs saisies ne sont jamais conservées. Des paquets de flux pour GitHub, Vercel et Google Play Console sont inclus, et un flux peut être exporté en test Playwright.',
            '**Passage de relais.** Un agent peut vous céder l’onglet pour un code de connexion ou un CAPTCHA, puis reprendre quand vous appuyez sur « Terminé ».',
            '**Relecture et rapports de bogue.** Une session peut être rejouée comme page locale, et un rapport de bogue réunit les étapes, les erreurs de console, les requêtes échouées et une capture, avec les secrets retirés du texte.',
            '**MCP facultatif.** Un serveur MCP en stdio est disponible si vous l’enregistrez, avec les mêmes noms d’outils.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Confidentialité et flux de données',
          content: [
            '**Selon son README et sa politique de sécurité, TabPilot n’a ni compte, ni relais cloud, ni télémétrie, et rien n’écoute sur le réseau : le démon utilise un socket Unix dans votre dossier personnel (mode 0600) et le native messaging de Chrome, limité à l’identifiant de cette extension.** Le journal d’audit est un fichier JSONL local. Ce que vous lisez sur une page ne reste toutefois pas dans TabPilot : le texte et les captures reviennent à l’agent qui les a demandés, et cet agent les envoie à son propre fournisseur de modèle.',
            'Le flux de données dépend donc de l’agent. Avec un agent basé sur le cloud comme Claude Code, Codex, Cursor ou Gemini CLI, le contenu des pages parvient à ce fournisseur selon ses conditions ; avec un agent configuré pour un modèle local, il peut rester sur votre ordinateur. La documentation de TabPilot ne décrit aucune configuration pour un modèle local ; PromptQuorum ne peut donc pas dire avec quels agents il a été essayé. La politique de confidentialité de Buildverse, datée du 20 octobre 2026, couvre le site de l’entreprise, YouTube et Instagram et ne mentionne pas TabPilot.',
            'La politique de sécurité indique ce que l’extension peut faire : elle détient les autorisations de débogueur, de native messaging et d’accès à tous les sites, et peut donc voir des sessions connectées. Elle affirme que TabPilot ne lit pas les valeurs des champs de mot de passe, ne remplit pas automatiquement les cartes et ne lit pas les cookies via son API, mais reconnaît aussi que sa protection sur l’outil eval_js est une vérification de chaînes au mieux, pas un bac à sable, et qu’une page hostile peut encore tenter d’orienter l’agent par du texte affiché. PromptQuorum n’a ni audité le code ni inspecté le trafic réseau.',
          ],
          callouts: [
            { type: 'note', text: 'Ce sont des déclarations du projet, pas des résultats d’audit. Pour des comptes professionnels ou clients, utilisez un profil de navigateur distinct, gardez les autorisations par site activées et évitez le mode YOLO. Automatiser un site peut enfreindre ses conditions d’utilisation ; lisez-les avant de lancer un agent dessus. Ces informations sont générales et ne constituent pas un conseil juridique ni de sécurité.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Tarifs et licence',
          content: [
            '**TabPilot est gratuit et publié sous licence MIT ; les seuls coûts sont ceux de l’agent de code que vous connectez.** Le README ne mentionne ni compte, ni clé d’API, ni offre payante, et le site le décrit comme gratuit et open source.',
            'Buildverse vend aussi des services comme du logiciel sur mesure et une formation à l’IA ; ils sont distincts de l’extension, et aucune offre TabPilot payante n’est apparue dans les sources. Une page pour l’usage en entreprise est liée dans le menu de Buildverse, que PromptQuorum n’a pas examinée.',
          ],
          columns: ['Élément', 'Coût', 'Remarques'],
          rows: [
            { 'Élément': 'Extension et CLI', 'Coût': 'Gratuit', 'Remarques': 'MIT, sans compte' },
            { 'Élément': 'Agent de code et modèle', 'Coût': 'Votre propre offre', 'Remarques': 'Facturé par le fournisseur de l’agent' },
          ],
          note: 'Les coûts dépendent de l’agent connecté. PromptQuorum n’a pas mesuré la consommation de tokens ; selon le développeur, l’outil fournit une estimation de tokens par session et par outil.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            'Les développeurs qui travaillent déjà avec un agent de code et veulent qu’il teste ou utilise des applications web dans leur vrai Chrome connecté.',
            'Les personnes qui préfèrent une CLI et un fichier de skill à la modification de la configuration MCP de chaque agent.',
            'Les lecteurs qui veulent des contrôles visibles : autorisations par site, mode lecture seule, interrupteur d’arrêt d’urgence et journal d’audit local.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limites et ce que nous n’avons pas pu vérifier',
          content: [
            '**TabPilot convient mal si vous voulez un agent prêt à l’emploi sans outil de codage, ou si le contenu des pages ne doit jamais parvenir à un modèle tiers.** Plusieurs points restent à vérifier.',
          ],
          items: [
            'Ne convient pas : à qui veut une extension installable en un clic ; elle se charge non empaquetée et Chrome affiche une bannière de débogage tant qu’un agent est connecté.',
            'Ne convient pas : Firefox et Safari ; le README ne couvre que les navigateurs Chromium.',
            'Non vérifié : fiabilité et vitesse ; les sources ne donnent aucun benchmark, et le développeur affirme dans les notes de la version 0.9.0 que ses contrôles de sécurité passent 8 sur 8 ; PromptQuorum ne les a pas relancés.',
            'Non vérifié : l’usage avec un modèle local ; aucune source ne décrit de configuration, cela dépend donc de votre agent.',
            'Non vérifié : Windows ; un binaire est publié, mais le README indique que le native messaging n’y est pas encore configuré automatiquement.',
            'Non vérifié : l’historique ; le dépôt n’a que quelques jours, GitHub Actions ne s’exécute que lancé à la main et aucune revue de sécurité indépendante n’a été vue.',
            'Non vérifié : une politique de confidentialité propre à TabPilot ; celle de Buildverse ne le mentionne pas.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternatives',
          content: [
            '**TabPilot n’a pas de modèle propre ; les alternatives du même segment de l’annuaire sont des agents de navigateur qui apportent leur propre modèle ou bibliothèque.** PromptQuorum ne les a pas comparées en pratique.',
          ],
          columns: ['Outil', 'Mentionné dans les sources'],
          rows: [
            { 'Outil': 'TabPilot', 'Mentionné dans les sources': 'Extension Chrome et CLI pour votre propre agent de code ; MIT ; sans modèle intégré' },
            { 'Outil': '[Nanobrowser](/fr/power-local-llm/nanobrowser-review)', 'Mentionné dans les sources': 'Extension Chrome et Edge avec agent intégré ; Apache-2.0 ; modèles cloud ou locaux' },
            { 'Outil': '[Browser Use](/fr/power-local-llm/browser-use-review)', 'Mentionné dans les sources': 'Bibliothèque Python et CLI pour scripter un agent de navigateur ; MIT ; cloud payant facultatif' },
            { 'Outil': '[WebBrain](/fr/power-local-llm/webbrain-review)', 'Mentionné dans les sources': 'Agent de navigateur open source pour Chrome, Firefox et Edge, utilisable avec des serveurs de modèles locaux' },
            { 'Outil': '[Local Operator](/fr/power-local-llm/local-operator-review)', 'Mentionné dans les sources': 'Application d’agent de bureau qui écrit et exécute du code sur votre ordinateur' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'FAQ',
          faqs: [
            {
              q: 'En quoi TabPilot diffère-t-il de Playwright MCP ou du débogage à distance de Chrome ?',
              a: 'Selon le développeur, il utilise le native messaging de Chrome et un socket local au lieu d’un port de débogage, et travaille dans votre profil connecté existant, alors que Playwright MCP emploie normalement un profil isolé. Cette comparaison vient du site du développeur ; PromptQuorum ne l’a pas testée.',
            },
            {
              q: 'Dois-je modifier des réglages MCP ?',
              a: 'Non. Le README indique que le skill et la CLI sont la voie principale et que MCP est facultatif ; il ne s’ajoute qu’en lançant la commande d’installation avec l’option MCP.',
            },
            {
              q: 'Que se passe-t-il la première fois qu’un agent ouvre un nouveau site ?',
              a: 'Selon le README, il attend jusqu’à 120 secondes que vous choisissiez « Autoriser une fois », « Autoriser pour cet agent », « Toujours » ou « Bloquer », et échoue par sécurité si vous ne répondez pas. Vous recevez une notification système avec des boutons Autoriser et Refuser.',
            },
            {
              q: 'Peut-on arrêter un agent rapidement ?',
              a: 'Oui : Cmd+Shift+. ou le bouton du panneau latéral détache tous les débogueurs, rejette les appels en file et met les sessions en pause jusqu’à la reprise, selon le README.',
            },
            {
              q: 'Fonctionne-t-il avec plusieurs profils de navigateur ?',
              a: 'Oui. Chaque profil reçoit un identifiant stable et un alias facultatif comme work, et un agent peut fixer une session sur un profil ; une session fixée échoue au lieu de basculer si ce profil se déconnecte.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            '**TabPilot vaut un coup d’œil si vous utilisez déjà un agent de code et voulez qu’il pilote votre vrai Chrome avec des autorisations visibles, et si vous acceptez que rien n’a été testé ici.**',
            'Il est sous licence MIT, gratuit et activement développé (dernier push le 22 décembre 2026, version 0.9.0 le 19 décembre 2026), avec une politique de sécurité qui énonce ses propres limites. Les contreparties : la mise en place demande un terminal et le mode développeur, le projet n’a que quelques semaines, le contenu des pages va au modèle utilisé par votre agent et la fiabilité ne repose sur aucune donnée vérifiable. PromptQuorum ne l’a pas testé ; commencez avec un profil de navigateur distinct et des sites peu sensibles.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site web de TabPilot](https://buildverse.fun/tabpilot) — description du produit, démarrage rapide et tableau comparatif, consulté le 23 décembre 2026.',
            '[Dépôt GitHub et README](https://github.com/jnikhil652/tabpilot) — architecture, étapes d’installation, outils, sécurité et licence, consulté le 23 décembre 2026.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — modèle de menaces, mesures et limites déclarées, consulté le 23 décembre 2026.',
            '[Guide confiance et contrôle](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — mode lecture seule, règles de site et passage de relais, consulté le 23 décembre 2026.',
            '[Version 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — dernière version, publiée le 19 décembre 2026.',
            '[Page « À propos » de Buildverse](https://buildverse.fun/about) — le studio derrière TabPilot, consulté le 23 décembre 2026.',
            '[Profil GitHub du propriétaire du dépôt](https://github.com/jnikhil652) — nom et localisation, consulté le 23 décembre 2026.',
            '[Politique de confidentialité de Buildverse](https://buildverse.fun/privacy) — datée du 20 octobre 2026 ; localisation du studio et périmètre, consulté le 23 décembre 2026.',
            '[Conditions de Buildverse](https://buildverse.fun/terms) — droit applicable et tribunaux, consulté le 23 décembre 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures associées',
          items: [
            '[Avis sur Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une extension d’agent de navigateur open source avec son propre agent.',
            '[Test de Browser Use](/fr/power-local-llm/browser-use-review) — une bibliothèque Python et CLI open source pour agents de navigateur.',
            '[Test de WebBrain](/fr/power-local-llm/webbrain-review) — un agent de navigateur utilisable avec des serveurs de modèles locaux.',
            '[Test de Local Operator](/fr/power-local-llm/local-operator-review) — une application d’agent de bureau qui exécute du code sur votre ordinateur.',
            '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locaux.',
          ],
        },
      },
    },
    ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-ja.webp',
      title: 'TabPilot レビュー：コーディングエージェント向けの無料オープンソースのブラウザ操作',
      seoTitle: 'TabPilot レビュー：エージェント向け無料Chrome操作',
      intro:
        'TabPilotは、無料のオープンソースChrome拡張機能で、小さなローカルデーモンとコマンドラインツールが付属します。Claude Code、Codex、Cursor、OpenCodeなど、普段お使いのコーディングエージェントが、ログイン済みのChromiumブラウザを操作できるようになります。TabPilot自体にAIモデルはなく、考えるのはエージェント、ブラウザを動かす「手」がTabPilotです。このレビューは、プロジェクトのREADME、セキュリティポリシー、リリースノート、Webサイトを2026年12月23日に確認した内容に基づきます。PromptQuorumは拡張機能を試していません。',
      metaDescription:
        'TabPilotはMITライセンスの無料Chrome拡張機能とCLI。ネットワークポートを開かずに、ログイン済みブラウザをコーディングエージェントが操作します。未検証。',
      twitterDescription:
        'TabPilotレビュー：Claude CodeやCodex、Cursorがログイン済みブラウザを使えるようにする、無料のオープンソースChrome拡張機能とローカルCLI。機能と未確認の点。',
      audience:
        'すでにコーディングエージェントを使っていて、実際のChromeで動かしたい開発者、ブラウザエージェントやMCP型のブラウザツールを比較している読者',
      readTime: '6分で読める',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'TabPilot レビュー',
        'TabPilot Chrome拡張機能',
        'TabPilot Claude Code',
        'TabPilot Playwright MCP 比較',
        'TabPilot プライバシー',
        'TabPilot 代替',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot（バージョン0.9.0、2026年12月19日公開）は、MITライセンスの無料Chrome拡張機能で、ローカルデーモンとCLIを備え、お使いのコーディングエージェントがログイン済みのChromiumブラウザを操作できるようにします。** 当ディレクトリではハイブリッドに分類しています。ブラウザとの接続、承認、監査ログはお使いのコンピューター上にとどまり、ページの内容は接続したエージェントとモデルに送られます。記載内容はすべて開発元のドキュメントに基づきます。PromptQuorumは試していません。',
      quickAnswerTop: {
        ja: {
          question: 'TabPilotはローカルで動きますか。APIキーは必要ですか。',
          answer:
            'TabPilot自体にAPIキー、アカウント、クラウドサービスは不要ですが、接続するエージェントには必要で、ページの内容の送り先はそのエージェントが決めます。ローカルモデルで動かせるかどうかはエージェント次第で、TabPilotのドキュメントにローカルモデルの設定は書かれていません。',
          bullets: [
            'インストールは3段階です。Homebrewまたは単体バイナリ、Chromeへの拡張機能の読み込み、接続コマンドの実行です。',
            '主な接続方法は、共有のスキルファイルとtabpilotコマンドです。MCPは任意で、初期状態ではオフです。',
            '新しいサイトでの最初の操作は承認待ちになり、銀行、決済、パスワードマネージャーのサイトは初期状態でブロックされます。',
            '拡張機能はChrome ウェブストアに掲載されていません。エージェント接続中は、Chrome自身のデバッグ表示が出ます。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: '重要ポイント', anchor: 'tldr' },
        { label: '概要', anchor: 'overview' },
        { label: '入手方法', anchor: 'get-it' },
        { label: '機能', anchor: 'features' },
        { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
        { label: '料金とライセンス', anchor: 'pricing' },
        { label: '向いている人', anchor: 'who-should-use' },
        { label: '制約と確認できなかった点', anchor: 'who-should-not-use' },
        { label: '代替ツール', anchor: 'alternatives' },
        { label: 'よくある質問', anchor: 'faq' },
        { label: '総評', anchor: 'verdict' },
        { label: '出典', anchor: 'sources' },
        { label: '関連記事', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '重要ポイント',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilotは、無料のオープンソースChrome拡張機能とローカルCLIで、お使いのコーディングエージェントに、ログイン済みのChromiumブラウザを範囲を絞って操作させます。' },
            { type: 'plain-terms', text: 'エージェントがtabpilotコマンドを実行し、小さなローカルプログラムが拡張機能に渡し、拡張機能が承認済みのタブでクリック、入力、ページの読み取りを行います。TabPilotにAIモデルはないため、読み取った内容はエージェントとそのモデル提供元に見えます。' },
          ],
          items: [
            '保守状況：リポジトリは2026年12月7日に作成され、最後のプッシュは2026年12月22日、リリース0.9.0は2026年12月19日です。非常に新しいプロジェクトのため放置警告は出ませんが、実績の蓄積もありません。',
            '接続：エージェントは共有のSKILL.mdとtabpilot CLIを使います。READMEにはClaude Code、Codex、Cursor、OpenCode、Antigravity、Gemini CLIのほか、Windsurf、Cline、Aider、コマンドを実行できるスクリプトが挙げられています。',
            'ローカル設計：拡張機能とデーモンは、非公開のUnixソケットとChromeのネイティブメッセージングで通信します。TCP／HTTPのリスナー、クラウド中継、テレメトリ、アカウントはありません。',
            '制御：サイト単位の承認、ブロックリスト、危険なクリックの確認、読み取り専用モード、緊急停止、ローカルの監査ログがあります。',
            '開発元：インド・プネーの小規模ソフトウェアスタジオBuildverseで、プロジェクトはMITライセンスです。',
          ],
          callouts: [
            { type: 'note', text: 'このレビューは、プロジェクトのREADME、セキュリティポリシー、リリースノート、Webサイトを2026年12月23日に確認した内容に基づきます。PromptQuorumはTabPilotをインストールも実行もしていないため、信頼性、速度、安全性チェックは評価していません。開発者からPromptQuorumに掲載の検討依頼があり、本文は公開情報から作成しました。ログイン済みのブラウザでクリックや入力ができるツールは、意図しない操作を行う可能性があります。一般的な情報であり、セキュリティ上の助言ではありません。' },
          ],
        },
        overview: {
          id: 'overview',
          title: '概要',
          content: [
            '**TabPilotはAIエージェントではなく、すでに使っているエージェントがつなぐブラウザ操作の層です。** READMEによると、独自のモデルもAPIキーもありません。コーディングエージェントがnavigate、click、read_pageなどのtabpilotコマンドを呼ぶと、拡張機能が通常のブラウザプロファイル内のタブで操作を実行します。使い捨ての別ブラウザではありません。',
            '対応するのはChromium系ブラウザで、Chrome、Brave、Edge、Arc、Dia、Comet、Chromiumです。READMEによると、別のブラウザプロファイルもリモートデバッグポートも不要です。開発元はインド・プネーのソフトウェアスタジオBuildverseで、会社概要ページでは小規模なAI中心のスタジオと説明しています。リポジトリはNikhil Jadhav氏のGitHubアカウントのもので、プロフィールの所在地はプネーです。',
            'READMEは、1回のインストールでマシン上のすべてのエージェントに対応し、複数のエージェントが同時に動けると説明しています。セッションごとに色分けされたタブグループが割り当てられ、そのグループ内のタブだけが見えます。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**TabPilotにはターミナルとChromeのデベロッパーモードが必要です。コマンドラインツールを入れ、拡張機能をパッケージ化されていない状態で読み込み、両者を接続します。** READMEとWebサイトによると、Chrome ウェブストアには掲載されていません。',
          ],
          columns: ['方法', '入手方法'],
          rows: [
            { '方法': 'コマンドラインツール（macOS、Linux）', '入手方法': 'Homebrew：`brew install jnikhil652/tap/tabpilot`' },
            { '方法': '単体バイナリ', '入手方法': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest)（macOS、Linux、WindowsのビルドとSHA256SUMS。Node.js不要）' },
            { '方法': 'Chrome拡張機能', '入手方法': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest)からtabpilot-extension-0.9.0.zipをダウンロードして展開し、chrome://extensionsで「パッケージ化されていない拡張機能を読み込む」を使う' },
            { '方法': 'Webサイト', '入手方法': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { '方法': 'ソースコード', '入手方法': '[GitHub](https://github.com/jnikhil652/tabpilot)（MIT）' },
            { '方法': 'プライバシーポリシー', '入手方法': '[Buildverseのプライバシーポリシー](https://buildverse.fun/privacy)（会社のWebサイト、YouTube、Instagramが対象で、拡張機能は対象外）' },
            { '方法': 'ソースからビルド', '入手方法': 'Node.js 22以降、pnpm 12、Chromium系ブラウザ' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: '確認したバージョン：0.9.0（GitHub Releasesによると2026年12月19日公開）。最終アップストリーム更新（プッシュ）は2026年12月22日です。開発元のWebサイトは2026年12月23日時点でまだ0.8.3と表示していたため、GitHubのリリースを基準にしてください。READMEによると、Windowsではネイティブメッセージングの自動設定はまだ行われません。',
        },
        features: {
          id: 'features',
          title: '機能',
          content: [
            '**以下はすべて、READMEまたはドキュメントに書かれたプロジェクト側の説明です。PromptQuorumは何も試していません。**',
          ],
          items: [
            '**スキルとCLIが中心。** エージェントは共有のスキルファイルを読み、tabpilotコマンドを呼びます。Webサイトによると31のツールがあり、タブ、移動、クリック、入力、ページ読み取り、スクリーンショット、ファイルアップロード、コンソールとネットワークの確認、GIF録画を扱えます。',
            '**コンパクトなページ読み取り。** ページは参照ID付きのアクセシビリティツリーで返り、あいまい検索はモデルなしでローカルに動きます。ページ側が書いたテキストは信頼できないものとして印が付きます。',
            '**複数エージェントの同時利用。** セッションごとに専用のタブグループがあり、ロックで同時操作を調整し、workやpersonalのような名前付きブラウザプロファイルを指定できます。',
            '**保存できるフロー。** 完了した作業は名前付きのフローにでき、新しい入力で再実行できます。入力した値は保存されません。GitHub、Vercel、Google Play Console用のフローパックが付属し、フローはPlaywrightテストとして書き出せます。',
            '**引き継ぎ。** ログインコードやCAPTCHAのために、エージェントがタブを渡し、「完了」を押すと続行できます。',
            '**再生とバグレポート。** セッションはローカルのページとして再生でき、バグレポートには手順、コンソールエラー、失敗したリクエスト、スクリーンショットがまとまります。テキスト中の秘密情報は除去されます。',
            '**任意のMCP。** 登録すればstdioのMCPサーバーを使え、ツール名は同じです。',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'プライバシーとデータの流れ',
          content: [
            '**READMEとセキュリティポリシーによると、TabPilotにはアカウント、クラウド中継、テレメトリがなく、ネットワークで待ち受けるものもありません。デーモンはホームフォルダ内のUnixソケット（モード0600）と、この拡張機能のIDに限定したChromeのネイティブメッセージングを使います。** 監査ログはローカルのJSONLファイルです。ただし、ページから読み取った内容はTabPilotの中にとどまりません。ページのテキストとスクリーンショットは要求したエージェントに返り、エージェントがそれを自分のモデル提供元に送ります。',
            'つまり、データの流れはエージェント次第です。Claude Code、Codex、Cursor、Gemini CLIのようなクラウド型のエージェントでは、ページの内容がその提供元の規約のもとで届きます。ローカルモデル用に設定したエージェントなら、お使いのコンピューター上にとどめることもできます。TabPilotのドキュメントにローカルモデルの設定は書かれていないため、どのエージェントで試されたかはPromptQuorumには分かりません。2026年10月20日付のBuildverseのプライバシーポリシーは、会社のWebサイト、YouTube、Instagramを対象とし、TabPilotには触れていません。',
            'セキュリティポリシーは拡張機能にできることを明記しています。デバッガー、ネイティブメッセージング、全サイトの権限を持つため、ログイン済みのセッションが見えます。パスワード欄の値を読まず、カードを自動入力せず、APIでCookieも読まないとしています。一方で、eval_jsツールの保護はベストエフォートの文字列チェックでありサンドボックスではないこと、悪意のあるページが画面上のテキストでエージェントを誘導しようとする可能性が残ることも認めています。PromptQuorumはコードの監査もネットワーク通信の検査も行っていません。',
          ],
          callouts: [
            { type: 'note', text: 'これらはプロジェクト自身の説明であり、監査結果ではありません。仕事用や顧客のアカウントでは、別のブラウザプロファイルを使い、サイト単位の承認をオンのままにし、YOLOモードは避けてください。サイトの自動操作は利用規約に反する場合があるため、エージェントを向ける前に規約を確認してください。一般的な情報であり、セキュリティや法律の助言ではありません。' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '料金とライセンス',
          content: [
            '**TabPilotは無料でMITライセンスです。かかる費用は、接続するコーディングエージェントの料金だけです。** READMEにアカウント、APIキー、有料プランの記載はなく、Webサイトも無料のオープンソースと説明しています。',
            'Buildverseはカスタムソフトウェアの開発やAIコースなどのサービスも販売していますが、拡張機能とは別で、TabPilotの有料プランは資料に出てきませんでした。Buildverseのメニューには法人利用向けのページへのリンクがあり、PromptQuorumは確認していません。',
          ],
          columns: ['項目', '費用', '備考'],
          rows: [
            { '項目': '拡張機能とCLI', '費用': '無料', '備考': 'MIT、アカウント不要' },
            { '項目': 'コーディングエージェントとモデル', '費用': 'ご自身のプラン', '備考': 'エージェントの提供元が請求' },
          ],
          note: '費用は接続するエージェントによって異なります。PromptQuorumはトークン使用量を測定していません。開発元によると、ツールはセッションとツールごとにトークンの見積もりを表示します。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            'すでにコーディングエージェントを使っていて、ログイン済みの実際のChromeでWebアプリのテストや操作をさせたい開発者。',
            'エージェントごとにMCPの設定を編集するより、CLIとスキルファイルを使いたい人。',
            'サイト単位の承認、読み取り専用モード、緊急停止、ローカルの監査ログなど、目に見える制御がほしい人。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '制約と確認できなかった点',
          content: [
            '**コーディングツールなしですぐ使えるエージェントがほしい場合や、ページの内容を第三者のモデルに一切渡したくない場合、TabPilotは向きません。** 確認できなかった点も複数あります。',
          ],
          items: [
            '向かない人：クリックだけで入れられる拡張機能がほしい人。パッケージ化されていない状態で読み込む形で、エージェント接続中はChromeのデバッグ表示が出ます。',
            '向かない人：FirefoxやSafariの利用者。READMEが扱うのはChromium系ブラウザだけです。',
            '未確認：信頼性と速度。資料にベンチマークはなく、開発元は0.9.0のリリースノートで安全性チェックが8件中8件通ると書いていますが、PromptQuorumは再実行していません。',
            '未確認：ローカルモデルでの利用。設定を示す資料はなく、お使いのエージェント次第です。',
            '未確認：Windows。バイナリは公開されていますが、READMEによるとネイティブメッセージングはまだ自動設定されません。',
            '未確認：実績。リポジトリは作成から日が浅く、GitHub Actionsは手動で起動したときだけ動き、独立したセキュリティレビューは確認できませんでした。',
            '未確認：TabPilot固有のプライバシーポリシー。Buildverseのポリシーには記載がありません。',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '代替ツール',
          content: [
            '**TabPilotに独自のモデルはありません。同じディレクトリ区分の代替ツールは、自前のモデルやライブラリを持つブラウザエージェントです。** PromptQuorumは実機で比較していません。',
          ],
          columns: ['ツール', '出典での扱い'],
          rows: [
            { 'ツール': 'TabPilot', '出典での扱い': 'お使いのコーディングエージェント向けのChrome拡張機能とCLI。MIT。モデルは内蔵しない' },
            { 'ツール': '[Nanobrowser](/ja/power-local-llm/nanobrowser-review)', '出典での扱い': 'エージェント内蔵のChromeとEdgeの拡張機能。Apache-2.0。クラウドまたはローカルモデル' },
            { 'ツール': '[Browser Use](/ja/power-local-llm/browser-use-review)', '出典での扱い': 'ブラウザエージェントをスクリプト化するPythonライブラリとCLI。MIT。有料クラウドは任意' },
            { 'ツール': '[WebBrain](/ja/power-local-llm/webbrain-review)', '出典での扱い': 'Chrome、Firefox、Edge向けのオープンソースのブラウザエージェント。ローカルのモデルサーバーを使える' },
            { 'ツール': '[Local Operator](/ja/power-local-llm/local-operator-review)', '出典での扱い': 'お使いのコンピューター上でコードを書いて実行するデスクトップエージェントアプリ' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'TabPilotはPlaywright MCPやChromeのリモートデバッグとどう違いますか。',
              a: '開発元によると、デバッグポートの代わりにChromeのネイティブメッセージングとローカルソケットを使い、既存のログイン済みプロファイルで動きます。Playwright MCPは通常、分離されたプロファイルを使います。この比較は開発元のWebサイトの内容で、PromptQuorumは検証していません。',
            },
            {
              q: 'MCPの設定を編集する必要はありますか。',
              a: 'いいえ。READMEによると、スキルとCLIが主な接続方法で、MCPは任意です。MCPオプション付きでインストールコマンドを実行したときだけ追加されます。',
            },
            {
              q: 'エージェントが初めて新しいサイトを開くと、どうなりますか。',
              a: 'READMEによると、最大120秒間、「一度だけ許可」「このエージェントに許可」「常に許可」「ブロック」の選択を待ち、応答がなければ安全側に倒して失敗します。許可と拒否のボタン付きのシステム通知が届きます。',
            },
            {
              q: 'エージェントをすぐに止められますか。',
              a: 'はい。READMEによると、Cmd+Shift+.またはサイドパネルのボタンで、すべてのデバッガーが切り離され、待機中の呼び出しは拒否され、再開するまでセッションが一時停止します。',
            },
            {
              q: '複数のブラウザプロファイルで使えますか。',
              a: 'はい。各プロファイルに固定のIDと、workのような任意の別名が付き、エージェントはセッションを1つのプロファイルに固定できます。固定したプロファイルが切断されると、切り替えずに失敗します。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '総評',
          content: [
            '**すでにコーディングエージェントを使っていて、目に見える承認のもとで実際のChromeを操作させたいなら、TabPilotは試す価値があります。ただし、ここでは何も検証していません。**',
            'MITライセンスで無料、開発も活発で（最終プッシュは2026年12月22日、リリース0.9.0は2026年12月19日）、セキュリティポリシーは自らの限界も明記しています。トレードオフは、設定にターミナルとデベロッパーモードが必要なこと、プロジェクトがまだ数週間しか経っていないこと、ページの内容がエージェントのモデルに渡ること、信頼性を裏付ける確認可能なデータがないことです。PromptQuorumは試していません。まずは別のブラウザプロファイルと、リスクの低いサイトから始めてください。',
          ],
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[TabPilot Webサイト](https://buildverse.fun/tabpilot) — 製品説明、クイックスタート、比較表。2026年12月23日確認。',
            '[GitHubリポジトリとREADME](https://github.com/jnikhil652/tabpilot) — 構成、インストール手順、ツール、安全性、ライセンス。2026年12月23日確認。',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — 脅威モデル、対策、明記された限界。2026年12月23日確認。',
            '[信頼と制御のガイド](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — 読み取り専用モード、サイトルール、引き継ぎ。2026年12月23日確認。',
            '[リリース0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — 最新リリース。2026年12月19日公開。',
            '[Buildverseの会社概要ページ](https://buildverse.fun/about) — TabPilotの開発元スタジオ。2026年12月23日確認。',
            '[リポジトリ所有者のGitHubプロフィール](https://github.com/jnikhil652) — 名前と所在地。2026年12月23日確認。',
            '[Buildverseのプライバシーポリシー](https://buildverse.fun/privacy) — 2026年10月20日付。スタジオの所在地と対象範囲。2026年12月23日確認。',
            '[Buildverseの利用規約](https://buildverse.fun/terms) — 準拠法と管轄裁判所。2026年12月23日確認。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Nanobrowser レビュー](/ja/power-local-llm/nanobrowser-review) — 独自のエージェントを持つオープンソースのブラウザエージェント拡張機能。',
            '[Browser Use レビュー](/ja/power-local-llm/browser-use-review) — ブラウザエージェント向けのオープンソースPythonライブラリとCLI。',
            '[WebBrain レビュー](/ja/power-local-llm/webbrain-review) — ローカルのモデルサーバーを使えるブラウザエージェント。',
            '[Local Operator レビュー](/ja/power-local-llm/local-operator-review) — コンピューター上でコードを実行するデスクトップエージェントアプリ。',
            '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
          ],
        },
      },
    },
    pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-pt.webp',
      title: 'Análise do TabPilot: controle de navegador gratuito e de código aberto para o seu agente de programação',
      seoTitle: 'Análise do TabPilot: controle gratuito do Chrome',
      intro:
        'O TabPilot é uma extensão gratuita e de código aberto para o Chrome, com um pequeno daemon local e uma ferramenta de linha de comando, que permite que o agente de programação que você já usa, como Claude Code, Codex, Cursor ou OpenCode, controle o seu próprio navegador Chromium com a sessão iniciada. Ele não tem um modelo de IA próprio: o agente pensa e o TabPilot fornece as mãos no navegador. Esta análise se baseia no README, na política de segurança, nas notas de versão e no site do projeto, consultados em 23 de dezembro de 2026; a PromptQuorum não testou a extensão.',
      metaDescription:
        'O TabPilot é uma extensão do Chrome e CLI gratuita (MIT) para seu agente de programação usar seu navegador sem porta de rede aberta. Não testado.',
      twitterDescription:
        'Análise do TabPilot: extensão gratuita e de código aberto para o Chrome, com CLI local, para o Claude Code, o Codex ou o Cursor usarem seu navegador. Recursos e o que não pudemos verificar.',
      audience:
        'Desenvolvedores que já usam um agente de programação e querem que ele trabalhe no Chrome real, e leitores que comparam agentes de navegador e ferramentas de navegador no estilo MCP',
      readTime: '6 min de leitura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'análise do TabPilot',
        'extensão do Chrome TabPilot',
        'TabPilot Claude Code',
        'TabPilot vs Playwright MCP',
        'privacidade do TabPilot',
        'alternativas ao TabPilot',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**O TabPilot (versão 0.9.0, lançada em 19 de dezembro de 2026) é uma extensão gratuita do Chrome com licença MIT, daemon local e CLI, que permite que um agente de programação que você já usa controle o seu navegador Chromium com a sessão iniciada.** No nosso diretório ele é classificado como híbrido: a ligação com o navegador, as aprovações e o registro de auditoria ficam no seu computador, enquanto o conteúdo das páginas vai para o agente e o modelo que você conectar. Tudo o que está aqui vem da documentação do desenvolvedor; a PromptQuorum não testou a extensão.',
      quickAnswerTop: {
        pt: {
          question: 'O TabPilot é local e precisa de uma chave de API?',
          answer:
            'O TabPilot em si não precisa de chave de API, conta nem serviço na nuvem, mas o agente que você conectar precisa, e esse agente decide para onde vai o conteúdo das páginas. Se ele pode rodar com um modelo local depende do agente; a documentação do TabPilot não cita nenhuma configuração para modelos locais.',
          bullets: [
            'A instalação tem três passos: Homebrew ou um binário independente, a extensão carregada sem compactação no Chrome e um comando de conexão.',
            'A ligação principal é um arquivo de skill compartilhado mais o comando tabpilot; o MCP é opcional e vem desativado.',
            'A primeira ação em cada site novo espera a sua aprovação, e sites de bancos, pagamentos e gerenciadores de senhas vêm bloqueados por padrão.',
            'A extensão não está na Chrome Web Store; o Chrome mostra o próprio aviso de depuração enquanto um agente está conectado.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'Pontos principais', anchor: 'tldr' },
        { label: 'Visão geral', anchor: 'overview' },
        { label: 'Como obter', anchor: 'get-it' },
        { label: 'Recursos', anchor: 'features' },
        { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
        { label: 'Preços e licença', anchor: 'pricing' },
        { label: 'Para quem serve', anchor: 'who-should-use' },
        { label: 'Limites e o que não conseguimos verificar', anchor: 'who-should-not-use' },
        { label: 'Alternativas', anchor: 'alternatives' },
        { label: 'Perguntas frequentes', anchor: 'faq' },
        { label: 'Veredito', anchor: 'verdict' },
        { label: 'Fontes', anchor: 'sources' },
        { label: 'Leituras relacionadas', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Pontos principais',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'O TabPilot é uma extensão gratuita e de código aberto para o Chrome, com CLI local, que dá ao agente de programação que você já usa um controle delimitado do seu próprio navegador Chromium com a sessão iniciada.' },
            { type: 'plain-terms', text: 'Seu agente executa um comando tabpilot, um pequeno programa local o repassa à extensão, e ela clica, digita e lê páginas nas abas que você aprovou. O TabPilot não contém nenhum modelo de IA, então o agente e o provedor do modelo veem tudo o que ele lê.' },
          ],
          items: [
            'Manutenção: o repositório foi criado em 7 de dezembro de 2026 e recebeu o último push em 22 de dezembro de 2026, com a versão 0.9.0 em 19 de dezembro de 2026. É um projeto muito novo, então não há aviso de abandono, mas também não há um histórico longo.',
            'Conexão: os agentes usam um SKILL.md compartilhado e a CLI tabpilot; o README cita Claude Code, Codex, Cursor, OpenCode, Antigravity e Gemini CLI, além de Windsurf, Cline, Aider e qualquer script que consiga executar um comando.',
            'Projeto local: a extensão e o daemon se comunicam por um socket Unix privado e pelo native messaging do Chrome, sem listener TCP ou HTTP, sem relay na nuvem, sem telemetria e sem conta.',
            'Controles: aprovações por site, lista de bloqueio, confirmação para cliques de risco, modo somente leitura, interruptor de emergência e registro de auditoria local.',
            'Desenvolvedor: a Buildverse, um pequeno estúdio de software de Pune, na Índia; o projeto é publicado sob a licença MIT.',
          ],
          callouts: [
            { type: 'note', text: 'Esta análise se baseia no README, na política de segurança, nas notas de versão e no site do projeto, consultados em 23 de dezembro de 2026. A PromptQuorum não instalou nem executou o TabPilot, então confiabilidade, velocidade e as verificações de segurança não foram avaliadas. O desenvolvedor pediu que a PromptQuorum considerasse uma listagem; o texto foi escrito a partir de fontes públicas. Uma ferramenta que pode clicar e digitar no seu navegador com a sessão iniciada pode realizar ações que você não pretendia. São informações gerais, não aconselhamento de segurança.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'Visão geral',
          content: [
            '**O TabPilot não é um agente de IA, e sim a camada de controle do navegador à qual um agente que você já usa se conecta.** Segundo o README, ele não tem modelo nem chaves de API próprios. Um agente de programação chama um comando tabpilot como navigate, click ou read_page, e a extensão executa a ação em uma aba do seu perfil normal do navegador, não em um navegador descartável separado.',
            'Ele aceita navegadores Chromium: Chrome, Brave, Edge, Arc, Dia, Comet e Chromium. O README diz que não precisa de um perfil de navegador separado nem de uma porta de depuração remota. O projeto é da Buildverse, um estúdio de software de Pune, na Índia, que na página «About» se descreve como um estúdio pequeno e voltado para IA; o repositório pertence à conta do GitHub de Nikhil Jadhav, cujo perfil indica Pune como localização.',
            'O README descreve uma única instalação que atende a todos os agentes da máquina, com vários agentes trabalhando ao mesmo tempo. Cada sessão recebe seu próprio grupo de abas colorido e só vê as abas desse grupo.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**O TabPilot exige um terminal e o modo desenvolvedor do Chrome: instale a ferramenta de linha de comando, carregue a extensão sem compactação e conecte as duas.** Segundo o README e o site, ele não está na Chrome Web Store.',
          ],
          columns: ['Caminho', 'Como obter'],
          rows: [
            { 'Caminho': 'Ferramenta de linha de comando (macOS, Linux)', 'Como obter': 'Homebrew: `brew install jnikhil652/tap/tabpilot`' },
            { 'Caminho': 'Binários independentes', 'Como obter': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) (builds para macOS, Linux e Windows com SHA256SUMS; não precisa de Node.js)' },
            { 'Caminho': 'Extensão do Chrome', 'Como obter': 'Baixe tabpilot-extension-0.9.0.zip em [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest), descompacte e use «Carregar sem compactação» em chrome://extensions' },
            { 'Caminho': 'Site', 'Como obter': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { 'Caminho': 'Código-fonte', 'Como obter': '[GitHub](https://github.com/jnikhil652/tabpilot) (MIT)' },
            { 'Caminho': 'Política de privacidade', 'Como obter': '[Política de privacidade da Buildverse](https://buildverse.fun/privacy) (cobre o site da empresa, o YouTube e o Instagram, não a extensão)' },
            { 'Caminho': 'Compilar do código-fonte', 'Como obter': 'Node.js 22 ou mais recente, pnpm 12 e um navegador Chromium' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: 'Versão analisada: 0.9.0, lançada em 19 de dezembro de 2026 segundo o GitHub Releases. Última atualização upstream (push) em 22 de dezembro de 2026. O site do desenvolvedor ainda mostrava a 0.8.3 em 23 de dezembro de 2026, então siga a versão do GitHub. O README diz que o native messaging ainda não é configurado automaticamente no Windows.',
        },
        features: {
          id: 'features',
          title: 'Recursos',
          content: [
            '**Tudo o que segue são afirmações do projeto, tiradas do README ou da documentação; a PromptQuorum não testou nada disso.**',
          ],
          items: [
            '**Skill e CLI primeiro.** Os agentes leem um arquivo de skill compartilhado e chamam comandos tabpilot; o site conta 31 ferramentas para abas, navegação, cliques, digitação, leitura de páginas, capturas de tela, envio de arquivos, inspeção de console e rede, e gravação de GIF.',
            '**Leitura compacta de páginas.** As páginas voltam como uma árvore de acessibilidade com IDs de referência, e uma busca aproximada roda localmente, sem modelo; o texto escrito pela página é marcado como não confiável.',
            '**Vários agentes ao mesmo tempo.** Cada sessão tem seu próprio grupo de abas, bloqueios coordenam ações simultâneas e dá para escolher perfis de navegador com nome, como work ou personal.',
            '**Fluxos salvos.** Uma tarefa concluída pode virar um fluxo com nome que roda de novo com novas entradas; os valores digitados nunca são guardados. Há pacotes de fluxos para GitHub, Vercel e Google Play Console, e um fluxo pode ser exportado como teste do Playwright.',
            '**Transferência.** Um agente pode passar a aba para você digitar um código de login ou resolver um CAPTCHA e continuar quando você clica em «Concluído».',
            '**Reprodução e relatórios de bug.** Uma sessão pode ser reproduzida como página local, e um relatório de bug reúne passos, erros de console, requisições com falha e uma captura de tela, com os segredos removidos do texto.',
            '**MCP opcional.** Um servidor MCP por stdio fica disponível se você o registrar, com os mesmos nomes de ferramentas.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'Privacidade e fluxo de dados',
          content: [
            '**Segundo o README e a política de segurança, o TabPilot não tem conta, relay na nuvem nem telemetria, e nada escuta na rede: o daemon usa um socket Unix na sua pasta pessoal (modo 0600) e o native messaging do Chrome, restrito ao ID desta extensão.** O registro de auditoria é um arquivo JSONL local. Mas o que você lê de uma página não fica dentro do TabPilot: o texto e as capturas voltam ao agente que os pediu, e esse agente os envia ao seu próprio provedor de modelo.',
            'Portanto, o fluxo de dados depende do agente. Com um agente baseado na nuvem, como Claude Code, Codex, Cursor ou Gemini CLI, o conteúdo das páginas chega a esse provedor sob os termos dele; com um agente configurado para um modelo local, pode ficar no seu computador. A documentação do TabPilot não cita nenhuma configuração para modelos locais, então a PromptQuorum não sabe dizer com quais agentes ele foi experimentado. A política de privacidade da Buildverse, datada de 20 de outubro de 2026, cobre o site da empresa, o YouTube e o Instagram e não menciona o TabPilot.',
            'A política de segurança diz o que a extensão pode fazer: ela tem as permissões de depurador, native messaging e todos os sites, e por isso consegue ver sessões iniciadas. Afirma que o TabPilot não lê valores de campos de senha, não preenche cartões automaticamente e não lê cookies pela sua API, mas admite também que a proteção da ferramenta eval_js é uma verificação de texto de melhor esforço, não um sandbox, e que uma página hostil ainda pode tentar conduzir o agente por texto na tela. A PromptQuorum não auditou o código nem inspecionou o tráfego de rede.',
          ],
          callouts: [
            { type: 'note', text: 'São afirmações do próprio projeto, não resultados de auditoria. Para contas de trabalho ou de clientes, use um perfil de navegador separado, mantenha as aprovações por site ativadas e evite o modo YOLO. Automatizar um site pode violar os termos de uso dele, então leia-os antes de apontar um agente para ele. São informações gerais, não aconselhamento jurídico nem de segurança.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Preços e licença',
          content: [
            '**O TabPilot é gratuito e publicado sob a licença MIT; o único custo é o que o agente de programação conectado cobrar.** O README não menciona conta, chaves de API nem plano pago, e o site o descreve como gratuito e de código aberto.',
            'A Buildverse também vende serviços como software sob medida e um curso de IA; eles são separados da extensão, e nenhum plano pago do TabPilot apareceu nas fontes. No menu da Buildverse há um link para uma página de uso empresarial, que a PromptQuorum não analisou.',
          ],
          columns: ['Item', 'Custo', 'Observações'],
          rows: [
            { 'Item': 'Extensão e CLI', 'Custo': 'Grátis', 'Observações': 'MIT, sem conta' },
            { 'Item': 'Agente de programação e modelo', 'Custo': 'Seu próprio plano', 'Observações': 'Cobrado pelo provedor do agente' },
          ],
          note: 'Os custos dependem do agente conectado. A PromptQuorum não mediu o uso de tokens; segundo o desenvolvedor, a ferramenta informa uma estimativa de tokens por sessão e por ferramenta.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem serve',
          items: [
            'Desenvolvedores que já trabalham com um agente de programação e querem que ele teste ou opere aplicativos web no Chrome real, com a sessão iniciada.',
            'Pessoas que preferem uma CLI e um arquivo de skill a editar a configuração de MCP de cada agente.',
            'Leitores que querem controles visíveis: aprovações por site, modo somente leitura, interruptor de emergência e registro de auditoria local.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Limites e o que não conseguimos verificar',
          content: [
            '**O TabPilot não serve se você quer um agente pronto, sem ferramenta de programação, ou se o conteúdo das páginas nunca pode chegar a um modelo de terceiros.** Vários pontos continuam sem verificação.',
          ],
          items: [
            'Não serve: para quem quer uma extensão instalável com um clique; ela é carregada sem compactação e o Chrome mostra um aviso de depuração enquanto um agente está conectado.',
            'Não serve: Firefox e Safari; o README cobre apenas navegadores Chromium.',
            'Não verificado: confiabilidade e velocidade; as fontes não trazem benchmarks, e o desenvolvedor diz nas notas da versão 0.9.0 que suas verificações de segurança passam 8 de 8; o PromptQuorum não as repetiu.',
            'Não verificado: o uso com um modelo local; nenhuma fonte cita uma configuração, então isso depende do seu agente.',
            'Não verificado: Windows; um binário é publicado, mas o README diz que o native messaging ainda não é configurado automaticamente lá.',
            'Não verificado: o histórico; o repositório tem apenas alguns dias, o GitHub Actions só roda quando iniciado à mão e nenhuma revisão de segurança independente foi vista.',
            'Não verificado: uma política de privacidade específica do TabPilot; a da Buildverse não o menciona.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'Alternativas',
          content: [
            '**O TabPilot não tem modelo próprio; as alternativas do mesmo segmento do diretório são agentes de navegador que trazem o próprio modelo ou uma biblioteca.** A PromptQuorum não as comparou na prática.',
          ],
          columns: ['Ferramenta', 'Citado nas fontes'],
          rows: [
            { 'Ferramenta': 'TabPilot', 'Citado nas fontes': 'Extensão do Chrome e CLI para o seu próprio agente de programação; MIT; sem modelo embutido' },
            { 'Ferramenta': '[Nanobrowser](/pt/power-local-llm/nanobrowser-review)', 'Citado nas fontes': 'Extensão do Chrome e Edge com agente embutido; Apache-2.0; modelos na nuvem ou locais' },
            { 'Ferramenta': '[Browser Use](/pt/power-local-llm/browser-use-review)', 'Citado nas fontes': 'Biblioteca Python e CLI para programar um agente de navegador; MIT; nuvem paga opcional' },
            { 'Ferramenta': '[WebBrain](/pt/power-local-llm/webbrain-review)', 'Citado nas fontes': 'Agente de navegador de código aberto para Chrome, Firefox e Edge que pode usar servidores de modelos locais' },
            { 'Ferramenta': '[Local Operator](/pt/power-local-llm/local-operator-review)', 'Citado nas fontes': 'App de agente de desktop que escreve e executa código no seu computador' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Em que o TabPilot difere do Playwright MCP ou da depuração remota do Chrome?',
              a: 'Segundo o desenvolvedor, ele usa o native messaging do Chrome e um socket local em vez de uma porta de depuração, e trabalha no seu perfil atual com a sessão iniciada, enquanto o Playwright MCP normalmente usa um perfil isolado. Essa comparação vem do site do desenvolvedor; a PromptQuorum não a testou.',
            },
            {
              q: 'Preciso editar configurações de MCP?',
              a: 'Não. O README diz que a skill e a CLI são o caminho principal e que o MCP é opcional; ele só é adicionado ao executar o comando de instalação com a opção de MCP.',
            },
            {
              q: 'O que acontece na primeira vez que um agente abre um site novo?',
              a: 'Segundo o README, ele espera até 120 segundos que você escolha «Permitir uma vez», «Permitir para este agente», «Sempre» ou «Bloquear», e falha por segurança se você não responder. Você recebe uma notificação do sistema com botões de permitir e negar.',
            },
            {
              q: 'Dá para parar um agente rapidamente?',
              a: 'Sim: Cmd+Shift+. ou o botão do painel lateral desconecta todos os depuradores, rejeita as chamadas na fila e pausa as sessões até você retomar, segundo o README.',
            },
            {
              q: 'Funciona com vários perfis de navegador?',
              a: 'Sim. Cada perfil recebe um ID estável e um apelido opcional, como work, e um agente pode fixar uma sessão em um perfil; uma sessão fixada falha em vez de trocar se esse perfil for desconectado.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: [
            '**O TabPilot vale uma olhada se você já usa um agente de programação e quer que ele opere o seu Chrome real com aprovações visíveis, e aceita que nada foi testado aqui.**',
            'Ele tem licença MIT, é gratuito e está em desenvolvimento ativo (último push em 22 de dezembro de 2026, versão 0.9.0 em 19 de dezembro de 2026), com uma política de segurança que declara os próprios limites. As contrapartidas: a configuração exige um terminal e o modo desenvolvedor, o projeto tem só algumas semanas, o conteúdo das páginas vai para o modelo que o seu agente usa e a confiabilidade não se apoia em dados que pudéssemos verificar. A PromptQuorum não o testou; comece com um perfil de navegador separado e sites de baixo risco.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do TabPilot](https://buildverse.fun/tabpilot) — descrição do produto, início rápido e tabela comparativa, consultado em 23 de dezembro de 2026.',
            '[Repositório do GitHub e README](https://github.com/jnikhil652/tabpilot) — arquitetura, passos de instalação, ferramentas, segurança e licença, consultado em 23 de dezembro de 2026.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — modelo de ameaças, mitigações e limites declarados, consultado em 23 de dezembro de 2026.',
            '[Guia de confiança e controle](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — modo somente leitura, regras de site e transferência, consultado em 23 de dezembro de 2026.',
            '[Versão 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — última versão, publicada em 19 de dezembro de 2026.',
            '[Página About da Buildverse](https://buildverse.fun/about) — o estúdio por trás do TabPilot, consultado em 23 de dezembro de 2026.',
            '[Perfil do GitHub do dono do repositório](https://github.com/jnikhil652) — nome e localização, consultado em 23 de dezembro de 2026.',
            '[Política de privacidade da Buildverse](https://buildverse.fun/privacy) — datada de 20 de outubro de 2026; localização do estúdio e abrangência, consultado em 23 de dezembro de 2026.',
            '[Termos da Buildverse](https://buildverse.fun/terms) — lei aplicável e foro, consultado em 23 de dezembro de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Resenha do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — uma extensão de agente de navegador de código aberto com agente próprio.',
            '[Análise do Browser Use](/pt/power-local-llm/browser-use-review) — uma biblioteca Python e CLI de código aberto para agentes de navegador.',
            '[Análise do WebBrain](/pt/power-local-llm/webbrain-review) — um agente de navegador que pode usar servidores de modelos locais.',
            '[Análise do Local Operator](/pt/power-local-llm/local-operator-review) — um app de agente de desktop que executa código no seu computador.',
            '[Diretório de software de LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA locais.',
          ],
        },
      },
    },
    zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-zh.webp',
      title: 'TabPilot 评测：为你的编程智能体提供免费开源的浏览器控制',
      seoTitle: 'TabPilot 评测：编程智能体的免费 Chrome 控制',
      intro:
        'TabPilot 是一款免费开源的 Chrome 扩展，配有一个小型本地守护进程和命令行工具，让你已在使用的编程智能体（如 Claude Code、Codex、Cursor 或 OpenCode）控制你自己已登录的 Chromium 浏览器。它本身没有 AI 模型：思考由智能体完成，TabPilot 负责在浏览器里动手。本评测基于项目的 README、安全政策、版本说明和网站，查阅于2026年12月23日；PromptQuorum 没有测试过这款扩展。',
      metaDescription:
        'TabPilot 是 MIT 许可的免费 Chrome 扩展和命令行工具，让编程智能体无需开放网络端口即可操作你已登录的浏览器。本站未经测试。',
      twitterDescription:
        'TabPilot 评测：免费开源的 Chrome 扩展和本地命令行工具，让 Claude Code、Codex 或 Cursor 使用你已登录的浏览器。功能与未能核实的内容。',
      audience:
        '已在使用编程智能体、希望它在自己真实 Chrome 中工作的开发者，以及在比较浏览器智能体和 MCP 类浏览器工具的读者',
      readTime: '阅读约6分钟',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'TabPilot 评测',
        'TabPilot Chrome 扩展',
        'TabPilot Claude Code',
        'TabPilot 对比 Playwright MCP',
        'TabPilot 隐私',
        'TabPilot 替代品',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot（0.9.0 版，2026年12月19日发布）是 MIT 许可的免费 Chrome 扩展，附带本地守护进程和命令行工具，让你已在使用的编程智能体控制你已登录的 Chromium 浏览器。** 在我们的目录中它属于混合型：浏览器连接、授权和审计日志留在你的电脑上，而页面内容会发送给你所连接的智能体和模型。这里所有说法均来自开发者自己的文档；PromptQuorum 没有测试过。',
      quickAnswerTop: {
        zh: {
          question: 'TabPilot 是本地运行的吗？需要 API 密钥吗？',
          answer:
            'TabPilot 本身不需要 API 密钥、账号或云服务，但你所连接的智能体需要，页面内容发往何处由该智能体决定。能否搭配本地模型取决于智能体；TabPilot 的文档没有提到任何本地模型配置。',
          bullets: [
            '安装分三步：Homebrew 或独立二进制文件、在 Chrome 中加载未打包的扩展、运行一条连接命令。',
            '主要连接方式是共享的技能文件加 tabpilot 命令；MCP 为可选项，默认关闭。',
            '在每个新网站上的第一次操作都要等你批准，银行、支付和密码管理器类网站默认被拦截。',
            '该扩展未上架 Chrome 应用商店；智能体连接期间，Chrome 会显示它自己的调试提示条。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: '核心要点', anchor: 'tldr' },
        { label: '概览', anchor: 'overview' },
        { label: '获取方式', anchor: 'get-it' },
        { label: '功能', anchor: 'features' },
        { label: '隐私与数据流向', anchor: 'privacy' },
        { label: '价格与许可证', anchor: 'pricing' },
        { label: '适合谁', anchor: 'who-should-use' },
        { label: '局限与未能核实的内容', anchor: 'who-should-not-use' },
        { label: '替代品', anchor: 'alternatives' },
        { label: '常见问题', anchor: 'faq' },
        { label: '结论', anchor: 'verdict' },
        { label: '来源', anchor: 'sources' },
        { label: '相关阅读', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '核心要点',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot 是免费开源的 Chrome 扩展加本地命令行工具，让你已在使用的编程智能体在限定范围内控制你自己已登录的 Chromium 浏览器。' },
            { type: 'plain-terms', text: '你的智能体运行一条 tabpilot 命令，一个小型本地程序把它转交给扩展，扩展再在你已批准的标签页里点击、输入和读取页面。TabPilot 不含任何 AI 模型，所以智能体及其模型提供方会看到它读取的全部内容。' },
          ],
          items: [
            '维护情况：仓库创建于2026年12月7日，最近一次推送在2026年12月22日，0.9.0 版发布于2026年12月19日。这是一个非常年轻的项目，因此不触发停止维护警告，但也没有长期的使用记录。',
            '连接方式：智能体使用共享的 SKILL.md 和 tabpilot 命令行工具；README 列出了 Claude Code、Codex、Cursor、OpenCode、Antigravity 和 Gemini CLI，以及 Windsurf、Cline、Aider 和任何能运行命令的脚本。',
            '本地设计：扩展与守护进程通过私有 Unix 套接字和 Chrome 原生消息通信，没有 TCP 或 HTTP 监听端口，没有云中转，没有遥测，也不需要账号。',
            '控制手段：按网站授权、拦截名单、高风险点击确认、只读模式、紧急停止开关和本地审计日志。',
            '开发方：Buildverse，印度浦那的一家小型软件工作室；项目采用 MIT 许可证。',
          ],
          callouts: [
            { type: 'note', text: '本评测基于项目的 README、安全政策、版本说明和网站，查阅于2026年12月23日。PromptQuorum 没有安装或运行过 TabPilot，因此可靠性、速度和安全检查均未评估。开发者请 PromptQuorum 考虑收录，正文依据公开资料撰写。能在你已登录的浏览器里点击和输入的工具，可能执行你并不想要的操作。以上为一般性信息，不构成安全建议。' },
          ],
        },
        overview: {
          id: 'overview',
          title: '概览',
          content: [
            '**TabPilot 不是 AI 智能体，而是你已在运行的智能体所接入的浏览器控制层。** 按 README 的说法，它没有自己的模型，也没有自己的 API 密钥。编程智能体调用 navigate、click 或 read_page 之类的 tabpilot 命令，扩展便在你日常浏览器配置文件内的某个标签页中执行操作，而不是在另一个用完即弃的浏览器里。',
            '它支持 Chromium 系浏览器：Chrome、Brave、Edge、Arc、Dia、Comet 和 Chromium。README 称它不需要单独的浏览器配置文件，也不需要远程调试端口。项目来自印度浦那的软件工作室 Buildverse，该工作室在“关于”页面自称小型、以 AI 为先的工作室；仓库属于 Nikhil Jadhav 的 GitHub 账号，其资料页所在地为浦那。',
            'README 描述的是一次安装即可服务本机所有智能体，多个智能体可同时工作。每个会话都有自己的彩色标签组，只能看到该组内的标签页。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**TabPilot 需要终端和 Chrome 的开发者模式：安装命令行工具，加载未打包的扩展，再把两者连接起来。** 按 README 和网站的说法，它不在 Chrome 应用商店上架。',
          ],
          columns: ['途径', '获取方式'],
          rows: [
            { '途径': '命令行工具（macOS、Linux）', '获取方式': 'Homebrew：`brew install jnikhil652/tap/tabpilot`' },
            { '途径': '独立二进制文件', '获取方式': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest)（macOS、Linux 和 Windows 版本，附 SHA256SUMS；无需 Node.js）' },
            { '途径': 'Chrome 扩展', '获取方式': '从 [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) 下载 tabpilot-extension-0.9.0.zip，解压后在 chrome://extensions 中使用“加载已解压的扩展程序”' },
            { '途径': '网站', '获取方式': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { '途径': '源代码', '获取方式': '[GitHub](https://github.com/jnikhil652/tabpilot)（MIT）' },
            { '途径': '隐私政策', '获取方式': '[Buildverse 隐私政策](https://buildverse.fun/privacy)（涵盖公司网站、YouTube 和 Instagram，不涵盖该扩展）' },
            { '途径': '从源码构建', '获取方式': 'Node.js 22 或更高版本、pnpm 12 和一款 Chromium 浏览器' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: '评测版本：0.9.0，按 GitHub Releases 发布于2026年12月19日。上游最近一次更新（推送）为2026年12月22日。开发者网站在2026年12月23日仍显示 0.8.3，请以 GitHub 发布版为准。README 称 Windows 上的原生消息尚不会自动配置。',
        },
        features: {
          id: 'features',
          title: '功能',
          content: [
            '**以下均为项目在 README 或文档中的说法；PromptQuorum 没有测试其中任何一项。**',
          ],
          items: [
            '**技能与命令行优先。** 智能体读取共享的技能文件并调用 tabpilot 命令；网站称共有 31 个工具，涵盖标签页、导航、点击、输入、页面读取、截图、文件上传、控制台与网络检查以及 GIF 录制。',
            '**精简的页面读取。** 页面以带引用 ID 的无障碍树形式返回，模糊查找在本地运行、不用模型；由页面自身写入的文本会被标为不可信。',
            '**多个智能体同时工作。** 每个会话有自己的标签组，锁用来协调并发操作，也可以指定 work 或 personal 这类有名称的浏览器配置文件。',
            '**可保存的流程。** 完成的任务可以变成有名称的流程，用新的输入再次运行；输入的值不会被保存。内置面向 GitHub、Vercel 和 Google Play Console 的流程包，流程还能导出为 Playwright 测试。',
            '**交还控制权。** 遇到登录验证码或 CAPTCHA，智能体可以把标签页交给你，等你点“完成”后继续。',
            '**回放与错误报告。** 会话可作为本地页面回放；错误报告会汇总步骤、控制台错误、失败请求和截图，文本中的机密信息会被去除。',
            '**可选的 MCP。** 注册后可使用 stdio 方式的 MCP 服务器，工具名称相同。',
          ],
        },
        privacy: {
          id: 'privacy',
          title: '隐私与数据流向',
          content: [
            '**按其 README 和安全政策，TabPilot 没有账号、云中转和遥测，也没有任何网络监听：守护进程使用你主目录中的 Unix 套接字（权限 0600）和 Chrome 原生消息，且仅限本扩展的 ID。** 审计日志是本地的 JSONL 文件。不过，你从页面读取的内容不会只留在 TabPilot 里：页面文本和截图会回传给发出请求的智能体，再由该智能体发送给它自己的模型提供方。',
            '所以数据流向取决于智能体。使用 Claude Code、Codex、Cursor 或 Gemini CLI 这类云端智能体时，页面内容会按该提供方的条款发送给它；使用配置了本地模型的智能体时，则可以留在你的电脑上。TabPilot 的文档没有提到本地模型配置，因此 PromptQuorum 无法说明它试过哪些智能体。Buildverse 的隐私政策（日期为2026年10月20日）涵盖公司网站、YouTube 和 Instagram，没有提到 TabPilot。',
            '安全政策写明了扩展能做什么：它拥有调试器、原生消息和所有网站的权限，因此能看到已登录的会话。政策称 TabPilot 不读取密码字段的值、不自动填写银行卡，也不通过其 API 读取 Cookie；同时承认 eval_js 工具的防护只是尽力而为的字符串检查，并非沙箱，恶意页面仍可能通过屏幕上的文字去引导智能体。PromptQuorum 没有审计代码，也没有检查网络流量。',
          ],
          callouts: [
            { type: 'note', text: '以上是项目自己的说法，不是审计结果。对于工作账号或客户账号，请使用单独的浏览器配置文件，保持按网站授权开启，并避免使用 YOLO 模式。自动化操作网站可能违反其服务条款，让智能体访问前请先查阅。以上为一般性信息，不构成安全或法律建议。' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '价格与许可证',
          content: [
            '**TabPilot 免费，采用 MIT 许可证；唯一的费用来自你所连接的编程智能体。** README 没有提到账号、API 密钥或付费档位，网站称它免费且开源。',
            'Buildverse 还提供定制软件和 AI 课程等服务，它们与该扩展无关，资料中没有出现付费的 TabPilot 方案。Buildverse 菜单中链接了一个企业用途页面，PromptQuorum 没有查看。',
          ],
          columns: ['项目', '费用', '备注'],
          rows: [
            { '项目': '扩展和命令行工具', '费用': '免费', '备注': 'MIT，无需账号' },
            { '项目': '编程智能体与模型', '费用': '你自己的套餐', '备注': '由智能体提供方计费' },
          ],
          note: '费用取决于你所连接的智能体。PromptQuorum 没有测量 token 用量；据开发者称，该工具会按会话和工具给出 token 估算。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '已经在用编程智能体，并希望它在自己已登录的真实 Chrome 里测试或操作网页应用的开发者。',
            '宁可用命令行工具和技能文件，也不想为每个智能体修改 MCP 配置的人。',
            '想要看得见的控制手段的读者：按网站授权、只读模式、紧急停止开关和本地审计日志。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '局限与未能核实的内容',
          content: [
            '**如果你想要不依赖编程工具的现成智能体，或者页面内容绝不能到达第三方模型，TabPilot 就不合适。** 另有若干点未能核实。',
          ],
          items: [
            '不适合：想要一键安装扩展的人；它需要加载未打包的扩展，且智能体连接期间 Chrome 会显示调试提示条。',
            '不适合：Firefox 和 Safari 用户；README 只涵盖 Chromium 系浏览器。',
            '未核实：可靠性与速度；资料中没有基准测试，开发者在 0.9.0 的版本说明中称其安全检查 8 项全部通过，但 PromptQuorum 未重新运行。',
            '未核实：搭配本地模型使用；没有资料提到相关配置，取决于你的智能体。',
            '未核实：Windows；已发布二进制文件，但 README 称那里的原生消息尚不会自动配置。',
            '未核实：使用记录；仓库才创建几天，GitHub Actions 只有手动触发才会运行，也没有看到独立的安全评审。',
            '未核实：专门针对 TabPilot 的隐私政策；Buildverse 的政策没有提到它。',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '替代品',
          content: [
            '**TabPilot 没有自己的模型；同一目录分区里的替代品是自带模型或库的浏览器智能体。** PromptQuorum 没有对它们做实际对比。',
          ],
          columns: ['工具', '来源中的说法'],
          rows: [
            { '工具': 'TabPilot', '来源中的说法': '供你自己的编程智能体使用的 Chrome 扩展和命令行工具；MIT；不内置模型' },
            { '工具': '[Nanobrowser](/zh/power-local-llm/nanobrowser-review)', '来源中的说法': '内置智能体的 Chrome 和 Edge 扩展；Apache-2.0；云端或本地模型' },
            { '工具': '[Browser Use](/zh/power-local-llm/browser-use-review)', '来源中的说法': '用于编写浏览器智能体脚本的 Python 库和命令行工具；MIT；可选付费云服务' },
            { '工具': '[WebBrain](/zh/power-local-llm/webbrain-review)', '来源中的说法': '适用于 Chrome、Firefox 和 Edge 的开源浏览器智能体，可使用本地模型服务器' },
            { '工具': '[Local Operator](/zh/power-local-llm/local-operator-review)', '来源中的说法': '在你的电脑上编写并运行代码的桌面智能体应用' },
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'TabPilot 与 Playwright MCP 或 Chrome 远程调试有什么不同？',
              a: '据开发者称，它使用 Chrome 原生消息和本地套接字而不是调试端口，并在你现有的已登录配置文件中工作，而 Playwright MCP 通常使用隔离的配置文件。这一对比出自开发者自己的网站；PromptQuorum 没有测试。',
            },
            {
              q: '我需要修改 MCP 设置吗？',
              a: '不需要。README 称技能文件和命令行工具是主要方式，MCP 为可选项，只有在安装命令中加上 MCP 选项时才会添加。',
            },
            {
              q: '智能体第一次打开新网站时会发生什么？',
              a: '按 README，它最多等待 120 秒，让你选择“允许一次”“允许此智能体”“始终允许”或“拦截”，若你没有回应则安全地失败。你会收到带有允许和拒绝按钮的系统通知。',
            },
            {
              q: '能快速停止智能体吗？',
              a: '能：按 README，Cmd+Shift+. 或侧边栏按钮会断开所有调试器、拒绝排队中的调用，并暂停会话，直到你恢复。',
            },
            {
              q: '它支持多个浏览器配置文件吗？',
              a: '支持。每个配置文件都有稳定的 ID 和可选的别名（如 work），智能体可以把会话固定到某个配置文件；若该配置文件断开，已固定的会话会失败，而不会切换。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: [
            '**如果你已在用编程智能体，并希望它在有可见授权的前提下操作你真实的 Chrome，TabPilot 值得一看，但请接受这里没有做任何测试。**',
            '它采用 MIT 许可证，免费，且在积极开发中（最近一次推送为2026年12月22日，0.9.0 版发布于2026年12月19日），安全政策也写明了自身的局限。需要权衡的是：设置需要终端和开发者模式，项目只有几周历史，页面内容会发送给你的智能体所用的模型，而可靠性没有我们能核实的数据支持。PromptQuorum 没有测试过它；请先从单独的浏览器配置文件和低风险网站开始。',
          ],
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[TabPilot 网站](https://buildverse.fun/tabpilot) — 产品介绍、快速上手和对比表，查阅于2026年12月23日。',
            '[GitHub 仓库与 README](https://github.com/jnikhil652/tabpilot) — 架构、安装步骤、工具、安全与许可证，查阅于2026年12月23日。',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — 威胁模型、缓解措施和自述的局限，查阅于2026年12月23日。',
            '[信任与控制指南](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — 只读模式、网站规则和交还控制权，查阅于2026年12月23日。',
            '[0.9.0 版发布](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — 最新版本，发布于2026年12月19日。',
            '[Buildverse 关于页面](https://buildverse.fun/about) — TabPilot 背后的工作室，查阅于2026年12月23日。',
            '[仓库所有者的 GitHub 资料页](https://github.com/jnikhil652) — 姓名和所在地，查阅于2026年12月23日。',
            '[Buildverse 隐私政策](https://buildverse.fun/privacy) — 日期为2026年10月20日；工作室所在地和适用范围，查阅于2026年12月23日。',
            '[Buildverse 服务条款](https://buildverse.fun/terms) — 适用法律与管辖法院，查阅于2026年12月23日。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Nanobrowser 点评](/zh/power-local-llm/nanobrowser-review) — 自带智能体的开源浏览器智能体扩展。',
            '[Browser Use 评测](/zh/power-local-llm/browser-use-review) — 面向浏览器智能体的开源 Python 库和命令行工具。',
            '[WebBrain 评测](/zh/power-local-llm/webbrain-review) — 可使用本地模型服务器的浏览器智能体。',
            '[Local Operator 评测](/zh/power-local-llm/local-operator-review) — 在你的电脑上运行代码的桌面智能体应用。',
            '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
          ],
        },
      },
    },
    ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-ar.webp',
      title: 'مراجعة TabPilot: تحكم مجاني ومفتوح المصدر في المتصفح لوكيل البرمجة الذي تستخدمه',
      seoTitle: 'مراجعة TabPilot: تحكم مجاني في Chrome لوكلاء البرمجة',
      intro:
        'TabPilot إضافة Chrome مجانية ومفتوحة المصدر، يرافقها daemon محلي صغير وأداة سطر أوامر، تتيح لوكيل البرمجة الذي تستخدمه بالفعل، مثل Claude Code أو Codex أو Cursor أو OpenCode، التحكم في متصفح Chromium الخاص بك الذي سجّلت الدخول إليه. ليس لدى TabPilot نموذج ذكاء اصطناعي خاص به: الوكيل هو من يفكر، وTabPilot يوفر اليدين داخل المتصفح. تستند هذه المراجعة إلى ملف README وسياسة الأمان وملاحظات الإصدار وموقع المشروع، واطلعنا عليها في 23 ديسمبر 2026؛ ولم تختبر PromptQuorum الإضافة.',
      metaDescription:
        'TabPilot إضافة Chrome وأداة CLI مجانية برخصة MIT تتيح لوكيل البرمجة التحكم في متصفحك المسجَّل دخولك دون منفذ شبكة مفتوح. لم تُختبر.',
      twitterDescription:
        'مراجعة TabPilot: إضافة Chrome مجانية ومفتوحة المصدر مع أداة CLI محلية تتيح لـ Claude Code أو Codex أو Cursor استخدام متصفحك. المزايا وما لم نتمكن من التحقق منه.',
      audience:
        'المطورون الذين يستخدمون وكيل برمجة بالفعل ويريدون أن يعمل في متصفح Chrome الحقيقي لديهم، والقراء الذين يقارنون وكلاء المتصفح وأدوات المتصفح بأسلوب MCP',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'مراجعة TabPilot',
        'إضافة TabPilot لمتصفح Chrome',
        'TabPilot مع Claude Code',
        'TabPilot مقابل Playwright MCP',
        'خصوصية TabPilot',
        'بدائل TabPilot',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot (الإصدار 0.9.0، صدر في 19 ديسمبر 2026) إضافة Chrome مجانية برخصة MIT مع daemon محلي وأداة CLI، تتيح لوكيل برمجة تستخدمه بالفعل التحكم في متصفح Chromium الذي سجّلت الدخول إليه.** يُصنَّف في دليلنا على أنه هجين: ربط المتصفح والموافقات وسجل التدقيق تبقى على جهازك، بينما يذهب محتوى الصفحات إلى الوكيل والنموذج اللذين تربطهما. كل ما ورد هنا مصدره وثائق المطوّر نفسه؛ ولم تختبره PromptQuorum.',
      quickAnswerTop: {
        ar: {
          question: 'هل TabPilot محلي، وهل يحتاج إلى مفتاح API؟',
          answer:
            'TabPilot نفسه لا يحتاج إلى مفتاح API أو حساب أو خدمة سحابية، لكن الوكيل الذي تربطه يحتاج، وهذا الوكيل هو من يقرر وجهة محتوى الصفحات. وقدرته على العمل بنموذج محلي تتوقف على الوكيل؛ فوثائق TabPilot لا تذكر أي إعداد لنموذج محلي.',
          bullets: [
            'التثبيت من ثلاث خطوات: Homebrew أو ملف تنفيذي مستقل، ثم تحميل الإضافة غير المضغوطة في Chrome، ثم أمر ربط واحد.',
            'الربط الأساسي عبر ملف مهارة مشترك وأمر tabpilot؛ أما MCP فاختياري ومعطَّل افتراضيًا.',
            'أول إجراء على أي موقع جديد ينتظر موافقتك، ومواقع البنوك والدفع ومديري كلمات المرور محظورة افتراضيًا.',
            'الإضافة غير مدرجة في متجر Chrome الإلكتروني؛ ويعرض Chrome شريط تنبيه التصحيح الخاص به ما دام هناك وكيل متصل.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: 'النقاط الرئيسية', anchor: 'tldr' },
        { label: 'نظرة عامة', anchor: 'overview' },
        { label: 'كيفية الحصول عليه', anchor: 'get-it' },
        { label: 'الميزات', anchor: 'features' },
        { label: 'الخصوصية ومسار البيانات', anchor: 'privacy' },
        { label: 'الأسعار والرخصة', anchor: 'pricing' },
        { label: 'لمن يناسب', anchor: 'who-should-use' },
        { label: 'الحدود وما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
        { label: 'البدائل', anchor: 'alternatives' },
        { label: 'الأسئلة الشائعة', anchor: 'faq' },
        { label: 'الخلاصة', anchor: 'verdict' },
        { label: 'المصادر', anchor: 'sources' },
        { label: 'قراءات ذات صلة', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'النقاط الرئيسية',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot إضافة Chrome مجانية ومفتوحة المصدر مع أداة CLI محلية، تمنح وكيل البرمجة الذي تستخدمه بالفعل تحكمًا محدود النطاق في متصفح Chromium الخاص بك الذي سجّلت الدخول إليه.' },
            { type: 'plain-terms', text: 'ينفّذ وكيلك أمر tabpilot، ويمرره برنامج محلي صغير إلى الإضافة، فتنقر وتكتب وتقرأ الصفحات في علامات التبويب التي وافقت عليها. لا يحتوي TabPilot على أي نموذج ذكاء اصطناعي، لذلك يرى الوكيل ومزوّد نموذجه كل ما يقرؤه.' },
          ],
          items: [
            'الصيانة: أُنشئ المستودع في 7 ديسمبر 2026 وكان آخر دفع إليه في 22 ديسمبر 2026، مع الإصدار 0.9.0 في 19 ديسمبر 2026. إنه مشروع حديث جدًا، فلا ينطبق تحذير التوقف عن الصيانة، لكن ليس له سجل طويل أيضًا.',
            'الربط: يستخدم الوكلاء ملف SKILL.md مشتركًا وأداة tabpilot CLI؛ ويذكر README كلًّا من Claude Code وCodex وCursor وOpenCode وAntigravity وGemini CLI، إضافة إلى Windsurf وCline وAider وأي سكربت يستطيع تشغيل أمر.',
            'التصميم المحلي: تتواصل الإضافة والـ daemon عبر مقبس Unix خاص ورسائل Chrome الأصلية، دون مستمع TCP أو HTTP ودون وسيط سحابي ودون قياس عن بُعد ودون حساب.',
            'عناصر التحكم: موافقات لكل موقع، وقائمة حظر، وتأكيد للنقرات الخطرة، ووضع القراءة فقط، ومفتاح إيقاف طارئ، وسجل تدقيق محلي.',
            'المطوّر: Buildverse، استوديو برمجيات صغير في بونا بالهند؛ والمشروع منشور برخصة MIT.',
          ],
          callouts: [
            { type: 'note', text: 'تستند هذه المراجعة إلى ملف README وسياسة الأمان وملاحظات الإصدار وموقع المشروع، واطلعنا عليها في 23 ديسمبر 2026. لم تثبّت PromptQuorum أداة TabPilot ولم تشغّلها، لذا لم تُقيَّم الموثوقية ولا السرعة ولا فحوص الأمان. طلب المطوّر من PromptQuorum النظر في إدراجه، وكُتب النص من مصادر عامة. أداة قادرة على النقر والكتابة في متصفحك المسجَّل دخولك قد تنفّذ إجراءات لم تقصدها. هذه معلومات عامة وليست نصيحة أمنية.' },
          ],
        },
        overview: {
          id: 'overview',
          title: 'نظرة عامة',
          content: [
            '**TabPilot ليس وكيل ذكاء اصطناعي، بل طبقة التحكم في المتصفح التي يتصل بها وكيل تشغّله بالفعل.** بحسب README، ليس له نموذج ولا مفاتيح API خاصة به. يستدعي وكيل البرمجة أمر tabpilot مثل navigate أو click أو read_page، فتنفّذ الإضافة الإجراء في علامة تبويب ضمن ملف تعريف متصفحك المعتاد، لا في متصفح منفصل يُستخدم لمرة واحدة.',
            'يدعم متصفحات Chromium: Chrome وBrave وEdge وArc وDia وComet وChromium. يقول README إنه لا يحتاج إلى ملف تعريف متصفح منفصل ولا إلى منفذ تصحيح عن بُعد. المشروع من Buildverse، وهو استوديو برمجيات في بونا بالهند يصف نفسه في صفحة «About» بأنه استوديو صغير يضع الذكاء الاصطناعي أولًا؛ والمستودع يتبع حساب GitHub الخاص بـ Nikhil Jadhav، الذي يذكر ملفه الشخصي بونا موقعًا.',
            'يصف README تثبيتًا واحدًا يخدم كل وكيل على الجهاز، مع إمكانية عمل عدة وكلاء في الوقت نفسه. تحصل كل جلسة على مجموعة علامات تبويب ملوّنة خاصة بها ولا ترى سوى علامات تلك المجموعة.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'كيفية الحصول عليه',
          content: [
            '**يحتاج TabPilot إلى طرفية ووضع المطوّر في Chrome: ثبّت أداة سطر الأوامر، وحمّل الإضافة غير المضغوطة، ثم اربط بينهما.** بحسب README والموقع، ليس موجودًا في متجر Chrome الإلكتروني.',
          ],
          columns: ['الطريق', 'كيفية الحصول عليه'],
          rows: [
            { 'الطريق': 'أداة سطر الأوامر (macOS وLinux)', 'كيفية الحصول عليه': 'Homebrew: `brew install jnikhil652/tap/tabpilot`' },
            { 'الطريق': 'ملفات تنفيذية مستقلة', 'كيفية الحصول عليه': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) (إصدارات macOS وLinux وWindows مع SHA256SUMS؛ دون الحاجة إلى Node.js)' },
            { 'الطريق': 'إضافة Chrome', 'كيفية الحصول عليه': 'نزّل tabpilot-extension-0.9.0.zip من [GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest) وفُكّ ضغطه، ثم استخدم «تحميل إضافة غير مضغوطة» في chrome://extensions' },
            { 'الطريق': 'الموقع', 'كيفية الحصول عليه': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { 'الطريق': 'الشيفرة المصدرية', 'كيفية الحصول عليه': '[GitHub](https://github.com/jnikhil652/tabpilot) (MIT)' },
            { 'الطريق': 'سياسة الخصوصية', 'كيفية الحصول عليه': '[سياسة خصوصية Buildverse](https://buildverse.fun/privacy) (تغطي موقع الشركة ويوتيوب وإنستغرام، لا الإضافة)' },
            { 'الطريق': 'البناء من المصدر', 'كيفية الحصول عليه': 'Node.js 22 أو أحدث، وpnpm 12، ومتصفح Chromium' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: 'الإصدار المراجَع: 0.9.0، صدر في 19 ديسمبر 2026 بحسب GitHub Releases. آخر تحديث في المستودع الأصلي (دفع) في 22 ديسمبر 2026. كان موقع المطوّر لا يزال يعرض 0.8.3 في 23 ديسمبر 2026، فاتبع إصدار GitHub. يذكر README أن الرسائل الأصلية لا تُهيَّأ تلقائيًا بعد على Windows.',
        },
        features: {
          id: 'features',
          title: 'الميزات',
          content: [
            '**كل ما يلي أقوال من المشروع نفسه في README أو الوثائق؛ ولم تختبر PromptQuorum أيًّا منها.**',
          ],
          items: [
            '**المهارة وسطر الأوامر أولًا.** يقرأ الوكلاء ملف مهارة مشتركًا ويستدعون أوامر tabpilot؛ ويذكر الموقع 31 أداة تشمل علامات التبويب والتنقل والنقر والكتابة وقراءة الصفحات ولقطات الشاشة ورفع الملفات وفحص وحدة التحكم والشبكة وتسجيل GIF.',
            '**قراءة مدمجة للصفحات.** تعود الصفحات على هيئة شجرة وصول مع معرّفات مرجعية، ويعمل بحث تقريبي محليًا دون نموذج؛ ويُوسَم النص الذي تكتبه الصفحة بأنه غير موثوق.',
            '**عدة وكلاء في وقت واحد.** لكل جلسة مجموعة علامات تبويب خاصة بها، وتنسّق الأقفال الإجراءات المتزامنة، ويمكن استهداف ملفات تعريف متصفح مسمّاة مثل work أو personal.',
            '**مسارات عمل محفوظة.** يمكن تحويل مهمة منجزة إلى مسار عمل مسمّى يُعاد تشغيله بمدخلات جديدة؛ ولا تُخزَّن القيم المكتوبة أبدًا. تتوفر حزم مسارات لـ GitHub وVercel وGoogle Play Console، ويمكن تصدير المسار كاختبار Playwright.',
            '**التسليم.** يستطيع الوكيل أن يسلّمك علامة التبويب لإدخال رمز تسجيل دخول أو حل CAPTCHA، ثم يتابع بعد أن تضغط «تم».',
            '**إعادة التشغيل وتقارير الأخطاء.** يمكن إعادة عرض الجلسة كصفحة محلية، ويجمع تقرير الخطأ الخطوات وأخطاء وحدة التحكم والطلبات الفاشلة ولقطة شاشة مع إزالة الأسرار من النص.',
            '**MCP اختياري.** يتوفر خادم MCP عبر stdio إذا سجّلته، بأسماء الأدوات نفسها.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: 'الخصوصية ومسار البيانات',
          content: [
            '**بحسب README وسياسة الأمان، ليس لدى TabPilot حساب ولا وسيط سحابي ولا قياس عن بُعد، ولا شيء يستمع على الشبكة: يستخدم الـ daemon مقبس Unix في مجلدك الرئيسي (الوضع 0600) ورسائل Chrome الأصلية المقصورة على معرّف هذه الإضافة.** سجل التدقيق ملف JSONL محلي. لكن ما تقرؤه من صفحة لا يبقى داخل TabPilot: فنص الصفحة ولقطات الشاشة يعودان إلى الوكيل الذي طلبهما، ويرسلهما هذا الوكيل إلى مزوّد نموذجه.',
            'فمسار البيانات يعتمد إذن على الوكيل. مع وكيل سحابي مثل Claude Code أو Codex أو Cursor أو Gemini CLI، يصل محتوى الصفحات إلى ذلك المزوّد وفق شروطه؛ ومع وكيل مهيّأ لنموذج محلي قد يبقى على جهازك. لا تذكر وثائق TabPilot أي إعداد لنموذج محلي، لذلك لا تستطيع PromptQuorum القول مع أي وكلاء جُرّب. أما سياسة خصوصية Buildverse المؤرخة في 20 أكتوبر 2026 فتغطي موقع الشركة ويوتيوب وإنستغرام ولا تذكر TabPilot.',
            'تبيّن سياسة الأمان ما تستطيع الإضافة فعله: فهي تملك أذونات المصحِّح والرسائل الأصلية وكل المواقع، ولذلك ترى الجلسات المسجَّل دخولها. وتقول إن TabPilot لا يقرأ قيم حقول كلمات المرور ولا يملأ بطاقات الدفع تلقائيًا ولا يقرأ ملفات تعريف الارتباط عبر واجهته البرمجية، لكنها تقرّ أيضًا بأن الحماية في أداة eval_js فحص نصي بأفضل جهد وليست بيئة معزولة، وبأن صفحة معادية ما زال بإمكانها محاولة توجيه الوكيل بنص على الشاشة. لم تدقق PromptQuorum الشيفرة ولم تفحص حركة الشبكة.',
          ],
          callouts: [
            { type: 'note', text: 'هذه أقوال المشروع نفسه وليست نتائج تدقيق. للحسابات المهنية أو حسابات العملاء، استخدم ملف تعريف متصفح منفصلًا، وأبقِ الموافقات لكل موقع مفعّلة، وتجنّب وضع YOLO. قد تخالف أتمتة موقع ما شروط استخدامه، فاطّلع عليها قبل توجيه وكيل إليه. هذه معلومات عامة وليست نصيحة أمنية أو قانونية.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'الأسعار والرخصة',
          content: [
            '**TabPilot مجاني ومنشور برخصة MIT؛ والتكلفة الوحيدة هي ما يتقاضاه وكيل البرمجة الذي تربطه.** لا يذكر README حسابًا ولا مفاتيح API ولا باقة مدفوعة، ويصفه الموقع بأنه مجاني ومفتوح المصدر.',
            'تبيع Buildverse أيضًا خدمات مثل البرمجيات المخصصة ودورة في الذكاء الاصطناعي؛ وهي منفصلة عن الإضافة، ولم تظهر في المصادر أي باقة مدفوعة لـ TabPilot. في قائمة Buildverse رابط لصفحة للاستخدام المؤسسي لم تراجعها PromptQuorum.',
          ],
          columns: ['البند', 'التكلفة', 'ملاحظات'],
          rows: [
            { 'البند': 'الإضافة وأداة CLI', 'التكلفة': 'مجانًا', 'ملاحظات': 'MIT، دون حساب' },
            { 'البند': 'وكيل البرمجة والنموذج', 'التكلفة': 'باقتك الخاصة', 'ملاحظات': 'يحاسب عليها مزوّد الوكيل' },
          ],
          note: 'تعتمد التكاليف على الوكيل الذي تربطه. لم تقِس PromptQuorum استهلاك الرموز (tokens)؛ ويقول المطوّر إن الأداة تعرض تقديرًا للرموز لكل جلسة ولكل أداة.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            'المطورون الذين يعملون بالفعل مع وكيل برمجة ويريدون أن يختبر أو يشغّل تطبيقات الويب في متصفح Chrome الحقيقي المسجَّل دخولهم إليه.',
            'من يفضّلون أداة CLI وملف مهارة على تعديل إعدادات MCP لكل وكيل.',
            'القراء الذين يريدون ضوابط ظاهرة: موافقات لكل موقع، ووضع القراءة فقط، ومفتاح إيقاف طارئ، وسجل تدقيق محلي.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'الحدود وما لم نتمكن من التحقق منه',
          content: [
            '**لا يناسب TabPilot من يريد وكيلًا جاهزًا دون أداة برمجة، أو من لا يجوز أن يصل محتوى صفحاته إلى نموذج طرف ثالث.** وتبقى نقاط عدة دون تحقق.',
          ],
          items: [
            'غير مناسب: من يريد إضافة تُثبَّت بنقرة واحدة؛ فهي تُحمَّل غير مضغوطة، ويعرض Chrome تنبيه تصحيح ما دام هناك وكيل متصل.',
            'غير مناسب: مستخدمو Firefox وSafari؛ فـ README يغطي متصفحات Chromium فقط.',
            'لم يُتحقق منه: الموثوقية والسرعة؛ فالمصادر لا تقدم اختبارات أداء، ويقول المطوّر في ملاحظات الإصدار 0.9.0 إن فحوص الأمان لديه تنجح 8 من 8، ولم يُعد PromptQuorum تشغيلها.',
            'لم يُتحقق منه: الاستخدام مع نموذج محلي؛ فلا يذكر أي مصدر إعدادًا لذلك، ويتوقف الأمر على وكيلك.',
            'لم يُتحقق منه: Windows؛ فقد نُشر ملف تنفيذي، لكن README يقول إن الرسائل الأصلية لا تُهيَّأ هناك تلقائيًا بعد.',
            'لم يُتحقق منه: السجل؛ فالمستودع عمره أيام فقط، ولا يعمل GitHub Actions إلا إذا شُغِّل يدويًا، ولم نرَ مراجعة أمنية مستقلة.',
            'لم يُتحقق منه: سياسة خصوصية خاصة بـ TabPilot؛ فسياسة Buildverse لا تذكره.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: 'البدائل',
          content: [
            '**ليس لدى TabPilot نموذج خاص به؛ والبدائل في القسم نفسه من الدليل هي وكلاء متصفح يأتون بنموذجهم أو بمكتبتهم.** لم تقارنها PromptQuorum عمليًا.',
          ],
          columns: ['الأداة', 'المذكور في المصادر'],
          rows: [
            { 'الأداة': 'TabPilot', 'المذكور في المصادر': 'إضافة Chrome وأداة CLI لوكيل البرمجة الخاص بك؛ MIT؛ دون نموذج مدمج' },
            { 'الأداة': '[Nanobrowser](/ar/power-local-llm/nanobrowser-review)', 'المذكور في المصادر': 'إضافة لمتصفحي Chrome وEdge مع وكيل مدمج؛ Apache-2.0؛ نماذج سحابية أو محلية' },
            { 'الأداة': '[Browser Use](/ar/power-local-llm/browser-use-review)', 'المذكور في المصادر': 'مكتبة Python وأداة CLI لبرمجة وكيل متصفح؛ MIT؛ سحابة مدفوعة اختيارية' },
            { 'الأداة': '[WebBrain](/ar/power-local-llm/webbrain-review)', 'المذكور في المصادر': 'وكيل متصفح مفتوح المصدر لمتصفحات Chrome وFirefox وEdge يمكنه استخدام خوادم نماذج محلية' },
            { 'الأداة': '[Local Operator](/ar/power-local-llm/local-operator-review)', 'المذكور في المصادر': 'تطبيق وكيل لسطح المكتب يكتب الشيفرة وينفّذها على جهازك' },
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'بماذا يختلف TabPilot عن Playwright MCP أو التصحيح عن بُعد في Chrome؟',
              a: 'بحسب المطوّر، يستخدم الرسائل الأصلية في Chrome ومقبسًا محليًا بدل منفذ تصحيح، ويعمل في ملف تعريفك الحالي المسجَّل دخولك، بينما يستخدم Playwright MCP عادةً ملف تعريف معزولًا. هذه المقارنة من موقع المطوّر نفسه؛ ولم تختبرها PromptQuorum.',
            },
            {
              q: 'هل أحتاج إلى تعديل إعدادات MCP؟',
              a: 'لا. يقول README إن المهارة وأداة CLI هما الطريق الأساسي وإن MCP اختياري، ولا يُضاف إلا بتشغيل أمر التثبيت مع خيار MCP.',
            },
            {
              q: 'ماذا يحدث عندما يفتح وكيل موقعًا جديدًا لأول مرة؟',
              a: 'بحسب README، ينتظر حتى 120 ثانية لتختار «السماح مرة واحدة» أو «السماح لهذا الوكيل» أو «دائمًا» أو «حظر»، ويفشل بأمان إن لم تردّ. يصلك إشعار من النظام بزرّي السماح والرفض.',
            },
            {
              q: 'هل يمكن إيقاف الوكيل بسرعة؟',
              a: 'نعم: بحسب README، يفصل Cmd+Shift+. أو زر اللوحة الجانبية كل المصحِّحات، ويرفض الاستدعاءات المنتظرة، ويوقف الجلسات مؤقتًا حتى تستأنفها.',
            },
            {
              q: 'هل يعمل مع عدة ملفات تعريف للمتصفح؟',
              a: 'نعم. يحصل كل ملف تعريف على معرّف ثابت واسم مستعار اختياري مثل work، ويمكن للوكيل تثبيت جلسة على ملف تعريف واحد؛ وتفشل الجلسة المثبَّتة بدل التبديل إذا انقطع ذلك الملف.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الخلاصة',
          content: [
            '**يستحق TabPilot نظرة إذا كنت تستخدم وكيل برمجة بالفعل وتريد أن يشغّل متصفح Chrome الحقيقي لديك بموافقات ظاهرة، وتقبل أن شيئًا لم يُختبر هنا.**',
            'هو برخصة MIT ومجاني وفي تطوير نشط (آخر دفع في 22 ديسمبر 2026، والإصدار 0.9.0 في 19 ديسمبر 2026)، مع سياسة أمان تبيّن حدودها بنفسها. أما المقايضات: فالإعداد يحتاج إلى طرفية ووضع المطوّر، والمشروع عمره أسابيع فقط، ومحتوى الصفحات يذهب إلى النموذج الذي يستخدمه وكيلك، والموثوقية لا تستند إلى بيانات استطعنا التحقق منها. لم تختبره PromptQuorum؛ فابدأ بملف تعريف متصفح منفصل ومواقع منخفضة المخاطر.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع TabPilot](https://buildverse.fun/tabpilot) — وصف المنتج والبدء السريع وجدول المقارنة، اطلعنا عليه في 23 ديسمبر 2026.',
            '[مستودع GitHub وREADME](https://github.com/jnikhil652/tabpilot) — البنية وخطوات التثبيت والأدوات والأمان والرخصة، اطلعنا عليه في 23 ديسمبر 2026.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — نموذج التهديدات والإجراءات الوقائية والحدود المعلنة، اطلعنا عليه في 23 ديسمبر 2026.',
            '[دليل الثقة والتحكم](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — وضع القراءة فقط وقواعد المواقع والتسليم، اطلعنا عليه في 23 ديسمبر 2026.',
            '[الإصدار 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — أحدث إصدار، صدر في 19 ديسمبر 2026.',
            '[صفحة About في Buildverse](https://buildverse.fun/about) — الاستوديو الذي يقف وراء TabPilot، اطلعنا عليه في 23 ديسمبر 2026.',
            '[الملف الشخصي لصاحب المستودع على GitHub](https://github.com/jnikhil652) — الاسم والموقع، اطلعنا عليه في 23 ديسمبر 2026.',
            '[سياسة خصوصية Buildverse](https://buildverse.fun/privacy) — مؤرخة في 20 أكتوبر 2026؛ موقع الاستوديو ونطاق السياسة، اطلعنا عليها في 23 ديسمبر 2026.',
            '[شروط Buildverse](https://buildverse.fun/terms) — القانون الواجب التطبيق والمحاكم المختصة، اطلعنا عليها في 23 ديسمبر 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة وكيل متصفح مفتوحة المصدر مع وكيل خاص بها.',
            '[مراجعة Browser Use](/ar/power-local-llm/browser-use-review) — مكتبة Python وأداة CLI مفتوحتا المصدر لوكلاء المتصفح.',
            '[مراجعة WebBrain](/ar/power-local-llm/webbrain-review) — وكيل متصفح يمكنه استخدام خوادم نماذج محلية.',
            '[مراجعة Local Operator](/ar/power-local-llm/local-operator-review) — تطبيق وكيل لسطح المكتب ينفّذ الشيفرة على جهازك.',
            '[دليل برمجيات النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
          ],
        },
      },
    },
    ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-23',
      dateModified: '2026-12-23',
      next_refresh_due: '2027-06-23',
      theme: 'Local AI Agents & Tool Use',
      heroImage: '/images/tabpilot-review-hero-ko.webp',
      title: 'TabPilot 리뷰: 코딩 에이전트를 위한 무료 오픈소스 브라우저 제어',
      seoTitle: 'TabPilot 리뷰: 코딩 에이전트용 무료 Chrome 제어',
      intro:
        'TabPilot은 작은 로컬 데몬과 명령줄 도구가 함께 제공되는 무료 오픈소스 Chrome 확장 프로그램으로, Claude Code, Codex, Cursor, OpenCode처럼 이미 쓰고 있는 코딩 에이전트가 로그인된 Chromium 브라우저를 제어하게 해 줍니다. TabPilot 자체에는 AI 모델이 없습니다. 생각은 에이전트가 하고, TabPilot은 브라우저에서 손 역할을 합니다. 이 리뷰는 프로젝트의 README, 보안 정책, 릴리스 노트, 웹사이트를 2026년 12월 23일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 확장 프로그램을 테스트하지 않았습니다.',
      metaDescription:
        'TabPilot은 MIT 라이선스의 무료 Chrome 확장과 CLI로, 열린 네트워크 포트 없이 코딩 에이전트가 로그인된 브라우저를 제어합니다. 미검증.',
      twitterDescription:
        'TabPilot 리뷰: Claude Code, Codex, Cursor가 로그인된 브라우저를 쓰게 해 주는 무료 오픈소스 Chrome 확장과 로컬 CLI. 기능과 확인하지 못한 점.',
      audience:
        '이미 코딩 에이전트를 쓰며 실제 Chrome에서 작동시키고 싶은 개발자, 브라우저 에이전트와 MCP 방식의 브라우저 도구를 비교하는 독자',
      readTime: '6분 읽기',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'TabPilot',
      targetKeywords: [
        'TabPilot 리뷰',
        'TabPilot Chrome 확장 프로그램',
        'TabPilot Claude Code',
        'TabPilot Playwright MCP 비교',
        'TabPilot 개인정보',
        'TabPilot 대안',
      ],
      current_models_mentioned: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'],
      leadAnswerBlock:
        '**TabPilot(버전 0.9.0, 2026년 12월 19일 공개)은 MIT 라이선스의 무료 Chrome 확장 프로그램으로, 로컬 데몬과 CLI를 갖추고 있어 이미 쓰고 있는 코딩 에이전트가 로그인된 Chromium 브라우저를 제어하게 해 줍니다.** 저희 디렉터리에서는 하이브리드로 분류합니다. 브라우저 연결, 승인, 감사 로그는 사용자의 컴퓨터에 남고, 페이지 내용은 연결한 에이전트와 모델로 전달됩니다. 이 글의 모든 내용은 개발자의 문서에서 가져왔으며, PromptQuorum은 테스트하지 않았습니다.',
      quickAnswerTop: {
        ko: {
          question: 'TabPilot은 로컬에서 작동하며, API 키가 필요한가요?',
          answer:
            'TabPilot 자체에는 API 키, 계정, 클라우드 서비스가 필요 없지만 연결하는 에이전트에는 필요하며, 페이지 내용이 어디로 가는지는 그 에이전트가 정합니다. 로컬 모델로 실행할 수 있는지는 에이전트에 달려 있고, TabPilot 문서에는 로컬 모델 설정이 나와 있지 않습니다.',
          bullets: [
            '설치는 세 단계입니다. Homebrew 또는 독립 실행 바이너리, Chrome에 압축 해제된 확장 프로그램 로드, 연결 명령 한 번입니다.',
            '기본 연결 방식은 공유 스킬 파일과 tabpilot 명령이며, MCP는 선택 사항으로 기본값은 꺼져 있습니다.',
            '새 사이트에서의 첫 동작은 승인을 기다리며, 은행, 결제, 비밀번호 관리자 사이트는 기본적으로 차단됩니다.',
            '확장 프로그램은 Chrome 웹 스토어에 등록되어 있지 않으며, 에이전트가 연결된 동안 Chrome이 자체 디버깅 알림을 표시합니다.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        { label: '핵심 내용', anchor: 'tldr' },
        { label: '개요', anchor: 'overview' },
        { label: '설치 방법', anchor: 'get-it' },
        { label: '기능', anchor: 'features' },
        { label: '개인정보와 데이터 흐름', anchor: 'privacy' },
        { label: '요금과 라이선스', anchor: 'pricing' },
        { label: '적합한 사용자', anchor: 'who-should-use' },
        { label: '한계와 확인하지 못한 내용', anchor: 'who-should-not-use' },
        { label: '대안', anchor: 'alternatives' },
        { label: '자주 묻는 질문', anchor: 'faq' },
        { label: '총평', anchor: 'verdict' },
        { label: '출처', anchor: 'sources' },
        { label: '관련 글', anchor: 'related-reading' },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '핵심 내용',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'TabPilot은 무료 오픈소스 Chrome 확장 프로그램과 로컬 CLI로, 이미 쓰고 있는 코딩 에이전트에 로그인된 Chromium 브라우저에 대한 범위가 제한된 제어권을 줍니다.' },
            { type: 'plain-terms', text: '에이전트가 tabpilot 명령을 실행하면 작은 로컬 프로그램이 이를 확장 프로그램에 전달하고, 확장 프로그램이 승인된 탭에서 클릭, 입력, 페이지 읽기를 수행합니다. TabPilot에는 AI 모델이 없으므로, 에이전트가 읽은 내용은 에이전트와 그 모델 제공업체에 보입니다.' },
          ],
          items: [
            '유지보수: 저장소는 2026년 12월 7일에 만들어졌고 마지막 푸시는 2026년 12월 22일이며, 0.9.0 릴리스는 2026년 12월 19일입니다. 매우 새로운 프로젝트라 방치 경고는 해당되지 않지만, 오래된 실적도 없습니다.',
            '연결: 에이전트는 공유 SKILL.md와 tabpilot CLI를 사용합니다. README에는 Claude Code, Codex, Cursor, OpenCode, Antigravity, Gemini CLI와 함께 Windsurf, Cline, Aider, 명령을 실행할 수 있는 모든 스크립트가 나와 있습니다.',
            '로컬 설계: 확장 프로그램과 데몬은 비공개 Unix 소켓과 Chrome 네이티브 메시징으로 통신하며, TCP·HTTP 리스너, 클라우드 중계, 텔레메트리, 계정이 없습니다.',
            '제어 수단: 사이트별 승인, 차단 목록, 위험한 클릭의 확인, 읽기 전용 모드, 긴급 중지 스위치, 로컬 감사 로그가 있습니다.',
            '개발사: 인도 푸네의 작은 소프트웨어 스튜디오 Buildverse이며, 프로젝트는 MIT 라이선스입니다.',
          ],
          callouts: [
            { type: 'note', text: '이 리뷰는 프로젝트의 README, 보안 정책, 릴리스 노트, 웹사이트를 2026년 12월 23일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 TabPilot을 설치하거나 실행하지 않았으므로 신뢰성, 속도, 안전 점검은 평가하지 않았습니다. 개발자가 PromptQuorum에 등재 검토를 요청했으며, 본문은 공개 자료로 작성했습니다. 로그인된 브라우저에서 클릭하고 입력할 수 있는 도구는 의도하지 않은 동작을 할 수 있습니다. 일반적인 정보이며 보안 조언이 아닙니다.' },
          ],
        },
        overview: {
          id: 'overview',
          title: '개요',
          content: [
            '**TabPilot은 AI 에이전트가 아니라, 이미 실행 중인 에이전트가 연결되는 브라우저 제어 계층입니다.** README에 따르면 자체 모델도 자체 API 키도 없습니다. 코딩 에이전트가 navigate, click, read_page 같은 tabpilot 명령을 호출하면, 확장 프로그램이 일회용 별도 브라우저가 아니라 평소 쓰는 브라우저 프로필의 탭에서 동작을 수행합니다.',
            'Chromium 기반 브라우저를 지원합니다. Chrome, Brave, Edge, Arc, Dia, Comet, Chromium입니다. README는 별도의 브라우저 프로필도 원격 디버깅 포트도 필요 없다고 설명합니다. 프로젝트는 인도 푸네의 소프트웨어 스튜디오 Buildverse의 것으로, 소개 페이지에서 스스로를 작은 AI 중심 스튜디오라고 설명합니다. 저장소는 Nikhil Jadhav의 GitHub 계정에 속해 있으며, 그 프로필의 위치는 푸네입니다.',
            'README는 한 번의 설치로 컴퓨터의 모든 에이전트를 지원하며 여러 에이전트가 동시에 작동할 수 있다고 설명합니다. 각 세션은 색으로 구분된 자체 탭 그룹을 받고 그 그룹의 탭만 볼 수 있습니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**TabPilot에는 터미널과 Chrome 개발자 모드가 필요합니다. 명령줄 도구를 설치하고, 확장 프로그램을 압축 해제된 상태로 로드한 다음, 둘을 연결합니다.** README와 웹사이트에 따르면 Chrome 웹 스토어에는 없습니다.',
          ],
          columns: ['경로', '설치 방법'],
          rows: [
            { '경로': '명령줄 도구(macOS, Linux)', '설치 방법': 'Homebrew: `brew install jnikhil652/tap/tabpilot`' },
            { '경로': '독립 실행 바이너리', '설치 방법': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest)(macOS, Linux, Windows 빌드와 SHA256SUMS, Node.js 불필요)' },
            { '경로': 'Chrome 확장 프로그램', '설치 방법': '[GitHub Releases](https://github.com/jnikhil652/tabpilot/releases/latest)에서 tabpilot-extension-0.9.0.zip을 받아 압축을 풀고, chrome://extensions에서 「압축해제된 확장 프로그램을 로드합니다」 사용' },
            { '경로': '웹사이트', '설치 방법': '[buildverse.fun/tabpilot](https://buildverse.fun/tabpilot)' },
            { '경로': '소스 코드', '설치 방법': '[GitHub](https://github.com/jnikhil652/tabpilot)(MIT)' },
            { '경로': '개인정보 처리방침', '설치 방법': '[Buildverse 개인정보 처리방침](https://buildverse.fun/privacy)(회사 웹사이트, YouTube, Instagram이 대상이며 확장 프로그램은 대상이 아님)' },
            { '경로': '소스에서 빌드', '설치 방법': 'Node.js 22 이상, pnpm 12, Chromium 기반 브라우저' },
          ],
          codeBlock: '# 1. Install the CLI (macOS or Linux)\nbrew install jnikhil652/tap/tabpilot\n\n# 2. Load the unzipped extension at chrome://extensions (Developer mode, Load unpacked),\n#    copy its id, then connect it:\ntabpilot install --extension-id <id>\ntabpilot doctor\n\n# Optional: also register MCP\ntabpilot install --mcp',
          codeLanguage: 'bash',
          note: '확인한 버전: 0.9.0, GitHub Releases 기준 2026년 12월 19일 공개. 마지막 업스트림 업데이트(푸시)는 2026년 12월 22일입니다. 개발사 웹사이트는 2026년 12월 23일에도 0.8.3을 표시하고 있었으므로 GitHub 릴리스를 기준으로 하십시오. README에 따르면 Windows에서는 네이티브 메시징이 아직 자동으로 설정되지 않습니다.',
        },
        features: {
          id: 'features',
          title: '기능',
          content: [
            '**아래는 모두 README 또는 문서에 나온 프로젝트 측 설명이며, PromptQuorum은 어느 것도 테스트하지 않았습니다.**',
          ],
          items: [
            '**스킬과 CLI 우선.** 에이전트는 공유 스킬 파일을 읽고 tabpilot 명령을 호출합니다. 웹사이트는 탭, 이동, 클릭, 입력, 페이지 읽기, 스크린샷, 파일 업로드, 콘솔·네트워크 확인, GIF 녹화를 아우르는 31개 도구가 있다고 합니다.',
            '**간결한 페이지 읽기.** 페이지는 참조 ID가 붙은 접근성 트리로 돌아오고, 모델 없이 로컬에서 유사 검색이 실행됩니다. 페이지가 직접 쓴 텍스트는 신뢰할 수 없는 것으로 표시됩니다.',
            '**여러 에이전트 동시 사용.** 세션마다 자체 탭 그룹이 있고, 잠금이 동시 동작을 조율하며, work나 personal 같은 이름 붙은 브라우저 프로필을 지정할 수 있습니다.',
            '**저장된 흐름.** 끝낸 작업을 이름 붙은 흐름으로 만들어 새 입력으로 다시 실행할 수 있으며, 입력한 값은 저장되지 않습니다. GitHub, Vercel, Google Play Console용 흐름 팩이 포함되어 있고, 흐름은 Playwright 테스트로 내보낼 수 있습니다.',
            '**인계.** 에이전트는 로그인 코드나 CAPTCHA를 위해 탭을 사용자에게 넘기고, 사용자가 「완료」를 누르면 이어서 진행합니다.',
            '**재생과 버그 리포트.** 세션을 로컬 페이지로 재생할 수 있고, 버그 리포트에는 단계, 콘솔 오류, 실패한 요청, 스크린샷이 담기며 텍스트의 비밀 정보는 제거됩니다.',
            '**선택 사항인 MCP.** 등록하면 stdio 방식의 MCP 서버를 쓸 수 있으며, 도구 이름은 같습니다.',
          ],
        },
        privacy: {
          id: 'privacy',
          title: '개인정보와 데이터 흐름',
          content: [
            '**README와 보안 정책에 따르면 TabPilot에는 계정, 클라우드 중계, 텔레메트리가 없고 네트워크에서 대기하는 것도 없습니다. 데몬은 홈 폴더의 Unix 소켓(모드 0600)과 이 확장 프로그램의 ID로 제한된 Chrome 네이티브 메시징을 사용합니다.** 감사 로그는 로컬 JSONL 파일입니다. 다만 페이지에서 읽은 내용은 TabPilot 안에 머물지 않습니다. 페이지 텍스트와 스크린샷은 요청한 에이전트로 돌아가고, 그 에이전트가 자신의 모델 제공업체로 보냅니다.',
            '따라서 데이터 흐름은 에이전트에 달려 있습니다. Claude Code, Codex, Cursor, Gemini CLI 같은 클라우드 기반 에이전트에서는 페이지 내용이 해당 제공업체의 약관에 따라 그쪽으로 전달되고, 로컬 모델용으로 설정한 에이전트라면 컴퓨터 안에 머물 수 있습니다. TabPilot 문서에는 로컬 모델 설정이 나와 있지 않아, 어떤 에이전트로 시험되었는지는 PromptQuorum이 알 수 없습니다. 2026년 10월 20일자 Buildverse 개인정보 처리방침은 회사 웹사이트, YouTube, Instagram을 다루며 TabPilot은 언급하지 않습니다.',
            '보안 정책은 확장 프로그램이 할 수 있는 일을 밝힙니다. 디버거, 네이티브 메시징, 모든 사이트 권한을 가지므로 로그인된 세션을 볼 수 있습니다. 정책은 TabPilot이 비밀번호 필드 값을 읽지 않고, 카드를 자동 입력하지 않으며, API로 쿠키를 읽지 않는다고 하면서도, eval_js 도구의 보호가 샌드박스가 아니라 최선을 다하는 문자열 검사일 뿐이며 악의적인 페이지가 화면의 글로 에이전트를 유도하려 할 수 있음을 인정합니다. PromptQuorum은 코드를 감사하거나 네트워크 트래픽을 검사하지 않았습니다.',
          ],
          callouts: [
            { type: 'note', text: '이는 프로젝트 자체의 설명이며 감사 결과가 아닙니다. 업무용이나 고객 계정에는 별도의 브라우저 프로필을 쓰고, 사이트별 승인을 켜 둔 상태로 유지하며, YOLO 모드는 피하십시오. 웹사이트를 자동화하면 이용약관에 위배될 수 있으니 에이전트를 연결하기 전에 약관을 확인하십시오. 일반적인 정보이며 보안이나 법률 조언이 아닙니다.' },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '요금과 라이선스',
          content: [
            '**TabPilot은 무료이며 MIT 라이선스로 공개되어 있습니다. 비용은 연결하는 코딩 에이전트가 청구하는 금액뿐입니다.** README에는 계정, API 키, 유료 요금제가 언급되지 않으며, 웹사이트는 무료 오픈소스라고 설명합니다.',
            'Buildverse는 맞춤 소프트웨어 개발과 AI 강좌 같은 서비스도 판매하지만 확장 프로그램과는 별개이며, 자료에서 TabPilot 유료 요금제는 나오지 않았습니다. Buildverse 메뉴에는 기업용 페이지 링크가 있으나 PromptQuorum은 검토하지 않았습니다.',
          ],
          columns: ['항목', '비용', '비고'],
          rows: [
            { '항목': '확장 프로그램과 CLI', '비용': '무료', '비고': 'MIT, 계정 불필요' },
            { '항목': '코딩 에이전트와 모델', '비용': '본인의 요금제', '비고': '에이전트 제공업체가 청구' },
          ],
          note: '비용은 연결하는 에이전트에 따라 달라집니다. PromptQuorum은 토큰 사용량을 측정하지 않았습니다. 개발자에 따르면 도구는 세션과 도구별 토큰 추정치를 보여 줍니다.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '적합한 사용자',
          items: [
            '이미 코딩 에이전트를 쓰고 있으며, 로그인된 실제 Chrome에서 웹 앱을 테스트하거나 조작하게 하고 싶은 개발자.',
            '에이전트마다 MCP 설정을 고치기보다 CLI와 스킬 파일을 쓰고 싶은 사용자.',
            '사이트별 승인, 읽기 전용 모드, 긴급 중지 스위치, 로컬 감사 로그처럼 눈에 보이는 제어 수단을 원하는 독자.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '한계와 확인하지 못한 내용',
          content: [
            '**코딩 도구 없이 바로 쓸 수 있는 에이전트를 원하거나 페이지 내용이 제3자 모델로 가면 안 된다면 TabPilot은 적합하지 않습니다.** 확인하지 못한 점도 여러 가지입니다.',
          ],
          items: [
            '부적합: 클릭 한 번으로 설치되는 확장 프로그램을 원하는 사용자. 압축 해제된 상태로 로드해야 하며, 에이전트가 연결된 동안 Chrome이 디버깅 알림을 표시합니다.',
            '부적합: Firefox와 Safari 사용자. README는 Chromium 기반 브라우저만 다룹니다.',
            '미확인: 신뢰성과 속도. 자료에 벤치마크가 없고, 개발자는 0.9.0 릴리스 노트에서 안전 점검이 8개 중 8개 통과한다고 밝혔지만 PromptQuorum은 다시 실행하지 않았습니다.',
            '미확인: 로컬 모델과의 사용. 설정을 밝힌 자료가 없어 사용하는 에이전트에 달려 있습니다.',
            '미확인: Windows. 바이너리는 공개되어 있으나 README에 따르면 네이티브 메시징이 아직 자동으로 설정되지 않습니다.',
            '미확인: 실적. 저장소는 만든 지 며칠밖에 되지 않았고, GitHub Actions는 수동으로 시작할 때만 실행되며, 독립적인 보안 검토는 확인하지 못했습니다.',
            '미확인: TabPilot 전용 개인정보 처리방침. Buildverse의 방침에는 언급이 없습니다.',
          ],
        },
        vsAlternatives: {
          id: 'alternatives',
          itemHeadings: true,
          title: '대안',
          content: [
            '**TabPilot에는 자체 모델이 없습니다. 같은 디렉터리 구분의 대안은 자체 모델이나 라이브러리를 가져오는 브라우저 에이전트입니다.** PromptQuorum은 이들을 직접 비교해 보지 않았습니다.',
          ],
          columns: ['도구', '출처에서 언급된 내용'],
          rows: [
            { '도구': 'TabPilot', '출처에서 언급된 내용': '본인의 코딩 에이전트용 Chrome 확장 프로그램과 CLI, MIT, 내장 모델 없음' },
            { '도구': '[Nanobrowser](/ko/power-local-llm/nanobrowser-review)', '출처에서 언급된 내용': '에이전트가 내장된 Chrome·Edge 확장 프로그램, Apache-2.0, 클라우드 또는 로컬 모델' },
            { '도구': '[Browser Use](/ko/power-local-llm/browser-use-review)', '출처에서 언급된 내용': '브라우저 에이전트를 스크립트로 작성하는 Python 라이브러리와 CLI, MIT, 유료 클라우드는 선택 사항' },
            { '도구': '[WebBrain](/ko/power-local-llm/webbrain-review)', '출처에서 언급된 내용': 'Chrome, Firefox, Edge용 오픈소스 브라우저 에이전트, 로컬 모델 서버 사용 가능' },
            { '도구': '[Local Operator](/ko/power-local-llm/local-operator-review)', '출처에서 언급된 내용': '컴퓨터에서 코드를 작성하고 실행하는 데스크톱 에이전트 앱' },
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'TabPilot은 Playwright MCP나 Chrome 원격 디버깅과 어떻게 다릅니까?',
              a: '개발자에 따르면 디버깅 포트 대신 Chrome 네이티브 메시징과 로컬 소켓을 사용하고, 기존의 로그인된 프로필에서 작동합니다. Playwright MCP는 보통 분리된 프로필을 씁니다. 이 비교는 개발자의 웹사이트에서 나온 것이며 PromptQuorum은 테스트하지 않았습니다.',
            },
            {
              q: 'MCP 설정을 편집해야 합니까?',
              a: '아니요. README에 따르면 스킬과 CLI가 기본 방식이고 MCP는 선택 사항이며, MCP 옵션을 붙여 설치 명령을 실행할 때만 추가됩니다.',
            },
            {
              q: '에이전트가 처음 새 사이트를 열면 어떻게 됩니까?',
              a: 'README에 따르면 최대 120초 동안 「한 번 허용」, 「이 에이전트에 허용」, 「항상」, 「차단」 중 선택을 기다리며, 응답이 없으면 안전하게 실패합니다. 허용과 거부 버튼이 있는 시스템 알림이 옵니다.',
            },
            {
              q: '에이전트를 빠르게 멈출 수 있습니까?',
              a: '예. README에 따르면 Cmd+Shift+. 또는 사이드 패널 버튼이 모든 디버거를 분리하고, 대기 중인 호출을 거부하며, 사용자가 재개할 때까지 세션을 일시 중지합니다.',
            },
            {
              q: '여러 브라우저 프로필에서 작동합니까?',
              a: '예. 각 프로필에 고정된 ID와 work 같은 선택적 별칭이 붙고, 에이전트는 세션을 한 프로필에 고정할 수 있습니다. 고정된 프로필의 연결이 끊기면 다른 프로필로 전환하지 않고 실패합니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '총평',
          content: [
            '**이미 코딩 에이전트를 쓰고 있고, 눈에 보이는 승인 아래에서 실제 Chrome을 조작하게 하고 싶다면 TabPilot은 살펴볼 만합니다. 다만 여기서는 아무것도 테스트하지 않았습니다.**',
            'MIT 라이선스에 무료이고 활발히 개발되고 있으며(마지막 푸시 2026년 12월 22일, 0.9.0 릴리스 2026년 12월 19일), 보안 정책이 스스로의 한계를 밝히고 있습니다. 감수할 점은 설정에 터미널과 개발자 모드가 필요하다는 것, 프로젝트가 몇 주밖에 되지 않았다는 것, 페이지 내용이 에이전트가 쓰는 모델로 간다는 것, 신뢰성을 뒷받침하는 확인 가능한 데이터가 없다는 것입니다. PromptQuorum은 테스트하지 않았으므로, 별도의 브라우저 프로필과 위험이 낮은 사이트에서 시작하십시오.',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[TabPilot 웹사이트](https://buildverse.fun/tabpilot) — 제품 설명, 빠른 시작, 비교표, 2026년 12월 23일 확인.',
            '[GitHub 저장소와 README](https://github.com/jnikhil652/tabpilot) — 구조, 설치 단계, 도구, 안전, 라이선스, 2026년 12월 23일 확인.',
            '[SECURITY.md](https://github.com/jnikhil652/tabpilot/blob/main/SECURITY.md) — 위협 모델, 완화책, 밝힌 한계, 2026년 12월 23일 확인.',
            '[신뢰와 제어 가이드](https://github.com/jnikhil652/tabpilot/blob/main/docs/phases/phase-6-trust.md) — 읽기 전용 모드, 사이트 규칙, 인계, 2026년 12월 23일 확인.',
            '[릴리스 0.9.0](https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0) — 최신 릴리스, 2026년 12월 19일 공개.',
            '[Buildverse 소개 페이지](https://buildverse.fun/about) — TabPilot 뒤의 스튜디오, 2026년 12월 23일 확인.',
            '[저장소 소유자의 GitHub 프로필](https://github.com/jnikhil652) — 이름과 위치, 2026년 12월 23일 확인.',
            '[Buildverse 개인정보 처리방침](https://buildverse.fun/privacy) — 2026년 10월 20일자, 스튜디오 위치와 적용 범위, 2026년 12월 23일 확인.',
            '[Buildverse 이용약관](https://buildverse.fun/terms) — 준거법과 관할 법원, 2026년 12월 23일 확인.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 자체 에이전트를 가진 오픈소스 브라우저 에이전트 확장 프로그램.',
            '[Browser Use 리뷰](/ko/power-local-llm/browser-use-review) — 브라우저 에이전트용 오픈소스 Python 라이브러리와 CLI.',
            '[WebBrain 리뷰](/ko/power-local-llm/webbrain-review) — 로컬 모델 서버를 쓸 수 있는 브라우저 에이전트.',
            '[Local Operator 리뷰](/ko/power-local-llm/local-operator-review) — 컴퓨터에서 코드를 실행하는 데스크톱 에이전트 앱.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
          ],
        },
      },
    },
}
