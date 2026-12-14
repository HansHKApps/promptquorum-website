import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-en.webp',
    title: 'WeChat + Local LLM 2026: Official ClawBot Setup Guide',
    seoTitle: 'WeChat LLM: Connect a Local Model via ClawBot (2026)',
    intro: 'You can chat with a model that runs on your own computer from inside WeChat. Since 2026 there is a route built on Tencent\'s own ClawBot plugin, while WeChatFerry, the Windows hook many older guides use, has been archived. Your prompts are processed by your local model, but every message still travels through WeChat.',
    metaDescription: 'Connect WeChat to a local LLM through Tencent\'s ClawBot plugin with OpenClaw or CowAgent and Ollama. WeChatFerry was archived in July 2026. Setup, limits.',
    twitterDescription: 'WeChat + local LLM in 2026: ClawBot, OpenClaw or CowAgent, and Ollama. WeChatFerry is archived.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat local LLM',
    targetKeywords: [
      'wechat llm',
      'wechat local llm',
      'wechat ollama integration',
      'wcferry',
      'wechatferry',
      'wechat clawbot local model',
      'wechat bot local ai',
      'wechat local llm 2026',
      'wechatferry qwen3',
      'local llm wechat python',
    ],
    leadAnswerBlock: '**Connect WeChat to a local LLM with Tencent\'s ClawBot plugin: run OpenClaw or CowAgent on your computer, point it at Ollama, and scan a QR code in WeChat. It works in direct chats only. Do not start a new bot on WeChatFerry: its repository was archived on July 10, 2026 and is read-only.**',
    quickAnswerTop: {
      en: {
        question: 'How do I connect WeChat to a local LLM?',
        answer: 'Run Ollama with a local model, install OpenClaw with Tencent\'s Weixin channel plugin (or CowAgent), then log in by scanning a QR code with WeChat. The model runs on your computer; the messages pass through Tencent\'s servers.',
        bullets: [
          'Official route: Tencent\'s ClawBot plugin, direct chats only',
          'Model runtime: Ollama on your own computer',
          'WeChatFerry: archived, do not build new bots on it',
          'Privacy: inference is local, the chat transport is not',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'To use a local model inside WeChat, connect Ollama to Tencent\'s ClawBot plugin through OpenClaw or CowAgent.',
      },
      {
        type: 'plain-terms',
        text: 'Your computer runs the AI. WeChat only carries your messages to it and back.',
      },
    ],
    toc: [
      {
        label: 'TL;DR',
        anchor: 'tldr',
      },
      {
        label: 'WeChat LLM Routes Compared',
        anchor: 'integration-patterns',
      },
      {
        label: 'Set Up OpenClaw, Ollama and ClawBot',
        anchor: 'openclaw-setup',
      },
      {
        label: 'Alternative: CowAgent With a Local Model',
        anchor: 'cowagent',
      },
      {
        label: 'Ollama HTTP API: Key Endpoints',
        anchor: 'ollama-bridge',
      },
      {
        label: 'Which Local Model and Hardware to Use',
        anchor: 'model-choice',
      },
      {
        label: 'Limits, Account Risk and Security',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry and wcferry: Current Status',
        anchor: 'wechatferry',
      },
      {
        label: 'Privacy: What Stays Local',
        anchor: 'privacy',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerry is no longer maintained:** the repository was archived on July 10, 2026.',
          'Tencent\'s Weixin plugin for OpenClaw is open source (MIT) and logs in with a QR code.',
          'CowAgent (MIT) connects to the same WeChat channel and needs WeChat 8.0.69 or newer.',
          'Direct chats only: the official plugin declares no group-chat support.',
          'A local model keeps inference on your hardware; WeChat messages still pass through Tencent.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'WeChat LLM Routes Compared',
        content: [
          'Use OpenClaw if you want Tencent\'s own plugin, or CowAgent if you want a web console. WeChatFerry is listed only so that existing users know its status.',
        ],
        comparisonTable: {
          columns: [
            'Route',
            'What it is',
            'Chats',
            'Last upstream update',
          ],
          rows: [
            {
              Route: 'OpenClaw + Weixin plugin',
              'What it is': 'Tencent\'s own channel plugin',
              Chats: 'Direct only',
              'Last upstream update': 'November 20, 2026',
            },
            {
              Route: 'CowAgent',
              'What it is': 'Open-source agent with web console',
              Chats: 'Direct only',
              'Last upstream update': 'December 14, 2026',
            },
            {
              Route: 'WeChatFerry',
              'What it is': 'Unofficial Windows client hook',
              Chats: 'Direct and group',
              'Last upstream update': 'July 10, 2026 (archived)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerry has had no update since July 10, 2026 and its repository is archived. It is unmaintained: do not rely on it.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'Set Up OpenClaw, Ollama and ClawBot',
        numberedItems: [
          'Install Ollama and download a model: `ollama pull qwen3.5:9b` (about 6.6 GB).',
          'Install OpenClaw and select the local model: run `openclaw onboard`, choose Ollama, then Local only. Ollama\'s shortcut `ollama launch openclaw` does the same.',
          'Give the model a context window of at least 64,000 tokens, which Ollama recommends for agents.',
          'Install Tencent\'s plugin: `npx -y @tencent-weixin/openclaw-weixin-cli install` (Node.js 22.13 or newer, OpenClaw 2026.5.12 or newer recommended).',
          'Log in: `openclaw channels login --channel openclaw-weixin`, scan the QR code with WeChat and confirm.',
          'Restart the gateway with `openclaw gateway restart`, check `openclaw channels status`, then send a test message.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'Point OpenClaw at `http://127.0.0.1:11434` without `/v1`. Its documentation says the OpenAI-compatible path breaks tool calling.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: 'Alternative: CowAgent With a Local Model',
        content: [
          'CowAgent, formerly chatgpt-on-wechat, installs with one script on Linux, macOS or Windows and opens a web console at `http://localhost:9899`.',
          'Add a custom model provider with the API base `http://localhost:11434/v1`, then add WeChat under Integrations and scan the QR code.',
          'The login QR code expires after about 2 minutes and refreshes. Credentials are saved in `~/.weixin_cow_credentials.json`; delete that file to log in again.',
          'The bot can send messages on its own only within 24 hours of your last message.',
          '**WeChat Official Account:** if you run one, CowAgent also has Official Account and WeChat Customer Service channels. These use callbacks to your server instead of the ClawBot QR login.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'Ollama HTTP API: Key Endpoints',
        content: [
          'Ollama runs a local REST server at `http://localhost:11434`. The local API needs no authentication.',
          '**Generate (single turn):** `POST /api/generate` with `model`, `prompt` and `stream: false` returns `response` and `done`.',
          '**Chat (multi-turn):** `POST /api/chat` with `model` and a `messages` list of `role` and `content`; send the earlier messages to keep context.',
          '**List models:** `GET /api/tags` returns the installed models and their sizes.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Which Local Model and Hardware to Use',
        content: [
          '**Qwen3.5 9B** is a reasonable starting point for Chinese and English chat: about 6.6 GB to download, Apache 2.0 licence, tool support.',
          '**Smaller machines:** Qwen3.5 4B is about 3.3 to 4 GB. Expect weaker answers in multi-step tasks.',
          '**Memory:** a 64,000-token context needs memory on top of the model file. Plan for 16 GB or more (our estimate, not a measurement).',
          '**Always-on computer:** a Mac mini with M6 starts at $899 in the US with 16 GB. A Windows or Linux mini PC also works, because neither route needs the WeChat desktop client. Examples are the Minisforum UM890 Pro and the Beelink SER8.',
          '**Other options:** `qwen3:8b` (5.2 GB) and `qwen3:14b` (9.3 GB) are the previous Qwen generation; `deepseek-r1:8b` (5.2 GB, MIT) is DeepSeek-R1-0528-Qwen3-8B, a reasoning model.',
          '**Auto-start:** `openclaw gateway install` installs the gateway as a background service. Make sure Ollama also starts after a reboot.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits, Account Risk and Security',
        content: [
          '**No group chats:** the official plugin supports direct chats only.',
          '**Tencent sets the rules:** its ClawBot terms allow it to filter or block content, limit which AI services connect, and change or end the feature.',
          '**Availability:** the terms are those of Weixin. We have not confirmed that every international WeChat account gets the plugin.',
          '**Unofficial hooks:** WeChat\'s policy prohibits unauthorised third-party software that modifies or interferes with WeChat, so a hook can put your account at risk.',
          '**Agent access:** OpenClaw and CowAgent can use tools on your computer. Run them under a separate user account and turn off tools you do not need.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry and wcferry: Current Status',
        content: [
          'The WeChatFerry repository has been archived since July 10, 2026. Its last release is v39.5.2 of March 28, 2026, built for WeChat PC 3.9.12.51. The last `wcferry` package on PyPI, 39.6.0.0, is dated July 9, 2026.',
          'It hooks an old Windows client and does not support WeChat 4.x. It runs on Windows only and does not support WeChat for Mac.',
          'In July 2026 Tencent\'s lawyers asked GitHub to remove a WeChat database decryption tool. The [notice](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md) quotes WeChat\'s ban on unauthorised third-party software that modifies or interferes with WeChat. It does not name WeChatFerry.',
          '**If you still run a bot on it:** move to the ClawBot route. Group-chat automation has no replacement there.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy: What Stays Local',
        content: [
          '**Local:** the model, its inference and the agent\'s memory files stay on your computer, as long as you select a local model and switch off cloud tools such as web search.',
          '**Not local:** messages go through WeChat. Tencent\'s ClawBot terms say it does not store your inputs and outputs on its servers, but it collects IP address, operation logs and device information.',
          '**Other people\'s data:** if you process messages from others, data protection law such as China\'s PIPL or the EU GDPR can apply, especially for business use. This is not legal advice.',
          '**GDPR:** if prompts are processed only by your local model, no LLM provider acts as your processor for that step (Art. 28). Tencent\'s role and your other duties remain.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does the ClawBot route work on a Mac?',
            a: 'Yes. OpenClaw and CowAgent run on macOS, Windows and Linux, and you log in by scanning a QR code with WeChat on your phone.',
          },
          {
            q: 'Can the bot answer in WeChat groups?',
            a: 'Not through Tencent\'s official plugin, which declares direct chats only.',
          },
          {
            q: 'Is WeChatFerry still maintained?',
            a: 'No. The repository was archived on July 10, 2026 and is read-only.',
          },
          {
            q: 'Are my messages private with a local model?',
            a: 'Inference happens on your computer, but the messages travel through Tencent\'s WeChat service.',
          },
          {
            q: 'Will my account be banned?',
            a: 'Using the official plugin follows Tencent\'s own terms, which still allow it to block content or suspend the feature. Unofficial hooks carry a higher risk.',
          },
          {
            q: 'Which Ollama model is good for Chinese chat?',
            a: 'Start with Qwen3.5 9B and compare it with other models on your own messages.',
          },
          {
            q: 'Can I run this on a laptop?',
            a: 'Yes, with about 16 GB of memory for a model of this size (our estimate). The laptop has to stay on and awake for the bot to answer.',
          },
          {
            q: 'How do multi-turn conversations work?',
            a: 'OpenClaw and CowAgent keep the conversation for you. If you call Ollama yourself, send the earlier messages to `/api/chat`.',
          },
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Tencent: openclaw-weixin plugin (MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[Weixin ClawBot terms, in Chinese (copy in a third-party repository)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent: WeChat channel](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent: custom and local models](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw: Ollama provider](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama: context length](https://docs.ollama.com/context-length)',
          '[Ollama: Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[WeChatFerry repository](https://github.com/lich0821/WeChatFerry)',
          '[wcferry on PyPI](https://pypi.org/project/wcferry/)',
          '[Apple: Mac mini store](https://www.apple.com/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[OpenClaw Review](/power-local-llm/openclaw-review) — the agent behind the official route',
          '[Best Mini PC for Local LLM](/prompt-bites/best-mini-pc-for-local-llm) — hardware for an always-on computer',
          '[Local AI Agents with MCP](/power-local-llm/local-ai-agents-with-mcp) — add tools to your agent',
          '[Local AI Behind a Firewall](/power-local-llm/local-ai-behind-firewall-offline-2026) — network isolation and logging',
          '[Replace Zapier with Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents) — automation workflows',
          '[Best Qwen Model for Coding](/prompt-bites/best-qwen-model-for-coding) — choosing a Qwen coding model',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-de.webp',
    title: 'WeChat + lokales LLM 2026: Anleitung mit ClawBot',
    seoTitle: 'WeChat mit lokalem LLM verbinden: ClawBot (2026)',
    intro: 'Sie können direkt in WeChat mit einem Modell chatten, das auf Ihrem eigenen Rechner läuft. Seit 2026 gibt es dafür einen Weg über Tencents eigenes ClawBot-Plugin. WeChatFerry, der Windows-Hook vieler älterer Anleitungen, ist dagegen archiviert. Ihr lokales Modell verarbeitet die Eingaben, doch jede Nachricht läuft weiterhin über WeChat.',
    metaDescription: 'WeChat mit einem lokalen LLM verbinden: über Tencents ClawBot-Plugin mit OpenClaw oder CowAgent und Ollama. WeChatFerry ist seit Juli 2026 archiviert.',
    twitterDescription: 'WeChat + lokales LLM 2026: ClawBot, OpenClaw oder CowAgent und Ollama. WeChatFerry ist archiviert.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat lokales LLM',
    targetKeywords: [
      'wechat lokales llm',
      'wechat ollama integration',
      'wechat bot lokale ki',
      'wechat clawbot',
      'wechatferry',
      'wechat lokales llm 2026',
      'wechat bot lokal ki',
    ],
    leadAnswerBlock: '**WeChat verbinden Sie über Tencents ClawBot-Plugin mit einem lokalen LLM: OpenClaw oder CowAgent auf dem eigenen Rechner starten, mit Ollama verbinden und einen QR-Code in WeChat scannen. Das funktioniert nur in Einzelchats. Bauen Sie keinen neuen Bot auf WeChatFerry auf: Das Repository wurde am 10. Juli 2026 archiviert.**',
    quickAnswerTop: {
      de: {
        question: 'Wie verbinde ich WeChat mit einem lokalen LLM?',
        answer: 'Ollama mit einem lokalen Modell starten, OpenClaw mit Tencents Weixin-Plugin (oder CowAgent) installieren und sich per QR-Code mit WeChat anmelden. Das Modell läuft auf Ihrem Rechner, die Nachrichten laufen über Tencents Server.',
        bullets: [
          'Offizieller Weg: Tencents ClawBot-Plugin, nur Einzelchats',
          'Modell-Laufzeit: Ollama auf dem eigenen Rechner',
          'WeChatFerry: archiviert, keine neuen Bots darauf aufbauen',
          'Datenschutz: Inferenz lokal, Nachrichtentransport nicht',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Für ein lokales Modell in WeChat verbinden Sie Ollama über OpenClaw oder CowAgent mit Tencents ClawBot-Plugin.',
      },
      {
        type: 'plain-terms',
        text: 'Ihr Rechner führt die KI aus. WeChat transportiert nur die Nachrichten hin und zurück.',
      },
    ],
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'tldr',
      },
      {
        label: 'Wege für WeChat und LLM im Vergleich',
        anchor: 'integration-patterns',
      },
      {
        label: 'OpenClaw, Ollama und ClawBot einrichten',
        anchor: 'openclaw-setup',
      },
      {
        label: 'Alternative: CowAgent mit lokalem Modell',
        anchor: 'cowagent',
      },
      {
        label: 'Ollama HTTP-API: wichtige Endpunkte',
        anchor: 'ollama-bridge',
      },
      {
        label: 'Welches lokale Modell und welche Hardware',
        anchor: 'model-choice',
      },
      {
        label: 'Grenzen, Kontorisiko und Sicherheit',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry und wcferry: aktueller Stand',
        anchor: 'wechatferry',
      },
      {
        label: 'Datenschutz: Was lokal bleibt',
        anchor: 'privacy',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerry wird nicht mehr gepflegt:** Das Repository ist seit dem 10. Juli 2026 archiviert.',
          'Tencents Weixin-Plugin für OpenClaw ist Open Source (MIT) und meldet sich per QR-Code an.',
          'CowAgent (MIT) nutzt denselben WeChat-Kanal und braucht WeChat 8.0.69 oder neuer.',
          'Nur Einzelchats: Das offizielle Plugin gibt keine Gruppenchat-Unterstützung an.',
          'Ein lokales Modell hält die Inferenz auf Ihrer Hardware; WeChat-Nachrichten laufen weiter über Tencent.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'Wege für WeChat und LLM im Vergleich',
        content: [
          'Nehmen Sie OpenClaw für Tencents eigenes Plugin oder CowAgent, wenn Sie eine Weboberfläche wollen. WeChatFerry steht nur für bestehende Nutzer in der Tabelle.',
        ],
        comparisonTable: {
          columns: [
            'Weg',
            'Was es ist',
            'Chats',
            'Letztes Update',
          ],
          rows: [
            {
              Weg: 'OpenClaw + Weixin-Plugin',
              'Was es ist': 'Tencents eigenes Kanal-Plugin',
              Chats: 'Nur Einzelchats',
              'Letztes Update': '20. November 2026',
            },
            {
              Weg: 'CowAgent',
              'Was es ist': 'Open-Source-Agent mit Web-Konsole',
              Chats: 'Nur Einzelchats',
              'Letztes Update': '14. Dezember 2026',
            },
            {
              Weg: 'WeChatFerry',
              'Was es ist': 'Inoffizieller Windows-Hook',
              Chats: 'Einzel und Gruppe',
              'Letztes Update': '10. Juli 2026 (archiviert)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerry hat seit dem 10. Juli 2026 kein Update erhalten, das Repository ist archiviert. Das Projekt wird nicht gepflegt: Verlassen Sie sich nicht darauf.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'OpenClaw, Ollama und ClawBot einrichten',
        numberedItems: [
          'Ollama installieren und ein Modell laden: `ollama pull qwen3.5:9b` (etwa 6,6 GB).',
          'OpenClaw installieren und das lokale Modell wählen: `openclaw onboard` ausführen, Ollama und dann „Local only“ wählen. Ollamas Kurzbefehl `ollama launch openclaw` leistet dasselbe.',
          'Dem Modell ein Kontextfenster von mindestens 64.000 Token geben, wie Ollama es für Agenten empfiehlt.',
          'Tencents Plugin installieren: `npx -y @tencent-weixin/openclaw-weixin-cli install` (Node.js ab 22.13, OpenClaw ab 2026.5.12 empfohlen).',
          'Anmelden: `openclaw channels login --channel openclaw-weixin`, QR-Code mit WeChat scannen und bestätigen.',
          'Gateway mit `openclaw gateway restart` neu starten, `openclaw channels status` prüfen und eine Testnachricht senden.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'Verbinden Sie OpenClaw mit `http://127.0.0.1:11434` ohne `/v1`. Laut Dokumentation funktioniert der OpenAI-kompatible Pfad nicht mit Tool-Aufrufen.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: 'Alternative: CowAgent mit lokalem Modell',
        content: [
          'CowAgent, früher chatgpt-on-wechat, wird unter Linux, macOS oder Windows per Skript installiert und öffnet eine Web-Konsole unter `http://localhost:9899`.',
          'Legen Sie einen eigenen Modellanbieter mit der API-Basis `http://localhost:11434/v1` an, fügen Sie WeChat unter „Integrations“ hinzu und scannen Sie den QR-Code.',
          'Der Anmelde-QR-Code läuft nach etwa 2 Minuten ab und wird erneuert. Die Zugangsdaten liegen in `~/.weixin_cow_credentials.json`; löschen Sie die Datei, um sich neu anzumelden.',
          'Von sich aus kann der Bot nur innerhalb von 24 Stunden nach Ihrer letzten Nachricht schreiben.',
          '**WeChat Official Account:** Wenn Sie einen betreiben: CowAgent hat auch Kanäle für Official Account und WeChat-Kundenservice. Diese nutzen Callbacks an Ihren Server statt der ClawBot-Anmeldung per QR-Code.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'Ollama HTTP-API: wichtige Endpunkte',
        content: [
          'Ollama betreibt einen lokalen REST-Server unter `http://localhost:11434`. Die lokale API braucht keine Authentifizierung.',
          '**Generieren (ein Zug):** `POST /api/generate` mit `model`, `prompt` und `stream: false` liefert `response` und `done`.',
          '**Chat (mehrere Züge):** `POST /api/chat` mit `model` und einer Liste `messages` aus `role` und `content`; die früheren Nachrichten mitsenden, um den Kontext zu halten.',
          '**Modelle auflisten:** `GET /api/tags` gibt die installierten Modelle mit ihrer Größe zurück.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Welches lokale Modell und welche Hardware',
        content: [
          '**Qwen3.5 9B** ist ein sinnvoller Start für chinesische und englische Chats: etwa 6,6 GB Download, Apache-2.0-Lizenz, Tool-Unterstützung.',
          '**Kleinere Rechner:** Qwen3.5 4B belegt etwa 3,3 bis 4 GB. Bei mehrstufigen Aufgaben sind schwächere Antworten zu erwarten.',
          '**Arbeitsspeicher:** Ein Kontext von 64.000 Token braucht zusätzlichen Speicher. Planen Sie mindestens 16 GB ein (unsere Schätzung, keine Messung).',
          '**Dauerbetrieb:** Ein Mac mini mit M6 kostet in Deutschland ab 1.049 € mit 16 GB. Ein Windows- oder Linux-Mini-PC geht auch, denn keiner der Wege braucht den WeChat-Desktop-Client. Beispiele sind der Minisforum UM890 Pro und der Beelink SER8.',
          '**Weitere Optionen:** `qwen3:8b` (5,2 GB) und `qwen3:14b` (9,3 GB) sind die vorherige Qwen-Generation; `deepseek-r1:8b` (5,2 GB, MIT) ist DeepSeek-R1-0528-Qwen3-8B, ein Reasoning-Modell.',
          '**Auto-Start:** `openclaw gateway install` richtet das Gateway als Hintergrunddienst ein. Achten Sie darauf, dass auch Ollama nach einem Neustart startet.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen, Kontorisiko und Sicherheit',
        content: [
          '**Keine Gruppenchats:** Das offizielle Plugin unterstützt nur Einzelchats.',
          '**Tencent bestimmt die Regeln:** Die ClawBot-Bedingungen erlauben, Inhalte zu filtern oder zu blockieren, verbundene KI-Dienste zu beschränken und die Funktion zu ändern oder einzustellen.',
          '**Verfügbarkeit:** Die Bedingungen sind die von Weixin. Wir haben nicht geprüft, ob jedes internationale WeChat-Konto das Plugin erhält.',
          '**Inoffizielle Hooks:** Die WeChat-Richtlinie verbietet nicht autorisierte Drittsoftware, die WeChat verändert oder stört; ein Hook kann also Ihr Konto gefährden.',
          '**Zugriff des Agenten:** OpenClaw und CowAgent können Werkzeuge auf Ihrem Rechner nutzen. Betreiben Sie sie unter einem eigenen Benutzerkonto und schalten Sie unnötige Tools ab.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry und wcferry: aktueller Stand',
        content: [
          'Das Repository von WeChatFerry ist seit dem 10. Juli 2026 archiviert. Die letzte Version ist v39.5.2 vom 28. März 2026 für WeChat PC 3.9.12.51. Das letzte `wcferry`-Paket auf PyPI, 39.6.0.0, stammt vom 9. Juli 2026.',
          'Es hängt sich in einen alten Windows-Client ein und unterstützt WeChat 4.x nicht. Es läuft nur unter Windows und unterstützt WeChat für Mac nicht.',
          'Im Juli 2026 verlangten Tencents Anwälte von GitHub, ein Entschlüsselungstool für WeChat-Datenbanken zu entfernen. Das [Schreiben](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md) zitiert das WeChat-Verbot nicht autorisierter Drittsoftware, die WeChat verändert oder stört. WeChatFerry nennt es nicht.',
          '**Falls Ihr Bot noch darauf läuft:** Wechseln Sie zum ClawBot-Weg. Für Gruppenautomatisierung gibt es dort keinen Ersatz.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz: Was lokal bleibt',
        content: [
          '**Lokal:** Modell, Inferenz und Speicherdateien des Agenten bleiben auf Ihrem Rechner, sofern Sie ein lokales Modell wählen und Cloud-Werkzeuge wie die Websuche abschalten.',
          '**Nicht lokal:** Nachrichten laufen über WeChat. Laut den ClawBot-Bedingungen speichert Tencent Eingaben und Ausgaben nicht auf seinen Servern, erhebt aber IP-Adresse, Aktionsprotokolle und Geräteinformationen.',
          '**Daten anderer Personen:** Wenn Sie Nachrichten Dritter verarbeiten, kann Datenschutzrecht wie die DSGVO oder Chinas PIPL gelten, besonders bei geschäftlicher Nutzung. Dies ist keine Rechtsberatung.',
          '**DSGVO:** Verarbeitet nur Ihr lokales Modell die Eingaben, ist für diesen Schritt kein LLM-Anbieter Ihr Auftragsverarbeiter (Art. 28). Die Rolle von Tencent und Ihre übrigen Pflichten bleiben.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert der ClawBot-Weg auf dem Mac?',
            a: 'Ja. OpenClaw und CowAgent laufen unter macOS, Windows und Linux; die Anmeldung erfolgt per QR-Code mit WeChat auf dem Smartphone.',
          },
          {
            q: 'Kann der Bot in WeChat-Gruppen antworten?',
            a: 'Nicht über Tencents offizielles Plugin, das nur Einzelchats angibt.',
          },
          {
            q: 'Wird WeChatFerry noch gepflegt?',
            a: 'Nein. Das Repository wurde am 10. Juli 2026 archiviert und ist schreibgeschützt.',
          },
          {
            q: 'Sind meine Nachrichten mit einem lokalen Modell privat?',
            a: 'Die Inferenz läuft auf Ihrem Rechner, die Nachrichten aber über Tencents WeChat-Dienst.',
          },
          {
            q: 'Wird mein Konto gesperrt?',
            a: 'Das offizielle Plugin folgt Tencents eigenen Bedingungen, die dennoch das Blockieren von Inhalten oder das Aussetzen der Funktion erlauben. Inoffizielle Hooks sind riskanter.',
          },
          {
            q: 'Welches Ollama-Modell eignet sich für chinesische Chats?',
            a: 'Beginnen Sie mit Qwen3.5 9B und vergleichen Sie es mit anderen Modellen an Ihren eigenen Nachrichten.',
          },
          {
            q: 'Kann ich das auf einem Laptop betreiben?',
            a: 'Ja, mit etwa 16 GB Arbeitsspeicher für ein Modell dieser Größe (unsere Schätzung). Der Laptop muss eingeschaltet und wach bleiben, damit der Bot antwortet.',
          },
          {
            q: 'Wie funktionieren mehrstufige Unterhaltungen?',
            a: 'OpenClaw und CowAgent führen den Verlauf für Sie. Wenn Sie Ollama selbst ansprechen, senden Sie die früheren Nachrichten an `/api/chat`.',
          },
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[Tencent: openclaw-weixin-Plugin (MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[Weixin-ClawBot-Bedingungen, Chinesisch (Kopie in einem Drittrepository)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent: WeChat-Kanal](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent: eigene und lokale Modelle](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw: Ollama-Anbieter](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama: Kontextlänge](https://docs.ollama.com/context-length)',
          '[Ollama: Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[WeChatFerry-Repository](https://github.com/lich0821/WeChatFerry)',
          '[wcferry auf PyPI](https://pypi.org/project/wcferry/)',
          '[Apple: Mac mini kaufen](https://www.apple.com/de/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: 'Weiterführende Lektüre',
        items: [
          '[OpenClaw im Test](/de/power-local-llm/openclaw-review) — der Agent hinter dem offiziellen Weg',
          '[Bester Mini-PC für lokale LLMs](/de/prompt-bites/best-mini-pc-for-local-llm) — Hardware für den Dauerbetrieb',
          '[Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp) — dem Agenten Werkzeuge geben',
          '[Lokale KI hinter der Firewall](/de/power-local-llm/local-ai-behind-firewall-offline-2026) — Netzwerkisolation und Protokolle',
          '[Zapier durch lokale KI-Agenten ersetzen](/de/power-local-llm/replace-zapier-with-local-ai-agents) — Automatisierungs-Workflows',
          '[Bestes Qwen-Modell fürs Coding](/de/prompt-bites/best-qwen-model-for-coding) — ein Qwen-Coding-Modell wählen',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-fr.webp',
    title: 'WeChat + LLM local 2026 : guide ClawBot officiel',
    seoTitle: 'WeChat et LLM local : connexion via ClawBot (2026)',
    intro: 'Vous pouvez discuter depuis WeChat avec un modèle qui tourne sur votre propre ordinateur. Depuis 2026, une voie passe par le plugin ClawBot de Tencent, tandis que WeChatFerry, le hook Windows de nombreux anciens guides, est archivé. Votre modèle local traite les requêtes, mais chaque message transite toujours par WeChat.',
    metaDescription: 'Reliez WeChat à un LLM local via le plugin ClawBot de Tencent, avec OpenClaw ou CowAgent et Ollama. WeChatFerry est archivé depuis juillet 2026. Limites.',
    twitterDescription: 'WeChat + LLM local en 2026 : ClawBot, OpenClaw ou CowAgent, et Ollama. WeChatFerry est archivé.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat LLM local',
    targetKeywords: [
      'wechat llm local',
      'wechat ollama',
      'bot wechat ia locale',
      'wechat clawbot',
      'wechatferry',
      'wechat llm local 2026',
      'wechat ollama integration',
      'bot wechat ia local',
    ],
    leadAnswerBlock: '**Reliez WeChat à un LLM local avec le plugin ClawBot de Tencent : lancez OpenClaw ou CowAgent sur votre ordinateur, pointez-le vers Ollama et scannez un QR code dans WeChat. Cela ne marche que dans les conversations privées. Ne créez pas de nouveau bot avec WeChatFerry : son dépôt a été archivé le 10 juillet 2026.**',
    quickAnswerTop: {
      fr: {
        question: 'Comment connecter WeChat à un LLM local ?',
        answer: 'Lancez Ollama avec un modèle local, installez OpenClaw avec le plugin Weixin de Tencent (ou CowAgent), puis connectez-vous en scannant un QR code avec WeChat. Le modèle tourne chez vous ; les messages passent par les serveurs de Tencent.',
        bullets: [
          'Voie officielle : plugin ClawBot de Tencent, conversations privées',
          'Exécution du modèle : Ollama sur votre ordinateur',
          'WeChatFerry : archivé, à éviter pour un nouveau bot',
          'Confidentialité : inférence locale, transport des messages non',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Pour utiliser un modèle local dans WeChat, reliez Ollama au plugin ClawBot de Tencent via OpenClaw ou CowAgent.',
      },
      {
        type: 'plain-terms',
        text: 'Votre ordinateur fait tourner l\'IA. WeChat ne fait que transporter les messages.',
      },
    ],
    toc: [
      {
        label: 'Points clés',
        anchor: 'tldr',
      },
      {
        label: 'Comparaison des voies WeChat et LLM',
        anchor: 'integration-patterns',
      },
      {
        label: 'Installer OpenClaw, Ollama et ClawBot',
        anchor: 'openclaw-setup',
      },
      {
        label: 'Autre option : CowAgent avec un modèle local',
        anchor: 'cowagent',
      },
      {
        label: 'API HTTP d\'Ollama : points d\'accès clés',
        anchor: 'ollama-bridge',
      },
      {
        label: 'Quel modèle local et quel matériel',
        anchor: 'model-choice',
      },
      {
        label: 'Limites, risque pour le compte et sécurité',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry et wcferry : état actuel',
        anchor: 'wechatferry',
      },
      {
        label: 'Confidentialité : ce qui reste local',
        anchor: 'privacy',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerry n\'est plus maintenu :** le dépôt est archivé depuis le 10 juillet 2026.',
          'Le plugin Weixin de Tencent pour OpenClaw est open source (MIT) et se connecte par QR code.',
          'CowAgent (MIT) utilise le même canal WeChat et demande WeChat 8.0.69 ou plus récent.',
          'Conversations privées uniquement : le plugin officiel n\'annonce pas les groupes.',
          'Un modèle local garde l\'inférence sur votre matériel ; les messages WeChat passent toujours par Tencent.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'Comparaison des voies WeChat et LLM',
        content: [
          'Prenez OpenClaw pour le plugin de Tencent, ou CowAgent si vous voulez une console web. WeChatFerry figure ici pour les utilisateurs actuels.',
        ],
        comparisonTable: {
          columns: [
            'Voie',
            'Description',
            'Discussions',
            'Dernière mise à jour',
          ],
          rows: [
            {
              Voie: 'OpenClaw + plugin Weixin',
              Description: 'Plugin de canal de Tencent',
              Discussions: 'Privées seulement',
              'Dernière mise à jour': '20 novembre 2026',
            },
            {
              Voie: 'CowAgent',
              Description: 'Agent open source avec console web',
              Discussions: 'Privées seulement',
              'Dernière mise à jour': '14 décembre 2026',
            },
            {
              Voie: 'WeChatFerry',
              Description: 'Hook Windows non officiel',
              Discussions: 'Privées et groupes',
              'Dernière mise à jour': '10 juillet 2026 (archivé)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerry n\'a reçu aucune mise à jour depuis le 10 juillet 2026 et son dépôt est archivé. Le projet n\'est pas maintenu : ne vous y fiez pas.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'Installer OpenClaw, Ollama et ClawBot',
        numberedItems: [
          'Installez Ollama et téléchargez un modèle : `ollama pull qwen3.5:9b` (environ 6,6 Go).',
          'Installez OpenClaw et choisissez le modèle local : lancez `openclaw onboard`, sélectionnez Ollama puis « Local only ». La commande `ollama launch openclaw` fait de même.',
          'Donnez au modèle un contexte d\'au moins 64 000 tokens, comme Ollama le recommande pour les agents.',
          'Installez le plugin de Tencent : `npx -y @tencent-weixin/openclaw-weixin-cli install` (Node.js 22.13 ou plus, OpenClaw 2026.5.12 ou plus conseillé).',
          'Connectez-vous : `openclaw channels login --channel openclaw-weixin`, scannez le QR code avec WeChat et confirmez.',
          'Redémarrez la passerelle avec `openclaw gateway restart`, vérifiez `openclaw channels status`, puis envoyez un message d\'essai.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'Pointez OpenClaw vers `http://127.0.0.1:11434` sans `/v1`. Selon sa documentation, le chemin compatible OpenAI casse les appels d\'outils.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: 'Autre option : CowAgent avec un modèle local',
        content: [
          'CowAgent, ex chatgpt-on-wechat, s\'installe par script sous Linux, macOS ou Windows et ouvre une console web sur `http://localhost:9899`.',
          'Ajoutez un fournisseur personnalisé avec l\'API `http://localhost:11434/v1`, puis WeChat dans « Integrations », et scannez le QR code.',
          'Le QR code expire après environ 2 minutes et se renouvelle. Les identifiants sont dans `~/.weixin_cow_credentials.json` ; supprimez ce fichier pour vous reconnecter.',
          'Le bot ne peut écrire de lui-même que dans les 24 heures suivant votre dernier message.',
          '**Compte officiel WeChat :** si vous en gérez un, CowAgent propose aussi les canaux Official Account et service client WeChat. Ils utilisent des rappels vers votre serveur au lieu du QR code ClawBot.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'API HTTP d\'Ollama : points d\'accès clés',
        content: [
          'Ollama expose un serveur REST local sur `http://localhost:11434`. L\'API locale ne demande aucune authentification.',
          '**Génération (un tour) :** `POST /api/generate` avec `model`, `prompt` et `stream: false` renvoie `response` et `done`.',
          '**Chat (plusieurs tours) :** `POST /api/chat` avec `model` et une liste `messages` de `role` et `content` ; renvoyez les messages précédents pour garder le contexte.',
          '**Lister les modèles :** `GET /api/tags` renvoie les modèles installés et leur taille.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Quel modèle local et quel matériel',
        content: [
          '**Qwen3.5 9B** est un bon point de départ en chinois et en anglais : environ 6,6 Go, licence Apache 2.0, prise en charge des outils.',
          '**Machines modestes :** Qwen3.5 4B pèse environ 3,3 à 4 Go. Attendez-vous à des réponses plus faibles sur les tâches en plusieurs étapes.',
          '**Mémoire :** un contexte de 64 000 tokens consomme de la mémoire en plus du fichier. Prévoyez 16 Go ou plus (notre estimation, pas une mesure).',
          '**Machine toujours allumée :** un Mac mini M6 commence à 1 049 € en France avec 16 Go. Un mini PC Windows ou Linux convient aussi, car aucune voie n\'exige le client WeChat de bureau. Par exemple le Minisforum UM890 Pro ou le Beelink SER8.',
          '**Autres choix :** `qwen3:8b` (5,2 Go) et `qwen3:14b` (9,3 Go) sont la génération Qwen précédente ; `deepseek-r1:8b` (5,2 Go, MIT) est DeepSeek-R1-0528-Qwen3-8B, un modèle de raisonnement.',
          '**Démarrage automatique :** `openclaw gateway install` installe la passerelle comme service d\'arrière-plan. Vérifiez qu\'Ollama redémarre aussi.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites, risque pour le compte et sécurité',
        content: [
          '**Pas de groupes :** le plugin officiel ne gère que les conversations privées.',
          '**Tencent fixe les règles :** les conditions ClawBot lui permettent de filtrer ou bloquer des contenus, de limiter les services d\'IA connectés et de modifier ou arrêter la fonction.',
          '**Disponibilité :** ce sont les conditions de Weixin. Nous n\'avons pas vérifié que chaque compte WeChat international reçoit le plugin.',
          '**Hooks non officiels :** la politique de WeChat interdit les logiciels tiers non autorisés qui modifient ou perturbent WeChat ; un hook peut exposer votre compte.',
          '**Accès de l\'agent :** OpenClaw et CowAgent peuvent utiliser des outils sur votre ordinateur. Utilisez un compte utilisateur séparé et désactivez les outils inutiles.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry et wcferry : état actuel',
        content: [
          'Le dépôt WeChatFerry est archivé depuis le 10 juillet 2026. La dernière version est la v39.5.2 du 28 mars 2026, pour WeChat PC 3.9.12.51. Le dernier paquet `wcferry` sur PyPI, 39.6.0.0, date du 9 juillet 2026.',
          'Il s\'accroche à un ancien client Windows et ne gère pas WeChat 4.x. Il fonctionne uniquement sous Windows et ne gère pas WeChat pour Mac.',
          'En juillet 2026, les avocats de Tencent ont demandé à GitHub de retirer un outil de déchiffrement des bases WeChat. La [notification](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md) cite l\'interdiction des logiciels tiers non autorisés qui modifient ou perturbent WeChat. Elle ne nomme pas WeChatFerry.',
          '**Si votre bot l\'utilise encore :** passez à la voie ClawBot. L\'automatisation de groupes n\'y a pas d\'équivalent.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité : ce qui reste local',
        content: [
          '**Local :** le modèle, l\'inférence et les fichiers mémoire de l\'agent restent sur votre ordinateur, si vous choisissez un modèle local et coupez les outils cloud comme la recherche web.',
          '**Pas local :** les messages passent par WeChat. Selon les conditions ClawBot, Tencent ne conserve pas vos entrées et sorties sur ses serveurs, mais collecte adresse IP, journaux d\'actions et informations sur l\'appareil.',
          '**Données d\'autrui :** si vous traitez des messages d\'autres personnes, le RGPD ou la loi chinoise PIPL peuvent s\'appliquer, surtout en contexte professionnel. Ceci n\'est pas un avis juridique.',
          '**RGPD :** si seul votre modèle local traite les requêtes, aucun fournisseur de LLM n\'est votre sous-traitant pour cette étape (art. 28). Le rôle de Tencent et vos autres obligations demeurent.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'La voie ClawBot marche-t-elle sur Mac ?',
            a: 'Oui. OpenClaw et CowAgent fonctionnent sous macOS, Windows et Linux, avec connexion par QR code via WeChat sur le téléphone.',
          },
          {
            q: 'Le bot peut-il répondre dans les groupes WeChat ?',
            a: 'Pas avec le plugin officiel de Tencent, qui n\'annonce que les conversations privées.',
          },
          {
            q: 'WeChatFerry est-il encore maintenu ?',
            a: 'Non. Le dépôt a été archivé le 10 juillet 2026 et est en lecture seule.',
          },
          {
            q: 'Mes messages sont-ils privés avec un modèle local ?',
            a: 'L\'inférence a lieu sur votre ordinateur, mais les messages passent par le service WeChat de Tencent.',
          },
          {
            q: 'Mon compte sera-t-il bloqué ?',
            a: 'Le plugin officiel suit les conditions de Tencent, qui permettent tout de même de bloquer des contenus ou de suspendre la fonction. Les hooks non officiels sont plus risqués.',
          },
          {
            q: 'Quel modèle Ollama pour discuter en chinois ?',
            a: 'Commencez par Qwen3.5 9B et comparez-le à d\'autres sur vos propres messages.',
          },
          {
            q: 'Puis-je le faire tourner sur un portable ?',
            a: 'Oui, avec environ 16 Go de mémoire pour un modèle de cette taille (notre estimation). Le portable doit rester allumé et éveillé pour que le bot réponde.',
          },
          {
            q: 'Comment fonctionnent les conversations à plusieurs tours ?',
            a: 'OpenClaw et CowAgent conservent l\'historique. Si vous appelez Ollama vous-même, envoyez les messages précédents à `/api/chat`.',
          },
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Tencent : plugin openclaw-weixin (MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[Conditions Weixin ClawBot, en chinois (copie dans un dépôt tiers)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent : canal WeChat](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent : modèles personnalisés et locaux](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw : fournisseur Ollama](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama : longueur de contexte](https://docs.ollama.com/context-length)',
          '[Ollama : Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Dépôt WeChatFerry](https://github.com/lich0821/WeChatFerry)',
          '[wcferry sur PyPI](https://pypi.org/project/wcferry/)',
          '[Apple : acheter un Mac mini](https://www.apple.com/fr/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: 'Pour aller plus loin',
        items: [
          '[Test d\'OpenClaw](/fr/power-local-llm/openclaw-review) — l\'agent de la voie officielle',
          '[Meilleur mini PC pour LLM local](/fr/prompt-bites/best-mini-pc-for-local-llm) — matériel toujours allumé',
          '[Agents IA locaux avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp) — ajouter des outils',
          '[IA locale derrière un pare-feu](/fr/power-local-llm/local-ai-behind-firewall-offline-2026) — isolation réseau et journaux',
          '[Remplacer Zapier par des agents IA locaux](/fr/power-local-llm/replace-zapier-with-local-ai-agents) — workflows d\'automatisation',
          '[Meilleur modèle Qwen pour coder](/fr/prompt-bites/best-qwen-model-for-coding) — choisir un modèle Qwen pour le code',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-ja.webp',
    title: 'WeChatとローカルLLM接続ガイド2026年版',
    seoTitle: 'WeChat LLM接続：ClawBot（2026）',
    intro: '自分のパソコンで動くモデルと、WeChatの中から会話できます。2026年からはTencent自身のClawBotプラグインを使う方法があり、一方で多くの古い解説が使うWindows向けフックのWeChatFerryはアーカイブされました。処理するのはローカルモデルですが、メッセージはすべてWeChatを経由します。',
    metaDescription: 'Tencent公式のClawBotプラグインとOpenClawまたはCowAgent、OllamaでWeChatをローカルLLMに接続する方法。WeChatFerryは2026年7月にアーカイブ済みです。',
    twitterDescription: '2026年のWeChatとローカルLLM接続。ClawBot、OpenClawかCowAgent、Ollama。WeChatFerryはアーカイブ済み。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat ローカルLLM',
    targetKeywords: [
      'wechat llm',
      'wechat ローカルllm',
      'wcferry',
      'wechatferry',
      'wechat api 開発',
      'wechat clawbot',
      'wechat ローカル llm 2026',
      'wechat ollama 統合',
      'wechat ボット ローカル ai',
    ],
    leadAnswerBlock: '**WeChatをローカルLLMにつなぐには、TencentのClawBotプラグインを使います。パソコンでOpenClawかCowAgentを動かしてOllamaに接続し、WeChatでQRコードを読み取ります。使えるのは個別チャットのみです。WeChatFerryのリポジトリは2026年7月10日にアーカイブされたため、新しいボットには使わないでください。**',
    quickAnswerTop: {
      ja: {
        question: 'WeChatをローカルLLMに接続するには？',
        answer: 'Ollamaでローカルモデルを動かし、OpenClawとTencentのWeixinプラグイン（またはCowAgent）を入れて、WeChatでQRコードを読み取ってログインします。モデルは手元で動き、メッセージはTencentのサーバーを通ります。',
        bullets: [
          '公式の方法：TencentのClawBotプラグイン（個別チャットのみ）',
          'モデル実行：自分のパソコンのOllama',
          'WeChatFerry：アーカイブ済みで新規利用は非推奨',
          'プライバシー：推論はローカル、通信はローカルではない',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'WeChatでローカルモデルを使うには、OpenClawかCowAgentを介してOllamaをTencentのClawBotプラグインにつなぎます。',
      },
      {
        type: 'plain-terms',
        text: 'AIはあなたのパソコンで動き、WeChatはメッセージを運ぶだけです。',
      },
    ],
    toc: [
      {
        label: '重要ポイント',
        anchor: 'tldr',
      },
      {
        label: 'WeChatとLLMの接続方法の比較',
        anchor: 'integration-patterns',
      },
      {
        label: 'OpenClaw・Ollama・ClawBotの設定手順',
        anchor: 'openclaw-setup',
      },
      {
        label: '別の方法：CowAgentとローカルモデル',
        anchor: 'cowagent',
      },
      {
        label: 'Ollama HTTP APIの主なエンドポイント',
        anchor: 'ollama-bridge',
      },
      {
        label: 'ローカルモデルとハードウェアの選び方',
        anchor: 'model-choice',
      },
      {
        label: '制限・アカウントのリスク・安全性',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerryとwcferryの現状',
        anchor: 'wechatferry',
      },
      {
        label: 'プライバシー：手元に残るもの',
        anchor: 'privacy',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerryはもう保守されていません：**リポジトリは2026年7月10日にアーカイブされました。',
          'TencentのOpenClaw用Weixinプラグインはオープンソース（MIT）で、QRコードでログインします。',
          'CowAgent（MIT）も同じWeChatチャネルに対応し、WeChat 8.0.69以降が必要です。',
          '個別チャットのみ：公式プラグインはグループ対応を示していません。',
          'ローカルモデルなら推論は手元で完結しますが、WeChatのメッセージはTencentを経由します。',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'WeChatとLLMの接続方法の比較',
        content: [
          'Tencent公式プラグインならOpenClaw、Webコンソールが欲しいならCowAgentを選びます。WeChatFerryは既存ユーザー向けに状況を示します。',
        ],
        comparisonTable: {
          columns: [
            '方法',
            '内容',
            'チャット',
            '最終更新',
          ],
          rows: [
            {
              '方法': 'OpenClaw + Weixinプラグイン',
              '内容': 'Tencent公式のチャネルプラグイン',
              'チャット': '個別のみ',
              '最終更新': '2026年11月20日',
            },
            {
              '方法': 'CowAgent',
              '内容': 'Webコンソール付きのOSSエージェント',
              'チャット': '個別のみ',
              '最終更新': '2026年12月14日',
            },
            {
              '方法': 'WeChatFerry',
              '内容': '非公式のWindows向けフック',
              'チャット': '個別とグループ',
              '最終更新': '2026年7月10日（アーカイブ）',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerryは2026年7月10日以降更新がなく、リポジトリはアーカイブされています。保守されていないため、依存しないでください。',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'OpenClaw・Ollama・ClawBotの設定手順',
        numberedItems: [
          'Ollamaを入れてモデルを取得します：`ollama pull qwen3.5:9b`（約6.6 GB）。',
          'OpenClawを入れてローカルモデルを選びます：`openclaw onboard`を実行し、Ollama、次に「Local only」を選びます。`ollama launch openclaw`でも同じことができます。',
          'コンテキスト長は64,000トークン以上にします。Ollamaがエージェント用途に推奨する値です。',
          'Tencentのプラグインを入れます：`npx -y @tencent-weixin/openclaw-weixin-cli install`（Node.js 22.13以上、OpenClaw 2026.5.12以上を推奨）。',
          'ログインします：`openclaw channels login --channel openclaw-weixin`を実行し、WeChatでQRコードを読み取って確認します。',
          '`openclaw gateway restart`で再起動し、`openclaw channels status`を確認してテストメッセージを送ります。',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'OpenClawの接続先は`/v1`を付けない`http://127.0.0.1:11434`にします。公式ドキュメントによると、OpenAI互換パスではツール呼び出しが壊れます。',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: '別の方法：CowAgentとローカルモデル',
        content: [
          'CowAgent（旧chatgpt-on-wechat）はLinux、macOS、Windowsにスクリプトで導入でき、`http://localhost:9899`でWebコンソールが開きます。',
          'APIベース`http://localhost:11434/v1`のカスタムプロバイダーを追加し、「Integrations」でWeChatを追加してQRコードを読み取ります。',
          'QRコードは約2分で期限切れになり更新されます。認証情報は`~/.weixin_cow_credentials.json`に保存され、削除すると再ログインできます。',
          'ボットから自発的に送れるのは、あなたの最後のメッセージから24時間以内です。',
          '**WeChat公式アカウント：**運用している場合、CowAgentには公式アカウントとWeChatカスタマーサービスのチャネルもあります。ClawBotのQRログインではなく、サーバーへのコールバックを使います。',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'Ollama HTTP APIの主なエンドポイント',
        content: [
          'Ollamaは`http://localhost:11434`でローカルのRESTサーバーを動かします。ローカルAPIは認証不要です。',
          '**生成（1回）：**`POST /api/generate`に`model`、`prompt`、`stream: false`を送ると`response`と`done`が返ります。',
          '**チャット（複数回）：**`POST /api/chat`に`model`と、`role`と`content`を持つ`messages`を送ります。文脈を保つには過去のメッセージも含めます。',
          '**モデル一覧：**`GET /api/tags`でインストール済みモデルとサイズを取得できます。',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'ローカルモデルとハードウェアの選び方',
        content: [
          '**Qwen3.5 9B**は中国語と英語の会話の出発点に向いています。ダウンロード約6.6 GB、Apache 2.0ライセンス、ツール対応です。',
          '**性能が低いPC：**Qwen3.5 4Bは約3.3～4 GBです。複数手順の作業では回答の質が下がります。',
          '**メモリ：**64,000トークンのコンテキストはモデル本体とは別にメモリを使います。16 GB以上を見込んでください（当サイトの推定で、実測ではありません）。',
          '**常時稼働PC：**M6搭載Mac miniは日本で¥149,800（16 GB）からです。どちらの方法もWeChatのPC版を必要としないため、WindowsやLinuxのミニPCでも動きます。例はMinisforum UM890 ProやBeelink SER8です。',
          '**その他の選択肢：**`qwen3:8b`（5.2 GB）と`qwen3:14b`（9.3 GB）は前世代のQwenです。`deepseek-r1:8b`（5.2 GB、MIT）は推論モデルのDeepSeek-R1-0528-Qwen3-8Bです。',
          '**自動起動：**`openclaw gateway install`でゲートウェイを常駐サービスにできます。再起動後にOllamaも起動するようにしてください。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制限・アカウントのリスク・安全性',
        content: [
          '**グループ非対応：**公式プラグインは個別チャットのみです。',
          '**ルールはTencentが決定：**ClawBotの規約により、内容の遮断、接続できるAIサービスの制限、機能の変更や終了ができます。',
          '**利用可否：**規約はWeixinのものです。海外版WeChatの全アカウントで使えるかは確認していません。',
          '**非公式フック：**WeChatの規約はWeChatを改変・妨害する無許可の第三者ソフトを禁じているため、アカウントに影響する可能性があります。',
          '**エージェントの権限：**OpenClawとCowAgentはPC上のツールを使えます。専用ユーザーで動かし、不要なツールは無効にしてください。',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerryとwcferryの現状',
        content: [
          'WeChatFerryのリポジトリは2026年7月10日からアーカイブされています。最後のリリースは2026年3月28日のv39.5.2（WeChat PC 3.9.12.51向け）です。PyPIの`wcferry`は2026年7月9日の39.6.0.0が最後です。',
          '古いWindows版クライアントに接続する方式で、WeChat 4.xには対応していません。Windows専用で、Mac版WeChatには対応していません。',
          '2026年7月、Tencentの代理人はWeChatのデータベース復号ツールの削除をGitHubに求めました。[通知](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md)はWeChatを改変・妨害する無許可の第三者ソフトを禁じる条項を引用しています。WeChatFerryの名は挙がっていません。',
          '**まだ使っている場合：**ClawBot方式へ移行してください。グループの自動化に代わる機能はありません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー：手元に残るもの',
        content: [
          '**ローカル：**ローカルモデルを選びWeb検索などのクラウド機能を切れば、モデル、推論、エージェントの記憶ファイルは手元に残ります。',
          '**ローカルではないもの：**メッセージはWeChatを通ります。ClawBot規約では入力と出力をサーバーに保存しないとされていますが、IPアドレス、操作ログ、端末情報は収集されます。',
          '**他人のデータ：**他人のメッセージを処理する場合、特に業務利用では個人情報保護法、中国のPIPL、EUのGDPRが適用される可能性があります。これは法的助言ではありません。',
          '**GDPR：**プロンプトをローカルモデルだけで処理する場合、その工程ではLLM事業者は処理者（第28条）になりません。Tencentの役割とその他の義務は残ります。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ClawBot方式はMacでも使えますか？',
            a: 'はい。OpenClawとCowAgentはmacOS、Windows、Linuxで動き、スマートフォンのWeChatでQRコードを読み取ってログインします。',
          },
          {
            q: 'ボットはWeChatのグループで返信できますか？',
            a: 'Tencentの公式プラグインではできません。個別チャットのみです。',
          },
          {
            q: 'WeChatFerryは今も保守されていますか？',
            a: 'いいえ。リポジトリは2026年7月10日にアーカイブされ、読み取り専用です。',
          },
          {
            q: 'ローカルモデルならメッセージは非公開ですか？',
            a: '推論は手元で行われますが、メッセージはTencentのWeChatを経由します。',
          },
          {
            q: 'アカウントは停止されますか？',
            a: '公式プラグインはTencentの規約に沿いますが、規約上は内容の遮断や機能停止があり得ます。非公式フックはより危険です。',
          },
          {
            q: '中国語の会話に向くOllamaモデルは？',
            a: 'まずQwen3.5 9Bを試し、自分のメッセージで他のモデルと比べてください。',
          },
          {
            q: 'ノートPCでも動かせますか？',
            a: 'この規模のモデルなら約16 GBのメモリで動かせます（当サイトの推定）。返信するには、ノートPCを起動したままにする必要があります。',
          },
          {
            q: '複数回の会話はどう扱われますか？',
            a: 'OpenClawとCowAgentが会話履歴を管理します。Ollamaを直接呼ぶ場合は、過去のメッセージを`/api/chat`に送ります。',
          },
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[Tencent：openclaw-weixinプラグイン（MIT）](https://github.com/Tencent/openclaw-weixin)',
          '[Weixin ClawBot規約（中国語、第三者リポジトリの写し）](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent：WeChatチャネル](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent：カスタムモデルとローカルモデル](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw：Ollamaプロバイダー](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama：コンテキスト長](https://docs.ollama.com/context-length)',
          '[Ollama：Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[WeChatFerryリポジトリ](https://github.com/lich0821/WeChatFerry)',
          '[PyPIのwcferry](https://pypi.org/project/wcferry/)',
          '[Apple：Mac mini購入ページ](https://www.apple.com/jp/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — 公式方式で使うエージェント',
          '[ローカルLLM向けミニPC](/ja/prompt-bites/best-mini-pc-for-local-llm) — 常時稼働のハードウェア',
          '[MCPで作るローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp) — ツールを追加する',
          '[ファイアウォール内のローカルAI](/ja/power-local-llm/local-ai-behind-firewall-offline-2026) — ネットワーク分離とログ',
          '[ZapierをローカルAIエージェントに置き換える](/ja/power-local-llm/replace-zapier-with-local-ai-agents) — 自動化ワークフロー',
          '[コーディング向けQwenモデル](/ja/prompt-bites/best-qwen-model-for-coding) — Qwenのコード用モデルの選び方',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-zh.webp',
    title: '微信接入本地大模型指南2026：ClawBot官方插件',
    seoTitle: '微信机器人接本地LLM：ClawBot与Ollama 2026',
    intro: '你可以在微信里和运行在自己电脑上的模型聊天。2026年起有了基于腾讯官方ClawBot插件的方式，而许多旧教程使用的Windows微信 hook 项目WeChatFerry已经归档。请求由本地模型处理，但每条消息仍会经过微信。',
    metaDescription: '用腾讯官方ClawBot插件配合OpenClaw或CowAgent和Ollama，把微信接到本地大模型。常见的微信 hook 项目WeChatFerry（wcferry）已于2026年7月归档。含步骤与限制。',
    twitterDescription: '2026年微信接本地大模型：ClawBot、OpenClaw或CowAgent加Ollama。WeChatFerry已归档。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '微信机器人 本地大模型',
    targetKeywords: [
      '微信机器人',
      '微信 hook',
      'wechat llm',
      'wcferry',
      '微信接入ollama',
      '微信clawbot',
      '微信 本地llm 2026',
      '微信 ollama 集成',
      '微信机器人 本地ai',
    ],
    leadAnswerBlock: '**把微信接到本地大模型，可用腾讯的ClawBot插件：在电脑上运行OpenClaw或CowAgent，连接Ollama，再用微信扫码。仅支持私聊。WeChatFerry仓库已于2026年7月10日归档，不要再用它新建机器人。**',
    quickAnswerTop: {
      zh: {
        question: '如何把微信接入本地大模型？',
        answer: '用Ollama运行本地模型，安装OpenClaw和腾讯的微信插件（或CowAgent），再用微信扫码登录。模型在你的电脑上运行，消息经由腾讯服务器传输。',
        bullets: [
          '官方方式：腾讯ClawBot插件，仅私聊',
          '模型运行：自己电脑上的Ollama',
          'WeChatFerry：已归档，不建议新项目使用',
          '隐私：推理在本地，消息传输不在本地',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: '要在微信里使用本地模型，可通过OpenClaw或CowAgent把Ollama接到腾讯的ClawBot插件。',
      },
      {
        type: 'plain-terms',
        text: 'AI在你的电脑上运行，微信只负责来回传递消息。',
      },
    ],
    toc: [
      {
        label: '核心要点',
        anchor: 'tldr',
      },
      {
        label: '微信接入大模型的方式对比',
        anchor: 'integration-patterns',
      },
      {
        label: '配置OpenClaw、Ollama和ClawBot',
        anchor: 'openclaw-setup',
      },
      {
        label: '另一种方式：CowAgent接本地模型',
        anchor: 'cowagent',
      },
      {
        label: 'Ollama HTTP API主要接口',
        anchor: 'ollama-bridge',
      },
      {
        label: '本地模型与硬件怎么选',
        anchor: 'model-choice',
      },
      {
        label: '限制、账号风险与安全',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry与wcferry现状',
        anchor: 'wechatferry',
      },
      {
        label: '隐私：哪些数据留在本地',
        anchor: 'privacy',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerry已停止维护：**仓库于2026年7月10日归档。',
          '腾讯为OpenClaw提供的微信插件为开源项目（MIT），扫码登录。',
          'CowAgent（MIT）使用同一微信通道，需要微信8.0.69或更高版本。',
          '仅支持私聊：官方插件未声明支持群聊。',
          '本地模型让推理留在自己的硬件上，但微信消息仍经过腾讯。',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: '微信接入大模型的方式对比',
        content: [
          '想用腾讯官方插件选OpenClaw，想要网页控制台选CowAgent。列出WeChatFerry是为了让老用户了解其现状。',
        ],
        comparisonTable: {
          columns: [
            '方式',
            '说明',
            '聊天类型',
            '上游最后更新',
          ],
          rows: [
            {
              '方式': 'OpenClaw + 微信插件',
              '说明': '腾讯官方通道插件',
              '聊天类型': '仅私聊',
              '上游最后更新': '2026年11月20日',
            },
            {
              '方式': 'CowAgent',
              '说明': '带网页控制台的开源智能体',
              '聊天类型': '仅私聊',
              '上游最后更新': '2026年12月14日',
            },
            {
              '方式': 'WeChatFerry',
              '说明': '非官方Windows客户端 hook',
              '聊天类型': '私聊和群聊',
              '上游最后更新': '2026年7月10日（已归档）',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerry自2026年7月10日起没有任何更新，仓库已归档。项目已无人维护，请勿依赖。',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: '配置OpenClaw、Ollama和ClawBot',
        numberedItems: [
          '安装Ollama并下载模型：`ollama pull qwen3.5:9b`（约6.6 GB）。',
          '安装OpenClaw并选择本地模型：运行`openclaw onboard`，选择Ollama，再选“Local only”。也可用`ollama launch openclaw`。',
          '上下文长度至少设为64,000 token，这是Ollama对智能体任务的建议值。',
          '安装腾讯插件：`npx -y @tencent-weixin/openclaw-weixin-cli install`（Node.js 22.13及以上，建议OpenClaw 2026.5.12及以上）。',
          '登录：运行`openclaw channels login --channel openclaw-weixin`，用微信扫码并确认。',
          '执行`openclaw gateway restart`，查看`openclaw channels status`，然后发一条测试消息。',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'OpenClaw的地址填`http://127.0.0.1:11434`，不要加`/v1`。其文档指出OpenAI兼容路径会导致工具调用失效。',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: '另一种方式：CowAgent接本地模型',
        content: [
          'CowAgent（原chatgpt-on-wechat）在Linux、macOS或Windows上用脚本安装，网页控制台地址为`http://localhost:9899`。',
          '添加自定义模型服务，API地址填`http://localhost:11434/v1`，再在“通道”中添加微信并扫码。',
          '登录二维码约2分钟过期并自动刷新。凭证保存在`~/.weixin_cow_credentials.json`，删除后可重新登录。',
          '机器人只能在你最后一条消息后的24小时内主动发消息。',
          '**微信公众号：**如果你在运营公众号，CowAgent也提供公众号和微信客服通道。它们通过回调你的服务器接入，而不是ClawBot扫码登录。',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'Ollama HTTP API主要接口',
        content: [
          'Ollama在`http://localhost:11434`提供本地REST服务，本地API无需认证。',
          '**生成（单轮）：**向`POST /api/generate`发送`model`、`prompt`和`stream: false`，返回`response`和`done`。',
          '**对话（多轮）：**向`POST /api/chat`发送`model`和包含`role`、`content`的`messages`列表；带上之前的消息即可保持上下文。',
          '**模型列表：**`GET /api/tags`返回已安装的模型及其大小。',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: '本地模型与硬件怎么选',
        content: [
          '**Qwen3.5 9B**适合作为中英文聊天的起点：下载约6.6 GB，Apache 2.0许可，支持工具调用。',
          '**配置较低的电脑：**Qwen3.5 4B约3.3至4 GB，多步骤任务的回答会弱一些。',
          '**内存：**64,000 token的上下文还要额外占用内存，建议16 GB以上（本站估算，非实测）。',
          '**常开主机：**搭载M6的Mac mini在美国起价899美元（16 GB）。两种方式都不需要微信电脑版，Windows或Linux迷你主机同样可用。例如铭凡UM890 Pro和零刻SER8。',
          '**其他选择：**`qwen3:8b`（5.2 GB）和`qwen3:14b`（9.3 GB）是上一代Qwen；`deepseek-r1:8b`（5.2 GB，MIT）即推理模型DeepSeek-R1-0528-Qwen3-8B。',
          '**开机自启：**`openclaw gateway install`可将网关安装为后台服务，同时确保Ollama在重启后也会启动。',
        ],
      },
      limits: {
        id: 'limits',
        title: '限制、账号风险与安全',
        content: [
          '**不支持群聊：**官方插件只支持私聊。',
          '**规则由腾讯决定：**ClawBot条款允许腾讯拦截内容、限制可连接的AI服务，并变更或终止该功能。',
          '**可用范围：**条款为微信（Weixin）条款，本站未确认所有国际版WeChat账号都能使用。',
          '**非官方 hook：**微信政策禁止修改或干扰微信的未授权第三方软件，使用 hook 可能危及账号。',
          '**智能体权限：**OpenClaw和CowAgent能在你的电脑上调用工具。建议用单独的系统账户运行，并关闭不需要的工具。',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry与wcferry现状',
        content: [
          'WeChatFerry仓库自2026年7月10日起归档。最后版本是2026年3月28日的v39.5.2，对应微信PC版3.9.12.51。PyPI上最后的`wcferry`包39.6.0.0发布于2026年7月9日。',
          '它 hook 的是旧版Windows客户端，不支持微信4.x。它仅支持Windows，不支持Mac版微信。',
          '2026年7月，腾讯的律师要求GitHub移除一个微信数据库解密工具。该[通知](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md)引用了微信禁止使用修改或干扰微信的未授权第三方软件的条款，其中未提及WeChatFerry。',
          '**如果你仍在使用：**请迁移到ClawBot方式。群聊自动化在该方式下没有替代。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私：哪些数据留在本地',
        content: [
          '**在本地：**只要选用本地模型并关闭联网搜索等云端工具，模型、推理和智能体的记忆文件都留在你的电脑上。',
          '**不在本地：**消息经过微信。ClawBot条款称腾讯不在服务器保存输入与输出内容，但会收集IP地址、操作记录和设备信息。',
          '**他人信息：**处理他人消息时，尤其用于商业场景，可能适用《个人信息保护法》或欧盟GDPR。本文不构成法律意见。',
          '**GDPR：**如果提示内容只由本地模型处理，该环节就没有大模型服务商作为你的数据处理者（第28条）。腾讯的角色和你的其他义务不变。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'ClawBot方式能在Mac上用吗？',
            a: '可以。OpenClaw和CowAgent支持macOS、Windows和Linux，用手机微信扫码登录。',
          },
          {
            q: '机器人能在微信群里回复吗？',
            a: '腾讯官方插件不行，只声明支持私聊。',
          },
          {
            q: 'WeChatFerry还在维护吗？',
            a: '没有。仓库已于2026年7月10日归档，仅可读。',
          },
          {
            q: '用本地模型，消息就是私密的吗？',
            a: '推理在你的电脑上完成，但消息经过腾讯的微信服务。',
          },
          {
            q: '账号会被封吗？',
            a: '官方插件遵循腾讯自己的条款，但条款仍允许拦截内容或暂停功能。非官方 hook 风险更高。',
          },
          {
            q: '中文聊天用哪个Ollama模型？',
            a: '先试Qwen3.5 9B，再用自己的消息与其他模型比较。',
          },
          {
            q: '能在笔记本电脑上运行吗？',
            a: '可以，这个体量的模型大约需要16 GB内存（本站估算）。笔记本需要保持开机且不休眠，机器人才能回复。',
          },
          {
            q: '多轮对话如何处理？',
            a: 'OpenClaw和CowAgent会保存对话历史。如果自己调用Ollama，把之前的消息一起发给`/api/chat`。',
          },
        ],
      },
      sources: {
        title: '参考来源',
        items: [
          '[腾讯：openclaw-weixin插件（MIT）](https://github.com/Tencent/openclaw-weixin)',
          '[微信ClawBot功能使用条款（第三方仓库转载）](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent：微信通道](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent：自定义与本地模型](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw：Ollama提供方](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama：上下文长度](https://docs.ollama.com/context-length)',
          '[Ollama：Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[WeChatFerry仓库](https://github.com/lich0821/WeChatFerry)',
          '[PyPI上的wcferry](https://pypi.org/project/wcferry/)',
          '[Apple：Mac mini购买页面](https://www.apple.com/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[OpenClaw评测](/zh/power-local-llm/openclaw-review) — 官方方式使用的智能体',
          '[本地大模型迷你主机推荐](/zh/prompt-bites/best-mini-pc-for-local-llm) — 常开硬件',
          '[用MCP搭建本地AI智能体](/zh/power-local-llm/local-ai-agents-with-mcp) — 为智能体添加工具',
          '[防火墙内的本地AI](/zh/power-local-llm/local-ai-behind-firewall-offline-2026) — 网络隔离与日志',
          '[用本地AI智能体替代Zapier](/zh/power-local-llm/replace-zapier-with-local-ai-agents) — 自动化工作流',
          '[编程用Qwen模型推荐](/zh/prompt-bites/best-qwen-model-for-coding) — 如何选择Qwen代码模型',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-es.webp',
    title: 'WeChat + LLM local 2026: guía oficial con ClawBot',
    seoTitle: 'WeChat con un LLM local: conexión vía ClawBot (2026)',
    intro: 'Puedes chatear desde WeChat con un modelo que se ejecuta en tu propio equipo. Desde 2026 hay una vía basada en el plugin ClawBot de Tencent, mientras que WeChatFerry, el hook de Windows de muchas guías antiguas, está archivado. Tu modelo local procesa las peticiones, pero cada mensaje sigue pasando por WeChat.',
    metaDescription: 'Conecta WeChat a un LLM local con el plugin ClawBot de Tencent, OpenClaw o CowAgent y Ollama. WeChatFerry está archivado desde julio de 2026. Límites.',
    twitterDescription: 'WeChat + LLM local en 2026: ClawBot, OpenClaw o CowAgent y Ollama. WeChatFerry está archivado.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat LLM local',
    targetKeywords: [
      'wechat llm local',
      'wechat ollama',
      'bot wechat ia local',
      'wechat clawbot',
      'wechatferry',
      'wechat llm local 2026',
      'wechat ollama integración',
      'wechatferry qwen3',
      'wechat llm python local',
    ],
    leadAnswerBlock: '**Conecta WeChat a un LLM local con el plugin ClawBot de Tencent: ejecuta OpenClaw o CowAgent en tu equipo, apúntalo a Ollama y escanea un código QR en WeChat. Solo funciona en chats individuales. No crees un bot nuevo con WeChatFerry: su repositorio se archivó el 10 de julio de 2026.**',
    quickAnswerTop: {
      es: {
        question: '¿Cómo conecto WeChat a un LLM local?',
        answer: 'Ejecuta Ollama con un modelo local, instala OpenClaw con el plugin Weixin de Tencent (o CowAgent) e inicia sesión escaneando un código QR con WeChat. El modelo corre en tu equipo; los mensajes pasan por los servidores de Tencent.',
        bullets: [
          'Vía oficial: plugin ClawBot de Tencent, solo chats individuales',
          'Motor del modelo: Ollama en tu equipo',
          'WeChatFerry: archivado, no lo uses para bots nuevos',
          'Privacidad: inferencia local, transporte de mensajes no',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Para usar un modelo local en WeChat, conecta Ollama al plugin ClawBot de Tencent mediante OpenClaw o CowAgent.',
      },
      {
        type: 'plain-terms',
        text: 'Tu equipo ejecuta la IA. WeChat solo lleva los mensajes de ida y vuelta.',
      },
    ],
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'tldr',
      },
      {
        label: 'Comparativa de vías para WeChat y LLM',
        anchor: 'integration-patterns',
      },
      {
        label: 'Configurar OpenClaw, Ollama y ClawBot',
        anchor: 'openclaw-setup',
      },
      {
        label: 'Alternativa: CowAgent con un modelo local',
        anchor: 'cowagent',
      },
      {
        label: 'API HTTP de Ollama: endpoints principales',
        anchor: 'ollama-bridge',
      },
      {
        label: 'Qué modelo local y qué hardware usar',
        anchor: 'model-choice',
      },
      {
        label: 'Límites, riesgo para la cuenta y seguridad',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry y wcferry: estado actual',
        anchor: 'wechatferry',
      },
      {
        label: 'Privacidad: qué se queda en local',
        anchor: 'privacy',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerry ya no se mantiene:** el repositorio está archivado desde el 10 de julio de 2026.',
          'El plugin Weixin de Tencent para OpenClaw es de código abierto (MIT) e inicia sesión con un QR.',
          'CowAgent (MIT) usa el mismo canal de WeChat y necesita WeChat 8.0.69 o posterior.',
          'Solo chats individuales: el plugin oficial no declara soporte de grupos.',
          'Un modelo local mantiene la inferencia en tu equipo; los mensajes de WeChat siguen pasando por Tencent.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'Comparativa de vías para WeChat y LLM',
        content: [
          'Usa OpenClaw para el plugin de Tencent, o CowAgent si quieres una consola web. WeChatFerry aparece para quienes ya lo usan.',
        ],
        comparisonTable: {
          columns: [
            'Vía',
            'Qué es',
            'Chats',
            'Última actualización',
          ],
          rows: [
            {
              Vía: 'OpenClaw + plugin Weixin',
              'Qué es': 'Plugin de canal de Tencent',
              Chats: 'Solo individuales',
              'Última actualización': '20 de noviembre de 2026',
            },
            {
              Vía: 'CowAgent',
              'Qué es': 'Agente abierto con consola web',
              Chats: 'Solo individuales',
              'Última actualización': '14 de diciembre de 2026',
            },
            {
              Vía: 'WeChatFerry',
              'Qué es': 'Hook no oficial de Windows',
              Chats: 'Individuales y grupos',
              'Última actualización': '10 de julio de 2026 (archivado)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerry no recibe actualizaciones desde el 10 de julio de 2026 y su repositorio está archivado. El proyecto no se mantiene: no dependas de él.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'Configurar OpenClaw, Ollama y ClawBot',
        numberedItems: [
          'Instala Ollama y descarga un modelo: `ollama pull qwen3.5:9b` (unos 6,6 GB).',
          'Instala OpenClaw y elige el modelo local: ejecuta `openclaw onboard`, selecciona Ollama y después «Local only». El atajo `ollama launch openclaw` hace lo mismo.',
          'Da al modelo un contexto de al menos 64.000 tokens, como recomienda Ollama para agentes.',
          'Instala el plugin de Tencent: `npx -y @tencent-weixin/openclaw-weixin-cli install` (Node.js 22.13 o posterior, se recomienda OpenClaw 2026.5.12 o posterior).',
          'Inicia sesión: `openclaw channels login --channel openclaw-weixin`, escanea el QR con WeChat y confirma.',
          'Reinicia con `openclaw gateway restart`, revisa `openclaw channels status` y envía un mensaje de prueba.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'Apunta OpenClaw a `http://127.0.0.1:11434` sin `/v1`. Según su documentación, la ruta compatible con OpenAI rompe las llamadas a herramientas.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: 'Alternativa: CowAgent con un modelo local',
        content: [
          'CowAgent, antes chatgpt-on-wechat, se instala con un script en Linux, macOS o Windows y abre una consola web en `http://localhost:9899`.',
          'Añade un proveedor propio con la API `http://localhost:11434/v1`, luego WeChat en «Integrations» y escanea el QR.',
          'El QR caduca a los 2 minutos aproximadamente y se renueva. Las credenciales se guardan en `~/.weixin_cow_credentials.json`; bórralo para volver a iniciar sesión.',
          'El bot solo puede escribir por iniciativa propia dentro de las 24 horas posteriores a tu último mensaje.',
          '**Cuenta oficial de WeChat:** si tienes una, CowAgent también ofrece canales para Official Account y atención al cliente de WeChat. Usan llamadas a tu servidor en lugar del QR de ClawBot.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'API HTTP de Ollama: endpoints principales',
        content: [
          'Ollama ofrece un servidor REST local en `http://localhost:11434`. La API local no requiere autenticación.',
          '**Generar (un turno):** `POST /api/generate` con `model`, `prompt` y `stream: false` devuelve `response` y `done`.',
          '**Chat (varios turnos):** `POST /api/chat` con `model` y una lista `messages` de `role` y `content`; envía los mensajes anteriores para mantener el contexto.',
          '**Listar modelos:** `GET /api/tags` devuelve los modelos instalados y su tamaño.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Qué modelo local y qué hardware usar',
        content: [
          '**Qwen3.5 9B** es un buen punto de partida para chino e inglés: unos 6,6 GB, licencia Apache 2.0 y soporte de herramientas.',
          '**Equipos modestos:** Qwen3.5 4B ocupa entre 3,3 y 4 GB. Espera respuestas más flojas en tareas de varios pasos.',
          '**Memoria:** un contexto de 64.000 tokens consume memoria además del archivo. Prevé 16 GB o más (estimación nuestra, no una medición).',
          '**Equipo siempre encendido:** un Mac mini con M6 parte de 899 $ en EE. UU. con 16 GB. Un mini PC con Windows o Linux también sirve, porque ninguna vía necesita el cliente de escritorio de WeChat. Por ejemplo, el Minisforum UM890 Pro o el Beelink SER8.',
          '**Otras opciones:** `qwen3:8b` (5,2 GB) y `qwen3:14b` (9,3 GB) son la generación anterior de Qwen; `deepseek-r1:8b` (5,2 GB, MIT) es DeepSeek-R1-0528-Qwen3-8B, un modelo de razonamiento.',
          '**Arranque automático:** `openclaw gateway install` instala la pasarela como servicio en segundo plano. Comprueba que Ollama también arranque tras reiniciar.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites, riesgo para la cuenta y seguridad',
        content: [
          '**Sin grupos:** el plugin oficial solo admite chats individuales.',
          '**Tencent pone las reglas:** las condiciones de ClawBot le permiten filtrar o bloquear contenido, limitar los servicios de IA conectados y cambiar o retirar la función.',
          '**Disponibilidad:** son las condiciones de Weixin. No hemos comprobado que todas las cuentas internacionales de WeChat reciban el plugin.',
          '**Hooks no oficiales:** la política de WeChat prohíbe software de terceros no autorizado que modifique o interfiera con WeChat; un hook puede poner en riesgo tu cuenta.',
          '**Acceso del agente:** OpenClaw y CowAgent pueden usar herramientas en tu equipo. Ejecútalos con un usuario aparte y desactiva lo que no necesites.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry y wcferry: estado actual',
        content: [
          'El repositorio de WeChatFerry está archivado desde el 10 de julio de 2026. La última versión es la v39.5.2 del 28 de marzo de 2026, para WeChat PC 3.9.12.51. El último paquete `wcferry` en PyPI, 39.6.0.0, es del 9 de julio de 2026.',
          'Se engancha a un cliente antiguo de Windows y no admite WeChat 4.x. Solo funciona en Windows y no es compatible con WeChat para Mac.',
          'En julio de 2026, los abogados de Tencent pidieron a GitHub retirar una herramienta para descifrar bases de datos de WeChat. El [aviso](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md) cita la prohibición de software de terceros no autorizado que modifique o interfiera con WeChat. No menciona WeChatFerry.',
          '**Si tu bot aún lo usa:** pasa a la vía ClawBot. La automatización de grupos no tiene sustituto allí.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad: qué se queda en local',
        content: [
          '**Local:** el modelo, la inferencia y los archivos de memoria del agente se quedan en tu equipo, si eliges un modelo local y desactivas herramientas en la nube como la búsqueda web.',
          '**No local:** los mensajes pasan por WeChat. Según las condiciones de ClawBot, Tencent no guarda tus entradas y salidas en sus servidores, pero recoge IP, registros de operaciones y datos del dispositivo.',
          '**Datos de otras personas:** si tratas mensajes de terceros, pueden aplicarse leyes como el RGPD o la PIPL china, sobre todo en uso empresarial. Esto no es asesoramiento legal.',
          '**RGPD:** si solo tu modelo local procesa las peticiones, ningún proveedor de LLM actúa como tu encargado del tratamiento en ese paso (art. 28). El papel de Tencent y tus demás obligaciones se mantienen.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona la vía ClawBot en Mac?',
            a: 'Sí. OpenClaw y CowAgent funcionan en macOS, Windows y Linux, y se inicia sesión escaneando un QR con WeChat en el móvil.',
          },
          {
            q: '¿Puede el bot responder en grupos de WeChat?',
            a: 'No con el plugin oficial de Tencent, que solo declara chats individuales.',
          },
          {
            q: '¿Se sigue manteniendo WeChatFerry?',
            a: 'No. El repositorio se archivó el 10 de julio de 2026 y es de solo lectura.',
          },
          {
            q: '¿Son privados mis mensajes con un modelo local?',
            a: 'La inferencia ocurre en tu equipo, pero los mensajes pasan por el servicio WeChat de Tencent.',
          },
          {
            q: '¿Me bloquearán la cuenta?',
            a: 'El plugin oficial sigue las condiciones de Tencent, que aun así permiten bloquear contenido o suspender la función. Los hooks no oficiales tienen más riesgo.',
          },
          {
            q: '¿Qué modelo de Ollama sirve para chatear en chino?',
            a: 'Empieza con Qwen3.5 9B y compáralo con otros usando tus propios mensajes.',
          },
          {
            q: '¿Puedo ejecutarlo en un portátil?',
            a: 'Sí, con unos 16 GB de memoria para un modelo de este tamaño (estimación nuestra). El portátil debe seguir encendido y activo para que el bot responda.',
          },
          {
            q: '¿Cómo funcionan las conversaciones de varios turnos?',
            a: 'OpenClaw y CowAgent guardan el historial. Si llamas a Ollama por tu cuenta, envía los mensajes anteriores a `/api/chat`.',
          },
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[Tencent: plugin openclaw-weixin (MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[Condiciones de Weixin ClawBot, en chino (copia en un repositorio de terceros)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent: canal de WeChat](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent: modelos propios y locales](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw: proveedor Ollama](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama: longitud de contexto](https://docs.ollama.com/context-length)',
          '[Ollama: Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Repositorio de WeChatFerry](https://github.com/lich0821/WeChatFerry)',
          '[wcferry en PyPI](https://pypi.org/project/wcferry/)',
          '[Apple: tienda Mac mini](https://www.apple.com/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — el agente de la vía oficial',
          '[Mejor mini PC para LLM local](/es/prompt-bites/best-mini-pc-for-local-llm) — hardware siempre encendido',
          '[Agentes de IA local con MCP](/es/power-local-llm/local-ai-agents-with-mcp) — añade herramientas',
          '[IA local tras un cortafuegos](/es/power-local-llm/local-ai-behind-firewall-offline-2026) — aislamiento de red y registros',
          '[Sustituir Zapier por agentes de IA locales](/es/power-local-llm/replace-zapier-with-local-ai-agents) — flujos de automatización',
          '[Mejor modelo Qwen para programar](/es/prompt-bites/best-qwen-model-for-coding) — cómo elegir un modelo Qwen de código',
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-pt.webp',
    title: 'WeChat + LLM local 2026: guia oficial com ClawBot',
    seoTitle: 'WeChat com LLM local: conexão pelo ClawBot (2026)',
    intro: 'Você pode conversar pelo WeChat com um modelo que roda no seu próprio computador. Desde 2026 existe um caminho baseado no plugin ClawBot da Tencent, enquanto o WeChatFerry, o hook para Windows de muitos guias antigos, está arquivado. Seu modelo local processa os pedidos, mas cada mensagem continua passando pelo WeChat.',
    metaDescription: 'Conecte o WeChat a um LLM local com o plugin ClawBot da Tencent, OpenClaw ou CowAgent e Ollama. O WeChatFerry está arquivado desde julho de 2026. Limites.',
    twitterDescription: 'WeChat + LLM local em 2026: ClawBot, OpenClaw ou CowAgent e Ollama. O WeChatFerry está arquivado.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat LLM local',
    targetKeywords: [
      'wechat llm local',
      'wechat ollama',
      'bot wechat ia local',
      'wechat clawbot',
      'wechatferry',
      'wechat llm local 2026',
      'wechat ollama integração',
      'wechatferry qwen3',
      'wechat llm python local',
    ],
    leadAnswerBlock: '**Conecte o WeChat a um LLM local com o plugin ClawBot da Tencent: rode o OpenClaw ou o CowAgent no seu computador, aponte-o para o Ollama e leia um QR code no WeChat. Funciona apenas em conversas individuais. Não comece um bot novo com o WeChatFerry: o repositório foi arquivado em 10 de julho de 2026.**',
    quickAnswerTop: {
      pt: {
        question: 'Como conecto o WeChat a um LLM local?',
        answer: 'Rode o Ollama com um modelo local, instale o OpenClaw com o plugin Weixin da Tencent (ou o CowAgent) e faça login lendo um QR code com o WeChat. O modelo roda no seu computador; as mensagens passam pelos servidores da Tencent.',
        bullets: [
          'Caminho oficial: plugin ClawBot da Tencent, só conversas individuais',
          'Execução do modelo: Ollama no seu computador',
          'WeChatFerry: arquivado, não use em bots novos',
          'Privacidade: inferência local, transporte das mensagens não',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Para usar um modelo local no WeChat, ligue o Ollama ao plugin ClawBot da Tencent com o OpenClaw ou o CowAgent.',
      },
      {
        type: 'plain-terms',
        text: 'Seu computador roda a IA. O WeChat só leva e traz as mensagens.',
      },
    ],
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'tldr',
      },
      {
        label: 'Caminhos para WeChat e LLM comparados',
        anchor: 'integration-patterns',
      },
      {
        label: 'Configurar OpenClaw, Ollama e ClawBot',
        anchor: 'openclaw-setup',
      },
      {
        label: 'Alternativa: CowAgent com um modelo local',
        anchor: 'cowagent',
      },
      {
        label: 'API HTTP do Ollama: principais endpoints',
        anchor: 'ollama-bridge',
      },
      {
        label: 'Qual modelo local e qual hardware usar',
        anchor: 'model-choice',
      },
      {
        label: 'Limites, risco para a conta e segurança',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry e wcferry: situação atual',
        anchor: 'wechatferry',
      },
      {
        label: 'Privacidade: o que fica local',
        anchor: 'privacy',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**O WeChatFerry não é mais mantido:** o repositório está arquivado desde 10 de julho de 2026.',
          'O plugin Weixin da Tencent para o OpenClaw é de código aberto (MIT) e faz login por QR code.',
          'O CowAgent (MIT) usa o mesmo canal do WeChat e exige WeChat 8.0.69 ou mais recente.',
          'Só conversas individuais: o plugin oficial não declara suporte a grupos.',
          'Um modelo local mantém a inferência na sua máquina; as mensagens do WeChat continuam passando pela Tencent.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'Caminhos para WeChat e LLM comparados',
        content: [
          'Use o OpenClaw para o plugin da Tencent ou o CowAgent se quiser um console web. O WeChatFerry aparece para quem já o usa.',
        ],
        comparisonTable: {
          columns: [
            'Caminho',
            'O que é',
            'Conversas',
            'Última atualização',
          ],
          rows: [
            {
              Caminho: 'OpenClaw + plugin Weixin',
              'O que é': 'Plugin de canal da Tencent',
              Conversas: 'Só individuais',
              'Última atualização': '20 de novembro de 2026',
            },
            {
              Caminho: 'CowAgent',
              'O que é': 'Agente aberto com console web',
              Conversas: 'Só individuais',
              'Última atualização': '14 de dezembro de 2026',
            },
            {
              Caminho: 'WeChatFerry',
              'O que é': 'Hook não oficial do Windows',
              Conversas: 'Individuais e grupos',
              'Última atualização': '10 de julho de 2026 (arquivado)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'O WeChatFerry não recebe atualizações desde 10 de julho de 2026 e o repositório está arquivado. O projeto não é mantido: não dependa dele.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'Configurar OpenClaw, Ollama e ClawBot',
        numberedItems: [
          'Instale o Ollama e baixe um modelo: `ollama pull qwen3.5:9b` (cerca de 6,6 GB).',
          'Instale o OpenClaw e escolha o modelo local: execute `openclaw onboard`, selecione Ollama e depois “Local only”. O atalho `ollama launch openclaw` faz o mesmo.',
          'Dê ao modelo um contexto de pelo menos 64.000 tokens, como o Ollama recomenda para agentes.',
          'Instale o plugin da Tencent: `npx -y @tencent-weixin/openclaw-weixin-cli install` (Node.js 22.13 ou mais recente; OpenClaw 2026.5.12 ou mais recente recomendado).',
          'Faça login: `openclaw channels login --channel openclaw-weixin`, leia o QR code com o WeChat e confirme.',
          'Reinicie com `openclaw gateway restart`, confira `openclaw channels status` e envie uma mensagem de teste.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'Aponte o OpenClaw para `http://127.0.0.1:11434` sem `/v1`. Segundo a documentação, o caminho compatível com OpenAI quebra as chamadas de ferramentas.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: 'Alternativa: CowAgent com um modelo local',
        content: [
          'O CowAgent, antes chatgpt-on-wechat, é instalado por script no Linux, macOS ou Windows e abre um console web em `http://localhost:9899`.',
          'Adicione um provedor personalizado com a API `http://localhost:11434/v1`, depois o WeChat em “Integrations” e leia o QR code.',
          'O QR code expira em cerca de 2 minutos e é renovado. As credenciais ficam em `~/.weixin_cow_credentials.json`; apague o arquivo para fazer login de novo.',
          'O bot só pode escrever por conta própria nas 24 horas seguintes à sua última mensagem.',
          '**Conta oficial do WeChat:** se você tiver uma, o CowAgent também oferece canais para Official Account e atendimento ao cliente do WeChat. Eles usam callbacks para o seu servidor em vez do QR code do ClawBot.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'API HTTP do Ollama: principais endpoints',
        content: [
          'O Ollama mantém um servidor REST local em `http://localhost:11434`. A API local não exige autenticação.',
          '**Gerar (um turno):** `POST /api/generate` com `model`, `prompt` e `stream: false` retorna `response` e `done`.',
          '**Chat (vários turnos):** `POST /api/chat` com `model` e uma lista `messages` de `role` e `content`; envie as mensagens anteriores para manter o contexto.',
          '**Listar modelos:** `GET /api/tags` retorna os modelos instalados e seus tamanhos.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'Qual modelo local e qual hardware usar',
        content: [
          'O **Qwen3.5 9B** é um bom começo para chinês e inglês: cerca de 6,6 GB, licença Apache 2.0 e suporte a ferramentas.',
          '**Máquinas modestas:** o Qwen3.5 4B ocupa de 3,3 a 4 GB. Espere respostas mais fracas em tarefas de várias etapas.',
          '**Memória:** um contexto de 64.000 tokens consome memória além do arquivo. Planeje 16 GB ou mais (estimativa nossa, não uma medição).',
          '**Computador sempre ligado:** um Mac mini com M6 parte de R$ 10.799 no Brasil com 16 GB. Um mini PC com Windows ou Linux também serve, porque nenhum caminho precisa do cliente de desktop do WeChat. Exemplos são o Minisforum UM890 Pro e o Beelink SER8.',
          '**Outras opções:** `qwen3:8b` (5,2 GB) e `qwen3:14b` (9,3 GB) são a geração anterior do Qwen; `deepseek-r1:8b` (5,2 GB, MIT) é o DeepSeek-R1-0528-Qwen3-8B, um modelo de raciocínio.',
          '**Início automático:** `openclaw gateway install` instala o gateway como serviço em segundo plano. Confira se o Ollama também inicia após reiniciar.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites, risco para a conta e segurança',
        content: [
          '**Sem grupos:** o plugin oficial aceita apenas conversas individuais.',
          '**A Tencent define as regras:** os termos do ClawBot permitem filtrar ou bloquear conteúdo, limitar os serviços de IA conectados e alterar ou encerrar o recurso.',
          '**Disponibilidade:** são os termos do Weixin. Não verificamos se toda conta internacional do WeChat recebe o plugin.',
          '**Hooks não oficiais:** a política do WeChat proíbe software de terceiros não autorizado que modifique ou interfira no WeChat; um hook pode colocar sua conta em risco.',
          '**Acesso do agente:** OpenClaw e CowAgent podem usar ferramentas no seu computador. Use um usuário separado e desative o que não precisar.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry e wcferry: situação atual',
        content: [
          'O repositório do WeChatFerry está arquivado desde 10 de julho de 2026. A última versão é a v39.5.2, de 28 de março de 2026, para o WeChat PC 3.9.12.51. O último pacote `wcferry` no PyPI, 39.6.0.0, é de 9 de julho de 2026.',
          'Ele se acopla a um cliente antigo do Windows e não suporta o WeChat 4.x. Funciona só no Windows e não suporta o WeChat para Mac.',
          'Em julho de 2026, advogados da Tencent pediram ao GitHub a remoção de uma ferramenta que decifrava bancos de dados do WeChat. A [notificação](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md) cita a proibição de software de terceiros não autorizado que modifique ou interfira no WeChat. Ela não menciona o WeChatFerry.',
          '**Se seu bot ainda usa:** migre para o caminho ClawBot. A automação de grupos não tem substituto nele.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade: o que fica local',
        content: [
          '**Local:** o modelo, a inferência e os arquivos de memória do agente ficam no seu computador, se você escolher um modelo local e desligar ferramentas em nuvem como a busca na web.',
          '**Não local:** as mensagens passam pelo WeChat. Segundo os termos do ClawBot, a Tencent não guarda entradas e saídas nos servidores, mas coleta IP, registros de operação e dados do aparelho.',
          '**Dados de outras pessoas:** se você tratar mensagens de terceiros, a LGPD, o RGPD ou a PIPL chinesa podem se aplicar, principalmente no uso empresarial. Isto não é orientação jurídica.',
          '**LGPD/RGPD:** se apenas o seu modelo local processa os pedidos, nenhum provedor de LLM atua como seu operador nessa etapa. O papel da Tencent e suas demais obrigações continuam.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O caminho ClawBot funciona no Mac?',
            a: 'Sim. OpenClaw e CowAgent rodam em macOS, Windows e Linux, e o login é feito lendo um QR code com o WeChat no celular.',
          },
          {
            q: 'O bot pode responder em grupos do WeChat?',
            a: 'Não pelo plugin oficial da Tencent, que declara apenas conversas individuais.',
          },
          {
            q: 'O WeChatFerry ainda é mantido?',
            a: 'Não. O repositório foi arquivado em 10 de julho de 2026 e é somente leitura.',
          },
          {
            q: 'Minhas mensagens são privadas com um modelo local?',
            a: 'A inferência acontece no seu computador, mas as mensagens passam pelo serviço WeChat da Tencent.',
          },
          {
            q: 'Minha conta será bloqueada?',
            a: 'O plugin oficial segue os termos da Tencent, que ainda permitem bloquear conteúdo ou suspender o recurso. Hooks não oficiais têm risco maior.',
          },
          {
            q: 'Qual modelo do Ollama usar para conversar em chinês?',
            a: 'Comece com o Qwen3.5 9B e compare com outros usando suas próprias mensagens.',
          },
          {
            q: 'Posso rodar isso em um notebook?',
            a: 'Sim, com cerca de 16 GB de memória para um modelo desse porte (estimativa nossa). O notebook precisa ficar ligado e ativo para o bot responder.',
          },
          {
            q: 'Como funcionam conversas com vários turnos?',
            a: 'OpenClaw e CowAgent guardam o histórico. Se você chamar o Ollama direto, envie as mensagens anteriores para `/api/chat`.',
          },
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[Tencent: plugin openclaw-weixin (MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[Termos do Weixin ClawBot, em chinês (cópia em repositório de terceiros)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent: canal do WeChat](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent: modelos personalizados e locais](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw: provedor Ollama](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama: tamanho do contexto](https://docs.ollama.com/context-length)',
          '[Ollama: Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Repositório do WeChatFerry](https://github.com/lich0821/WeChatFerry)',
          '[wcferry no PyPI](https://pypi.org/project/wcferry/)',
          '[Apple: loja Mac mini](https://www.apple.com/br/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — o agente do caminho oficial',
          '[Melhor mini PC para LLM local](/pt/prompt-bites/best-mini-pc-for-local-llm) — hardware sempre ligado',
          '[Agentes de IA local com MCP](/pt/power-local-llm/local-ai-agents-with-mcp) — adicione ferramentas',
          '[IA local atrás de um firewall](/pt/power-local-llm/local-ai-behind-firewall-offline-2026) — isolamento de rede e registros',
          '[Substituir o Zapier por agentes de IA locais](/pt/power-local-llm/replace-zapier-with-local-ai-agents) — fluxos de automação',
          '[Melhor modelo Qwen para programar](/pt/prompt-bites/best-qwen-model-for-coding) — como escolher um modelo Qwen de código',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-ar.webp',
    title: 'ربط WeChat بنموذج LLM محلي 2026: دليل ClawBot',
    seoTitle: 'WeChat مع LLM محلي عبر ClawBot: دليل 2026',
    intro: 'يمكنك من داخل WeChat محادثة نموذج يعمل على حاسوبك. منذ 2026 توجد طريقة تعتمد على إضافة ClawBot من Tencent نفسها، بينما أُرشف مشروع WeChatFerry، وهو أداة الربط على Windows التي تستخدمها أدلة قديمة كثيرة. يعالج نموذجك المحلي الطلبات، لكن كل رسالة تمر عبر WeChat.',
    metaDescription: 'اربط WeChat بنموذج LLM محلي عبر إضافة ClawBot من Tencent مع OpenClaw أو CowAgent وOllama. مشروع WeChatFerry مؤرشف منذ يوليو 2026. الإعداد والقيود.',
    twitterDescription: 'ربط WeChat بنموذج محلي في 2026: ‏ClawBot وOpenClaw أو CowAgent وOllama. مشروع WeChatFerry مؤرشف.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'WeChat مع LLM محلي',
    targetKeywords: [
      'wechat llm',
      'wechat نموذج محلي',
      'wechat ollama',
      'wechat clawbot',
      'wechatferry',
      'wechat llm محلي 2026',
      'wechat ollama تكامل',
      'بوت wechat ذكاء اصطناعي محلي',
      'wechatferry qwen3',
      'wechat llm python محلي',
    ],
    leadAnswerBlock: '**اربط WeChat بنموذج LLM محلي عبر إضافة ClawBot من Tencent: شغّل OpenClaw أو CowAgent على حاسوبك، ووجّهه إلى Ollama، ثم امسح رمز QR من WeChat. يعمل ذلك في المحادثات الفردية فقط. لا تبدأ روبوتًا جديدًا على WeChatFerry، فقد أُرشف مستودعه في ١٠ يوليو ٢٠٢٦.**',
    quickAnswerTop: {
      ar: {
        question: 'كيف أربط WeChat بنموذج LLM محلي؟',
        answer: 'شغّل Ollama بنموذج محلي، وثبّت OpenClaw مع إضافة Weixin من Tencent (أو CowAgent)، ثم سجّل الدخول بمسح رمز QR من WeChat. يعمل النموذج على حاسوبك، وتمر الرسائل عبر خوادم Tencent.',
        bullets: [
          'الطريقة الرسمية: إضافة ClawBot من Tencent للمحادثات الفردية',
          'تشغيل النموذج: ‏Ollama على حاسوبك',
          'WeChatFerry: مؤرشف، لا تبنِ عليه روبوتًا جديدًا',
          'الخصوصية: الاستدلال محلي، ونقل الرسائل ليس محليًا',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'لاستخدام نموذج محلي داخل WeChat، اربط Ollama بإضافة ClawBot من Tencent عبر OpenClaw أو CowAgent.',
      },
      {
        type: 'plain-terms',
        text: 'حاسوبك يشغّل الذكاء الاصطناعي، وWeChat ينقل الرسائل ذهابًا وإيابًا فقط.',
      },
    ],
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'tldr',
      },
      {
        label: 'مقارنة طرق ربط WeChat بنموذج LLM',
        anchor: 'integration-patterns',
      },
      {
        label: 'إعداد OpenClaw وOllama وClawBot',
        anchor: 'openclaw-setup',
      },
      {
        label: 'بديل: ‏CowAgent مع نموذج محلي',
        anchor: 'cowagent',
      },
      {
        label: 'واجهة Ollama HTTP API: أهم نقاط الوصول',
        anchor: 'ollama-bridge',
      },
      {
        label: 'أي نموذج محلي وأي عتاد',
        anchor: 'model-choice',
      },
      {
        label: 'القيود ومخاطر الحساب والأمان',
        anchor: 'limits',
      },
      {
        label: 'الحالة الراهنة لـ WeChatFerry وwcferry',
        anchor: 'wechatferry',
      },
      {
        label: 'الخصوصية: ما يبقى محليًا',
        anchor: 'privacy',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**لم يعد WeChatFerry يُصان:** أُرشف المستودع في ١٠ يوليو ٢٠٢٦.',
          'إضافة Weixin من Tencent الخاصة بـ OpenClaw مفتوحة المصدر (MIT) وتسجّل الدخول برمز QR.',
          'يستخدم CowAgent ‏(MIT) قناة WeChat نفسها ويتطلب WeChat 8.0.69 أو أحدث.',
          'المحادثات الفردية فقط: لا تعلن الإضافة الرسمية دعم المجموعات.',
          'النموذج المحلي يبقي الاستدلال على جهازك، لكن رسائل WeChat تمر عبر Tencent.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: 'مقارنة طرق ربط WeChat بنموذج LLM',
        content: [
          'اختر OpenClaw لإضافة Tencent الرسمية، أو CowAgent إن أردت لوحة تحكم في المتصفح. يُذكر WeChatFerry ليعرف مستخدموه حالته.',
        ],
        comparisonTable: {
          columns: [
            'الطريقة',
            'الوصف',
            'المحادثات',
            'آخر تحديث',
          ],
          rows: [
            {
              'الطريقة': 'OpenClaw + إضافة Weixin',
              'الوصف': 'إضافة القناة الرسمية من Tencent',
              'المحادثات': 'فردية فقط',
              'آخر تحديث': '٢٠ نوفمبر ٢٠٢٦',
            },
            {
              'الطريقة': 'CowAgent',
              'الوصف': 'وكيل مفتوح المصدر بلوحة ويب',
              'المحادثات': 'فردية فقط',
              'آخر تحديث': '١٤ ديسمبر ٢٠٢٦',
            },
            {
              'الطريقة': 'WeChatFerry',
              'الوصف': 'أداة ربط غير رسمية على Windows',
              'المحادثات': 'فردية ومجموعات',
              'آخر تحديث': '١٠ يوليو ٢٠٢٦ (مؤرشف)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'لم يتلقَّ WeChatFerry أي تحديث منذ ١٠ يوليو ٢٠٢٦ ومستودعه مؤرشف. المشروع غير مُصان، فلا تعتمد عليه.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'إعداد OpenClaw وOllama وClawBot',
        numberedItems: [
          'ثبّت Ollama ونزّل نموذجًا: `ollama pull qwen3.5:9b` (نحو 6.6 GB).',
          'ثبّت OpenClaw واختر النموذج المحلي: شغّل `openclaw onboard` ثم اختر Ollama وبعده «Local only». ويؤدي `ollama launch openclaw` الغرض نفسه.',
          'اضبط طول السياق على 64,000 رمز على الأقل، وهو ما يوصي به Ollama للوكلاء.',
          'ثبّت إضافة Tencent: ‏`npx -y @tencent-weixin/openclaw-weixin-cli install` (‏Node.js 22.13 أو أحدث، ويُفضّل OpenClaw 2026.5.12 أو أحدث).',
          'سجّل الدخول: `openclaw channels login --channel openclaw-weixin` ثم امسح رمز QR من WeChat وأكّد.',
          'أعد التشغيل بالأمر `openclaw gateway restart` وتحقق عبر `openclaw channels status` ثم أرسل رسالة تجريبية.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'وجّه OpenClaw إلى `http://127.0.0.1:11434` دون `/v1`. تذكر وثائقه أن المسار المتوافق مع OpenAI يعطّل استدعاء الأدوات.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: 'بديل: ‏CowAgent مع نموذج محلي',
        content: [
          'يُثبَّت CowAgent ‏(سابقًا chatgpt-on-wechat) بسكربت على Linux أو macOS أو Windows ويفتح لوحة ويب على `http://localhost:9899`.',
          'أضف مزوّد نماذج مخصصًا بعنوان `http://localhost:11434/v1`، ثم أضف WeChat من «Integrations» وامسح رمز QR.',
          'تنتهي صلاحية رمز الدخول بعد نحو دقيقتين ثم يتجدد. تُحفظ بيانات الدخول في `~/.weixin_cow_credentials.json`، واحذف الملف لتسجيل الدخول من جديد.',
          'لا يستطيع الروبوت المبادرة بالإرسال إلا خلال 24 ساعة من آخر رسالة منك.',
          '**حساب WeChat الرسمي:** إن كنت تدير حسابًا رسميًا، يوفر CowAgent أيضًا قناتي الحساب الرسمي وخدمة عملاء WeChat، وتعتمدان على استدعاءات إلى خادمك بدل رمز QR الخاص بـ ClawBot.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'واجهة Ollama HTTP API: أهم نقاط الوصول',
        content: [
          'يشغّل Ollama خادم REST محليًا على `http://localhost:11434`، ولا تتطلب الواجهة المحلية مصادقة.',
          '**التوليد (دور واحد):** يعيد `POST /api/generate` مع `model` و`prompt` و`stream: false` الحقلين `response` و`done`.',
          '**المحادثة (عدة أدوار):** أرسل إلى `POST /api/chat` الحقل `model` وقائمة `messages` من `role` و`content`، وضمّن الرسائل السابقة للحفاظ على السياق.',
          '**قائمة النماذج:** يعيد `GET /api/tags` النماذج المثبتة وأحجامها.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: 'أي نموذج محلي وأي عتاد',
        content: [
          '**Qwen3.5 9B** نقطة بداية مناسبة للمحادثة بالصينية والإنجليزية: نحو 6.6 GB، برخصة Apache 2.0، ويدعم الأدوات.',
          '**الأجهزة الأضعف:** يبلغ حجم Qwen3.5 4B نحو 3.3 إلى 4 GB، وتكون إجاباته أضعف في المهام متعددة الخطوات.',
          '**الذاكرة:** سياق من 64,000 رمز يستهلك ذاكرة إضافية فوق ملف النموذج. خطّط لـ 16 GB أو أكثر (تقديرنا وليس قياسًا).',
          '**حاسوب يعمل دائمًا:** يبدأ Mac mini بشريحة M6 من 899 دولارًا في الولايات المتحدة بذاكرة 16 GB. ويصلح أيضًا حاسوب مصغّر بنظام Windows أو Linux لأن الطريقتين لا تحتاجان عميل WeChat المكتبي. من أمثلتها Minisforum UM890 Pro وBeelink SER8.',
          '**خيارات أخرى:** ‏`qwen3:8b` ‏(5.2 GB) و`qwen3:14b` ‏(9.3 GB) من جيل Qwen السابق، و`deepseek-r1:8b` ‏(5.2 GB، رخصة MIT) هو نموذج الاستدلال DeepSeek-R1-0528-Qwen3-8B.',
          '**التشغيل التلقائي:** يثبّت `openclaw gateway install` البوابة كخدمة في الخلفية. تأكد من أن Ollama يعمل أيضًا بعد إعادة التشغيل.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'القيود ومخاطر الحساب والأمان',
        content: [
          '**لا مجموعات:** الإضافة الرسمية تدعم المحادثات الفردية فقط.',
          '**Tencent تضع القواعد:** تسمح شروط ClawBot لها بحجب المحتوى وتقييد خدمات الذكاء الاصطناعي المتصلة وتغيير الميزة أو إنهائها.',
          '**التوفر:** هذه شروط Weixin. لم نتأكد من حصول كل حساب WeChat دولي على الإضافة.',
          '**أدوات الربط غير الرسمية:** تحظر سياسة WeChat البرامج الخارجية غير المصرح بها التي تعدّل WeChat أو تتداخل معه، وقد تعرّض حسابك للخطر.',
          '**صلاحيات الوكيل:** يستطيع OpenClaw وCowAgent استخدام أدوات على حاسوبك. شغّلهما بحساب مستخدم منفصل وعطّل ما لا تحتاجه.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'الحالة الراهنة لـ WeChatFerry وwcferry',
        content: [
          'مستودع WeChatFerry مؤرشف منذ ١٠ يوليو ٢٠٢٦. آخر إصدار هو v39.5.2 بتاريخ ٢٨ مارس ٢٠٢٦ لنسخة WeChat PC 3.9.12.51. وآخر حزمة `wcferry` على PyPI هي 39.6.0.0 بتاريخ ٩ يوليو ٢٠٢٦.',
          'يرتبط بعميل Windows قديم ولا يدعم WeChat 4.x. يعمل على Windows فقط ولا يدعم WeChat لنظام Mac.',
          'في يوليو 2026 طلب محامو Tencent من GitHub إزالة أداة لفك تشفير قواعد بيانات WeChat. يقتبس [الإشعار](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md) حظر البرامج الخارجية غير المصرح بها التي تعدّل WeChat أو تتداخل معه، ولا يذكر WeChatFerry.',
          '**إن كان روبوتك لا يزال يعتمد عليه:** انتقل إلى طريقة ClawBot. لا بديل فيها لأتمتة المجموعات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية: ما يبقى محليًا',
        content: [
          '**محلي:** يبقى النموذج والاستدلال وملفات ذاكرة الوكيل على حاسوبك إذا اخترت نموذجًا محليًا وأوقفت الأدوات السحابية مثل البحث على الويب.',
          '**غير محلي:** تمر الرسائل عبر WeChat. تنص شروط ClawBot على أن Tencent لا تخزّن المدخلات والمخرجات على خوادمها، لكنها تجمع عنوان IP وسجلات العمليات ومعلومات الجهاز.',
          '**بيانات الآخرين:** عند معالجة رسائل غيرك قد تنطبق قوانين مثل PDPL في دول الخليج أو GDPR الأوروبي أو PIPL الصيني، خصوصًا في الاستخدام التجاري. هذا ليس استشارة قانونية.',
          '**GDPR:** إذا عالج نموذجك المحلي وحده الطلبات فلا يكون أي مزوّد LLM معالجًا لبياناتك في هذه الخطوة (المادة 28). ويبقى دور Tencent وبقية التزاماتك.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تعمل طريقة ClawBot على Mac؟',
            a: 'نعم. يعمل OpenClaw وCowAgent على macOS وWindows وLinux، ويتم الدخول بمسح رمز QR من WeChat على الهاتف.',
          },
          {
            q: 'هل يرد الروبوت في مجموعات WeChat؟',
            a: 'ليس عبر إضافة Tencent الرسمية، فهي تعلن المحادثات الفردية فقط.',
          },
          {
            q: 'هل ما زال WeChatFerry يُصان؟',
            a: 'لا. أُرشف المستودع في ١٠ يوليو ٢٠٢٦ وصار للقراءة فقط.',
          },
          {
            q: 'هل رسائلي خاصة مع نموذج محلي؟',
            a: 'يجري الاستدلال على حاسوبك، لكن الرسائل تمر عبر خدمة WeChat التابعة لـ Tencent.',
          },
          {
            q: 'هل سيُحظر حسابي؟',
            a: 'تتبع الإضافة الرسمية شروط Tencent التي تسمح مع ذلك بحجب المحتوى أو تعليق الميزة. أدوات الربط غير الرسمية أخطر.',
          },
          {
            q: 'أي نموذج في Ollama يناسب المحادثة بالصينية؟',
            a: 'ابدأ بـ Qwen3.5 9B وقارنه بغيره على رسائلك.',
          },
          {
            q: 'هل يمكن تشغيله على حاسوب محمول؟',
            a: 'نعم، بذاكرة نحو 16 GB لنموذج بهذا الحجم (تقديرنا). ويجب أن يبقى الحاسوب مشغلًا وغير خامل كي يرد الروبوت.',
          },
          {
            q: 'كيف تعمل المحادثات متعددة الأدوار؟',
            a: 'يحتفظ OpenClaw وCowAgent بسجل المحادثة. وإن استدعيت Ollama بنفسك فأرسل الرسائل السابقة إلى `/api/chat`.',
          },
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[Tencent: إضافة openclaw-weixin ‏(MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[شروط Weixin ClawBot بالصينية (نسخة في مستودع خارجي)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent: قناة WeChat](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent: النماذج المخصصة والمحلية](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw: مزوّد Ollama](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama: طول السياق](https://docs.ollama.com/context-length)',
          '[Ollama: Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[مستودع WeChatFerry](https://github.com/lich0821/WeChatFerry)',
          '[wcferry على PyPI](https://pypi.org/project/wcferry/)',
          '[Apple: متجر Mac mini](https://www.apple.com/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — الوكيل في الطريقة الرسمية',
          '[أفضل حاسوب مصغّر لنماذج LLM المحلية](/ar/prompt-bites/best-mini-pc-for-local-llm) — عتاد يعمل دائمًا',
          '[وكلاء الذكاء الاصطناعي المحلي مع MCP](/ar/power-local-llm/local-ai-agents-with-mcp) — أضف الأدوات',
          '[الذكاء الاصطناعي المحلي خلف جدار ناري](/ar/power-local-llm/local-ai-behind-firewall-offline-2026) — عزل الشبكة والسجلات',
          '[استبدال Zapier بوكلاء ذكاء اصطناعي محليين](/ar/power-local-llm/replace-zapier-with-local-ai-agents) — سير عمل الأتمتة',
          '[أفضل نموذج Qwen للبرمجة](/ar/prompt-bites/best-qwen-model-for-coding) — اختيار نموذج Qwen للبرمجة',
        ],
      },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/wechat-local-llm-integration-2026-overview-hero-ko.webp',
    title: '위챗과 로컬 LLM 연결 가이드 2026: ClawBot',
    seoTitle: '위챗 API 대신 ClawBot: 로컬 LLM 연결 (2026)',
    intro: '위챗 안에서 내 컴퓨터에서 실행되는 모델과 대화할 수 있습니다. 2026년부터는 텐센트의 ClawBot 플러그인을 쓰는 방법이 있고, 예전 가이드가 많이 쓰던 Windows 훅 WeChatFerry는 보관 처리되었습니다. 요청은 로컬 모델이 처리하지만 모든 메시지는 위챗을 거칩니다.',
    metaDescription: '텐센트의 ClawBot 플러그인과 OpenClaw 또는 CowAgent, Ollama로 위챗을 로컬 LLM에 연결합니다. WeChatFerry는 2026년 7월 보관 처리되었습니다. 설치와 제한.',
    twitterDescription: '2026년 위챗과 로컬 LLM: ClawBot, OpenClaw 또는 CowAgent, Ollama. WeChatFerry는 보관 처리됨.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: '위챗 로컬 LLM',
    targetKeywords: [
      '위챗 api',
      '위챗 로컬 llm',
      '위챗 봇',
      'wechat llm',
      'wechatferry',
      '위챗 ollama',
      '위챗 로컬 LLM 2026',
      '위챗 Ollama 통합',
      '위챗 봇 로컬 AI',
      'WeChatFerry Qwen3',
      '위챗 LLM Python 로컬',
    ],
    leadAnswerBlock: '**위챗을 로컬 LLM에 연결하려면 텐센트의 ClawBot 플러그인을 사용합니다. 컴퓨터에서 OpenClaw 또는 CowAgent를 실행해 Ollama에 연결하고 위챗으로 QR 코드를 스캔하면 됩니다. 1:1 대화만 지원합니다. WeChatFerry 저장소는 2026년 7월 10일에 보관 처리되었으므로 새 봇에는 쓰지 않는 것이 좋습니다.**',
    quickAnswerTop: {
      ko: {
        question: '위챗을 로컬 LLM에 어떻게 연결합니까?',
        answer: 'Ollama로 로컬 모델을 실행하고 OpenClaw와 텐센트 Weixin 플러그인(또는 CowAgent)을 설치한 뒤 위챗으로 QR 코드를 스캔해 로그인합니다. 모델은 내 컴퓨터에서 실행되고 메시지는 텐센트 서버를 거칩니다.',
        bullets: [
          '공식 방법: 텐센트 ClawBot 플러그인, 1:1 대화만',
          '모델 실행: 내 컴퓨터의 Ollama',
          'WeChatFerry: 보관 처리, 새 봇에 사용 금지 권장',
          '개인정보: 추론은 로컬, 메시지 전송은 아님',
        ],
        updatedDate: '2026-12',
      },
    },
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: '위챗에서 로컬 모델을 쓰려면 OpenClaw나 CowAgent로 Ollama를 텐센트 ClawBot 플러그인에 연결합니다.',
      },
      {
        type: 'plain-terms',
        text: 'AI는 내 컴퓨터에서 실행되고, 위챗은 메시지를 주고받는 통로일 뿐입니다.',
      },
    ],
    toc: [
      {
        label: '핵심 내용',
        anchor: 'tldr',
      },
      {
        label: '위챗과 LLM 연결 방법 비교',
        anchor: 'integration-patterns',
      },
      {
        label: 'OpenClaw, Ollama, ClawBot 설정 방법',
        anchor: 'openclaw-setup',
      },
      {
        label: '대안: CowAgent와 로컬 모델',
        anchor: 'cowagent',
      },
      {
        label: 'Ollama HTTP API 주요 엔드포인트',
        anchor: 'ollama-bridge',
      },
      {
        label: '로컬 모델과 하드웨어 선택',
        anchor: 'model-choice',
      },
      {
        label: '제한, 계정 위험, 보안',
        anchor: 'limits',
      },
      {
        label: 'WeChatFerry와 wcferry의 현재 상태',
        anchor: 'wechatferry',
      },
      {
        label: '개인정보: 로컬에 남는 것',
        anchor: 'privacy',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        isTldr: true,
        items: [
          '**WeChatFerry는 더 이상 관리되지 않습니다:** 저장소가 2026년 7월 10일에 보관 처리되었습니다.',
          '텐센트의 OpenClaw용 Weixin 플러그인은 오픈 소스(MIT)이며 QR 코드로 로그인합니다.',
          'CowAgent(MIT)도 같은 위챗 채널을 사용하며 위챗 8.0.69 이상이 필요합니다.',
          '1:1 대화만 지원: 공식 플러그인은 그룹 대화 지원을 명시하지 않습니다.',
          '로컬 모델은 추론을 내 하드웨어에 두지만, 위챗 메시지는 여전히 텐센트를 거칩니다.',
        ],
      },
      routes: {
        id: 'integration-patterns',
        title: '위챗과 LLM 연결 방법 비교',
        content: [
          '텐센트 공식 플러그인을 원하면 OpenClaw, 웹 콘솔이 필요하면 CowAgent가 적합합니다. WeChatFerry는 기존 사용자를 위해 상태를 표시합니다.',
        ],
        comparisonTable: {
          columns: [
            '방법',
            '설명',
            '대화 유형',
            '마지막 업데이트',
          ],
          rows: [
            {
              '방법': 'OpenClaw + Weixin 플러그인',
              '설명': '텐센트 공식 채널 플러그인',
              '대화 유형': '1:1만',
              '마지막 업데이트': '2026년 11월 20일',
            },
            {
              '방법': 'CowAgent',
              '설명': '웹 콘솔이 있는 오픈 소스 에이전트',
              '대화 유형': '1:1만',
              '마지막 업데이트': '2026년 12월 14일',
            },
            {
              '방법': 'WeChatFerry',
              '설명': '비공식 Windows 클라이언트 훅',
              '대화 유형': '1:1 및 그룹',
              '마지막 업데이트': '2026년 7월 10일 (보관됨)',
            },
          ],
        },
        callouts: [
          {
            type: 'warning',
            text: 'WeChatFerry는 2026년 7월 10일 이후 업데이트가 없고 저장소가 보관 처리되었습니다. 관리되지 않는 프로젝트이므로 의존하지 않아야 합니다.',
          },
        ],
      },
      openclawSetup: {
        id: 'openclaw-setup',
        title: 'OpenClaw, Ollama, ClawBot 설정 방법',
        numberedItems: [
          'Ollama를 설치하고 모델을 내려받습니다: `ollama pull qwen3.5:9b` (약 6.6GB).',
          'OpenClaw를 설치하고 로컬 모델을 선택합니다: `openclaw onboard`를 실행해 Ollama, 이어서 “Local only”를 고릅니다. `ollama launch openclaw`도 같습니다.',
          '컨텍스트 길이는 Ollama가 에이전트에 권장하는 64,000 토큰 이상으로 설정합니다.',
          '텐센트 플러그인을 설치합니다: `npx -y @tencent-weixin/openclaw-weixin-cli install` (Node.js 22.13 이상, OpenClaw 2026.5.12 이상 권장).',
          '로그인합니다: `openclaw channels login --channel openclaw-weixin` 실행 후 위챗으로 QR 코드를 스캔하고 확인합니다.',
          '`openclaw gateway restart`로 다시 시작하고 `openclaw channels status`를 확인한 뒤 테스트 메시지를 보냅니다.',
        ],
        codeBlock: 'ollama pull qwen3.5:9b\nopenclaw onboard\nnpx -y @tencent-weixin/openclaw-weixin-cli install\nopenclaw channels login --channel openclaw-weixin\nopenclaw gateway restart\nopenclaw channels status',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'note',
            text: 'OpenClaw 주소는 `/v1` 없이 `http://127.0.0.1:11434`로 지정해야 합니다. 문서에 따르면 OpenAI 호환 경로에서는 도구 호출이 깨집니다.',
          },
        ],
      },
      cowagent: {
        id: 'cowagent',
        title: '대안: CowAgent와 로컬 모델',
        content: [
          'CowAgent(이전 이름 chatgpt-on-wechat)는 Linux, macOS, Windows에 스크립트로 설치되며 `http://localhost:9899`에서 웹 콘솔이 열립니다.',
          'API 주소가 `http://localhost:11434/v1`인 사용자 지정 제공자를 추가한 뒤 “Integrations”에서 위챗을 추가하고 QR 코드를 스캔합니다.',
          'QR 코드는 약 2분 후 만료되어 새로 고쳐집니다. 인증 정보는 `~/.weixin_cow_credentials.json`에 저장되며 삭제하면 다시 로그인합니다.',
          '봇이 먼저 메시지를 보낼 수 있는 시간은 마지막 메시지 후 24시간 이내입니다.',
          '**위챗 공식 계정:** 운영 중이라면 CowAgent의 공식 계정 및 위챗 고객센터 채널도 있습니다. ClawBot QR 로그인 대신 서버 콜백을 사용합니다.',
        ],
        codeBlock: '# Linux / macOS\nbash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)\n# Windows (PowerShell)\nirm https://cdn.link-ai.tech/code/cow/run.ps1 | iex',
        codeLanguage: 'bash',
      },
      ollamaBridge: {
        id: 'ollama-bridge',
        title: 'Ollama HTTP API 주요 엔드포인트',
        content: [
          'Ollama는 `http://localhost:11434`에서 로컬 REST 서버를 실행합니다. 로컬 API에는 인증이 필요 없습니다.',
          '**생성(단일 턴):** `POST /api/generate`에 `model`, `prompt`, `stream: false`를 보내면 `response`와 `done`이 반환됩니다.',
          '**채팅(멀티 턴):** `POST /api/chat`에 `model`과 `role`, `content`로 된 `messages` 목록을 보냅니다. 맥락을 유지하려면 이전 메시지를 함께 보냅니다.',
          '**모델 목록:** `GET /api/tags`는 설치된 모델과 크기를 반환합니다.',
        ],
      },
      modelChoice: {
        id: 'model-choice',
        title: '로컬 모델과 하드웨어 선택',
        content: [
          '**Qwen3.5 9B**는 중국어와 영어 대화의 좋은 출발점입니다. 약 6.6GB, Apache 2.0 라이선스, 도구 사용 지원.',
          '**저사양 PC:** Qwen3.5 4B는 약 3.3~4GB입니다. 여러 단계 작업에서는 답변이 약해집니다.',
          '**메모리:** 64,000 토큰 컨텍스트는 모델 파일 외에 메모리를 더 씁니다. 16GB 이상을 권합니다(당사 추정치이며 측정값이 아님).',
          '**상시 가동 PC:** M6 Mac mini는 미국에서 16GB 기준 899달러부터입니다. 두 방법 모두 위챗 데스크톱 클라이언트가 필요 없어 Windows나 Linux 미니 PC도 사용할 수 있습니다. 예로 Minisforum UM890 Pro와 Beelink SER8이 있습니다.',
          '**다른 선택지:** `qwen3:8b`(5.2GB)와 `qwen3:14b`(9.3GB)는 이전 세대 Qwen이며, `deepseek-r1:8b`(5.2GB, MIT)는 추론 모델 DeepSeek-R1-0528-Qwen3-8B입니다.',
          '**자동 시작:** `openclaw gateway install`은 게이트웨이를 백그라운드 서비스로 설치합니다. 재부팅 후 Ollama도 시작되는지 확인해야 합니다.',
        ],
      },
      limits: {
        id: 'limits',
        title: '제한, 계정 위험, 보안',
        content: [
          '**그룹 대화 불가:** 공식 플러그인은 1:1 대화만 지원합니다.',
          '**규칙은 텐센트가 정함:** ClawBot 약관은 콘텐츠 차단, 연결 가능한 AI 서비스 제한, 기능 변경이나 종료를 허용합니다.',
          '**이용 가능 여부:** 약관은 Weixin 약관입니다. 모든 해외 위챗 계정에서 쓸 수 있는지는 확인하지 않았습니다.',
          '**비공식 훅:** 위챗 정책은 위챗을 변경하거나 방해하는 승인되지 않은 타사 소프트웨어를 금지하므로 계정이 위험해질 수 있습니다.',
          '**에이전트 권한:** OpenClaw와 CowAgent는 컴퓨터의 도구를 쓸 수 있습니다. 별도 사용자 계정에서 실행하고 불필요한 도구는 꺼야 합니다.',
        ],
      },
      wechatferry: {
        id: 'wechatferry',
        title: 'WeChatFerry와 wcferry의 현재 상태',
        content: [
          'WeChatFerry 저장소는 2026년 7월 10일부터 보관 상태입니다. 마지막 릴리스는 2026년 3월 28일의 v39.5.2이며 위챗 PC 3.9.12.51용입니다. PyPI의 마지막 `wcferry` 39.6.0.0은 2026년 7월 9일 배포본입니다.',
          '구형 Windows 클라이언트에 후킹하며 위챗 4.x는 지원하지 않습니다. Windows 전용이며 Mac용 위챗은 지원하지 않습니다.',
          '2026년 7월 텐센트 측 변호사는 GitHub에 위챗 데이터베이스 복호화 도구의 삭제를 요청했습니다. [통지문](https://github.com/github/dmca/blob/master/2026/07/2026-07-13-wechat-3.md)은 위챗을 변경하거나 방해하는 승인되지 않은 타사 소프트웨어 금지 조항을 인용합니다. WeChatFerry는 언급되지 않습니다.',
          '**아직 사용 중이라면:** ClawBot 방식으로 옮겨야 합니다. 그룹 자동화는 대체 수단이 없습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보: 로컬에 남는 것',
        content: [
          '**로컬:** 로컬 모델을 고르고 웹 검색 같은 클라우드 도구를 끄면 모델, 추론, 에이전트 메모리 파일은 내 컴퓨터에 남습니다.',
          '**로컬이 아닌 것:** 메시지는 위챗을 거칩니다. ClawBot 약관상 텐센트는 입력과 출력을 서버에 저장하지 않지만 IP 주소, 작업 기록, 기기 정보를 수집합니다.',
          '**타인의 데이터:** 다른 사람의 메시지를 처리하면 특히 업무용일 때 개인정보 보호법, 중국 PIPL, EU GDPR이 적용될 수 있습니다. 법률 자문이 아닙니다.',
          '**GDPR:** 프롬프트를 로컬 모델만 처리하면 그 단계에서는 LLM 제공업체가 수탁 처리자(제28조)가 되지 않습니다. 텐센트의 역할과 다른 의무는 그대로 남습니다.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'ClawBot 방식은 Mac에서도 작동합니까?',
            a: '그렇습니다. OpenClaw와 CowAgent는 macOS, Windows, Linux에서 실행되며 휴대폰 위챗으로 QR 코드를 스캔해 로그인합니다.',
          },
          {
            q: '봇이 위챗 그룹에서 답할 수 있습니까?',
            a: '텐센트 공식 플러그인으로는 불가능합니다. 1:1 대화만 지원합니다.',
          },
          {
            q: 'WeChatFerry는 아직 관리됩니까?',
            a: '그렇지 않습니다. 저장소는 2026년 7월 10일에 보관 처리되어 읽기 전용입니다.',
          },
          {
            q: '로컬 모델이면 메시지가 비공개입니까?',
            a: '추론은 내 컴퓨터에서 하지만 메시지는 텐센트의 위챗 서비스를 거칩니다.',
          },
          {
            q: '계정이 정지될 수 있습니까?',
            a: '공식 플러그인은 텐센트 약관을 따르지만 약관상 콘텐츠 차단이나 기능 중지가 가능합니다. 비공식 훅은 위험이 더 큽니다.',
          },
          {
            q: '중국어 대화에 어떤 Ollama 모델이 좋습니까?',
            a: 'Qwen3.5 9B로 시작해 자신의 메시지로 다른 모델과 비교하는 것이 좋습니다.',
          },
          {
            q: '노트북에서도 실행할 수 있습니까?',
            a: '이 정도 크기의 모델은 약 16GB 메모리로 실행할 수 있습니다(당사 추정). 봇이 답하려면 노트북이 켜져 있고 절전 상태가 아니어야 합니다.',
          },
          {
            q: '멀티 턴 대화는 어떻게 처리됩니까?',
            a: 'OpenClaw와 CowAgent가 대화 기록을 관리합니다. Ollama를 직접 호출한다면 이전 메시지를 `/api/chat`에 함께 보냅니다.',
          },
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[Tencent: openclaw-weixin 플러그인(MIT)](https://github.com/Tencent/openclaw-weixin)',
          '[Weixin ClawBot 약관, 중국어(제3자 저장소 사본)](https://github.com/hao-ji-xing/openclaw-weixin/blob/main/protocol.md)',
          '[CowAgent: 위챗 채널](https://docs.cowagent.ai/channels/weixin)',
          '[CowAgent: 사용자 지정 및 로컬 모델](https://github.com/zhayujie/CowAgent/blob/master/docs/models/custom.mdx)',
          '[OpenClaw: Ollama 제공자](https://docs.openclaw.ai/providers/ollama)',
          '[Ollama: 컨텍스트 길이](https://docs.ollama.com/context-length)',
          '[Ollama: Qwen3.5](https://ollama.com/library/qwen3.5)',
          '[WeChatFerry 저장소](https://github.com/lich0821/WeChatFerry)',
          '[PyPI의 wcferry](https://pypi.org/project/wcferry/)',
          '[Apple: Mac mini 구매 페이지](https://www.apple.com/shop/buy-mac/mac-mini)',
          '[Ollama API](https://docs.ollama.com/api/chat)',
          '[OpenClaw: gateway CLI](https://docs.openclaw.ai/cli/gateway)',
          '[Ollama: DeepSeek-R1](https://ollama.com/library/deepseek-r1:8b)',
          '[CowAgent: channels](https://docs.cowagent.ai/channels/index)',
        ],
      },
      relatedReading: {
        title: '관련 글',
        items: [
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 공식 방법의 에이전트',
          '[로컬 LLM용 미니 PC 추천](/ko/prompt-bites/best-mini-pc-for-local-llm) — 상시 가동 하드웨어',
          '[MCP로 만드는 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp) — 도구 추가하기',
          '[방화벽 뒤의 로컬 AI](/ko/power-local-llm/local-ai-behind-firewall-offline-2026) — 네트워크 격리와 로그',
          '[Zapier를 로컬 AI 에이전트로 대체하기](/ko/power-local-llm/replace-zapier-with-local-ai-agents) — 자동화 워크플로',
          '[코딩용 Qwen 모델 추천](/ko/prompt-bites/best-qwen-model-for-coding) — Qwen 코드 모델 고르기',
        ],
      },
    },
  },
}
