import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-en.webp',
    title: 'Does Ollama Support MLX on Apple Silicon?',
    dateModified: '2026-12-13',
    seoTitle: 'Does Ollama Support MLX on Apple Silicon? (2026)',
    metaDescription: 'Yes — Ollama added an MLX backend on Apple Silicon in 0.19; since 0.40, supported model architectures run on MLX automatically. See what is covered.',
    publishDate: '2026-05-22',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Qwen3.5-35B-A3B', 'qwen3.8', 'gemma4'],
    current_hardware_mentioned: ['Apple Silicon', 'Apple M5 family'],
    educationalLevel: 'Beginner',
    audience: 'Mac users wondering whether Ollama uses MLX for acceleration',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'convert-ollama-model-to-mlx', 'ollama-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Does Ollama support MLX on Apple Silicon?',
        answer: 'Yes. Ollama added an MLX backend for Apple Silicon in version 0.19 (30 March 2026, preview), and since version 0.40 (25 September 2026) model architectures supported by its MLX runtime run on MLX automatically. Architectures outside that support are not switched automatically; for those, or for direct Python control, use mlx-lm or LM Studio.',
        bullets: [
          'Ollama on Mac: MLX runner for supported architectures (qwen3.8, qwen3.5, qwen3.6 and gemma4 are named in the 0.40 notes)',
          'The 0.19 preview came with Ollama\'s request for over 32 GB of unified memory on the Mac',
          'Other MLX options: mlx-lm (CLI/Python) or LM Studio (GUI with an MLX engine)',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Unterstützt Ollama MLX auf Apple Silicon?',
        answer: 'Ja. Ollama hat in Version 0.19 (30. März 2026, Vorschau) ein MLX-Backend für Apple Silicon ergänzt, und seit Version 0.40 (25. September 2026) laufen Modellarchitekturen, die der MLX-Runtime unterstützt, automatisch auf MLX. Nicht unterstützte Architekturen werden nicht automatisch umgeschaltet; dafür oder für direkte Python-Kontrolle nutzen Sie mlx-lm oder LM Studio.',
        bullets: [
          'Ollama auf dem Mac: MLX-Runner für unterstützte Architekturen (qwen3.8, qwen3.5, qwen3.6 und gemma4 werden in den Notes zu 0.40 genannt)',
          'Für die Vorschau in 0.19 verlangte Ollama einen Mac mit mehr als 32 GB Unified Memory',
          'Weitere MLX-Optionen: mlx-lm (CLI/Python) oder LM Studio (GUI mit MLX-Engine)',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Ollama prend-il en charge MLX sur Apple Silicon ?',
        answer: 'Oui. Ollama a ajouté un backend MLX pour Apple Silicon dans la version 0.19 (30 mars 2026, préversion) et, depuis la version 0.40 (25 septembre 2026), les architectures prises en charge par son runtime MLX s\'exécutent automatiquement sur MLX. Les autres architectures ne sont pas basculées automatiquement ; pour elles, ou pour un contrôle Python direct, utilisez mlx-lm ou LM Studio.',
        bullets: [
          'Ollama sur Mac : runner MLX pour les architectures prises en charge (qwen3.8, qwen3.5, qwen3.6 et gemma4 sont cités dans les notes de la 0.40)',
          'Pour la préversion 0.19, Ollama demandait un Mac avec plus de 32 Go de mémoire unifiée',
          'Autres options MLX : mlx-lm (CLI/Python) ou LM Studio (GUI avec moteur MLX)',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: 'OllamaはApple SiliconでMLXをサポートしていますか？',
        answer: 'はい。Ollamaはバージョン0.19（2026年3月30日、プレビュー）でApple Silicon向けMLXバックエンドを追加し、バージョン0.40（2026年9月25日）以降はMLXランタイムが対応するアーキテクチャが自動的にMLXで動作します。対応外のアーキテクチャは自動では切り替わらないため、それらやPythonからの直接制御にはmlx-lmまたはLM Studioを使ってください。',
        bullets: [
          'Mac上のOllama：対応アーキテクチャにMLXランナー（0.40のノートにqwen3.8、qwen3.5、qwen3.6、gemma4が記載）',
          '0.19のプレビューでは、Ollamaは統合メモリ32GB超のMacを求めていた',
          'その他のMLXオプション：mlx-lm（CLI/Python）またはLM Studio（MLXエンジン搭載のGUI）',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: 'Ollama 在 Apple Silicon 上支持 MLX 吗？',
        answer: '支持。Ollama 在 0.19 版（2026年3月30日，预览版）为 Apple Silicon 新增了 MLX 后端，自 0.40 版（2026年9月25日）起，其 MLX 运行时支持的架构会自动在 MLX 上运行。不在支持范围内的架构不会自动切换；对这些架构，或需要直接用 Python 控制时，请使用 mlx-lm 或 LM Studio。',
        bullets: [
          'Mac 上的 Ollama：对受支持的架构使用 MLX 运行器（0.40 的说明中提到 qwen3.8、qwen3.5、qwen3.6 和 gemma4）',
          '对 0.19 预览版，Ollama 要求使用统一内存超过 32 GB 的 Mac',
          '其他 MLX 选项：mlx-lm（CLI/Python）或 LM Studio（带 MLX 引擎的图形界面）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19 (30 March 2026) rebuilt its Apple Silicon backend on Apple\'s MLX framework as a preview, covering Qwen3.5-35B-A3B on Macs with more than 32 GB of unified memory',
          'Since version 0.40 (25 September 2026), Ollama\'s release notes say model architectures supported by the MLX runtime run on MLX automatically on Apple Silicon',
          'In Ollama\'s own benchmark, Qwen3.5-35B-A3B decode rose from 58 to 112 tokens/s and prefill from 1,154 to 1,810 tokens/s between version 0.18 (Q4_K_M) and 0.19 (NVFP4) — different quantization formats, so not a general speed ratio',
        ],
      },
      body1: {
        title: 'How Ollama Uses MLX Today',
        content: [
          '<strong>Ollama now has two kinds of Apple Silicon support.</strong> Before version 0.19 it ran models through llama.cpp with Metal. Version 0.19 (30 March 2026) added an MLX backend as a preview, and version 0.40 (25 September 2026, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'en\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>) makes model architectures supported by the MLX runtime run on MLX automatically. Ollama\'s release notes name qwen3.8, qwen3.5, qwen3.6 and gemma4 among them; the list changes with each release.',
          'MLX is Apple\'s machine-learning framework for Apple Silicon and uses the unified memory architecture directly. The <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'en\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> announcement also describes NVFP4 quantization support, cache reuse across conversations, and says the GPU Neural Accelerators in M5, M5 Pro and M5 Max chips speed up time to first token and generation.',
          '<strong>To see which engine a model uses, run <code>ollama ps</code> after loading it.</strong> Recent versions show a RUNNER column with <code>mlx</code> or <code>llamacpp</code>, and <code>ollama show MODEL</code> lists the selected and available runners.',
        ],
        columns: ['Tool', 'Backend on Mac', 'Uses MLX?', 'Latest release checked'],
        rows: [
          { 'Tool': 'Ollama', 'Backend on Mac': 'MLX (supported models) / llama.cpp', 'Uses MLX?': 'Yes, for supported models', 'Latest release checked': 'v0.40.22 (5 December 2026)' },
          { 'Tool': 'LM Studio', 'Backend on Mac': 'MLX engine or llama.cpp', 'Uses MLX?': 'Yes, for MLX-format models', 'Latest release checked': '0.4.31 (9 December 2026)' },
          { 'Tool': 'mlx-lm', 'Backend on Mac': 'MLX native', 'Uses MLX?': 'Yes', 'Latest release checked': 'v0.32.2 (16 October 2026)' },
          { 'Tool': 'llama.cpp', 'Backend on Mac': 'llama.cpp + Metal', 'Uses MLX?': 'No', 'Latest release checked': 'v1.1.1 (4 December 2026)' },
        ],
      },
      mlxError: {
        title: 'Fix: "this model requires MLX support, but the MLX runtime is not available"',
        content: [
          '<strong>This error means the tag you asked for needs Ollama\'s MLX engine, and your install could not load it.</strong> Ollama runs this check during the pull, before the model can be used. It can appear on a machine where MLX is not set up, or on a Mac where the MLX library fails to load.',
        ],
        items: [
          'On a Mac, run <code>uname -m</code>: it should print <code>arm64</code>. MLX needs an Apple M-series chip; on an Intel Mac, Ollama runs on the CPU only.',
          'On Apple Silicon, update Ollama or reinstall the official app from [ollama.com/download](https://ollama.com/download) on macOS 14 (Sonoma) or newer. If the server log says "failed to load MLX dynamic library", the install is the thing to fix.',
          'If the model also has a GGUF version, pull a GGUF tag (names with a quantization such as q4_K_M), or add the option <code>--runner llamacpp</code> to <code>ollama pull</code>. A model published only for MLX cannot be run this way.',
          'On Linux or Windows, check the model page first: Ollama\'s development docs name NVIDIA CUDA as the MLX option there, so without a supported NVIDIA GPU an MLX-only tag can fail.',
        ],
      },
      body2: {
        title: 'Which Option to Pick on a Mac',
        content: [
          '<strong>Start with <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'en\'})}catch(e){}" class="text-primary hover:underline">Ollama</a> if you want a background service with an OpenAI-compatible API.</strong> If the model\'s architecture is supported by Ollama\'s MLX runtime, it runs on MLX without extra setup; check the release notes of your installed version for the current list.',
          '<strong>Choose <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'en\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a> for a GUI that runs both MLX and GGUF models, or <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'en\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a> for Python control.</strong> In LM Studio, the model format decides the engine: MLX builds run on MLX, GGUF builds on llama.cpp. mlx-lm installs with <code>pip install mlx-lm</code> and provides its own OpenAI-compatible server. See <a href="/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> for the full comparison.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Ollama and MLX on Apple Silicon',
        faqs: [
          {
            q: 'Does Ollama use MLX by default on Mac?',
            a: 'For supported architectures, yes: Ollama\'s version 0.40 release notes say model architectures supported by the MLX runtime run on MLX automatically on Apple Silicon. The 0.19 preview accelerated one model, and Ollama asked for over 32 GB of unified memory on the Mac. Check the release notes of your installed version.',
          },
          {
            q: 'Which models run on MLX in Ollama?',
            a: 'The version 0.40 release notes name qwen3.8, qwen3.5, qwen3.6 and gemma4 among the models that run on the MLX runtime. The list grows with releases, so check the notes for your version.',
          },
          {
            q: 'Is Ollama still slower than mlx-lm on Apple Silicon?',
            a: 'The gap is likely smaller now that Ollama uses MLX for supported models, but PromptQuorum has not benchmarked them head to head. Speed depends on chip, model, quantization and context length, so measure your own model.',
          },
          {
            q: 'Does LM Studio come with MLX installed?',
            a: 'Yes — LM Studio supports MLX models on Apple Silicon Macs. You do not need to install Python or mlx-lm separately. Download LM Studio from lmstudio.ai, and pick a model in MLX format.',
          },
          {
            q: 'Can I use Ollama and mlx-lm at the same time on Mac?',
            a: 'Yes. Ollama runs as a background service on port 11434; mlx-lm\'s server runs on a port you specify (default 8080). They do not conflict. See <a href="/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> for the full comparison.',
          },
          {
            q: 'How can I check whether Ollama is using MLX?',
            a: 'With a model in memory, ollama ps prints a RUNNER column that reads mlx or llamacpp. ollama show with the model name lists the selected runner and the available ones. If it shows llamacpp, you are not using the MLX engine for that model.',
          },
          {
            q: 'Does Ollama use MLX on Intel Macs, Linux or Windows?',
            a: 'Not on Intel Macs: MLX needs Apple Silicon. On Linux and Windows, the MLX engine in Ollama\'s development docs is for NVIDIA CUDA, so a tag that exists only as MLX can fail with the runtime error on machines without it.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[MLX vs Ollama vs llama.cpp: quick comparison](/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Convert an Ollama model to MLX](/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
          '[Apple Silicon local LLM guide](/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama latest version: what\'s new?](/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Ollama: MLX preview announcement](https://ollama.com/blog/mlx) — version 0.19, benchmark figures, M5 support',
          '[Ollama release notes](https://github.com/ollama/ollama/releases) — MLX default in 0.40.0 and later changes',
          '[Ollama development docs](https://github.com/ollama/ollama/blob/main/docs/development.md) — where the MLX engine is enabled',
          '[Ollama on macOS](https://docs.ollama.com/macos) — system requirements',
          '[mlx-lm releases](https://github.com/ml-explore/mlx-lm/releases)',
          '[LM Studio documentation](https://lmstudio.ai/docs/app) — llama.cpp and MLX models',
          '[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-de.webp',
    title: 'Unterstützt Ollama MLX auf Apple Silicon?',
    seoTitle: 'Unterstützt Ollama MLX auf Apple Silicon? (2026)',
    metaDescription: 'Ja — Ollama hat in 0.19 ein MLX-Backend für Apple Silicon ergänzt; seit 0.40 laufen unterstützte Modellarchitekturen automatisch auf MLX. Was abgedeckt ist.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    quickAnswerTop: {
      de: {
        question: 'Unterstützt Ollama MLX auf Apple Silicon?',
        answer: 'Ja. Ollama hat in Version 0.19 (30. März 2026, Vorschau) ein MLX-Backend für Apple Silicon ergänzt, und seit Version 0.40 (25. September 2026) laufen Modellarchitekturen, die der MLX-Runtime unterstützt, automatisch auf MLX. Nicht unterstützte Architekturen werden nicht automatisch umgeschaltet; dafür oder für direkte Python-Kontrolle nutzen Sie mlx-lm oder LM Studio.',
        bullets: [
          'Ollama auf dem Mac: MLX-Runner für unterstützte Architekturen (qwen3.8, qwen3.5, qwen3.6 und gemma4 werden in den Notes zu 0.40 genannt)',
          'Für die Vorschau in 0.19 verlangte Ollama einen Mac mit mehr als 32 GB Unified Memory',
          'Weitere MLX-Optionen: mlx-lm (CLI/Python) oder LM Studio (GUI mit MLX-Engine)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19 (30. März 2026) hat sein Apple-Silicon-Backend als Vorschau auf Apples MLX-Framework umgebaut, zunächst für Qwen3.5-35B-A3B auf Macs mit mehr als 32 GB Unified Memory',
          'Laut Release Notes laufen seit Version 0.40 (25. September 2026) von der MLX-Runtime unterstützte Modellarchitekturen auf Apple Silicon automatisch auf MLX',
          'Im eigenen Benchmark von Ollama stieg die Decode-Geschwindigkeit von Qwen3.5-35B-A3B von 58 auf 112 Token/s und das Prefill von 1.154 auf 1.810 Token/s zwischen Version 0.18 (Q4_K_M) und 0.19 (NVFP4) — unterschiedliche Quantisierungsformate, also kein allgemeines Geschwindigkeitsverhältnis',
        ],
      },
      body1: {
        title: 'Wie Ollama heute MLX nutzt',
        content: [
          '<strong>Ollama hat auf Apple Silicon jetzt zwei Arten der Unterstützung.</strong> Vor Version 0.19 liefen Modelle über llama.cpp mit Metal. Version 0.19 (30. März 2026) ergänzte ein MLX-Backend als Vorschau, und Version 0.40 (25. September 2026, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'de\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>) lässt von der MLX-Runtime unterstützte Modellarchitekturen automatisch auf MLX laufen. Die Release Notes nennen unter anderem qwen3.8, qwen3.5, qwen3.6 und gemma4; die Liste ändert sich mit jedem Release.',
          'MLX ist Apples Machine-Learning-Framework für Apple Silicon und nutzt die Unified-Memory-Architektur direkt. Die Ankündigung auf <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'de\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> beschreibt außerdem NVFP4-Quantisierung und Cache-Wiederverwendung über Unterhaltungen hinweg und nennt die GPU Neural Accelerators der Chips M5, M5 Pro und M5 Max als Beschleuniger für Time-to-first-Token und Generierung.',
          '<strong>Welche Engine ein Modell nutzt, zeigt <code>ollama ps</code> nach dem Laden.</strong> Neuere Versionen haben eine Spalte RUNNER mit <code>mlx</code> oder <code>llamacpp</code>, und <code>ollama show MODELL</code> listet den gewählten und die verfügbaren Runner.',
        ],
        columns: ['Tool', 'Backend auf dem Mac', 'Nutzt MLX?', 'Geprüfte Version'],
        rows: [
          { 'Tool': 'Ollama', 'Backend auf dem Mac': 'MLX (unterstützte Modelle) / llama.cpp', 'Nutzt MLX?': 'Ja, für unterstützte Modelle', 'Geprüfte Version': 'v0.40.22 (5. Dezember 2026)' },
          { 'Tool': 'LM Studio', 'Backend auf dem Mac': 'MLX-Engine oder llama.cpp', 'Nutzt MLX?': 'Ja, bei MLX-Modellen', 'Geprüfte Version': '0.4.31 (9. Dezember 2026)' },
          { 'Tool': 'mlx-lm', 'Backend auf dem Mac': 'MLX nativ', 'Nutzt MLX?': 'Ja', 'Geprüfte Version': 'v0.32.2 (16. Oktober 2026)' },
          { 'Tool': 'llama.cpp', 'Backend auf dem Mac': 'llama.cpp + Metal', 'Nutzt MLX?': 'Nein', 'Geprüfte Version': 'v1.1.1 (4. Dezember 2026)' },
        ],
      },
      mlxError: {
        title: 'Fehler beheben: „this model requires MLX support, but the MLX runtime is not available“',
        content: [
          '<strong>Der Fehler bedeutet: Der angeforderte Tag braucht Ollamas MLX-Engine, und Ihre Installation konnte sie nicht laden.</strong> Ollama prüft das schon beim Pull, bevor das Modell nutzbar ist. Er kann auf Rechnern ohne eingerichtetes MLX auftreten oder auf einem Mac, auf dem die MLX-Bibliothek nicht geladen wird.',
        ],
        items: [
          'Führen Sie auf dem Mac <code>uname -m</code> aus: Die Ausgabe sollte <code>arm64</code> sein. MLX braucht einen Apple-Chip der M-Serie; auf Intel-Macs läuft Ollama nur auf der CPU.',
          'Auf Apple Silicon aktualisieren Sie Ollama oder installieren die offizielle App von [ollama.com/download](https://ollama.com/download) neu, mit macOS 14 (Sonoma) oder neuer. Steht im Server-Log „failed to load MLX dynamic library“, liegt es an der Installation.',
          'Gibt es das Modell auch als GGUF, laden Sie einen GGUF-Tag (Namen mit Quantisierung wie q4_K_M) oder ergänzen bei <code>ollama pull</code> die Option <code>--runner llamacpp</code>. Ein nur für MLX veröffentlichtes Modell läuft so nicht.',
          'Unter Linux oder Windows prüfen Sie zuerst die Modellseite: Die Entwicklerdokumentation von Ollama nennt dort NVIDIA CUDA als MLX-Option, ohne unterstützte NVIDIA-GPU kann ein reiner MLX-Tag also scheitern.',
        ],
      },
      body2: {
        title: 'Welche Option auf dem Mac passt',
        content: [
          '<strong>Beginnen Sie mit <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'de\'})}catch(e){}" class="text-primary hover:underline">Ollama</a>, wenn Sie einen Hintergrunddienst mit OpenAI-kompatibler API wollen.</strong> Ist die Architektur des Modells von Ollamas MLX-Runtime unterstützt, läuft es ohne Zusatzaufwand auf MLX; die aktuelle Liste steht in den Release Notes Ihrer installierten Version.',
          '<strong>Wählen Sie <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'de\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a> für eine GUI, die MLX- und GGUF-Modelle ausführt, oder <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'de\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a> für Python-Kontrolle.</strong> In LM Studio entscheidet das Modellformat über die Engine: MLX-Versionen laufen auf MLX, GGUF-Versionen auf llama.cpp. mlx-lm installieren Sie mit <code>pip install mlx-lm</code>, es bringt einen eigenen OpenAI-kompatiblen Server mit. Den ganzen Vergleich finden Sie unter <a href="/de/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu Ollama und MLX auf Apple Silicon',
        faqs: [
          {
            q: 'Nutzt Ollama auf dem Mac standardmäßig MLX?',
            a: 'Für unterstützte Architekturen ja: Laut Release Notes zu Version 0.40 laufen von der MLX-Runtime unterstützte Modellarchitekturen auf Apple Silicon automatisch auf MLX. Die Vorschau in 0.19 beschleunigte ein Modell, und Ollama verlangte einen Mac mit mehr als 32 GB Unified Memory. Prüfen Sie die Release Notes Ihrer installierten Version.',
          },
          {
            q: 'Welche Modelle laufen in Ollama auf MLX?',
            a: 'Die Release Notes zu Version 0.40 nennen unter anderem qwen3.8, qwen3.5, qwen3.6 und gemma4 als Modelle, die auf der MLX-Runtime laufen. Die Liste wächst mit den Releases — prüfen Sie die Notes Ihrer Version.',
          },
          {
            q: 'Ist Ollama auf Apple Silicon noch langsamer als mlx-lm?',
            a: 'Der Abstand dürfte kleiner sein, seit Ollama für unterstützte Modelle MLX nutzt, doch PromptQuorum hat beide nicht direkt gegeneinander gemessen. Die Geschwindigkeit hängt von Chip, Modell, Quantisierung und Kontextlänge ab — testen Sie Ihr eigenes Modell.',
          },
          {
            q: 'Wird LM Studio mit MLX geliefert?',
            a: 'Ja — LM Studio unterstützt MLX-Modelle auf Macs mit Apple Silicon. Sie müssen weder Python noch mlx-lm separat installieren. Laden Sie LM Studio von lmstudio.ai herunter, und wählen Sie ein Modell im MLX-Format.',
          },
          {
            q: 'Kann ich Ollama und mlx-lm auf dem Mac gleichzeitig nutzen?',
            a: 'Ja. Ollama läuft als Hintergrunddienst auf Port 11434; der Server von mlx-lm läuft auf einem Port Ihrer Wahl (Standard 8080). Sie stören sich nicht. Den ganzen Vergleich finden Sie unter <a href="/de/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>.',
          },
          {
            q: 'Wie prüfe ich, ob Ollama MLX verwendet?',
            a: 'Laden Sie das Modell und führen Sie ollama ps aus: Die Spalte RUNNER zeigt mlx oder llamacpp. ollama show mit dem Modellnamen listet den gewählten und die verfügbaren Runner. Steht dort llamacpp, läuft dieses Modell nicht auf der MLX-Engine.',
          },
          {
            q: 'Nutzt Ollama MLX auf Intel-Macs, unter Linux oder Windows?',
            a: 'Auf Intel-Macs nicht: MLX braucht Apple Silicon. Für Linux und Windows ist die MLX-Engine laut Ollamas Entwicklerdokumentation für NVIDIA CUDA gedacht; ein nur als MLX vorhandener Tag kann auf Rechnern ohne CUDA mit dem Runtime-Fehler scheitern.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[MLX vs Ollama vs llama.cpp: Kurzvergleich](/de/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Ollama-Modell nach MLX konvertieren](/de/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/de/prompt-bites/ollama-vs-lm-studio)',
          '[Leitfaden: lokale LLMs auf Apple Silicon](/de/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama neueste Version: Was ist neu?](/de/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[Ollama: Ankündigung der MLX-Vorschau](https://ollama.com/blog/mlx) — Version 0.19, Benchmarkwerte, M5-Unterstützung',
          '[Ollama Release Notes](https://github.com/ollama/ollama/releases) — MLX als Standard ab 0.40.0 und spätere Änderungen',
          '[Ollama Entwicklerdokumentation](https://github.com/ollama/ollama/blob/main/docs/development.md) — wo die MLX-Engine aktiv ist',
          '[Ollama unter macOS](https://docs.ollama.com/macos) — Systemvoraussetzungen',
          '[mlx-lm Releases](https://github.com/ml-explore/mlx-lm/releases)',
          '[LM-Studio-Dokumentation](https://lmstudio.ai/docs/app) — llama.cpp- und MLX-Modelle',
          '[llama.cpp Releases](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-fr.webp',
    title: 'Ollama prend-il en charge MLX sur Apple Silicon ?',
    seoTitle: 'Ollama prend-il en charge MLX sur Apple Silicon ? (2026)',
    metaDescription: 'Oui — Ollama a ajouté un backend MLX sur Apple Silicon en 0.19 ; depuis 0.40, les architectures prises en charge tournent automatiquement sur MLX.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    quickAnswerTop: {
      fr: {
        question: 'Ollama prend-il en charge MLX sur Apple Silicon ?',
        answer: 'Oui. Ollama a ajouté un backend MLX pour Apple Silicon dans la version 0.19 (30 mars 2026, préversion) et, depuis la version 0.40 (25 septembre 2026), les architectures prises en charge par son runtime MLX s\'exécutent automatiquement sur MLX. Les autres architectures ne sont pas basculées automatiquement ; pour elles, ou pour un contrôle Python direct, utilisez mlx-lm ou LM Studio.',
        bullets: [
          'Ollama sur Mac : runner MLX pour les architectures prises en charge (qwen3.8, qwen3.5, qwen3.6 et gemma4 sont cités dans les notes de la 0.40)',
          'Pour la préversion 0.19, Ollama demandait un Mac avec plus de 32 Go de mémoire unifiée',
          'Autres options MLX : mlx-lm (CLI/Python) ou LM Studio (GUI avec moteur MLX)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19 (30 mars 2026) a reconstruit son backend Apple Silicon sur le framework MLX d\'Apple en préversion, pour Qwen3.5-35B-A3B sur des Mac avec plus de 32 Go de mémoire unifiée',
          'Selon les notes de version, depuis la version 0.40 (25 septembre 2026) les architectures prises en charge par le runtime MLX s\'exécutent automatiquement sur MLX sur Apple Silicon',
          'Dans le benchmark d\'Ollama, le décodage de Qwen3.5-35B-A3B est passé de 58 à 112 tokens/s et le prefill de 1 154 à 1 810 tokens/s entre la version 0.18 (Q4_K_M) et la 0.19 (NVFP4) — formats de quantification différents, donc pas un rapport de vitesse général',
        ],
      },
      body1: {
        title: 'Comment Ollama utilise MLX aujourd\'hui',
        content: [
          '<strong>Ollama propose désormais deux types de prise en charge sur Apple Silicon.</strong> Avant la version 0.19, les modèles passaient par llama.cpp avec Metal. La version 0.19 (30 mars 2026) a ajouté un backend MLX en préversion, et la version 0.40 (25 septembre 2026, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'fr\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>) exécute automatiquement sur MLX les architectures prises en charge par le runtime MLX. Les notes de version citent notamment qwen3.8, qwen3.5, qwen3.6 et gemma4 ; la liste évolue à chaque version.',
          'MLX est le framework d\'apprentissage automatique d\'Apple pour Apple Silicon et exploite directement l\'architecture de mémoire unifiée. L\'annonce <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'fr\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> décrit aussi la quantification NVFP4 et la réutilisation du cache entre conversations, et indique que les accélérateurs neuronaux GPU des puces M5, M5 Pro et M5 Max accélèrent le temps jusqu\'au premier token et la génération.',
          '<strong>Pour savoir quel moteur utilise un modèle, lancez <code>ollama ps</code> après l\'avoir chargé.</strong> Les versions récentes affichent une colonne RUNNER avec <code>mlx</code> ou <code>llamacpp</code>, et <code>ollama show MODELE</code> liste le runner choisi et ceux disponibles.',
        ],
        columns: ['Outil', 'Backend sur Mac', 'Utilise MLX ?', 'Version vérifiée'],
        rows: [
          { 'Outil': 'Ollama', 'Backend sur Mac': 'MLX (modèles pris en charge) / llama.cpp', 'Utilise MLX ?': 'Oui, modèles pris en charge', 'Version vérifiée': 'v0.40.22 (5 décembre 2026)' },
          { 'Outil': 'LM Studio', 'Backend sur Mac': 'Moteur MLX ou llama.cpp', 'Utilise MLX ?': 'Oui, modèles au format MLX', 'Version vérifiée': '0.4.31 (9 décembre 2026)' },
          { 'Outil': 'mlx-lm', 'Backend sur Mac': 'MLX natif', 'Utilise MLX ?': 'Oui', 'Version vérifiée': 'v0.32.2 (16 octobre 2026)' },
          { 'Outil': 'llama.cpp', 'Backend sur Mac': 'llama.cpp + Metal', 'Utilise MLX ?': 'Non', 'Version vérifiée': 'v1.1.1 (4 décembre 2026)' },
        ],
      },
      mlxError: {
        title: 'Corriger : « this model requires MLX support, but the MLX runtime is not available »',
        content: [
          '<strong>Cette erreur signifie que le tag demandé nécessite le moteur MLX d\'Ollama et que votre installation n\'a pas pu le charger.</strong> Ollama fait cette vérification dès le téléchargement du modèle. Elle peut apparaître sur une machine où MLX n\'est pas configuré, ou sur un Mac où la bibliothèque MLX ne se charge pas.',
        ],
        items: [
          'Sur Mac, lancez <code>uname -m</code> : la réponse doit être <code>arm64</code>. MLX exige une puce Apple de série M ; sur un Mac Intel, Ollama tourne uniquement sur le CPU.',
          'Sur Apple Silicon, mettez Ollama à jour ou réinstallez l\'application officielle depuis [ollama.com/download](https://ollama.com/download), avec macOS 14 (Sonoma) ou plus récent. Si le journal du serveur indique « failed to load MLX dynamic library », c\'est l\'installation qu\'il faut corriger.',
          'Si le modèle existe aussi en GGUF, téléchargez un tag GGUF (nom avec quantification, par exemple q4_K_M) ou ajoutez l\'option <code>--runner llamacpp</code> à <code>ollama pull</code>. Un modèle publié uniquement pour MLX ne peut pas tourner ainsi.',
          'Sous Linux ou Windows, vérifiez d\'abord la page du modèle : la documentation de développement d\'Ollama y indique NVIDIA CUDA comme option MLX ; sans GPU NVIDIA pris en charge, un tag uniquement MLX peut donc échouer.',
        ],
      },
      body2: {
        title: 'Quelle option choisir sur Mac',
        content: [
          '<strong>Commencez par <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'fr\'})}catch(e){}" class="text-primary hover:underline">Ollama</a> si vous voulez un service en arrière-plan avec une API compatible OpenAI.</strong> Si l\'architecture du modèle est prise en charge par le runtime MLX d\'Ollama, il s\'exécute sur MLX sans configuration supplémentaire ; consultez les notes de version de votre version installée pour la liste actuelle.',
          '<strong>Choisissez <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'fr\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a> pour une interface graphique qui exécute les modèles MLX et GGUF, ou <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'fr\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a> pour un contrôle Python.</strong> Dans LM Studio, le format du modèle détermine le moteur : les versions MLX tournent sur MLX, les versions GGUF sur llama.cpp. mlx-lm s\'installe avec <code>pip install mlx-lm</code> et fournit son propre serveur compatible OpenAI. Voir <a href="/fr/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> pour la comparaison complète.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Ollama et MLX sur Apple Silicon',
        faqs: [
          {
            q: 'Ollama utilise-t-il MLX par défaut sur Mac ?',
            a: 'Pour les architectures prises en charge, oui : selon les notes de la version 0.40, les architectures prises en charge par le runtime MLX s\'exécutent automatiquement sur MLX sur Apple Silicon. La préversion 0.19 accélérait un seul modèle, et Ollama demandait un Mac avec plus de 32 Go de mémoire unifiée. Consultez les notes de votre version installée.',
          },
          {
            q: 'Quels modèles tournent sur MLX dans Ollama ?',
            a: 'Les notes de la version 0.40 citent notamment qwen3.8, qwen3.5, qwen3.6 et gemma4 parmi les modèles exécutés par le runtime MLX. La liste s\'allonge avec les versions : consultez les notes de la vôtre.',
          },
          {
            q: 'Ollama est-il encore plus lent que mlx-lm sur Apple Silicon ?',
            a: 'L\'écart est probablement plus faible maintenant qu\'Ollama utilise MLX pour les modèles pris en charge, mais PromptQuorum ne les a pas comparés directement. La vitesse dépend de la puce, du modèle, de la quantification et de la longueur de contexte : testez votre propre modèle.',
          },
          {
            q: 'LM Studio est-il fourni avec MLX ?',
            a: 'Oui — LM Studio prend en charge les modèles MLX sur les Mac Apple Silicon. Inutile d\'installer Python ou mlx-lm séparément. Téléchargez LM Studio sur lmstudio.ai, et choisissez un modèle au format MLX.',
          },
          {
            q: 'Puis-je utiliser Ollama et mlx-lm en même temps sur Mac ?',
            a: 'Oui. Ollama tourne comme service en arrière-plan sur le port 11434 ; le serveur de mlx-lm utilise le port que vous indiquez (8080 par défaut). Ils n\'entrent pas en conflit. Voir <a href="/fr/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> pour la comparaison complète.',
          },
          {
            q: 'Comment vérifier qu\'Ollama utilise MLX ?',
            a: 'Chargez le modèle et lancez ollama ps : la colonne RUNNER affiche mlx ou llamacpp. ollama show suivi du nom du modèle indique le runner choisi et ceux disponibles. Si vous voyez llamacpp, ce modèle ne passe pas par le moteur MLX.',
          },
          {
            q: 'Ollama utilise-t-il MLX sur Mac Intel, Linux ou Windows ?',
            a: 'Pas sur Mac Intel : MLX exige Apple Silicon. Sous Linux et Windows, le moteur MLX décrit dans la documentation de développement d\'Ollama vise NVIDIA CUDA ; un tag disponible uniquement en MLX peut donc échouer avec cette erreur sur les machines sans CUDA.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[MLX vs Ollama vs llama.cpp : comparaison rapide](/fr/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Convertir un modèle Ollama vers MLX](/fr/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/fr/prompt-bites/ollama-vs-lm-studio)',
          '[Guide des LLM locaux sur Apple Silicon](/fr/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama dernière version : quoi de neuf ?](/fr/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Ollama : annonce de la préversion MLX](https://ollama.com/blog/mlx) — version 0.19, chiffres du benchmark, prise en charge M5',
          '[Notes de version d\'Ollama](https://github.com/ollama/ollama/releases) — MLX par défaut depuis 0.40.0 et évolutions suivantes',
          '[Documentation de développement d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/development.md) — où le moteur MLX est activé',
          '[Ollama sur macOS](https://docs.ollama.com/macos) — configuration requise',
          '[Versions de mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Documentation de LM Studio](https://lmstudio.ai/docs/app) — modèles llama.cpp et MLX',
          '[Versions de llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-ja.webp',
    title: 'OllamaはApple SiliconでMLXをサポートしていますか？',
    seoTitle: 'OllamaはApple SiliconでMLXをサポート？（2026年）',
    metaDescription: 'はい。OllamaはApple Siliconで0.19からMLXバックエンドを追加し、0.40以降は対応アーキテクチャが自動的にMLXで動作します。対応範囲を解説。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    quickAnswerTop: {
      ja: {
        question: 'OllamaはApple SiliconでMLXをサポートしていますか？',
        answer: 'はい。Ollamaはバージョン0.19（2026年3月30日、プレビュー）でApple Silicon向けMLXバックエンドを追加し、バージョン0.40（2026年9月25日）以降はMLXランタイムが対応するアーキテクチャが自動的にMLXで動作します。対応外のアーキテクチャは自動では切り替わらないため、それらやPythonからの直接制御にはmlx-lmまたはLM Studioを使ってください。',
        bullets: [
          'Mac上のOllama：対応アーキテクチャにMLXランナー（0.40のノートにqwen3.8、qwen3.5、qwen3.6、gemma4が記載）',
          '0.19のプレビューでは、Ollamaは統合メモリ32GB超のMacを求めていた',
          'その他のMLXオプション：mlx-lm（CLI/Python）またはLM Studio（MLXエンジン搭載のGUI）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19（2026年3月30日）は、Apple SiliconバックエンドをAppleのMLXフレームワークで作り直してプレビュー提供し、対象は統合メモリ32GB超のMac上のQwen3.5-35B-A3Bでした',
          'リリースノートによると、バージョン0.40（2026年9月25日）以降はMLXランタイムが対応するモデルアーキテクチャがApple Silicon上で自動的にMLXで動作します',
          'Ollama自身のベンチマークでは、Qwen3.5-35B-A3Bのデコードが58から112 tokens/s、プリフィルが1,154から1,810 tokens/sへ、バージョン0.18（Q4_K_M）から0.19（NVFP4）で向上しました。量子化形式が異なるため、一般的な速度比ではありません',
        ],
      },
      body1: {
        title: 'OllamaがMLXを使う現在の仕組み',
        content: [
          '<strong>OllamaのApple Siliconサポートは現在2種類あります。</strong>バージョン0.19より前は、モデルはllama.cppとMetalで動作していました。バージョン0.19（2026年3月30日）がMLXバックエンドをプレビューとして追加し、バージョン0.40（2026年9月25日, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ja\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>）ではMLXランタイムが対応するアーキテクチャが自動的にMLXで動作します。リリースノートにはqwen3.8、qwen3.5、qwen3.6、gemma4などが挙げられており、一覧はリリースごとに変わります。',
          'MLXはApple Silicon向けのAppleの機械学習フレームワークで、統合メモリアーキテクチャを直接利用します。<a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ja\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a>の発表では、NVFP4量子化や会話をまたぐキャッシュ再利用も説明されており、M5、M5 Pro、M5 MaxチップのGPUニューラルアクセラレータが最初のトークンまでの時間と生成を高速化するとされています。',
          '<strong>どのエンジンが使われているかは、モデルを読み込んだ後に<code>ollama ps</code>で確認できます。</strong>新しいバージョンではRUNNER列に<code>mlx</code>か<code>llamacpp</code>が表示され、<code>ollama show モデル名</code>で選択中と利用可能なランナーを一覧できます。',
        ],
        columns: ['ツール', 'Macのバックエンド', 'MLX使用', '確認した版'],
        rows: [
          { 'ツール': 'Ollama', 'Macのバックエンド': 'MLX（対応モデル）/ llama.cpp', 'MLX使用': 'はい（対応モデル）', '確認した版': 'v0.40.22（2026年12月5日）' },
          { 'ツール': 'LM Studio', 'Macのバックエンド': 'MLXエンジンまたはllama.cpp', 'MLX使用': 'はい（MLX形式のモデル）', '確認した版': '0.4.31（2026年12月9日）' },
          { 'ツール': 'mlx-lm', 'Macのバックエンド': 'MLXネイティブ', 'MLX使用': 'はい', '確認した版': 'v0.32.2（2026年10月16日）' },
          { 'ツール': 'llama.cpp', 'Macのバックエンド': 'llama.cpp + Metal', 'MLX使用': 'いいえ', '確認した版': 'v1.1.1（2026年12月4日）' },
        ],
      },
      mlxError: {
        title: 'エラー対処：「this model requires MLX support, but the MLX runtime is not available」',
        content: [
          '<strong>このエラーは、指定したタグにはOllamaのMLXエンジンが必要で、現在の環境ではそれを読み込めなかったことを意味します。</strong>Ollamaはモデルの取得時点でこの確認を行います。MLXが用意されていない環境や、MacでMLXライブラリの読み込みに失敗した場合に表示されます。',
        ],
        items: [
          'Macでは<code>uname -m</code>を実行し、<code>arm64</code>と表示されることを確認します。MLXにはApple Mシリーズのチップが必要で、Intel MacのOllamaはCPUのみで動作します。',
          'Apple Siliconでは、macOS 14（Sonoma）以降でOllamaを更新するか、[ollama.com/download](https://ollama.com/download)の公式アプリを入れ直します。サーバーログに「failed to load MLX dynamic library」とあれば、インストールの問題です。',
          'モデルにGGUF版もある場合は、GGUFタグ（q4_K_Mなど量子化名が付くもの）を取得するか、<code>ollama pull</code>に<code>--runner llamacpp</code>を付けます。MLX専用で公開されたモデルはこの方法では動きません。',
          'LinuxやWindowsでは、先にモデルのページを確認してください。Ollamaの開発ドキュメントではこれらの環境のMLXはNVIDIA CUDA向けとされているため、対応するNVIDIA GPUがないとMLX専用タグは失敗することがあります。',
        ],
      },
      body2: {
        title: 'Macでどれを選ぶか',
        content: [
          '<strong>OpenAI互換APIを持つバックグラウンドサービスが欲しいなら、まず<a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ja\'})}catch(e){}" class="text-primary hover:underline">Ollama</a>から始めましょう。</strong>モデルのアーキテクチャがOllamaのMLXランタイムの対応範囲なら、追加設定なしでMLXで動作します。最新の一覧は、インストール済みバージョンのリリースノートで確認してください。',
          '<strong>MLXとGGUFの両方を動かせるGUIなら<a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'ja\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a>、Pythonで制御したいなら<a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'ja\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a>を選びましょう。</strong>LM Studioではモデルの形式でエンジンが決まり、MLX版はMLXで、GGUF版はllama.cppで動作します。mlx-lmは<code>pip install mlx-lm</code>でインストールでき、独自のOpenAI互換サーバーを備えています。詳しい比較は<a href="/ja/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>をご覧ください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Apple SiliconでのOllamaとMLXのよくある質問',
        faqs: [
          {
            q: 'OllamaはMacでデフォルトでMLXを使いますか？',
            a: '対応アーキテクチャではそうです。バージョン0.40のリリースノートによると、MLXランタイムが対応するモデルアーキテクチャはApple Silicon上で自動的にMLXで動作します。0.19のプレビューが高速化したのは1モデルで、Ollamaは統合メモリ32GB超のMacを求めていました。インストール済みバージョンのリリースノートを確認してください。',
          },
          {
            q: 'OllamaのMLXで動くモデルは？',
            a: 'バージョン0.40のリリースノートには、MLXランタイムで動作するモデルとしてqwen3.8、qwen3.5、qwen3.6、gemma4などが挙げられています。一覧はリリースごとに増えるため、お使いのバージョンのノートを確認してください。',
          },
          {
            q: 'Apple SiliconではOllamaはまだmlx-lmより遅いですか？',
            a: '対応モデルでOllamaがMLXを使うようになったため差は小さくなっていると考えられますが、PromptQuorumは両者を直接比較測定していません。速度はチップ、モデル、量子化、コンテキスト長によって変わるため、ご自身のモデルで測定してください。',
          },
          {
            q: 'LM StudioにはMLXが付属していますか？',
            a: 'はい。LM StudioはApple Silicon搭載MacでMLXモデルに対応しています。Pythonやmlx-lmを別途インストールする必要はありません。lmstudio.aiからLM Studioをダウンロードし、MLX形式のモデルを選んでください。',
          },
          {
            q: 'MacでOllamaとmlx-lmを同時に使えますか？',
            a: 'はい。Ollamaはポート11434のバックグラウンドサービスとして動作し、mlx-lmのサーバーは指定したポート（デフォルト8080）で動作します。両者は競合しません。詳しい比較は<a href="/ja/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>をご覧ください。',
          },
          {
            q: 'OllamaがMLXを使っているか確認するには？',
            a: 'モデルを読み込んでollama psを実行すると、RUNNER列にmlxまたはllamacppが表示されます。ollama showにモデル名を付けると、選択中と利用可能なランナーが分かります。llamacppと表示される場合、そのモデルはMLXエンジンを使っていません。',
          },
          {
            q: 'Intel Mac、Linux、WindowsでもOllamaはMLXを使いますか？',
            a: 'Intel Macでは使いません。MLXにはApple Siliconが必要です。LinuxとWindowsでは、Ollamaの開発ドキュメントに記載されたMLXエンジンはNVIDIA CUDA向けです。そのためCUDAのない環境では、MLX専用のタグはランタイムのエラーで失敗することがあります。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[MLX vs Ollama vs llama.cpp：簡単比較](/ja/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[OllamaのモデルをMLXに変換する](/ja/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/ja/prompt-bites/ollama-vs-lm-studio)',
          '[Apple SiliconのローカルLLMガイド](/ja/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama最新バージョン：新機能は？](/ja/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[Ollama：MLXプレビューの発表](https://ollama.com/blog/mlx) — バージョン0.19、ベンチマーク値、M5対応',
          '[Ollamaのリリースノート](https://github.com/ollama/ollama/releases) — 0.40.0からのMLX標準化とその後の変更',
          '[Ollamaの開発ドキュメント](https://github.com/ollama/ollama/blob/main/docs/development.md) — MLXエンジンが有効になる環境',
          '[macOS版Ollama](https://docs.ollama.com/macos) — システム要件',
          '[mlx-lmのリリース](https://github.com/ml-explore/mlx-lm/releases)',
          '[LM Studioのドキュメント](https://lmstudio.ai/docs/app) — llama.cppとMLXのモデル',
          '[llama.cppのリリース](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-zh.webp',
    title: 'Ollama 在 Apple Silicon 上支持 MLX 吗？',
    seoTitle: 'Ollama 在 Apple Silicon 上支持 MLX 吗？（2026）',
    metaDescription: '支持——Ollama 在 0.19 版为 Apple Silicon 新增 MLX 后端；自 0.40 版起，受支持的模型架构会自动在 MLX 上运行。了解覆盖范围。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    quickAnswerTop: {
      zh: {
        question: 'Ollama 在 Apple Silicon 上支持 MLX 吗？',
        answer: '支持。Ollama 在 0.19 版（2026年3月30日，预览版）为 Apple Silicon 新增了 MLX 后端，自 0.40 版（2026年9月25日）起，其 MLX 运行时支持的架构会自动在 MLX 上运行。不在支持范围内的架构不会自动切换；对这些架构，或需要直接用 Python 控制时，请使用 mlx-lm 或 LM Studio。',
        bullets: [
          'Mac 上的 Ollama：对受支持的架构使用 MLX 运行器（0.40 的说明中提到 qwen3.8、qwen3.5、qwen3.6 和 gemma4）',
          '对 0.19 预览版，Ollama 要求使用统一内存超过 32 GB 的 Mac',
          '其他 MLX 选项：mlx-lm（CLI/Python）或 LM Studio（带 MLX 引擎的图形界面）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19（2026年3月30日）以预览形式将其 Apple Silicon 后端重建在 Apple 的 MLX 框架之上，覆盖统一内存超过 32 GB 的 Mac 上的 Qwen3.5-35B-A3B',
          '根据发行说明，自 0.40 版（2026年9月25日）起，MLX 运行时支持的模型架构会在 Apple Silicon 上自动使用 MLX 运行',
          'Ollama 自己的基准测试显示，Qwen3.5-35B-A3B 的解码速度由 58 提升到 112 tokens/s，预填充由 1,154 提升到 1,810 tokens/s（0.18 版 Q4_K_M 对比 0.19 版 NVFP4）——量化格式不同，因此不是通用的速度比值',
        ],
      },
      body1: {
        title: 'Ollama 目前如何使用 MLX',
        content: [
          '<strong>Ollama 现在在 Apple Silicon 上有两类支持。</strong>0.19 版之前，模型通过 llama.cpp 和 Metal 运行。0.19 版（2026年3月30日）以预览形式新增 MLX 后端，0.40 版（2026年9月25日, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'zh\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>）则让 MLX 运行时支持的模型架构自动在 MLX 上运行。发行说明中提到了 qwen3.8、qwen3.5、qwen3.6 和 gemma4 等；该列表随版本变化。',
          'MLX 是 Apple 面向 Apple Silicon 的机器学习框架，直接利用统一内存架构。<a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'zh\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> 的公告还介绍了 NVFP4 量化和跨对话的缓存复用，并指出 M5、M5 Pro 和 M5 Max 芯片中的 GPU 神经加速器可加快首个 token 的时间和生成速度。',
          '<strong>要查看模型使用哪个引擎，请在加载后运行 <code>ollama ps</code>。</strong>较新版本会显示 RUNNER 列（<code>mlx</code> 或 <code>llamacpp</code>），<code>ollama show 模型名</code> 会列出当前选用和可用的运行器。',
        ],
        columns: ['工具', 'Mac 后端', '使用 MLX？', '已核对版本'],
        rows: [
          { '工具': 'Ollama', 'Mac 后端': 'MLX（受支持模型）/ llama.cpp', '使用 MLX？': '是（受支持模型）', '已核对版本': 'v0.40.22（2026年12月5日）' },
          { '工具': 'LM Studio', 'Mac 后端': 'MLX 引擎或 llama.cpp', '使用 MLX？': '是（MLX 格式模型）', '已核对版本': '0.4.31（2026年12月9日）' },
          { '工具': 'mlx-lm', 'Mac 后端': 'MLX 原生', '使用 MLX？': '是', '已核对版本': 'v0.32.2（2026年10月16日）' },
          { '工具': 'llama.cpp', 'Mac 后端': 'llama.cpp + Metal', '使用 MLX？': '否', '已核对版本': 'v1.1.1（2026年12月4日）' },
        ],
      },
      mlxError: {
        title: '解决报错：“this model requires MLX support, but the MLX runtime is not available”',
        content: [
          '<strong>这个报错表示你请求的标签需要 Ollama 的 MLX 引擎，而当前安装无法加载它。</strong>Ollama 在拉取模型时就会做这项检查。在没有配置 MLX 的机器上，或 Mac 上 MLX 库加载失败时，都可能出现。',
        ],
        items: [
          '在 Mac 上运行 <code>uname -m</code>，应输出 <code>arm64</code>。MLX 需要 Apple M 系列芯片；在 Intel Mac 上，Ollama 只使用 CPU。',
          '在 Apple Silicon 上，请在 macOS 14（Sonoma）或更高版本上更新 Ollama，或从 [ollama.com/download](https://ollama.com/download) 重新安装官方应用。如果服务器日志出现 “failed to load MLX dynamic library”，问题出在安装上。',
          '如果该模型也有 GGUF 版本，请拉取 GGUF 标签（名称带 q4_K_M 等量化方式），或在 <code>ollama pull</code> 中加上 <code>--runner llamacpp</code>。只为 MLX 发布的模型无法用这种方式运行。',
          '在 Linux 或 Windows 上，请先查看模型页面：Ollama 开发文档中这些平台的 MLX 选项是 NVIDIA CUDA，因此没有受支持的 NVIDIA 显卡时，仅有 MLX 版本的标签可能失败。',
        ],
      },
      body2: {
        title: '在 Mac 上选哪个',
        content: [
          '<strong>如果你想要带 OpenAI 兼容 API 的后台服务，先从<a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'zh\'})}catch(e){}" class="text-primary hover:underline">Ollama</a>开始。</strong>如果模型架构受 Ollama 的 MLX 运行时支持，无需额外设置就会在 MLX 上运行；当前列表请查看所安装版本的发行说明。',
          '<strong>想要能运行 MLX 和 GGUF 模型的图形界面选<a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'zh\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a>，想用 Python 控制选<a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'zh\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a>。</strong>在 LM Studio 中，引擎由模型格式决定：MLX 版本在 MLX 上运行，GGUF 版本在 llama.cpp 上运行。mlx-lm 通过 <code>pip install mlx-lm</code> 安装，并自带 OpenAI 兼容服务器。完整对比见<a href="/zh/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 Apple Silicon 上 Ollama 与 MLX 的快速解答',
        faqs: [
          {
            q: 'Ollama 在 Mac 上默认使用 MLX 吗？',
            a: '对受支持的架构是的：根据 0.40 版发行说明，MLX 运行时支持的模型架构会在 Apple Silicon 上自动使用 MLX 运行。0.19 预览版只加速一个模型，且 Ollama 要求使用统一内存超过 32 GB 的 Mac。请查看所安装版本的发行说明。',
          },
          {
            q: 'Ollama 中哪些模型在 MLX 上运行？',
            a: '0.40 版发行说明提到 qwen3.8、qwen3.5、qwen3.6 和 gemma4 等模型在 MLX 运行时上运行。该列表随版本增加，请查看你所用版本的说明。',
          },
          {
            q: '在 Apple Silicon 上 Ollama 仍然比 mlx-lm 慢吗？',
            a: 'Ollama 现在对受支持的模型使用 MLX，差距可能已经缩小，但 PromptQuorum 没有对二者做直接对比测试。速度取决于芯片、模型、量化方式和上下文长度，请用你自己的模型测试。',
          },
          {
            q: 'LM Studio 自带 MLX 吗？',
            a: '是的——LM Studio 在 Apple Silicon Mac 上支持 MLX 模型。你不需要单独安装 Python 或 mlx-lm。从 lmstudio.ai 下载 LM Studio，然后选择 MLX 格式的模型。',
          },
          {
            q: '在 Mac 上可以同时使用 Ollama 和 mlx-lm 吗？',
            a: '可以。Ollama 作为后台服务运行在 11434 端口；mlx-lm 的服务器运行在你指定的端口（默认 8080），二者互不冲突。完整对比见<a href="/zh/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>。',
          },
          {
            q: '如何确认 Ollama 正在使用 MLX？',
            a: '加载模型后运行 ollama ps：RUNNER 列会显示 mlx 或 llamacpp。用 ollama show 加模型名可以查看当前选用和可用的运行器。如果显示 llamacpp，说明该模型没有使用 MLX 引擎。',
          },
          {
            q: 'Ollama 在 Intel Mac、Linux 或 Windows 上使用 MLX 吗？',
            a: 'Intel Mac 上不使用：MLX 需要 Apple Silicon。在 Linux 和 Windows 上，Ollama 开发文档中的 MLX 引擎面向 NVIDIA CUDA，因此在没有 CUDA 的机器上，只有 MLX 版本的标签可能因运行时报错而失败。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[MLX vs Ollama vs llama.cpp：快速对比](/zh/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[将 Ollama 模型转换为 MLX](/zh/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/zh/prompt-bites/ollama-vs-lm-studio)',
          '[Apple Silicon 本地 LLM 指南](/zh/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama 最新版本：有什么新功能？](/zh/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: '资料来源',
        items: [
          '[Ollama：MLX 预览版公告](https://ollama.com/blog/mlx) — 0.19 版、基准数据、M5 支持',
          '[Ollama 发行说明](https://github.com/ollama/ollama/releases) — 0.40.0 起默认使用 MLX 及之后的变化',
          '[Ollama 开发文档](https://github.com/ollama/ollama/blob/main/docs/development.md) — MLX 引擎在哪些平台启用',
          '[macOS 版 Ollama](https://docs.ollama.com/macos) — 系统要求',
          '[mlx-lm 版本发布](https://github.com/ml-explore/mlx-lm/releases)',
          '[LM Studio 文档](https://lmstudio.ai/docs/app) — llama.cpp 与 MLX 模型',
          '[llama.cpp 版本发布](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-pt.webp',
    title: 'O Ollama suporta MLX no Apple Silicon?',
    seoTitle: 'O Ollama oferece suporte a MLX no Apple Silicon? (2026)',
    metaDescription: 'Sim — o Ollama adicionou um backend MLX no Apple Silicon na 0.19; desde a 0.40, arquiteturas compatíveis rodam automaticamente em MLX.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Qwen3.5-35B-A3B', 'qwen3.8', 'gemma4'],
    current_hardware_mentioned: ['Apple Silicon', 'Apple M5 family'],
    educationalLevel: 'Beginner',
    audience: 'Usuários Mac se perguntando se o Ollama usa MLX para aceleração',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'convert-ollama-model-to-mlx', 'ollama-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'O Ollama oferece suporte a MLX no Apple Silicon?',
        answer: 'Sim. O Ollama adicionou um backend MLX para Apple Silicon na versão 0.19 (30 de março de 2026, prévia) e, desde a versão 0.40 (25 de setembro de 2026), as arquiteturas compatíveis com seu runtime MLX rodam automaticamente em MLX. Arquiteturas fora dessa compatibilidade não são trocadas automaticamente; para elas, ou para controle direto em Python, use o mlx-lm ou o LM Studio.',
        bullets: [
          'Ollama no Mac: runner MLX para arquiteturas compatíveis (qwen3.8, qwen3.5, qwen3.6 e gemma4 aparecem nas notas da 0.40)',
          'Para a prévia da 0.19, o Ollama pedia um Mac com mais de 32 GB de memória unificada',
          'Outras opções MLX: mlx-lm (CLI/Python) ou LM Studio (GUI com motor MLX)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Ollama 0.19 (30 de março de 2026) reconstruiu seu backend de Apple Silicon sobre o framework MLX da Apple como prévia, para o Qwen3.5-35B-A3B em Macs com mais de 32 GB de memória unificada',
          'Segundo as notas de versão, desde a versão 0.40 (25 de setembro de 2026) as arquiteturas compatíveis com o runtime MLX rodam automaticamente em MLX no Apple Silicon',
          'No benchmark do próprio Ollama, a decodificação do Qwen3.5-35B-A3B subiu de 58 para 112 tokens/s e o prefill de 1.154 para 1.810 tokens/s entre a versão 0.18 (Q4_K_M) e a 0.19 (NVFP4) — formatos de quantização diferentes, portanto não é uma proporção geral de velocidade',
        ],
      },
      body1: {
        title: 'Como o Ollama usa o MLX hoje',
        content: [
          '<strong>O Ollama agora tem dois tipos de suporte no Apple Silicon.</strong> Antes da versão 0.19, os modelos rodavam via llama.cpp com Metal. A versão 0.19 (30 de março de 2026) adicionou um backend MLX como prévia, e a versão 0.40 (25 de setembro de 2026, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'pt\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>) executa automaticamente em MLX as arquiteturas compatíveis com o runtime MLX. As notas de versão citam, entre outras, qwen3.8, qwen3.5, qwen3.6 e gemma4; a lista muda a cada versão.',
          'O MLX é o framework de aprendizado de máquina da Apple para Apple Silicon e usa diretamente a arquitetura de memória unificada. O anúncio em <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'pt\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> também descreve a quantização NVFP4 e o reaproveitamento de cache entre conversas, e diz que os aceleradores neurais de GPU dos chips M5, M5 Pro e M5 Max aceleram o tempo até o primeiro token e a geração.',
          '<strong>Para ver qual motor um modelo usa, execute <code>ollama ps</code> depois de carregá-lo.</strong> Versões recentes mostram a coluna RUNNER com <code>mlx</code> ou <code>llamacpp</code>, e <code>ollama show MODELO</code> lista o runner escolhido e os disponíveis.',
        ],
        columns: ['Ferramenta', 'Backend no Mac', 'Usa MLX?', 'Versão verificada'],
        rows: [
          { 'Ferramenta': 'Ollama', 'Backend no Mac': 'MLX (modelos compatíveis) / llama.cpp', 'Usa MLX?': 'Sim, em modelos compatíveis', 'Versão verificada': 'v0.40.22 (5 de dezembro de 2026)' },
          { 'Ferramenta': 'LM Studio', 'Backend no Mac': 'Motor MLX ou llama.cpp', 'Usa MLX?': 'Sim, modelos em formato MLX', 'Versão verificada': '0.4.31 (9 de dezembro de 2026)' },
          { 'Ferramenta': 'mlx-lm', 'Backend no Mac': 'MLX nativo', 'Usa MLX?': 'Sim', 'Versão verificada': 'v0.32.2 (16 de outubro de 2026)' },
          { 'Ferramenta': 'llama.cpp', 'Backend no Mac': 'llama.cpp + Metal', 'Usa MLX?': 'Não', 'Versão verificada': 'v1.1.1 (4 de dezembro de 2026)' },
        ],
      },
      mlxError: {
        title: 'Como corrigir: "this model requires MLX support, but the MLX runtime is not available"',
        content: [
          '<strong>Esse erro significa que a tag solicitada precisa do motor MLX do Ollama e que sua instalação não conseguiu carregá-lo.</strong> O Ollama faz essa verificação já no download do modelo. Ele pode aparecer em uma máquina sem MLX configurado ou em um Mac onde a biblioteca MLX não carrega.',
        ],
        items: [
          'No Mac, execute <code>uname -m</code>: a saída deve ser <code>arm64</code>. O MLX exige um chip Apple da série M; em um Mac Intel, o Ollama roda apenas na CPU.',
          'No Apple Silicon, atualize o Ollama ou reinstale o aplicativo oficial de [ollama.com/download](https://ollama.com/download), com macOS 14 (Sonoma) ou mais recente. Se o log do servidor mostrar "failed to load MLX dynamic library", o problema está na instalação.',
          'Se o modelo também tiver versão GGUF, baixe uma tag GGUF (nomes com quantização, como q4_K_M) ou adicione a opção <code>--runner llamacpp</code> ao <code>ollama pull</code>. Um modelo publicado só para MLX não roda assim.',
          'No Linux ou no Windows, confira antes a página do modelo: a documentação de desenvolvimento do Ollama indica NVIDIA CUDA como opção de MLX nesses sistemas, então sem uma GPU NVIDIA compatível uma tag só de MLX pode falhar.',
        ],
      },
      body2: {
        title: 'Qual opção escolher no Mac',
        content: [
          '<strong>Comece com o <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'pt\'})}catch(e){}" class="text-primary hover:underline">Ollama</a> se quiser um serviço em segundo plano com API compatível com OpenAI.</strong> Se a arquitetura do modelo for compatível com o runtime MLX do Ollama, ele roda em MLX sem configuração extra; consulte as notas de versão da sua versão instalada para ver a lista atual.',
          '<strong>Escolha o <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'pt\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a> para uma GUI que roda modelos MLX e GGUF, ou o <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'pt\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a> para controle em Python.</strong> No LM Studio, o formato do modelo define o motor: versões MLX rodam em MLX e versões GGUF no llama.cpp. O mlx-lm é instalado com <code>pip install mlx-lm</code> e traz seu próprio servidor compatível com OpenAI. Veja <a href="/pt/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> para a comparação completa.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas rápidas: Ollama e MLX',
        faqs: [
          {
            q: 'O Ollama usa MLX por padrão no Mac?',
            a: 'Nas arquiteturas compatíveis, sim: segundo as notas da versão 0.40, as arquiteturas compatíveis com o runtime MLX rodam automaticamente em MLX no Apple Silicon. A prévia da 0.19 acelerava um modelo, e o Ollama pedia um Mac com mais de 32 GB de memória unificada. Consulte as notas da sua versão instalada.',
          },
          {
            q: 'Quais modelos rodam em MLX no Ollama?',
            a: 'As notas da versão 0.40 citam, entre outros, qwen3.8, qwen3.5, qwen3.6 e gemma4 entre os modelos que rodam no runtime MLX. A lista cresce a cada versão: consulte as notas da sua.',
          },
          {
            q: 'O Ollama ainda é mais lento que o mlx-lm no Apple Silicon?',
            a: 'A diferença provavelmente é menor agora que o Ollama usa MLX nos modelos compatíveis, mas a PromptQuorum não os comparou diretamente. A velocidade depende do chip, do modelo, da quantização e do tamanho do contexto: teste o seu próprio modelo.',
          },
          {
            q: 'O LM Studio já vem com MLX instalado?',
            a: 'Sim — o LM Studio oferece suporte a modelos MLX em Macs com Apple Silicon. Você não precisa instalar Python nem o mlx-lm separadamente. Baixe o LM Studio em lmstudio.ai, e escolha um modelo em formato MLX.',
          },
          {
            q: 'Posso usar o Ollama e o mlx-lm ao mesmo tempo no Mac?',
            a: 'Sim. O Ollama roda como serviço em segundo plano na porta 11434; o servidor do mlx-lm usa a porta que você indicar (padrão 8080). Eles não entram em conflito. Veja <a href="/pt/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> para a comparação completa.',
          },
          {
            q: 'Como verificar se o Ollama está usando MLX?',
            a: 'Carregue o modelo e execute ollama ps: a coluna RUNNER mostra mlx ou llamacpp. ollama show com o nome do modelo lista o runner escolhido e os disponíveis. Se aparecer llamacpp, esse modelo não está usando o motor MLX.',
          },
          {
            q: 'O Ollama usa MLX em Mac Intel, Linux ou Windows?',
            a: 'Em Mac Intel, não: o MLX exige Apple Silicon. No Linux e no Windows, o motor MLX descrito na documentação de desenvolvimento do Ollama é voltado a NVIDIA CUDA, então uma tag que só existe em MLX pode falhar com esse erro em máquinas sem CUDA.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[MLX vs Ollama vs llama.cpp: comparação rápida](/pt/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Converter um modelo do Ollama para MLX](/pt/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/pt/prompt-bites/ollama-vs-lm-studio)',
          '[Guia de LLMs locais no Apple Silicon](/pt/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama última versão: o que há de novo?](/pt/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[Ollama: anúncio da prévia do MLX](https://ollama.com/blog/mlx) — versão 0.19, números do benchmark, suporte ao M5',
          '[Notas de versão do Ollama](https://github.com/ollama/ollama/releases) — MLX como padrão a partir da 0.40.0 e mudanças posteriores',
          '[Documentação de desenvolvimento do Ollama](https://github.com/ollama/ollama/blob/main/docs/development.md) — onde o motor MLX é ativado',
          '[Ollama no macOS](https://docs.ollama.com/macos) — requisitos do sistema',
          '[Versões do mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Documentação do LM Studio](https://lmstudio.ai/docs/app) — modelos llama.cpp e MLX',
          '[Versões do llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-es.webp',
    title: '¿Ollama soporta MLX en Apple Silicon?',
    seoTitle: '¿Ollama es compatible con MLX en Apple Silicon? (2026)',
    metaDescription: 'Sí: Ollama añadió un backend MLX en Apple Silicon en la 0.19; desde la 0.40, las arquitecturas compatibles se ejecutan automáticamente en MLX.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Qwen3.5-35B-A3B', 'qwen3.8', 'gemma4'],
    current_hardware_mentioned: ['Apple Silicon', 'Apple M5 family'],
    educationalLevel: 'Principiante',
    audience: 'Usuarios Mac preguntándose si Ollama usa MLX para aceleración',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'convert-ollama-model-to-mlx', 'ollama-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: '¿Ollama es compatible con MLX en Apple Silicon?',
        answer: 'Sí. Ollama añadió un backend MLX para Apple Silicon en la versión 0.19 (30 de marzo de 2026, vista previa) y, desde la versión 0.40 (25 de septiembre de 2026), las arquitecturas compatibles con su runtime MLX se ejecutan automáticamente en MLX. Las arquitecturas fuera de esa compatibilidad no se cambian automáticamente; para ellas, o para control directo en Python, usa mlx-lm o LM Studio.',
        bullets: [
          'Ollama en Mac: runner MLX para arquitecturas compatibles (qwen3.8, qwen3.5, qwen3.6 y gemma4 aparecen en las notas de la 0.40)',
          'Para la vista previa de la 0.19, Ollama pedía un Mac con más de 32 GB de memoria unificada',
          'Otras opciones MLX: mlx-lm (CLI/Python) o LM Studio (GUI con motor MLX)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19 (30 de marzo de 2026) reconstruyó su backend de Apple Silicon sobre el framework MLX de Apple como vista previa, para Qwen3.5-35B-A3B en Mac con más de 32 GB de memoria unificada',
          'Según las notas de versión, desde la versión 0.40 (25 de septiembre de 2026) las arquitecturas compatibles con el runtime MLX se ejecutan automáticamente en MLX en Apple Silicon',
          'En el benchmark propio de Ollama, la decodificación de Qwen3.5-35B-A3B pasó de 58 a 112 tokens/s y el prefill de 1.154 a 1.810 tokens/s entre la versión 0.18 (Q4_K_M) y la 0.19 (NVFP4): formatos de cuantización distintos, no una proporción general de velocidad',
        ],
      },
      body1: {
        title: 'Cómo usa Ollama MLX hoy',
        content: [
          '<strong>Ollama tiene ahora dos tipos de compatibilidad en Apple Silicon.</strong> Antes de la versión 0.19 ejecutaba los modelos con llama.cpp y Metal. La versión 0.19 (30 de marzo de 2026) añadió un backend MLX como vista previa, y la versión 0.40 (25 de septiembre de 2026, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'es\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>) ejecuta automáticamente en MLX las arquitecturas compatibles con el runtime MLX. Las notas de versión citan, entre otras, qwen3.8, qwen3.5, qwen3.6 y gemma4; la lista cambia con cada versión.',
          'MLX es el framework de aprendizaje automático de Apple para Apple Silicon y usa directamente la arquitectura de memoria unificada. El anuncio de <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'es\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> describe también la cuantización NVFP4 y la reutilización de caché entre conversaciones, e indica que los aceleradores neuronales de GPU de los chips M5, M5 Pro y M5 Max aceleran el tiempo hasta el primer token y la generación.',
          '<strong>Para ver qué motor usa un modelo, ejecuta <code>ollama ps</code> después de cargarlo.</strong> Las versiones recientes muestran una columna RUNNER con <code>mlx</code> o <code>llamacpp</code>, y <code>ollama show MODELO</code> lista el runner elegido y los disponibles.',
        ],
        columns: ['Herramienta', 'Backend en Mac', '¿Usa MLX?', 'Versión comprobada'],
        rows: [
          { 'Herramienta': 'Ollama', 'Backend en Mac': 'MLX (modelos compatibles) / llama.cpp', '¿Usa MLX?': 'Sí, en modelos compatibles', 'Versión comprobada': 'v0.40.22 (5 de diciembre de 2026)' },
          { 'Herramienta': 'LM Studio', 'Backend en Mac': 'Motor MLX o llama.cpp', '¿Usa MLX?': 'Sí, modelos en formato MLX', 'Versión comprobada': '0.4.31 (9 de diciembre de 2026)' },
          { 'Herramienta': 'mlx-lm', 'Backend en Mac': 'MLX nativo', '¿Usa MLX?': 'Sí', 'Versión comprobada': 'v0.32.2 (16 de octubre de 2026)' },
          { 'Herramienta': 'llama.cpp', 'Backend en Mac': 'llama.cpp + Metal', '¿Usa MLX?': 'No', 'Versión comprobada': 'v1.1.1 (4 de diciembre de 2026)' },
        ],
      },
      mlxError: {
        title: 'Solución: «this model requires MLX support, but the MLX runtime is not available»',
        content: [
          '<strong>Este error significa que la etiqueta que pides necesita el motor MLX de Ollama y que tu instalación no pudo cargarlo.</strong> Ollama hace esta comprobación ya al descargar el modelo. Puede aparecer en un equipo sin MLX configurado o en un Mac donde la biblioteca MLX no se carga.',
        ],
        items: [
          'En Mac, ejecuta <code>uname -m</code>: debe mostrar <code>arm64</code>. MLX requiere un chip Apple de la serie M; en un Mac Intel, Ollama funciona solo con la CPU.',
          'En Apple Silicon, actualiza Ollama o reinstala la aplicación oficial desde [ollama.com/download](https://ollama.com/download), con macOS 14 (Sonoma) o posterior. Si el registro del servidor dice «failed to load MLX dynamic library», el problema está en la instalación.',
          'Si el modelo también existe en GGUF, descarga una etiqueta GGUF (nombres con cuantización, como q4_K_M) o añade la opción <code>--runner llamacpp</code> a <code>ollama pull</code>. Un modelo publicado solo para MLX no puede ejecutarse así.',
          'En Linux o Windows, revisa antes la página del modelo: la documentación de desarrollo de Ollama indica NVIDIA CUDA como opción de MLX en esos sistemas, así que sin una GPU NVIDIA compatible una etiqueta solo de MLX puede fallar.',
        ],
      },
      body2: {
        title: 'Qué opción elegir en Mac',
        content: [
          '<strong>Empieza con <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'es\'})}catch(e){}" class="text-primary hover:underline">Ollama</a> si quieres un servicio en segundo plano con una API compatible con OpenAI.</strong> Si la arquitectura del modelo es compatible con el runtime MLX de Ollama, se ejecuta en MLX sin configuración extra; consulta las notas de versión de tu versión instalada para ver la lista actual.',
          '<strong>Elige <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'es\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a> para una GUI que ejecuta modelos MLX y GGUF, o <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'es\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a> para control en Python.</strong> En LM Studio, el formato del modelo decide el motor: las versiones MLX se ejecutan en MLX y las GGUF en llama.cpp. mlx-lm se instala con <code>pip install mlx-lm</code> y ofrece su propio servidor compatible con OpenAI. Consulta <a href="/es/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> para la comparación completa.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas rápidas: Ollama y MLX',
        faqs: [
          {
            q: '¿Ollama usa MLX por defecto en Mac?',
            a: 'En las arquitecturas compatibles, sí: según las notas de la versión 0.40, las arquitecturas compatibles con el runtime MLX se ejecutan automáticamente en MLX en Apple Silicon. La vista previa de la 0.19 aceleraba un modelo, y Ollama pedía un Mac con más de 32 GB de memoria unificada. Consulta las notas de tu versión instalada.',
          },
          {
            q: '¿Qué modelos se ejecutan en MLX en Ollama?',
            a: 'Las notas de la versión 0.40 citan, entre otros, qwen3.8, qwen3.5, qwen3.6 y gemma4 entre los modelos que se ejecutan en el runtime MLX. La lista crece con las versiones: consulta las notas de la tuya.',
          },
          {
            q: '¿Ollama sigue siendo más lento que mlx-lm en Apple Silicon?',
            a: 'La diferencia probablemente es menor ahora que Ollama usa MLX en los modelos compatibles, pero PromptQuorum no los ha comparado directamente. La velocidad depende del chip, el modelo, la cuantización y la longitud de contexto: prueba tu propio modelo.',
          },
          {
            q: '¿LM Studio incluye MLX instalado?',
            a: 'Sí — LM Studio admite modelos MLX en Mac con Apple Silicon. No necesitas instalar Python ni mlx-lm por separado. Descarga LM Studio desde lmstudio.ai, y elige un modelo en formato MLX.',
          },
          {
            q: '¿Puedo usar Ollama y mlx-lm a la vez en Mac?',
            a: 'Sí. Ollama funciona como servicio en segundo plano en el puerto 11434; el servidor de mlx-lm usa el puerto que indiques (8080 por defecto). No entran en conflicto. Consulta <a href="/es/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a> para la comparación completa.',
          },
          {
            q: '¿Cómo compruebo si Ollama está usando MLX?',
            a: 'Carga el modelo y ejecuta ollama ps: la columna RUNNER muestra mlx o llamacpp. ollama show con el nombre del modelo lista el runner elegido y los disponibles. Si aparece llamacpp, ese modelo no está usando el motor MLX.',
          },
          {
            q: '¿Ollama usa MLX en Mac Intel, Linux o Windows?',
            a: 'En Mac Intel no: MLX requiere Apple Silicon. En Linux y Windows, el motor MLX que describe la documentación de desarrollo de Ollama está pensado para NVIDIA CUDA, así que una etiqueta que solo existe en MLX puede fallar con este error en equipos sin CUDA.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[MLX vs Ollama vs llama.cpp: comparación rápida](/es/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Convertir un modelo de Ollama a MLX](/es/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio](/es/prompt-bites/ollama-vs-lm-studio)',
          '[Guía de LLM locales en Apple Silicon](/es/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama última versión: ¿qué hay de nuevo?](/es/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[Ollama: anuncio de la vista previa de MLX](https://ollama.com/blog/mlx) — versión 0.19, cifras del benchmark, compatibilidad con M5',
          '[Notas de versión de Ollama](https://github.com/ollama/ollama/releases) — MLX por defecto desde la 0.40.0 y cambios posteriores',
          '[Documentación de desarrollo de Ollama](https://github.com/ollama/ollama/blob/main/docs/development.md) — dónde se activa el motor MLX',
          '[Ollama en macOS](https://docs.ollama.com/macos) — requisitos del sistema',
          '[Versiones de mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[Documentación de LM Studio](https://lmstudio.ai/docs/app) — modelos llama.cpp y MLX',
          '[Versiones de llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-ar.webp',
    title: 'هل يدعم ⁨Ollama MLX⁩ على ⁨Apple Silicon⁩؟',
    seoTitle: 'هل يدعم ⁨Ollama⁩ مكتبة ⁨MLX⁩ على ⁨Apple Silicon⁩؟ (2026)',
    metaDescription: 'نعم — أضاف ⁨Ollama⁩ واجهة ⁨MLX⁩ الخلفية على ⁨Apple Silicon⁩ في ⁨0.19⁩؛ ومنذ ⁨0.40⁩ تعمل البنى المدعومة على ⁨MLX⁩ تلقائياً. تعرّف على نطاق الدعم.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Qwen3.5-35B-A3B', 'qwen3.8', 'gemma4'],
    current_hardware_mentioned: ['Apple Silicon', 'Apple M5 family'],
    educationalLevel: 'Principiante',
    audience: 'مستخدمو Mac الذين يتساءلون عما إذا كان Ollama يستخدم MLX للتسريع',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'convert-ollama-model-to-mlx', 'ollama-vs-lm-studio'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: 'هل يدعم Ollama مكتبة MLX على Apple Silicon؟',
        answer: 'نعم. أضاف Ollama واجهة MLX الخلفية لـ Apple Silicon في الإصدار 0.19 (30 مارس 2026، معاينة)، ومنذ الإصدار 0.40 (25 سبتمبر 2026) تعمل البنى التي يدعمها مشغّل MLX لديه على MLX تلقائياً. البنى خارج هذا الدعم لا تُحوَّل تلقائياً؛ وبالنسبة لها، أو للتحكم المباشر عبر Python، استخدم mlx-lm أو LM Studio.',
        bullets: [
          'Ollama على Mac: مشغّل MLX للبنى المدعومة (تُذكر qwen3.8 وqwen3.5 وqwen3.6 وgemma4 في ملاحظات 0.40)',
          'طلب Ollama لمعاينة 0.19 جهاز Mac بذاكرة موحّدة تزيد على 32 جيجابايت',
          'خيارات MLX الأخرى: mlx-lm (سطر أوامر/Python) أو LM Studio (واجهة رسومية بمحرك MLX)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'أعاد Ollama 0.19 (30 مارس 2026) بناء واجهته الخلفية لـ Apple Silicon على إطار MLX من Apple كمعاينة، لنموذج Qwen3.5-35B-A3B على أجهزة Mac بذاكرة موحّدة تزيد على 32 جيجابايت',
          'بحسب ملاحظات الإصدار، تعمل منذ الإصدار 0.40 (25 سبتمبر 2026) بنى النماذج التي يدعمها مشغّل MLX على MLX تلقائياً على Apple Silicon',
          'في اختبار Ollama نفسه ارتفع فك التشفير لنموذج Qwen3.5-35B-A3B من 58 إلى 112 رمزاً/ثانية، والمعالجة المسبقة من 1,154 إلى 1,810 رمزاً/ثانية بين الإصدار 0.18 (Q4_K_M) والإصدار 0.19 (NVFP4) — صيغ تكميم مختلفة، فهي ليست نسبة سرعة عامة',
        ],
      },
      body1: {
        title: 'كيف يستخدم Ollama مكتبة MLX اليوم',
        content: [
          '<strong>لدى Ollama الآن نوعان من الدعم على Apple Silicon.</strong> قبل الإصدار 0.19 كانت النماذج تعمل عبر llama.cpp مع Metal. أضاف الإصدار 0.19 (30 مارس 2026) واجهة MLX الخلفية كمعاينة، ويشغّل الإصدار 0.40 (25 سبتمبر 2026, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ar\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>) بنى النماذج التي يدعمها مشغّل MLX على MLX تلقائياً. تذكر ملاحظات الإصدار qwen3.8 وqwen3.5 وqwen3.6 وgemma4 وغيرها؛ وتتغير القائمة مع كل إصدار.',
          'MLX هو إطار تعلّم الآلة من Apple لمعالجات Apple Silicon، ويستفيد مباشرة من بنية الذاكرة الموحّدة. ويصف إعلان <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ar\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> أيضاً تكميم NVFP4 وإعادة استخدام الذاكرة المؤقتة بين المحادثات، ويذكر أن مسرّعات GPU العصبية في شرائح M5 وM5 Pro وM5 Max تسرّع الزمن حتى أول رمز والتوليد.',
          '<strong>لمعرفة المحرك الذي يستخدمه النموذج، نفّذ <code>ollama ps</code> بعد تحميله.</strong> تعرض الإصدارات الحديثة عمود RUNNER بقيمة <code>mlx</code> أو <code>llamacpp</code>، ويعرض الأمر <code>ollama show MODEL</code> المشغّل المختار والمشغّلات المتاحة.',
        ],
        columns: ['الأداة', 'الواجهة على Mac', 'تستخدم MLX؟', 'الإصدار المفحوص'],
        rows: [
          { 'الأداة': 'Ollama', 'الواجهة على Mac': 'MLX (النماذج المدعومة) / llama.cpp', 'تستخدم MLX؟': 'نعم، للنماذج المدعومة', 'الإصدار المفحوص': 'v0.40.22 (5 ديسمبر 2026)' },
          { 'الأداة': 'LM Studio', 'الواجهة على Mac': 'محرك MLX أو llama.cpp', 'تستخدم MLX؟': 'نعم، لنماذج بصيغة MLX', 'الإصدار المفحوص': '0.4.31 (9 ديسمبر 2026)' },
          { 'الأداة': 'mlx-lm', 'الواجهة على Mac': 'MLX أصلي', 'تستخدم MLX؟': 'نعم', 'الإصدار المفحوص': 'v0.32.2 (16 أكتوبر 2026)' },
          { 'الأداة': 'llama.cpp', 'الواجهة على Mac': 'llama.cpp + Metal', 'تستخدم MLX؟': 'لا', 'الإصدار المفحوص': 'v1.1.1 (4 ديسمبر 2026)' },
        ],
      },
      mlxError: {
        title: 'حل الخطأ: «this model requires MLX support, but the MLX runtime is not available»',
        content: [
          '<strong>يعني هذا الخطأ أن الوسم الذي طلبته يحتاج إلى محرك MLX في Ollama وأن تثبيتك لم يتمكن من تحميله.</strong> يجري Ollama هذا الفحص منذ تنزيل النموذج. وقد يظهر على جهاز لم يُهيَّأ فيه MLX، أو على Mac يتعذّر فيه تحميل مكتبة MLX.',
        ],
        items: [
          'على Mac نفّذ <code>uname -m</code>: يجب أن تكون النتيجة <code>arm64</code>. يحتاج MLX إلى شريحة Apple من سلسلة M، وعلى أجهزة Mac بمعالج Intel يعمل Ollama على المعالج المركزي فقط.',
          'على Apple Silicon حدّث Ollama أو أعد تثبيت التطبيق الرسمي من [ollama.com/download](https://ollama.com/download) على macOS 14 (Sonoma) أو أحدث. وإذا ظهر في سجل الخادم «failed to load MLX dynamic library» فالمشكلة في التثبيت.',
          'إذا كان للنموذج نسخة GGUF أيضاً فنزّل وسم GGUF (أسماء تتضمن التكميم مثل q4_K_M)، أو أضف الخيار <code>--runner llamacpp</code> إلى <code>ollama pull</code>. أما النموذج المنشور لـ MLX فقط فلا يعمل بهذه الطريقة.',
          'على Linux أو Windows راجع صفحة النموذج أولاً: تذكر وثائق التطوير في Ollama خيار NVIDIA CUDA لـ MLX هناك، لذا قد يفشل وسم MLX فقط دون بطاقة NVIDIA مدعومة.',
        ],
      },
      body2: {
        title: 'أي خيار تختار على Mac',
        content: [
          '<strong>ابدأ بـ <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ar\'})}catch(e){}" class="text-primary hover:underline">Ollama</a> إذا أردت خدمة في الخلفية بواجهة API متوافقة مع OpenAI.</strong> إذا كانت بنية النموذج مدعومة في مشغّل MLX لدى Ollama فسيعمل على MLX دون إعداد إضافي؛ وللاطلاع على القائمة الحالية راجع ملاحظات الإصدار الذي ثبّتّه.',
          '<strong>اختر <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'ar\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a> لواجهة رسومية تشغّل نماذج MLX وGGUF، أو <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'ar\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a> للتحكم عبر Python.</strong> في LM Studio تحدد صيغة النموذج المحرك: نسخ MLX تعمل على MLX ونسخ GGUF على llama.cpp. ويُثبَّت mlx-lm بالأمر <code>pip install mlx-lm</code> ويوفّر خادماً خاصاً متوافقاً مع OpenAI. راجع <a href="/ar/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX مقابل Ollama مقابل llama.cpp</a> للمقارنة الكاملة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة سريعة: Ollama وMLX',
        faqs: [
          {
            q: 'هل يستخدم Ollama مكتبة MLX افتراضياً على Mac؟',
            a: 'للبنى المدعومة نعم: بحسب ملاحظات الإصدار 0.40 تعمل بنى النماذج التي يدعمها مشغّل MLX على MLX تلقائياً على Apple Silicon. أما معاينة 0.19 فكانت تسرّع نموذجاً واحداً، وطلب Ollama جهاز Mac بذاكرة موحّدة تزيد على 32 جيجابايت. راجع ملاحظات الإصدار الذي ثبّتّه.',
          },
          {
            q: 'ما النماذج التي تعمل على MLX في Ollama؟',
            a: 'تذكر ملاحظات الإصدار 0.40 نماذج منها qwen3.8 وqwen3.5 وqwen3.6 وgemma4 ضمن النماذج التي تعمل على مشغّل MLX. وتتسع القائمة مع الإصدارات، فراجع ملاحظات إصدارك.',
          },
          {
            q: 'هل ما زال Ollama أبطأ من mlx-lm على Apple Silicon؟',
            a: 'من المرجّح أن الفارق أصغر الآن بعد أن صار Ollama يستخدم MLX للنماذج المدعومة، لكن PromptQuorum لم تقارنهما مباشرة. تعتمد السرعة على الشريحة والنموذج والتكميم وطول السياق، فاختبر نموذجك بنفسك.',
          },
          {
            q: 'هل يأتي LM Studio مع MLX مثبّتاً؟',
            a: 'نعم — يدعم LM Studio نماذج MLX على أجهزة Mac بشرائح Apple Silicon. لا تحتاج إلى تثبيت Python أو mlx-lm بشكل منفصل. نزّل LM Studio من lmstudio.ai ثم اختر نموذجاً بصيغة MLX.',
          },
          {
            q: 'هل يمكنني استخدام Ollama وmlx-lm معاً على Mac؟',
            a: 'نعم. يعمل Ollama كخدمة في الخلفية على المنفذ 11434، ويعمل خادم mlx-lm على منفذ تحدده (الافتراضي 8080). لا يتعارضان. راجع <a href="/ar/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX مقابل Ollama مقابل llama.cpp</a> للمقارنة الكاملة.',
          },
          {
            q: 'كيف أتحقق من أن Ollama يستخدم MLX؟',
            a: 'حمّل النموذج ثم نفّذ ollama ps: يعرض عمود RUNNER القيمة mlx أو llamacpp. ويعرض الأمر ollama show مع اسم النموذج المشغّل المختار والمشغّلات المتاحة. إذا ظهر llamacpp فهذا النموذج لا يستخدم محرك MLX.',
          },
          {
            q: 'هل يستخدم Ollama مكتبة MLX على Mac بمعالج Intel أو Linux أو Windows؟',
            a: 'ليس على Mac بمعالج Intel: يحتاج MLX إلى Apple Silicon. أما على Linux وWindows فمحرك MLX الموصوف في وثائق التطوير في Ollama موجّه إلى NVIDIA CUDA، لذا قد يفشل وسم لا يتوفر إلا بصيغة MLX برسالة خطأ المشغّل على الأجهزة التي لا تدعم CUDA.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[MLX مقابل Ollama مقابل llama.cpp: مقارنة سريعة](/ar/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[تحويل نموذج Ollama إلى MLX](/ar/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama مقابل LM Studio](/ar/prompt-bites/ollama-vs-lm-studio)',
          '[دليل النماذج المحلية على Apple Silicon](/ar/local-llms/apple-silicon-local-llm-guide-2026)',
          '[أحدث إصدار من Ollama: ما الجديد؟](/ar/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[Ollama: إعلان معاينة MLX](https://ollama.com/blog/mlx) — الإصدار 0.19 وأرقام الاختبار ودعم M5',
          '[ملاحظات إصدارات Ollama](https://github.com/ollama/ollama/releases) — MLX افتراضياً منذ 0.40.0 والتغييرات اللاحقة',
          '[وثائق التطوير في Ollama](https://github.com/ollama/ollama/blob/main/docs/development.md) — أين يُفعَّل محرك MLX',
          '[Ollama على macOS](https://docs.ollama.com/macos) — متطلبات النظام',
          '[إصدارات mlx-lm](https://github.com/ml-explore/mlx-lm/releases)',
          '[وثائق LM Studio](https://lmstudio.ai/docs/app) — نماذج llama.cpp وMLX',
          '[إصدارات llama.cpp](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/ollama-mlx-apple-silicon-overview-hero-ko.webp',
    title: 'Ollama는 Apple Silicon에서 MLX를 지원합니까?',
    seoTitle: 'Ollama는 Apple Silicon에서 MLX를 지원할까? (2026)',
    metaDescription: '네. Ollama는 0.19에서 Apple Silicon용 MLX 백엔드를 추가했고, 0.40부터 지원 모델 아키텍처가 자동으로 MLX에서 실행됩니다. 지원 범위를 확인하세요.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['Qwen3.5-35B-A3B', 'qwen3.8', 'gemma4'],
    current_hardware_mentioned: ['Apple Silicon', 'Apple M5 family'],
    educationalLevel: '초급',
    audience: 'Ollama가 MLX 가속을 사용하는지 궁금한 Mac 사용자',
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mlx-vs-ollama-vs-llamacpp', 'convert-ollama-model-to-mlx', 'ollama-vs-lm-studio'],
    is_living_page: false,
    targetKeywords: [
      'Ollama MLX 지원',
      'Apple Silicon 로컬 LLM',
      'mlx-lm 설치 방법',
      'LM Studio MLX 백엔드',
      'Ollama MLX 백엔드',
    ],
    readTime: '3분 분량',
    quickAnswerTop: {
      ko: {
        question: 'Ollama는 Apple Silicon에서 MLX를 지원합니까?',
        answer: '네. Ollama는 버전 0.19(2026년 3월 30일, 미리보기)에서 Apple Silicon용 MLX 백엔드를 추가했고, 버전 0.40(2026년 9월 25일)부터는 MLX 런타임이 지원하는 아키텍처가 자동으로 MLX에서 실행됩니다. 그 밖의 아키텍처는 자동으로 전환되지 않으므로, 그런 경우나 Python 직접 제어에는 mlx-lm 또는 LM Studio를 사용하십시오.',
        bullets: [
          'Mac의 Ollama: 지원 아키텍처에 MLX 러너(0.40 노트에 qwen3.8, qwen3.5, qwen3.6, gemma4 언급)',
          '0.19 미리보기에서 Ollama는 통합 메모리 32GB 초과 Mac을 요구함',
          '다른 MLX 옵션: mlx-lm(CLI/Python) 또는 LM Studio(MLX 엔진이 있는 GUI)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ollama 0.19(2026년 3월 30일)는 Apple Silicon 백엔드를 Apple의 MLX 프레임워크 기반으로 다시 구축해 미리보기로 제공했으며, 통합 메모리 32GB 초과 Mac의 Qwen3.5-35B-A3B를 대상으로 했습니다',
          '릴리스 노트에 따르면 버전 0.40(2026년 9월 25일)부터 MLX 런타임이 지원하는 모델 아키텍처가 Apple Silicon에서 자동으로 MLX에서 실행됩니다',
          'Ollama 자체 벤치마크에서 Qwen3.5-35B-A3B의 디코드는 58에서 112 tokens/s로, 프리필은 1,154에서 1,810 tokens/s로 올랐습니다(버전 0.18 Q4_K_M 대 0.19 NVFP4). 양자화 형식이 다르므로 일반적인 속도 비율이 아닙니다',
        ],
      },
      body1: {
        title: 'Ollama가 지금 MLX를 사용하는 방식',
        content: [
          '<strong>Ollama는 이제 Apple Silicon에서 두 가지 방식으로 지원됩니다.</strong> 버전 0.19 이전에는 모델이 llama.cpp와 Metal로 실행되었습니다. 버전 0.19(2026년 3월 30일)가 MLX 백엔드를 미리보기로 추가했고, 버전 0.40(2026년 9월 25일, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.0" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ko\'})}catch(e){}" class="text-primary hover:underline">v0.40.0</a>)은 MLX 런타임이 지원하는 모델 아키텍처를 자동으로 MLX에서 실행합니다. 릴리스 노트에는 qwen3.8, qwen3.5, qwen3.6, gemma4 등이 언급되며, 목록은 릴리스마다 바뀝니다.',
          'MLX는 Apple Silicon을 위한 Apple의 머신러닝 프레임워크로, 통합 메모리 아키텍처를 직접 활용합니다. <a href="https://ollama.com/blog/mlx" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ko\'})}catch(e){}" class="text-primary hover:underline">ollama.com/blog/mlx</a> 발표는 NVFP4 양자화와 대화 간 캐시 재사용도 설명하며, M5·M5 Pro·M5 Max 칩의 GPU 뉴럴 액셀러레이터가 첫 토큰까지의 시간과 생성 속도를 높인다고 밝힙니다.',
          '<strong>모델이 어떤 엔진을 쓰는지는 불러온 뒤 <code>ollama ps</code>로 확인할 수 있습니다.</strong> 최신 버전은 RUNNER 열에 <code>mlx</code> 또는 <code>llamacpp</code>를 표시하며, <code>ollama show 모델명</code>은 선택된 러너와 사용 가능한 러너를 보여 줍니다.',
        ],
        columns: ['도구', 'Mac 백엔드', 'MLX 사용?', '확인한 버전'],
        rows: [
          { '도구': 'Ollama', 'Mac 백엔드': 'MLX(지원 모델) / llama.cpp', 'MLX 사용?': '예(지원 모델)', '확인한 버전': 'v0.40.22(2026년 12월 5일)' },
          { '도구': 'LM Studio', 'Mac 백엔드': 'MLX 엔진 또는 llama.cpp', 'MLX 사용?': '예(MLX 형식 모델)', '확인한 버전': '0.4.31(2026년 12월 9일)' },
          { '도구': 'mlx-lm', 'Mac 백엔드': 'MLX 네이티브', 'MLX 사용?': '예', '확인한 버전': 'v0.32.2(2026년 10월 16일)' },
          { '도구': 'llama.cpp', 'Mac 백엔드': 'llama.cpp + Metal', 'MLX 사용?': '아니요', '확인한 버전': 'v1.1.1(2026년 12월 4일)' },
        ],
      },
      mlxError: {
        title: '오류 해결: "this model requires MLX support, but the MLX runtime is not available"',
        content: [
          '<strong>이 오류는 요청한 태그에 Ollama의 MLX 엔진이 필요한데 현재 설치 환경에서 불러오지 못했다는 뜻입니다.</strong> Ollama는 모델을 내려받는 단계에서 이를 확인합니다. MLX가 준비되지 않은 컴퓨터나, Mac에서 MLX 라이브러리를 불러오지 못하는 경우에 나타날 수 있습니다.',
        ],
        items: [
          'Mac에서는 <code>uname -m</code>을 실행해 <code>arm64</code>가 나오는지 확인하십시오. MLX에는 Apple M 시리즈 칩이 필요하며, Intel Mac에서 Ollama는 CPU만 사용합니다.',
          'Apple Silicon에서는 macOS 14(Sonoma) 이상에서 Ollama를 업데이트하거나 [ollama.com/download](https://ollama.com/download)의 공식 앱을 다시 설치하십시오. 서버 로그에 "failed to load MLX dynamic library"가 있으면 설치 문제입니다.',
          '모델에 GGUF 버전도 있다면 GGUF 태그(q4_K_M처럼 양자화 이름이 붙은 것)를 내려받거나 <code>ollama pull</code>에 <code>--runner llamacpp</code> 옵션을 추가하십시오. MLX 전용으로 배포된 모델은 이 방법으로 실행할 수 없습니다.',
          'Linux나 Windows에서는 먼저 모델 페이지를 확인하십시오. Ollama 개발 문서는 이 환경의 MLX 옵션으로 NVIDIA CUDA를 안내하므로, 지원되는 NVIDIA GPU가 없으면 MLX 전용 태그는 실패할 수 있습니다.',
        ],
      },
      body2: {
        title: 'Mac에서 어떤 옵션을 선택할까',
        content: [
          '<strong>OpenAI 호환 API를 갖춘 백그라운드 서비스를 원하면 <a href="https://ollama.com" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'Ollama\',source_page:window.location.pathname,language:\'ko\'})}catch(e){}" class="text-primary hover:underline">Ollama</a>로 시작하십시오.</strong> 모델 아키텍처가 Ollama의 MLX 런타임이 지원하는 것이라면 추가 설정 없이 MLX에서 실행됩니다. 현재 목록은 설치된 버전의 릴리스 노트에서 확인하십시오.',
          '<strong>MLX와 GGUF 모델을 모두 실행하는 GUI라면 <a href="https://lmstudio.ai" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'LM Studio\',source_page:window.location.pathname,language:\'ko\'})}catch(e){}" class="text-primary hover:underline">LM Studio</a>, Python 제어가 필요하면 <a href="https://github.com/ml-explore/mlx-lm" rel="nofollow noopener noreferrer" target="_blank" onclick="try{window.umami&&window.umami.track(\'outbound_click\',{product_name:\'mlx-lm\',source_page:window.location.pathname,language:\'ko\'})}catch(e){}" class="text-primary hover:underline">mlx-lm</a>을 선택하십시오.</strong> LM Studio에서는 모델 형식에 따라 엔진이 정해집니다. MLX 버전은 MLX에서, GGUF 버전은 llama.cpp에서 실행됩니다. mlx-lm은 <code>pip install mlx-lm</code>으로 설치하며 자체 OpenAI 호환 서버를 제공합니다. 전체 비교는 <a href="/ko/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>를 참고하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Apple Silicon의 Ollama와 MLX에 대한 빠른 답변',
        faqs: [
          {
            q: 'Ollama는 Mac에서 기본적으로 MLX를 사용합니까?',
            a: '지원 아키텍처에서는 그렇습니다. 버전 0.40 릴리스 노트에 따르면 MLX 런타임이 지원하는 모델 아키텍처는 Apple Silicon에서 자동으로 MLX에서 실행됩니다. 0.19 미리보기는 하나의 모델을 가속했으며, Ollama는 통합 메모리 32GB 초과 Mac을 요구했습니다. 설치된 버전의 릴리스 노트를 확인하십시오.',
          },
          {
            q: 'Ollama에서 MLX로 실행되는 모델은 무엇입니까?',
            a: '버전 0.40 릴리스 노트는 MLX 런타임에서 실행되는 모델로 qwen3.8, qwen3.5, qwen3.6, gemma4 등을 언급합니다. 목록은 릴리스마다 늘어나므로 사용 중인 버전의 노트를 확인하십시오.',
          },
          {
            q: 'Apple Silicon에서 Ollama는 여전히 mlx-lm보다 느립니까?',
            a: '지원 모델에서 Ollama가 MLX를 사용하므로 차이는 줄었을 가능성이 높지만, PromptQuorum은 둘을 직접 비교 측정하지 않았습니다. 속도는 칩, 모델, 양자화, 컨텍스트 길이에 따라 달라지므로 직접 쓰는 모델로 측정하십시오.',
          },
          {
            q: 'LM Studio에는 MLX가 설치되어 있습니까?',
            a: '네. LM Studio는 Apple Silicon Mac에서 MLX 모델을 지원합니다. Python이나 mlx-lm을 따로 설치할 필요가 없습니다. lmstudio.ai에서 LM Studio를 내려받아 MLX 형식의 모델을 선택하십시오.',
          },
          {
            q: 'Mac에서 Ollama와 mlx-lm을 동시에 사용할 수 있습니까?',
            a: '네. Ollama는 포트 11434의 백그라운드 서비스로 실행되고, mlx-lm 서버는 지정한 포트(기본 8080)에서 실행됩니다. 서로 충돌하지 않습니다. 전체 비교는 <a href="/ko/prompt-bites/mlx-vs-ollama-vs-llamacpp" class="text-primary hover:underline">MLX vs Ollama vs llama.cpp</a>를 참고하십시오.',
          },
          {
            q: 'Ollama가 MLX를 사용 중인지 어떻게 확인합니까?',
            a: '모델을 불러온 뒤 ollama ps를 실행하면 RUNNER 열에 mlx 또는 llamacpp가 표시됩니다. ollama show에 모델 이름을 붙이면 선택된 러너와 사용 가능한 러너가 나옵니다. llamacpp로 표시되면 해당 모델은 MLX 엔진을 쓰지 않는 것입니다.',
          },
          {
            q: 'Intel Mac, Linux, Windows에서도 Ollama가 MLX를 사용합니까?',
            a: 'Intel Mac에서는 사용하지 않습니다. MLX에는 Apple Silicon이 필요합니다. Linux와 Windows에서 Ollama 개발 문서가 설명하는 MLX 엔진은 NVIDIA CUDA용이므로, CUDA가 없는 환경에서는 MLX로만 제공되는 태그가 런타임 오류로 실패할 수 있습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 자료',
        items: [
          '[MLX vs Ollama vs llama.cpp: 빠른 비교](/ko/prompt-bites/mlx-vs-ollama-vs-llamacpp)',
          '[Ollama 모델을 MLX로 변환하기](/ko/prompt-bites/convert-ollama-model-to-mlx)',
          '[Ollama vs LM Studio 비교](/ko/prompt-bites/ollama-vs-lm-studio)',
          '[Apple Silicon 로컬 LLM 종합 가이드](/ko/local-llms/apple-silicon-local-llm-guide-2026)',
          '[Ollama 최신 버전: 새로운 기능은?](/ko/prompt-bites/ollama-latest-version)',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[Ollama: MLX 미리보기 발표](https://ollama.com/blog/mlx) — 0.19 버전, 벤치마크 수치, M5 지원',
          '[Ollama 릴리스 노트](https://github.com/ollama/ollama/releases) — 0.40.0부터 MLX 기본 적용과 이후 변경',
          '[Ollama 개발 문서](https://github.com/ollama/ollama/blob/main/docs/development.md) — MLX 엔진이 활성화되는 환경',
          '[macOS용 Ollama](https://docs.ollama.com/macos) — 시스템 요구 사항',
          '[mlx-lm 릴리스](https://github.com/ml-explore/mlx-lm/releases)',
          '[LM Studio 문서](https://lmstudio.ai/docs/app) — llama.cpp 및 MLX 모델',
          '[llama.cpp 릴리스](https://github.com/ggml-org/llama.cpp/releases)',
        ],
      },
    },
  },
}
