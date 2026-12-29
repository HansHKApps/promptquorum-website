import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-en.webp',
    title: 'Ollama vs LM Studio: Which Should You Pick?',
    dateModified: '2026-12-20',
    seoTitle: 'Ollama vs LM Studio (2026): Which Local Tool to Pick?',
    metaDescription: 'Ollama vs LM Studio compared: terminal and API or desktop app, ports 11434 and 1234, licences, Mac support, document chat and which one fits your work.',
    leadAnswerBlock: 'Choose Ollama if you work in a terminal or connect your own code to a local model. Choose LM Studio if you want to find, download and chat with models in one window. Running models on your own computer is free in both.',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing between Ollama and LM Studio',
    parentArticle: '/local-llms/ollama-vs-lm-studio',
    siblingBites: ['jan-vs-lm-studio', 'best-frontend-for-ollama', 'best-local-llm-reasoning-ui'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Ollama vs LM Studio: which should you pick?',
        answer: 'If you use a terminal and build with APIs, choose Ollama. If you prefer a GUI and just want to chat with models, use LM Studio. Both are free and run models locally.',
        bullets: [
          'Ollama: CLI-first with a desktop app, OpenAI-compatible API, optional cloud models',
          'LM Studio: desktop GUI with model browser, plus lms CLI and headless llmster',
          'Both run on Windows, Linux and Mac (LM Studio needs Apple Silicon on a Mac)',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Ollama vs LM Studio: Welches sollten Sie wählen?',
        answer: 'Wenn Sie ein Terminal nutzen und mit APIs entwickeln, wählen Sie Ollama. Wenn Sie eine grafische Oberfläche bevorzugen und einfach mit Modellen chatten möchten, nehmen Sie LM Studio. Beide sind kostenlos und führen Modelle lokal aus.',
        bullets: [
          'Ollama: CLI-first, OpenAI-kompatibler API, Entwicklertool',
          'LM Studio: Desktop-GUI, Drag-and-Drop-Modelle, einsteigerfreundlich',
          'Beide laufen auf Mac, Windows und Linux',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Ollama vs LM Studio : lequel choisir ?',
        answer: 'Si vous utilisez un terminal et développez avec des API, choisissez Ollama. Si vous préférez une interface graphique et souhaitez simplement discuter avec des modèles, utilisez LM Studio. Les deux sont gratuits et exécutent les modèles localement.',
        bullets: [
          'Ollama : CLI-first, API compatible OpenAI, outil pour développeurs',
          'LM Studio : interface graphique, modèles glisser-déposer, idéal pour débutants',
          'Les deux fonctionnent sur Mac, Windows et Linux',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'Ollama vs LM Studio：どちらを選ぶべきですか？',
        answer: 'ターミナルを使用してAPIで開発する場合はOllamaを選んでください。GUIを好み、モデルとチャットしたいだけならLM Studioを使用してください。両方とも無料でモデルをローカルで実行します。',
        bullets: [
          'Ollama：CLIファースト、OpenAI互換API、デベロッパーツール',
          'LM Studio：デスクトップGUI、ドラッグ＆ドロップでモデル追加、初心者向け',
          '両方ともMac、Windows、Linuxで動作',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'Ollama vs LM Studio：应该选哪个？',
        answer: '如果您使用终端并通过 API 开发，选 Ollama。如果您更喜欢图形界面，只想与模型聊天，使用 LM Studio。两者均免费且在本地运行模型。',
        bullets: [
          'Ollama：CLI 优先，OpenAI 兼容 API，开发者工具',
          'LM Studio：桌面图形界面，拖放模型，适合初学者',
          '两者均支持 Mac、Windows 和 Linux',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama installs as a desktop app and background service on port 11434 — the <code>ollama</code> CLI pulls and runs models, and any OpenAI-compatible client can query it',
          'LM Studio is a desktop GUI app from lmstudio.ai with a model browser and built-in chat, and it also ships the <code>lms</code> CLI and a headless <code>llmster</code> daemon',
          'Both run GGUF models on llama.cpp, and both can use MLX on Apple Silicon, so speed is close for the same model and quantization — measure on your own hardware',
        ],
      },
      body1: {
        title: 'Where Each Tool Wins',
        content: [
          '<strong>Ollama wins for developers: it integrates with Python and JavaScript apps via its OpenAI-compatible REST API, and runs as a native background service on Linux servers.</strong> LM Studio wins for beginners: its built-in model browser lets you download and chat with a model within minutes without touching a terminal.',
          'Both tools run GGUF models on llama.cpp, so the model itself behaves much the same. The choice is workflow, and the gap is narrower than it used to be: Ollama now ships a desktop app, and LM Studio ships a CLI and a headless daemon. The table below maps ten practical points.',
        ],
        columns: ['Feature', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Feature': 'Install method', 'Ollama': 'App installer or CLI (<code>brew install ollama</code>)', 'LM Studio': 'GUI installer (includes <code>lms</code> CLI)' },
          { 'Feature': 'Chat interface', 'Ollama': 'Desktop app + terminal (<code>ollama run</code>)', 'LM Studio': 'Built-in GUI + <code>lms chat</code>' },
          { 'Feature': 'API server', 'Ollama': 'REST, port 11434', 'LM Studio': 'REST, port 1234' },
          { 'Feature': 'Model management', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': 'Browse + click' },
          { 'Feature': 'Headless server', 'Ollama': 'Yes, native background service', 'LM Studio': 'Yes, <code>llmster</code> daemon (<code>lms daemon up</code>)' },
          { 'Feature': 'Cloud models', 'Ollama': 'Optional (sign-in, paid plans)', 'LM Studio': 'Optional paid plans; local use free' },
          { 'Feature': 'Best for', 'Ollama': 'Developers + servers', 'LM Studio': 'Beginners + chat use' },
          { 'Feature': 'Licence', 'Ollama': 'MIT, open source', 'LM Studio': 'Closed source; free at home and work' },
          { 'Feature': 'Mac support', 'Ollama': 'Apple Silicon; Intel Macs on CPU only', 'LM Studio': 'Apple Silicon only' },
          { 'Feature': 'Latest release (checked 20 Dec 2026)', 'Ollama': 'v0.40.25, 19 Dec 2026', 'LM Studio': '0.4.32, 19 Dec 2026' },
        ],
      },
      body2: {
        title: 'When to Use Both',
        content: [
          'You can run Ollama and LM Studio simultaneously. Use LM Studio to browse and test new models, then switch to Ollama once you know which model you want to integrate into a Python or JavaScript app.',
          'Ollama defaults to port 11434, LM Studio defaults to port 1234 — they don\'t conflict by default. If you\'ve customized either port, set the OLLAMA_HOST environment variable or change LM Studio\'s server port in Settings.',
          'Because both expose OpenAI-compatible endpoints, switching a client between them usually means changing only the base URL: <code>http://localhost:11434/v1</code> for Ollama or <code>http://localhost:1234/v1</code> for LM Studio.',
          'For the full guide covering installation, model selection, and performance tuning, see the <a href="/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio in-depth comparison</a>.',
        ],
      },
      snippetSection: {
        title: 'The difference in short',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama is a local model runner built around a command line and an API, while LM Studio is a desktop app for finding, downloading and chatting with local models.' },
          { type: 'plain-terms', text: 'With Ollama you type one command and other programs can talk to the model. With LM Studio you click through a window. In both, once a model is downloaded, you can chat with it on your own computer without an internet connection.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Ollama vs LM Studio',
        faqs: [
          {
            q: 'Can Ollama and LM Studio run at the same time?',
            a: 'Yes. Ollama defaults to port 11434, LM Studio defaults to port 1234, so they don\'t conflict by default. You only need to change a port if you\'ve customized one of them.',
          },
          {
            q: 'Which is faster — Ollama or LM Studio?',
            a: 'Close, because both run GGUF models on llama.cpp and can use MLX on Apple Silicon. Real differences depend on the model, quantization, context length and backend version, so benchmark on your own hardware instead of trusting a fixed percentage.',
          },
          {
            q: 'Does LM Studio have a command-line interface?',
            a: 'Yes. The <code>lms</code> CLI ships with LM Studio and is open source (MIT). It can chat, download and load models, and start the local server. For servers without a screen, the <code>llmster</code> daemon runs LM Studio headless (<code>lms daemon up</code>). Ollama is still the more CLI-centric of the two.',
          },
          {
            q: 'Are Ollama and LM Studio free?',
            a: 'Running local models on your own machine costs nothing in either. Cloud models are separate and paid: on 20 December 2026, <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> listed pay-per-token use plus Pro at $20 and Max at $100 a month, and <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> listed Bionic+ at $20 and Pro at $100 a month for its Bionic agent app.',
          },
          {
            q: 'Which is better for beginners, Ollama or LM Studio?',
            a: 'LM Studio is usually easier for a first try because you browse, download and chat in one window. Ollama is easy too if you are comfortable with one terminal command, and it is the better base once you want to connect apps or scripts.',
          },
          {
            q: 'Can I use Ollama without a GUI at all?',
            a: 'Yes. Ollama is designed for headless and server use. It runs as a systemd service on Linux, has no GUI dependencies, and can be paired with a browser-based chat UI if needed. See <a href="/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a> for a comparison of desktop GUI options.',
          },
          {
            q: 'What is Ollama, and what is LM Studio?',
            a: 'Both are programs that run language models on your own computer. Ollama is open-source (MIT) and is driven by commands, a desktop app and a local API. LM Studio is a closed-source desktop app with a built-in model browser, chat window and local server.',
          },
          {
            q: 'Can I use Ollama or LM Studio at work?',
            a: 'Yes for internal use. Ollama is MIT-licensed. Since 8 July 2025, companies have not needed a separate licence to use LM Studio at work; its <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">app terms</a> allow personal and internal business use and exclude offering it to others as a service. Each model you download has its own licence, so check that too.',
          },
          {
            q: 'Is the local API protected by a password?',
            a: 'Not by default. Ollama listens only on 127.0.0.1 unless you change <code>OLLAMA_HOST</code>, and its <a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">local API needs no authentication</a>. LM Studio can require <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">API tokens</a>, which is off until you switch it on. Do not open either port to the internet without a firewall, VPN or authenticating proxy.',
          },
          {
            q: 'Do both work with coding tools such as OpenCode or Claude Code?',
            a: 'Both offer OpenAI-compatible and Anthropic-compatible endpoints, so tools that accept a custom base URL can use them. Ollama also has a shortcut, <code>ollama launch opencode</code>. Whether a tool works well depends on the model and its context length, so test it first.',
          },
          {
            q: 'Which is better for chatting with my own documents?',
            a: 'LM Studio lets you <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">attach .docx, .pdf and .txt files</a> to a chat. The <a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">Ollama app for macOS and Windows</a> also accepts dragged-in text and PDF files. For very long documents, check that the context length is large enough.',
          },
          {
            q: 'Can I use the same model file in both?',
            a: 'Often yes, if it is a GGUF file. Ollama imports it with a <code>Modelfile</code> containing <code>FROM ./model.gguf</code> and <code>ollama create</code>. LM Studio uses <code>lms import ./model.gguf --copy</code>; without <code>--copy</code> the file is moved. Not every architecture or chat template carries over cleanly.',
          },
        ],
      },
      relatedReading: {
        title: 'Related reading',
        items: [
          '[Ollama vs LM Studio in-depth comparison](/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/prompt-bites/jan-vs-lm-studio)',
          '[Best frontend for Ollama](/prompt-bites/best-frontend-for-ollama)',
          '[Is LM Studio Safe? Privacy, Security Flaws and Settings](/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Ollama releases](https://github.com/ollama/ollama/releases)',
          '[Ollama FAQ: port, network and cloud settings](https://docs.ollama.com/faq)',
          '[Ollama pricing](https://ollama.com/pricing)',
          '[LM Studio changelog](https://lmstudio.ai/changelog/lmstudio)',
          '[LM Studio system requirements](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio pricing](https://lmstudio.ai/pricing)',
          '[LM Studio free for work](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-de.webp',
    title: 'Ollama vs LM Studio: Welches sollten Sie wählen?',
    seoTitle: 'Ollama vs. LM Studio 2026: Welches lokale KI-Tool?',
    metaDescription: 'Ollama oder LM Studio? Terminal und API oder Desktop-App, Ports 11434 und 1234, Lizenzen, Mac-Unterstützung, Dokumenten-Chat und wann welches Tool passt.',
    leadAnswerBlock: 'Wählen Sie Ollama, wenn Sie im Terminal arbeiten oder eigenen Code an ein lokales Modell anbinden. Wählen Sie LM Studio, wenn Sie Modelle in einem Fenster suchen, laden und nutzen möchten. Lokal ausgeführt sind beide kostenlos.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    quickAnswerTop: {
      de: {
        question: 'Ollama vs LM Studio: Welches sollten Sie wählen?',
        answer: 'Wenn Sie ein Terminal nutzen und mit APIs entwickeln, wählen Sie Ollama. Wenn Sie eine grafische Oberfläche bevorzugen und einfach mit Modellen chatten möchten, nehmen Sie LM Studio. Beide sind kostenlos und führen Modelle lokal aus.',
        bullets: [
          'Ollama: CLI-first mit Desktop-App, OpenAI-kompatible API, optionale Cloud-Modelle',
          'LM Studio: Desktop-GUI mit Modellbrowser, dazu lms-CLI und headless llmster',
          'Beide laufen auf Windows, Linux und Mac (LM Studio braucht am Mac Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama wird als Desktop-App und Hintergrunddienst auf Port 11434 installiert — die <code>ollama</code>-CLI lädt und startet Modelle, und jeder OpenAI-kompatible Client kann den Dienst abfragen',
          'LM Studio ist eine Desktop-GUI-App von lmstudio.ai mit Modellbrowser und integriertem Chat und liefert zusätzlich die <code>lms</code>-CLI und einen headless <code>llmster</code>-Daemon mit',
          'Beide führen GGUF-Modelle mit llama.cpp aus und können auf Apple Silicon MLX nutzen, daher ist die Geschwindigkeit für dasselbe Modell und dieselbe Quantisierung ähnlich — messen Sie auf Ihrer eigenen Hardware',
        ],
      },
      body1: {
        title: 'Wo jedes Tool punktet',
        content: [
          '<strong>Ollama punktet für Entwickler: Es lässt sich über die OpenAI-kompatible REST-API in Python- und JavaScript-Apps einbinden und läuft auf Linux-Servern als nativer Hintergrunddienst.</strong> LM Studio punktet für Einsteiger: Der integrierte Modellbrowser erlaubt es, ein Modell innerhalb weniger Minuten herunterzuladen und zu nutzen, ohne ein Terminal anzufassen.',
          'Beide Tools führen GGUF-Modelle mit llama.cpp aus, daher verhält sich das Modell selbst ähnlich. Die Wahl ist eine Workflow-Frage, und der Abstand ist kleiner als früher: Ollama bringt inzwischen eine Desktop-App mit, LM Studio eine CLI und einen headless Daemon. Die folgende Tabelle ordnet zehn praktische Punkte zu.',
        ],
        columns: ['Funktion', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Funktion': 'Installationsmethode', 'Ollama': 'App-Installer oder CLI (<code>brew install ollama</code>)', 'LM Studio': 'GUI-Installer (inkl. <code>lms</code>-CLI)' },
          { 'Funktion': 'Chat-Oberfläche', 'Ollama': 'Desktop-App + Terminal (<code>ollama run</code>)', 'LM Studio': 'Integrierte GUI + <code>lms chat</code>' },
          { 'Funktion': 'API-Server', 'Ollama': 'REST, port 11434', 'LM Studio': 'REST, port 1234' },
          { 'Funktion': 'Modellverwaltung', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': 'Durchsuchen + Klick' },
          { 'Funktion': 'Headless-Server', 'Ollama': 'Ja, nativer Hintergrunddienst', 'LM Studio': 'Ja, <code>llmster</code>-Daemon (<code>lms daemon up</code>)' },
          { 'Funktion': 'Cloud-Modelle', 'Ollama': 'Optional (Anmeldung, bezahlte Tarife)', 'LM Studio': 'Optionale bezahlte Tarife; lokale Nutzung kostenlos' },
          { 'Funktion': 'Am besten für', 'Ollama': 'Entwickler + Server', 'LM Studio': 'Einsteiger + Chat-Nutzung' },
          { 'Funktion': 'Lizenz', 'Ollama': 'MIT, Open Source', 'LM Studio': 'Closed Source; privat und beruflich gratis' },
          { 'Funktion': 'Mac-Unterstützung', 'Ollama': 'Apple Silicon; Intel-Macs nur per CPU', 'LM Studio': 'Nur Apple Silicon' },
          { 'Funktion': 'Letzte Version (Stand 20.12.2026)', 'Ollama': 'v0.40.25, 19.12.2026', 'LM Studio': '0.4.32, 19.12.2026' },
        ],
      },
      body2: {
        title: 'Wenn man beide verwenden sollte',
        content: [
          'Sie können Ollama und LM Studio gleichzeitig ausführen. Verwenden Sie LM Studio zum Durchsuchen und Testen neuer Modelle, und wechseln Sie dann zu Ollama, sobald Sie wissen, welches Modell Sie in eine Python- oder JavaScript-App integrieren möchten.',
          'Ollama verwendet standardmäßig Port 11434, LM Studio verwendet standardmäßig Port 1234 — sie kollidieren standardmäßig nicht. Wenn Sie einen der Ports angepasst haben, setzen Sie die Umgebungsvariable OLLAMA_HOST oder ändern Sie den Server-Port von LM Studio in den Einstellungen.',
          'Da beide OpenAI-kompatible Endpunkte bereitstellen, genügt zum Wechseln eines Clients meist die Änderung der Basis-URL: <code>http://localhost:11434/v1</code> für Ollama oder <code>http://localhost:1234/v1</code> für LM Studio.',
          'Den vollständigen Leitfaden zu Installation, Modellauswahl und Performance-Optimierung finden Sie im <a href="/de/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio Vertiefungsvergleich</a>.',
        ],
      },
      snippetSection: {
        title: 'Der Unterschied in Kürze',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama ist eine lokale Modell-Laufzeit rund um Befehlszeile und API, LM Studio ist eine Desktop-App zum Suchen, Herunterladen und Chatten mit lokalen Modellen.' },
          { type: 'plain-terms', text: 'Bei Ollama tippen Sie einen Befehl, und andere Programme können mit dem Modell sprechen. Bei LM Studio klicken Sie sich durch ein Fenster. Bei beiden gilt: Ist das Modell einmal geladen, können Sie auf Ihrem Rechner ohne Internetverbindung chatten.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Ollama vs LM Studio',
        faqs: [
          {
            q: 'Können Ollama und LM Studio gleichzeitig laufen?',
            a: 'Ja. Ollama verwendet standardmäßig Port 11434, LM Studio verwendet standardmäßig Port 1234, daher kollidieren sie standardmäßig nicht. Sie müssen nur einen Port ändern, wenn Sie einen davon angepasst haben.',
          },
          {
            q: 'Was ist schneller — Ollama oder LM Studio?',
            a: 'Ähnlich, denn beide führen GGUF-Modelle mit llama.cpp aus und können auf Apple Silicon MLX nutzen. Echte Unterschiede hängen von Modell, Quantisierung, Kontextlänge und Backend-Version ab — messen Sie auf Ihrer eigenen Hardware, statt sich auf einen festen Prozentwert zu verlassen.',
          },
          {
            q: 'Hat LM Studio eine Befehlszeilenschnittstelle?',
            a: 'Ja. Die <code>lms</code>-CLI wird mit LM Studio ausgeliefert und ist Open Source (MIT). Sie kann chatten, Modelle herunterladen und laden und den lokalen Server starten. Für Server ohne Bildschirm führt der <code>llmster</code>-Daemon LM Studio headless aus (<code>lms daemon up</code>). Ollama bleibt die stärker CLI-zentrierte Lösung.',
          },
          {
            q: 'Sind Ollama und LM Studio kostenlos?',
            a: 'Lokale Modelle auf dem eigenen Rechner kosten bei beiden nichts. Cloud-Modelle sind separat und kostenpflichtig: Am 20.12.2026 nannte <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> Abrechnung pro Token sowie Pro für 20 US-Dollar und Max für 100 US-Dollar im Monat, <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> Bionic+ für 20 und Pro für 100 US-Dollar im Monat für die Agenten-App Bionic.',
          },
          {
            q: 'Was ist für Einsteiger besser, Ollama oder LM Studio?',
            a: 'LM Studio ist für den ersten Versuch meist einfacher, weil Sie in einem Fenster suchen, herunterladen und chatten. Ollama ist ebenfalls einfach, wenn Sie mit einem Terminalbefehl zurechtkommen, und die bessere Basis, sobald Sie Apps oder Skripte anbinden möchten.',
          },
          {
            q: 'Kann ich Ollama vollständig ohne GUI verwenden?',
            a: 'Ja. Ollama ist für den headless- und Server-Einsatz konzipiert. Es läuft als systemd-Dienst unter Linux, hat keine GUI-Abhängigkeiten und kann bei Bedarf mit einer browserbasierten Chat-UI kombiniert werden. Siehe <a href="/de/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a> für einen Vergleich von Desktop-GUI-Optionen.',
          },
          {
            q: 'Was ist Ollama und was ist LM Studio?',
            a: 'Beide Programme führen Sprachmodelle auf Ihrem eigenen Rechner aus. Ollama ist Open Source (MIT) und wird über Befehle, eine Desktop-App und eine lokale API genutzt. LM Studio ist eine Desktop-App ohne offenen Quellcode mit Modellbrowser, Chatfenster und lokalem Server.',
          },
          {
            q: 'Ist LM Studio Open Source und darf ich es in der Firma nutzen?',
            a: 'LM Studio ist nicht Open Source; nur die <code>lms</code>-CLI steht unter MIT. Seit dem 8. Juli 2025 ist die App auch für die Arbeit kostenlos. Die <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">Nutzungsbedingungen</a> erlauben private und interne geschäftliche Nutzung, aber kein Angebot als Dienst für Dritte. Ollama steht unter MIT. Jedes Modell hat zudem eine eigene Lizenz.',
          },
          {
            q: 'Ist die lokale API durch ein Passwort geschützt?',
            a: 'Standardmäßig nicht. Ollama lauscht nur auf 127.0.0.1, solange Sie <code>OLLAMA_HOST</code> nicht ändern, und die <a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">lokale API verlangt keine Anmeldung</a>. LM Studio kann <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">API-Tokens</a> verlangen; diese Option ist zunächst aus. Öffnen Sie keinen der Ports ohne Firewall, VPN oder Proxy mit Anmeldung ins Internet.',
          },
          {
            q: 'Funktionieren beide mit Coding-Tools wie OpenCode oder Claude Code?',
            a: 'Beide bieten OpenAI- und Anthropic-kompatible Endpunkte, sodass Tools mit frei wählbarer Basis-URL sie nutzen können. Ollama hat zusätzlich die Abkürzung <code>ollama launch opencode</code>. Wie gut ein Tool arbeitet, hängt von Modell und Kontextlänge ab; testen Sie es vorher.',
          },
          {
            q: 'Was eignet sich besser für Chats mit eigenen Dokumenten?',
            a: 'In LM Studio können Sie <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">.docx-, .pdf- und .txt-Dateien</a> an einen Chat anhängen. Die <a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">Ollama-App für macOS und Windows</a> nimmt ebenfalls Text- und PDF-Dateien per Drag-and-Drop an. Bei sehr langen Dokumenten sollte die Kontextlänge ausreichen.',
          },
          {
            q: 'Kann ich dieselbe Modelldatei in beiden nutzen?',
            a: 'Oft ja, wenn es eine GGUF-Datei ist. Ollama importiert sie über ein <code>Modelfile</code> mit <code>FROM ./model.gguf</code> und <code>ollama create</code>. LM Studio nutzt <code>lms import ./model.gguf --copy</code>; ohne <code>--copy</code> wird die Datei verschoben. Nicht jede Architektur und Chat-Vorlage lässt sich sauber übernehmen.',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterlesen',
        items: [
          '[Ausführlicher Vergleich Ollama vs. LM Studio](/de/local-llms/ollama-vs-lm-studio)',
          '[Jan vs. LM Studio](/de/prompt-bites/jan-vs-lm-studio)',
          '[Bestes Frontend für Ollama](/de/prompt-bites/best-frontend-for-ollama)',
          '[Ist LM Studio sicher? Datenschutz, Lücken, Einstellungen](/de/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[Ollama-Releases](https://github.com/ollama/ollama/releases)',
          '[Ollama-FAQ: Port, Netzwerk und Cloud](https://docs.ollama.com/faq)',
          '[Ollama-Preise](https://ollama.com/pricing)',
          '[LM-Studio-Changelog](https://lmstudio.ai/changelog/lmstudio)',
          '[LM-Studio-Systemanforderungen](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM-Studio-Preise](https://lmstudio.ai/pricing)',
          '[LM Studio: kostenlos für die Arbeit](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-fr.webp',
    title: 'Ollama vs LM Studio : lequel choisir ?',
    seoTitle: 'Ollama vs LM Studio 2026 : quel outil local choisir ?',
    metaDescription: 'Ollama ou LM Studio ? Terminal et API ou application de bureau, ports 11434 et 1234, licences, compatibilité Mac, chat sur vos documents : le bon choix.',
    leadAnswerBlock: 'Choisissez Ollama si vous travaillez au terminal ou reliez votre propre code à un modèle local. Choisissez LM Studio pour chercher, télécharger et utiliser des modèles dans une seule fenêtre. En local, les deux sont gratuits.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    quickAnswerTop: {
      fr: {
        question: 'Ollama vs LM Studio : lequel choisir ?',
        answer: 'Si vous utilisez un terminal et développez avec des API, choisissez Ollama. Si vous préférez une interface graphique et souhaitez simplement discuter avec des modèles, utilisez LM Studio. Les deux sont gratuits et exécutent les modèles localement.',
        bullets: [
          'Ollama : CLI-first avec application de bureau, API compatible OpenAI, modèles cloud en option',
          'LM Studio : interface graphique avec navigateur de modèles, plus CLI lms et llmster sans interface',
          'Les deux tournent sous Windows, Linux et Mac (LM Studio exige Apple Silicon sur Mac)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama s\'installe comme application de bureau et service en arrière-plan sur le port 11434 — la CLI <code>ollama</code> télécharge et exécute les modèles, et tout client compatible OpenAI peut l\'interroger',
          'LM Studio est une application de bureau de lmstudio.ai avec navigateur de modèles et chat intégré, et fournit aussi la CLI <code>lms</code> et un démon <code>llmster</code> sans interface',
          'Les deux exécutent des modèles GGUF avec llama.cpp et peuvent utiliser MLX sur Apple Silicon ; la vitesse est donc proche pour le même modèle et la même quantification — mesurez sur votre propre matériel',
        ],
      },
      body1: {
        title: 'Où chaque outil excelle',
        content: [
          '<strong>Ollama l\'emporte pour les développeurs : il s\'intègre aux applications Python et JavaScript via son API REST compatible OpenAI et tourne comme service natif en arrière-plan sur les serveurs Linux.</strong> LM Studio l\'emporte pour les débutants : son navigateur de modèles intégré permet de télécharger un modèle et de discuter avec lui en quelques minutes, sans toucher au terminal.',
          'Les deux outils exécutent des modèles GGUF avec llama.cpp, le modèle se comporte donc à peu près de la même façon. Le choix porte sur le flux de travail, et l\'écart est plus faible qu\'avant : Ollama propose désormais une application de bureau, et LM Studio une CLI et un démon sans interface. Le tableau ci-dessous couvre dix points pratiques.',
        ],
        columns: ['Fonctionnalité', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Fonctionnalité': 'Méthode d\'installation', 'Ollama': 'Installateur d\'application ou CLI (<code>brew install ollama</code>)', 'LM Studio': 'Installateur graphique (CLI <code>lms</code> incluse)' },
          { 'Fonctionnalité': 'Interface de chat', 'Ollama': 'Application de bureau + terminal (<code>ollama run</code>)', 'LM Studio': 'Interface intégrée + <code>lms chat</code>' },
          { 'Fonctionnalité': 'Serveur API', 'Ollama': 'REST, port 11434', 'LM Studio': 'REST, port 1234' },
          { 'Fonctionnalité': 'Gestion des modèles', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': 'Parcourir + clic' },
          { 'Fonctionnalité': 'Serveur sans interface', 'Ollama': 'Oui, service natif en arrière-plan', 'LM Studio': 'Oui, démon <code>llmster</code> (<code>lms daemon up</code>)' },
          { 'Fonctionnalité': 'Modèles cloud', 'Ollama': 'En option (connexion, offres payantes)', 'LM Studio': 'Offres payantes en option ; usage local gratuit' },
          { 'Fonctionnalité': 'Idéal pour', 'Ollama': 'Développeurs + serveurs', 'LM Studio': 'Débutants + utilisation chat' },
          { 'Fonctionnalité': 'Licence', 'Ollama': 'MIT, open source', 'LM Studio': 'Code fermé ; gratuit à domicile et au travail' },
          { 'Fonctionnalité': 'Compatibilité Mac', 'Ollama': 'Apple Silicon ; Mac Intel sur CPU seul', 'LM Studio': 'Apple Silicon uniquement' },
          { 'Fonctionnalité': 'Dernière version (au 20/12/2026)', 'Ollama': 'v0.40.25, 19/12/2026', 'LM Studio': '0.4.32, 19/12/2026' },
        ],
      },
      body2: {
        title: 'Quand utiliser les deux',
        content: [
          'Vous pouvez exécuter Ollama et LM Studio simultanément. Utilisez LM Studio pour parcourir et tester de nouveaux modèles, puis passez à Ollama une fois que vous savez quel modèle vous souhaitez intégrer dans une application Python ou JavaScript.',
          'Ollama utilise par défaut le port 11434, LM Studio utilise par défaut le port 1234 — ils n\'entrent pas en conflit par défaut. Si vous avez personnalisé l\'un ou l\'autre port, définissez la variable d\'environnement OLLAMA_HOST ou modifiez le port serveur de LM Studio dans les Paramètres.',
          'Comme les deux exposent des points de terminaison compatibles OpenAI, passer un client de l\'un à l\'autre revient généralement à changer l\'URL de base : <code>http://localhost:11434/v1</code> pour Ollama ou <code>http://localhost:1234/v1</code> pour LM Studio.',
          'Pour le guide complet couvrant l\'installation, la sélection de modèles et l\'optimisation des performances, consultez la <a href="/fr/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">comparaison approfondie Ollama vs LM Studio</a>.',
        ],
      },
      snippetSection: {
        title: 'La différence en bref',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama est un moteur de modèles local centré sur la ligne de commande et une API, tandis que LM Studio est une application de bureau pour chercher, télécharger et utiliser des modèles locaux.' },
          { type: 'plain-terms', text: 'Avec Ollama, vous tapez une commande et d\'autres programmes peuvent parler au modèle. Avec LM Studio, tout se fait en cliquant dans une fenêtre. Dans les deux cas, une fois le modèle téléchargé, vous pouvez discuter sur votre ordinateur sans connexion internet.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Ollama vs LM Studio',
        faqs: [
          {
            q: 'Ollama et LM Studio peuvent-ils fonctionner en même temps ?',
            a: 'Oui. Ollama utilise par défaut le port 11434, LM Studio utilise par défaut le port 1234, donc ils n\'entrent pas en conflit par défaut. Vous n\'avez besoin de changer un port que si vous en avez personnalisé un.',
          },
          {
            q: 'Lequel est plus rapide — Ollama ou LM Studio ?',
            a: 'Proche, car les deux exécutent des modèles GGUF avec llama.cpp et peuvent utiliser MLX sur Apple Silicon. Les écarts réels dépendent du modèle, de la quantification, de la longueur de contexte et de la version du moteur : mesurez sur votre propre matériel plutôt que de vous fier à un pourcentage fixe.',
          },
          {
            q: 'LM Studio dispose-t-il d\'une interface en ligne de commande ?',
            a: 'Oui. La CLI <code>lms</code> est fournie avec LM Studio et est open source (MIT). Elle permet de discuter, de télécharger et charger des modèles et de démarrer le serveur local. Pour les serveurs sans écran, le démon <code>llmster</code> exécute LM Studio sans interface (<code>lms daemon up</code>). Ollama reste le plus orienté CLI des deux.',
          },
          {
            q: 'Ollama et LM Studio sont-ils gratuits ?',
            a: 'Exécuter des modèles locaux sur votre machine ne coûte rien avec les deux. Les modèles cloud sont distincts et payants : au 20/12/2026, <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> affichait la facturation au token ainsi que Pro à 20 $ et Max à 100 $ par mois, et <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> Bionic+ à 20 $ et Pro à 100 $ par mois pour son application agent Bionic.',
          },
          {
            q: 'Ollama ou LM Studio : lequel est le mieux pour débuter ?',
            a: 'LM Studio est généralement plus simple pour un premier essai, car on cherche, télécharge et discute dans une seule fenêtre. Ollama est aussi simple si vous êtes à l\'aise avec une commande de terminal, et c\'est la meilleure base dès que vous voulez connecter des applications ou des scripts.',
          },
          {
            q: 'Puis-je utiliser Ollama sans aucune interface graphique ?',
            a: 'Oui. Ollama est conçu pour une utilisation sans interface et serveur. Il fonctionne comme un service systemd sous Linux, n\'a aucune dépendance GUI et peut être associé à une interface de chat dans le navigateur si nécessaire. Voir <a href="/fr/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a> pour une comparaison des options d\'interface graphique de bureau.',
          },
          {
            q: 'Qu\'est-ce qu\'Ollama, et qu\'est-ce que LM Studio ?',
            a: 'Ce sont deux programmes qui exécutent des modèles de langage sur votre ordinateur. Ollama est open source (MIT) et se pilote par commandes, application de bureau et API locale. LM Studio est une application de bureau à code fermé avec navigateur de modèles, fenêtre de chat et serveur local.',
          },
          {
            q: 'Peut-on utiliser Ollama ou LM Studio au travail ?',
            a: 'Oui pour un usage interne. Ollama est sous licence MIT. LM Studio est gratuit au travail depuis le 8 juillet 2025 ; ses <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">conditions d\'utilisation</a> autorisent l\'usage personnel et interne à l\'entreprise, mais excluent de le proposer comme service à des tiers. Chaque modèle a aussi sa propre licence.',
          },
          {
            q: 'L\'API locale est-elle protégée par un mot de passe ?',
            a: 'Pas par défaut. Ollama n\'écoute que sur 127.0.0.1 tant que vous ne changez pas <code>OLLAMA_HOST</code>, et son <a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">API locale ne demande aucune authentification</a>. LM Studio peut exiger des <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">jetons d\'API</a>, option désactivée au départ. N\'ouvrez aucun de ces ports sur internet sans pare-feu, VPN ou proxy avec authentification.',
          },
          {
            q: 'Fonctionnent-ils avec des outils de code comme OpenCode ou Claude Code ?',
            a: 'Les deux proposent des points de terminaison compatibles OpenAI et Anthropic : les outils acceptant une URL de base personnalisée peuvent les utiliser. Ollama ajoute le raccourci <code>ollama launch opencode</code>. Le résultat dépend du modèle et de la longueur de contexte : testez d\'abord.',
          },
          {
            q: 'Lequel choisir pour discuter avec mes documents ?',
            a: 'LM Studio permet de <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">joindre des fichiers .docx, .pdf et .txt</a> à un chat. L\'<a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">application Ollama pour macOS et Windows</a> accepte aussi des fichiers texte et PDF glissés-déposés. Pour de très longs documents, vérifiez que la longueur de contexte suffit.',
          },
          {
            q: 'Peut-on utiliser le même fichier de modèle dans les deux ?',
            a: 'Souvent oui s\'il s\'agit d\'un fichier GGUF. Ollama l\'importe avec un <code>Modelfile</code> contenant <code>FROM ./model.gguf</code> puis <code>ollama create</code>. LM Studio utilise <code>lms import ./model.gguf --copy</code> ; sans <code>--copy</code>, le fichier est déplacé. Toutes les architectures et tous les gabarits de chat ne se transfèrent pas proprement.',
          },
        ],
      },
      relatedReading: {
        title: 'À lire aussi',
        items: [
          '[Comparatif détaillé Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/fr/prompt-bites/jan-vs-lm-studio)',
          '[Meilleure interface pour Ollama](/fr/prompt-bites/best-frontend-for-ollama)',
          '[LM Studio est-il sûr ? Confidentialité, failles et réglages](/fr/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Versions d\'Ollama](https://github.com/ollama/ollama/releases)',
          '[FAQ Ollama : port, réseau et cloud](https://docs.ollama.com/faq)',
          '[Tarifs Ollama](https://ollama.com/pricing)',
          '[Journal des versions de LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[Configuration requise de LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[Tarifs LM Studio](https://lmstudio.ai/pricing)',
          '[LM Studio gratuit au travail](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-ja.webp',
    title: 'Ollama vs LM Studio：どちらを選ぶべきですか？',
    seoTitle: 'Ollama vs LM Studio 2026：違いと選び方',
    metaDescription: 'OllamaとLM Studioの違いを比較。CLIとAPIかGUIアプリか、ポート11434と1234、ライセンス、Mac対応、文書チャット、用途別の選び方を解説します。',
    leadAnswerBlock: 'ターミナルで作業する、または自作コードからローカルモデルを使うならOllamaです。1つの画面でモデルを探してダウンロードし会話したいならLM Studioです。自分のPCで動かす利用はどちらも無料です。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    quickAnswerTop: {
      ja: {
        question: 'Ollama vs LM Studio：どちらを選ぶべきですか？',
        answer: 'ターミナルを使用してAPIで開発する場合はOllamaを選んでください。GUIを好み、モデルとチャットしたいだけならLM Studioを使用してください。両方とも無料でモデルをローカルで実行します。',
        bullets: [
          'Ollama：CLIファーストでデスクトップアプリ付き、OpenAI互換API、オプションのクラウドモデル',
          'LM Studio：モデルブラウザ付きデスクトップGUI、さらにlms CLIとヘッドレスのllmster',
          '両方ともWindows、Linux、Macで動作（MacではLM StudioはApple Silicon必須）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollamaはデスクトップアプリ兼バックグラウンドサービスとしてポート11434にインストールされます — <code>ollama</code> CLIでモデルを取得・実行し、OpenAI互換クライアントから問い合わせできます',
          'LM Studioはlmstudio.aiのデスクトップGUIアプリで、モデルブラウザと内蔵チャットを備え、<code>lms</code> CLIとヘッドレスの<code>llmster</code>デーモンも付属します',
          '両方ともllama.cppでGGUFモデルを実行し、Apple SiliconではMLXも利用できるため、同じモデルと量子化なら速度は近くなります — お使いのハードウェアで計測してください',
        ],
      },
      body1: {
        title: '各ツールが優れている点',
        content: [
          '<strong>Ollamaは開発者向けです：OpenAI互換のREST APIでPythonやJavaScriptアプリと連携でき、Linuxサーバーではネイティブのバックグラウンドサービスとして動作します。</strong>LM Studioは初心者向けです：内蔵のモデルブラウザにより、ターミナルを使わずに数分でモデルをダウンロードしてチャットできます。',
          '両ツールともllama.cppでGGUFモデルを実行するため、モデル自体の挙動はほぼ同じです。選択はワークフローの問題であり、その差は以前より小さくなっています：Ollamaはデスクトップアプリを提供し、LM StudioはCLIとヘッドレスデーモンを提供します。下の表は10個の実用的な観点を整理したものです。',
        ],
        columns: ['機能', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { '機能': 'インストール方法', 'Ollama': 'アプリインストーラーまたはCLI（<code>brew install ollama</code>）', 'LM Studio': 'GUIインストーラー（<code>lms</code> CLI付属）' },
          { '機能': 'チャットインターフェース', 'Ollama': 'デスクトップアプリ＋ターミナル（<code>ollama run</code>）', 'LM Studio': '内蔵GUI＋<code>lms chat</code>' },
          { '機能': 'APIサーバー', 'Ollama': 'REST, port 11434', 'LM Studio': 'REST, port 1234' },
          { '機能': 'モデル管理', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': '参照＋クリック' },
          { '機能': 'ヘッドレスサーバー', 'Ollama': '可、ネイティブのバックグラウンドサービス', 'LM Studio': '可、<code>llmster</code>デーモン（<code>lms daemon up</code>）' },
          { '機能': 'クラウドモデル', 'Ollama': 'オプション（サインイン、有料プラン）', 'LM Studio': 'オプションの有料プラン、ローカル利用は無料' },
          { '機能': '最適用途', 'Ollama': 'デベロッパー＋サーバー', 'LM Studio': '初心者＋チャット利用' },
          { '機能': 'ライセンス', 'Ollama': 'MIT（オープンソース）', 'LM Studio': '非公開ソース。個人・業務とも無料' },
          { '機能': 'Mac対応', 'Ollama': 'Apple Silicon。Intel MacはCPUのみ', 'LM Studio': 'Apple Siliconのみ' },
          { '機能': '最新版（2026年12月20日確認）', 'Ollama': 'v0.40.25（12月19日）', 'LM Studio': '0.4.32（12月19日）' },
        ],
      },
      body2: {
        title: '両方を使う場合',
        content: [
          'OllamaとLM Studioは同時に実行できます。LM Studioで新しいモデルを参照・テストし、PythonまたはJavaScriptアプリに組み込みたいモデルが決まったらOllamaに切り替えてください。',
          'Ollamaはデフォルトでポート11434、LM Studioはデフォルトでポート1234を使用します — デフォルトでは衝突しません。どちらかのポートをカスタマイズした場合は、OLLAMA_HOST環境変数を設定するか、LM StudioのサーバーポートをSettingsで変更してください。',
          '両方ともOpenAI互換エンドポイントを提供するため、クライアントを切り替えるには通常ベースURLを変えるだけです：Ollamaは<code>http://localhost:11434/v1</code>、LM Studioは<code>http://localhost:1234/v1</code>です。',
          'インストール、モデル選択、パフォーマンス調整を網羅した完全なガイドは、<a href="/ja/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio 詳細比較</a>をご覧ください。',
        ],
      },
      snippetSection: {
        title: '違いをひとことで',
        snippetBlocks: [
          { type: 'one-sentence', text: 'OllamaはコマンドラインとAPIを軸にしたローカルモデル実行ツール、LM Studioはモデルの検索・ダウンロード・チャットを行うデスクトップアプリです。' },
          { type: 'plain-terms', text: 'Ollamaはコマンドを1行打てば、ほかのプログラムからもモデルを使えます。LM Studioは画面をクリックして操作します。どちらもモデルを一度ダウンロードすれば、インターネットなしでも自分のPC上で会話できます。' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama vs LM Studioに関するよくある質問',
        faqs: [
          {
            q: 'OllamaとLM Studioは同時に動作できますか？',
            a: 'はい。Ollamaはデフォルトでポート11434、LM Studioはデフォルトでポート1234を使用するため、デフォルトでは衝突しません。どちらかをカスタマイズした場合にのみポートを変更する必要があります。',
          },
          {
            q: 'どちらが速いですか — OllamaとLM Studio？',
            a: '近いです。両方ともllama.cppでGGUFモデルを実行し、Apple SiliconではMLXも使えるためです。実際の差はモデル、量子化、コンテキスト長、バックエンドのバージョンによって変わるので、固定の割合を信じず、お使いのハードウェアで計測してください。',
          },
          {
            q: 'LM Studioにはコマンドラインインターフェースがありますか？',
            a: 'あります。<code>lms</code> CLIはLM Studioに付属し、オープンソース（MIT）です。チャット、モデルのダウンロードとロード、ローカルサーバーの起動ができます。画面のないサーバーでは、<code>llmster</code>デーモンがLM Studioをヘッドレスで実行します（<code>lms daemon up</code>）。ただしOllamaの方がCLI中心です。',
          },
          {
            q: 'OllamaとLM Studioは無料ですか？',
            a: '自分のPCでローカルモデルを動かす利用はどちらも無料です。クラウドモデルは別の有料サービスで、2026年12月20日時点で<a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a>はトークン従量課金とPro月20ドル、Max月100ドルを、<a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a>はエージェントアプリBionic向けにBionic+月20ドル、Pro月100ドルを掲載しています。',
          },
          {
            q: '初心者にはOllamaとLM Studioのどちらが向いていますか？',
            a: '最初に試すならLM Studioの方が簡単なことが多いです。検索、ダウンロード、チャットを1つのウィンドウで行えるためです。ターミナルコマンドに抵抗がなければOllamaも簡単で、アプリやスクリプトを接続したい段階ではより良い土台になります。',
          },
          {
            q: 'OllamaはGUIなしで完全に使用できますか？',
            a: 'はい。Ollamaはヘッドレスおよびサーバー使用向けに設計されています。LinuxでsystemdサービスとしてGUI依存なしで動作し、必要に応じてブラウザーベースのチャットUIと組み合わせることができます。デスクトップGUIオプションの比較については<a href="/ja/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a>をご覧ください。',
          },
          {
            q: 'OllamaとLM Studioとは何ですか？',
            a: 'どちらも自分のPCで言語モデルを動かすソフトです。Ollamaはオープンソース（MIT）で、コマンド、デスクトップアプリ、ローカルAPIから使います。LM Studioはソース非公開のデスクトップアプリで、モデルブラウザ、チャット画面、ローカルサーバーを備えます。',
          },
          {
            q: '仕事で使えますか（商用利用）？',
            a: '社内利用なら可能です。OllamaはMITライセンスです。LM Studioは2025年7月8日から業務利用も無料で、<a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">利用規約</a>は個人利用と社内業務利用を認める一方、第三者向けサービスとしての提供は認めていません。モデルごとのライセンスも確認してください。',
          },
          {
            q: 'ローカルAPIはパスワードで保護されますか？',
            a: '初期状態では保護されません。Ollamaは<code>OLLAMA_HOST</code>を変えない限り127.0.0.1のみで待ち受け、<a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">ローカルAPIに認証はありません</a>。LM Studioは<a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">APIトークン</a>を必須にできますが、初期状態はオフです。ファイアウォールやVPN、認証付きプロキシなしでインターネットに公開しないでください。',
          },
          {
            q: 'OpenCodeやClaude Codeなどのコーディングツールで使えますか？',
            a: 'どちらもOpenAI互換とAnthropic互換のエンドポイントを提供するため、ベースURLを指定できるツールから利用できます。Ollamaには<code>ollama launch opencode</code>という近道もあります。使い勝手はモデルとコンテキスト長に左右されるので、先に試してください。',
          },
          {
            q: '自分の文書とチャットするにはどちらがよいですか？',
            a: 'LM Studioはチャットに<a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">.docx、.pdf、.txtファイルを添付</a>できます。<a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">macOS・Windows版のOllamaアプリ</a>もテキストやPDFのドラッグ＆ドロップに対応します。長い文書ではコンテキスト長が足りるか確認してください。',
          },
          {
            q: '同じモデルファイルを両方で使えますか？',
            a: 'GGUFファイルなら多くの場合使えます。Ollamaは<code>FROM ./model.gguf</code>と書いた<code>Modelfile</code>と<code>ollama create</code>で取り込みます。LM Studioは<code>lms import ./model.gguf --copy</code>を使います。<code>--copy</code>がないとファイルは移動されます。すべての構造やチャットテンプレートが正しく引き継がれるとは限りません。',
          },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[Ollama vs LM Studio 詳細比較](/ja/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/ja/prompt-bites/jan-vs-lm-studio)',
          '[Ollamaに最適なフロントエンド](/ja/prompt-bites/best-frontend-for-ollama)',
          '[LM Studioは安全？プライバシー・脆弱性・設定を解説](/ja/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[Ollamaのリリース](https://github.com/ollama/ollama/releases)',
          '[Ollama FAQ：ポート、ネットワーク、クラウド](https://docs.ollama.com/faq)',
          '[Ollamaの料金](https://ollama.com/pricing)',
          '[LM Studioの変更履歴](https://lmstudio.ai/changelog/lmstudio)',
          '[LM Studioの動作要件](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studioの料金](https://lmstudio.ai/pricing)',
          '[LM Studioの業務利用無料化](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-zh.webp',
    title: 'Ollama vs LM Studio：应该选哪个？',
    seoTitle: 'Ollama vs LM Studio 2026：区别与选择指南',
    metaDescription: 'Ollama 与 LM Studio 对比：终端与 API 还是桌面图形应用，端口 11434 和 1234，许可证、Mac 支持、文档对话，帮您按用途选择合适的本地工具。',
    leadAnswerBlock: '如果您在终端工作，或要用自己的代码调用本地模型，请选 Ollama。如果您想在一个窗口里搜索、下载模型并聊天，请选 LM Studio。在自己电脑上运行模型，两者都免费。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    quickAnswerTop: {
      zh: {
        question: 'Ollama vs LM Studio：应该选哪个？',
        answer: '如果您使用终端并通过 API 开发，选 Ollama。如果您更喜欢图形界面，只想与模型聊天，使用 LM Studio。两者均免费且在本地运行模型。',
        bullets: [
          'Ollama：CLI 优先并带桌面应用，OpenAI 兼容 API，可选云端模型',
          'LM Studio：带模型浏览器的桌面图形界面，另有 lms CLI 和无界面的 llmster',
          '两者都支持 Windows、Linux 和 Mac（在 Mac 上 LM Studio 需要 Apple Silicon）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 以桌面应用和后台服务的形式安装，监听端口 11434 — 用 <code>ollama</code> CLI 拉取并运行模型，任何 OpenAI 兼容客户端都可以查询',
          'LM Studio 是来自 lmstudio.ai 的桌面图形界面应用，带模型浏览器和内置聊天，同时附带 <code>lms</code> CLI 和无界面的 <code>llmster</code> 守护进程',
          '两者都用 llama.cpp 运行 GGUF 模型，并且都可在 Apple Silicon 上使用 MLX，因此相同模型和量化下速度接近 — 请在您自己的硬件上实测',
        ],
      },
      body1: {
        title: '各工具的优势所在',
        content: [
          '<strong>Ollama 更适合开发者：它通过 OpenAI 兼容的 REST API 与 Python、JavaScript 应用集成，并在 Linux 服务器上作为原生后台服务运行。</strong>LM Studio 更适合初学者：内置的模型浏览器让您无需接触终端，几分钟内即可下载模型并开始聊天。',
          '两款工具都用 llama.cpp 运行 GGUF 模型，因此模型本身的表现大致相同。选择取决于工作流，而且差距比以前小：Ollama 现在提供桌面应用，LM Studio 提供 CLI 和无界面守护进程。下表梳理了十个实用要点。',
        ],
        columns: ['功能', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { '功能': '安装方式', 'Ollama': '应用安装包或 CLI（<code>brew install ollama</code>）', 'LM Studio': '图形界面安装包（含 <code>lms</code> CLI）' },
          { '功能': '聊天界面', 'Ollama': '桌面应用 + 终端（<code>ollama run</code>）', 'LM Studio': '内置图形界面 + <code>lms chat</code>' },
          { '功能': 'API 服务器', 'Ollama': 'REST, port 11434', 'LM Studio': 'REST, port 1234' },
          { '功能': '模型管理', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': '浏览 + 点击' },
          { '功能': '无界面服务器', 'Ollama': '是，原生后台服务', 'LM Studio': '是，<code>llmster</code> 守护进程（<code>lms daemon up</code>）' },
          { '功能': '云端模型', 'Ollama': '可选（需登录，付费方案）', 'LM Studio': '可选付费方案；本地使用免费' },
          { '功能': '最适合', 'Ollama': '开发者 + 服务器', 'LM Studio': '初学者 + 聊天使用' },
          { '功能': '许可证', 'Ollama': 'MIT，开源', 'LM Studio': '闭源；个人和工作使用均免费' },
          { '功能': 'Mac 支持', 'Ollama': 'Apple Silicon；Intel Mac 仅用 CPU', 'LM Studio': '仅 Apple Silicon' },
          { '功能': '最新版本（2026年12月20日核对）', 'Ollama': 'v0.40.25（12月19日）', 'LM Studio': '0.4.32（12月19日）' },
        ],
      },
      body2: {
        title: '何时同时使用两者',
        content: [
          '您可以同时运行 Ollama 和 LM Studio。使用 LM Studio 浏览和测试新模型，确定要集成到 Python 或 JavaScript 应用中的模型后，再切换到 Ollama。',
          'Ollama 默认使用端口 11434，LM Studio 默认使用端口 1234 — 默认情况下不会冲突。如果您自定义了任一端口，请设置 OLLAMA_HOST 环境变量或在 LM Studio 的设置中更改服务器端口。',
          '由于两者都提供 OpenAI 兼容端点，在它们之间切换客户端通常只需更改基础 URL：Ollama 为 <code>http://localhost:11434/v1</code>，LM Studio 为 <code>http://localhost:1234/v1</code>。',
          '有关安装、模型选择和性能调优的完整指南，请参阅 <a href="/zh/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio 深度对比</a>。',
        ],
      },
      snippetSection: {
        title: '一句话看区别',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama 是以命令行和 API 为核心的本地模型运行工具，LM Studio 是用于搜索、下载本地模型并与之聊天的桌面应用。' },
          { type: 'plain-terms', text: '用 Ollama，输入一条命令，其他程序就能调用模型。用 LM Studio，在窗口里点击操作。两者在模型下载完成后，都可以在自己的电脑上离线聊天。' },
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 Ollama vs LM Studio 的快速解答',
        faqs: [
          {
            q: 'Ollama 和 LM Studio 可以同时运行吗？',
            a: '可以。Ollama 默认使用端口 11434，LM Studio 默认使用端口 1234，因此默认情况下不会冲突。只有在您自定义了其中某个端口时，才需要更改端口。',
          },
          {
            q: '哪个更快——Ollama 还是 LM Studio？',
            a: '接近，因为两者都用 llama.cpp 运行 GGUF 模型，并且可在 Apple Silicon 上使用 MLX。实际差异取决于模型、量化、上下文长度和后端版本，请在自己的硬件上测试，而不要相信某个固定百分比。',
          },
          {
            q: 'LM Studio 有命令行界面吗？',
            a: '有。<code>lms</code> CLI 随 LM Studio 一起提供，并且是开源的（MIT）。它可以聊天、下载和加载模型，以及启动本地服务器。对于没有屏幕的服务器，<code>llmster</code> 守护进程可无界面运行 LM Studio（<code>lms daemon up</code>）。不过 Ollama 仍然更偏向 CLI。',
          },
          {
            q: 'Ollama 和 LM Studio 免费吗？',
            a: '在自己的电脑上运行本地模型，两者都不收费。云端模型是单独的付费服务：2026年12月20日，<a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> 列出按令牌计费以及每月 $20 的 Pro 和 $100 的 Max，<a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> 为其智能体应用 Bionic 列出每月 $20 的 Bionic+ 和 $100 的 Pro。',
          },
          {
            q: '初学者用 Ollama 还是 LM Studio 更好？',
            a: '第一次尝试通常 LM Studio 更容易，因为搜索、下载和聊天都在一个窗口完成。如果您习惯使用一条终端命令，Ollama 也很简单，而且在需要连接应用或脚本时是更好的基础。',
          },
          {
            q: '我可以完全不用图形界面使用 Ollama 吗？',
            a: '可以。Ollama 专为无头和服务器使用而设计。它在 Linux 上作为 systemd 服务运行，没有 GUI 依赖，如有需要可与基于浏览器的聊天 UI 配合使用。有关桌面图形界面选项的比较，请参阅 <a href="/zh/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a>。',
          },
          {
            q: 'Ollama 和 LM Studio 分别是什么？',
            a: '两者都是在您自己的电脑上运行语言模型的软件。Ollama 开源（MIT），通过命令、桌面应用和本地 API 使用。LM Studio 是闭源的桌面应用，带模型浏览器、聊天窗口和本地服务器。',
          },
          {
            q: '工作中可以使用 Ollama 或 LM Studio 吗？',
            a: '内部使用可以。Ollama 采用 MIT 许可证。LM Studio 自 2025年7月8日起工作使用也免费；其<a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">应用条款</a>允许个人和企业内部使用，但不允许作为服务提供给第三方。下载的每个模型还有自己的许可证。',
          },
          {
            q: '本地 API 有密码保护吗？',
            a: '默认没有。只要您不修改 <code>OLLAMA_HOST</code>，Ollama 只监听 127.0.0.1，其<a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">本地 API 无需身份验证</a>。LM Studio 可以要求 <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">API 令牌</a>，但默认关闭。没有防火墙、VPN 或带认证的代理时，不要把任一端口开放到互联网。',
          },
          {
            q: '能配合 OpenCode 或 Claude Code 等编程工具吗？',
            a: '两者都提供 OpenAI 兼容和 Anthropic 兼容端点，可自定义基础 URL 的工具都能接入。Ollama 还有快捷命令 <code>ollama launch opencode</code>。实际效果取决于模型和上下文长度，请先测试。',
          },
          {
            q: '想和自己的文档对话，选哪个？',
            a: 'LM Studio 支持在聊天中<a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">附加 .docx、.pdf 和 .txt 文件</a>。<a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">macOS 和 Windows 版 Ollama 应用</a>也支持拖入文本和 PDF 文件。文档很长时，请确认上下文长度足够。',
          },
          {
            q: '同一个模型文件能在两者中使用吗？',
            a: '如果是 GGUF 文件，通常可以。Ollama 用包含 <code>FROM ./model.gguf</code> 的 <code>Modelfile</code> 和 <code>ollama create</code> 导入。LM Studio 使用 <code>lms import ./model.gguf --copy</code>；不加 <code>--copy</code> 时文件会被移动。并非所有架构和聊天模板都能顺利迁移。',
          },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[Ollama vs LM Studio 深度对比](/zh/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/zh/prompt-bites/jan-vs-lm-studio)',
          '[Ollama 最佳前端](/zh/prompt-bites/best-frontend-for-ollama)',
          '[LM Studio 安全吗？隐私、安全漏洞与设置](/zh/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: '来源',
        items: [
          '[Ollama 版本发布](https://github.com/ollama/ollama/releases)',
          '[Ollama FAQ：端口、网络与云端](https://docs.ollama.com/faq)',
          '[Ollama 价格](https://ollama.com/pricing)',
          '[LM Studio 更新日志](https://lmstudio.ai/changelog/lmstudio)',
          '[LM Studio 系统要求](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio 价格](https://lmstudio.ai/pricing)',
          '[LM Studio 工作使用免费](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-pt.webp',
    title: 'Ollama vs LM Studio: Qual você deve escolher?',
    seoTitle: 'Ollama vs LM Studio 2026: qual ferramenta local usar?',
    metaDescription: 'O que é Ollama, o que é LM Studio e qual escolher: terminal e API ou app desktop, portas 11434 e 1234, licenças, suporte a Mac e chat com documentos.',
    leadAnswerBlock: 'Escolha o Ollama se você trabalha no terminal ou conecta seu próprio código a um modelo local. Escolha o LM Studio para buscar, baixar e conversar com modelos em uma única janela. Rodar no seu computador é grátis nos dois.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores escolhendo entre Ollama e LM Studio',
    parentArticle: '/local-llms/ollama-vs-lm-studio',
    siblingBites: ['jan-vs-lm-studio', 'best-frontend-for-ollama', 'best-local-llm-reasoning-ui'],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'Ollama vs LM Studio: qual você deve escolher?',
        answer: 'Se você usa terminal e desenvolve com APIs, escolha Ollama. Se prefere uma GUI e quer apenas conversar com modelos, use LM Studio. Ambos são gratuitos e executam modelos localmente.',
        bullets: [
          'Ollama: CLI-first com aplicativo desktop, API compatível com OpenAI, modelos em nuvem opcionais',
          'LM Studio: GUI desktop com navegador de modelos, mais CLI lms e llmster headless',
          'Ambos rodam no Windows, Linux e Mac (no Mac, o LM Studio exige Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama é instalado como aplicativo desktop e serviço em segundo plano na porta 11434 — a CLI <code>ollama</code> baixa e executa modelos, e qualquer cliente compatível com OpenAI pode consultá-lo',
          'LM Studio é um aplicativo GUI desktop de lmstudio.ai com navegador de modelos e chat integrado, e também traz a CLI <code>lms</code> e um daemon <code>llmster</code> headless',
          'Ambos executam modelos GGUF com llama.cpp e podem usar MLX no Apple Silicon, então a velocidade é próxima para o mesmo modelo e quantização — meça no seu próprio hardware',
        ],
      },
      body1: {
        title: 'Onde cada ferramenta se destaca',
        content: [
          '<strong>Ollama se destaca para desenvolvedores: integra com aplicativos Python e JavaScript via sua API REST compatível com OpenAI e roda como serviço nativo em segundo plano em servidores Linux.</strong> LM Studio se destaca para iniciantes: o navegador de modelos integrado permite baixar um modelo e conversar com ele em poucos minutos, sem tocar no terminal.',
          'Ambas as ferramentas executam modelos GGUF com llama.cpp, então o modelo em si se comporta de forma parecida. A escolha é de fluxo de trabalho, e a diferença é menor do que já foi: o Ollama agora traz um aplicativo desktop, e o LM Studio traz uma CLI e um daemon headless. A tabela abaixo cobre dez pontos práticos.',
        ],
        columns: ['Característica', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Característica': 'Método de instalação', 'Ollama': 'Instalador de aplicativo ou CLI (<code>brew install ollama</code>)', 'LM Studio': 'Instalador GUI (inclui CLI <code>lms</code>)' },
          { 'Característica': 'Interface de chat', 'Ollama': 'Aplicativo desktop + terminal (<code>ollama run</code>)', 'LM Studio': 'GUI integrada + <code>lms chat</code>' },
          { 'Característica': 'Servidor API', 'Ollama': 'REST, porta 11434', 'LM Studio': 'REST, porta 1234' },
          { 'Característica': 'Gerenciamento de modelos', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': 'Navegar + clicar' },
          { 'Característica': 'Servidor headless', 'Ollama': 'Sim, serviço nativo em segundo plano', 'LM Studio': 'Sim, daemon <code>llmster</code> (<code>lms daemon up</code>)' },
          { 'Característica': 'Modelos em nuvem', 'Ollama': 'Opcional (login, planos pagos)', 'LM Studio': 'Planos pagos opcionais; uso local gratuito' },
          { 'Característica': 'Melhor para', 'Ollama': 'Desenvolvedores + servidores', 'LM Studio': 'Iniciantes + uso de chat' },
          { 'Característica': 'Licença', 'Ollama': 'MIT, código aberto', 'LM Studio': 'Código fechado; grátis em casa e no trabalho' },
          { 'Característica': 'Suporte a Mac', 'Ollama': 'Apple Silicon; Mac Intel só com CPU', 'LM Studio': 'Somente Apple Silicon' },
          { 'Característica': 'Última versão (em 20/12/2026)', 'Ollama': 'v0.40.25, 19/12/2026', 'LM Studio': '0.4.32, 19/12/2026' },
        ],
      },
      body2: {
        title: 'Quando usar ambos',
        content: [
          'Você pode executar Ollama e LM Studio simultaneamente. Use o LM Studio para navegar e testar novos modelos, depois mude para Ollama assim que souber qual modelo quer integrar em um aplicativo Python ou JavaScript.',
          'Ollama usa por padrão a porta 11434, LM Studio usa por padrão a porta 1234 — eles não conflitam por padrão. Se você personalizou alguma porta, defina a variável de ambiente OLLAMA_HOST ou altere a porta do servidor do LM Studio em Configurações.',
          'Como ambos expõem endpoints compatíveis com OpenAI, trocar um cliente entre eles geralmente significa alterar apenas a URL base: <code>http://localhost:11434/v1</code> para o Ollama ou <code>http://localhost:1234/v1</code> para o LM Studio.',
          'Para o guia completo cobrindo instalação, seleção de modelos e ajuste de desempenho, consulte a <a href="/pt/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">comparação aprofundada Ollama vs LM Studio</a>.',
        ],
      },
      snippetSection: {
        title: 'A diferença em resumo',
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Ollama é um executor local de modelos baseado em linha de comando e API, enquanto o LM Studio é um aplicativo de desktop para buscar, baixar e conversar com modelos locais.' },
          { type: 'plain-terms', text: 'No Ollama você digita um comando e outros programas podem falar com o modelo. No LM Studio você clica em uma janela. Nos dois, depois de baixar o modelo, dá para conversar no seu computador sem internet.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Ollama vs LM Studio',
        faqs: [
          {
            q: 'Ollama e LM Studio podem funcionar ao mesmo tempo?',
            a: 'Sim. Ollama usa por padrão a porta 11434, LM Studio usa por padrão a porta 1234, então eles não conflitam por padrão. Você só precisa alterar uma porta se personalizou uma delas.',
          },
          {
            q: 'Qual é mais rápido — Ollama ou LM Studio?',
            a: 'Próximo, porque ambos executam modelos GGUF com llama.cpp e podem usar MLX no Apple Silicon. As diferenças reais dependem do modelo, da quantização, do tamanho do contexto e da versão do backend — meça no seu próprio hardware em vez de confiar em uma porcentagem fixa.',
          },
          {
            q: 'LM Studio tem uma interface de linha de comando?',
            a: 'Sim. A CLI <code>lms</code> acompanha o LM Studio e é de código aberto (MIT). Ela pode conversar, baixar e carregar modelos e iniciar o servidor local. Para servidores sem tela, o daemon <code>llmster</code> executa o LM Studio em modo headless (<code>lms daemon up</code>). O Ollama continua sendo o mais centrado em CLI dos dois.',
          },
          {
            q: 'Ollama e LM Studio são gratuitos?',
            a: 'Rodar modelos locais na sua máquina não custa nada em nenhum dos dois. Modelos em nuvem são à parte e pagos: em 20/12/2026, o <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> listava cobrança por token e os planos Pro por US$ 20 e Max por US$ 100 ao mês, e o <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> listava Bionic+ por US$ 20 e Pro por US$ 100 ao mês para o app de agente Bionic.',
          },
          {
            q: 'Qual é melhor para iniciantes, Ollama ou LM Studio?',
            a: 'O LM Studio costuma ser mais fácil para uma primeira tentativa, porque você busca, baixa e conversa em uma única janela. O Ollama também é fácil se você se sente à vontade com um comando de terminal, e é a melhor base quando você quiser conectar aplicativos ou scripts.',
          },
          {
            q: 'Posso usar Ollama completamente sem GUI?',
            a: 'Sim. Ollama foi projetado para uso headless e em servidores. Ele executa como serviço systemd no Linux, não tem dependências de GUI e pode ser combinado com uma interface de chat baseada em navegador se necessário. Veja <a href="/pt/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a> para uma comparação das opções de GUI desktop.',
          },
          {
            q: 'O que é o Ollama e o que é o LM Studio?',
            a: 'São dois programas que rodam modelos de linguagem no seu próprio computador. O Ollama é um programa de código aberto (MIT) usado por comandos, aplicativo de desktop e API local. O LM Studio é um aplicativo de desktop de código fechado com navegador de modelos, chat e servidor local.',
          },
          {
            q: 'Posso usar o Ollama ou o LM Studio no trabalho?',
            a: 'Sim, para uso interno. O Ollama tem licença MIT. O LM Studio é gratuito no trabalho desde 8 de julho de 2025; os <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">termos do app</a> permitem uso pessoal e interno da empresa, mas não oferecê-lo como serviço a terceiros. Cada modelo também tem a própria licença.',
          },
          {
            q: 'A API local é protegida por senha?',
            a: 'Por padrão, não. O Ollama só escuta em 127.0.0.1 enquanto você não mudar <code>OLLAMA_HOST</code>, e a <a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">API local não exige autenticação</a>. O LM Studio pode exigir <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">tokens de API</a>, opção que vem desligada. Não abra essas portas para a internet sem firewall, VPN ou proxy com autenticação.',
          },
          {
            q: 'Posso usar o OpenCode ou o Claude Code com eles?',
            a: 'Os dois oferecem endpoints compatíveis com OpenAI e Anthropic, então ferramentas que aceitam uma URL base própria conseguem usá-los. O Ollama ainda tem o atalho <code>ollama launch opencode</code>. O resultado depende do modelo e do tamanho do contexto: teste antes.',
          },
          {
            q: 'Qual é melhor para conversar com meus documentos?',
            a: 'O LM Studio permite <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">anexar arquivos .docx, .pdf e .txt</a> ao chat. O <a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">aplicativo do Ollama para macOS e Windows</a> também aceita arrastar arquivos de texto e PDF. Em documentos muito longos, confira se o contexto é suficiente.',
          },
          {
            q: 'Posso usar o mesmo arquivo de modelo nos dois?',
            a: 'Muitas vezes sim, se for um arquivo GGUF. O Ollama importa com um <code>Modelfile</code> contendo <code>FROM ./model.gguf</code> e <code>ollama create</code>. O LM Studio usa <code>lms import ./model.gguf --copy</code>; sem <code>--copy</code>, o arquivo é movido. Nem toda arquitetura ou modelo de chat é transferido corretamente.',
          },
        ],
      },
      relatedReading: {
        title: 'Leia também',
        items: [
          '[Comparação detalhada Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/pt/prompt-bites/jan-vs-lm-studio)',
          '[Melhor interface para o Ollama](/pt/prompt-bites/best-frontend-for-ollama)',
          '[O LM Studio é seguro? Privacidade, falhas e configurações](/pt/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[Versões do Ollama](https://github.com/ollama/ollama/releases)',
          '[FAQ do Ollama: porta, rede e nuvem](https://docs.ollama.com/faq)',
          '[Preços do Ollama](https://ollama.com/pricing)',
          '[Changelog do LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[Requisitos do LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[Preços do LM Studio](https://lmstudio.ai/pricing)',
          '[LM Studio grátis no trabalho](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-es.webp',
    title: 'Ollama vs LM Studio: ¿Cuál deberías elegir?',
    seoTitle: 'Ollama vs LM Studio 2026: ¿qué herramienta local elegir?',
    metaDescription: '¿Ollama o LM Studio? Terminal y API o aplicación de escritorio, puertos 11434 y 1234, licencias, compatibilidad con Mac, chat con documentos y cuál elegir.',
    leadAnswerBlock: 'Elige Ollama si trabajas en la terminal o conectas tu propio código a un modelo local. Elige LM Studio si quieres buscar, descargar y chatear con modelos en una sola ventana. Ejecutarlos en tu equipo es gratis en ambos.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermedio',
    audience: 'Desarrolladores eligiendo entre Ollama y LM Studio',
    parentArticle: '/local-llms/ollama-vs-lm-studio',
    siblingBites: ['jan-vs-lm-studio', 'best-frontend-for-ollama', 'best-local-llm-reasoning-ui'],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: '¿Ollama vs LM Studio: cuál deberías elegir?',
        answer: 'Si usas terminal y desarrollas con APIs, elige Ollama. Si prefieres una GUI y solo quieres chatear con modelos, usa LM Studio. Ambos son gratuitos y ejecutan modelos localmente.',
        bullets: [
          'Ollama: CLI-first con aplicación de escritorio, API compatible con OpenAI, modelos en la nube opcionales',
          'LM Studio: GUI de escritorio con explorador de modelos, además de CLI lms y llmster sin interfaz',
          'Ambos funcionan en Windows, Linux y Mac (en Mac, LM Studio requiere Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama se instala como aplicación de escritorio y servicio en segundo plano en el puerto 11434 — la CLI <code>ollama</code> descarga y ejecuta modelos, y cualquier cliente compatible con OpenAI puede consultarlo',
          'LM Studio es una aplicación GUI de escritorio de lmstudio.ai con explorador de modelos y chat integrado, y también incluye la CLI <code>lms</code> y un daemon <code>llmster</code> sin interfaz',
          'Ambos ejecutan modelos GGUF con llama.cpp y pueden usar MLX en Apple Silicon, así que la velocidad es similar para el mismo modelo y cuantización — mida en su propio hardware',
        ],
      },
      body1: {
        title: 'Dónde destaca cada herramienta',
        content: [
          '<strong>Ollama destaca para desarrolladores: se integra con aplicaciones Python y JavaScript mediante su API REST compatible con OpenAI y se ejecuta como servicio nativo en segundo plano en servidores Linux.</strong> LM Studio destaca para principiantes: su explorador de modelos integrado permite descargar un modelo y chatear con él en pocos minutos, sin tocar la terminal.',
          'Ambas herramientas ejecutan modelos GGUF con llama.cpp, así que el modelo en sí se comporta de forma parecida. La elección es de flujo de trabajo, y la diferencia es menor que antes: Ollama ahora incluye una aplicación de escritorio, y LM Studio incluye una CLI y un daemon sin interfaz. La tabla siguiente cubre diez puntos prácticos.',
        ],
        columns: ['Característica', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Característica': 'Método de instalación', 'Ollama': 'Instalador de la aplicación o CLI (<code>brew install ollama</code>)', 'LM Studio': 'Instalador GUI (incluye la CLI <code>lms</code>)' },
          { 'Característica': 'Interfaz de chat', 'Ollama': 'Aplicación de escritorio + terminal (<code>ollama run</code>)', 'LM Studio': 'GUI integrada + <code>lms chat</code>' },
          { 'Característica': 'Servidor API', 'Ollama': 'REST, puerto 11434', 'LM Studio': 'REST, puerto 1234' },
          { 'Característica': 'Gestión de modelos', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': 'Explorar + clic' },
          { 'Característica': 'Servidor sin interfaz', 'Ollama': 'Sí, servicio nativo en segundo plano', 'LM Studio': 'Sí, daemon <code>llmster</code> (<code>lms daemon up</code>)' },
          { 'Característica': 'Modelos en la nube', 'Ollama': 'Opcional (inicio de sesión, planes de pago)', 'LM Studio': 'Planes de pago opcionales; uso local gratuito' },
          { 'Característica': 'Mejor para', 'Ollama': 'Desarrolladores + servidores', 'LM Studio': 'Principiantes + uso de chat' },
          { 'Característica': 'Licencia', 'Ollama': 'MIT, código abierto', 'LM Studio': 'Código cerrado; gratis en casa y trabajo' },
          { 'Característica': 'Compatibilidad con Mac', 'Ollama': 'Apple Silicon; Mac Intel solo con CPU', 'LM Studio': 'Solo Apple Silicon' },
          { 'Característica': 'Última versión (a 20/12/2026)', 'Ollama': 'v0.40.25, 19/12/2026', 'LM Studio': '0.4.32, 19/12/2026' },
        ],
      },
      body2: {
        title: 'Cuándo usar ambos',
        content: [
          'Puedes ejecutar Ollama y LM Studio simultáneamente. Usa LM Studio para explorar y probar nuevos modelos, luego cambia a Ollama una vez que sepas qué modelo quieres integrar en una aplicación Python o JavaScript.',
          'Ollama utiliza por defecto el puerto 11434, LM Studio utiliza por defecto el puerto 1234 — no entran en conflicto por defecto. Si has personalizado alguno de los puertos, establece la variable de entorno OLLAMA_HOST o cambia el puerto del servidor de LM Studio en Configuración.',
          'Como ambos exponen endpoints compatibles con OpenAI, cambiar un cliente de uno a otro suele implicar solo modificar la URL base: <code>http://localhost:11434/v1</code> para Ollama o <code>http://localhost:1234/v1</code> para LM Studio.',
          'Para la guía completa que cubre instalación, selección de modelos y ajuste del rendimiento, consulta la <a href="/es/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">comparación en profundidad de Ollama vs LM Studio</a>.',
        ],
      },
      snippetSection: {
        title: 'La diferencia en breve',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama es un motor de modelos local basado en la línea de comandos y una API, mientras que LM Studio es una aplicación de escritorio para buscar, descargar y chatear con modelos locales.' },
          { type: 'plain-terms', text: 'Con Ollama escribes un comando y otros programas pueden hablar con el modelo. Con LM Studio haces clic en una ventana. En ambos, una vez descargado el modelo, puedes chatear en tu ordenador sin conexión a internet.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Ollama vs LM Studio',
        faqs: [
          {
            q: '¿Pueden ejecutarse Ollama y LM Studio al mismo tiempo?',
            a: 'Sí. Ollama utiliza por defecto el puerto 11434, LM Studio utiliza por defecto el puerto 1234, por lo que no entran en conflicto por defecto. Solo necesitas cambiar un puerto si has personalizado uno de ellos.',
          },
          {
            q: '¿Cuál es más rápido — Ollama o LM Studio?',
            a: 'Similar, porque ambos ejecutan modelos GGUF con llama.cpp y pueden usar MLX en Apple Silicon. Las diferencias reales dependen del modelo, la cuantización, la longitud de contexto y la versión del backend — mida en su propio hardware en lugar de confiar en un porcentaje fijo.',
          },
          {
            q: '¿Tiene LM Studio una interfaz de línea de comandos?',
            a: 'Sí. La CLI <code>lms</code> se incluye con LM Studio y es de código abierto (MIT). Puede chatear, descargar y cargar modelos e iniciar el servidor local. Para servidores sin pantalla, el daemon <code>llmster</code> ejecuta LM Studio sin interfaz (<code>lms daemon up</code>). Ollama sigue siendo el más centrado en CLI de los dos.',
          },
          {
            q: '¿Son gratuitos Ollama y LM Studio?',
            a: 'Ejecutar modelos locales en tu equipo no cuesta nada en ninguno. Los modelos en la nube son aparte y de pago: el 20/12/2026, <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> indicaba pago por token y los planes Pro a 20 USD y Max a 100 USD al mes, y <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> Bionic+ a 20 USD y Pro a 100 USD al mes para su aplicación de agente Bionic.',
          },
          {
            q: '¿Cuál es mejor para principiantes, Ollama o LM Studio?',
            a: 'LM Studio suele ser más fácil para una primera prueba, porque se busca, descarga y chatea en una sola ventana. Ollama también es fácil si se siente cómodo con un comando de terminal, y es la mejor base cuando quiera conectar aplicaciones o scripts.',
          },
          {
            q: '¿Puedo usar Ollama completamente sin GUI?',
            a: 'Sí. Ollama está diseñado para uso sin interfaz y en servidores. Se ejecuta como servicio systemd en Linux, no tiene dependencias de GUI, y puede combinarse con una interfaz de chat basada en navegador si es necesario. Consulta <a href="/es/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a> para una comparación de opciones de GUI de escritorio.',
          },
          {
            q: '¿Qué es Ollama y qué es LM Studio?',
            a: 'Son dos programas que ejecutan modelos de lenguaje en tu propio ordenador. Ollama es de código abierto (MIT) y se usa mediante comandos, una aplicación de escritorio y una API local. LM Studio es una aplicación de escritorio de código cerrado con explorador de modelos, chat y servidor local.',
          },
          {
            q: '¿Puedo usar Ollama o LM Studio en el trabajo?',
            a: 'Sí para uso interno. Ollama tiene licencia MIT. LM Studio es gratis en el trabajo desde el 8 de julio de 2025; sus <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">condiciones</a> permiten el uso personal e interno de la empresa, pero no ofrecerlo como servicio a terceros. Cada modelo tiene además su propia licencia.',
          },
          {
            q: '¿La API local está protegida con contraseña?',
            a: 'Por defecto no. Ollama solo escucha en 127.0.0.1 mientras no cambies <code>OLLAMA_HOST</code>, y su <a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">API local no exige autenticación</a>. LM Studio puede exigir <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">tokens de API</a>, opción desactivada de inicio. No abras ninguno de esos puertos a internet sin cortafuegos, VPN o proxy con autenticación.',
          },
          {
            q: '¿Funcionan con herramientas de código como OpenCode o Claude Code?',
            a: 'Ambos ofrecen endpoints compatibles con OpenAI y con Anthropic, así que las herramientas que admiten una URL base propia pueden usarlos. Ollama añade el atajo <code>ollama launch opencode</code>. El resultado depende del modelo y de la longitud de contexto: pruébalo antes.',
          },
          {
            q: '¿Cuál es mejor para chatear con mis documentos?',
            a: 'LM Studio permite <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">adjuntar archivos .docx, .pdf y .txt</a> a un chat. La <a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">aplicación de Ollama para macOS y Windows</a> también admite arrastrar archivos de texto y PDF. Con documentos muy largos, comprueba que la longitud de contexto sea suficiente.',
          },
          {
            q: '¿Puedo usar el mismo archivo de modelo en los dos?',
            a: 'A menudo sí, si es un archivo GGUF. Ollama lo importa con un <code>Modelfile</code> que contiene <code>FROM ./model.gguf</code> y <code>ollama create</code>. LM Studio usa <code>lms import ./model.gguf --copy</code>; sin <code>--copy</code>, el archivo se mueve. No todas las arquitecturas ni plantillas de chat se trasladan bien.',
          },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Comparación detallada de Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/es/prompt-bites/jan-vs-lm-studio)',
          '[La mejor interfaz para Ollama](/es/prompt-bites/best-frontend-for-ollama)',
          '[¿Es seguro LM Studio? Privacidad, fallos de seguridad y ajustes](/es/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[Versiones de Ollama](https://github.com/ollama/ollama/releases)',
          '[FAQ de Ollama: puerto, red y nube](https://docs.ollama.com/faq)',
          '[Precios de Ollama](https://ollama.com/pricing)',
          '[Registro de cambios de LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[Requisitos de LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[Precios de LM Studio](https://lmstudio.ai/pricing)',
          '[LM Studio gratis para el trabajo](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-ar.webp',
    title: '⁨Ollama⁩ مقابل ⁨LM Studio⁩: أيهما تختار؟',
    seoTitle: '⁨Ollama⁩ مقابل ⁨LM Studio 2026⁩: أيهما تختار؟',
    metaDescription: 'مقارنة ⁨Ollama⁩ و⁨LM Studio⁩: الطرفية والواجهة البرمجية أم تطبيق رسومي، المنفذان ⁨11434⁩ و⁨1234⁩، التراخيص، دعم ⁨Mac⁩، والدردشة مع المستندات.',
    leadAnswerBlock: 'اختر Ollama إذا كنت تعمل في الطرفية أو تربط شيفرتك بنموذج محلي. واختر LM Studio إذا أردت البحث عن النماذج وتنزيلها والدردشة معها في نافذة واحدة. تشغيل النماذج على جهازك مجاني في كليهما.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يختارون بين Ollama و LM Studio',
    parentArticle: '/local-llms/ollama-vs-lm-studio',
    siblingBites: ['jan-vs-lm-studio', 'best-frontend-for-ollama', 'best-local-llm-reasoning-ui'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'Ollama مقابل LM Studio: أيهما تختار؟',
        answer: 'إذا كنت تستخدم الطرفية وتطور تطبيقات بواجهات برمجية، اختر Ollama. إذا كنت تفضل واجهة رسومية وتريد فقط الدردشة مع النماذج، استخدم LM Studio. كلاهما مجاني ويشغّل النماذج محليًا.',
        bullets: [
          'Ollama: يبدأ من سطر الأوامر مع تطبيق سطح مكتب، وواجهة API متوافقة مع OpenAI، ونماذج سحابية اختيارية',
          'LM Studio: واجهة رسومية مع متصفح نماذج، إضافة إلى أداة lms CLI والخدمة بلا واجهة llmster',
          'كلاهما يعمل على Windows وLinux وMac (ويتطلب LM Studio على Mac معالج Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يُثبَّت Ollama كتطبيق سطح مكتب وخدمة خلفية على المنفذ 11434 — تقوم أداة <code>ollama</code> CLI بتنزيل النماذج وتشغيلها، ويمكن لأي عميل متوافق مع OpenAI الاستعلام عنها',
          'LM Studio تطبيق واجهة رسومية لسطح المكتب من lmstudio.ai مع متصفح نماذج ودردشة مدمجة، ويتضمن أيضًا أداة <code>lms</code> CLI وخدمة <code>llmster</code> بلا واجهة',
          'يشغّل كلاهما نماذج GGUF عبر llama.cpp ويمكنهما استخدام MLX على Apple Silicon، لذا تكون السرعة متقاربة لنفس النموذج والتكميم — قِس الأداء على جهازك أنت',
        ],
      },
      body1: {
        title: 'نقاط التميز لكل أداة',
        content: [
          '<strong>يتفوق Ollama للمطورين: فهو يتكامل مع تطبيقات Python وJavaScript عبر واجهة REST API المتوافقة مع OpenAI، ويعمل كخدمة خلفية أصلية على خوادم Linux.</strong> ويتفوق LM Studio للمبتدئين: يتيح متصفح النماذج المدمج تنزيل نموذج والدردشة معه خلال دقائق دون لمس الطرفية.',
          'تشغّل الأداتان نماذج GGUF عبر llama.cpp، لذا يتصرف النموذج نفسه بشكل متشابه. الاختيار مسألة سير عمل، والفجوة أصغر مما كانت: يأتي Ollama الآن بتطبيق سطح مكتب، ويأتي LM Studio بأداة CLI وخدمة بلا واجهة. يغطي الجدول أدناه عشر نقاط عملية.',
        ],
        columns: ['الميزة', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'الميزة': 'طريقة التثبيت', 'Ollama': 'مثبّت التطبيق أو CLI (<code>brew install ollama</code>)', 'LM Studio': 'مثبّت بواجهة رسومية (يتضمن <code>lms</code> CLI)' },
          { 'الميزة': 'واجهة الدردشة', 'Ollama': 'تطبيق سطح مكتب + طرفية (<code>ollama run</code>)', 'LM Studio': 'واجهة رسومية مدمجة + <code>lms chat</code>' },
          { 'الميزة': 'خادم الواجهة البرمجية', 'Ollama': 'REST، المنفذ 11434', 'LM Studio': 'REST، المنفذ 1234' },
          { 'الميزة': 'إدارة النماذج', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': 'تصفح + نقر' },
          { 'الميزة': 'خادم بلا واجهة', 'Ollama': 'نعم، خدمة خلفية أصلية', 'LM Studio': 'نعم، خدمة <code>llmster</code> (<code>lms daemon up</code>)' },
          { 'الميزة': 'النماذج السحابية', 'Ollama': 'اختياري (تسجيل دخول، خطط مدفوعة)', 'LM Studio': 'خطط مدفوعة اختيارية؛ الاستخدام المحلي مجاني' },
          { 'الميزة': 'الأنسب لـ', 'Ollama': 'المطورون + الخوادم', 'LM Studio': 'المبتدئون + الدردشة' },
          { 'الميزة': 'الترخيص', 'Ollama': 'MIT، مفتوح المصدر', 'LM Studio': 'مغلق المصدر؛ مجاني للمنزل والعمل' },
          { 'الميزة': 'دعم Mac', 'Ollama': 'Apple Silicon؛ وIntel Mac بالمعالج فقط', 'LM Studio': 'Apple Silicon فقط' },
          { 'الميزة': 'أحدث إصدار (تم التحقق 20/12/2026)', 'Ollama': 'v0.40.25 بتاريخ 19/12/2026', 'LM Studio': '0.4.32 بتاريخ 19/12/2026' },
        ],
      },
      body2: {
        title: 'متى تستخدم كليهما معًا',
        content: [
          'يمكنك تشغيل Ollama و LM Studio في آنٍ واحد. استخدم LM Studio لتصفح النماذج الجديدة واختبارها، ثم انتقل إلى Ollama بمجرد تحديد النموذج الذي تريد دمجه في تطبيق Python أو JavaScript.',
          'يستخدم Ollama افتراضيًا المنفذ 11434، بينما يستخدم LM Studio المنفذ 1234 — فلا تعارض بينهما بشكل افتراضي. إذا خصصت أحد المنفذين، فعيّن متغير البيئة OLLAMA_HOST أو غيّر منفذ خادم LM Studio في الإعدادات.',
          'بما أن كليهما يوفر نقاط وصول متوافقة مع OpenAI، فإن تبديل العميل بينهما يعني عادةً تغيير عنوان URL الأساسي فقط: <code>http://localhost:11434/v1</code> لـ Ollama أو <code>http://localhost:1234/v1</code> لـ LM Studio.',
          'للاطلاع على الدليل الكامل الذي يغطي التثبيت واختيار النماذج وضبط الأداء، راجع <a href="/ar/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">المقارنة المعمّقة بين Ollama و LM Studio</a>.',
        ],
      },
      snippetSection: {
        title: 'الفرق باختصار',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama أداة لتشغيل النماذج محليًا تقوم على سطر الأوامر وواجهة برمجية، أما LM Studio فتطبيق سطح مكتب للبحث عن النماذج المحلية وتنزيلها والدردشة معها.' },
          { type: 'plain-terms', text: 'مع Ollama تكتب أمرًا واحدًا فتستطيع برامج أخرى مخاطبة النموذج. ومع LM Studio تعمل بالنقر داخل نافذة. وفي كليهما، بعد تنزيل النموذج يمكنك الدردشة على جهازك دون اتصال بالإنترنت.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول Ollama مقابل LM Studio',
        faqs: [
          {
            q: 'هل يمكن تشغيل Ollama و LM Studio في نفس الوقت؟',
            a: 'نعم. يستخدم Ollama افتراضيًا المنفذ 11434، ويستخدم LM Studio المنفذ 1234؛ لذا لا تعارض بينهما افتراضيًا. تحتاج فقط إلى تغيير منفذ إذا خصصت أحدهما.',
          },
          {
            q: 'أيهما أسرع — Ollama أم LM Studio؟',
            a: 'متقاربة، لأن كليهما يشغّل نماذج GGUF عبر llama.cpp ويمكنهما استخدام MLX على Apple Silicon. تعتمد الفروق الفعلية على النموذج والتكميم وطول السياق وإصدار المحرك، لذا قِس الأداء على جهازك بدلًا من الاعتماد على نسبة ثابتة.',
          },
          {
            q: 'هل يوجد لـ LM Studio واجهة سطر أوامر؟',
            a: 'نعم. تأتي أداة <code>lms</code> CLI مع LM Studio وهي مفتوحة المصدر (MIT). يمكنها الدردشة وتنزيل النماذج وتحميلها وتشغيل الخادم المحلي. وللخوادم بلا شاشة، تشغّل خدمة <code>llmster</code> برنامج LM Studio بلا واجهة (<code>lms daemon up</code>). ويبقى Ollama الأكثر اعتمادًا على CLI بين الاثنين.',
          },
          {
            q: 'هل Ollama وLM Studio مجانيان؟',
            a: 'تشغيل النماذج المحلية على جهازك لا يكلّف شيئًا في كليهما. أما النماذج السحابية فخدمة مدفوعة منفصلة: في 20/12/2026 عرضت <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a> الدفع بحسب الرموز وخطة Pro بسعر 20 دولارًا وخطة Max بسعر 100 دولار شهريًا، وعرضت <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a> خطة Bionic+ بسعر 20 دولارًا وPro بسعر 100 دولار شهريًا لتطبيق الوكيل Bionic.',
          },
          {
            q: 'أيهما أفضل للمبتدئين: Ollama أم LM Studio؟',
            a: 'يكون LM Studio عادةً أسهل للتجربة الأولى لأنك تبحث وتنزّل وتدردش في نافذة واحدة. وOllama سهل أيضًا إذا كنت مرتاحًا لأمر واحد في الطرفية، وهو الأساس الأفضل عندما تريد ربط تطبيقات أو سكربتات.',
          },
          {
            q: 'هل يمكنني استخدام Ollama بدون واجهة رسومية على الإطلاق؟',
            a: 'نعم. صُمّم Ollama للاستخدام بدون واجهة وعلى الخوادم. يعمل كخدمة systemd على Linux دون أي اعتماديات رسومية، ويمكن إقرانه بواجهة دردشة عبر المتصفح عند الحاجة. راجع <a href="/ar/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan مقابل LM Studio</a> لمقارنة خيارات الواجهة الرسومية لسطح المكتب.',
          },
          {
            q: 'ما هو Ollama وما هو LM Studio؟',
            a: 'كلاهما برنامج يشغّل نماذج اللغة على جهازك. Ollama مفتوح المصدر (MIT) ويُستخدم عبر الأوامر وتطبيق سطح مكتب وواجهة برمجية محلية. أما LM Studio فتطبيق سطح مكتب مغلق المصدر يضم متصفح نماذج ونافذة دردشة وخادمًا محليًا.',
          },
          {
            q: 'هل يمكنني استخدامهما في العمل؟',
            a: 'نعم للاستخدام الداخلي. Ollama مرخّص برخصة MIT. وLM Studio مجاني للعمل منذ 8 يوليو 2025؛ وتسمح <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">شروط التطبيق</a> بالاستخدام الشخصي والداخلي في المؤسسة دون تقديمه خدمةً للغير. ولكل نموذج تنزّله ترخيصه الخاص.',
          },
          {
            q: 'هل الواجهة البرمجية المحلية محمية بكلمة مرور؟',
            a: 'ليس افتراضيًا. يستمع Ollama على 127.0.0.1 فقط ما لم تغيّر <code>OLLAMA_HOST</code>، و<a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">واجهته المحلية لا تتطلب مصادقة</a>. ويمكن أن يطلب LM Studio <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">رموز API</a>، وهذا الخيار معطّل في البداية. لا تفتح أيًّا من المنفذين للإنترنت دون جدار حماية أو VPN أو وكيل يطلب المصادقة.',
          },
          {
            q: 'هل يعملان مع أدوات البرمجة مثل OpenCode أو Claude Code؟',
            a: 'يوفر كلاهما نقاط وصول متوافقة مع OpenAI ومع Anthropic، فتستطيع الأدوات التي تقبل عنوانًا أساسيًا مخصصًا استخدامهما. ولدى Ollama اختصار <code>ollama launch opencode</code>. تعتمد النتيجة على النموذج وطول السياق، فجرّبه أولًا.',
          },
          {
            q: 'أيهما أنسب للدردشة مع مستنداتي؟',
            a: 'يتيح LM Studio <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">إرفاق ملفات .docx و.pdf و.txt</a> بالمحادثة. ويقبل <a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">تطبيق Ollama لنظامي macOS وWindows</a> أيضًا سحب ملفات النص وPDF وإفلاتها. في المستندات الطويلة جدًا تأكد من كفاية طول السياق.',
          },
          {
            q: 'هل يمكن استخدام ملف النموذج نفسه في الأداتين؟',
            a: 'غالبًا نعم إذا كان ملف GGUF. يستورده Ollama بملف <code>Modelfile</code> يحوي <code>FROM ./model.gguf</code> ثم <code>ollama create</code>. ويستخدم LM Studio الأمر <code>lms import ./model.gguf --copy</code>؛ ومن دون <code>--copy</code> يُنقل الملف. لا تنتقل كل البنى وقوالب الدردشة بسلاسة.',
          },
        ],
      },
      relatedReading: {
        title: 'قراءة ذات صلة',
        items: [
          '[المقارنة المعمّقة بين Ollama وLM Studio](/ar/local-llms/ollama-vs-lm-studio)',
          '[Jan مقابل LM Studio](/ar/prompt-bites/jan-vs-lm-studio)',
          '[أفضل واجهة أمامية لـ Ollama](/ar/prompt-bites/best-frontend-for-ollama)',
          '[هل LM Studio آمن؟ الخصوصية والثغرات الأمنية والإعدادات](/ar/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[إصدارات Ollama](https://github.com/ollama/ollama/releases)',
          '[أسئلة Ollama الشائعة: المنفذ والشبكة والسحابة](https://docs.ollama.com/faq)',
          '[أسعار Ollama](https://ollama.com/pricing)',
          '[سجل تغييرات LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[متطلبات LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[أسعار LM Studio](https://lmstudio.ai/pricing)',
          '[LM Studio مجاني للعمل](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-vs-lm-studio-overview-hero-ko.webp',
    title: 'Ollama vs LM Studio: 어떤 도구를 선택해야 할까요?',
    seoTitle: 'Ollama vs LM Studio 2026: 올라마 차이와 선택',
    metaDescription: '올라마(Ollama)와 LM Studio 비교: 터미널·API 방식과 데스크톱 앱, 포트 11434와 1234, 라이선스, Mac 지원, 문서 채팅, 용도별 선택법을 정리했습니다.',
    leadAnswerBlock: '터미널에서 작업하거나 직접 만든 코드에서 로컬 모델을 호출한다면 Ollama를 선택하십시오. 한 창에서 모델을 찾아 내려받고 채팅하려면 LM Studio가 맞습니다. 내 컴퓨터에서 실행하는 것은 둘 다 무료입니다.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    last_full_refresh: '2026-12-20',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: '중급',
    audience: 'Ollama와 LM Studio 중에서 선택하는 개발자',
    parentArticle: '/local-llms/ollama-vs-lm-studio',
    siblingBites: ['jan-vs-lm-studio', 'best-frontend-for-ollama', 'best-local-llm-reasoning-ui'],
    is_living_page: false,
    quickAnswerTop: {
      ko: {
        question: 'Ollama vs LM Studio: 어떤 도구를 선택해야 할까요?',
        answer: '터미널을 사용하고 API로 개발하신다면 Ollama를 선택하십시오. GUI를 선호하고 모델과 채팅만 원하신다면 LM Studio를 사용하십시오. 두 도구 모두 무료이며 모델을 로컬에서 실행합니다.',
        bullets: [
          'Ollama: CLI 우선에 데스크톱 앱 제공, OpenAI 호환 API, 선택형 클라우드 모델',
          'LM Studio: 모델 브라우저를 갖춘 데스크톱 GUI, 그리고 lms CLI와 헤드리스 llmster',
          '두 도구 모두 Windows, Linux, Mac에서 실행됩니다 (Mac의 LM Studio는 Apple Silicon 필요)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama는 데스크톱 앱과 백그라운드 서비스로 설치되어 포트 11434에서 실행됩니다 — <code>ollama</code> CLI로 모델을 받아 실행하고, OpenAI 호환 클라이언트로 쿼리할 수 있습니다',
          'LM Studio는 lmstudio.ai의 데스크톱 GUI 앱으로 모델 브라우저와 내장 채팅을 제공하며, <code>lms</code> CLI와 헤드리스 <code>llmster</code> 데몬도 함께 제공합니다',
          '두 도구 모두 llama.cpp로 GGUF 모델을 실행하고 Apple Silicon에서는 MLX도 사용할 수 있으므로, 동일한 모델과 양자화에서 속도는 비슷합니다 — 직접 사용하는 하드웨어에서 측정하십시오',
        ],
      },
      body1: {
        title: '각 도구의 강점',
        content: [
          '<strong>Ollama는 개발자에게 탁월합니다: OpenAI 호환 REST API를 통해 Python 및 JavaScript 애플리케이션과 통합되며, Linux 서버에서 네이티브 백그라운드 서비스로 실행됩니다.</strong> LM Studio는 초보자에게 탁월합니다: 내장 모델 브라우저로 터미널을 사용하지 않고도 몇 분 안에 모델을 다운로드하고 채팅할 수 있습니다.',
          '두 도구 모두 llama.cpp로 GGUF 모델을 실행하므로 모델 자체의 동작은 거의 같습니다. 선택은 워크플로우의 문제이며, 그 차이는 예전보다 줄었습니다: Ollama는 이제 데스크톱 앱을 제공하고, LM Studio는 CLI와 헤드리스 데몬을 제공합니다. 다음 표는 열 가지 실용적인 항목을 정리한 것입니다.',
        ],
        columns: ['기능', '[Ollama](https://ollama.com)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { '기능': '설치 방법', 'Ollama': '앱 설치 프로그램 또는 CLI (<code>brew install ollama</code>)', 'LM Studio': 'GUI 설치 프로그램 (<code>lms</code> CLI 포함)' },
          { '기능': '채팅 인터페이스', 'Ollama': '데스크톱 앱 + 터미널 (<code>ollama run</code>)', 'LM Studio': '내장 GUI + <code>lms chat</code>' },
          { '기능': 'API 서버', 'Ollama': 'REST, 포트 11434', 'LM Studio': 'REST, 포트 1234' },
          { '기능': '모델 관리', 'Ollama': '<code>ollama pull &lt;model&gt;</code>', 'LM Studio': '탐색 + 클릭' },
          { '기능': '헤드리스 서버', 'Ollama': '예, 네이티브 백그라운드 서비스', 'LM Studio': '예, <code>llmster</code> 데몬 (<code>lms daemon up</code>)' },
          { '기능': '클라우드 모델', 'Ollama': '선택 (로그인, 유료 요금제)', 'LM Studio': '선택형 유료 요금제; 로컬 사용은 무료' },
          { '기능': '최적 사용 대상', 'Ollama': '개발자 + 서버', 'LM Studio': '초보자 + 채팅 사용' },
          { '기능': '라이선스', 'Ollama': 'MIT, 오픈 소스', 'LM Studio': '비공개 소스; 개인·업무 모두 무료' },
          { '기능': 'Mac 지원', 'Ollama': 'Apple Silicon; Intel Mac은 CPU만', 'LM Studio': 'Apple Silicon만' },
          { '기능': '최신 버전 (2026년 12월 20일 확인)', 'Ollama': 'v0.40.25 (12월 19일)', 'LM Studio': '0.4.32 (12월 19일)' },
        ],
      },
      body2: {
        title: '두 도구를 함께 사용하는 경우',
        content: [
          'Ollama와 LM Studio를 동시에 실행할 수 있습니다. LM Studio를 사용하여 새로운 모델을 탐색하고 테스트한 다음, Python 또는 JavaScript 애플리케이션에 통합할 모델을 결정하면 Ollama로 전환하십시오.',
          'Ollama는 기본적으로 포트 11434를 사용하고 LM Studio는 기본적으로 포트 1234를 사용하므로, 기본 설정에서는 충돌하지 않습니다. 포트를 커스터마이즈한 경우 OLLAMA_HOST 환경 변수를 설정하거나 LM Studio 설정에서 서버 포트를 변경하십시오.',
          '두 도구 모두 OpenAI 호환 엔드포인트를 제공하므로, 클라이언트를 전환할 때는 보통 기본 URL만 바꾸면 됩니다: Ollama는 <code>http://localhost:11434/v1</code>, LM Studio는 <code>http://localhost:1234/v1</code>입니다.',
          '설치, 모델 선택, 성능 조정을 다루는 전체 가이드는 <a href="/ko/local-llms/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio 심층 비교</a>를 참조하십시오.',
        ],
      },
      snippetSection: {
        title: 'Ollama와 LM Studio의 핵심 차이점',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama는 명령줄과 API를 중심으로 한 로컬 모델 실행 도구이고, LM Studio는 모델 검색·다운로드·채팅을 위한 데스크톱 앱입니다.' },
          { type: 'plain-terms', text: 'Ollama는 명령 한 줄을 입력하면 다른 프로그램에서도 모델을 사용할 수 있습니다. LM Studio는 창에서 클릭해 사용합니다. 두 도구 모두 모델을 한 번 내려받으면 인터넷 연결 없이 내 컴퓨터에서 채팅할 수 있습니다.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama vs LM Studio에 대한 빠른 답변',
        faqs: [
          {
            q: 'Ollama와 LM Studio를 동시에 실행할 수 있습니까?',
            a: '네. Ollama는 기본적으로 포트 11434를 사용하고 LM Studio는 포트 1234를 사용하므로 기본 설정에서 충돌하지 않습니다. 포트를 커스터마이즈한 경우에만 변경이 필요합니다.',
          },
          {
            q: 'Ollama와 LM Studio 중 어느 것이 더 빠릅니까?',
            a: '비슷합니다. 두 도구 모두 llama.cpp로 GGUF 모델을 실행하고 Apple Silicon에서는 MLX도 사용할 수 있기 때문입니다. 실제 차이는 모델, 양자화, 컨텍스트 길이, 백엔드 버전에 따라 달라지므로, 고정된 비율을 믿지 말고 직접 사용하는 하드웨어에서 측정하십시오.',
          },
          {
            q: 'LM Studio에는 커맨드 라인 인터페이스가 있습니까?',
            a: '네. <code>lms</code> CLI는 LM Studio에 포함되어 있으며 오픈 소스(MIT)입니다. 채팅, 모델 다운로드 및 로드, 로컬 서버 시작이 가능합니다. 화면이 없는 서버에서는 <code>llmster</code> 데몬이 LM Studio를 헤드리스로 실행합니다(<code>lms daemon up</code>). 다만 Ollama가 두 도구 중 더 CLI 중심입니다.',
          },
          {
            q: 'Ollama와 LM Studio는 무료입니까?',
            a: '내 컴퓨터에서 로컬 모델을 실행하는 것은 둘 다 무료입니다. 클라우드 모델은 별도의 유료 서비스입니다. 2026년 12월 20일 기준 <a href="https://ollama.com/pricing" class="text-primary hover:underline">Ollama</a>는 토큰 종량제와 월 $20 Pro, 월 $100 Max를, <a href="https://lmstudio.ai/pricing" class="text-primary hover:underline">LM Studio</a>는 에이전트 앱 Bionic용 월 $20 Bionic+와 월 $100 Pro를 안내합니다.',
          },
          {
            q: '초보자에게는 Ollama와 LM Studio 중 어느 쪽이 좋습니까?',
            a: '처음 시도할 때는 LM Studio가 대체로 더 쉽습니다. 검색, 다운로드, 채팅을 한 창에서 할 수 있기 때문입니다. 터미널 명령 하나가 편하다면 Ollama도 쉬우며, 앱이나 스크립트를 연결하려는 단계에서는 더 나은 기반이 됩니다.',
          },
          {
            q: 'Ollama를 GUI 없이 완전히 사용할 수 있습니까?',
            a: '네. Ollama는 헤드리스 및 서버 사용을 위해 설계되었습니다. Linux에서 systemd 서비스로 실행되며 GUI 의존성이 없고, 필요 시 브라우저 기반 채팅 인터페이스와 결합할 수 있습니다. 데스크톱 GUI 옵션 비교는 <a href="/ko/prompt-bites/jan-vs-lm-studio" class="text-primary hover:underline">Jan vs LM Studio</a>를 참조하십시오.',
          },
          {
            q: '올라마(Ollama)와 LM Studio는 무엇입니까?',
            a: '둘 다 언어 모델을 내 컴퓨터에서 실행하는 프로그램입니다. Ollama는 오픈 소스(MIT)이며 명령어, 데스크톱 앱, 로컬 API로 사용합니다. LM Studio는 소스가 공개되지 않은 데스크톱 앱으로 모델 브라우저, 채팅 창, 로컬 서버를 제공합니다.',
          },
          {
            q: '회사 업무에 사용해도 됩니까?',
            a: '내부 용도라면 가능합니다. Ollama는 MIT 라이선스입니다. LM Studio는 2025년 7월 8일부터 업무용도 무료이며, <a href="https://lmstudio.ai/app-terms" class="text-primary hover:underline">앱 이용 약관</a>은 개인 및 사내 업무 사용을 허용하지만 제3자에게 서비스로 제공하는 것은 허용하지 않습니다. 내려받는 모델의 라이선스도 각각 확인하십시오.',
          },
          {
            q: '로컬 API는 비밀번호로 보호됩니까?',
            a: '기본적으로는 아닙니다. Ollama는 <code>OLLAMA_HOST</code>를 바꾸지 않으면 127.0.0.1에서만 대기하며 <a href="https://docs.ollama.com/api/authentication" class="text-primary hover:underline">로컬 API에는 인증이 없습니다</a>. LM Studio는 <a href="https://lmstudio.ai/docs/developer/core/authentication" class="text-primary hover:underline">API 토큰</a>을 요구하도록 설정할 수 있으나 처음에는 꺼져 있습니다. 방화벽, VPN, 인증 프록시 없이 인터넷에 포트를 열지 마십시오.',
          },
          {
            q: 'OpenCode나 Claude Code 같은 코딩 도구와 함께 쓸 수 있습니까?',
            a: '두 도구 모두 OpenAI 호환 및 Anthropic 호환 엔드포인트를 제공하므로 기본 URL을 지정할 수 있는 도구에서 사용할 수 있습니다. Ollama에는 <code>ollama launch opencode</code>라는 바로가기도 있습니다. 결과는 모델과 컨텍스트 길이에 따라 달라지므로 먼저 시험해 보십시오.',
          },
          {
            q: '내 문서로 채팅하려면 어느 쪽이 좋습니까?',
            a: 'LM Studio는 채팅에 <a href="https://lmstudio.ai/docs/app/basics/rag" class="text-primary hover:underline">.docx, .pdf, .txt 파일을 첨부</a>할 수 있습니다. <a href="https://ollama.com/blog/new-app" class="text-primary hover:underline">macOS·Windows용 Ollama 앱</a>도 텍스트와 PDF 파일을 끌어다 놓을 수 있습니다. 긴 문서는 컨텍스트 길이가 충분한지 확인하십시오.',
          },
          {
            q: '같은 모델 파일을 두 도구에서 쓸 수 있습니까?',
            a: 'GGUF 파일이면 대체로 가능합니다. Ollama는 <code>FROM ./model.gguf</code>를 적은 <code>Modelfile</code>과 <code>ollama create</code>로 가져옵니다. LM Studio는 <code>lms import ./model.gguf --copy</code>를 사용하며, <code>--copy</code>가 없으면 파일이 이동됩니다. 모든 아키텍처와 채팅 템플릿이 그대로 옮겨지지는 않습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 자료',
        items: [
          '[Ollama vs LM Studio 심층 비교](/ko/local-llms/ollama-vs-lm-studio)',
          '[Jan vs LM Studio](/ko/prompt-bites/jan-vs-lm-studio)',
          '[Ollama 최고의 프론트엔드](/ko/prompt-bites/best-frontend-for-ollama)',
          '[LM Studio는 안전합니까? 개인정보, 보안 취약점, 설정](/ko/local-llms/is-lm-studio-safe)',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[Ollama 릴리스](https://github.com/ollama/ollama/releases)',
          '[Ollama FAQ: 포트, 네트워크, 클라우드](https://docs.ollama.com/faq)',
          '[Ollama 요금](https://ollama.com/pricing)',
          '[LM Studio 변경 내역](https://lmstudio.ai/changelog/lmstudio)',
          '[LM Studio 시스템 요구 사항](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio 요금](https://lmstudio.ai/pricing)',
          '[LM Studio 업무용 무료 안내](https://lmstudio.ai/blog/free-for-work)',
        ],
      },
    },
  },
}
