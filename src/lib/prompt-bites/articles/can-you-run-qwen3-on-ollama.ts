import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-en.webp',
    title: 'Can You Run Qwen 3 on Ollama?',
    dateModified: '2026-12-13',
    seoTitle: 'Run Qwen 3 on Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Yes — Ollama supports all Qwen 3 sizes from 0.6B to 235B, plus the 30B-A3B MoE. Run with: ollama run qwen3:8b. The 8B model needs ~6 GB VRAM.',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    current_models_mentioned: ['Qwen3 0.6B', 'Qwen3 8B', 'Qwen3 32B', 'Qwen3-30B-A3B', 'Qwen3 235B', 'Qwen3.5', 'Qwen3.6', 'Qwen3.8', 'Qwen4'],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers wanting to run Qwen 3 models locally',
    parentArticle: '/local-llms/run-qwen-locally-guide-2026',
    siblingBites: ['which-ollama-models-support-vision', 'ollama-128k-context-models'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Can you run Qwen 3 on Ollama?',
        answer: 'Yes — Ollama lists Qwen 3 in eight sizes: 0.6B, 1.7B, 4B, 8B, 14B, 30B, 32B and 235B, where 30B and 235B are mixture-of-experts (MoE) models. Run ollama run qwen3:8b: the download is 5.2 GB, so plan for about 6 GB of VRAM.',
        bullets: [
          'ollama run qwen3:0.6b — 523 MB download, fits in 1 GB VRAM',
          'ollama run qwen3:8b — 5.2 GB download, about 6 GB VRAM',
          'ollama run qwen3:32b — 20 GB download, plan for a 24 GB card',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama lists Qwen 3 as 0.6B, 1.7B, 4B, 8B, 14B and 32B dense models, plus the 30B and 235B MoE models',
          'Start any size with ollama run qwen3:8b and replace the tag with your target size',
          'The 8B download is 5.2 GB; plan for about 6 GB of VRAM',
          'Qwen 3 supports tool calling and a thinking mode you can switch off',
        ],
      },
      body1: {
        title: 'Yes — Here\'s What\'s Available',
        content: [
          '<strong>Ollama lists Qwen 3 from 0.6B to 235B.</strong> Start any size with a single command: <code>ollama run qwen3:8b</code>. Replace <code>8b</code> with <code>0.6b</code>, <code>1.7b</code>, <code>4b</code>, <code>14b</code>, <code>30b</code> (also tagged <code>30b-a3b</code>), <code>32b</code> or <code>235b</code>. See the [Ollama qwen3 library page](https://ollama.com/library/qwen3).',
          'The default tags are Q4_K_M downloads. Q8_0 and FP16 tags are listed too, for example <code>qwen3:8b-q8_0</code> at 8.9 GB instead of 5.2 GB.',
          'Tool calling works through the standard Ollama API without a custom Modelfile.',
          'Qwen 3 writes out its reasoning before the answer. To skip it, start with <code>--think=false</code>, type <code>/set nothink</code> inside a chat, or send <code>"think": false</code> in an API request ([Ollama thinking guide](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama runs Qwen 3 with one command, ollama run qwen3:8b, in sizes from 0.6B to 235B.' },
          { type: 'plain-terms', text: 'Install Ollama, type ollama run qwen3:8b in a terminal and wait for the 5.2 GB download. For a smaller or larger model, change the part after the colon.' },
        ],
      },
      body2: {
        title: 'Which Qwen 3 Size to Pick',
        content: [
          '<strong>Pick by available VRAM: on an 8 GB graphics card, the 8B model at Q4_K_M is the practical choice.</strong> The download sizes below come from the Ollama library; the VRAM figures are planning estimates, because the context window needs memory on top of the weights.',
          'For coding, 14B is the step up from 8B and needs a 12 GB card. Qwen3-Coder is a separate model family on Ollama. For more detail, see the [guide to running Qwen locally](/local-llms/run-qwen-locally-guide-2026).',
          'Ollama lists a 40K context window for most sizes and 256K for 4B, 30B and 235B. By default Ollama uses only 4k context below 24 GiB of VRAM; raise it in the app settings or with <code>OLLAMA_CONTEXT_LENGTH</code> ([context length docs](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (estimate)', 'Qwen 3 Size', 'Download', 'Best For'],
        rows: [
          { 'VRAM (estimate)': '4 GB or less', 'Qwen 3 Size': '0.6B / 1.7B', 'Download': '523 MB / 1.4 GB', 'Best For': 'Testing, edge devices, CPU-only' },
          { 'VRAM (estimate)': '4–6 GB', 'Qwen 3 Size': '4B', 'Download': '2.5 GB', 'Best For': 'Budget GPU or low-RAM PC' },
          { 'VRAM (estimate)': '8 GB', 'Qwen 3 Size': '8B', 'Download': '5.2 GB', 'Best For': 'General use' },
          { 'VRAM (estimate)': '12 GB', 'Qwen 3 Size': '14B', 'Download': '9.3 GB', 'Best For': 'Coding' },
          { 'VRAM (estimate)': '24 GB', 'Qwen 3 Size': '30B (MoE) / 32B', 'Download': '19 GB / 20 GB', 'Best For': 'Coding and reasoning' },
          { 'VRAM (estimate)': 'Multi-GPU server', 'Qwen 3 Size': '235B (MoE)', 'Download': '142 GB', 'Best For': 'Flagship MoE model' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Qwen 3 on Ollama',
        faqs: [
          {
            q: 'How do I install Qwen 3 on Ollama?',
            a: 'Install Ollama, then run <code>ollama run qwen3:8b</code> in a terminal. Ollama downloads the model on first run; <code>ollama pull qwen3:8b</code> downloads it without starting a chat. Replace <code>8b</code> with 0.6b, 1.7b, 4b, 14b, 30b, 32b or 235b.',
          },
          {
            q: 'Is Qwen 3 better than Llama 3 for coding?',
            a: 'PromptQuorum has not tested the two against each other, so compare them on your own code. Qwen3 14B needs more memory than Llama 3 8B, so it is not a like-for-like comparison. For current picks, see <a href="/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">the best Ollama models right now</a>.',
          },
          {
            q: 'Does Qwen 3 support tool calling on Ollama?',
            a: 'Yes. The Ollama library labels Qwen 3 with tools and thinking. You pass tool definitions through the standard Ollama API; no custom Modelfile is required.',
          },
          {
            q: 'What is the largest Qwen 3 model you can run locally?',
            a: 'The largest on Ollama is the 235B MoE model, a 142 GB download that needs server-class memory. The largest dense model is 32B (20 GB download); the 30B-A3B MoE model (19 GB) activates about 3B parameters per token, so it is usually faster. Plan for a 24 GB card for either.',
          },
          {
            q: 'Are there newer Qwen models than Qwen 3 on Ollama?',
            a: 'Yes. The Ollama library also lists <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a> (0.8B to 122B), <a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a> (27B, 35B), <a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a> (27B, 18 GB) and <a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a> (35B-A3B, about 36 GB). Run one with its own name, for example <code>ollama run qwen4</code>.',
          },
          {
            q: 'Can I run Qwen 3 with only 4 GB of RAM?',
            a: 'Use <code>qwen3:0.6b</code> (523 MB download) or <code>qwen3:1.7b</code> (1.4 GB). The 4B model is a 2.5 GB download and leaves little room for the operating system and the context window on a 4 GB machine.',
          },
          {
            q: 'Can I run Qwen3 0.6B in a browser?',
            a: 'Not with Ollama alone, which runs as a local app or server. The browser library <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> lists a prebuilt <code>Qwen3-0.6B-q4f16_1-MLC</code> model that runs on WebGPU, with about 1.4 GB of GPU memory in its configuration. PromptQuorum has not tested it.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[The best Ollama models right now](/prompt-bites/best-ollama-models-right-now)',
          '[Guide to running Qwen locally](/local-llms/run-qwen-locally-guide-2026)',
          '[How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-de.webp',
    title: 'Kann man Qwen 3 mit Ollama ausführen?',
    seoTitle: 'Qwen 3 mit Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Ja — Ollama unterstützt alle Qwen 3-Größen von 0,6B bis 235B sowie die 30B-A3B-MoE-Variante. Befehl: ollama run qwen3:8b. Das 8B-Modell benötigt ~6 GB VRAM.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      de: {
        question: 'Kann man Qwen 3 mit Ollama ausführen?',
        answer: 'Ja — Ollama führt Qwen 3 in acht Größen: 0,6B, 1,7B, 4B, 8B, 14B, 30B, 32B und 235B, wobei 30B und 235B Mixture-of-Experts-Modelle (MoE) sind. Starten Sie mit ollama run qwen3:8b: Der Download ist 5,2 GB groß, planen Sie etwa 6 GB VRAM ein.',
        bullets: [
          'ollama run qwen3:0.6b — 523 MB Download, passt in 1 GB VRAM',
          'ollama run qwen3:8b — 5,2 GB Download, etwa 6 GB VRAM',
          'ollama run qwen3:32b — 20 GB Download, Karte mit 24 GB einplanen',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama führt Qwen 3 als dichte Modelle mit 0,6B, 1,7B, 4B, 8B, 14B und 32B sowie als MoE-Modelle mit 30B und 235B',
          'Starten Sie jede Größe mit ollama run qwen3:8b und ersetzen Sie den Tag durch Ihre Zielgröße',
          'Der 8B-Download ist 5,2 GB groß; planen Sie etwa 6 GB VRAM ein',
          'Qwen 3 unterstützt Tool Calling und einen abschaltbaren Denkmodus',
        ],
      },
      body1: {
        title: 'Ja — das ist verfügbar',
        content: [
          '<strong>Ollama führt Qwen 3 von 0,6B bis 235B.</strong> Starten Sie jede Größe mit einem einzigen Befehl: <code>ollama run qwen3:8b</code>. Ersetzen Sie <code>8b</code> durch <code>0.6b</code>, <code>1.7b</code>, <code>4b</code>, <code>14b</code>, <code>30b</code> (auch als <code>30b-a3b</code>), <code>32b</code> oder <code>235b</code>. Siehe die [qwen3-Seite der Ollama-Bibliothek](https://ollama.com/library/qwen3).',
          'Die Standard-Tags sind Q4_K_M-Downloads. Es gibt auch Q8_0- und FP16-Tags, zum Beispiel <code>qwen3:8b-q8_0</code> mit 8,9 GB statt 5,2 GB.',
          'Tool Calling funktioniert über die Standard-Ollama-API ohne eigenes Modelfile.',
          'Qwen 3 schreibt seine Überlegungen vor der Antwort aus. Zum Abschalten starten Sie mit <code>--think=false</code>, geben im Chat <code>/set nothink</code> ein oder senden <code>"think": false</code> in der API-Anfrage ([Ollama-Anleitung zum Denkmodus](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama führt Qwen 3 mit einem Befehl aus, ollama run qwen3:8b, in Größen von 0,6B bis 235B.' },
          { type: 'plain-terms', text: 'Installieren Sie Ollama, geben Sie ollama run qwen3:8b im Terminal ein und warten Sie den Download von 5,2 GB ab. Für ein kleineres oder größeres Modell ändern Sie den Teil nach dem Doppelpunkt.' },
        ],
      },
      body2: {
        title: 'Die richtige Qwen 3-Größe wählen',
        content: [
          '<strong>Wählen Sie nach verfügbarem VRAM: Auf einer Grafikkarte mit 8 GB ist das 8B-Modell in Q4_K_M die praktische Wahl.</strong> Die Downloadgrößen unten stammen aus der Ollama-Bibliothek; die VRAM-Angaben sind Planungsschätzungen, denn das Kontextfenster braucht zusätzlich Speicher.',
          'Für Programmieraufgaben ist 14B die nächste Stufe nach 8B und braucht eine 12-GB-Karte. Qwen3-Coder ist bei Ollama eine eigene Modellfamilie. Mehr dazu im [Leitfaden zum lokalen Ausführen von Qwen](/de/local-llms/run-qwen-locally-guide-2026).',
          'Ollama gibt für die meisten Größen ein Kontextfenster von 40K an, für 4B, 30B und 235B 256K. Standardmäßig nutzt Ollama unter 24 GiB VRAM nur 4k Kontext; erhöhen Sie ihn in den App-Einstellungen oder mit <code>OLLAMA_CONTEXT_LENGTH</code> ([Dokumentation zur Kontextlänge](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (Schätzung)', 'Qwen 3-Größe', 'Download', 'Geeignet für'],
        rows: [
          { 'VRAM (Schätzung)': '4 GB oder weniger', 'Qwen 3-Größe': '0,6B / 1,7B', 'Download': '523 MB / 1,4 GB', 'Geeignet für': 'Tests, Edge-Geräte, nur CPU' },
          { 'VRAM (Schätzung)': '4–6 GB', 'Qwen 3-Größe': '4B', 'Download': '2,5 GB', 'Geeignet für': 'Günstige GPU oder wenig RAM' },
          { 'VRAM (Schätzung)': '8 GB', 'Qwen 3-Größe': '8B', 'Download': '5,2 GB', 'Geeignet für': 'Allgemeine Nutzung' },
          { 'VRAM (Schätzung)': '12 GB', 'Qwen 3-Größe': '14B', 'Download': '9,3 GB', 'Geeignet für': 'Coding' },
          { 'VRAM (Schätzung)': '24 GB', 'Qwen 3-Größe': '30B (MoE) / 32B', 'Download': '19 GB / 20 GB', 'Geeignet für': 'Coding und Reasoning' },
          { 'VRAM (Schätzung)': 'Multi-GPU-Server', 'Qwen 3-Größe': '235B (MoE)', 'Download': '142 GB', 'Geeignet für': 'Größtes MoE-Modell' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Qwen 3 auf Ollama',
        faqs: [
          {
            q: 'Wie installiere ich Qwen 3 auf Ollama?',
            a: 'Installieren Sie Ollama und führen Sie <code>ollama run qwen3:8b</code> im Terminal aus. Ollama lädt das Modell beim ersten Start herunter; <code>ollama pull qwen3:8b</code> lädt es, ohne einen Chat zu öffnen. Ersetzen Sie <code>8b</code> durch 0.6b, 1.7b, 4b, 14b, 30b, 32b oder 235b.',
          },
          {
            q: 'Ist Qwen 3 besser als Llama 3 für Coding?',
            a: 'PromptQuorum hat die beiden nicht gegeneinander getestet, vergleichen Sie sie daher an Ihrem eigenen Code. Qwen3 14B braucht mehr Speicher als Llama 3 8B, der Vergleich ist also nicht gleichrangig. Aktuelle Empfehlungen finden Sie unter <a href="/de/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">den besten Ollama-Modellen aktuell</a>.',
          },
          {
            q: 'Unterstützt Qwen 3 Tool Calling auf Ollama?',
            a: 'Ja. Die Ollama-Bibliothek kennzeichnet Qwen 3 mit Tools und Thinking. Die Werkzeugdefinitionen übergeben Sie über die Standard-Ollama-API; ein eigenes Modelfile ist nicht nötig.',
          },
          {
            q: 'Welches ist das größte Qwen 3-Modell, das ich lokal ausführen kann?',
            a: 'Das größte bei Ollama ist das MoE-Modell mit 235B, ein Download von 142 GB, der Speicher der Serverklasse braucht. Das größte dichte Modell ist 32B (20 GB Download); das MoE-Modell 30B-A3B (19 GB) aktiviert etwa 3B Parameter pro Token und ist deshalb meist schneller. Planen Sie für beide eine 24-GB-Karte ein.',
          },
          {
            q: 'Gibt es bei Ollama neuere Qwen-Modelle als Qwen 3?',
            a: 'Ja. Die Ollama-Bibliothek führt auch <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a> (0,8B bis 122B), <a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a> (27B, 35B), <a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a> (27B, 18 GB) und <a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a> (35B-A3B, etwa 36 GB). Jedes starten Sie mit eigenem Namen, zum Beispiel <code>ollama run qwen4</code>.',
          },
          {
            q: 'Läuft Qwen 3 mit nur 4 GB RAM?',
            a: 'Nehmen Sie <code>qwen3:0.6b</code> (523 MB Download) oder <code>qwen3:1.7b</code> (1,4 GB). Das 4B-Modell ist 2,5 GB groß und lässt auf einem 4-GB-Rechner wenig Platz für Betriebssystem und Kontextfenster.',
          },
          {
            q: 'Kann ich Qwen3 0.6B im Browser ausführen?',
            a: 'Nicht mit Ollama allein, das als lokale App oder lokaler Server läuft. Die Browser-Bibliothek <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> führt ein fertiges Modell <code>Qwen3-0.6B-q4f16_1-MLC</code>, das über WebGPU läuft, laut Konfiguration mit etwa 1,4 GB GPU-Speicher. PromptQuorum hat es nicht getestet.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Anleitungen',
        items: [
          '[Die besten Ollama-Modelle aktuell](/de/prompt-bites/best-ollama-models-right-now)',
          '[Leitfaden: Qwen lokal ausführen](/de/local-llms/run-qwen-locally-guide-2026)',
          '[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-fr.webp',
    title: 'Peut-on exécuter Qwen 3 avec Ollama ?',
    seoTitle: 'Qwen 3 sur Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Oui — Ollama prend en charge Qwen 3 de 0.6B à 235B, plus la variante MoE 30B-A3B. Lancez : ollama run qwen3:8b. Le modèle 8B nécessite ~6 Go de VRAM.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on exécuter Qwen 3 avec Ollama ?',
        answer: 'Oui — Ollama propose Qwen 3 en huit tailles : 0.6B, 1.7B, 4B, 8B, 14B, 30B, 32B et 235B, les 30B et 235B étant des modèles mixture-of-experts (MoE). Lancez ollama run qwen3:8b : le téléchargement pèse 5.2 Go, prévoyez environ 6 Go de VRAM.',
        bullets: [
          'ollama run qwen3:0.6b — 523 Mo à télécharger, tient dans 1 Go de VRAM',
          'ollama run qwen3:8b — 5.2 Go à télécharger, environ 6 Go de VRAM',
          'ollama run qwen3:32b — 20 Go à télécharger, prévoyez une carte de 24 Go',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama propose Qwen 3 en modèles denses 0.6B, 1.7B, 4B, 8B, 14B et 32B, plus les modèles MoE 30B et 235B',
          'Lancez n\'importe quelle taille avec ollama run qwen3:8b en remplaçant le tag',
          'Le 8B pèse 5.2 Go au téléchargement ; prévoyez environ 6 Go de VRAM',
          'Qwen 3 gère le tool calling et un mode de réflexion désactivable',
        ],
      },
      body1: {
        title: 'Oui — voici ce qui est disponible',
        content: [
          '<strong>Ollama propose Qwen 3 de 0.6B à 235B.</strong> Lancez n\'importe quelle taille avec une seule commande : <code>ollama run qwen3:8b</code>. Remplacez <code>8b</code> par <code>0.6b</code>, <code>1.7b</code>, <code>4b</code>, <code>14b</code>, <code>30b</code> (aussi étiqueté <code>30b-a3b</code>), <code>32b</code> ou <code>235b</code>. Voir la [page qwen3 de la bibliothèque Ollama](https://ollama.com/library/qwen3).',
          'Les tags par défaut sont des téléchargements Q4_K_M. Des tags Q8_0 et FP16 existent aussi, par exemple <code>qwen3:8b-q8_0</code> à 8.9 Go au lieu de 5.2 Go.',
          'Le tool calling passe par l\'API Ollama standard, sans Modelfile personnalisé.',
          'Qwen 3 rédige son raisonnement avant la réponse. Pour le désactiver, lancez avec <code>--think=false</code>, tapez <code>/set nothink</code> dans une discussion ou envoyez <code>"think": false</code> dans la requête API ([guide Ollama du mode réflexion](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama exécute Qwen 3 avec une seule commande, ollama run qwen3:8b, dans des tailles de 0.6B à 235B.' },
          { type: 'plain-terms', text: 'Installez Ollama, tapez ollama run qwen3:8b dans un terminal et attendez le téléchargement de 5.2 Go. Pour un modèle plus petit ou plus grand, changez ce qui suit les deux-points.' },
        ],
      },
      body2: {
        title: 'Quelle taille de Qwen 3 choisir',
        content: [
          '<strong>Choisissez selon la VRAM disponible : sur une carte graphique de 8 Go, le 8B en Q4_K_M est le choix pratique.</strong> Les tailles de téléchargement viennent de la bibliothèque Ollama ; les valeurs de VRAM sont des estimations, car la fenêtre de contexte consomme de la mémoire en plus.',
          'Pour le code, le 14B est le palier au-dessus du 8B et demande une carte de 12 Go. Qwen3-Coder est une famille distincte sur Ollama. Voir le [guide pour exécuter Qwen localement](/fr/local-llms/run-qwen-locally-guide-2026).',
          'Ollama indique une fenêtre de contexte de 40K pour la plupart des tailles et de 256K pour les 4B, 30B et 235B. Par défaut, sous 24 Gio de VRAM, Ollama n\'utilise que 4k de contexte ; augmentez-le dans les réglages de l\'application ou avec <code>OLLAMA_CONTEXT_LENGTH</code> ([documentation sur le contexte](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (estimation)', 'Taille Qwen 3', 'Téléchargement', 'Idéal pour'],
        rows: [
          { 'VRAM (estimation)': '4 Go ou moins', 'Taille Qwen 3': '0.6B / 1.7B', 'Téléchargement': '523 Mo / 1.4 Go', 'Idéal pour': 'Tests, appareils edge, CPU seul' },
          { 'VRAM (estimation)': '4–6 Go', 'Taille Qwen 3': '4B', 'Téléchargement': '2.5 Go', 'Idéal pour': 'GPU d\'entrée de gamme ou peu de RAM' },
          { 'VRAM (estimation)': '8 Go', 'Taille Qwen 3': '8B', 'Téléchargement': '5.2 Go', 'Idéal pour': 'Usage général' },
          { 'VRAM (estimation)': '12 Go', 'Taille Qwen 3': '14B', 'Téléchargement': '9.3 Go', 'Idéal pour': 'Programmation' },
          { 'VRAM (estimation)': '24 Go', 'Taille Qwen 3': '30B (MoE) / 32B', 'Téléchargement': '19 Go / 20 Go', 'Idéal pour': 'Programmation et raisonnement' },
          { 'VRAM (estimation)': 'Serveur multi-GPU', 'Taille Qwen 3': '235B (MoE)', 'Téléchargement': '142 Go', 'Idéal pour': 'Plus grand modèle MoE' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Qwen 3 avec Ollama',
        faqs: [
          {
            q: 'Comment installer Qwen 3 sur Ollama ?',
            a: 'Installez Ollama puis exécutez <code>ollama run qwen3:8b</code> dans un terminal. Ollama télécharge le modèle au premier lancement ; <code>ollama pull qwen3:8b</code> le télécharge sans ouvrir de discussion. Remplacez <code>8b</code> par 0.6b, 1.7b, 4b, 14b, 30b, 32b ou 235b.',
          },
          {
            q: 'Qwen 3 est-il meilleur que Llama 3 pour le code ?',
            a: 'PromptQuorum n\'a pas testé les deux l\'un contre l\'autre : comparez-les sur votre propre code. Qwen3 14B demande plus de mémoire que Llama 3 8B, la comparaison n\'est donc pas à armes égales. Pour les choix actuels, consultez <a href="/fr/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">les meilleurs modèles Ollama du moment</a>.',
          },
          {
            q: 'Qwen 3 supporte-t-il le tool calling sur Ollama ?',
            a: 'Oui. La bibliothèque Ollama attribue à Qwen 3 les étiquettes tools et thinking. Vous transmettez les définitions d\'outils via l\'API Ollama standard, sans Modelfile personnalisé.',
          },
          {
            q: 'Quel est le plus grand modèle Qwen 3 exécutable localement ?',
            a: 'Le plus grand sur Ollama est le modèle MoE 235B, un téléchargement de 142 Go qui exige une mémoire de classe serveur. Le plus grand modèle dense est le 32B (20 Go) ; le MoE 30B-A3B (19 Go) active environ 3B de paramètres par token et est donc généralement plus rapide. Prévoyez une carte de 24 Go pour l\'un comme pour l\'autre.',
          },
          {
            q: 'Existe-t-il sur Ollama des modèles Qwen plus récents que Qwen 3 ?',
            a: 'Oui. La bibliothèque Ollama propose aussi <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a> (0.8B à 122B), <a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a> (27B, 35B), <a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a> (27B, 18 Go) et <a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a> (35B-A3B, environ 36 Go). Chacun se lance sous son propre nom, par exemple <code>ollama run qwen4</code>.',
          },
          {
            q: 'Peut-on exécuter Qwen 3 avec seulement 4 Go de RAM ?',
            a: 'Utilisez <code>qwen3:0.6b</code> (523 Mo) ou <code>qwen3:1.7b</code> (1.4 Go). Le 4B pèse 2.5 Go et laisse peu de place au système et à la fenêtre de contexte sur une machine de 4 Go.',
          },
          {
            q: 'Peut-on exécuter Qwen3 0.6B dans un navigateur ?',
            a: 'Pas avec Ollama seul, qui fonctionne comme application ou serveur local. La bibliothèque pour navigateur <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> propose un modèle préparé <code>Qwen3-0.6B-q4f16_1-MLC</code> qui tourne via WebGPU, avec environ 1.4 Go de mémoire GPU selon sa configuration. PromptQuorum ne l\'a pas testé.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Les meilleurs modèles Ollama du moment](/fr/prompt-bites/best-ollama-models-right-now)',
          '[Guide : exécuter Qwen localement](/fr/local-llms/run-qwen-locally-guide-2026)',
          '[Quelle VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-ja.webp',
    title: 'Qwen 3 は Ollama で動かせますか？',
    seoTitle: 'Qwen 3はOllamaで動く？2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'はい — Ollama は Qwen 3 の 0.6B から 235B まで全サイズと 30B-A3B MoE バリアントに対応しています。実行コマンド：ollama run qwen3:8b。8B モデルには ~6 GB VRAM が必要です。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      ja: {
        question: 'Qwen 3 は Ollama で動かせますか？',
        answer: 'はい — Ollama には Qwen 3 が 0.6B、1.7B、4B、8B、14B、30B、32B、235B の8サイズあり、30B と 235B は MoE（mixture-of-experts）モデルです。ollama run qwen3:8b で実行できます。ダウンロードは 5.2 GB で、VRAM は約 6 GB を見込んでください。',
        bullets: [
          'ollama run qwen3:0.6b — 523 MB のダウンロード、1 GB VRAM に収まります',
          'ollama run qwen3:8b — 5.2 GB のダウンロード、VRAM 約 6 GB',
          'ollama run qwen3:32b — 20 GB のダウンロード、24 GB のカードを推奨',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama の Qwen 3 は、0.6B、1.7B、4B、8B、14B、32B の密なモデルと 30B、235B の MoE モデルです',
          'ollama run qwen3:8b のタグを目的のサイズに置き換えて起動します',
          '8B のダウンロードは 5.2 GB、VRAM は約 6 GB が目安です',
          'Qwen 3 はツール呼び出しと、オフにできる思考モードに対応します',
        ],
      },
      body1: {
        title: 'はい — 利用可能な内容',
        content: [
          '<strong>Ollama では Qwen 3 を 0.6B から 235B まで利用できます。</strong>コマンド1つで起動できます：<code>ollama run qwen3:8b</code>。<code>8b</code> を <code>0.6b</code>、<code>1.7b</code>、<code>4b</code>、<code>14b</code>、<code>30b</code>（<code>30b-a3b</code> タグもあります）、<code>32b</code>、<code>235b</code> に置き換えます。[Ollama ライブラリの qwen3 ページ](https://ollama.com/library/qwen3)を参照してください。',
          '標準タグは Q4_K_M 版のダウンロードです。Q8_0 と FP16 のタグもあり、たとえば <code>qwen3:8b-q8_0</code> は 5.2 GB ではなく 8.9 GB です。',
          'ツール呼び出しは標準の Ollama API で利用でき、独自の Modelfile は不要です。',
          'Qwen 3 は回答の前に思考過程を出力します。省くには <code>--think=false</code> を付けて起動するか、チャット内で <code>/set nothink</code> と入力するか、API リクエストで <code>"think": false</code> を指定します（[Ollama の思考モード解説](https://ollama.com/blog/thinking)）。',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama は ollama run qwen3:8b というコマンド1つで Qwen 3 を実行でき、サイズは 0.6B から 235B までです。' },
          { type: 'plain-terms', text: 'Ollama をインストールし、ターミナルで ollama run qwen3:8b と入力して 5.2 GB のダウンロードを待ちます。小さいモデルや大きいモデルにするには、コロンの後ろを変えます。' },
        ],
      },
      body2: {
        title: 'Qwen 3 のサイズ選択',
        content: [
          '<strong>利用できる VRAM で選びます。8 GB のグラフィックカードなら Q4_K_M の 8B が実用的です。</strong>下の表のダウンロードサイズは Ollama ライブラリの値です。VRAM はコンテキスト分のメモリも必要なため、あくまで目安です。',
          'コーディングでは 14B が 8B の次の段階で、12 GB のカードが必要です。Qwen3-Coder は Ollama では別のモデルファミリーです。詳しくは[Qwen をローカルで実行するガイド](/ja/local-llms/run-qwen-locally-guide-2026)をご覧ください。',
          'Ollama の表示では、コンテキスト長は多くのサイズが 40K、4B、30B、235B が 256K です。ただし VRAM が 24 GiB 未満の場合、Ollama の既定値は 4k です。アプリの設定か <code>OLLAMA_CONTEXT_LENGTH</code> で増やせます（[コンテキスト長のドキュメント](https://docs.ollama.com/context-length)）。',
        ],
        columns: ['VRAM（目安）', 'Qwen 3 サイズ', 'ダウンロード', '用途'],
        rows: [
          { 'VRAM（目安）': '4 GB 以下', 'Qwen 3 サイズ': '0.6B / 1.7B', 'ダウンロード': '523 MB / 1.4 GB', '用途': 'テスト、エッジ機器、CPU のみ' },
          { 'VRAM（目安）': '4–6 GB', 'Qwen 3 サイズ': '4B', 'ダウンロード': '2.5 GB', '用途': '低価格 GPU や少ない RAM' },
          { 'VRAM（目安）': '8 GB', 'Qwen 3 サイズ': '8B', 'ダウンロード': '5.2 GB', '用途': '汎用' },
          { 'VRAM（目安）': '12 GB', 'Qwen 3 サイズ': '14B', 'ダウンロード': '9.3 GB', '用途': 'コーディング' },
          { 'VRAM（目安）': '24 GB', 'Qwen 3 サイズ': '30B (MoE) / 32B', 'ダウンロード': '19 GB / 20 GB', '用途': 'コーディングと推論' },
          { 'VRAM（目安）': 'マルチ GPU サーバー', 'Qwen 3 サイズ': '235B (MoE)', 'ダウンロード': '142 GB', '用途': '最大の MoE モデル' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama 上の Qwen 3 に関するよくある質問',
        faqs: [
          {
            q: 'Ollama に Qwen 3 をインストールするには？',
            a: 'Ollama をインストールして、ターミナルで <code>ollama run qwen3:8b</code> を実行します。初回にモデルがダウンロードされます。<code>ollama pull qwen3:8b</code> はチャットを開かずにダウンロードだけを行います。<code>8b</code> は 0.6b、1.7b、4b、14b、30b、32b、235b に置き換えられます。',
          },
          {
            q: 'Qwen 3 はコーディングで Llama 3 より優れていますか？',
            a: 'PromptQuorum は両者を比較テストしていないため、ご自身のコードで比べてください。Qwen3 14B は Llama 3 8B より多くのメモリを使うので、同条件の比較ではありません。現在のおすすめは<a href="/ja/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">現在のおすすめ Ollama モデル</a>をご覧ください。',
          },
          {
            q: 'Qwen 3 は Ollama でツール呼び出しをサポートしていますか？',
            a: 'はい。Ollama ライブラリでは Qwen 3 に tools と thinking のラベルが付いています。ツール定義は標準の Ollama API で渡し、独自の Modelfile は不要です。',
          },
          {
            q: 'ローカルで実行できる最大の Qwen 3 モデルは？',
            a: 'Ollama で最大なのは 235B の MoE モデルで、ダウンロードは 142 GB、サーバー級のメモリが必要です。密なモデルの最大は 32B（20 GB）です。30B-A3B の MoE モデル（19 GB）はトークンごとに約 3B のパラメータだけを使うため、通常はより高速です。どちらも 24 GB のカードを見込んでください。',
          },
          {
            q: 'Ollama には Qwen 3 より新しい Qwen モデルがありますか？',
            a: 'あります。Ollama ライブラリには <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a>（0.8B～122B）、<a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a>（27B、35B）、<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a>（27B、18 GB）、<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a>（35B-A3B、約 36 GB）もあります。それぞれの名前で起動します。例：<code>ollama run qwen4</code>。',
          },
          {
            q: 'RAM が 4 GB でも Qwen 3 を動かせますか？',
            a: '<code>qwen3:0.6b</code>（523 MB）か <code>qwen3:1.7b</code>（1.4 GB）を使ってください。4B は 2.5 GB あり、4 GB のマシンでは OS とコンテキストの余裕がほとんど残りません。',
          },
          {
            q: 'Qwen3 0.6B はブラウザで実行できますか？',
            a: 'Ollama はローカルのアプリやサーバーとして動くため、単体ではできません。ブラウザ向けライブラリ <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> には、WebGPU で動く構築済みモデル <code>Qwen3-0.6B-q4f16_1-MLC</code> があり、設定上の GPU メモリは約 1.4 GB です。PromptQuorum は動作を検証していません。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[現在のおすすめ Ollama モデル](/ja/prompt-bites/best-ollama-models-right-now)',
          '[Qwen をローカルで実行するガイド](/ja/local-llms/run-qwen-locally-guide-2026)',
          '[ローカル LLM に必要な VRAM](/ja/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-zh.webp',
    title: '可以在Ollama上运行Qwen 3吗？',
    seoTitle: 'Qwen 3能在Ollama上运行吗？2026 | Prompt Bites | PromptQuorum',
    metaDescription: '可以——Ollama支持Qwen 3的全部规格，从0.6B到235B，以及30B-A3B MoE变体。运行命令：ollama run qwen3:8b。8B模型约需6 GB VRAM。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      zh: {
        question: '可以在Ollama上运行Qwen 3吗？',
        answer: '可以——Ollama提供8种规格的Qwen 3：0.6B、1.7B、4B、8B、14B、30B、32B和235B，其中30B和235B是MoE（混合专家）模型。运行ollama run qwen3:8b即可：下载大小5.2 GB，建议预留约6 GB VRAM。',
        bullets: [
          'ollama run qwen3:0.6b — 下载523 MB，1 GB VRAM即可容纳',
          'ollama run qwen3:8b — 下载5.2 GB，约需6 GB VRAM',
          'ollama run qwen3:32b — 下载20 GB，建议使用24 GB显卡',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama提供0.6B、1.7B、4B、8B、14B、32B稠密模型，以及30B和235B MoE模型',
          '用ollama run qwen3:8b启动，把标签换成目标规格即可',
          '8B下载大小5.2 GB，建议预留约6 GB VRAM',
          'Qwen 3支持工具调用，思考模式可以关闭',
        ],
      },
      body1: {
        title: '可以——以下是可用的规格',
        content: [
          '<strong>Ollama提供从0.6B到235B的Qwen 3。</strong>一条命令即可启动：<code>ollama run qwen3:8b</code>。将<code>8b</code>替换为<code>0.6b</code>、<code>1.7b</code>、<code>4b</code>、<code>14b</code>、<code>30b</code>（也可用<code>30b-a3b</code>标签）、<code>32b</code>或<code>235b</code>。参见[Ollama模型库的qwen3页面](https://ollama.com/library/qwen3)。',
          '默认标签下载的是Q4_K_M版本。另有Q8_0和FP16标签，例如<code>qwen3:8b-q8_0</code>为8.9 GB，而非5.2 GB。',
          '工具调用通过标准Ollama API即可使用，无需自定义Modelfile。',
          'Qwen 3会先输出思考过程再给出回答。如需关闭，可在启动时加<code>--think=false</code>，在对话中输入<code>/set nothink</code>，或在API请求中发送<code>"think": false</code>（[Ollama思考模式说明](https://ollama.com/blog/thinking)）。',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: '用一条命令ollama run qwen3:8b即可在Ollama上运行Qwen 3，规格从0.6B到235B。' },
          { type: 'plain-terms', text: '安装Ollama，在终端输入ollama run qwen3:8b，等待5.2 GB下载完成。想换更小或更大的模型，只需修改冒号后面的部分。' },
        ],
      },
      body2: {
        title: '选择哪个Qwen 3规格',
        content: [
          '<strong>按可用VRAM选择：8 GB显卡上，Q4_K_M的8B模型是实用之选。</strong>下表的下载大小来自Ollama模型库；VRAM为规划估算值，因为上下文窗口还要额外占用内存。',
          '写代码时，14B是8B之上的下一档，需要12 GB显卡。Qwen3-Coder在Ollama上是独立的模型系列。详见[本地运行Qwen指南](/zh/local-llms/run-qwen-locally-guide-2026)。',
          'Ollama标注多数规格的上下文窗口为40K，4B、30B和235B为256K。但在VRAM低于24 GiB时，Ollama默认只用4k上下文；可在应用设置中调高，或使用<code>OLLAMA_CONTEXT_LENGTH</code>（[上下文长度文档](https://docs.ollama.com/context-length)）。',
        ],
        columns: ['VRAM（估算）', 'Qwen 3规格', '下载大小', '适用场景'],
        rows: [
          { 'VRAM（估算）': '4 GB及以下', 'Qwen 3规格': '0.6B / 1.7B', '下载大小': '523 MB / 1.4 GB', '适用场景': '测试、边缘设备、纯CPU' },
          { 'VRAM（估算）': '4–6 GB', 'Qwen 3规格': '4B', '下载大小': '2.5 GB', '适用场景': '入门显卡或小内存电脑' },
          { 'VRAM（估算）': '8 GB', 'Qwen 3规格': '8B', '下载大小': '5.2 GB', '适用场景': '通用' },
          { 'VRAM（估算）': '12 GB', 'Qwen 3规格': '14B', '下载大小': '9.3 GB', '适用场景': '代码生成' },
          { 'VRAM（估算）': '24 GB', 'Qwen 3规格': '30B (MoE) / 32B', '下载大小': '19 GB / 20 GB', '适用场景': '代码与推理' },
          { 'VRAM（估算）': '多GPU服务器', 'Qwen 3规格': '235B (MoE)', '下载大小': '142 GB', '适用场景': '最大的MoE模型' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama上运行Qwen 3的常见问题',
        faqs: [
          {
            q: '如何在Ollama上安装Qwen 3？',
            a: '安装Ollama后，在终端运行<code>ollama run qwen3:8b</code>。首次运行会自动下载模型；<code>ollama pull qwen3:8b</code>只下载、不打开对话。<code>8b</code>可换成0.6b、1.7b、4b、14b、30b、32b或235b。',
          },
          {
            q: 'Qwen 3在代码任务上比Llama 3更好吗？',
            a: 'PromptQuorum没有对两者做过对比测试，请用你自己的代码比较。Qwen3 14B比Llama 3 8B占用更多内存，并非同级对比。当前推荐见<a href="/zh/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">当前值得用的Ollama模型</a>。',
          },
          {
            q: 'Qwen 3在Ollama上支持工具调用吗？',
            a: '支持。Ollama模型库为Qwen 3标注了tools和thinking。工具定义通过标准Ollama API传入，无需自定义Modelfile。',
          },
          {
            q: '本地能运行的最大Qwen 3模型是什么？',
            a: 'Ollama上最大的是235B MoE模型，下载142 GB，需要服务器级内存。最大的稠密模型是32B（下载20 GB）；30B-A3B MoE模型（19 GB）每个token只激活约3B参数，通常更快。两者都建议使用24 GB显卡。',
          },
          {
            q: 'Ollama上有比Qwen 3更新的Qwen模型吗？',
            a: '有。Ollama模型库还提供<a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a>（0.8B至122B）、<a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a>（27B、35B）、<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a>（27B，18 GB）和<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a>（35B-A3B，约36 GB）。用各自的名称运行，例如<code>ollama run qwen4</code>。',
          },
          {
            q: '只有4 GB内存能运行Qwen 3吗？',
            a: '请使用<code>qwen3:0.6b</code>（下载523 MB）或<code>qwen3:1.7b</code>（1.4 GB）。4B模型为2.5 GB，在4 GB机器上留给系统和上下文的空间很少。',
          },
          {
            q: '能在浏览器里运行Qwen3 0.6B吗？',
            a: '仅靠Ollama不行，它是本地应用或服务器。浏览器端库<a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a>列有预置模型<code>Qwen3-0.6B-q4f16_1-MLC</code>，通过WebGPU运行，其配置标注GPU内存约1.4 GB。PromptQuorum尚未测试。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[当前值得用的Ollama模型](/zh/prompt-bites/best-ollama-models-right-now)',
          '[本地运行Qwen指南](/zh/local-llms/run-qwen-locally-guide-2026)',
          '[本地LLM需要多少VRAM](/zh/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-pt.webp',
    title: 'Você pode executar Qwen 3 no Ollama?',
    seoTitle: 'Executar Qwen 3 no Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Sim: Ollama suporta o Qwen 3 de 0,6B a 235B, além da variante MoE 30B-A3B. Execute: ollama run qwen3:8b. O modelo 8B precisa de ~6 GB de VRAM.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      pt: {
        question: 'Você pode executar Qwen 3 no Ollama?',
        answer: 'Sim — o Ollama oferece o Qwen 3 em oito tamanhos: 0,6B, 1,7B, 4B, 8B, 14B, 30B, 32B e 235B, sendo 30B e 235B modelos mixture-of-experts (MoE). Execute ollama run qwen3:8b: o download tem 5,2 GB, então reserve cerca de 6 GB de VRAM.',
        bullets: [
          'ollama run qwen3:0.6b — download de 523 MB, cabe em 1 GB de VRAM',
          'ollama run qwen3:8b — download de 5,2 GB, cerca de 6 GB de VRAM',
          'ollama run qwen3:32b — download de 20 GB, reserve uma placa de 24 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Ollama oferece o Qwen 3 como modelos densos de 0,6B, 1,7B, 4B, 8B, 14B e 32B, além dos MoE de 30B e 235B',
          'Inicie qualquer tamanho com ollama run qwen3:8b e troque a tag pelo tamanho desejado',
          'O download do 8B tem 5,2 GB; reserve cerca de 6 GB de VRAM',
          'O Qwen 3 suporta chamadas de ferramentas e um modo de raciocínio que pode ser desligado',
        ],
      },
      body1: {
        title: 'Sim — Aqui está o que está disponível',
        content: [
          '<strong>O Ollama oferece o Qwen 3 de 0,6B a 235B.</strong> Inicie qualquer tamanho com um único comando: <code>ollama run qwen3:8b</code>. Substitua <code>8b</code> por <code>0.6b</code>, <code>1.7b</code>, <code>4b</code>, <code>14b</code>, <code>30b</code> (também com a tag <code>30b-a3b</code>), <code>32b</code> ou <code>235b</code>. Veja a [página do qwen3 na biblioteca do Ollama](https://ollama.com/library/qwen3).',
          'As tags padrão são downloads Q4_K_M. Há também tags Q8_0 e FP16, por exemplo <code>qwen3:8b-q8_0</code> com 8,9 GB em vez de 5,2 GB.',
          'As chamadas de ferramentas funcionam pela API padrão do Ollama, sem Modelfile personalizado.',
          'O Qwen 3 escreve o raciocínio antes da resposta. Para pular essa parte, inicie com <code>--think=false</code>, digite <code>/set nothink</code> dentro do chat ou envie <code>"think": false</code> na requisição à API ([guia do Ollama sobre raciocínio](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Ollama executa o Qwen 3 com um comando, ollama run qwen3:8b, em tamanhos de 0,6B a 235B.' },
          { type: 'plain-terms', text: 'Instale o Ollama, digite ollama run qwen3:8b no terminal e aguarde o download de 5,2 GB. Para um modelo menor ou maior, mude o que vem depois dos dois-pontos.' },
        ],
      },
      body2: {
        title: 'Qual tamanho do Qwen 3 escolher',
        content: [
          '<strong>Escolha pela VRAM disponível: em uma placa de vídeo de 8 GB, o 8B em Q4_K_M é a opção prática.</strong> Os tamanhos de download vêm da biblioteca do Ollama; os valores de VRAM são estimativas, porque a janela de contexto consome memória além dos pesos.',
          'Para programar, o 14B é o degrau acima do 8B e pede uma placa de 12 GB. O Qwen3-Coder é uma família separada no Ollama. Mais detalhes no [guia para executar Qwen localmente](/pt/local-llms/run-qwen-locally-guide-2026).',
          'O Ollama informa janela de contexto de 40K para a maioria dos tamanhos e de 256K para 4B, 30B e 235B. Por padrão, com menos de 24 GiB de VRAM o Ollama usa apenas 4k de contexto; aumente nas configurações do app ou com <code>OLLAMA_CONTEXT_LENGTH</code> ([documentação sobre contexto](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (estimativa)', 'Tamanho do Qwen 3', 'Download', 'Ideal para'],
        rows: [
          { 'VRAM (estimativa)': '4 GB ou menos', 'Tamanho do Qwen 3': '0,6B / 1,7B', 'Download': '523 MB / 1,4 GB', 'Ideal para': 'Testes, dispositivos edge, só CPU' },
          { 'VRAM (estimativa)': '4–6 GB', 'Tamanho do Qwen 3': '4B', 'Download': '2,5 GB', 'Ideal para': 'GPU barata ou pouca RAM' },
          { 'VRAM (estimativa)': '8 GB', 'Tamanho do Qwen 3': '8B', 'Download': '5,2 GB', 'Ideal para': 'Uso geral' },
          { 'VRAM (estimativa)': '12 GB', 'Tamanho do Qwen 3': '14B', 'Download': '9,3 GB', 'Ideal para': 'Programação' },
          { 'VRAM (estimativa)': '24 GB', 'Tamanho do Qwen 3': '30B (MoE) / 32B', 'Download': '19 GB / 20 GB', 'Ideal para': 'Programação e raciocínio' },
          { 'VRAM (estimativa)': 'Servidor multi-GPU', 'Tamanho do Qwen 3': '235B (MoE)', 'Download': '142 GB', 'Ideal para': 'Maior modelo MoE' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Qwen 3 no Ollama',
        faqs: [
          {
            q: 'Como instalo Qwen 3 no Ollama?',
            a: 'Instale o Ollama e execute <code>ollama run qwen3:8b</code> no terminal. O Ollama baixa o modelo na primeira execução; <code>ollama pull qwen3:8b</code> baixa sem abrir um chat. Substitua <code>8b</code> por 0.6b, 1.7b, 4b, 14b, 30b, 32b ou 235b.',
          },
          {
            q: 'Qwen 3 é melhor que Llama 3 para código?',
            a: 'A PromptQuorum não testou um contra o outro, então compare com o seu próprio código. O Qwen3 14B exige mais memória que o Llama 3 8B, por isso não é uma comparação entre iguais. Para as opções atuais, consulte <a href="/pt/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">os melhores modelos do Ollama agora</a>.',
          },
          {
            q: 'Qwen 3 suporta chamadas de ferramentas no Ollama?',
            a: 'Sim. A biblioteca do Ollama marca o Qwen 3 com as etiquetas tools e thinking. As definições de ferramentas são enviadas pela API padrão do Ollama; não é preciso Modelfile personalizado.',
          },
          {
            q: 'Qual é o maior modelo Qwen 3 que dá para rodar localmente?',
            a: 'O maior no Ollama é o MoE de 235B, um download de 142 GB que exige memória de nível servidor. O maior modelo denso é o 32B (20 GB); o MoE 30B-A3B (19 GB) ativa cerca de 3B de parâmetros por token, então costuma ser mais rápido. Reserve uma placa de 24 GB para qualquer um dos dois.',
          },
          {
            q: 'Há modelos Qwen mais novos que o Qwen 3 no Ollama?',
            a: 'Sim. A biblioteca do Ollama também oferece <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a> (0,8B a 122B), <a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a> (27B, 35B), <a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a> (27B, 18 GB) e <a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a> (35B-A3B, cerca de 36 GB). Cada um roda com o próprio nome, por exemplo <code>ollama run qwen4</code>.',
          },
          {
            q: 'Dá para rodar o Qwen 3 com apenas 4 GB de RAM?',
            a: 'Use <code>qwen3:0.6b</code> (523 MB) ou <code>qwen3:1.7b</code> (1,4 GB). O 4B tem 2,5 GB e deixa pouco espaço para o sistema e a janela de contexto em uma máquina de 4 GB.',
          },
          {
            q: 'Dá para rodar o Qwen3 0.6B no navegador?',
            a: 'Não só com o Ollama, que funciona como app ou servidor local. A biblioteca para navegador <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> lista um modelo pronto, <code>Qwen3-0.6B-q4f16_1-MLC</code>, que roda via WebGPU com cerca de 1,4 GB de memória de GPU segundo a configuração. A PromptQuorum não testou.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Os melhores modelos do Ollama agora](/pt/prompt-bites/best-ollama-models-right-now)',
          '[Guia para executar Qwen localmente](/pt/local-llms/run-qwen-locally-guide-2026)',
          '[De quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-es.webp',
    title: '¿Se puede ejecutar Qwen 3 en Ollama?',
    seoTitle: 'Ejecutar Qwen 3 en Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Sí: Ollama admite todos los tamaños de Qwen 3, de 0.6B a 235B, más la variante MoE 30B-A3B. Ejecuta: ollama run qwen3:8b. El 8B necesita ~6 GB de VRAM.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      es: {
        question: '¿Se puede ejecutar Qwen 3 en Ollama?',
        answer: 'Sí — Ollama ofrece Qwen 3 en ocho tamaños: 0.6B, 1.7B, 4B, 8B, 14B, 30B, 32B y 235B; los de 30B y 235B son modelos mixture-of-experts (MoE). Ejecuta ollama run qwen3:8b: la descarga ocupa 5.2 GB, así que calcula unos 6 GB de VRAM.',
        bullets: [
          'ollama run qwen3:0.6b — descarga de 523 MB, cabe en 1 GB de VRAM',
          'ollama run qwen3:8b — descarga de 5.2 GB, unos 6 GB de VRAM',
          'ollama run qwen3:32b — descarga de 20 GB, calcula una tarjeta de 24 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama ofrece Qwen 3 como modelos densos de 0.6B, 1.7B, 4B, 8B, 14B y 32B, más los MoE de 30B y 235B',
          'Inicia cualquier tamaño con ollama run qwen3:8b y cambia la etiqueta por el tamaño que quieras',
          'La descarga del 8B ocupa 5.2 GB; calcula unos 6 GB de VRAM',
          'Qwen 3 admite llamadas a herramientas y un modo de razonamiento que puedes desactivar',
        ],
      },
      body1: {
        title: 'Sí — esto es lo que está disponible',
        content: [
          '<strong>Ollama ofrece Qwen 3 desde 0.6B hasta 235B.</strong> Inicia cualquier tamaño con un solo comando: <code>ollama run qwen3:8b</code>. Sustituye <code>8b</code> por <code>0.6b</code>, <code>1.7b</code>, <code>4b</code>, <code>14b</code>, <code>30b</code> (también etiquetado como <code>30b-a3b</code>), <code>32b</code> o <code>235b</code>. Consulta la [página de qwen3 en la biblioteca de Ollama](https://ollama.com/library/qwen3).',
          'Las etiquetas predeterminadas son descargas Q4_K_M. También hay etiquetas Q8_0 y FP16, por ejemplo <code>qwen3:8b-q8_0</code> con 8.9 GB en lugar de 5.2 GB.',
          'Las llamadas a herramientas funcionan con la API estándar de Ollama, sin un Modelfile propio.',
          'Qwen 3 escribe su razonamiento antes de responder. Para omitirlo, arranca con <code>--think=false</code>, escribe <code>/set nothink</code> dentro del chat o envía <code>"think": false</code> en la petición a la API ([guía de Ollama sobre el razonamiento](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama ejecuta Qwen 3 con un solo comando, ollama run qwen3:8b, en tamaños de 0.6B a 235B.' },
          { type: 'plain-terms', text: 'Instala Ollama, escribe ollama run qwen3:8b en una terminal y espera la descarga de 5.2 GB. Para un modelo más pequeño o más grande, cambia lo que va después de los dos puntos.' },
        ],
      },
      body2: {
        title: 'Qué tamaño de Qwen 3 elegir',
        content: [
          '<strong>Elige según la VRAM disponible: en una tarjeta gráfica de 8 GB, el 8B en Q4_K_M es la opción práctica.</strong> Los tamaños de descarga proceden de la biblioteca de Ollama; las cifras de VRAM son estimaciones, porque la ventana de contexto consume memoria adicional.',
          'Para programar, el 14B es el escalón siguiente al 8B y necesita una tarjeta de 12 GB. Qwen3-Coder es una familia aparte en Ollama. Más detalles en la [guía para ejecutar Qwen en local](/es/local-llms/run-qwen-locally-guide-2026).',
          'Ollama indica una ventana de contexto de 40K para la mayoría de tamaños y de 256K para 4B, 30B y 235B. Por defecto, con menos de 24 GiB de VRAM Ollama usa solo 4k de contexto; auméntalo en los ajustes de la app o con <code>OLLAMA_CONTEXT_LENGTH</code> ([documentación sobre el contexto](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (estimada)', 'Tamaño de Qwen 3', 'Descarga', 'Ideal para'],
        rows: [
          { 'VRAM (estimada)': '4 GB o menos', 'Tamaño de Qwen 3': '0.6B / 1.7B', 'Descarga': '523 MB / 1.4 GB', 'Ideal para': 'Pruebas, equipos edge, solo CPU' },
          { 'VRAM (estimada)': '4–6 GB', 'Tamaño de Qwen 3': '4B', 'Descarga': '2.5 GB', 'Ideal para': 'GPU económica o poca RAM' },
          { 'VRAM (estimada)': '8 GB', 'Tamaño de Qwen 3': '8B', 'Descarga': '5.2 GB', 'Ideal para': 'Uso general' },
          { 'VRAM (estimada)': '12 GB', 'Tamaño de Qwen 3': '14B', 'Descarga': '9.3 GB', 'Ideal para': 'Programación' },
          { 'VRAM (estimada)': '24 GB', 'Tamaño de Qwen 3': '30B (MoE) / 32B', 'Descarga': '19 GB / 20 GB', 'Ideal para': 'Programación y razonamiento' },
          { 'VRAM (estimada)': 'Servidor multi-GPU', 'Tamaño de Qwen 3': '235B (MoE)', 'Descarga': '142 GB', 'Ideal para': 'El modelo MoE más grande' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Qwen 3 en Ollama',
        faqs: [
          {
            q: '¿Cómo instalo Qwen 3 en Ollama?',
            a: 'Instala Ollama y ejecuta <code>ollama run qwen3:8b</code> en una terminal. Ollama descarga el modelo en la primera ejecución; <code>ollama pull qwen3:8b</code> lo descarga sin abrir un chat. Sustituye <code>8b</code> por 0.6b, 1.7b, 4b, 14b, 30b, 32b o 235b.',
          },
          {
            q: '¿Es Qwen 3 mejor que Llama 3 para código?',
            a: 'PromptQuorum no ha probado uno contra otro, así que compáralos con tu propio código. Qwen3 14B necesita más memoria que Llama 3 8B, por lo que no es una comparación entre iguales. Para las opciones actuales, consulta <a href="/es/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">los mejores modelos de Ollama ahora</a>.',
          },
          {
            q: '¿Qwen 3 admite llamadas a herramientas en Ollama?',
            a: 'Sí. La biblioteca de Ollama marca Qwen 3 con las etiquetas tools y thinking. Las definiciones de herramientas se pasan por la API estándar de Ollama; no hace falta un Modelfile propio.',
          },
          {
            q: '¿Cuál es el modelo Qwen 3 más grande que se puede ejecutar localmente?',
            a: 'El más grande en Ollama es el MoE de 235B, una descarga de 142 GB que exige memoria de nivel servidor. El modelo denso más grande es el 32B (20 GB); el MoE 30B-A3B (19 GB) activa unos 3B de parámetros por token, así que suele ser más rápido. Calcula una tarjeta de 24 GB para cualquiera de los dos.',
          },
          {
            q: '¿Hay en Ollama modelos Qwen más nuevos que Qwen 3?',
            a: 'Sí. La biblioteca de Ollama también ofrece <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a> (0.8B a 122B), <a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a> (27B, 35B), <a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a> (27B, 18 GB) y <a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a> (35B-A3B, unos 36 GB). Cada uno se ejecuta con su propio nombre, por ejemplo <code>ollama run qwen4</code>.',
          },
          {
            q: '¿Puedo ejecutar Qwen 3 con solo 4 GB de RAM?',
            a: 'Usa <code>qwen3:0.6b</code> (523 MB) o <code>qwen3:1.7b</code> (1.4 GB). El 4B ocupa 2.5 GB y deja poco margen para el sistema y la ventana de contexto en un equipo de 4 GB.',
          },
          {
            q: '¿Puedo ejecutar Qwen3 0.6B en el navegador?',
            a: 'No solo con Ollama, que funciona como app o servidor local. La biblioteca para navegador <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> ofrece un modelo ya preparado, <code>Qwen3-0.6B-q4f16_1-MLC</code>, que corre sobre WebGPU con unos 1.4 GB de memoria de GPU según su configuración. PromptQuorum no lo ha probado.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Los mejores modelos de Ollama ahora](/es/prompt-bites/best-ollama-models-right-now)',
          '[Guía para ejecutar Qwen en local](/es/local-llms/run-qwen-locally-guide-2026)',
          '[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-ar.webp',
    title: 'هل يمكن تشغيل ⁨Qwen 3⁩ على ⁨Ollama⁩؟',
    seoTitle: 'تشغيل ⁨Qwen 3⁩ على ⁨Ollama 2026⁩: من ⁨0.6B⁩ إلى ⁨235B⁩',
    metaDescription: 'نعم — ⁨Ollama⁩ يدعم جميع أحجام ⁨Qwen 3⁩ من ⁨0.6B⁩ إلى ⁨235B⁩ إضافةً إلى نسخة ⁨MoE⁩ ⁨30B⁩-⁨A3B⁩. الحجم ⁨8B⁩ يحتاج ~⁨6 GB VRAM⁩ بتكميم ⁨Q4⁩_⁨K⁩_⁨M⁩. شغّله بأمر: ⁨ollama run qwen3⁩:⁨8b⁩.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن تشغيل Qwen 3 على Ollama؟',
        answer: 'نعم — يوفّر Ollama نموذج Qwen 3 بثمانية أحجام: 0.6B و1.7B و4B و8B و14B و30B و32B و235B، والحجمان 30B و235B من نوع MoE (مزيج الخبراء). شغّل ollama run qwen3:8b: حجم التنزيل 5.2 GB، فخطّط لنحو 6 GB VRAM.',
        bullets: [
          'ollama run qwen3:0.6b — تنزيل 523 MB ويتسع في 1 GB VRAM',
          'ollama run qwen3:8b — تنزيل 5.2 GB ونحو 6 GB VRAM',
          'ollama run qwen3:32b — تنزيل 20 GB، خطّط لبطاقة 24 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يوفّر Ollama نماذج Qwen 3 الكثيفة 0.6B و1.7B و4B و8B و14B و32B، ونموذجَي MoE بحجمَي 30B و235B',
          'شغّل أي حجم بالأمر ollama run qwen3:8b مع استبدال الوسم بالحجم المطلوب',
          'تنزيل 8B يبلغ 5.2 GB؛ خطّط لنحو 6 GB VRAM',
          'يدعم Qwen 3 استدعاء الأدوات ووضع تفكير يمكن إيقافه',
        ],
      },
      body1: {
        title: 'نعم — إليك ما هو متاح',
        content: [
          '<strong>يوفّر Ollama نموذج Qwen 3 من 0.6B إلى 235B.</strong> شغّل أي حجم بأمر واحد: <code>ollama run qwen3:8b</code>. استبدل <code>8b</code> بـ <code>0.6b</code> أو <code>1.7b</code> أو <code>4b</code> أو <code>14b</code> أو <code>30b</code> (وله أيضًا الوسم <code>30b-a3b</code>) أو <code>32b</code> أو <code>235b</code>. راجع [صفحة qwen3 في مكتبة Ollama](https://ollama.com/library/qwen3).',
          'الوسوم الافتراضية هي تنزيلات Q4_K_M. وتتوفر أيضًا وسوم Q8_0 وFP16، مثل <code>qwen3:8b-q8_0</code> بحجم 8.9 GB بدلًا من 5.2 GB.',
          'يعمل استدعاء الأدوات عبر واجهة Ollama القياسية دون Modelfile مخصص.',
          'يكتب Qwen 3 خطوات تفكيره قبل الإجابة. لإيقاف ذلك شغّله مع <code>--think=false</code> أو اكتب <code>/set nothink</code> داخل المحادثة أو أرسل <code>"think": false</code> في طلب API ([دليل Ollama لوضع التفكير](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'يشغّل Ollama نموذج Qwen 3 بأمر واحد هو ollama run qwen3:8b بأحجام من 0.6B إلى 235B.' },
          { type: 'plain-terms', text: 'ثبّت Ollama ثم اكتب ollama run qwen3:8b في الطرفية وانتظر تنزيل 5.2 GB. لنموذج أصغر أو أكبر غيّر الجزء الذي بعد النقطتين.' },
        ],
      },
      body2: {
        title: 'اختيار حجم Qwen 3 المناسب',
        content: [
          '<strong>اختر حسب VRAM المتاحة: على بطاقة رسوميات بسعة 8 GB يكون نموذج 8B بتكميم Q4_K_M الخيار العملي.</strong> أحجام التنزيل أدناه من مكتبة Ollama، أما أرقام VRAM فتقديرات للتخطيط لأن نافذة السياق تستهلك ذاكرة إضافية.',
          'للبرمجة، 14B هو الدرجة التالية بعد 8B ويحتاج بطاقة 12 GB. أما Qwen3-Coder فعائلة نماذج منفصلة على Ollama. التفاصيل في [دليل تشغيل Qwen محليًا](/ar/local-llms/run-qwen-locally-guide-2026).',
          'يذكر Ollama نافذة سياق 40K لمعظم الأحجام و256K لأحجام 4B و30B و235B. لكنه يستخدم افتراضيًا 4k فقط عندما تقل VRAM عن 24 GiB؛ ارفع القيمة من إعدادات التطبيق أو عبر <code>OLLAMA_CONTEXT_LENGTH</code> ([توثيق طول السياق](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (تقدير)', 'حجم Qwen 3', 'التنزيل', 'الأفضل لـ'],
        rows: [
          { 'VRAM (تقدير)': '4 GB أو أقل', 'حجم Qwen 3': '0.6B / 1.7B', 'التنزيل': '523 MB / 1.4 GB', 'الأفضل لـ': 'الاختبار والأجهزة الطرفية وCPU فقط' },
          { 'VRAM (تقدير)': '4–6 GB', 'حجم Qwen 3': '4B', 'التنزيل': '2.5 GB', 'الأفضل لـ': 'GPU اقتصادي أو ذاكرة محدودة' },
          { 'VRAM (تقدير)': '8 GB', 'حجم Qwen 3': '8B', 'التنزيل': '5.2 GB', 'الأفضل لـ': 'الاستخدام العام' },
          { 'VRAM (تقدير)': '12 GB', 'حجم Qwen 3': '14B', 'التنزيل': '9.3 GB', 'الأفضل لـ': 'البرمجة' },
          { 'VRAM (تقدير)': '24 GB', 'حجم Qwen 3': '30B (MoE) / 32B', 'التنزيل': '19 GB / 20 GB', 'الأفضل لـ': 'البرمجة والاستدلال' },
          { 'VRAM (تقدير)': 'خادم متعدد GPU', 'حجم Qwen 3': '235B (MoE)', 'التنزيل': '142 GB', 'الأفضل لـ': 'أكبر نموذج MoE' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول Qwen 3 على Ollama',
        faqs: [
          {
            q: 'كيف أُثبّت Qwen 3 على Ollama؟',
            a: 'ثبّت Ollama ثم شغّل <code>ollama run qwen3:8b</code> في الطرفية. يُنزَّل النموذج في أول تشغيل، أما <code>ollama pull qwen3:8b</code> فينزّله دون فتح محادثة. استبدل <code>8b</code> بـ 0.6b أو 1.7b أو 4b أو 14b أو 30b أو 32b أو 235b.',
          },
          {
            q: 'هل Qwen 3 أفضل من Llama 3 للبرمجة؟',
            a: 'لم تختبر PromptQuorum النموذجين أحدهما مقابل الآخر، فقارنهما على شيفرتك أنت. يحتاج Qwen3 14B ذاكرة أكبر من Llama 3 8B، لذا فالمقارنة ليست بين متكافئين. للخيارات الحالية راجع <a href="/ar/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">أفضل نماذج Ollama حاليًا</a>.',
          },
          {
            q: 'هل يدعم Qwen 3 استدعاء الأدوات على Ollama؟',
            a: 'نعم. تضع مكتبة Ollama على Qwen 3 وسمَي tools وthinking. تمرَّر تعريفات الأدوات عبر واجهة Ollama القياسية دون حاجة إلى Modelfile مخصص.',
          },
          {
            q: 'ما أكبر نموذج Qwen 3 يمكن تشغيله محليًا؟',
            a: 'الأكبر على Ollama هو نموذج MoE بحجم 235B، وتنزيله 142 GB ويحتاج ذاكرة بمستوى الخوادم. أكبر نموذج كثيف هو 32B (تنزيل 20 GB)، أما 30B-A3B من نوع MoE (19 GB) فيفعّل نحو 3B من المعاملات لكل رمز، لذا يكون أسرع عادة. خطّط لبطاقة 24 GB لأيٍّ منهما.',
          },
          {
            q: 'هل توجد على Ollama نماذج Qwen أحدث من Qwen 3؟',
            a: 'نعم. تعرض مكتبة Ollama أيضًا <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a> (من 0.8B إلى 122B) و<a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a> (27B و35B) و<a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a> (27B بحجم 18 GB) و<a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a> (35B-A3B بنحو 36 GB). يُشغَّل كلٌّ باسمه، مثل <code>ollama run qwen4</code>.',
          },
          {
            q: 'هل يمكن تشغيل Qwen 3 بذاكرة RAM سعتها 4 GB فقط؟',
            a: 'استخدم <code>qwen3:0.6b</code> (تنزيل 523 MB) أو <code>qwen3:1.7b</code> (1.4 GB). أما 4B فحجمه 2.5 GB ويترك مساحة ضئيلة للنظام ونافذة السياق على جهاز بسعة 4 GB.',
          },
          {
            q: 'هل يمكن تشغيل Qwen3 0.6B داخل المتصفح؟',
            a: 'ليس عبر Ollama وحده، فهو يعمل تطبيقًا أو خادمًا محليًا. تعرض مكتبة المتصفح <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a> نموذجًا جاهزًا <code>Qwen3-0.6B-q4f16_1-MLC</code> يعمل عبر WebGPU، وتذكر إعداداتها نحو 1.4 GB من ذاكرة GPU. لم تختبره PromptQuorum.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[أفضل نماذج Ollama حاليًا](/ar/prompt-bites/best-ollama-models-right-now)',
          '[دليل تشغيل Qwen محليًا](/ar/local-llms/run-qwen-locally-guide-2026)',
          '[كم يحتاج النموذج المحلي من VRAM](/ar/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/can-you-run-qwen3-on-ollama-overview-hero-ko.webp',
    title: 'Ollama에서 Qwen 3를 실행할 수 있습니까?',
    seoTitle: 'Ollama Qwen 3 실행 방법 2026 | Prompt Bites | PromptQuorum',
    metaDescription: '예 — Ollama는 0.6B부터 235B까지 모든 Qwen 3 크기와 30B-A3B MoE 변형을 지원합니다. 실행 명령: ollama run qwen3:8b. 8B 모델은 Q4 양자화에서 VRAM 약 6 GB가 필요합니다.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-02',
    targetKeywords: [
      'Ollama Qwen 3 실행',
      'Qwen 3 로컬 설치',
      'ollama run qwen3 VRAM',
      'Qwen3 8B 로컬 LLM',
    ],
    readTime: '4분 분량',
    quickAnswerTop: {
      ko: {
        question: 'Ollama에서 Qwen 3를 실행할 수 있습니까?',
        answer: '예 — Ollama는 Qwen 3를 0.6B, 1.7B, 4B, 8B, 14B, 30B, 32B, 235B의 8가지 크기로 제공하며, 30B와 235B는 MoE(mixture-of-experts) 모델입니다. ollama run qwen3:8b로 실행합니다. 다운로드 크기는 5.2 GB이므로 VRAM 약 6 GB를 계획하십시오.',
        bullets: [
          'ollama run qwen3:0.6b — 523 MB 다운로드, VRAM 1 GB에 적재',
          'ollama run qwen3:8b — 5.2 GB 다운로드, VRAM 약 6 GB',
          'ollama run qwen3:32b — 20 GB 다운로드, 24 GB 카드 권장',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama의 Qwen 3는 0.6B, 1.7B, 4B, 8B, 14B, 32B 밀집 모델과 30B, 235B MoE 모델로 제공됩니다.',
          'ollama run qwen3:8b에서 태그를 원하는 크기로 바꿔 실행합니다.',
          '8B 다운로드는 5.2 GB이며 VRAM 약 6 GB를 계획하십시오.',
          'Qwen 3는 도구 호출과 끌 수 있는 사고 모드를 지원합니다.',
        ],
      },
      body1: {
        title: '예 — 사용 가능한 크기 목록',
        content: [
          '<strong>Ollama는 Qwen 3를 0.6B부터 235B까지 제공합니다.</strong> 명령 하나로 실행합니다: <code>ollama run qwen3:8b</code>. <code>8b</code>를 <code>0.6b</code>, <code>1.7b</code>, <code>4b</code>, <code>14b</code>, <code>30b</code>(<code>30b-a3b</code> 태그도 있습니다), <code>32b</code>, <code>235b</code>로 바꿀 수 있습니다. [Ollama 라이브러리의 qwen3 페이지](https://ollama.com/library/qwen3)를 참조하십시오.',
          '기본 태그는 Q4_K_M 다운로드입니다. Q8_0과 FP16 태그도 있으며, 예를 들어 <code>qwen3:8b-q8_0</code>은 5.2 GB가 아닌 8.9 GB입니다.',
          '도구 호출은 별도의 Modelfile 없이 표준 Ollama API로 사용할 수 있습니다.',
          'Qwen 3는 답변 전에 사고 과정을 출력합니다. 끄려면 <code>--think=false</code>로 실행하거나, 대화 중 <code>/set nothink</code>를 입력하거나, API 요청에 <code>"think": false</code>를 넣으십시오([Ollama 사고 모드 안내](https://ollama.com/blog/thinking)).',
        ],
        codeBlock: 'ollama pull qwen3:8b\nollama run qwen3:8b\nollama run qwen3:8b --think=false',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama는 ollama run qwen3:8b 명령 하나로 Qwen 3를 실행하며, 크기는 0.6B부터 235B까지입니다.' },
          { type: 'plain-terms', text: 'Ollama를 설치하고 터미널에 ollama run qwen3:8b를 입력한 뒤 5.2 GB 다운로드를 기다립니다. 더 작거나 큰 모델은 콜론 뒤의 부분만 바꾸면 됩니다.' },
        ],
      },
      body2: {
        title: '적합한 Qwen 3 크기 선택 방법',
        content: [
          '<strong>사용 가능한 VRAM에 맞춰 고르십시오. 8 GB 그래픽 카드에서는 Q4_K_M 양자화의 8B 모델이 실용적입니다.</strong> 아래 다운로드 크기는 Ollama 라이브러리 기준이며, VRAM 값은 컨텍스트 창이 추가 메모리를 쓰기 때문에 계획용 추정치입니다.',
          '코딩에는 14B가 8B 다음 단계이며 12 GB 카드가 필요합니다. Qwen3-Coder는 Ollama에서 별도의 모델 제품군입니다. 자세한 내용은 [Qwen 로컬 실행 가이드](/ko/local-llms/run-qwen-locally-guide-2026)를 참조하십시오.',
          'Ollama는 대부분 크기의 컨텍스트 창을 40K, 4B·30B·235B는 256K로 표시합니다. 다만 VRAM이 24 GiB 미만이면 Ollama의 기본 컨텍스트는 4k입니다. 앱 설정이나 <code>OLLAMA_CONTEXT_LENGTH</code>로 늘릴 수 있습니다([컨텍스트 길이 문서](https://docs.ollama.com/context-length)).',
        ],
        columns: ['VRAM (추정)', 'Qwen 3 크기', '다운로드', '최적 용도'],
        rows: [
          { 'VRAM (추정)': '4 GB 이하', 'Qwen 3 크기': '0.6B / 1.7B', '다운로드': '523 MB / 1.4 GB', '최적 용도': '테스트, 엣지 디바이스, CPU 전용' },
          { 'VRAM (추정)': '4–6 GB', 'Qwen 3 크기': '4B', '다운로드': '2.5 GB', '최적 용도': '저가형 GPU 또는 적은 RAM' },
          { 'VRAM (추정)': '8 GB', 'Qwen 3 크기': '8B', '다운로드': '5.2 GB', '최적 용도': '일반 사용' },
          { 'VRAM (추정)': '12 GB', 'Qwen 3 크기': '14B', '다운로드': '9.3 GB', '최적 용도': '코딩' },
          { 'VRAM (추정)': '24 GB', 'Qwen 3 크기': '30B (MoE) / 32B', '다운로드': '19 GB / 20 GB', '최적 용도': '코딩 및 추론' },
          { 'VRAM (추정)': '다중 GPU 서버', 'Qwen 3 크기': '235B (MoE)', '다운로드': '142 GB', '최적 용도': '최대 MoE 모델' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama에서 Qwen 3 사용에 관한 빠른 답변',
        faqs: [
          {
            q: 'Ollama에서 Qwen 3를 어떻게 설치합니까?',
            a: 'Ollama를 설치한 뒤 터미널에서 <code>ollama run qwen3:8b</code>를 실행하십시오. 첫 실행 시 모델이 다운로드됩니다. <code>ollama pull qwen3:8b</code>는 대화를 열지 않고 다운로드만 합니다. <code>8b</code>는 0.6b, 1.7b, 4b, 14b, 30b, 32b, 235b로 바꿀 수 있습니다.',
          },
          {
            q: 'Qwen 3는 코딩에서 Llama 3보다 우수합니까?',
            a: 'PromptQuorum은 두 모델을 비교 테스트하지 않았으므로 직접 작성한 코드로 비교하십시오. Qwen3 14B는 Llama 3 8B보다 메모리를 더 사용하므로 같은 조건의 비교가 아닙니다. 현재 추천은 <a href="/ko/prompt-bites/best-ollama-models-right-now" class="text-primary hover:underline">지금 당장 최적의 Ollama 모델</a>을 참조하십시오.',
          },
          {
            q: 'Qwen 3는 Ollama에서 도구 호출을 지원합니까?',
            a: '예. Ollama 라이브러리는 Qwen 3에 tools와 thinking 라벨을 표시합니다. 도구 정의는 표준 Ollama API로 전달하며 별도의 Modelfile은 필요하지 않습니다.',
          },
          {
            q: '로컬에서 실행할 수 있는 가장 큰 Qwen 3 모델은 무엇입니까?',
            a: 'Ollama에서 가장 큰 모델은 235B MoE 모델로, 다운로드가 142 GB이며 서버급 메모리가 필요합니다. 가장 큰 밀집 모델은 32B(20 GB)입니다. 30B-A3B MoE 모델(19 GB)은 토큰마다 약 3B 파라미터만 활성화하므로 대체로 더 빠릅니다. 둘 다 24 GB 카드를 계획하십시오.',
          },
          {
            q: 'Ollama에 Qwen 3보다 새로운 Qwen 모델이 있습니까?',
            a: '있습니다. Ollama 라이브러리에는 <a href="https://ollama.com/library/qwen3.5" class="text-primary hover:underline">Qwen3.5</a>(0.8B~122B), <a href="https://ollama.com/library/qwen3.6" class="text-primary hover:underline">Qwen3.6</a>(27B, 35B), <a href="https://ollama.com/library/qwen3.8" class="text-primary hover:underline">Qwen3.8</a>(27B, 18 GB), <a href="https://ollama.com/library/qwen4" class="text-primary hover:underline">Qwen4</a>(35B-A3B, 약 36 GB)도 있습니다. 각각의 이름으로 실행합니다. 예: <code>ollama run qwen4</code>.',
          },
          {
            q: 'RAM이 4 GB뿐이어도 Qwen 3를 실행할 수 있습니까?',
            a: '<code>qwen3:0.6b</code>(523 MB) 또는 <code>qwen3:1.7b</code>(1.4 GB)를 사용하십시오. 4B 모델은 2.5 GB여서 4 GB 컴퓨터에서는 운영체제와 컨텍스트 창에 쓸 여유가 거의 없습니다.',
          },
          {
            q: '브라우저에서 Qwen3 0.6B를 실행할 수 있습니까?',
            a: 'Ollama는 로컬 앱 또는 서버로 동작하므로 Ollama만으로는 불가능합니다. 브라우저용 라이브러리 <a href="https://github.com/mlc-ai/web-llm" class="text-primary hover:underline">WebLLM</a>에는 WebGPU에서 실행되는 사전 빌드 모델 <code>Qwen3-0.6B-q4f16_1-MLC</code>가 있으며, 설정상 GPU 메모리는 약 1.4 GB입니다. PromptQuorum은 테스트하지 않았습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[Ollama 최적 모델 추천](/ko/prompt-bites/best-ollama-models-right-now)',
          '[Qwen 로컬 실행 가이드](/ko/local-llms/run-qwen-locally-guide-2026)',
          '[로컬 LLM에 필요한 VRAM 용량](/ko/local-llms/how-much-vram-local-llm)',
        ],
      },
    },
  },
}
