import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-en.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: Setup and Performance',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan: Context Limit & Setup 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) + Ollama Vulkan: no hard 64K context cap — 64K–96K is safe for a 30B model (~40 GB), 128K+ is memory-bound. Setup, models, tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    current_models_mentioned: ['Llama 3.1 8B', 'Qwen3 14B', 'Qwen3 32B', 'Qwen3-30B-A3B', 'gpt-oss-120b'],
    current_hardware_mentioned: ['Ryzen AI Max 395', 'Ryzen AI Max 385', 'RTX 4090'],
    educationalLevel: 'Intermediate',
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['radeon-6800m-local-llm', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    affiliateDisclosure: true,
    affiliatePage: true,
    audience: 'Linux users with a Ryzen AI Max 395 (Strix Halo) device wanting GPU-accelerated local LLM inference via Ollama Vulkan',
    readTime: '4 min read',
    leadAnswerBlock: 'Yes — Ryzen AI Max 395 (Strix Halo) runs Ollama with GPU acceleration via the Vulkan backend on Linux. Install the standard Ollama binary, verify GPU detection with ollama ps, and set OLLAMA_FLASH_ATTENTION=1 for large-model sessions. The 96 GB unified memory pool lets you run 70B models that are impossible on any single desktop GPU. On context length there is no hard 64K limit — the ceiling is memory: set it with Ollama\'s num_ctx, run a 30B model comfortably at 64K–96K context (~36–45 GB total), and push 128K–200K only when you have the memory to spare (it is memory-bound and slower on Vulkan; a tuned ROCm build is ~3× faster at very long context).',
    intro: 'Strix Halo (Ryzen AI Max 395) is a high-memory APU found in mini PCs and laptops. Its RDNA 3.5 GPU runs Ollama via Vulkan on Linux with no extra drivers — and its 96 GB unified memory is the hardware advantage that makes 70B-class models viable on a single device.',
    toc: [
      { label: 'How to Run Ollama with Vulkan', anchor: '#setup' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Does Strix Halo (Ryzen AI Max) work with Ollama via Vulkan?',
        answer: 'Yes — Ryzen AI Max (Strix Halo, RDNA 3.5) runs Ollama via Vulkan on Linux. With 96 GB unified memory on the MAX 395, it fits Qwen 32B and even Llama 70B Q4_K_M — models no single desktop GPU can hold.',
        bullets: [
          'Linux: Ollama detects Strix Halo Vulkan automatically; set OLLAMA_FLASH_ATTENTION=1 for long context sessions',
          'Ryzen AI Max 395 (96 GB): fits Llama 70B Q4_K_M (~41 GB) and Qwen 32B Q4_K_M (~19 GB) simultaneously in memory',
          'Context: no hard 64K cap — num_ctx sets it; 64K–96K is comfortable on a 30B model, 128K+ is memory-bound and slower on Vulkan',
          'Windows Vulkan path for Strix Halo is experimental; Linux is the stable platform for GPU-accelerated Ollama',
        ],
        updatedDate: '2026-07',
      },
      de: {
        question: 'Funktioniert Strix Halo (Ryzen AI Max) mit Ollama über Vulkan?',
        answer: 'Ja — Ryzen AI Max (Strix Halo, RDNA 3.5) betreibt Ollama über Vulkan unter Linux. Mit 96 GB Unified Memory beim MAX 395 passt Qwen 32B und sogar Llama 70B Q4_K_M — Modelle, die keine einzelne Desktop-GPU aufnehmen kann.',
        bullets: [
          'Linux: Ollama erkennt Strix Halo Vulkan automatisch; OLLAMA_FLASH_ATTENTION=1 für lange Kontextsitzungen setzen',
          'Ryzen AI Max 395 (96 GB): Llama 70B Q4_K_M (~41 GB) und Qwen 32B Q4_K_M (~19 GB) gleichzeitig im Speicher',
          'Windows-Vulkan-Pfad für Strix Halo ist experimentell; Linux ist die stabile Plattform für GPU-beschleunigtes Ollama',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Strix Halo (Ryzen AI Max) fonctionne-t-il avec Ollama via Vulkan ?',
        answer: 'Oui — Ryzen AI Max (Strix Halo, RDNA 3.5) fait tourner Ollama via Vulkan sous Linux. Avec 96 Go de mémoire unifiée sur le MAX 395, il charge Qwen 32B et même Llama 70B Q4_K_M — des modèles qu\'aucun GPU de bureau ne peut contenir.',
        bullets: [
          'Linux : Ollama détecte automatiquement Strix Halo Vulkan ; définissez OLLAMA_FLASH_ATTENTION=1 pour les sessions de long contexte',
          'Ryzen AI Max 395 (96 Go) : charge Llama 70B Q4_K_M (~41 Go) et Qwen 32B Q4_K_M (~19 Go) simultanément',
          'Le chemin Vulkan Windows pour Strix Halo est expérimental ; Linux est la plateforme stable pour Ollama accéléré GPU',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: 'Strix Halo（Ryzen AI Max）はVulkan経由でOllamaと動作しますか？',
        answer: 'はい — Ryzen AI Max（Strix Halo、RDNA 3.5）はLinux上でVulkan経由でOllamaを動作させます。MAX 395の96 GBユニファイドメモリで、Qwen 32BとLlama 70B Q4_K_M（デスクトップGPU単体では不可能）を格納できます。',
        bullets: [
          'Linux：OllamaはStrix Halo Vulkanを自動検出；長いコンテキストセッションにはOLLAMA_FLASH_ATTENTION=1を設定',
          'Ryzen AI Max 395（96 GB）：Llama 70B Q4_K_M（~41 GB）とQwen 32B Q4_K_M（~19 GB）を同時にメモリに格納可能',
          'Windows向けStrix Halo Vulkanパスは実験的；GPU加速Ollamaの安定プラットフォームはLinux',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: 'Strix Halo（Ryzen AI Max）能通过 Vulkan 使用 Ollama 吗？',
        answer: '可以——Ryzen AI Max（Strix Halo，RDNA 3.5）在 Linux 上通过 Vulkan 运行 Ollama。MAX 395 的 96 GB 统一内存可容纳 Qwen 32B 甚至 Llama 70B Q4_K_M——这是任何单块桌面显卡都无法做到的。',
        bullets: [
          'Linux：Ollama 自动检测 Strix Halo Vulkan；长上下文会话请设置 OLLAMA_FLASH_ATTENTION=1',
          'Ryzen AI Max 395（96 GB）：可同时在内存中加载 Llama 70B Q4_K_M（~41 GB）和 Qwen 32B Q4_K_M（~19 GB）',
          'Windows Strix Halo Vulkan 路径为实验性；Linux 是 GPU 加速 Ollama 的稳定平台',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo, 40 RDNA 3.5 CUs, 96 GB LPDDR5X) uses the Vulkan backend in Ollama on Linux — the correct GPU path when ROCm iGPU support is unavailable',
          'The 96 GB unified memory pool is the key advantage: it fits Llama 70B Q4_K_M (~41 GB) — a model that requires multiple desktop GPUs in other setups',
          'Speed on Ryzen AI Max 395: Llama 3.1 8B ~22 tok/s, Qwen3 14B ~13 tok/s, Qwen3 32B ~7 tok/s via Vulkan',
          'Windows support for Strix Halo in Ollama is maturing; Linux via Vulkan is the stable path as of mid-2026',
        ],
      },
      body1: {
        id: 'setup',
        title: 'How to Run Ollama with Vulkan on Strix Halo',
        content: [
          'On Linux, installing the standard Ollama binary is sufficient — it uses llama.cpp with the Vulkan backend, which supports RDNA 3.5 (gfx1151) out of the box. No additional ROCm installation is required for the Vulkan path. Run `curl -fsSL https://ollama.com/install.sh | sh` as usual.',
          'After installation, set the flash attention flag for better memory efficiency on long sessions: `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. This reduces KV-cache memory usage and is particularly important when running 32B+ models that approach the full 96 GB pool.',
          'To verify that Ollama is using the GPU (not CPU), run `ollama ps` while a model is active. The output shows "GPU" in the PROCESSOR column and a non-zero VRAM value. If you see "CPU", the Vulkan backend did not initialize — check that the `vulkan-icd-loader` package is installed on your Linux distribution.',
        ],
        columns: ['Model', 'VRAM at Q4_K_M', 'Speed (MAX 395 Vulkan)', 'Fits 96 GB?'],
        rows: [
          { 'Model': 'Llama 3.1 8B', 'VRAM at Q4_K_M': '4.9 GB', 'Speed (MAX 395 Vulkan)': '~22 tok/s', 'Fits 96 GB?': '✓' },
          { 'Model': 'Qwen3 14B', 'VRAM at Q4_K_M': '9.3 GB', 'Speed (MAX 395 Vulkan)': '~13 tok/s', 'Fits 96 GB?': '✓' },
          { 'Model': 'Qwen3 32B', 'VRAM at Q4_K_M': '19.4 GB', 'Speed (MAX 395 Vulkan)': '~7 tok/s', 'Fits 96 GB?': '✓' },
          { 'Model': 'Llama 3.3 70B', 'VRAM at Q4_K_M': '~41 GB', 'Speed (MAX 395 Vulkan)': '~3 tok/s', 'Fits 96 GB?': '✓' },
          { 'Model': 'Qwen 3 72B', 'VRAM at Q4_K_M': '~43 GB', 'Speed (MAX 395 Vulkan)': '~3 tok/s', 'Fits 96 GB?': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G (Ryzen AI Max 395, 96 GB)',
            productCategory: 'mini-pc',
            label: 'Check Minisforum AI370-G price on Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=ASUS+ROG+NUC+Ryzen+AI+Max',
            productName: 'ASUS ROG NUC (Ryzen AI Max 395)',
            productCategory: 'mini-pc',
            label: 'Check ASUS ROG NUC price on Amazon',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: Memory Wins, Speed Loses',
        content: [
          '<strong>The Ryzen AI Max 395 trades GPU speed for memory capacity.</strong> An RTX 4090 runs Llama 3.1 8B at ~45 tok/s versus ~22 tok/s on Strix Halo Vulkan. For 7B and 14B models, the RTX 4090 is faster. But the RTX 4090 is capped at 24 GB VRAM — Strix Halo MAX 395 holds 96 GB, enabling model sizes that are simply impossible on a desktop GPU.',
          'The practical use case for Strix Halo is running 32B–70B models locally without cloud APIs. Qwen3 32B at Q4_K_M (~19 GB) runs at ~7 tok/s — slow for interactive chat but fine for batch summarization, document processing, or overnight fine-tuning jobs. Llama 3.3 70B at Q4_K_M (~41 GB) is achievable at ~3 tok/s, suitable for high-quality single queries.',
          'On Windows, Ollama for Strix Halo falls back to CPU inference by default as of mid-2026, since ROCm iGPU support for gfx1151 is not yet complete in the official Ollama Windows build. The Vulkan path requires building llama.cpp from source with `-DGGML_VULKAN=ON`. Linux is recommended for GPU-accelerated Strix Halo inference until the Windows ROCm path matures.',
          'Model architecture matters as much as size for real-world speed. Mixture-of-experts (MoE) models like Qwen 3 30B-A3B run at roughly 86 tok/s on Strix Halo Vulkan — dramatically faster than a similarly-sized dense model like Qwen3 32B (~7 tok/s), because only a fraction of parameters activate per token. GPT-OSS 120B, also MoE, runs at roughly 55 tok/s despite its much larger total size. If interactive speed matters more than squeezing in the largest possible dense model, an MoE model is usually the better fit for this hardware.',
          'For comparison with other Apple Silicon APU hardware, see the <a href="/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 for local LLMs</a> bite, which covers the alternative unified-memory approach on macOS.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Strix Halo and Ollama Vulkan',
        faqs: [
          {
            q: 'Does AMD Strix Halo support ROCm in Ollama?',
            a: 'Not fully as of mid-2026. ROCm support for gfx1151 (RDNA 3.5) is in progress but not yet stable in the official Ollama builds. The Vulkan backend is the currently reliable GPU acceleration path on Linux. Check the Ollama GitHub releases page for updates on ROCm iGPU support.',
          },
          {
            q: 'How does Ryzen AI Max 395 handle a 64K context window on Windows with Ollama?',
            a: "Slowly, unless you build the Vulkan backend yourself. On Windows, the official Ollama build falls back to CPU inference for Strix Halo, and CPU inference has no GPU-parallel throughput advantage — a 64K-context session that runs comfortably on Linux/Vulkan (GPU-accelerated) will be meaningfully slower on stock Windows Ollama, since context processing cost scales with context length and CPU can't absorb that the way a GPU backend does. To get GPU-accelerated 64K context performance on Windows, build llama.cpp from source with -DGGML_VULKAN=ON — the manual build, not the default installer. If you need reliable long-context throughput without a custom build, Linux is the stable path.",
          },
          {
            q: 'Can I use Ollama with Strix Halo Vulkan on Windows?',
            a: 'Experimentally, yes. The official Ollama Windows build does not expose the Vulkan backend by default for Strix Halo — it falls back to CPU. You can build llama.cpp from source with -DGGML_VULKAN=ON on Windows to enable it, but this requires a manual build process. Linux is the recommended platform for Strix Halo Vulkan inference.',
          },
          {
            q: 'What is the largest model that fits on Ryzen AI Max 395?',
            a: 'With 96 GB of unified memory, the Ryzen AI Max 395 fits Llama 3.3 70B at Q4_K_M (~41 GB) or Qwen 3 72B at Q4_K_M (~43 GB), each with memory to spare. For very large models, Qwen 3 72B at Q5_K_M (~55 GB) also fits, though speed drops to approximately 2 tok/s. Models requiring over 90 GB (e.g., 70B at Q8_0) exceed the available pool.',
          },
          {
            q: 'What context window can Strix Halo handle in Ollama — is there a 64K limit?',
            a: 'There is no hard 64K-token limit; the ceiling is your unified memory. On a 96 GB Ryzen AI Max 395, a 30B model at Q4_K_M comfortably runs a 64K–96K context (roughly 36–45 GB total for weights plus KV cache). Set the size with Ollama\'s num_ctx parameter (or the OLLAMA_CONTEXT_LENGTH environment variable), and keep OLLAMA_FLASH_ATTENTION=1 to reduce KV-cache memory. You can push 128K–200K, but it becomes memory-bound (~50–70 GB) and prompt processing slows on the Vulkan/RADV backend — a tuned ROCm build is roughly 3× faster at very long context (about 51 vs 17 tok/s prompt processing past ~130K).',
          },
          {
            q: 'How does Strix Halo compare to Mac Studio M4 Ultra for Ollama?',
            a: 'Mac Studio M4 Ultra has 192 GB unified memory and uses Metal acceleration via llama.cpp — significantly faster than Strix Halo Vulkan on a per-token basis (~12 tok/s on 70B Q4_K_M vs ~3 tok/s on Strix Halo). For large-model inference quality and speed, M4 Ultra wins. Strix Halo is competitive only in the 8B–32B range and runs a standard Linux workflow.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Mac Mini M4 for Local LLMs](/prompt-bites/mac-mini-m4-local-llm) — Apple unified-memory alternative to Strix Halo',
          '[Best Mini PC for Local LLM](/prompt-bites/best-mini-pc-for-local-llm) — mini PC comparison with AMD and Apple options',
          '[Best Budget GPUs for Local LLM](/local-llms/best-budget-gpus-local-llm) — discrete GPU options for Linux desktop builds',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-de.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: Einrichtung und Performance',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan: Kontextlimit & Setup 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) + Ollama Vulkan: kein hartes 64K-Kontextlimit — 64K–96K sind sicher für ein 30B-Modell (~40 GB), 128K+ ist speicherbegrenzt. Setup, Modelle, tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'Linux-Nutzer mit einem Ryzen AI Max 395 (Strix Halo) Gerät, die GPU-beschleunigte lokale LLM-Inferenz über Ollama Vulkan einrichten wollen',
    readTime: '4 Min. Lesezeit',
    leadAnswerBlock: 'Ja — Ryzen AI Max 395 (Strix Halo) betreibt Ollama mit GPU-Beschleunigung über das Vulkan-Backend unter Linux. Installieren Sie das Standard-Ollama-Binärprogramm, überprüfen Sie die GPU-Erkennung mit ollama ps und setzen Sie optional OLLAMA_FLASH_ATTENTION=1 für große Modelle. Der 96-GB-Unified-Memory-Pool ermöglicht 70B-Modelle, die auf keiner einzelnen Desktop-GPU möglich sind. Beim Kontext gibt es kein hartes 64K-Limit — die Obergrenze ist der Speicher: Setzen Sie ihn mit Ollamas num_ctx, betreiben Sie ein 30B-Modell komfortabel mit 64K–96K Kontext (~36–45 GB gesamt) und gehen Sie nur auf 128K–200K, wenn Sie Speicher übrig haben (es ist speicherbegrenzt und langsamer auf Vulkan; ein optimierter ROCm-Build ist bei sehr langem Kontext ~3× schneller).',
    intro: 'Strix Halo (Ryzen AI Max 395) ist ein hochspeicheriger APU in Mini-PCs und Laptops. Sein RDNA-3.5-GPU betreibt Ollama über Vulkan unter Linux ohne zusätzliche Treiber — und seine 96 GB Unified Memory sind der Hardware-Vorteil, der 70B-Klasse-Modelle auf einem einzelnen Gerät ermöglicht.',
    toc: [
      { label: 'Ollama mit Vulkan einrichten', anchor: '#setup' },
      { label: 'Strix Halo vs. RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Strix Halo (Ryzen AI Max) mit Ollama über Vulkan?',
        answer: 'Ja — Ryzen AI Max (Strix Halo, RDNA 3.5) betreibt Ollama über Vulkan unter Linux. Mit 96 GB Unified Memory beim MAX 395 passt Qwen 32B und sogar Llama 70B Q4_K_M — Modelle, die keine einzelne Desktop-GPU aufnehmen kann.',
        bullets: [
          'Linux: Ollama erkennt Strix Halo Vulkan automatisch; OLLAMA_FLASH_ATTENTION=1 für lange Kontextsitzungen setzen',
          'Ryzen AI Max 395 (96 GB): Llama 70B Q4_K_M (~41 GB) und Qwen 32B Q4_K_M (~19 GB) gleichzeitig im Speicher',
          'Kontext: kein hartes 64K-Limit — num_ctx legt ihn fest; 64K–96K sind komfortabel bei einem 30B-Modell, 128K+ ist speicherbegrenzt und langsamer auf Vulkan',
          'Windows-Vulkan-Pfad für Strix Halo ist experimentell; Linux ist die stabile Plattform für GPU-beschleunigtes Ollama',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo, 40 RDNA 3.5 CUs, 96 GB LPDDR5X) verwendet das Vulkan-Backend in Ollama unter Linux — der korrekte GPU-Pfad, wenn ROCm-iGPU-Unterstützung nicht verfügbar ist',
          'Der 96 GB große Unified-Memory-Pool ist der entscheidende Vorteil: Er nimmt Llama 70B Q4_K_M (~41 GB) auf — ein Modell, das in anderen Setups mehrere Desktop-GPUs erfordert',
          'Geschwindigkeit auf Ryzen AI Max 395: Llama 3.1 8B ~22 tok/s, Qwen3 14B ~13 tok/s, Qwen3 32B ~7 tok/s via Vulkan',
          'Die Windows-Unterstützung für Strix Halo in Ollama reift; Linux via Vulkan ist der stabile Pfad Stand Mitte 2026',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Ollama mit Vulkan auf Strix Halo einrichten',
        content: [
          'Unter Linux reicht die Installation des Standard-Ollama-Binärprogramms aus — es verwendet llama.cpp mit dem Vulkan-Backend, das RDNA 3.5 (gfx1151) von Haus aus unterstützt. Für den Vulkan-Pfad ist keine zusätzliche ROCm-Installation erforderlich. Führen Sie wie gewohnt `curl -fsSL https://ollama.com/install.sh | sh` aus.',
          'Setzen Sie nach der Installation das Flash-Attention-Flag für bessere Speichereffizienz bei langen Sitzungen: `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. Dies reduziert den KV-Cache-Speicherverbrauch und ist besonders wichtig beim Ausführen von 32B+-Modellen, die an den vollen 96-GB-Pool heranreichen.',
          'Um zu überprüfen, ob Ollama die GPU (und nicht die CPU) verwendet, führen Sie `ollama ps` aus, während ein Modell aktiv ist. Die Ausgabe zeigt "GPU" in der Spalte PROCESSOR und einen von null verschiedenen VRAM-Wert. Wenn Sie "CPU" sehen, wurde das Vulkan-Backend nicht initialisiert — überprüfen Sie, ob das Paket `vulkan-icd-loader` auf Ihrer Linux-Distribution installiert ist.',
        ],
        columns: ['Modell', 'VRAM bei Q4_K_M', 'Geschwindigkeit (MAX 395 Vulkan)', 'Passt in 96 GB?'],
        rows: [
          { 'Modell': 'Llama 3.1 8B', 'VRAM bei Q4_K_M': '4,9 GB', 'Geschwindigkeit (MAX 395 Vulkan)': '~22 tok/s', 'Passt in 96 GB?': '✓' },
          { 'Modell': 'Qwen3 14B', 'VRAM bei Q4_K_M': '9,3 GB', 'Geschwindigkeit (MAX 395 Vulkan)': '~13 tok/s', 'Passt in 96 GB?': '✓' },
          { 'Modell': 'Qwen3 32B', 'VRAM bei Q4_K_M': '19,4 GB', 'Geschwindigkeit (MAX 395 Vulkan)': '~7 tok/s', 'Passt in 96 GB?': '✓' },
          { 'Modell': 'Llama 3.3 70B', 'VRAM bei Q4_K_M': '~41 GB', 'Geschwindigkeit (MAX 395 Vulkan)': '~3 tok/s', 'Passt in 96 GB?': '✓' },
          { 'Modell': 'Qwen 3 72B', 'VRAM bei Q4_K_M': '~43 GB', 'Geschwindigkeit (MAX 395 Vulkan)': '~3 tok/s', 'Passt in 96 GB?': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G (Ryzen AI Max 395, 96 GB)',
            productCategory: 'mini-pc',
            label: 'Minisforum AI370-G Preis bei Amazon.de prüfen',
          },
          {
            url: 'https://www.mindfactory.de/search_result.php?string=Ryzen+AI+Max+395+Mini+PC',
            productName: 'Mini-PC mit Ryzen AI Max 395',
            productCategory: 'mini-pc',
            label: 'Ryzen AI Max 395 Mini-PC bei Mindfactory.de',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs. RTX 4090: Speicher gewinnt, Geschwindigkeit verliert',
        content: [
          '<strong>Der Ryzen AI Max 395 tauscht GPU-Geschwindigkeit gegen Speicherkapazität.</strong> Eine RTX 4090 führt Llama 3.1 8B mit ~45 tok/s aus, gegenüber ~22 tok/s auf Strix Halo Vulkan. Für 7B- und 14B-Modelle ist die RTX 4090 schneller. Aber die RTX 4090 ist auf 24 GB VRAM begrenzt — Strix Halo MAX 395 hält 96 GB, was Modellgrößen ermöglicht, die auf einer Desktop-GPU schlicht unmöglich sind.',
          'Der praktische Anwendungsfall für Strix Halo ist das lokale Ausführen von 32B–70B-Modellen ohne Cloud-APIs. Qwen3 32B bei Q4_K_M (~19 GB) läuft mit ~7 tok/s — langsam für interaktiven Chat, aber geeignet für Batch-Zusammenfassungen, Dokumentenverarbeitung oder nächtliche Fine-Tuning-Jobs. Llama 3.3 70B bei Q4_K_M (~41 GB) ist mit ~3 tok/s erreichbar und eignet sich für hochwertige Einzelabfragen.',
          'Unter Windows fällt Ollama für Strix Halo Stand Mitte 2026 standardmäßig auf CPU-Inferenz zurück, da die ROCm-iGPU-Unterstützung für gfx1151 im offiziellen Ollama-Windows-Build noch nicht abgeschlossen ist. Der Vulkan-Pfad erfordert das Kompilieren von llama.cpp aus dem Quellcode mit `-DGGML_VULKAN=ON`. Linux wird für GPU-beschleunigte Strix-Halo-Inferenz empfohlen, bis der Windows-ROCm-Pfad ausgereift ist.',
          'Die Modellarchitektur zählt für die reale Geschwindigkeit ebenso wie die Größe. Mixture-of-Experts-Modelle (MoE) wie Qwen 3 30B-A3B laufen auf Strix Halo Vulkan mit etwa 86 Tok/s — deutlich schneller als ein ähnlich großes dichtes Modell wie Qwen3 32B (~7 Tok/s), da pro Token nur ein Bruchteil der Parameter aktiv ist. GPT-OSS 120B, ebenfalls MoE, läuft trotz seiner viel größeren Gesamtgröße mit etwa 55 Tok/s. Wenn interaktive Geschwindigkeit wichtiger ist als das größtmögliche dichte Modell unterzubringen, ist ein MoE-Modell für diese Hardware meist die bessere Wahl.',
          'Einen Vergleich mit anderer Apple-Silicon-APU-Hardware finden Sie im <a href="/de/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 für lokale LLMs</a>-Bite, der den alternativen Unified-Memory-Ansatz unter macOS behandelt.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Strix Halo und Ollama Vulkan',
        faqs: [
          {
            q: 'Unterstützt AMD Strix Halo ROCm in Ollama?',
            a: 'Stand Mitte 2026 nicht vollständig. Die ROCm-Unterstützung für gfx1151 (RDNA 3.5) befindet sich in Entwicklung, ist in den offiziellen Ollama-Builds jedoch noch nicht stabil. Das Vulkan-Backend ist der derzeit zuverlässige GPU-Beschleunigungspfad unter Linux. Überprüfen Sie die Ollama-GitHub-Releases-Seite auf Updates zur ROCm-iGPU-Unterstützung.',
          },
          {
            q: 'Wie verhält sich der Ryzen AI Max 395 mit einem 64K-Kontextfenster unter Windows mit Ollama?',
            a: 'Langsam, sofern Sie das Vulkan-Backend nicht selbst kompilieren. Unter Windows fällt der offizielle Ollama-Build für Strix Halo auf CPU-Inferenz zurück, und CPU-Inferenz hat keinen GPU-parallelen Durchsatzvorteil — eine 64K-Kontext-Sitzung, die unter Linux/Vulkan (GPU-beschleunigt) problemlos läuft, wird auf dem Standard-Windows-Ollama spürbar langsamer sein, da die Kosten der Kontextverarbeitung mit der Kontextlänge skalieren und CPU das nicht wie ein GPU-Backend abfangen kann. Um GPU-beschleunigte 64K-Kontext-Performance unter Windows zu erreichen, kompilieren Sie llama.cpp selbst mit -DGGML_VULKAN=ON — den manuellen Build, nicht den Standard-Installer. Wenn Sie zuverlässigen Long-Context-Durchsatz ohne eigenen Build benötigen, ist Linux der stabile Weg.',
          },
          {
            q: 'Kann ich Ollama mit Strix Halo Vulkan unter Windows verwenden?',
            a: 'Experimentell ja. Der offizielle Ollama-Windows-Build macht das Vulkan-Backend für Strix Halo standardmäßig nicht zugänglich — er fällt auf die CPU zurück. Sie können llama.cpp aus dem Quellcode mit -DGGML_VULKAN=ON unter Windows kompilieren, um es zu aktivieren, aber dies erfordert einen manuellen Build-Prozess. Linux ist die empfohlene Plattform für Strix-Halo-Vulkan-Inferenz.',
          },
          {
            q: 'Was ist das größte Modell, das auf Ryzen AI Max 395 passt?',
            a: 'Mit 96 GB Unified Memory nimmt der Ryzen AI Max 395 Llama 3.3 70B bei Q4_K_M (~41 GB) oder Qwen 3 72B bei Q4_K_M (~43 GB) auf, jeweils noch mit Speicherreserve. Für sehr große Modelle passt Qwen 3 72B bei Q5_K_M (~55 GB) ebenfalls, obwohl die Geschwindigkeit auf etwa 2 tok/s sinkt. Modelle, die über 90 GB benötigen (z. B. 70B bei Q8_0), überschreiten den verfügbaren Pool.',
          },
          {
            q: 'Welches Kontextfenster schafft Strix Halo in Ollama — gibt es ein 64K-Limit?',
            a: 'Es gibt kein hartes 64K-Token-Limit; die Obergrenze ist Ihr Unified Memory. Auf einem 96-GB-Ryzen AI Max 395 betreibt ein 30B-Modell bei Q4_K_M bequem einen Kontext von 64K–96K (etwa 36–45 GB gesamt für Gewichte plus KV-Cache). Legen Sie die Größe mit Ollamas num_ctx-Parameter (oder der Umgebungsvariable OLLAMA_CONTEXT_LENGTH) fest und behalten Sie OLLAMA_FLASH_ATTENTION=1 bei, um den KV-Cache-Speicher zu reduzieren. Sie können auf 128K–200K gehen, aber es wird speicherbegrenzt (~50–70 GB) und die Prompt-Verarbeitung verlangsamt sich auf dem Vulkan/RADV-Backend — ein optimierter ROCm-Build ist bei sehr langem Kontext etwa 3× schneller (rund 51 vs. 17 tok/s Prompt-Verarbeitung jenseits von ~130K).',
          },
          {
            q: 'Wie schneidet Strix Halo im Vergleich zu Mac Studio M4 Ultra für Ollama ab?',
            a: 'Mac Studio M4 Ultra verfügt über 192 GB Unified Memory und verwendet Metal-Beschleunigung via llama.cpp — deutlich schneller als Strix Halo Vulkan auf Token-Basis (~12 tok/s bei 70B Q4_K_M vs. ~3 tok/s auf Strix Halo). Für Inferenzqualität und -geschwindigkeit bei großen Modellen gewinnt M4 Ultra. Strix Halo ist nur im 8B–32B-Bereich wettbewerbsfähig und läuft auf einem Standard-Linux-Workflow.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Mac Mini M4 für lokale LLMs](/de/prompt-bites/mac-mini-m4-local-llm) — Apple-Unified-Memory-Alternative zu Strix Halo',
          '[Bester Mini-PC für lokale LLMs](/de/prompt-bites/best-mini-pc-for-local-llm) — Mini-PC-Vergleich mit AMD- und Apple-Optionen',
          '[Beste Budget-GPUs für lokale LLMs](/de/local-llms/best-budget-gpus-local-llm) — diskrete GPU-Optionen für Linux-Desktop-Builds',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-fr.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan : configuration et performances',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan : limite de contexte 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) + Ollama Vulkan : pas de plafond de contexte 64K — 64K–96K sont sûrs pour un modèle 30B (~40 Go), 128K+ est limité par la mémoire. Configuration, modèles, tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'Utilisateurs Linux disposant d\'un Ryzen AI Max 395 (Strix Halo) souhaitant configurer l\'inférence LLM locale accélérée GPU via Ollama Vulkan',
    readTime: '4 min de lecture',
    leadAnswerBlock: 'Oui — Ryzen AI Max 395 (Strix Halo) fait tourner Ollama avec accélération GPU via le backend Vulkan sous Linux. Installez le binaire Ollama standard, vérifiez la détection GPU avec ollama ps et définissez OLLAMA_FLASH_ATTENTION=1 pour les grands modèles. Le pool de 96 Go de mémoire unifiée permet de faire tourner des modèles 70B impossibles sur tout GPU de bureau unique. Côté contexte, il n\'y a pas de limite stricte à 64K — le plafond est la mémoire : définissez-le avec le num_ctx d\'Ollama, faites tourner un modèle 30B confortablement à 64K–96K de contexte (~36–45 Go au total) et ne montez à 128K–200K que si vous avez de la mémoire disponible (c\'est limité par la mémoire et plus lent sur Vulkan ; un build ROCm optimisé est ~3× plus rapide sur un contexte très long).',
    intro: 'Strix Halo (Ryzen AI Max 395) est un APU haute mémoire présent dans les mini PC et laptops. Son GPU RDNA 3.5 fait tourner Ollama via Vulkan sous Linux sans pilotes supplémentaires — et ses 96 Go de mémoire unifiée sont l\'avantage matériel qui rend les modèles de classe 70B viables sur un seul appareil.',
    toc: [
      { label: 'Comment configurer Ollama avec Vulkan', anchor: '#setup' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Strix Halo (Ryzen AI Max) fonctionne-t-il avec Ollama via Vulkan ?',
        answer: 'Oui — Ryzen AI Max (Strix Halo, RDNA 3.5) fait tourner Ollama via Vulkan sous Linux. Avec 96 Go de mémoire unifiée sur le MAX 395, il charge Qwen 32B et même Llama 70B Q4_K_M — des modèles qu\'aucun GPU de bureau ne peut contenir.',
        bullets: [
          'Linux : Ollama détecte automatiquement Strix Halo Vulkan ; définissez OLLAMA_FLASH_ATTENTION=1 pour les sessions de long contexte',
          'Ryzen AI Max 395 (96 Go) : charge Llama 70B Q4_K_M (~41 Go) et Qwen 32B Q4_K_M (~19 Go) simultanément',
          'Contexte : pas de plafond strict à 64K — num_ctx le définit ; 64K–96K sont confortables sur un modèle 30B, 128K+ est limité par la mémoire et plus lent sur Vulkan',
          'Le chemin Vulkan Windows pour Strix Halo est expérimental ; Linux est la plateforme stable pour Ollama accéléré GPU',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo, 40 CU RDNA 3.5, 96 Go LPDDR5X) utilise le backend Vulkan dans Ollama sous Linux — le chemin GPU correct quand la prise en charge ROCm iGPU n\'est pas disponible',
          'Le pool de 96 Go de mémoire unifiée est l\'avantage clé : il accueille Llama 70B Q4_K_M (~41 Go) — un modèle qui nécessite plusieurs GPU de bureau dans d\'autres configurations',
          'Vitesse sur Ryzen AI Max 395 : Llama 3.1 8B ~22 tok/s, Qwen3 14B ~13 tok/s, Qwen3 32B ~7 tok/s via Vulkan',
          'La prise en charge Windows pour Strix Halo dans Ollama est en cours de maturation ; Linux via Vulkan est le chemin stable à mi-2026',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Comment faire tourner Ollama avec Vulkan sur Strix Halo',
        content: [
          'Sous Linux, l\'installation du binaire Ollama standard suffit — il utilise llama.cpp avec le backend Vulkan, qui prend en charge RDNA 3.5 (gfx1151) nativement. Aucune installation ROCm supplémentaire n\'est requise pour le chemin Vulkan. Exécutez `curl -fsSL https://ollama.com/install.sh | sh` comme d\'habitude.',
          'Après l\'installation, définissez le flag flash attention pour une meilleure efficacité mémoire sur les longues sessions : `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. Cela réduit l\'utilisation mémoire du KV-cache et est particulièrement important lors de l\'exécution de modèles 32B+ qui approchent du pool complet de 96 Go.',
          'Pour vérifier qu\'Ollama utilise le GPU (et non le CPU), exécutez `ollama ps` pendant qu\'un modèle est actif. La sortie affiche "GPU" dans la colonne PROCESSOR et une valeur VRAM non nulle. Si vous voyez "CPU", le backend Vulkan n\'a pas été initialisé — vérifiez que le paquet `vulkan-icd-loader` est installé sur votre distribution Linux.',
        ],
        columns: ['Modèle', 'VRAM à Q4_K_M', 'Vitesse (MAX 395 Vulkan)', 'Entre dans 96 Go ?'],
        rows: [
          { 'Modèle': 'Llama 3.1 8B', 'VRAM à Q4_K_M': '4,9 Go', 'Vitesse (MAX 395 Vulkan)': '~22 tok/s', 'Entre dans 96 Go ?': '✓' },
          { 'Modèle': 'Qwen3 14B', 'VRAM à Q4_K_M': '9,3 Go', 'Vitesse (MAX 395 Vulkan)': '~13 tok/s', 'Entre dans 96 Go ?': '✓' },
          { 'Modèle': 'Qwen3 32B', 'VRAM à Q4_K_M': '19,4 Go', 'Vitesse (MAX 395 Vulkan)': '~7 tok/s', 'Entre dans 96 Go ?': '✓' },
          { 'Modèle': 'Llama 3.3 70B', 'VRAM à Q4_K_M': '~41 Go', 'Vitesse (MAX 395 Vulkan)': '~3 tok/s', 'Entre dans 96 Go ?': '✓' },
          { 'Modèle': 'Qwen 3 72B', 'VRAM à Q4_K_M': '~43 Go', 'Vitesse (MAX 395 Vulkan)': '~3 tok/s', 'Entre dans 96 Go ?': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G (Ryzen AI Max 395, 96 Go)',
            productCategory: 'mini-pc',
            label: 'Vérifier le prix du Minisforum AI370-G sur Amazon.fr',
          },
          {
            url: 'https://www.ldlc.com/recherche/Ryzen+AI+Max+395/',
            productName: 'Mini PC Ryzen AI Max 395',
            productCategory: 'mini-pc',
            label: 'Ryzen AI Max 395 mini PC sur LDLC',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090 : la mémoire gagne, la vitesse perd',
        content: [
          '<strong>Le Ryzen AI Max 395 échange la vitesse GPU contre la capacité mémoire.</strong> Une RTX 4090 fait tourner Llama 3.1 8B à ~45 tok/s contre ~22 tok/s sur Strix Halo Vulkan. Pour les modèles 7B et 14B, la RTX 4090 est plus rapide. Mais la RTX 4090 est limitée à 24 Go de VRAM — Strix Halo MAX 395 dispose de 96 Go, permettant des tailles de modèles tout simplement impossibles sur un GPU de bureau.',
          'Le cas d\'usage pratique pour Strix Halo est l\'exécution locale de modèles 32B–70B sans API cloud. Qwen3 32B à Q4_K_M (~19 Go) tourne à ~7 tok/s — lent pour le chat interactif, mais convenable pour la synthèse par lots, le traitement de documents, ou les tâches de fine-tuning nocturnes. Llama 3.3 70B à Q4_K_M (~41 Go) est atteignable à ~3 tok/s, adapté aux requêtes uniques de haute qualité.',
          'Sous Windows, Ollama pour Strix Halo revient par défaut à l\'inférence CPU à mi-2026, la prise en charge ROCm iGPU pour gfx1151 n\'étant pas encore complète dans la version officielle Ollama Windows. Le chemin Vulkan nécessite de compiler llama.cpp depuis les sources avec `-DGGML_VULKAN=ON`. Linux est recommandé pour l\'inférence Strix Halo accélérée GPU jusqu\'à ce que le chemin ROCm Windows soit finalisé.',
          'L\'architecture du modèle compte autant que sa taille pour la vitesse réelle. Les modèles à mélange d\'experts (MoE) comme Qwen 3 30B-A3B tournent à environ 86 tok/s sur Strix Halo Vulkan — nettement plus vite qu\'un modèle dense de taille similaire comme Qwen3 32B (~7 tok/s), car seule une fraction des paramètres s\'active par token. GPT-OSS 120B, également MoE, tourne à environ 55 tok/s malgré une taille totale bien plus grande. Si la vitesse interactive compte plus que faire tenir le plus grand modèle dense possible, un modèle MoE est généralement le meilleur choix pour ce matériel.',
          'Pour une comparaison avec d\'autres matériels APU Apple Silicon, consultez le bite <a href="/fr/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 pour les LLMs locaux</a>, qui couvre l\'approche alternative de mémoire unifiée sur macOS.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Strix Halo et Ollama Vulkan',
        faqs: [
          {
            q: 'AMD Strix Halo prend-il en charge ROCm dans Ollama ?',
            a: 'Pas complètement à mi-2026. La prise en charge ROCm pour gfx1151 (RDNA 3.5) est en cours mais pas encore stable dans les versions officielles d\'Ollama. Le backend Vulkan est le chemin d\'accélération GPU actuellement fiable sous Linux. Consultez la page des releases GitHub d\'Ollama pour les mises à jour sur la prise en charge ROCm iGPU.',
          },
          {
            q: "Comment le Ryzen AI Max 395 gère-t-il une fenêtre de contexte de 64K sous Windows avec Ollama ?",
            a: "Lentement, sauf si vous compilez vous-même le backend Vulkan. Sous Windows, la version officielle d'Ollama bascule sur l'inférence CPU pour Strix Halo, et l'inférence CPU n'a pas l'avantage de débit parallèle du GPU — une session à 64K de contexte qui tourne confortablement sous Linux/Vulkan (accéléré GPU) sera nettement plus lente sur Ollama Windows standard, car le coût de traitement du contexte augmente avec sa longueur et le CPU ne peut pas l'absorber comme un backend GPU. Pour obtenir des performances de contexte 64K accélérées par GPU sous Windows, compilez llama.cpp depuis les sources avec -DGGML_VULKAN=ON — la compilation manuelle, pas l'installateur par défaut. Si vous avez besoin d'un débit fiable en contexte long sans compilation personnalisée, Linux reste la voie stable.",
          },
          {
            q: 'Puis-je utiliser Ollama avec Strix Halo Vulkan sous Windows ?',
            a: 'De manière expérimentale, oui. La version officielle Windows d\'Ollama n\'expose pas le backend Vulkan par défaut pour Strix Halo — elle revient au CPU. Vous pouvez compiler llama.cpp depuis les sources avec -DGGML_VULKAN=ON sous Windows pour l\'activer, mais cela nécessite un processus de compilation manuel. Linux est la plateforme recommandée pour l\'inférence Strix Halo Vulkan.',
          },
          {
            q: 'Quel est le plus grand modèle qui tient sur Ryzen AI Max 395 ?',
            a: 'Avec 96 Go de mémoire unifiée, le Ryzen AI Max 395 accueille Llama 3.3 70B à Q4_K_M (~41 Go) ou Qwen 3 72B à Q4_K_M (~43 Go), chacun avec de la mémoire disponible. Pour les très grands modèles, Qwen 3 72B à Q5_K_M (~55 Go) tient également, bien que la vitesse chute à environ 2 tok/s. Les modèles nécessitant plus de 90 Go (ex. 70B à Q8_0) dépassent le pool disponible.',
          },
          {
            q: 'Quelle fenêtre de contexte Strix Halo gère-t-il dans Ollama — y a-t-il une limite de 64K ?',
            a: 'Il n\'y a pas de limite stricte de 64K tokens ; le plafond est votre mémoire unifiée. Sur un Ryzen AI Max 395 de 96 Go, un modèle 30B en Q4_K_M fait tourner confortablement un contexte de 64K–96K (environ 36–45 Go au total pour les poids plus le KV-cache). Définissez la taille avec le paramètre num_ctx d\'Ollama (ou la variable d\'environnement OLLAMA_CONTEXT_LENGTH) et gardez OLLAMA_FLASH_ATTENTION=1 pour réduire la mémoire du KV-cache. Vous pouvez monter à 128K–200K, mais cela devient limité par la mémoire (~50–70 Go) et le traitement du prompt ralentit sur le backend Vulkan/RADV — un build ROCm optimisé est environ 3× plus rapide sur un contexte très long (environ 51 contre 17 tok/s de traitement du prompt au-delà de ~130K).',
          },
          {
            q: 'Comment Strix Halo se compare-t-il au Mac Studio M4 Ultra pour Ollama ?',
            a: 'Mac Studio M4 Ultra dispose de 192 Go de mémoire unifiée et utilise l\'accélération Metal via llama.cpp — significativement plus rapide que Strix Halo Vulkan en tokens par seconde (~12 tok/s sur 70B Q4_K_M vs ~3 tok/s sur Strix Halo). Pour la qualité et la vitesse d\'inférence sur les grands modèles, M4 Ultra l\'emporte. Strix Halo est compétitif uniquement dans la gamme 8B–32B et fonctionne avec un workflow Linux standard.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Mac Mini M4 pour les LLMs locaux](/fr/prompt-bites/mac-mini-m4-local-llm) — alternative Apple à mémoire unifiée pour Strix Halo',
          '[Meilleur mini PC pour LLM local](/fr/prompt-bites/best-mini-pc-for-local-llm) — comparatif mini PC avec options AMD et Apple',
          '[Meilleures GPU budget pour LLMs locaux](/fr/local-llms/best-budget-gpus-local-llm) — options GPU discrètes pour PC Linux',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-ja.webp',
    title: 'Strix Halo（Ryzen AI Max）+ Ollama Vulkan：セットアップとパフォーマンス',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan：コンテキスト上限と設定 2026',
    metaDescription: 'Strix Halo（Ryzen AI Max+ 395）+ Ollama Vulkan：64Kの固定コンテキスト上限なし — 30Bモデルでは64K–96Kが安全（~40 GB）、128K+はメモリ制約。設定、モデル、tok/s。',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'Ryzen AI Max 395（Strix Halo）搭載デバイスでOllama VulkanによるGPU加速LLM推論を設定したいLinuxユーザー',
    readTime: '4分で読める',
    leadAnswerBlock: 'はい — Ryzen AI Max 395（Strix Halo）はLinux上でVulkanバックエンド経由のGPU加速でOllamaを動作させます。標準のOllamaバイナリをインストールし、ollama psでGPU検出を確認し、大型モデルにはOLLAMA_FLASH_ATTENTION=1を設定してください。96 GBのユニファイドメモリプールにより、デスクトップGPU単体では不可能な70Bモデルが実行できます。コンテキストについては64Kの固定上限はなく、上限はメモリです：Ollamaのnum_ctxで設定し、30Bモデルを64K–96Kコンテキストで快適に実行でき（合計~36–45 GB）、メモリに余裕がある場合のみ128K–200Kまで拡張します（メモリ制約がありVulkanでは低速になります。最適化されたROCmビルドは非常に長いコンテキストで~3倍高速です）。',
    intro: 'Strix Halo（Ryzen AI Max 395）はミニPCやノートPCに搭載される大容量メモリAPUです。RDNA 3.5 GPUは追加ドライバなしでLinux上のOllama VulkanをサポートしてくれているものKの、96 GBユニファイドメモリが1台のデバイスで70Bクラスモデルを可能にするハードウェア上の優位点です。',
    toc: [
      { label: 'Ollama with Vulkanの設定方法', anchor: '#setup' },
      { label: 'Strix Halo対RTX 4090', anchor: '#comparison' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'Strix Halo（Ryzen AI Max）はVulkan経由でOllamaと動作しますか？',
        answer: 'はい — Ryzen AI Max（Strix Halo、RDNA 3.5）はLinux上でVulkan経由でOllamaを動作させます。MAX 395の96 GBユニファイドメモリで、Qwen 32BとLlama 70B Q4_K_M（デスクトップGPU単体では不可能）を格納できます。',
        bullets: [
          'Linux：OllamaはStrix Halo Vulkanを自動検出；長いコンテキストセッションにはOLLAMA_FLASH_ATTENTION=1を設定',
          'Ryzen AI Max 395（96 GB）：Llama 70B Q4_K_M（~41 GB）とQwen 32B Q4_K_M（~19 GB）を同時にメモリに格納可能',
          'コンテキスト：64Kの固定上限なし — num_ctxで設定；30Bモデルでは64K–96Kが快適、128K+はメモリ制約がありVulkanでは低速',
          'Windows向けStrix Halo Vulkanパスは実験的；GPU加速Ollamaの安定プラットフォームはLinux',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395（Strix Halo、40 RDNA 3.5 CU、96 GB LPDDR5X）はLinux上のOllamaでVulkanバックエンドを使用 — ROCm iGPUサポートが利用できない場合の正しいGPUパス',
          '96 GBユニファイドメモリプールが重要な優位点：Llama 70B Q4_K_M（~41 GB）を格納可能 — 他のセットアップでは複数の独立GPUが必要なモデル',
          'Ryzen AI Max 395での速度：Llama 3.1 8B ~22 tok/s、Qwen3 14B ~13 tok/s、Qwen3 32B ~7 tok/s（Vulkan経由）',
          'OllamaにおけるStrix HaloのWindowsサポートは成熟中；2026年半ば時点ではVulkan経由のLinuxが安定したパス',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Strix HaloでOllama with Vulkanを実行する方法',
        content: [
          'Linux上では、標準のOllamaバイナリをインストールするだけで十分です — RDNA 3.5（gfx1151）をすぐにサポートするVulkanバックエンドを使ったllama.cppを使用します。Vulkanパスに追加のROCmインストールは不要です。通常通り`curl -fsSL https://ollama.com/install.sh | sh`を実行してください。',
          'インストール後、長いセッションでのメモリ効率を高めるためにflash attentionフラグを設定します：`OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`。これによりKVキャッシュのメモリ使用量が削減され、96 GBプール全体に近づく32B以上のモデルを実行する際に特に重要です。',
          'OllamaがGPU（CPUではなく）を使用していることを確認するには、モデルが起動中に`ollama ps`を実行します。出力のPROCESSOR列に"GPU"と表示され、VRAMの値がゼロ以外であることを確認してください。"CPU"と表示される場合、Vulkanバックエンドが初期化されていません — お使いのLinuxディストリビューションに`vulkan-icd-loader`パッケージがインストールされているか確認してください。',
        ],
        columns: ['モデル', 'Q4_K_M時のVRAM', '速度（MAX 395 Vulkan）', '96 GBに収まるか？'],
        rows: [
          { 'モデル': 'Llama 3.1 8B', 'Q4_K_M時のVRAM': '4.9 GB', '速度（MAX 395 Vulkan）': '~22 tok/s', '96 GBに収まるか？': '✓' },
          { 'モデル': 'Qwen3 14B', 'Q4_K_M時のVRAM': '9.3 GB', '速度（MAX 395 Vulkan）': '~13 tok/s', '96 GBに収まるか？': '✓' },
          { 'モデル': 'Qwen3 32B', 'Q4_K_M時のVRAM': '19.4 GB', '速度（MAX 395 Vulkan）': '~7 tok/s', '96 GBに収まるか？': '✓' },
          { 'モデル': 'Llama 3.3 70B', 'Q4_K_M時のVRAM': '~41 GB', '速度（MAX 395 Vulkan）': '~3 tok/s', '96 GBに収まるか？': '✓' },
          { 'モデル': 'Qwen 3 72B', 'Q4_K_M時のVRAM': '~43 GB', '速度（MAX 395 Vulkan）': '~3 tok/s', '96 GBに収まるか？': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G（Ryzen AI Max 395、96 GB）',
            productCategory: 'mini-pc',
            label: 'Amazon.co.jpでMinisforum AI370-Gの価格を確認',
          },
          {
            url: 'https://www.dospara.co.jp/search/?category=mini-pc&keyword=Ryzen+AI+Max',
            productName: 'Ryzen AI Max 395搭載ミニPC',
            productCategory: 'mini-pc',
            label: 'ドスパラでRyzen AI Max 395ミニPCを確認',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo対RTX 4090：メモリで勝り、速度で劣る',
        content: [
          '<strong>Ryzen AI Max 395はGPU速度をメモリ容量と交換します。</strong>RTX 4090はLlama 3.1 8Bを~45 tok/sで実行するのに対し、Strix Halo Vulkanでは~22 tok/sです。7Bおよび14BモデルではRTX 4090の方が高速です。しかしRTX 4090は24 GB VRAMに制限されており、Strix Halo MAX 395は96 GBを保有し、デスクトップGPUでは不可能なモデルサイズを実現します。',
          'Strix Haloの実用的なユースケースは、クラウドAPIなしで32B〜70Bモデルをローカルで実行することです。Qwen3 32B（Q4_K_M、~19 GB）は~7 tok/sで動作します — インタラクティブなチャットには遅いですが、バッチ要約、文書処理、または一晩のファインチューニング作業には十分です。Llama 3.3 70B（Q4_K_M、~41 GB）は~3 tok/sで実行可能で、高品質な単発クエリに適しています。',
          'Windowsでは、gfx1151のROCm iGPUサポートが公式OllamaのWindowsビルドでまだ完成していないため、Strix Halo向けOllamaは2026年半ば時点でデフォルトのCPU推論にフォールバックします。VulkanパスはWindowsで`-DGGML_VULKAN=ON`を使ってllama.cppをソースからビルドする必要があります。WindowsのROCmパスが成熟するまでは、GPU加速Strix Halo推論にはLinuxを推奨します。',
          'モデルアーキテクチャは、サイズと同じくらい実際の速度に影響します。Qwen 3 30B-A3BのようなMixture-of-Experts（MoE）モデルは、Strix Halo Vulkan上で約86 tok/sで動作します——同程度のサイズの密なモデルであるQwen3 32B（約7 tok/s）よりはるかに高速です。これはトークンごとに一部のパラメータしか活性化しないためです。同じくMoEのGPT-OSS 120Bも、総サイズがはるかに大きいにもかかわらず約55 tok/sで動作します。可能な限り大きな密なモデルを詰め込むことよりインタラクティブな速度が重要なら、このハードウェアではMoEモデルの方が通常より適しています。',
          'その他のApple Silicon APUハードウェアとの比較については、macOSでの代替ユニファイドメモリアプローチを扱う<a href="/ja/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">ローカルLLM向けMac Mini M4</a>のビットをご覧ください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Strix HaloとOllama Vulkanに関するよくある質問',
        faqs: [
          {
            q: 'AMD Strix HaloはOllamaでROCmをサポートしていますか？',
            a: '2026年半ば時点では完全にはサポートされていません。gfx1151（RDNA 3.5）のROCmサポートは進行中ですが、公式Ollamaビルドではまだ安定していません。VulkanバックエンドがLinux上で現在信頼できるGPU加速パスです。ROCm iGPUサポートの最新情報はOllama GitHubリリースページを確認してください。',
          },
          {
            q: 'Ryzen AI Max 395はWindows上のOllamaで64Kコンテキストウィンドウをどう扱いますか？',
            a: 'Vulkanバックエンドを自分でビルドしない限り、遅くなります。WindowsではStrix Halo用の公式Ollamaビルドは CPU 推論にフォールバックし、CPU推論にはGPU並列によるスループットの優位性がありません。Linux/Vulkan（GPU加速）では快適に動く64Kコンテキストのセッションも、標準のWindows版Ollamaでは大幅に遅くなります。コンテキスト処理のコストはコンテキスト長に比例して増加し、CPUはGPUバックエンドのようにそれを吸収できないためです。WindowsでGPU加速された64Kコンテキスト性能を得るには、-DGGML_VULKAN=ONを付けてllama.cppをソースからビルドしてください（デフォルトのインストーラーではなく手動ビルドです）。カスタムビルドなしで信頼できる長文コンテキストのスループットが必要な場合は、Linuxが安定した選択肢です。',
          },
          {
            q: 'WindowsでStrix Halo VulkanとOllamaを使用できますか？',
            a: '実験的には可能です。公式OllamaのWindowsビルドはStrix HaloのVulkanバックエンドをデフォルトで公開しておらず、CPUにフォールバックします。Windowsで有効にするには-DGGML_VULKAN=ONを付けてllama.cppをソースからビルドできますが、手動ビルドプロセスが必要です。Strix Halo Vulkan推論にはLinuxが推奨プラットフォームです。',
          },
          {
            q: 'Ryzen AI Max 395に収まる最大のモデルは何ですか？',
            a: '96 GBのユニファイドメモリで、Ryzen AI Max 395はLlama 3.3 70B（Q4_K_M、~41 GB）またはQwen 3 72B（Q4_K_M、~43 GB）を格納でき、それぞれメモリに余裕があります。非常に大きなモデルの場合、Qwen 3 72B（Q5_K_M、~55 GB）も収まりますが、速度は約2 tok/sに低下します。90 GB以上が必要なモデル（例：70B at Q8_0）は利用可能なプールを超えます。',
          },
          {
            q: 'Strix HaloはOllamaでどのくらいのコンテキストウィンドウを扱えますか — 64Kの制限はありますか？',
            a: '64Kトークンの固定上限はなく、上限はユニファイドメモリです。96 GBのRyzen AI Max 395では、Q4_K_Mの30Bモデルが64K–96Kコンテキストを快適に実行します（重みとKVキャッシュで合計およそ36–45 GB）。サイズはOllamaのnum_ctxパラメータ（またはOLLAMA_CONTEXT_LENGTH環境変数）で設定し、KVキャッシュのメモリを削減するためにOLLAMA_FLASH_ATTENTION=1を維持してください。128K–200Kまで拡張できますが、メモリ制約（~50–70 GB）となり、Vulkan/RADVバックエンドではプロンプト処理が遅くなります — 最適化されたROCmビルドは非常に長いコンテキストで約3倍高速です（~130K超でプロンプト処理が約51対17 tok/s）。',
          },
          {
            q: 'OllamaにおいてStrix HaloとMac Studio M4 Ultraはどう比較されますか？',
            a: 'Mac Studio M4 Ultraは192 GBのユニファイドメモリを持ち、llama.cpp経由でMetal加速を使用します — トークン毎秒ベースでStrix Halo Vulkanより大幅に高速（70B Q4_K_Mで~12 tok/s対Strix Haloの~3 tok/s）。大型モデルの推論品質と速度ではM4 Ultraが優れています。Strix Haloは8B〜32Bの範囲でのみ競争力があり、標準的なLinuxワークフローで動作します。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[ローカルLLM向けMac Mini M4](/ja/prompt-bites/mac-mini-m4-local-llm) — Strix Haloに代わるAppleユニファイドメモリの選択肢',
          '[ローカルLLMに最適なミニPC](/ja/prompt-bites/best-mini-pc-for-local-llm) — AMDとAppleオプションのミニPC比較',
          '[ローカルLLM向け予算GPUのベスト](/ja/local-llms/best-budget-gpus-local-llm) — Linuxデスクトップ向けの独立GPU選択肢',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-zh.webp',
    title: 'Strix Halo（Ryzen AI Max）+ Ollama Vulkan：配置与性能',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan：上下文上限与配置 2026',
    metaDescription: 'Strix Halo（Ryzen AI Max+ 395）+ Ollama Vulkan：无 64K 硬性上下文上限——30B 模型 64K–96K 安全（~40 GB），128K+ 受内存限制。配置、模型、tok/s。',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: '希望通过 Ollama Vulkan 在 Linux 上配置 GPU 加速本地 LLM 推理的 Ryzen AI Max 395（Strix Halo）设备用户',
    readTime: '4 分钟阅读',
    leadAnswerBlock: '可以——Ryzen AI Max 395（Strix Halo）在 Linux 上通过 Vulkan 后端以 GPU 加速运行 Ollama。安装标准 Ollama 二进制文件，用 ollama ps 验证 GPU 检测，并为大型模型设置 OLLAMA_FLASH_ATTENTION=1。96 GB 统一内存池让您可以运行任何单块桌面显卡都无法支持的 70B 模型。在上下文方面没有 64K 的硬性上限——上限取决于内存：用 Ollama 的 num_ctx 设置，30B 模型可在 64K–96K 上下文下舒适运行（总计 ~36–45 GB），仅在内存有余时才推至 128K–200K（此时受内存限制，在 Vulkan 上更慢；经过调优的 ROCm 构建在超长上下文下约快 3 倍）。',
    intro: 'Strix Halo（Ryzen AI Max 395）是一款搭载于迷你电脑和笔记本中的高内存 APU。其 RDNA 3.5 GPU 无需额外驱动即可在 Linux 上通过 Vulkan 运行 Ollama——96 GB 统一内存是让 70B 级别模型在单台设备上成为可能的硬件优势。',
    toc: [
      { label: '如何使用 Vulkan 运行 Ollama', anchor: '#setup' },
      { label: 'Strix Halo 对比 RTX 4090', anchor: '#comparison' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: 'Strix Halo（Ryzen AI Max）能通过 Vulkan 使用 Ollama 吗？',
        answer: '可以——Ryzen AI Max（Strix Halo，RDNA 3.5）在 Linux 上通过 Vulkan 运行 Ollama。MAX 395 的 96 GB 统一内存可容纳 Qwen 32B 甚至 Llama 70B Q4_K_M——这是任何单块桌面显卡都无法做到的。',
        bullets: [
          'Linux：Ollama 自动检测 Strix Halo Vulkan；长上下文会话请设置 OLLAMA_FLASH_ATTENTION=1',
          'Ryzen AI Max 395（96 GB）：可同时在内存中加载 Llama 70B Q4_K_M（~41 GB）和 Qwen 32B Q4_K_M（~19 GB）',
          '上下文：无 64K 硬性上限——由 num_ctx 设置；30B 模型 64K–96K 舒适，128K+ 受内存限制且在 Vulkan 上更慢',
          'Windows Strix Halo Vulkan 路径为实验性；Linux 是 GPU 加速 Ollama 的稳定平台',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395（Strix Halo，40 个 RDNA 3.5 CU，96 GB LPDDR5X）在 Linux 上通过 Ollama 使用 Vulkan 后端——这是 ROCm iGPU 支持不可用时的正确 GPU 路径',
          '96 GB 统一内存池是关键优势：可容纳 Llama 70B Q4_K_M（~41 GB）——在其他配置中需要多块桌面 GPU 的模型',
          'Ryzen AI Max 395 的速度：Llama 3.1 8B ~22 tok/s，Qwen3 14B ~13 tok/s，Qwen3 32B ~7 tok/s（通过 Vulkan）',
          'Ollama 中 Strix Halo 的 Windows 支持正在成熟；截至 2026 年中，通过 Vulkan 的 Linux 是稳定路径',
        ],
      },
      body1: {
        id: 'setup',
        title: '如何在 Strix Halo 上使用 Vulkan 运行 Ollama',
        content: [
          '在 Linux 上，安装标准 Ollama 二进制文件即可——它使用带有 Vulkan 后端的 llama.cpp，开箱即用支持 RDNA 3.5（gfx1151）。Vulkan 路径无需额外安装 ROCm。像往常一样运行 `curl -fsSL https://ollama.com/install.sh | sh`。',
          '安装后，设置 flash attention 标志以提高长会话的内存效率：`OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`。这减少了 KV 缓存内存用量，在运行接近完整 96 GB 池的 32B 以上模型时尤为重要。',
          '要验证 Ollama 是否在使用 GPU（而非 CPU），在模型运行时执行 `ollama ps`。输出应在 PROCESSOR 列显示"GPU"，VRAM 值不为零。如果显示"CPU"，表示 Vulkan 后端未初始化——检查您的 Linux 发行版是否安装了 `vulkan-icd-loader` 软件包。',
        ],
        columns: ['模型', 'Q4_K_M 时 VRAM', '速度（MAX 395 Vulkan）', '能否放入 96 GB？'],
        rows: [
          { '模型': 'Llama 3.1 8B', 'Q4_K_M 时 VRAM': '4.9 GB', '速度（MAX 395 Vulkan）': '~22 tok/s', '能否放入 96 GB？': '✓' },
          { '模型': 'Qwen3 14B', 'Q4_K_M 时 VRAM': '9.3 GB', '速度（MAX 395 Vulkan）': '~13 tok/s', '能否放入 96 GB？': '✓' },
          { '模型': 'Qwen3 32B', 'Q4_K_M 时 VRAM': '19.4 GB', '速度（MAX 395 Vulkan）': '~7 tok/s', '能否放入 96 GB？': '✓' },
          { '模型': 'Llama 3.3 70B', 'Q4_K_M 时 VRAM': '~41 GB', '速度（MAX 395 Vulkan）': '~3 tok/s', '能否放入 96 GB？': '✓' },
          { '模型': 'Qwen 3 72B', 'Q4_K_M 时 VRAM': '~43 GB', '速度（MAX 395 Vulkan）': '~3 tok/s', '能否放入 96 GB？': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://search.jd.com/Search?keyword=Minisforum+AI370+Ryzen+AI+Max',
            productName: 'Minisforum AI370-G（Ryzen AI Max 395，96 GB）',
            productCategory: 'mini-pc',
            label: '在京东查看 Minisforum AI370-G 价格',
          },
          {
            url: 'https://search.jd.com/Search?keyword=Ryzen+AI+Max+395+迷你电脑',
            productName: 'Ryzen AI Max 395 迷你电脑',
            productCategory: 'mini-pc',
            label: '在京东搜索 Ryzen AI Max 395 迷你电脑',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo 对比 RTX 4090：内存胜，速度败',
        content: [
          '<strong>Ryzen AI Max 395 以 GPU 速度换取内存容量。</strong>RTX 4090 运行 Llama 3.1 8B 约 45 tok/s，而 Strix Halo Vulkan 约 22 tok/s。对于 7B 和 14B 模型，RTX 4090 更快。但 RTX 4090 受限于 24 GB VRAM——Strix Halo MAX 395 拥有 96 GB，可支持桌面 GPU 上根本无法运行的模型规模。',
          'Strix Halo 的实际使用场景是在不依赖云 API 的情况下在本地运行 32B–70B 模型。Qwen3 32B（Q4_K_M，~19 GB）以 ~7 tok/s 运行——对于交互式聊天较慢，但适用于批量摘要、文档处理或整夜微调任务。Llama 3.3 70B（Q4_K_M，~41 GB）可以 ~3 tok/s 运行，适合高质量单次查询。',
          '在 Windows 上，由于 gfx1151 的 ROCm iGPU 支持在官方 Ollama Windows 版本中尚未完成，Strix Halo 的 Ollama 截至 2026 年中默认回退到 CPU 推理。Vulkan 路径需要在 Windows 上使用 `-DGGML_VULKAN=ON` 从源码编译 llama.cpp。建议在 Windows ROCm 路径成熟之前，使用 Linux 进行 GPU 加速的 Strix Halo 推理。',
          '模型架构对实际速度的影响和模型大小一样重要。像 Qwen 3 30B-A3B 这样的混合专家（MoE）模型在 Strix Halo Vulkan 上运行速度约为 86 tok/s——比同等规模的密集模型（如 Qwen3 32B，约 7 tok/s）快得多，因为每个 token 只激活一小部分参数。同样是 MoE 架构的 GPT-OSS 120B，尽管总体规模大得多，运行速度也约为 55 tok/s。如果交互速度比塞入尽可能大的密集模型更重要，MoE 模型通常更适合这类硬件。',
          '与其他 Apple Silicon APU 硬件的比较，请参阅<a href="/zh/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">用于本地 LLM 的 Mac Mini M4</a> 文章，其中介绍了 macOS 上的替代统一内存方案。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 Strix Halo 和 Ollama Vulkan 的快速解答',
        faqs: [
          {
            q: 'AMD Strix Halo 在 Ollama 中支持 ROCm 吗？',
            a: '截至 2026 年中尚不完全支持。gfx1151（RDNA 3.5）的 ROCm 支持正在进行中，但在官方 Ollama 版本中尚未稳定。Vulkan 后端是目前在 Linux 上可靠的 GPU 加速路径。请查看 Ollama GitHub 发布页面获取 ROCm iGPU 支持的更新。',
          },
          {
            q: 'Ryzen AI Max 395 在 Windows 上通过 Ollama 处理 64K 上下文窗口的表现如何？',
            a: '除非你自己编译 Vulkan 后端，否则会很慢。在 Windows 上，官方 Ollama 版本对 Strix Halo 会回退到 CPU 推理，而 CPU 推理没有 GPU 并行的吞吐量优势——在 Linux/Vulkan（GPU 加速）上流畅运行的 64K 上下文会话，在标准 Windows 版 Ollama 上会明显变慢，因为上下文处理成本随上下文长度增长，而 CPU 无法像 GPU 后端那样吸收这一开销。要在 Windows 上获得 GPU 加速的 64K 上下文性能，需要使用 -DGGML_VULKAN=ON 从源码编译 llama.cpp——是手动编译，而非默认安装程序。如果你需要在不自行编译的情况下获得可靠的长上下文吞吐量，Linux 是稳定的选择。',
          },
          {
            q: '我能在 Windows 上使用 Strix Halo Vulkan 运行 Ollama 吗？',
            a: '实验性地可以。官方 Ollama Windows 版本默认不为 Strix Halo 开放 Vulkan 后端——它回退到 CPU。您可以在 Windows 上使用 -DGGML_VULKAN=ON 从源码编译 llama.cpp 来启用它，但这需要手动编译过程。Linux 是 Strix Halo Vulkan 推理的推荐平台。',
          },
          {
            q: 'Ryzen AI Max 395 能容纳的最大模型是什么？',
            a: '拥有 96 GB 统一内存，Ryzen AI Max 395 可容纳 Llama 3.3 70B（Q4_K_M，~41 GB）或 Qwen 3 72B（Q4_K_M，~43 GB），各有剩余内存。对于非常大的模型，Qwen 3 72B（Q5_K_M，~55 GB）也可以放入，但速度降至约 2 tok/s。需要超过 90 GB 的模型（如 70B at Q8_0）超出可用池。',
          },
          {
            q: 'Strix Halo 在 Ollama 中能处理多大的上下文窗口——有 64K 限制吗？',
            a: '没有 64K token 的硬性上限；上限取决于您的统一内存。在 96 GB 的 Ryzen AI Max 395 上，Q4_K_M 的 30B 模型可舒适运行 64K–96K 上下文（权重加 KV 缓存合计约 36–45 GB）。用 Ollama 的 num_ctx 参数（或 OLLAMA_CONTEXT_LENGTH 环境变量）设置大小，并保持 OLLAMA_FLASH_ATTENTION=1 以减少 KV 缓存内存。您可以推至 128K–200K，但会变为受内存限制（~50–70 GB），且提示处理在 Vulkan/RADV 后端上变慢——经过调优的 ROCm 构建在超长上下文下约快 3 倍（超过 ~130K 时提示处理约 51 对比 17 tok/s）。',
          },
          {
            q: 'Strix Halo 与 Mac Studio M4 Ultra 在 Ollama 上如何比较？',
            a: 'Mac Studio M4 Ultra 拥有 192 GB 统一内存，通过 llama.cpp 使用 Metal 加速——每 token 速度显著快于 Strix Halo Vulkan（70B Q4_K_M 约 12 tok/s 对比 Strix Halo 的约 3 tok/s）。在大型模型推理质量和速度方面，M4 Ultra 占优。Strix Halo 仅在 8B–32B 范围内具有竞争力，并运行标准 Linux 工作流。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[用于本地 LLM 的 Mac Mini M4](/zh/prompt-bites/mac-mini-m4-local-llm) — Strix Halo 的苹果统一内存替代方案',
          '[本地 LLM 最佳迷你电脑](/zh/prompt-bites/best-mini-pc-for-local-llm) — AMD 和苹果迷你电脑对比',
          '[本地 LLM 最佳预算 GPU](/zh/local-llms/best-budget-gpus-local-llm) — Linux 桌面构建的独立 GPU 选择',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-pt.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: configuração e desempenho',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan: limite de contexto e config 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) + Ollama Vulkan: sem limite fixo de contexto de 64K — 64K–96K são seguros para um modelo 30B (~40 GB), 128K+ é limitado pela memória. Configuração, modelos, tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'Usuários Linux com um dispositivo Ryzen AI Max 395 (Strix Halo) querendo configurar inferência LLM local com aceleração GPU via Ollama Vulkan',
    readTime: '4 min de leitura',
    leadAnswerBlock: 'Sim — Ryzen AI Max 395 (Strix Halo) executa Ollama com aceleração GPU via o backend Vulkan no Linux. Instale o binário padrão do Ollama, verifique a detecção de GPU com ollama ps e configure OLLAMA_FLASH_ATTENTION=1 para modelos grandes. O pool de 96 GB de memória unificada permite executar modelos 70B impossíveis em qualquer GPU desktop individual. Quanto ao contexto, não há limite fixo de 64K — o teto é a memória: defina-o com o num_ctx do Ollama, execute um modelo 30B confortavelmente com 64K–96K de contexto (~36–45 GB no total) e só avance para 128K–200K quando tiver memória sobrando (é limitado pela memória e mais lento no Vulkan; um build ROCm otimizado é ~3× mais rápido em contexto muito longo).',
    intro: 'Strix Halo (Ryzen AI Max 395) é uma APU de alta memória encontrada em mini PCs e laptops. Sua GPU RDNA 3.5 executa Ollama via Vulkan no Linux sem drivers adicionais — e seus 96 GB de memória unificada são a vantagem de hardware que torna os modelos de classe 70B viáveis em um único dispositivo.',
    toc: [
      { label: 'Como executar Ollama com Vulkan', anchor: '#setup' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Strix Halo (Ryzen AI Max) funciona com Ollama via Vulkan?',
        answer: 'Sim — Ryzen AI Max (Strix Halo, RDNA 3.5) executa Ollama via Vulkan no Linux. Com 96 GB de memória unificada no MAX 395, cabe Qwen 32B e até Llama 70B Q4_K_M — modelos que nenhuma GPU desktop individual consegue armazenar.',
        bullets: [
          'Linux: Ollama detecta automaticamente Strix Halo Vulkan; configure OLLAMA_FLASH_ATTENTION=1 para sessões de contexto longo',
          'Ryzen AI Max 395 (96 GB): cabe Llama 70B Q4_K_M (~41 GB) e Qwen 32B Q4_K_M (~19 GB) simultaneamente na memória',
          'O caminho Vulkan Windows para Strix Halo é experimental; Linux é a plataforma estável para Ollama com aceleração GPU',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo, 40 CU RDNA 3.5, 96 GB LPDDR5X) usa o backend Vulkan no Ollama no Linux — o caminho GPU correto quando o suporte ROCm iGPU não está disponível',
          'O pool de 96 GB de memória unificada é a vantagem principal: cabe Llama 70B Q4_K_M (~41 GB) — um modelo que requer múltiplas GPUs desktop em outras configurações',
          'Velocidade no Ryzen AI Max 395: Llama 3.1 8B ~22 tok/s, Qwen3 14B ~13 tok/s, Qwen3 32B ~7 tok/s via Vulkan',
          'O suporte Windows para Strix Halo no Ollama está amadurecendo; Linux via Vulkan é o caminho estável em meados de 2026',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Como executar Ollama com Vulkan no Strix Halo',
        content: [
          'No Linux, instalar o binário padrão do Ollama é suficiente — ele usa llama.cpp com o backend Vulkan, que suporta RDNA 3.5 (gfx1151) nativamente. Nenhuma instalação adicional de ROCm é necessária para o caminho Vulkan. Execute `curl -fsSL https://ollama.com/install.sh | sh` como de costume.',
          'Após a instalação, defina o flag de flash attention para melhor eficiência de memória em sessões longas: `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. Isso reduz o uso de memória do KV-cache e é particularmente importante ao executar modelos de 32B ou mais que se aproximam do pool completo de 96 GB.',
          'Para verificar se o Ollama está usando a GPU (e não a CPU), execute `ollama ps` enquanto um modelo estiver ativo. A saída mostra "GPU" na coluna PROCESSOR e um valor VRAM diferente de zero. Se você ver "CPU", o backend Vulkan não foi inicializado — verifique se o pacote `vulkan-icd-loader` está instalado na sua distribuição Linux.',
        ],
        columns: ['Modelo', 'VRAM em Q4_K_M', 'Velocidade (MAX 395 Vulkan)', 'Cabe em 96 GB?'],
        rows: [
          { 'Modelo': 'Llama 3.1 8B', 'VRAM em Q4_K_M': '4,9 GB', 'Velocidade (MAX 395 Vulkan)': '~22 tok/s', 'Cabe em 96 GB?': '✓' },
          { 'Modelo': 'Qwen3 14B', 'VRAM em Q4_K_M': '9,3 GB', 'Velocidade (MAX 395 Vulkan)': '~13 tok/s', 'Cabe em 96 GB?': '✓' },
          { 'Modelo': 'Qwen3 32B', 'VRAM em Q4_K_M': '19,4 GB', 'Velocidade (MAX 395 Vulkan)': '~7 tok/s', 'Cabe em 96 GB?': '✓' },
          { 'Modelo': 'Llama 3.3 70B', 'VRAM em Q4_K_M': '~41 GB', 'Velocidade (MAX 395 Vulkan)': '~3 tok/s', 'Cabe em 96 GB?': '✓' },
          { 'Modelo': 'Qwen 3 72B', 'VRAM em Q4_K_M': '~43 GB', 'Velocidade (MAX 395 Vulkan)': '~3 tok/s', 'Cabe em 96 GB?': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G (Ryzen AI Max 395, 96 GB)',
            productCategory: 'mini-pc',
            label: 'Ver preço do Minisforum AI370-G na Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=ASUS+ROG+NUC+Ryzen+AI+Max',
            productName: 'ASUS ROG NUC (Ryzen AI Max 395)',
            productCategory: 'mini-pc',
            label: 'Ver preço do ASUS ROG NUC na Amazon',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: a memória vence, a velocidade perde',
        content: [
          '<strong>O Ryzen AI Max 395 troca velocidade de GPU por capacidade de memória.</strong> Uma RTX 4090 executa Llama 3.1 8B a ~45 tok/s versus ~22 tok/s no Strix Halo Vulkan. Para modelos de 7B e 14B, a RTX 4090 é mais rápida. Mas a RTX 4090 está limitada a 24 GB de VRAM — Strix Halo MAX 395 tem 96 GB, permitindo tamanhos de modelos simplesmente impossíveis em uma GPU desktop.',
          'O caso de uso prático para Strix Halo é executar modelos de 32B–70B localmente sem APIs em nuvem. Qwen3 32B em Q4_K_M (~19 GB) roda a ~7 tok/s — lento para chat interativo, mas adequado para sumarização em lote, processamento de documentos ou trabalhos de fine-tuning noturnos. Llama 3.3 70B em Q4_K_M (~41 GB) é alcançável a ~3 tok/s, adequado para consultas únicas de alta qualidade.',
          'No Windows, Ollama para Strix Halo cai de volta para inferência por CPU por padrão em meados de 2026, pois o suporte ROCm iGPU para gfx1151 ainda não está completo na versão oficial do Ollama Windows. O caminho Vulkan requer compilar llama.cpp do código fonte com `-DGGML_VULKAN=ON`. Linux é recomendado para inferência Strix Halo com aceleração GPU até que o caminho ROCm Windows amadureça.',
          'A arquitetura do modelo importa tanto quanto o tamanho para a velocidade real. Modelos de mistura de especialistas (MoE) como o Qwen 3 30B-A3B rodam a cerca de 86 tok/s no Strix Halo Vulkan — muito mais rápido do que um modelo denso de tamanho semelhante como o Qwen3 32B (~7 tok/s), porque apenas uma fração dos parâmetros é ativada por token. O GPT-OSS 120B, também MoE, roda a cerca de 55 tok/s apesar de seu tamanho total muito maior. Se a velocidade interativa importa mais do que encaixar o maior modelo denso possível, um modelo MoE costuma ser a melhor opção para esse hardware.',
          'Para comparação com outro hardware APU Apple Silicon, veja o bite <a href="/pt/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 para LLMs locais</a>, que cobre a abordagem alternativa de memória unificada no macOS.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Strix Halo e Ollama Vulkan',
        faqs: [
          {
            q: 'AMD Strix Halo suporta ROCm no Ollama?',
            a: 'Não completamente em meados de 2026. O suporte ROCm para gfx1151 (RDNA 3.5) está em desenvolvimento, mas ainda não está estável nas versões oficiais do Ollama. O backend Vulkan é o caminho de aceleração GPU atualmente confiável no Linux. Verifique a página de releases do Ollama no GitHub para atualizações sobre o suporte ROCm iGPU.',
          },
          {
            q: 'Como o Ryzen AI Max 395 lida com uma janela de contexto de 64K no Windows com o Ollama?',
            a: 'Lentamente, a menos que você compile o backend Vulkan você mesmo. No Windows, a versão oficial do Ollama recorre à inferência por CPU para o Strix Halo, e a inferência por CPU não tem a vantagem de throughput paralelo da GPU — uma sessão com contexto de 64K que roda tranquilamente no Linux/Vulkan (acelerado por GPU) será visivelmente mais lenta no Ollama padrão do Windows, já que o custo de processamento do contexto escala com o tamanho do contexto e a CPU não consegue absorver isso como um backend de GPU. Para obter desempenho de contexto de 64K acelerado por GPU no Windows, compile o llama.cpp a partir do código-fonte com -DGGML_VULKAN=ON — a compilação manual, não o instalador padrão. Se você precisa de throughput confiável em contexto longo sem uma compilação personalizada, o Linux é o caminho estável.',
          },
          {
            q: 'Posso usar Ollama com Strix Halo Vulkan no Windows?',
            a: 'De forma experimental, sim. A versão oficial do Ollama Windows não expõe o backend Vulkan por padrão para Strix Halo — ele cai para CPU. Você pode compilar llama.cpp do código fonte com -DGGML_VULKAN=ON no Windows para habilitá-lo, mas isso requer um processo de compilação manual. Linux é a plataforma recomendada para inferência Strix Halo Vulkan.',
          },
          {
            q: 'Qual é o maior modelo que cabe no Ryzen AI Max 395?',
            a: 'Com 96 GB de memória unificada, o Ryzen AI Max 395 cabe Llama 3.3 70B em Q4_K_M (~41 GB) ou Qwen 3 72B em Q4_K_M (~43 GB), cada um com memória sobrando. Para modelos muito grandes, Qwen 3 72B em Q5_K_M (~55 GB) também cabe, embora a velocidade caia para aproximadamente 2 tok/s. Modelos que requerem mais de 90 GB (ex.: 70B em Q8_0) excedem o pool disponível.',
          },
          {
            q: 'Qual janela de contexto o Strix Halo consegue no Ollama — existe um limite de 64K?',
            a: 'Não há limite fixo de 64K tokens; o teto é a sua memória unificada. Em um Ryzen AI Max 395 de 96 GB, um modelo 30B em Q4_K_M roda confortavelmente um contexto de 64K–96K (cerca de 36–45 GB no total, para os pesos mais o KV-cache). Defina o tamanho com o parâmetro num_ctx do Ollama (ou a variável de ambiente OLLAMA_CONTEXT_LENGTH) e mantenha OLLAMA_FLASH_ATTENTION=1 para reduzir a memória do KV-cache. Você pode avançar para 128K–200K, mas isso passa a ser limitado pela memória (~50–70 GB) e o processamento do prompt fica mais lento no backend Vulkan/RADV — um build ROCm otimizado é cerca de 3× mais rápido em contexto muito longo (cerca de 51 contra 17 tok/s de processamento de prompt acima de ~130K).',
          },
          {
            q: 'Como Strix Halo se compara ao Mac Studio M4 Ultra para Ollama?',
            a: 'Mac Studio M4 Ultra tem 192 GB de memória unificada e usa aceleração Metal via llama.cpp — significativamente mais rápido que Strix Halo Vulkan por token (~12 tok/s em 70B Q4_K_M vs ~3 tok/s no Strix Halo). Para qualidade e velocidade de inferência em modelos grandes, M4 Ultra vence. Strix Halo é competitivo apenas na faixa de 8B–32B e roda em um fluxo de trabalho Linux padrão.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[Mac Mini M4 para LLMs locais](/pt/prompt-bites/mac-mini-m4-local-llm) — alternativa Apple de memória unificada ao Strix Halo',
          '[Melhor mini PC para LLM local](/pt/prompt-bites/best-mini-pc-for-local-llm) — comparativo de mini PCs com opções AMD e Apple',
          '[Melhores GPUs econômicas para LLMs locais](/pt/local-llms/best-budget-gpus-local-llm) — opções de GPU discreta para builds Linux desktop',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-es.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: configuración y rendimiento',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan: límite de contexto y config 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) + Ollama Vulkan: sin límite fijo de contexto de 64K — 64K–96K son seguros para un modelo 30B (~40 GB), 128K+ está limitado por la memoria. Configuración, modelos, tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'Usuarios de Linux con un dispositivo Ryzen AI Max 395 (Strix Halo) que quieren configurar inferencia LLM local con aceleración GPU vía Ollama Vulkan',
    readTime: '4 min de lectura',
    leadAnswerBlock: 'Sí — Ryzen AI Max 395 (Strix Halo) ejecuta Ollama con aceleración GPU vía el backend Vulkan en Linux. Instala el binario estándar de Ollama, verifica la detección de GPU con ollama ps y configura OLLAMA_FLASH_ATTENTION=1 para modelos grandes. El pool de 96 GB de memoria unificada permite ejecutar modelos 70B imposibles en cualquier GPU de escritorio individual. En cuanto al contexto, no hay un límite fijo de 64K — el techo es la memoria: defínelo con el num_ctx de Ollama, ejecuta un modelo 30B cómodamente con 64K–96K de contexto (~36–45 GB en total) y solo sube a 128K–200K cuando tengas memoria de sobra (está limitado por la memoria y es más lento en Vulkan; un build ROCm optimizado es ~3× más rápido en contexto muy largo).',
    intro: 'Strix Halo (Ryzen AI Max 395) es una APU de alta memoria que se encuentra en mini PCs y laptops. Su GPU RDNA 3.5 ejecuta Ollama vía Vulkan en Linux sin controladores adicionales — y sus 96 GB de memoria unificada son la ventaja de hardware que hace viables los modelos de clase 70B en un único dispositivo.',
    toc: [
      { label: 'Cómo ejecutar Ollama con Vulkan', anchor: '#setup' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Funciona Strix Halo (Ryzen AI Max) con Ollama vía Vulkan?',
        answer: 'Sí — Ryzen AI Max (Strix Halo, RDNA 3.5) ejecuta Ollama vía Vulkan en Linux. Con 96 GB de memoria unificada en el MAX 395, cabe Qwen 32B e incluso Llama 70B Q4_K_M — modelos que ninguna GPU de escritorio individual puede cargar.',
        bullets: [
          'Linux: Ollama detecta automáticamente Strix Halo Vulkan; configura OLLAMA_FLASH_ATTENTION=1 para sesiones de contexto largo',
          'Ryzen AI Max 395 (96 GB): cabe Llama 70B Q4_K_M (~41 GB) y Qwen 32B Q4_K_M (~19 GB) simultáneamente en memoria',
          'La ruta Vulkan de Windows para Strix Halo es experimental; Linux es la plataforma estable para Ollama con aceleración GPU',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo, 40 CU RDNA 3.5, 96 GB LPDDR5X) usa el backend Vulkan en Ollama en Linux — la ruta GPU correcta cuando el soporte ROCm iGPU no está disponible',
          'El pool de 96 GB de memoria unificada es la ventaja clave: cabe Llama 70B Q4_K_M (~41 GB) — un modelo que requiere múltiples GPU de escritorio en otras configuraciones',
          'Velocidad en Ryzen AI Max 395: Llama 3.1 8B ~22 tok/s, Qwen3 14B ~13 tok/s, Qwen3 32B ~7 tok/s vía Vulkan',
          'El soporte de Windows para Strix Halo en Ollama está madurando; Linux vía Vulkan es la ruta estable a mediados de 2026',
        ],
      },
      body1: {
        id: 'setup',
        title: 'Cómo ejecutar Ollama con Vulkan en Strix Halo',
        content: [
          'En Linux, instalar el binario estándar de Ollama es suficiente — usa llama.cpp con el backend Vulkan, que soporta RDNA 3.5 (gfx1151) de forma nativa. No se requiere instalación adicional de ROCm para la ruta Vulkan. Ejecuta `curl -fsSL https://ollama.com/install.sh | sh` como de costumbre.',
          'Tras la instalación, configura el flag de flash attention para mayor eficiencia de memoria en sesiones largas: `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. Esto reduce el uso de memoria del KV-cache y es especialmente importante al ejecutar modelos de 32B o más que se acercan al pool completo de 96 GB.',
          'Para verificar que Ollama está usando la GPU (y no la CPU), ejecuta `ollama ps` mientras un modelo está activo. La salida muestra "GPU" en la columna PROCESSOR y un valor VRAM distinto de cero. Si ves "CPU", el backend Vulkan no se inicializó — comprueba que el paquete `vulkan-icd-loader` esté instalado en tu distribución Linux.',
        ],
        columns: ['Modelo', 'VRAM en Q4_K_M', 'Velocidad (MAX 395 Vulkan)', '¿Cabe en 96 GB?'],
        rows: [
          { 'Modelo': 'Llama 3.1 8B', 'VRAM en Q4_K_M': '4.9 GB', 'Velocidad (MAX 395 Vulkan)': '~22 tok/s', '¿Cabe en 96 GB?': '✓' },
          { 'Modelo': 'Qwen3 14B', 'VRAM en Q4_K_M': '9.3 GB', 'Velocidad (MAX 395 Vulkan)': '~13 tok/s', '¿Cabe en 96 GB?': '✓' },
          { 'Modelo': 'Qwen3 32B', 'VRAM en Q4_K_M': '19.4 GB', 'Velocidad (MAX 395 Vulkan)': '~7 tok/s', '¿Cabe en 96 GB?': '✓' },
          { 'Modelo': 'Llama 3.3 70B', 'VRAM en Q4_K_M': '~41 GB', 'Velocidad (MAX 395 Vulkan)': '~3 tok/s', '¿Cabe en 96 GB?': '✓' },
          { 'Modelo': 'Qwen 3 72B', 'VRAM en Q4_K_M': '~43 GB', 'Velocidad (MAX 395 Vulkan)': '~3 tok/s', '¿Cabe en 96 GB?': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G (Ryzen AI Max 395, 96 GB)',
            productCategory: 'mini-pc',
            label: 'Ver precio del Minisforum AI370-G en Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=ASUS+ROG+NUC+Ryzen+AI+Max',
            productName: 'ASUS ROG NUC (Ryzen AI Max 395)',
            productCategory: 'mini-pc',
            label: 'Ver precio del ASUS ROG NUC en Amazon',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: la memoria gana, la velocidad pierde',
        content: [
          '<strong>El Ryzen AI Max 395 intercambia velocidad de GPU por capacidad de memoria.</strong> Una RTX 4090 ejecuta Llama 3.1 8B a ~45 tok/s frente a ~22 tok/s en Strix Halo Vulkan. Para modelos de 7B y 14B, la RTX 4090 es más rápida. Pero la RTX 4090 está limitada a 24 GB de VRAM — Strix Halo MAX 395 tiene 96 GB, lo que permite tamaños de modelo imposibles en cualquier GPU de escritorio.',
          'El caso de uso práctico para Strix Halo es ejecutar modelos de 32B–70B localmente sin APIs en la nube. Qwen3 32B en Q4_K_M (~19 GB) corre a ~7 tok/s — lento para chat interactivo, pero válido para resúmenes en lote, procesamiento de documentos o trabajos de fine-tuning nocturnos. Llama 3.3 70B en Q4_K_M (~41 GB) es alcanzable a ~3 tok/s, adecuado para consultas individuales de alta calidad.',
          'En Windows, Ollama para Strix Halo vuelve por defecto a la inferencia por CPU a mediados de 2026, ya que el soporte ROCm iGPU para gfx1151 aún no está completo en la versión oficial de Ollama para Windows. La ruta Vulkan requiere compilar llama.cpp desde el código fuente con `-DGGML_VULKAN=ON`. Se recomienda Linux para inferencia Strix Halo con aceleración GPU hasta que la ruta ROCm de Windows madure.',
          'La arquitectura del modelo importa tanto como el tamaño para la velocidad real. Los modelos de mezcla de expertos (MoE) como Qwen 3 30B-A3B funcionan a unos 86 tok/s en Strix Halo Vulkan — mucho más rápido que un modelo denso de tamaño similar como Qwen3 32B (~7 tok/s), porque solo se activa una fracción de los parámetros por token. GPT-OSS 120B, también MoE, funciona a unos 55 tok/s pese a su tamaño total mucho mayor. Si la velocidad interactiva importa más que encajar el modelo denso más grande posible, un modelo MoE suele ser la mejor opción para este hardware.',
          'Para comparar con otro hardware APU Apple Silicon, consulta el bite <a href="/es/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 para LLMs locales</a>, que cubre el enfoque alternativo de memoria unificada en macOS.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Strix Halo y Ollama Vulkan',
        faqs: [
          {
            q: '¿AMD Strix Halo soporta ROCm en Ollama?',
            a: 'No completamente a mediados de 2026. El soporte ROCm para gfx1151 (RDNA 3.5) está en desarrollo pero aún no es estable en las versiones oficiales de Ollama. El backend Vulkan es la ruta de aceleración GPU actualmente fiable en Linux. Consulta la página de releases de Ollama en GitHub para actualizaciones sobre el soporte ROCm iGPU.',
          },
          {
            q: '¿Cómo maneja el Ryzen AI Max 395 una ventana de contexto de 64K en Windows con Ollama?',
            a: 'Con lentitud, a menos que compiles tú mismo el backend Vulkan. En Windows, la versión oficial de Ollama recurre a la inferencia por CPU para Strix Halo, y la inferencia por CPU no tiene la ventaja de rendimiento paralelo de la GPU: una sesión con contexto de 64K que funciona con fluidez en Linux/Vulkan (acelerado por GPU) será notablemente más lenta en el Ollama estándar de Windows, ya que el coste de procesar el contexto escala con su longitud y la CPU no puede absorberlo como lo hace un backend de GPU. Para obtener rendimiento de contexto de 64K acelerado por GPU en Windows, compila llama.cpp desde el código fuente con -DGGML_VULKAN=ON — la compilación manual, no el instalador por defecto. Si necesitas un rendimiento fiable en contexto largo sin compilar nada, Linux es la vía estable.',
          },
          {
            q: '¿Puedo usar Ollama con Strix Halo Vulkan en Windows?',
            a: 'De forma experimental, sí. La versión oficial de Ollama para Windows no expone el backend Vulkan por defecto para Strix Halo — vuelve a la CPU. Puedes compilar llama.cpp desde el código fuente con -DGGML_VULKAN=ON en Windows para habilitarlo, pero esto requiere un proceso de compilación manual. Linux es la plataforma recomendada para inferencia Strix Halo Vulkan.',
          },
          {
            q: '¿Cuál es el modelo más grande que cabe en Ryzen AI Max 395?',
            a: 'Con 96 GB de memoria unificada, el Ryzen AI Max 395 carga Llama 3.3 70B en Q4_K_M (~41 GB) o Qwen 3 72B en Q4_K_M (~43 GB), cada uno con memoria disponible. Para modelos muy grandes, Qwen 3 72B en Q5_K_M (~55 GB) también cabe, aunque la velocidad baja a aproximadamente 2 tok/s. Los modelos que requieren más de 90 GB (p. ej., 70B en Q8_0) superan el pool disponible.',
          },
          {
            q: '¿Qué ventana de contexto maneja Strix Halo en Ollama — hay un límite de 64K?',
            a: 'No hay un límite fijo de 64K tokens; el techo es tu memoria unificada. En un Ryzen AI Max 395 de 96 GB, un modelo 30B en Q4_K_M ejecuta cómodamente un contexto de 64K–96K (aproximadamente 36–45 GB en total para los pesos más el KV-cache). Define el tamaño con el parámetro num_ctx de Ollama (o la variable de entorno OLLAMA_CONTEXT_LENGTH) y mantén OLLAMA_FLASH_ATTENTION=1 para reducir la memoria del KV-cache. Puedes subir a 128K–200K, pero pasa a estar limitado por la memoria (~50–70 GB) y el procesamiento del prompt se ralentiza en el backend Vulkan/RADV — un build ROCm optimizado es aproximadamente 3× más rápido en contexto muy largo (alrededor de 51 frente a 17 tok/s de procesamiento de prompt más allá de ~130K).',
          },
          {
            q: '¿Cómo se compara Strix Halo con Mac Studio M4 Ultra para Ollama?',
            a: 'Mac Studio M4 Ultra tiene 192 GB de memoria unificada y usa aceleración Metal vía llama.cpp — significativamente más rápido que Strix Halo Vulkan por token (~12 tok/s en 70B Q4_K_M frente a ~3 tok/s en Strix Halo). Para calidad y velocidad de inferencia en modelos grandes, M4 Ultra gana. Strix Halo solo es competitivo en el rango de 8B–32B y funciona con un flujo de trabajo Linux estándar.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[Mac Mini M4 para LLMs locales](/es/prompt-bites/mac-mini-m4-local-llm) — alternativa Apple de memoria unificada a Strix Halo',
          '[Mejor mini PC para LLM local](/es/prompt-bites/best-mini-pc-for-local-llm) — comparativa de mini PCs con opciones AMD y Apple',
          '[Mejores GPU económicas para LLMs locales](/es/local-llms/best-budget-gpus-local-llm) — opciones de GPU discreta para builds Linux de escritorio',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-ar.webp',
    title: '⁨Strix Halo⁩ (⁨Ryzen AI Max⁩) + ⁨Ollama Vulkan⁩: الإعداد والأداء',
    dateModified: '2026-08-29',
    seoTitle: '⁨Strix Halo Ollama Vulkan⁩: حد السياق والإعداد ⁨2026⁩',
    metaDescription: '⁨Strix Halo⁩ (⁨Ryzen AI Max+ 395⁩) + ⁨Ollama Vulkan⁩: لا حد ثابت للسياق عند ⁨64K⁩ — نطاق ⁨64K–96K⁩ آمن لنموذج ⁨30B⁩ (~⁨40 GB⁩)، و⁨128K+⁩ محدود بالذاكرة. الإعداد والنماذج و⁨tok/s⁩.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'مستخدمو Linux مع جهاز Ryzen AI Max 395 (Strix Halo) الراغبون في إعداد استنتاج نماذج اللغة المحلية بتسريع GPU عبر Ollama Vulkan',
    readTime: 'قراءة 4 دقائق',
    leadAnswerBlock: 'نعم — Ryzen AI Max 395 (Strix Halo) يشغّل Ollama بتسريع GPU عبر الواجهة الخلفية Vulkan على Linux. ثبّت ملف Ollama القياسي، تحقق من اكتشاف GPU بـ ollama ps وضع OLLAMA_FLASH_ATTENTION=1 للنماذج الكبيرة. تتيح قدرة 96 GB من الذاكرة الموحدة تشغيل نماذج 70B المستحيلة على أي GPU مكتبية منفردة. أما بالنسبة للسياق فلا يوجد حد ثابت عند 64K — السقف هو الذاكرة: اضبطه بـ num_ctx في Ollama، وشغّل نموذج 30B بأريحية بسياق 64K–96K (~36–45 GB إجمالًا)، ولا ترتفع إلى 128K–200K إلا حين تتوفر ذاكرة فائضة (فهو محدود بالذاكرة وأبطأ على Vulkan؛ وبناء ROCm المُحسَّن أسرع بنحو 3× في السياق الطويل جدًا).',
    intro: 'Strix Halo (Ryzen AI Max 395) وحدة معالجة متقدمة عالية الذاكرة موجودة في أجهزة الحاسوب المصغرة والحواسيب المحمولة. تشغّل وحدة GPU RDNA 3.5 فيها Ollama عبر Vulkan على Linux بدون تعريفات إضافية — وتُعدّ 96 GB من الذاكرة الموحدة الميزة الجوهرية التي تجعل نماذج فئة 70B عملية على جهاز واحد.',
    toc: [
      { label: 'كيفية تشغيل Ollama مع Vulkan', anchor: '#setup' },
      { label: 'Strix Halo مقابل RTX 4090', anchor: '#comparison' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Strix Halo (Ryzen AI Max) مع Ollama عبر Vulkan؟',
        answer: 'نعم — Ryzen AI Max (Strix Halo، RDNA 3.5) يشغّل Ollama عبر Vulkan على Linux. بـ 96 GB من الذاكرة الموحدة في MAX 395، يتسع Qwen 32B وحتى Llama 70B Q4_K_M — نماذج لا تستطيع أي GPU مكتبية منفردة تحميلها.',
        bullets: [
          'Linux: Ollama يكتشف Strix Halo Vulkan تلقائيًا؛ ضع OLLAMA_FLASH_ATTENTION=1 لجلسات السياق الطويل',
          'Ryzen AI Max 395 (96 GB): يتسع Llama 70B Q4_K_M (~41 GB) و Qwen 32B Q4_K_M (~19 GB) في الذاكرة في نفس الوقت',
          'مسار Vulkan على Windows لـ Strix Halo تجريبي؛ Linux هي المنصة المستقرة لـ Ollama بتسريع GPU',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo، 40 CU RDNA 3.5، 96 GB LPDDR5X) يستخدم الواجهة الخلفية Vulkan في Ollama على Linux — المسار الصحيح لـ GPU حين لا يتوفر دعم ROCm iGPU',
          'قدرة 96 GB من الذاكرة الموحدة هي الميزة الرئيسية: يتسع Llama 70B Q4_K_M (~41 GB) — نموذج يتطلب عدة GPU مكتبية في إعدادات أخرى',
          'السرعة على Ryzen AI Max 395: Llama 3.1 8B ~22 tok/s، Qwen3 14B ~13 tok/s، Qwen3 32B ~7 tok/s عبر Vulkan',
          'دعم Windows لـ Strix Halo في Ollama في طور النضج؛ Linux عبر Vulkan هو المسار المستقر في منتصف 2026',
        ],
      },
      body1: {
        id: 'setup',
        title: 'كيفية تشغيل Ollama مع Vulkan على Strix Halo',
        content: [
          'على Linux، يكفي تثبيت الملف القياسي لـ Ollama — يستخدم llama.cpp مع الواجهة الخلفية Vulkan التي تدعم RDNA 3.5 (gfx1151) بشكل أصلي. لا يلزم تثبيت ROCm إضافي لمسار Vulkan. نفّذ `curl -fsSL https://ollama.com/install.sh | sh` كالمعتاد.',
          'بعد التثبيت، ضع خاصية flash attention لكفاءة ذاكرة أعلى في الجلسات الطويلة: `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. هذا يقلل استخدام ذاكرة KV-cache وهو مهم بشكل خاص عند تشغيل نماذج 32B أو أكبر التي تقترب من مجمع الـ 96 GB الكامل.',
          'للتحقق من أن Ollama يستخدم GPU (وليس وحدة المعالجة المركزية)، نفّذ `ollama ps` أثناء نشاط نموذج. تُظهر المخرجات "GPU" في عمود PROCESSOR وقيمة VRAM غير صفرية. إذا رأيت "CPU"، فإن الواجهة الخلفية Vulkan لم تُهيأ — تأكد من تثبيت حزمة `vulkan-icd-loader` في توزيعة Linux الخاصة بك.',
        ],
        columns: ['الطراز', 'VRAM بتحديد Q4_K_M', 'السرعة (MAX 395 Vulkan)', 'هل يتناسب مع 96 GB؟'],
        rows: [
          { 'الطراز': 'Llama 3.1 8B', 'VRAM بتحديد Q4_K_M': '4.9 GB', 'السرعة (MAX 395 Vulkan)': '~22 tok/s', 'هل يتناسب مع 96 GB؟': '✓' },
          { 'الطراز': 'Qwen3 14B', 'VRAM بتحديد Q4_K_M': '9.3 GB', 'السرعة (MAX 395 Vulkan)': '~13 tok/s', 'هل يتناسب مع 96 GB؟': '✓' },
          { 'الطراز': 'Qwen3 32B', 'VRAM بتحديد Q4_K_M': '19.4 GB', 'السرعة (MAX 395 Vulkan)': '~7 tok/s', 'هل يتناسب مع 96 GB؟': '✓' },
          { 'الطراز': 'Llama 3.3 70B', 'VRAM بتحديد Q4_K_M': '~41 GB', 'السرعة (MAX 395 Vulkan)': '~3 tok/s', 'هل يتناسب مع 96 GB؟': '✓' },
          { 'الطراز': 'Qwen 3 72B', 'VRAM بتحديد Q4_K_M': '~43 GB', 'السرعة (MAX 395 Vulkan)': '~3 tok/s', 'هل يتناسب مع 96 GB؟': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'جهاز Minisforum AI370-G (Ryzen AI Max 395, 96 GB)',
            productCategory: 'mini-pc',
            label: 'تحقق من سعر Minisforum AI370-G على Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=ASUS+ROG+NUC+Ryzen+AI+Max',
            productName: 'جهاز ASUS ROG NUC (Ryzen AI Max 395)',
            productCategory: 'mini-pc',
            label: 'تحقق من سعر ASUS ROG NUC على Amazon',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo مقابل RTX 4090: الذاكرة تفوز، السرعة تخسر',
        content: [
          '<strong>يُقايض Ryzen AI Max 395 سرعة GPU بسعة الذاكرة.</strong> تشغّل RTX 4090 نموذج Llama 3.1 8B بـ ~45 tok/s مقابل ~22 tok/s على Strix Halo Vulkan. للنماذج 7B و 14B، RTX 4090 أسرع. لكن RTX 4090 محدودة بـ 24 GB VRAM — Strix Halo MAX 395 يمتلك 96 GB، مما يتيح أحجام نماذج مستحيلة على أي GPU مكتبية.',
          'الحالة الاستخدامية العملية لـ Strix Halo هي تشغيل نماذج 32B–70B محليًا بدون واجهات API سحابية. يعمل Qwen3 32B بـ Q4_K_M (~19 GB) بـ ~7 tok/s — بطيء للدردشة التفاعلية، لكن كافٍ للتلخيص الدفعي ومعالجة المستندات أو مهام الضبط الدقيق الليلية. يمكن الوصول إلى Llama 3.3 70B بـ Q4_K_M (~41 GB) بـ ~3 tok/s، مناسب للاستعلامات الفردية عالية الجودة.',
          'على Windows، يتراجع Ollama لـ Strix Halo إلى استنتاج وحدة المعالجة المركزية افتراضيًا في منتصف 2026، إذ إن دعم ROCm iGPU لـ gfx1151 لم يكتمل بعد في إصدار Ollama الرسمي لـ Windows. يتطلب مسار Vulkan تجميع llama.cpp من المصدر بـ `-DGGML_VULKAN=ON`. يُنصح باستخدام Linux لاستنتاج Strix Halo بتسريع GPU حتى ينضج مسار ROCm على Windows.',
          'تؤثر بنية النموذج على السرعة الفعلية بقدر تأثير الحجم. تعمل نماذج خليط الخبراء (MoE) مثل Qwen 3 30B-A3B بسرعة تبلغ نحو 86 رمزًا/ثانية على Strix Halo عبر Vulkan — أسرع بكثير من نموذج كثيف بحجم مماثل مثل Qwen3 32B (~7 رموز/ثانية)، لأن جزءًا فقط من المعاملات يُفعَّل لكل رمز. يعمل GPT-OSS 120B، وهو أيضًا من نوع MoE، بسرعة نحو 55 رمزًا/ثانية رغم حجمه الإجمالي الأكبر بكثير. إذا كانت السرعة التفاعلية أهم من استيعاب أكبر نموذج كثيف ممكن، فإن نموذج MoE عادةً ما يكون الخيار الأفضل لهذا الجهاز.',
          'للمقارنة مع أجهزة APU Silicon من Apple، راجع <a href="/ar/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 لنماذج اللغة المحلية</a>، الذي يغطي النهج البديل للذاكرة الموحدة على macOS.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول Strix Halo و Ollama Vulkan',
        faqs: [
          {
            q: 'هل تدعم AMD Strix Halo روكم ROCm في Ollama؟',
            a: 'ليس بشكل كامل في منتصف 2026. دعم ROCm لـ gfx1151 (RDNA 3.5) قيد التطوير لكنه لم يستقر بعد في إصدارات Ollama الرسمية. الواجهة الخلفية Vulkan هي مسار تسريع GPU الموثوق حاليًا على Linux. راجع صفحة releases في Ollama على GitHub للتحديثات حول دعم ROCm iGPU.',
          },
          {
            q: 'كيف يتعامل Ryzen AI Max 395 مع نافذة سياق 64K على Windows باستخدام Ollama؟',
            a: 'ببطء، ما لم تُجمّع الواجهة الخلفية Vulkan بنفسك. على Windows، يرجع إصدار Ollama الرسمي إلى الاستدلال عبر وحدة المعالجة المركزية (CPU) لـ Strix Halo، ولا يتمتع الاستدلال عبر CPU بميزة الإنتاجية المتوازية لوحدة معالجة الرسوميات (GPU) — جلسة بسياق 64K تعمل بسلاسة على Linux/Vulkan (المُسرَّع بواسطة GPU) ستكون أبطأ بشكل ملحوظ على Ollama القياسي لـ Windows، لأن تكلفة معالجة السياق تتزايد مع طول السياق ولا تستطيع وحدة المعالجة المركزية استيعاب ذلك كما تفعل الواجهة الخلفية لوحدة معالجة الرسوميات. للحصول على أداء سياق 64K مُسرَّع بواسطة GPU على Windows، جمِّع llama.cpp من المصدر باستخدام -DGGML_VULKAN=ON — أي التجميع اليدوي، وليس المُثبِّت الافتراضي. إذا كنت بحاجة إلى إنتاجية موثوقة للسياق الطويل دون تجميع مخصص، فإن Linux هو المسار المستقر.',
          },
          {
            q: 'هل يمكنني استخدام Ollama مع Strix Halo Vulkan على Windows؟',
            a: 'بشكل تجريبي نعم. إصدار Ollama الرسمي لـ Windows لا يُظهر الواجهة الخلفية Vulkan افتراضيًا لـ Strix Halo — يتراجع إلى وحدة المعالجة المركزية. يمكنك تجميع llama.cpp من المصدر بـ -DGGML_VULKAN=ON على Windows لتفعيله، لكن هذا يتطلب عملية تجميع يدوية. Linux هي المنصة الموصى بها لاستنتاج Strix Halo Vulkan.',
          },
          {
            q: 'ما أكبر نموذج يتسع في Ryzen AI Max 395؟',
            a: 'بـ 96 GB من الذاكرة الموحدة، يستوعب Ryzen AI Max 395 نموذج Llama 3.3 70B بـ Q4_K_M (~41 GB) أو Qwen 3 72B بـ Q4_K_M (~43 GB)، كل منهما مع ذاكرة متبقية. للنماذج الأكبر جدًا، يتسع Qwen 3 72B بـ Q5_K_M (~55 GB) أيضًا، وإن انخفضت السرعة إلى حوالي 2 tok/s. تتجاوز النماذج التي تتطلب أكثر من 90 GB (مثل 70B بـ Q8_0) المجمع المتاح.',
          },
          {
            q: 'ما نافذة السياق التي يتحملها Strix Halo في Ollama — هل هناك حد 64K؟',
            a: 'لا يوجد حد ثابت عند 64K رمز؛ السقف هو ذاكرتك الموحدة. على Ryzen AI Max 395 بسعة 96 GB، يشغّل نموذج 30B بـ Q4_K_M سياق 64K–96K بأريحية (نحو 36–45 GB إجمالًا للأوزان مع KV-cache). اضبط الحجم بمعامل num_ctx في Ollama (أو متغير البيئة OLLAMA_CONTEXT_LENGTH) وأبقِ OLLAMA_FLASH_ATTENTION=1 لتقليل ذاكرة KV-cache. يمكنك الارتفاع إلى 128K–200K، لكنه يصبح محدودًا بالذاكرة (~50–70 GB) وتتباطأ معالجة الموجّه على الواجهة الخلفية Vulkan/RADV — وبناء ROCm المُحسَّن أسرع بنحو 3× في السياق الطويل جدًا (نحو 51 مقابل 17 tok/s لمعالجة الموجّه بعد ~130K).',
          },
          {
            q: 'كيف يُقارَن Strix Halo بـ Mac Studio M4 Ultra لـ Ollama؟',
            a: 'يمتلك Mac Studio M4 Ultra ذاكرة موحدة بحجم 192 GB ويستخدم تسريع Metal عبر llama.cpp — أسرع بشكل ملحوظ من Strix Halo Vulkan لكل رمز (~12 tok/s على 70B Q4_K_M مقابل ~3 tok/s على Strix Halo). في جودة وسرعة استنتاج النماذج الكبيرة، يفوز M4 Ultra. Strix Halo تنافسي فقط في نطاق 8B–32B ويعمل بسير عمل Linux قياسي.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[Mac Mini M4 لنماذج اللغة المحلية](/ar/prompt-bites/mac-mini-m4-local-llm) — البديل الأحادي من Apple بذاكرة موحدة لـ Strix Halo',
          '[أفضل حاسوب مصغر لنماذج اللغة المحلية](/ar/prompt-bites/best-mini-pc-for-local-llm) — مقارنة الحواسيب المصغرة بخيارات AMD و Apple',
          '[أفضل GPU اقتصادية لنماذج اللغة المحلية](/ar/local-llms/best-budget-gpus-local-llm) — خيارات GPU منفصلة لبنية Linux المكتبية',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/strix-halo-ollama-vulkan-overview-hero-ko.webp',
    title: 'Strix Halo (Ryzen AI Max) + Ollama Vulkan: 설정 및 성능',
    dateModified: '2026-08-29',
    seoTitle: 'Strix Halo Ollama Vulkan: 컨텍스트 한도 및 설정 2026',
    metaDescription: 'Strix Halo (Ryzen AI Max+ 395) + Ollama Vulkan: 고정 64K 컨텍스트 한도 없음 — 30B 모델은 64K–96K가 안전(~40 GB), 128K+는 메모리 제약. 설정, 모델, tok/s.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-26',
    affiliateDisclosure: true,
    audience: 'Linux를 사용하는 Ryzen AI Max 395 (Strix Halo) 기기 소유자로서 Ollama Vulkan을 통한 GPU 가속 로컬 LLM 추론을 설정하려는 사용자',
    readTime: '4분 분량',
    targetKeywords: [
      'Strix Halo Ollama 설정',
      'Ryzen AI Max Vulkan LLM',
      'Strix Halo 로컬 AI 모델',
      'Ryzen AI Max 395 LLM 추론',
      'Ollama Vulkan Linux AMD APU',
    ],
    leadAnswerBlock: '예 — Ryzen AI Max 395 (Strix Halo)는 Linux에서 Vulkan 백엔드를 통해 GPU 가속으로 Ollama를 실행합니다. 표준 Ollama 바이너리를 설치하고, ollama ps로 GPU 감지를 확인한 후, 대형 모델 세션에는 OLLAMA_FLASH_ATTENTION=1을 설정하십시오. 96 GB 통합 메모리 풀을 통해 단일 데스크톱 GPU로는 불가능한 70B 모델을 실행할 수 있습니다. 컨텍스트에는 고정 64K 한도가 없으며 상한은 메모리입니다: Ollama의 num_ctx로 설정하고, 30B 모델을 64K–96K 컨텍스트에서 편안하게 실행하며(총 ~36–45 GB), 메모리 여유가 있을 때만 128K–200K로 올리십시오(메모리 제약이 있고 Vulkan에서 더 느립니다. 튜닝된 ROCm 빌드는 매우 긴 컨텍스트에서 약 3배 빠릅니다).',
    intro: 'Strix Halo (Ryzen AI Max 395)는 미니 PC와 노트북에서 발견되는 고메모리 APU입니다. RDNA 3.5 GPU는 추가 드라이버 없이 Linux에서 Vulkan을 통해 Ollama를 실행합니다. 96 GB 통합 메모리는 단일 기기에서 70B급 모델을 실현 가능하게 하는 핵심 하드웨어 강점입니다.',
    toc: [
      { label: 'Vulkan으로 Ollama 실행하는 방법', anchor: '#setup' },
      { label: 'Strix Halo vs RTX 4090', anchor: '#comparison' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽기', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'Strix Halo (Ryzen AI Max)는 Vulkan을 통해 Ollama와 작동합니까?',
        answer: '예 — Ryzen AI Max (Strix Halo, RDNA 3.5)는 Linux에서 Vulkan을 통해 Ollama를 실행합니다. MAX 395의 96 GB 통합 메모리로 Qwen 32B와 Llama 70B Q4_K_M도 로드할 수 있습니다. 이는 단일 데스크톱 GPU로는 불가능한 모델입니다.',
        bullets: [
          'Linux: Ollama가 Strix Halo Vulkan을 자동으로 감지합니다. 긴 컨텍스트 세션에는 OLLAMA_FLASH_ATTENTION=1을 설정하십시오.',
          'Ryzen AI Max 395 (96 GB): Llama 70B Q4_K_M (~41 GB)과 Qwen 32B Q4_K_M (~19 GB)을 동시에 메모리에 로드 가능합니다.',
          'Windows Strix Halo Vulkan 경로는 실험적입니다. GPU 가속 Ollama의 안정적인 플랫폼은 Linux입니다.',
        ],
        updatedDate: '2026-05',
      },
    },
    schema: {
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/prompt-bites/strix-halo-ollama-vulkan',
    },
    breadcrumbSchema: {
      items: [
        { position: 1, name: '홈', url: 'https://www.promptquorum.com/ko' },
        { position: 2, name: 'Prompt Bites', url: 'https://www.promptquorum.com/ko/prompt-bites' },
        { position: 3, name: 'Strix Halo Ollama Vulkan 설정', url: 'https://www.promptquorum.com/ko/prompt-bites/strix-halo-ollama-vulkan' },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ryzen AI Max 395 (Strix Halo, 40 CU RDNA 3.5, 96 GB LPDDR5X)는 Linux의 Ollama에서 Vulkan 백엔드를 사용합니다. ROCm iGPU 지원이 없을 때 올바른 GPU 경로입니다.',
          '96 GB 통합 메모리 풀이 핵심 강점입니다: Llama 70B Q4_K_M (~41 GB)을 로드할 수 있습니다. 다른 설정에서는 여러 데스크톱 GPU가 필요한 모델입니다.',
          'Ryzen AI Max 395 속도: Llama 3.1 8B ~22 tok/s, Qwen3 14B ~13 tok/s, Qwen3 32B ~7 tok/s (Vulkan 기준)',
          '2026년 중반 기준 Ollama에서 Strix Halo의 Windows 지원은 성숙 중입니다. Linux via Vulkan이 안정적인 경로입니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Ryzen AI Max 395 (Strix Halo)는 Linux에서 Ollama Vulkan 백엔드를 통해 GPU 가속을 제공하며, 96 GB 통합 메모리로 단일 기기에서 70B 모델을 실행할 수 있습니다.' },
          { type: 'plain-terms', text: 'Strix Halo의 96 GB 통합 메모리는 CPU와 GPU가 동일한 RAM 풀을 공유함을 의미합니다. 이를 통해 Llama 70B와 같이 24 GB VRAM을 가진 데스크톱 GPU로는 불가능한 대형 모델을 단일 기기에서 실행할 수 있습니다.' },
        ],
      },
      body1: {
        id: 'setup',
        title: 'Strix Halo에서 Vulkan으로 Ollama 실행하는 방법',
        content: [
          'Linux에서 표준 Ollama 바이너리를 설치하면 충분합니다. RDNA 3.5 (gfx1151)를 기본 지원하는 Vulkan 백엔드와 함께 llama.cpp를 사용합니다. Vulkan 경로에는 추가 ROCm 설치가 필요하지 않습니다. 평소처럼 `curl -fsSL https://ollama.com/install.sh | sh`를 실행하십시오.',
          '설치 후, 긴 세션에서 메모리 효율을 높이기 위해 flash attention 플래그를 설정하십시오: `OLLAMA_FLASH_ATTENTION=1 ollama run qwen2.5:14b`. 이렇게 하면 KV-cache 메모리 사용량이 줄어들며, 96 GB 풀 전체에 근접하는 32B 이상 모델을 실행할 때 특히 중요합니다.',
          'Ollama가 GPU(CPU가 아닌)를 사용하는지 확인하려면 모델이 활성화된 상태에서 `ollama ps`를 실행하십시오. 출력에서 PROCESSOR 열에 "GPU"가 표시되고 VRAM 값이 0이 아니어야 합니다. "CPU"가 표시되면 Vulkan 백엔드가 초기화되지 않은 것입니다. Linux 배포판에 `vulkan-icd-loader` 패키지가 설치되어 있는지 확인하십시오.',
        ],
        columns: ['모델', 'Q4_K_M VRAM', '속도 (MAX 395 Vulkan)', '96 GB 적합 여부'],
        rows: [
          { '모델': 'Llama 3.1 8B', 'Q4_K_M VRAM': '4.9 GB', '속도 (MAX 395 Vulkan)': '~22 tok/s', '96 GB 적합 여부': '✓' },
          { '모델': 'Qwen3 14B', 'Q4_K_M VRAM': '9.3 GB', '속도 (MAX 395 Vulkan)': '~13 tok/s', '96 GB 적합 여부': '✓' },
          { '모델': 'Qwen3 32B', 'Q4_K_M VRAM': '19.4 GB', '속도 (MAX 395 Vulkan)': '~7 tok/s', '96 GB 적합 여부': '✓' },
          { '모델': 'Llama 3.3 70B', 'Q4_K_M VRAM': '~41 GB', '속도 (MAX 395 Vulkan)': '~3 tok/s', '96 GB 적합 여부': '✓' },
          { '모델': 'Qwen 3 72B', 'Q4_K_M VRAM': '~43 GB', '속도 (MAX 395 Vulkan)': '~3 tok/s', '96 GB 적합 여부': '✓' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Minisforum+AI370+Ryzen+AI+Max+395',
            productName: 'Minisforum AI370-G (Ryzen AI Max 395, 96 GB)',
            productCategory: 'mini-pc',
            label: 'Amazon에서 Minisforum AI370-G 가격 확인',
          },
          {
            url: 'https://www.amazon.com/s?k=ASUS+ROG+NUC+Ryzen+AI+Max',
            productName: 'ASUS ROG NUC (Ryzen AI Max 395)',
            productCategory: 'mini-pc',
            label: 'Amazon에서 ASUS ROG NUC 가격 확인',
          },
        ],
      },
      body2: {
        id: 'comparison',
        title: 'Strix Halo vs RTX 4090: 메모리가 이기고 속도는 진다',
        content: [
          '<strong>Ryzen AI Max 395는 GPU 속도를 메모리 용량과 교환합니다.</strong> RTX 4090은 Llama 3.1 8B를 ~45 tok/s로 실행하는 반면 Strix Halo Vulkan은 ~22 tok/s입니다. 7B 및 14B 모델에서는 RTX 4090이 더 빠릅니다. 그러나 RTX 4090은 24 GB VRAM으로 제한되지만 Strix Halo MAX 395는 96 GB를 갖추고 있어 단일 데스크톱 GPU로는 불가능한 모델 크기를 실현합니다.',
          'Strix Halo의 실용적인 사용 사례는 클라우드 API 없이 로컬에서 32B–70B 모델을 실행하는 것입니다. Q4_K_M의 Qwen3 32B (~19 GB)는 ~7 tok/s로 실행됩니다. 대화형 채팅에는 느리지만 일괄 요약, 문서 처리 또는 야간 파인튜닝 작업에는 유효합니다. Q4_K_M의 Llama 3.3 70B (~41 GB)는 ~3 tok/s로 도달 가능하며 고품질 단일 쿼리에 적합합니다.',
          'Windows에서 Ollama는 2026년 중반 기준 Strix Halo에서 기본적으로 CPU 추론으로 돌아갑니다. Windows 공식 Ollama 버전에서 gfx1151에 대한 ROCm iGPU 지원이 아직 완료되지 않았기 때문입니다. Vulkan 경로는 `-DGGML_VULKAN=ON`으로 소스에서 llama.cpp를 직접 컴파일해야 합니다. Windows ROCm 경로가 성숙할 때까지는 GPU 가속 Strix Halo 추론에 Linux를 권장합니다.',
          '모델 아키텍처는 크기만큼이나 실제 속도에 중요합니다. Qwen 3 30B-A3B와 같은 전문가 혼합(MoE) 모델은 Strix Halo Vulkan에서 약 86 tok/s로 실행됩니다 — 토큰당 파라미터의 일부만 활성화되기 때문에, 비슷한 크기의 밀집 모델인 Qwen3 32B(약 7 tok/s)보다 훨씬 빠릅니다. 역시 MoE인 GPT-OSS 120B는 전체 크기가 훨씬 큼에도 약 55 tok/s로 실행됩니다. 가능한 가장 큰 밀집 모델을 넣는 것보다 대화형 속도가 더 중요하다면, 이 하드웨어에는 대개 MoE 모델이 더 적합합니다.',
          'Apple Silicon APU 하드웨어와의 비교는 <a href="/ko/prompt-bites/mac-mini-m4-local-llm" class="text-primary hover:underline">Mac Mini M4 로컬 LLM</a> 바이트를 참조하십시오. macOS의 대체 통합 메모리 접근 방식을 다룹니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Strix Halo와 Ollama Vulkan에 대한 빠른 답변',
        faqs: [
          {
            q: 'AMD Strix Halo는 Ollama에서 ROCm을 지원합니까?',
            a: '2026년 중반 기준 완전하지 않습니다. gfx1151 (RDNA 3.5)에 대한 ROCm 지원은 개발 중이지만 공식 Ollama 릴리스에서 아직 안정화되지 않았습니다. Vulkan 백엔드가 현재 Linux에서 신뢰할 수 있는 GPU 가속 경로입니다. ROCm iGPU 지원 업데이트는 GitHub의 Ollama 릴리스 페이지를 확인하십시오.',
          },
          {
            q: 'Ryzen AI Max 395은 Windows의 Ollama에서 64K 컨텍스트 윈도우를 어떻게 처리합니까?',
            a: 'Vulkan 백엔드를 직접 빌드하지 않는 한 느립니다. Windows에서는 공식 Ollama 빌드가 Strix Halo에 대해 CPU 추론으로 대체되며, CPU 추론에는 GPU 병렬 처리량의 이점이 없습니다 — Linux/Vulkan(GPU 가속)에서는 무리 없이 실행되는 64K 컨텍스트 세션이 표준 Windows Ollama에서는 눈에 띄게 느려집니다. 컨텍스트 처리 비용은 컨텍스트 길이에 비례해 증가하며, CPU는 GPU 백엔드처럼 이를 흡수할 수 없기 때문입니다. Windows에서 GPU 가속 64K 컨텍스트 성능을 얻으려면 -DGGML_VULKAN=ON으로 llama.cpp를 소스에서 직접 빌드해야 합니다 — 기본 설치 프로그램이 아니라 수동 빌드입니다. 별도의 커스텀 빌드 없이 안정적인 긴 컨텍스트 처리량이 필요하다면 Linux가 안정적인 선택입니다.',
          },
          {
            q: 'Windows에서 Strix Halo Vulkan으로 Ollama를 사용할 수 있습니까?',
            a: '실험적으로 가능합니다. Windows 공식 Ollama 버전은 Strix Halo에서 기본적으로 Vulkan 백엔드를 노출하지 않으며 CPU로 돌아갑니다. Windows에서 -DGGML_VULKAN=ON으로 소스에서 llama.cpp를 컴파일하여 활성화할 수 있지만 수동 빌드 과정이 필요합니다. Strix Halo Vulkan 추론에는 Linux가 권장 플랫폼입니다.',
          },
          {
            q: 'Ryzen AI Max 395에 맞는 가장 큰 모델은 무엇입니까?',
            a: '96 GB 통합 메모리로 Ryzen AI Max 395는 Q4_K_M의 Llama 3.3 70B (~41 GB) 또는 Q4_K_M의 Qwen 3 72B (~43 GB)를 남는 메모리와 함께 로드합니다. 매우 큰 모델의 경우 Q5_K_M의 Qwen 3 72B (~55 GB)도 가능하지만 속도는 약 2 tok/s로 낮아집니다. 90 GB 이상을 필요로 하는 모델(예: Q8_0의 70B)은 가용 풀을 초과합니다.',
          },
          {
            q: 'Strix Halo는 Ollama에서 어느 정도의 컨텍스트 윈도우를 처리합니까 — 64K 한도가 있습니까?',
            a: '고정 64K 토큰 한도는 없으며 상한은 통합 메모리입니다. 96 GB Ryzen AI Max 395에서 Q4_K_M의 30B 모델은 64K–96K 컨텍스트를 편안하게 실행합니다(가중치와 KV 캐시를 합쳐 총 약 36–45 GB). 크기는 Ollama의 num_ctx 매개변수(또는 OLLAMA_CONTEXT_LENGTH 환경 변수)로 설정하고, KV 캐시 메모리를 줄이기 위해 OLLAMA_FLASH_ATTENTION=1을 유지하십시오. 128K–200K로 올릴 수 있지만 메모리 제약(~50–70 GB)이 생기고 Vulkan/RADV 백엔드에서 프롬프트 처리가 느려집니다 — 튜닝된 ROCm 빌드는 매우 긴 컨텍스트에서 약 3배 빠릅니다(~130K를 넘어서면 프롬프트 처리 약 51 대 17 tok/s).',
          },
          {
            q: 'Ollama를 위한 Strix Halo와 Mac Studio M4 Ultra 비교는 어떻습니까?',
            a: 'Mac Studio M4 Ultra는 192 GB 통합 메모리를 갖추고 llama.cpp를 통해 Metal 가속을 사용합니다. 토큰당 속도에서 Strix Halo Vulkan보다 상당히 빠릅니다 (70B Q4_K_M에서 ~12 tok/s 대 Strix Halo의 ~3 tok/s). 대형 모델 추론 품질과 속도에서는 M4 Ultra가 우수합니다. Strix Halo는 8B–32B 범위에서만 경쟁력이 있으며 표준 Linux 워크플로우로 작동합니다.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽기',
        items: [
          '[Mac Mini M4 로컬 LLM](/ko/prompt-bites/mac-mini-m4-local-llm) — Strix Halo의 Apple 통합 메모리 대안',
          '[로컬 LLM을 위한 최고의 미니 PC](/ko/prompt-bites/best-mini-pc-for-local-llm) — AMD와 Apple 옵션을 포함한 미니 PC 비교',
          '[로컬 LLM을 위한 최고의 저가 GPU](/ko/local-llms/best-budget-gpus-local-llm) — 데스크톱 Linux 빌드를 위한 별도 GPU 옵션',
        ],
      },
    },
  },
}
