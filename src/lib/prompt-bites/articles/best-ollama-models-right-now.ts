import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: 'Best Ollama Models Right Now?',
    dateModified: '2026-12-13',
    seoTitle: 'Best Ollama Models 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Best general Ollama model: qwen3.5:9b (6.6 GB). Best coding: qwen2.5-coder:7b (4.7 GB). Best compact: llama3.2:3b (2.0 GB). Download sizes are from the Ollama library.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-en.webp',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['qwen3.5:9b', 'qwen2.5-coder:7b', 'llama3.2:3b', 'deepseek-r1:8b', 'gemma4:12b', 'qwen4:35b-a3b'],
    current_hardware_mentioned: [],
    educationalLevel: 'Beginner',
    audience: 'Developers choosing Ollama models for everyday use',
    parentArticle: '/local-llms/top-open-source-models-ollama',
    siblingBites: ['ollama-latest-version', 'best-ollama-models-cpu-only'],
    is_living_page: true,
    quickAnswerTop: {
      en: {
        question: 'Best Ollama models right now?',
        answer: 'For general use, our pick is qwen3.5:9b at a 6.6 GB download. For coding, qwen2.5-coder:7b is a 4.7 GB download, far smaller than the 19 GB qwen3-coder. For compact setups, llama3.2:3b is a 2.0 GB download.',
        bullets: [
          'Best general: qwen3.5:9b — 6.6 GB',
          'Best coding: qwen2.5-coder:7b — 4.7 GB',
          'Best compact: llama3.2:3b — 2.0 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best general use: qwen3.5:9b — 6.6 GB download, the newest Qwen generation with a 9B size in Ollama',
          'Best coding: qwen2.5-coder:7b — 4.7 GB, and it is the value pick because qwen3-coder starts at 19 GB',
          'Best compact: llama3.2:3b — 2.0 GB, or deepseek-r1:1.5b at 1.1 GB if you want reasoning traces',
          'Watch the figure you are comparing: these are download sizes from the Ollama library, not VRAM requirements. Leave headroom above the download size for your context window',
          'An established model can be a safer choice than a brand-new release with little community support',
        ],
      },
      body1: {
        title: 'The Pick for Each Tier',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Our Ollama picks: qwen3.5:9b (6.6 GB) for general use, qwen2.5-coder:7b (4.7 GB) for code and llama3.2:3b (2.0 GB) for compact setups.' },
          { type: 'plain-terms', text: 'Ollama is a tool that runs language models on your own computer. The GB figures here are the size of the file you download, not the graphics memory the model needs.' },
        ],
        content: [
          '<strong>For general use our pick is qwen3.5:9b at a 6.6 GB download. Sizes below are default download sizes from the [Ollama library](https://ollama.com/library).</strong>',
          '"Best" in practice means the highest balance of output quality, inference speed, and memory efficiency — not raw benchmark score alone. A 9B model you can actually fit is more useful than a 30B model that swaps to disk.',
          'Coding models do not have to be large. <code>qwen2.5-coder:7b</code> is a 4.7 GB download built for code. The newer <code>qwen3-coder</code> starts at 19 GB, so it needs a different class of hardware and is not a drop-in upgrade.',
        ],
        columns: ['Tier', 'Model', 'Download', 'Why This Pick'],
        rows: [
          { 'Tier': 'Compact', 'Model': 'llama3.2:3b', 'Download': '2.0 GB', 'Why This Pick': '2.0 GB download; 89.6M pulls' },
          { 'Tier': 'General', 'Model': 'qwen3.5:9b', 'Download': '6.6 GB', 'Why This Pick': 'Newest Qwen generation with a 9B size in Ollama' },
          { 'Tier': 'Coding', 'Model': 'qwen2.5-coder:7b', 'Download': '4.7 GB', 'Why This Pick': 'Coding model at about a quarter of the qwen3-coder size' },
          { 'Tier': 'Reasoning', 'Model': 'deepseek-r1:8b', 'Download': '5.2 GB', 'Why This Pick': 'Second most-pulled language model on Ollama at 95.9M pulls' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-en.webp',
        imageCaption: 'Best Ollama Models by Tier -- Current leader per tier',
      },
            memory: {
        title: 'Which Ollama Models Fit Your GPU Memory?',
        content: [
          'Pick by memory first. The table sorts by download size and leaves headroom for context; it is a starting point, and PromptQuorum has not tested these placements.',
        ],
        columns: ['GPU memory', 'General', 'Coding'],
        rows: [
          { 'GPU memory': '8 GB', 'General': 'qwen3.5:9b (6.6 GB)', 'Coding': 'qwen2.5-coder:7b (4.7 GB)' },
          { 'GPU memory': '12 GB', 'General': 'gemma4:12b (8.0 GB)', 'Coding': 'qwen2.5-coder:14b (9.0 GB)' },
          { 'GPU memory': '16 GB', 'General': 'gpt-oss:20b (14 GB)', 'Coding': 'qwen2.5-coder:14b (9.0 GB)' },
          { 'GPU memory': '24 GB', 'General': 'qwen3.8:27b (18 GB)', 'Coding': 'qwen3-coder:30b (19 GB)' },
        ],
      },
      newer: {
        title: 'What About Qwen 3.6, 3.8 and Qwen4?',
        content: [
          'All three are newer than qwen3.5, but none has a 9B size in the [Ollama library](https://ollama.com/library), so they do not replace the general pick on smaller cards. Qwen released Qwen4-35B-A3B on 4 December 2026 ([Qwen4 repository](https://github.com/QwenLM/Qwen4)); PromptQuorum has not tested it.',
        ],
        columns: ['Model tag', 'Download', 'What it needs'],
        rows: [
          { 'Model tag': 'qwen3.6:27b', 'Download': '18–19 GB', 'What it needs': 'A 24 GB card or larger' },
          { 'Model tag': 'qwen3.8:27b', 'Download': '18 GB', 'What it needs': 'A 24 GB card or larger' },
          { 'Model tag': 'qwen3.6:35b', 'Download': '23 GB', 'What it needs': 'More than 24 GB for comfortable headroom' },
          { 'Model tag': 'qwen4:35b-a3b', 'Download': '36–37 GB', 'What it needs': 'About 48 GB of GPU or unified memory' },
        ],
      },
      body2: {
        title: 'When Newer Isn\'t Better',
        content: [
          'A new model release does not automatically become the right Ollama pick. <strong>Quantizations, community fine-tunes and runtime fixes can take weeks to settle after a release.</strong>',
          'Pull counts show what people have been using. <code>llama3.1</code> is the most-pulled language model in the library at 121.8M pulls, followed by <code>deepseek-r1</code> at 95.9M and <code>llama3.2</code> at 89.6M. Pulls add up over time, so they show long use, not quality.',
          'If you want newer models, <code>gemma4:12b</code> (8.0 GB) and <code>gpt-oss:20b</code> (14 GB, 128K context) are both worth a look. Test a new release on your own tasks before you depend on it. For a deeper look, see the <a href="/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">top open-source models for Ollama</a>.',
        ],
        callouts: [{ type: 'info', text: 'Model tags change often. Run <code>ollama pull</code> and check the reported size before planning around any figure here.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-en.webp',
        imageCaption: 'Why Newer Isn\'t Always Better -- What it takes for a model to mature',
      },
      fit: {
        title: 'How Do You Check That a Model Fits?',
        items: [
          '<code>ollama pull qwen3.5:9b</code> downloads the model and <code>ollama run qwen3.5:9b</code> starts it',
          '<code>ollama list</code> shows the models on your disk with their sizes',
          '<code>ollama ps</code> shows loaded models: the PROCESSOR column should read 100% GPU for full speed',
          '[Ollama sets the default context by VRAM](https://docs.ollama.com/context-length): cards below 24 GiB get 4k tokens, mid-size setups up to 48 GiB get 32k, and larger ones get 256k',
          'A longer context uses more memory. Raise it in the app settings or with <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Ollama Models',
        faqs: [
          {
            q: 'Should I always use the newest Ollama model?',
            a: 'Not automatically. A new release can take weeks to get mature quantizations, fine-tunes and runtime fixes. Check the tables above for current picks. For CPU-only setups, see <a href="/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">best Ollama models for CPU-only use</a>.',
          },
          {
            q: 'Which Ollama model is best for coding right now?',
            a: 'qwen2.5-coder:7b at a 4.7 GB download. It is built for code and leaves room on an 8 GB card. qwen3-coder, despite the higher version number, starts at 19 GB, so it needs larger hardware.',
          },
          {
            q: 'How much VRAM do I actually need?',
            a: 'The sizes quoted here are download sizes, not VRAM requirements. As a rule of thumb, allow a couple of GB above the download size for the context window and overhead. A 6.6 GB model like qwen3.5:9b is comfortable on a 12 GB card and workable on 8 GB with a modest context.',
          },
          {
            q: 'Are Qwen models better than Llama models in 2026?',
            a: 'It depends on the task. For coding, the Qwen line has newer dedicated models (qwen2.5-coder, qwen3-coder), while the Llama-family coding model in the library, codellama, is much older. For general use, llama3.1 and llama3.2 are still among the most-pulled models on Ollama; pull counts show use, not quality.',
          },
          {
            q: 'Which Ollama model is fastest?',
            a: 'Usually the smallest one that runs fully on your GPU, such as llama3.2:3b (2.0 GB). Run <code>ollama ps</code> to check: a model split between GPU and CPU is much slower. PromptQuorum has not benchmarked these models.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Top open-source models for Ollama](/local-llms/top-open-source-models-ollama)',
          '[Best CPU-only Ollama models](/prompt-bites/best-ollama-models-cpu-only)',
          '[Best VPN for Downloading AI Models](/prompt-bites/best-vpn-downloading-ai-models) -- VPN for model downloads',
          '[Ollama 128K Context Models](/prompt-bites/ollama-128k-context-models) -- long context models',
          '[Ollama Latest Version: What\'s New?](/prompt-bites/ollama-latest-version) -- Ollama updates',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- model comparison',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: 'Die besten Ollama-Modelle im Moment?',
    seoTitle: 'Beste Ollama-Modelle 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Bestes allgemeines Ollama-Modell: qwen3.5:9b (6,6 GB). Bestes Coding: qwen2.5-coder:7b (4,7 GB). Kompakt: llama3.2:3b (2,0 GB). Download-Größen laut Ollama-Bibliothek.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-de.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      de: {
        question: 'Die besten Ollama-Modelle im Moment?',
        answer: 'Für den allgemeinen Gebrauch ist unsere Wahl qwen3.5:9b mit 6,6 GB Download. Für Coding ist qwen2.5-coder:7b ein 4,7-GB-Download und damit viel kleiner als qwen3-coder mit 19 GB. Für kompakte Setups ist llama3.2:3b ein 2,0-GB-Download.',
        bullets: [
          'Bestes allgemeines Modell: qwen3.5:9b — 6,6 GB',
          'Bestes Coding-Modell: qwen2.5-coder:7b — 4,7 GB',
          'Bestes kompaktes Modell: llama3.2:3b — 2,0 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Beste Allzwecknutzung: qwen3.5:9b — 6,6 GB Download, die neueste Qwen-Generation mit 9B-Größe in Ollama',
          'Bestes Coding: qwen2.5-coder:7b — 4,7 GB, und die Preis-Leistungs-Wahl, denn qwen3-coder beginnt erst bei 19 GB',
          'Bestes kompaktes Modell: llama3.2:3b — 2,0 GB, oder deepseek-r1:1.5b mit 1,1 GB, wenn Sie Reasoning-Spuren wollen',
          'Achten Sie darauf, welche Zahl Sie vergleichen: Dies sind Download-Größen aus der Ollama-Bibliothek, keine VRAM-Anforderungen. Planen Sie über der Download-Größe Reserve für Ihr Kontextfenster ein',
          'Ein etabliertes Modell kann die sicherere Wahl sein als ein ganz neues Release mit wenig Community-Unterstützung',
        ],
      },
      body1: {
        title: 'Die Empfehlung je Stufe',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Unsere Ollama-Wahl: qwen3.5:9b (6,6 GB) für allgemeine Aufgaben, qwen2.5-coder:7b (4,7 GB) für Code und llama3.2:3b (2,0 GB) für kompakte Setups.' },
          { type: 'plain-terms', text: 'Ollama ist ein Werkzeug, das Sprachmodelle auf Ihrem eigenen Rechner ausführt. Die GB-Angaben hier sind die Größe der heruntergeladenen Datei, nicht der benötigte Grafikspeicher.' },
        ],
        content: [
          '<strong>Für den allgemeinen Gebrauch ist unsere Wahl qwen3.5:9b mit 6,6 GB Download. Die Größen unten sind die Standard-Download-Größen aus der [Ollama-Bibliothek](https://ollama.com/library).</strong>',
          '"Bestes" bedeutet in der Praxis die höchste Balance aus Ausgabequalität, Inferenzgeschwindigkeit und Speichereffizienz — nicht allein ein roher Benchmark-Score. Ein 9B-Modell, das tatsächlich hineinpasst, ist nützlicher als ein 30B-Modell, das auf die Festplatte auslagert.',
          'Coding-Modelle müssen nicht groß sein. <code>qwen2.5-coder:7b</code> ist ein 4,7-GB-Download, der für Code gebaut ist. Das neuere <code>qwen3-coder</code> beginnt bei 19 GB, braucht also eine andere Hardwareklasse und ist kein einfaches Upgrade.',
        ],
        columns: ['Tier', 'Modell', 'Download', 'Warum diese Wahl'],
        rows: [
          { 'Tier': 'Kompakt', 'Modell': 'llama3.2:3b', 'Download': '2,0 GB', 'Warum diese Wahl': '2,0 GB Download; 89,6 Mio. Pulls' },
          { 'Tier': 'Allgemein', 'Modell': 'qwen3.5:9b', 'Download': '6,6 GB', 'Warum diese Wahl': 'Neueste Qwen-Generation mit 9B-Größe in Ollama' },
          { 'Tier': 'Coding', 'Modell': 'qwen2.5-coder:7b', 'Download': '4,7 GB', 'Warum diese Wahl': 'Coding-Modell mit etwa einem Viertel der qwen3-coder-Größe' },
          { 'Tier': 'Reasoning', 'Modell': 'deepseek-r1:8b', 'Download': '5,2 GB', 'Warum diese Wahl': 'Am zweithäufigsten geladenes Sprachmodell auf Ollama: 95,9 Mio. Pulls' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-de.webp',
        imageCaption: 'Beste Ollama-Modelle nach Stufe -- Aktueller Spitzenreiter je Stufe',
      },
            memory: {
        title: 'Welche Ollama-Modelle passen in Ihren Grafikspeicher?',
        content: [
          'Wählen Sie zuerst nach Speicher. Die Tabelle sortiert nach Download-Größe und lässt Reserve für den Kontext; sie ist ein Ausgangspunkt, und PromptQuorum hat diese Zuordnungen nicht getestet.',
        ],
        columns: ['Grafikspeicher', 'Allgemein', 'Coding'],
        rows: [
          { 'Grafikspeicher': '8 GB', 'Allgemein': 'qwen3.5:9b (6,6 GB)', 'Coding': 'qwen2.5-coder:7b (4,7 GB)' },
          { 'Grafikspeicher': '12 GB', 'Allgemein': 'gemma4:12b (8,0 GB)', 'Coding': 'qwen2.5-coder:14b (9,0 GB)' },
          { 'Grafikspeicher': '16 GB', 'Allgemein': 'gpt-oss:20b (14 GB)', 'Coding': 'qwen2.5-coder:14b (9,0 GB)' },
          { 'Grafikspeicher': '24 GB', 'Allgemein': 'qwen3.8:27b (18 GB)', 'Coding': 'qwen3-coder:30b (19 GB)' },
        ],
      },
      newer: {
        title: 'Was ist mit Qwen 3.6, 3.8 und Qwen4?',
        content: [
          'Alle drei sind neuer als qwen3.5, aber keines hat in der [Ollama-Bibliothek](https://ollama.com/library) eine 9B-Größe. Auf kleineren Karten ersetzen sie die allgemeine Empfehlung daher nicht. Qwen hat Qwen4-35B-A3B am 4. Dezember 2026 veröffentlicht ([Qwen4-Repository](https://github.com/QwenLM/Qwen4)); PromptQuorum hat es nicht getestet.',
        ],
        columns: ['Modell-Tag', 'Download', 'Benötigt'],
        rows: [
          { 'Modell-Tag': 'qwen3.6:27b', 'Download': '18–19 GB', 'Benötigt': 'Eine Karte mit 24 GB oder mehr' },
          { 'Modell-Tag': 'qwen3.8:27b', 'Download': '18 GB', 'Benötigt': 'Eine Karte mit 24 GB oder mehr' },
          { 'Modell-Tag': 'qwen3.6:35b', 'Download': '23 GB', 'Benötigt': 'Mehr als 24 GB für ausreichend Reserve' },
          { 'Modell-Tag': 'qwen4:35b-a3b', 'Download': '36–37 GB', 'Benötigt': 'Etwa 48 GB Grafik- oder Unified Memory' },
        ],
      },
      body2: {
        title: 'Wenn Neuer Nicht Besser Ist',
        content: [
          'Ein neues Modell-Release wird nicht automatisch zur richtigen Ollama-Wahl. <strong>Quantisierungen, Community-Fine-Tunes und Fehlerbehebungen in der Laufzeit brauchen nach einem Release oft Wochen.</strong>',
          'Die Pull-Zahlen zeigen, was Menschen genutzt haben. <code>llama3.1</code> ist mit 121,8 Mio. Pulls das meistgeladene Sprachmodell der Bibliothek, gefolgt von <code>deepseek-r1</code> mit 95,9 Mio. und <code>llama3.2</code> mit 89,6 Mio. Pulls summieren sich über die Zeit und zeigen lange Nutzung, nicht Qualität.',
          'Wenn Sie neuere Modelle wollen, lohnen sich <code>gemma4:12b</code> (8,0 GB) und <code>gpt-oss:20b</code> (14 GB, 128K Kontext). Testen Sie ein neues Release an Ihren eigenen Aufgaben, bevor Sie darauf bauen. Mehr dazu unter <a href="/de/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">Top-Open-Source-Modelle für Ollama</a>.',
        ],
        callouts: [{ type: 'info', text: 'Modell-Tags ändern sich häufig. Führen Sie <code>ollama pull</code> aus und prüfen Sie die gemeldete Größe, bevor Sie mit einer Zahl von hier planen.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-de.webp',
        imageCaption: 'Warum Neuer Nicht Immer Besser Ist -- Was ein Modell zur Reife braucht',
      },
      fit: {
        title: 'Wie prüfen Sie, ob ein Modell passt?',
        items: [
          '<code>ollama pull qwen3.5:9b</code> lädt das Modell herunter, <code>ollama run qwen3.5:9b</code> startet es',
          '<code>ollama list</code> zeigt die Modelle auf Ihrem Datenträger mit ihren Größen',
          '<code>ollama ps</code> zeigt geladene Modelle: In der Spalte PROCESSOR sollte für volle Geschwindigkeit 100% GPU stehen',
          '[Ollama wählt den Standardkontext nach VRAM](https://docs.ollama.com/context-length): 4k Tokens unter 24 GiB, 32k von 24 bis 48 GiB, 256k ab 48 GiB',
          'Ein längerer Kontext braucht mehr Speicher. Erhöhen Sie ihn in den App-Einstellungen oder mit <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Ollama-Modellen',
        faqs: [
          {
            q: 'Sollte ich immer das neueste Ollama-Modell verwenden?',
            a: 'Nicht automatisch. Bei einem neuen Release kann es Wochen dauern, bis Quantisierungen, Fine-Tunes und Fehlerbehebungen ausgereift sind. Die aktuellen Empfehlungen stehen in den Tabellen oben. Für reine CPU-Setups lesen Sie <a href="/de/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">beste Ollama-Modelle für CPU-only-Nutzung</a>.',
          },
          {
            q: 'Welches Ollama-Modell ist derzeit das beste für Coding?',
            a: 'qwen2.5-coder:7b mit 4,7 GB Download. Es ist für Code gebaut und lässt auf einer 8-GB-Karte Platz. qwen3-coder beginnt trotz höherer Versionsnummer bei 19 GB und braucht größere Hardware.',
          },
          {
            q: 'Wie viel VRAM brauche ich tatsächlich?',
            a: 'Die hier genannten Größen sind Download-Größen, keine VRAM-Anforderungen. Als Faustregel planen Sie ein paar GB über der Download-Größe für Kontextfenster und Overhead ein. Ein 6,6-GB-Modell wie qwen3.5:9b läuft bequem auf einer 12-GB-Karte und mit moderatem Kontext auch auf 8 GB.',
          },
          {
            q: 'Sind Qwen-Modelle im Jahr 2026 besser als Llama-Modelle?',
            a: 'Das hängt von der Aufgabe ab. Beim Coding hat die Qwen-Linie neuere spezielle Modelle (qwen2.5-coder, qwen3-coder), während das Coding-Modell der Llama-Familie in der Bibliothek, codellama, deutlich älter ist. Im allgemeinen Gebrauch gehören llama3.1 und llama3.2 weiterhin zu den meistgeladenen Modellen auf Ollama; Pull-Zahlen zeigen Nutzung, nicht Qualität.',
          },
          {
            q: 'Welches Ollama-Modell ist am schnellsten?',
            a: 'Meist das kleinste, das vollständig auf Ihrer GPU läuft, etwa llama3.2:3b (2,0 GB). Prüfen Sie das mit <code>ollama ps</code>: Ein auf GPU und CPU verteiltes Modell ist deutlich langsamer. PromptQuorum hat diese Modelle nicht gebenchmarkt.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Top-Open-Source-Modelle für Ollama](/de/local-llms/top-open-source-models-ollama)',
          '[Beste CPU-only-Modelle für Ollama](/de/prompt-bites/best-ollama-models-cpu-only)',
          '[Bestes VPN zum Herunterladen von KI-Modellen](/de/prompt-bites/best-vpn-downloading-ai-models) -- VPN für Modell-Downloads',
          '[Ollama 128K-Kontext-Modelle](/de/prompt-bites/ollama-128k-context-models) -- Modelle mit langem Kontext',
          '[Ollama neueste Version: Was ist neu?](/de/prompt-bites/ollama-latest-version) -- Ollama-Updates',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/de/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- Modellvergleich',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: 'Les meilleurs modèles Ollama en ce moment ?',
    seoTitle: 'Meilleurs modèles Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Meilleur Ollama général : qwen3.5:9b (6,6 Go). Code : qwen2.5-coder:7b (4,7 Go). Compact : llama3.2:3b (2,0 Go). Tailles de téléchargement de la bibliothèque Ollama.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-fr.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      fr: {
        question: 'Les meilleurs modèles Ollama en ce moment ?',
        answer: 'Pour un usage général, notre choix est qwen3.5:9b avec 6,6 Go de téléchargement. Pour le code, qwen2.5-coder:7b pèse 4,7 Go, bien moins que qwen3-coder et ses 19 Go. Pour les configurations compactes, llama3.2:3b pèse 2,0 Go.',
        bullets: [
          'Meilleur polyvalent : qwen3.5:9b — 6,6 Go',
          'Meilleur pour le code : qwen2.5-coder:7b — 4,7 Go',
          'Meilleur compact : llama3.2:3b — 2,0 Go',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleur usage polyvalent : qwen3.5:9b — 6,6 Go de téléchargement, la génération Qwen la plus récente avec une taille 9B dans Ollama',
          'Meilleur code : qwen2.5-coder:7b — 4,7 Go, et c\'est le choix rapport qualité-prix car qwen3-coder démarre à 19 Go',
          'Meilleur compact : llama3.2:3b — 2,0 Go, ou deepseek-r1:1.5b à 1,1 Go si vous voulez des traces de raisonnement',
          'Attention au chiffre comparé : ce sont des tailles de téléchargement de la bibliothèque Ollama, pas des besoins en VRAM. Prévoyez de la marge au-dessus pour votre fenêtre de contexte',
          'Un modèle bien établi peut être un choix plus sûr qu\'une toute nouvelle version peu soutenue par la communauté',
        ],
      },
      body1: {
        title: 'Notre choix pour chaque niveau',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Nos choix Ollama : qwen3.5:9b (6,6 Go) pour l\'usage général, qwen2.5-coder:7b (4,7 Go) pour le code et llama3.2:3b (2,0 Go) pour les petites configurations.' },
          { type: 'plain-terms', text: 'Ollama est un outil qui exécute des modèles de langage sur votre propre ordinateur. Les valeurs en Go indiquent la taille du fichier téléchargé, pas la mémoire graphique nécessaire.' },
        ],
        content: [
          '<strong>Pour un usage général, notre choix est qwen3.5:9b avec 6,6 Go de téléchargement. Les tailles ci-dessous sont les tailles de téléchargement par défaut de la [bibliothèque Ollama](https://ollama.com/library).</strong>',
          '"Meilleur" en pratique signifie le meilleur équilibre entre qualité de sortie, vitesse d\'inférence et efficacité mémoire — pas uniquement un score de benchmark brut. Un modèle 9B qui tient réellement est plus utile qu\'un modèle 30B qui déborde sur le disque.',
          'Les modèles de code n\'ont pas besoin d\'être volumineux. <code>qwen2.5-coder:7b</code> pèse 4,7 Go et est conçu pour le code. Le plus récent <code>qwen3-coder</code> commence à 19 Go : il demande une autre classe de matériel et ne remplace pas directement le précédent.',
        ],
        columns: ['Tier', 'Modèle', 'Téléchargement', 'Pourquoi ce choix'],
        rows: [
          { 'Tier': 'Compact', 'Modèle': 'llama3.2:3b', 'Téléchargement': '2,0 Go', 'Pourquoi ce choix': '2,0 Go à télécharger ; 89,6 M de pulls' },
          { 'Tier': 'Polyvalent', 'Modèle': 'qwen3.5:9b', 'Téléchargement': '6,6 Go', 'Pourquoi ce choix': 'Génération Qwen la plus récente avec une taille 9B dans Ollama' },
          { 'Tier': 'Code', 'Modèle': 'qwen2.5-coder:7b', 'Téléchargement': '4,7 Go', 'Pourquoi ce choix': 'Modèle de code d\'environ un quart de la taille de qwen3-coder' },
          { 'Tier': 'Raisonnement', 'Modèle': 'deepseek-r1:8b', 'Téléchargement': '5,2 Go', 'Pourquoi ce choix': 'Deuxième modèle de langage le plus téléchargé sur Ollama : 95,9 M' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-fr.webp',
        imageCaption: 'Meilleurs Modèles Ollama par Niveau -- Leader actuel par niveau',
      },
            memory: {
        title: 'Quels modèles Ollama tiennent dans votre mémoire GPU ?',
        content: [
          'Choisissez d\'abord selon la mémoire. Le tableau classe par taille de téléchargement en gardant de la marge pour le contexte ; c\'est un point de départ, et PromptQuorum n\'a pas testé ces affectations.',
        ],
        columns: ['Mémoire GPU', 'Polyvalent', 'Code'],
        rows: [
          { 'Mémoire GPU': '8 Go', 'Polyvalent': 'qwen3.5:9b (6,6 Go)', 'Code': 'qwen2.5-coder:7b (4,7 Go)' },
          { 'Mémoire GPU': '12 Go', 'Polyvalent': 'gemma4:12b (8,0 Go)', 'Code': 'qwen2.5-coder:14b (9,0 Go)' },
          { 'Mémoire GPU': '16 Go', 'Polyvalent': 'gpt-oss:20b (14 Go)', 'Code': 'qwen2.5-coder:14b (9,0 Go)' },
          { 'Mémoire GPU': '24 Go', 'Polyvalent': 'qwen3.8:27b (18 Go)', 'Code': 'qwen3-coder:30b (19 Go)' },
        ],
      },
      newer: {
        title: 'Et Qwen 3.6, 3.8 et Qwen4 ?',
        content: [
          'Les trois sont plus récents que qwen3.5, mais aucun n\'a de taille 9B dans la [bibliothèque Ollama](https://ollama.com/library) ; ils ne remplacent donc pas le choix polyvalent sur les petites cartes. Qwen a publié Qwen4-35B-A3B le 4 décembre 2026 ([dépôt Qwen4](https://github.com/QwenLM/Qwen4)) ; PromptQuorum ne l\'a pas testé.',
        ],
        columns: ['Tag du modèle', 'Téléchargement', 'Matériel requis'],
        rows: [
          { 'Tag du modèle': 'qwen3.6:27b', 'Téléchargement': '18–19 Go', 'Matériel requis': 'Une carte de 24 Go ou plus' },
          { 'Tag du modèle': 'qwen3.8:27b', 'Téléchargement': '18 Go', 'Matériel requis': 'Une carte de 24 Go ou plus' },
          { 'Tag du modèle': 'qwen3.6:35b', 'Téléchargement': '23 Go', 'Matériel requis': 'Plus de 24 Go pour avoir de la marge' },
          { 'Tag du modèle': 'qwen4:35b-a3b', 'Téléchargement': '36–37 Go', 'Matériel requis': 'Environ 48 Go de mémoire GPU ou unifiée' },
        ],
      },
      body2: {
        title: 'Quand le plus récent n\'est pas le meilleur',
        content: [
          'Une nouvelle version de modèle ne devient pas automatiquement le bon choix Ollama. <strong>Les quantizations, les fine-tunes communautaires et les correctifs du moteur peuvent mettre des semaines à se stabiliser.</strong>',
          'Les compteurs de pulls montrent ce que les gens ont utilisé. <code>llama3.1</code> est le modèle de langage le plus téléchargé avec 121,8 M de pulls, devant <code>deepseek-r1</code> (95,9 M) et <code>llama3.2</code> (89,6 M). Les pulls s\'accumulent avec le temps : ils montrent un usage long, pas la qualité.',
          'Pour des modèles plus récents, <code>gemma4:12b</code> (8,0 Go) et <code>gpt-oss:20b</code> (14 Go, contexte 128K) méritent un essai. Testez une nouvelle version sur vos propres tâches avant d\'en dépendre. Pour aller plus loin : <a href="/fr/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">meilleurs modèles open-source pour Ollama</a>.',
        ],
        callouts: [{ type: 'info', text: 'Les tags de modèles changent souvent. Lancez <code>ollama pull</code> et vérifiez la taille annoncée avant de planifier à partir d\'un chiffre d\'ici.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-fr.webp',
        imageCaption: 'Pourquoi le Plus Récent N\'est Pas Toujours Meilleur -- Ce qu\'il faut pour qu\'un modèle mûrisse',
      },
      fit: {
        title: 'Comment vérifier qu\'un modèle tient en mémoire ?',
        items: [
          '<code>ollama pull qwen3.5:9b</code> télécharge le modèle et <code>ollama run qwen3.5:9b</code> le lance',
          '<code>ollama list</code> affiche les modèles présents sur le disque avec leur taille',
          '<code>ollama ps</code> affiche les modèles chargés : la colonne PROCESSOR doit indiquer 100% GPU pour la pleine vitesse',
          '[Ollama fixe le contexte par défaut selon la VRAM](https://docs.ollama.com/context-length) : 4k tokens sous 24 Gio, 32k de 24 à 48 Gio, 256k à partir de 48 Gio',
          'Un contexte plus long consomme plus de mémoire. Augmentez-le dans les réglages de l\'application ou avec <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les modèles Ollama',
        faqs: [
          {
            q: 'Faut-il toujours utiliser le modèle Ollama le plus récent ?',
            a: 'Pas automatiquement. Une nouvelle version peut mettre des semaines à obtenir des quantizations, des fine-tunes et des correctifs matures. Les choix actuels sont dans les tableaux ci-dessus. Pour les configurations CPU uniquement, voir <a href="/fr/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">les meilleurs modèles Ollama pour CPU uniquement</a>.',
          },
          {
            q: 'Quel modèle Ollama est actuellement le meilleur pour le code ?',
            a: 'qwen2.5-coder:7b, 4,7 Go à télécharger. Il est conçu pour le code et laisse de la place sur une carte de 8 Go. qwen3-coder, malgré son numéro de version plus élevé, commence à 19 Go et demande un matériel plus puissant.',
          },
          {
            q: 'De combien de VRAM ai-je réellement besoin ?',
            a: 'Les tailles citées ici sont des tailles de téléchargement, pas des besoins en VRAM. En règle générale, prévoyez quelques Go au-dessus de la taille de téléchargement pour la fenêtre de contexte et la surcharge. Un modèle de 6,6 Go comme qwen3.5:9b est confortable sur une carte de 12 Go et exploitable sur 8 Go avec un contexte modeste.',
          },
          {
            q: 'Les modèles Qwen sont-ils meilleurs que les modèles Llama en 2026 ?',
            a: 'Cela dépend de la tâche. Pour le code, la gamme Qwen propose des modèles dédiés plus récents (qwen2.5-coder, qwen3-coder), tandis que le modèle de code de la famille Llama présent dans la bibliothèque, codellama, est bien plus ancien. Pour l\'usage général, llama3.1 et llama3.2 restent parmi les modèles les plus téléchargés sur Ollama ; les pulls montrent l\'usage, pas la qualité.',
          },
          {
            q: 'Quel est le modèle Ollama le plus rapide ?',
            a: 'En général le plus petit qui tourne entièrement sur votre GPU, par exemple llama3.2:3b (2,0 Go). Vérifiez avec <code>ollama ps</code> : un modèle réparti entre GPU et CPU est beaucoup plus lent. PromptQuorum n\'a pas mesuré la vitesse de ces modèles.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Meilleurs modèles open-source pour Ollama](/fr/local-llms/top-open-source-models-ollama)',
          '[Meilleurs modèles Ollama sur CPU](/fr/prompt-bites/best-ollama-models-cpu-only)',
          '[Meilleur VPN pour télécharger des modèles IA](/fr/prompt-bites/best-vpn-downloading-ai-models) -- VPN pour télécharger des modèles',
          '[Modèles Ollama à contexte 128K](/fr/prompt-bites/ollama-128k-context-models) -- modèles à long contexte',
          '[Dernière version Ollama : quoi de neuf ?](/fr/prompt-bites/ollama-latest-version) -- mises à jour d\'Ollama',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/fr/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- comparaison de modèles',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: '今おすすめのOllamaモデルは？',
    seoTitle: '2026年おすすめOllamaモデル | Prompt Bites | PromptQuorum',
    metaDescription: '汎用の最適解はqwen3.5:9b（6.6 GB）。コーディングはqwen2.5-coder:7b（4.7 GB）。軽量はllama3.2:3b（2.0 GB）。サイズはOllamaライブラリの掲載値。',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-ja.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      ja: {
        question: '今おすすめのOllamaモデルは？',
        answer: '汎用のおすすめはqwen3.5:9b（ダウンロード6.6 GB）です。コーディングはqwen2.5-coder:7bが4.7 GBで、19 GBのqwen3-coderよりずっと小型です。軽量構成ならllama3.2:3b（2.0 GB）です。',
        bullets: [
          '汎用最良: qwen3.5:9b — 6.6 GB',
          'コーディング最良: qwen2.5-coder:7b — 4.7 GB',
          '軽量最良: llama3.2:3b — 2.0 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '汎用最良: qwen3.5:9b — ダウンロード6.6 GB。Ollamaで9Bサイズがある最新のQwen世代',
          'コーディング最良: qwen2.5-coder:7b — 4.7 GB。qwen3-coderが19 GBからなので、費用対効果ではこちらが有利',
          '軽量最良: llama3.2:3b — 2.0 GB。推論の過程を見たいならdeepseek-r1:1.5b（1.1 GB）も',
          '比較している数値に注意してください。これはOllamaライブラリのダウンロードサイズであり、VRAM要件ではありません。コンテキストウィンドウのぶん、ダウンロードサイズより余裕を見てください',
          '定着したモデルは、コミュニティの支援が少ない出たばかりのモデルより安全な選択になることがあります',
        ],
      },
      body1: {
        title: 'ティア別のおすすめ',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollamaのおすすめは、汎用にqwen3.5:9b（6.6 GB）、コードにqwen2.5-coder:7b（4.7 GB）、軽量構成にllama3.2:3b（2.0 GB）です。' },
          { type: 'plain-terms', text: 'Ollamaは自分のPCで言語モデルを動かすツールです。ここのGBはダウンロードするファイルの大きさで、必要なGPUメモリの量ではありません。' },
        ],
        content: [
          '<strong>汎用のおすすめはqwen3.5:9b（ダウンロード6.6 GB）です。以下のサイズは[Ollamaライブラリ](https://ollama.com/library)の標準ダウンロードサイズです。</strong>',
          '実際の「最良」とは、出力品質・推論速度・メモリ効率の最高バランスを意味します。生のベンチマークスコアだけではありません。実際に収まる9Bモデルのほうが、ディスクにあふれる30Bモデルより役立ちます。',
          'コーディングモデルは大きくなくてもかまいません。<code>qwen2.5-coder:7b</code>はコード向けで4.7 GBです。新しい<code>qwen3-coder</code>は19 GBからで、別クラスのハードウェアが必要なため、単純な置き換えにはなりません。',
        ],
        columns: ['ティア', 'モデル', 'ダウンロード', '選んだ理由'],
        rows: [
          { 'ティア': '軽量', 'モデル': 'llama3.2:3b', 'ダウンロード': '2.0 GB', '選んだ理由': 'ダウンロード2.0 GB。8,960万プル' },
          { 'ティア': '汎用', 'モデル': 'qwen3.5:9b', 'ダウンロード': '6.6 GB', '選んだ理由': 'Ollamaで9Bサイズがある最新のQwen世代' },
          { 'ティア': 'コーディング', 'モデル': 'qwen2.5-coder:7b', 'ダウンロード': '4.7 GB', '選んだ理由': 'qwen3-coderの約4分の1のサイズのコードモデル' },
          { 'ティア': '推論', 'モデル': 'deepseek-r1:8b', 'ダウンロード': '5.2 GB', '選んだ理由': 'Ollamaの言語モデルでプル数2位（9,590万）' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-ja.webp',
        imageCaption: 'ティア別ベストOllamaモデル -- 各ティアの現在のリーダー',
      },
            memory: {
        title: 'GPUメモリに収まるOllamaモデルはどれ？',
        content: [
          'まずメモリ量で選びます。表はダウンロードサイズをもとにコンテキスト分の余裕を見た目安で、PromptQuorumはこの組み合わせを検証していません。',
        ],
        columns: ['GPUメモリ', '汎用', 'コーディング'],
        rows: [
          { 'GPUメモリ': '8 GB', '汎用': 'qwen3.5:9b（6.6 GB）', 'コーディング': 'qwen2.5-coder:7b（4.7 GB）' },
          { 'GPUメモリ': '12 GB', '汎用': 'gemma4:12b（8.0 GB）', 'コーディング': 'qwen2.5-coder:14b（9.0 GB）' },
          { 'GPUメモリ': '16 GB', '汎用': 'gpt-oss:20b（14 GB）', 'コーディング': 'qwen2.5-coder:14b（9.0 GB）' },
          { 'GPUメモリ': '24 GB', '汎用': 'qwen3.8:27b（18 GB）', 'コーディング': 'qwen3-coder:30b（19 GB）' },
        ],
      },
      newer: {
        title: 'Qwen 3.6・3.8・Qwen4はどうですか？',
        content: [
          '3つともqwen3.5より新しいものの、[Ollamaライブラリ](https://ollama.com/library)に9Bサイズがないため、小さいGPUでは汎用のおすすめを置き換えません。Qwenは2026年12月4日にQwen4-35B-A3Bを公開しました（[Qwen4リポジトリ](https://github.com/QwenLM/Qwen4)）。PromptQuorumは検証していません。',
        ],
        columns: ['モデルタグ', 'ダウンロード', '必要な環境'],
        rows: [
          { 'モデルタグ': 'qwen3.6:27b', 'ダウンロード': '18〜19 GB', '必要な環境': '24 GB以上のGPU' },
          { 'モデルタグ': 'qwen3.8:27b', 'ダウンロード': '18 GB', '必要な環境': '24 GB以上のGPU' },
          { 'モデルタグ': 'qwen3.6:35b', 'ダウンロード': '23 GB', '必要な環境': '余裕を見るなら24 GB超' },
          { 'モデルタグ': 'qwen4:35b-a3b', 'ダウンロード': '36〜37 GB', '必要な環境': 'GPUまたはユニファイドメモリ約48 GB' },
        ],
      },
      body2: {
        title: '新しいモデルが必ずしも優れているわけではない',
        content: [
          '新しいモデルが出ても、自動的に最適なOllamaの選択になるわけではありません。<strong>量子化版、コミュニティのファインチューン、実行環境の修正が落ち着くまで数週間かかることがあります。</strong>',
          'プル数は実際に使われてきたモデルを示します。<code>llama3.1</code>は1億2,180万プルで言語モデル最多、続いて<code>deepseek-r1</code>が9,590万、<code>llama3.2</code>が8,960万です。プル数は時間とともに積み上がるため、長く使われていることを示すもので、品質の指標ではありません。',
          '新しいモデルを試すなら<code>gemma4:12b</code>（8.0 GB）と<code>gpt-oss:20b</code>（14 GB、128Kコンテキスト）が候補です。頼る前に自分の作業で試してください。詳しくは<a href="/ja/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">Ollama向けトップオープンソースモデル</a>をご覧ください。',
        ],
        callouts: [{ type: 'info', text: 'モデルのタグは頻繁に変わります。ここの数値をもとに計画する前に<code>ollama pull</code>を実行し、表示されるサイズを確認してください。' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-ja.webp',
        imageCaption: '新しいモデルが常に優れているとは限らない理由 -- モデルが成熟するために必要なこと',
      },
      fit: {
        title: 'モデルが収まるか確認する方法は？',
        items: [
          '<code>ollama pull qwen3.5:9b</code>でダウンロードし、<code>ollama run qwen3.5:9b</code>で起動します',
          '<code>ollama list</code>で保存済みモデルとサイズの一覧を表示できます',
          '<code>ollama ps</code>で読み込み中のモデルを確認します。PROCESSOR列が100% GPUなら最大の速度が出ます',
          '[Ollamaの標準コンテキスト長はVRAMで決まります](https://docs.ollama.com/context-length)。24 GiB未満は4kトークン、24〜48 GiBは32k、48 GiB以上は256kです',
          'コンテキストを長くするとメモリを多く使います。アプリの設定か<code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>で変更します',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollamaモデルに関するクイックアンサー',
        faqs: [
          {
            q: '常に最新のOllamaモデルを使うべきですか？',
            a: '自動的にそうとは言えません。新しいリリースは、量子化版、ファインチューン、修正が成熟するまで数週間かかることがあります。現在のおすすめは上の表をご覧ください。CPU専用の構成は<a href="/ja/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">CPU専用のベストOllamaモデル</a>をご覧ください。',
          },
          {
            q: '現在コーディングに最適なOllamaモデルはどれですか？',
            a: 'ダウンロード4.7 GBのqwen2.5-coder:7bです。コード向けで、8 GBのGPUにも余裕があります。qwen3-coderはバージョン番号が大きいものの19 GBからで、より大きなハードウェアが必要です。',
          },
          {
            q: '実際にどれだけのVRAMが必要ですか？',
            a: 'ここに挙げたサイズはダウンロードサイズであり、VRAM要件ではありません。目安として、コンテキストウィンドウとオーバーヘッドのぶん、ダウンロードサイズより数GB多めに見てください。qwen3.5:9bのような6.6 GBのモデルは12 GBのカードで快適に動き、コンテキストを控えめにすれば8 GBでも実用になります。',
          },
          {
            q: '2026年においてQwenモデルはLlamaモデルより優れていますか？',
            a: '用途によります。コーディングではQwen系に新しい専用モデル（qwen2.5-coder、qwen3-coder）があり、ライブラリにあるLlama系のコードモデルcodellamaはかなり古いものです。汎用ではllama3.1とllama3.2が今もOllamaで多くプルされていますが、プル数は利用の多さであり品質ではありません。',
          },
          {
            q: 'いちばん速いOllamaモデルはどれですか？',
            a: '一般にはGPUだけで動く範囲で最も小さいモデルです（例: llama3.2:3b、2.0 GB）。<code>ollama ps</code>で確認してください。GPUとCPUに分かれて動くモデルは大幅に遅くなります。PromptQuorumは速度を測定していません。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[Ollama向けトップオープンソースモデル](/ja/local-llms/top-open-source-models-ollama)',
          '[CPU専用のベストOllamaモデル](/ja/prompt-bites/best-ollama-models-cpu-only)',
          '[AIモデルダウンロードに最適なVPN](/ja/prompt-bites/best-vpn-downloading-ai-models) -- モデルのダウンロード向けVPN',
          '[Ollama 128Kコンテキストモデル](/ja/prompt-bites/ollama-128k-context-models) -- 長いコンテキストのモデル',
          '[Ollamaの最新バージョン：何が新しい？](/ja/prompt-bites/ollama-latest-version) -- Ollamaの更新情報',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/ja/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- モデル比較',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: '目前最佳的Ollama模型是什么？',
    seoTitle: '2026年最佳Ollama本地模型推荐 | Prompt Bites | PromptQuorum',
    metaDescription: '通用首选qwen3.5:9b（6.6 GB），代码首选qwen2.5-coder:7b（4.7 GB），轻量首选llama3.2:3b（2.0 GB）。下载体积取自 Ollama 模型库。',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-zh.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      zh: {
        question: '目前最佳的Ollama模型是什么？',
        answer: '通用场景我们推荐 qwen3.5:9b（下载 6.6 GB）。代码方面，qwen2.5-coder:7b 下载 4.7 GB，远小于 19 GB 的 qwen3-coder。轻量场景可用 llama3.2:3b，下载 2.0 GB。',
        bullets: ['最佳通用：qwen3.5:9b — 6.6 GB', '最佳代码：qwen2.5-coder:7b — 4.7 GB', '最佳轻量：llama3.2:3b — 2.0 GB'],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '最佳通用模型：qwen3.5:9b — 下载 6.6 GB，是 Ollama 中提供 9B 尺寸的最新一代 Qwen',
          '最佳代码模型：qwen2.5-coder:7b — 4.7 GB，性价比之选，因为 qwen3-coder 起步就是 19 GB',
          '最佳轻量模型：llama3.2:3b — 2.0 GB；若想看推理过程，可选 deepseek-r1:1.5b（1.1 GB）',
          '注意你在比较的数字：这些是 Ollama 模型库的下载体积，不是显存需求。请在下载体积之上为上下文窗口预留余量',
          '成熟的模型可能比社区支持很少的全新版本更稳妥',
        ],
      },
      body1: {
        title: '各层级的推荐模型',
        snippetBlocks: [
          { type: 'one-sentence', text: '我们的 Ollama 推荐：通用选 qwen3.5:9b（6.6 GB），代码选 qwen2.5-coder:7b（4.7 GB），轻量选 llama3.2:3b（2.0 GB）。' },
          { type: 'plain-terms', text: 'Ollama 是在你自己的电脑上运行语言模型的工具。这里的 GB 是下载文件的大小，不是模型需要的显存。' },
        ],
        content: [
          '<strong>通用场景我们推荐 qwen3.5:9b，下载 6.6 GB。下列体积是 [Ollama 模型库](https://ollama.com/library)的默认下载体积。</strong>',
          '"最佳"的实际含义是输出质量、推理速度和内存效率的最优平衡——而非单纯的基准分数。一个真正装得下的 9B 模型，比一个溢出到磁盘的 30B 模型更有用。',
          '代码模型不一定要很大。<code>qwen2.5-coder:7b</code> 专为写代码设计，下载 4.7 GB。更新的 <code>qwen3-coder</code> 起步 19 GB，需要更高档的硬件，不能直接替换。',
        ],
        columns: ['层级', '模型', '下载体积', '推荐理由'],
        rows: [
          { '层级': '轻量', '模型': 'llama3.2:3b', '下载体积': '2.0 GB', '推荐理由': '下载 2.0 GB；8960 万次拉取' },
          { '层级': '通用', '模型': 'qwen3.5:9b', '下载体积': '6.6 GB', '推荐理由': 'Ollama 中提供 9B 尺寸的最新一代 Qwen' },
          { '层级': '代码', '模型': 'qwen2.5-coder:7b', '下载体积': '4.7 GB', '推荐理由': '体积约为 qwen3-coder 四分之一的代码模型' },
          { '层级': '推理', '模型': 'deepseek-r1:8b', '下载体积': '5.2 GB', '推荐理由': 'Ollama 上拉取量第二的语言模型（9590 万次）' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-zh.webp',
        imageCaption: '按档位划分的最佳Ollama模型 -- 各档位当前领先者',
      },
            memory: {
        title: '哪些 Ollama 模型装得进你的显存？',
        content: [
          '先按显存选。下表按下载体积排列并为上下文留出余量，仅作起点；PromptQuorum 未测试这些组合。',
        ],
        columns: ['显存', '通用', '代码'],
        rows: [
          { '显存': '8 GB', '通用': 'qwen3.5:9b（6.6 GB）', '代码': 'qwen2.5-coder:7b（4.7 GB）' },
          { '显存': '12 GB', '通用': 'gemma4:12b（8.0 GB）', '代码': 'qwen2.5-coder:14b（9.0 GB）' },
          { '显存': '16 GB', '通用': 'gpt-oss:20b（14 GB）', '代码': 'qwen2.5-coder:14b（9.0 GB）' },
          { '显存': '24 GB', '通用': 'qwen3.8:27b（18 GB）', '代码': 'qwen3-coder:30b（19 GB）' },
        ],
      },
      newer: {
        title: 'Qwen 3.6、3.8 和 Qwen4 呢？',
        content: [
          '三者都比 qwen3.5 新，但在 [Ollama 模型库](https://ollama.com/library)中都没有 9B 尺寸，因此在小显存显卡上不能取代通用推荐。Qwen 于 2026年12月4日发布了 Qwen4-35B-A3B（[Qwen4 仓库](https://github.com/QwenLM/Qwen4)）；PromptQuorum 未测试该模型。',
        ],
        columns: ['模型标签', '下载体积', '硬件要求'],
        rows: [
          { '模型标签': 'qwen3.6:27b', '下载体积': '18–19 GB', '硬件要求': '24 GB 或更大的显卡' },
          { '模型标签': 'qwen3.8:27b', '下载体积': '18 GB', '硬件要求': '24 GB 或更大的显卡' },
          { '模型标签': 'qwen3.6:35b', '下载体积': '23 GB', '硬件要求': '超过 24 GB 才有充足余量' },
          { '模型标签': 'qwen4:35b-a3b', '下载体积': '36–37 GB', '硬件要求': '约 48 GB 显存或统一内存' },
        ],
      },
      body2: {
        title: '新发布不代表更好',
        content: [
          '新模型发布后并不会自动成为合适的 Ollama 选择。<strong>量化版本、社区微调和运行时修复可能需要数周才能稳定。</strong>',
          '拉取量反映人们实际在用什么。<code>llama3.1</code> 以 1.218 亿次拉取位居语言模型第一，其后是 <code>deepseek-r1</code>（9590 万）和 <code>llama3.2</code>（8960 万）。拉取量随时间累积，反映的是长期使用情况，而不是质量。',
          '如果想用更新的模型，<code>gemma4:12b</code>（8.0 GB）和 <code>gpt-oss:20b</code>（14 GB，128K 上下文）都值得一试。依赖新版本之前，先用你自己的任务测试。更多内容见<a href="/zh/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">Ollama 顶级开源模型指南</a>。',
        ],
        callouts: [{ type: 'info', text: '模型标签经常变动。在依据本页数字做规划前，请运行 <code>ollama pull</code> 并查看实际报告的体积。' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-zh.webp',
        imageCaption: '为何更新的模型未必更好 -- 模型成熟所需的条件',
      },
      fit: {
        title: '如何确认模型装得下？',
        items: [
          '<code>ollama pull qwen3.5:9b</code> 下载模型，<code>ollama run qwen3.5:9b</code> 启动模型',
          '<code>ollama list</code> 列出磁盘上的模型及其体积',
          '<code>ollama ps</code> 查看已加载的模型：PROCESSOR 列显示 100% GPU 时速度最快',
          '[Ollama 按显存设定默认上下文长度](https://docs.ollama.com/context-length)：低于 24 GiB 为 4k，24 到 48 GiB 为 32k，48 GiB 及以上为 256k',
          '上下文越长占用内存越多。可在应用设置中调整，或运行 <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama模型常见问题',
        faqs: [
          {
            q: '应该总是使用最新的Ollama模型吗？',
            a: '不一定。新版本的量化、微调和修复可能需要数周才成熟。当前推荐见上方表格。纯 CPU 使用请参阅<a href="/zh/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">最佳 CPU 专用 Ollama 模型</a>。',
          },
          {
            q: '目前最佳代码Ollama模型是哪个？',
            a: 'qwen2.5-coder:7b，下载 4.7 GB。它专为写代码设计，在 8 GB 显卡上仍有余量。qwen3-coder 虽然版本号更高，但起步为 19 GB，需要更强的硬件。',
          },
          {
            q: '我实际需要多少显存？',
            a: '此处给出的是下载体积，不是显存需求。经验法则是在下载体积之上再留出几 GB，用于上下文窗口和额外开销。像 qwen3.5:9b 这样 6.6 GB 的模型在 12 GB 显卡上很宽裕，上下文适中时 8 GB 也可用。',
          },
          {
            q: '2026年Qwen模型比Llama模型更好吗？',
            a: '取决于任务。代码方面，Qwen 系列有较新的专用模型（qwen2.5-coder、qwen3-coder），而模型库中的 Llama 系代码模型 codellama 要旧得多。通用场景下，llama3.1 和 llama3.2 仍是 Ollama 上拉取量靠前的模型；拉取量代表使用量，不代表质量。',
          },
          {
            q: '哪个 Ollama 模型最快？',
            a: '通常是能完全在 GPU 上运行的最小模型，例如 llama3.2:3b（2.0 GB）。用 <code>ollama ps</code> 检查：分摊到 GPU 和 CPU 的模型会慢很多。PromptQuorum 未对这些模型做速度测试。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[Ollama 顶级开源模型](/zh/local-llms/top-open-source-models-ollama)',
          '[最佳 CPU 专用 Ollama 模型](/zh/prompt-bites/best-ollama-models-cpu-only)',
          '[下载AI模型的最佳VPN](/zh/prompt-bites/best-vpn-downloading-ai-models) -- 下载模型用的 VPN',
          '[Ollama 128K上下文模型](/zh/prompt-bites/ollama-128k-context-models) -- 长上下文模型',
          '[Ollama最新版本：有什么新功能？](/zh/prompt-bites/ollama-latest-version) -- Ollama 更新',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/zh/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- 模型对比',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: '¿Los mejores modelos de Ollama ahora mismo?',
    seoTitle: 'Mejores modelos de Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Mejor modelo general de Ollama: qwen3.5:9b (6,6 GB). Mejor para código: qwen2.5-coder:7b (4,7 GB). Mejor compacto: llama3.2:3b (2,0 GB). Tamaños de descarga de la biblioteca de Ollama.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-es.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      es: {
        question: '¿Los mejores modelos de Ollama ahora mismo?',
        answer: 'Para uso general, nuestra elección es qwen3.5:9b con 6,6 GB de descarga. Para código, qwen2.5-coder:7b ocupa 4,7 GB de descarga, mucho menos que qwen3-coder con 19 GB. Para configuraciones compactas, llama3.2:3b ocupa 2,0 GB.',
        bullets: [
          'Mejor general: qwen3.5:9b — 6,6 GB',
          'Mejor para código: qwen2.5-coder:7b — 4,7 GB',
          'Mejor compacto: llama3.2:3b — 2,0 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor uso general: qwen3.5:9b — 6,6 GB de descarga, la generación de Qwen más reciente con tamaño 9B en Ollama',
          'Mejor para código: qwen2.5-coder:7b — 4,7 GB, y es la opción de valor porque qwen3-coder empieza en 19 GB',
          'Mejor compacto: llama3.2:3b — 2,0 GB, o deepseek-r1:1.5b con 1,1 GB si quieres trazas de razonamiento',
          'Atención a la cifra que comparas: estos son tamaños de descarga de la biblioteca de Ollama, no requisitos de VRAM. Deja margen por encima del tamaño de descarga para tu ventana de contexto',
          'Un modelo consolidado puede ser una opción más segura que un lanzamiento recién salido con poco apoyo de la comunidad',
        ],
      },
      body1: {
        title: 'Nuestra elección para cada nivel',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Nuestras opciones en Ollama: qwen3.5:9b (6,6 GB) para uso general, qwen2.5-coder:7b (4,7 GB) para código y llama3.2:3b (2,0 GB) para equipos pequeños.' },
          { type: 'plain-terms', text: 'Ollama es una herramienta que ejecuta modelos de lenguaje en tu propio ordenador. Las cifras en GB son el tamaño del archivo que descargas, no la memoria gráfica que necesita.' },
        ],
        content: [
          '<strong>Para uso general, nuestra elección es qwen3.5:9b con 6,6 GB de descarga. Los tamaños siguientes son los de descarga por defecto de la [biblioteca de Ollama](https://ollama.com/library).</strong>',
          '"Mejor" en la práctica significa el equilibrio más alto entre calidad de salida, velocidad de inferencia y eficiencia de memoria — no solo la puntuación de referencia bruta. Un modelo 9B que realmente cabe es más útil que un modelo 30B que se desborda al disco.',
          'Los modelos de código no tienen que ser grandes. <code>qwen2.5-coder:7b</code> ocupa 4,7 GB y está hecho para programar. El más reciente <code>qwen3-coder</code> empieza en 19 GB, así que necesita otra clase de hardware y no es una actualización directa.',
        ],
        columns: ['Nivel', 'Modelo', 'Descarga', 'Por qué esta opción'],
        rows: [
          { 'Nivel': 'Compacto', 'Modelo': 'llama3.2:3b', 'Descarga': '2,0 GB', 'Por qué esta opción': '2,0 GB de descarga; 89,6 M de pulls' },
          { 'Nivel': 'General', 'Modelo': 'qwen3.5:9b', 'Descarga': '6,6 GB', 'Por qué esta opción': 'Generación de Qwen más reciente con tamaño 9B en Ollama' },
          { 'Nivel': 'Código', 'Modelo': 'qwen2.5-coder:7b', 'Descarga': '4,7 GB', 'Por qué esta opción': 'Modelo de código de cerca de un cuarto del tamaño de qwen3-coder' },
          { 'Nivel': 'Razonamiento', 'Modelo': 'deepseek-r1:8b', 'Descarga': '5,2 GB', 'Por qué esta opción': 'Segundo modelo de lenguaje más descargado en Ollama: 95,9 M' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-es.webp',
        imageCaption: 'Mejores Modelos Ollama por Nivel -- Líder actual por nivel',
      },
            memory: {
        title: '¿Qué modelos de Ollama caben en tu memoria gráfica?',
        content: [
          'Elige primero según la memoria. La tabla ordena por tamaño de descarga y deja margen para el contexto; es un punto de partida, y PromptQuorum no ha probado estas asignaciones.',
        ],
        columns: ['Memoria GPU', 'General', 'Código'],
        rows: [
          { 'Memoria GPU': '8 GB', 'General': 'qwen3.5:9b (6,6 GB)', 'Código': 'qwen2.5-coder:7b (4,7 GB)' },
          { 'Memoria GPU': '12 GB', 'General': 'gemma4:12b (8,0 GB)', 'Código': 'qwen2.5-coder:14b (9,0 GB)' },
          { 'Memoria GPU': '16 GB', 'General': 'gpt-oss:20b (14 GB)', 'Código': 'qwen2.5-coder:14b (9,0 GB)' },
          { 'Memoria GPU': '24 GB', 'General': 'qwen3.8:27b (18 GB)', 'Código': 'qwen3-coder:30b (19 GB)' },
        ],
      },
      newer: {
        title: '¿Y Qwen 3.6, 3.8 y Qwen4?',
        content: [
          'Los tres son más nuevos que qwen3.5, pero ninguno tiene tamaño 9B en la [biblioteca de Ollama](https://ollama.com/library), así que no sustituyen la opción general en tarjetas pequeñas. Qwen publicó Qwen4-35B-A3B el 4 de diciembre de 2026 ([repositorio Qwen4](https://github.com/QwenLM/Qwen4)); PromptQuorum no lo ha probado.',
        ],
        columns: ['Etiqueta', 'Descarga', 'Qué necesita'],
        rows: [
          { 'Etiqueta': 'qwen3.6:27b', 'Descarga': '18–19 GB', 'Qué necesita': 'Una tarjeta de 24 GB o más' },
          { 'Etiqueta': 'qwen3.8:27b', 'Descarga': '18 GB', 'Qué necesita': 'Una tarjeta de 24 GB o más' },
          { 'Etiqueta': 'qwen3.6:35b', 'Descarga': '23 GB', 'Qué necesita': 'Más de 24 GB para tener margen' },
          { 'Etiqueta': 'qwen4:35b-a3b', 'Descarga': '36–37 GB', 'Qué necesita': 'Unos 48 GB de memoria gráfica o unificada' },
        ],
      },
      body2: {
        title: 'Cuando lo más nuevo no es lo mejor',
        content: [
          'Un modelo recién lanzado no se convierte automáticamente en la opción adecuada de Ollama. <strong>Las cuantizaciones, los ajustes finos de la comunidad y las correcciones del motor pueden tardar semanas en asentarse.</strong>',
          'Las descargas muestran lo que la gente ha usado. <code>llama3.1</code> es el modelo de lenguaje más descargado de la biblioteca con 121,8 M, seguido de <code>deepseek-r1</code> con 95,9 M y <code>llama3.2</code> con 89,6 M. Las descargas se acumulan con el tiempo: muestran uso prolongado, no calidad.',
          'Si quieres modelos más nuevos, <code>gemma4:12b</code> (8,0 GB) y <code>gpt-oss:20b</code> (14 GB, contexto 128K) merecen una prueba. Prueba un lanzamiento nuevo con tus propias tareas antes de depender de él. Más en <a href="/es/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">mejores modelos de código abierto para Ollama</a>.',
        ],
        callouts: [{ type: 'info', text: 'Las etiquetas de los modelos cambian a menudo. Ejecuta <code>ollama pull</code> y comprueba el tamaño indicado antes de planificar con cualquier cifra de aquí.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-es.webp',
        imageCaption: 'Por Qué Lo Más Nuevo No Siempre Es Mejor -- Lo que necesita un modelo para madurar',
      },
      fit: {
        title: '¿Cómo comprobar que un modelo cabe?',
        items: [
          '<code>ollama pull qwen3.5:9b</code> descarga el modelo y <code>ollama run qwen3.5:9b</code> lo inicia',
          '<code>ollama list</code> muestra los modelos guardados en disco y su tamaño',
          '<code>ollama ps</code> muestra los modelos cargados: la columna PROCESSOR debe indicar 100% GPU para ir a toda velocidad',
          '[Ollama fija el contexto por defecto según la VRAM](https://docs.ollama.com/context-length): 4k tokens por debajo de 24 GiB, 32k de 24 a 48 GiB, 256k desde 48 GiB',
          'Un contexto más largo usa más memoria. Súbelo en los ajustes de la aplicación o con <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre los modelos de Ollama',
        faqs: [
          {
            q: '¿Debería usar siempre el modelo de Ollama más reciente?',
            a: 'No automáticamente. Un lanzamiento nuevo puede tardar semanas en tener cuantizaciones, ajustes finos y correcciones maduros. Las opciones actuales están en las tablas de arriba. Para equipos solo con CPU, consulta <a href="/es/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">los mejores modelos de Ollama solo con CPU</a>.',
          },
          {
            q: '¿Qué modelo de Ollama es el mejor para código ahora mismo?',
            a: 'qwen2.5-coder:7b, con 4,7 GB de descarga. Está hecho para programar y deja margen en una tarjeta de 8 GB. Los modelos se descargan gratis desde la biblioteca de Ollama; revisa la licencia de cada uno. qwen3-coder empieza en 19 GB y pide más hardware.',
          },
          {
            q: '¿Cuánta VRAM necesito realmente?',
            a: 'Los tamaños citados aquí son de descarga, no requisitos de VRAM. Como regla general, deja un par de GB por encima del tamaño de descarga para la ventana de contexto y la sobrecarga. Un modelo de 6,6 GB como qwen3.5:9b va cómodo en una tarjeta de 12 GB y es viable en 8 GB con un contexto modesto.',
          },
          {
            q: '¿Son los modelos Qwen mejores que los modelos Llama en 2026?',
            a: 'Depende de la tarea. Para código, la línea Qwen tiene modelos específicos más recientes (qwen2.5-coder, qwen3-coder), mientras que el modelo de código de la familia Llama que hay en la biblioteca, codellama, es mucho más antiguo. Para uso general, llama3.1 y llama3.2 siguen entre los más descargados de Ollama; las descargas indican uso, no calidad.',
          },
          {
            q: '¿Cuál es el modelo de Ollama más rápido?',
            a: 'Normalmente el más pequeño que se ejecuta por completo en tu GPU, como llama3.2:3b (2,0 GB). Compruébalo con <code>ollama ps</code>: un modelo repartido entre GPU y CPU es mucho más lento. PromptQuorum no ha medido la velocidad de estos modelos.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Mejores modelos abiertos para Ollama](/es/local-llms/top-open-source-models-ollama)',
          '[Mejores modelos de Ollama para CPU](/es/prompt-bites/best-ollama-models-cpu-only)',
          '[Mejor VPN para descargar modelos de IA](/es/prompt-bites/best-vpn-downloading-ai-models) -- VPN para descargar modelos',
          '[Modelos Ollama con contexto de 128K](/es/prompt-bites/ollama-128k-context-models) -- modelos de contexto largo',
          '[Última versión de Ollama: ¿qué hay de nuevo?](/es/prompt-bites/ollama-latest-version) -- novedades de Ollama',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/es/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- comparativa de modelos',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: 'Os melhores modelos Ollama agora?',
    seoTitle: 'Melhores modelos Ollama 2026 | Prompt Bites | PromptQuorum',
    metaDescription: 'Melhor modelo Ollama geral: qwen3.5:9b (6,6 GB). Melhor para código: qwen2.5-coder:7b (4,7 GB). Melhor compacto: llama3.2:3b (2,0 GB). Tamanhos de download da biblioteca do Ollama.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-pt.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      pt: {
        question: 'Os melhores modelos Ollama agora?',
        answer: 'Para uso geral, nossa escolha é o qwen3.5:9b, com 6,6 GB de download. Para código, o qwen2.5-coder:7b tem 4,7 GB, bem menos que o qwen3-coder, de 19 GB. Para configurações compactas, o llama3.2:3b tem 2,0 GB.',
        bullets: [
          'Melhor geral: qwen3.5:9b — 6,6 GB',
          'Melhor para código: qwen2.5-coder:7b — 4,7 GB',
          'Melhor compacto: llama3.2:3b — 2,0 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor uso geral: qwen3.5:9b — 6,6 GB de download, a geração Qwen mais recente com tamanho 9B no Ollama',
          'Melhor para código: qwen2.5-coder:7b — 4,7 GB, e é a escolha de custo-benefício porque o qwen3-coder começa em 19 GB',
          'Melhor compacto: llama3.2:3b — 2,0 GB, ou deepseek-r1:1.5b com 1,1 GB se você quiser ver o raciocínio',
          'Atenção ao número que você compara: estes são tamanhos de download da biblioteca do Ollama, não requisitos de VRAM. Deixe folga acima do tamanho de download para a sua janela de contexto',
          'Um modelo já consolidado pode ser uma escolha mais segura do que um lançamento novíssimo com pouco apoio da comunidade',
        ],
      },
      body1: {
        title: 'Nossa escolha para cada nível',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Nossas escolhas no Ollama: qwen3.5:9b (6,6 GB) para uso geral, qwen2.5-coder:7b (4,7 GB) para código e llama3.2:3b (2,0 GB) para máquinas modestas.' },
          { type: 'plain-terms', text: 'O Ollama é uma ferramenta que roda modelos de linguagem no seu próprio computador. Os valores em GB são o tamanho do arquivo baixado, não a memória de vídeo necessária.' },
        ],
        content: [
          '<strong>Para uso geral, nossa escolha é o qwen3.5:9b, com 6,6 GB de download. Os tamanhos abaixo são os tamanhos padrão de download da [biblioteca do Ollama](https://ollama.com/library).</strong>',
          '"Melhor" na prática significa o maior equilíbrio entre qualidade de saída, velocidade de inferência e eficiência de memória — não apenas pontuação bruta de benchmark. Um modelo 9B que realmente cabe é mais útil do que um modelo 30B que transborda para o disco.',
          'Modelos de código não precisam ser grandes. O <code>qwen2.5-coder:7b</code> tem 4,7 GB de download e é feito para programar. O mais recente <code>qwen3-coder</code> começa em 19 GB, ou seja, pede outra classe de hardware e não é uma troca direta.',
        ],
        columns: ['Nível', 'Modelo', 'Download', 'Por que esta escolha'],
        rows: [
          { 'Nível': 'Compacto', 'Modelo': 'llama3.2:3b', 'Download': '2,0 GB', 'Por que esta escolha': '2,0 GB de download; 89,6 mi de pulls' },
          { 'Nível': 'Geral', 'Modelo': 'qwen3.5:9b', 'Download': '6,6 GB', 'Por que esta escolha': 'Geração Qwen mais recente com tamanho 9B no Ollama' },
          { 'Nível': 'Código', 'Modelo': 'qwen2.5-coder:7b', 'Download': '4,7 GB', 'Por que esta escolha': 'Modelo de código com cerca de um quarto do tamanho do qwen3-coder' },
          { 'Nível': 'Raciocínio', 'Modelo': 'deepseek-r1:8b', 'Download': '5,2 GB', 'Por que esta escolha': 'Segundo modelo de linguagem mais baixado do Ollama: 95,9 mi' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-pt.webp',
        imageCaption: 'Melhores Modelos Ollama por Nível -- Líder atual por nível',
      },
            memory: {
        title: 'Quais modelos Ollama cabem na sua memória de vídeo?',
        content: [
          'Escolha primeiro pela memória. A tabela organiza por tamanho de download e deixa folga para o contexto; é um ponto de partida, e o PromptQuorum não testou essas combinações.',
        ],
        columns: ['Memória de vídeo', 'Geral', 'Código'],
        rows: [
          { 'Memória de vídeo': '8 GB', 'Geral': 'qwen3.5:9b (6,6 GB)', 'Código': 'qwen2.5-coder:7b (4,7 GB)' },
          { 'Memória de vídeo': '12 GB', 'Geral': 'gemma4:12b (8,0 GB)', 'Código': 'qwen2.5-coder:14b (9,0 GB)' },
          { 'Memória de vídeo': '16 GB', 'Geral': 'gpt-oss:20b (14 GB)', 'Código': 'qwen2.5-coder:14b (9,0 GB)' },
          { 'Memória de vídeo': '24 GB', 'Geral': 'qwen3.8:27b (18 GB)', 'Código': 'qwen3-coder:30b (19 GB)' },
        ],
      },
      newer: {
        title: 'E o Qwen 3.6, 3.8 e Qwen4?',
        content: [
          'Os três são mais novos que o qwen3.5, mas nenhum tem tamanho 9B na [biblioteca do Ollama](https://ollama.com/library); por isso não substituem a escolha geral em placas menores. A Qwen lançou o Qwen4-35B-A3B em 4 de dezembro de 2026 ([repositório Qwen4](https://github.com/QwenLM/Qwen4)); o PromptQuorum não o testou.',
        ],
        columns: ['Tag do modelo', 'Download', 'O que exige'],
        rows: [
          { 'Tag do modelo': 'qwen3.6:27b', 'Download': '18–19 GB', 'O que exige': 'Uma placa de 24 GB ou mais' },
          { 'Tag do modelo': 'qwen3.8:27b', 'Download': '18 GB', 'O que exige': 'Uma placa de 24 GB ou mais' },
          { 'Tag do modelo': 'qwen3.6:35b', 'Download': '23 GB', 'O que exige': 'Mais de 24 GB para ter folga' },
          { 'Tag do modelo': 'qwen4:35b-a3b', 'Download': '36–37 GB', 'O que exige': 'Cerca de 48 GB de memória de vídeo ou unificada' },
        ],
      },
      body2: {
        title: 'Quando o mais novo não é o melhor',
        content: [
          'Um modelo recém-lançado não vira automaticamente a escolha certa no Ollama. <strong>Quantizações, ajustes finos da comunidade e correções do motor podem levar semanas para se estabilizar.</strong>',
          'A contagem de downloads mostra o que as pessoas usaram. O <code>llama3.1</code> é o modelo de linguagem mais baixado da biblioteca, com 121,8 mi, seguido por <code>deepseek-r1</code> (95,9 mi) e <code>llama3.2</code> (89,6 mi). Downloads se acumulam com o tempo: mostram uso prolongado, não qualidade.',
          'Se você quer modelos mais novos, <code>gemma4:12b</code> (8,0 GB) e <code>gpt-oss:20b</code> (14 GB, contexto de 128K) valem um teste. Teste um lançamento novo nas suas próprias tarefas antes de depender dele. Veja também os <a href="/pt/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">melhores modelos de código aberto para Ollama</a>.',
        ],
        callouts: [{ type: 'info', text: 'As tags de modelos mudam com frequência. Rode <code>ollama pull</code> e confira o tamanho informado antes de planejar com base em qualquer número daqui.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-pt.webp',
        imageCaption: 'Por Que Mais Novo Nem Sempre É Melhor -- O que um modelo precisa para amadurecer',
      },
      fit: {
        title: 'Como saber se um modelo cabe?',
        items: [
          '<code>ollama pull qwen3.5:9b</code> baixa o modelo e <code>ollama run qwen3.5:9b</code> o inicia',
          '<code>ollama list</code> mostra os modelos no disco e o tamanho de cada um',
          '<code>ollama ps</code> mostra os modelos carregados: a coluna PROCESSOR deve indicar 100% GPU para velocidade total',
          '[O Ollama define o contexto padrão pela VRAM](https://docs.ollama.com/context-length): 4k tokens abaixo de 24 GiB, 32k de 24 a 48 GiB, 256k a partir de 48 GiB',
          'Um contexto maior usa mais memória. Aumente nas configurações do app ou com <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre os modelos Ollama',
        faqs: [
          {
            q: 'Devo sempre usar o modelo Ollama mais recente?',
            a: 'Não automaticamente. Um lançamento novo pode levar semanas para ter quantizações, ajustes finos e correções maduros. As escolhas atuais estão nas tabelas acima. Para máquinas só com CPU, veja <a href="/pt/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">os melhores modelos Ollama só com CPU</a>.',
          },
          {
            q: 'Qual modelo Ollama é o melhor para código agora?',
            a: 'qwen2.5-coder:7b, com 4,7 GB de download. É feito para programar e deixa folga em uma placa de 8 GB. O qwen3-coder, apesar do número de versão maior, começa em 19 GB e exige mais hardware.',
          },
          {
            q: 'De quanta VRAM eu realmente preciso?',
            a: 'Os tamanhos citados aqui são de download, não requisitos de VRAM. Como regra prática, reserve alguns GB acima do tamanho de download para a janela de contexto e a sobrecarga. Um modelo de 6,6 GB como o qwen3.5:9b fica confortável em uma placa de 12 GB e é viável em 8 GB com contexto modesto.',
          },
          {
            q: 'Os modelos Qwen são melhores do que os modelos Llama em 2026?',
            a: 'Depende da tarefa. Para código, a linha Qwen tem modelos dedicados mais recentes (qwen2.5-coder, qwen3-coder), enquanto o modelo de código da família Llama que há na biblioteca, o codellama, é bem mais antigo. Para uso geral, llama3.1 e llama3.2 continuam entre os mais baixados do Ollama; downloads mostram uso, não qualidade.',
          },
          {
            q: 'Qual é o modelo Ollama mais rápido?',
            a: 'Em geral o menor que roda inteiro na sua GPU, como o llama3.2:3b (2,0 GB). Confira com <code>ollama ps</code>: um modelo dividido entre GPU e CPU é bem mais lento. O PromptQuorum não mediu a velocidade desses modelos.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Melhores modelos abertos para Ollama](/pt/local-llms/top-open-source-models-ollama)',
          '[Melhores modelos Ollama só com CPU](/pt/prompt-bites/best-ollama-models-cpu-only)',
          '[Melhor VPN para baixar modelos de IA](/pt/prompt-bites/best-vpn-downloading-ai-models) -- VPN para baixar modelos',
          '[Modelos Ollama com contexto de 128K](/pt/prompt-bites/ollama-128k-context-models) -- modelos de contexto longo',
          '[Versão mais recente do Ollama: o que há de novo?](/pt/prompt-bites/ollama-latest-version) -- novidades do Ollama',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/pt/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- comparação de modelos',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: 'أفضل نماذج ⁨Ollama⁩ الآن؟',
    seoTitle: 'أفضل نماذج ⁨Ollama⁩ الآن ⁨2026⁩ | ⁨PromptQuorum⁩',
    metaDescription: '‏qwen3.5:9b (6.6 GB) أفضل نموذج ⁨Ollama⁩ عام. qwen2.5-coder:7b (4.7 GB) للبرمجة. llama3.2:3b (2.0 GB) للأجهزة المحدودة. أحجام التنزيل من مكتبة Ollama.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-ar.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    quickAnswerTop: {
      ar: {
        question: 'أفضل نماذج Ollama الآن؟',
        answer: 'للاستخدام العام نرشّح qwen3.5:9b بحجم تنزيل 6.6 غيغابايت. وللبرمجة يبلغ تنزيل qwen2.5-coder:7b نحو 4.7 غيغابايت، وهو أصغر بكثير من qwen3-coder البالغ 19 غيغابايت. وللإعدادات المحدودة يبلغ llama3.2:3b نحو 2.0 غيغابايت.',
        bullets: [
          'الأفضل عمومًا: qwen3.5:9b — 6.6 غيغابايت',
          'الأفضل للبرمجة: qwen2.5-coder:7b — 4.7 غيغابايت',
          'الأفضل المدمج: llama3.2:3b — 2.0 غيغابايت',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'الأفضل للاستخدام العام: qwen3.5:9b — تنزيل 6.6 غيغابايت، وهو أحدث جيل من Qwen يتوفر بحجم 9B في Ollama',
          'الأفضل للبرمجة: qwen2.5-coder:7b — 4.7 غيغابايت، وهو خيار القيمة لأن qwen3-coder يبدأ من 19 غيغابايت',
          'الأفضل المدمج: llama3.2:3b — 2.0 غيغابايت، أو deepseek-r1:1.5b بحجم 1.1 غيغابايت إن أردت تتبّع خطوات الاستدلال',
          'انتبه إلى الرقم الذي تقارنه: هذه أحجام تنزيل من مكتبة Ollama، وليست متطلبات ذاكرة رسومية. اترك هامشًا فوق حجم التنزيل لنافذة السياق',
          'قد يكون النموذج الراسخ خيارًا أكثر أمانًا من إصدار جديد تمامًا لا يحظى بدعم مجتمعي كافٍ',
        ],
      },
      body1: {
        title: 'ترشيحنا لكل مستوى',
        snippetBlocks: [
          { type: 'one-sentence', text: 'ترشيحاتنا في Ollama: qwen3.5:9b (6.6 GB) للاستخدام العام، وqwen2.5-coder:7b (4.7 GB) للبرمجة، وllama3.2:3b (2.0 GB) للأجهزة المحدودة.' },
          { type: 'plain-terms', text: 'Ollama أداة تشغّل نماذج اللغة على حاسوبك. أرقام الغيغابايت هنا هي حجم الملف الذي تنزّله، لا مقدار ذاكرة الرسوميات التي يحتاجها النموذج.' },
        ],
        content: [
          '<strong>للاستخدام العام نرشّح qwen3.5:9b بحجم تنزيل 6.6 غيغابايت. الأحجام أدناه هي أحجام التنزيل الافتراضية في [مكتبة Ollama](https://ollama.com/library).</strong>',
          '"الأفضل" عمليًا يعني أعلى توازن بين جودة الإخراج وسرعة الاستدلال وكفاءة الذاكرة — لا مجرد أعلى نقاط معيار. نموذج 9B يتسع فعلًا أنفع من نموذج 30B يفيض إلى القرص.',
          'لا يشترط أن تكون نماذج البرمجة كبيرة. <code>qwen2.5-coder:7b</code> مصمم للبرمجة وحجم تنزيله 4.7 غيغابايت. أما <code>qwen3-coder</code> الأحدث فيبدأ من 19 غيغابايت ويحتاج إلى فئة عتاد أعلى، فليس بديلًا مباشرًا.',
        ],
        columns: ['المستوى', 'النموذج', 'حجم التنزيل', 'سبب الترشيح'],
        rows: [
          { 'المستوى': 'مدمج', 'النموذج': 'llama3.2:3b', 'حجم التنزيل': '2.0 غيغابايت', 'سبب الترشيح': 'تنزيل 2.0 غيغابايت؛ 89.6 مليون تنزيل' },
          { 'المستوى': 'عام', 'النموذج': 'qwen3.5:9b', 'حجم التنزيل': '6.6 غيغابايت', 'سبب الترشيح': 'أحدث جيل Qwen بحجم 9B في Ollama' },
          { 'المستوى': 'برمجة', 'النموذج': 'qwen2.5-coder:7b', 'حجم التنزيل': '4.7 غيغابايت', 'سبب الترشيح': 'نموذج برمجة بنحو ربع حجم qwen3-coder' },
          { 'المستوى': 'استدلال', 'النموذج': 'deepseek-r1:8b', 'حجم التنزيل': '5.2 غيغابايت', 'سبب الترشيح': 'ثاني أكثر نماذج اللغة تنزيلًا على Ollama: 95.9 مليون' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-ar.webp',
        imageCaption: 'أفضل نماذج Ollama حسب المستوى -- الرائد الحالي لكل مستوى',
      },
            memory: {
        title: 'ما نماذج Ollama التي تتسع لها ذاكرة الرسوميات لديك؟',
        content: [
          'اختر أولًا حسب الذاكرة. يرتّب الجدول حسب حجم التنزيل مع ترك هامش للسياق، وهو نقطة بداية فقط؛ ولم يختبر PromptQuorum هذه التوزيعات.',
        ],
        columns: ['ذاكرة الرسوميات', 'عام', 'برمجة'],
        rows: [
          { 'ذاكرة الرسوميات': '8 GB', 'عام': 'qwen3.5:9b (6.6 GB)', 'برمجة': 'qwen2.5-coder:7b (4.7 GB)' },
          { 'ذاكرة الرسوميات': '12 GB', 'عام': 'gemma4:12b (8.0 GB)', 'برمجة': 'qwen2.5-coder:14b (9.0 GB)' },
          { 'ذاكرة الرسوميات': '16 GB', 'عام': 'gpt-oss:20b (14 GB)', 'برمجة': 'qwen2.5-coder:14b (9.0 GB)' },
          { 'ذاكرة الرسوميات': '24 GB', 'عام': 'qwen3.8:27b (18 GB)', 'برمجة': 'qwen3-coder:30b (19 GB)' },
        ],
      },
      newer: {
        title: 'ماذا عن Qwen 3.6 و3.8 وQwen4؟',
        content: [
          'الثلاثة أحدث من qwen3.5، لكن لا يتوفر أي منها بحجم 9B في [مكتبة Ollama](https://ollama.com/library)، فلا تحل محل الترشيح العام على البطاقات الصغيرة. أصدرت Qwen نموذج Qwen4-35B-A3B في 4 ديسمبر 2026 ([مستودع Qwen4](https://github.com/QwenLM/Qwen4))، ولم يختبره PromptQuorum.',
        ],
        columns: ['وسم النموذج', 'التنزيل', 'المطلوب'],
        rows: [
          { 'وسم النموذج': 'qwen3.6:27b', 'التنزيل': '18–19 GB', 'المطلوب': 'بطاقة 24 GB أو أكبر' },
          { 'وسم النموذج': 'qwen3.8:27b', 'التنزيل': '18 GB', 'المطلوب': 'بطاقة 24 GB أو أكبر' },
          { 'وسم النموذج': 'qwen3.6:35b', 'التنزيل': '23 GB', 'المطلوب': 'أكثر من 24 GB لهامش مريح' },
          { 'وسم النموذج': 'qwen4:35b-a3b', 'التنزيل': '36–37 GB', 'المطلوب': 'نحو 48 GB من ذاكرة الرسوميات أو الموحدة' },
        ],
      },
      body2: {
        title: 'عندما لا يكون الأحدث هو الأفضل',
        content: [
          'لا يصبح النموذج الجديد تلقائيًا الخيار المناسب في Ollama. <strong>فقد تستغرق نسخ التكميم والضبط المجتمعي وإصلاحات بيئة التشغيل أسابيع حتى تستقر.</strong>',
          'تُظهر أعداد التنزيل ما استخدمه الناس. <code>llama3.1</code> هو أكثر نماذج اللغة تنزيلًا في المكتبة بـ 121.8 مليون، يليه <code>deepseek-r1</code> بـ 95.9 مليون ثم <code>llama3.2</code> بـ 89.6 مليون. تتراكم التنزيلات مع الوقت، فهي تدل على استخدام طويل لا على الجودة.',
          'إن أردت نماذج أحدث فيستحق <code>gemma4:12b</code> (8.0 غيغابايت) و<code>gpt-oss:20b</code> (14 غيغابايت، سياق 128K) التجربة. اختبر الإصدار الجديد على مهامك قبل الاعتماد عليه. للمزيد راجع <a href="/ar/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">أفضل النماذج مفتوحة المصدر لـ Ollama</a>.',
        ],
        callouts: [{ type: 'info', text: 'تتغير وسوم النماذج كثيرًا. شغّل <code>ollama pull</code> وتحقّق من الحجم المُعلن قبل التخطيط بناءً على أي رقم هنا.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-ar.webp',
        imageCaption: 'لماذا الأحدث ليس دائمًا الأفضل -- ما يحتاجه النموذج لينضج',
      },
      fit: {
        title: 'كيف تتأكد من أن النموذج يتسع؟',
        items: [
          'ينزّل <code>ollama pull qwen3.5:9b</code> النموذج ويشغّله <code>ollama run qwen3.5:9b</code>',
          'يعرض <code>ollama list</code> النماذج المحفوظة على القرص وأحجامها',
          'يعرض <code>ollama ps</code> النماذج المحمّلة: يجب أن يظهر 100% GPU في عمود PROCESSOR للحصول على السرعة الكاملة',
          '[يحدد Ollama طول السياق الافتراضي حسب VRAM](https://docs.ollama.com/context-length): 4k رمز لأقل من 24 GiB، و32k من 24 إلى 48 GiB، و256k من 48 GiB فأكثر',
          'السياق الأطول يستهلك ذاكرة أكبر. ارفعه من إعدادات التطبيق أو عبر <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول نماذج Ollama',
        faqs: [
          {
            q: 'هل يجب دائماً استخدام أحدث نموذج Ollama؟',
            a: 'ليس تلقائيًا. قد يحتاج الإصدار الجديد أسابيع حتى تنضج تكميماته وضبطه الدقيق وإصلاحاته. ستجد الترشيحات الحالية في الجداول أعلاه. وللأجهزة التي تعمل بالمعالج فقط راجع <a href="/ar/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">أفضل نماذج Ollama للمعالج فقط</a>.',
          },
          {
            q: 'ما أفضل نموذج Ollama للبرمجة الآن؟',
            a: '‏qwen2.5-coder:7b بحجم تنزيل 4.7 غيغابايت. صُمم للبرمجة ويترك هامشًا على بطاقة 8 غيغابايت. أما qwen3-coder، رغم رقم إصداره الأعلى، فيبدأ من 19 غيغابايت ويحتاج إلى عتاد أكبر.',
          },
          {
            q: 'كم أحتاج فعليًا من الذاكرة الرسومية؟',
            a: 'الأحجام المذكورة هنا أحجام تنزيل لا متطلبات ذاكرة رسومية. وكقاعدة عملية، اترك بضعة غيغابايت فوق حجم التنزيل لنافذة السياق والحمل الإضافي. نموذج بحجم 6.6 غيغابايت مثل qwen3.5:9b مريح على بطاقة 12 غيغابايت، وقابل للعمل على 8 غيغابايت مع سياق متواضع.',
          },
          {
            q: 'هل نماذج Qwen أفضل من نماذج Llama في 2026؟',
            a: 'يعتمد على المهمة. ففي البرمجة تملك عائلة Qwen نماذج متخصصة أحدث (qwen2.5-coder وqwen3-coder)، بينما نموذج البرمجة من عائلة Llama في المكتبة، codellama، أقدم بكثير. وفي الاستخدام العام لا يزال llama3.1 وllama3.2 من أكثر النماذج تنزيلًا على Ollama، لكن أعداد التنزيل تدل على الاستخدام لا على الجودة.',
          },
          {
            q: 'ما أسرع نموذج في Ollama؟',
            a: 'غالبًا أصغر نموذج يعمل بالكامل على معالج الرسوميات، مثل llama3.2:3b (2.0 GB). تحقّق عبر <code>ollama ps</code>: النموذج الموزّع بين GPU وCPU أبطأ بكثير. لم يقِس PromptQuorum سرعة هذه النماذج.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[أفضل النماذج المفتوحة لـ Ollama](/ar/local-llms/top-open-source-models-ollama)',
          '[أفضل نماذج Ollama للمعالج فقط](/ar/prompt-bites/best-ollama-models-cpu-only)',
          '[أفضل VPN لتنزيل نماذج الذكاء الاصطناعي](/ar/prompt-bites/best-vpn-downloading-ai-models) -- VPN لتنزيل النماذج',
          '[نماذج Ollama ذات السياق 128K](/ar/prompt-bites/ollama-128k-context-models) -- نماذج السياق الطويل',
          '[أحدث إصدار Ollama: ما الجديد؟](/ar/prompt-bites/ollama-latest-version) -- تحديثات Ollama',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/ar/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- مقارنة النماذج',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Ollama',
    title: '지금 최고의 Ollama 모델은?',
    seoTitle: '최고의 Ollama 모델 2026 | Prompt Bites | PromptQuorum',
    metaDescription: '최고의 범용 Ollama 모델: qwen3.5:9b (6.6 GB). 코딩 최강: qwen2.5-coder:7b (4.7 GB). 경량 최강: llama3.2:3b (2.0 GB). 용량은 Ollama 라이브러리 기준입니다.',
    heroImage: '/images/best-ollama-models-right-now-tier-leaders-hero-ko.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    is_living_page: true,
    targetKeywords: [
      'Ollama 최고 모델',
      '2026년 최고 Ollama 모델',
      'Ollama 추천 모델',
      'Ollama 로컬 LLM 모델 비교',
      'qwen3.5 Ollama',
      'qwen2.5-coder Ollama',
    ],
    readTime: '3분 분량',
    quickAnswerTop: {
      ko: {
        question: '지금 최고의 Ollama 모델은?',
        answer: '범용으로는 다운로드 6.6 GB의 qwen3.5:9b를 추천합니다. 코딩용 qwen2.5-coder:7b는 4.7 GB로, 19 GB인 qwen3-coder보다 훨씬 작습니다. 경량 구성에는 2.0 GB의 llama3.2:3b가 적합합니다.',
        bullets: [
          '범용 최강: qwen3.5:9b — 6.6 GB',
          '코딩 최강: qwen2.5-coder:7b — 4.7 GB',
          '경량 최강: llama3.2:3b — 2.0 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '범용 최강: qwen3.5:9b — 다운로드 6.6 GB, Ollama에서 9B 크기가 있는 가장 최신 Qwen 세대입니다',
          '코딩 최강: qwen2.5-coder:7b — 4.7 GB. qwen3-coder가 19 GB부터 시작하므로 가성비 선택',
          '경량 최강: llama3.2:3b — 2.0 GB, 추론 과정을 보고 싶다면 deepseek-r1:1.5b(1.1 GB)',
          '어떤 숫자를 비교하는지 유의하세요. 이것은 Ollama 라이브러리의 다운로드 용량이지 VRAM 요구치가 아닙니다. 컨텍스트 창을 위해 다운로드 용량보다 여유를 두세요',
          '커뮤니티 지원이 적은 갓 출시된 모델보다 자리 잡은 모델이 더 안전한 선택일 수 있습니다',
        ],
      },
      body1: {
        title: '단계별 추천 모델',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ollama 추천은 범용에 qwen3.5:9b(6.6 GB), 코드에 qwen2.5-coder:7b(4.7 GB), 경량 구성에 llama3.2:3b(2.0 GB)입니다.' },
          { type: 'plain-terms', text: 'Ollama는 내 컴퓨터에서 언어 모델을 실행하는 도구입니다. 여기 적힌 GB는 내려받는 파일 크기이며, 필요한 그래픽 메모리 용량이 아닙니다.' },
        ],
        content: [
          '<strong>범용으로는 다운로드 6.6 GB의 qwen3.5:9b를 추천합니다. 아래 용량은 [Ollama 라이브러리](https://ollama.com/library)의 기본 다운로드 용량입니다.</strong>',
          '실제 "최강"이란 출력 품질, 추론 속도, 메모리 효율의 최적 균형을 의미합니다 — 단순히 벤치마크 점수가 높은 것이 아닙니다. 실제로 올라가는 9B 모델이 디스크로 넘치는 30B 모델보다 유용합니다.',
          '코딩 모델이 꼭 클 필요는 없습니다. <code>qwen2.5-coder:7b</code>는 코드용 모델로 다운로드 4.7 GB입니다. 최신 <code>qwen3-coder</code>는 19 GB부터 시작하므로 다른 등급의 하드웨어가 필요하며, 바로 바꿔 쓸 수 있는 업그레이드가 아닙니다.',
        ],
        columns: ['단계', '모델', '다운로드', '추천 이유'],
        rows: [
          { '단계': '경량', '모델': 'llama3.2:3b', '다운로드': '2.0 GB', '추천 이유': '다운로드 2.0 GB; 8,960만 다운로드' },
          { '단계': '범용', '모델': 'qwen3.5:9b', '다운로드': '6.6 GB', '추천 이유': 'Ollama에서 9B 크기가 있는 최신 Qwen 세대' },
          { '단계': '코딩', '모델': 'qwen2.5-coder:7b', '다운로드': '4.7 GB', '추천 이유': 'qwen3-coder의 약 4분의 1 크기인 코딩 모델' },
          { '단계': '추론', '모델': 'deepseek-r1:8b', '다운로드': '5.2 GB', '추천 이유': 'Ollama 언어 모델 중 다운로드 2위(9,590만)' },
        ],
        image: '/images/best-ollama-models-right-now-tier-leaders-hero-ko.webp',
        imageCaption: '등급별 최고의 Ollama 모델 -- 등급별 현재 선두 모델',
      },
            memory: {
        title: '내 GPU 메모리에 맞는 Ollama 모델은 무엇입니까?',
        content: [
          '먼저 메모리 기준으로 고르십시오. 표는 다운로드 용량을 기준으로 컨텍스트 여유를 둔 출발점이며, PromptQuorum은 이 조합을 시험하지 않았습니다.',
        ],
        columns: ['GPU 메모리', '범용', '코딩'],
        rows: [
          { 'GPU 메모리': '8 GB', '범용': 'qwen3.5:9b (6.6 GB)', '코딩': 'qwen2.5-coder:7b (4.7 GB)' },
          { 'GPU 메모리': '12 GB', '범용': 'gemma4:12b (8.0 GB)', '코딩': 'qwen2.5-coder:14b (9.0 GB)' },
          { 'GPU 메모리': '16 GB', '범용': 'gpt-oss:20b (14 GB)', '코딩': 'qwen2.5-coder:14b (9.0 GB)' },
          { 'GPU 메모리': '24 GB', '범용': 'qwen3.8:27b (18 GB)', '코딩': 'qwen3-coder:30b (19 GB)' },
        ],
      },
      newer: {
        title: 'Qwen 3.6, 3.8, Qwen4는 어떻습니까?',
        content: [
          '세 모델 모두 qwen3.5보다 최신이지만 [Ollama 라이브러리](https://ollama.com/library)에 9B 크기가 없어, 작은 GPU에서는 범용 추천을 대신하지 않습니다. Qwen은 2026년 12월 4일 Qwen4-35B-A3B를 공개했습니다([Qwen4 저장소](https://github.com/QwenLM/Qwen4)). PromptQuorum은 이 모델을 시험하지 않았습니다.',
        ],
        columns: ['모델 태그', '다운로드', '필요 사양'],
        rows: [
          { '모델 태그': 'qwen3.6:27b', '다운로드': '18–19 GB', '필요 사양': '24 GB 이상 그래픽카드' },
          { '모델 태그': 'qwen3.8:27b', '다운로드': '18 GB', '필요 사양': '24 GB 이상 그래픽카드' },
          { '모델 태그': 'qwen3.6:35b', '다운로드': '23 GB', '필요 사양': '여유를 두려면 24 GB 초과' },
          { '모델 태그': 'qwen4:35b-a3b', '다운로드': '36–37 GB', '필요 사양': '약 48 GB GPU 또는 통합 메모리' },
        ],
      },
      body2: {
        title: '최신 모델이 항상 최고는 아닙니다',
        content: [
          '새 모델이 출시되었다고 자동으로 알맞은 Ollama 선택이 되는 것은 아닙니다. <strong>양자화 버전, 커뮤니티 파인튜닝, 실행 환경 수정이 안정되기까지 몇 주가 걸릴 수 있습니다.</strong>',
          '다운로드 수는 사람들이 실제로 써 온 모델을 보여 줍니다. <code>llama3.1</code>이 1억 2,180만으로 언어 모델 중 가장 많고, <code>deepseek-r1</code>이 9,590만, <code>llama3.2</code>가 8,960만입니다. 다운로드는 시간이 지나며 쌓이므로 오랜 사용을 보여 줄 뿐 품질 지표는 아닙니다.',
          '최신 모델을 원한다면 <code>gemma4:12b</code>(8.0 GB)와 <code>gpt-oss:20b</code>(14 GB, 128K 컨텍스트)를 살펴볼 만합니다. 의존하기 전에 자신의 작업으로 시험해 보십시오. 자세한 내용은 <a href="/ko/local-llms/top-open-source-models-ollama" class="text-primary hover:underline">Ollama용 최고 오픈소스 모델</a>을 참조하십시오.',
        ],
        callouts: [{ type: 'info', text: '모델 태그는 자주 바뀝니다. 여기 숫자로 계획하기 전에 <code>ollama pull</code>을 실행해 표시되는 용량을 확인하십시오.' }],
        image: '/images/best-ollama-models-right-now-maturity-factors-hero-ko.webp',
        imageCaption: '최신 모델이 항상 더 나은 것은 아닌 이유 -- 모델이 성숙하기 위해 필요한 것',
      },
      fit: {
        title: '모델이 메모리에 맞는지 어떻게 확인합니까?',
        items: [
          '<code>ollama pull qwen3.5:9b</code>로 모델을 내려받고 <code>ollama run qwen3.5:9b</code>로 실행합니다',
          '<code>ollama list</code>는 디스크에 있는 모델 목록과 용량을 보여 줍니다',
          '<code>ollama ps</code>는 로드된 모델을 보여 줍니다. PROCESSOR 열이 100% GPU여야 최대 속도가 납니다',
          '[Ollama의 기본 컨텍스트는 VRAM에 따라 정해집니다](https://docs.ollama.com/context-length). 24 GiB 미만은 4k 토큰, 24~48 GiB는 32k, 48 GiB 이상은 256k입니다',
          '컨텍스트가 길수록 메모리를 더 씁니다. 앱 설정이나 <code>OLLAMA_CONTEXT_LENGTH=64000 ollama serve</code>로 늘릴 수 있습니다',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Ollama 모델에 대한 빠른 답변',
        faqs: [
          {
            q: '항상 최신 Ollama 모델을 사용해야 합니까?',
            a: '자동으로 그렇지는 않습니다. 새 출시 모델은 양자화, 파인튜닝, 수정이 성숙하기까지 몇 주가 걸릴 수 있습니다. 현재 추천은 위 표를 참조하십시오. CPU 전용 구성은 <a href="/ko/prompt-bites/best-ollama-models-cpu-only" class="text-primary hover:underline">CPU 전용 최고 Ollama 모델</a>을 참조하십시오.',
          },
          {
            q: '현재 코딩에 최고의 Ollama 모델은 무엇입니까?',
            a: '다운로드 4.7 GB의 qwen2.5-coder:7b입니다. 코드용으로 만들어졌고 8 GB 그래픽카드에도 여유가 있습니다. qwen3-coder는 버전 번호가 더 높지만 19 GB부터 시작하므로 더 큰 하드웨어가 필요합니다.',
          },
          {
            q: 'VRAM이 실제로 얼마나 필요합니까?',
            a: '여기 적힌 용량은 다운로드 용량이지 VRAM 요구치가 아닙니다. 경험칙으로 컨텍스트 창과 오버헤드를 위해 다운로드 용량보다 몇 GB 여유를 두십시오. qwen3.5:9b 같은 6.6 GB 모델은 12 GB 카드에서 여유롭고, 컨텍스트를 적당히 잡으면 8 GB에서도 쓸 만합니다.',
          },
          {
            q: '2026년에 Qwen 모델이 Llama 모델보다 뛰어납니까?',
            a: '작업에 따라 다릅니다. 코딩에는 Qwen 계열의 더 최신 전용 모델(qwen2.5-coder, qwen3-coder)이 있고, 라이브러리의 Llama 계열 코딩 모델인 codellama는 훨씬 오래되었습니다. 범용에서는 llama3.1과 llama3.2가 여전히 Ollama에서 많이 내려받는 모델이지만, 다운로드 수는 사용량이지 품질이 아닙니다.',
          },
          {
            q: '가장 빠른 Ollama 모델은 무엇입니까?',
            a: '보통 GPU에서 전부 실행되는 가장 작은 모델입니다(예: llama3.2:3b, 2.0 GB). <code>ollama ps</code>로 확인하십시오. GPU와 CPU에 나뉘어 실행되는 모델은 훨씬 느립니다. PromptQuorum은 이 모델들의 속도를 측정하지 않았습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽기',
        items: [
          '[Ollama용 최고 오픈소스 모델](/ko/local-llms/top-open-source-models-ollama)',
          '[CPU 전용 최고 Ollama 모델](/ko/prompt-bites/best-ollama-models-cpu-only)',
          '[Ollama 최신 버전](/ko/prompt-bites/ollama-latest-version) -- Ollama 업데이트',
          '[AI 모델 다운로드를 위한 최고의 VPN](/ko/prompt-bites/best-vpn-downloading-ai-models) -- 모델 다운로드용 VPN',
          '[Ollama 128K 컨텍스트 모델](/ko/prompt-bites/ollama-128k-context-models) -- 긴 컨텍스트 모델',
          '[Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B](/ko/prompt-bites/mistral-small-24b-vs-qwen-14b-vs-llama-8b) -- 모델 비교',
        ],
      },
    },
  },
}
