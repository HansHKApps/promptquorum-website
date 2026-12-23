// CozyClay Review: Free Browser Previs Studio for AI Video, With an MCP Server
// Slug: cozyclay-review
// Companion to: openmontage-review, web-search-mcp-review, localmcp-review
// CozyClay Review: Free Browser Previs Studio for AI Video, With an MCP Server
// Slug: cozyclay-review
// Companion to: openmontage-review, web-search-mcp-review, localmcp-review
// Sources (all read 2026-12-23, no hands-on testing): maker website (home page, Studio page, privacy page effective 2026-11-18, previs-software comparison, greybox-to-video, seedance-camera-control and ai-video-canvas pages), GitHub repository HaD0Yun/CozyClay
// (README, LICENSING.md, CLA.md, docs/privacy.md, mcp/README.md, CHANGELOG), release v3.3.10, the Windows installer release, the macOS release in HaD0Yun/cozyclay-releases, the npm package,
// and the third-party pages Stork (product page + blog) and MindStudio. The request came from the site owner, not from the maker. Covers the free Studio, not the separate CozyClay Desktop app.
// Last upstream update 2026-12-22 (last commit on main; latest release v3.3.10 on 2026-12-14) => no stale warning.
// Theme: 'Image & Video Generation' (canonical, as openmontage-review).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-en.webp',
    title: 'CozyClay Review: Free Browser Previs Studio for AI Video, With an MCP Server',
    seoTitle: 'CozyClay Review: Free Browser Previs for AI Video, MCP',
    intro:
      'CozyClay is a free, open-source 3D previs studio that runs in a browser tab. You block a scene, pose characters, set the camera and cuts, and export the shot for an AI video model as a reference video with a prompt, a depth video or an mp4. This review is based on the maker\'s website, the GitHub repository, its release pages and its privacy page, read on 23 December 2026, and it covers the free Studio, not the separate CozyClay Desktop app. PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'Free, open-source 3D previs studio on GitHub, also written Cozy Clay, with an MCP server. Covers 3.3, install, privacy, limits and Studio vs Desktop.',
    twitterDescription:
      'CozyClay blocks scenes in 3D in your browser and exports shots for AI video models. Free, AGPL, with an MCP server for Claude and Cursor.',
    audience:
      'Video creators using AI video models, developers who drive tools through MCP, and teams weighing free previs software',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'CozyClay review',
      'CozyClay MCP',
      'free previs software',
      'browser 3D previs',
      'greybox to AI video',
      'CozyClay install',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay is a free, open-source (AGPL) 3D previs studio that runs in a Chromium browser and prepares shots for AI video models.** It has an MCP server for assistants such as Claude Code. This review covers the Studio, not CozyClay Desktop, and PromptQuorum has not tested it.',
    quickAnswerTop: {
      en: {
        question: 'What is CozyClay and who is it for?',
        answer:
          'CozyClay is a browser-based 3D studio for planning a video shot before you pay an AI video model to generate it. It suits people who want control over staging, camera and timing, and who are comfortable using a young open-source project.',
        bullets: [
          'Runs in a Chromium browser; macOS .dmg, Windows installer, or npx cozyclay with Node.js 22.19+.',
          'Price: free; license AGPL-3.0-or-later.',
          'Exports an AI video reference (a zip with a reference video and prompt), a depth video and an mp4; holding Alt also gives a keyframe pack, still images of depth and normals, a storyboard sheet plus an OTIO list of cuts.',
          'An MCP server and an agent panel let assistants edit the scene live.',
          'Usage analytics, which the maker describes as anonymous, are on by default and can be turned off; the hosted web studio also records session replays of what is on screen (typed inputs and the agent conversation are masked).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Overview', anchor: 'overview' },
      { label: 'How to Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Features', anchor: 'features' },
      { label: 'Privacy and Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What PromptQuorum Could Not Verify', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'CozyClay lets you block a 3D scene, pose characters and set camera moves in your browser, then export the shot as a frame, a reference clip and a prompt for an AI video model.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a free grey-box rehearsal stage for AI video: you decide where everyone stands and where the camera goes before paying for a generation. The app does not make the final video; an external video model does.',
          },
        ],
        items: [
          'Free and open source under AGPL-3.0-or-later; the maker\'s home page calls the Studio free and open source, and PromptQuorum found no paid Studio plan on the maker\'s pages.',
          'Runs in a Chromium browser. macOS gets a .dmg, Windows an .exe installer, every platform can run npx cozyclay with Node.js 22.19 or newer; a hosted web studio is also open at [cozyclay.org/app](https://cozyclay.org/app/).',
          'An MCP server (npx -y cozyclay mcp) lets Claude Desktop, Claude Code, Cursor and other MCP clients edit the scene.',
          'Usage analytics, which the maker describes as anonymous, are on by default; opt out with cclay telemetry off or DO_NOT_TRACK=1. The hosted web studio also records session replays of what is on screen (typed inputs and the agent conversation are masked).',
          'PromptQuorum has not tested the app. The project is young (repository created in July 2026, latest release 3.3.10 on 14 December 2026) and the maker\'s own comparison page says to expect rough edges.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The video itself comes from an external AI video model that you choose and pay for separately. CozyClay prepares the input; PromptQuorum has not checked how well any model follows it.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Overview',
        content: [
          '**CozyClay is a browser-based 3D "previs" studio: you plan a shot in 3D first and let an AI video model render it afterwards.**',
          'The project is made by Doyun (GitHub user HaD0Yun); the README credits "Made by Doyun Ha". It is published under AGPL-3.0-or-later. Release 3.3.10 came out on 14 December 2026 and the last commit on main was on 22 December 2026, so development is ongoing and no stale-project warning applies. The repository was created in July 2026.',
          'This review covers CozyClay Studio, the free open-source editor in this repository. The README and the maker\'s home page describe CozyClay Desktop as a separate Mac app with a canvas, an agent and your existing AI video accounts; the home page lists it as early access, Mac only and limited to 200 creators. PromptQuorum read those pages but does not review Desktop.',
          'The maker describes a four-step flow. Stage: build the set from buildings, props, lights and cube-figure actors, by hand or by telling the agent. Move: say what happens in a sentence, and the agent turns it into motion and tests that the feet do not slide and the hands stay on what they hold; per the changelog, a motion writer model writes the spec and a deterministic engine makes every frame. Shoot: place shots on the timeline, run the camera along a rail or have it follow an actor, and check the framing through the lens. Export: hand the shot to a video model.',
          'The README says File › Export gives three files: an AI video reference (a zip with a reference video made of light mosaic frames and blur, plus a prompt that describes each shot\'s action), a depth video and an mp4. Holding Alt also gives a keyframe pack, still images of depth and normals, a storyboard sheet plus an OTIO list of cuts. Each edit, agent changes included, is a single undo step.',
          'According to the changelog, release 3.3.0 (24 November 2026) added the AI video reference export, a cube figure in place of the earlier X Bot mesh and the toon look by default, and removed Storyboard projects. The README says a video model copies whatever the reference shows, stiff cube-figure poses included, so the reference hides the figure and keeps the camera, the cuts and the blocking.',
          'These descriptions are maker statements. PromptQuorum has not run the app and has not checked the motion quality, the export quality or how well AI video models follow the exported shots.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'How to Get It',
        content: [
          '**You can use CozyClay in the browser, install it from a macOS or Windows download, or start it with one npx command.**',
          'The maker\'s site offers CozyClay.dmg for macOS (macOS 12 or later; the macOS release page says it is signed and notarized) and CozyClay-Setup.exe for Windows. The first start downloads CozyClay and can take a few minutes. The Windows installer is not code-signed, so Windows shows "Windows protected your PC" and you choose More info, then Run anyway; per its release page it installs for the current user and brings its own Node.js. The studio opens in your browser at a local address (127.0.0.1:5180/app/ on the npx route). Run any installer only if you trust where you downloaded it; PromptQuorum has not scanned or run the file.',
        ],
        columns: ['Platform', 'How to get it'],
        rows: [
          { 'Platform': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', 'How to get it': 'Download CozyClay.dmg (macOS 12+)' },
          { 'Platform': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', 'How to get it': 'Download CozyClay-Setup.exe (not code-signed)' },
          { 'Platform': '[Linux / any OS](https://github.com/HaD0Yun/CozyClay#readme)', 'How to get it': 'Run npx cozyclay (Node.js 22.19+, Chromium)' },
          { 'Platform': '[Hosted web studio](https://cozyclay.org/app/)', 'How to get it': 'Open the studio in a tab, no install' },
        ],
        note: 'The README documents the npx route for Linux, and the maker\'s install dialog has a Linux tab with Node.js and npx; no Linux installer is listed. The hosted web studio is the maker\'s online copy of the studio; per the privacy page it records session replays of what is on screen, with typed inputs and the agent conversation masked (see Privacy and Data Flow).',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        content: [
          '**CozyClay needs a Chromium-based browser and, for the npx route, Node.js 22.19 or newer; it needs no GPU, Python or model download.**',
          'Those requirements come from the README. The maker\'s comparison page says Safari and Firefox are not supported. No RAM or disk figures are published, and PromptQuorum did not measure resource use.',
        ],
        columns: ['Item', 'Stated figure'],
        rows: [
          { 'Item': 'Browser', 'Stated figure': 'Chromium-based (no Safari or Firefox)' },
          { 'Item': 'Node.js', 'Stated figure': '22.19 or newer (npx route)' },
          { 'Item': 'GPU', 'Stated figure': 'Not needed (README)' },
          { 'Item': 'Python / model download', 'Stated figure': 'Not needed (README)' },
          { 'Item': 'macOS installer', 'Stated figure': 'macOS 12 or later (site)' },
          { 'Item': 'RAM / disk', 'Stated figure': 'Not stated' },
          { 'Item': 'Network', 'Stated figure': 'First start downloads CozyClay; agent needs it' },
        ],
        note: 'Agent features need a model provider (a ChatGPT sign-in or your own API key) and therefore network access. The AI video model that renders the final clip is separate.',
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**CozyClay\'s core is a 3D editor for staging a shot, plus three ways to direct it with AI.** All items below are maker claims from the website and README.',
        ],
        items: [
          'Build the set from buildings, props, lights and cube-figure actors, by hand or by telling the agent.',
          'Say what happens in a sentence; per the README the agent turns it into motion and tests that the feet do not slide and the hands stay on what they hold. The changelog says a motion writer model writes the spec and a deterministic engine makes every frame.',
          'Place shots on the timeline, run the camera along a rail or have it follow an actor, and frame each one through the lens.',
          'Export an AI video reference (a zip with a reference video made of light mosaic frames and blur, plus a prompt that describes each shot\'s action), a depth video and an mp4; holding Alt also gives a keyframe pack, still images of depth and normals, a storyboard sheet plus an OTIO list of cuts.',
          'Viewport controls, per the Studio page: right-drag to look around, right mouse button plus W, A, S, D to walk and Q or E to crane down or up, middle-drag to pan, Alt-drag to orbit the selection, scroll to dolly, W, E and R for the move, rotate and scale tools, F to frame the selection.',
          'An agent panel (Cmd/Ctrl+B) where you sign in with ChatGPT or use your own key for Anthropic, OpenAI, Gemini, MiniMax, OpenRouter or CLIProxyAPI.',
          'An MCP server (npx -y cozyclay mcp) for Claude Desktop, Claude Code, Cursor or any MCP client. Per the MCP README it works live with the editor open, or in memory without a browser for scene, camera, prompt and project-file tools.',
          'A terminal interface (cclay live status --wait) for coding agents that drive a running studio with JSON in and out; every change is one undo step.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**CozyClay collects usage analytics by default that it describes as anonymous, says it never collects project content or prompt text, and lets you switch the analytics off.**',
          'According to the privacy page (effective 18 November 2026), the website uses PostHog (US Cloud) and Cloudflare Web Analytics, with no cookies, and it respects Do-Not-Track; PostHog keeps a random pseudonymous identifier in the browser\'s localStorage, and the country comes from GeoIP at ingest. The hosted web studio (/app/) records anonymous session replays: the screen with the 3D viewport sampled at a low frame rate, with inputs and the agent conversation masked and no console or network contents. The landing page and the npm package never record replays. The npm package stores one random installation identifier in a local state file and sends bucketed events such as first launch, session length and action counts. Prompt text, asset and file names, project content and local paths are not collected, according to the page; for a prompt sent to the agent, a length bucket and a similarity grade computed against the previous prompt leave the device.',
          'You can opt out with cclay telemetry off, the COZYCLAY_TELEMETRY=0 environment variable, DO_NOT_TRACK=1 or the toggle in the studio top bar. Source checkouts, forks, development servers, CI and tests send nothing, per the maker.',
          'Agent and model features send your requests to the provider you connect, under that provider\'s terms. The privacy page names PostHog (US Cloud) and Cloudflare (Web Analytics) for the website and, for a hosted motion demo, Google sign-in, Cloudflare R2 storage and Cloudflare Turnstile; the demo receives your Google account\'s email address and basic profile and keeps your prompt and the generated result for up to 30 days, and the page says it is not open to the public right now. PromptQuorum found no company name, address or governing law on the maker\'s pages or in the README, read on 23 December 2026.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        content: [
          '**CozyClay fits people who want to plan an AI video shot before paying to generate it.**',
        ],
        items: [
          'Video creators who want the same blocking, timing and camera on every take of an AI video model.',
          'Developers and agent users who want an assistant to edit a 3D scene through MCP or a terminal interface.',
          'People who want free, open-source previs that, per the README, runs in a browser tab without a GPU.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What PromptQuorum Could Not Verify',
        content: [
          '**CozyClay is a poor fit in some situations, and several details remain unverified.**',
        ],
        items: [
          'Not a fit: anyone who needs photoreal rendering or lighting design. The maker says the output is a flat clay pass on purpose.',
          'Not a fit: Safari or Firefox users, because the maker says only Chromium browsers are supported.',
          'Not a fit: anyone who wants a finished video from one tool. An external AI video model renders the final clip and has its own cost.',
          'Not a fit: organizations that cannot use AGPL-licensed software. Per LICENSING.md, modified versions offered over a network must provide their source. This summary of the license is not legal advice.',
          'Unverified: motion quality, collision checks and export quality, including the 3.3 motion writer; the changelog itself lists known limits, such as a motion taking minutes. PromptQuorum has not run the app.',
          'Unverified: which video models follow the exported shots well. The maker\'s site shows Seedance 2.5 examples and says the exports are designed for Seedance, Kling and Veo; no independent test was found.',
          'Unverified: which version the installers run. The Windows release notes say the installer always starts the newest CozyClay.',
          'Unverified: the company or country behind the project. PromptQuorum found no company name, address or governing law on the maker\'s home, Studio, privacy and comparison pages or on its [greybox-to-video](https://cozyclay.org/greybox-to-video/), [seedance-camera-control](https://cozyclay.org/seedance-camera-control/) and [ai-video-canvas](https://cozyclay.org/ai-video-canvas/) pages, in the README, LICENSING.md or CLA.md (read on 23 December 2026); the README credits "Made by Doyun Ha".',
          'Unverified: independent reviews or user numbers. The third-party pages PromptQuorum read ([Stork](https://www.stork.ai/en/cozyclay-3-0), [MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) and a README mirror on [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)) predate release 3.3.0 or repeat the maker\'s material, so none counted as an independent test of the current version; the maker\'s own comparison page was not treated as independent either.',
          'Unverified: stability. The repository was created in July 2026, and the maker\'s page says to expect rough edges and a fast-moving changelog.',
          'Unverified: how stiff motion looks in video models. A [Stork blog post](https://www.stork.ai/blog/the-free-ai-previz-tool-that-fixes-shot-chaos) from October 2026, before release 3.3.0, warns that feeding rigid 3D proxy animation into video models can give stiff, robotic motion, and the README says the 3.3 reference export hides the figure for that reason. PromptQuorum has not tested either claim.',
          'Note: contributors sign a CLA that, per CLA.md, lets the maintainer license contributions under other terms, including proprietary ones; CLA.md says the public source stays available under an open-source license while the project is maintained, and LICENSING.md says it stays available under an open-source license.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay vs Alternatives',
        itemHeadings: true,
        content: [
          '**CozyClay is a free, open-source previs tool for browsers; PromptQuorum has not compared it with the alternatives hands-on.** The alternatives below come from the maker\'s own comparison page, so treat the descriptions as the maker\'s view, not an independent test.',
        ],
        columns: ['Tool', 'Noted in sources'],
        rows: [
          { 'Tool': 'CozyClay', 'Noted in sources': 'Free under AGPL-3.0; browser; export for video models' },
          { 'Tool': 'Blender', 'Noted in sources': 'Free; GPL; desktop; manual render of a clay pass' },
          { 'Tool': 'Unreal Engine', 'Noted in sources': 'Free for previs; source available; large install' },
          { 'Tool': 'Previs Pro', 'Noted in sources': 'Paid; iPad, iPhone and Mac app' },
          { 'Tool': 'FrameForge', 'Noted in sources': 'Paid; desktop; storyboard and previs teams' },
          { 'Tool': 'Cine Tracer', 'Noted in sources': 'Paid; desktop on Steam; real-time lighting' },
          { 'Tool': 'Higgsfield 3D Jutsu', 'Noted in sources': 'Subscription; browser; feeds Higgsfield\'s own generators' },
          { 'Tool': 'Storyflow', 'Noted in sources': 'Free tier and paid plans; browser; 2D overhead blocking' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Is CozyClay free?',
            a: 'Yes, for the Studio: free to use and self-host under the AGPL\'s conditions (see the license answer). CozyClay Studio is free and open source under AGPL-3.0-or-later, the maker\'s home page calls it free and open source, and PromptQuorum found no paid Studio plan on the maker\'s pages. The AI video model you hand shots to is separate and may charge per generation, the agent panel needs a model provider account or key, and CozyClay Desktop is a separate product.',
          },
          {
            q: 'Does CozyClay generate the video itself?',
            a: 'No. CozyClay prepares the shot: a first frame, a greybox reference clip, camera data and a prompt. An external AI video model, such as Seedance 2.5 in the maker\'s demos, renders the final video.',
          },
          {
            q: 'How do I install CozyClay?',
            a: 'Download CozyClay.dmg for macOS or CozyClay-Setup.exe for Windows from the maker\'s site, run npx cozyclay in a Chromium browser with Node.js 22.19 or newer, or open the hosted web studio at [cozyclay.org/app](https://cozyclay.org/app/). The Windows installer is not code-signed, so Windows shows a warning.',
          },
          {
            q: 'Can Claude or Cursor control CozyClay?',
            a: 'Yes, per the maker. Add the MCP server with the command npx -y cozyclay mcp to Claude Desktop, Claude Code, Cursor or another MCP client. With the studio open, tool calls drive the visible viewport; without it, some tools run in memory.',
          },
          {
            q: 'What data does CozyClay collect?',
            a: 'By default it collects bucketed usage analytics through PostHog, which the maker describes as anonymous, with a random installation identifier, and says it never collects prompt text, file names or project content. The hosted web studio also records session replays of what is on screen (typed inputs and the agent conversation are masked). You can opt out of the npm package analytics with cclay telemetry off or DO_NOT_TRACK=1.',
          },
          {
            q: 'Which browsers does CozyClay support?',
            a: 'Chromium-based browsers only, according to the maker; its comparison page says Safari and Firefox are not supported. The npx route also needs Node.js 22.19 or newer.',
          },
          {
            q: 'Does CozyClay need a GPU?',
            a: 'No, per the README: no GPU, Python or model download is needed. No RAM or disk figures are published, and PromptQuorum did not measure resource use.',
          },
          {
            q: 'What can CozyClay export?',
            a: 'Per the README, File › Export gives an AI video reference (a zip with a reference video made of light mosaic frames and blur, plus a prompt that describes each shot\'s action), a depth video and an mp4. Holding Alt also gives a keyframe pack, still images of depth and normals, a storyboard sheet plus an OTIO list of cuts. Storyboard projects were removed in release 3.3.0.',
          },
          {
            q: 'Which model providers does the agent panel work with?',
            a: 'According to the README, you sign in with ChatGPT or use your own key for Anthropic, OpenAI, Gemini, MiniMax, OpenRouter or CLIProxyAPI. The panel needs network access, and requests go to the provider you connect under that provider\'s terms.',
          },
          {
            q: 'What license does CozyClay use?',
            a: 'AGPL-3.0-or-later, per LICENSING.md. Modified versions offered over a network must provide their source, so ask your legal team if your organization restricts AGPL software. Contributors sign a CLA that lets the maintainer offer additional license terms. This summary of the license is not legal advice.',
          },
          {
            q: 'Has PromptQuorum tested CozyClay?',
            a: 'No. This review rests on the maker\'s website, the GitHub repository, the release pages and the privacy page. Motion quality, export quality and how well video models follow the exported shots remain unverified.',
          },
          {
            q: 'Is CozyClay actively developed?',
            a: 'Release 3.3.10 appeared on 14 December 2026 and the last commit on main was on 22 December 2026 (read on 23 December 2026). The repository was created in July 2026, and the maker\'s comparison page says to expect rough edges.',
          },
          {
            q: 'How do I move the camera in CozyClay Studio?',
            a: 'Per the maker\'s Studio page: right-drag to look around, hold the right mouse button and press W, A, S or D to walk and Q or E to crane down or up, middle-drag to pan, Alt-drag to orbit the selection, scroll to dolly and F to frame the selection. W, E and R switch between the move, rotate and scale tools, and Ctrl or Cmd plus Z undoes.',
          },
          {
            q: 'What is the difference between CozyClay Studio and CozyClay Desktop?',
            a: 'Studio is the free open-source 3D previs editor that runs in a Chromium browser and is the subject of this review. According to the README and the maker\'s home page, Desktop is a separate Mac app with a canvas, an agent and your existing AI video accounts; it is in early access, limited to 200 creators, with Windows planned. PromptQuorum has not reviewed Desktop.',
          },
          {
            q: 'Where is the CozyClay GitHub repository, and is Cozy Clay the same project?',
            a: 'The repository is [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) on GitHub, under AGPL-3.0, and the README credits Doyun Ha. The maker writes the name as one word, CozyClay; pages that write it as Cozy Clay, such as the [MindStudio article](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/), describe this same tool. The address [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) redirects to this repository (read on 23 December 2026).',
          },
          {
            q: 'What changed in CozyClay 3.0 and 3.3?',
            a: 'According to the changelog, release 3.0.0 (19 October 2026) replaced generated motion with a motion spec that a deterministic compiler bakes frame by frame, and removed the earlier motion-generation backend. Release 3.3.0 (24 November 2026) added the AI video reference export, a motion writer model with a deterministic engine, a cube figure in place of the X Bot mesh and the toon look by default, and removed Storyboard projects. The latest release is 3.3.10 (14 December 2026).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**CozyClay is worth a look if you use AI video models and want to fix staging and camera before paying for a generation.**',
          'On paper it covers a lot for a free tool: a 3D stage, an agent that turns a sentence into motion, shots and camera rails, an AI video reference export, an agent panel, an MCP server and installers for macOS and Windows. Development is active, with release 3.3.10 on 14 December 2026 and a commit on 22 December 2026.',
          'The trade-offs are real. According to the maker, the project is young, runs in Chromium browsers only and produces flat clay-style output on purpose; it also relies on an external video model for the final result. Usage analytics, described by the maker as anonymous, are on by default, the hosted web studio records session replays of what is on screen (typed inputs and the agent conversation are masked), and PromptQuorum could not find a company name, address or country on the maker\'s pages. PromptQuorum has not tested the app, so try it on a small scene and check the export in your video model before relying on it.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[CozyClay website](https://cozyclay.org) — Studio and Desktop, install options, early access, read on 23 December 2026.',
          '[CozyClay Studio page](https://cozyclay.org/studio/) — viewport controls and Studio features, read on 23 December 2026.',
          '[CozyClay privacy page](https://cozyclay.org/privacy/) — analytics, session replays, opt-out, what is not collected, hosted demo, effective 18 November 2026, read on 23 December 2026.',
          '[CozyClay previs-software comparison](https://cozyclay.org/previs-software/) — maker\'s comparison of previs tools and stated limits, read on 23 December 2026.',
          '[CozyClay GitHub repository](https://github.com/HaD0Yun/CozyClay) — repository, license, creation date and last commit, read on 23 December 2026.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — quick start, features, export, agent surfaces and MCP configuration, read on 23 December 2026.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — releases 3.0.0 to 3.3.10, removed features and known limits, read on 23 December 2026.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later and the earlier GPL-3.0-or-later history, read on 23 December 2026.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — contributor license agreement, read on 23 December 2026.',
          '[Analytics and privacy disclosure](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — full list of collected events, read on 23 December 2026.',
          '[MCP README](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — live and no-editor MCP modes, read on 23 December 2026.',
          '[Release v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — latest release and its date, read on 23 December 2026.',
          '[Windows installer release](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe and the code-signing note, read on 23 December 2026.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg, read on 23 December 2026.',
          '[npm package](https://www.npmjs.com/package/cozyclay) — latest published version, read on 23 December 2026.',
          '[Stork: CozyClay 3.0](https://www.stork.ai/en/cozyclay-3-0) — third-party product page, read on 23 December 2026; not treated as an independent test.',
          '[Stork blog: The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/the-free-ai-previz-tool-that-fixes-shot-chaos) — third-party article from October 2026 (before release 3.3.0) on stiff proxy motion, read on 23 December 2026.',
          '[MindStudio: CozyClay, a free 3D previz tool](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — third-party article from October 2026, read on 23 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenMontage Review](/power-local-llm/openmontage-review) — Open-source agentic video production: your AI coding assistant researches, scripts, generates and renders finished videos.',
          '[web-search-mcp Review](/power-local-llm/web-search-mcp-review) — Web search tool access for local LLMs through a locally hosted MCP server.',
          '[LocalMCP Review](/power-local-llm/localmcp-review) — Mac App Store app that runs a local MCP server so your AI client can search Mail, Calendar, Contacts, Reminders and Notes.',
          '[Image and Video Tools Compared](/power-local-llm/local-llm-images-video-compared) — the category comparison for image and video tools.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-de.webp',
    title: 'CozyClay-Rezension: kostenloses Previs-Studio im Browser für KI-Video, mit MCP-Server',
    seoTitle: 'CozyClay-Rezension: Previs im Browser für KI-Video, MCP',
    intro:
      'CozyClay ist ein kostenloses Open-Source-3D-Previs-Studio, das in einem Browser-Tab läuft. Sie blocken eine Szene, posieren Figuren, setzen Kamera und Schnitte und exportieren den Shot für ein KI-Videomodell als Referenzvideo mit Prompt, als Tiefenvideo oder als mp4. Diese Rezension stützt sich auf die Website des Entwicklers, das GitHub-Repository, die Release-Seiten und die Datenschutzseite, gelesen am 23. Dezember 2026, und behandelt das kostenlose Studio, nicht die separate App CozyClay Desktop. PromptQuorum hat die App nicht selbst getestet.',
    metaDescription:
      'CozyClay ist ein kostenloses Open-Source-3D-Previs-Studio im Browser, das Shots für KI-Videomodelle exportiert, mit MCP-Server. Installation, Datenschutz.',
    twitterDescription:
      'CozyClay blockt Szenen in 3D im Browser und exportiert Shots für KI-Videomodelle. Kostenlos, AGPL, mit MCP-Server für Claude und Cursor.',
    audience:
      'Videoschaffende mit KI-Videomodellen, Entwickler, die Werkzeuge per MCP steuern, und Teams, die kostenlose Previs-Software prüfen',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'CozyClay Rezension',
      'CozyClay MCP',
      'kostenlose Previs-Software',
      'Previs im Browser',
      'Greybox zu KI-Video',
      'CozyClay installieren',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay ist ein kostenloses Open-Source-3D-Previs-Studio (AGPL), das in einem Chromium-Browser läuft und Shots für KI-Videomodelle vorbereitet.** Es hat einen MCP-Server für Assistenten wie Claude Code. Diese Rezension behandelt das Studio, nicht CozyClay Desktop, und PromptQuorum hat es nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was ist CozyClay, und für wen ist es gedacht?',
        answer:
          'CozyClay ist ein browserbasiertes 3D-Studio, mit dem Sie einen Videoshot planen, bevor Sie ein KI-Videomodell dafür bezahlen. Es eignet sich für Menschen, die Inszenierung, Kamera und Timing selbst festlegen möchten und ein junges Open-Source-Projekt nutzen können.',
        bullets: [
          'Läuft in einem Chromium-Browser; macOS-.dmg, Windows-Installer oder npx cozyclay mit Node.js 22.19+.',
          'Preis: kostenlos; Lizenz AGPL-3.0-or-later.',
          'Exportiert eine KI-Video-Referenz (ZIP mit Referenzvideo und Prompt), ein Tiefenvideo und eine mp4; mit gedrückter Alt-Taste kommen Keyframe-Paket, Tiefen- und Normalenbilder, ein Storyboard-Bogen und eine OTIO-Schnittliste hinzu.',
          'MCP-Server und Agenten-Panel lassen Assistenten die Szene live bearbeiten.',
          'Nutzungsstatistik, die der Entwickler als anonym beschreibt, ist standardmäßig an und lässt sich abschalten; das gehostete Web-Studio zeichnet zusätzlich Sitzungen mit dem Bildschirminhalt auf (Eingaben und Agenten-Unterhaltung sind maskiert).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Überblick', anchor: 'overview' },
      { label: 'So bekommen Sie die App', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was PromptQuorum nicht überprüfen konnte', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'CozyClay lässt Sie im Browser eine 3D-Szene blocken, Figuren posieren und Kamerafahrten setzen und den Shot dann als Bild, Referenzclip und Prompt für ein KI-Videomodell exportieren.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie es sich als kostenlose Greybox-Probebühne für KI-Video vor: Sie legen fest, wo alle stehen und wohin die Kamera fährt, bevor Sie für eine Generierung zahlen. Die App erzeugt das fertige Video nicht; das übernimmt ein externes Videomodell.',
          },
        ],
        items: [
          'Kostenlos und Open Source unter AGPL-3.0-or-later; die Startseite des Entwicklers nennt das Studio kostenlos und Open Source, und PromptQuorum fand auf den Seiten des Entwicklers keinen kostenpflichtigen Studio-Tarif.',
          'Läuft in einem Chromium-Browser. Für macOS gibt es eine .dmg, für Windows einen .exe-Installer, auf jeder Plattform funktioniert npx cozyclay mit Node.js 22.19 oder neuer, und ein gehostetes Web-Studio ist unter [cozyclay.org/app](https://cozyclay.org/app/) offen.',
          'Ein MCP-Server (npx -y cozyclay mcp) lässt Claude Desktop, Claude Code, Cursor und andere MCP-Clients die Szene bearbeiten.',
          'Nutzungsstatistik, die der Entwickler als anonym beschreibt, ist standardmäßig an; Abschalten mit cclay telemetry off oder DO_NOT_TRACK=1. Das gehostete Web-Studio zeichnet zusätzlich Sitzungen mit dem Bildschirminhalt auf (Eingaben und Agenten-Unterhaltung sind maskiert).',
          'PromptQuorum hat die App nicht getestet. Das Projekt ist jung (Repository im Juli 2026 angelegt, aktuelles Release 3.3.10 am 14. Dezember 2026), und die Vergleichsseite des Entwicklers weist selbst auf Ecken und Kanten hin.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das Video selbst stammt von einem externen KI-Videomodell, das Sie selbst auswählen und separat bezahlen. CozyClay bereitet die Eingabe vor; PromptQuorum hat nicht geprüft, wie gut ein Modell ihr folgt.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Überblick',
        content: [
          '**CozyClay ist ein browserbasiertes 3D-„Previs“-Studio: Sie planen einen Shot zuerst in 3D und lassen ihn danach von einem KI-Videomodell rendern.**',
          'Das Projekt stammt von Doyun (GitHub-Nutzer HaD0Yun); das README nennt „Made by Doyun Ha“. Es steht unter AGPL-3.0-or-later. Release 3.3.10 erschien am 14. Dezember 2026, und der letzte Commit auf main stammt vom 22. Dezember 2026; die Entwicklung läuft also weiter, und eine Warnung vor einem veralteten Projekt entfällt. Das Repository wurde im Juli 2026 angelegt.',
          'Diese Rezension behandelt CozyClay Studio, den kostenlosen Open-Source-Editor in diesem Repository. README und Startseite des Entwicklers beschreiben CozyClay Desktop als getrennte Mac-App mit Canvas, Agent und Ihren bestehenden KI-Video-Konten; die Startseite führt sie als Early Access, nur für Mac und begrenzt auf 200 Kreative. PromptQuorum hat diese Seiten gelesen, bespricht Desktop aber nicht.',
          'Der Entwickler beschreibt einen vierstufigen Ablauf. Bühne: Das Set aus Gebäuden, Requisiten, Lichtern und Würfelfiguren-Darstellern bauen, von Hand oder per Auftrag an den Agenten. Bewegung: In einem Satz sagen, was passiert; der Agent macht daraus Bewegung und prüft, dass die Füße am Boden bleiben und die Hände an dem, was sie halten; laut Changelog schreibt ein Bewegungs-Modell die Spezifikation, und eine deterministische Engine erzeugt jedes Bild. Dreh: Shots auf die Zeitleiste legen, eine Schiene für die Kamera verlegen oder einem Darsteller folgen und durch das Objektiv blicken. Export: Den Shot an ein Videomodell übergeben.',
          'Laut README liefert Datei › Export drei Dateien: eine KI-Video-Referenz (ZIP mit einem Referenzvideo aus Mosaik und Unschärfe und einem Prompt mit der Aktion jedes Shots), ein Tiefenvideo und eine mp4. Mit gedrückter Alt-Taste kommen ein Keyframe-Paket, Tiefen- und Normalenbilder, ein Storyboard-Bogen und eine OTIO-Schnittliste hinzu. Jede Änderung, auch jede des Agenten, ist ein einziger Undo-Schritt.',
          'Laut Changelog brachte Release 3.3.0 (24. November 2026) den KI-Video-Referenz-Export, eine Würfelfigur anstelle des früheren X-Bot-Meshs und den Toon-Look als Standard, und entfernte Storyboard-Projekte. Das README sagt, ein Videomodell kopiere alles, was die Referenz zeigt, auch steife Würfelfiguren-Posen; deshalb blende die Referenz die Figur aus und behalte Kamera, Schnitte und Blocking.',
          'Diese Beschreibungen sind Aussagen des Entwicklers. PromptQuorum hat die App nicht ausgeführt und weder die Bewegungsqualität noch die Exportqualität geprüft, ebenso wenig, wie gut KI-Videomodelle den exportierten Shots folgen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'So bekommen Sie die App',
        content: [
          '**Sie können CozyClay im Browser nutzen, über einen Download für macOS oder Windows installieren oder mit einem einzigen npx-Befehl starten.**',
          'Die Website des Entwicklers bietet CozyClay.dmg für macOS (macOS 12 oder neuer; laut Release-Seite signiert und notarisiert) und CozyClay-Setup.exe für Windows an. Beim ersten Start wird CozyClay heruntergeladen, das kann einige Minuten dauern. Der Windows-Installer ist nicht code-signiert, daher zeigt Windows „Der Computer wurde durch Windows geschützt“ an; wählen Sie Weitere Informationen und dann Trotzdem ausführen; laut Release-Seite installiert er für den aktuellen Benutzer und bringt sein eigenes Node.js mit. Das Studio öffnet sich im Browser unter einer lokalen Adresse (beim npx-Weg 127.0.0.1:5180/app/). Führen Sie einen Installer nur aus, wenn Sie der Download-Quelle vertrauen; PromptQuorum hat die Datei weder gescannt noch ausgeführt.',
        ],
        columns: ['Plattform', 'So bekommen Sie sie'],
        rows: [
          { 'Plattform': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', 'So bekommen Sie sie': 'CozyClay.dmg herunterladen (macOS 12+)' },
          { 'Plattform': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', 'So bekommen Sie sie': 'CozyClay-Setup.exe laden (nicht code-signiert)' },
          { 'Plattform': '[Linux / jedes System](https://github.com/HaD0Yun/CozyClay#readme)', 'So bekommen Sie sie': 'npx cozyclay ausführen (Node.js 22.19+, Chromium)' },
          { 'Plattform': '[Gehostetes Web-Studio](https://cozyclay.org/app/)', 'So bekommen Sie sie': 'Studio im Tab öffnen, ohne Installation' },
        ],
        note: 'Das README beschreibt den npx-Weg für Linux, und der Installationsdialog des Entwicklers hat einen Linux-Tab mit Node.js und npx; ein Linux-Installer wird nicht aufgeführt. Das gehostete Web-Studio ist die Online-Kopie des Studios auf der Website des Entwicklers; laut Datenschutzseite zeichnet es zusätzlich Sitzungen mit dem Bildschirminhalt auf, wobei Eingaben und Agenten-Unterhaltung maskiert sind (siehe Datenschutz und Datenfluss).',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        content: [
          '**CozyClay braucht einen Chromium-basierten Browser und für den npx-Weg Node.js 22.19 oder neuer; eine GPU, Python oder ein Modell-Download sind nicht nötig.**',
          'Diese Anforderungen stammen aus dem README. Die Vergleichsseite des Entwicklers nennt Safari und Firefox als nicht unterstützt. Angaben zu RAM oder Speicherplatz gibt es nicht, und PromptQuorum hat den Ressourcenbedarf nicht gemessen.',
        ],
        columns: ['Punkt', 'Angegebener Wert'],
        rows: [
          { 'Punkt': 'Browser', 'Angegebener Wert': 'Chromium-basiert (kein Safari oder Firefox)' },
          { 'Punkt': 'Node.js', 'Angegebener Wert': '22.19 oder neuer (npx-Weg)' },
          { 'Punkt': 'GPU', 'Angegebener Wert': 'Nicht nötig (README)' },
          { 'Punkt': 'Python / Modell-Download', 'Angegebener Wert': 'Nicht nötig (README)' },
          { 'Punkt': 'macOS-Installer', 'Angegebener Wert': 'macOS 12 oder neuer (Website)' },
          { 'Punkt': 'RAM / Speicher', 'Angegebener Wert': 'Nicht angegeben' },
          { 'Punkt': 'Netzwerk', 'Angegebener Wert': 'Erster Start lädt CozyClay; Agent braucht es' },
        ],
        note: 'Agentenfunktionen brauchen einen Modellanbieter (eine ChatGPT-Anmeldung oder Ihren eigenen API-Schlüssel) und damit Netzwerkzugang. Das KI-Videomodell, das den fertigen Clip rendert, ist getrennt.',
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**Der Kern von CozyClay ist ein 3D-Editor zum Inszenieren eines Shots, dazu kommen drei Wege, ihn mit KI zu steuern.** Alle Punkte unten sind Aussagen des Entwicklers von der Website und aus dem README.',
        ],
        items: [
          'Das Set aus Gebäuden, Requisiten, Lichtern und Würfelfiguren-Darstellern bauen, von Hand oder per Auftrag an den Agenten.',
          'In einem Satz sagen, was passiert; laut README macht der Agent daraus Bewegung und prüft, dass die Füße am Boden bleiben und die Hände an dem, was sie halten. Laut Changelog schreibt ein Bewegungs-Modell die Spezifikation, und eine deterministische Engine erzeugt jedes Bild.',
          'Shots auf die Zeitleiste legen, eine Schiene für die Kamera verlegen oder einem Darsteller folgen und durch das Objektiv blicken, um jeden Shot einzurichten.',
          'Eine KI-Video-Referenz exportieren (ZIP mit einem Referenzvideo aus Mosaik und Unschärfe und einem Prompt mit der Aktion jedes Shots), dazu ein Tiefenvideo und eine mp4; mit gedrückter Alt-Taste kommen Keyframe-Paket, Tiefen- und Normalenbilder, ein Storyboard-Bogen und eine OTIO-Schnittliste hinzu.',
          'Viewport-Steuerung laut Studio-Seite: Rechtsklick-Ziehen zum Umsehen, rechte Maustaste plus W, A, S, D zum Gehen und Q oder E zum Absenken oder Anheben (Kran), Ziehen mit der mittleren Taste zum Schwenken, Alt-Ziehen zum Umkreisen der Auswahl, Scrollen für den Dolly, W, E und R für Verschieben, Drehen und Skalieren, F zum Einpassen der Auswahl.',
          'Ein Agenten-Panel (Cmd/Strg+B), in dem Sie sich mit ChatGPT anmelden oder Ihren eigenen Schlüssel für Anthropic, OpenAI, Gemini, MiniMax, OpenRouter oder CLIProxyAPI verwenden.',
          'Ein MCP-Server (npx -y cozyclay mcp) für Claude Desktop, Claude Code, Cursor oder jeden MCP-Client. Laut MCP-README arbeitet er live mit geöffnetem Editor oder im Speicher ohne Browser für Szenen-, Kamera-, Prompt- und Projektdatei-Werkzeuge.',
          'Eine Terminal-Schnittstelle (cclay live status --wait) für Coding-Agenten, die ein laufendes Studio mit JSON ein und aus steuern; jede Änderung ist ein Rückgängig-Schritt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**CozyClay erhebt standardmäßig Nutzungsstatistiken, die nach Angabe des Entwicklers anonym sind, erhebt nach eigener Aussage nie Projektinhalte oder Prompt-Texte und lässt die Statistik abschalten.**',
          'Laut Datenschutzseite (gültig ab 18. November 2026) nutzt die Website PostHog (US Cloud) und Cloudflare Web Analytics, ohne Cookies, und sie beachtet Do-Not-Track; PostHog legt eine zufällige pseudonyme Kennung im localStorage des Browsers ab, und das Land stammt aus GeoIP beim Erfassen. Das gehostete Web-Studio (/app/) zeichnet anonyme Sitzungen auf: den Bildschirminhalt mit dem 3D-Viewport in niedriger Bildrate, wobei Eingaben und die Agenten-Unterhaltung maskiert sind und weder Konsole noch Netzwerkinhalte erfasst werden. Die Startseite und das npm-Paket zeichnen nie Sitzungen auf. Das npm-Paket speichert eine zufällige Installationskennung in einer lokalen Statusdatei und sendet gebündelte Ereignisse wie ersten Start, Sitzungsdauer und Aktionszahlen. Prompt-Text, Asset- und Dateinamen, Projektinhalt und lokale Pfade werden laut Seite nicht erfasst; für einen an den Agenten gesendeten Prompt verlassen eine Längenklasse und eine Ähnlichkeitsstufe gegenüber dem vorherigen Prompt das Gerät.',
          'Sie können mit cclay telemetry off, der Umgebungsvariable COZYCLAY_TELEMETRY=0, DO_NOT_TRACK=1 oder dem Schalter in der oberen Leiste des Studios widersprechen. Quellcode-Checkouts, Forks, Entwicklungsserver, CI und Tests senden laut Entwickler nichts.',
          'Agenten- und Modellfunktionen senden Ihre Anfragen an den Anbieter, den Sie verbinden, nach dessen Bedingungen. Die Datenschutzseite nennt für die Website PostHog (US Cloud) und Cloudflare (Web Analytics) und für eine gehostete Bewegungs-Demo Google-Anmeldung, Cloudflare R2 als Speicher und Cloudflare Turnstile; die Demo erhält die E-Mail-Adresse und das Basisprofil Ihres Google-Kontos und behält Ihren Prompt und das Ergebnis bis zu 30 Tage, und laut Seite ist sie derzeit nicht öffentlich zugänglich. PromptQuorum fand auf den Seiten des Entwicklers und im README keinen Firmennamen, keine Adresse und kein anwendbares Recht (gelesen am 23. Dezember 2026).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        content: [
          '**CozyClay passt zu Menschen, die einen KI-Videoshot planen möchten, bevor sie für die Generierung bezahlen.**',
        ],
        items: [
          'Videoschaffende, die bei jedem Take eines KI-Videomodells dieselbe Anordnung, dasselbe Timing und dieselbe Kamera wollen.',
          'Entwickler und Agenten-Nutzer, die einen Assistenten per MCP oder Terminal-Schnittstelle eine 3D-Szene bearbeiten lassen möchten.',
          'Menschen, die kostenlose Open-Source-Previs wollen, die laut README ohne GPU in einem Browser-Tab läuft.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was PromptQuorum nicht überprüfen konnte',
        content: [
          '**CozyClay passt in manchen Fällen nicht, und mehrere Details sind ungeprüft.**',
        ],
        items: [
          'Nicht geeignet: wer fotorealistisches Rendering oder Lichtgestaltung braucht. Laut Entwickler ist die Ausgabe bewusst ein flacher Clay-Durchgang.',
          'Nicht geeignet: Nutzer von Safari oder Firefox, denn laut Entwickler werden nur Chromium-Browser unterstützt.',
          'Nicht geeignet: wer ein fertiges Video aus einem einzigen Werkzeug will. Ein externes KI-Videomodell rendert den fertigen Clip und kostet extra.',
          'Nicht geeignet: Organisationen, die keine AGPL-lizenzierte Software einsetzen dürfen. Laut LICENSING.md müssen veränderte Versionen, die über ein Netzwerk angeboten werden, ihren Quellcode bereitstellen. Diese Zusammenfassung der Lizenz ist keine Rechtsberatung.',
          'Ungeprüft: Bewegungsqualität, Kollisionsprüfungen und Exportqualität, einschließlich des Bewegungs-Modells von 3.3; der Changelog nennt selbst bekannte Grenzen, etwa dass eine Bewegung Minuten dauert. PromptQuorum hat die App nicht ausgeführt.',
          'Ungeprüft: welche Videomodelle den exportierten Shots gut folgen. Die Website des Entwicklers zeigt Beispiele mit Seedance 2.5 und sagt, die Exporte seien für Seedance, Kling und Veo gedacht; ein unabhängiger Test wurde nicht gefunden.',
          'Ungeprüft: welche Version die Installer ausführen. Die Windows-Release-Notizen sagen, der Installer starte immer das neueste CozyClay.',
          'Ungeprüft: die Firma oder das Land hinter dem Projekt. PromptQuorum fand auf den Start-, Studio-, Datenschutz- und Vergleichsseiten des Entwicklers sowie auf dessen Seiten [greybox-to-video](https://cozyclay.org/greybox-to-video/), [seedance-camera-control](https://cozyclay.org/seedance-camera-control/) und [ai-video-canvas](https://cozyclay.org/ai-video-canvas/), im README, in LICENSING.md und in CLA.md keinen Firmennamen, keine Adresse und kein anwendbares Recht (gelesen am 23. Dezember 2026); das README nennt „Made by Doyun Ha“.',
          'Ungeprüft: unabhängige Rezensionen oder Nutzerzahlen. Die Drittseiten, die PromptQuorum gelesen hat ([Stork](https://www.stork.ai/de/cozyclay-3-0), [MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) und eine README-Kopie auf [ai-tldr.dev](https://ai-tldr.dev/de/tools/cozyclay/)), stammen aus der Zeit vor Release 3.3.0 oder wiederholen das Material des Entwicklers; keine zählte daher als unabhängiger Test der aktuellen Version, und auch die eigene Vergleichsseite des Entwicklers wurde nicht als unabhängig behandelt.',
          'Ungeprüft: Stabilität. Das Repository wurde im Juli 2026 angelegt, und die Seite des Entwicklers weist auf Ecken und Kanten und ein schnelllebiges Changelog hin.',
          'Ungeprüft: wie steif Bewegung in Videomodellen wirkt. Ein [Stork-Blogbeitrag](https://www.stork.ai/blog/de/the-free-ai-previz-tool-that-fixes-shot-chaos) vom Oktober 2026, also vor Release 3.3.0, warnt, starre 3D-Proxy-Animation in Videomodellen könne steife, roboterhafte Bewegung ergeben, und das README sagt, der Referenz-Export von 3.3 blende die Figur deshalb aus. PromptQuorum hat keine der beiden Aussagen getestet.',
          'Hinweis: Mitwirkende unterzeichnen eine CLA, die dem Maintainer laut CLA.md erlaubt, Beiträge auch unter anderen Bedingungen, auch proprietären, zu lizenzieren; laut CLA.md bleibt der öffentliche Quellcode unter einer Open-Source-Lizenz verfügbar, solange das Projekt gepflegt wird; laut LICENSING.md bleibt er unter einer Open-Source-Lizenz verfügbar.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay im Vergleich zu Alternativen',
        itemHeadings: true,
        content: [
          '**CozyClay ist ein kostenloses Open-Source-Previs-Werkzeug für den Browser; PromptQuorum hat es nicht praktisch mit den Alternativen verglichen.** Die folgenden Alternativen stammen von der eigenen Vergleichsseite des Entwicklers; die Beschreibungen sind also dessen Sicht und kein unabhängiger Test.',
        ],
        columns: ['Werkzeug', 'In den Quellen vermerkt'],
        rows: [
          { 'Werkzeug': 'CozyClay', 'In den Quellen vermerkt': 'Kostenlos unter AGPL-3.0; Browser; Export für Videomodelle' },
          { 'Werkzeug': 'Blender', 'In den Quellen vermerkt': 'Kostenlos; GPL; Desktop; manueller Clay-Render' },
          { 'Werkzeug': 'Unreal Engine', 'In den Quellen vermerkt': 'Previs kostenlos; Quellcode einsehbar; große Installation' },
          { 'Werkzeug': 'Previs Pro', 'In den Quellen vermerkt': 'Kostenpflichtig; App für iPad, iPhone und Mac' },
          { 'Werkzeug': 'FrameForge', 'In den Quellen vermerkt': 'Kostenpflichtig; Desktop; Storyboard- und Previs-Teams' },
          { 'Werkzeug': 'Cine Tracer', 'In den Quellen vermerkt': 'Kostenpflichtig; Desktop auf Steam; Echtzeit-Licht' },
          { 'Werkzeug': 'Higgsfield 3D Jutsu', 'In den Quellen vermerkt': 'Abo; Browser; speist die eigenen Generatoren von Higgsfield' },
          { 'Werkzeug': 'Storyflow', 'In den Quellen vermerkt': 'Gratisstufe und Bezahltarife; Browser; 2D-Draufsicht' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Ist CozyClay kostenlos?',
            a: 'Ja, für das Studio: kostenlos nutzbar und selbst betreibbar zu den Bedingungen der AGPL (siehe Lizenz-Antwort). CozyClay Studio ist kostenlos und Open Source unter AGPL-3.0-or-later, die Startseite des Entwicklers nennt es kostenlos und Open Source, und PromptQuorum fand auf den Seiten des Entwicklers keinen kostenpflichtigen Studio-Tarif. Das KI-Videomodell, an das Sie Shots übergeben, ist getrennt und kann pro Generierung kosten, das Agenten-Panel braucht ein Modellanbieter-Konto oder einen Schlüssel, und CozyClay Desktop ist ein separates Produkt.',
          },
          {
            q: 'Erzeugt CozyClay das Video selbst?',
            a: 'Nein. CozyClay bereitet den Shot vor: ein erstes Bild, einen Greybox-Referenzclip, Kameradaten und einen Prompt. Ein externes KI-Videomodell, etwa Seedance 2.5 in den Demos des Entwicklers, rendert das fertige Video.',
          },
          {
            q: 'Wie installiere ich CozyClay?',
            a: 'Laden Sie CozyClay.dmg für macOS oder CozyClay-Setup.exe für Windows von der Website des Entwicklers herunter, führen Sie npx cozyclay mit Node.js 22.19 oder neuer und einem Chromium-Browser aus oder öffnen Sie das gehostete Web-Studio unter [cozyclay.org/app](https://cozyclay.org/app/). Der Windows-Installer ist nicht code-signiert, daher zeigt Windows eine Warnung.',
          },
          {
            q: 'Können Claude oder Cursor CozyClay steuern?',
            a: 'Ja, laut Entwickler. Fügen Sie den MCP-Server mit dem Befehl npx -y cozyclay mcp zu Claude Desktop, Claude Code, Cursor oder einem anderen MCP-Client hinzu. Bei geöffnetem Studio steuern Werkzeugaufrufe den sichtbaren Viewport; ohne Studio laufen manche Werkzeuge im Speicher.',
          },
          {
            q: 'Welche Daten erhebt CozyClay?',
            a: 'Standardmäßig erfasst es gebündelte Nutzungsstatistik über PostHog, die der Entwickler als anonym beschreibt, mit einer zufälligen Installationskennung, und nach eigener Aussage nie Prompt-Text, Dateinamen oder Projektinhalt. Das gehostete Web-Studio zeichnet zusätzlich Sitzungen mit dem Bildschirminhalt auf (Eingaben und Agenten-Unterhaltung sind maskiert). Die Statistik des npm-Pakets können Sie mit cclay telemetry off oder DO_NOT_TRACK=1 abschalten.',
          },
          {
            q: 'Welche Browser unterstützt CozyClay?',
            a: 'Laut Entwickler nur Chromium-basierte Browser; auf der Vergleichsseite des Entwicklers heißt es, Safari und Firefox würden nicht unterstützt. Der npx-Weg setzt außerdem Node.js 22.19 oder neuer voraus.',
          },
          {
            q: 'Braucht CozyClay eine GPU?',
            a: 'Nein, laut README sind weder GPU noch Python noch ein Modell-Download nötig. RAM- oder Speicherangaben werden nicht veröffentlicht, und PromptQuorum hat den Ressourcenbedarf nicht gemessen.',
          },
          {
            q: 'Was kann CozyClay exportieren?',
            a: 'Laut README liefert Datei › Export eine KI-Video-Referenz (ZIP mit einem Referenzvideo aus Mosaik und Unschärfe und einem Prompt mit der Aktion jedes Shots), ein Tiefenvideo und eine mp4. Mit gedrückter Alt-Taste kommen ein Keyframe-Paket, Tiefen- und Normalenbilder, ein Storyboard-Bogen und eine OTIO-Schnittliste hinzu. Storyboard-Projekte wurden mit Release 3.3.0 entfernt.',
          },
          {
            q: 'Mit welchen Modellanbietern arbeitet das Agenten-Panel?',
            a: 'Laut README melden Sie sich mit ChatGPT an oder nutzen einen eigenen Schlüssel für Anthropic, OpenAI, Gemini, MiniMax, OpenRouter oder CLIProxyAPI. Das Panel braucht Netzwerkzugang, und Anfragen gehen zu den Bedingungen des jeweiligen Anbieters an den von Ihnen verbundenen Anbieter.',
          },
          {
            q: 'Welche Lizenz hat CozyClay?',
            a: 'AGPL-3.0-or-later, laut LICENSING.md. Über ein Netzwerk angebotene geänderte Versionen müssen ihren Quellcode bereitstellen; fragen Sie Ihre Rechtsabteilung, wenn Ihre Organisation AGPL-Software einschränkt. Mitwirkende unterzeichnen eine CLA, die dem Maintainer erlaubt, zusätzliche Lizenzbedingungen anzubieten. Diese Zusammenfassung der Lizenz ist keine Rechtsberatung.',
          },
          {
            q: 'Hat PromptQuorum CozyClay getestet?',
            a: 'Nein. Diese Übersicht stützt sich auf die Website des Entwicklers, das GitHub-Repository, die Release-Seiten und die Datenschutzseite. Bewegungsqualität, Exportqualität und wie gut Videomodelle den exportierten Shots folgen, sind nicht überprüft.',
          },
          {
            q: 'Wird CozyClay aktiv weiterentwickelt?',
            a: 'Release 3.3.10 erschien am 14. Dezember 2026, und der letzte Commit auf main stammt vom 22. Dezember 2026 (gelesen am 23. Dezember 2026). Das Repository wurde im Juli 2026 angelegt, und die Vergleichsseite des Entwicklers weist auf Ecken und Kanten hin.',
          },
          {
            q: 'Wie bewege ich die Kamera in CozyClay Studio?',
            a: 'Laut Studio-Seite des Entwicklers: Rechtsklick-Ziehen zum Umsehen, rechte Maustaste halten und W, A, S oder D zum Gehen sowie Q oder E zum Absenken oder Anheben, Ziehen mit der mittleren Taste zum Schwenken, Alt-Ziehen zum Umkreisen der Auswahl, Scrollen für den Dolly und F zum Einpassen der Auswahl. W, E und R wechseln zwischen Verschieben, Drehen und Skalieren, und Strg oder Cmd plus Z macht rückgängig.',
          },
          {
            q: 'Was ist der Unterschied zwischen CozyClay Studio und CozyClay Desktop?',
            a: 'Studio ist der kostenlose Open-Source-3D-Previs-Editor, der in einem Chromium-Browser läuft und Gegenstand dieser Rezension ist. Laut README und Startseite des Entwicklers ist Desktop eine getrennte Mac-App mit Canvas, Agent und Ihren bestehenden KI-Video-Konten; sie ist im Early Access, auf 200 Kreative begrenzt, Windows ist geplant. PromptQuorum hat Desktop nicht geprüft.',
          },
          {
            q: 'Wo liegt das CozyClay-GitHub-Repository, und ist Cozy Clay dasselbe Projekt?',
            a: 'Das Repository ist [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) auf GitHub unter AGPL-3.0, und das README nennt Doyun Ha. Der Entwickler schreibt den Namen in einem Wort, CozyClay; Seiten, die Cozy Clay mit Leerzeichen schreiben, etwa der [MindStudio-Artikel](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/), beschreiben dasselbe Werkzeug. Die Adresse [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) leitet auf dieses Repository weiter (gelesen am 23. Dezember 2026).',
          },
          {
            q: 'Was änderte sich in CozyClay 3.0 und 3.3?',
            a: 'Laut Changelog ersetzte Release 3.0.0 (19. Oktober 2026) generierte Bewegung durch eine Bewegungsspezifikation, die ein deterministischer Compiler Bild für Bild berechnet, und entfernte das frühere Bewegungs-Generierungs-Backend. Release 3.3.0 (24. November 2026) brachte den KI-Video-Referenz-Export, ein Bewegungs-Modell mit deterministischer Engine, eine Würfelfigur anstelle des X-Bot-Meshs und den Toon-Look als Standard, und entfernte Storyboard-Projekte. Das neueste Release ist 3.3.10 (14. Dezember 2026).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**CozyClay ist einen Blick wert, wenn Sie KI-Videomodelle nutzen und Inszenierung und Kamera festlegen möchten, bevor Sie für eine Generierung zahlen.**',
          'Auf dem Papier deckt es für ein kostenloses Werkzeug viel ab: eine 3D-Bühne, einen Agenten, der aus einem Satz Bewegung macht, Shots und Kameraschienen, einen KI-Video-Referenz-Export, ein Agenten-Panel, einen MCP-Server und Installer für macOS und Windows. Die Entwicklung ist aktiv, mit Release 3.3.10 am 14. Dezember 2026 und einem Commit am 22. Dezember 2026.',
          'Die Abstriche sind real. Laut Entwickler ist das Projekt jung, läuft nur in Chromium-Browsern und erzeugt absichtlich flache Ton-Optik; für das Endergebnis ist zudem ein externes Videomodell nötig. Nutzungsstatistik, die der Entwickler als anonym beschreibt, ist standardmäßig an, das gehostete Web-Studio zeichnet zusätzlich Sitzungen mit dem Bildschirminhalt auf (Eingaben und Agenten-Unterhaltung sind maskiert), und PromptQuorum fand auf den Seiten des Entwicklers weder Firmenname noch Adresse noch Land. PromptQuorum hat die App nicht getestet; probieren Sie sie an einer kleinen Szene aus und prüfen Sie den Export in Ihrem Videomodell, bevor Sie sich darauf verlassen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[CozyClay-Website](https://cozyclay.org) — Studio und Desktop, Installationsoptionen, Early Access, gelesen am 23. Dezember 2026.',
          '[CozyClay-Studio-Seite](https://cozyclay.org/studio/) — Viewport-Steuerung und Studio-Funktionen, gelesen am 23. Dezember 2026.',
          '[CozyClay-Datenschutzseite](https://cozyclay.org/privacy/) — Statistik, Sitzungsaufzeichnung, Abschalten, was nicht erfasst wird, gehostete Demo, gültig ab 18. November 2026, gelesen am 23. Dezember 2026.',
          '[Previs-Software im Vergleich](https://cozyclay.org/previs-software/) — Vergleich von Previs-Werkzeugen durch den Entwickler und genannte Grenzen, gelesen am 23. Dezember 2026.',
          '[CozyClay-GitHub-Repository](https://github.com/HaD0Yun/CozyClay) — Repository, Lizenz, Erstellungsdatum und letzter Commit, gelesen am 23. Dezember 2026.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — Schnellstart, Funktionen, Export, Agenten-Zugänge und MCP-Konfiguration, gelesen am 23. Dezember 2026.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — Releases 3.0.0 bis 3.3.10, entfernte Funktionen und bekannte Grenzen, gelesen am 23. Dezember 2026.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later und die frühere GPL-3.0-or-later-Historie, gelesen am 23. Dezember 2026.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — Mitwirkenden-Lizenzvereinbarung, gelesen am 23. Dezember 2026.',
          '[Offenlegung zu Statistik und Datenschutz](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — vollständige Liste der erfassten Ereignisse, gelesen am 23. Dezember 2026.',
          '[MCP-README](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — MCP-Modi mit und ohne Editor, gelesen am 23. Dezember 2026.',
          '[Release v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — neuestes Release und sein Datum, gelesen am 23. Dezember 2026.',
          '[Windows-Installer-Release](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe und der Hinweis auf fehlende Code-Signatur, gelesen am 23. Dezember 2026.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg, gelesen am 23. Dezember 2026.',
          '[npm-Paket](https://www.npmjs.com/package/cozyclay) — neueste veröffentlichte Version, gelesen am 23. Dezember 2026.',
          '[Stork: CozyClay 3.0](https://www.stork.ai/de/cozyclay-3-0) — Produktseite eines Dritten, gelesen am 23. Dezember 2026; nicht als unabhängiger Test gewertet.',
          '[Stork-Blog: The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/de/the-free-ai-previz-tool-that-fixes-shot-chaos) — Artikel eines Dritten vom Oktober 2026 (vor Release 3.3.0) zu steifer Proxy-Bewegung, gelesen am 23. Dezember 2026.',
          '[MindStudio: CozyClay, ein kostenloses 3D-Previz-Werkzeug](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — Artikel eines Dritten vom Oktober 2026, gelesen am 23. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OpenMontage-Rezension](/de/power-local-llm/openmontage-review) — quelloffene agentische Videoproduktion: Ihr KI-Coding-Assistent recherchiert, schreibt Skripte, erzeugt und rendert fertige Videos.',
          '[web-search-mcp-Rezension](/de/power-local-llm/web-search-mcp-review) — Websuche für lokale LLMs über einen lokal gehosteten MCP-Server.',
          '[LocalMCP-Rezension](/de/power-local-llm/localmcp-review) — App aus dem Mac App Store, die einen lokalen MCP-Server betreibt, damit Ihr KI-Client Mail, Kalender, Kontakte, Erinnerungen und Notizen durchsuchen kann.',
          '[Bild- und Videowerkzeuge im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — der Kategorievergleich für Bild- und Videowerkzeuge.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-es.webp',
    title: 'Reseña de CozyClay: estudio de previs gratuito en el navegador para vídeo con IA, con servidor MCP',
    seoTitle: 'Reseña de CozyClay: previs en navegador para vídeo IA, MCP',
    intro:
      'CozyClay es un estudio de previs 3D gratuito y de código abierto que funciona en una pestaña del navegador. Bloqueas una escena, posas personajes, ajustas la cámara y los cortes, y exportas el plano para un modelo de vídeo con IA como vídeo de referencia con prompt, como vídeo de profundidad o como mp4. Esta reseña se basa en el sitio del desarrollador, el repositorio de GitHub, sus páginas de versiones y su página de privacidad, leídos el 23 de diciembre de 2026, y trata el Studio gratuito, no la aplicación independiente CozyClay Desktop. PromptQuorum no ha probado la aplicación en la práctica.',
    metaDescription:
      'CozyClay es un estudio de previs 3D gratuito y de código abierto para el navegador que exporta planos a modelos de vídeo con IA, con servidor MCP.',
    twitterDescription:
      'CozyClay bloquea escenas en 3D en tu navegador y exporta planos para modelos de vídeo con IA. Gratis, AGPL, con servidor MCP para Claude y Cursor.',
    audience:
      'Creadores de vídeo que usan modelos de vídeo con IA, desarrolladores que controlan herramientas mediante MCP y equipos que evalúan software de previs gratuito',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'reseña CozyClay',
      'CozyClay MCP',
      'software de previs gratuito',
      'previs 3D en el navegador',
      'greybox a vídeo con IA',
      'instalar CozyClay',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay es un estudio de previs 3D gratuito y de código abierto (AGPL) que funciona en un navegador Chromium y prepara planos para modelos de vídeo con IA.** Tiene un servidor MCP para asistentes. Esta reseña trata el Studio, no Desktop, y PromptQuorum no lo ha probado.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es CozyClay y para quién es?',
        answer:
          'CozyClay es un estudio 3D en el navegador para planificar un plano de vídeo antes de pagar a un modelo de vídeo con IA para generarlo. Es adecuado para quienes quieren controlar la puesta en escena, la cámara y el ritmo, y se sienten cómodos con un proyecto de código abierto joven.',
        bullets: [
          'Funciona en un navegador Chromium; .dmg para macOS, instalador de Windows o npx cozyclay con Node.js 22.19+.',
          'Precio: gratis; licencia AGPL-3.0-or-later.',
          'Exporta una referencia de vídeo con IA (un zip con vídeo de referencia y prompt), un vídeo de profundidad y un mp4; con Alt se añaden un paquete de fotogramas clave, imágenes de profundidad y de normales, una hoja de storyboard y una lista de cortes OTIO.',
          'Un servidor MCP y un panel de agente permiten que asistentes editen la escena en vivo.',
          'Las estadísticas de uso, que el desarrollador describe como anónimas, vienen activadas de forma predeterminada y se pueden desactivar; el estudio web alojado además graba sesiones con lo que se ve en pantalla (las entradas y la conversación con el agente están enmascaradas).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Resumen', anchor: 'overview' },
      { label: 'Cómo conseguirla', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que PromptQuorum no pudo verificar', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'CozyClay te permite bloquear una escena 3D, posar personajes y fijar movimientos de cámara en el navegador, y luego exportar el plano como fotograma, clip de referencia y prompt para un modelo de vídeo con IA.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en él como un escenario de ensayo greybox gratuito para vídeo con IA: decides dónde está cada uno y adónde va la cámara antes de pagar una generación. La app no hace el vídeo final; lo hace un modelo de vídeo externo.',
          },
        ],
        items: [
          'Gratuito y de código abierto bajo AGPL-3.0-or-later; la página de inicio del desarrollador llama al Studio gratuito y de código abierto, y PromptQuorum no encontró ningún plan de pago del Studio en las páginas del desarrollador.',
          'Funciona en un navegador Chromium. macOS tiene un .dmg, Windows un instalador .exe, cualquier plataforma puede ejecutar npx cozyclay con Node.js 22.19 o posterior, y hay un estudio web alojado en [cozyclay.org/app](https://cozyclay.org/app/).',
          'Un servidor MCP (npx -y cozyclay mcp) permite que Claude Desktop, Claude Code, Cursor y otros clientes MCP editen la escena.',
          'Las estadísticas de uso, que el desarrollador describe como anónimas, vienen activadas de forma predeterminada; para desactivarlas usa cclay telemetry off o DO_NOT_TRACK=1. El estudio web alojado además graba sesiones con lo que se ve en pantalla (las entradas y la conversación con el agente están enmascaradas).',
          'PromptQuorum no ha probado la aplicación. El proyecto es joven (repositorio creado en julio de 2026, última versión 3.3.10 el 14 de diciembre de 2026) y la propia página de comparación del desarrollador avisa de que puede haber asperezas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El vídeo en sí lo produce un modelo de vídeo con IA externo que eliges y pagas aparte. CozyClay prepara la entrada; PromptQuorum no ha comprobado hasta qué punto un modelo la sigue.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Resumen',
        content: [
          '**CozyClay es un estudio de «previs» 3D en el navegador: planificas primero un plano en 3D y después un modelo de vídeo con IA lo renderiza.**',
          'El proyecto lo crea Doyun (usuario de GitHub HaD0Yun); el README indica «Made by Doyun Ha». Se publica bajo AGPL-3.0-or-later. La versión 3.3.10 salió el 14 de diciembre de 2026 y el último commit en main es del 22 de diciembre de 2026, así que el desarrollo continúa y no se aplica ninguna advertencia de proyecto abandonado. El repositorio se creó en julio de 2026.',
          'Esta reseña trata CozyClay Studio, el editor gratuito y de código abierto de este repositorio. El README y la página de inicio del desarrollador describen CozyClay Desktop como una aplicación de Mac aparte, con lienzo, agente y tus cuentas existentes de vídeo con IA; la página de inicio la presenta como acceso anticipado, solo para Mac y limitado a 200 creadores. PromptQuorum leyó esas páginas, pero no reseña Desktop.',
          'El desarrollador describe un flujo de cuatro pasos. Escenario: construir el set con edificios, objetos, luces y actores con figura de cubo, a mano o encargándoselo al agente. Movimiento: decir en una frase lo que ocurre; el agente lo convierte en movimiento y comprueba que los pies sigan apoyados y las manos sobre lo que sujetan; según el registro de cambios, un modelo redactor de movimiento escribe la especificación y un motor determinista genera cada fotograma. Rodaje: añadir planos a la línea de tiempo, tender un raíl para la cámara o seguir a un actor y mirar a través del objetivo. Exportación: pasar el plano a un modelo de vídeo.',
          'Según el README, Archivo › Exportar da tres archivos: una referencia de vídeo con IA (un zip con un vídeo de referencia de mosaico y desenfoque y un prompt con la acción de cada plano), un vídeo de profundidad y un mp4. Con Alt se añaden un paquete de fotogramas clave, imágenes de profundidad y de normales, una hoja de storyboard y una lista de cortes OTIO. Cada edición, incluido cada cambio del agente, es un único paso de deshacer.',
          'Según el registro de cambios, la versión 3.3.0 (24 de noviembre de 2026) añadió la exportación de referencia de vídeo con IA, una figura de cubo en lugar de la malla X Bot anterior y el aspecto toon por defecto, y eliminó los proyectos Storyboard. El README dice que un modelo de vídeo copia todo lo que muestra la referencia, incluidas las poses rígidas de la figura de cubo, por lo que la referencia oculta la figura y conserva la cámara, los cortes y la puesta en escena.',
          'Estas descripciones son afirmaciones del desarrollador. PromptQuorum no ha ejecutado la app y no ha comprobado la calidad del movimiento, la calidad de las exportaciones ni hasta qué punto los modelos de vídeo con IA siguen los planos exportados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirla',
        content: [
          '**Puedes usar CozyClay en el navegador, instalarlo desde una descarga para macOS o Windows, o iniciarlo con un solo comando npx.**',
          'El sitio del desarrollador ofrece CozyClay.dmg para macOS (macOS 12 o posterior; según su página de versión, firmado y notarizado) y CozyClay-Setup.exe para Windows. El primer inicio descarga CozyClay y puede tardar unos minutos. El instalador de Windows no está firmado, así que Windows muestra «Windows protegió su PC»: elige Más información y después Ejecutar de todas formas; según su página de versión, se instala para el usuario actual y trae su propio Node.js. El estudio se abre en tu navegador en una dirección local (127.0.0.1:5180/app/ con npx). Ejecuta un instalador solo si confías en el origen de la descarga; PromptQuorum no ha analizado ni ejecutado el archivo.',
        ],
        columns: ['Plataforma', 'Cómo conseguirla'],
        rows: [
          { 'Plataforma': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', 'Cómo conseguirla': 'Descargar CozyClay.dmg (macOS 12+)' },
          { 'Plataforma': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', 'Cómo conseguirla': 'Descargar CozyClay-Setup.exe (sin firmar)' },
          { 'Plataforma': '[Linux / cualquier sistema](https://github.com/HaD0Yun/CozyClay#readme)', 'Cómo conseguirla': 'Ejecutar npx cozyclay (Node.js 22.19+, Chromium)' },
          { 'Plataforma': '[Estudio web alojado](https://cozyclay.org/app/)', 'Cómo conseguirla': 'Abre el estudio en una pestaña, sin instalar' },
        ],
        note: 'El README documenta la vía npx para Linux, y el diálogo de instalación del desarrollador tiene una pestaña de Linux con Node.js y npx; no se indica ningún instalador para Linux. El estudio web alojado es la copia en línea del estudio en el sitio del desarrollador; según la página de privacidad, graba además sesiones con lo que se ve en pantalla, con las entradas y la conversación con el agente enmascaradas (véase Privacidad y flujo de datos).',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**CozyClay necesita un navegador basado en Chromium y, para la vía npx, Node.js 22.19 o posterior; no necesita GPU, Python ni descarga de modelos.**',
          'Estos requisitos vienen del README. La página de comparación del desarrollador indica que Safari y Firefox no son compatibles. No se publican cifras de RAM ni de disco, y PromptQuorum no midió el uso de recursos.',
        ],
        columns: ['Elemento', 'Cifra indicada'],
        rows: [
          { 'Elemento': 'Navegador', 'Cifra indicada': 'Basado en Chromium (ni Safari ni Firefox)' },
          { 'Elemento': 'Node.js', 'Cifra indicada': '22.19 o posterior (vía npx)' },
          { 'Elemento': 'GPU', 'Cifra indicada': 'No necesaria (README)' },
          { 'Elemento': 'Python / descarga de modelo', 'Cifra indicada': 'No necesarios (README)' },
          { 'Elemento': 'Instalador de macOS', 'Cifra indicada': 'macOS 12 o posterior (sitio)' },
          { 'Elemento': 'RAM / disco', 'Cifra indicada': 'No indicado' },
          { 'Elemento': 'Red', 'Cifra indicada': 'El primer inicio descarga CozyClay; el agente la usa' },
        ],
        note: 'Las funciones de agente necesitan un proveedor de modelos (un inicio de sesión de ChatGPT o tu propia clave de API) y, por tanto, acceso a la red. El modelo de vídeo con IA que renderiza el clip final es aparte.',
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**El núcleo de CozyClay es un editor 3D para poner en escena un plano, con tres formas de dirigirlo con IA.** Todos los puntos siguientes son afirmaciones del desarrollador tomadas del sitio y del README.',
        ],
        items: [
          'Construir el set con edificios, objetos, luces y actores con figura de cubo, a mano o encargándoselo al agente.',
          'Decir en una frase lo que ocurre; según el README, el agente lo convierte en movimiento y comprueba que los pies sigan apoyados y las manos sobre lo que sujetan. Según el registro de cambios, un modelo redactor de movimiento escribe la especificación y un motor determinista genera cada fotograma.',
          'Añadir planos a la línea de tiempo, tender un raíl para la cámara o seguir a un actor y mirar a través del objetivo para encuadrar cada plano.',
          'Exportar una referencia de vídeo con IA (un zip con un vídeo de referencia de mosaico y desenfoque y un prompt con la acción de cada plano), un vídeo de profundidad y un mp4; con Alt se añaden un paquete de fotogramas clave, imágenes de profundidad y de normales, una hoja de storyboard y una lista de cortes OTIO.',
          'Controles del visor según la página del Studio: arrastrar con el botón derecho para mirar alrededor, botón derecho más W, A, S, D para caminar y Q o E para bajar o subir la grúa, arrastrar con el botón central para desplazar, Alt y arrastrar para orbitar la selección, rueda para el dolly, W, E y R para las herramientas de mover, rotar y escalar, F para encuadrar la selección.',
          'Un panel de agente (Cmd/Ctrl+B) donde inicias sesión con ChatGPT o usas tu propia clave de Anthropic, OpenAI, Gemini, MiniMax, OpenRouter o CLIProxyAPI.',
          'Un servidor MCP (npx -y cozyclay mcp) para Claude Desktop, Claude Code, Cursor o cualquier cliente MCP. Según el README de MCP, funciona en vivo con el editor abierto, o en memoria sin navegador para las herramientas de escena, cámara, prompt y archivo de proyecto.',
          'Una interfaz de terminal (cclay live status --wait) para agentes de código que controlan un estudio en ejecución con JSON de entrada y salida; cada cambio es un paso de deshacer.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**CozyClay recoge de forma predeterminada estadísticas de uso que describe como anónimas, afirma que nunca recoge el contenido de los proyectos ni el texto de los prompts, y permite desactivar las estadísticas.**',
          'Según la página de privacidad (en vigor desde el 18 de noviembre de 2026), el sitio usa PostHog (US Cloud) y Cloudflare Web Analytics, sin cookies, y respeta Do-Not-Track; PostHog guarda un identificador seudónimo aleatorio en el localStorage del navegador y el país procede de GeoIP al recibir los datos. El estudio web alojado (/app/) graba sesiones anónimas: la pantalla con el visor 3D muestreado a baja frecuencia de fotogramas, con las entradas y la conversación con el agente enmascaradas y sin consola ni contenido de red. La página de inicio y el paquete npm nunca graban sesiones. El paquete npm guarda un identificador de instalación aleatorio en un archivo de estado local y envía eventos agrupados como el primer inicio, la duración de la sesión y el número de acciones. Según la página, no se recogen el texto de los prompts, los nombres de recursos y archivos, el contenido de los proyectos ni las rutas locales; de un prompt enviado al agente salen del dispositivo un tramo de longitud y un grado de similitud respecto al prompt anterior.',
          'Puedes desactivarlas con cclay telemetry off, la variable de entorno COZYCLAY_TELEMETRY=0, DO_NOT_TRACK=1 o el interruptor de la barra superior del estudio. Las copias del código fuente, los forks, los servidores de desarrollo, la CI y las pruebas no envían nada, según el desarrollador.',
          'Las funciones de agente y de modelo envían tus peticiones al proveedor que conectes, según los términos de ese proveedor. La página de privacidad nombra PostHog (US Cloud) y Cloudflare (Web Analytics) para el sitio y, para una demo de movimiento alojada, el inicio de sesión de Google, el almacenamiento Cloudflare R2 y Cloudflare Turnstile; la demo recibe la dirección de correo y el perfil básico de tu cuenta de Google y conserva tu prompt y el resultado hasta 30 días, y la página indica que no está abierta al público por ahora. PromptQuorum no encontró nombre de empresa, dirección ni ley aplicable en las páginas del desarrollador ni en el README (leído el 23 de diciembre de 2026).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        content: [
          '**CozyClay encaja con quienes quieren planificar un plano de vídeo con IA antes de pagar para generarlo.**',
        ],
        items: [
          'Creadores de vídeo que quieren el mismo bloqueo, ritmo y cámara en cada toma de un modelo de vídeo con IA.',
          'Desarrolladores y usuarios de agentes que quieren que un asistente edite una escena 3D mediante MCP o una interfaz de terminal.',
          'Quienes quieren previs gratuita y de código abierto que, según el README, funcione en una pestaña del navegador sin GPU.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que PromptQuorum no pudo verificar',
        content: [
          '**CozyClay encaja mal en algunas situaciones, y varios detalles siguen sin verificar.**',
        ],
        items: [
          'No es adecuado: para quien necesite renderizado fotorrealista o diseño de iluminación. El desarrollador dice que la salida es un pase de arcilla plano a propósito.',
          'No es adecuado: para usuarios de Safari o Firefox, porque el desarrollador indica que solo se admiten navegadores Chromium.',
          'No es adecuado: para quien quiera un vídeo terminado desde una sola herramienta. Un modelo de vídeo con IA externo renderiza el clip final y tiene su propio coste.',
          'No es adecuado: para organizaciones que no pueden usar software con licencia AGPL. Según LICENSING.md, las versiones modificadas ofrecidas por red deben proporcionar su código fuente. Este resumen de la licencia no constituye asesoramiento legal.',
          'Sin verificar: la calidad del movimiento, las comprobaciones de colisión y la calidad de la exportación, incluido el modelo redactor de movimiento de la 3.3; el propio registro de cambios enumera límites conocidos, como que un movimiento tarda minutos. PromptQuorum no ha ejecutado la aplicación.',
          'Sin verificar: qué modelos de vídeo siguen bien los planos exportados. El sitio del desarrollador muestra ejemplos con Seedance 2.5 y dice que las exportaciones están pensadas para Seedance, Kling y Veo; no se encontró ninguna prueba independiente.',
          'Sin verificar: qué versión ejecutan los instaladores. Las notas de la versión de Windows dicen que el instalador siempre inicia el CozyClay más reciente.',
          'Sin verificar: la empresa o el país detrás del proyecto. PromptQuorum no encontró nombre de empresa, dirección ni ley aplicable en las páginas de inicio, Studio, privacidad y comparación del desarrollador ni en sus páginas [greybox-to-video](https://cozyclay.org/greybox-to-video/), [seedance-camera-control](https://cozyclay.org/seedance-camera-control/) y [ai-video-canvas](https://cozyclay.org/ai-video-canvas/), ni en el README, LICENSING.md o CLA.md (leído el 23 de diciembre de 2026); el README indica «Made by Doyun Ha».',
          'Sin verificar: reseñas independientes o cifras de usuarios. Las páginas de terceros que PromptQuorum leyó ([Stork](https://www.stork.ai/es/cozyclay-3-0), [MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) y una copia del README en [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)) son anteriores a la versión 3.3.0 o repiten el material del desarrollador, así que ninguna contó como prueba independiente de la versión actual; la propia página de comparación del desarrollador tampoco se trató como independiente.',
          'Sin verificar: la estabilidad. El repositorio se creó en julio de 2026, y la página del desarrollador avisa de aristas y de un registro de cambios muy dinámico.',
          'Sin verificar: qué tan rígido se ve el movimiento en los modelos de vídeo. Una [entrada del blog de Stork](https://www.stork.ai/blog/es/the-free-ai-previz-tool-that-fixes-shot-chaos) de octubre de 2026, anterior a la versión 3.3.0, advierte de que alimentar un modelo de vídeo con animación 3D rígida puede dar un movimiento tieso y robótico, y el README dice que la exportación de referencia de la 3.3 oculta la figura por ese motivo. PromptQuorum no ha probado ninguna de las dos afirmaciones.',
          'Nota: quienes contribuyen firman un CLA que, según CLA.md, permite al mantenedor licenciar las contribuciones con otras condiciones, también propietarias; según CLA.md, el código público sigue disponible con una licencia de código abierto mientras el proyecto se mantenga; según LICENSING.md, sigue disponible con una licencia de código abierto.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay frente a las alternativas',
        itemHeadings: true,
        content: [
          '**CozyClay es una herramienta de previs gratuita y de código abierto para el navegador; PromptQuorum no la ha comparado en la práctica con las alternativas.** Las alternativas siguientes proceden de la página de comparación del propio desarrollador, así que las descripciones son su punto de vista, no una prueba independiente.',
        ],
        columns: ['Herramienta', 'Indicado en las fuentes'],
        rows: [
          { 'Herramienta': 'CozyClay', 'Indicado en las fuentes': 'Gratis bajo AGPL-3.0; navegador; exporta a modelos de vídeo' },
          { 'Herramienta': 'Blender', 'Indicado en las fuentes': 'Gratis; GPL; escritorio; render manual de un pase de arcilla' },
          { 'Herramienta': 'Unreal Engine', 'Indicado en las fuentes': 'Gratis para previs; código disponible; instalación grande' },
          { 'Herramienta': 'Previs Pro', 'Indicado en las fuentes': 'De pago; app para iPad, iPhone y Mac' },
          { 'Herramienta': 'FrameForge', 'Indicado en las fuentes': 'De pago; escritorio; equipos de storyboard y previs' },
          { 'Herramienta': 'Cine Tracer', 'Indicado en las fuentes': 'De pago; escritorio en Steam; iluminación en tiempo real' },
          { 'Herramienta': 'Higgsfield 3D Jutsu', 'Indicado en las fuentes': 'Suscripción; navegador; alimenta generadores de Higgsfield' },
          { 'Herramienta': 'Storyflow', 'Indicado en las fuentes': 'Nivel gratuito y planes de pago; navegador; vista cenital 2D' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿CozyClay es gratis?',
            a: 'Sí, para el Studio: gratis de usar y de alojar por tu cuenta según las condiciones de la AGPL (véase la respuesta sobre la licencia). CozyClay Studio es gratuito y de código abierto bajo AGPL-3.0-or-later, la página de inicio del desarrollador lo llama gratuito y de código abierto, y PromptQuorum no encontró ningún plan de pago del Studio en las páginas del desarrollador. El modelo de vídeo con IA al que entregas los planos es aparte y puede cobrar por generación, el panel de agente necesita una cuenta o una clave de un proveedor de modelos, y CozyClay Desktop es un producto distinto.',
          },
          {
            q: '¿CozyClay genera el vídeo por sí mismo?',
            a: 'No. CozyClay prepara el plano: un primer fotograma, un clip de referencia greybox, datos de cámara y un prompt. Un modelo de vídeo con IA externo, como Seedance 2.5 en las demos del desarrollador, renderiza el vídeo final.',
          },
          {
            q: '¿Cómo se instala CozyClay?',
            a: 'Descarga CozyClay.dmg para macOS o CozyClay-Setup.exe para Windows desde el sitio del desarrollador, ejecuta npx cozyclay con Node.js 22.19 o posterior y un navegador Chromium, o abre el estudio web alojado en [cozyclay.org/app](https://cozyclay.org/app/). El instalador de Windows no está firmado, así que Windows muestra una advertencia.',
          },
          {
            q: '¿Pueden Claude o Cursor controlar CozyClay?',
            a: 'Sí, según el desarrollador. Añade el servidor MCP con el comando npx -y cozyclay mcp a Claude Desktop, Claude Code, Cursor u otro cliente MCP. Con el estudio abierto, las llamadas a herramientas controlan la vista visible; sin él, algunas herramientas se ejecutan en memoria.',
          },
          {
            q: '¿Qué datos recoge CozyClay?',
            a: 'De forma predeterminada recoge estadísticas de uso agrupadas mediante PostHog, que el desarrollador describe como anónimas, con un identificador de instalación aleatorio, y afirma que nunca recoge texto de prompts, nombres de archivo ni contenido de proyectos. El estudio web alojado además graba sesiones con lo que se ve en pantalla (las entradas y la conversación con el agente están enmascaradas). Puedes desactivar las estadísticas del paquete npm con cclay telemetry off o DO_NOT_TRACK=1.',
          },
          {
            q: '¿Qué navegadores admite CozyClay?',
            a: 'Solo navegadores basados en Chromium, según el desarrollador; su página de comparación indica que Safari y Firefox no son compatibles. La vía npx además requiere Node.js 22.19 o posterior.',
          },
          {
            q: '¿CozyClay necesita GPU?',
            a: 'No, según el README: no hacen falta GPU, Python ni descarga de modelos. No se publican cifras de RAM ni de disco, y PromptQuorum no midió el uso de recursos.',
          },
          {
            q: '¿Qué puede exportar CozyClay?',
            a: 'Según el README, Archivo › Exportar da una referencia de vídeo con IA (un zip con un vídeo de referencia de mosaico y desenfoque y un prompt con la acción de cada plano), un vídeo de profundidad y un mp4. Con Alt se añaden un paquete de fotogramas clave, imágenes de profundidad y de normales, una hoja de storyboard y una lista de cortes OTIO. Los proyectos Storyboard se eliminaron en la versión 3.3.0.',
          },
          {
            q: '¿Con qué proveedores de modelos funciona el panel de agente?',
            a: 'Según el README, inicias sesión con ChatGPT o usas tu propia clave de Anthropic, OpenAI, Gemini, MiniMax, OpenRouter o CLIProxyAPI. El panel necesita conexión de red, y las solicitudes van al proveedor que conectes, bajo las condiciones de ese proveedor.',
          },
          {
            q: '¿Qué licencia usa CozyClay?',
            a: 'AGPL-3.0-or-later, según LICENSING.md. Las versiones modificadas ofrecidas por una red deben facilitar su código fuente, así que consulta a tu equipo legal si tu organización restringe el software AGPL. Quienes contribuyen firman un CLA que permite al mantenedor ofrecer condiciones de licencia adicionales. Este resumen de la licencia no constituye asesoramiento legal.',
          },
          {
            q: '¿PromptQuorum ha probado CozyClay?',
            a: 'No. Esta reseña se basa en el sitio web del desarrollador, el repositorio de GitHub, las páginas de versiones y la página de privacidad. La calidad del movimiento, la calidad de las exportaciones y lo bien que los modelos de vídeo siguen los planos exportados no están verificados.',
          },
          {
            q: '¿CozyClay se desarrolla activamente?',
            a: 'La versión 3.3.10 apareció el 14 de diciembre de 2026 y el último commit en main es del 22 de diciembre de 2026 (leído el 23 de diciembre de 2026). El repositorio se creó en julio de 2026, y la página de comparación del desarrollador avisa de que puede haber asperezas.',
          },
          {
            q: '¿Cómo muevo la cámara en CozyClay Studio?',
            a: 'Según la página del Studio del desarrollador: arrastra con el botón derecho para mirar alrededor, mantén el botón derecho y pulsa W, A, S o D para caminar y Q o E para bajar o subir la grúa, arrastra con el botón central para desplazar, Alt y arrastrar para orbitar la selección, usa la rueda para el dolly y F para encuadrar la selección. W, E y R cambian entre mover, rotar y escalar, y Ctrl o Cmd más Z deshace.',
          },
          {
            q: '¿Qué diferencia hay entre CozyClay Studio y CozyClay Desktop?',
            a: 'Studio es el editor de previs 3D gratuito y de código abierto que funciona en un navegador Chromium y es el tema de esta reseña. Según el README y la página de inicio del desarrollador, Desktop es una aplicación de Mac aparte, con lienzo, agente y tus cuentas existentes de vídeo con IA; está en acceso anticipado, limitado a 200 creadores, con Windows previsto. PromptQuorum no ha reseñado Desktop.',
          },
          {
            q: '¿Dónde está el repositorio de CozyClay en GitHub y es Cozy Clay el mismo proyecto?',
            a: 'El repositorio es [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) en GitHub, bajo AGPL-3.0, y el README menciona a Doyun Ha. El desarrollador escribe el nombre en una sola palabra, CozyClay; las páginas que lo escriben como Cozy Clay, como el [artículo de MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/), describen esta misma herramienta. La dirección [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) redirige a este repositorio (leído el 23 de diciembre de 2026).',
          },
          {
            q: '¿Qué cambió en CozyClay 3.0 y 3.3?',
            a: 'Según el registro de cambios, la versión 3.0.0 (19 de octubre de 2026) sustituyó el movimiento generado por una especificación de movimiento que un compilador determinista calcula fotograma a fotograma, y eliminó el backend anterior de generación de movimiento. La versión 3.3.0 (24 de noviembre de 2026) añadió la exportación de referencia de vídeo con IA, un modelo redactor de movimiento con motor determinista, una figura de cubo en lugar de la malla X Bot y el aspecto toon por defecto, y eliminó los proyectos Storyboard. La última versión es la 3.3.10 (14 de diciembre de 2026).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**CozyClay merece un vistazo si usas modelos de vídeo con IA y quieres fijar la puesta en escena y la cámara antes de pagar una generación.**',
          'Sobre el papel cubre mucho para una herramienta gratuita: un escenario 3D, un agente que convierte una frase en movimiento, planos y raíles de cámara, una exportación de referencia de vídeo con IA, un panel de agente, un servidor MCP e instaladores para macOS y Windows. El desarrollo es activo, con la versión 3.3.10 el 14 de diciembre de 2026 y un commit el 22 de diciembre de 2026.',
          'Las contrapartidas son reales. Según el desarrollador, el proyecto es joven, solo funciona en navegadores Chromium y produce a propósito un resultado plano tipo arcilla; además depende de un modelo de vídeo externo para el resultado final. Las estadísticas de uso, que el desarrollador describe como anónimas, vienen activadas de forma predeterminada, el estudio web alojado además graba sesiones con lo que se ve en pantalla (las entradas y la conversación con el agente están enmascaradas) y PromptQuorum no encontró nombre de empresa, dirección ni país en las páginas del desarrollador. PromptQuorum no ha probado la aplicación: pruébala con una escena pequeña y comprueba la exportación en tu modelo de vídeo antes de depender de ella.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de CozyClay](https://cozyclay.org) — Studio y Desktop, opciones de instalación, acceso anticipado, leído el 23 de diciembre de 2026.',
          '[Página de CozyClay Studio](https://cozyclay.org/studio/) — controles del visor y funciones del Studio, leído el 23 de diciembre de 2026.',
          '[Página de privacidad de CozyClay](https://cozyclay.org/privacy/) — estadísticas, grabación de sesiones, desactivación, lo que no se recoge, demo alojada, en vigor desde el 18 de noviembre de 2026, leído el 23 de diciembre de 2026.',
          '[Software de previs comparado](https://cozyclay.org/previs-software/) — comparación de herramientas de previs por el desarrollador y límites indicados, leído el 23 de diciembre de 2026.',
          '[Repositorio de CozyClay en GitHub](https://github.com/HaD0Yun/CozyClay) — repositorio, licencia, fecha de creación y último commit, leído el 23 de diciembre de 2026.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — inicio rápido, funciones, exportación, accesos de agente y configuración de MCP, leído el 23 de diciembre de 2026.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — versiones 3.0.0 a 3.3.10, funciones eliminadas y límites conocidos, leído el 23 de diciembre de 2026.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later y el historial anterior de GPL-3.0-or-later, leído el 23 de diciembre de 2026.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — acuerdo de licencia de colaboradores, leído el 23 de diciembre de 2026.',
          '[Divulgación de estadísticas y privacidad](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — lista completa de eventos recogidos, leído el 23 de diciembre de 2026.',
          '[README de MCP](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — modos MCP con y sin editor, leído el 23 de diciembre de 2026.',
          '[Versión v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — última versión y su fecha, leído el 23 de diciembre de 2026.',
          '[Versión del instalador de Windows](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe y la nota sobre la falta de firma, leído el 23 de diciembre de 2026.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg, leído el 23 de diciembre de 2026.',
          '[Paquete npm](https://www.npmjs.com/package/cozyclay) — última versión publicada, leído el 23 de diciembre de 2026.',
          '[Stork: CozyClay 3.0](https://www.stork.ai/es/cozyclay-3-0) — página de producto de un tercero, leído el 23 de diciembre de 2026; no se trató como prueba independiente.',
          '[Blog de Stork: The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/es/the-free-ai-previz-tool-that-fixes-shot-chaos) — artículo de un tercero de octubre de 2026 (anterior a la versión 3.3.0) sobre el movimiento rígido de proxys, leído el 23 de diciembre de 2026.',
          '[MindStudio: CozyClay, una herramienta de previz 3D gratuita](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — artículo de un tercero de octubre de 2026, leído el 23 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de OpenMontage](/es/power-local-llm/openmontage-review) — producción de vídeo agéntica de código abierto: tu asistente de código con IA investiga, escribe guiones, genera y renderiza vídeos terminados.',
          '[Reseña de web-search-mcp](/es/power-local-llm/web-search-mcp-review) — acceso a búsqueda web para LLM locales mediante un servidor MCP alojado en local.',
          '[Reseña de LocalMCP](/es/power-local-llm/localmcp-review) — app de la Mac App Store que ejecuta un servidor MCP local para que tu cliente de IA busque en Mail, Calendario, Contactos, Recordatorios y Notas.',
          '[Herramientas de imagen y vídeo comparadas](/es/power-local-llm/local-llm-images-video-compared) — la comparación de categoría para herramientas de imagen y vídeo.',
          '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-fr.webp',
    title: 'Avis sur CozyClay : studio de previs gratuit dans le navigateur pour la vidéo IA, avec serveur MCP',
    seoTitle: 'Avis sur CozyClay : previs gratuit pour vidéo IA, MCP',
    intro:
      'CozyClay est un studio de previs 3D gratuit et open source qui fonctionne dans un onglet de navigateur. Vous bloquez une scène, placez les personnages, réglez la caméra et les coupes, puis exportez le plan pour un modèle vidéo IA sous forme de vidéo de référence avec prompt, de vidéo de profondeur ou de mp4. Cet avis s\'appuie sur le site de l\'éditeur, le dépôt GitHub, ses pages de versions et sa page de confidentialité, lus le 23 décembre 2026, et porte sur le Studio gratuit, pas sur l\'application distincte CozyClay Desktop. PromptQuorum n\'a pas testé l\'application en pratique.',
    metaDescription:
      'CozyClay est un studio de previs 3D gratuit et open source pour navigateur qui exporte des plans vers des modèles vidéo IA, avec serveur MCP.',
    twitterDescription:
      'CozyClay bloque des scènes en 3D dans votre navigateur et exporte des plans pour modèles vidéo IA. Gratuit, AGPL, avec serveur MCP pour Claude et Cursor.',
    audience:
      'Créateurs vidéo utilisant des modèles vidéo IA, développeurs qui pilotent des outils via MCP et équipes qui évaluent un logiciel de previs gratuit',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'avis CozyClay',
      'CozyClay MCP',
      'logiciel de previs gratuit',
      'previs 3D navigateur',
      'greybox vers vidéo IA',
      'installer CozyClay',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay est un studio de previs 3D gratuit et open source (AGPL) qui fonctionne dans un navigateur Chromium et prépare des plans pour des modèles vidéo IA.** Il a un serveur MCP. Cet avis porte sur le Studio, pas sur Desktop, et PromptQuorum ne l\'a pas testé.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que CozyClay et à qui s\'adresse-t-il ?',
        answer:
          'CozyClay est un studio 3D dans le navigateur pour préparer un plan vidéo avant de payer un modèle vidéo IA pour le générer. Il convient à ceux qui veulent maîtriser la mise en scène, la caméra et le rythme, et qui acceptent d\'utiliser un projet open source récent.',
        bullets: [
          'Fonctionne dans un navigateur Chromium ; .dmg macOS, installateur Windows ou npx cozyclay avec Node.js 22.19+.',
          'Prix : gratuit ; licence AGPL-3.0-or-later.',
          'Exporte une référence vidéo IA (un zip avec vidéo de référence et prompt), une vidéo de profondeur et un mp4 ; avec Alt, il ajoute un pack d\'images clés, des images de profondeur et de normales, une planche de storyboard et une liste de coupes OTIO.',
          'Un serveur MCP et un panneau d\'agent permettent à des assistants de modifier la scène en direct.',
          'Les statistiques d\'usage, que l\'éditeur décrit comme anonymes, sont activées par défaut et peuvent être désactivées ; le studio web hébergé enregistre en plus des sessions avec le contenu de l\'écran (champs de saisie et conversation avec l\'agent masqués).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Présentation', anchor: 'overview' },
      { label: 'Comment l\'obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Confidentialité et flux de données', anchor: 'privacy' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce que PromptQuorum n\'a pas pu vérifier', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'CozyClay permet de bloquer une scène 3D, de placer des personnages et de régler des mouvements de caméra dans le navigateur, puis d\'exporter le plan sous forme d\'image, de clip de référence et de prompt pour un modèle vidéo IA.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-le comme une scène de répétition greybox gratuite pour la vidéo IA : vous décidez où se tient chacun et où va la caméra avant de payer une génération. L\'application ne produit pas la vidéo finale ; c\'est un modèle vidéo externe qui s\'en charge.',
          },
        ],
        items: [
          'Gratuit et open source sous AGPL-3.0-or-later ; la page d\'accueil de l\'éditeur qualifie le Studio de gratuit et open source, et PromptQuorum n\'a trouvé aucune offre payante du Studio sur les pages de l\'éditeur.',
          'Fonctionne dans un navigateur Chromium. macOS dispose d\'un .dmg, Windows d\'un installateur .exe, toutes les plateformes peuvent lancer npx cozyclay avec Node.js 22.19 ou plus récent, et un studio web hébergé est ouvert sur [cozyclay.org/app](https://cozyclay.org/app/).',
          'Un serveur MCP (npx -y cozyclay mcp) permet à Claude Desktop, Claude Code, Cursor et d\'autres clients MCP de modifier la scène.',
          'Les statistiques d\'usage, que l\'éditeur décrit comme anonymes, sont activées par défaut ; désactivation avec cclay telemetry off ou DO_NOT_TRACK=1. Le studio web hébergé enregistre en plus des sessions avec le contenu de l\'écran (champs de saisie et conversation avec l\'agent masqués).',
          'PromptQuorum n\'a pas testé l\'application. Le projet est jeune (dépôt créé en juillet 2026, dernière version 3.3.10 le 14 décembre 2026) et la page de comparaison de l\'éditeur annonce elle-même des aspérités.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La vidéo elle-même vient d\'un modèle vidéo IA externe que vous choisissez et payez séparément. CozyClay prépare l\'entrée ; PromptQuorum n\'a pas vérifié dans quelle mesure un modèle la respecte.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Présentation',
        content: [
          '**CozyClay est un studio de « previs » 3D dans le navigateur : vous préparez d\'abord un plan en 3D, puis un modèle vidéo IA le rend.**',
          'Le projet est réalisé par Doyun (utilisateur GitHub HaD0Yun) ; le README mentionne « Made by Doyun Ha ». Il est publié sous AGPL-3.0-or-later. La version 3.3.10 est sortie le 14 décembre 2026 et le dernier commit sur main date du 22 décembre 2026 : le développement se poursuit et aucun avertissement de projet abandonné ne s\'applique. Le dépôt a été créé en juillet 2026.',
          'Cet avis porte sur CozyClay Studio, l\'éditeur gratuit et open source de ce dépôt. Le README et la page d\'accueil de l\'éditeur décrivent CozyClay Desktop comme une application Mac distincte, avec canevas, agent et vos comptes vidéo IA existants ; la page d\'accueil la présente en accès anticipé, réservée au Mac et limitée à 200 créateurs. PromptQuorum a lu ces pages mais ne traite pas Desktop.',
          'L\'éditeur décrit un flux en quatre étapes. Scène : construire le décor avec des bâtiments, des accessoires, des lumières et des acteurs en forme de cube, à la main ou en le demandant à l\'agent. Mouvement : dire en une phrase ce qui se passe ; l\'agent en fait un mouvement et vérifie que les pieds restent posés et que les mains restent sur ce qu\'elles tiennent ; selon le journal des modifications, un modèle rédacteur de mouvement écrit la spécification et un moteur déterministe génère chaque image. Tournage : placer des plans sur la timeline, poser un rail pour la caméra ou suivre un acteur et regarder à travers l\'objectif. Export : confier le plan à un modèle vidéo.',
          'Selon le README, Fichier › Exporter donne trois fichiers : une référence vidéo IA (un zip avec une vidéo de référence en mosaïque et flou et un prompt avec l\'action de chaque plan), une vidéo de profondeur et un mp4. Avec Alt, il ajoute un pack d\'images clés, des images de profondeur et de normales, une planche de storyboard et une liste de coupes OTIO. Chaque modification, y compris chaque changement de l\'agent, est une seule étape d\'annulation.',
          'Selon le journal des modifications, la version 3.3.0 (24 novembre 2026) a ajouté l\'export de référence vidéo IA, une figure en cube à la place de l\'ancien maillage X Bot et le rendu toon par défaut, et a supprimé les projets Storyboard. Le README indique qu\'un modèle vidéo copie tout ce que montre la référence, y compris les poses raides de la figure en cube ; la référence masque donc la figure et conserve la caméra, les coupes et la mise en place.',
          'Ces descriptions sont des déclarations de l\'éditeur. PromptQuorum n\'a pas exécuté l\'application et n\'a vérifié ni la qualité des mouvements, ni celle des exports, ni la façon dont les modèles vidéo IA suivent les plans exportés.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Comment l\'obtenir',
        content: [
          '**Vous pouvez utiliser CozyClay dans le navigateur, l\'installer depuis un téléchargement macOS ou Windows, ou le lancer avec une seule commande npx.**',
          'Le site de l\'éditeur propose CozyClay.dmg pour macOS (macOS 12 ou plus récent ; selon sa page de version, signé et notarisé) et CozyClay-Setup.exe pour Windows. Le premier lancement télécharge CozyClay et peut prendre quelques minutes. L\'installateur Windows n\'est pas signé : Windows affiche « Windows a protégé votre ordinateur », choisissez Informations complémentaires puis Exécuter quand même ; selon sa page de version, il s\'installe pour l\'utilisateur courant et embarque son propre Node.js. Le studio s\'ouvre dans votre navigateur à une adresse locale (127.0.0.1:5180/app/ avec npx). N\'exécutez un installateur que si vous faites confiance à la source du téléchargement ; PromptQuorum n\'a ni analysé ni exécuté le fichier.',
        ],
        columns: ['Plateforme', 'Comment l\'obtenir'],
        rows: [
          { 'Plateforme': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', 'Comment l\'obtenir': 'Télécharger CozyClay.dmg (macOS 12+)' },
          { 'Plateforme': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', 'Comment l\'obtenir': 'Télécharger CozyClay-Setup.exe (non signé)' },
          { 'Plateforme': '[Linux / tout système](https://github.com/HaD0Yun/CozyClay#readme)', 'Comment l\'obtenir': 'Lancer npx cozyclay (Node.js 22.19+, Chromium)' },
          { 'Plateforme': '[Studio web hébergé](https://cozyclay.org/app/)', 'Comment l\'obtenir': 'Ouvrir le studio dans un onglet, sans installation' },
        ],
        note: 'Le README décrit la voie npx pour Linux, et la boîte de dialogue d\'installation de l\'éditeur propose un onglet Linux avec Node.js et npx ; aucun installateur Linux n\'est indiqué. Le studio web hébergé est la copie en ligne du studio sur le site de l\'éditeur ; selon la page de confidentialité, il enregistre en plus des sessions avec le contenu de l\'écran, les champs de saisie et la conversation avec l\'agent étant masqués (voir Confidentialité et flux de données).',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**CozyClay demande un navigateur basé sur Chromium et, pour la voie npx, Node.js 22.19 ou plus récent ; ni GPU, ni Python, ni téléchargement de modèle.**',
          'Ces exigences viennent du README. La page de comparaison de l\'éditeur indique que Safari et Firefox ne sont pas pris en charge. Aucun chiffre de RAM ou de disque n\'est publié, et PromptQuorum n\'a pas mesuré la consommation de ressources.',
        ],
        columns: ['Élément', 'Chiffre indiqué'],
        rows: [
          { 'Élément': 'Navigateur', 'Chiffre indiqué': 'Basé sur Chromium (ni Safari ni Firefox)' },
          { 'Élément': 'Node.js', 'Chiffre indiqué': '22.19 ou plus récent (voie npx)' },
          { 'Élément': 'GPU', 'Chiffre indiqué': 'Non requis (README)' },
          { 'Élément': 'Python / modèle à télécharger', 'Chiffre indiqué': 'Non requis (README)' },
          { 'Élément': 'Installateur macOS', 'Chiffre indiqué': 'macOS 12 ou plus récent (site)' },
          { 'Élément': 'RAM / disque', 'Chiffre indiqué': 'Non indiqué' },
          { 'Élément': 'Réseau', 'Chiffre indiqué': 'Premier lancement : téléchargement ; agent : requis' },
        ],
        note: 'Les fonctions d\'agent demandent un fournisseur de modèle (une connexion ChatGPT ou votre propre clé API) et donc un accès réseau. Le modèle vidéo IA qui rend le clip final est séparé.',
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          '**Le cœur de CozyClay est un éditeur 3D pour mettre un plan en scène, avec trois façons de le piloter par IA.** Tous les points ci-dessous sont des déclarations de l\'éditeur tirées du site et du README.',
        ],
        items: [
          'Construire le décor avec des bâtiments, des accessoires, des lumières et des acteurs en forme de cube, à la main ou en le demandant à l\'agent.',
          'Dire en une phrase ce qui se passe ; selon le README, l\'agent en fait un mouvement et vérifie que les pieds restent posés et que les mains restent sur ce qu\'elles tiennent. Selon le journal des modifications, un modèle rédacteur de mouvement écrit la spécification et un moteur déterministe génère chaque image.',
          'Placer des plans sur la timeline, poser un rail pour la caméra ou suivre un acteur et regarder à travers l\'objectif pour cadrer chaque plan.',
          'Exporter une référence vidéo IA (un zip avec une vidéo de référence en mosaïque et flou et un prompt avec l\'action de chaque plan), une vidéo de profondeur et un mp4 ; avec Alt, un pack d\'images clés, des images de profondeur et de normales, une planche de storyboard et une liste de coupes OTIO s\'ajoutent.',
          'Commandes de la vue selon la page du Studio : clic droit et glisser pour regarder autour, bouton droit plus W, A, S, D pour marcher et Q ou E pour descendre ou monter la grue, glisser avec le bouton central pour panoramiquer, Alt et glisser pour orbiter autour de la sélection, molette pour le travelling avant et arrière, W, E et R pour les outils déplacer, pivoter et mettre à l\'échelle, F pour cadrer la sélection.',
          'Un panneau d\'agent (Cmd/Ctrl+B) où l\'on se connecte avec ChatGPT ou utilise sa propre clé pour Anthropic, OpenAI, Gemini, MiniMax, OpenRouter ou CLIProxyAPI.',
          'Un serveur MCP (npx -y cozyclay mcp) pour Claude Desktop, Claude Code, Cursor ou tout client MCP. Selon le README MCP, il fonctionne en direct avec l\'éditeur ouvert, ou en mémoire sans navigateur pour les outils de scène, de caméra, de prompt et de fichier de projet.',
          'Une interface en terminal (cclay live status --wait) pour les agents de code qui pilotent un studio en cours d\'exécution avec du JSON en entrée et en sortie ; chaque modification correspond à une étape d\'annulation.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**CozyClay collecte par défaut des statistiques d\'usage que l\'éditeur décrit comme anonymes, affirme ne jamais collecter le contenu des projets ni le texte des prompts, et permet de désactiver ces statistiques.**',
          'Selon la page de confidentialité (en vigueur depuis le 18 novembre 2026), le site utilise PostHog (US Cloud) et Cloudflare Web Analytics, sans cookies, et respecte Do-Not-Track ; PostHog conserve un identifiant pseudonyme aléatoire dans le localStorage du navigateur, et le pays provient du GeoIP à la réception. Le studio web hébergé (/app/) enregistre des sessions anonymes : l\'écran avec la vue 3D échantillonnée à faible cadence, les champs de saisie et la conversation avec l\'agent étant masqués, sans console ni contenu réseau. La page d\'accueil et le paquet npm n\'enregistrent jamais de sessions. Le paquet npm stocke un identifiant d\'installation aléatoire dans un fichier d\'état local et envoie des événements regroupés comme le premier lancement, la durée de session et le nombre d\'actions. Selon la page, le texte des prompts, les noms de ressources et de fichiers, le contenu des projets et les chemins locaux ne sont pas collectés ; pour un prompt envoyé à l\'agent, une tranche de longueur et un degré de similarité avec le prompt précédent quittent l\'appareil.',
          'Vous pouvez refuser avec cclay telemetry off, la variable d\'environnement COZYCLAY_TELEMETRY=0, DO_NOT_TRACK=1 ou l\'interrupteur de la barre supérieure du studio. Les copies du code source, les forks, les serveurs de développement, la CI et les tests n\'envoient rien, selon l\'éditeur.',
          'Les fonctions d\'agent et de modèle envoient vos requêtes au fournisseur que vous connectez, selon ses conditions. La page de confidentialité cite PostHog (US Cloud) et Cloudflare (Web Analytics) pour le site et, pour une démo de mouvement hébergée, la connexion Google, le stockage Cloudflare R2 et Cloudflare Turnstile ; la démo reçoit l\'adresse e-mail et le profil de base de votre compte Google et conserve votre prompt et le résultat jusqu\'à 30 jours, et la page indique qu\'elle n\'est pas ouverte au public pour le moment. PromptQuorum n\'a trouvé ni nom de société, ni adresse, ni droit applicable sur les pages de l\'éditeur ni dans le README (lu le 23 décembre 2026).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        content: [
          '**CozyClay convient à ceux qui veulent préparer un plan vidéo IA avant de payer pour le générer.**',
        ],
        items: [
          'Les créateurs vidéo qui veulent la même mise en place, le même rythme et la même caméra à chaque prise d\'un modèle vidéo IA.',
          'Les développeurs et utilisateurs d\'agents qui veulent qu\'un assistant modifie une scène 3D via MCP ou une interface en terminal.',
          'Ceux qui veulent un outil de previs gratuit et open source qui, selon le README, fonctionne dans un onglet de navigateur sans GPU.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que PromptQuorum n\'a pas pu vérifier',
        content: [
          '**CozyClay convient mal dans certains cas, et plusieurs détails restent non vérifiés.**',
        ],
        items: [
          'Ne convient pas : à qui a besoin d\'un rendu photoréaliste ou d\'un travail de lumière. L\'éditeur indique que la sortie est volontairement une passe d\'argile à plat.',
          'Ne convient pas : aux utilisateurs de Safari ou de Firefox, car l\'éditeur indique que seuls les navigateurs Chromium sont pris en charge.',
          'Ne convient pas : à qui veut une vidéo terminée depuis un seul outil. Un modèle vidéo IA externe rend le clip final et a son propre coût.',
          'Ne convient pas : aux organisations qui ne peuvent pas utiliser de logiciel sous licence AGPL. Selon LICENSING.md, les versions modifiées proposées via un réseau doivent fournir leur code source. Ce résumé de la licence ne constitue pas un conseil juridique.',
          'Non vérifié : la qualité du mouvement, les contrôles de collision et la qualité des exports, y compris le modèle rédacteur de mouvement de la 3.3 ; le journal des modifications cite lui-même des limites connues, comme un mouvement qui prend des minutes. PromptQuorum n\'a pas exécuté l\'application.',
          'Non vérifié : quels modèles vidéo suivent bien les plans exportés. Le site de l\'éditeur montre des exemples Seedance 2.5 et indique que les exports sont conçus pour Seedance, Kling et Veo ; aucun test indépendant n\'a été trouvé.',
          'Non vérifié : quelle version les installateurs exécutent. Les notes de version de Windows indiquent que l\'installateur lance toujours le CozyClay le plus récent.',
          'Non vérifié : la société ou le pays derrière le projet. PromptQuorum n\'a trouvé ni nom de société, ni adresse, ni droit applicable sur les pages d\'accueil, Studio, confidentialité et comparaison de l\'éditeur ni sur ses pages [greybox-to-video](https://cozyclay.org/greybox-to-video/), [seedance-camera-control](https://cozyclay.org/seedance-camera-control/) et [ai-video-canvas](https://cozyclay.org/ai-video-canvas/), ni dans le README, LICENSING.md ou CLA.md (lu le 23 décembre 2026) ; le README mentionne « Made by Doyun Ha ».',
          'Non vérifié : avis indépendants ou nombre d\'utilisateurs. Les pages tierces que PromptQuorum a lues ([Stork](https://www.stork.ai/fr/cozyclay-3-0), [MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) et une copie du README sur [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)) sont antérieures à la version 3.3.0 ou reprennent le matériel de l\'éditeur ; aucune n\'a donc compté comme test indépendant de la version actuelle, et la page de comparaison de l\'éditeur lui-même n\'a pas non plus été traitée comme indépendante.',
          'Non vérifié : la stabilité. Le dépôt a été créé en juillet 2026, et la page de l\'éditeur annonce des aspérités et un journal des modifications qui évolue vite.',
          'Non vérifié : la raideur du mouvement dans les modèles vidéo. Un [article du blog Stork](https://www.stork.ai/blog/fr/the-free-ai-previz-tool-that-fixes-shot-chaos) d\'octobre 2026, antérieur à la version 3.3.0, avertit que nourrir un modèle vidéo d\'une animation 3D rigide peut donner un mouvement raide et robotique, et le README indique que l\'export de référence de la 3.3 masque la figure pour cette raison. PromptQuorum n\'a testé aucune de ces deux affirmations.',
          'Note : les contributeurs signent un CLA qui, selon CLA.md, permet au mainteneur de concéder les contributions sous d\'autres conditions, y compris propriétaires ; selon CLA.md, le code source public reste disponible sous une licence open source tant que le projet est maintenu ; selon LICENSING.md, il reste disponible sous une licence open source.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay face aux alternatives',
        itemHeadings: true,
        content: [
          '**CozyClay est un outil de previs gratuit et open source pour navigateur ; PromptQuorum ne l\'a pas comparé en pratique aux alternatives.** Les alternatives ci-dessous viennent de la page de comparaison de l\'éditeur ; les descriptions reflètent donc son point de vue, pas un test indépendant.',
        ],
        columns: ['Outil', 'Noté dans les sources'],
        rows: [
          { 'Outil': 'CozyClay', 'Noté dans les sources': 'Gratuit sous AGPL-3.0 ; navigateur ; export modèles vidéo' },
          { 'Outil': 'Blender', 'Noté dans les sources': 'Gratuit ; GPL ; bureau ; rendu manuel d\'une passe d\'argile' },
          { 'Outil': 'Unreal Engine', 'Noté dans les sources': 'Gratuit en previs ; source disponible ; installation lourde' },
          { 'Outil': 'Previs Pro', 'Noté dans les sources': 'Payant ; app iPad, iPhone et Mac' },
          { 'Outil': 'FrameForge', 'Noté dans les sources': 'Payant ; bureau ; équipes storyboard et previs' },
          { 'Outil': 'Cine Tracer', 'Noté dans les sources': 'Payant ; bureau sur Steam ; éclairage en temps réel' },
          { 'Outil': 'Higgsfield 3D Jutsu', 'Noté dans les sources': 'Abonnement ; navigateur ; alimente les outils de Higgsfield' },
          { 'Outil': 'Storyflow', 'Noté dans les sources': 'Offre gratuite et payante ; navigateur ; vue 2D de dessus' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'CozyClay est-il gratuit ?',
            a: 'Oui, pour le Studio : gratuit à utiliser et à héberger soi-même selon les conditions de l\'AGPL (voir la réponse sur la licence). CozyClay Studio est gratuit et open source sous AGPL-3.0-or-later, la page d\'accueil de l\'éditeur le qualifie de gratuit et open source, et PromptQuorum n\'a trouvé aucune offre payante du Studio sur les pages de l\'éditeur. Le modèle vidéo IA auquel vous confiez les plans est séparé et peut facturer chaque génération, le panneau d\'agent demande un compte ou une clé chez un fournisseur de modèle, et CozyClay Desktop est un produit distinct.',
          },
          {
            q: 'CozyClay génère-t-il lui-même la vidéo ?',
            a: 'Non. CozyClay prépare le plan : une image de départ, un clip de référence greybox, les données de caméra et un prompt. Un modèle vidéo IA externe, comme Seedance 2.5 dans les démos de l\'éditeur, rend la vidéo finale.',
          },
          {
            q: 'Comment installer CozyClay ?',
            a: 'Téléchargez CozyClay.dmg pour macOS ou CozyClay-Setup.exe pour Windows sur le site de l\'éditeur, lancez npx cozyclay avec Node.js 22.19 ou plus récent et un navigateur Chromium, ou ouvrez le studio web hébergé sur [cozyclay.org/app](https://cozyclay.org/app/). L\'installateur Windows n\'est pas signé, donc Windows affiche un avertissement.',
          },
          {
            q: 'Claude ou Cursor peuvent-ils piloter CozyClay ?',
            a: 'Oui, selon l\'éditeur. Ajoutez le serveur MCP avec la commande npx -y cozyclay mcp à Claude Desktop, Claude Code, Cursor ou un autre client MCP. Avec le studio ouvert, les appels d\'outils pilotent la vue visible ; sans lui, certains outils s\'exécutent en mémoire.',
          },
          {
            q: 'Quelles données CozyClay collecte-t-il ?',
            a: 'Par défaut, il collecte des statistiques d\'usage regroupées via PostHog, que l\'éditeur décrit comme anonymes, avec un identifiant d\'installation aléatoire, et affirme ne jamais collecter le texte des prompts, les noms de fichiers ni le contenu des projets. Le studio web hébergé enregistre en plus des sessions avec le contenu de l\'écran (champs de saisie et conversation avec l\'agent masqués). Vous pouvez désactiver les statistiques du paquet npm avec cclay telemetry off ou DO_NOT_TRACK=1.',
          },
          {
            q: 'Quels navigateurs CozyClay prend-il en charge ?',
            a: 'Uniquement les navigateurs basés sur Chromium, selon le développeur ; sa page de comparaison indique que Safari et Firefox ne sont pas pris en charge. La voie npx exige aussi Node.js 22.19 ou une version plus récente.',
          },
          {
            q: 'CozyClay a-t-il besoin d\'un GPU ?',
            a: 'Non, d\'après le README : ni GPU, ni Python, ni téléchargement de modèle. Aucun chiffre de RAM ou de disque n\'est publié, et PromptQuorum n\'a pas mesuré la consommation de ressources.',
          },
          {
            q: 'Que peut exporter CozyClay ?',
            a: 'Selon le README, Fichier › Exporter donne une référence vidéo IA (un zip avec une vidéo de référence en mosaïque et flou et un prompt avec l\'action de chaque plan), une vidéo de profondeur et un mp4. Avec Alt, un pack d\'images clés, des images de profondeur et de normales, une planche de storyboard et une liste de coupes OTIO s\'ajoutent. Les projets Storyboard ont été supprimés dans la version 3.3.0.',
          },
          {
            q: 'Avec quels fournisseurs de modèles le panneau d\'agent fonctionne-t-il ?',
            a: 'D\'après le README, vous vous connectez avec ChatGPT ou utilisez votre propre clé pour Anthropic, OpenAI, Gemini, MiniMax, OpenRouter ou CLIProxyAPI. Le panneau nécessite un accès réseau, et les requêtes partent chez le fournisseur que vous connectez, selon ses conditions.',
          },
          {
            q: 'Quelle licence CozyClay utilise-t-il ?',
            a: 'AGPL-3.0-or-later, selon LICENSING.md. Les versions modifiées proposées via un réseau doivent fournir leur code source ; demandez à votre service juridique si votre organisation restreint les logiciels AGPL. Les contributeurs signent un CLA qui permet au mainteneur de proposer des conditions de licence supplémentaires. Ce résumé de la licence ne constitue pas un conseil juridique.',
          },
          {
            q: 'PromptQuorum a-t-il testé CozyClay ?',
            a: 'Non. Cette fiche s\'appuie sur le site du développeur, le dépôt GitHub, les pages de versions et la page de confidentialité. La qualité du mouvement, la qualité des exports et la façon dont les modèles vidéo suivent les plans exportés ne sont pas vérifiées.',
          },
          {
            q: 'CozyClay est-il activement développé ?',
            a: 'La version 3.3.10 est sortie le 14 décembre 2026 et le dernier commit sur main date du 22 décembre 2026 (lu le 23 décembre 2026). Le dépôt a été créé en juillet 2026, et la page de comparaison de l\'éditeur annonce des aspérités.',
          },
          {
            q: 'Comment déplacer la caméra dans CozyClay Studio ?',
            a: 'Selon la page du Studio de l\'éditeur : clic droit et glisser pour regarder autour, maintenir le bouton droit et appuyer sur W, A, S ou D pour marcher et sur Q ou E pour descendre ou monter la grue, glisser avec le bouton central pour panoramiquer, Alt et glisser pour orbiter autour de la sélection, molette pour le travelling et F pour cadrer la sélection. W, E et R passent entre déplacer, pivoter et mettre à l\'échelle, et Ctrl ou Cmd plus Z annule.',
          },
          {
            q: 'Quelle différence entre CozyClay Studio et CozyClay Desktop ?',
            a: 'Studio est l\'éditeur de previs 3D gratuit et open source qui fonctionne dans un navigateur Chromium et fait l\'objet de cet avis. Selon le README et la page d\'accueil de l\'éditeur, Desktop est une application Mac distincte, avec canevas, agent et vos comptes vidéo IA existants ; elle est en accès anticipé, limitée à 200 créateurs, Windows étant prévu. PromptQuorum n\'a pas examiné Desktop.',
          },
          {
            q: 'Où se trouve le dépôt GitHub de CozyClay, et Cozy Clay est-il le même projet ?',
            a: 'Le dépôt est [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) sur GitHub, sous AGPL-3.0, et le README mentionne Doyun Ha. L\'éditeur écrit le nom en un seul mot, CozyClay ; les pages qui l\'écrivent Cozy Clay, comme l\'[article de MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/), décrivent ce même outil. L\'adresse [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) redirige vers ce dépôt (lu le 23 décembre 2026).',
          },
          {
            q: 'Qu\'est-ce qui a changé dans CozyClay 3.0 et 3.3 ?',
            a: 'Selon le journal des modifications, la version 3.0.0 (19 octobre 2026) a remplacé le mouvement généré par une spécification de mouvement qu\'un compilateur déterministe calcule image par image, et supprimé l\'ancien moteur de génération de mouvement. La version 3.3.0 (24 novembre 2026) a ajouté l\'export de référence vidéo IA, un modèle rédacteur de mouvement avec moteur déterministe, une figure en cube à la place du maillage X Bot et le rendu toon par défaut, et supprimé les projets Storyboard. La dernière version est la 3.3.10 (14 décembre 2026).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**CozyClay mérite un coup d\'œil si vous utilisez des modèles vidéo IA et voulez fixer la mise en scène et la caméra avant de payer une génération.**',
          'Sur le papier, il couvre beaucoup pour un outil gratuit : une scène 3D, un agent qui transforme une phrase en mouvement, des plans et des rails de caméra, un export de référence vidéo IA, un panneau d\'agent, un serveur MCP et des installateurs macOS et Windows. Le développement est actif, avec la version 3.3.10 le 14 décembre 2026 et un commit le 22 décembre 2026.',
          'Les compromis sont réels. Selon l\'éditeur, le projet est jeune, ne fonctionne que dans des navigateurs Chromium et produit volontairement un rendu plat façon argile ; il dépend aussi d\'un modèle vidéo externe pour le résultat final. Les statistiques d\'usage, que l\'éditeur décrit comme anonymes, sont activées par défaut, le studio web hébergé enregistre en plus des sessions avec le contenu de l\'écran (champs de saisie et conversation avec l\'agent masqués) et PromptQuorum n\'a trouvé ni nom de société, ni adresse, ni pays sur les pages de l\'éditeur. PromptQuorum n\'a pas testé l\'application : essayez-la sur une petite scène et vérifiez l\'export dans votre modèle vidéo avant de vous y fier.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de CozyClay](https://cozyclay.org) — Studio et Desktop, options d\'installation, accès anticipé, lu le 23 décembre 2026.',
          '[Page CozyClay Studio](https://cozyclay.org/studio/) — commandes de la vue et fonctions du Studio, lu le 23 décembre 2026.',
          '[Page de confidentialité de CozyClay](https://cozyclay.org/privacy/) — statistiques, enregistrement de sessions, désactivation, ce qui n\'est pas collecté, démo hébergée, en vigueur depuis le 18 novembre 2026, lu le 23 décembre 2026.',
          '[Logiciels de previs comparés](https://cozyclay.org/previs-software/) — comparaison d\'outils de previs par l\'éditeur et limites indiquées, lu le 23 décembre 2026.',
          '[Dépôt GitHub de CozyClay](https://github.com/HaD0Yun/CozyClay) — dépôt, licence, date de création et dernier commit, lu le 23 décembre 2026.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — démarrage rapide, fonctions, export, accès d\'agent et configuration MCP, lu le 23 décembre 2026.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — versions 3.0.0 à 3.3.10, fonctions supprimées et limites connues, lu le 23 décembre 2026.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later et l\'historique GPL-3.0-or-later antérieur, lu le 23 décembre 2026.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — accord de licence de contributeur, lu le 23 décembre 2026.',
          '[Divulgation des statistiques et de la confidentialité](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — liste complète des événements collectés, lu le 23 décembre 2026.',
          '[README MCP](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — modes MCP avec et sans éditeur, lu le 23 décembre 2026.',
          '[Version v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — dernière version et sa date, lu le 23 décembre 2026.',
          '[Version de l\'installateur Windows](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe et la note sur l\'absence de signature, lu le 23 décembre 2026.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg, lu le 23 décembre 2026.',
          '[Paquet npm](https://www.npmjs.com/package/cozyclay) — dernière version publiée, lu le 23 décembre 2026.',
          '[Stork : CozyClay 3.0](https://www.stork.ai/fr/cozyclay-3-0) — page produit d\'un tiers, lu le 23 décembre 2026 ; non traité comme test indépendant.',
          '[Blog Stork : The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/fr/the-free-ai-previz-tool-that-fixes-shot-chaos) — article d\'un tiers d\'octobre 2026 (antérieur à la version 3.3.0) sur le mouvement raide des proxys, lu le 23 décembre 2026.',
          '[MindStudio : CozyClay, un outil de previz 3D gratuit](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — article d\'un tiers d\'octobre 2026, lu le 23 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur OpenMontage](/fr/power-local-llm/openmontage-review) — production vidéo agentique open source : votre assistant de code IA fait la recherche, le script, la génération et le rendu de vidéos finies.',
          '[Avis sur web-search-mcp](/fr/power-local-llm/web-search-mcp-review) — recherche web pour LLM locaux via un serveur MCP hébergé en local.',
          '[Avis sur LocalMCP](/fr/power-local-llm/localmcp-review) — app du Mac App Store qui exécute un serveur MCP local pour que votre client IA cherche dans Mail, Calendrier, Contacts, Rappels et Notes.',
          '[Outils image et vidéo comparés](/fr/power-local-llm/local-llm-images-video-compared) — la comparaison de catégorie pour les outils image et vidéo.',
          '[Répertoire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-ja.webp',
    title: 'CozyClayレビュー：AI動画向けの無料ブラウザ版プリビズスタジオ、MCPサーバー付き',
    seoTitle: 'CozyClayレビュー：AI動画向けプリビズ、MCP対応',
    intro:
      'CozyClayは、ブラウザのタブで動く無料のオープンソース3Dプリビズスタジオです。シーンを組み、キャラクターにポーズを付け、カメラとカットを設定し、そのショットをAI動画モデル向けに、プロンプト付きの参照動画、深度動画、またはmp4として書き出せます。このレビューは、開発者のサイト、GitHubリポジトリ、リリースページ、プライバシーページを2026年12月23日に読み取った内容に基づいており、対象は無料のStudioで、別アプリのCozyClay Desktopは含みません。PromptQuorumはこのアプリを実際には試していません。',
    metaDescription:
      'CozyClayはブラウザで動く無料のオープンソース3Dプリビズスタジオ。AI動画モデル向けにショットを書き出し、MCPサーバーも備えます。導入、プライバシー、制限。',
    twitterDescription:
      'CozyClayはブラウザ上で3Dシーンを組み、AI動画モデル向けにショットを書き出します。無料、AGPL、ClaudeやCursor向けMCPサーバー付き。',
    audience:
      'AI動画モデルを使う動画クリエイター、MCPでツールを操作する開発者、無料のプリビズソフトを検討しているチーム',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'CozyClay レビュー',
      'CozyClay MCP',
      '無料 プリビズ ソフト',
      'ブラウザ 3D プリビズ',
      'グレーボックス AI動画',
      'CozyClay インストール',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClayは、Chromiumブラウザで動き、AI動画モデル向けにショットを準備する無料のオープンソース（AGPL）3Dプリビズスタジオです。** Claude Codeなどのアシスタント向けにMCPサーバーを備えています。このレビューの対象はStudioで、CozyClay Desktopは含みません。PromptQuorumはテストしていません。',
    quickAnswerTop: {
      ja: {
        question: 'CozyClayとは何で、誰に向いていますか？',
        answer:
          'CozyClayは、AI動画モデルに生成の費用を払う前に動画のショットを計画するための、ブラウザ上の3Dスタジオです。演出、カメラ、タイミングを自分で決めたく、新しいオープンソースプロジェクトを使える方に向いています。',
        bullets: [
          'Chromiumブラウザで動作。macOS用.dmg、Windows用インストーラー、またはNode.js 22.19以降でnpx cozyclay。',
          '料金：無料。ライセンスはAGPL-3.0-or-later。',
          'AI動画参照（参照動画とプロンプトのzip）、深度動画、mp4を書き出します。Altを押すと、キーフレームパック、深度・法線の静止画、ストーリーボードシート、OTIOカットリストが加わります。',
          'MCPサーバーとエージェントパネルで、アシスタントがシーンをライブで編集できます。',
          '開発者が匿名と説明する利用統計は既定でオンですが、オフにできます。ホスト型のウェブスタジオは画面内容のセッションリプレイも記録します（入力欄とエージェントとの会話はマスクされます）。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '概要', anchor: 'overview' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '機能', anchor: 'features' },
      { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかったこと', anchor: 'who-should-not-use' },
      { label: '代替ツール', anchor: 'alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'CozyClayは、ブラウザ上で3Dシーンを組み、キャラクターにポーズを付け、カメラの動きを設定し、そのショットをフレーム、参照クリップ、AI動画モデル向けのプロンプトとして書き出せます。',
          },
          {
            type: 'plain-terms',
            text: 'AI動画のための無料のグレーボックス稽古場だと考えてください。生成にお金を払う前に、全員の立ち位置とカメラの動きを決められます。最終的な動画はこのアプリではなく、外部の動画モデルが作ります。',
          },
        ],
        items: [
          'AGPL-3.0-or-laterの無料オープンソースです。開発者のホームページはStudioを無料のオープンソースとしており、PromptQuorumは開発者のページでStudioの有料プランを見つけられませんでした。',
          'Chromiumブラウザで動きます。macOSには.dmg、Windowsには.exeインストーラーがあり、どのプラットフォームでもNode.js 22.19以降でnpx cozyclayを実行できます。ホスト型のウェブスタジオは[cozyclay.org/app](https://cozyclay.org/app/)で開けます。',
          'MCPサーバー（npx -y cozyclay mcp）により、Claude Desktop、Claude Code、Cursorなどの各種MCPクライアントがシーンを編集できます。',
          '開発者が匿名と説明する利用統計は既定でオンです。オフにするにはcclay telemetry offまたはDO_NOT_TRACK=1を使います。ホスト型のウェブスタジオは画面内容のセッションリプレイも記録します（入力欄とエージェントとの会話はマスクされます）。',
          'PromptQuorumはこのアプリをテストしていません。プロジェクトは新しく（リポジトリは2026年7月作成、最新リリース3.3.10は2026年12月14日）、開発者自身の比較ページも粗い部分があることを前提としています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '動画そのものは、ユーザーが選んで別途料金を払う外部のAI動画モデルが作ります。CozyClayは入力を準備するだけで、各モデルがどこまで従うかはPromptQuorumでは確認していません。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概要',
        content: [
          '**CozyClayは、ブラウザで動く3Dの「プリビズ」スタジオです。先に3Dでショットを計画し、あとからAI動画モデルにレンダリングさせます。**',
          'プロジェクトはDoyun（GitHubユーザーHaD0Yun）が開発しており、READMEには「Made by Doyun Ha」とあります。AGPL-3.0-or-laterで公開されています。リリース3.3.10は2026年12月14日に公開され、mainの最新コミットは2026年12月22日だったため、開発は継続中で、放置プロジェクトの警告は該当しません。リポジトリは2026年7月に作成されました。',
          'このレビューが扱うのは、このリポジトリにある無料のオープンソースエディタ、CozyClay Studioです。READMEと開発者のホームページは、CozyClay Desktopをキャンバス、エージェント、既存のAI動画アカウントを備えた別のMacアプリと説明しており、ホームページではMac限定で200人のクリエイターに限ったアーリーアクセスとされています。PromptQuorumはそれらのページを読みましたが、Desktopはレビューしていません。',
          '開発者は4段階の流れを説明しています。ステージ：建物、小道具、ライト、キューブ型のキャラクターでセットを組みます。手作業でも、エージェントに頼んでも構いません。モーション：何が起きるかを一文で伝えると、エージェントがそれを動きにし、足が接地したままで手が持っているものから離れないかを確認します。変更履歴によれば、モーションライターモデルが仕様を書き、決定論的エンジンが各フレームを生成します。撮影：ショットをタイムラインに置き、カメラ用のレールを敷くか俳優を追従させ、レンズ越しに確認します。書き出し：ショットを動画モデルに渡します。',
          'READMEによると、ファイル › 書き出しで3つのファイルができます。AI動画参照（モザイクとぼかしの参照動画と、各ショットの動作を書いたプロンプトをまとめたzip）、深度動画、mp4です。Altを押すと、キーフレームパック、深度・法線の静止画、ストーリーボードシート、OTIOカットリストが加わります。エージェントによる変更を含め、すべての編集は元に戻す操作1回分です。',
          '変更履歴によると、リリース3.3.0（2026年11月24日）でAI動画参照の書き出し、従来のX Botメッシュに代わるキューブ型の人形、既定のトゥーンルックが加わり、Storyboardプロジェクトは削除されました。READMEは、動画モデルは参照に映るものをそのまま真似するため、硬いキューブ型の人形のポーズも写してしまうと述べており、参照ではこの人形を隠し、カメラ、カット、ブロッキングだけを残します。',
          'これらは開発者の説明です。PromptQuorumはアプリを実行しておらず、モーションの品質、書き出しの品質、AI動画モデルが書き出したショットにどこまで従うかは確認していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**CozyClayは、ブラウザで使う、macOSまたはWindows用ダウンロードからインストールする、npxコマンド1つで起動する、のいずれかで使えます。**',
          '開発者のサイトでは、macOS（macOS 12以降、リリースページによれば署名と公証済み）向けにCozyClay.dmg、Windows向けにCozyClay-Setup.exeを提供しています。初回起動時にCozyClayをダウンロードするため、数分かかることがあります。Windows版インストーラーはコード署名されていないため、「Windows によってPCが保護されました」と表示されます。「詳細情報」を選び、「実行」を押してください。リリースページによれば、現在のユーザー向けにインストールされ、専用のNode.jsを同梱しています。スタジオはブラウザでローカルアドレスに開きます（npxの場合は127.0.0.1:5180/app/）。ダウンロード元を信頼できる場合にのみインストーラーを実行してください。PromptQuorumはこのファイルをスキャンも実行もしていません。',
        ],
        columns: ['プラットフォーム', '入手方法'],
        rows: [
          { 'プラットフォーム': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', '入手方法': 'CozyClay.dmgをダウンロード（macOS 12以降）' },
          { 'プラットフォーム': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', '入手方法': 'CozyClay-Setup.exeをダウンロード（署名なし）' },
          { 'プラットフォーム': '[Linux／任意のOS](https://github.com/HaD0Yun/CozyClay#readme)', '入手方法': 'npx cozyclayを実行（Node.js 22.19以降、Chromium）' },
          { 'プラットフォーム': '[ホスト型ウェブスタジオ](https://cozyclay.org/app/)', '入手方法': 'インストール不要でタブから開く' },
        ],
        note: 'READMEはLinuxではnpx経由の方法を説明しており、開発者のインストール画面にはNode.jsとnpxを使うLinuxタブがあります。Linux用インストーラーは記載がありません。ホスト型ウェブスタジオは開発者のサイト上のオンライン版で、プライバシーページによれば画面内容のセッションリプレイも記録し、入力欄とエージェントとの会話はマスクされます（「プライバシーとデータの流れ」を参照）。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        content: [
          '**CozyClayにはChromiumベースのブラウザが必要で、npx経由ではNode.js 22.19以降も必要です。GPU、Python、モデルのダウンロードは不要です。**',
          'これらの要件はREADMEによるものです。開発者の比較ページには、SafariとFirefoxは非対応とあります。RAMやディスクの数値は公開されておらず、PromptQuorumもリソース使用量は測定していません。',
        ],
        columns: ['項目', '記載されている数値'],
        rows: [
          { '項目': 'ブラウザ', '記載されている数値': 'Chromiumベース（SafariとFirefoxは非対応）' },
          { '項目': 'Node.js', '記載されている数値': '22.19以降（npx経由）' },
          { '項目': 'GPU', '記載されている数値': '不要（README）' },
          { '項目': 'Python／モデルのダウンロード', '記載されている数値': '不要（README）' },
          { '項目': 'macOS用インストーラー', '記載されている数値': 'macOS 12以降（サイト）' },
          { '項目': 'RAM／ディスク', '記載されている数値': '記載なし' },
          { '項目': 'ネットワーク', '記載されている数値': '初回起動でダウンロード、エージェントも使用' },
        ],
        note: 'エージェント機能にはモデルプロバイダー（ChatGPTのサインインまたは自分のAPIキー）が必要で、ネットワーク接続も要ります。最終クリップをレンダリングするAI動画モデルは別です。',
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**CozyClayの中心は、ショットを演出するための3Dエディターと、AIで指示するための3つの方法です。** 以下はすべて、サイトとREADMEに基づく開発者の説明です。',
        ],
        items: [
          '建物、小道具、ライト、キューブ型のキャラクターでセットを組みます。手作業でも、エージェントに頼んでも構いません。',
          '何が起きるかを一文で伝えると、READMEによればエージェントがそれを動きにし、足が接地したままで手が持っているものから離れないかを確認します。変更履歴によれば、モーションライターモデルが仕様を書き、決定論的エンジンが各フレームを生成します。',
          'ショットをタイムラインに置き、カメラ用のレールを敷くか俳優を追従させ、レンズ越しに各ショットのフレーミングを確認します。',
          'AI動画参照（モザイクとぼかしの参照動画と各ショットの動作を書いたプロンプトのzip）、深度動画、mp4を書き出します。Altを押すと、キーフレームパック、深度・法線の静止画、ストーリーボードシート、OTIOカットリストが加わります。',
          'Studioページによるビューポート操作：右ドラッグで見回し、右ボタンを押しながらW・A・S・Dで移動、Q・Eでクレーンの下げ・上げ、中ボタンドラッグでパン、Altドラッグで選択物の周りを周回、スクロールでドリー、W・E・Rで移動・回転・拡縮ツール、Fで選択物にフレームを合わせます。',
          'エージェントパネル（Cmd/Ctrl+B）では、ChatGPTでサインインするか、Anthropic、OpenAI、Gemini、MiniMax、OpenRouter、CLIProxyAPIの自分のキーを使えます。',
          'Claude Desktop、Claude Code、Cursorなど任意のMCPクライアント向けのMCPサーバー（npx -y cozyclay mcp）。MCPのREADMEによれば、エディターを開いてライブで動作するか、ブラウザなしでメモリ上でシーン、カメラ、プロンプト、プロジェクトファイルのツールを使えます。',
          '実行中のスタジオをJSONの入出力で操作するコーディングエージェント向けのターミナルインターフェース（cclay live status --wait）。すべての変更は元に戻す操作1回分です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**CozyClayは既定で（開発者が匿名と説明する）利用統計を収集し、プロジェクトの内容やプロンプトのテキストは収集しないとしており、統計はオフにできます。**',
          'プライバシーページ（2026年11月18日施行）によれば、サイトはPostHog（US Cloud）とCloudflare Web Analyticsを使い、Cookieは使わず、Do-Not-Trackを尊重します。PostHogはランダムな仮名の識別子をブラウザのlocalStorageに保存し、国は取り込み時のGeoIPから得ています。ホスト型のウェブスタジオ（/app/）は、匿名のセッションリプレイを記録します。3Dビューポートを低いフレームレートで取り込んだ画面で、入力欄とエージェントとの会話はマスクされ、コンソールやネットワークの内容は記録されません。ランディングページとnpmパッケージはリプレイを一切記録しません。npmパッケージはランダムなインストール識別子をローカルの状態ファイルに保存し、初回起動、セッション時間、操作回数などの区分化されたイベントを送ります。同ページによれば、プロンプトのテキスト、アセット名やファイル名、プロジェクトの内容、ローカルパスは収集されません。エージェントに送ったプロンプトについては、長さの区分と、直前のプロンプトとの類似度の段階だけが端末から出ます。',
          'cclay telemetry off、環境変数COZYCLAY_TELEMETRY=0、DO_NOT_TRACK=1、またはスタジオ上部バーのスイッチでオプトアウトできます。開発者によれば、ソースのチェックアウト、フォーク、開発サーバー、CI、テストは何も送信しません。',
          'エージェントとモデルの機能は、接続したプロバイダーの利用条件のもとで、リクエストをそのプロバイダーに送ります。プライバシーページは、サイトについてはPostHog（US Cloud）とCloudflare（Web Analytics）を挙げ、ホスト型のモーションデモについてはGoogleサインイン、Cloudflare R2の保存領域、Cloudflare Turnstileを挙げています。デモはGoogleアカウントのメールアドレスと基本プロフィールを受け取り、プロンプトと生成結果を最長30日間保持し、同ページによれば現在は一般公開されていません。PromptQuorumは、開発者のページとREADMEで会社名、住所、準拠法を見つけられませんでした（2026年12月23日に読み取り）。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        content: [
          '**CozyClayは、AI動画のショットを生成にお金を払う前に計画したい人に向いています。**',
        ],
        items: [
          'AI動画モデルのどのテイクでも、同じ配置、タイミング、カメラにしたい動画クリエイター。',
          'アシスタントにMCPやターミナルインターフェース経由で3Dシーンを編集させたい開発者やエージェント利用者。',
          'READMEによればGPUなしでブラウザのタブで動く、無料のオープンソースのプリビズを求める人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        content: [
          '**CozyClayが合わない場合もあり、未確認の点もいくつか残っています。**',
        ],
        items: [
          '向いていない人：フォトリアルなレンダリングやライティング設計が必要な方。開発者は、出力は意図的にフラットなクレイパスだと述べています。',
          '向いていない人：SafariやFirefoxの利用者。開発者はChromiumブラウザのみ対応としています。',
          '向いていない人：1つのツールで完成動画まで作りたい方。最終クリップは外部のAI動画モデルがレンダリングし、別途費用がかかります。',
          '向いていない人：AGPLライセンスのソフトウェアを使えない組織。LICENSING.mdによれば、ネットワーク経由で提供する改変版はソースを提供する必要があります。このライセンスの要約は法的助言ではありません。',
          '未確認：モーションの品質、衝突チェック、書き出しの品質（3.3のモーションライターを含む）。変更履歴自体が、モーションに数分かかるなどの既知の制限を挙げています。PromptQuorumはアプリを実行していません。',
          '未確認：書き出したショットにどの動画モデルがよく従うか。開発者のサイトにはSeedance 2.5の例があり、書き出しはSeedance、Kling、Veo向けに設計されているとありますが、独立した検証は見つかりませんでした。',
          '未確認：インストーラーが実行するバージョン。Windowsのリリースノートは、インストーラーが常に最新のCozyClayを起動すると述べています。',
          '未確認：プロジェクトの背後にある会社や国。PromptQuorumは、開発者のホーム、Studio、プライバシー、比較の各ページと、[greybox-to-video](https://cozyclay.org/greybox-to-video/)、[seedance-camera-control](https://cozyclay.org/seedance-camera-control/)、[ai-video-canvas](https://cozyclay.org/ai-video-canvas/)の各ページ、README、LICENSING.md、CLA.mdで会社名、住所、準拠法を見つけられませんでした（2026年12月23日に読み取り）。READMEには「Made by Doyun Ha」とあります。',
          '未確認：独立したレビューやユーザー数。PromptQuorumが読んだ第三者のページ（[Stork](https://www.stork.ai/ja/cozyclay-3-0)、[MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/)、[ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)にあるREADMEの写し）は、リリース3.3.0より前のものか開発者の資料の繰り返しのため、現行バージョンの独立したテストとは数えませんでした。開発者自身の比較ページも独立したものとは扱っていません。',
          '未確認：安定性。リポジトリは2026年7月に作成され、開発者のページは粗い部分があり、変更履歴の更新が速いと述べています。',
          '未確認：動画モデルでの動きの硬さ。[Storkのブログ記事](https://www.stork.ai/blog/ja/the-free-ai-previz-tool-that-fixes-shot-chaos)（2026年10月、3.3.0より前）は、硬い3Dプロキシのアニメーションを動画モデルに入れると硬くロボットのような動きになりうると警告しており、READMEは3.3の参照書き出しがそのために人形を隠すと述べています。PromptQuorumはどちらの主張もテストしていません。',
          '注記：コントリビューターはCLAに署名します。CLA.mdによれば、メンテナーは貢献をプロプライエタリ（非公開）な条件を含む他のライセンス条件でも提供できます。CLA.mdによれば、プロジェクトが維持されている間、公開ソースはオープンソースライセンスのもとで利用可能なままです。LICENSING.mdによれば、公開ソースはオープンソースライセンスのもとで利用可能なままです。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClayと代替ツールの比較',
        itemHeadings: true,
        content: [
          '**CozyClayはブラウザ向けの無料のオープンソースのプリビズツールで、PromptQuorumは代替ツールと実際に比較していません。** 以下の代替ツールは開発者自身の比較ページに基づくため、説明は開発者の見方であり、独立した検証ではありません。',
        ],
        columns: ['ツール', '情報源での記載'],
        rows: [
          { 'ツール': 'CozyClay', '情報源での記載': '無料（AGPL-3.0の条件下）、ブラウザ、動画モデル向け書き出し' },
          { 'ツール': 'Blender', '情報源での記載': '無料、GPL、デスクトップ、クレイパスを手動でレンダリング' },
          { 'ツール': 'Unreal Engine', '情報源での記載': 'プリビズなら無料、ソース公開、インストールが大きい' },
          { 'ツール': 'Previs Pro', '情報源での記載': '有料、iPad・iPhone・Macアプリ' },
          { 'ツール': 'FrameForge', '情報源での記載': '有料、デスクトップ、絵コンテ・プリビズ部門向け' },
          { 'ツール': 'Cine Tracer', '情報源での記載': '有料、Steamのデスクトップ版、リアルタイムライティング' },
          { 'ツール': 'Higgsfield 3D Jutsu', '情報源での記載': 'サブスク、ブラウザ、Higgsfield独自の生成機能に連携' },
          { 'ツール': 'Storyflow', '情報源での記載': '無料枠と有料プラン、ブラウザ、2D俯瞰ブロッキング' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'CozyClayは無料ですか？',
            a: 'はい、Studioについては、AGPLの条件のもとで無料で利用でき、自前でホストできます（ライセンスの回答を参照）。CozyClay StudioはAGPL-3.0-or-laterの無料オープンソースで、開発者のホームページも無料のオープンソースとしており、PromptQuorumは開発者のページでStudioの有料プランを見つけられませんでした。ショットを渡すAI動画モデルは別で、生成ごとに料金がかかる場合があり、エージェントパネルにはモデルプロバイダーのアカウントまたはキーが必要で、CozyClay Desktopは別の製品です。',
          },
          {
            q: 'CozyClayは動画自体を生成しますか？',
            a: 'いいえ。CozyClayはショットを準備します。最初のフレーム、グレーボックスの参照クリップ、カメラデータ、プロンプトです。開発者のデモにあるSeedance 2.5のような外部のAI動画モデルが最終動画をレンダリングします。',
          },
          {
            q: 'CozyClayはどうインストールしますか？',
            a: '開発者のサイトからmacOS用のCozyClay.dmgまたはWindows用のCozyClay-Setup.exeをダウンロードするか、Node.js 22.19以降とChromiumブラウザでnpx cozyclayを実行するか、ホスト型のウェブスタジオ[cozyclay.org/app](https://cozyclay.org/app/)を開きます。Windows版インストーラーはコード署名がなく、Windowsが警告を表示します。',
          },
          {
            q: 'ClaudeやCursorからCozyClayを操作できますか？',
            a: '開発者によれば可能です。コマンドnpx -y cozyclay mcpでMCPサーバーを、Claude Desktop、Claude Code、Cursorなどのクライアントに追加します。スタジオを開いていればツール呼び出しが表示中のビューポートを操作し、開いていない場合は一部のツールがメモリ上で動作します。',
          },
          {
            q: 'CozyClayはどんなデータを収集しますか？',
            a: '既定では、PostHogを通じて、開発者が匿名と説明する区分化された利用統計を、ランダムなインストール識別子とともに収集し、プロンプトのテキスト、ファイル名、プロジェクトの内容は収集しないとしています。ホスト型のウェブスタジオは画面内容のセッションリプレイも記録します（入力欄とエージェントとの会話はマスクされます）。npmパッケージの統計はcclay telemetry offまたはDO_NOT_TRACK=1でオフにできます。',
          },
          {
            q: 'CozyClayはどのブラウザに対応していますか？',
            a: '開発者によると、対応するのはChromiumベースのブラウザのみです。開発者の比較ページには、SafariとFirefoxは非対応と書かれています。npx経由で使う場合は、Node.js 22.19以降も必要です。',
          },
          {
            q: 'CozyClayにGPUは必要ですか？',
            a: 'READMEによると、GPU、Python、モデルのダウンロードはいずれも不要です。RAMやディスクの数値は公開されておらず、PromptQuorumはリソース使用量を測定していません。',
          },
          {
            q: 'CozyClayは何をエクスポートできますか？',
            a: 'READMEによると、ファイル › 書き出しでAI動画参照（モザイクとぼかしの参照動画と各ショットの動作を書いたプロンプトのzip）、深度動画、mp4ができます。Altを押すと、キーフレームパック、深度・法線の静止画、ストーリーボードシート、OTIOカットリストが加わります。Storyboardプロジェクトはリリース3.3.0で削除されました。',
          },
          {
            q: 'エージェントパネルはどのモデルプロバイダーに対応していますか？',
            a: 'READMEによると、ChatGPTでサインインするか、Anthropic、OpenAI、Gemini、MiniMax、OpenRouter、CLIProxyAPIの自分のキーを使います。パネルにはネットワーク接続が必要で、リクエストは接続したプロバイダーに、そのプロバイダーの規約に従って送られます。',
          },
          {
            q: 'CozyClayのライセンスは何ですか？',
            a: 'LICENSING.mdによればAGPL-3.0-or-laterです。ネットワーク経由で提供する改変版はソースを提供する必要があるため、組織がAGPLソフトウェアを制限している場合は法務部門に確認してください。コントリビューターはCLAに署名し、これによりメンテナーは追加のライセンス条件を提示できます。このライセンスの要約は法的助言ではありません。',
          },
          {
            q: 'PromptQuorumはCozyClayを試しましたか？',
            a: 'いいえ。このレビューは、開発者のサイト、GitHubリポジトリ、リリースページ、プライバシーページに基づいています。モーションの品質、エクスポートの品質、動画モデルが書き出したショットにどこまで従うかは未確認です。',
          },
          {
            q: 'CozyClayは活発に開発されていますか？',
            a: 'リリース3.3.10は2026年12月14日に公開され、mainの最新コミットは2026年12月22日でした（2026年12月23日に読み取り）。リポジトリは2026年7月に作成されており、開発者の比較ページも粗い部分があることを前提としています。',
          },
          {
            q: 'CozyClay Studioでカメラはどう動かしますか？',
            a: '開発者のStudioページによれば、右ドラッグで見回し、右ボタンを押しながらW・A・S・Dで移動、Q・Eでクレーンの下げ・上げ、中ボタンドラッグでパン、Altドラッグで選択物の周りを周回、スクロールでドリー、Fで選択物にフレームを合わせます。W・E・Rで移動・回転・拡縮ツールを切り替え、Ctrl/Cmd+Zで元に戻します。',
          },
          {
            q: 'CozyClay StudioとCozyClay Desktopの違いは何ですか？',
            a: 'Studioは、Chromiumブラウザで動く無料のオープンソース3Dプリビズエディタで、このレビューの対象です。READMEと開発者のホームページによれば、Desktopはキャンバス、エージェント、既存のAI動画アカウントを備えた別のMacアプリで、200人のクリエイターに限ったアーリーアクセスで、Windows版は予定されています。PromptQuorumはDesktopをレビューしていません。',
          },
          {
            q: 'CozyClayのGitHubリポジトリはどこですか？Cozy Clayは同じプロジェクトですか？',
            a: 'リポジトリはGitHubの[HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay)で、AGPL-3.0、READMEにはDoyun Haの名があります。開発者は名称を1語のCozyClayと書いていますが、[MindStudioの記事](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/)のようにCozy Clayと書くページも、同じツールを説明しています。[github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay)のアドレスはこのリポジトリにリダイレクトされます（2026年12月23日に読み取り）。',
          },
          {
            q: 'CozyClay 3.0と3.3では何が変わりましたか？',
            a: '変更履歴によると、リリース3.0.0（2026年10月19日）は、生成されたモーションを、決定論的コンパイラがフレームごとに計算するモーション仕様に置き換え、従来のモーション生成バックエンドを削除しました。リリース3.3.0（2026年11月24日）は、AI動画参照の書き出し、決定論的エンジンを持つモーションライターモデル、X Botメッシュに代わるキューブ型の人形、既定のトゥーンルックを加え、Storyboardプロジェクトを削除しました。最新リリースは3.3.10（2026年12月14日）です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '**AI動画モデルを使っていて、生成にお金を払う前に演出とカメラを固めたいなら、CozyClayは試す価値があります。**',
          '無料のツールとしては資料上かなり多くをカバーしています。3Dステージ、一文を動きにするエージェント、ショットとカメラレール、AI動画参照の書き出し、エージェントパネル、MCPサーバー、macOSとWindows用インストーラーです。開発は活発で、2026年12月14日にリリース3.3.10、2026年12月22日にコミットがありました。',
          'トレードオフは現実的です。開発者によれば、プロジェクトは新しく、Chromiumブラウザでしか動かず、出力は意図的に平坦なクレイ調で、最終結果は外部の動画モデルにも依存します。開発者が匿名と説明する統計は既定でオンで、ホスト型のウェブスタジオは画面内容のセッションリプレイも記録し（入力欄とエージェントとの会話はマスクされます）、PromptQuorumは開発者のページで会社名、住所、国を見つけられませんでした。PromptQuorumはアプリをテストしていないため、小さなシーンで試し、頼る前に動画モデルでの書き出し結果を確認してください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[CozyClayウェブサイト](https://cozyclay.org) — StudioとDesktop、インストール方法、アーリーアクセス、2026年12月23日に読み取り。',
          '[CozyClay Studioページ](https://cozyclay.org/studio/) — ビューポート操作とStudioの機能、2026年12月23日に読み取り。',
          '[CozyClayプライバシーページ](https://cozyclay.org/privacy/) — 統計、セッションリプレイ、オプトアウト、収集しないもの、ホスト型デモ、2026年11月18日施行、2026年12月23日に読み取り。',
          '[プリビズソフトの比較](https://cozyclay.org/previs-software/) — 開発者によるプリビズツールの比較と明記された制限、2026年12月23日に読み取り。',
          '[CozyClay GitHubリポジトリ](https://github.com/HaD0Yun/CozyClay) — リポジトリ、ライセンス、作成日、最新コミット、2026年12月23日に読み取り。',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — クイックスタート、機能、書き出し、エージェントの入口、MCP設定、2026年12月23日に読み取り。',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — リリース3.0.0から3.3.10、削除された機能、既知の制限、2026年12月23日に読み取り。',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-laterと以前のGPL-3.0-or-laterの経緯、2026年12月23日に読み取り。',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — コントリビューターライセンス契約、2026年12月23日に読み取り。',
          '[統計とプライバシーの開示](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — 収集されるイベントの全一覧、2026年12月23日に読み取り。',
          '[MCP README](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — エディタありとなしのMCPモード、2026年12月23日に読み取り。',
          '[リリースv3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — 最新リリースとその日付、2026年12月23日に読み取り。',
          '[Windowsインストーラーのリリース](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exeとコード署名なしの注記、2026年12月23日に読み取り。',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg、2026年12月23日に読み取り。',
          '[npmパッケージ](https://www.npmjs.com/package/cozyclay) — 最新の公開バージョン、2026年12月23日に読み取り。',
          '[Stork：CozyClay 3.0](https://www.stork.ai/ja/cozyclay-3-0) — 第三者の製品ページ、2026年12月23日に読み取り。独立したテストとは扱っていません。',
          '[Storkブログ：The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/ja/the-free-ai-previz-tool-that-fixes-shot-chaos) — 硬いプロキシの動きに関する第三者の記事（2026年10月、3.3.0より前）、2026年12月23日に読み取り。',
          '[MindStudio：CozyClay、無料の3Dプリビズツール](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — 2026年10月の第三者の記事、2026年12月23日に読み取り。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenMontageレビュー](/ja/power-local-llm/openmontage-review) — オープンソースのエージェント型動画制作。AIコーディングアシスタントが調査、脚本、生成、レンダリングまで行い完成動画を作ります。',
          '[web-search-mcpレビュー](/ja/power-local-llm/web-search-mcp-review) — ローカルでホストするMCPサーバーで、ローカルLLMにWeb検索を使えるようにします。',
          '[LocalMCPレビュー](/ja/power-local-llm/localmcp-review) — ローカルMCPサーバーを動かすMac App Storeアプリ。AIクライアントがメール、カレンダー、連絡先、リマインダー、メモを検索できます。',
          '[画像・動画ツールの比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールのカテゴリ比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-pt.webp',
    title: 'Análise do CozyClay: estúdio de previs gratuito no navegador para vídeo com IA, com servidor MCP',
    seoTitle: 'Análise do CozyClay: previs no navegador, vídeo IA, MCP',
    intro:
      'O CozyClay é um estúdio de previs 3D gratuito e de código aberto que roda em uma aba do navegador. Você bloqueia uma cena, posiciona personagens, ajusta a câmera e os cortes e exporta o plano para um modelo de vídeo com IA como vídeo de referência com prompt, vídeo de profundidade ou mp4. Esta análise se baseia no site do desenvolvedor, no repositório do GitHub, nas páginas de versões e na página de privacidade, lidos em 23 de dezembro de 2026, e trata do Studio gratuito, não do app separado CozyClay Desktop. A PromptQuorum não testou o app na prática.',
    metaDescription:
      'O CozyClay é um estúdio de previs 3D gratuito e de código aberto para o navegador que exporta planos para modelos de vídeo com IA, com servidor MCP.',
    twitterDescription:
      'O CozyClay bloqueia cenas em 3D no navegador e exporta planos para modelos de vídeo com IA. Gratuito, AGPL, com servidor MCP para Claude e Cursor.',
    audience:
      'Criadores de vídeo que usam modelos de vídeo com IA, desenvolvedores que controlam ferramentas via MCP e equipes que avaliam software de previs gratuito',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'análise CozyClay',
      'CozyClay MCP',
      'software de previs gratuito',
      'previs 3D no navegador',
      'greybox para vídeo com IA',
      'instalar CozyClay',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**O CozyClay é um estúdio de previs 3D gratuito e de código aberto (AGPL) que roda em um navegador Chromium e prepara planos para modelos de vídeo com IA.** Tem servidor MCP. Esta análise trata do Studio, não do Desktop, e a PromptQuorum não o testou.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o CozyClay e para quem ele serve?',
        answer:
          'O CozyClay é um estúdio 3D no navegador para planejar um plano de vídeo antes de pagar um modelo de vídeo com IA para gerá-lo. Serve para quem quer controle sobre encenação, câmera e tempo e se sente à vontade com um projeto de código aberto jovem.',
        bullets: [
          'Roda em um navegador Chromium; .dmg para macOS, instalador para Windows ou npx cozyclay com Node.js 22.19+.',
          'Preço: gratuito; licença AGPL-3.0-or-later.',
          'Exporta uma referência de vídeo com IA (um zip com vídeo de referência e prompt), um vídeo de profundidade e um mp4; com Alt entram um pacote de quadros-chave, imagens de profundidade e de normais, uma folha de storyboard e uma lista de cortes OTIO.',
          'Um servidor MCP e um painel de agente permitem que assistentes editem a cena ao vivo.',
          'As estatísticas de uso, que o desenvolvedor descreve como anônimas, vêm ativadas por padrão e podem ser desativadas; o estúdio web hospedado também grava sessões com o conteúdo da tela (campos de entrada e conversa com o agente mascarados).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Visão geral', anchor: 'overview' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que a PromptQuorum não conseguiu verificar', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'O CozyClay permite bloquear uma cena 3D, posicionar personagens e definir movimentos de câmera no navegador e depois exportar o plano como quadro, clipe de referência e prompt para um modelo de vídeo com IA.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como um palco de ensaio greybox gratuito para vídeo com IA: você decide onde cada um fica e para onde a câmera vai antes de pagar por uma geração. O app não faz o vídeo final; quem faz é um modelo de vídeo externo.',
          },
        ],
        items: [
          'Gratuito e de código aberto sob AGPL-3.0-or-later; a página inicial do desenvolvedor chama o Studio de gratuito e de código aberto, e a PromptQuorum não encontrou nenhum plano pago do Studio nas páginas do desenvolvedor.',
          'Roda em um navegador Chromium. O macOS tem um .dmg, o Windows um instalador .exe, todas as plataformas podem executar npx cozyclay com Node.js 22.19 ou mais recente, e há um estúdio web hospedado em [cozyclay.org/app](https://cozyclay.org/app/).',
          'Um servidor MCP (npx -y cozyclay mcp) permite que Claude Desktop, Claude Code, Cursor e outros clientes MCP editem a cena.',
          'As estatísticas de uso, que o desenvolvedor descreve como anônimas, vêm ativadas por padrão; para desativar, use cclay telemetry off ou DO_NOT_TRACK=1. O estúdio web hospedado também grava sessões com o conteúdo da tela (campos de entrada e conversa com o agente mascarados).',
          'A PromptQuorum não testou o app. O projeto é jovem (repositório criado em julho de 2026, versão mais recente 3.3.10 em 14 de dezembro de 2026) e a própria página de comparação do desenvolvedor avisa que há arestas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O vídeo em si vem de um modelo de vídeo com IA externo que você escolhe e paga à parte. O CozyClay prepara a entrada; a PromptQuorum não verificou o quanto um modelo a segue.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Visão geral',
        content: [
          '**O CozyClay é um estúdio de «previs» 3D no navegador: você planeja primeiro um plano em 3D e depois um modelo de vídeo com IA o renderiza.**',
          'O projeto é feito por Doyun (usuário do GitHub HaD0Yun); o README traz «Made by Doyun Ha». Ele é publicado sob AGPL-3.0-or-later. A versão 3.3.10 saiu em 14 de dezembro de 2026 e o último commit na main é de 22 de dezembro de 2026; portanto, o desenvolvimento continua e nenhum aviso de projeto abandonado se aplica. O repositório foi criado em julho de 2026.',
          'Esta análise trata do CozyClay Studio, o editor gratuito e de código aberto deste repositório. O README e a página inicial do desenvolvedor descrevem o CozyClay Desktop como um app de Mac separado, com canvas, agente e suas contas existentes de vídeo com IA; a página inicial o apresenta como acesso antecipado, só para Mac e limitado a 200 criadores. A PromptQuorum leu essas páginas, mas não analisa o Desktop.',
          'O desenvolvedor descreve um fluxo de quatro etapas. Palco: montar o cenário com prédios, objetos, luzes e atores em forma de cubo, à mão ou pedindo ao agente. Movimento: dizer em uma frase o que acontece; o agente transforma isso em movimento e confere se os pés ficam apoiados e as mãos ficam no que seguram; segundo o changelog, um modelo redator de movimento escreve a especificação e um motor determinístico gera cada quadro. Filmagem: colocar planos na linha do tempo, estender um trilho para a câmera ou seguir um ator e olhar pela lente. Exportação: entregar o plano a um modelo de vídeo.',
          'Segundo o README, Arquivo › Exportar gera três arquivos: uma referência de vídeo com IA (um zip com um vídeo de referência em mosaico e desfoque e um prompt com a ação de cada plano), um vídeo de profundidade e um mp4. Com Alt entram um pacote de quadros-chave, imagens de profundidade e de normais, uma folha de storyboard e uma lista de cortes OTIO. Cada edição, inclusive cada mudança feita pelo agente, é um único passo de desfazer.',
          'Segundo o changelog, a versão 3.3.0 (24 de novembro de 2026) trouxe a exportação de referência de vídeo com IA, uma figura em cubo no lugar da antiga malha X Bot e o visual toon como padrão, e removeu os projetos Storyboard. O README diz que um modelo de vídeo copia tudo o que a referência mostra, inclusive poses rígidas da figura em cubo; por isso a referência esconde a figura e mantém a câmera, os cortes e o bloqueio.',
          'Estas descrições são afirmações do desenvolvedor. A PromptQuorum não executou o app e não verificou a qualidade do movimento, a qualidade das exportações nem o quanto os modelos de vídeo com IA seguem os planos exportados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Você pode usar o CozyClay no navegador, instalá-lo a partir de um download para macOS ou Windows ou iniciá-lo com um único comando npx.**',
          'O site do desenvolvedor oferece CozyClay.dmg para macOS (macOS 12 ou mais recente; segundo a página da versão, assinado e notarizado) e CozyClay-Setup.exe para Windows. A primeira inicialização baixa o CozyClay e pode levar alguns minutos. O instalador do Windows não é assinado, então o Windows mostra «O Windows protegeu o computador»: escolha Mais informações e depois Executar assim mesmo; segundo a página da versão, ele instala para o usuário atual e traz o próprio Node.js. O estúdio abre no navegador em um endereço local (127.0.0.1:5180/app/ com npx). Execute um instalador somente se você confiar na origem do download; a PromptQuorum não analisou nem executou o arquivo.',
        ],
        columns: ['Plataforma', 'Como obter'],
        rows: [
          { 'Plataforma': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', 'Como obter': 'Baixar CozyClay.dmg (macOS 12+)' },
          { 'Plataforma': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', 'Como obter': 'Baixar CozyClay-Setup.exe (sem assinatura)' },
          { 'Plataforma': '[Linux / qualquer sistema](https://github.com/HaD0Yun/CozyClay#readme)', 'Como obter': 'Executar npx cozyclay (Node.js 22.19+, Chromium)' },
          { 'Plataforma': '[Estúdio web hospedado](https://cozyclay.org/app/)', 'Como obter': 'Abrir o estúdio em uma aba, sem instalar' },
        ],
        note: 'O README documenta o caminho npx para Linux, e a caixa de instalação do desenvolvedor tem uma aba de Linux com Node.js e npx; nenhum instalador para Linux é listado. O estúdio web hospedado é a cópia online do estúdio no site do desenvolvedor; segundo a página de privacidade, ele também grava sessões com o conteúdo da tela, com campos de entrada e conversa com o agente mascarados (veja Privacidade e fluxo de dados).',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**O CozyClay precisa de um navegador baseado em Chromium e, no caminho npx, de Node.js 22.19 ou mais recente; não precisa de GPU, Python nem download de modelo.**',
          'Esses requisitos vêm do README. A página de comparação do desenvolvedor diz que Safari e Firefox não são compatíveis. Nenhum valor de RAM ou de disco é publicado, e a PromptQuorum não mediu o uso de recursos.',
        ],
        columns: ['Item', 'Valor informado'],
        rows: [
          { 'Item': 'Navegador', 'Valor informado': 'Baseado em Chromium (sem Safari nem Firefox)' },
          { 'Item': 'Node.js', 'Valor informado': '22.19 ou mais recente (caminho npx)' },
          { 'Item': 'GPU', 'Valor informado': 'Não necessária (README)' },
          { 'Item': 'Python / download de modelo', 'Valor informado': 'Não necessários (README)' },
          { 'Item': 'Instalador do macOS', 'Valor informado': 'macOS 12 ou mais recente (site)' },
          { 'Item': 'RAM / disco', 'Valor informado': 'Não informado' },
          { 'Item': 'Rede', 'Valor informado': 'Primeira inicialização baixa o CozyClay; o agente usa' },
        ],
        note: 'Os recursos de agente precisam de um provedor de modelos (um login do ChatGPT ou sua própria chave de API) e, portanto, de acesso à rede. O modelo de vídeo com IA que renderiza o clipe final é separado.',
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O núcleo do CozyClay é um editor 3D para encenar um plano, com três formas de dirigi-lo com IA.** Todos os itens abaixo são afirmações do desenvolvedor, tiradas do site e do README.',
        ],
        items: [
          'Montar o cenário com prédios, objetos, luzes e atores em forma de cubo, à mão ou pedindo ao agente.',
          'Dizer em uma frase o que acontece; segundo o README, o agente transforma isso em movimento e confere se os pés ficam apoiados e as mãos ficam no que seguram. Segundo o changelog, um modelo redator de movimento escreve a especificação e um motor determinístico gera cada quadro.',
          'Colocar planos na linha do tempo, estender um trilho para a câmera ou seguir um ator e olhar pela lente para enquadrar cada plano.',
          'Exportar uma referência de vídeo com IA (um zip com um vídeo de referência em mosaico e desfoque e um prompt com a ação de cada plano), um vídeo de profundidade e um mp4; com Alt entram um pacote de quadros-chave, imagens de profundidade e de normais, uma folha de storyboard e uma lista de cortes OTIO.',
          'Controles da viewport segundo a página do Studio: arrastar com o botão direito para olhar ao redor, botão direito mais W, A, S, D para andar e Q ou E para descer ou subir a grua, arrastar com o botão do meio para deslocar, Alt e arrastar para orbitar a seleção, rolar para o dolly, W, E e R para as ferramentas de mover, girar e escalar, F para enquadrar a seleção.',
          'Um painel de agente (Cmd/Ctrl+B) em que você entra com o ChatGPT ou usa sua própria chave da Anthropic, OpenAI, Gemini, MiniMax, OpenRouter ou CLIProxyAPI.',
          'Um servidor MCP (npx -y cozyclay mcp) para Claude Desktop, Claude Code, Cursor ou qualquer cliente MCP. Segundo o README do MCP, ele funciona ao vivo com o editor aberto, ou na memória, sem navegador, para as ferramentas de cena, câmera, prompt e arquivo de projeto.',
          'Uma interface de terminal (cclay live status --wait) para agentes de código que controlam um estúdio em execução com JSON de entrada e saída; cada mudança é um passo de desfazer.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**O CozyClay coleta por padrão estatísticas de uso que descreve como anônimas, afirma que nunca coleta conteúdo de projetos nem texto de prompts e permite desativar as estatísticas.**',
          'Segundo a página de privacidade (em vigor desde 18 de novembro de 2026), o site usa PostHog (US Cloud) e Cloudflare Web Analytics, sem cookies, e respeita o Do-Not-Track; o PostHog guarda um identificador pseudônimo aleatório no localStorage do navegador, e o país vem do GeoIP na ingestão. O estúdio web hospedado (/app/) grava sessões anônimas: a tela com a viewport 3D amostrada em baixa taxa de quadros, com campos de entrada e a conversa com o agente mascarados e sem console nem conteúdo de rede. A página inicial e o pacote npm nunca gravam sessões. O pacote npm guarda um identificador de instalação aleatório em um arquivo de estado local e envia eventos agrupados, como primeira inicialização, duração da sessão e número de ações. Segundo a página, não são coletados texto de prompts, nomes de recursos e arquivos, conteúdo de projetos nem caminhos locais; de um prompt enviado ao agente saem do dispositivo uma faixa de comprimento e um grau de similaridade em relação ao prompt anterior.',
          'Você pode desativar com cclay telemetry off, a variável de ambiente COZYCLAY_TELEMETRY=0, DO_NOT_TRACK=1 ou o botão na barra superior do estúdio. Cópias do código-fonte, forks, servidores de desenvolvimento, CI e testes não enviam nada, segundo o desenvolvedor.',
          'Os recursos de agente e de modelo enviam suas solicitações ao provedor que você conectar, sob os termos desse provedor. A página de privacidade cita PostHog (US Cloud) e Cloudflare (Web Analytics) para o site e, para uma demo de movimento hospedada, o login do Google, o armazenamento Cloudflare R2 e o Cloudflare Turnstile; a demo recebe o endereço de e-mail e o perfil básico da sua conta Google e guarda seu prompt e o resultado por até 30 dias, e a página diz que ela não está aberta ao público no momento. A PromptQuorum não encontrou nome de empresa, endereço nem legislação aplicável nas páginas do desenvolvedor nem no README (lido em 23 de dezembro de 2026).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        content: [
          '**O CozyClay serve a quem quer planejar um plano de vídeo com IA antes de pagar para gerá-lo.**',
        ],
        items: [
          'Criadores de vídeo que querem o mesmo bloqueio, tempo e câmera em cada take de um modelo de vídeo com IA.',
          'Desenvolvedores e usuários de agentes que querem que um assistente edite uma cena 3D por MCP ou por uma interface de terminal.',
          'Quem quer previs gratuita e de código aberto que, segundo o README, rode em uma aba do navegador sem GPU.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que a PromptQuorum não conseguiu verificar',
        content: [
          '**O CozyClay serve mal em algumas situações, e vários detalhes continuam sem verificação.**',
        ],
        items: [
          'Não serve: para quem precisa de renderização fotorrealista ou design de iluminação. O desenvolvedor diz que a saída é um passe de argila plano de propósito.',
          'Não serve: para usuários de Safari ou Firefox, porque o desenvolvedor diz que só há suporte a navegadores Chromium.',
          'Não serve: para quem quer um vídeo pronto a partir de uma única ferramenta. Um modelo de vídeo com IA externo renderiza o clipe final e tem custo próprio.',
          'Não serve: para organizações que não podem usar software sob licença AGPL. Segundo o LICENSING.md, versões modificadas oferecidas por rede devem fornecer seu código-fonte. Este resumo da licença não constitui aconselhamento jurídico.',
          'Não verificado: qualidade do movimento, verificações de colisão e qualidade das exportações, incluindo o modelo redator de movimento da 3.3; o próprio changelog lista limites conhecidos, como um movimento levar minutos. A PromptQuorum não executou o app.',
          'Não verificado: quais modelos de vídeo seguem bem os planos exportados. O site do desenvolvedor mostra exemplos com Seedance 2.5 e diz que as exportações foram pensadas para Seedance, Kling e Veo; nenhum teste independente foi encontrado.',
          'Não verificado: qual versão os instaladores executam. As notas de versão do Windows dizem que o instalador sempre inicia o CozyClay mais recente.',
          'Não verificado: a empresa ou o país por trás do projeto. A PromptQuorum não encontrou nome de empresa, endereço nem legislação aplicável nas páginas inicial, do Studio, de privacidade e de comparação do desenvolvedor nem em suas páginas [greybox-to-video](https://cozyclay.org/greybox-to-video/), [seedance-camera-control](https://cozyclay.org/seedance-camera-control/) e [ai-video-canvas](https://cozyclay.org/ai-video-canvas/), nem no README, no LICENSING.md ou no CLA.md (lido em 23 de dezembro de 2026); o README traz «Made by Doyun Ha».',
          'Não verificado: análises independentes ou números de usuários. As páginas de terceiros que a PromptQuorum leu ([Stork](https://www.stork.ai/pt/cozyclay-3-0), [MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) e uma cópia do README em [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)) são anteriores à versão 3.3.0 ou repetem o material do desenvolvedor, então nenhuma contou como teste independente da versão atual; a página de comparação do próprio desenvolvedor também não foi tratada como independente.',
          'Não verificado: estabilidade. O repositório foi criado em julho de 2026, e a página do desenvolvedor avisa de arestas e de um changelog que muda rápido.',
          'Não verificado: quão rígido fica o movimento em modelos de vídeo. Um [post do blog da Stork](https://www.stork.ai/blog/pt/the-free-ai-previz-tool-that-fixes-shot-chaos) de outubro de 2026, anterior à versão 3.3.0, avisa que alimentar um modelo de vídeo com animação 3D rígida pode dar movimento duro e robótico, e o README diz que a exportação de referência da 3.3 esconde a figura por esse motivo. A PromptQuorum não testou nenhuma das duas afirmações.',
          'Nota: quem contribui assina um CLA que, segundo o CLA.md, permite ao mantenedor licenciar as contribuições com outras condições, inclusive proprietárias; segundo o CLA.md, o código-fonte público continua disponível sob uma licença de código aberto enquanto o projeto for mantido; segundo o LICENSING.md, continua disponível sob uma licença de código aberto.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay versus alternativas',
        itemHeadings: true,
        content: [
          '**O CozyClay é uma ferramenta de previs gratuita e de código aberto para o navegador; a PromptQuorum não a comparou na prática com as alternativas.** As alternativas abaixo vêm da página de comparação do próprio desenvolvedor, então as descrições são o ponto de vista dele, não um teste independente.',
        ],
        columns: ['Ferramenta', 'Registrado nas fontes'],
        rows: [
          { 'Ferramenta': 'CozyClay', 'Registrado nas fontes': 'Gratuito sob AGPL-3.0; navegador; exporta para vídeo IA' },
          { 'Ferramenta': 'Blender', 'Registrado nas fontes': 'Gratuito; GPL; desktop; render manual de um passe de argila' },
          { 'Ferramenta': 'Unreal Engine', 'Registrado nas fontes': 'Gratuito para previs; código disponível; instalação grande' },
          { 'Ferramenta': 'Previs Pro', 'Registrado nas fontes': 'Pago; app para iPad, iPhone e Mac' },
          { 'Ferramenta': 'FrameForge', 'Registrado nas fontes': 'Pago; desktop; equipes de storyboard e previs' },
          { 'Ferramenta': 'Cine Tracer', 'Registrado nas fontes': 'Pago; desktop no Steam; iluminação em tempo real' },
          { 'Ferramenta': 'Higgsfield 3D Jutsu', 'Registrado nas fontes': 'Assinatura; navegador; alimenta os geradores da Higgsfield' },
          { 'Ferramenta': 'Storyflow', 'Registrado nas fontes': 'Plano gratuito e pagos; navegador; vista 2D de cima' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O CozyClay é gratuito?',
            a: 'Sim, para o Studio: gratuito para usar e hospedar por conta própria nas condições da AGPL (veja a resposta sobre a licença). O CozyClay Studio é gratuito e de código aberto sob AGPL-3.0-or-later, a página inicial do desenvolvedor o chama de gratuito e de código aberto, e a PromptQuorum não encontrou nenhum plano pago do Studio nas páginas do desenvolvedor. O modelo de vídeo com IA a que você entrega os planos é separado e pode cobrar por geração, o painel de agente precisa de uma conta ou chave de um provedor de modelos, e o CozyClay Desktop é um produto à parte.',
          },
          {
            q: 'O CozyClay gera o vídeo por conta própria?',
            a: 'Não. O CozyClay prepara o plano: um primeiro quadro, um clipe de referência greybox, dados de câmera e um prompt. Um modelo de vídeo com IA externo, como o Seedance 2.5 nas demos do desenvolvedor, renderiza o vídeo final.',
          },
          {
            q: 'Como instalo o CozyClay?',
            a: 'Baixe CozyClay.dmg para macOS ou CozyClay-Setup.exe para Windows no site do desenvolvedor, execute npx cozyclay com Node.js 22.19 ou mais recente e um navegador Chromium, ou abra o estúdio web hospedado em [cozyclay.org/app](https://cozyclay.org/app/). O instalador do Windows não é assinado, então o Windows mostra um aviso.',
          },
          {
            q: 'Claude ou Cursor podem controlar o CozyClay?',
            a: 'Sim, segundo o desenvolvedor. Adicione o servidor MCP com o comando npx -y cozyclay mcp ao Claude Desktop, Claude Code, Cursor ou outro cliente MCP. Com o estúdio aberto, as chamadas de ferramenta controlam a viewport visível; sem ele, algumas ferramentas rodam na memória.',
          },
          {
            q: 'Que dados o CozyClay coleta?',
            a: 'Por padrão, coleta estatísticas de uso agrupadas via PostHog, que o desenvolvedor descreve como anônimas, com um identificador de instalação aleatório, e afirma que nunca coleta texto de prompts, nomes de arquivos nem conteúdo de projetos. O estúdio web hospedado também grava sessões com o conteúdo da tela (campos de entrada e conversa com o agente mascarados). Você pode desativar as estatísticas do pacote npm com cclay telemetry off ou DO_NOT_TRACK=1.',
          },
          {
            q: 'Quais navegadores o CozyClay suporta?',
            a: 'Apenas navegadores baseados em Chromium, segundo o desenvolvedor; a página de comparação dele diz que Safari e Firefox não são suportados. O caminho via npx também exige Node.js 22.19 ou mais recente.',
          },
          {
            q: 'O CozyClay precisa de GPU?',
            a: 'Não, segundo o README: não são necessários GPU, Python nem download de modelo. Não há números de RAM ou disco publicados, e a PromptQuorum não mediu o uso de recursos.',
          },
          {
            q: 'O que o CozyClay pode exportar?',
            a: 'Segundo o README, Arquivo › Exportar gera uma referência de vídeo com IA (um zip com um vídeo de referência em mosaico e desfoque e um prompt com a ação de cada plano), um vídeo de profundidade e um mp4. Com Alt entram um pacote de quadros-chave, imagens de profundidade e de normais, uma folha de storyboard e uma lista de cortes OTIO. Os projetos Storyboard foram removidos na versão 3.3.0.',
          },
          {
            q: 'Com quais provedores de modelos o painel de agente funciona?',
            a: 'Segundo o README, você entra com o ChatGPT ou usa sua própria chave da Anthropic, OpenAI, Gemini, MiniMax, OpenRouter ou CLIProxyAPI. O painel precisa de acesso à rede, e as solicitações vão para o provedor que você conectar, sob os termos dele.',
          },
          {
            q: 'Qual licença o CozyClay usa?',
            a: 'AGPL-3.0-or-later, conforme o LICENSING.md. Versões modificadas oferecidas por uma rede precisam fornecer o código-fonte; consulte seu jurídico se sua organização restringe software AGPL. Quem contribui assina um CLA que permite ao mantenedor oferecer condições de licença adicionais. Este resumo da licença não constitui aconselhamento jurídico.',
          },
          {
            q: 'A PromptQuorum testou o CozyClay?',
            a: 'Não. Esta análise se baseia no site do desenvolvedor, no repositório do GitHub, nas páginas de versões e na página de privacidade. A qualidade do movimento, a qualidade das exportações e o quanto os modelos de vídeo seguem os planos exportados não foram verificados.',
          },
          {
            q: 'O CozyClay está em desenvolvimento ativo?',
            a: 'A versão 3.3.10 saiu em 14 de dezembro de 2026 e o último commit na main é de 22 de dezembro de 2026 (lido em 23 de dezembro de 2026). O repositório foi criado em julho de 2026, e a página de comparação do desenvolvedor avisa que pode haver arestas.',
          },
          {
            q: 'Como movo a câmera no CozyClay Studio?',
            a: 'Segundo a página do Studio do desenvolvedor: arraste com o botão direito para olhar ao redor, segure o botão direito e use W, A, S ou D para andar e Q ou E para descer ou subir a grua, arraste com o botão do meio para deslocar, Alt e arrastar para orbitar a seleção, role para o dolly e F para enquadrar a seleção. W, E e R alternam entre mover, girar e escalar, e Ctrl ou Cmd mais Z desfaz.',
          },
          {
            q: 'Qual é a diferença entre o CozyClay Studio e o CozyClay Desktop?',
            a: 'O Studio é o editor de previs 3D gratuito e de código aberto que roda em um navegador Chromium e é o tema desta análise. Segundo o README e a página inicial do desenvolvedor, o Desktop é um app de Mac separado, com canvas, agente e suas contas existentes de vídeo com IA; está em acesso antecipado, limitado a 200 criadores, com Windows previsto. A PromptQuorum não analisou o Desktop.',
          },
          {
            q: 'Onde fica o repositório do CozyClay no GitHub, e Cozy Clay é o mesmo projeto?',
            a: 'O repositório é [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) no GitHub, sob AGPL-3.0, e o README cita Doyun Ha. O desenvolvedor escreve o nome em uma palavra só, CozyClay; páginas que escrevem Cozy Clay, como o [artigo da MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/), descrevem esta mesma ferramenta. O endereço [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) redireciona para este repositório (lido em 23 de dezembro de 2026).',
          },
          {
            q: 'O que mudou no CozyClay 3.0 e 3.3?',
            a: 'Segundo o changelog, a versão 3.0.0 (19 de outubro de 2026) trocou o movimento gerado por uma especificação de movimento que um compilador determinístico calcula quadro a quadro, e removeu o antigo backend de geração de movimento. A versão 3.3.0 (24 de novembro de 2026) trouxe a exportação de referência de vídeo com IA, um modelo redator de movimento com motor determinístico, uma figura em cubo no lugar da malha X Bot e o visual toon como padrão, e removeu os projetos Storyboard. A versão mais recente é a 3.3.10 (14 de dezembro de 2026).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O CozyClay vale uma olhada se você usa modelos de vídeo com IA e quer definir encenação e câmera antes de pagar por uma geração.**',
          'No papel, ele cobre muito para uma ferramenta gratuita: um palco 3D, um agente que transforma uma frase em movimento, planos e trilhos de câmera, uma exportação de referência de vídeo com IA, um painel de agente, um servidor MCP e instaladores para macOS e Windows. O desenvolvimento é ativo, com a versão 3.3.10 em 14 de dezembro de 2026 e um commit em 22 de dezembro de 2026.',
          'As contrapartidas são reais. Segundo o desenvolvedor, o projeto é jovem, só roda em navegadores Chromium e produz de propósito uma saída plana estilo argila; além disso, depende de um modelo de vídeo externo para o resultado final. As estatísticas de uso, que o desenvolvedor descreve como anônimas, vêm ativadas por padrão, o estúdio web hospedado também grava sessões com o conteúdo da tela (campos de entrada e conversa com o agente mascarados) e a PromptQuorum não encontrou nome de empresa, endereço nem país nas páginas do desenvolvedor. A PromptQuorum não testou o app: experimente com uma cena pequena e confira a exportação no seu modelo de vídeo antes de depender dela.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do CozyClay](https://cozyclay.org) — Studio e Desktop, opções de instalação, acesso antecipado, lido em 23 de dezembro de 2026.',
          '[Página do CozyClay Studio](https://cozyclay.org/studio/) — controles da viewport e recursos do Studio, lido em 23 de dezembro de 2026.',
          '[Página de privacidade do CozyClay](https://cozyclay.org/privacy/) — estatísticas, gravação de sessões, desativação, dados não coletados, demo hospedada, em vigor desde 18 de novembro de 2026, lido em 23 de dezembro de 2026.',
          '[Software de previs comparado](https://cozyclay.org/previs-software/) — comparação de ferramentas de previs pelo desenvolvedor e limites declarados, lido em 23 de dezembro de 2026.',
          '[Repositório do CozyClay no GitHub](https://github.com/HaD0Yun/CozyClay) — repositório, licença, data de criação e último commit, lido em 23 de dezembro de 2026.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — início rápido, recursos, exportação, acessos de agente e configuração MCP, lido em 23 de dezembro de 2026.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — versões 3.0.0 a 3.3.10, recursos removidos e limites conhecidos, lido em 23 de dezembro de 2026.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later e o histórico anterior GPL-3.0-or-later, lido em 23 de dezembro de 2026.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — acordo de licença de contribuidores, lido em 23 de dezembro de 2026.',
          '[Divulgação de estatísticas e privacidade](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — lista completa de eventos coletados, lido em 23 de dezembro de 2026.',
          '[README do MCP](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — modos MCP com e sem editor, lido em 23 de dezembro de 2026.',
          '[Versão v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — versão mais recente e sua data, lido em 23 de dezembro de 2026.',
          '[Versão do instalador do Windows](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe e a nota sobre a falta de assinatura, lido em 23 de dezembro de 2026.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg, lido em 23 de dezembro de 2026.',
          '[Pacote npm](https://www.npmjs.com/package/cozyclay) — última versão publicada, lido em 23 de dezembro de 2026.',
          '[Stork: CozyClay 3.0](https://www.stork.ai/pt/cozyclay-3-0) — página de produto de terceiros, lido em 23 de dezembro de 2026; não tratado como teste independente.',
          '[Blog da Stork: The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/pt/the-free-ai-previz-tool-that-fixes-shot-chaos) — artigo de terceiros de outubro de 2026 (anterior à versão 3.3.0) sobre movimento rígido de proxies, lido em 23 de dezembro de 2026.',
          '[MindStudio: CozyClay, uma ferramenta de previz 3D gratuita](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — artigo de terceiros de outubro de 2026, lido em 23 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do OpenMontage](/pt/power-local-llm/openmontage-review) — produção de vídeo agêntica de código aberto: seu assistente de código com IA pesquisa, escreve roteiros, gera e renderiza vídeos prontos.',
          '[Análise do web-search-mcp](/pt/power-local-llm/web-search-mcp-review) — acesso a busca na web para LLMs locais por meio de um servidor MCP hospedado localmente.',
          '[Análise do LocalMCP](/pt/power-local-llm/localmcp-review) — app da Mac App Store que executa um servidor MCP local para que seu cliente de IA pesquise em Mail, Calendário, Contatos, Lembretes e Notas.',
          '[Ferramentas de imagem e vídeo comparadas](/pt/power-local-llm/local-llm-images-video-compared) — a comparação de categoria para ferramentas de imagem e vídeo.',
          '[Diretório de software de LLMs locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-zh.webp',
    title: 'CozyClay 解读：面向 AI 视频的免费浏览器预演工作室，附带 MCP 服务器',
    seoTitle: 'CozyClay 解读：AI 视频预演工作室与 MCP',
    intro:
      'CozyClay 是一款在浏览器标签页中运行的免费开源 3D 预演（previs）工作室。你可以布置场景、摆放角色姿势、设置镜头和剪辑点，再把镜头导出给 AI 视频模型，形式为带提示词的参考视频、深度视频或 mp4。本解读基于开发者网站、GitHub 仓库、发布页面和隐私页面，读取于 2026年12月23日，内容针对免费的 Studio，不包括另一款应用 CozyClay Desktop。PromptQuorum 没有亲自上手测试这款应用。',
    metaDescription:
      'CozyClay 是在浏览器中运行的免费开源 3D 预演工作室，可把镜头导出给 AI 视频模型，并提供 MCP 服务器。安装方式、隐私与局限，基于开发者公开资料。',
    twitterDescription:
      'CozyClay 在浏览器中用 3D 布置场景，并为 AI 视频模型导出镜头。免费、AGPL，附带面向 Claude 和 Cursor 的 MCP 服务器。',
    audience:
      '使用 AI 视频模型的视频创作者、通过 MCP 驱动工具的开发者，以及正在评估免费预演软件的团队',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'CozyClay 解读',
      'CozyClay MCP',
      '免费预演软件',
      '浏览器 3D 预演',
      '灰模转 AI 视频',
      'CozyClay 安装',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay 是一款免费开源（AGPL）的 3D 预演工作室，在 Chromium 浏览器中运行，为 AI 视频模型准备镜头。** 它带有面向 Claude Code 等助手的 MCP 服务器。本解读针对 Studio，不包括 CozyClay Desktop，PromptQuorum 也没有测试过它。',
    quickAnswerTop: {
      zh: {
        question: 'CozyClay 是什么，适合谁用？',
        answer:
          'CozyClay 是一款浏览器中的 3D 工作室，用来在付费让 AI 视频模型生成之前先规划视频镜头。它适合想掌控场面调度、镜头和节奏，并且愿意使用较新的开源项目的人。',
        bullets: [
          '在 Chromium 浏览器中运行；macOS .dmg、Windows 安装包，或 Node.js 22.19+ 下的 npx cozyclay。',
          '价格：免费；许可证 AGPL-3.0-or-later。',
          '可导出 AI 视频参考（含参考视频和提示词的 zip）、深度视频和 mp4；按住 Alt 还会加上关键帧包、深度与法线静态图、分镜表和 OTIO 剪辑列表。',
          'MCP 服务器和智能体面板让助手实时编辑场景。',
          '开发者称为匿名的使用统计默认开启，可以关闭；托管的网页版工作室还会录制屏幕内容的会话回放（输入框和与智能体的对话被遮罩）。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '概览', anchor: 'overview' },
      { label: '如何获取', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '功能', anchor: 'features' },
      { label: '隐私与数据流向', anchor: 'privacy' },
      { label: '适合谁用', anchor: 'who-should-use' },
      { label: 'PromptQuorum 无法核实的内容', anchor: 'who-should-not-use' },
      { label: '替代方案', anchor: 'alternatives' },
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
          {
            type: 'one-sentence',
            text: 'CozyClay 让你在浏览器中布置 3D 场景、摆放角色姿势、设置镜头运动，再把镜头导出为画面、参考片段和面向 AI 视频模型的提示词。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作面向 AI 视频的免费灰模排练舞台：在为一次生成付费之前，先决定每个人站在哪里、镜头往哪里走。应用本身不制作最终视频，那由外部视频模型完成。',
          },
        ],
        items: [
          '免费开源，采用 AGPL-3.0-or-later；开发者主页称 Studio 免费开源，PromptQuorum 在开发者页面上没有找到 Studio 的付费方案。',
          '在 Chromium 浏览器中运行。macOS 有 .dmg，Windows 有 .exe 安装包，所有平台都可在 Node.js 22.19 或更高版本下运行 npx cozyclay，另有托管的网页版工作室，地址是 [cozyclay.org/app](https://cozyclay.org/app/)。',
          'MCP 服务器（npx -y cozyclay mcp）让 Claude Desktop、Claude Code、Cursor 等 MCP 客户端编辑场景。',
          '开发者称为匿名的使用统计默认开启；可用 cclay telemetry off 或 DO_NOT_TRACK=1 关闭。托管的网页版工作室还会录制屏幕内容的会话回放（输入框和与智能体的对话被遮罩）。',
          'PromptQuorum 没有测试过这款应用。项目较新（仓库创建于 2026年7月，最新版本 3.3.10 发布于 2026年12月14日），开发者自己的对比页面也提醒会有不够完善之处。',
        ],
        callouts: [
          {
            type: 'note',
            text: '视频本身来自你自己选择并另行付费的外部 AI 视频模型。CozyClay 只准备输入；各模型能在多大程度上遵循它，PromptQuorum 没有核实。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概览',
        content: [
          '**CozyClay 是一款浏览器中的 3D“预演”工作室：先在 3D 里规划镜头，再让 AI 视频模型来渲染。**',
          '该项目由 Doyun（GitHub 用户 HaD0Yun）开发，README 署名“Made by Doyun Ha”，采用 AGPL-3.0-or-later 发布。3.3.10 版发布于 2026年12月14日，main 分支最近一次提交在 2026年12月22日，因此开发仍在进行，不适用项目停更警告。仓库创建于 2026年7月。',
          '本解读针对 CozyClay Studio，即该仓库中免费开源的编辑器。README 和开发者主页把 CozyClay Desktop 描述为另一款 Mac 应用，带画布、智能体和你已有的 AI 视频账号；主页将其列为仅限 Mac、限 200 名创作者的抢先体验。PromptQuorum 读过这些页面，但不评测 Desktop。',
          '开发者描述了四个步骤。布景：用建筑、道具、灯光和立方体人偶演员搭建场景，可以亲手搭，也可以让智能体来做。动作：用一句话说明发生了什么，智能体把它变成动作，并检查脚是否落地、手是否留在所握之物上；据更新日志，由动作撰写模型编写规格，确定性引擎生成每一帧。拍摄：把镜头放到时间线上，为摄像机铺设轨道或跟随某个演员，并通过镜头取景。导出：把镜头交给视频模型。',
          '据 README，文件 › 导出会生成三个文件：AI 视频参考（一个 zip，内含马赛克加模糊的参考视频，以及写明每个镜头动作的提示词）、深度视频和 mp4。按住 Alt 还会加上关键帧包、深度与法线静态图、分镜表和 OTIO 剪辑列表。每次编辑，包括智能体所做的每项更改，都是一步撤销。',
          '据更新日志，3.3.0 版（2026年11月24日）新增了 AI 视频参考导出，用立方体人偶取代了此前的 X Bot 网格，并把 toon 外观设为默认，同时移除了 Storyboard 项目。README 称视频模型会照搬参考中看到的一切，包括僵硬的立方体人偶姿势，因此参考导出会隐藏人偶，只保留摄像机、剪辑点和调度。',
          '以上描述来自开发者。PromptQuorum 没有运行这款应用，也没有核实动作质量、导出质量，或 AI 视频模型对导出镜头的遵循程度。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**你可以在浏览器中使用 CozyClay，从 macOS 或 Windows 下载安装，或用一条 npx 命令启动。**',
          '开发者网站提供适用于 macOS（macOS 12 或更高版本，据发布页面已签名并经过公证）的 CozyClay.dmg 和适用于 Windows 的 CozyClay-Setup.exe。首次启动会下载 CozyClay，可能需要几分钟。Windows 安装包没有代码签名，因此 Windows 会显示“Windows 已保护你的电脑”，请选择“更多信息”，再选择“仍要运行”；据其发布页面，它为当前用户安装，并自带 Node.js。工作室会在浏览器中以本地地址打开（npx 方式为 127.0.0.1:5180/app/）。仅当你信任下载来源时才运行安装包；PromptQuorum 没有扫描或运行过该文件。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          { '平台': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', '获取方式': '下载 CozyClay.dmg（macOS 12+）' },
          { '平台': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', '获取方式': '下载 CozyClay-Setup.exe（未签名）' },
          { '平台': '[Linux／任意系统](https://github.com/HaD0Yun/CozyClay#readme)', '获取方式': '运行 npx cozyclay（Node.js 22.19+、Chromium）' },
          { '平台': '[托管网页版工作室](https://cozyclay.org/app/)', '获取方式': '在标签页中打开，无需安装' },
        ],
        note: 'README 记载了 Linux 上的 npx 方式，开发者的安装对话框也有使用 Node.js 和 npx 的 Linux 标签页；没有列出 Linux 安装包。托管网页版工作室是开发者网站上的在线版本；据隐私页面，它还会录制屏幕内容的会话回放，输入框和与智能体的对话被遮罩（见“隐私与数据流向”）。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        content: [
          '**CozyClay 需要基于 Chromium 的浏览器；npx 方式还需要 Node.js 22.19 或更高版本；不需要 GPU、Python 或下载模型。**',
          '这些要求来自 README。开发者的对比页面称不支持 Safari 和 Firefox。没有公布 RAM 或磁盘数字，PromptQuorum 也没有测量资源占用。',
        ],
        columns: ['项目', '给出的数字'],
        rows: [
          { '项目': '浏览器', '给出的数字': '基于 Chromium（不支持 Safari、Firefox）' },
          { '项目': 'Node.js', '给出的数字': '22.19 或更高（npx 方式）' },
          { '项目': 'GPU', '给出的数字': '不需要（README）' },
          { '项目': 'Python／模型下载', '给出的数字': '不需要（README）' },
          { '项目': 'macOS 安装包', '给出的数字': 'macOS 12 或更高（网站）' },
          { '项目': 'RAM／磁盘', '给出的数字': '未说明' },
          { '项目': '网络', '给出的数字': '首次启动需下载；智能体需联网' },
        ],
        note: '智能体功能需要模型提供商（ChatGPT 登录或你自己的 API 密钥），因此需要联网。渲染最终片段的 AI 视频模型是另外的。',
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**CozyClay 的核心是用于搭建镜头的 3D 编辑器，外加三种用 AI 指挥它的方式。** 以下均为开发者在网站和 README 中的说法。',
        ],
        items: [
          '用建筑、道具、灯光和立方体人偶演员搭建场景，可以亲手搭，也可以让智能体来做。',
          '用一句话说明发生了什么；据 README，智能体会把它变成动作，并检查脚是否落地、手是否留在所握之物上。据更新日志，由动作撰写模型编写规格，确定性引擎生成每一帧。',
          '把镜头放到时间线上，为摄像机铺设轨道或跟随某个演员，并通过镜头取景。',
          '导出 AI 视频参考（内含马赛克加模糊的参考视频和写明每个镜头动作的提示词的 zip）、深度视频和 mp4；按住 Alt 还会加上关键帧包、深度与法线静态图、分镜表和 OTIO 剪辑列表。',
          '据 Studio 页面，视口操作如下：右键拖动环顾四周，按住右键加 W、A、S、D 行走，加 Q 或 E 降低或升高摇臂，中键拖动平移，Alt 加拖动围绕所选对象旋转，滚轮推拉，W、E、R 切换移动、旋转和缩放工具，F 键对准所选对象取景。',
          '智能体面板（Cmd/Ctrl+B）：可用 ChatGPT 登录，或使用你自己的 Anthropic、OpenAI、Gemini、MiniMax、OpenRouter 或 CLIProxyAPI 密钥。',
          '面向 Claude Desktop、Claude Code、Cursor 或任意 MCP 客户端的 MCP 服务器（npx -y cozyclay mcp）。据 MCP README，它可在编辑器打开时实时工作，也可在没有浏览器时于内存中运行场景、镜头、提示词和项目文件工具。',
          '终端接口（cclay live status --wait），供编码智能体以 JSON 输入输出驱动正在运行的工作室；每次更改都是一步撤销。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**CozyClay 默认收集开发者称为匿名的使用统计，称从不收集项目内容或提示词文本，并允许关闭统计。**',
          '据隐私页面（2026年11月18日起生效），网站使用 PostHog（US Cloud）和 Cloudflare Web Analytics，没有 Cookie，并尊重 Do-Not-Track；PostHog 会在浏览器的 localStorage 中保存一个随机的假名标识符，国家来自接收时的 GeoIP。托管的网页版工作室（/app/）会录制匿名会话回放：画面中的 3D 视口以较低帧率采样，输入框和与智能体的对话被遮罩，不记录控制台和网络内容。落地页和 npm 包从不录制回放。npm 包会在本地状态文件中保存一个随机安装标识符，并发送分桶事件，如首次启动、会话时长和操作次数。据该页面，不收集提示词文本、素材名和文件名、项目内容及本地路径；对发给智能体的提示词，只有长度区间和相对上一条提示词的相似度等级会离开设备。',
          '你可以用 cclay telemetry off、环境变量 COZYCLAY_TELEMETRY=0、DO_NOT_TRACK=1 或工作室顶栏的开关选择退出。据开发者称，源码检出、分叉、开发服务器、CI 和测试不会发送任何数据。',
          '智能体和模型功能会按你所连接提供商的条款，把请求发送给该提供商。隐私页面列出：网站使用 PostHog（US Cloud）和 Cloudflare（Web Analytics）；托管动作演示使用 Google 登录、Cloudflare R2 存储和 Cloudflare Turnstile，演示会收到你 Google 账号的电子邮件地址和基本资料，并把你的提示词和生成结果保存最长 30 天，页面称该演示目前不对公众开放。PromptQuorum 在开发者页面和 README 中没有找到公司名称、地址或适用法律（读取于 2026年12月23日）。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        content: [
          '**CozyClay 适合想在为生成付费之前先规划 AI 视频镜头的人。**',
        ],
        items: [
          '希望 AI 视频模型每次生成都保持相同场面调度、节奏和镜头的视频创作者。',
          '希望让助手通过 MCP 或终端接口编辑 3D 场景的开发者和智能体用户。',
          '想要免费开源、据 README 无需 GPU 即可在浏览器标签页中运行的预演工具的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum 无法核实的内容',
        content: [
          '**CozyClay 在某些情况下并不合适，也有若干细节尚未核实。**',
        ],
        items: [
          '不适合：需要照片级渲染或灯光设计的人。开发者称输出有意只是平面的黏土通道。',
          '不适合：使用 Safari 或 Firefox 的用户，因为开发者称仅支持 Chromium 浏览器。',
          '不适合：希望一个工具直接产出成片的人。最终片段由外部 AI 视频模型渲染，另有费用。',
          '不适合：不能使用 AGPL 许可软件的组织。据 LICENSING.md，通过网络提供的修改版必须提供其源代码。此许可证摘要不构成法律建议。',
          '未核实：动作质量、碰撞检查和导出质量，包括 3.3 的动作撰写模型；更新日志本身列出了已知限制，例如一次动作需要几分钟。PromptQuorum 没有运行这款应用。',
          '未核实：哪些视频模型能很好地遵循导出的镜头。开发者网站展示了 Seedance 2.5 的示例，并称导出针对 Seedance、Kling 和 Veo 设计；没有找到独立测试。',
          '未核实：安装包运行的是哪个版本。Windows 发布说明称安装包总是启动最新的 CozyClay。',
          '未核实：项目背后的公司或国家。PromptQuorum 在开发者的主页、Studio、隐私和对比页面，以及 [greybox-to-video](https://cozyclay.org/greybox-to-video/)、[seedance-camera-control](https://cozyclay.org/seedance-camera-control/) 和 [ai-video-canvas](https://cozyclay.org/ai-video-canvas/) 页面、README、LICENSING.md 和 CLA.md 中都没有找到公司名称、地址或适用法律（读取于 2026年12月23日）；README 署名“Made by Doyun Ha”。',
          '未核实：独立评测或用户数量。PromptQuorum 读过的第三方页面（[Stork](https://www.stork.ai/en/cozyclay-3-0)、[MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/)，以及 [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/) 上的 README 副本）要么早于 3.3.0 版，要么重复开发者的资料，因此都不算对当前版本的独立测试；开发者自己的对比页面也不被视为独立来源。',
          '未核实：稳定性。仓库创建于 2026年7月，开发者页面提醒会有不够完善之处，更新日志变化很快。',
          '未核实：视频模型中动作有多僵硬。[Stork 的博客文章](https://www.stork.ai/blog/the-free-ai-previz-tool-that-fixes-shot-chaos)（2026年10月，早于 3.3.0）提醒，把僵硬的 3D 代理动画直接喂给视频模型，可能得到僵硬、机器人般的动作；README 称 3.3 的参考导出正是为此隐藏人偶。PromptQuorum 没有测试这两种说法。',
          '说明：贡献者需签署 CLA。据 CLA.md，维护者可以用其他条款（包括专有条款）授权这些贡献；据 CLA.md，只要项目仍在维护，公开源代码就会继续以开源许可提供；据 LICENSING.md，公开源代码会继续以开源许可提供。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay 与替代方案对比',
        itemHeadings: true,
        content: [
          '**CozyClay 是一款面向浏览器的免费开源预演工具；PromptQuorum 没有亲自把它与替代方案做对比。** 下面的替代方案来自开发者自己的对比页面，因此描述反映的是开发者的看法，而不是独立测试。',
        ],
        columns: ['工具', '来源中的记载'],
        rows: [
          { '工具': 'CozyClay', '来源中的记载': '免费（依 AGPL-3.0）；浏览器；为视频模型导出' },
          { '工具': 'Blender', '来源中的记载': '免费；GPL；桌面；手动渲染黏土通道' },
          { '工具': 'Unreal Engine', '来源中的记载': '预演免费；源码可见；安装体积大' },
          { '工具': 'Previs Pro', '来源中的记载': '付费；iPad、iPhone 和 Mac 应用' },
          { '工具': 'FrameForge', '来源中的记载': '付费；桌面；分镜和预演部门' },
          { '工具': 'Cine Tracer', '来源中的记载': '付费；Steam 桌面版；实时灯光' },
          { '工具': 'Higgsfield 3D Jutsu', '来源中的记载': '订阅；浏览器；接入 Higgsfield 自家生成器' },
          { '工具': 'Storyflow', '来源中的记载': '有免费档和付费方案；浏览器；2D 俯视布局' },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'CozyClay 免费吗？',
            a: '是，指 Studio：在 AGPL 条款下可免费使用和自行部署（见许可证一问）。CozyClay Studio 免费开源，采用 AGPL-3.0-or-later，开发者主页称其免费开源，PromptQuorum 在开发者页面上没有找到 Studio 的付费方案。你把镜头交给的 AI 视频模型是另外的，可能按次收费；智能体面板需要模型提供商的账号或密钥；CozyClay Desktop 是另一款产品。',
          },
          {
            q: 'CozyClay 自己生成视频吗？',
            a: '不。CozyClay 准备镜头：首帧、灰模参考片段、镜头数据和提示词。最终视频由外部 AI 视频模型渲染，例如开发者演示中的 Seedance 2.5。',
          },
          {
            q: '如何安装 CozyClay？',
            a: '从开发者网站下载 macOS 版 CozyClay.dmg 或 Windows 版 CozyClay-Setup.exe，或在 Node.js 22.19 或更高版本和 Chromium 浏览器下运行 npx cozyclay，也可以打开托管的网页版工作室 [cozyclay.org/app](https://cozyclay.org/app/)。Windows 安装包没有代码签名，因此 Windows 会显示警告。',
          },
          {
            q: 'Claude 或 Cursor 能控制 CozyClay 吗？',
            a: '据开发者称可以。用命令 npx -y cozyclay mcp 把 MCP 服务器添加到 Claude Desktop、Claude Code、Cursor 或其他 MCP 客户端。工作室打开时，工具调用会驱动可见的视口；未打开时，部分工具在内存中运行。',
          },
          {
            q: 'CozyClay 收集哪些数据？',
            a: '默认通过 PostHog 收集分桶的使用统计（开发者称其为匿名），并使用随机安装标识符；称从不收集提示词文本、文件名或项目内容。托管的网页版工作室还会录制屏幕内容的会话回放（输入框和与智能体的对话被遮罩）。npm 包的统计可用 cclay telemetry off 或 DO_NOT_TRACK=1 关闭。',
          },
          {
            q: 'CozyClay 支持哪些浏览器？',
            a: '据开发者称，仅支持基于 Chromium 的浏览器；开发者的对比页面写明不支持 Safari 和 Firefox。通过 npx 运行还需要 Node.js 22.19 或更高版本。',
          },
          {
            q: 'CozyClay 需要 GPU 吗？',
            a: '不需要。据 README，无需 GPU、Python 或下载模型。内存和磁盘占用没有公布数字，PromptQuorum 也未测量资源占用。',
          },
          {
            q: 'CozyClay 可以导出什么？',
            a: '据 README，文件 › 导出会生成 AI 视频参考（一个 zip，内含马赛克加模糊的参考视频，以及写明每个镜头动作的提示词）、深度视频和 mp4。按住 Alt 还会加上关键帧包、深度与法线静态图、分镜表和 OTIO 剪辑列表。Storyboard 项目已在 3.3.0 版中移除。',
          },
          {
            q: '智能体面板支持哪些模型提供商？',
            a: '据 README，可使用 ChatGPT 登录，或使用你自己的 Anthropic、OpenAI、Gemini、MiniMax、OpenRouter 或 CLIProxyAPI 密钥。面板需要联网，请求会按该提供商的条款发送给你所连接的提供商。',
          },
          {
            q: 'CozyClay 使用什么许可证？',
            a: '据 LICENSING.md，为 AGPL-3.0-or-later。通过网络提供的修改版本必须提供其源代码；如果你所在的组织限制使用 AGPL 软件，请咨询法务。贡献者需签署 CLA，它允许维护者提供额外的许可条款。此许可证摘要不构成法律建议。',
          },
          {
            q: 'PromptQuorum 试用过 CozyClay 吗？',
            a: '没有。本文依据开发者网站、GitHub 仓库、发布页面和隐私页面撰写。动作质量、导出质量以及视频模型对导出镜头的遵循程度均未经核实。',
          },
          {
            q: 'CozyClay 仍在积极开发吗？',
            a: '3.3.10 版于 2026年12月14日发布，main 分支最近一次提交在 2026年12月22日（读取于 2026年12月23日）。仓库创建于 2026年7月，开发者的对比页面也提示可能存在不完善之处。',
          },
          {
            q: '在 CozyClay Studio 里怎么移动摄像机？',
            a: '据开发者的 Studio 页面：右键拖动环顾四周，按住右键并按 W、A、S、D 行走，按 Q 或 E 降低或升高摇臂，中键拖动平移，Alt 加拖动围绕所选对象旋转，滚轮推拉，F 键对准所选对象取景。W、E、R 在移动、旋转和缩放工具之间切换，Ctrl 或 Cmd 加 Z 撤销。',
          },
          {
            q: 'CozyClay Studio 和 CozyClay Desktop 有什么区别？',
            a: 'Studio 是在 Chromium 浏览器中运行的免费开源 3D 预演编辑器，也是本解读的对象。据 README 和开发者主页，Desktop 是另一款 Mac 应用，带画布、智能体和你已有的 AI 视频账号；它处于抢先体验阶段，限 200 名创作者，Windows 版在计划中。PromptQuorum 没有评测 Desktop。',
          },
          {
            q: 'CozyClay 的 GitHub 仓库在哪里？Cozy Clay 是同一个项目吗？',
            a: '仓库是 GitHub 上的 [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay)，采用 AGPL-3.0，README 署名 Doyun Ha。开发者把名称写成一个词 CozyClay；把它写成 Cozy Clay 的页面，例如 [MindStudio 的文章](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/)，介绍的是同一个工具。地址 [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) 会重定向到这个仓库（读取于 2026年12月23日）。',
          },
          {
            q: 'CozyClay 3.0 和 3.3 有什么变化？',
            a: '据更新日志，3.0.0 版（2026年10月19日）把生成式动作换成了由确定性编译器逐帧计算的动作规格，并移除了此前的动作生成后端。3.3.0 版（2026年11月24日）新增了 AI 视频参考导出、带确定性引擎的动作撰写模型，用立方体人偶取代 X Bot 网格，并把 toon 外观设为默认，同时移除了 Storyboard 项目。最新版本是 3.3.10（2026年12月14日）。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**如果你使用 AI 视频模型，并想在为生成付费之前先敲定场面调度和镜头，CozyClay 值得一看。**',
          '就资料而言，作为免费工具它涵盖很多：3D 舞台、能把一句话变成动作的智能体、镜头与摄影轨、AI 视频参考导出、智能体面板、MCP 服务器，以及 macOS 和 Windows 安装包。开发活跃，3.3.10 版发布于 2026年12月14日，并在 2026年12月22日有提交。',
          '代价也很实际。据开发者称，项目较新，只能在 Chromium 浏览器中运行，输出有意采用平面的黏土风格；最终结果还依赖外部视频模型。开发者称为匿名的统计默认开启，托管的网页版工作室还会录制屏幕内容的会话回放（输入框和与智能体的对话被遮罩），PromptQuorum 在开发者页面上没有找到公司名称、地址或国家。PromptQuorum 没有测试过这款应用，请先用小场景试用，并在你的视频模型中检查导出效果，再决定是否依赖它。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[CozyClay 网站](https://cozyclay.org) — Studio 与 Desktop、安装方式、抢先体验，读取于 2026年12月23日。',
          '[CozyClay Studio 页面](https://cozyclay.org/studio/) — 视口操作和 Studio 功能，读取于 2026年12月23日。',
          '[CozyClay 隐私页面](https://cozyclay.org/privacy/) — 统计、会话回放、退出方式、不收集的内容、托管演示，2026年11月18日起生效，读取于 2026年12月23日。',
          '[预演软件对比](https://cozyclay.org/previs-software/) — 开发者对预演工具的对比及其所述局限，读取于 2026年12月23日。',
          '[CozyClay GitHub 仓库](https://github.com/HaD0Yun/CozyClay) — 仓库、许可证、创建日期和最近提交，读取于 2026年12月23日。',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — 快速开始、功能、导出、智能体接入和 MCP 配置，读取于 2026年12月23日。',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — 3.0.0 至 3.3.10 版、已移除的功能和已知限制，读取于 2026年12月23日。',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later 以及此前 GPL-3.0-or-later 的历史，读取于 2026年12月23日。',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — 贡献者许可协议，读取于 2026年12月23日。',
          '[统计与隐私披露](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — 所收集事件的完整列表，读取于 2026年12月23日。',
          '[MCP README](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — 有编辑器和无编辑器两种 MCP 模式，读取于 2026年12月23日。',
          '[发布版 v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — 最新版本及其日期，读取于 2026年12月23日。',
          '[Windows 安装包发布页](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe 及未签名说明，读取于 2026年12月23日。',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg，读取于 2026年12月23日。',
          '[npm 包](https://www.npmjs.com/package/cozyclay) — 最新发布版本，读取于 2026年12月23日。',
          '[Stork：CozyClay 3.0](https://www.stork.ai/en/cozyclay-3-0) — 第三方产品页面，读取于 2026年12月23日；不视为独立测试。',
          '[Stork 博客：The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/the-free-ai-previz-tool-that-fixes-shot-chaos) — 第三方关于代理动作僵硬的文章（2026年10月，早于 3.3.0），读取于 2026年12月23日。',
          '[MindStudio：CozyClay，免费的 3D 预演工具](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — 2026年10月的第三方文章，读取于 2026年12月23日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenMontage 解读](/zh/power-local-llm/openmontage-review) — 开源的智能体式视频制作：你的 AI 编程助手负责调研、写脚本、生成并渲染成片。',
          '[web-search-mcp 解读](/zh/power-local-llm/web-search-mcp-review) — 通过本地托管的 MCP 服务器，为本地 LLM 提供网页搜索能力。',
          '[LocalMCP 解读](/zh/power-local-llm/localmcp-review) — 运行本地 MCP 服务器的 Mac App Store 应用，让你的 AI 客户端搜索邮件、日历、通讯录、提醒事项和备忘录。',
          '[图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像与视频工具的类别对比。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-ar.webp',
    title: 'مراجعة CozyClay: استوديو معاينة مسبقة مجاني في المتصفح لفيديو الذكاء الاصطناعي، مع خادم MCP',
    seoTitle: 'مراجعة CozyClay: معاينة مسبقة لفيديو الذكاء الاصطناعي',
    intro:
      'CozyClay استوديو مجاني ومفتوح المصدر للمعاينة المسبقة (previs) ثلاثية الأبعاد يعمل في تبويب المتصفح. ترتّب المشهد وتضع الشخصيات في أوضاعها وتحدد الكاميرا والقطعات، ثم تصدّر اللقطة لنموذج فيديو بالذكاء الاصطناعي كفيديو مرجعي مع prompt أو كفيديو عمق أو كملف mp4. تستند هذه المراجعة إلى موقع المطوّر ومستودع GitHub وصفحات الإصدارات وصفحة الخصوصية، وقد قُرئت في 23 ديسمبر 2026، وهي تغطي استوديو Studio المجاني لا تطبيق CozyClay Desktop المنفصل. لم تجرّب PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'CozyClay استوديو مجاني ومفتوح المصدر للمعاينة المسبقة ثلاثية الأبعاد في المتصفح يصدّر اللقطات لنماذج فيديو الذكاء الاصطناعي، مع خادم MCP.',
    twitterDescription:
      'CozyClay يرتّب المشاهد بثلاثة أبعاد في متصفحك ويصدّر لقطات لنماذج فيديو الذكاء الاصطناعي. مجاني وAGPL، مع خادم MCP لـ Claude وCursor.',
    audience:
      'صنّاع الفيديو الذين يستخدمون نماذج فيديو بالذكاء الاصطناعي، والمطوّرون الذين يتحكمون بالأدوات عبر MCP، والفرق التي تقيّم برامج معاينة مسبقة مجانية',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'مراجعة CozyClay',
      'CozyClay MCP',
      'برنامج معاينة مسبقة مجاني',
      'معاينة مسبقة ثلاثية الأبعاد في المتصفح',
      'من greybox إلى فيديو بالذكاء الاصطناعي',
      'تثبيت CozyClay',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay استوديو مجاني ومفتوح المصدر (AGPL) للمعاينة المسبقة ثلاثية الأبعاد يعمل في متصفح Chromium ويجهّز اللقطات لنماذج فيديو الذكاء الاصطناعي.** ويتضمن خادم MCP لمساعدين مثل Claude Code. تتناول هذه المراجعة Studio لا CozyClay Desktop، ولم تختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو CozyClay ولمن يناسب؟',
        answer:
          'CozyClay استوديو ثلاثي الأبعاد في المتصفح لتخطيط لقطة فيديو قبل أن تدفع لنموذج فيديو بالذكاء الاصطناعي لتوليدها. يناسب من يريد التحكم في الإخراج والكاميرا والتوقيت، ومن لا يمانع استخدام مشروع مفتوح المصدر حديث.',
        bullets: [
          'يعمل في متصفح Chromium؛ ملف .dmg لنظام macOS أو مثبّت Windows أو npx cozyclay مع Node.js 22.19+.',
          'السعر: مجاني؛ الترخيص AGPL-3.0-or-later.',
          'يصدّر مرجع فيديو بالذكاء الاصطناعي (ملف zip فيه فيديو مرجعي وprompt) وفيديو عمق وملف mp4؛ وبالضغط على Alt تُضاف حزمة إطارات مفتاحية وصور ثابتة للعمق والمتجهات العمودية وورقة ستوريبورد وقائمة قطع OTIO.',
          'خادم MCP ولوحة وكيل يتيحان للمساعدين تعديل المشهد مباشرة.',
          'إحصاءات الاستخدام التي يصفها المطوّر بأنها مجهولة مفعّلة افتراضيًا ويمكن إيقافها؛ ويسجّل استوديو الويب المستضاف أيضًا إعادات جلسات لما يظهر على الشاشة (تُقنَّع المدخلات ومحادثة الوكيل).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'نظرة عامة', anchor: 'overview' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم تتمكن PromptQuorum من التحقق منه', anchor: 'who-should-not-use' },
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
          {
            type: 'one-sentence',
            text: 'يتيح CozyClay ترتيب مشهد ثلاثي الأبعاد ووضع الشخصيات وتحديد حركات الكاميرا في المتصفح، ثم تصدير اللقطة كإطار ومقطع مرجعي وprompt لنموذج فيديو بالذكاء الاصطناعي.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله مسرح تدريب greybox مجانيًا لفيديو الذكاء الاصطناعي: تقرر أين يقف كل شخص وإلى أين تتحرك الكاميرا قبل أن تدفع مقابل أي توليد. لا ينتج التطبيق الفيديو النهائي؛ يتولى ذلك نموذج فيديو خارجي.',
          },
        ],
        items: [
          'مجاني ومفتوح المصدر بترخيص AGPL-3.0-or-later؛ تصف الصفحة الرئيسية للمطوّر Studio بأنه مجاني ومفتوح المصدر، ولم تجد PromptQuorum خطة مدفوعة لـ Studio في صفحات المطوّر.',
          'يعمل في متصفح Chromium. يتوفر ملف .dmg لنظام macOS ومثبّت .exe لنظام Windows، ويمكن تشغيل npx cozyclay على كل المنصات مع Node.js 22.19 أو أحدث، كما يوجد استوديو ويب مستضاف على [cozyclay.org/app](https://cozyclay.org/app/).',
          'يتيح خادم MCP (npx -y cozyclay mcp) لـ Claude Desktop وClaude Code وCursor وغيرها من عملاء MCP تعديل المشهد.',
          'إحصاءات الاستخدام التي يصفها المطوّر بأنها مجهولة مفعّلة افتراضيًا؛ ويمكن إيقافها بالأمر cclay telemetry off أو DO_NOT_TRACK=1. ويسجّل استوديو الويب المستضاف أيضًا إعادات جلسات لما يظهر على الشاشة (تُقنَّع المدخلات ومحادثة الوكيل).',
          'لم تختبر PromptQuorum التطبيق. المشروع حديث (أُنشئ المستودع في يوليو 2026 وأحدث إصدار 3.3.10 في 14 ديسمبر 2026) وصفحة المقارنة الخاصة بالمطوّر تنبّه هي نفسها إلى وجود جوانب غير مصقولة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الفيديو نفسه يأتي من نموذج فيديو خارجي بالذكاء الاصطناعي تختاره وتدفع له على حدة. يجهّز CozyClay المدخلات فقط؛ ولم تتحقق PromptQuorum من مدى اتباع أي نموذج لها.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'نظرة عامة',
        content: [
          '**CozyClay استوديو «previs» ثلاثي الأبعاد في المتصفح: تخطط اللقطة أولًا بثلاثة أبعاد ثم يعرضها نموذج فيديو بالذكاء الاصطناعي.**',
          'يطوّر المشروع Doyun (مستخدم GitHub باسم HaD0Yun) ويذكر README «Made by Doyun Ha»، ويُنشر بترخيص AGPL-3.0-or-later. صدر الإصدار 3.3.10 في 14 ديسمبر 2026 وكان آخر commit على main في 22 ديسمبر 2026، فالتطوير مستمر ولا ينطبق تحذير المشروع المهجور. أُنشئ المستودع في يوليو 2026.',
          'تغطي هذه المراجعة CozyClay Studio، المحرّر المجاني المفتوح المصدر في هذا المستودع. يصف README والصفحة الرئيسية للمطوّر تطبيق CozyClay Desktop بأنه تطبيق Mac منفصل بلوحة عمل ووكيل وحساباتك الحالية لفيديو الذكاء الاصطناعي؛ وتدرجه الصفحة الرئيسية كوصول مبكر لنظام Mac فقط ومحدود بـ 200 صانع محتوى. قرأت PromptQuorum هذه الصفحات لكنها لا تراجع Desktop.',
          'يصف المطوّر مسارًا من أربع خطوات. المسرح: بناء الديكور من مبانٍ وأدوات وإضاءة وممثلين على شكل مكعبات، يدويًا أو بطلب من الوكيل. الحركة: تقول بجملة ما يحدث فيحوّله الوكيل إلى حركة ويتحقق من بقاء القدمين على الأرض وبقاء اليدين على ما تمسكان به؛ وبحسب سجل التغييرات يكتب نموذج كاتب الحركة المواصفة ويولّد محرّك حتمي كل إطار. التصوير: وضع اللقطات على الخط الزمني ومدّ سكة للكاميرا أو تتبّع ممثل والنظر عبر العدسة. التصدير: تسليم اللقطة إلى نموذج فيديو.',
          'بحسب README، يعطي الأمر ملف › تصدير ثلاثة ملفات: مرجع فيديو بالذكاء الاصطناعي (ملف zip فيه فيديو مرجعي بالفسيفساء والضبابية وprompt بحركة كل لقطة) وفيديو عمق وملف mp4. وبالضغط على Alt تُضاف حزمة إطارات مفتاحية وصور ثابتة للعمق والمتجهات العمودية وورقة ستوريبورد وقائمة قطع OTIO. كل تعديل، بما فيه كل تغيير يجريه الوكيل، يُعد خطوة تراجع واحدة.',
          'بحسب سجل التغييرات، أضاف الإصدار 3.3.0 (24 نوفمبر 2026) تصدير مرجع فيديو بالذكاء الاصطناعي ودمية مكعبة بدل شبكة X Bot السابقة ومظهر toon افتراضيًا، وأزال مشاريع Storyboard. ويقول README إن نموذج الفيديو ينسخ كل ما يعرضه المرجع بما فيه أوضاع الدمية المكعبة المتصلبة، لذا يخفي المرجع الدمية ويبقي الكاميرا والقطعات والتوزيع.',
          'هذه الأوصاف أقوال المطوّر. لم تشغّل PromptQuorum التطبيق ولم تتحقق من جودة الحركة ولا جودة التصدير ولا من مدى اتباع نماذج فيديو الذكاء الاصطناعي للقطات المصدّرة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يمكنك استخدام CozyClay في المتصفح، أو تثبيته من تنزيل لنظام macOS أو Windows، أو تشغيله بأمر npx واحد.**',
          'يقدّم موقع المطوّر CozyClay.dmg لنظام macOS (macOS 12 أو أحدث، وهو موقّع وموثّق بحسب صفحة الإصدار) وCozyClay-Setup.exe لنظام Windows. يقوم أول تشغيل بتنزيل CozyClay وقد يستغرق بضع دقائق. مثبّت Windows غير موقّع رقميًا، لذلك يعرض Windows رسالة «قام Windows بحماية جهاز الكمبيوتر»؛ اختر «مزيد من المعلومات» ثم «تشغيل على أي حال»؛ وبحسب صفحة إصداره يُثبَّت للمستخدم الحالي ويأتي بـ Node.js الخاص به. يُفتح الاستوديو في المتصفح على عنوان محلي (127.0.0.1:5180/app/ عند استخدام npx). شغّل أي مثبّت فقط إذا كنت تثق بمصدر التنزيل؛ ولم تفحص PromptQuorum الملف ولم تشغّله.',
        ],
        columns: ['المنصة', 'كيفية الحصول عليه'],
        rows: [
          { 'المنصة': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', 'كيفية الحصول عليه': 'نزّل CozyClay.dmg (macOS 12+)' },
          { 'المنصة': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', 'كيفية الحصول عليه': 'نزّل CozyClay-Setup.exe (غير موقّع)' },
          { 'المنصة': '[Linux / أي نظام](https://github.com/HaD0Yun/CozyClay#readme)', 'كيفية الحصول عليه': 'شغّل npx cozyclay (Node.js 22.19+ وChromium)' },
          { 'المنصة': '[استوديو الويب المستضاف](https://cozyclay.org/app/)', 'كيفية الحصول عليه': 'افتح الاستوديو في تبويب دون تثبيت' },
        ],
        note: 'يوثّق README طريقة npx لنظام Linux، ولنافذة التثبيت لدى المطوّر تبويب Linux يستخدم Node.js وnpx؛ ولا يُذكر مثبّت لنظام Linux. استوديو الويب المستضاف هو النسخة الإلكترونية من الاستوديو على موقع المطوّر؛ وبحسب صفحة الخصوصية يسجّل أيضًا إعادات جلسات لما يظهر على الشاشة مع تقنيع المدخلات ومحادثة الوكيل (انظر الخصوصية وتدفق البيانات).',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        content: [
          '**يحتاج CozyClay إلى متصفح مبني على Chromium، وإلى Node.js 22.19 أو أحدث عند استخدام npx؛ ولا يحتاج إلى GPU أو Python أو تنزيل نموذج.**',
          'تأتي هذه المتطلبات من README. وتذكر صفحة مقارنة المطوّر أن Safari وFirefox غير مدعومين. لا تُنشر أرقام للذاكرة RAM أو القرص، ولم تقِس PromptQuorum استهلاك الموارد.',
        ],
        columns: ['البند', 'القيمة المذكورة'],
        rows: [
          { 'البند': 'المتصفح', 'القيمة المذكورة': 'مبني على Chromium (لا Safari ولا Firefox)' },
          { 'البند': 'Node.js', 'القيمة المذكورة': '22.19 أو أحدث (طريقة npx)' },
          { 'البند': 'GPU', 'القيمة المذكورة': 'غير مطلوب (README)' },
          { 'البند': 'Python / تنزيل نموذج', 'القيمة المذكورة': 'غير مطلوبين (README)' },
          { 'البند': 'مثبّت macOS', 'القيمة المذكورة': 'macOS 12 أو أحدث (الموقع)' },
          { 'البند': 'RAM / القرص', 'القيمة المذكورة': 'غير مذكور' },
          { 'البند': 'الشبكة', 'القيمة المذكورة': 'أول تشغيل ينزّل CozyClay؛ والوكيل يحتاجها' },
        ],
        note: 'تحتاج ميزات الوكيل إلى مزوّد نماذج (تسجيل دخول ChatGPT أو مفتاح API خاص بك) وبالتالي إلى اتصال بالشبكة. أما نموذج فيديو الذكاء الاصطناعي الذي يعرض المقطع النهائي فهو منفصل.',
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**جوهر CozyClay محرّر ثلاثي الأبعاد لإخراج اللقطة، إضافة إلى ثلاث طرق لتوجيهه بالذكاء الاصطناعي.** كل ما يلي أقوال المطوّر من الموقع وREADME.',
        ],
        items: [
          'بناء الديكور من مبانٍ وأدوات وإضاءة وممثلين على شكل مكعبات، يدويًا أو بطلب من الوكيل.',
          'تقول بجملة ما يحدث؛ وبحسب README يحوّله الوكيل إلى حركة ويتحقق من بقاء القدمين على الأرض وبقاء اليدين على ما تمسكان به. وبحسب سجل التغييرات يكتب نموذج كاتب الحركة المواصفة ويولّد محرّك حتمي كل إطار.',
          'وضع اللقطات على الخط الزمني ومدّ سكة للكاميرا أو تتبّع ممثل والنظر عبر العدسة لتأطير كل لقطة.',
          'تصدير مرجع فيديو بالذكاء الاصطناعي (ملف zip فيه فيديو مرجعي بالفسيفساء والضبابية وprompt بحركة كل لقطة) وفيديو عمق وملف mp4؛ وبالضغط على Alt تُضاف حزمة إطارات مفتاحية وصور ثابتة للعمق والمتجهات العمودية وورقة ستوريبورد وقائمة قطع OTIO.',
          'عناصر التحكم في منفذ العرض بحسب صفحة Studio: السحب بالزر الأيمن للنظر حولك، والزر الأيمن مع W وA وS وD للمشي ومع Q أو E لخفض الرافعة أو رفعها، والسحب بالزر الأوسط للتحريك الجانبي، وAlt مع السحب للدوران حول المحدد، والتمرير للتقريب والتبعيد (dolly)، وW وE وR لأدوات النقل والتدوير والتحجيم، وF لتأطير المحدد.',
          'لوحة وكيل (Cmd/Ctrl+B) تسجّل الدخول فيها بحساب ChatGPT أو تستخدم مفتاحك الخاص لدى Anthropic أو OpenAI أو Gemini أو MiniMax أو OpenRouter أو CLIProxyAPI.',
          'خادم MCP (npx -y cozyclay mcp) لـ Claude Desktop وClaude Code وCursor أو أي عميل MCP. بحسب README الخاص بـ MCP يعمل مباشرة مع فتح المحرّر، أو في الذاكرة دون متصفح لأدوات المشهد والكاميرا وprompt وملف المشروع.',
          'واجهة طرفية (cclay live status --wait) لوكلاء البرمجة الذين يتحكمون باستوديو قيد التشغيل بمدخلات ومخرجات JSON؛ وكل تغيير يُعد خطوة تراجع واحدة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**يجمع CozyClay افتراضيًا إحصاءات استخدام يصفها بأنها مجهولة، ويقول إنه لا يجمع أبدًا محتوى المشاريع ولا نصوص الـ prompt، ويتيح إيقاف الإحصاءات.**',
          'بحسب صفحة الخصوصية (سارية منذ 18 نوفمبر 2026) يستخدم الموقع PostHog (US Cloud) وCloudflare Web Analytics، دون ملفات تعريف ارتباط، ويحترم Do-Not-Track؛ ويحتفظ PostHog بمعرّف عشوائي مستعار في localStorage بالمتصفح، ويأتي البلد من GeoIP عند الاستقبال. ويسجّل استوديو الويب المستضاف (/app/) إعادات جلسات مجهولة: الشاشة مع منفذ العرض ثلاثي الأبعاد بمعدل إطارات منخفض، مع إخفاء المدخلات ومحادثة الوكيل وعدم تسجيل وحدة التحكم ولا محتوى الشبكة. أما الصفحة الرئيسية وحزمة npm فلا تسجّلان إعادات أبدًا. تحفظ حزمة npm معرّف تثبيت عشوائيًا في ملف حالة محلي وترسل أحداثًا مجمّعة في فئات مثل أول تشغيل ومدة الجلسة وعدد الإجراءات. وبحسب الصفحة لا تُجمع نصوص الـ prompt ولا أسماء الأصول والملفات ولا محتوى المشاريع ولا المسارات المحلية؛ وبالنسبة إلى prompt يُرسل إلى الوكيل، تغادر الجهاز فئة طول ودرجة تشابه مقارنةً بالـ prompt السابق.',
          'يمكنك الانسحاب عبر cclay telemetry off أو متغير البيئة COZYCLAY_TELEMETRY=0 أو DO_NOT_TRACK=1 أو مفتاح التبديل في الشريط العلوي للاستوديو. ولا ترسل نسخ الشيفرة المصدرية والتفريعات (forks) وخوادم التطوير وCI والاختبارات أي شيء، بحسب المطوّر.',
          'ترسل ميزات الوكيل والنماذج طلباتك إلى المزوّد الذي تربطه، وفق شروط ذلك المزوّد. تذكر صفحة الخصوصية PostHog (US Cloud) وCloudflare (Web Analytics) للموقع، وللعرض التجريبي المستضاف للحركة تسجيل دخول Google وتخزين Cloudflare R2 وCloudflare Turnstile؛ ويتلقى العرض عنوان البريد الإلكتروني والملف الأساسي لحساب Google، ويحتفظ بالـ prompt والنتيجة حتى 30 يومًا، وتقول الصفحة إنه غير متاح للجمهور حاليًا. لم تجد PromptQuorum اسم شركة ولا عنوانًا ولا قانونًا واجب التطبيق في صفحات المطوّر ولا في README (قُرئ في 23 ديسمبر 2026).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        content: [
          '**يناسب CozyClay من يريد تخطيط لقطة فيديو بالذكاء الاصطناعي قبل أن يدفع مقابل توليدها.**',
        ],
        items: [
          'صنّاع الفيديو الذين يريدون الترتيب والتوقيت والكاميرا نفسها في كل محاولة لنموذج فيديو بالذكاء الاصطناعي.',
          'المطوّرون ومستخدمو الوكلاء الذين يريدون أن يعدّل مساعد مشهدًا ثلاثي الأبعاد عبر MCP أو واجهة طرفية.',
          'من يريد معاينة مسبقة مجانية ومفتوحة المصدر تعمل، بحسب README، في تبويب المتصفح دون GPU.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم تتمكن PromptQuorum من التحقق منه',
        content: [
          '**لا يناسب CozyClay بعض الحالات، وتبقى عدة تفاصيل دون تحقق.**',
        ],
        items: [
          'لا يناسب: من يحتاج إلى عرض واقعي فوتوغرافي أو تصميم إضاءة. يقول المطوّر إن المخرجات ممر طين مسطّح عن قصد.',
          'لا يناسب: مستخدمي Safari أو Firefox، لأن المطوّر يقول إن متصفحات Chromium فقط مدعومة.',
          'لا يناسب: من يريد فيديو جاهزًا من أداة واحدة. يعرض نموذج فيديو خارجي بالذكاء الاصطناعي المقطع النهائي وله تكلفته الخاصة.',
          'لا يناسب: المؤسسات التي لا تستطيع استخدام برامج بترخيص AGPL. بحسب LICENSING.md يجب أن توفّر النسخ المعدّلة المقدَّمة عبر الشبكة شيفرتها المصدرية. هذا الملخص للترخيص لا يُعد استشارة قانونية.',
          'لم يُتحقق منه: جودة الحركة وفحوص التصادم وجودة التصدير، بما فيها نموذج كاتب الحركة في 3.3؛ ويذكر سجل التغييرات نفسه حدودًا معروفة، منها أن الحركة الواحدة تستغرق دقائق. لم تشغّل PromptQuorum التطبيق.',
          'لم يُتحقق منه: أي نماذج فيديو تتبع اللقطات المصدّرة جيدًا. يعرض موقع المطوّر أمثلة بـ Seedance 2.5 ويقول إن التصديرات مصمّمة لـ Seedance وKling وVeo؛ ولم تجد PromptQuorum اختبارًا مستقلًا.',
          'لم يُتحقق منه: أي إصدار تشغّله المثبّتات. تقول ملاحظات إصدار Windows إن المثبّت يشغّل دائمًا أحدث CozyClay.',
          'لم يُتحقق منه: الشركة أو البلد وراء المشروع. لم تجد PromptQuorum اسم شركة ولا عنوانًا ولا قانونًا واجب التطبيق في الصفحة الرئيسية للمطوّر وصفحات Studio والخصوصية والمقارنة وصفحات [greybox-to-video](https://cozyclay.org/greybox-to-video/) و[seedance-camera-control](https://cozyclay.org/seedance-camera-control/) و[ai-video-canvas](https://cozyclay.org/ai-video-canvas/)، ولا في README وLICENSING.md وCLA.md (قُرئ في 23 ديسمبر 2026)؛ ويذكر README «Made by Doyun Ha».',
          'لم يُتحقق منه: مراجعات مستقلة أو أعداد المستخدمين. الصفحات الخارجية التي قرأتها PromptQuorum ([Stork](https://www.stork.ai/en/cozyclay-3-0) و[MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) ونسخة من README على [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)) سابقة للإصدار 3.3.0 أو تكرر مواد المطوّر، فلم تُعدّ أيٌّ منها اختبارًا مستقلًا للإصدار الحالي؛ ولم تُعامل صفحة المقارنة الخاصة بالمطوّر كمصدر مستقل.',
          'لم يُتحقق منه: الاستقرار. أُنشئ المستودع في يوليو 2026، وتنبّه صفحة المطوّر إلى جوانب غير مصقولة وسجل تغييرات سريع الحركة.',
          'لم يُتحقق منه: مدى تصلّب الحركة في نماذج الفيديو. تحذّر [مقالة في مدونة Stork](https://www.stork.ai/blog/the-free-ai-previz-tool-that-fixes-shot-chaos) (من أكتوبر 2026، قبل الإصدار 3.3.0) من أن تغذية نماذج الفيديو بحركة ثلاثية الأبعاد صلبة قد تعطي حركة متصلبة تشبه الروبوت، ويقول README إن تصدير المرجع في 3.3 يخفي الدمية لهذا السبب. لم تختبر PromptQuorum أيًّا من الادعاءين.',
          'ملاحظة: يوقّع المساهمون اتفاقية CLA تتيح للمشرف، بحسب CLA.md، ترخيص المساهمات بشروط أخرى بما فيها شروط مملوكة؛ وبحسب CLA.md يبقى المصدر العام متاحًا بترخيص مفتوح المصدر ما دام المشروع يُصان، وبحسب LICENSING.md يبقى متاحًا بترخيص مفتوح المصدر.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay مقابل البدائل',
        itemHeadings: true,
        content: [
          '**CozyClay أداة معاينة مسبقة مجانية ومفتوحة المصدر للمتصفح؛ ولم تقارنها PromptQuorum عمليًا بالبدائل.** تأتي البدائل أدناه من صفحة المقارنة الخاصة بالمطوّر، لذا فالأوصاف وجهة نظره وليست اختبارًا مستقلًا.',
        ],
        columns: ['الأداة', 'المذكور في المصادر'],
        rows: [
          { 'الأداة': 'CozyClay', 'المذكور في المصادر': 'مجاني بترخيص AGPL-3.0؛ متصفح؛ تصدير لنماذج الفيديو' },
          { 'الأداة': 'Blender', 'المذكور في المصادر': 'مجاني؛ GPL؛ سطح المكتب؛ عرض يدوي لممر طين' },
          { 'الأداة': 'Unreal Engine', 'المذكور في المصادر': 'مجاني للمعاينة؛ الشيفرة متاحة؛ تثبيت كبير' },
          { 'الأداة': 'Previs Pro', 'المذكور في المصادر': 'مدفوع؛ تطبيق iPad وiPhone وMac' },
          { 'الأداة': 'FrameForge', 'المذكور في المصادر': 'مدفوع؛ سطح المكتب؛ فرق القصة المصورة والمعاينة' },
          { 'الأداة': 'Cine Tracer', 'المذكور في المصادر': 'مدفوع؛ سطح المكتب على Steam؛ إضاءة فورية' },
          { 'الأداة': 'Higgsfield 3D Jutsu', 'المذكور في المصادر': 'اشتراك؛ متصفح؛ يغذّي مولّدات Higgsfield الخاصة' },
          { 'الأداة': 'Storyflow', 'المذكور في المصادر': 'طبقة مجانية وخطط مدفوعة؛ متصفح؛ تخطيط علوي ثنائي الأبعاد' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل CozyClay مجاني؟',
            a: 'نعم، بالنسبة إلى Studio: مجاني للاستخدام والاستضافة الذاتية بشروط AGPL (انظر إجابة الترخيص). CozyClay Studio مجاني ومفتوح المصدر بترخيص AGPL-3.0-or-later، وتصفه الصفحة الرئيسية للمطوّر بأنه مجاني ومفتوح المصدر، ولم تجد PromptQuorum خطة مدفوعة لـ Studio في صفحات المطوّر. أما نموذج فيديو الذكاء الاصطناعي الذي تسلّمه اللقطات فمنفصل وقد يتقاضى رسومًا لكل توليد، وتحتاج لوحة الوكيل إلى حساب أو مفتاح لدى مزوّد نماذج، وCozyClay Desktop منتج منفصل.',
          },
          {
            q: 'هل ينتج CozyClay الفيديو بنفسه؟',
            a: 'لا. يجهّز CozyClay اللقطة: إطارًا أول ومقطعًا مرجعيًا greybox وبيانات الكاميرا وprompt. ويعرض الفيديو النهائي نموذج فيديو خارجي بالذكاء الاصطناعي، مثل Seedance 2.5 في عروض المطوّر.',
          },
          {
            q: 'كيف أثبّت CozyClay؟',
            a: 'نزّل CozyClay.dmg لنظام macOS أو CozyClay-Setup.exe لنظام Windows من موقع المطوّر، أو شغّل npx cozyclay مع Node.js 22.19 أو أحدث ومتصفح Chromium، أو افتح استوديو الويب المستضاف على [cozyclay.org/app](https://cozyclay.org/app/). مثبّت Windows غير موقّع رقميًا، لذلك يعرض Windows تحذيرًا.',
          },
          {
            q: 'هل يمكن لـ Claude أو Cursor التحكم في CozyClay؟',
            a: 'نعم، بحسب المطوّر. أضف خادم MCP بالأمر npx -y cozyclay mcp إلى Claude Desktop أو Claude Code أو Cursor أو عميل MCP آخر. مع فتح الاستوديو تتحكم استدعاءات الأدوات في منفذ العرض المرئي؛ وبدونه تعمل بعض الأدوات في الذاكرة.',
          },
          {
            q: 'ما البيانات التي يجمعها CozyClay؟',
            a: 'يجمع افتراضيًا إحصاءات استخدام مجمّعة في فئات عبر PostHog يصفها المطوّر بأنها مجهولة، مع معرّف تثبيت عشوائي، ويقول إنه لا يجمع أبدًا نصوص الـ prompt ولا أسماء الملفات ولا محتوى المشاريع. ويسجّل استوديو الويب المستضاف أيضًا إعادات جلسات لما يظهر على الشاشة (تُقنَّع المدخلات ومحادثة الوكيل). يمكنك إيقاف إحصاءات حزمة npm عبر cclay telemetry off أو DO_NOT_TRACK=1.',
          },
          {
            q: 'ما المتصفحات التي يدعمها CozyClay؟',
            a: 'المتصفحات المبنية على Chromium فقط بحسب المطوّر؛ إذ تذكر صفحة المقارنة لديه أن Safari وFirefox غير مدعومين. كما يتطلب مسار npx الإصدار 22.19 أو أحدث من Node.js.',
          },
          {
            q: 'هل يحتاج CozyClay إلى GPU؟',
            a: 'لا بحسب ملف README: لا حاجة إلى GPU أو Python أو تنزيل نموذج. ولا تُنشر أرقام للذاكرة أو القرص، ولم تقس PromptQuorum استهلاك الموارد.',
          },
          {
            q: 'ماذا يمكن لـ CozyClay تصديره؟',
            a: 'بحسب README، يعطي الأمر ملف › تصدير مرجع فيديو بالذكاء الاصطناعي (ملف zip فيه فيديو مرجعي بالفسيفساء والضبابية وprompt بحركة كل لقطة) وفيديو عمق وملف mp4. وبالضغط على Alt تُضاف حزمة إطارات مفتاحية وصور ثابتة للعمق والمتجهات العمودية وورقة ستوريبورد وقائمة قطع OTIO. أُزيلت مشاريع Storyboard في الإصدار 3.3.0.',
          },
          {
            q: 'مع أي مزوّدي نماذج تعمل لوحة الوكيل؟',
            a: 'بحسب README تسجّل الدخول عبر ChatGPT أو تستخدم مفتاحك الخاص لدى Anthropic أو OpenAI أو Gemini أو MiniMax أو OpenRouter أو CLIProxyAPI. تحتاج اللوحة إلى اتصال بالشبكة، وتُرسل الطلبات إلى المزوّد الذي تربطه وفق شروطه.',
          },
          {
            q: 'ما الترخيص الذي يستخدمه CozyClay؟',
            a: 'AGPL-3.0-or-later بحسب ملف LICENSING.md. يجب أن توفّر النسخ المعدّلة المقدَّمة عبر الشبكة شيفرتها المصدرية؛ استشر فريقك القانوني إذا كانت مؤسستك تقيّد برامج AGPL. يوقّع المساهمون اتفاقية CLA تتيح للمشرف تقديم شروط ترخيص إضافية. هذا الملخص للترخيص لا يُعد استشارة قانونية.',
          },
          {
            q: 'هل اختبرت PromptQuorum تطبيق CozyClay؟',
            a: 'لا. تستند هذه المراجعة إلى موقع المطوّر ومستودع GitHub وصفحات الإصدارات وصفحة الخصوصية. أما جودة الحركة وجودة التصدير ومدى اتباع نماذج الفيديو للقطات المصدَّرة فلم يُتحقق منها.',
          },
          {
            q: 'هل يُطوَّر CozyClay بنشاط؟',
            a: 'صدر الإصدار 3.3.10 في 14 ديسمبر 2026 وكان آخر commit على main في 22 ديسمبر 2026 (قُرئ في 23 ديسمبر 2026). أُنشئ المستودع في يوليو 2026، وتنبّه صفحة المقارنة لدى المطوّر إلى وجود جوانب غير مصقولة.',
          },
          {
            q: 'كيف أحرّك الكاميرا في CozyClay Studio؟',
            a: 'بحسب صفحة Studio لدى المطوّر: اسحب بالزر الأيمن للنظر حولك، واضغط الزر الأيمن مع W أو A أو S أو D للمشي ومع Q أو E لخفض الرافعة أو رفعها، واسحب بالزر الأوسط للتحريك الجانبي، واستخدم Alt مع السحب للدوران حول المحدد، ومرّر العجلة للتقريب والتبعيد (dolly)، واضغط F لتأطير المحدد. تبدّل W وE وR بين أدوات النقل والتدوير والتحجيم، ويتراجع Ctrl أو Cmd مع Z.',
          },
          {
            q: 'ما الفرق بين CozyClay Studio وCozyClay Desktop؟',
            a: 'Studio هو محرّر المعاينة المسبقة ثلاثية الأبعاد المجاني والمفتوح المصدر الذي يعمل في متصفح Chromium وهو موضوع هذه المراجعة. وبحسب README والصفحة الرئيسية للمطوّر، Desktop تطبيق Mac منفصل بلوحة عمل ووكيل وحساباتك الحالية لفيديو الذكاء الاصطناعي؛ وهو في وصول مبكر محدود بـ 200 صانع محتوى، مع نسخة Windows مخططة. لم تراجع PromptQuorum تطبيق Desktop.',
          },
          {
            q: 'أين مستودع CozyClay على GitHub، وهل Cozy Clay هو المشروع نفسه؟',
            a: 'المستودع هو [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) على GitHub بترخيص AGPL-3.0، ويذكر README اسم Doyun Ha. يكتب المطوّر الاسم كلمة واحدة CozyClay؛ والصفحات التي تكتبه Cozy Clay، مثل [مقالة MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/)، تصف الأداة نفسها. ويعيد العنوان [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) التوجيه إلى هذا المستودع (قُرئ في 23 ديسمبر 2026).',
          },
          {
            q: 'ما الذي تغيّر في CozyClay 3.0 و3.3؟',
            a: 'بحسب سجل التغييرات، استبدل الإصدار 3.0.0 (19 أكتوبر 2026) الحركة المولَّدة بمواصفة حركة يحسبها مترجم حتمي إطارًا بإطار، وأزال الواجهة الخلفية السابقة لتوليد الحركة. وأضاف الإصدار 3.3.0 (24 نوفمبر 2026) تصدير مرجع فيديو بالذكاء الاصطناعي ونموذج كاتب حركة مع محرّك حتمي ودمية مكعبة بدل شبكة X Bot ومظهر toon افتراضيًا، وأزال مشاريع Storyboard. وأحدث إصدار هو 3.3.10 (14 ديسمبر 2026).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**يستحق CozyClay نظرة إذا كنت تستخدم نماذج فيديو بالذكاء الاصطناعي وتريد تثبيت الإخراج والكاميرا قبل أن تدفع مقابل أي توليد.**',
          'على الورق يغطي الكثير لأداة مجانية: مسرحًا ثلاثي الأبعاد ووكيلًا يحوّل جملة إلى حركة ولقطات وسكك كاميرا وتصدير مرجع فيديو بالذكاء الاصطناعي ولوحة وكيل وخادم MCP ومثبّتات لنظامي macOS وWindows. التطوير نشط، مع الإصدار 3.3.10 في 14 ديسمبر 2026 وcommit في 22 ديسمبر 2026.',
          'المقايضات حقيقية. بحسب المطوّر، المشروع حديث، ويعمل فقط في متصفحات Chromium، وينتج عمدًا مخرجات مسطّحة بنمط الطين؛ كما يعتمد على نموذج فيديو خارجي للنتيجة النهائية. الإحصاءات التي يصفها المطوّر بأنها مجهولة مفعّلة افتراضيًا، ويسجّل استوديو الويب المستضاف أيضًا إعادات جلسات لما يظهر على الشاشة (تُقنَّع المدخلات ومحادثة الوكيل)، ولم تجد PromptQuorum اسم شركة ولا عنوانًا ولا بلدًا في صفحات المطوّر. لم تختبر PromptQuorum التطبيق، فجرّبه على مشهد صغير وتحقق من التصدير في نموذج الفيديو الخاص بك قبل الاعتماد عليه.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع CozyClay](https://cozyclay.org) — Studio وDesktop وخيارات التثبيت والوصول المبكر، قُرئ في 23 ديسمبر 2026.',
          '[صفحة CozyClay Studio](https://cozyclay.org/studio/) — عناصر التحكم في منفذ العرض وميزات Studio، قُرئ في 23 ديسمبر 2026.',
          '[صفحة خصوصية CozyClay](https://cozyclay.org/privacy/) — الإحصاءات وإعادات الجلسات والانسحاب وما لا يُجمع والعرض التجريبي المستضاف، سارية منذ 18 نوفمبر 2026، قُرئ في 23 ديسمبر 2026.',
          '[مقارنة برامج المعاينة المسبقة](https://cozyclay.org/previs-software/) — مقارنة المطوّر لأدوات المعاينة المسبقة والحدود التي ذكرها، قُرئ في 23 ديسمبر 2026.',
          '[مستودع CozyClay على GitHub](https://github.com/HaD0Yun/CozyClay) — المستودع والترخيص وتاريخ الإنشاء وآخر commit، قُرئ في 23 ديسمبر 2026.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — البدء السريع والميزات والتصدير ومنافذ الوكيل وإعداد MCP، قُرئ في 23 ديسمبر 2026.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — الإصدارات 3.0.0 إلى 3.3.10 والميزات المزالة والحدود المعروفة، قُرئ في 23 ديسمبر 2026.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later وتاريخ GPL-3.0-or-later السابق، قُرئ في 23 ديسمبر 2026.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — اتفاقية ترخيص المساهمين، قُرئ في 23 ديسمبر 2026.',
          '[الإفصاح عن الإحصاءات والخصوصية](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — القائمة الكاملة للأحداث المجمّعة، قُرئ في 23 ديسمبر 2026.',
          '[README الخاص بـ MCP](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — وضعا MCP مع المحرّر ودونه، قُرئ في 23 ديسمبر 2026.',
          '[الإصدار v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — أحدث إصدار وتاريخه، قُرئ في 23 ديسمبر 2026.',
          '[إصدار مثبّت Windows](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe وملاحظة عدم التوقيع الرقمي، قُرئ في 23 ديسمبر 2026.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg، قُرئ في 23 ديسمبر 2026.',
          '[حزمة npm](https://www.npmjs.com/package/cozyclay) — آخر إصدار منشور، قُرئ في 23 ديسمبر 2026.',
          '[Stork: CozyClay 3.0](https://www.stork.ai/en/cozyclay-3-0) — صفحة منتج من طرف ثالث، قُرئ في 23 ديسمبر 2026؛ لم تُعامل كاختبار مستقل.',
          '[مدونة Stork: The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/the-free-ai-previz-tool-that-fixes-shot-chaos) — مقالة من طرف ثالث (من أكتوبر 2026، قبل الإصدار 3.3.0) عن حركة الدمى الوسيطة (proxy) المتصلبة، قُرئ في 23 ديسمبر 2026.',
          '[MindStudio: CozyClay، أداة معاينة مسبقة ثلاثية الأبعاد مجانية](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — مقالة من طرف ثالث من أكتوبر 2026، قُرئ في 23 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenMontage](/ar/power-local-llm/openmontage-review) — إنتاج فيديو بالوكلاء مفتوح المصدر: مساعد البرمجة بالذكاء الاصطناعي يبحث ويكتب السيناريو ويولّد ويعرض فيديوهات جاهزة.',
          '[مراجعة web-search-mcp](/ar/power-local-llm/web-search-mcp-review) — وصول إلى البحث في الويب لنماذج LLM المحلية عبر خادم MCP مستضاف محليًا.',
          '[مراجعة LocalMCP](/ar/power-local-llm/localmcp-review) — تطبيق من Mac App Store يشغّل خادم MCP محليًا ليبحث عميل الذكاء الاصطناعي لديك في البريد والتقويم وجهات الاتصال والتذكيرات والملاحظات.',
          '[مقارنة أدوات الصور والفيديو](/ar/power-local-llm/local-llm-images-video-compared) — مقارنة الفئة لأدوات الصور والفيديو.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-17',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Image & Video Generation',
    heroImage: '/images/cozyclay-review-hero-ko.webp',
    title: 'CozyClay 리뷰: AI 영상용 무료 브라우저 프리비즈 스튜디오, MCP 서버 포함',
    seoTitle: 'CozyClay 리뷰: AI 영상용 프리비즈와 MCP',
    intro:
      'CozyClay는 브라우저 탭에서 실행되는 무료 오픈소스 3D 프리비즈(previs) 스튜디오입니다. 장면을 배치하고, 캐릭터에 포즈를 주고, 카메라와 컷을 설정한 뒤, 그 샷을 AI 영상 모델용으로 프롬프트가 있는 참조 영상, 깊이 영상, 또는 mp4로 내보낼 수 있습니다. 이 리뷰는 개발자 웹사이트, GitHub 저장소, 릴리스 페이지, 개인정보 페이지를 2026년 12월 23일에 읽은 내용을 바탕으로 하며, 무료 Studio를 다루고 별도 앱인 CozyClay Desktop은 다루지 않습니다. PromptQuorum은 이 앱을 직접 사용해 보지 않았습니다.',
    metaDescription:
      'CozyClay는 브라우저에서 실행되는 무료 오픈소스 3D 프리비즈 스튜디오로, AI 영상 모델용 샷을 내보내며 MCP 서버를 제공합니다. 설치, 개인정보, 한계.',
    twitterDescription:
      'CozyClay는 브라우저에서 3D로 장면을 짜고 AI 영상 모델용 샷을 내보냅니다. 무료, AGPL, Claude·Cursor용 MCP 서버 제공.',
    audience:
      'AI 영상 모델을 쓰는 영상 제작자, MCP로 도구를 제어하는 개발자, 무료 프리비즈 소프트웨어를 검토하는 팀',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CozyClay',
    targetKeywords: [
      'CozyClay 리뷰',
      'CozyClay MCP',
      '무료 프리비즈 소프트웨어',
      '브라우저 3D 프리비즈',
      '그레이박스 AI 영상',
      'CozyClay 설치',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**CozyClay는 Chromium 브라우저에서 실행되며 AI 영상 모델용 샷을 준비해 주는 무료 오픈소스(AGPL) 3D 프리비즈 스튜디오입니다.** Claude Code 같은 어시스턴트를 위한 MCP 서버가 있습니다. 이 리뷰는 Studio를 다루며 CozyClay Desktop은 다루지 않고, PromptQuorum은 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'CozyClay는 무엇이고 누구에게 맞습니까?',
        answer:
          'CozyClay는 AI 영상 모델에 생성 비용을 지불하기 전에 영상 샷을 계획하는 브라우저 기반 3D 스튜디오입니다. 연출, 카메라, 타이밍을 직접 정하고 싶고 새로운 오픈소스 프로젝트를 사용할 수 있는 분에게 맞습니다.',
        bullets: [
          'Chromium 브라우저에서 실행됩니다. macOS .dmg, Windows 설치 프로그램, 또는 Node.js 22.19+ 환경의 npx cozyclay.',
          '가격: 무료, 라이선스는 AGPL-3.0-or-later입니다.',
          'AI 영상 참조(참조 영상과 프롬프트가 든 zip), 깊이 영상, mp4를 내보냅니다. Alt를 누르면 키프레임 팩, 깊이·노멀 정지 이미지, 스토리보드 시트, OTIO 컷 리스트가 추가됩니다.',
          'MCP 서버와 에이전트 패널로 어시스턴트가 장면을 실시간으로 편집할 수 있습니다.',
          '개발자가 익명이라고 설명하는 사용 통계는 기본으로 켜져 있으며 끌 수 있습니다. 호스팅되는 웹 스튜디오는 화면에 보이는 내용의 세션 리플레이도 기록합니다(입력란과 에이전트 대화는 마스킹됩니다).',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '개요', anchor: 'overview' },
      { label: '설치 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '기능', anchor: 'features' },
      { label: '개인정보 보호와 데이터 흐름', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: 'PromptQuorum이 확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '대안', anchor: 'alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'CozyClay로 브라우저에서 3D 장면을 배치하고, 캐릭터에 포즈를 주고, 카메라 움직임을 설정한 뒤, 그 샷을 프레임, 참조 클립, AI 영상 모델용 프롬프트로 내보낼 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 영상을 위한 무료 그레이박스 리허설 무대라고 생각하면 됩니다. 생성에 비용을 내기 전에 모두가 어디에 서고 카메라가 어디로 움직일지 정합니다. 앱이 최종 영상을 만들지는 않으며, 외부 영상 모델이 만듭니다.',
          },
        ],
        items: [
          'AGPL-3.0-or-later 무료 오픈소스이며, 개발자 홈페이지는 Studio를 무료 오픈소스로 소개하고 PromptQuorum은 개발자 페이지에서 Studio의 유료 요금제를 찾지 못했습니다.',
          'Chromium 브라우저에서 실행됩니다. macOS는 .dmg, Windows는 .exe 설치 프로그램이 있고, 모든 플랫폼에서 Node.js 22.19 이상으로 npx cozyclay를 실행할 수 있으며, 호스팅되는 웹 스튜디오는 [cozyclay.org/app](https://cozyclay.org/app/)에서 열 수 있습니다.',
          'MCP 서버(npx -y cozyclay mcp)로 Claude Desktop, Claude Code, Cursor 등 MCP 클라이언트가 장면을 편집할 수 있습니다.',
          '개발자가 익명이라고 설명하는 사용 통계는 기본으로 켜져 있으며 cclay telemetry off 또는 DO_NOT_TRACK=1로 끌 수 있습니다. 호스팅되는 웹 스튜디오는 화면에 보이는 내용의 세션 리플레이도 기록합니다(입력란과 에이전트 대화는 마스킹됩니다).',
          'PromptQuorum은 이 앱을 테스트하지 않았습니다. 프로젝트는 새롭고(저장소는 2026년 7월 생성, 최신 릴리스 3.3.10은 2026년 12월 14일) 개발자의 비교 페이지도 거친 부분이 있을 수 있다고 안내합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '영상 자체는 사용자가 직접 고르고 별도로 비용을 내는 외부 AI 영상 모델이 만듭니다. CozyClay는 입력만 준비하며, 각 모델이 그것을 얼마나 따르는지는 PromptQuorum이 확인하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '개요',
        content: [
          '**CozyClay는 브라우저 기반 3D "프리비즈" 스튜디오입니다. 먼저 3D로 샷을 계획하고, 이후 AI 영상 모델이 렌더링합니다.**',
          '이 프로젝트는 Doyun(GitHub 사용자 HaD0Yun)이 만들었고 README에는 "Made by Doyun Ha"라고 적혀 있으며 AGPL-3.0-or-later로 공개되어 있습니다. 릴리스 3.3.10은 2026년 12월 14일에 나왔고 main의 마지막 커밋은 2026년 12월 22일이므로 개발이 계속되고 있으며 방치된 프로젝트 경고는 해당되지 않습니다. 저장소는 2026년 7월에 생성되었습니다.',
          '이 리뷰는 이 저장소의 무료 오픈소스 에디터인 CozyClay Studio를 다룹니다. README와 개발자 홈페이지는 CozyClay Desktop을 캔버스, 에이전트, 기존 AI 영상 계정을 갖춘 별도의 Mac 앱으로 설명하며, 홈페이지는 이를 Mac 전용이고 200명의 크리에이터로 제한된 얼리 액세스로 안내합니다. PromptQuorum은 해당 페이지를 읽었지만 Desktop은 리뷰하지 않습니다.',
          '개발자는 4단계 흐름을 설명합니다. 스테이지: 건물, 소품, 조명, 큐브 형태의 배우로 세트를 만듭니다. 직접 만들어도 되고 에이전트에게 맡겨도 됩니다. 모션: 무슨 일이 일어나는지 한 문장으로 말하면 에이전트가 이를 움직임으로 만들고 발이 땅에 붙어 있는지, 손이 쥔 물체에서 떨어지지 않는지 확인합니다. 변경 로그에 따르면 모션 작성 모델이 사양을 쓰고 결정론적 엔진이 모든 프레임을 만듭니다. 촬영: 샷을 타임라인에 올리고, 카메라가 타고 갈 레일을 깔거나 배우를 따라가게 하고, 렌즈를 통해 확인합니다. 내보내기: 샷을 영상 모델에 넘깁니다.',
          'README에 따르면 파일 › 내보내기는 세 개의 파일을 만듭니다. AI 영상 참조(모자이크와 블러가 적용된 참조 영상과 각 샷의 동작이 담긴 프롬프트가 든 zip), 깊이 영상, mp4입니다. Alt를 누르면 키프레임 팩, 깊이·노멀 정지 이미지, 스토리보드 시트, OTIO 컷 리스트가 추가됩니다. 에이전트가 하는 변경을 포함해 모든 편집은 실행 취소 한 단계입니다.',
          '변경 로그에 따르면 릴리스 3.3.0(2026년 11월 24일)에서 AI 영상 참조 내보내기가 추가되었고, 이전의 X Bot 메시 대신 큐브 인형이 쓰이며 툰 룩이 기본이 되었고, Storyboard 프로젝트는 삭제되었습니다. README는 영상 모델이 참조에 보이는 것을 그대로 따라 하므로 뻣뻣한 큐브 인형 포즈도 따라 한다고 설명하며, 그래서 참조는 인형을 숨기고 카메라, 컷, 블로킹만 남깁니다.',
          '이 설명은 개발자의 주장입니다. PromptQuorum은 앱을 실행하지 않았고, 모션 품질, 내보내기 품질, AI 영상 모델이 내보낸 샷을 얼마나 따르는지는 확인하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**CozyClay는 브라우저에서 사용하거나, macOS 또는 Windows 다운로드로 설치하거나, npx 명령 한 줄로 시작할 수 있습니다.**',
          '개발자 사이트는 macOS(macOS 12 이상, 릴리스 페이지에 따르면 서명 및 공증됨)용 CozyClay.dmg와 Windows용 CozyClay-Setup.exe를 제공합니다. 처음 실행하면 CozyClay를 내려받으며 몇 분 걸릴 수 있습니다. Windows 설치 프로그램은 코드 서명이 되어 있지 않아 Windows가 "Windows의 PC 보호"를 표시합니다. "추가 정보"를 선택한 다음 "실행"을 누르십시오. 릴리스 페이지에 따르면 현재 사용자용으로 설치되며 자체 Node.js를 포함합니다. 스튜디오는 브라우저에서 로컬 주소로 열립니다(npx 방식은 127.0.0.1:5180/app/). 내려받은 출처를 신뢰할 수 있을 때만 설치 프로그램을 실행하십시오. PromptQuorum은 이 파일을 검사하거나 실행하지 않았습니다.',
        ],
        columns: ['플랫폼', '받는 방법'],
        rows: [
          { '플랫폼': '[macOS](https://github.com/HaD0Yun/cozyclay-releases/releases/latest/download/CozyClay.dmg)', '받는 방법': 'CozyClay.dmg 다운로드(macOS 12+)' },
          { '플랫폼': '[Windows](https://github.com/HaD0Yun/CozyClay/releases/download/windows-installer/CozyClay-Setup.exe)', '받는 방법': 'CozyClay-Setup.exe 다운로드(서명 없음)' },
          { '플랫폼': '[Linux / 모든 OS](https://github.com/HaD0Yun/CozyClay#readme)', '받는 방법': 'npx cozyclay 실행(Node.js 22.19+, Chromium)' },
          { '플랫폼': '[호스팅 웹 스튜디오](https://cozyclay.org/app/)', '받는 방법': '설치 없이 탭에서 스튜디오 열기' },
        ],
        note: 'README는 Linux에서 npx 방식을 설명하며, 개발자의 설치 대화상자에는 Node.js와 npx를 쓰는 Linux 탭이 있습니다. Linux 설치 프로그램은 나와 있지 않습니다. 호스팅 웹 스튜디오는 개발자 사이트의 온라인 사본이며, 개인정보 페이지에 따르면 화면에 보이는 내용의 세션 리플레이도 기록하며 입력란과 에이전트 대화는 마스킹됩니다(개인정보 보호와 데이터 흐름 참조).',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        content: [
          '**CozyClay에는 Chromium 기반 브라우저가 필요하고, npx 방식에는 Node.js 22.19 이상도 필요합니다. GPU, Python, 모델 다운로드는 필요하지 않습니다.**',
          '이 요구 사항은 README에서 가져온 것입니다. 개발자의 비교 페이지는 Safari와 Firefox를 지원하지 않는다고 적고 있습니다. RAM이나 디스크 수치는 공개되어 있지 않으며, PromptQuorum도 리소스 사용량을 측정하지 않았습니다.',
        ],
        columns: ['항목', '제시된 수치'],
        rows: [
          { '항목': '브라우저', '제시된 수치': 'Chromium 기반(Safari, Firefox 제외)' },
          { '항목': 'Node.js', '제시된 수치': '22.19 이상(npx 방식)' },
          { '항목': 'GPU', '제시된 수치': '필요 없음(README)' },
          { '항목': 'Python / 모델 다운로드', '제시된 수치': '필요 없음(README)' },
          { '항목': 'macOS 설치 프로그램', '제시된 수치': 'macOS 12 이상(사이트)' },
          { '항목': 'RAM / 디스크', '제시된 수치': '명시되지 않음' },
          { '항목': '네트워크', '제시된 수치': '첫 실행 시 다운로드, 에이전트도 사용' },
        ],
        note: '에이전트 기능에는 모델 제공자(ChatGPT 로그인 또는 본인의 API 키)가 필요하므로 네트워크 접속도 필요합니다. 최종 클립을 렌더링하는 AI 영상 모델은 별개입니다.',
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**CozyClay의 핵심은 샷을 연출하는 3D 에디터와, AI로 이를 지휘하는 세 가지 방법입니다.** 아래 항목은 모두 웹사이트와 README에 나온 개발자의 주장입니다.',
        ],
        items: [
          '건물, 소품, 조명, 큐브 형태의 배우로 세트를 만듭니다. 직접 만들어도 되고 에이전트에게 맡겨도 됩니다.',
          '무슨 일이 일어나는지 한 문장으로 말하면 README에 따라 에이전트가 이를 움직임으로 만들고 발이 땅에 붙어 있는지, 손이 쥔 물체에서 떨어지지 않는지 확인합니다. 변경 로그에 따르면 모션 작성 모델이 사양을 쓰고 결정론적 엔진이 모든 프레임을 만듭니다.',
          '샷을 타임라인에 올리고, 카메라가 타고 갈 레일을 깔거나 배우를 따라가게 하고, 렌즈를 통해 각 샷의 구도를 잡습니다.',
          'AI 영상 참조(모자이크와 블러가 적용된 참조 영상과 각 샷의 동작이 담긴 프롬프트가 든 zip), 깊이 영상, mp4를 내보냅니다. Alt를 누르면 키프레임 팩, 깊이·노멀 정지 이미지, 스토리보드 시트, OTIO 컷 리스트가 추가됩니다.',
          'Studio 페이지에 따른 뷰포트 조작: 오른쪽 버튼 드래그로 둘러보기, 오른쪽 버튼을 누른 채 W, A, S, D로 이동하고 Q 또는 E로 크레인 하강·상승, 가운데 버튼 드래그로 이동(팬), Alt 드래그로 선택 대상 주위 회전, 스크롤로 달리, W, E, R로 이동·회전·크기 도구, F로 선택 대상에 맞춰 보기.',
          '에이전트 패널(Cmd/Ctrl+B)에서 ChatGPT로 로그인하거나 Anthropic, OpenAI, Gemini, MiniMax, OpenRouter, CLIProxyAPI의 본인 키를 사용합니다.',
          'Claude Desktop, Claude Code, Cursor 또는 모든 MCP 클라이언트용 MCP 서버(npx -y cozyclay mcp). MCP README에 따르면 에디터를 연 상태에서 실시간으로 동작하거나, 브라우저 없이 메모리에서 장면, 카메라, 프롬프트, 프로젝트 파일 도구로 동작합니다.',
          '실행 중인 스튜디오를 JSON 입출력으로 제어하는 코딩 에이전트용 터미널 인터페이스(cclay live status --wait). 모든 변경은 실행 취소 한 단계입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 데이터 흐름',
        content: [
          '**CozyClay는 기본으로 개발자가 익명이라고 설명하는 사용 통계를 수집하고, 프로젝트 내용이나 프롬프트 텍스트는 수집하지 않는다고 밝히며, 통계를 끌 수 있게 합니다.**',
          '개인정보 페이지(2026년 11월 18일 시행)에 따르면 웹사이트는 PostHog(US Cloud)와 Cloudflare Web Analytics를 사용하며 쿠키는 없고 Do-Not-Track을 존중합니다. PostHog는 브라우저 localStorage에 무작위 가명 식별자를 보관하며 국가는 수집 시점의 GeoIP에서 가져옵니다. 호스팅 웹 스튜디오(/app/)는 익명 세션 리플레이를 기록합니다. 3D 뷰포트를 낮은 프레임 속도로 샘플링한 화면이며, 입력란과 에이전트와의 대화는 마스킹되고 콘솔과 네트워크 내용은 기록하지 않습니다. 랜딩 페이지와 npm 패키지는 리플레이를 기록하지 않습니다. npm 패키지는 무작위 설치 식별자를 로컬 상태 파일에 저장하고 첫 실행, 세션 길이, 동작 횟수 같은 구간화된 이벤트를 전송합니다. 해당 페이지에 따르면 프롬프트 텍스트, 에셋 이름과 파일 이름, 프로젝트 내용, 로컬 경로는 수집하지 않으며, 에이전트에 보낸 프롬프트에 대해서는 길이 구간과 직전 프롬프트와의 유사도 등급만 기기를 떠납니다.',
          'cclay telemetry off, 환경 변수 COZYCLAY_TELEMETRY=0, DO_NOT_TRACK=1 또는 스튜디오 상단 바의 토글로 수집을 거부할 수 있습니다. 개발자에 따르면 소스 체크아웃, 포크, 개발 서버, CI, 테스트는 아무것도 전송하지 않습니다.',
          '에이전트와 모델 기능은 연결한 제공자의 약관에 따라 요청을 그 제공자에게 보냅니다. 개인정보 페이지는 웹사이트에 대해 PostHog(US Cloud)와 Cloudflare(Web Analytics)를, 호스팅 모션 데모에 대해 Google 로그인, Cloudflare R2 저장소, Cloudflare Turnstile을 명시합니다. 데모는 Google 계정의 이메일 주소와 기본 프로필을 받으며 프롬프트와 생성 결과를 최대 30일 보관하며, 해당 페이지에 따르면 현재 일반에 공개되어 있지 않습니다. PromptQuorum은 개발자 페이지와 README에서 회사 이름, 주소, 준거법을 찾지 못했습니다(2026년 12월 23일에 읽음).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        content: [
          '**CozyClay는 생성에 비용을 내기 전에 AI 영상 샷을 계획하고 싶은 분에게 맞습니다.**',
        ],
        items: [
          'AI 영상 모델의 모든 테이크에서 같은 배치, 타이밍, 카메라를 원하는 영상 제작자.',
          'MCP나 터미널 인터페이스로 어시스턴트가 3D 장면을 편집하게 하고 싶은 개발자와 에이전트 사용자.',
          'README에 따르면 GPU 없이 브라우저 탭에서 실행되는 무료 오픈소스 프리비즈를 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum이 확인하지 못한 내용',
        content: [
          '**CozyClay가 맞지 않는 경우도 있으며, 확인하지 못한 세부 사항도 여러 가지입니다.**',
        ],
        items: [
          '맞지 않음: 포토리얼 렌더링이나 조명 설계가 필요한 분. 개발자는 출력이 의도적으로 평면 클레이 패스라고 말합니다.',
          '맞지 않음: Safari나 Firefox 사용자. 개발자는 Chromium 브라우저만 지원한다고 말합니다.',
          '맞지 않음: 하나의 도구로 완성된 영상을 원하는 분. 최종 클립은 외부 AI 영상 모델이 렌더링하며 별도 비용이 듭니다.',
          '맞지 않음: AGPL 라이선스 소프트웨어를 사용할 수 없는 조직. LICENSING.md에 따르면 네트워크로 제공하는 수정 버전은 소스를 제공해야 합니다. 이 라이선스 요약은 법률 자문이 아닙니다.',
          '확인하지 못함: 모션 품질, 충돌 검사, 내보내기 품질(3.3의 모션 작성 모델 포함). 변경 로그 자체가 모션 하나에 몇 분이 걸린다는 등 알려진 한계를 적고 있습니다. PromptQuorum은 앱을 실행하지 않았습니다.',
          '확인하지 못함: 어떤 영상 모델이 내보낸 샷을 잘 따르는지. 개발자 사이트는 Seedance 2.5 예시를 보여 주고 내보내기가 Seedance, Kling, Veo용으로 설계되었다고 말하지만, 독립적인 테스트는 찾지 못했습니다.',
          '확인하지 못함: 설치 프로그램이 실행하는 버전. Windows 릴리스 노트는 설치 프로그램이 항상 최신 CozyClay를 시작한다고 적고 있습니다.',
          '확인하지 못함: 프로젝트 뒤의 회사나 국가. PromptQuorum은 개발자의 홈, Studio, 개인정보, 비교 페이지와 [greybox-to-video](https://cozyclay.org/greybox-to-video/), [seedance-camera-control](https://cozyclay.org/seedance-camera-control/), [ai-video-canvas](https://cozyclay.org/ai-video-canvas/) 페이지, README, LICENSING.md, CLA.md에서 회사 이름, 주소, 준거법을 찾지 못했습니다(2026년 12월 23일에 읽음). README에는 "Made by Doyun Ha"라고 적혀 있습니다.',
          '확인하지 못함: 독립적인 리뷰나 사용자 수. PromptQuorum이 읽은 제3자 페이지([Stork](https://www.stork.ai/ko/cozyclay-3-0), [MindStudio](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/), [ai-tldr.dev](https://ai-tldr.dev/tools/cozyclay/)의 README 사본)는 릴리스 3.3.0 이전이거나 개발자 자료를 되풀이하므로 현재 버전의 독립적인 테스트로 보지 않았고, 개발자 본인의 비교 페이지도 독립적인 출처로 보지 않았습니다.',
          '확인하지 못함: 안정성. 저장소는 2026년 7월에 생성되었고, 개발자 페이지는 거친 부분과 빠르게 바뀌는 변경 로그를 예상하라고 안내합니다.',
          '확인하지 못함: 영상 모델에서 움직임이 얼마나 뻣뻣해 보이는지. [Stork 블로그 글](https://www.stork.ai/blog/ko/the-free-ai-previz-tool-that-fixes-shot-chaos)(2026년 10월, 3.3.0 이전)은 뻣뻣한 3D 프록시 애니메이션을 영상 모델에 넣으면 뻣뻣하고 로봇 같은 움직임이 나올 수 있다고 경고하며, README는 3.3의 참조 내보내기가 그 때문에 인형을 숨긴다고 설명합니다. PromptQuorum은 두 주장 모두 테스트하지 않았습니다.',
          '참고: 기여자는 CLA에 서명하며, CLA.md에 따르면 메인테이너는 기여물을 독점 조건을 포함한 다른 조건으로도 라이선스할 수 있습니다. CLA.md에 따르면 프로젝트가 유지되는 동안 공개 소스는 오픈소스 라이선스로 계속 제공되며, LICENSING.md에 따르면 공개 소스는 오픈소스 라이선스로 계속 제공됩니다.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'CozyClay와 대안 비교',
        itemHeadings: true,
        content: [
          '**CozyClay는 브라우저용 무료 오픈소스 프리비즈 도구이며, PromptQuorum은 대안과 직접 비교해 보지 않았습니다.** 아래 대안은 개발자 본인의 비교 페이지에서 가져온 것이므로 설명은 독립적인 테스트가 아니라 개발자의 시각입니다.',
        ],
        columns: ['도구', '출처에 기재된 내용'],
        rows: [
          { '도구': 'CozyClay', '출처에 기재된 내용': '무료(AGPL-3.0 조건), 브라우저, 영상 모델용 내보내기' },
          { '도구': 'Blender', '출처에 기재된 내용': '무료, GPL, 데스크톱, 클레이 패스를 수동 렌더링' },
          { '도구': 'Unreal Engine', '출처에 기재된 내용': '프리비즈는 무료, 소스 공개, 설치 용량 큼' },
          { '도구': 'Previs Pro', '출처에 기재된 내용': '유료, iPad·iPhone·Mac 앱' },
          { '도구': 'FrameForge', '출처에 기재된 내용': '유료, 데스크톱, 스토리보드·프리비즈 팀용' },
          { '도구': 'Cine Tracer', '출처에 기재된 내용': '유료, Steam 데스크톱, 실시간 조명' },
          { '도구': 'Higgsfield 3D Jutsu', '출처에 기재된 내용': '구독, 브라우저, Higgsfield 자체 생성기에 연결' },
          { '도구': 'Storyflow', '출처에 기재된 내용': '무료 등급과 유료 요금제, 브라우저, 2D 조감 배치' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'CozyClay는 무료입니까?',
            a: '예, Studio는 AGPL 조건에 따라 무료로 사용하고 직접 호스팅할 수 있습니다(라이선스 답변 참조). CozyClay Studio는 AGPL-3.0-or-later 무료 오픈소스이며 개발자 홈페이지도 무료 오픈소스로 소개하고, PromptQuorum은 개발자 페이지에서 Studio의 유료 요금제를 찾지 못했습니다. 샷을 넘기는 AI 영상 모델은 별개이며 생성마다 요금이 부과될 수 있고, 에이전트 패널에는 모델 제공자의 계정이나 키가 필요하며, CozyClay Desktop은 별도 제품입니다.',
          },
          {
            q: 'CozyClay가 영상을 직접 생성합니까?',
            a: '아니요. CozyClay는 첫 프레임, 그레이박스 참조 클립, 카메라 데이터, 프롬프트 같은 샷을 준비합니다. 최종 영상은 개발자 데모의 Seedance 2.5 같은 외부 AI 영상 모델이 렌더링합니다.',
          },
          {
            q: 'CozyClay는 어떻게 설치합니까?',
            a: '개발자 사이트에서 macOS용 CozyClay.dmg 또는 Windows용 CozyClay-Setup.exe를 내려받거나, Node.js 22.19 이상과 Chromium 브라우저에서 npx cozyclay를 실행하거나, 호스팅 웹 스튜디오 [cozyclay.org/app](https://cozyclay.org/app/)을 엽니다. Windows 설치 프로그램은 코드 서명이 없어 Windows가 경고를 표시합니다.',
          },
          {
            q: 'Claude나 Cursor가 CozyClay를 제어할 수 있습니까?',
            a: '개발자에 따르면 가능합니다. npx -y cozyclay mcp 명령으로 MCP 서버를 Claude Desktop, Claude Code, Cursor 또는 다른 MCP 클라이언트에 추가합니다. 스튜디오가 열려 있으면 도구 호출이 보이는 뷰포트를 제어하고, 열려 있지 않으면 일부 도구는 메모리에서 실행됩니다.',
          },
          {
            q: 'CozyClay는 어떤 데이터를 수집합니까?',
            a: '기본으로 PostHog를 통해 무작위 설치 식별자와 함께 개발자가 익명이라고 설명하는 구간화된 사용 통계를 수집하며, 프롬프트 텍스트, 파일 이름, 프로젝트 내용은 수집하지 않는다고 밝힙니다. 호스팅 웹 스튜디오는 화면에 보이는 내용의 세션 리플레이도 기록합니다(입력란과 에이전트 대화는 마스킹됩니다). npm 패키지의 통계는 cclay telemetry off 또는 DO_NOT_TRACK=1로 끌 수 있습니다.',
          },
          {
            q: 'CozyClay는 어떤 브라우저를 지원합니까?',
            a: '개발자에 따르면 Chromium 기반 브라우저만 지원하며, 개발자의 비교 페이지에는 Safari와 Firefox가 지원되지 않는다고 적혀 있습니다. npx 방식은 Node.js 22.19 이상도 필요합니다.',
          },
          {
            q: 'CozyClay에 GPU가 필요합니까?',
            a: '아니요. README에 따르면 GPU, Python, 모델 다운로드가 필요하지 않습니다. RAM이나 디스크 수치는 공개되어 있지 않으며, PromptQuorum은 리소스 사용량을 측정하지 않았습니다.',
          },
          {
            q: 'CozyClay는 무엇을 내보낼 수 있습니까?',
            a: 'README에 따르면 파일 › 내보내기는 AI 영상 참조(모자이크와 블러가 적용된 참조 영상과 각 샷의 동작이 담긴 프롬프트가 든 zip), 깊이 영상, mp4를 만듭니다. Alt를 누르면 키프레임 팩, 깊이·노멀 정지 이미지, 스토리보드 시트, OTIO 컷 리스트가 추가됩니다. Storyboard 프로젝트는 릴리스 3.3.0에서 삭제되었습니다.',
          },
          {
            q: '에이전트 패널은 어떤 모델 제공업체와 연동됩니까?',
            a: 'README에 따르면 ChatGPT로 로그인하거나 Anthropic, OpenAI, Gemini, MiniMax, OpenRouter, CLIProxyAPI의 본인 키를 사용합니다. 패널은 네트워크 접속이 필요하며, 요청은 연결한 제공업체의 약관에 따라 해당 제공업체로 전송됩니다.',
          },
          {
            q: 'CozyClay는 어떤 라이선스를 사용합니까?',
            a: 'LICENSING.md에 따르면 AGPL-3.0-or-later입니다. 네트워크로 제공되는 수정본은 소스 코드를 공개해야 하므로, 조직에서 AGPL 소프트웨어를 제한한다면 법무팀에 문의하십시오. 기여자는 메인테이너가 추가 라이선스 조건을 제공할 수 있게 하는 CLA에 서명합니다. 이 라이선스 요약은 법률 자문이 아닙니다.',
          },
          {
            q: 'PromptQuorum은 CozyClay를 직접 사용해 보았습니까?',
            a: '아니요. 이 리뷰는 개발자의 웹사이트, GitHub 저장소, 릴리스 페이지, 개인정보 페이지를 근거로 합니다. 모션 품질, 내보내기 품질, 영상 모델이 내보낸 샷을 얼마나 잘 따르는지는 확인되지 않았습니다.',
          },
          {
            q: 'CozyClay는 활발히 개발되고 있습니까?',
            a: '릴리스 3.3.10은 2026년 12월 14일에 나왔고 main의 마지막 커밋은 2026년 12월 22일입니다(2026년 12월 23일에 읽음). 저장소는 2026년 7월에 만들어졌으며, 개발자의 비교 페이지도 다듬어지지 않은 부분이 있을 수 있다고 안내합니다.',
          },
          {
            q: 'CozyClay Studio에서 카메라는 어떻게 움직입니까?',
            a: '개발자의 Studio 페이지에 따르면 오른쪽 버튼 드래그로 둘러보고, 오른쪽 버튼을 누른 채 W, A, S, D로 이동하고 Q 또는 E로 크레인을 내리거나 올리며, 가운데 버튼 드래그로 팬, Alt 드래그로 선택 대상 주위를 회전, 스크롤로 달리, F로 선택 대상에 맞춰 봅니다. W, E, R은 이동·회전·크기 도구를 전환하고 Ctrl 또는 Cmd+Z는 실행 취소입니다.',
          },
          {
            q: 'CozyClay Studio와 CozyClay Desktop은 무엇이 다릅니까?',
            a: 'Studio는 Chromium 브라우저에서 실행되는 무료 오픈소스 3D 프리비즈 에디터이며 이 리뷰의 대상입니다. README와 개발자 홈페이지에 따르면 Desktop은 캔버스, 에이전트, 기존 AI 영상 계정을 갖춘 별도의 Mac 앱이며, 200명의 크리에이터로 제한된 얼리 액세스이고 Windows는 예정되어 있습니다. PromptQuorum은 Desktop을 리뷰하지 않았습니다.',
          },
          {
            q: 'CozyClay의 GitHub 저장소는 어디이고, Cozy Clay는 같은 프로젝트입니까?',
            a: '저장소는 GitHub의 [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay)이며 AGPL-3.0이고 README에는 Doyun Ha가 적혀 있습니다. 개발자는 이름을 한 단어 CozyClay로 쓰지만, [MindStudio 글](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/)처럼 Cozy Clay로 쓰는 페이지도 같은 도구를 설명합니다. [github.com/NomaDamas/CozyClay](https://github.com/NomaDamas/CozyClay) 주소는 이 저장소로 리디렉션됩니다(2026년 12월 23일에 읽음).',
          },
          {
            q: 'CozyClay 3.0과 3.3에서 무엇이 바뀌었습니까?',
            a: '변경 로그에 따르면 릴리스 3.0.0(2026년 10월 19일)은 생성형 모션을 결정론적 컴파일러가 프레임 단위로 계산하는 모션 사양으로 바꾸고 이전의 모션 생성 백엔드를 삭제했습니다. 릴리스 3.3.0(2026년 11월 24일)은 AI 영상 참조 내보내기, 결정론적 엔진을 가진 모션 작성 모델, X Bot 메시를 대체하는 큐브 인형, 기본 툰 룩을 추가하고 Storyboard 프로젝트를 삭제했습니다. 최신 릴리스는 3.3.10(2026년 12월 14일)입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '**AI 영상 모델을 쓰면서 생성에 비용을 내기 전에 연출과 카메라를 확정하고 싶다면 CozyClay는 살펴볼 만합니다.**',
          '무료 도구치고 자료상 많은 것을 갖추고 있습니다. 3D 스테이지, 한 문장을 움직임으로 만드는 에이전트, 샷과 카메라 레일, AI 영상 참조 내보내기, 에이전트 패널, MCP 서버, macOS와 Windows 설치 프로그램입니다. 개발은 활발하여 2026년 12월 14일에 릴리스 3.3.10, 2026년 12월 22일에 커밋이 있었습니다.',
          '절충점도 분명합니다. 개발자에 따르면 프로젝트가 새롭고, Chromium 브라우저에서만 실행되며, 출력은 의도적으로 평면 클레이 스타일입니다. 최종 결과는 외부 영상 모델에도 의존합니다. 개발자가 익명이라고 설명하는 통계는 기본으로 켜져 있고, 호스팅 웹 스튜디오는 화면에 보이는 내용의 세션 리플레이도 기록하고(입력란과 에이전트 대화는 마스킹됩니다), PromptQuorum은 개발자 페이지에서 회사 이름, 주소, 국가를 찾지 못했습니다. PromptQuorum은 앱을 테스트하지 않았으므로, 작은 장면으로 먼저 시도하고 영상 모델에서 내보내기 결과를 확인한 뒤에 의존하시기 바랍니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[CozyClay 웹사이트](https://cozyclay.org) — Studio와 Desktop, 설치 방법, 얼리 액세스, 2026년 12월 23일에 읽음.',
          '[CozyClay Studio 페이지](https://cozyclay.org/studio/) — 뷰포트 조작과 Studio 기능, 2026년 12월 23일에 읽음.',
          '[CozyClay 개인정보 페이지](https://cozyclay.org/privacy/) — 통계, 세션 리플레이, 거부 방법, 수집하지 않는 항목, 호스팅 데모, 2026년 11월 18일 시행, 2026년 12월 23일에 읽음.',
          '[프리비즈 소프트웨어 비교](https://cozyclay.org/previs-software/) — 개발자의 프리비즈 도구 비교와 밝힌 한계, 2026년 12월 23일에 읽음.',
          '[CozyClay GitHub 저장소](https://github.com/HaD0Yun/CozyClay) — 저장소, 라이선스, 생성일, 마지막 커밋, 2026년 12월 23일에 읽음.',
          '[README](https://github.com/HaD0Yun/CozyClay#readme) — 빠른 시작, 기능, 내보내기, 에이전트 연동, MCP 설정, 2026년 12월 23일에 읽음.',
          '[CHANGELOG](https://github.com/HaD0Yun/CozyClay/blob/main/CHANGELOG.md) — 릴리스 3.0.0부터 3.3.10까지, 삭제된 기능과 알려진 한계, 2026년 12월 23일에 읽음.',
          '[LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/main/LICENSING.md) — AGPL-3.0-or-later와 이전 GPL-3.0-or-later 이력, 2026년 12월 23일에 읽음.',
          '[CLA](https://github.com/HaD0Yun/CozyClay/blob/main/CLA.md) — 기여자 라이선스 계약, 2026년 12월 23일에 읽음.',
          '[통계 및 개인정보 공개 문서](https://github.com/HaD0Yun/CozyClay/blob/main/docs/privacy.md) — 수집 이벤트 전체 목록, 2026년 12월 23일에 읽음.',
          '[MCP README](https://github.com/HaD0Yun/CozyClay/blob/main/mcp/README.md) — 에디터가 있을 때와 없을 때의 MCP 모드, 2026년 12월 23일에 읽음.',
          '[릴리스 v3.3.10](https://github.com/HaD0Yun/CozyClay/releases/tag/v3.3.10) — 최신 릴리스와 날짜, 2026년 12월 23일에 읽음.',
          '[Windows 설치 프로그램 릴리스](https://github.com/HaD0Yun/CozyClay/releases/tag/windows-installer) — CozyClay-Setup.exe와 코드 서명 없음 안내, 2026년 12월 23일에 읽음.',
          '[CozyClay.dmg macos-1.0.3](https://github.com/HaD0Yun/cozyclay-releases/releases/tag/macos-1.0.3) — CozyClay.dmg, 2026년 12월 23일에 읽음.',
          '[npm 패키지](https://www.npmjs.com/package/cozyclay) — 최신 게시 버전, 2026년 12월 23일에 읽음.',
          '[Stork: CozyClay 3.0](https://www.stork.ai/ko/cozyclay-3-0) — 제3자 제품 페이지, 2026년 12월 23일에 읽음. 독립적인 테스트로 보지 않음.',
          '[Stork 블로그: The Free AI Previz Tool That Fixes Shot Chaos](https://www.stork.ai/blog/ko/the-free-ai-previz-tool-that-fixes-shot-chaos) — 뻣뻣한 프록시 모션에 관한 제3자 글(2026년 10월, 3.3.0 이전), 2026년 12월 23일에 읽음.',
          '[MindStudio: CozyClay, 무료 3D 프리비즈 도구](https://www.mindstudio.ai/blog/cozy-clay-free-3d-previz-tool/) — 2026년 10월의 제3자 글, 2026년 12월 23일에 읽음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenMontage 리뷰](/ko/power-local-llm/openmontage-review) — 오픈소스 에이전트형 영상 제작: AI 코딩 어시스턴트가 조사, 대본 작성, 생성, 렌더링을 거쳐 완성된 영상을 만듭니다.',
          '[web-search-mcp 리뷰](/ko/power-local-llm/web-search-mcp-review) — 로컬에서 호스팅하는 MCP 서버로 로컬 LLM에 웹 검색 기능을 제공합니다.',
          '[LocalMCP 리뷰](/ko/power-local-llm/localmcp-review) — AI 클라이언트가 메일, 캘린더, 연락처, 미리 알림, 메모를 검색할 수 있도록 로컬 MCP 서버를 실행하는 Mac App Store 앱.',
          '[이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구의 카테고리 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
